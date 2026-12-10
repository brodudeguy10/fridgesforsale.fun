"""the four records in the CLUB FREEZE house crate. each one: 16 bars of drums in and 16 out, for mixing."""
import numpy as np, soundfile as sf, scipy.signal as sg
from synth import *
VOX = '/home/claude/work/vox/kit/brody'
def vox(name, gain=1.0):
    x, sr = sf.read(f'{VOX}/{name}.wav'); x = x if x.ndim == 1 else x.mean(1)
    a = np.abs(x); i = np.argmax(a > a.max() * 0.04); return x[max(0, i - 40):] / (a.max() + 1e-9) * gain
CLUB_SPLIT = 0.575
def club_parts():
    x = vox('club_freeze'); i = int(CLUB_SPLIT * SR); c, f = x[:i].copy(), x[i:].copy(); n = int(0.01 * SR); c[-n:] *= np.linspace(1, 0, n); return c, f
def stutter(S, stem, word, t, beat, tail=None, g=1.0):
    """C-C-C-C-CLUB: the first syllable on 16ths, then 32nds climbing, then the word"""
    chunk = word[:int(0.075 * SR)].copy(); f = int(0.006 * SR); chunk[-f:] *= np.linspace(1, 0, f); tt = t
    for k in range(4): S.add(stem, chunk, tt, g * 0.9); tt += beat / 4
    for k in range(8):
        r = 2 ** (k * 0.5 / 12); c = sg.resample(chunk, max(10, int(len(chunk) / r))); S.add(stem, c, tt, g * (0.8 + 0.03 * k)); tt += beat / 8
    S.add(stem, word, tt, g * 1.1)
    if tail is not None: S.add(stem, tail, tt + len(word) / SR - 0.01, g * 1.1)
    return tt
def four(S, b0, b1, k, g=1.0, skip_last=False):
    for bar in range(b0, b1):
        for beat in range(4):
            if skip_last and bar == b1 - 1 and beat == 3: continue
            S.kick_at(S.t(bar, beat), k, g)
def hats_off(S, b0, b1, g=0.5, open_=True, bright=1.0):
    h = hat(open_, bright)
    for bar in range(b0, b1):
        for beat in range(4): S.add('hats', h, S.t(bar, beat + 0.5), g, 0.15)
def hats16(S, b0, b1, g=0.25, swing=0.0, bright=1.0):
    h = hat(False, bright)
    for bar in range(b0, b1):
        for k in range(16):
            sw = swing * S.b / 4 if k % 2 else 0; acc = 1.0 if k % 4 == 2 else 0.6 if k % 2 == 0 else 0.42
            S.add('hats', h, S.t(bar, k / 4) + sw, g * acc, -0.2)
def claps(S, b0, b1, g=0.6, c=None):
    c = clap() if c is None else c
    for bar in range(b0, b1):
        for beat in (1, 3): S.add('clap', c, S.t(bar, beat), g)
def snare_roll(S, b0, bars=4, g=0.5, stem='fx'):
    s = snare(); n = bars * 16
    for k in range(n):
        frac = k / n; step = 4 if frac < 0.25 else 2 if frac < 0.5 else 1 if frac < 0.85 else 0.5
        if (k % step) if step >= 1 else False: continue
        S.add(stem, s, S.t(b0, k / 4), g * (0.35 + 0.65 * frac), 0.0)
        if step == 0.5: S.add(stem, s, S.t(b0, k / 4 + 0.125), g * (0.35 + 0.65 * frac))
def phrases(spec): return [{'bar': b, 'kind': k} for b, k in spec]

# ======================================================================= 1. PRECINCT 9 (INTERROGATION DUB) · 122 · Dm 7A
def precinct9():
    S = Song(122, 120); b = S.b
    K = kick(f0=44, punch=0.8, dec=5.0, click=0.3)
    four(S, 0, 64, K); four(S, 80, 120, K)
    hats_off(S, 0, 64, 0.32, True, 0.9); hats_off(S, 80, 116, 0.32, True, 0.9)
    r = rim()
    for bar in list(range(4, 64)) + list(range(80, 112)):
        for st in (0.75, 2.25, 3.5): S.add('perc', r, S.t(bar, st), 0.35, 0.4)
    for bar in list(range(16, 64)) + list(range(80, 112)):
        for k in range(16): S.add('hats', shaker(), S.t(bar, k / 4), 0.16 + 0.1 * (k % 4 == 2), -0.35)
    claps(S, 32, 64, 0.45); claps(S, 80, 104, 0.45)
    # the dub chord: Dm9, through a long ping-pong delay
    prog = [[50, 53, 57, 60, 64], [50, 53, 57, 60, 64], [46, 50, 53, 57, 60], [48, 52, 55, 58, 62]]   # Dm9 Dm9 Bbmaj7 C9
    for bar in list(range(24, 64)) + list(range(66, 76)) + list(range(80, 108)):
        ch = prog[(bar // 2) % 4]; cut = 1400 if bar < 32 else 2600 if bar < 64 else 1800 if bar < 80 else 2800
        for st in (1.5, 3.25) if bar % 2 == 0 else (0.75, 2.5):
            S.add('stab', stab(ch, 0.12, cut), S.t(bar, st), 0.5)
    # sub bass: the root on the offbeat-and-a-half
    roots = [38, 38, 34, 36]
    for bar in list(range(16, 64)) + list(range(80, 112)):
        m = roots[(bar // 2) % 4]
        for st in (0.5, 1.75, 2.5, 3.5): S.add('bass', bass(m, b * 0.4, 'reese', cut=380), S.t(bar, st), 0.62)
    # the interrogation room lights: a pad in the breakdown
    for bar in range(64, 80, 2): S.add('pad', pad(prog[(bar // 2) % 4], 2 * S.bar - 0.1, cut=1600, att=1.2), S.t(bar), 0.55)
    # the siren, far away
    sir = siren_tone(S.bar * 4); S.add('fx', sir, S.t(66), 0.12, -0.5); S.add('fx', sir, S.t(96), 0.08, 0.5)
    S.add('fx', revcym(S.bar), S.t(63), 0.5); S.add('fx', impact(), S.t(80), 0.6); S.add('fx', riser(4 * S.bar), S.t(76), 0.45)
    S.add('fx', downlift(), S.t(64), 0.5); S.add('fx', crash(), S.t(32), 0.4); S.add('fx', crash(), S.t(104), 0.35)
    # brody
    S.add('vox', vox('make_some_noise_for_precinct_9'), S.t(31, 1), 0.8); S.add('vox', vox('make_some_noise_for_precinct_9'), S.t(95, 1), 0.8)
    S.add('vox', vox('ren_is_in_the_building'), S.t(72), 0.75); S.add('vox', vox('freeze_whisper'), S.t(79, 2), 0.7)
    return S, 'Precinct 9 (Interrogation Dub)', 'Precinct 9 Soundsystem', 'Dm', '7A', phrases([(0, 'intro'), (16, 'phrase'), (24, 'build'), (32, 'drop'), (64, 'break'), (76, 'build'), (80, 'drop'), (104, 'outro')]), \
        dict(stab=(0.55, 'dub', 0.75), pad=(0.5, 'verb', 3.4), vox=(0.9, 'dub', 0.75), perc=(0.6, 'dub', 0.75), hats=(0.6, None, 0), clap=(0.55, 'verb', 1.6))
def siren_tone(d):
    t = T(d); f = 640 + 260 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 2.6)); s = (sine(f, t) + 0.3 * sqr(f, t)) * np.minimum(1, t / 1.5) * np.minimum(1, (d - t) / 1.5)
    return lp(s, 2500)

# ======================================================================= 2. CLUB FREEZE (MAIN ROOM) · 126 · Am 8A
def mainroom():
    S = Song(126, 136); b = S.b
    K = kick(f0=50, punch=1.0, dec=6.5)
    four(S, 0, 47, K); four(S, 47, 48, K, skip_last=True)   # the last beat of the build stays empty for the stutter
    four(S, 48, 80, K); four(S, 96, 136, K)
    hats_off(S, 8, 47, 0.42); hats_off(S, 48, 80, 0.45); hats_off(S, 96, 132, 0.45)
    hats16(S, 16, 46, 0.18); hats16(S, 48, 80, 0.2); hats16(S, 96, 128, 0.2)
    claps(S, 16, 46, 0.5); claps(S, 48, 80, 0.6); claps(S, 96, 128, 0.6)
    R = ride()[:int(0.5 * SR)]
    for bar in list(range(56, 80)) + list(range(104, 128)):
        for q in range(4): S.add('perc', R, S.t(bar, q + 0.5), 0.2, 0.3)
    # the progression: Am9 Fmaj7 C G(add) (two bars each in the drop)
    prog = [[57, 60, 64, 67, 71], [53, 57, 60, 64], [48, 52, 55, 59, 64], [55, 59, 62, 64]]   # Am9 Fmaj7 Cmaj7 G6
    roots = [33, 29, 36, 31]
    def stabs(b0, b1, cut0, cut1, g=0.5):
        for bar in range(b0, b1):
            ch = prog[(bar // 2) % 4]; cut = cut0 + (cut1 - cut0) * (bar - b0) / max(1, b1 - b0 - 1)
            for st in (0.5, 1.75, 2.5) if bar % 2 == 0 else (0.5, 1.5, 3.25): S.add('stab', stab(ch, 0.16, cut), S.t(bar, st), g)
    stabs(32, 47, 500, 2400, 0.45); stabs(48, 80, 2800, 3000, 0.55); stabs(96, 120, 3000, 3400, 0.55)
    # the bass: offbeat house roll, an octave jump on the and-of-4
    def bassline(b0, b1, g=0.6):
        for bar in range(b0, b1):
            r = roots[(bar // 2) % 4]
            for st in (0.5, 1.5, 2.5, 3.5): S.add('bass', bass(r + (12 if st == 3.5 and bar % 2 else 0), b * 0.42, 'saw', cut=520, env_amt=1500), S.t(bar, st), g)
    bassline(16, 47, 0.55); bassline(48, 80, 0.62); bassline(96, 128, 0.62)
    # the pluck hook in drop 2: A C E G B G E C
    hook = [69, 72, 76, 79, 83, 79, 76, 72]
    for bar in range(104, 120):
        for k in range(8): S.add('lead', pluck(hook[k] - (0 if (bar // 2) % 4 < 2 else 4), b * 0.45, 5200), S.t(bar, k * 0.5), 0.32, 0.3 if k % 2 else -0.3)
    # breakdown: the pads, the whisper, stay cold
    for bar in range(80, 96, 2): S.add('pad', pad(prog[(bar // 2) % 4], 2 * S.bar - 0.1, cut=1900, att=0.9), S.t(bar), 0.55)
    for bar in range(84, 92):
        for k in range(8): S.add('lead', bell(hook[(k + bar) % 8], 0.9), S.t(bar, k * 0.5), 0.12, 0.4 if k % 2 else -0.4)
    c, f = club_parts()
    # the call in the drops: CLUB ... FREEZE
    for bar in list(range(48, 80, 4)) + list(range(96, 120, 4)):
        S.add('vox', c, S.t(bar + 3, 2), 0.75); S.add('vox', f, S.t(bar + 3, 3), 0.75)
    S.add('vox', vox('freeze_whisper'), S.t(81), 0.85); S.add('vox', vox('stay_cold'), S.t(88), 0.8); S.add('vox', vox('freeze_whisper'), S.t(93, 2), 0.7)
    S.add('vox', vox('doors_at_twelve'), S.t(14, 1), 0.7); S.add('vox', vox('last_call'), S.t(127), 0.75)
    # the build-ups: risers, snare rolls, the stutter on the last beat
    S.add('fx', riser(8 * S.bar), S.t(39), 0.5); snare_roll(S, 43, 4, 0.42); S.add('fx', revcym(2 * S.bar), S.t(46), 0.45)
    stutter(S, 'vox', c, S.t(47, 2), b, f, 0.85)
    S.add('fx', impact(), S.t(48), 0.65); S.add('fx', crash(), S.t(48), 0.5)
    S.add('fx', riser(4 * S.bar), S.t(92), 0.5); snare_roll(S, 92, 4, 0.42)
    stutter(S, 'vox', c, S.t(95, 2), b, f, 0.85); S.add('fx', impact(), S.t(96), 0.65); S.add('fx', crash(), S.t(96), 0.5)
    S.add('fx', downlift(), S.t(80), 0.5); S.add('fx', crash(), S.t(120), 0.4); S.add('fx', ice_hit(), S.t(80), 0.6)
    return S, 'CLUB FREEZE (Main Room)', 'the house feat. brody', 'Am', '8A', phrases([(0, 'intro'), (16, 'phrase'), (32, 'build'), (48, 'drop'), (80, 'break'), (92, 'build'), (96, 'drop'), (120, 'outro')]), \
        dict(stab=(0.5, 'verb', 1.4), pad=(0.5, 'verb', 3.0), vox=(0.85, 'verb', 1.8), lead=(0.55, 'dly', 0.75), clap=(0.55, 'verb', 1.2), perc=(0.55, None, 0), hats=(0.6, None, 0))
def ice_hit():
    t = T(1.0); y = np.zeros(len(t))
    for k in range(14):
        p = int(rng.uniform(0, 0.3) * SR); L = int(rng.uniform(0.004, 0.03) * SR); fc = rng.uniform(1800, 8000)
        s = bp(rng.standard_normal(L) * np.exp(-np.arange(L) / (L / 4)), fc * 0.8, fc * 1.25); y[p:p + L] += s[:max(0, min(L, len(t) - p))]
    return y / np.abs(y).max() * 0.8 + np.sin(2 * np.pi * (40 + 80 * np.exp(-t * 9)) * t) * np.exp(-t * 9) * 0.6

# ======================================================================= 3. THREE CUP SHUFFLE · 132 · Em 9A
def shuffle():
    S = Song(132, 136); b = S.b; SW = 0.33     # the swing
    K = kick(f0=52, punch=0.9, dec=7.5)
    four(S, 0, 40, K); four(S, 48, 80, K); four(S, 96, 136, K)
    hats16(S, 0, 40, 0.2, SW, 1.1); hats16(S, 48, 80, 0.22, SW, 1.1); hats16(S, 96, 132, 0.22, SW, 1.1)
    hats_off(S, 16, 40, 0.38, True, 1.05); hats_off(S, 48, 80, 0.4, True, 1.05); hats_off(S, 96, 128, 0.4, True, 1.05)
    cl = clap(1.1)
    for bar in list(range(16, 40)) + list(range(48, 80)) + list(range(96, 128)):
        for beat in (1, 3): S.add('clap', cl, S.t(bar, beat), 0.5)
        if bar % 4 == 3: S.add('clap', cl, S.t(bar, 3.5) + SW * b / 2, 0.3)
    # the three cups: bongo-ish percussion, swung
    cups = [perc(520), perc(690), perc(910)]
    for bar in list(range(8, 40)) + list(range(48, 80)) + list(range(96, 124)):
        for k, st in enumerate((0.5, 1.25, 2.0, 2.75, 3.5)): S.add('perc', cups[(k + bar) % 3], S.t(bar, st) + (SW * b / 4 if (st * 4) % 2 else 0), 0.4, [-0.5, 0, 0.5][(k + bar) % 3])
    # the hook: a three-note marimba figure that keeps swapping which cup the ball is under
    order = [[64, 67, 71], [67, 71, 64], [71, 64, 67], [64, 71, 67]]
    def marimba(m, d):
        a = bell(m, d) * 0.9; p = pluck(m, d * 0.5, 2600, 'sqr') * 0.3; n = max(len(a), len(p)); return np.pad(a, (0, n - len(a))) + np.pad(p, (0, n - len(p)))
    for bar in list(range(24, 40)) + list(range(48, 80)) + list(range(84, 96)) + list(range(96, 120)):
        o = order[(bar // 4) % 4]; up = 12 if bar >= 104 and bar < 120 else 0
        for k, st in enumerate((0, 0.75, 1.5, 2.5, 3.0, 3.5)): S.add('lead', marimba(o[k % 3] + up, 0.6), S.t(bar, st) + (SW * b / 4 if (st * 4) % 2 else 0), 0.3, [-0.4, 0, 0.4][k % 3])
    # bass: bouncy, swung, E minor
    roots = [28, 28, 31, 26]
    for bar in list(range(16, 40)) + list(range(48, 80)) + list(range(96, 128)):
        r = roots[(bar // 4) % 4]
        for st, o in ((0.5, 0), (1.25, 12), (1.5, 0), (2.5, 0), (3.0, 7), (3.5, 0)):
            S.add('bass', bass(r + o, b * 0.3, 'saw', cut=600, env_amt=1300), S.t(bar, st) + (SW * b / 4 if (st * 4) % 2 else 0), 0.55)
    prog = [[52, 55, 59, 62], [52, 55, 59, 62], [55, 59, 62, 66], [50, 54, 57, 62]]
    for bar in range(80, 96, 4): S.add('pad', pad(prog[(bar // 4) % 4], 4 * S.bar - 0.1, cut=1700, att=1.0), S.t(bar), 0.5)
    S.add('fx', riser(8 * S.bar), S.t(40), 0.5); snare_roll(S, 44, 4, 0.4)
    for k, w in enumerate(['three', 'two', 'one']): S.add('vox', vox(w), S.t(47, k), 0.85)
    S.add('fx', impact(), S.t(48), 0.6); S.add('fx', crash(), S.t(48), 0.5)
    S.add('fx', riser(4 * S.bar), S.t(92), 0.5); snare_roll(S, 92, 4, 0.4)
    for k, w in enumerate(['three', 'two', 'one']): S.add('vox', vox(w), S.t(95, k), 0.85)
    S.add('fx', impact(), S.t(96), 0.6); S.add('fx', crash(), S.t(96), 0.5); S.add('fx', downlift(), S.t(80), 0.5)
    S.add('vox', vox('doors_at_twelve'), S.t(30, 1), 0.7); S.add('vox', vox('last_call'), S.t(126), 0.75); S.add('vox', vox('club_freeze_cocky'), S.t(87), 0.75)
    return S, 'Three Cup Shuffle', 'The Shell Game', 'Em', '9A', phrases([(0, 'intro'), (16, 'phrase'), (40, 'build'), (48, 'drop'), (80, 'break'), (92, 'build'), (96, 'drop'), (120, 'outro')]), \
        dict(lead=(0.55, 'dly', 0.75), perc=(0.6, 'verb', 1.0), pad=(0.5, 'verb', 3.0), vox=(0.85, 'verb', 1.6), clap=(0.55, 'verb', 1.2), hats=(0.6, None, 0))

# ======================================================================= 4. HALL OF THE MOUNTAIN FRIDGE · 140 · Bm 10A
# Grieg, 1875 (public domain). the theme in eighth notes: (midi, eighths)
THEME = [(59, 1), (61, 1), (62, 1), (64, 1), (66, 1), (62, 1), (66, 2), (65, 1), (61, 1), (65, 2), (64, 1), (60, 1), (64, 2),
         (59, 1), (61, 1), (62, 1), (64, 1), (66, 1), (62, 1), (66, 1), (71, 1), (69, 1), (66, 1), (62, 1), (66, 1), (69, 4)]
def theme_at(S, bar, inst, stem, gain, oct_=0, eighth=None, pan=0.0):
    e = eighth or S.b / 2; t = S.t(bar)
    for m, d in THEME: S.add(stem, inst(m + 12 * oct_, d * e * 0.92), t, gain, pan); t += d * e
def fridge():
    S = Song(140, 128); b = S.b
    K = kick(f0=46, punch=1.2, dec=5.5, click=0.8); Kh = kick(f0=42, punch=1.4, dec=3.2, click=1.0)
    four(S, 0, 48, K); four(S, 48, 64, Kh); four(S, 88, 112, Kh); four(S, 112, 128, K)
    hats16(S, 16, 32, 0.12); hats16(S, 32, 47, 0.2); hats16(S, 48, 64, 0.22); hats16(S, 88, 108, 0.22); hats16(S, 112, 124, 0.18)
    hats_off(S, 48, 64, 0.4); hats_off(S, 88, 112, 0.4)
    claps(S, 32, 46, 0.45); claps(S, 48, 64, 0.6); claps(S, 88, 112, 0.6)
    pz = lambda m, d: pluck(m, min(d, 0.3), 1800 + 0, 'saw') * 0.9
    # the intro: the theme, quiet, pizzicato, getting louder (the original crescendo)
    for k, bar in enumerate(range(8, 32, 4)): theme_at(S, bar, pz, 'lead', 0.12 + 0.05 * k, -1 if k < 2 else 0)
    # the build: the theme on the lead, filtered up
    theme_at(S, 32, lambda m, d: lead(m, d, 0.004, 1600), 'lead', 0.35); theme_at(S, 36, lambda m, d: lead(m, d, 0.004, 2600), 'lead', 0.38)
    theme_at(S, 40, lambda m, d: lead(m, d, 0.004, 3800), 'lead', 0.4, 0, b / 4); theme_at(S, 42, lambda m, d: lead(m, d, 0.004, 4800), 'lead', 0.42, 0, b / 4)
    theme_at(S, 44, lambda m, d: lead(m, d, 0.004, 5200), 'lead', 0.42, 1, b / 4)
    # the drop: theme on a big lead, an octave of 808 under it, stabs on the offbeats
    for bar in (48, 52, 56, 60): theme_at(S, bar, lambda m, d: lead(m, d, 0.007, 6500), 'lead', 0.5, 0); theme_at(S, bar, lambda m, d: lead(m, d, 0.0, 3000), 'lead', 0.25, -1, None, 0.0)
    roots = [35, 35, 41, 40]   # B, B, F (the E#), E
    for bar in list(range(48, 64)) + list(range(88, 112)):
        r = roots[(bar // 1) % 4]
        for st in (0, 0.75, 1.5, 2.5, 3.0): S.add('bass', bass(r, b * 0.5, '808', glide_from=r + 12 if st == 0 and bar % 4 == 0 else None), S.t(bar, st), 0.62)
        for st in (0.5, 1.5, 2.5, 3.5): S.add('stab', stab([59, 62, 66] if r == 35 else [53, 57, 60] if r == 41 else [52, 55, 59], 0.1, 3600), S.t(bar, st), 0.35)
    # the break: halftime, bells play it slow, 808 slides, hat rolls
    sn = snare(200)
    for bar in range(64, 80):
        S.kick_at(S.t(bar, 0), Kh, 0.9)
        if bar % 2: S.kick_at(S.t(bar, 2.75), Kh, 0.7)
        S.add('clap', sn, S.t(bar, 2), 0.55); S.add('clap', clap(), S.t(bar, 2), 0.35)
        for k in range(8 if bar % 4 < 3 else 16): S.add('hats', hat(False, 1.1), S.t(bar, k * (0.5 if bar % 4 < 3 else 0.25)), 0.16 + 0.06 * (k % 2 == 0), 0.2)
        r = roots[(bar // 2) % 4]; S.add('bass', bass(r, S.bar * 0.9, '808', glide_from=r - 5), S.t(bar), 0.55)
    theme_at(S, 64, lambda m, d: bell(m, d * 1.5), 'lead', 0.35, 1, b); theme_at(S, 72, lambda m, d: bell(m, d * 1.5), 'lead', 0.35, 1, b)
    for bar in range(64, 80, 4): S.add('pad', pad([47, 54, 59, 62], 4 * S.bar - 0.1, cut=1500, att=1.4), S.t(bar), 0.45)
    # build 2: accelerating, like the original's ending
    S.add('fx', riser(8 * S.bar), S.t(80), 0.5); snare_roll(S, 84, 4, 0.45)
    theme_at(S, 80, lambda m, d: lead(m, d, 0.004, 3000), 'lead', 0.35, 0, b / 4); theme_at(S, 82, lambda m, d: lead(m, d, 0.004, 4200), 'lead', 0.38, 0, b / 4)
    theme_at(S, 84, lambda m, d: lead(m, d, 0.004, 5200), 'lead', 0.4, 1, b / 4); theme_at(S, 86, lambda m, d: lead(m, d, 0.004, 6000), 'lead', 0.42, 1, b / 4)
    S.add('vox', vox('let_it_drop'), S.t(87, 2), 0.85)
    # drop 2: up an octave, the stabs go double time
    for bar in (88, 92, 96, 100, 104): theme_at(S, bar, lambda m, d: lead(m, d, 0.007, 7000), 'lead', 0.5, 1 if bar < 104 else 0); theme_at(S, bar, lambda m, d: lead(m, d, 0.0, 3200), 'lead', 0.25, 0)
    for bar in range(104, 112):
        for k in range(16): S.add('stab', stab([59, 62, 66], 0.06, 4200), S.t(bar, k / 4), 0.22)
    # the horns, the website, the impacts
    S.add('vox', vox('this_is_a_website'), S.t(30, 2), 0.75); S.add('vox', vox('air_horn'), S.t(47, 0), 0.75); S.add('vox', vox('air_horn'), S.t(111, 2), 0.7)
    S.add('fx', impact(), S.t(48), 0.7); S.add('fx', crash(), S.t(48), 0.5); S.add('fx', impact(), S.t(88), 0.7); S.add('fx', crash(), S.t(88), 0.5)
    S.add('fx', downlift(), S.t(64), 0.5); S.add('fx', crash(), S.t(112), 0.4); S.add('fx', riser(4 * S.bar), S.t(44), 0.4)
    return S, 'Hall of the Mountain Fridge', 'Grieg vs. The Fridge', 'Bm', '10A', phrases([(0, 'intro'), (16, 'phrase'), (32, 'build'), (48, 'drop'), (64, 'break'), (80, 'build'), (88, 'drop'), (112, 'outro')]), \
        dict(lead=(0.5, 'verb', 1.6), stab=(0.45, 'verb', 1.2), pad=(0.5, 'verb', 3.0), vox=(0.85, 'verb', 1.6), clap=(0.5, 'verb', 1.2), hats=(0.6, None, 0))
