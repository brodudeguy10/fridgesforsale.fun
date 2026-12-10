/* ============================================================
   A DECK. built only from the browser's own audio parts (the site
   is plain http, where the newer audio worklets don't exist), so it
   plays on any page and any phone:
   - a forward copy and a reversed copy of the record, so it can
     scratch backwards and spin back
   - the position is never asked of the browser: the deck keeps its
     own model of where the needle is (a piecewise curve: position,
     rate, and a rate change for brakes) and every jump, loop, sync
     and scratch is scheduled against it, sample-accurate
   - tempo is vinyl style: speed and pitch move together
============================================================ */
import type { Analysis } from '../analysis/analyze';

export interface Track {
  id: string; title: string; artist: string; art?: string; crate: string;
  url?: string; blob?: Blob; duration?: number;
  analysis?: Analysis | null; meta?: Partial<Analysis>;      // meta: a crate's own exact grid, over the analyzer's guess
  hint?: Partial<Analysis>;                                  // tempo + key worked out ahead, for the table only
}
interface Seg { t0: number; p0: number; r0: number; acc: number; tEnd: number }   // position model piece
interface Voice { src: AudioBufferSourceNode; g: GainNode; rev: boolean }
const FADE = 0.004;

export class Deck {
  readonly ctx: AudioContext; readonly out: GainNode; readonly id: 'A' | 'B';
  track: Track | null = null; buf: AudioBuffer | null = null; rev: AudioBuffer | null = null; a: Analysis | null = null;
  playing = false;
  pitch = 0; range = 0.08; bend = 0;                 // tempo fader (fraction) and the nudge
  keyLock = false;                                  // stage 4: needs the secure page
  cue = 0; hot: (number | null)[] = new Array(8).fill(null);
  loop = { on: false, start: 0, end: 0, beats: 4 };
  slip: { t: number; p: number; r: number } | null = null;      // where the record would be, under a roll or a freeze
  vinyl = true; quantize = true;
  sync = false; master = false;
  onEnd?: () => void;
  private seg: Seg = { t0: 0, p0: 0, r0: 0, acc: 0, tEnd: Infinity };
  private v: Voice | null = null;
  private endTimer = 0;
  private scratch: { on: boolean; wasPlaying: boolean; target: number; lastT: number } = { on: false, wasPlaying: false, target: 0, lastT: 0 };

  constructor(ctx: AudioContext, id: 'A' | 'B') { this.ctx = ctx; this.id = id; this.out = ctx.createGain(); }

  /* ------------------------------------------------ the grid */
  get bpm() { return this.a?.bpm || 0; }
  get beat() { return this.bpm ? 60 / this.bpm : 0.5; }                       // track seconds per beat
  get first() { return this.a?.firstBeat || 0; }
  get rate() { return Math.max(0, 1 + this.pitch) * (1 + this.bend); }
  get effBpm() { return this.bpm * this.rate; }
  get duration() { return this.buf?.duration || 0; }
  beatAt(p: number) { return (p - this.first) / this.beat; }                    // fractional beat index
  posOfBeat(b: number) { return this.first + b * this.beat; }
  snap(p: number, div = 1) { if (!this.bpm) return p; const s = this.beat / div; return this.first + Math.round((p - this.first) / s) * s; }

  /* ------------------------------------------------ where the needle is */
  rateAt(t: number) { const s = this.seg; const dt = Math.min(Math.max(0, t - s.t0), s.tEnd - s.t0); return s.r0 + s.acc * dt; }
  private evalSeg(s: Seg, t: number) {
    const dt = Math.max(0, t - s.t0), dr = Math.min(dt, s.tEnd - s.t0);
    let p = s.p0 + s.r0 * dr + 0.5 * s.acc * dr * dr;
    if (dt > dr) p += (s.r0 + s.acc * dr) * (dt - dr);
    if (this.loop.on && this.loop.end > this.loop.start && p >= this.loop.end && s.p0 < this.loop.end + 1e-6) {
      const L = this.loop.end - this.loop.start; p = this.loop.start + ((p - this.loop.start) % L);
    }
    return Math.max(0, Math.min(this.duration, p));
  }
  /** where the needle is (or will be) on the newest piece of the model. before that piece starts it holds still at the
      piece's start, which is what scheduling wants: a jump queued a few ms ahead stays queued */
  posAt(t: number) { return this.evalSeg(this.seg, t); }
  /** where the needle WAS at time t. every speed change starts a new piece (a tempo ride or the glide home makes one every
      frame), so looking back (what the room heard, when a key went down) walks the pieces before this one */
  posWas(t: number) {
    if (t >= this.seg.t0) return this.posAt(t);
    for (let i = this.hist.length - 1; i >= 0; i--) if (t >= this.hist[i].t0) return this.evalSeg(this.hist[i], t);
    const s = this.hist[0] || this.seg; return Math.max(0, Math.min(this.duration, s.p0 + s.r0 * (t - s.t0)));
  }
  /** what the room hears right now (the output is a little behind the clock) */
  get now() { return this.ctx.currentTime; }
  /** how far ahead to schedule so the audio thread hasn't already rendered past it (it runs a buffer ahead of the clock) */
  get lead() { return Math.max(0.008, (this.ctx.baseLatency || 0) + 0.006); }
  get heard() { const c = this.ctx as AudioContext & { outputLatency?: number }; return this.posWas(this.now - (c.outputLatency || 0) - (c.baseLatency || 0)); }
  /** the pieces before this one, oldest first (about a second's worth at any frame rate) */
  private hist: Seg[] = [];
  private setSeg(t: number, p: number, r: number, acc = 0, tEnd = Infinity) {
    // a piece that never got to run (queued after t) is forgotten; one that ran goes in the history
    while (this.hist.length && this.hist[this.hist.length - 1].t0 >= t) this.hist.pop();
    if (this.seg.t0 < t) { this.hist.push(this.seg); if (this.hist.length > 96) this.hist.splice(0, this.hist.length - 96); }
    this.seg = { t0: t, p0: p, r0: r, acc, tEnd };
  }

  /* ------------------------------------------------ loading */
  load(track: Track, buf: AudioBuffer, a: Analysis | null) {
    this.stop(true);
    this.track = track; this.buf = buf; this.a = a; this.rev = null;
    this.loop.on = false; this.hot.fill(null); this.slip = null; this.pitch = 0; this.bend = 0; this.sync = false; this.hist = [];
    // auto cue: bar 1 when the grid is good, else the first sound
    let c = 0;
    if (a && a.bpm && a.confidence > 0.3) c = a.firstBeat;
    else { const d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > 0.02) { c = Math.max(0, i / buf.sampleRate - 0.01); break; } }
    this.cue = Math.max(0, c);
    this.setSeg(this.now, this.cue, 0);
  }
  private reversed() {
    if (this.rev || !this.buf) return this.rev!;
    const b = this.buf, r = this.ctx.createBuffer(b.numberOfChannels, b.length, b.sampleRate);
    for (let c = 0; c < b.numberOfChannels; c++) { const s = b.getChannelData(c), d = r.getChannelData(c), n = s.length; for (let i = 0; i < n; i++) d[i] = s[n - 1 - i]; }
    return (this.rev = r);
  }

  /* ------------------------------------------------ voices: a source and its little fade, so nothing clicks */
  private voice(at: number, p: number, rate: number, rev = false): Voice {
    const src = this.ctx.createBufferSource(); src.buffer = rev ? this.reversed() : this.buf!;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + FADE);
    src.connect(g).connect(this.out);
    src.playbackRate.setValueAtTime(Math.max(1e-4, Math.abs(rate)), at);
    if (!rev && this.loop.on && p < this.loop.end) { src.loop = true; src.loopStart = this.loop.start; src.loopEnd = this.loop.end; }
    const off = rev ? Math.max(0, this.duration - p) : Math.max(0, Math.min(p, this.duration - 1e-3));
    src.start(at, off);
    return { src, g, rev };
  }
  private kill(v: Voice | null, at: number) {
    if (!v) return;
    try { v.g.gain.cancelScheduledValues(at); v.g.gain.setValueAtTime(v.g.gain.value, at); v.g.gain.linearRampToValueAtTime(0, at + FADE); v.src.stop(at + FADE + 0.01); } catch { /* already gone */ }
  }
  /** jump the needle to p at audio time `at` (crossfaded), playing at the current rate */
  private jump(p: number, at = this.now + this.lead, rev = false, rate = this.rate) {
    if (!this.buf) return;
    p = Math.max(0, Math.min(this.duration - 0.01, p));
    if (this.playing || this.scratch.on) { const nv = this.voice(at, p, rate, rev); this.kill(this.v, at); this.v = nv; }
    this.setSeg(at, p, (this.playing || this.scratch.on) ? (rev ? -Math.abs(rate) : rate) : 0);
    this.watchEnd();
  }
  private watchEnd() {
    clearTimeout(this.endTimer);
    if (!this.playing || this.loop.on || !this.buf) return;
    const r = this.rateAt(this.now); if (r <= 0) return;
    const left = (this.duration - this.posAt(this.now)) / r;
    this.endTimer = window.setTimeout(() => { if (this.playing && !this.loop.on && this.posAt(this.now) >= this.duration - 0.05) { this.stop(); this.onEnd?.(); } else this.watchEnd(); }, Math.max(50, left * 1000 + 30));
  }

  /* ------------------------------------------------ transport */
  play(at = this.now + this.lead) {
    if (!this.buf || this.playing) return;
    const p = this.inPhase(at, this.posAt(at)); this.playing = true;
    this.v = this.voice(at, p, this.rate); this.setSeg(at, p, this.rate); this.watchEnd();
  }
  stop(hard = false) {
    if (!this.playing && !this.v) return;
    const t = this.now, p = this.posAt(t);
    this.kill(this.v, t); this.v = null; this.playing = false; this.setSeg(t, p, 0); clearTimeout(this.endTimer);
    if (hard) this.slip = null;
  }
  toggle() { this.playing ? this.stop() : this.play(); }
  /** speed changes (fader, nudge, sync): from now on */
  applyRate(at = this.now) {
    if (!this.playing || this.scratch.on || !this.v) return;
    const p = this.posAt(at), r = this.rate;
    this.v.src.playbackRate.cancelScheduledValues(at); this.v.src.playbackRate.setValueAtTime(Math.max(1e-4, r), at);
    this.setSeg(at, p, r); this.watchEnd();
    if (this.slip) this.slip = { t: at, p: this.slipPos(at), r };
  }
  setPitch(f: number) { this.pitch = Math.max(-this.range, Math.min(this.range, f)); this.applyRate(); }
  setBend(b: number) { this.bend = b; this.applyRate(); }

  /* the cue button, the way a CDJ does it: paused, it sets the cue (and plays while held); playing, it goes back */
  cueDown() {
    if (!this.buf) return;
    if (this.playing) { this.stop(); this.jump(this.cue); return; }
    const p = this.posAt(this.now);
    if (Math.abs(p - this.cue) > 0.02) this.cue = this.quantize ? this.snap(p) : p;
    this.jump(this.cue); this.play(); this.cueHeld = true;
  }
  cueHeld = false;                                 // the cue button is down and the record plays under it
  cueUp() { if (this.cueHeld) { this.cueHeld = false; this.stop(); this.jump(this.cue); } }
  holdCue() { this.cueHeld = false; }               // pressing play while holding cue keeps it going

  /* next beat boundary, in audio time (for quantized jumps) */
  nextBeatTime(div = 1) {
    const t = this.now + this.lead; if (!this.bpm || !this.playing) return t;
    const p = this.posAt(t), b = this.beatAt(p) * div, nb = Math.ceil(b + 1e-4) / div;
    return t + (this.posOfBeat(nb) - p) / Math.max(1e-3, this.rateAt(t));
  }
  /** jump keeping the beat: on the next beat if quantized and playing */
  jumpTo(p: number) {
    if (!this.buf) return;
    if (this.playing && this.quantize && this.bpm) {
      const at = this.nextBeatTime(), here = this.posAt(at), ph = this.beatAt(here) - Math.round(this.beatAt(here));
      this.jump(p + ph * this.beat, at);
    } else this.jump(p);
  }
  hotCue(i: number) {
    if (!this.buf) return;
    if (this.hot[i] == null) { const p = this.heard; this.hot[i] = this.quantize ? this.snap(p) : p; return 'set'; }
    if (!this.playing) { this.jump(this.hot[i]!); this.play(); } else this.jumpTo(this.hot[i]!);
    return 'jump';
  }
  clearHot(i: number) { this.hot[i] = null; }
  beatJump(n: number) { if (!this.buf || !this.bpm) return; const at = this.playing ? this.now + this.lead : this.now; this.jump(this.posAt(at) + n * this.beat, at); }
  seekFraction(f: number) { this.jump(f * this.duration); }

  /* ------------------------------------------------ loops */
  setLoop(start: number, end: number) {
    this.loop = { ...this.loop, on: true, start, end };
    if (this.v && !this.v.rev) { this.v.src.loop = true; this.v.src.loopStart = start; this.v.src.loopEnd = end; }
    // if the needle is already past the end, bring it in, on the beat
    if (this.posAt(this.now) >= end) this.jump(start + (this.posAt(this.now) - start) % (end - start));
    clearTimeout(this.endTimer);
  }
  autoLoop(beats = this.loop.beats) {
    if (!this.buf) return;
    this.loop.beats = beats;
    const L = beats * this.beat, p = this.posAt(this.now + this.lead);
    const s = this.bpm && this.quantize ? this.first + Math.floor((p - this.first) / Math.min(L, this.beat) + 1e-6) * Math.min(L, this.beat) : p;
    this.setLoop(s, s + L);
  }
  exitLoop() {
    if (!this.loop.on) return;
    const t = this.now, p = this.posAt(t); this.loop.on = false;
    if (this.v && !this.v.rev) this.v.src.loop = false;
    this.setSeg(t, p, this.playing ? this.rate : 0); this.watchEnd();
  }
  loopSize(f: number) {
    if (!this.loop.on) { this.loop.beats = Math.max(1 / 32, Math.min(64, this.loop.beats * f)); return; }
    const nb = Math.max(1 / 32, Math.min(64, this.loop.beats * f)); this.loop.beats = nb;
    this.setLoop(this.loop.start, this.loop.start + nb * this.beat);
  }

  /* ------------------------------------------------ rolls and slip: the record keeps moving underneath */
  private slipPos(t: number) { const s = this.slip!; return s.p + s.r * (t - s.t); }
  /** where the record really is at time t: under a roll or a FREEZE, that's the slip position, not what you hear */
  truePos(t: number) { return this.slip ? this.slipPos(t) : this.posWas(t); }
  rollOn(beats: number) {
    if (!this.buf || !this.playing || !this.bpm) return;
    const t = this.now + this.lead;
    if (!this.slip) this.slip = { t, p: this.posAt(t), r: this.rate };
    const L = beats * this.beat, p = this.posAt(t);
    const s = this.first + Math.floor((p - this.first) / L + 1e-6) * L;
    this.loop = { ...this.loop, on: true, start: s, end: s + L };
    this.jump(s + ((p - s) % L), t);
  }
  rollOff() {
    if (!this.slip) return;
    const t = this.now + this.lead, back = this.slipPos(t);
    this.slip = null; this.loop.on = false;
    if (this.playing) this.jump(back, t); else this.setSeg(t, back, 0);
  }
  get slipping() { return !!this.slip; }

  /* ------------------------------------------------ sync: to another deck's tempo and beat */
  /** set by the engine: the other deck, to start in phase with while SYNC is on */
  partner?: () => Deck | null;
  /** with SYNC on and the other deck playing, nudge a start position to land on its beat */
  private inPhase(at: number, p: number) {
    const m = this.sync ? this.partner?.() : null;
    if (!m || !m.playing || !m.bpm || !this.bpm || this.scratch.on) return p;
    // both grids trusted: line the bars up (downbeat on downbeat). otherwise just the beat
    const bar = (this.a?.confidence ?? 0) > 0.3 && (m.a?.confidence ?? 0) > 0.3 ? 4 : 1;
    const md = (x: number) => ((x % bar) + bar) % bar;
    let d = md(m.beatAt(m.posAt(at))) - md(this.beatAt(p)); d -= bar * Math.round(d / bar);
    return Math.max(0, p + d * this.beat);
  }
  /** tempo only: follow the leader's speed without touching the beat (used every frame while SYNC is on) */
  matchRate(m: Deck) {
    if (!this.bpm || !m.bpm) return;
    let target = m.effBpm / this.bpm;
    for (const k of [0.5, 2]) if (Math.abs(target * k - 1) < Math.abs(target - 1)) target *= k;
    const need = target / (1 + this.bend) - 1;
    if (Math.abs(need - this.pitch) < 1e-6) return;
    if (Math.abs(need) > this.range) this.range = [0.08, 0.16, 0.5].find(r => r >= Math.abs(need)) || 0.5;
    this.pitch = need; this.applyRate();
  }
  syncTo(m: Deck) {
    if (!this.bpm || !m.bpm) return;
    let target = m.effBpm / this.bpm;
    // a track at half or double time syncs to the nearest sensible multiple
    for (const k of [0.5, 2]) if (Math.abs(target * k - 1) < Math.abs(target - 1)) target *= k;
    const need = target / (1 + this.bend) - 1;
    if (Math.abs(need) > this.range) this.range = [0.08, 0.16, 0.5].find(r => r >= Math.abs(need)) || 0.5;
    this.pitch = need; this.applyRate();
    if (this.playing && m.playing) this.alignTo(m);
  }
  alignTo(m: Deck) {
    const at = this.now + 0.03;
    const fm = m.beatAt(m.posAt(at)), fd = this.beatAt(this.posAt(at));
    let d = (fm - Math.floor(fm)) - (fd - Math.floor(fd)); d -= Math.round(d);
    if (Math.abs(d) < 0.004) return;
    this.jump(this.posAt(at) + d * this.beat, at);
  }

  /** the grid's 1 is somewhere else: make the beat (or half beat) nearest p the downbeat. fixes a grid that counts
   *  from the wrong beat, and one that sits on the offbeats (offbeat basslines can fool the analyzer) */
  setDownbeat(p: number) {
    if (!this.a || !this.bpm) return false;
    const b = Math.round(this.beatAt(p) * 2) / 2; let f = this.posOfBeat(b); const bar = 4 * this.beat;
    while (f - bar >= -0.02) f -= bar; while (f < -0.02) f += bar;
    this.a.firstBeat = f; this.a.confidence = Math.max(this.a.confidence, 0.31);
    return true;
  }

  /* ------------------------------------------------ the platter: scratch, brake, spinback */
  scratchStart() {
    if (!this.buf) return;
    const t = this.now; this.scratch = { on: true, wasPlaying: this.playing, target: this.posAt(t), lastT: t };
    if (!this.playing) { this.playing = false; }
    // hand on the record: hold still until it moves
    const p = this.posAt(t); this.kill(this.v, t); this.v = this.voice(t, p, 1e-4); this.setSeg(t, p, 0);
    clearTimeout(this.endTimer);
  }
  /** the hand moved the record by dp track seconds */
  scratchMove(dp: number) {
    if (!this.scratch.on || !this.buf) return;
    const t = this.now; this.scratch.target = Math.max(0, Math.min(this.duration, this.scratch.target + dp));
    const p = this.posAt(t), err = this.scratch.target - p;
    const vel = Math.max(-6, Math.min(6, err / 0.035));      // chase the hand over ~35 ms
    const rev = vel < 0, mag = Math.max(1e-4, Math.abs(vel));
    if (!this.v || this.v.rev !== rev) { const nv = this.voice(t, p, mag, rev); this.kill(this.v, t); this.v = nv; }
    else { this.v.src.playbackRate.cancelScheduledValues(t); this.v.src.playbackRate.setValueAtTime(mag, t); }
    this.setSeg(t, p, rev ? -mag : mag);
    this.scratch.lastT = t;
  }
  scratchIdle() {                    // no movement this frame: the record sits under the hand
    if (!this.scratch.on) return;
    if (this.now - this.scratch.lastT > 0.03) this.scratchMove(0);
  }
  scratchEnd() {
    if (!this.scratch.on) return;
    const t = this.now, p = this.posAt(t); this.scratch.on = false;
    this.kill(this.v, t); this.v = null; this.setSeg(t, p, 0);
    if (this.scratch.wasPlaying) { this.playing = false; this.play(t + 0.002); } else this.playing = false;
  }
  get scratching() { return this.scratch.on; }
  brake(seconds = 1.2) {
    if (!this.playing || !this.v || this.v.rev) return;
    const t = this.now, p = this.posAt(t), r = this.rate;
    this.v.src.playbackRate.cancelScheduledValues(t); this.v.src.playbackRate.setValueAtTime(r, t); this.v.src.playbackRate.linearRampToValueAtTime(1e-4, t + seconds);
    this.setSeg(t, p, r, -r / seconds, t + seconds);
    const v = this.v; this.v = null; this.playing = false; clearTimeout(this.endTimer);
    setTimeout(() => { this.kill(v, this.now); this.setSeg(this.now, this.posAt(this.now), 0); }, seconds * 1000 + 20);
  }
  spinback(seconds = 1.1) {
    if (!this.buf) return;
    const t = this.now, p = this.posAt(t); this.kill(this.v, t);
    const v = this.voice(t, p, 3.2, true);
    v.src.playbackRate.setValueAtTime(3.2, t); v.src.playbackRate.linearRampToValueAtTime(1e-4, t + seconds);
    this.setSeg(t, p, -3.2, 3.2 / seconds, t + seconds);
    this.v = null; this.playing = false; clearTimeout(this.endTimer);
    setTimeout(() => { this.kill(v, this.now); this.setSeg(this.now, this.posAt(this.now), 0); }, seconds * 1000 + 20);
  }
}
