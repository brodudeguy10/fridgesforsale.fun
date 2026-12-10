"""CLUB FREEZE drop pads -> /home/claude/club/public/drops/*.m4a + drops.json
page 1 BRODY: his processed lines. page 2 LIL JON + TAGS. page 3 FX: synthesized here."""
import numpy as np, soundfile as sf, scipy.signal as sg, subprocess, json, os, tempfile
SR = 44100; rng = np.random.default_rng(1212)
KIT = '/home/claude/work/vox/kit'; OUT = '/home/claude/club/public/drops'; os.makedirs(OUT, exist_ok=True)

def load(p):
    x, sr = sf.read(p, always_2d=True); x = x.astype(np.float64)
    if sr != SR: x = sg.resample_poly(x, SR, sr, axis=0)
    return x
def stereo(x): x = np.asarray(x, float); return np.stack([x, x], 1) if x.ndim == 1 else x
def level(x, target_db=-15.0, ceil=0.89):
    """loudness by the active part, then a soft ceiling so nothing clips"""
    m = np.abs(x).max(1); fr = 1024; n = len(m) // fr
    if n < 1: return x
    e = np.sqrt((x[:n * fr] ** 2).mean(1).reshape(n, fr).mean(1) + 1e-12); act = e[e > e.max() * 0.1]
    rms = np.sqrt((act ** 2).mean()) if len(act) else e.max(); g = 10 ** (target_db / 20) / rms; y = x * g
    pk = np.abs(y).max()
    if pk > ceil:   # knee above 0.6
        a = np.abs(y); k = 0.6; over = a > k; y[over] = np.sign(y[over]) * (k + (ceil - k) * np.tanh((a[over] - k) / (ceil - k)))
    return y
def trim(x, thr=0.003, tail=0.08):
    a = np.abs(x).max(1); idx = np.where(a > thr * a.max() / 0.3)[0]
    if not len(idx): return x
    s = max(0, idx[0] - int(0.004 * SR)); e = min(len(x), idx[-1] + int(tail * SR)); y = x[s:e].copy()
    f = int(0.004 * SR); y[-f:] *= np.linspace(1, 0, f)[:, None]; return y
def enc(x, name):
    x = np.clip(x, -1, 1); t = tempfile.mktemp(suffix='.wav'); sf.write(t, x.astype(np.float32), SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t, '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', f'{OUT}/{name}.m4a'], check=True); os.remove(t)

# ---------------------------------------------------------------- FX, synthesized
def env(n, a=0.002, r=None):
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    if r: nr = max(1, int(r * SR)); e[-nr:] *= np.linspace(1, 0, nr)
    return e
def bp(x, lo, hi, o=2): b, a = sg.butter(o, [lo / (SR / 2), min(hi, 20000) / (SR / 2)], 'band'); return sg.lfilter(b, a, x)
def hpf(x, f, o=2): b, a = sg.butter(o, f / (SR / 2), 'high'); return sg.lfilter(b, a, x)
def lpf(x, f, o=2): b, a = sg.butter(o, f / (SR / 2), 'low'); return sg.lfilter(b, a, x)
def sweep_noise(d, f0, f1, q=0.35, shape=1.0):
    n = int(d * SR); x = rng.standard_normal(n); y = np.zeros(n); blk = 512
    zi = None
    for i in range(0, n, blk):
        fr = i / n; fc = f0 * (f1 / f0) ** (fr ** shape); lo, hi = fc * (1 - q), fc * (1 + q)
        b, a = sg.butter(2, [max(20, lo) / (SR / 2), min(19000, hi) / (SR / 2)], 'band')
        if zi is None or len(zi) != max(len(a), len(b)) - 1: zi = sg.lfilter_zi(b, a) * 0
        y[i:i + blk], zi = sg.lfilter(b, a, x[i:i + blk], zi=zi)
    return y
def reverb(x, rt=1.6, mix=0.25):
    n = int(rt * SR); t = np.arange(n) / SR; ir = rng.standard_normal((n, 2)) * np.exp(-6.9 * t / rt)[:, None]; ir = lpf(ir.T, 6000).T
    xs = stereo(x); w = np.stack([sg.fftconvolve(xs[:, c], ir[:, c])[:len(xs) + n] for c in range(2)], 1)
    out = np.zeros_like(w); out[:len(xs)] = xs; return out * (1 - mix) + w / np.abs(w).max() * np.abs(xs).max() * mix
def ice():
    n = int(0.9 * SR); y = np.zeros(n); t = np.arange(n) / SR
    for k in range(16):
        p = int(rng.uniform(0, 0.35) * SR); L = int(rng.uniform(0.004, 0.035) * SR); fc = rng.uniform(1800, 8500)
        s = bp(rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)), fc * 0.8, fc * 1.25) * rng.uniform(0.4, 1)
        y[p:p + L] += s[:max(0, min(L, n - p))]
    y += 0.8 * np.sin(2 * np.pi * (38 + 90 * np.exp(-t * 9)) * t) * np.exp(-t * 9)
    return reverb(y / np.abs(y).max(), 1.2, 0.3)
def subdrop(d=1.8, f0=110, f1=30):
    t = np.arange(int(d * SR)) / SR; f = f1 + (f0 - f1) * np.exp(-t * 2.4)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6) * np.minimum(1, t / 0.006); return np.tanh(s * 1.8)
def boom():
    t = np.arange(int(2.2 * SR)) / SR; f = 45 + 160 * np.exp(-t * 26); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.5)
    click = hpf(rng.standard_normal(len(t)), 2000) * np.exp(-t * 300) * 0.4; return np.tanh((s + click) * 2.2)
def riser():
    d = 4.0; x = sweep_noise(d, 250, 11000, 0.5, 1.6) * np.linspace(0.15, 1, int(d * SR)) ** 1.5
    t = np.arange(int(d * SR)) / SR; tone = np.sin(2 * np.pi * np.cumsum(110 * 2 ** (t / d * 3)) / SR) * 0.25 * (t / d) ** 2
    return reverb(x / np.abs(x).max() + tone, 1.5, 0.2)
def downsweep():
    d = 1.8; x = sweep_noise(d, 12000, 120, 0.5, 0.6) * np.exp(-np.arange(int(d * SR)) / SR * 1.4); return reverb(x / np.abs(x).max(), 2.0, 0.3)
def woosh():
    d = 0.9; n = int(d * SR); t = np.arange(n) / SR; x = sweep_noise(d, 400, 5000, 0.6, 1.0) * np.sin(np.pi * t / d) ** 2
    x = stereo(x / np.abs(x).max()); pan = t / d; x[:, 0] *= np.cos(pan * np.pi / 2); x[:, 1] *= np.sin(pan * np.pi / 2); return x * 1.3
def crash():
    n = int(3.0 * SR); t = np.arange(n) / SR; x = hpf(rng.standard_normal(n), 3500) * np.exp(-t * 1.7)
    x += bp(rng.standard_normal(n), 5000, 9000) * np.exp(-t * 3) * 0.6; return reverb(x / np.abs(x).max(), 1.8, 0.25)
def siren():
    d = 2.6; t = np.arange(int(d * SR)) / SR; f = np.where((t * 1.7) % 1 < 0.5, 960, 770); f = lpf(f.astype(float), 18)
    ph = np.cumsum(f) / SR; s = np.sign(np.sin(2 * np.pi * ph)) * 0.5 + np.sin(2 * np.pi * ph * 2) * 0.2
    s = bp(s, 400, 4000) * env(len(t), 0.05, 0.3); return reverb(s / np.abs(s).max(), 1.2, 0.35)
def laser():
    out = np.zeros(int(1.0 * SR))
    for k, st in enumerate([0, 0.16, 0.32]):
        d = 0.28; t = np.arange(int(d * SR)) / SR; f = 2600 * np.exp(-t * 14) + 180
        s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t * 7) * 0.5; i = int(st * SR); out[i:i + len(s)] += s * (1 - 0.15 * k)
    return reverb(lpf(out, 7000), 0.9, 0.25)
def horn():
    """the classic: a stack of detuned saws, BAH BAH BAHHHH"""
    out = np.zeros(int(2.2 * SR)); hits = [(0, 0.13), (0.18, 0.13), (0.36, 0.13), (0.54, 1.1)]
    for st, d in hits:
        n = int(d * SR); t = np.arange(n) / SR; s = np.zeros(n)
        for det, g in [(0, 1), (0.07, 0.8), (-0.08, 0.8), (12.05, 0.35), (-11.94, 0.3)]:   # semitones: a fat unison, an octave each way
            f = 466.16 * 2 ** (det / 12)
            f = f * (1 + 0.012 * np.exp(-t * 18)); ph = np.cumsum(f) / SR; s += g * (2 * (ph % 1) - 1)
        s = lpf(s, 3800) * env(n, 0.008, 0.03); i = int(st * SR); out[i:i + n] += s
    return reverb(np.tanh(out / np.abs(out).max() * 2.5), 1.6, 0.3)
def rewind():
    d = 1.3; t = np.arange(int(d * SR)) / SR; r = 0.3 + 4 * (t / d) ** 1.4
    src = rng.standard_normal(int(d * SR)); tone = np.sin(2 * np.pi * np.cumsum(220 * r * (1 + 0.3 * np.sin(2 * np.pi * 9 * t))) / SR)
    s = bp(src, 600, 7000) * 0.5 + tone * 0.6; s *= np.sin(np.pi * np.minimum(1, t / d)) ** 0.5 * env(len(t), 0.01, 0.05)
    return reverb(s / np.abs(s).max(), 0.8, 0.2)
def blam():
    n = int(1.8 * SR); t = np.arange(n) / SR; x = rng.standard_normal(n) * np.exp(-t * 28) + np.sin(2 * np.pi * np.cumsum(60 + 90 * np.exp(-t * 30)) / SR) * np.exp(-t * 7) * 1.2
    return reverb(np.tanh(lpf(x, 6000) * 3), 2.4, 0.4)
def clap_roll():
    out = np.zeros(int(2.4 * SR)); t0 = 0.0; gap = 0.25
    while t0 < 1.9:
        n = int(0.12 * SR); tt = np.arange(n) / SR; c = bp(rng.standard_normal(n), 900, 4200) * (np.exp(-tt * 40) + 0.4 * np.exp(-((tt - 0.012) * 300) ** 2))
        i = int(t0 * SR); out[i:i + n] += c * (0.5 + 0.5 * t0 / 1.9); t0 += gap; gap = max(0.035, gap * 0.84)
    return reverb(out / np.abs(out).max(), 1.2, 0.25)
def fridge():
    """the fridge door: the seal pops, the light hums on, the compressor kicks"""
    n = int(2.6 * SR); t = np.arange(n) / SR; y = np.zeros(n)
    pop = lpf(rng.standard_normal(int(0.08 * SR)), 900) * np.exp(-np.arange(int(0.08 * SR)) / SR * 50) * 2; y[:len(pop)] += pop
    hum = (np.sin(2 * np.pi * 60 * t) + 0.5 * np.sin(2 * np.pi * 120 * t) + 0.25 * np.sin(2 * np.pi * 180 * t)) * 0.3 * np.minimum(1, np.maximum(0, (t - 0.25) / 0.4))
    y += hum * env(n, 0.01, 0.4); k = int(0.9 * SR); kn = int(0.06 * SR); y[k:k + kn] += lpf(rng.standard_normal(kn), 400) * np.exp(-np.arange(kn) / SR * 60) * 1.5
    return y / np.abs(y).max()
def glass():
    n = int(2.0 * SR); y = np.zeros(n)
    y[:int(0.05 * SR)] += hpf(rng.standard_normal(int(0.05 * SR)), 2500) * np.exp(-np.arange(int(0.05 * SR)) / SR * 60)
    for k in range(40):
        p = int(rng.uniform(0.01, 0.9) ** 1.8 * SR); f = rng.uniform(2500, 9000); L = int(rng.uniform(0.03, 0.25) * SR); tt = np.arange(L) / SR
        s = np.sin(2 * np.pi * f * tt) * np.exp(-tt * rng.uniform(18, 40)) * rng.uniform(0.1, 0.5); y[p:p + L] += s[:max(0, min(L, n - p))]
    return reverb(y / np.abs(y).max(), 1.3, 0.3)
def vinyl_stop():
    d = 1.4; t = np.arange(int(d * SR)) / SR; r = np.maximum(0, 1 - t / d) ** 1.3
    ph = np.cumsum(r) / SR; beat = np.sin(2 * np.pi * ph * 55) * (np.sin(np.pi * (ph * 2.2 % 1)) ** 8) + 0.4 * bp(rng.standard_normal(len(t)), 300, 3000) * (np.sin(np.pi * (ph * 4.4 % 1)) ** 20)
    s = np.sign(np.sin(2 * np.pi * ph * 220)) * 0.15 * r + beat; return lpf(s, 3000) / np.abs(s).max()

FX = [('ice_crack', 'ICE CRACK', ice), ('subdrop', 'SUBDROP', subdrop), ('boom', '808 BOOM', boom), ('crash', 'CRASH', crash),
      ('riser', 'RISER', riser), ('downsweep', 'DOWNSWEEP', downsweep), ('woosh', 'WOOSH', woosh), ('horn_synth', 'HORN', horn),
      ('siren', 'PRECINCT SIREN', siren), ('laser', 'LASER', laser), ('rewind', 'REWIND', rewind), ('blam', 'BLAM', blam),
      ('clap_roll', 'CLAP ROLL', clap_roll), ('vinyl_stop', 'VINYL STOP', vinyl_stop), ('fridge_door', 'FRIDGE DOOR', fridge), ('glass', 'GLASS', glass)]

ICE, HOT, PINK, GO, FROST, VIOLET = '#8ae6ff', '#ffb340', '#ff5c8a', '#5dff9d', '#e9f7ff', '#a78bff'
BRODY = [('club_freeze', 'CLUB FREEZE', ICE), ('club_freeze_cocky', 'CLUB FREEZE (COCKY)', ICE), ('freeze', 'FREEZE', ICE), ('freeze_whisper', 'freeze… (whisper)', ICE),
         ('stay_cold', 'STAY COLD', ICE), ('let_it_drop', 'LET IT DROP', HOT), ('air_horn', 'AIR HORN (MOUTH)', HOT), ('pig_squeal', 'PIG SQUEAL', PINK),
         ('three', '3', GO), ('two', '2', GO), ('one', '1', GO), ('doors_at_twelve', 'DOORS AT 12', FROST),
         ('this_is_a_website', 'THIS IS A WEBSITE', FROST), ('ren_is_in_the_building', 'REN IS IN THE BUILDING', PINK), ('make_some_noise_for_precinct_9', 'NOISE FOR PRECINCT 9', PINK), ('last_call', 'LAST CALL', HOT)]
TAGS = [('lj_yeah', 'YEAH!', f'{KIT}/liljon/yeah.wav', HOT), ('lj_what', 'WHAT!', f'{KIT}/liljon/what.wav', HOT), ('lj_okay', 'OKAY!', f'{KIT}/liljon/okay.wav', HOT)]
tag_names = {1: 'TAH · LONG TAG', 2: 'TAH · NOISE FX', 3: 'TRAP-A-HOLICS', 9: 'TAH · NOISE FX 2'}
for k in range(1, 14): TAGS.append((f'tah_{k:02d}', tag_names.get(k, f'TAH TAG {k}'), f'{KIT}/trapaholics/tag_{k:02d}.wav', VIOLET))

pages = []
def page(name, items):
    pads = []
    for pid, label, x, col in items:
        y = stereo(x); y = trim(y); y = level(y); enc(y, pid)
        pads.append({'id': pid, 'label': label, 'file': pid + '.m4a', 'color': col, 'len': round(len(y) / SR, 2)}); print(pid, round(len(y) / SR, 2))
    pages.append({'name': name, 'pads': pads})
page('BRODY', [(pid, lbl, load(f'{KIT}/brody/{pid}.wav'), c) for pid, lbl, c in BRODY])
page('LIL JON + TAGS', [(pid, lbl, load(p), c) for pid, lbl, p, c in TAGS])
fxcol = [ICE, '#4fd1ff', '#4fd1ff', FROST, GO, GO, FROST, HOT, PINK, VIOLET, VIOLET, HOT, HOT, FROST, ICE, ICE]
page('FX', [(pid, lbl, fn(), fxcol[k]) for k, (pid, lbl, fn) in enumerate(FX)])
json.dump({'v': 1, 'note': 'voice: brody. lil jon + trap-a-holics tags: theirs. fx: made for the club', 'pages': pages}, open(f'{OUT}/drops.json', 'w'), indent=1)
print('total', sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT)) // 1024, 'KB')
