"""click tracks with a known grid: genre-ish patterns, a pickup before bar 1, a fill and a change every 8 bars"""
import numpy as np, scipy.io.wavfile as wf, json, sys
SR = 44100; rng = np.random.default_rng(1)
def kick():
    t = np.arange(int(0.25 * SR)) / SR; f = 50 + 120 * np.exp(-t * 35); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
def snare():
    n = int(0.18 * SR); t = np.arange(n) / SR; return rng.standard_normal(n) * np.exp(-t * 25) * 0.5 + 0.3 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 30)
def hat():
    n = int(0.05 * SR); t = np.arange(n) / SR; return rng.standard_normal(n) * np.exp(-t * 80) * 0.25
def bass(f, d):
    t = np.arange(int(d * SR)) / SR; return 0.4 * np.sin(2 * np.pi * f * t) * np.exp(-t * 3)
def make(name, bpm, t0, bars, pattern, drift=0.0, chord=True):
    T = 60 / bpm; dur = t0 + bars * 4 * T + 2; y = np.zeros(int(dur * SR) + SR)
    def put(s, t, g=1.0):
        if t < 0: return
        i = int(t * SR); j = min(len(y), i + len(s)); y[i:j] += g * s[:j - i]
    # a pickup: two hats before bar 1
    put(hat(), t0 - T, 0.5); put(hat(), t0 - T / 2, 0.5)
    beat_times = []
    for b in range(bars * 4):
        local_T = T * (1 + drift * np.sin(2 * np.pi * b / (bars * 4)))
        tb = t0 + sum(T * (1 + drift * np.sin(2 * np.pi * k / (bars * 4))) for k in range(b)) if drift else t0 + b * T
        beat_times.append(tb); bar, q = divmod(b, 4)
        loud = 1.0 if (bar // 8) % 2 == 0 else 0.6
        for kind, pos in pattern:
            if int(pos) == q:
                tt = tb + (pos - int(pos)) * local_T
                put({'k': kick, 's': snare, 'h': hat}[kind](), tt, loud * (1.3 if (kind == 'k' and q == 0) else 1.0))
        if q == 0 and chord: put(bass([55, 65.4, 49, 73.4][bar % 4], 4 * T), tb, loud)
    wf.write(f'test/{name}.wav', SR, (y / np.abs(y).max() * 0.9 * 32767).astype(np.int16))
    return {'name': name, 'bpm': bpm, 'firstBeat': t0, 'drift': drift}
house = [('k', 0), ('k', 1), ('k', 2), ('k', 3), ('h', 0.5), ('h', 1.5), ('h', 2.5), ('h', 3.5), ('s', 1), ('s', 3)]
hiphop = [('k', 0), ('k', 1.75), ('k', 2.5), ('s', 1), ('s', 3)] + [('h', q / 2) for q in range(8)]
trap = [('k', 0), ('k', 2.75), ('s', 2)] + [('h', q / 4) for q in range(16)]
dnb = [('k', 0), ('k', 2.5), ('s', 1), ('s', 3)] + [('h', q / 2) for q in range(8)]
meta = [make('house124', 124.0, 0.437, 64, house), make('hiphop92', 92.0, 1.211, 48, hiphop), make('trap140', 140.0, 0.733, 64, trap),
        make('dnb174', 174.0, 0.25, 96, dnb), make('house1265', 126.5, 2.002, 64, house), make('live_drift', 118.0, 0.9, 48, house, drift=0.03)]
json.dump(meta, open('test/synth.json', 'w'), indent=1); print('ok')
