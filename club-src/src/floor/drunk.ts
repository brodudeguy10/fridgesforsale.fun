/* ============================================================
   THE SLUSHIES. they look like slushies. they are not slushies.
   a blood alcohol model, roughly real but on club time: what you
   sip sits in your stomach, soaks in over half a minute or so,
   and your liver takes it back out at a steady rate.
     0.02 buzzed   0.05 tipsy: the room softens
     0.08 drunk: double vision, sway, you hit the wrong deck sometimes,
          your hands shake on the knobs, hiccups
     0.15 wasted: tunnel vision, trails, everything sounds underwater
     0.22 blackouts: the screen goes and comes back bars later
     0.32 you hit the floor and the bouncer carries you out
   chug a slushie and you get brain freeze. go home drunk and the
   hangover is waiting when you come back: every kick hurts.
   water helps the hangover. another slushie hides it.
============================================================ */
import { ach } from '../ach';
import type { Engine } from '../audio/engine';
import { h, hands } from '../ui/dom';

interface Cup { kind: 'slush' | 'water'; name: string; color: string; dose: number; fill: number; refill: number; el: HTMLElement; liq: HTMLElement }
const KEY = 'club-liver';
const ELIM = 0.00035;           // BAC per second the liver clears (club time)
const ABSORB = 1 / 26;          // share of the stomach that soaks in per second
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export class Drunk {
  bac = 0; stomach = 0; peak = 0; hang = 0; blacked = false;
  readonly el: HTMLElement; private cups: Cup[] = []; private sipping = -1; private sipT = 0; private lock = 0; private sel = 0;
  private fx: Record<string, HTMLElement> = {}; private t = 0; private hicT = 9; private blackT = 0; private blackCool = 30; private gone = false;
  private muffle: BiquadFilterNode; private slurp: { g: GainNode } | null = null; private water = 0; private saveT = 0; private label = '';
  private hairSaid = false; private hungSaid = false; private stage = document.getElementById('stage')!;
  pop?: (text: string, sub?: string, tone?: 'ice' | 'bad' | 'dim' | 'hot') => void;
  onOut?: (why: string) => void;
  ghost = 0; roll = 0; double = 0; trails = 0;            // read by the room and the waveforms
  extra = 0;                                              // blur from getting punched in the face

  constructor(private E: Engine, host: HTMLElement) {
    // what you hear goes through your ears: a low-pass that closes as you get drunk
    const M = E.master; this.muffle = E.ctx.createBiquadFilter(); this.muffle.type = 'lowpass'; this.muffle.frequency.value = 22000; this.muffle.Q.value = 0.5;
    M.volume.disconnect(); M.volume.connect(this.muffle).connect(M.limiter);
    // the counter in front of you
    this.el = h('div', 'drinks', '', host);
    const head = h('div', 'bac', '', this.el); this.fx.bac = head;
    const row = h('div', 'cups', '', this.el);
    const defs: [Cup['kind'], string, string, number][] = [['slush', 'BLUE RAZZ', '#4fb8ff', 0.042], ['slush', 'ANTIFREEZE', '#7dff4f', 0.068], ['water', 'FRIDGE WATER', '#d9f2ff', 0]];
    defs.forEach(([kind, name, color, dose], i) => {
      const el = h('div', 'cup ' + kind, '', row); el.title = kind === 'water' ? 'water. helps the hangover' : `hold to sip. ${name === 'ANTIFREEZE' ? 'the strong one' : 'blue raspberry. it is not just blue raspberry'}. T sips too`;
      const glass = h('div', 'glass', '', el); const liq = h('i', '', '', glass); liq.style.background = color; h('b', 'straw', '', glass); h('small', '', name, el);
      el.style.setProperty('--c', color);
      const cup: Cup = { kind, name, color, dose, fill: 1, refill: 0, el, liq };
      el.addEventListener('pointerdown', e => { e.preventDefault(); this.sel = i; this.sipStart(i); });
      for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) el.addEventListener(ev, () => this.sipStop());
      this.cups.push(cup);
    });
    // the overlays: tunnel vision, blackouts, brain freeze, the hangover throb
    const fx = h('div', '', '', document.body); fx.id = 'drunkfx';
    for (const k of ['tunnel', 'throb', 'brain', 'black']) this.fx[k] = h('div', k, '', fx);
    this.load();
    window.addEventListener('pagehide', () => this.save());
  }

  /* ------------------------------------------------ sipping */
  sipStart(i = this.sel) { if (this.lock > 0 || this.blacked || this.gone) return; const c = this.cups[i]; if (!c || c.fill <= 0.01) return; this.sipping = i; this.sipT = 0; this.slurpOn(); }
  sipStop() { if (this.sipping < 0) return; this.sipping = -1; this.slurpOff(); }
  private slurpOn() {
    const ctx = this.E.ctx, n = ctx.createBufferSource(), b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (0.5 + 0.5 * Math.sin(i / ctx.sampleRate * 2 * Math.PI * 9));
    n.buffer = b; n.loop = true; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 1.4; const g = ctx.createGain(); g.gain.value = 0.0001; g.gain.setTargetAtTime(0.07, ctx.currentTime, 0.03);
    n.connect(f).connect(g).connect(this.E.master.input); n.start(); this.slurp = { g }; (g as GainNode & { src?: AudioBufferSourceNode }).src = n;
  }
  private slurpOff() { const s = this.slurp; if (!s) return; this.slurp = null; const t = this.E.ctx.currentTime; s.g.gain.setTargetAtTime(0, t, 0.03); const n = (s.g as GainNode & { src?: AudioBufferSourceNode }).src; setTimeout(() => n?.stop(), 200); }
  private beep(f0: number, f1: number, dur: number, vol = 0.18, type: OscillatorType = 'sine') {
    const ctx = this.E.ctx, o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime; o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.E.master.input); o.start(t); o.stop(t + dur + 0.02);
  }

  /** a key press on its way through your nervous system */
  delay() { return this.bac > 0.04 ? Math.random() * this.bac * 600 : 0; }
  misfire() { return this.bac > 0.1 && Math.random() < (this.bac - 0.1) * 1.2; }
  get level() { return this.bac; }
  get state() {
    const b = this.bac;
    if (b < 0.02 && this.hang > 0.12) return 'HUNGOVER';
    return b < 0.02 ? 'SOBER' : b < 0.05 ? 'BUZZED' : b < 0.08 ? 'TIPSY' : b < 0.15 ? 'DRUNK' : b < 0.22 ? 'WASTED' : 'BLACKOUT DRUNK';
  }

  /* ------------------------------------------------ every frame. kick: 1 on the beat, falling to 0 */
  update(dt: number, kick: number) {
    this.t += dt; if (this.gone) return;
    /* the fridge door: a quarter hour in the club on water and nothing else */
    if (!this.ddDone && !this.slushed && this.water > 0 && this.t >= 900) { this.ddDone = true; ach('designated_driver'); }
    // the cup in your hand
    if (this.sipping >= 0) {
      const c = this.cups[this.sipping], sip = Math.min(c.fill, dt / 6.5);
      c.fill -= sip; this.sipT += dt;
      if (c.kind === 'slush') { this.stomach += c.dose * sip; this.slushed = true; }
      else { this.water += sip; this.hang = Math.max(0, this.hang - sip * 0.18); }
      if (c.kind === 'slush' && this.hang > 0.1 && !this.hairSaid) { this.hairSaid = true; this.pop?.('HAIR OF THE DOG', 'the headache backs off. for now', 'dim'); ach('hair_of_dog'); }
      if (c.kind === 'slush' && this.sipT > 2.3) this.brainFreeze();
      if (c.fill <= 0.005) { c.fill = 0; c.refill = 22; this.sipStop(); }
    }
    for (const c of this.cups) { if (c.fill <= 0 && c.refill > 0) { c.refill -= dt; if (c.refill <= 0) c.fill = 1; } c.liq.style.height = `${Math.round(c.fill * 100)}%`; c.el.classList.toggle('empty', c.fill <= 0); }
    this.lock = Math.max(0, this.lock - dt);
    // the body
    const abs = this.stomach * Math.min(1, ABSORB * dt * (this.water > 0 ? 0.85 : 1)); this.stomach -= abs; this.bac += abs;
    this.bac = Math.max(0, this.bac - ELIM * dt); this.water = Math.max(0, this.water - dt / 90);
    this.peak = Math.max(this.peak, this.bac);
    if (this.bac < 0.02 && this.peak >= 0.08) { this.hang = clamp(Math.max(this.hang, (this.peak - 0.05) * 4)); this.peak = this.bac; if (!this.hungSaid) { this.hungSaid = true; this.pop?.('THE HANGOVER', 'drink some water', 'dim'); } }
    this.hang = Math.max(0, this.hang - dt * 0.0022);
    const b = this.bac, hangEff = this.hang * (1 - clamp(b * 14));
    // what it does to you
    const blur = clamp((b - 0.05) * 16, 0, 3.2) + hangEff * kick * 1.4 + this.extra;
    const sway = b * 9 * Math.sin(this.t * 0.55), dx = b * 60 * Math.sin(this.t * 0.31), dy = b * 22 * Math.sin(this.t * 0.47);
    this.stage.style.filter = blur > 0.05 || hangEff > 0.02 || this.extra > 0.05 ? `blur(${blur.toFixed(2)}px) brightness(${(1 + hangEff * kick * 0.3).toFixed(3)}) saturate(${(1 + b * 1.5).toFixed(2)})` : '';
    this.stage.style.transform = b > 0.01 ? `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${sway.toFixed(2)}deg)` : '';
    this.ghost = clamp((b - 0.04) * 60, 0, 9); this.double = clamp((b - 0.04) * 6); this.roll = Math.sin(this.t * 0.4) * b * 0.5; this.trails = b > 0.12 ? clamp(0.55 + (b - 0.12) * 2, 0, 0.9) : 0;
    hands.tremor = clamp((b - 0.03) * 0.12, 0, 0.03);
    this.fx.tunnel.style.opacity = String(clamp((b - 0.12) * 4, 0, 0.85));
    this.fx.throb.style.opacity = String(clamp(hangEff * kick * 0.55, 0, 0.6));
    this.muffle.frequency.setTargetAtTime(b > 0.1 ? 22000 * (1 - Math.min(0.75, (b - 0.1) * 3.5)) : 22000, this.E.ctx.currentTime, 0.2);
    // hiccups
    if (b > 0.08) { this.hicT -= dt; if (this.hicT <= 0) { this.hicT = 7 + Math.random() * 11; this.hiccup(); } }
    // blackouts, then the floor
    if (this.blacked) { this.blackT -= dt; if (this.blackT <= 0) { this.blacked = false; this.fx.black.classList.remove('on'); this.pop?.('…WHERE WAS I', 'you lost a few bars', 'dim'); } }
    else if (b > 0.22) { this.blackCool -= dt * b * 4; if (this.blackCool <= 0) { this.blackCool = 25 + Math.random() * 25; this.blacked = true; this.blackT = 1.5 + Math.random() * 2.5; this.fx.black.classList.add('on'); this.sipStop(); } }
    // the floor. you sleep some of it off on the curb (stomach empties, BAC comes down to drunk-not-dying) so coming
    // straight back gets you STILL DRUNK and then the hangover, instead of hitting the floor again on the first frame
    if (b >= 0.32 && !this.gone) { this.gone = true; this.sipStop(); this.fx.black.classList.add('on'); this.pop?.('YOU HIT THE FLOOR', 'the bouncer carries you out', 'bad'); ach('floor_model'); this.stomach = 0; this.bac = Math.min(this.bac, 0.12); this.peak = Math.max(this.peak, 0.32); this.hang = 1; this.save(); setTimeout(() => this.onOut?.('passed out'), 2600); }
    // the readout on the counter
    const lbl = `BAC <b>${b.toFixed(3)}</b> · ${this.state}`; if (lbl !== this.label) { this.label = lbl; this.fx.bac.innerHTML = lbl; this.fx.bac.className = 'bac ' + this.state.split(' ')[0].toLowerCase(); }
    this.saveT -= dt; if (this.saveT <= 0) { this.saveT = 5; this.save(); }
  }

  private hiccup() {
    this.beep(520, 900, 0.07, 0.2, 'triangle'); this.beep(180, 120, 0.09, 0.25);
    this.stage.animate([{ translate: '0 0' }, { translate: '0 -9px' }, { translate: '0 0' }], { duration: 160, composite: 'add' });
  }
  private brainFreeze() {
    this.sipStop(); this.lock = 3.5; this.stomach += 0.004;
    this.fx.brain.classList.remove('on'); void this.fx.brain.offsetWidth; this.fx.brain.classList.add('on');
    this.beep(2800, 2200, 0.5, 0.09); this.pop?.('BRAIN FREEZE', 'slow down', 'ice'); ach('brain_freeze');
  }

  /* ------------------------------------------------ it remembers you */
  private greet: [string, string] | null = null;
  private slushed = false; private ddDone = false;
  /** what last night left you with, said once you're inside and the room is up */
  hello() { const g = this.greet; this.greet = null; if (g) setTimeout(() => this.pop?.(g[0], g[1], 'dim'), 1600); }
  save() {
    try { localStorage.setItem(KEY, JSON.stringify({ bac: this.bac, stomach: this.stomach, peak: this.peak, hang: this.hang, at: Date.now() })); } catch { /* */ }
  }
  private load() {
    try {
      const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (!j) return;
      const e = Math.max(0, (Date.now() - j.at) / 1000);
      // the hours between nights: the drink wears off, the hangover doesn't (not right away)
      const bac = (j.bac || 0) + (j.stomach || 0);
      this.bac = Math.max(0, bac - ELIM * e); this.stomach = 0;
      const peak = Math.max(j.peak || 0, bac);
      let hang = j.hang || 0; if (this.bac < 0.02 && peak >= 0.08) hang = Math.max(hang, (peak - 0.05) * 4);
      this.hang = clamp(hang * Math.max(0, 1 - e / 43200)); this.peak = this.bac;
      // still drunk wins: the hangover waits until the drink is gone. said once you're through the door (hello)
      if (this.bac > 0.03) this.greet = ['STILL DRUNK', 'you came back too soon'];
      else if (this.hang > 0.12) this.greet = ['HUNGOVER', 'last night is still here. every kick hurts'];
    } catch { /* */ }
  }
}
