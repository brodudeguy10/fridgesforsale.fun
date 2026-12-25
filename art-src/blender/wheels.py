"""wheels.py - tyre, disc, caliper and every rim. everything is a wheel of radius 1 and width 1 (x from -.5 in to +.5 out); the game scales it by each wheel's real width and radius"""
import sys; sys.path.insert(0, '/home/claude/art/cars')
from kit import *
RI = .66       # the rim's radius on the stock size
def tyre(kind='road', n=64, lod=0):
    out = []; S = RI + .012
    side = [(-.40, S), (-.455, S + .012), (-.495, S + .06), (-.515, .78), (-.505, .87), (-.47, .935), (-.425, .966)]
    prof = [(r, x) for x, r in side] + [(.968, -.38), (.972, -.2), (.973, 0), (.972, .2), (.968, .38)] + [(r, -x) for x, r in reversed(side)] + [(S - .02, .38), (S - .02, -.38)]
    if lod: prof = [(S, -.42), (.80, -.51), (.95, -.46), (.995, -.36), (1, 0), (.995, .36), (.95, .46), (.80, .51), (S, .42)]; return lathe(prof, 'x', (0, 0, 0), 'rubber', 24, smooth=40)
    out.append(lathe(prof, 'x', (0, 0, 0), 'rubber', n, closed=True, smooth=40))
    for sg in (1, -1):      # rings and a raised band on the wall
        for r, w in ((.735, .004), (.865, .006)): out.append(lathe([(r - w, sg * .505), (r, sg * .524), (r + w, sg * .505)], 'x', (0, 0, 0), 'rubber', n))
    # tread: three ribs and angled shoulder blocks, cut as real blocks
    N = 40 if kind != 'mud' else 30
    def block(x0, x1, a0, a1, r0, r1, skew=0):
        V = []
        for r in (r0, r1):
            for x, a in ((x0, a0), (x1, a0 + skew), (x1, a1 + skew), (x0, a1)): q = r - .010 * (abs(x) / .4) ** 4 - (.03 if abs(x) > .43 else 0); V.append((x, math.cos(a) * q, math.sin(a) * q))
        return V, [(0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]
    V, F = [], []
    def put(b): o = len(V); V.extend(b[0]); F.extend(tuple(i + o for i in f) for f in b[1])
    st = 2 * pi / N
    for i in range(N):
        a = i * st
        if kind == 'mud':
            for sg in (1, -1): put(block(sg * .16, sg * .475, a, a + st * .58, .93, 1.0, sg * .02))
            put(block(-.14, .14, a + st * .45, a + st * .95, .955, 1.0, .05))
        else:
            for sg in (1, -1):
                put(block(sg * .27, sg * .465, a, a + st * .86, .95, 1.0, sg * .05 if kind == 'sport' else .02 * sg))
                put(block(sg * .10, sg * .245, a + st * .4, a + st * 1.28, .96, 1.0, .06 * sg))
            put(block(-.072, .072, a, a + st * (.97 if kind == 'sport' else .84), .96, 1.0, .0))
    out.append(mesh('tread', V, F, 'rubber', 25))
    return join(out, 'tyre')
def ringtext(s, r, size, x, m, a0=0, font=None):
    """raised letters round the sidewall"""
    out = []; step = size * .78 / r
    for i, ch in enumerate(s):
        if ch == ' ': continue
        a = a0 + (i - (len(s) - 1) / 2) * step; o = text(ch, size, m, 0, 0, 0, 'right', .006, font); o.data.transform(Matrix.Translation(B((x, r, 0)))); rot(o, 'x', -a); out.append(o)
    return join(out)
def barrel(m='rim', r=RI, lip=.03, depth=.30, n=48, lipm=None):
    """the drum of the wheel: the lip, the step down, the inside"""
    return [lathe([(r + .012, .505), (r + .004, .535), (r - .008, .54), (r - lip, .515), (r - lip - .012, .49), (r - lip - .02, depth), (r - lip - .035, -.44), (r - .01, -.50)], 'x', (0, 0, 0), lipm or m, n)]
def spokes(n, fn, m='rim'):
    out = []
    for i in range(n): o = fn(i); rot(o, 'x', 2 * pi * i / n); out.append(o)
    return out
def arm(r0, r1, w0, w1, x0, x1, th=.07, m='rim', bend=0, bv=.012, sx=0):
    """one spoke, from the hub at r0 to the rim at r1. w: width, x: how far out its face is"""
    V = []
    for t in (0, .33, .66, 1): r = lerp(r0, r1, t); w = lerp(w0, w1, t) / 2; x = lerp(x0, x1, t ** 1.3) ; z = bend * math.sin(pi * t); V += [(x - th, r, z - w), (x, r, z - w * .82), (x, r, z + w * .82), (x - th, r, z + w)]
    F = [(0, 1, 2, 3), (15, 14, 13, 12)] + [(k * 4 + a, (k + 1) * 4 + a, (k + 1) * 4 + (a + 1) % 4, k * 4 + (a + 1) % 4) for k in range(3) for a in range(4)]
    return bevel(mesh('arm', V, F, m, None), bv, 2, 25)
def nuts(n, r, x, m='chrome', s=.028): return [cyl(s, 'x', (0, math.cos(2 * pi * i / n) * r, math.sin(2 * pi * i / n) * r), x - .02, x + .03, m, 6, .006) for i in range(n)]
def hub(r, x, m='rim', cap='chrome', capr=None): capr = capr or r * .6; return [lathe([(r, x - .10), (r, x - .015), (r - .015, x), (0, x)], 'x', (0, 0, 0), m, 28), lathe([(capr, x - .002), (capr, x + .018), (capr - .014, x + .03), (0, x + .034)], 'x', (0, 0, 0), cap, 24)]
def holes(n, r, s, x, m='under'): return [cyl(s, 'x', (0, math.cos(2 * pi * (i + .5) / n) * r, math.sin(2 * pi * (i + .5) / n) * r), x - .01, x + .002, m, 14) for i in range(n)]

R = {}
def rim(f): R[f.__name__] = f; return f
# --- what each car came on
@rim
def s_topfreeze():   # five fat slotted spokes, polished lip
    return barrel('rim', lipm='chrome', lip=.07, depth=.2) + spokes(5, lambda i: arm(.12, .60, .25, .15, .36, .33, .10, 'rim', bv=.02)) + hub(.19, .39, 'rim', 'chrome', .10) + nuts(5, .15, .395) + [lathe([(.60, .30), (.56, .34), (.56, .24)], 'x', (0, 0, 0), 'rim', 40)]
@rim
def s_dorm():        # a pressed steel wheel with a plastic trim
    o = [lathe([(.648, .50), (.62, .525), (.50, .53), (.40, .50), (.24, .50), (.20, .53), (0, .535)], 'x', (0, 0, 0), 'rim', 44)] + barrel('trim', lip=.012)
    return o + holes(9, .47, .040, .522, 'under') + [prism([(math.cos(a) * .55, math.sin(a) * .55) for a in ()] or rrect(.42, 0, .10, .05, .02), 'x', .0, .001, 'under')][:0] + [lathe([(.10, .53), (.10, .55), (0, .555)], 'x', (0, 0, 0), 'chrome', 20)]
@rim
def s_kei():         # tiny white steelies with chrome dog dishes
    return barrel('white', lip=.05, depth=.25) + [lathe([(.60, .28), (.55, .34), (.36, .40), (.30, .36), (0, .36)], 'x', (0, 0, 0), 'white', 40)] + holes(8, .46, .05, .378, 'under') + [lathe([(.30, .36), (.31, .42), (.27, .47), (.12, .51), (0, .515)], 'x', (0, 0, 0), 'chrome', 32), cyl(.05, 'x', (0, 0, 0), .505, .522, 'red', 18)]
@rim
def s_wine():        # a fine cross-spoke
    o = barrel('rim', lip=.045, depth=.3, lipm='chrome'); 
    for sg in (1, -1): o += spokes(16, lambda i, sg=sg: rot(arm(.15, .615, .034, .030, .43, .47, .05, 'rim', bv=.006), 'x', sg * .16))
    return o + hub(.18, .45, 'rim', 'gloss', .085) + nuts(5, .13, .45, 'chrome', .02) + [cyl(.010, 'x', (0, math.cos(a) * .585, math.sin(a) * .585), .46, .50, 'chrome', 6) for a in np.linspace(0, 2 * pi, 32, False)]
@rim
def s_sbs():         # five thin forged spokes
    return barrel('rim', lip=.03, depth=.32) + spokes(5, lambda i: arm(.10, .625, .15, .085, .40, .50, .08, 'rim', bv=.014)) + spokes(5, lambda i: arm(.30, .62, .03, .05, .37, .45, .02, 'under')) [:0] + hub(.165, .43, 'rim', 'gloss', .07) + nuts(5, .12, .435, 'chrome', .022)
@rim
def s_chest():       # a gold rally wheel, eight flat spokes
    return barrel('rim', lip=.03, depth=.34) + spokes(8, lambda i: arm(.14, .625, .115, .075, .43, .47, .07, 'rim', bv=.010)) + hub(.20, .44, 'rim', 'gloss', .08) + nuts(5, .145, .445, 'iron', .024) + [lathe([(.632, .44), (.60, .475), (.60, .42)], 'x', (0, 0, 0), 'rim', 44)]
@rim
def s_exotic():      # ten twin spokes, centre lock
    o = barrel('rim', lip=.02, depth=.34)
    for d in (-.10, .10): o += spokes(7, lambda i, d=d: rot(arm(.10, .635, .060, .042, .36, .50, .07, 'rim', bv=.008), 'x', d))
    return o + [lathe([(.15, .30), (.15, .37), (.13, .39), (0, .39)], 'x', (0, 0, 0), 'rim', 28), cyl(.085, 'x', (0, 0, 0), .38, .47, 'red', 6, .012), cyl(.05, 'x', (0, 0, 0), .46, .48, 'chrome', 18)]
# --- the shop
@rim
def steel(): return barrel('rim', lip=.03, depth=.3) + [lathe([(.62, .34), (.56, .42), (.40, .44), (.33, .39), (.0, .39)], 'x', (0, 0, 0), 'rim', 44)] + holes(12, .49, .045, .432) + nuts(5, .20, .40, 'iron') + [lathe([(.10, .39), (.10, .46), (.08, .48), (0, .485)], 'x', (0, 0, 0), 'chrome', 20)]
@rim
def five(): return barrel('rim', lip=.04, depth=.3, lipm='chrome') + spokes(5, lambda i: arm(.10, .61, .24, .15, .40, .49, .10, 'rim', bv=.022)) + hub(.17, .43, 'rim', 'chrome', .08) + nuts(5, .13, .435)
@rim
def spin(): return five()
@rim
def mesh_(): 
    o = barrel('rim', lip=.10, depth=.16, lipm='chrome')
    for sg in (1, -1): o += spokes(14, lambda i, sg=sg: rot(arm(.14, .565, .042, .036, .36, .33, .05, 'rim', bv=.006), 'x', sg * .20))
    return o + hub(.17, .39, 'rim', 'chrome', .10) + [cyl(.012, 'x', (0, math.cos(a) * .60, math.sin(a) * .60), .40, .50, 'chrome', 6) for a in np.linspace(0, 2 * pi, 28, False)]
@rim
def dish(): return barrel('chrome', lip=.22, depth=-.05) + spokes(8, lambda i: arm(.10, .47, .12, .10, .10, .02, .08, 'rim', bv=.014)) + hub(.17, .14, 'rim', 'chrome', .10) + nuts(5, .135, .145) + [lathe([(.47, -.02), (.42, .06), (.42, -.08)], 'x', (0, 0, 0), 'rim', 40)] + [cyl(.014, 'x', (0, math.cos(a) * .53, math.sin(a) * .53), .08, .19, 'chrome', 6) for a in np.linspace(0, 2 * pi, 24, False)][:0]
@rim
def fan():
    def blade(i): o = arm(.20, .615, .16, .12, .46, .50, .03, 'trim', bend=.05, bv=.008); return o
    return barrel('rim', lip=.03, depth=.3) + [lathe([(.625, .38), (.0, .38)], 'x', (0, 0, 0), 'under', 40)] + spokes(14, blade) + [lathe([(.21, .44), (.21, .52), (.18, .545), (0, .55)], 'x', (0, 0, 0), 'rim', 32), cyl(.07, 'x', (0, 0, 0), .545, .565, 'red', 6, .008)]
@rim
def flake():
    o = barrel('rim', lip=.035, depth=.3, lipm='chrome') + spokes(6, lambda i: arm(.08, .62, .11, .07, .46, .50, .06, 'rim', bv=.010))
    for sg in (1, -1):
        for r in (.30, .46): 
            def br(i, sg=sg, r=r): b = arm(0, .17 if r > .4 else .13, .05, .035, .47, .48, .05, 'rim', bv=.006); rot(b, 'x', sg * .85); move(b, 0, r, 0); return b
            o += spokes(6, br)
    return o + [cyl(.17, 'x', (0, 0, 0), .36, .485, 'rim', 6, .012), cyl(.09, 'x', (0, 0, 0), .48, .51, 'chrome', 6, .01)]
@rim
def crown():
    return barrel('rim', lip=.05, depth=.28, lipm='chrome') + spokes(7, lambda i: arm(.10, .54, .10, .20, .42, .47, .07, 'rim', bv=.012)) + spokes(7, lambda i: bevel(prism([(-.07, .50), (.07, .50), (0, .63)], 'x', .44, .505, 'chrome', 0), .008)) + spokes(7, lambda i: lathe([(0, -.02), (.028, 0), (0, .02)], 'x', (.51, .545, 0), 'red', 10)) + hub(.16, .45, 'rim', 'chrome', .10)
def spinner():
    o = spokes(3, lambda i: bevel(prism([(-.06, .10), (.06, .10), (.17, .56), (-.03, .60)], 'x', .545, .575, 'chrome', 0), .010)); return o + [lathe([(.13, .53), (.13, .58), (.10, .60), (0, .605)], 'x', (0, 0, 0), 'chrome', 24)]
def disc(drill=True, r=.55):
    o = [lathe([(r, -.06), (r, -.02), (.26, -.02), (.26, -.06)], 'x', (0, 0, 0), 'iron', 48, closed=True), lathe([(r, .03), (r, .07), (.26, .07), (.26, .03)], 'x', (0, 0, 0), 'iron', 48, closed=True), lathe([(.27, .06), (.25, .13), (.18, .20), (0, .20)], 'x', (0, 0, 0), 'alu', 28)]
    o += [box(-.02, .28, -.006, .03, r - .02, .006, 'iron') for i in ()] + spokes(24, lambda i: box(-.02, .30, -.008, .03, r - .015, .008, 'iron'))
    if drill: o += [cyl(.012, 'x', (0, math.cos(a) * q, math.sin(a) * q), .066, .0715, 'under', 8) for k, q in enumerate((.32, .39, .46)) for a in np.linspace(k * .09, 2 * pi + k * .09, 14, False)]
    return o
def caliper():
    """does not turn with the wheel: the game hangs it on the hub, not the spinning part"""
    P = [(math.sin(a) * r, math.cos(a) * r) for r, A in ((.60, np.linspace(-.42, .42, 9)), (.34, np.linspace(.42, -.42, 9))) for a in A]; o = [prism(P, 'x', -.13, .16, 'caliper', .016, 2)]
    o += [cyl(.055, 'x', (0, math.cos(a) * .47, math.sin(a) * .47), .15, .175, 'caliper', 16, .008) for a in (-.22, .22)] + [text('COLD', .085, 'milk', .162, .47, 0, 'right', .002, '/usr/share/fonts/opentype/inter/InterDisplay-BlackItalic.otf')] + [tube([(-.05, .5, -.22), (-.2, .45, -.34), (-.42, .3, -.3)], .016, 'rubber', 6, res=3)]
    return o
