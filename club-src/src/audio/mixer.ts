/* ============================================================
   THE MIXER: two channels into the master.
   per channel: trim, a three-band isolator (real kills, crossover
   filters, not shelving eq), the filter knob (low-pass left,
   high-pass right), the channel fader, the crossfader. the master:
   the beat fx, the FREEZE filter, the volume, a limiter, the meters
   and a tap for the recorder.
============================================================ */
export class Channel {
  readonly input: GainNode; readonly out: GainNode;
  readonly trim: GainNode; readonly lo: GainNode; readonly mid: GainNode; readonly hi: GainNode;
  readonly lp: BiquadFilterNode; readonly hp: BiquadFilterNode; readonly fader: GainNode; readonly xf: GainNode;
  readonly meter: AnalyserNode;
  eq = { lo: 0.5, mid: 0.5, hi: 0.5 }; kill = { lo: false, mid: false, hi: false };
  filter = 0.5; level = 0.8; trimDb = 0;
  constructor(ctx: AudioContext) {
    this.input = ctx.createGain(); this.trim = ctx.createGain();
    const bq = (type: BiquadFilterType, f: number) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = Math.SQRT1_2; return b; };
    // linkwitz-riley 4th order: two butterworths in a row, the same frequency
    const lo1 = bq('lowpass', 220), lo2 = bq('lowpass', 220);
    const hi1 = bq('highpass', 2600), hi2 = bq('highpass', 2600);
    const m1 = bq('highpass', 220), m2 = bq('highpass', 220), m3 = bq('lowpass', 2600), m4 = bq('lowpass', 2600);
    this.lo = ctx.createGain(); this.mid = ctx.createGain(); this.hi = ctx.createGain();
    const sum = ctx.createGain();
    this.input.connect(this.trim);
    this.trim.connect(lo1).connect(lo2).connect(this.lo).connect(sum);
    this.trim.connect(hi1).connect(hi2).connect(this.hi).connect(sum);
    this.trim.connect(m1).connect(m2).connect(m3).connect(m4).connect(this.mid).connect(sum);
    this.lp = ctx.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 22000; this.lp.Q.value = 1.1;
    this.hp = ctx.createBiquadFilter(); this.hp.type = 'highpass'; this.hp.frequency.value = 10; this.hp.Q.value = 1.1;
    this.fader = ctx.createGain(); this.xf = ctx.createGain(); this.out = ctx.createGain();
    this.meter = ctx.createAnalyser(); this.meter.fftSize = 1024; this.meter.smoothingTimeConstant = 0.5;
    sum.connect(this.lp).connect(this.hp).connect(this.fader).connect(this.xf).connect(this.out);
    sum.connect(this.meter);
    this.apply(ctx.currentTime);
  }
  /** knob 0..1 to gain: 0 = kill, 0.5 = flat, 1 = +6 dB */
  static eqGain(k: number) { return k <= 0.02 ? 0 : k < 0.5 ? Math.pow(k / 0.5, 2.2) : 1 + (k - 0.5) * 2 * (Math.pow(10, 6 / 20) - 1); }
  apply(t: number) {
    const set = (p: AudioParam, v: number) => { p.cancelScheduledValues(t); p.setTargetAtTime(v, t, 0.012); };
    set(this.lo.gain, this.kill.lo ? 0 : Channel.eqGain(this.eq.lo));
    set(this.mid.gain, this.kill.mid ? 0 : Channel.eqGain(this.eq.mid));
    set(this.hi.gain, this.kill.hi ? 0 : Channel.eqGain(this.eq.hi));
    set(this.trim.gain, Math.pow(10, this.trimDb / 20));
    // filter knob: left of centre closes a low-pass, right opens a high-pass
    const f = this.filter, dead = 0.03;
    set(this.lp.frequency, f < 0.5 - dead ? 60 * Math.pow(22000 / 60, (f / (0.5 - dead)) ** 1.3) : 22000);
    set(this.hp.frequency, f > 0.5 + dead ? 10 * Math.pow(9000 / 10, ((f - 0.5 - dead) / (0.5 - dead)) ** 0.8) : 10);
    set(this.fader.gain, this.level <= 0.001 ? 0 : Math.pow(this.level, 1.6));
  }
  levelDb() {
    const d = new Float32Array(this.meter.fftSize); this.meter.getFloatTimeDomainData(d);
    let p = 0; for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > p) p = a; }
    return 20 * Math.log10(p + 1e-6);
  }
}

export type FxKind = 'ECHO' | 'REVERB' | 'FLANGER' | 'FILTER' | 'CRUSH';
export const FX_KINDS: FxKind[] = ['ECHO', 'REVERB', 'FLANGER', 'FILTER', 'CRUSH'];

/* the beat fx: everything synced to the master tempo. echo and reverb are sends, so switching them off lets the tail ring */
export class BeatFx {
  readonly input: GainNode; readonly out: GainNode;
  private ctx: AudioContext; private dry: GainNode; private send: GainNode; private wet: GainNode;
  private delay: DelayNode; private fb: GainNode; private fbFilter: BiquadFilterNode; private fbHp: BiquadFilterNode;
  private verb: ConvolverNode; private flDelay: DelayNode; private flLfo: OscillatorNode; private flDepth: GainNode; private flFb: GainNode;
  private af: BiquadFilterNode; private afLfo: OscillatorNode; private afDepth: GainNode;
  private crush: WaveShaperNode;
  private chains: Record<FxKind, AudioNode>;
  kind: FxKind = 'ECHO'; beats = 0.75; amount = 0.5; on = false; bpm = 124;
  constructor(ctx: AudioContext) {
    this.ctx = ctx; this.input = ctx.createGain(); this.out = ctx.createGain(); this.dry = ctx.createGain(); this.send = ctx.createGain(); this.wet = ctx.createGain();
    this.input.connect(this.dry).connect(this.out); this.input.connect(this.send); this.wet.connect(this.out); this.send.gain.value = 0;
    // echo
    this.delay = ctx.createDelay(4); this.fb = ctx.createGain(); this.fbFilter = ctx.createBiquadFilter(); this.fbFilter.type = 'lowpass'; this.fbFilter.frequency.value = 5200;
    this.fbHp = ctx.createBiquadFilter(); this.fbHp.type = 'highpass'; this.fbHp.frequency.value = 180;
    this.delay.connect(this.fbFilter).connect(this.fbHp).connect(this.fb).connect(this.delay);
    // reverb: a made-up hall, dark and long
    this.verb = ctx.createConvolver(); this.verb.buffer = BeatFx.ir(ctx, 3.2);
    // flanger
    this.flDelay = ctx.createDelay(0.05); this.flDelay.delayTime.value = 0.004; this.flLfo = ctx.createOscillator(); this.flDepth = ctx.createGain(); this.flDepth.gain.value = 0.0032; this.flFb = ctx.createGain(); this.flFb.gain.value = 0.62;
    this.flLfo.connect(this.flDepth).connect(this.flDelay.delayTime); this.flDelay.connect(this.flFb).connect(this.flDelay); this.flLfo.start();
    // auto filter
    this.af = ctx.createBiquadFilter(); this.af.type = 'bandpass'; this.af.Q.value = 2.6; this.af.frequency.value = 900; this.afLfo = ctx.createOscillator(); this.afDepth = ctx.createGain(); this.afDepth.gain.value = 800;
    this.afLfo.connect(this.afDepth).connect(this.af.frequency); this.afLfo.start();
    // crush: a staircase transfer curve and some drive
    this.crush = ctx.createWaveShaper(); const n = 4096, c = new Float32Array(n), steps = 9;
    for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1, d = Math.tanh(x * 2.2); c[i] = Math.round(d * steps) / steps; }
    this.crush.curve = c; this.crush.oversample = 'none';
    this.chains = { ECHO: this.delay, REVERB: this.verb, FLANGER: this.flDelay, FILTER: this.af, CRUSH: this.crush };
    this.route();
  }
  static ir(ctx: BaseAudioContext, rt: number) {
    const n = Math.floor(ctx.sampleRate * rt * 1.2), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) { const t = i / ctx.sampleRate; d[i] = (Math.random() * 2 - 1) * Math.exp(-6.9 * t / rt) * (t < 0.012 ? t / 0.012 : 1); } }
    return b;
  }
  /* only the selected chain feeds the wet bus */
  private route() {
    try { this.send.disconnect(); } catch { /* nothing yet */ }
    for (const k of FX_KINDS) { try { (this.chains[k] as AudioNode).disconnect(this.wet); } catch { /* not connected */ } }
    this.send.connect(this.chains[this.kind] as AudioNode); (this.chains[this.kind] as AudioNode).connect(this.wet);
    this.apply();
  }
  setKind(k: FxKind) { if (k === this.kind) return; this.kind = k; this.route(); }
  /** follow the master tempo: the delay time and the lfo rates move with it, the gains stay put */
  follow(bpm: number) {
    if (!(bpm > 0) || Math.abs(bpm - this.bpm) < 0.05) return;
    this.bpm = bpm; const t = this.ctx.currentTime, beat = 60 / Math.max(40, bpm);
    this.delay.delayTime.setTargetAtTime(Math.min(3.9, beat * this.beats), t, 0.04);
    this.flLfo.frequency.setValueAtTime(1 / Math.max(0.05, beat * this.beats * 4), t);
    this.afLfo.frequency.setValueAtTime(1 / Math.max(0.05, beat * this.beats * 2), t);
  }
  /** switch the send off at an exact moment on the audio clock (echo and reverb tails keep ringing) */
  offAt(t: number) {
    this.on = false; const g = this.send.gain, now = this.ctx.currentTime;
    g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.setTargetAtTime(0, Math.max(now, t), 0.004);
  }
  apply() {
    const t = this.ctx.currentTime, beat = 60 / Math.max(40, this.bpm), set = (p: AudioParam, v: number, tc = 0.02) => { p.cancelScheduledValues(t); p.setTargetAtTime(v, t, tc); };
    const a = this.amount, k = this.kind;
    // inserts (flanger, filter, crush) swap dry for wet; sends (echo, reverb) add on top
    const insert = k === 'FLANGER' || k === 'FILTER' || k === 'CRUSH';
    set(this.send.gain, this.on ? 1 : 0, insert ? 0.01 : 0.004);
    set(this.dry.gain, this.on && insert ? 1 - a * 0.85 : 1, 0.01);
    set(this.wet.gain, k === 'ECHO' ? a * 0.9 : k === 'REVERB' ? a * 1.1 : a, 0.01);
    set(this.delay.delayTime, Math.min(3.9, beat * this.beats), 0.04);
    set(this.fb.gain, 0.35 + a * 0.4);
    this.flLfo.frequency.setValueAtTime(1 / Math.max(0.05, beat * this.beats * 4), t);
    this.afLfo.frequency.setValueAtTime(1 / Math.max(0.05, beat * this.beats * 2), t);
  }
}

export class Master {
  readonly input: GainNode; readonly fx: BeatFx; readonly freeze: BiquadFilterNode; readonly volume: GainNode;
  readonly limiter: DynamicsCompressorNode; readonly meter: AnalyserNode; readonly spectrum: AnalyserNode; readonly tap: MediaStreamAudioDestinationNode | null;
  constructor(ctx: AudioContext) {
    this.input = ctx.createGain(); this.fx = new BeatFx(ctx);
    this.freeze = ctx.createBiquadFilter(); this.freeze.type = 'lowpass'; this.freeze.frequency.value = 22000; this.freeze.Q.value = 0.9;
    this.volume = ctx.createGain(); this.volume.gain.value = 0.9;
    this.limiter = ctx.createDynamicsCompressor(); this.limiter.threshold.value = -2; this.limiter.knee.value = 0; this.limiter.ratio.value = 20; this.limiter.attack.value = 0.001; this.limiter.release.value = 0.12;
    this.meter = ctx.createAnalyser(); this.meter.fftSize = 1024;
    this.spectrum = ctx.createAnalyser(); this.spectrum.fftSize = 2048; this.spectrum.smoothingTimeConstant = 0.75;
    this.input.connect(this.fx.input); this.fx.out.connect(this.freeze).connect(this.volume).connect(this.limiter);
    this.limiter.connect(ctx.destination); this.limiter.connect(this.meter); this.limiter.connect(this.spectrum);
    let tap: MediaStreamAudioDestinationNode | null = null; try { tap = ctx.createMediaStreamDestination(); this.limiter.connect(tap); } catch { tap = null; }
    this.tap = tap;
  }
}
