/* ============================================================
   THE FLOOR in the booth: the club view between the waveforms and
   the decks, the HUD over it, the pad strip, the view switch.
   the vibe (the judging) runs here every frame; the 3D room loads
   after the door so the booth itself opens fast.
============================================================ */
import type { Engine } from '../audio/engine';
import type { Booth } from '../ui/booth';
import type { Bag } from '../ui/browser';
import type { Club, FloorState } from './scene';
import { Vibe, type Pop } from './vibe';
import { h, btn, toast } from '../ui/dom';

export class Floor {
  readonly vibe: Vibe; readonly el: HTMLElement; private cv: HTMLCanvasElement; club: Club | null = null;
  on = false; strobe = true; private t = 0; private spec: Uint8Array<ArrayBuffer>;
  private H: Record<string, HTMLElement> = {}; private last: Record<string, string> = {};
  private strip!: HTMLElement; private stripPage = -1; private stripLen = -1; private viewBtn!: HTMLButtonElement; private tempChip!: HTMLElement;
  private frozenBeat = 0; private failed = false; private opened = false; private solid = false;

  constructor(private E: Engine, private booth: Booth, private bag: Bag, private boothEl: HTMLElement) {
    this.vibe = new Vibe(E);
    this.spec = new Uint8Array(E.master.spectrum.frequencyBinCount);
    // the club view sits between the waveforms and the decks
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
    this.H.mix = h('div', 'mix', '', hud);
    this.H.pops = h('div', 'pops', '', hud);
    this.H.load = h('div', 'loading', 'setting up the room…', hud);
    this.strip = h('div', 'padstrip', '', this.el);
    // the top bar: the room's temperature, the view switch, the strobe
    const top = document.getElementById('top')!, clock = document.getElementById('clock')!;
    this.tempChip = h('div', 'chip roomchip', 'ROOM <b>72°F</b>'); top.insertBefore(this.tempChip, clock);
    this.viewBtn = h('button', 'tbtn', 'BAG ⇄ FLOOR'); this.viewBtn.title = 'TAB: look at the crowd, or at your records'; top.insertBefore(this.viewBtn, clock);
    this.viewBtn.onclick = () => this.setView(!this.on);
    const st = h('button', 'tbtn on', 'STROBE'); st.title = 'the strobe on drops. off: no flashing'; top.insertBefore(st, clock);
    try { this.strobe = localStorage.getItem('club-strobe') !== 'off'; } catch { /* */ }
    st.classList.toggle('on', this.strobe);
    st.onclick = () => { this.strobe = !this.strobe; st.classList.toggle('on', this.strobe); try { localStorage.setItem('club-strobe', this.strobe ? 'on' : 'off'); } catch { /* */ } };
    // the vibe talks to the HUD and the room
    this.vibe.pop = p => this.popup(p);
    this.vibe.burst = k => this.club?.burst(k, this.strobe);
    this.vibe.react = (k, share, beats) => this.club?.crowd.react(k, share, beats);
  }

  /** load the 3D room (three.js comes with it) */
  async start() {
    try {
      const { Club } = await import('./scene');
      if (!document.fonts.check('64px Anton')) await document.fonts.load('64px Anton').catch(() => null);
      this.club = new Club(this.cv); this.resize(); this.H.load.remove();
    } catch (e) {
      console.error(e); this.failed = true;
      this.H.load.textContent = 'the room didn\'t load (this browser has 3D turned off). the booth still works, and the crowd is still judging.';
    }
  }
  setView(floor: boolean) {
    this.on = floor; this.boothEl.classList.toggle('floor', floor); this.viewBtn.textContent = floor ? 'FLOOR ⇄ BAG' : 'BAG ⇄ FLOOR';
    requestAnimationFrame(() => { for (const u of this.booth.ui) { u.wave.resize(); u.ov.resize(); } this.resize(); });
  }
  resize() { if (!this.club) return; const r = this.el.getBoundingClientRect(); if (r.width > 4) this.club.resize(r.width, r.height); }

  private popup(p: Pop) {
    const el = h('div', 'pop ' + p.tone + (p.big ? ' big' : ''), `<b>${p.text}</b>${p.sub ? `<small>${p.sub}</small>` : ''}${p.pts ? `<em>+${p.pts.toLocaleString()}</em>` : ''}`, this.H.pops);
    setTimeout(() => el.remove(), p.big ? 2200 : 1700);
    while (this.H.pops.children.length > 3) this.H.pops.firstElementChild!.remove();
    if (!this.on && (p.big || p.tone === 'bad')) toast(`<b>${p.text}</b>${p.sub ? ' · ' + p.sub : ''}`, 1600);
  }
  private set(k: string, v: string, html = false) { if (this.last[k] === v) return; this.last[k] = v; if (html) this.H[k].innerHTML = v; else this.H[k].textContent = v; }

  frame(dt: number) {
    const E = this.E, V = this.vibe; this.t += dt;
    V.update(dt);
    // the doors open when the first record plays: the view swings out to the floor
    if (V.started && !this.opened) { this.opened = true; if (!this.on) this.setView(true); toast('the floor is open. <b>TAB</b> flips back to your records', 4200); }
    // the room hits 0°F: everybody loses it, the sign changes its name
    if (V.temp === 0 && !this.solid) { this.solid = true; this.popup({ text: 'FROZEN SOLID', sub: 'the whole room. you did that', tone: 'ice', big: true }); this.club?.burst('perfect', this.strobe); this.club?.crowd.react('cheer', 1, 4); this.club?.sign('CLUB FROZEN', 9); }
    if (V.temp > 12) this.solid = false;
    const L = V.dom;
    // the beat everybody dances to: the deck on the floor
    let beat = NaN, bpm = 0;
    if (L && L.bpm) { beat = L.beatAt(L.truePos(E.ctx.currentTime - (E.ctx.outputLatency || 0) - (E.ctx.baseLatency || 0))); bpm = L.effBpm; }
    if (!E.freezing && isFinite(beat)) this.frozenBeat = beat;
    E.master.spectrum.getByteFrequencyData(this.spec);
    const band = (a: number, b: number) => { let s = 0; for (let i = a; i < b; i++) s += this.spec[i]; return s / ((b - a) * 255); };
    const st: FloorState = { dt, t: this.t, beat, bpm, playing: !!L, frozen: E.freezing, frozenBeat: this.frozenBeat, held: E.freezing ? E.ctx.currentTime - E.freezeAt : 0,
      hype: V.hype, section: V.section, build: V.build, low: band(1, 10), mid: band(20, 120), high: band(200, 500), wA: V.wA, wB: V.wB, strobe: this.strobe };
    if (this.club) {
      this.club.crowd.target = Math.round(10 + 110 * Math.pow(V.hype, 1.15));
      V.crowdN = this.club.crowd.onFloor;
      if (this.on && !document.hidden) this.club.frame(st);
    } else V.crowdN = Math.round(10 + 110 * Math.pow(V.hype, 1.15));
    // the freeze target on the waveforms
    for (let i = 0; i < 2; i++) {
      const d = E.decks[i], T = V.target, w = this.booth.ui[i].wave;
      w.mark = T && T.deck === d && V.cue.phase !== 'none' ? { pos: d.posOfBeat(T.beat), hold: 4 * d.beat, label: T.kind === 'drop' ? '▼ DROP · FREEZE' : '▼ FREEZE' } : null;
    }
    this.hud();
  }

  private hud() {
    const V = this.vibe, T = V.temp;
    this.set('deg', `${T}°F`); this.set('lbl', V.tempLabel); this.set('crowd', `${V.crowdN} ON THE FLOOR`);
    (this.H.therm as HTMLElement).style.height = `${Math.round(100 * (1 - T / 72))}%`;
    const roomTxt = `ROOM <b>${T}°F</b>`; if (this.last.room !== roomTxt) { this.last.room = roomTxt; this.tempChip.innerHTML = roomTxt; this.tempChip.classList.toggle('cold', T < 20); }
    this.set('score', Math.floor(V.score).toLocaleString());
    this.set('combo', V.combo > 1 ? `COMBO ×${V.combo} · ${V.mult.toFixed(2)}×` : V.bestCombo > 1 ? `BEST ×${V.bestCombo}` : '');
    const c = V.cue; let big = '', sub = '', cls = '';
    if (c.phase === 'soon') { big = `${c.kind === 'drop' ? 'DROP' : 'PHRASE'} IN ${Math.ceil(c.bars - 0.001)}`; sub = 'freeze into it'; cls = 'soon'; }
    else if (c.phase === 'hold') { big = 'HOLD FREEZE'; sub = `${Math.max(1, Math.ceil(c.beats - 0.001))}`; cls = 'hold'; }
    else if (c.phase === 'holding') { const n = Math.ceil(c.beats - 0.001); big = n > 0 ? String(n) : 'NOW'; sub = 'let go on the 1'; cls = 'holding'; }
    this.set('cueBig', big); this.set('cueSub', sub); if (this.last.cueCls !== cls) { this.last.cueCls = cls; this.H.cue.className = 'cue ' + cls; }
    this.set('mix', V.mix.text); if (this.last.mixTone !== V.mix.tone) { this.last.mixTone = V.mix.tone; this.H.mix.className = 'mix ' + V.mix.tone; }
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
