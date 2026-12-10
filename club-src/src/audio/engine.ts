/* ============================================================
   THE BOOTH'S WIRING: two decks into two channels, the crossfader,
   the master; the drop pads; the recorder; FREEZE.
============================================================ */
import { Deck } from './deck';
import { Channel, Master } from './mixer';

export interface Pad { id: string; label: string; group: string; url: string; buf: AudioBuffer | null; onset: number; color?: string }

export class Sampler {
  readonly out: GainNode; pads: Pad[] = []; quant = 0.5; chop = false; volume = 0.85;
  private ctx: AudioContext; private playing: AudioBufferSourceNode[] = [];
  constructor(ctx: AudioContext) { this.ctx = ctx; this.out = ctx.createGain(); this.out.gain.value = this.volume; }
  async loadPad(p: Pad) {
    if (p.buf) return p.buf;
    const r = await fetch(p.url); const b = await this.ctx.decodeAudioData(await r.arrayBuffer());
    // where the voice starts: chops cut from there
    const d = b.getChannelData(0); let pk = 0; for (let i = 0; i < d.length; i++) pk = Math.max(pk, Math.abs(d[i]));
    let on = 0; for (let i = 0; i < d.length; i++) if (Math.abs(d[i]) > pk * 0.12) { on = Math.max(0, i / b.sampleRate - 0.005); break; }
    p.buf = b; p.onset = on; return b;
  }
  private src(buf: AudioBuffer, at: number, off = 0, dur?: number, rate = 1, gain = 1) {
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = buf; s.playbackRate.value = rate;
    g.gain.value = gain; s.connect(g).connect(this.out);
    if (dur) { g.gain.setValueAtTime(gain, at + dur - 0.004); g.gain.linearRampToValueAtTime(0, at + dur); s.start(at, off, dur + 0.01); } else s.start(at, off);
    this.playing.push(s); s.onended = () => { this.playing = this.playing.filter(x => x !== s); };
    return s;
  }
  /** fire a pad; `next(div)` gives the audio time of the next grid line from the leading deck, `beat` its length in seconds */
  async fire(p: Pad, next: (div: number) => number, beat: number) {
    const buf = await this.loadPad(p);
    const at = this.quant ? next(1 / this.quant) : this.ctx.currentTime + Math.max(0.008, (this.ctx.baseLatency || 0) + 0.006);
    if (!this.chop) { this.src(buf, at); return at; }
    // the stutter: the first syllable on sixteenths, then thirty-seconds climbing, then the whole thing on the beat
    const s16 = beat / 4, s32 = beat / 8, chunk = Math.min(0.09, s16 * 0.9);
    let t = at;
    for (let k = 0; k < 4; k++) { this.src(buf, t, p.onset, chunk, 1, 0.9); t += s16; }
    for (let k = 0; k < 8; k++) { this.src(buf, t, p.onset, Math.min(chunk, s32 * 0.92), Math.pow(2, (k * 0.6) / 12), 0.85 + 0.03 * k); t += s32; }
    this.src(buf, t, Math.max(0, p.onset - 0.005));
    return at;
  }
  stopAll() { const t = this.ctx.currentTime; for (const s of this.playing) { try { s.stop(t + 0.01); } catch { /* */ } } this.playing = []; }
}

export class Recorder {
  private rec: MediaRecorder | null = null; private chunks: Blob[] = []; started = 0; mime = '';
  constructor(private stream: MediaStream | null) {}
  get supported() { return !!this.stream && typeof MediaRecorder !== 'undefined'; }
  get on() { return !!this.rec && this.rec.state === 'recording'; }
  start() {
    if (!this.stream || this.on) return false;
    const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
    this.mime = types.find(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } }) || '';
    this.rec = new MediaRecorder(this.stream, this.mime ? { mimeType: this.mime, audioBitsPerSecond: 192000 } : undefined);
    this.chunks = []; this.rec.ondataavailable = e => { if (e.data.size) this.chunks.push(e.data); };
    this.rec.start(1000); this.started = performance.now(); return true;
  }
  stop(): Promise<Blob | null> {
    return new Promise(res => {
      if (!this.rec || this.rec.state !== 'recording') return res(null);
      this.rec.onstop = () => res(new Blob(this.chunks, { type: this.mime || 'audio/webm' }));
      this.rec.stop();
    });
  }
}

export class Engine {
  readonly ctx: AudioContext; readonly decks: [Deck, Deck]; readonly ch: [Channel, Channel]; readonly master: Master;
  readonly pads: Sampler; readonly rec: Recorder;
  xfader = 0.5; xcurve: 'smooth' | 'cut' = 'smooth'; lead: 0 | 1 = 0;
  freezing = false; freezeAt = 0; freezeBeats = 1 / 16;
  constructor() {
    const C = (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext);
    this.ctx = new C({ latencyHint: 'interactive' });
    this.master = new Master(this.ctx);
    this.decks = [new Deck(this.ctx, 'A'), new Deck(this.ctx, 'B')];
    this.ch = [new Channel(this.ctx), new Channel(this.ctx)];
    for (let i = 0; i < 2; i++) { this.decks[i].out.connect(this.ch[i].input); this.ch[i].out.connect(this.master.input); const o = this.decks[1 - i]; this.decks[i].partner = () => o; }
    this.pads = new Sampler(this.ctx); this.pads.out.connect(this.master.input);
    this.rec = new Recorder(this.master.tap ? this.master.tap.stream : null);
    this.applyX();
  }
  resume() { if (this.ctx.state !== 'running') return this.ctx.resume(); return Promise.resolve(); }
  applyX() {
    const x = this.xfader, t = this.ctx.currentTime;
    let a: number, b: number;
    if (this.xcurve === 'cut') { a = x > 0.96 ? (1 - x) / 0.04 : 1; b = x < 0.04 ? x / 0.04 : 1; }
    else { a = Math.cos(x * Math.PI / 2); b = Math.sin(x * Math.PI / 2); const n = Math.max(a, b); a /= n; b /= n; }
    this.ch[0].xf.gain.setTargetAtTime(a, t, 0.006); this.ch[1].xf.gain.setTargetAtTime(b, t, 0.006);
  }
  /** the leading deck: the one the others sync to and the pads quantize to */
  leader(): Deck | null {
    const [A, B] = this.decks;
    const live = (d: Deck) => d.playing && d.bpm > 0;
    if (live(this.decks[this.lead]) ) return this.decks[this.lead];
    if (live(A) && !live(B)) { this.lead = 0; return A; }
    if (live(B) && !live(A)) { this.lead = 1; return B; }
    return this.decks[this.lead].bpm ? this.decks[this.lead] : (A.bpm ? A : B.bpm ? B : null);
  }
  bpm() { const d = this.leader(); return d && d.bpm ? d.effBpm : 124; }
  nextGrid(div: number) { const d = this.leader(); return d && d.playing ? d.nextBeatTime(div) : this.ctx.currentTime + Math.max(0.008, (this.ctx.baseLatency || 0) + 0.006); }

  /* ---------------------------------------------------- FREEZE: every playing deck holds its last sliver, the room goes dark and cold,
     the record keeps moving underneath; let go and everything comes back exactly where it would have been */
  freezeDown() {
    if (this.freezing) return;
    this.freezing = true; this.freezeAt = this.ctx.currentTime;
    for (const d of this.decks) if (d.playing && d.bpm) d.rollOn(this.freezeBeats);
    const f = this.master.freeze.frequency, t = this.ctx.currentTime, beat = 60 / this.bpm();
    f.cancelScheduledValues(t); f.setValueAtTime(Math.min(22000, f.value), t); f.exponentialRampToValueAtTime(420, t + beat * 4);
  }
  freezeUp() {
    if (!this.freezing) return 0;
    this.freezing = false;
    for (const d of this.decks) d.rollOff();
    const f = this.master.freeze.frequency, t = this.ctx.currentTime;
    f.cancelScheduledValues(t); f.setValueAtTime(f.value, t); f.exponentialRampToValueAtTime(22000, t + 0.03);
    return t - this.freezeAt;
  }
}
