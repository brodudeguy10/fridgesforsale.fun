/* ============================================================
   THE EAR: what CLUB FREEZE knows about a track before it plays.
   bpm and a beat grid (fit over the whole track, not guessed from
   the first bars), where bar 1 is, whether the tempo wanders (live
   drummers, the slam folder), the key on the camelot wheel, energy
   per bar, phrase markers (intro, build, drop, break, outro), a
   loudness trim, and the three-band waveform the decks draw.
   pure functions: runs in a worker in the browser and in node for
   the tests. input is mono pcm at 22050 hz.
============================================================ */
import { FFT, hann } from './fft';

export const SR = 22050;
export const VERSION = 6;
export type PhraseKind = 'intro' | 'build' | 'drop' | 'break' | 'outro' | 'phrase';
export interface Phrase { bar: number; kind: PhraseKind }
export interface Analysis {
  v: number; duration: number;
  bpm: number;             // beats per minute (the grid's)
  firstBeat: number;       // seconds: a downbeat, the grid's anchor (beat k sits at firstBeat + k * 60 / bpm)
  confidence: number;      // 0..1, how well the grid fits
  variable: boolean;       // the tempo wanders: a played-live record, not a grid
  key: string; camelot: string; keyStrength: number;
  bars: number[];          // energy per bar from the anchor, 0..1
  lows: number[];          // low-end energy per bar, 0..1
  phrases: Phrase[];
  gainDb: number;          // trim that brings the track to the club's level
  wave: { rate: number; low: Uint8Array; mid: Uint8Array; high: Uint8Array };
}
export interface Options { minBpm?: number; maxBpm?: number; onProgress?: (f: number) => void }

const N = 1024, H = 256, FS = SR / H;            // onset envelope at ~86 frames a second
const BIAS = 0.0095;                            // detector timing correction, measured on click tracks with a known grid

/* ---------------------------------------------------------- small helpers */
function biquad(x: Float32Array, b0: number, b1: number, b2: number, a1: number, a2: number) {
  const y = new Float32Array(x.length); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) { const v = x[i], o = b0 * v + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = v; y2 = y1; y1 = o; y[i] = o; }
  return y;
}
function lp(x: Float32Array, f: number, q = Math.SQRT1_2) {
  const w = 2 * Math.PI * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
  return biquad(x, (1 - c) / 2 / a0, (1 - c) / a0, (1 - c) / 2 / a0, -2 * c / a0, (1 - al) / a0);
}
function hp(x: Float32Array, f: number, q = Math.SQRT1_2) {
  const w = 2 * Math.PI * f / SR, c = Math.cos(w), al = Math.sin(w) / (2 * q), a0 = 1 + al;
  return biquad(x, (1 + c) / 2 / a0, -(1 + c) / a0, (1 + c) / 2 / a0, -2 * c / a0, (1 - al) / a0);
}
function movingMean(x: Float64Array, w: number) {
  const out = new Float64Array(x.length), h = Math.max(1, w >> 1); let s = 0, n = 0;
  for (let i = 0; i < Math.min(x.length, h); i++) { s += x[i]; n++; }
  for (let i = 0; i < x.length; i++) {
    if (i + h < x.length) { s += x[i + h]; n++; }
    if (i - h - 1 >= 0) { s -= x[i - h - 1]; n--; }
    out[i] = s / n;
  }
  return out;
}
const clamp = (v: number, a: number, b: number) => v < a ? a : v > b ? b : v;

/* ---------------------------------------------------------- the waveform the decks draw: 150 bins a second, three bands */
export const WAVE_RATE = 150;
function waveform(x: Float32Array) {
  const lo = lp(lp(x, 200), 200), hi = hp(hp(x, 2500), 2500);
  const bin = Math.round(SR / WAVE_RATE), n = Math.ceil(x.length / bin);
  const L = new Float32Array(n), M = new Float32Array(n), Hh = new Float32Array(n);
  for (let b = 0; b < n; b++) {
    let pl = 0, pm = 0, ph = 0; const e = Math.min(x.length, (b + 1) * bin);
    for (let i = b * bin; i < e; i++) {
      const l = lo[i], h = hi[i], m = x[i] - l - h;
      if (l > pl) pl = l; else if (-l > pl) pl = -l;
      if (m > pm) pm = m; else if (-m > pm) pm = -m;
      if (h > ph) ph = h; else if (-h > ph) ph = -h;
    }
    L[b] = pl; M[b] = pm; Hh[b] = ph;
  }
  let mx = 1e-9; for (let b = 0; b < n; b++) mx = Math.max(mx, L[b], M[b], Hh[b]);
  const q = (a: Float32Array) => { const o = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) o[i] = Math.round(255 * Math.sqrt(Math.min(1, a[i] / mx))); return o; };
  return { rate: WAVE_RATE, low: q(L), mid: q(M), high: q(Hh), lowSig: lo };
}

/* ---------------------------------------------------------- onsets: log spectral flux, a low-band flux for kicks, frame energy */
function onsets(x: Float32Array, prog?: (f: number) => void) {
  const fft = new FFT(N), win = hann(N), mag = new Float64Array(N / 2 + 1), prev = new Float64Array(N / 2 + 1);
  const frames = Math.max(1, Math.floor((x.length - N) / H) + 1);
  const flux = new Float64Array(frames), low = new Float64Array(frames), mid = new Float64Array(frames), energy = new Float64Array(frames);
  const top = Math.round(9000 / (SR / N)), lowTop = Math.round(160 / (SR / N)), m0 = Math.round(800 / (SR / N)), m1 = Math.round(5000 / (SR / N));
  const frame = new Float64Array(N);
  for (let f = 0; f < frames; f++) {
    const o = f * H; for (let i = 0; i < N; i++) frame[i] = x[o + i] || 0;
    fft.mag(frame, win, mag);
    let s = 0, sl = 0, sm = 0, e = 0;
    for (let k = 1; k <= top; k++) {
      const v = Math.log1p(100 * mag[k]), d = v - prev[k]; prev[k] = v;
      if (d > 0) { s += d; if (k <= lowTop) sl += d * 3; else if (k >= m0 && k <= m1) sm += d; }
      e += mag[k] * mag[k];
    }
    flux[f] = s; low[f] = sl; mid[f] = sm; energy[f] = Math.sqrt(e);
    if (prog && (f & 1023) === 0) prog(f / frames);
  }
  const det = (a: Float64Array) => { const m = movingMean(a, Math.round(0.4 * FS)); const o = new Float64Array(a.length); for (let i = 0; i < a.length; i++) o[i] = Math.max(0, a[i] - m[i]); return o; };
  return { o: det(flux), low: det(low), mid: det(mid), energy, frames };
}

/* ---------------------------------------------------------- tempo: autocorrelation with a gentle prior, then a fit over the whole track */
function acf(o: Float64Array, lag: number) {
  let s = 0; const n = o.length - lag; for (let i = 0; i < n; i++) s += o[i] * o[i + lag]; return s / Math.max(1, n);
}
function tempoGuess(o: Float64Array, minBpm: number, maxBpm: number) {
  const lmin = Math.floor(60 * FS / 230), lmax = Math.ceil(60 * FS / 50);
  const A = new Float64Array(4 * lmax + 4);
  for (let l = lmin; l <= Math.min(4 * lmax, o.length - 2); l++) A[l] = acf(o, l);
  let best = 0, bl = 0;
  for (let l = lmin; l <= lmax; l++) {
    const bpm = 60 * FS / l;
    const prior = Math.exp(-0.5 * (Math.log2(bpm / 124) / 0.95) ** 2);
    const s = (A[l] + 0.5 * (A[2 * l] || 0) + 0.25 * (A[4 * l] || 0)) * prior;
    if (s > best) { best = s; bl = l; }
  }
  let bpm = 60 * FS / Math.max(1, bl);
  while (bpm < minBpm) bpm *= 2;
  while (bpm >= maxBpm) bpm /= 2;
  return bpm;
}
const PB = 64;
function phaseHist(o: Float64Array, period: number, from = 0, to = o.length) {
  const h = new Float64Array(PB);
  for (let n = from; n < to; n++) { const v = o[n]; if (v <= 0) continue; const ph = (n % period) / period; h[Math.floor(ph * PB) % PB] += v; }
  const s = new Float64Array(PB); for (let i = 0; i < PB; i++) s[i] = 0.25 * h[(i + PB - 1) % PB] + 0.5 * h[i] + 0.25 * h[(i + 1) % PB];
  return s;
}
function peak(h: Float64Array) {
  let bi = 0; for (let i = 1; i < h.length; i++) if (h[i] > h[bi]) bi = i;
  const a = h[(bi + h.length - 1) % h.length], b = h[bi], c = h[(bi + 1) % h.length];
  const d = a - 2 * b + c, off = d !== 0 ? clamp(0.5 * (a - c) / d, -0.5, 0.5) : 0;
  let mean = 0; for (const v of h) mean += v; mean /= h.length;
  return { phase: ((bi + 0.5 + off) / h.length + 1) % 1, score: b / Math.max(1e-9, mean) };
}
function fit(o: Float64Array, bpm0: number) {
  let best = { bpm: bpm0, phase: 0, score: -1 };
  const scan = (lo: number, hi: number, step: number) => {
    for (let b = lo; b <= hi; b += step) { const P = 60 * FS / b, p = peak(phaseHist(o, P)); if (p.score > best.score) best = { bpm: b, phase: p.phase, score: p.score }; }
  };
  scan(bpm0 * 0.96, bpm0 * 1.04, 0.05);
  const c = best.bpm; scan(c - 0.12, c + 0.12, 0.004);
  // produced music is usually on a whole number: take it when it fits nearly as well
  const r = Math.round(best.bpm * 2) / 2;
  // (and when the difference couldn't move a beat more than a few ms over the whole track, the histogram can't tell them apart anyway)
  if (Math.abs(r - best.bpm) < 0.05) {
    const p = peak(phaseHist(o, 60 * FS / r)), drift = (o.length / FS) * Math.abs(r - best.bpm) / best.bpm;
    if (p.score >= best.score * 0.985 || (drift < 0.008 && p.score >= best.score * 0.9)) best = { bpm: r, phase: p.phase, score: p.score };
  }
  return best;
}

/* ---------------------------------------------------------- key: chroma against major and minor profiles */
const NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MIN = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
const CAM_MAJ = [8, 3, 10, 5, 12, 7, 2, 9, 4, 11, 6, 1], CAM_MIN = [5, 12, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10];
export function camelotOf(root: number, minor: boolean) { return (minor ? CAM_MIN[root] : CAM_MAJ[root]) + (minor ? 'A' : 'B'); }
function corr(a: number[], b: number[]) {
  const ma = a.reduce((s, v) => s + v, 0) / 12, mb = b.reduce((s, v) => s + v, 0) / 12;
  let n = 0, da = 0, db = 0; for (let i = 0; i < 12; i++) { n += (a[i] - ma) * (b[i] - mb); da += (a[i] - ma) ** 2; db += (b[i] - mb) ** 2; }
  return n / Math.sqrt(da * db + 1e-12);
}
function keyOf(x: Float32Array) {
  const n = 4096, fft = new FFT(n), win = hann(n), mag = new Float64Array(n / 2 + 1), fr = new Float64Array(n);
  const LO = 40, HI = 95, bands: [number, number][] = [];                       // midi E2..B6, one band per semitone
  for (let m = LO; m <= HI; m++) {
    const f0 = 440 * 2 ** ((m - 69.5) / 12), f1 = 440 * 2 ** ((m - 68.5) / 12);
    bands.push([Math.max(1, Math.ceil(f0 * n / SR)), Math.max(1, Math.floor(f1 * n / SR))]);
  }
  const chroma = new Array(12).fill(0), e = new Float64Array(bands.length);
  for (let o = 0; o + n <= x.length; o += n >> 1) {
    for (let i = 0; i < n; i++) fr[i] = x[o + i]; fft.mag(fr, win, mag);
    let tot = 0;
    for (let b = 0; b < bands.length; b++) { const [k0, k1] = bands[b]; let m = 0; for (let k = k0; k <= Math.max(k0, k1); k++) if (mag[k] > m) m = mag[k]; e[b] = m; tot += m; }
    if (tot < 1e-2) continue;
    const c = new Array(12).fill(0); let cs = 0;
    for (let b = 0; b < bands.length; b++) {
      let mean = 0, cnt = 0; for (let j = Math.max(0, b - 6); j <= Math.min(bands.length - 1, b + 6); j++) if (j !== b) { mean += e[j]; cnt++; }
      const v = Math.max(0, e[b] - mean / cnt); c[(LO + b) % 12] += v; cs += v;
    }
    if (cs <= 0) continue;
    for (let i = 0; i < 12; i++) chroma[i] += c[i] / cs;
  }
  let best = { r: 0, minor: true, c: -2 };
  for (let r = 0; r < 12; r++) {
    const rot = (p: number[]) => p.map((_, i) => p[(i - r + 12) % 12]);
    const cM = corr(chroma, rot(MAJ)), cm = corr(chroma, rot(MIN));
    if (cM > best.c) best = { r, minor: false, c: cM };
    if (cm > best.c) best = { r, minor: true, c: cm };
  }
  return { key: NAMES[best.r] + (best.minor ? 'm' : ''), camelot: camelotOf(best.r, best.minor), strength: clamp(best.c, 0, 1), chroma };
}

/* ---------------------------------------------------------- the whole thing */
export function analyze(x: Float32Array, opt: Options = {}): Analysis {
  const minBpm = opt.minBpm ?? 70, maxBpm = opt.maxBpm ?? 200, prog = opt.onProgress;
  const duration = x.length / SR;
  const wv = waveform(x); prog?.(0.1);
  const on = onsets(x, f => prog?.(0.1 + 0.6 * f));
  // loudness: a rough k-weighting, gated to the loud parts
  const kw = hp(x, 60); const blk = Math.round(0.4 * SR), lv: number[] = [];
  for (let o = 0; o + blk <= kw.length; o += blk) { let s = 0; for (let i = o; i < o + blk; i++) s += kw[i] * kw[i]; lv.push(Math.sqrt(s / blk)); }
  lv.sort((a, b) => a - b); const loud = lv.slice(Math.floor(lv.length / 2)); const rms = loud.length ? loud.reduce((s, v) => s + v, 0) / loud.length : 1e-4;
  const gainDb = clamp(-12 - 20 * Math.log10(Math.max(rms, 1e-5)), -12, 12);
  const k = keyOf(x); prog?.(0.8);
  const empty = { v: VERSION, duration, key: k.key, camelot: k.camelot, keyStrength: k.strength, gainDb, wave: { rate: wv.rate, low: wv.low, mid: wv.mid, high: wv.high } };
  if (duration < 8) return { ...empty, bpm: 0, firstBeat: 0, confidence: 0, variable: false, bars: [], lows: [], phrases: [] };
  // the grid leans on the kick: off-beat hats outnumber kicks in the spectrum, and would pull the grid half a beat off
  const mo = on.o.reduce((s, v) => s + v, 0) / on.o.length + 1e-9, ml0 = on.low.reduce((s, v) => s + v, 0) / on.low.length + 1e-9;
  const o = new Float64Array(on.o.length); for (let i = 0; i < o.length; i++) o[i] = on.o[i] / mo + 2.5 * on.low[i] / ml0;
  const bpm0 = tempoGuess(on.o, minBpm, maxBpm);
  const g = fit(o, bpm0);
  const P = 60 * FS / g.bpm, T = 60 / g.bpm;
  let t0 = (g.phase * P * H + N / 2) / SR + BIAS;             // a beat, somewhere in the first period
  // does the tempo wander? the best phase, piece by piece, against the global grid
  // does the tempo wander? fit the tempo piece by piece: a grid track holds within a few hundredths, a live one doesn't
  const segs = 6, seg = Math.floor(o.length / segs), local: number[] = [];
  for (let s = 0; s < segs; s++) {
    let bb = g.bpm, bs = -1;
    for (let b = g.bpm * 0.97; b <= g.bpm * 1.03; b += g.bpm * 0.001) { const p = peak(phaseHist(o, 60 * FS / b, s * seg, (s + 1) * seg)); if (p.score > bs) { bs = p.score; bb = b; } }
    if (bs >= 1.8) local.push(bb);                                       // a break or a quiet bit has no opinion
  }
  local.sort((a, b) => a - b);
  const drift = local.length >= 3 ? (local[local.length - 1] - local[0]) / g.bpm : 0;
  const variable = drift > 0.012 || g.score < 1.5;
  const confidence = clamp((g.score - 1.3) / 2.2, 0, 1) * (variable ? 0.5 : 1);
  // which beat is the one: kicks land there, and things change there
  const nb = Math.floor((duration - t0) / T);
  const frameAt = (t: number) => clamp(Math.round((t * SR - N / 2) / H), 0, on.frames - 1);
  const lowAt: number[] = [], eAt: number[] = [];
  for (let b = 0; b < nb; b++) {
    const f = frameAt(t0 + b * T); let l = 0; for (let j = -2; j <= 2; j++) l += on.low[clamp(f + j, 0, on.frames - 1)] || 0; lowAt.push(l);
    const f1 = frameAt(t0 + (b + 1) * T); let e = 0; for (let j = f; j < f1; j++) e += on.energy[j]; eAt.push(e / Math.max(1, f1 - f));
  }
  const ml = lowAt.reduce((s, v) => s + v, 0) / Math.max(1, nb) + 1e-9;
  // how hard the low end hits on each beat, linear (the onset curve is log, which flattens accents)
  const la: number[] = [], ls = wv.lowSig, A80 = Math.round(0.08 * SR);
  for (let b = 0; b < nb; b++) { const i0 = Math.max(0, Math.round((t0 + b * T) * SR)), i1 = Math.min(x.length, i0 + A80); let s2 = 0; for (let i = i0; i < i1; i++) s2 += ls[i] * ls[i]; la.push(Math.sqrt(s2 / Math.max(1, i1 - i0))); }
  const mla = la.reduce((s, v) => s + v, 0) / Math.max(1, nb) + 1e-9;
  const score = [0, 0, 0, 0];
  for (let b = 4; b < nb - 4; b++) {
    const before = (eAt[b - 1] + eAt[b - 2] + eAt[b - 3] + eAt[b - 4]) / 4, after = (eAt[b] + eAt[b + 1] + eAt[b + 2] + eAt[b + 3]) / 4;
    const nov = Math.max(0, after - before) / (before + after + 1e-9);
    score[b % 4] += lowAt[b] / ml + 6 * nov + 1.2 * la[b] / mla;
  }
  const db = score.indexOf(Math.max(...score));
  t0 += db * T;
  while (t0 - 4 * T >= -0.02) t0 -= 4 * T;                     // the earliest bar line in the track
  // energy per bar, and the low end per bar
  const bars: number[] = [], lows: number[] = [];
  const BT = 4 * T, lo = wv.lowSig;
  for (let t = t0; t + BT <= duration + 0.01; t += BT) {
    const a = Math.max(0, Math.round(t * SR)), b = Math.min(x.length, Math.round((t + BT) * SR));
    let s = 0, sl = 0; for (let i = a; i < b; i++) { s += x[i] * x[i]; sl += lo[i] * lo[i]; }
    bars.push(Math.sqrt(s / Math.max(1, b - a))); lows.push(Math.sqrt(sl / Math.max(1, b - a)));
  }
  const nm = (a: number[]) => { const m = Math.max(1e-9, ...a); return a.map(v => +(v / m).toFixed(3)); };
  const B = nm(bars), Lw = nm(lows);
  // phrases: eight-bar blocks, named by how the energy moves
  const phrases: Phrase[] = [];
  const blockE = (i: number) => { const s = B.slice(i * 8, i * 8 + 8); return s.length ? s.reduce((a, v) => a + v, 0) / s.length : 0; };
  const blockL = (i: number) => { const s = Lw.slice(i * 8, i * 8 + 8); return s.length ? s.reduce((a, v) => a + v, 0) / s.length : 0; };
  const nBlocks = Math.ceil(B.length / 8);
  for (let i = 0; i < nBlocks; i++) {
    const e = blockE(i), l = blockL(i), pe = i ? blockE(i - 1) : 0, pl = i ? blockL(i - 1) : 0, ne = blockE(i + 1), nl = blockL(i + 1);
    let kind: PhraseKind = 'phrase';
    if (i === 0) kind = 'intro';
    else if (l - pl > 0.22 && l > 0.6) kind = 'drop';
    else if (pl - l > 0.22 || (l < 0.35 && pl > 0.55)) kind = 'break';
    else if (nl - l > 0.22 && nl > 0.6 && e >= pe - 0.05) kind = 'build';
    else if (i >= nBlocks - 2 && e < pe - 0.1 && ne <= e) kind = 'outro';
    phrases.push({ bar: i * 8, kind });
  }
  prog?.(1);
  return { ...empty, bpm: +g.bpm.toFixed(3), firstBeat: +t0.toFixed(4), confidence: +confidence.toFixed(3), variable, bars: B, lows: Lw, phrases };
}
