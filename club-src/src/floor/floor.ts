/* ============================================================
   THE FLOOR in the booth: the club view, the HUD over it, the pad
   strip, the drinks on the counter, the views (SPLIT: the room and
   your records side by side, FLOOR, BAG), the autopilot, and the
   MELTDOWN: flip the booth, the bartender takes the decks, you
   call people out and fight them on the beat.
   the 3D room loads after the door so the booth itself opens fast.
============================================================ */
import { ach } from '../ach';
import type { Engine, Pad } from '../audio/engine';
import type { Booth } from '../ui/booth';
import type { Bag } from '../ui/browser';
import type { Club, FloorState } from './scene';
import { Vibe, type Pop } from './vibe';
import { Drunk } from './drunk';
import { Autopilot } from './autopilot';
import { Fight } from './fight';
import { h, btn, toast } from '../ui/dom';

export type View = 'split' | 'floor' | 'bag';
const VIEWS: View[] = ['split', 'floor', 'bag'];

export class Floor {
  readonly vibe: Vibe; readonly drunk: Drunk; readonly auto: Autopilot; readonly fight: Fight;
  readonly el: HTMLElement; private cv: HTMLCanvasElement; club: Club | null = null;
  view: View = 'split'; melted = false; strobe = true; private t = 0; private spec: Uint8Array<ArrayBuffer>;
  private H: Record<string, HTMLElement> = {}; private last: Record<string, string> = {};
  private strip!: HTMLElement; private stripPage = -1; private stripLen = -1; private viewBtn!: HTMLButtonElement; private tempChip!: HTMLElement; private autoBtn!: HTMLButtonElement;
  private flipBtn!: HTMLButtonElement; private flipHold = 0; private flipping = false;
  private frozenBeat = 0; private failed = false; private solid = false; private outing = false;
  onOut?: (why: string) => void;

  constructor(private E: Engine, private booth: Booth, private bag: Bag, private boothEl: HTMLElement) {
    this.vibe = new Vibe(E);
    this.spec = new Uint8Array(E.master.spectrum.frequencyBinCount);
    this.el = h('div', '', ''); this.el.id = 'club';
    document.getElementById('waves')!.after(this.el);
    this.cv = h('canvas', '', '', this.el);
    const hud = h('div', 'hud', '', this.el);
    const temp = h('div', 'temp', '', hud);
    this.H.therm = h('i', '', '', h('div', 'therm', '', temp));
    const tt = h('div', '', '', temp);
    this.H.deg = h('b', 'deg', '72°F', tt); this.H.lbl = h('small', 'lbl', 'WARM. NOBODY IS MOVING', tt); this.H.crowd = h('span', 'crowd', '', tt);
    const sc = h('div', 'score', '', hud); h('small', '', 'SCORE', sc); this.H.score = h('b', '', '0', sc); this.H.combo = h('span', 'combo', '', sc);
    this.H.cue = h('div', 'cue', '', hud); this.H.cueBig = h('b', '', '', this.H.cue); this.H.cueSub = h('small', '', '', this.H.cue);
    this.H.mix = h('div', 'mix', '', hud); this.H.auto = h('div', 'autoline', '', hud);
    this.H.callout = h('div', 'callout', 'CLICK SOMEBODY TO CALL THEM OUT · or press <b>H</b>', hud);
    this.H.pops = h('div', 'pops', '', hud);
    this.H.load = h('div', 'loading', 'setting up the room…', hud);
    this.strip = h('div', 'padstrip', '', this.el);
    // the counter: the drinks, and the button you shouldn't press
    this.drunk = new Drunk(E, this.el);
    this.flipBtn = h('button', 'flip', 'FLIP THE BOOTH<small>hold it</small>', this.el); this.flipBtn.title = 'hold to flip the whole booth over. the bartender takes the decks';
    this.flipBtn.addEventListener('pointerdown', e => { e.preventDefault(); this.flipHold = 0.0001; });
    for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) this.flipBtn.addEventListener(ev, () => { this.flipHold = 0; this.flipBtn.style.setProperty('--p', '0'); });
    this.fight = new Fight(E, this.el, () => this.vibe.dom || this.E.decks.find(d => d.playing) || null, () => this.drunk.bac);
    this.auto = new Autopilot(E, booth, bag);
    // the top bar
    const top = document.getElementById('top')!, clock = document.getElementById('clock')!;
    this.tempChip = h('div', 'chip roomchip', 'ROOM <b>72°F</b>'); top.insertBefore(this.tempChip, clock);
    this.viewBtn = h('button', 'tbtn', 'SPLIT'); this.viewBtn.title = 'TAB: the room and your records side by side, just the room, or just your records'; top.insertBefore(this.viewBtn, clock);
    this.viewBtn.onclick = () => this.cycleView();
    this.autoBtn = h('button', 'tbtn', 'AUTOPILOT'); this.autoBtn.title = 'the bartender mixes: picks the records, blends them on the phrase. you do the FREEZE, the FX and the drops'; top.insertBefore(this.autoBtn, clock);
    this.autoBtn.onclick = () => { if (this.melted) return; this.auto.setOn(!this.auto.on); };
    this.auto.onChange = on => { this.autoBtn.classList.toggle('on', on); this.autoBtn.textContent = on ? 'AUTOPILOT ON' : 'AUTOPILOT'; this.vibe.assist = on; toast(on ? 'the bartender is on the decks. you do the FREEZE, the FX, the drops' : 'the decks are yours again', 2600); };
    const st = h('button', 'tbtn on', 'STROBE'); st.title = 'the strobe on drops. off: no flashing'; top.insertBefore(st, clock);
    try { this.strobe = localStorage.getItem('club-strobe') !== 'off'; } catch { /* */ }
    st.classList.toggle('on', this.strobe);
    st.onclick = () => { this.strobe = !this.strobe; st.classList.toggle('on', this.strobe); try { localStorage.setItem('club-strobe', this.strobe ? 'on' : 'off'); } catch { /* */ } };
    // everybody talks to the HUD
    this.vibe.pop = p => this.popup(p);
    this.vibe.burst = k => this.club?.burst(k, this.strobe);
    this.vibe.react = (k, share, beats) => this.club?.crowd.react(k, share, beats);
    this.drunk.pop = (text, sub, tone) => this.popup({ text, sub, tone: tone || 'dim', big: text === 'YOU HIT THE FLOOR' || text === 'BRAIN FREEZE' });
    this.drunk.onOut = why => this.out(why);
    this.fight.pop = (text, sub, tone, pts) => { let got = 0; if (pts) { got = Math.round(pts * this.vibe.mult); this.vibe.score += got; } this.popup({ text, sub, tone: tone || 'dim', pts: got || undefined, big: !!pts && pts >= 1000 }); };
    this.fight.sfx = k => this.sfx(k);
    this.fight.onEnd = (r) => {
      this.el.classList.remove('fighting');
      if (r === 'won') { this.vibe.hype = Math.min(1, this.vibe.hype + 0.08); this.vibe.combo++; this.club?.crowd.react('cheer', 0.8, 3); if (this.drunk.state === 'BLACKOUT DRUNK') ach('slushie_muscles'); }
      else { ach('lights_out'); this.out('knocked out'); }
    };
    this.cv.addEventListener('pointerdown', e => { if (!this.melted || this.fight.active || !this.club) return; const d = this.club.pick(e.clientX, e.clientY, this.cv.getBoundingClientRect()); if (d) this.callOut(d); });
    this.setView('split');
  }

  /** load the 3D room (three.js comes with it) */
  async start() {
    this.drunk.hello();
    try {
      const { Club } = await import('./scene');
      if (!document.fonts.check('64px Anton')) await document.fonts.load('64px Anton').catch(() => null);
      this.club = new Club(this.cv); this.resize(); this.H.load.remove();
    } catch (e) {
      console.error(e); this.failed = true;
      this.H.load.textContent = 'the room didn\'t load (this browser has 3D turned off). the booth still works, and the crowd is still judging.';
    }
  }
  cycleView() { if (this.melted) return; this.setView(VIEWS[(VIEWS.indexOf(this.view) + 1) % VIEWS.length]); }
  setView(v: View) {
    this.view = v; for (const k of VIEWS) this.boothEl.classList.toggle('v-' + k, k === v);
    this.viewBtn.textContent = v.toUpperCase();
    requestAnimationFrame(() => { for (const u of this.booth.ui) { u.wave.resize(); u.ov.resize(); } this.resize(); });
  }
  get on() { return this.melted || this.view !== 'bag'; }
  resize() { if (!this.club) return; const r = this.el.getBoundingClientRect(); if (r.width > 4) this.club.resize(r.width, r.height); }

  private popup(p: Pop) {
    const el = h('div', 'pop ' + p.tone + (p.big ? ' big' : ''), `<b>${p.text}</b>${p.sub ? `<small>${p.sub}</small>` : ''}${p.pts ? `<em>+${p.pts.toLocaleString()}</em>` : ''}`, this.H.pops);
    setTimeout(() => el.remove(), p.big ? 2200 : 1700);
    while (this.H.pops.children.length > 3) this.H.pops.firstElementChild!.remove();
    if (!this.on && (p.big || p.tone === 'bad')) toast(`<b>${p.text}</b>${p.sub ? ' · ' + p.sub : ''}`, 1600);
  }
  private set(k: string, v: string, html = false) { if (this.last[k] === v) return; this.last[k] = v; if (html) this.H[k].innerHTML = v; else this.H[k].textContent = v; }

  /* ------------------------------------------------ keys: the fight takes the arrows and FREEZE */
  key(code: string, down: boolean, ts: number): boolean {
    if (code === 'KeyT' && !this.melted) { if (down) this.drunk.sipStart(); else this.drunk.sipStop(); return true; }
    if (code === 'KeyT') { if (down) this.drunk.sipStart(); else this.drunk.sipStop(); return true; }
    if (!this.melted) return false;
    if (code === 'KeyH' && down && !this.fight.active) { this.callOutRandom(); return true; }
    if (!this.fight.active) return false;
    if (!down) return ['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'KeyJ', 'KeyK'].includes(code);
    switch (code) {
      case 'ArrowLeft': this.fight.dodge('L', ts); return true;
      case 'ArrowRight': this.fight.dodge('R', ts); return true;
      case 'ArrowDown': this.fight.dodge('D', ts); return true;
      case 'ArrowUp': case 'KeyJ': case 'KeyK': this.fight.punch(ts); return true;
    }
    return false;
  }
  /** FREEZE goes to the fight while you're fighting */
  freezeDown(ts?: number) { if (this.fight.active) this.fight.freezeDown(); else this.vibe.freezeDown(ts); }
  freezeUp(ts?: number) { if (this.fight.active) this.fight.release(ts); else this.vibe.release(ts); }
  padFired(p: Pad, at: number) { if (!this.melted) this.vibe.padFired(p, at); }

  /* ------------------------------------------------ the meltdown */
  get canFlip() { return !this.melted && (this.drunk.bac >= 0.05 || this.vibe.wrecks >= 2); }
  flip() {
    if (this.melted || this.flipping) return; this.flipping = true;
    const fx = (id: string) => this.bag.pages.flatMap(p => p.pads).find(p => p.id === id);
    for (const id of ['glass', 'vinyl_stop', 'boom']) { const p = fx(id); if (p) void this.E.pads.fire(p, () => this.E.ctx.currentTime + 0.01, 0.5); }
    // the booth comes apart
    const els = [...this.boothEl.querySelectorAll<HTMLElement>('#mid .db, #mid canvas.jog, #mid .knobwrap, #mid .fad, #mid .met, #mid .info, #mid .pitchcol, #mid #fxbox, #mid #freeze, #mid #xrow, #mid .mcenter, #waves .wave, #waves .ov')];
    const s = this.boothEl.getBoundingClientRect().width / 1280, cx = innerWidth / 2;
    const bits = els.map(el => { const r = el.getBoundingClientRect(); return { el, x: 0, y: 0, r: 0, vx: ((r.left + r.width / 2) - cx) * 1.6 + (Math.random() - 0.5) * 900, vy: -500 - Math.random() * 1100, vr: (Math.random() - 0.5) * 1100 }; });
    this.boothEl.classList.add('flipping');
    let last = performance.now(); const t0 = last;
    const step = () => {
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
      for (const b of bits) { b.vy += 2600 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; b.el.style.transform = `translate(${(b.x / s).toFixed(1)}px, ${(b.y / s).toFixed(1)}px) rotate(${b.r.toFixed(1)}deg)`; }
      if (now - t0 < 1500) requestAnimationFrame(step);
      else { for (const b of bits) b.el.style.transform = ''; this.boothEl.classList.remove('flipping'); this.melt(); }
    };
    requestAnimationFrame(step);
    this.club?.flipGear(); document.getElementById('stage')!.animate([{ translate: '0 0' }, { translate: '14px -10px' }, { translate: '-10px 8px' }, { translate: '0 0' }], { duration: 380, composite: 'add' });
  }
  private melt() {
    this.melted = true; this.flipping = false; this.boothEl.classList.add('melted'); this.el.classList.add('melted');
    this.auto.setOn(true); this.vibe.assist = true; this.vibe.meltdown = true;
    this.club?.crowd.staffTo('bartender', 3.4, -0.5, 'bounce'); this.club?.crowd.react('cheer', 0.7, 4);
    this.popup({ text: 'MELTDOWN', sub: 'the bartender has the decks. pick a fight', tone: 'hot', big: true });
    requestAnimationFrame(() => this.resize());
  }
  private callOut(d: import('./crowd').Dancer) {
    if (!this.club || this.fight.active) return;
    this.el.classList.add('fighting'); this.fight.start(this.club, d);
    const p = this.bag.pages.flatMap(x => x.pads).find(x => x.id === 'make_some_noise_for_precinct_9' || x.id === 'club_freeze_cocky'); if (p) void this.E.pads.fire(p, () => this.E.ctx.currentTime + 0.01, 0.5);
  }
  private callOutRandom() { const c = this.club; if (!c) return; const ds = c.crowd.dancers.filter(d => d.state === 'dance').sort((a, b) => a.z - b.z).slice(0, 12); if (ds.length) this.callOut(ds[Math.floor(Math.random() * ds.length)]); }
  /** thrown out: back to the fridge page */
  out(why: string) {
    if (this.outing) return; this.outing = true; this.drunk.save();
    const o = h('div', 'thrownout', `<b>${why === 'passed out' ? 'YOU PASSED OUT' : 'LIGHTS OUT'}</b><small>${why === 'passed out' ? 'the bouncer carried you to the curb' : 'the bouncer dragged you to the curb'}</small>`, document.body);
    requestAnimationFrame(() => o.classList.add('on'));
    setTimeout(() => { for (const d of this.E.decks) d.stop(); this.onOut?.(why); }, 2600);
  }

  /* ------------------------------------------------ sounds for the fight */
  private sfx(kind: 'hit' | 'crit' | 'whiff' | 'block' | 'ouch' | 'ko') {
    const ctx = this.E.ctx, t = ctx.currentTime, out = this.E.master.input;
    const thump = (f0: number, f1: number, d: number, v: number) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.02); };
    const noise = (f: number, q: number, d: number, v: number, type: BiquadFilterType = 'bandpass') => { const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * d), ctx.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 2); const s = ctx.createBufferSource(); s.buffer = b; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ctx.createGain(); g.gain.value = v; s.connect(fl).connect(g).connect(out); s.start(t); };
    if (kind === 'hit') { thump(160, 55, 0.16, 0.7); noise(1800, 0.8, 0.07, 0.35); }
    else if (kind === 'crit') { thump(190, 45, 0.22, 0.9); noise(2600, 0.7, 0.12, 0.6); noise(5200, 1.2, 0.05, 0.3, 'highpass'); }
    else if (kind === 'whiff') noise(900, 0.6, 0.18, 0.25);
    else if (kind === 'block') { thump(320, 200, 0.06, 0.35); noise(600, 1, 0.05, 0.2); }
    else if (kind === 'ouch') { thump(110, 40, 0.28, 0.95); noise(400, 0.7, 0.2, 0.5, 'lowpass'); }
    else if (kind === 'ko') { const p = this.bag.pages.flatMap(x => x.pads).find(x => x.id === 'ice_crack'); if (p) void this.E.pads.fire(p, () => t + 0.005, 0.5); thump(90, 30, 0.6, 1); }
  }

  /* ------------------------------------------------ every frame */
  frame(dt: number) {
    const E = this.E, V = this.vibe; this.t += dt;
    V.update(dt); this.auto.update(dt);
    const L = V.dom || E.decks.find(d => d.playing) || null;
    let beat = NaN, bpm = 0;
    if (L && L.bpm) { beat = L.beatAt(L.truePos(E.ctx.currentTime - (E.ctx.outputLatency || 0) - (E.ctx.baseLatency || 0))); bpm = L.effBpm; }
    if (!E.freezing && isFinite(beat)) this.frozenBeat = beat;
    const kick = isFinite(beat) ? Math.exp(-(beat - Math.floor(beat)) * 7) : 0;
    this.drunk.extra = this.fight.active ? this.fight.blur : 0;
    this.drunk.update(dt, kick); this.fight.update(dt);
    for (const u of this.booth.ui) u.wave.ghost = this.drunk.ghost;
    // the flip button: shows up when you're drunk enough or failing enough. hold it
    this.flipBtn.classList.toggle('show', this.canFlip && !this.flipping);
    if (this.flipHold > 0 && this.canFlip) { this.flipHold += dt; this.flipBtn.style.setProperty('--p', String(Math.min(1, this.flipHold / 1.2))); if (this.flipHold >= 1.2) { this.flipHold = 0; this.flip(); } }
    E.master.spectrum.getByteFrequencyData(this.spec);
    const band = (a: number, b: number) => { let s = 0; for (let i = a; i < b; i++) s += this.spec[i]; return s / ((b - a) * 255); };
    const st: FloorState = { dt, t: this.t, beat, bpm, playing: !!L && L.playing, frozen: E.freezing, frozenBeat: this.frozenBeat, held: E.freezing ? E.ctx.currentTime - E.freezeAt : 0,
      hype: V.hype, section: V.section, build: V.build, low: band(1, 10), mid: band(20, 120), high: band(200, 500), wA: V.wA, wB: V.wB, strobe: this.strobe,
      meltdown: this.melted, double: this.drunk.double, roll: this.drunk.roll, trails: this.drunk.trails };
    if (this.club) {
      this.club.crowd.target = Math.round(10 + 110 * Math.pow(V.hype, 1.15));
      V.crowdN = this.club.crowd.onFloor;
      if (this.on && !document.hidden) this.club.frame(st);
    } else V.crowdN = Math.round(10 + 110 * Math.pow(V.hype, 1.15));
    // 0°F: everybody loses it, the sign changes its name
    if (V.temp === 0 && !this.solid && !this.melted) { this.solid = true; ach('frozen_solid'); this.popup({ text: 'FROZEN SOLID', sub: 'the whole room. you did that', tone: 'ice', big: true }); this.club?.burst('perfect', this.strobe); this.club?.crowd.react('cheer', 1, 4); this.club?.sign('CLUB FROZEN', 9); }
    if (V.temp > 12) this.solid = false;
    // the freeze target on the waveforms
    for (let i = 0; i < 2; i++) {
      const d = E.decks[i], T = V.target, w = this.booth.ui[i].wave;
      w.mark = T && T.deck === d && V.cue.phase !== 'none' && !this.melted ? { pos: d.posOfBeat(T.beat), hold: 4 * d.beat, label: T.kind === 'drop' ? '▼ DROP · FREEZE' : '▼ FREEZE' } : null;
    }
    this.hud();
  }

  private hud() {
    const V = this.vibe, T = V.temp, M = this.melted;
    if (M) { const heat = 72 + Math.round(60 * V.hype); this.set('deg', `${heat}°F`); this.set('lbl', heat < 90 ? 'WARMING UP' : heat < 105 ? 'HOT' : heat < 122 ? 'ON FIRE' : 'MELTDOWN'); (this.H.therm as HTMLElement).style.height = `${Math.round(100 * V.hype)}%`; }
    else { this.set('deg', `${T}°F`); this.set('lbl', V.tempLabel); (this.H.therm as HTMLElement).style.height = `${Math.round(100 * (1 - T / 72))}%`; }
    this.set('crowd', `${V.crowdN} ON THE FLOOR`);
    const roomTxt = M ? `HEAT <b>${72 + Math.round(60 * V.hype)}°F</b>` : `ROOM <b>${T}°F</b>`; if (this.last.room !== roomTxt) { this.last.room = roomTxt; this.tempChip.innerHTML = roomTxt; this.tempChip.classList.toggle('cold', !M && T < 20); this.tempChip.classList.toggle('hot', M); }
    this.set('score', Math.floor(V.score).toLocaleString());
    this.set('combo', V.combo > 1 ? `COMBO ×${V.combo} · ${V.mult.toFixed(2)}×` : V.bestCombo > 1 ? `BEST ×${V.bestCombo}` : '');
    const c = V.cue; let big = '', sub = '', cls = '';
    if (!M) {
      if (c.phase === 'soon') { big = `${c.kind === 'drop' ? 'DROP' : 'PHRASE'} IN ${Math.ceil(c.bars - 0.001)}`; sub = 'freeze into it'; cls = 'soon'; }
      else if (c.phase === 'hold') { big = 'HOLD FREEZE'; sub = `${Math.max(1, Math.ceil(c.beats - 0.001))}`; cls = 'hold'; }
      else if (c.phase === 'holding') { const n = Math.ceil(c.beats - 0.001); big = n > 0 ? String(n) : 'NOW'; sub = 'let go on the 1'; cls = 'holding'; }
    }
    this.set('cueBig', big); this.set('cueSub', sub); if (this.last.cueCls !== cls) { this.last.cueCls = cls; this.H.cue.className = 'cue ' + cls; }
    this.set('mix', this.auto.on ? '' : V.mix.text); if (this.last.mixTone !== V.mix.tone) { this.last.mixTone = V.mix.tone; this.H.mix.className = 'mix ' + V.mix.tone; }
    this.set('auto', this.auto.on ? this.auto.status : '');
    this.H.callout.style.display = M && !this.fight.active ? '' : 'none';
    this.padStrip();
  }

  /** the pads, along the bottom of the club view */
  private padStrip() {
    const pg = this.bag.pages[this.bag.page]; if (!pg) return;
    if (this.stripPage === this.bag.page && this.stripLen === pg.pads.length) return;
    this.stripPage = this.bag.page; this.stripLen = pg.pads.length; this.strip.innerHTML = '';
    const pb = btn(pg.name, 'page', this.strip, () => { this.bag.setPage((this.bag.page + 1) % this.bag.pages.length); }, undefined, 'next page of pads');
    pb.style.setProperty('--pc', '#8ae6ff');
    const keys = ['⇧1', '⇧2', '⇧3', '⇧4', '⇧5', '⇧6', '⇧7', '⇧8', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ','];
    pg.pads.slice(0, 16).forEach((p, k) => { const b = btn('', 'mp', this.strip, () => this.bag.fire(k)); b.innerHTML = `${p.label}<i>${keys[k]}</i>`; b.title = p.label; if (p.color) b.style.setProperty('--pc', p.color); });
  }
  get failedToLoad() { return this.failed; }
}
