/* ============================================================
   THE VIBE: what the room thinks of your set.
   the room's temperature is the crowd: 72°F is a dead room,
   0°F is FROZEN SOLID. the music warms or cools it by itself
   (a drop does more than an intro); what you do on top moves it:
   - FREEZE into a drop and let go on its 1: judged to the ms
   - blends that stay on the beat, cuts on the phrase, bass swaps
   - trainwrecks, dead air, a limiter screaming, one record forever
   no falling notes. it's a DJ set. the game is listening.
============================================================ */
import type { Engine, Pad } from '../audio/engine';
import type { Deck } from '../audio/deck';

export type Tone = 'ice' | 'go' | 'hot' | 'bad' | 'dim';
export interface Pop { text: string; sub?: string; pts?: number; tone: Tone; big?: boolean }
export type Burst = 'perfect' | 'great' | 'good' | 'drop' | 'bad';
export type React = 'cheer' | 'boo' | 'hands' | 'jump';
export interface Target { deck: Deck; beat: number; kind: 'drop' | 'phrase' }
export interface Cue { phase: 'none' | 'soon' | 'hold' | 'holding'; bars: number; beats: number; kind: 'drop' | 'phrase' }

const WINDOWS = { perfect: 0.035, great: 0.07, good: 0.12 };
const SECTION_HEAT: Record<string, number> = { drop: 0.95, build: 0.72, phrase: 0.6, intro: 0.5, break: 0.55, outro: 0.45, none: 0.25 };
const camOk = (a?: string, b?: string) => { if (!a || !b) return false; const na = parseInt(a), nb = parseInt(b), la = a.slice(-1), lb = b.slice(-1); return na === nb || (la === lb && (Math.abs(na - nb) === 1 || Math.abs(na - nb) === 11)); };

export class Vibe {
  hype = 0.22; score = 0; combo = 0; bestCombo = 0; crowdN = 12;
  pop: (p: Pop) => void = () => {}; burst: (k: Burst) => void = () => {}; react: (k: React, share: number, beats: number) => void = () => {};
  // what the HUD and the room read every frame
  dom: Deck | null = null; section = 'none'; build = 0; wA = 0; wB = 0; beat = NaN; bpm = 0;
  mix: { text: string; tone: Tone } = { text: '', tone: 'dim' };
  target: Target | null = null; cue: Cue = { phase: 'none', bars: 0, beats: 0, kind: 'drop' };
  started = false;                                  // nothing counts until the first record plays
  assist = false;                                   // the bartender is mixing: her blends aren't your points, her mistakes aren't yours
  meltdown = false; wrecks = 0;
  private armed: Target | null = null; private freezeDeck: Deck | null = null; private freezeT = 0;
  private overlap = { beats: 0, locked: 0, wreck: false, keyOk: true };
  private wreckT = 0; private wrecking = false; private deadT = 0; private dead = false; private loudT = 0; private loud = false;
  private lastDom: Deck | null = null; private domTrack = ''; private domSince = 0; private boredSaid = false;
  private played = new Set<string>(); private pads: number[] = []; private lastSection = ''; private droppedOn = -1;
  private mbuf: Float32Array<ArrayBuffer> | null = null; private now = 0;

  constructor(private E: Engine) {}

  get temp() { return Math.round(72 * Math.pow(1 - Math.min(1, Math.max(0, this.hype)), 0.9)); }
  get tempLabel() {
    const t = this.temp;
    return t >= 62 ? 'WARM. NOBODY IS MOVING' : t >= 48 ? 'COOLING DOWN' : t >= 34 ? 'COLD' : t >= 18 ? 'ICE COLD' : t >= 1 ? 'FREEZING' : 'FROZEN SOLID';
  }
  get mult() { return 1 + Math.min(this.combo, 8) * 0.25; }
  private add(pts: number) { const p = Math.round(pts * this.mult); this.score += p; return p; }
  private heat(d: number) { this.hype = Math.min(1, Math.max(0, this.hype + d)); }
  private comboUp() { this.combo++; this.bestCombo = Math.max(this.bestCombo, this.combo); }
  private comboBreak() { if (this.combo >= 3) this.pop({ text: 'COMBO BROKEN', sub: `x${this.combo}`, tone: 'dim' }); this.combo = 0; }

  /** the phrase a deck is in right now, and how far through it */
  private where(d: Deck) {
    const a = d.a; if (!a || !d.bpm) return { kind: 'none', prog: 0, beat: NaN };
    const beat = d.beatAt(d.heard), bar = beat / 4, ph = a.phrases || [];
    let k = -1; for (let i = 0; i < ph.length; i++) if (ph[i].bar <= bar + 1e-6) k = i;
    if (k < 0) return { kind: 'intro', prog: 0, beat };
    const end = k + 1 < ph.length ? ph[k + 1].bar : Math.ceil(d.duration / (4 * d.beat));
    return { kind: ph[k].kind as string, prog: Math.min(1, (bar - ph[k].bar) / Math.max(1, end - ph[k].bar)), beat };
  }
  /** the next moment worth freezing into on deck d */
  private nextTarget(d: Deck, beat: number): Target | null {
    const a = d.a; if (!a || !d.bpm || a.variable || a.confidence < 0.3) return null;
    const ph = a.phrases || [], bar = beat / 4;
    const drop = ph.find(p => p.kind === 'drop' && p.bar > bar - 0.02);
    if (drop && drop.bar - bar <= 8) return { deck: d, beat: drop.bar * 4, kind: 'drop' };
    if (!ph.some(p => p.kind === 'drop')) { const nb = Math.ceil((bar + 0.02) / 16) * 16; if (nb - bar <= 4) return { deck: d, beat: nb * 4, kind: 'phrase' }; }
    return null;
  }

  loaded(t: { id: string }) { void t; }
  padFired(p: Pad, at: number) {
    const now = performance.now(); this.pads = this.pads.filter(x => now - x < 60000); this.pads.push(now);
    if (this.pads.length > 12 && this.pads.length % 4 === 1) { this.pop({ text: 'EASY ON THE DROPS', tone: 'bad' }); this.heat(-0.02); return; }
    const d = this.dom; if (!d || !d.bpm) return;
    const b = d.beatAt(d.truePos(at)); const off = Math.abs(b / 4 - Math.round(b / 4)) * 4;
    if (off < 0.06 && (this.section === 'drop' || this.section === 'build')) { const pts = this.add(40); this.pop({ text: p.label.toUpperCase().slice(0, 18), sub: 'ON THE 1', pts, tone: 'ice' }); this.heat(0.006); }
  }

  /* ------------------------------------------------ FREEZE */
  freezeDown(ts?: number) {
    this.freezeT = ts && performance.now() - ts < 250 ? ts : performance.now(); this.freezeDeck = this.dom;
    this.armed = this.target && this.target.deck === this.dom && this.cue.bars <= 2.02 && this.cue.bars > 0 ? this.target : null;
  }
  /** call BEFORE the engine lets go: the decks are still rolling, the slip position is still the truth */
  release(ts?: number) {
    const d = this.freezeDeck, E = this.E; if (!d || !d.bpm || !this.started) return;
    // ts: when the key or button actually went up. a busy frame can sit on an event for a while; don't make the player pay for it
    const lag = ts ? Math.min(0.25, Math.max(0, (performance.now() - ts) / 1000)) : 0;
    const held = (performance.now() - lag * 1000 - this.freezeT) / 1000, spb = 60 / d.effBpm;
    const lat = (E.ctx.outputLatency || 0) + (E.ctx.baseLatency || 0);
    const b = d.beatAt(d.truePos(E.ctx.currentTime - lat - lag));
    const T = this.armed; this.armed = null;
    if (T) {
      const err = (b - T.beat) * spb, ae = Math.abs(err), ms = Math.round(err * 1000);
      const drop = T.kind === 'drop', k = drop ? 1 : 0.5;
      if (held < spb * 0.75) { this.pop({ text: 'TOO QUICK', sub: 'hold it longer than a beat', tone: 'dim' }); return; }
      if (ae <= WINDOWS.perfect) { this.comboUp(); const pts = this.add(1000 * k); this.heat(0.12 * k); this.pop({ text: drop ? 'PERFECT FREEZE' : 'PERFECT', sub: `${ms > 0 ? '+' : ''}${ms} ms`, pts, tone: 'ice', big: true }); this.burst('perfect'); this.react('cheer', 0.95, 2); this.droppedOn = T.beat; }
      else if (ae <= WINDOWS.great) { this.comboUp(); const pts = this.add(600 * k); this.heat(0.08 * k); this.pop({ text: 'GREAT FREEZE', sub: `${ms > 0 ? '+' : ''}${ms} ms`, pts, tone: 'go', big: true }); this.burst('great'); this.react('cheer', 0.75, 2); this.droppedOn = T.beat; }
      else if (ae <= WINDOWS.good) { this.comboUp(); const pts = this.add(300 * k); this.heat(0.04 * k); this.pop({ text: 'GOOD FREEZE', sub: `${ms > 0 ? '+' : ''}${ms} ms`, pts, tone: 'go' }); this.burst('good'); this.react('cheer', 0.45, 2); this.droppedOn = T.beat; }
      else { this.comboBreak(); this.heat(-0.03); this.pop({ text: err < 0 ? 'EARLY' : 'LATE', sub: `${Math.abs(ms)} ms ${err < 0 ? 'before' : 'after'} the drop`, tone: 'bad' }); this.react('boo', 0.2, 2); }
      return;
    }
    // a freeze anywhere else: the crowd only cares if you land it on a bar
    if (held < spb * 0.75) return;
    const off = (b / 4 - Math.round(b / 4)) * 4 * spb;
    if (Math.abs(off) <= 0.06) { const pts = this.add(120); this.heat(0.01); this.pop({ text: 'CLEAN FREEZE', sub: 'on the 1', pts, tone: 'ice' }); this.react('jump', 0.3, 1); }
    else if (Math.abs(off) > spb * 0.3) { this.heat(-0.012); this.pop({ text: 'OFF THE GRID', sub: 'let go on a 1', tone: 'dim' }); }
  }

  /* ------------------------------------------------ every frame */
  update(dt: number) {
    const E = this.E; this.now += dt;
    const g = [0, 1].map(i => (E.decks[i].playing && E.decks[i].buf ? E.ch[i].fader.gain.value * E.ch[i].xf.gain.value : 0));
    const aud = g.map(x => x > 0.12);
    this.wA = Math.min(1, g[0]); this.wB = Math.min(1, g[1]);
    const di = aud[0] && aud[1] ? (g[0] >= g[1] ? 0 : 1) : aud[0] ? 0 : aud[1] ? 1 : -1;
    const dom: Deck | null = di === 0 ? E.decks[0] : di === 1 ? E.decks[1] : null; this.dom = dom;
    if (dom && !this.started) { this.started = true; }
    // where the floor is in the record
    if (dom) {
      const w = this.where(dom); this.section = w.kind; this.build = w.kind === 'build' ? w.prog : 0; this.beat = w.beat; this.bpm = dom.effBpm;
      if (w.kind === 'drop' && this.lastSection === 'build' && !E.freezing) {
        // the drop hit. if you froze into it, the freeze already threw the party
        const dropBeat = Math.floor(w.beat / 4) * 4; if (this.droppedOn !== dropBeat) { this.burst('drop'); this.react('hands', 0.6, 4); }
      }
      this.lastSection = w.kind;
      // what's coming
      const T = E.freezing ? this.armed : this.nextTarget(dom, w.beat);
      this.target = T;
      if (T && isFinite(w.beat)) {
        const tb = T.deck === dom ? dom.beatAt(dom.truePos(E.ctx.currentTime - (E.ctx.outputLatency || 0) - (E.ctx.baseLatency || 0))) : w.beat;
        const beats = T.beat - tb, bars = beats / 4;
        this.cue = { phase: E.freezing ? (this.armed ? 'holding' : 'none') : bars <= 1.02 ? 'hold' : 'soon', bars, beats, kind: T.kind };
        if (beats < -0.6 && !E.freezing) this.cue.phase = 'none';
      } else this.cue = { phase: 'none', bars: 0, beats: 0, kind: 'drop' };
    } else { this.section = 'none'; this.build = 0; this.target = null; this.cue = { phase: 'none', bars: 0, beats: 0, kind: 'drop' }; this.beat = NaN; }

    // both decks on the floor: are they together?
    let mixText = '', mixTone: Tone = 'dim';
    if (aud[0] && aud[1] && !E.freezing) {
      const [A, B] = E.decks; this.overlap.beats += dt * (A.effBpm || 120) / 60;
      const judgeable = A.bpm && B.bpm && A.a && B.a && !A.a.variable && !B.a.variable && A.a.confidence > 0.3 && B.a.confidence > 0.3;
      if (judgeable) {
        let ratio = A.effBpm / B.effBpm; while (ratio > 1.5) ratio /= 2; while (ratio < 0.75) ratio *= 2;
        const tempoOff = Math.abs(ratio - 1);
        const fa = A.beatAt(A.heard), fb = B.beatAt(B.heard); let dph = (fa - fb) % 1; if (dph > 0.5) dph -= 1; if (dph < -0.5) dph += 1;
        const ms = Math.abs(dph) * 60 / A.effBpm * 1000;
        const bad = tempoOff > 0.012 || ms > 45;
        if (bad) this.wreckT += dt; else { this.wreckT = Math.max(0, this.wreckT - dt * 2); this.overlap.locked += dt * A.effBpm / 60; }
        if (this.assist) this.wreckT = 0;
        if (this.wreckT > 1.2 * 60 / A.effBpm * 1.5 && !this.wrecking) { this.wrecks++; this.wrecking = true; this.overlap.wreck = true; this.comboBreak(); this.pop({ text: 'TRAINWRECK', sub: tempoOff > 0.012 ? 'the tempos don\'t match' : 'the beats aren\'t lined up', tone: 'bad', big: true }); this.react('boo', 0.35, 4); this.burst('bad'); }
        if (this.wrecking) { this.heat(-0.035 * dt); if (this.wreckT <= 0.05) this.wrecking = false; }
        mixText = tempoOff > 0.012 ? `TEMPO OFF ${(tempoOff * 100).toFixed(1)}%` : ms < 12 ? `LOCKED · ${ms.toFixed(1)} ms` : ms < 25 ? `TIGHT · ${ms.toFixed(0)} ms` : ms <= 45 ? `LOOSE · ${ms.toFixed(0)} ms` : `OFF THE BEAT · ${ms.toFixed(0)} ms`;
        mixTone = tempoOff > 0.012 || ms > 45 ? 'bad' : ms < 25 ? 'go' : 'hot';
        this.overlap.keyOk = camOk(A.a!.camelot, B.a!.camelot);
      } else { mixText = 'LIVE RECORD · BY EAR'; mixTone = 'dim'; }
    } else if (!aud[0] || !aud[1]) { if (!E.freezing) { this.wreckT = 0; this.wrecking = false; } }
    this.mix = { text: mixText, tone: mixTone };

    // a new record takes the floor: judge the transition
    if (dom && this.lastDom && dom !== this.lastDom && dom.track && dom.track.id !== this.domTrack) this.transition(this.lastDom, dom);
    if (dom && dom.track && dom.track.id !== this.domTrack) { this.domTrack = dom.track.id; this.domSince = this.now; this.boredSaid = false; if (!this.played.has(dom.track.id)) { this.played.add(dom.track.id); if (this.played.size > 1) this.heat(0.02); } }
    if (dom) this.lastDom = dom;
    if (!(aud[0] && aud[1])) this.overlap = { beats: 0, locked: 0, wreck: false, keyOk: true };

    // dead air and a limiter screaming
    const m = E.master.meter, buf = this.mbuf && this.mbuf.length === m.fftSize ? this.mbuf : (this.mbuf = new Float32Array(m.fftSize));
    m.getFloatTimeDomainData(buf); let pk = 0; for (let i = 0; i < buf.length; i += 4) pk = Math.max(pk, Math.abs(buf[i]));
    const silent = pk < 0.004;
    if (this.started && silent && !E.freezing) { this.deadT += dt; if (this.deadT > 1.5 && !this.dead) { this.dead = true; this.wrecks++; this.comboBreak(); this.pop({ text: 'DEAD AIR', sub: 'the room is waiting', tone: 'bad', big: true }); this.react('boo', 0.5, 4); } }
    else { this.deadT = 0; this.dead = false; }
    if (this.dead) this.heat(-0.05 * dt);
    const red = E.master.limiter.reduction;
    if (red < -9) { this.loudT += dt; if (this.loudT > 1.2 && !this.loud) { this.loud = true; this.pop({ text: 'TOO LOUD', sub: 'the limiter is crying. pull a fader down', tone: 'bad' }); } } else { this.loudT = Math.max(0, this.loudT - dt); if (this.loudT === 0) this.loud = false; }
    if (this.loud) this.heat(-0.012 * dt);

    // the music does its own work: a drop pulls the room down to freezing, an intro doesn't
    if (dom && !this.dead) {
      const tgt = SECTION_HEAT[this.section] ?? 0.5;
      if (this.hype < tgt) this.heat(Math.min(0.02, (tgt - this.hype) * 0.025) * dt * (E.freezing ? 0 : 1));
      else this.heat(-0.004 * dt);
      // one record for too long
      if (this.now - this.domSince > 240) { this.heat(-0.003 * dt); if (!this.boredSaid) { this.boredSaid = true; this.pop({ text: 'THEY WANT SOMETHING NEW', sub: 'same record for 4 minutes', tone: 'dim' }); } }
      this.score += dt * this.crowdN * this.hype * 1.5;
    } else if (this.started && !dom) this.heat(-0.01 * dt);
  }

  /** the old record hands the floor to the new one */
  private transition(from: Deck, to: Deck) {
    if (this.assist) { this.pop({ text: 'NEW RECORD', sub: `the bartender brings in ${to.track?.title || 'the next one'}`, tone: 'dim' }); return; }
    const o = this.overlap, E = this.E, ti = E.decks.indexOf(to), fi = E.decks.indexOf(from);
    const lowGone = (i: number) => E.ch[i].kill.lo || E.ch[i].eq.lo <= 0.25, lowUp = (i: number) => !E.ch[i].kill.lo && E.ch[i].eq.lo >= 0.4;
    const subs: string[] = []; let pts = 0, heat = 0;
    if (o.wreck) { this.pop({ text: 'MESSY BLEND', sub: 'it trainwrecked on the way', tone: 'dim' }); return; }
    if (o.beats >= 16 && o.locked >= o.beats * 0.75) { pts += o.beats >= 32 ? 600 : 400; heat += 0.05; subs.push(o.beats >= 32 ? 'LONG BLEND' : 'SMOOTH BLEND'); }
    else if (o.beats >= 3 && o.locked >= o.beats * 0.6) { pts += 200; heat += 0.03; subs.push('QUICK BLEND'); }
    else if (o.beats < 3) {
      const w = to.a && to.bpm ? to.beatAt(to.heard) / 4 : NaN, onPhrase = to.a?.phrases?.some(p => Math.abs(p.bar - w) < 0.2) || Math.abs(w / 8 - Math.round(w / 8)) * 8 < 0.2;
      if (onPhrase) { pts += 250; heat += 0.025; subs.push('CLEAN CUT'); } else subs.push('CUT');
    }
    if (o.beats >= 4 && lowGone(fi) && lowUp(ti)) { pts += 200; heat += 0.02; subs.push('BASS SWAP'); }
    if (o.beats >= 4 && o.keyOk && from.a && to.a) { pts += 150; subs.push('IN KEY'); }
    if (!pts) { this.pop({ text: subs[0] || 'NEW RECORD', sub: to.track?.title, tone: 'dim' }); return; }
    this.comboUp(); const got = this.add(pts); this.heat(heat);
    this.pop({ text: subs[0], sub: subs.slice(1).join(' · ') || to.track?.title, pts: got, tone: 'go', big: pts >= 400 });
    this.react('jump', 0.3, 1);
  }
}
