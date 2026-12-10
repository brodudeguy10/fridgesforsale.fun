"""a small track renderer for the CLUB FREEZE house crate: drum voices, synths, sends, a master bus"""
import numpy as np, scipy.signal as sg, soundfile as sf
SR = 44100
rng = np.random.default_rng(1212)
def T(d): return np.arange(int(d * SR)) / SR
def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)
def env_ad(n, a, d): e = np.exp(-np.arange(n) / SR / max(1e-4, d)); na = max(1, int(a * SR)); e[:na] *= np.linspace(0, 1, na); return e
def adsr(n, a, d, s, r, gate):
    t = np.arange(n) / SR; e = np.where(t < a, t / max(a, 1e-4), s + (1 - s) * np.exp(-(t - a) / max(d, 1e-4)))
    g = int(gate * SR); 
    if g < n: lvl = e[g - 1] if g > 0 else 0; e[g:] = lvl * np.exp(-(t[g:] - gate) / max(r, 1e-4))
    return e
def lp(x, f, o=2): f = min(max(f, 20), SR / 2 - 200); b, a = sg.butter(o, f / (SR / 2), 'low'); return sg.lfilter(b, a, x, axis=0)
def hp(x, f, o=2): f = min(max(f, 10), SR / 2 - 200); b, a = sg.butter(o, f / (SR / 2), 'high'); return sg.lfilter(b, a, x, axis=0)
def bp(x, lo, hi, o=2): b, a = sg.butter(o, [lo / (SR / 2), min(hi, SR / 2 - 200) / (SR / 2)], 'band'); return sg.lfilter(b, a, x, axis=0)
def saw(f, t, ph=0.0): p = np.cumsum(np.broadcast_to(f, t.shape)) / SR + ph; return 2 * (p % 1) - 1
def sqr(f, t, ph=0.0, pw=0.5): p = (np.cumsum(np.broadcast_to(f, t.shape)) / SR + ph) % 1; return np.where(p < pw, 1.0, -1.0)
def sine(f, t, ph=0.0): return np.sin(2 * np.pi * (np.cumsum(np.broadcast_to(f, t.shape)) / SR + ph))
def svf_sweep(x, f0, f1, q=0.7, mode='low', curve=1.0):
    """block-wise filter whose cutoff moves from f0 to f1 across x (exponential)"""
    n = len(x); y = np.zeros_like(x); blk = 256; zi = None
    for i in range(0, n, blk):
        fr = (i / max(1, n - 1)) ** curve; fc = f0 * (f1 / f0) ** fr; fc = min(max(fc, 25), SR / 2 - 500)
        b, a = sg.butter(2, fc / (SR / 2), mode)
        if zi is None: zi = np.zeros((2,) + x.shape[1:])
        seg = x[i:i + blk]; y[i:i + blk], zi = sg.lfilter(b, a, seg, axis=0, zi=zi)
    return y
# ---------------------------------------------------------------- drums
def kick(f0=48, punch=1.0, dec=6.5, click=0.5):
    t = T(0.55); f = f0 + 140 * punch * np.exp(-t * 32) + 40 * np.exp(-t * 6); s = sine(f, t) * np.exp(-t * dec) * np.minimum(1, t / 0.0015)
    c = hp(rng.standard_normal(len(t)), 1500) * np.exp(-t * 400) * click; return np.tanh((s + c) * 1.6) * 0.95
def clap(tone=1.0):
    t = T(0.45); n = rng.standard_normal(len(t)); e = np.zeros(len(t))
    for k, o in enumerate([0, 0.011, 0.022]): e += np.exp(-np.maximum(0, t - o) * 130) * (t >= o) * (0.8 if k < 2 else 1)
    e += 0.32 * np.exp(-np.maximum(0, t - 0.03) * 13) * (t >= 0.03); return bp(n, 900 * tone, 4200 * tone) * e * 1.4
def snare(f=185):
    t = T(0.35); s = sine(f + 40 * np.exp(-t * 40), t) * np.exp(-t * 22) * 0.7 + hp(rng.standard_normal(len(t)), 1800) * np.exp(-t * 16) * 0.6; return s
def hat(open_=False, bright=1.0):
    t = T(0.42 if open_ else 0.07); m = sum(sqr(f * bright, t) for f in [317, 413, 519, 607, 781, 899]) / 6
    s = hp(m * 0.6 + rng.standard_normal(len(t)) * 0.5, 7200); return s * np.exp(-t * (7 if open_ else 55)) * 0.55
def shaker():
    t = T(0.09); return bp(rng.standard_normal(len(t)), 5000, 12000) * env_ad(len(t), 0.012, 0.025) * 0.5
def ride():
    t = T(1.2); m = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) for f in [3150, 4410, 5230, 6290, 7810]) / 5
    return hp(m * 0.5 + rng.standard_normal(len(t)) * 0.2, 4000) * np.exp(-t * 3.2) * 0.4
def crash():
    t = T(3.0); return hp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 1.5) * 0.45 + bp(rng.standard_normal(len(t)), 6000, 11000) * np.exp(-t * 3) * 0.3
def tom(f=110):
    t = T(0.5); return np.tanh(sine(f * (1 + 0.6 * np.exp(-t * 25)), t) * np.exp(-t * 7) * 1.4) * 0.8
def rim():
    t = T(0.06); return bp(sine(1650, t) + rng.standard_normal(len(t)) * 0.4, 900, 6000) * np.exp(-t * 90)
def perc(f=820):
    t = T(0.18); return sine(f * (1 + 0.2 * np.exp(-t * 60)), t) * np.exp(-t * 26) * 0.6
# ---------------------------------------------------------------- synths
def bass(m, dur, kind='saw', cut=900, env_amt=1800, res_q=1.0, glide_from=None):
    t = T(dur + 0.08); f = np.full(len(t), mtof(m))
    if glide_from is not None: f = mtof(m) + (mtof(glide_from) - mtof(m)) * np.exp(-t * 30)
    amp = adsr(len(t), 0.004, 0.18, 0.75, 0.04, dur)
    if kind == 'sub': return sine(f, t) * amp
    if kind == '808':
        s = sine(f, t) * adsr(len(t), 0.002, dur * 0.8, 0.0, 0.05, dur) ** 0.6; return np.tanh(s * 2.2) * 0.8
    if kind == 'reese':
        s = (saw(f * 0.996, t) + saw(f * 1.004, t, 0.3) + 0.5 * saw(f * 0.5, t)) / 2.2
        return lp(s, cut, 2) * amp + sine(f, t) * amp * 0.6
    s = saw(f, t) * 0.7 + sqr(f * 0.5, t) * 0.3; e = np.exp(-t * 14)
    y = np.zeros(len(t)); blk = 128
    for i in range(0, len(t), blk):
        fc = cut + env_amt * e[i]; b, a = sg.butter(2, min(fc, 16000) / (SR / 2), 'low'); y[i:i + blk] = sg.lfilter(b, a, s[i:i + blk])
    return np.tanh((y * 1.3 + sine(f, t) * 0.5) * amp * 1.2)
def stab(notes, dur=0.22, cut=2400, bright=1.0):
    t = T(dur + 0.25); s = np.zeros(len(t))
    for m in notes:
        f = mtof(m); s += saw(f * 0.997, t) + saw(f * 1.003, t, 0.4) + 0.4 * sqr(f, t)
    s /= max(1, len(notes)) * 2.4; e = np.exp(-t * 9)
    return svf_sweep(s, cut * 2.2 * bright, cut * 0.35 * bright, curve=0.5) * adsr(len(t), 0.002, 0.12, 0.35, 0.08, dur)
def pad(notes, dur, cut=2200, att=0.6):
    t = T(dur + 1.0); s = np.zeros((len(t), 2))
    for m in notes:
        for v in range(5):
            det = (v - 2) * 0.0045; f = mtof(m) * (1 + det); pan = (v - 2) / 2.5
            x = saw(f, t, rng.uniform(0, 1)); s[:, 0] += x * (1 - pan) / 2; s[:, 1] += x * (1 + pan) / 2
    s /= max(1, len(notes)) * 4; amp = adsr(len(t), att, 0.6, 0.85, 0.9, dur)
    return lp(s, cut, 2) * amp[:, None]
def pluck(m, dur=0.25, cut=4200, wave='saw'):
    t = T(dur + 0.2); f = mtof(m); s = (saw(f, t) if wave == 'saw' else sqr(f, t, pw=0.3)) * 0.8 + sine(f * 2, t) * 0.15
    return svf_sweep(s, cut, 300, curve=0.35) * env_ad(len(t), 0.002, dur * 0.7)
def lead(m, dur, vib=0.006, bright=5200, glide_from=None):
    t = T(dur + 0.12); f = np.full(len(t), mtof(m)) * (1 + vib * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.25))
    if glide_from is not None: f = f + (mtof(glide_from) - mtof(m)) * np.exp(-t * 40)
    s = 0.55 * sqr(f, t, pw=0.42) + 0.45 * saw(f * 1.004, t) + 0.25 * saw(f * 0.5, t)
    return lp(s, bright, 2) * adsr(len(t), 0.005, 0.15, 0.8, 0.07, dur) * 0.6
def bell(m, dur=1.2):
    t = T(dur); f = mtof(m); return (np.sin(2 * np.pi * f * t + 1.8 * np.sin(2 * np.pi * f * 3.5 * t) * np.exp(-t * 4)) * np.exp(-t * 3)) * 0.5
def organ(notes, dur):
    t = T(dur + 0.1); s = sum(sum(np.sin(2 * np.pi * mtof(m) * k * t) * g for k, g in [(1, 1), (2, 0.5), (3, 0.3), (4, 0.2)]) for m in notes) / (len(notes) * 2)
    return s * adsr(len(t), 0.005, 0.1, 0.9, 0.06, dur)
def riser(dur, f0=300, f1=9000):
    n = int(dur * SR); x = rng.standard_normal(n); y = svf_sweep(x, f0, f1, mode='low', curve=1.6); g = np.linspace(0.05, 1, n) ** 2
    return hp(y, 150) * g * 0.5
def downlift(dur=2.0):
    n = int(dur * SR); y = svf_sweep(rng.standard_normal(n), 9000, 150, curve=0.6); return y * np.exp(-np.arange(n) / SR * 1.8) * 0.5
def revcym(dur):
    c = crash()[:int(dur * SR)]; return c[::-1] * 0.9
def impact():
    t = T(2.5); return np.tanh(sine(38 + 80 * np.exp(-t * 18), t) * np.exp(-t * 1.6) * 2.4) * 0.8 + crash()[:len(t)] * 0.5
# ---------------------------------------------------------------- the song: stems, sends, master
class Song:
    def __init__(s, bpm, bars, start=0.1, tail=6.0):
        s.bpm = bpm; s.b = 60 / bpm; s.bar = 4 * s.b; s.start = start; s.bars = bars
        s.n = int((start + bars * s.bar + tail) * SR); s.stems = {}; s.kicks = []
    def t(s, bar, beat=0.0): return s.start + bar * s.bar + beat * s.b
    def add(s, stem, sig, t, gain=1.0, pan=0.0):
        sig = np.asarray(sig, float)
        if sig.ndim == 1: sig = np.stack([sig * np.cos((pan + 1) * np.pi / 4), sig * np.sin((pan + 1) * np.pi / 4)], 1) * np.sqrt(2)
        i = int(round(t * SR)); buf = s.stems.setdefault(stem, np.zeros((s.n, 2)))
        if i < 0: sig = sig[-i:]; i = 0
        m = min(len(sig), s.n - i)
        if m > 0: buf[i:i + m] += sig[:m] * gain
    def kick_at(s, t, sig, gain=1.0): s.add('kick', sig, t, gain); s.kicks.append(t)
    def duck(s, stem, depth=0.7, rel=None, att=0.004):
        if stem not in s.stems: return
        rel = rel or s.b * 0.55; g = np.ones(s.n)
        sh = np.exp(-np.arange(int(rel * 3 * SR)) / SR / (rel / 3)); shape = 1 - depth * sh; na = int(att * SR); shape[:na] = np.minimum(shape[:na], np.linspace(1, 1 - depth, na))
        for t in s.kicks:
            i = int(t * SR); m = min(len(shape), s.n - i)
            if m > 0: g[i:i + m] = np.minimum(g[i:i + m], shape[:m])
        s.stems[stem] *= g[:, None]
    def automate(s, stem, t0, t1, fn):
        """fn(x in 0..1, block) -> block. applied block-wise between t0 and t1 (filter sweeps etc.)"""
        x = s.stems.get(stem); 
        if x is None: return
        i0, i1 = int(t0 * SR), min(s.n, int(t1 * SR)); x[i0:i1] = fn(x[i0:i1])
def ir(rt=2.2, lpf=7000, pre=0.012):
    n = int(rt * 1.4 * SR); t = np.arange(n) / SR; e = np.exp(-6.9 * t / rt) * np.minimum(1, t / 0.02)
    r = rng.standard_normal((n, 2)) * e[:, None]; r = lp(r, lpf, 1); r[:int(pre * SR)] = 0; return r / np.abs(r).max()
def reverb(x, rt=2.2, lpf=7000):
    h = ir(rt, lpf); y = np.stack([sg.oaconvolve(x[:, c], h[:, c])[:len(x)] for c in range(2)], 1)
    return y / (np.abs(y).max() + 1e-9) * (np.sqrt((x ** 2).mean()) / (np.sqrt((y ** 2).mean()) + 1e-12)) * 1.0
def delay(x, time, fb=0.45, taps=6, lpf=3200, pingpong=True):
    y = np.zeros_like(x); cur = x.copy(); d = int(time * SR)
    for k in range(1, taps + 1):
        cur = lp(cur, lpf, 1) * fb; sh = np.zeros_like(x); sh[d * k:] = cur[:len(x) - d * k] if d * k < len(x) else 0
        if pingpong: sh = sh[:, ::-1] if k % 2 else sh
        y += sh
    return y
def master(mix, target_peak=0.93, drive=1.6):
    # glue: slow rms compressor on the sum
    rms = np.sqrt(lp((mix ** 2).mean(1), 8, 1).clip(1e-12)); thr = np.percentile(rms, 75)
    gain = np.where(rms > thr, (thr / rms) ** 0.25, 1.0); y = mix * gain[:, None]
    y = y / (np.abs(y).max() + 1e-9); y = np.tanh(y * drive) / np.tanh(drive)
    return y * target_peak
