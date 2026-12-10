import sys, json, os, subprocess, numpy as np, soundfile as sf, time
from synth import *
import tracks
OUT = '/home/claude/club/public/house'; os.makedirs(OUT, exist_ok=True)
DEF = dict(kick=(0.85, None, 0), bass=(0.85, None, 0), fx=(0.55, 'verb', 2.4))
def render(fn, slug, seconds=None):
    t0 = time.time(); S, title, artist, key, cam, ph, mix = fn()
    for st in ('bass', 'pad', 'stab', 'lead'): S.duck(st, 0.75 if st == 'bass' else 0.55)
    out = np.zeros((S.n, 2)); sends = {}
    for name, x in S.stems.items():
        g, send, prm = mix.get(name, DEF.get(name, (0.6, None, 0)))
        out += x * g
        if send == 'verb': sends.setdefault(('verb', prm), np.zeros_like(out)); sends[('verb', prm)] += x * g * 0.3
        elif send == 'dub': out += delay(x * g, prm * S.b, fb=0.55, taps=7, lpf=2600) * 0.55; sends.setdefault(('verb', 2.6), np.zeros_like(out)); sends[('verb', 2.6)] += x * g * 0.25
        elif send == 'dly': out += delay(x * g, prm * S.b, fb=0.4, taps=5, lpf=3800) * 0.4
    for (kind, rt), x in sends.items(): out += reverb(hp(x, 250), rt, 6500) * 0.9
    out = hp(out, 25, 2); y = master(out, 0.93, 1.25)
    # trim to the end of the music plus the tail
    end = int((S.start + S.bars * S.bar + 1.5) * SR); y = y[:end]; f = int(1.0 * SR); y[-f:] *= np.linspace(1, 0, f)[:, None] ** 2
    wav = f'/tmp/{slug}.wav'; sf.write(wav, y.astype(np.float32), SR, subtype='FLOAT')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', f'{OUT}/{slug}.m4a'], check=True)
    meta = dict(bpm=S.bpm, firstBeat=S.start, key=key, camelot=cam, confidence=1, variable=False, phrases=ph)
    print(f'{slug}: {len(y) / SR:.1f}s rendered in {time.time() - t0:.0f}s, peak {np.abs(y).max():.3f}')
    return dict(id=slug, title=title, artist=artist, file=f'{slug}.m4a', art=f'house/{slug}.png', duration=round(len(y) / SR, 3), meta=meta)
if __name__ == '__main__':
    which = sys.argv[1:] or ['precinct9', 'mainroom', 'shuffle', 'fridge']
    slugs = dict(precinct9='precinct-9-interrogation-dub', mainroom='club-freeze-main-room', shuffle='three-cup-shuffle', fridge='hall-of-the-mountain-fridge')
    res = [render(getattr(tracks, w), slugs[w]) for w in which]
    js = f'{OUT}/house.json'; cur = json.load(open(js)) if os.path.exists(js) else {'tracks': []}
    order = ['precinct-9-interrogation-dub', 'club-freeze-main-room', 'three-cup-shuffle', 'hall-of-the-mountain-fridge']
    byid = {t['id']: t for t in cur['tracks']}; byid.update({t['id']: t for t in res})
    json.dump({'note': 'made for the club. exact grids.', 'tracks': [byid[i] for i in order if i in byid]}, open(js, 'w'), indent=1)
