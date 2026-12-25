"""props.py - everything standing beside the road. modelled and baked in Blender, colours live in the vertices (ao already multiplied in).
origin is where the old primitive's origin was, so physics shapes, breaking and placement stay exactly as they were."""
import sys, os; sys.path.insert(0, '/home/claude/art/cars')
from export import *
from kit import *
import random
rnd = random.Random(7)
C = dict(iron=(.30,.31,.32), steel=(.55,.56,.58), dark=(.17,.17,.18), black=(.07,.07,.075), wood=(.29,.21,.15), bark=(.24,.18,.14), orange=(.95,.36,.07), white=(.88,.87,.83), red=(.74,.10,.08), blue=(.12,.24,.60), green=(.13,.33,.20), yellow=(.90,.68,.10), glass=(.10,.13,.16), conc=(.58,.56,.53), cactus=(.26,.38,.24), spine=(.62,.60,.44), grey=(.45,.46,.47), cream=(.80,.76,.66), brown=(.36,.24,.15), rust=(.42,.22,.12), rock=(.44,.40,.36), sage=(.40,.44,.34), amberL=(1.0,.62,.12), corr=(1,1,1))
for k, v in C.items(): PREVIEW['p_' + k] = ((*[x ** 2.2 for x in v], 1), 0, .7)
P = lambda n: 'p_' + n
out = []; uvs = {}
def done(name, obs, ao=.35, ground=False, keepuv=False):
    j = join([o for o in (obs if isinstance(obs, list) else [obs]) if o], name); j.name = name; j.data.name = name
    for o in out: o.hide_render = True
    bake_ao(j, ao, 24, ground); me = j.data; a = me.color_attributes.active_color; n = len(me.loops); q = np.zeros(n * 4, 'f'); a.data.foreach_get('color', q); q = q.reshape(-1, 4); mi = np.zeros(n, 'i')
    for p in me.polygons: mi[p.loop_start:p.loop_start + p.loop_total] = p.material_index
    pal = np.array([C.get(m.name.split('.')[0][2:], (1, 1, 1)) for m in me.materials], 'f'); q[:, :3] = (.35 + .65 * q[:, :3]) * pal[mi]
    me.color_attributes.remove(a); b = me.color_attributes.new('col', 'FLOAT_COLOR', 'CORNER'); b.data.foreach_set('color', q.ravel()); me.color_attributes.active_color = b
    me.materials.clear(); me.materials.append(mat('prop')); [setattr(p, 'material_index', 0) for p in me.polygons]
    out.append(j); print(name, tris([j]), flush=True); return j
def fbm(p, o=5, s=0):
    from mathutils import noise as N; v = 0; a = .5; q = Vector(p) + Vector((s * 13.1, s * 7.7, s * 3.3))
    for i in range(o): v += a * N.noise(q); q = q * 2.03; a *= .5
    return v
def ridge(p, o=5, s=0):
    from mathutils import noise as N; v = 0; a = .5; q = Vector(p) + Vector((s * 13.1, s * 7.7, s * 3.3)); w = 1
    for i in range(o): n = (1 - abs(N.noise(q))) ** 2 * w; w = min(1, n * 1.6); v += a * n; q = q * 2.07; a *= .5
    return v

# ---------------------------------------------------------------- street furniture
def lamp():
    H = 4.0; pole = lathe([(.001, -H), (.19, -H), (.19, -H + .05), (.165, -H + .08), (.16, -H + .55), (.115, -H + .62), (.10, -H + .7), (.062, H - .35), (.06, H - .33)], 'y', (0, 0, 0), P('iron'), 14)
    L = [pole] + [cyl(.022, 'y', (.15 * math.cos(a), 0, .15 * math.sin(a)), -H + .05, -H + .10, P('steel'), 6) for a in (pi / 4, 3 * pi / 4, 5 * pi / 4, 7 * pi / 4)] + [box(.10, -H + .22, -.05, .168, -H + .46, .05, P('dark'), .008)]
    pts = [(0, H - .36, 0)] + [(2.0 * (1 - math.cos(t)) , H - .36 + .28 * math.sin(t) , 0) for t in [pi / 2 * i / 7 for i in range(1, 8)]]
    L += [tube(pts, .042, P('iron'), 9), tube([(0, H - .95, 0), (.55, H - .25, 0)], .02, P('iron'), 6), lathe([(.001, H - .30), (.05, H - .31), (.07, H - .36), (.062, H - .40)], 'y', (0, 0, 0), P('iron'), 12)]
    sh = grid(lambda u, v: (1.95 + .80 * u, H - .10 + .085 * math.sin(pi * v) * (math.sin(pi * min(1, u * 1.15 + .12)) ** .5) - .03 * u, (v - .5) * .34 * (math.sin(pi * (u * .82 + .13)) ** .45)), 14, 10, P('steel')); L.append(sh); L.append(box(1.94, H - .15, -.06, 2.12, H - .02, .06, P('steel'), .02))
    L.append(cyl(.03, 'y', (2.42, 0, 0), H - .03, H + .05, P('blue'), 8)); done('lamp', L, .3)
    done('lamphead', [lathe([(.001, -.075), (.05, -.07), (.10, -.045), (.125, 0)], 'y', (0, 0, 0), P('white'), 16)], .2)
    bpy.data.objects['lamphead'].data.transform(Matrix.Diagonal((2.0, 1.25, 1, 1)))
    bpy.data.objects['lamphead'].data.transform(Matrix.Translation(B((2.34, H - .125, 0))))
def signal():
    L = [lathe([(.001, -2.6), (.17, -2.6), (.17, -2.56), (.13, -2.52), (.125, -2.2), (.085, -2.12), (.075, -2.05), (.065, 2.95), (.03, 3.02), (.001, 3.03)], 'y', (0, 0, 0), P('iron'), 12)]
    for k in range(3):
        y = 2.85 - k * .42; L += [box(-.17, y - .205, -.20, .17, y + .205, .02, P('black'), .03, 2)]
        n = 14; pts = [(.165 * math.cos(a), y + .165 * math.sin(a)) for a in [pi * (-.12 + 1.24 * i / n) for i in range(n + 1)]]
        V = [(x, yy, -.20) for x, yy in pts] + [(x * 1.02, y + (yy - y) * 1.02, -.20 - .24 * (.45 + .55 * max(0, (yy - y) / .165))) for x, yy in pts]; F = [(i, i + 1, i + n + 2, i + n + 1) for i in range(n)]; o = mesh('v', V, F, P('black')); md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = .008; modapply(o, md); L.append(o)
    L += [box(-.24, 1.72, -.012, .24, 3.13, .0, P('black'), .02), box(-.05, 2.75, .0, .05, 2.83, .10, P('iron')), box(-.05, 2.05, .0, .05, 2.13, .10, P('iron')), box(-.09, -1.65, -.13, .09, -1.35, -.06, P('yellow'), .012), cyl(.028, 'z', (0, -1.5, 0), -.145, -.12, P('steel'), 10)]; done('signal', L, .3)
def lot():
    L = [box(-.15, -5.5, -.15, .15, 5.5, .15, P('dark'), .02), cyl(.36, 'y', (0, 0, 0), -5.5, -4.75, P('conc'), 20, .03), box(-.22, -4.75, -.22, .22, -4.70, .22, P('iron'))] + [cyl(.02, 'y', (x, 0, z), -4.70, -4.65, P('steel'), 6) for x in (-.18, .18) for z in (-.18, .18)]
    L += [box(-.86, 5.60, -.42, .86, 5.76, .42, P('dark'), .04), box(-.10, 5.4, -.10, .10, 5.62, .10, P('dark'))]; done('lotlamp', L, .4)
def pole():
    r = lambda y: lerp(.17, .125, (y + 4.5) / 9); H = 4.5
    L = [lathe([(.001, -H), *[(r(y) * (1 + .03 * math.sin(y * 3)), y) for y in [-H + i * .9 for i in range(11)]], (.09, H + .03), (.001, H + .06)], 'y', (0, 0, 0), P('wood'), 11)]
    L += [box(-1.2, 4.03, -.21, 1.2, 4.17, -.10, P('wood'), .012), box(-.85, 3.35, -.19, .85, 3.46, -.11, P('wood'), .01)] + [tube([(s * .62, 4.05, -.09), (s * .13, 3.55, -.09)], .018, P('steel'), 5, res=1) for s in (-1, 1)]
    for x in (-1.1, 0, 1.1): L += [lathe([(.012, 4.17), (.012, 4.21), (.055, 4.22), (.03, 4.25), (.05, 4.27), (.025, 4.30), (.035, 4.33), (.001, 4.35)], 'y', (x, 0, -.155), P('brown'), 9)]
    L += [box(-.13, -1.9, -.19, .13, -1.55, -.17, P('cream')), tube([(.12, 3.3, .09), (.15, 1, .11), (.17, -4.4, .11)], .012, P('dark'), 5)] + [tube([(sx * .13, y, .02), (sx * .30, y, .02)], .012, P('steel'), 5) for sx, y in [(1, 1.2), (-1, .8), (1, .4), (-1, 0), (1, 1.9), (-1, 2.3)]]; done('pole', L, .4)
    done('poletrafo', [lathe([(.001, 2.15), (.20, 2.17), (.235, 2.2), (.235, 2.95), (.25, 2.96), (.25, 3.0), (.12, 3.06), (.001, 3.07)], 'y', (0, 0, .38), P('grey'), 16), box(-.05, 2.35, .1, .05, 2.45, .2, P('steel')), box(-.05, 2.75, .1, .05, 2.85, .2, P('steel'))] + [box(.225 * math.cos(a) - .012 + 0, 2.25, .38 + .225 * math.sin(a) - .012, .27 * math.cos(a) + .012, 2.85, .38 + .27 * math.sin(a) + .012, P('grey')) for a in (.4, .8, 2.3, 2.7)] + [lathe([(.02, 3.0), (.05, 3.03), (.03, 3.08), (.045, 3.11), (.001, 3.2)], 'y', (s * .1, 0, .34), P('brown'), 8) for s in (-1, 1)], .3)
def street():
    # trash can: slatted steel basket with a liner
    n = 18; L = [lathe([(.001, -.475), (.27, -.475), (.28, -.46), (.28, -.43)], 'y', (0, 0, 0), P('green'), 24), lathe([(.255, -.42), (.275, .38), (.27, .40), (.24, .39), (.23, -.40), (.001, -.41)], 'y', (0, 0, 0), P('black'), 20), lathe([(.31, .36), (.325, .40), (.32, .475), (.27, .475), (.255, .42)], 'y', (0, 0, 0), P('green'), 28), lathe([(.296, -.05), (.305, -.03), (.305, .02), (.296, .04)], 'y', (0, 0, 0), P('green'), 24)]
    for i in range(n): a = 2 * pi * i / n; o = box(-.022, -.45, .285, .022, .40, .295, P('green')); rot(o, 'y', a); L.append(o)
    done('trash', L, .25)
    L = [box(-.24, -.12, -.215, .24, .55, .215, P('blue'), .02), box(-.25, .55 - .02, -.225, .25, .55, .225, P('dark'), .01), box(-.19, .10, -.224, .19, .46, -.21, P('glass'), .008), box(-.20, .09, -.222, .20, .10, -.235, P('steel')), box(-.21, -.10, -.222, .21, .02, -.212, P('white')), box(.10, .47, -.25, .20, .53, -.21, P('steel'), .005), box(-.20, -.55, -.18, -.15, -.12, -.13, P('dark')), box(.15, -.55, -.18, .20, -.12, -.13, P('dark')), box(-.20, -.55, .13, -.15, -.12, .18, P('dark')), box(.15, -.55, .13, .20, -.12, .18, P('dark')), box(-.24, -.55, -.215, .24, -.52, .215, P('dark')), text('COLD NEWS', .062, P('blue'), 0, -.055, -.2235, 'front', .002)]; done('news', L, .25)
    done('cone', [box(-.20, -.35, -.20, .20, -.32, .20, P('black'), .012), lathe([(.155, -.32), (.15, -.29), (.112, -.10)], 'y', (0, 0, 0), P('orange'), 20), lathe([(.112, -.10), (.082, .055)], 'y', (0, 0, 0), P('white'), 20), lathe([(.082, .055), (.066, .135)], 'y', (0, 0, 0), P('orange'), 20), lathe([(.066, .135), (.051, .215)], 'y', (0, 0, 0), P('white'), 20), lathe([(.051, .215), (.028, .335), (.022, .35), (.012, .34)], 'y', (0, 0, 0), P('orange'), 20)], .2)
    L = [lathe([(.001, -.40), (.19, -.40), (.19, -.36), (.14, -.345), (.125, -.32), (.12, .10), (.15, .115), (.155, .14), (.13, .155), (.12, .19), (.105, .26), (.07, .315), (.04, .335), (.035, .37), (.001, .38)], 'y', (0, 0, 0), P('red'), 20), lathe([(.03, .335), (.03, .40), (.001, .40)], 'y', (0, 0, 0), P('steel'), 5)] + [lathe([(.001, 0), (.06, 0), (.065, .03), (.05, .05), (.028, .055), (.028, .085), (.001, .085)], 'x', (0, -.02, 0), P('steel'), 12)] + [cyl(.055, 'x', (0, -.02, 0), .08, .165, P('red'), 14), cyl(.055, 'x', (0, -.02, 0), -.165, -.08, P('red'), 14), cyl(.075, 'z', (0, -.04, 0), -.185, -.08, P('red'), 16), cyl(.082, 'z', (0, -.04, 0), -.20, -.185, P('steel'), 6), cyl(.062, 'x', (0, -.02, 0), .165, .18, P('steel'), 6), cyl(.062, 'x', (0, -.02, 0), -.18, -.165, P('steel'), 6)] + [cyl(.014, 'y', (.165 * math.cos(a), 0, .165 * math.sin(a)), -.36, -.335, P('steel'), 6) for a in [i * pi / 3 for i in range(6)]]; done('hydrant', L, .2)
    prof = [(-.25, -.42), (.25, -.42), (.25, .32)] + [(.25 * math.cos(a), .32 + .26 * math.sin(a)) for a in [pi * i / 14 for i in range(1, 14)]] + [(-.25, .32)]
    L = [prism(prof, 'x', -.265, .265, P('blue'), .012), box(-.20, .24, -.262, .20, .42, -.248, P('dark'), .004), box(-.21, .40, -.275, .21, .43, -.25, P('steel'), .004), box(-.17, -.02, -.256, .17, .12, -.249, P('white')), text('KELVIN POST', .05, P('blue'), 0, .035, -.2575, 'front', .002)] + [box(x - .03, -.60, z - .03, x + .03, -.41, z + .03, P('dark')) for x in (-.21, .21) for z in (-.2, .2)]; done('mail', L, .25)
    L = [lathe([(.001, -.45), (.285, -.45), (.30, -.43), (.30, -.20), (.285, -.185), (.285, -.165), (.295, -.15)], 'y', (0, 0, 0), P('orange'), 26), lathe([(.295, -.15), (.29, .03)], 'y', (0, 0, 0), P('white'), 26), lathe([(.29, .03), (.275, .045), (.275, .065), (.285, .08), (.283, .20)], 'y', (0, 0, 0), P('orange'), 26), lathe([(.283, .20), (.275, .34)], 'y', (0, 0, 0), P('white'), 26), lathe([(.275, .34), (.27, .41), (.24, .45), (.001, .45)], 'y', (0, 0, 0), P('orange'), 26), cyl(.29, 'y', (0, 0, 0), -.45, -.41, P('black'), 20), box(-.10, .45, -.025, .10, .49, .025, P('black'), .01), cyl(.06, 'y', (0, 0, 0), .49, .60, P('amberL'), 12, .015)]; done('drum', L, .25)
    # a-frame barricade
    L = []
    for s in (-1, 1):
        x = s * .68; L += [tube([(x, .43, -.02), (x, -.45, -.19)], .022, P('steel'), 6), tube([(x, .43, .02), (x, -.45, .19)], .022, P('steel'), 6), box(x - .03, -.45, -.2, x + .03, -.41, .2, P('black'))]
        L += [cyl(.055, 'y', (x, 0, 0), .42, .44, P('black'), 10), cyl(.06, 'z', (x, .50, 0), -.022, .022, P('amberL'), 14, .008)]
    for y, z in ((.27, -.075), (-.03, -.13)):
        for k in range(8): a = -.8 + k * .2; o = prism([(a, y - .10), (a + .2, y - .10), (a + .2 + .0, y + .10), (a, y + .10)], 'z', z - .012, z + .012, P('orange' if k % 2 else 'white')); L.append(o)
    done('barrier', L, .25)
def container():
    X, Y, Z = 6.1, 1.3, 1.22; L = []; n = 26; pitch = (2 * X - .5) / n
    def corr(fix, sgn):
        V = []; F = []; q = -X + .25; pr = []
        for i in range(n): pr += [(q, 0), (q + pitch * .28, 0), (q + pitch * .5, 1), (q + pitch * .78, 1)]; q += pitch
        pr.append((X - .25, 0)); d = .045
        for x, k in pr:
            if fix == 'z': V += [(x, -Y + .16, sgn * (Z - .03 - d * k)), (x, Y - .10, sgn * (Z - .03 - d * k))]
            else: V += [(x, Y - .03 - .028 * k, -Z + .1), (x, Y - .03 - .028 * k, Z - .1)]
        F = [(2 * i, 2 * i + 2, 2 * i + 3, 2 * i + 1) for i in range(len(pr) - 1)]; o = mesh('c', V, F, P('corr'), 20)
        ctr = np.array([p.normal[:] for p in o.data.polygons]).mean(0); want = B((0, 1, 0)) if fix == 'y' else B((0, 0, sgn));
        if np.dot(ctr, want) < 0: flip(o)
        return o
    L += [corr('z', 1), corr('z', -1), corr('y', 1)]
    for sx in (-1, 1):
        for sz in (-1, 1): L.append(box(sx * X, -Y, sz * Z, sx * (X - .16), Y, sz * (Z - .14), P('corr')));
        for sz in (-1, 1):
            for sy in (-1, 1): L.append(box(sx * (X + .012), sy * (Y + .008), sz * (Z + .01), sx * (X - .18), sy * (Y - .115), sz * (Z - .16), P('grey')))
        L += [box(sx * X, Y - .11, -Z, sx * (X - .1), Y, Z, P('corr')), box(sx * X, -Y, -Z, sx * (X - .1), -Y + .15, Z, P('corr'))]
    for sz in (-1, 1): L += [box(-X, Y - .11, sz * Z, X, Y, sz * (Z - .06), P('corr')), box(-X, -Y, sz * Z, X, -Y + .17, sz * (Z - .06), P('corr'))]
    L += [box(X - .06, -Y + .1, -Z + .1, X - .04, Y - .1, Z - .1, P('corr')), box(-X + .06, -Y + .1, -Z + .1, -X + .09, Y - .1, Z - .1, P('corr')), box(X - .05, -Y + .12, -.012, X - .02, Y - .1, .012, P('black'))]
    for z in (-.85, -.35, .35, .85): L += [cyl(.022, 'y', (X - .012, 0, z), -Y + .1, Y - .08, P('steel'), 6), box(X - .03, -.35, z - .02, X + .01, -.29, z + .22 * (1 if z < 0 else -1), P('steel'))]
    j = done('container', L, .5); me = j.data; uv = me.uv_layers.new(name='UVMap') if not me.uv_layers else me.uv_layers[0]
    for p in me.polygons:
        nx, ny, nz = p.normal.x, p.normal.z, -p.normal.y
        for li in p.loop_indices:
            v = me.vertices[me.loops[li].vertex_index].co; x, y, z = v.x, v.z, -v.y
            if abs(nz) > .35: u = (x + X) / (2 * X); u = u if nz > 0 else 1 - u; w = (y + Y) / (2 * Y)
            elif abs(ny) > .5: u = (x + X) / (2 * X); w = .05 + .12 * (z + Z) / (2 * Z)
            else: u = .02 + .16 * (z + Z) / (2 * Z); w = (y + Y) / (2 * Y)
            uv.data[li].uv = (u, w)

# ---------------------------------------------------------------- growing things
def saguaro(k):
    def stem(pts, r0, r1, segs, rings):
        # ribs: eleven pleats, deep in the middle and closing at the tip
        V = []; F = []; P3 = [Vector(p) for p in pts]; n = len(P3); up = None; nr = segs * 2
        for i, p in enumerate(P3):
            t = (P3[min(n - 1, i + 1)] - P3[max(0, i - 1)]).normalized(); a = Vector((0, 0, 1)) if abs(t.z) < .8 else Vector((1, 0, 0)); u = t.cross(a).normalized(); w = t.cross(u); f = i / (n - 1); r = lerp(r0, r1, f) * rings(f)
            for q in range(nr): an = 2 * pi * q / nr; rr = r * (1 if q % 2 else .80); V.append(tuple(p + u * (math.cos(an) * rr) + w * (math.sin(an) * rr)))
        for i in range(n - 1):
            for q in range(nr): F.append((i * nr + q, i * nr + (q + 1) % nr, (i + 1) * nr + (q + 1) % nr, (i + 1) * nr + q))
        F.append(tuple(range((n - 1) * nr, n * nr))); return mesh('s', V, F, P('cactus'), 70)
    dome = lambda f: (1 - max(0, (f - .86) / .14) ** 2.4 * .82) * (.86 + .22 * math.sin(pi * min(1, f * 1.05)))
    L = [stem([(0, -.5 + y, 0) for y in (0, .1, .25, .45, .65, .8, .88, .93, .97, 1.0)], .30, .27, 11, dome)]
    for i in range(k):
        s = 1 if i == 0 else -1; h = (.06, -.10)[i]; tip = (.36, .22)[i]; R = .78
        L.append(stem([(s * .15, h, 0), (s * .45, h - .005, 0), (s * R * .92, h + .012, 0), (s * (R + .10), h + .05, 0), (s * (R + .13), h + .10, 0), (s * (R + .13), lerp(h + .1, tip, .6), 0), (s * (R + .12), tip - .03, 0), (s * (R + .12), tip - .008, 0), (s * (R + .12), tip, 0)], .19, .18, 8, lambda f: 1 - max(0, (f - .8) / .2) ** 2 * .7))
    done('saguaro%d' % k, L, .3)
def cards(name, fn, uvw=(0, 0, 1, 1)):
    """bent quads that carry a rendered branch. fn yields (root, direction, up, length, width, droop)"""
    V = []; F = []; U = []; A = []
    for root, d, up, ln, wd, droop, shade_ in fn:
        d = Vector(d).normalized(); up = Vector(up); sd = d.cross(up).normalized(); up = sd.cross(d).normalized(); b = len(V); N = 2
        for i in range(N + 1):
            f = i / N; p = Vector(root) + d * (ln * f) + Vector((0, -1, 0)) * (droop * ln * f * f)
            for s in (-1, 1): V.append(tuple(p + sd * (s * wd * .5) + up * (-.10 * wd * (1 if 1 else 0)))); U.append((s * .5 + .5, f)); A.append(shade_[0] * (1 - f) + shade_[1] * f)
        # a ridge down the middle so a card isn't a sheet of paper
        for i in range(N): F.append((b + i * 2, b + i * 2 + 1, b + i * 2 + 3, b + i * 2 + 2))
    me = bpy.data.meshes.new(name); me.from_pydata([B(v) for v in V], [], F); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); me.materials.append(mat('card')); uv = me.uv_layers.new(name='UVMap'); c = me.color_attributes.new('col', 'FLOAT_COLOR', 'CORNER')
    for li, l in enumerate(me.loops): uv.data[li].uv = U[l.vertex_index]; a = A[l.vertex_index]; c.data[li].color = (a, a, a, 1)
    me.color_attributes.active_color = c; [setattr(p, 'use_smooth', True) for p in me.polygons]; out.append(o); print(name, tris([o])); return o
def pine(k):
    r = random.Random(20 + k); W = []
    wh = 11
    for i in range(wh):
        f = i / (wh - 1); y = -.36 + 1.0 * f ** .92 * .98 * .86; R = (1 - f) ** .82 * .98 + .07; n = [8, 8, 8, 7, 7, 7, 6, 6, 5, 4, 3][i]; ph = r.random() * 6
        for q in range(n): a = ph + 2 * pi * q / n + r.uniform(-.2, .2); ln = R * r.uniform(.82, 1.08); up = lerp(-.10, .35, f); W.append(((0, y + r.uniform(-.015, .015), 0), (math.cos(a), up * .42, math.sin(a)), (0, 1, 0), ln, ln * .72 + .05, .16 * (1 - f) + .03, (.42 + .25 * f, .85 + .15 * f)))
    W.append(((0, .44, 0), (.02, 1, 0), (1, 0, 0), .10, .10, 0, (.8, 1))); W.append(((0, .44, 0), (.02, 1, 0), (0, 0, 1), .10, .10, 0, (.8, 1))); cards('pine%d' % k, W)
def oak(k):
    r = random.Random(50 + k); W = []; T = [lathe([(.10, -.5), (.06, -.44), (.042, -.30), (.036, -.1), (.028, .06)], 'y', (0, 0, 0), P('bark'), 8)]
    for i in range(7):
        a = i * 2.4 + r.random(); y = -.10 + .05 * i * .6; e = (math.cos(a) * .55, y + .30 + r.random() * .1, math.sin(a) * .55); T.append(tube([(0, y - .05, 0), (e[0] * .4, y + .12, e[2] * .4), e], .016, P('bark'), 5, res=1))
    done('oaktrunk%d' % k, T, .3)
    for i in range(86):
        z = r.uniform(-1, 1); a = r.uniform(0, 2 * pi); s = math.sqrt(1 - z * z); q = r.uniform(.55, .95); p = Vector((s * math.cos(a) * q * .82, .18 + z * .30 * q, s * math.sin(a) * q * .82)); d = Vector((math.cos(a) + r.uniform(-.7, .7), r.uniform(-.4, .5), math.sin(a) + r.uniform(-.7, .7))).normalized(); ln = r.uniform(.42, .62); W.append((tuple(p - d * ln * .5), tuple(d), (r.uniform(-.6, .6), 1, r.uniform(-.6, .6)), ln, ln * 1.0, .10, (lerp(.35, .9, (z + 1) / 2 * .7 + q * .3),) * 2))
    cards('oak%d' % k, W)
def rock(k):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1); o = bpy.context.active_object; me = o.data; r = random.Random(k); pl = [(Vector((r.uniform(-1, 1), r.uniform(-1, 1), r.uniform(-.3, 1))).normalized(), r.uniform(.62, .86)) for _ in range(9)]
    for v in me.vertices:
        c = v.co.copy()
        for n, d in pl:
            e = c.dot(n) - d
            if e > 0: c -= n * e * .93
        c += c.normalized() * fbm(c * 2.6, 5, k) * .13; c.z *= .72; c.x *= 1.15; v.co = c
    me.materials.append(mat(P('rock'))); dec(o, .075); shade(o, 28); done('rock%d' % k, [o], .8, True)
def sage(k):
    r = random.Random(80 + k); W = []
    for i in range(26): a = r.uniform(0, 2 * pi); e = r.uniform(.25, 1.25); W.append(((0, .0, 0), (math.cos(a), e, math.sin(a)), (0, 1, .01), r.uniform(.6, 1), .55, .10, (.35, 1)))
    cards('sage%d' % k, W)
def tuft():
    W = [((math.cos(a) * -.05, 0, math.sin(a) * -.05), (math.cos(a) * .12, 1, math.sin(a) * .12), (math.cos(a), 0, math.sin(a)), 1, 1.3, 0, (.4, 1)) for a in (0, 1.05, 2.1)]; cards('tuft', W)
# ---------------------------------------------------------------- the horizon
def terrain(name, fn, colr, na, nr):
    V = [(0, fn(0, 0)[0], 0)]; c = [colr(0, 0, fn(0, 0))]; F = []
    for i in range(1, nr + 1):
        for j in range(na): a = 2 * pi * (j + .5 * (i % 2)) / na; f = (i / nr) ** .9; h = fn(f, a); R = f * h[1]; V.append((math.cos(a) * R, h[0], math.sin(a) * R)); c.append(colr(f, a, h))
    for j in range(na): F.append((0, 1 + (j + 1) % na, 1 + j))
    for i in range(nr - 1):
        for j in range(na):
            a0, a1, b0, b1 = 1 + i * na + j, 1 + i * na + (j + 1) % na, 1 + (i + 1) * na + j, 1 + (i + 1) * na + (j + 1) % na; F += [(a0, a1, b0), (a1, b1, b0)] if i % 2 else [(a0, a1, b1), (a0, b1, b0)]
    o = mesh(name, V, F, 'prop', 26); me = o.data; b = me.color_attributes.new('col', 'FLOAT_COLOR', 'CORNER'); 
    for li, l in enumerate(me.loops): b.data[li].color = (*c[l.vertex_index], 1)
    me.color_attributes.active_color = b; o.name = name; out.append(o); print(name, tris([o])); return o
def peak(k):
    lean = rnd.uniform(-.12, .12); sp = [rnd.uniform(.75, 1.25) for _ in range(6)]
    def fn(f, a):
        x, z = math.cos(a) * f, math.sin(a) * f; rr = ridge((x * 1.7, z * 1.7, 0), 6, k); base = (1 - f) ** 1.12; sub = max(0, 1 - math.hypot(x - .42, z + .22 * (-1) ** k) / .5) * .50 + max(0, 1 - math.hypot(x + .38, z - .30) / .46) * .42
        h = max(base, sub * .9) * (.52 + .62 * rr) + (rr - .5) * .16 * (1 - f) * min(1, f * 6 + .3); return (max(0, h) * (1 if f < .985 else .0), 1 + .12 * math.sin(a * 3 + k), rr)
    def col(f, a, h):
        s = ss(.40, .60, h[0] + (h[2] - .5) * .35); r = .22 + .20 * h[2]; return tuple(lerp(q, w, s) for q, w in zip((r * .82, r * .90, r), (.86, .92, 1.0)))
    terrain('peak%d' % k, fn, col, 72, 26)
def mesa(k):
    st = [(0, .0), (.10, .03), (.42, .10), (.66, .36), (.70, .60), (.735, .62), (.75, .80), (.78, .815), (.80, .97), (.84, 1.0), (1.01, 1.0)]
    def prof(g):
        for (a, x), (b, y) in zip(st, st[1:]):
            if g <= b: return lerp(x, y, (g - a) / (b - a))
        return 1
    def fn(f, a):
        x, z = math.cos(a), math.sin(a); fl = fbm((x * 2.2, z * 2.2, k), 4, k) * .55 + abs(fbm((x * 7, z * 7, k * 3), 3, k)) * .16; g = (1 - f) * 1.0; e = .84 + fl * .30
        return (prof(min(1, max(0, g * 1.55 * e + (0 if f < .98 else -.2)))) + (.012 * fbm((x * f * 6, z * f * 6, 1), 3, k) if f < .4 else 0), 1.0, fl)
    def col(f, a, h):
        b = .5 + .5 * math.sin(h[0] * 46 + h[2] * 4); v = .30 + .10 * b + .10 * h[2]; return (v * 1.12, v * .72, v * .58) if h[0] > .11 else (.36, .26, .20)
    terrain('mesa%d' % k, fn, col, 84, 40)
# ---------------------------------------------------------------- the pictures on the cards, rendered from real geometry
def shot(path, obs, w=2, h=2, res=512, cy=1.0):
    sc = bpy.context.scene; [setattr(o, 'hide_render', True) for o in bpy.data.objects]; [setattr(o, 'hide_render', False) for o in obs]
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); bpy.context.collection.objects.link(cam); cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(w, h); cam.location = (0, cy, 5); sc.camera = cam
    su = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); bpy.context.collection.objects.link(su); su.data.energy = 2.4; su.data.angle = .6; su.rotation_euler = (.6, .35, 0)
    wd = sc.world or bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes.get('Background'); 
    if bg: bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = .8
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.render.film_transparent = True; sc.render.resolution_x = res; sc.render.resolution_y = res * h // w; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.filepath = path; bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(cam); bpy.data.objects.remove(su); [bpy.data.objects.remove(o, do_unlink=True) for o in obs]
def leafmesh(name, tri, m):
    me = bpy.data.meshes.new(name); V = [p for t in tri for p in t]; F = []; i = 0
    for t in tri: F.append(tuple(range(i, i + len(t)))); i += len(t)
    me.from_pydata(V, [], F); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o); mt = bpy.data.materials.new(name); mt.use_nodes = True; b = mt.node_tree.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value = (*m, 1); b.inputs['Roughness'].default_value = .7; me.materials.append(mt); return o
def pictures():
    r = random.Random(3); T = '/home/claude/art/tex/cards/'; os.makedirs(T, exist_ok=True)
    def needle(L, p, a, ln, wd, z=0): d = Vector((math.cos(a), math.sin(a), 0)); s = Vector((-d.y, d.x, 0)) * wd; p = Vector((p[0], p[1], z)); L.append([tuple(p - s), tuple(p + s), tuple(p + d * ln + Vector((0, 0, r.uniform(-.05, .05))))])
    for v in range(1):
        A, Bk, D = [], [], []
        def twig(x, y, a, ln, w):
            n = int(ln * 46); 
            for i in range(n):
                f = i / n; px, py = x + math.cos(a) * ln * f, y + math.sin(a) * ln * f
                for s in (-1, 1):
                    for q in range(2): needle(A if r.random() < .6 else D, (px, py), a + s * r.uniform(.45, 1.15), r.uniform(.12, .21) * (1 - .35 * f), .0085, r.uniform(-.06, .08))
            needle(A, (x + math.cos(a) * ln, y + math.sin(a) * ln), a, .14, .010)
            Bk.append([(x - math.sin(a) * w, y + math.cos(a) * w, -.02), (x + math.sin(a) * w, y - math.cos(a) * w, -.02), (x + math.cos(a) * ln, y + math.sin(a) * ln, -.02)])
        twig(0, 0.02, pi / 2, 1.78, .022)
        for i in range(13):
            f = (i + .6) / 14
            for s in (-1, 1): twig(0, 1.70 * f, pi / 2 + s * r.uniform(.72, .95), (.92 * (1 - f) ** .8 + .16) * r.uniform(.8, 1.05), .012)
        shot(T + 'pine.png', [leafmesh('a', A, (.075, .13, .065)), leafmesh('d', D, (.045, .085, .05)), leafmesh('b', Bk, (.09, .055, .03))])
    A, D = [], []
    for i in range(230):
        x, y = r.gauss(0, .40), 1 + r.gauss(0, .40)
        if math.hypot(x, y - 1) > .93: continue
        a = r.uniform(0, 2 * pi); ln = r.uniform(.13, .24); w = ln * .30; z = r.uniform(-.2, .2); d = Vector((math.cos(a), math.sin(a), r.uniform(-.4, .4))); s = Vector((-math.sin(a), math.cos(a), r.uniform(-.5, .5))) * w; p = Vector((x, y, z)); (A if r.random() < .55 else D).append([tuple(p), tuple(p + d * ln * .3 + s), tuple(p + d * ln * .7 + s * .8), tuple(p + d * ln), tuple(p + d * ln * .7 - s * .8), tuple(p + d * ln * .3 - s)])
    shot(T + 'leaf.png', [leafmesh('a', A, (.10, .16, .05)), leafmesh('d', D, (.055, .10, .035))])
    A, D = [], []
    for i in range(170):
        x = r.gauss(0, .42); x = max(-.85, min(.85, x)); h = r.uniform(.6, 1.7) * (1 - abs(x) * .55); b = r.uniform(-.45, .45); w = r.uniform(.008, .016); z = r.uniform(-.2, .2); L = A if r.random() < .5 else D; pr = [Vector((x + b * f * f, h * f, z)) for f in (0, .35, .7, 1)]; L.append([tuple(pr[0] - Vector((w, 0, 0))), tuple(pr[0] + Vector((w, 0, 0))), tuple(pr[1] + Vector((w, 0, 0))), tuple(pr[2] + Vector((w * .7, 0, 0))), tuple(pr[3]), tuple(pr[2] - Vector((w * .7, 0, 0))), tuple(pr[1] - Vector((w, 0, 0)))])
    shot(T + 'grass.png', [leafmesh('a', A, (.16, .20, .07)), leafmesh('d', D, (.24, .22, .10))])
    A, D, K = [], [], []
    for i in range(30):
        a = pi / 2 + r.gauss(0, .5); x, y = 0, .02; ln = r.uniform(.9, 1.75); K.append([(-.012, 0, 0), (.012, 0, 0), (math.cos(a) * ln, math.sin(a) * ln, 0)])
        for q in range(26): f = r.uniform(.25, 1); p = (math.cos(a) * ln * f, math.sin(a) * ln * f); needle(A if r.random() < .5 else D, p, a + r.uniform(-1.2, 1.2), r.uniform(.05, .11), .014, r.uniform(-.1, .1))
    shot(T + 'sage.png', [leafmesh('a', A, (.26, .30, .20)), leafmesh('d', D, (.17, .20, .13)), leafmesh('b', K, (.16, .11, .07))])
if __name__ == '__main__':
    reset(); MATS.clear(); 
    if 'pics' in sys.argv or len(sys.argv) < 2: pictures(); reset(); MATS.clear()
    lamp(); signal(); lot(); pole(); street(); container(); [saguaro(k) for k in range(3)]; [pine(k) for k in range(3)]; [oak(k) for k in range(2)]; [rock(k) for k in range(3)]; [sage(k) for k in range(2)]; tuft(); [peak(k) for k in range(3)]; [mesa(k) for k in range(3)]
    for o in out: o.hide_render = False
    bpy.ops.wm.save_as_mainfile(filepath=BL + 'props.blend', compress=True)
    for o in out:
        ca = o.data.color_attributes; ca.active_color = ca['col']; ca.render_color_index = ca.find('col'); ca.active_color_index = ca.find('col'); ca.active_color_name = 'col'; ca.default_color_name = 'col'
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in out]
    bpy.ops.export_scene.gltf(filepath=OUT + 'props.glb', export_format='GLB', use_selection=True, export_yup=True, export_apply=True, export_normals=True, export_texcoords=True, export_materials='EXPORT', export_vertex_color='NAME', export_vertex_color_name='col', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, export_animations=False)
    x = 0
    for o in out:
        d = max(.5, o.dimensions.x); big = o.name.startswith(('peak', 'mesa', 'container')); k = 1.6 / max(o.dimensions) if big else (2.2 / max(o.dimensions) if max(o.dimensions) > 3 else 1.4 / max(o.dimensions)); o.scale = (k,) * 3; o['i'] = 1
    import math as m_
    for i, o in enumerate(out): o.location = ((i % 9) * 2.4, -(i // 9) * 2.6, 1.1 - (min(v.co.z for v in o.data.vertices) + max(v.co.z for v in o.data.vertices)) / 2 * o.scale.x)
    for n in ('prop',): 
        mt = MATS.get(n); nt = mt.node_tree; vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'col'; g = nt.nodes.new('ShaderNodeGamma'); g.inputs[1].default_value = 2.2; nt.links.new(vc.outputs[0], g.inputs[0]); nt.links.new(g.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color'])
    sc = bpy.context.scene; fl = mesh('fl', [(-9, 0, -9), (30, 0, -9), (30, 0, 30), (-9, 0, 30)], [(0, 1, 2, 3)], 'under'); cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); bpy.context.collection.objects.link(cam); cam.data.lens = 40; cam.location = (9.6, -24, 13); cam.rotation_euler = (Vector((9.6, -4.4, .8)) - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = cam; su = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); bpy.context.collection.objects.link(su); su.data.energy = 3; su.rotation_euler = (.8, .4, 0); wd = sc.world or bpy.data.worlds.new('w'); sc.world = wd; sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.cycles.use_denoising = True; sc.render.film_transparent = False; sc.render.resolution_x = 1600; sc.render.resolution_y = 1000; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'JPEG'; sc.render.filepath = '/home/claude/art/out/props.jpg'; bpy.ops.render.render(write_still=True)
