from kit import *

class Body:
    """the lower body: a loft. S is the spec for one car (see cars.py)"""
    def __init__(b, S):
        b.S = S; b.z0, b.z1 = S['z']; b.HW = S['hw']; b.y0 = S['y0']; b.YT = S['yt']
        b.top = pchip(S['top'])            # y of the hood / belt / deck along z, at the middle of the car
        b.bot = pchip(S['bot'])            # y of the sill line
        b.plan = pchip(S['plan'])          # half width at the widest, as a share of (hw - flare)
        b.fl = S.get('flare', .03); b.wz = S['wheels']
    def width(b, z):
        rc = b.S.get('rc', .12); d0, d1 = z - b.z0, b.z1 - z; w = (b.HW - b.fl) * b.plan(z)
        for d, r in ((d0, rc), (d1, b.S.get('rcr', rc))):
            if d < r: w -= r - math.sqrt(max(0, r * r - (r - d) ** 2))
        return w
    def rake(b, z, y):
        n = b.S.get('rake', 0); t = b.S.get('raker', 0); h = max(0, min(1, (y - b.y0) / max(.05, b.top(b.z0 if z < 0 else b.z1) - b.y0)))
        L = .35
        k0 = ss(L, 0, z - b.z0); k1 = ss(L, 0, b.z1 - z)
        return n * b.S.get('rakef', lambda h: h)(h) * k0 - t * b.S.get('rakerf', lambda h: h)(h) * k1
    def bulge(b, z, y):
        f = 0
        for wz, r in b.wz:
            R = r * b.S.get('flarew', 1.55); q = (z - wz) / R; v = (y - r) / (R * b.S.get('flareh', 1.05))
            e = b.S.get('flarep', 2); f = max(f, math.exp(-(abs(q) ** e + (max(0, v) ** e)) * 1.25))
        return f * b.fl
    def section(b, z, n=(5, 12, 8, 9)):
        """right half, from the sill up and over to the middle"""
        S = b.S; yt, yb = b.top(z), b.bot(z); w = b.width(z); rs = min(S.get('rs', .08), (yt - yb) * .45); cr = S.get('crown', .03) - sum(f * math.exp(-((z - wz) / .42) ** 2) for f, (wz, r) in zip(S.get('fender', (0, 0)), b.wz)); tuck = S.get('tuck', .06); th = S.get('tumble', .04)
        rb = min(.07, (yt - yb) * .2); P = []; h = yt - yb; belt = S.get('belt', .55)
        def side(y):
            t = (y - yb) / h; x = w - tuck * max(0, (.35 - t) / .35) ** 2 - th * max(0, (t - belt) / (1 - belt)) ** 1.6
            for (ly, amt, wd) in S.get('lines', ()):      # a crease: the metal steps in above it
                x -= amt * ss(ly - wd, ly + wd, y)
            return x + b.bulge(z, y)
        for i in range(n[0]): a = pi / 2 * i / n[0]; P.append((side(yb + rb) - rb + math.sin(a) * rb, yb + rb - math.cos(a) * rb))
        y1 = yt - rs - cr
        for i in range(n[1]): y = lerp(yb + rb, y1, i / n[1]); P.append((side(y), y))
        xs = side(y1)
        for i in range(n[2]): a = pi / 2 * i / n[2]; e = S.get('rse', 1); P.append((xs - rs + math.cos(a) ** e * rs, y1 + math.sin(a) ** e * rs))
        for i in range(n[3] + 1): t = i / n[3]; x = (xs - rs) * (1 - t); q = x / (xs - rs + 1e-6); P.append((x, yt - cr * q * q * (1 if S.get('crownp', 2) == 2 else abs(q))))
        return P
    def hood(b, x, z):
        """the height of the painted top at (x, z)"""
        P = b.section(z); mx = max(p[0] for p in P); x = min(abs(x), mx - .004)
        for i in range(len(P) - 1):
            (xa, ya), (xb, yb) = P[i], P[i + 1]
            if ya > b.bot(z) + .1 and xb <= abs(x) <= xa: t = (xa - abs(x)) / max(1e-6, xa - xb); return ya + (yb - ya) * t
        return b.top(z)
    def side(b, z, y):
        P = b.section(z)
        for i in range(len(P) - 1):
            (xa, ya), (xb, yb) = P[i], P[i + 1]
            if ya <= y <= yb: t = (y - ya) / max(1e-6, yb - ya); return xa + (xb - xa) * t
        return P[8][0]
    def stations(b):
        Z = list(np.linspace(b.z0, b.z1, b.S.get('nz', 84)))
        for e, s in ((b.z0, 1), (b.z1, -1)): Z += [e + s * d for d in (.004, .012, .022, .036, .055, .08, .11)]
        return sorted(set(round(z, 4) for z in Z))
    def loft(b):
        Z = b.stations(); V = []; F = []; rows = []
        for z in Z:
            P = b.section(z); full = P + [(-x, y) for x, y in reversed(P[:-1])]; rows.append(len(full)); base = len(V)
            V += [(x, y, z + b.rake(z, y)) for x, y in full]
        n = rows[0]
        for i in range(len(Z) - 1): F += [(i * n + j, i * n + j + 1, (i + 1) * n + j + 1, (i + 1) * n + j) for j in range(n - 1)] + [(i * n + n - 1, i * n, (i + 1) * n, (i + 1) * n + n - 1)]
        F += [tuple(range(n - 1, -1, -1)), tuple(range((len(Z) - 1) * n, len(Z) * n))]
        # the skin's own shading: smooth along the car, a soft edge where it turns the corner into the nose
        return mesh('body', V, F, 'paint', b.S.get('sharp', 42))
    # --- things taken out of the body
    def arches(b, side=1):
        out = []
        for wz, r in b.wz:
            R = r + b.S.get('arch', .065); x0 = b.HW - b.S.get('wellin', .36); c = cyl(R, 'x', (0, r + .012, wz), x0, b.HW + .2, 'under', 44)
            out.append(c); out.append(mirror(c))
        return out
    def ribbon_side(b, pts, w=.0055, depth=.02, closed=True, sides=(1, -1)):
        """a shut line down the side: pts are (z, y)"""
        out = []
        for s in sides:
            V = []; F = []; P = pts + [pts[0]] if closed else pts; k = len(P)
            for i, (z, y) in enumerate(P):
                a, c = P[i - 1] if i else (P[-2] if closed else P[0]), P[(i + 1)] if i < k - 1 else (P[1] if closed else P[-1])
                d = np.array([c[0] - a[0], c[1] - a[1]], float); d /= np.linalg.norm(d) or 1; nrm = np.array([-d[1], d[0]]) * w / 2
                xs = b.side(z, y)
                for sg in (1, -1): V += [(s * (xs - depth), y + nrm[1] * sg, z + nrm[0] * sg), (s * (xs + .06), y + nrm[1] * sg, z + nrm[0] * sg)]
            for i in range(k - 1):
                p, q = i * 4, i * 4 + 4; F += [(p, p + 1, q + 1, q), (p + 2, q + 2, q + 3, p + 3), (p + 1, p + 3, q + 3, q + 1), (p, q, q + 2, p + 2)]
            if not closed: F += [(0, 2, 3, 1), ((k - 1) * 4, (k - 1) * 4 + 1, (k - 1) * 4 + 3, (k - 1) * 4 + 2)]
            out.append(mesh('rib', V, F, 'trim', None))
        return out
    def ribbon_top(b, pts, w=.0055, depth=.02, closed=True):
        """a shut line on the hood or the deck: pts are (x, z)"""
        P = pts + [pts[0]] if closed else pts; k = len(P); V = []; F = []
        for i, (x, z) in enumerate(P):
            a, c = P[i - 1] if i else (P[-2] if closed else P[0]), P[(i + 1)] if i < k - 1 else (P[1] if closed else P[-1])
            d = np.array([c[0] - a[0], c[1] - a[1]], float); d /= np.linalg.norm(d) or 1; nrm = np.array([-d[1], d[0]]) * w / 2; y = b.hood(x, z)
            for sg in (1, -1): V += [(x + nrm[0] * sg, y - depth, z + nrm[1] * sg), (x + nrm[0] * sg, y + .06, z + nrm[1] * sg)]
        for i in range(k - 1):
            p, q = i * 4, i * 4 + 4; F += [(p, p + 1, q + 1, q), (p + 2, q + 2, q + 3, p + 3), (p + 1, p + 3, q + 3, q + 1), (p, q, q + 2, p + 2)]
        if not closed: F += [(0, 2, 3, 1), ((k - 1) * 4, (k - 1) * 4 + 1, (k - 1) * 4 + 3, (k - 1) * 4 + 2)]
        return [mesh('rib', V, F, 'trim', None)]
    # --- the fridge door slabs that sit on top of it: hood and deck
    def slab(b, x0, x1, z0, z1, m='paint', h=.022, r=.05, inset=0, nx=14, nz=26, n=5, lift=0):
        """a door panel that follows the top of the car: rounded corners, thick soft edges"""
        cx, cz, w, l = (x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0; rings = [(0, 0.0), (0, .55), (.12, .86), (.45, 1.0), (1.2, 1.03)]
        out = rrect(cx, cz, w, l, r, n); 
        # resample the outline so it follows the crown
        O = []; 
        for i in range(len(out)):
            a, c = np.array(out[i]), np.array(out[(i + 1) % len(out)]); L = np.linalg.norm(c - a); k = max(1, int(L / .07)); O += [tuple(a + (c - a) * j / k) for j in range(k)]
        k = len(O); V = []; F = []; e = h * 1.1
        def sh(p, d):
            sx, sz = (w / 2 - d) / (w / 2), (l / 2 - d) / (l / 2); return cx + (p[0] - cx) * sx, cz + (p[1] - cz) * sz
        for d, q in rings:
            for p in O: x, z = sh(p, d * e); V.append((x, b.hood(x, z) - .004 + lift + (h + .004) * q, z + b.rake(z, b.hood(x, z))))
        for s in range(len(rings) - 1): F += [(s * k + i, s * k + (i + 1) % k, (s + 1) * k + (i + 1) % k, (s + 1) * k + i) for i in range(k)]
        o = mesh('slab', V, F, m, None); bm = bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table()
        # the middle: concentric rings in to the centre
        last = [bm.verts[(len(rings) - 1) * k + i] for i in range(k)]; dn = 7; base = 1.2 * e
        for s in range(1, dn + 1):
            t = s / dn; row = []
            if s == dn: x, z = cx, cz; row = [bm.verts.new(B((x, b.hood(x, z) + h * 1.03 + lift, z + b.rake(z, b.hood(x, z)))))] * k
            else:
                for p in O:
                    ax, az = sh(p, base); x, z = cx + (ax - cx) * (1 - t), cz + (az - cz) * (1 - t); row.append(bm.verts.new(B((x, b.hood(x, z) + h * 1.03 + lift, z + b.rake(z, b.hood(x, z))))))
            for i in range(k):
                j = (i + 1) % k; f = [last[i], last[j]] + ([row[j], row[i]] if s < dn else [row[0]])
                bm.faces.new(f, o.data.polygons[0] and None) if False else bm.faces.new(f)
            last = row
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        # recalc can turn an open sheet inside out: check against up
        up = sum(f.normal.z * f.calc_area() for f in bm.faces)
        if up < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
        bm.to_mesh(o.data); bm.free(); return shade(o, 50)

class House:
    """the greenhouse: windscreen, side glass, back glass, pillars, roof. a loft between the base outline and the roof outline"""
    def __init__(h, body, S):
        h.b = body; h.S = S
        # base: cowl z, back z, half width. top: windscreen header z, back header z, half width
        h.zc, h.zb, h.wb = S['base']; h.zf, h.zr, h.wr = S['roof']; h.YT = body.YT; h.bow = S.get('bow', .10); h.bowr = S.get('bowr', .06); h.crown = S.get('rcrown', .028)
        h.nf, h.ns, h.na, h.nb = 14, S.get('ns', 20), 3, 14
    def outline(h, t):
        """t 0 at the body, 1 at the roof edge. list of (x, y, z) going round from the left front corner"""
        c = h.S.get('curve', .35)            # side glass curves in more near the top
        tw = t + c * t * (t - 1) * .5; w = lerp(h.wb, h.wr, tw); zf = lerp(h.zc, h.zf, t); zr = lerp(h.zb, h.zr, t); ytop = h.YT - h.crown - h.S.get('redge', .03)
        cr = h.S.get('corner', .06) * lerp(1, .6, t); bow = h.bow * lerp(1, h.S.get('bowt', .4), t); bowr = h.bowr * lerp(1, .5, t); P = []
        def y(x, z): lo = h.b.hood(x, z) - .012; return lo + (ytop - lo) * t
        for i in range(h.nf + 1): x = -w + cr + (2 * w - 2 * cr) * i / h.nf; q = x / (w - cr); P.append((x, zf + bow * q * q))
        for i in range(1, h.na): a = i / h.na * pi / 2; P.append((w - cr + math.sin(a) * cr, zf + bow + cr * 1.0 * (1 - math.cos(a))))
        z0, z1 = zf + bow + cr, zr - bowr - cr
        for i in range(h.ns + 1): P.append((w + h.S.get('barrel', .012) * math.sin(pi * i / h.ns), lerp(z0, z1, i / h.ns)))
        for i in range(1, h.na): a = i / h.na * pi / 2; P.append((w - cr + math.cos(a) * cr, z1 + math.sin(a) * cr))
        for i in range(h.nb + 1): x = w - cr - (2 * w - 2 * cr) * i / h.nb; q = x / (w - cr); P.append((x, zr - bowr * q * q))
        for i in range(1, h.na): a = i / h.na * pi / 2; P.append((-(w - cr) - math.sin(a) * cr, z1 + cr * math.cos(a)))
        for i in range(h.ns + 1): P.append((-w - h.S.get('barrel', .012) * math.sin(pi * i / h.ns), lerp(z1, z0, i / h.ns)))
        for i in range(1, h.na): a = i / h.na * pi / 2; P.append((-(w - cr) - math.cos(a) * cr, zf + bow + cr * (1 - math.sin(a))))
        return [(x, y(x, z), z) for x, z in P]
    def seg(h, j):
        """which window a column belongs to"""
        nf, ns, na, nb = h.nf, h.ns, h.na, h.nb; k = 0
        if j < nf: return 'f', j / nf
        k = nf + na
        if nf <= j < k: return 'a', 0
        if j < k + ns: return 'r', (j - k) / ns
        k += ns
        if j < k + na: return 'c', 0
        k += na
        if j < k + nb: return 'b', (j - k) / nb
        k += nb
        if j < k + na: return 'c', 0
        k += na
        if j < k + ns: return 'l', 1 - (j - k + 1) / ns
        return 'a', 0
    def build(h, car):
        nt = 12; T = [i / nt for i in range(nt + 1)]; rows = [h.outline(t) for t in T]; n = len(rows[0]); V = [p for r in rows for p in r]
        g0, g1 = h.S.get('sill', .10), h.S.get('head', .95); GF = {'f': [], 'b': [], 'r': [], 'l': []}; PF = []
        side = h.S.get('side', [(.03, .97)])        # the side windows, as spans along the side
        for i in range(nt):
            tm = (i + .5) / nt
            for j in range(n):
                q = (j + 1) % n; f = (i * n + j, i * n + q, (i + 1) * n + q, (i + 1) * n + j); s, u = h.seg(j); ok = g0 < tm < g1
                if s in 'rl': um = u + .5 / h.ns; ok = ok and any(a < um < c for a, c in side)
                if s == 'b' and h.S.get('noback'): ok = False
                (GF[s] if ok and s in GF else PF).append(f)
        # roof skin: rings in from the edge, rolled over a soft edge and crowned
        top = rows[-1]; cx = 0; cz = sum(p[2] for p in top) / n; ed = h.S.get('redge', .03); ringsT = [(.10, .55), (.28, .9), (.6, 1.0)]; last = [nt * n + j for j in range(n)]; YE = top[0][1]
        def ring(d, y):
            base = len(V)
            for p in top: V.append((p[0] * (1 - d), y(p[0] * (1 - d), cz + (p[2] - cz) * (1 - d)), cz + (p[2] - cz) * (1 - d)))
            return [base + j for j in range(n)]
        RF = []; wR = h.wr; zz = [p[2] for p in top]; LR = (max(zz) - min(zz)) / 2; cz = (max(zz) + min(zz)) / 2
        crown = lambda x, z: h.YT - h.crown * max((x / wR) ** 2, min(1, abs((z - cz) / LR)) ** 3 * h.S.get('rcz', .6))
        for d, k in ((.018, .45), (.045, .8), (.085, .96), (.14, 1.0)): 
            r = ring(d, lambda x, z, k=k: lerp(YE, crown(x, z), k)); RF += [(last[j], last[(j + 1) % n], r[(j + 1) % n], r[j]) for j in range(n)]; last = r
        for d in (.28, .45, .62, .8): r = ring(d, crown); RF += [(last[j], last[(j + 1) % n], r[(j + 1) % n], r[j]) for j in range(n)]; last = r
        V.append((0, h.YT, cz)); RF += [(last[j], last[(j + 1) % n], len(V) - 1) for j in range(n)]
        skin = mesh('house', V, PF + RF, 'paint', None); clean(skin); outward(skin, (0, h.YT - .15, cz)); shade(skin, 40)
        md = skin.modifiers.new('s', 'SOLIDIFY'); md.thickness = .022; md.offset = -1; modapply(skin, md); shade(skin, 40)
        car.add('shell', skin); glass = []
        roofglass = h.S.get('roofglass')
        for k, fs in GF.items():
            if not fs: continue
            g = mesh('glass', V, fs, 'glass', None); clean(g); outward(g, (0, h.YT - .15, cz)); shade(g, 60)
            seal(car, g, h.S.get('seal', .0075), 'shell' if True else 'glass'); inset(g, .006); glass.append(g)
        car.add('glass', glass); return h
def clean(o):
    bm = bmesh.new(); bm.from_mesh(o.data); lo = [v for v in bm.verts if not v.link_faces]; bmesh.ops.delete(bm, geom=lo, context='VERTS'); bm.to_mesh(o.data); bm.free()
def outward(o, c):
    C = Vector(B(c)); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); s = sum((f.calc_center_median() - C).dot(f.normal) * f.calc_area() for f in bm.faces)
    if s < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    bm.to_mesh(o.data); bm.free()
def inset(o, d):
    N = [v.normal.copy() for v in o.data.vertices]
    for v, n in zip(o.data.vertices, N): v.co -= n * d
def loops(o):
    """the open edges of a sheet, as closed loops of points (in game axes)"""
    bm = bmesh.new(); bm.from_mesh(o.data); E = {e for e in bm.edges if len(e.link_faces) == 1}; out = []
    while E:
        e = E.pop(); L = [e.verts[0], e.verts[1]]
        while True:
            nx = next((x for x in L[-1].link_edges if x in E), None)
            if not nx: break
            E.discard(nx); L.append(nx.other_vert(L[-1]))
        if L[0] == L[-1]: L.pop()
        out.append([(v.co.x, v.co.z, -v.co.y) for v in L])
    bm.free(); return out
def seal(car, g, r, part, m='rubber'):
    for L in loops(g): car.add(part, tube(L, r, m, 6, closed=True))
