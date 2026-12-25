"""build.py - full size versions of the textures the ps2 set was cut from. colour is matched to the small ones so nothing changes hue;
the second file carries the surface: normal x, normal y, roughness"""
import json, glob, numpy as np
from PIL import Image
S = '/home/claude/art/tex/src/'; O = '/home/claude/site/racing/hd/tex/'; m = json.load(open('/home/claude/site/racing/tex/manifest.json')); out = {}
BIG = {'road', 'road_b', 'deck', 'lot', 'glass', 'apart', 'grass', 'dirt', 'gravel', 'walk'}
def one(src, kind):
    f = glob.glob(f'{S}{src}/*_{kind}.jpg'); return Image.open(f[0]) if f else None
for k, v in m.items():
    if k == 'apart_mask': continue
    if k == 'graffiti':
        c = one(v['src'], 'Color').convert('RGB'); a = one(v['src'], 'Opacity').convert('L'); c.putalpha(a); c.save(O + 'graffiti.webp', quality=86, method=6); out[k] = {'w': c.width, 'h': c.height, 'c': 'graffiti.webp'}; continue
    n = 1024 if k in BIG else 512
    c = one(v['src'], 'Color').convert('RGB'); s = (n, n * c.height // c.width); C = np.asarray(c.resize(s, Image.LANCZOS), 'f'); L = np.asarray(Image.open('/home/claude/site/racing/tex/' + v['file']).convert('RGB'), 'f')
    # match on the low frequencies so the fine grain keeps its own contrast
    lo = np.asarray(Image.fromarray(C.astype('u1')).resize((L.shape[1], L.shape[0]), Image.BOX), 'f')
    g = np.clip(L.std((0, 1)) / np.maximum(lo.std((0, 1)), 1), .55, 1.7); C = np.clip((C - C.mean((0, 1))) * g + L.mean((0, 1)), 0, 255).astype('u1')
    Image.fromarray(C).save(f'{O}{k}.webp', quality=80, method=6)
    N = np.asarray(one(v['src'], 'NormalGL').convert('RGB').resize(s, Image.LANCZOS), 'f'); R = one(v['src'], 'Roughness'); R = np.asarray(R.convert('L').resize(s, Image.LANCZOS), 'f') if R else np.full(s[::-1], 200, 'f')
    Q = np.dstack([N[..., 0], N[..., 1], R]).clip(0, 255).astype('u1'); Image.fromarray(Q).save(f'{O}{k}_n.webp', quality=84, method=6)
    out[k] = {'w': s[0], 'h': s[1], 'c': k + '.webp', 'n': k + '_n.webp'}
json.dump(out, open(O + 'manifest.json', 'w')); 
