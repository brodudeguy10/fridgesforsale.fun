from bits import *
import sys, json, os
OLD = '/home/claude/site/racing/models/'
F = '/usr/share/fonts/opentype/inter/'
BOLDI, BLACKI, MED = F + 'InterDisplay-BoldItalic.otf', F + 'InterDisplay-BlackItalic.otf', F + 'InterDisplay-Medium.otf'

def old(c): return json.load(open(OLD + c + '.dmg.json'))
def prof_pts(b, z0, z1, y0f, y1f, n=10, r=.05):
    """a door outline on the side of the car: up the front edge, along the top, down, back along the sill, with rounded corners"""
    P = []; 
    for i in range(n + 1): t = i / n; P.append((z0(t) if callable(z0) else z0, lerp(y0f, y1f, t)))
    for i in range(1, 2 * n): t = i / (2 * n); a = P[n][0]; e = z1(1) if callable(z1) else z1; P.append((lerp(a, e, t), y1f if not callable(y1f) else y1f))
    for i in range(n + 1): t = 1 - i / n; P.append((z1(t) if callable(z1) else z1, lerp(y0f, y1f, t)))
    for i in range(1, 2 * n): t = i / (2 * n); P.append((lerp(P[-1][0] if i == 1 else e1, z0(0) if callable(z0) else z0, t), y0f)); e1 = z1(0) if callable(z1) else z1
    return P
def door(b, z0, z1, y0, y1, lean0=0, lean1=0, r=.06):
    """rounded shut line: z leans with height"""
    P = rrect((z0 + z1) / 2, (y0 + y1) / 2, z1 - z0, y1 - y0, r, 6); out = []; k = len(P)
    for i in range(k):
        a, c = P[i], P[(i + 1) % k]; L = math.dist(a, c); q = max(1, int(L / .06)); out += [(lerp(a[0], c[0], j / q), lerp(a[1], c[1], j / q)) for j in range(q)]
    def w(z, y): t = (y - y0) / (y1 - y0); m = (z - z0) / (z1 - z0); return z + lerp(lean0, lean1, m) * t
    return [(w(z, y), y) for z, y in out]
def path_top(P, step=.06):
    out = []; k = len(P)
    for i in range(k): a, c = P[i], P[(i + 1) % k]; L = math.dist(a, c); q = max(1, int(L / step)); out += [(lerp(a[0], c[0], j / q), lerp(a[1], c[1], j / q)) for j in range(q)]
    return out

def common(name, S):
    """the parts every one of them has"""
    reset(); MATS.clear(); c = Car(name); b = Body(S); sk = b.loft(); H = S['house']; h = House(b, H); f0 = lambda y: b.z0 + b.rake(b.z0, y); f1 = lambda y: b.z1 + b.rake(b.z1, y)
    cuts = b.arches()
    # the hole you sit in
    wb = H['base'][2] - H.get('corner', .06) - .015; zc, zb = H['base'][0] + H.get('bow', .1) + .05, H['base'][1] - H.get('bowr', .06) - .05; fl = b.y0 + .035
    cuts.append(prism(rrect(0, (zc + zb) / 2, wb * 2, zb - zc, .06, 5), 'y', fl, b.YT + .2, 'fabric'))
    for d in S['doors']: cuts += b.ribbon_side(door(b, *d))
    for r in S.get('toplines', ()): cuts += b.ribbon_top(path_top(r))
    for q in S.get('holes', ()): cuts.append(q(b, f0, f1))
    c.b, c.h, c.f0, c.f1, c.floor, c.zc, c.zb, c.wb = b, h, f0, f1, fl, zc, zb, wb
    sk = cut(sk, cuts); c.add('shell', sk); h.build(c)
    # wheel arch lips
    for wz, r in b.wz:
        R = r + S.get('arch', .065); A = np.linspace(-.12 if S.get('lipfull') else .05, pi - .05, 30); L = []
        for a in A:
            z, y = wz + math.cos(a) * R, r + .012 + math.sin(a) * R
            if y < b.bot(z) + .012: continue
            L.append((b.side(z, y) - .003, y, z))
        for s in (1, -1): c.add('shell', tube([(s * x, y, z) for x, y, z in L], S.get('lip', .010), S.get('lipm', 'paint'), 8, flat=1))
        for s in (1, -1): c.add('under', flip2(lathe([(R - .004, b.HW - .34), (R - .004, b.HW - .05)], 'x', (0, r + .012, wz), 'under', 28, a0=-.3, a1=pi + .3) if s > 0 else lathe([(R - .004, -b.HW + .34), (R - .004, -b.HW + .05)], 'x', (0, r + .012, wz), 'under', 28, a0=-.3, a1=pi + .3), (0, r, wz)))
    gasket(c, b, S['gy'])
    under(c, b, S, [t[0] for t in S['tips']][:2] if len(S['tips']) < 4 else (-.45, .45), rwd=S.get('rwd', True))
    B0 = old(name)['parts']
    fl_ = B0['flap_l']; flap(c, abs(fl_['center'][0]), fl_['min'][1], fl_['max'][1], fl_['center'][2], abs(fl_['max'][0] - fl_['min'][0]), S.get('flapm', 'rubber'), S.get('flapt'))
    for i, t in enumerate(S['tips']): tip(c, i, t[0], t[1], b.z1 + S.get('tipz', .02), t[2], t[3] if len(t) > 3 else .15, S.get('tipm', 'chrome'))
    return c
def flip2(o, ctr):
    """make a liner face its own middle"""
    C = Vector(B(ctr)); s = sum((p.center - C).dot(p.normal) * p.area for p in o.data.polygons)
    if s > 0: o.data.flip_normals()
    return o
def cabin(c, S):
    b, H = c.b, S['house']; y = c.floor; belt = b.hood(0, H['base'][0]); w = c.wb; I = S.get('cab', {}); dz = c.zc + .30; m, m2 = I.get('mats', ('leather', 'fabric'))
    dash(c, -w + .01, w - .01, belt - .03, dz, .30, .21, I.get('dash', 'trim'), I.get('col', 'led'))
    xs = min(w * .5, .40); zs = I.get('seat', c.zc + .30 + .62); sc = I.get('scale', .92)
    for x in ((-xs, xs) if not I.get('one') else (-xs,)): seat(c, x, zs, y + .05, sc, m, m2, I.get('race', False), I.get('lean', .38))
    steering(c, -xs, belt + .0, dz + .17, I.get('sr', .165), I.get('tilt', .42), I.get('wheel', 'leather'), I.get('spokes', 3)); pedals(c, -xs, y, c.zc + .16); console(c, y, dz - .02, zs + .25, I.get('dash', 'trim'), I.get('shift', 'ball'), min(.11, xs - .24 * sc if xs - .24 * sc > .05 else .05))
    c.add('cabin', box(-.07, b.YT - H.get('rcrown', .028) - .12, H['roof'][0] + .05, .07, b.YT - H.get('rcrown', .028) - .075, H['roof'][0] + .065, 'gloss', .006)); bulb(c, 0, b.YT - .055, (H['roof'][0] + H['roof'][1]) / 2)
    c.zs = zs; c.belt = belt; c.xs = xs

SPEC = {}
def spec(n):
    def w(f): SPEC[n] = f; return f
    return w

# =====================================================================================================================
@spec('topfreeze')
def topfreeze():
    """Kelvinaire 350, 1974. long hood, short deck, a freezer door for a bonnet, avocado enamel, too much chrome"""
    S = dict(z=(-2.425, 2.425), hw=.97, y0=.30, yt=1.28, wheels=((-1.6, .33), (1.55, .34)), arch=.075, flare=.045, flarew=1.75, flarep=2.4, rc=.10, rcr=.12, rs=.075, crown=.035, tuck=.09, tumble=.05, belt=.6, rake=.0, raker=.05,
        top=[(-2.425, .885), (-2.2, .915), (-1.4, .945), (-.55, .965), (.4, .955), (1.2, .985), (1.7, .985), (2.425, .925)], bot=[(-2.425, .36), (-2.0, .30), (1.9, .30), (2.425, .40)], plan=[(-2.425, .97), (-1.6, 1.0), (-.2, .965), (1.3, 1.0), (2.425, .95)],
        lines=((.70, .010, .012),), gy=.80, house=dict(base=(-.62, 1.52, .80), roof=(-.02, .62, .60), bow=.13, bowr=.10, rcrown=.03, redge=.035, corner=.07, side=[(.04, .52), (.56, .86)], ns=26, sill=.09, head=.94),
        doors=[(-.50, .62, .36, .90, .0, .06)], toplines=[rrect(0, -1.42, 1.50, 1.42, .08, 5), rrect(0, 1.98, 1.42, .62, .06, 5)], tips=[(-.55, .33, .046), (.55, .33, .046)], tipz=-.0, flapt=None,
        holes=[lambda b, f0, f1: recess(0, .665, 1.70, .25, .05, f0(.66) - .1, f0(.66) + .09), lambda b, f0, f1: recess(0, .69, 1.62, .30, .04, f1(.69) - .05, f1(.69) + .1)], cab=dict(mats=('leather', 'fabric'), spokes=3, sr=.18, seat=.30, scale=.95, shift='ball'))
    c = common('topfreeze', S); b, f0, f1 = c.b, c.f0, c.f1; cabin(c, S); zf = f0(.66)
    # the nose: egg crate from side to side, four round lamps sunk in it, the face in the middle
    zz = zf + .035; X = .835
    for i in range(6): y = .575 + i * .036; c.add('grille', box(-X, y - .0035, zz - .012, X, y + .0035, zz + .02, 'chrome', .001, 1))
    for i in range(43): x = -X + 2 * X * i / 42; c.add('grille', box(x - .0025, .552, zz - .006, x + .0025, .778, zz + .02, 'chrome'))
    c.add('grille', prism(rrect(0, .665, 1.70, .235, .045), 'z', zz + .045, zz + .055, 'under')); c.add('grille', rim_frame(0, .665, 1.74, .243, .05, zf + .004, 'chrome', .02, .022))
    for s, n in ((-1, 'l'), (1, 'r')):
        for i, x in enumerate((.755, .555)): 
            lamp_round(c, s * x, .665, .083, zf + .012, n, True, .016)
        signal(c, s * .70, .475, .15, .045, zf + .02 + .004, 'bumper_f')
    face(c, .665, zf + .002, .36, .18)
    c.add('shell', text('KELVINAIRE', .062, 'badge', .30, b.hood(.3, -2.33) + .02 - .01, zf - .012 + .06, 'front', .003, BLACKI)) if False else None
    # bumpers: one chrome blade, overriders with rubber faces
    for part, z, sg in (('bumper_f', b.z0 + b.rake(b.z0, .47), -1), ('bumper_r', b.z1 + b.rake(b.z1, .47), 1)):
        for yy, h in ((.475 if sg < 0 else .44, .052),):
            P = [(-.955, yy, z - sg * .16), (-.945, yy, z - sg * .03), (-.86, yy, z + sg * .045), (0, yy, z + sg * .072), (.86, yy, z + sg * .045), (.945, yy, z - sg * .03), (.955, yy, z - sg * .16)]
            c.add(part, tube(P, .030, 'chrome', 14, res=6, flat=1.75)); c.add(part, tube([(x, y, q + sg * .029) for x, y, q in P[2:5]], .008, 'rubber', 6, res=6, flat=1.6))
            for s in (-1, 1): c.add(part, box(s * .42 - .032, yy - .085, z + sg * .02, s * .42 + .032, yy + .085, z + sg * .112, 'chrome', .022, 3)); c.add(part, box(s * .42 - .012, yy - .06, z + sg * .1, s * .42 + .012, yy + .06, z + sg * .119, 'rubber', .005)); c.add(part, box(s * .55 - .02, yy - .02, z - sg * .1, s * .55 + .02, yy + .02, z + sg * .06, 'iron'))
    c.add('shell', box(-.88, .335, b.z0 + .03, .88, .43, b.z0 + .09, 'trim', .012)); [c.add('shell', box(-.5, .345 + i * .024, b.z0 + .02, .5, .352 + i * .024, b.z0 + .04, 'chrome')) for i in range(3)]
    # the freezer door is the bonnet
    c.add('shell', b.slab(-.735, .735, -2.115, -.735, r=.075, h=.026)); fridge_handle(c, 'handle0', .60, 1, -2.02, -1.32, follow=lambda z: b.hood(.60, z) + .024)
    for s in (-1, 1):       # twin scoops
        x = s * .26; y = b.hood(.26, -1.2) + .022; c.add('shell', prism([(-1.50, y - .012), (-1.485, y + .062), (-1.44, y + .076), (-1.0, y + .04), (-.86, y - .012)], 'x', x - .105, x + .105, 'paint', .018, 3)); c.add('shell', box(x - .085, y + .004, -1.505, x + .085, y + .052, -1.47, 'under', .006)); [c.add('shell', box(x - .084, y + .012 + i * .014, -1.51, x + .084, y + .016 + i * .014, -1.49, 'chrome')) for i in range(3)]
        c.add('shell', text('5.7 LITRE', .036, 'badge', s * .366, y + .02, -1.18, 'right' if s > 0 else 'left', .002, BLACKI))
    c.add('shell', b.slab(-.70, .70, 1.72, 2.24, r=.07, h=.022)); fridge_handle(c, 'handle1', .52, 1, 1.78, 2.18, follow=lambda z: b.hood(.52, z) + .02); c.add('seam', box(-.80, b.hood(0, -.70) - .006, -.705, .80, b.hood(0, -.70) - .001, -.69, 'rubber'))
    # duck tail
    c.add('shell', prism([(2.17, b.top(2.17) - .02), (2.30, b.top(2.3) + .02), (2.40, b.top(2.4) + .062), (2.425, b.top(2.4) + .05), (2.43, b.top(2.4) - .05)], 'x', -.86, .86, 'paint', .012, 3))
    # brightwork down the side
    for s in (1, -1):
        c.add('shell', tube([(s * (b.side(z, .70) + .004), .70, z) for z in np.linspace(-1.18, 1.12, 40)], .006, 'chrome', 6, flat=1.6)); c.add('shell', tube([(s * (b.side(z, .345) + .001), .345, z) for z in np.linspace(-1.13, 1.08, 40)], .010, 'chrome', 6, flat=2))
        fs = 'right' if s > 0 else 'left'; c.add('shell', text('Kelvinaire', .085, 'badge', s * (b.side(-1.0 + .0, .80) + .004), .79 - .01 + .03, -.87, fs, .003, BOLDI)); c.add('shell', text('350', .06, 'badge', s * (b.side(-.8, .6) + .003), .58, -.98, fs, .003, BLACKI))
        c.add('shell', cyl(.05, 'x', (0, .82, 1.72), s * (b.side(1.72, .82) - .01), s * (b.side(1.72, .82) + .008), 'chrome', 24, .003)) if s > 0 else None
    door_handle(c, b, .42, .82); door_mirror(c, b.side(-.42, .92) - .05, .955, -.36, 'chrome', style='round'); marker(c, b, -2.16, .62, 'amber'); marker(c, b, 2.14, .62, 'lensr')
    # the tail: coils across the back, sequential lamps
    for s, n in ((-1, 'l'), (1, 'r')):
        for i in range(3): tail_rect(c, s * (.755 - i * .112), .695, .092, .21, lambda y: f1(y) - .038, n, .02, 'chrome', .014, 4)
        rev(c, s * .755, .54 - .035, .10, .035, f1(.52) + .004, n)
    coils(c, b, .40, .555, .83, f1(.69) - .055, rows=7); c.add('coils', rim_frame(0, .69, 1.64, .32, .05, lambda y: f1(y) + .002, 'chrome', .016, .02, True))
    c.add('shell', text('KELVINAIRE', .05, 'badge', 0, .873, f1(.87) + .004, 'rear', .003, BLACKI, sx=1.35))
    for sg in (-1, 1): wiper(c, c.h, sg * .05 - (.5 if sg < 0 else 0) + (.0 if sg < 0 else .02), sg * .05 + (.42 if sg > 0 else -.08) , 1)
    rack(c, -.5, .5, c.floor + .42, 1.0, 1.34); [bottle(c, x, c.floor + .43, 1.17, 'bottle' if i % 2 else 'amber', .033, .24) for i, x in enumerate((-.4, -.28, .28, .4))]; carton(c, 0, c.floor + .43, 1.17)
    c.meta = dict(hood=[-2.1, b.hood(0, -2.1) + .024, -.72, b.hood(0, -.72) + .024], deck=b.hood(0, 2.2) + .03, roofz=[c.h.zf + .04, c.h.zr - .04]); return c

# =====================================================================================================================
@spec('dorm')
def dorm():
    """Dorm 1.3, 1998. an honest little hatchback made of white enamel. somebody's magnets are still on it"""
    S = dict(z=(-1.525, 1.525), hw=.80, y0=.28, yt=1.28, wheels=((-1.12, .29), (1.08, .29)), arch=.055, flare=.022, flarew=1.5, rc=.10, rcr=.10, rs=.07, crown=.035, tuck=.05, tumble=.035, belt=.62, rake=.045, raker=.03,
        top=[(-1.525, .80), (-1.38, .86), (-1.1, .905), (-.78, .935), (.2, .945), (1.2, .95), (1.525, .93)], bot=[(-1.525, .30), (-1.3, .28), (1.3, .28), (1.525, .32)], plan=[(-1.525, .95), (-1.0, .985), (0, 1.0), (1.2, .985), (1.525, .955)],
        lines=((.60, .007, .01),), gy=.80, house=dict(base=(-.86, 1.50, .715), roof=(-.40, 1.16, .60), bow=.10, bowr=.05, rcrown=.03, redge=.035, corner=.06, side=[(.03, .47), (.52, .88)], ns=26, sill=.09, head=.92, curve=.4),
        doors=[(-.70, .32, .34, .88, 0, .05)], toplines=[rrect(0, -1.155, 1.20, .54, .07, 5)], tips=[(.42, .32, .032)], tipm='chrome', lip=.007, lipm='trim',
        holes=[lambda b, f0, f1: recess(0, .405, .98, .115, .03, f0(.4) - .1, f0(.4) + .08), lambda b, f0, f1: recess(0, .62, .86, .30, .03, f1(.62) - .045, f1(.62) + .1)], cab=dict(mats=('fabric', 'blue'), spokes=2, sr=.165, seat=.10, scale=.86, dash='trim', lean=.28), rwd=False)
    c = common('dorm', S); b, f0, f1 = c.b, c.f0, c.f1; cabin(c, S)
    for i in range(4): c.add('grille', box(-.47, .366 + i * .024, f0(.4) + .02, .47, .376 + i * .024, f0(.4) + .05, 'trim', .003))
    for s, n in ((-1, 'l'), (1, 'r')):
        lamp_rect(c, s * .485, .655, .24, .135, lambda y: f0(y) + .008, n, .03, 'trim', 1, .02); signal(c, s * .650, .655, .055, .125, f0(.655) + .012, 'bezel_h' + n)
        tail_rect(c, s * .655, .70, .115, .33, lambda y: f1(y) + .002, n, .02, 'trim', .012, 2); signal(c, s * .655, .58 - .02, .10, .055, f1(.56) + .012, 'bezel_t' + n, True); rev(c, s * .655, .66, .10, .045, f1(.66) + .011, n)
        c.add('bumper_f', lathe([(0, -.012), (.03, -.01), (.036, .0), (.04, .02)], 'z', (s * .60, .415, f0(.4) - .055), 'lensc', 20)); c.add('bumper_f', lathe([(.036, -.006), (.048, -.008), (.05, .02)], 'z', (s * .60, .415, f0(.4) - .055), 'trim', 24))
    face(c, .655, f0(.655) + .002, .38, .15, 'gloss'); c.add('shell', text('COLDSPOT', .036, 'badge', 0, .788 - .01, f0(.78) - .002 + .0, 'front', .002, BLACKI, sx=1.2))
    for part, z, sg, y in (('bumper_f', f0(.43), -1, .43), ('bumper_r', f1(.43), 1, .43)):     # black plastic bumpers
        V = [(-.79, y, z - sg * .20), (-.785, y, z - sg * .07), (-.70, y, z + sg * .032), (0, y, z + sg * .055), (.70, y, z + sg * .032), (.785, y, z - sg * .07), (.79, y, z - sg * .20)]
        if sg > 0 or 1: 
            for yy, r, fl in ((y + .075, .022, 1.4), (y - .075, .03, 1.5)): c.add(part, tube([(a, yy, q) for a, _, q in V], r, 'trim', 10, res=6, flat=fl))
            for s in (-1, 1): c.add(part, box(s * .52, y - .08, z + sg * .02, s * .74, y + .08, z + sg * .034 if s else 0, 'trim', .01))
            c.add(part, tube([(a, y + .078, q + sg * .021) for a, _, q in V[2:5]], .005, 'red' if 0 else 'alu', 6, res=6))
    c.add('shell', b.slab(-.565, .565, -1.395, -.915, r=.07, h=.020)); fridge_handle(c, 'handle0', .44, 1, -1.36, -.95, follow=lambda z: b.hood(.44, z) + .018, r=.011, up=.045)
    c.add('seam', box(-.56, b.hood(0, -.89) - .008, -.897, .56, b.hood(0, -.89) - .003, -.885, 'rubber'))
    # the hatch: a white door with the long handle down it, and the roof rails
    fridge_handle(c, 'handle1', .54, 1.265, -.18, 1.02, r=.011, up=.05); c.add('trimx', tube([(-.54, 1.255, -.18), (-.54, 1.315, -.12), (-.54, 1.315, .96), (-.54, 1.255, 1.02)], .011, 'trim', 8, res=4))
    door_handle(c, b, .20, .775, 'trim', .12); door_mirror(c, b.side(-.62, .92) - .02, .94, -.55, 'trim', .15, .09); marker(c, b, -1.36, .62, 'amber', w=.05); marker(c, b, 1.36, .62, 'lensr', w=.05)
    coils(c, b, .40, .50, .755, f1(.62) - .04, rows=6, r=.007); c.add('shell', text('1.3', .05, 'red', .33, .845, f1(.845) + .003, 'rear', .002, BLACKI)); c.add('shell', text('Dorm', .055, 'badge', -.33, .845, f1(.845) + .003, 'rear', .002, BOLDI))
    # magnets, and the note
    for s, z, y, k in ((1, -.35, .62, 'red'), (1, -.12, .70, 'blue'), (1, .10, .60, 'amber'), (-1, -.30, .68, 'blue'), (-1, .02, .58, 'red')): x = b.side(z, y); c.add('shell', cyl(.022, 'x', (0, y, z), s * (x - .002), s * (x + .009), k, 18, .003))
    x = b.side(-.23, .60) + .0025; c.add('shell', mesh('note', [(x + .001, .53, -.30), (x + .001, .53, -.16), (x + .002, .68, -.17), (x + .002, .68, -.31)], [(0, 1, 2, 3)], 'milk')); [c.add('shell', box(x + .0015, .56 + i * .022, -.285, x + .004, .564 + i * .022, -.19 + .01 * (i % 2), 'blue')) for i in range(4)]
    for s, L in ((-1, 'left'), (1, 'right')): [c.add('shell', text(ch, .075, k, s * (b.side(.62 + j * .085 * -s, .66 + (j % 2) * .02) + .002), .66 + (j % 2) * .02, .72 + j * .085 * -s, L, .006, BLACKI)) for j, (ch, k) in enumerate(zip('COLD', ('red', 'blue', 'amber', 'milk')))] if s < 0 else None
    for x0, x1 in ((-.46, -.06), (.02, .44)): wiper(c, c.h, x0, x1)
    c.add('trimx', tube([(-.45, 1.25, -.30), (-.50, 1.45, .06)], .0035, 'trim', 6)); rack(c, -.5, .5, c.floor + .44, .92, 1.30); carton(c, -.3, c.floor + .445, 1.1); carton(c, -.18, c.floor + .445, 1.12); [bottle(c, .05 + i * .1, c.floor + .445, 1.1, 'bottle' if i % 2 else 'amber', .03, .22) for i in range(4)]
    c.meta = dict(hood=[-1.40, b.hood(0, -1.4) + .02, -.90, b.hood(0, -.90) + .02], deck=1.28, roofz=[c.h.zf + .04, c.h.zr - .04], hatch=1); return c

# =====================================================================================================================
@spec('kei')
def kei():
    """Minibar 660, 2001. a hotel minibar. round eyes, wheels at the corners, still stocked"""
    S = dict(z=(-1.275, 1.275), hw=.71, y0=.28, yt=1.22, wheels=((-.90, .26), (.86, .26)), arch=.05, flare=.035, flarew=1.45, flarep=2.6, rc=.15, rcr=.14, rs=.10, crown=.045, tuck=.05, tumble=.04, belt=.6, rake=.05, raker=.04,
        top=[(-1.275, .74), (-1.15, .80), (-.92, .865), (-.72, .885), (.4, .90), (1.0, .90), (1.275, .87)], bot=[(-1.275, .31), (-1.05, .28), (1.05, .28), (1.275, .32)], plan=[(-1.275, .95), (-.8, .99), (0, 1.0), (.9, .99), (1.275, .94)],
        gy=.76, gn=[(-.285, -.185), (.185, .285)], gs=(.09, 0), gt=[(-.40, -.35), (.35, .40)], house=dict(base=(-.86, 1.25, .625), roof=(-.46, 1.0, .53), bow=.13, bowr=.07, rcrown=.045, redge=.05, corner=.09, side=[(.04, .54), (.59, .90)], ns=24, sill=.10, head=.90, curve=.45),
        doors=[(-.60, .32, .34, .83, 0, .04, .09)], toplines=[], tips=[(.36, .32, .03)], lip=.009, lipm='trim',
        holes=[lambda b, f0, f1: recess(0, .42, .60, .12, .058, f0(.42) - .1, f0(.42) + .08), lambda b, f0, f1: recess(0, .60, .66, .30, .06, f1(.6) - .04, f1(.6) + .1)], cab=dict(mats=('leather', 'fabric'), spokes=2, sr=.155, seat=.04, scale=.80, lean=.22, dash='wood'), rwd=False)
    c = common('kei', S); b, f0, f1 = c.b, c.f0, c.f1; cabin(c, S)
    for i in range(5): c.add('grille', tube([(-.28, .378 + i * .021, f0(.4) + .012), (.28, .378 + i * .021, f0(.4) + .012)], .005, 'chrome', 6))
    c.add('grille', rim_frame(0, .42, .60, .12, .058, f0(.42) + .002, 'chrome', .012, .014))
    for s, n in ((-1, 'l'), (1, 'r')):
        lamp_round(c, s * .420, .632, .100, f0(.632) + .012, n, True, .020); signal(c, s * .42, .475, .10, .035, f0(.47) + .006, 'bumper_f', r=.017)
        for i, y in enumerate((.735, .60)): tail_round(c, s * .475, y, .058, f1(y) + .004, n, 'chrome', i == 1)
        rev(c, s * .30, .775, .07, .035, f1(.77) + .004, n)
    face(c, .635, f0(.635) + .004, .30, .15); c.add('shell', text('minibar', .050, 'badge', 0, .765 - .012, f0(.76) - .012, 'front', .002, BOLDI))
    for part, z, sg in (('bumper_f', f0(.36), -1), ('bumper_r', f1(.36), 1)):
        V = [(-.70, .345, z - sg * .21), (-.685, .345, z - sg * .10), (-.54, .345, z + sg * .02), (0, .345, z + sg * .055), (.54, .345, z + sg * .02), (.685, .345, z - sg * .10), (.70, .345, z - sg * .21)]; c.add(part, tube(V, .026, 'chrome', 12, res=6, flat=1.3)); [c.add(part, box(s * .3 - .015, .33, z - sg * .08, s * .3 + .015, .36, z + sg * .03, 'iron')) for s in (-1, 1)]
    # one door, right over the top, with its little handle; wood veneer down the sides like the cabinet it lived in
    c.add('shell', b.slab(-.43, .43, -1.10, -.84, r=.08, h=.016)); fridge_handle(c, 'handle0', .42, 1.205, -.36, .24, r=.011, up=.045)
    for s in (1, -1):
        Z = np.linspace(-.55, .50, 24); Yv = np.linspace(.40, .64, 6); o = mesh('wood', [(s * (b.side(z, y) + .0035), y, z) for z in Z for y in Yv], [(i * 6 + j, (i + 1) * 6 + j, (i + 1) * 6 + j + 1, i * 6 + j + 1) for i in range(23) for j in range(5)], 'wood', 60); outward(o, (0, .5, 0)); c.add('shell', o)
        c.add('shell', tube([(s * (b.side(z, y) + .003), y, z) for z, y in [(-.55, .40), (-.55, .52), (-.55, .64), (-.2, .64), (.15, .64), (.50, .64), (.50, .52), (.50, .40), (.15, .40), (-.2, .40)]], .005, 'chrome', 6, closed=True)); c.add('shell', text('660', .06, 'badge', s * (b.side(.62, .69) + .003), .69, .60 if s < 0 else .62, 'right' if s > 0 else 'left', .002, BLACKI))
    door_handle(c, b, .21, .73, 'chrome', .11); door_mirror(c, b.side(-.55, .88) - .06, .885, -.50, 'chrome', style='round'); marker(c, b, -1.02, .56, 'amber', w=.04)
    coils(c, b, .30, .48, .72, f1(.6) - .035, rows=6, r=.007); wiper(c, c.h, -.30, .24)
    # do not disturb
    c.add('cabin', box(-.055, b.YT - .235, c.h.zf + .085, .035, b.YT - .10, c.h.zf + .088, 'red', .002)); c.add('cabin', text('DO NOT\nDISTURB', .016, 'milk', -.01, b.YT - .19, c.h.zf + .084, 'front', .0005, BLACKI))
    y = c.floor + .43; rack(c, -.46, .46, y, .72, 1.08, n=8); K = ('amber', 'bottle', 'blue', 'milk', 'red'); [bottle(c, -.40 + i * .089, y + .005, .82 + .13 * (i % 2), K[i % 5], .024, .15) for i in range(10)]
    for i in range(3): c.add('trimx', cyl(.012, 'y', (-.1 + i * .1, 0, .35), 1.215, 1.222, 'chrome', 12)) if 0 else None
    c.meta = dict(hood=[-1.12, b.hood(0, -1.12) + .016, -.86, b.hood(0, -.86) + .016], deck=1.22, roofz=[c.h.zf + .04, c.h.zr - .04], hatch=1); return c

# =====================================================================================================================
@spec('wine')
def wine():
    """Sommelier 30i, 1996. a german sedan that is also a wine cooler: glass roof, bottles on their sides, walnut"""
    S = dict(z=(-2.10, 2.10), hw=.86, y0=.29, yt=1.19, wheels=((-1.38, .31), (1.32, .31)), arch=.055, flare=.022, flarew=1.6, rc=.14, rcr=.12, rs=.08, crown=.030, tuck=.06, tumble=.045, belt=.58, rake=.03, raker=.03,
        top=[(-2.10, .715), (-1.95, .755), (-1.4, .815), (-.80, .860), (.4, .875), (1.3, .885), (2.1, .855)], bot=[(-2.1, .31), (-1.8, .29), (1.75, .29), (2.1, .335)], plan=[(-2.1, .95), (-1.4, .99), (0, 1.0), (1.3, .99), (2.1, .955)],
        lines=((.66, .009, .008),), gy=.735, house=dict(base=(-.86, 1.40, .735), roof=(-.20, .72, .57), bow=.11, bowr=.09, rcrown=.026, redge=.03, corner=.07, side=[(.03, .45), (.48, .83)], ns=29, sill=.08, head=.95, curve=.4),
        doors=[(-.60, .22, .345, .815, 0, .03), (.245, 1.02, .345, .815, 0, .02)], toplines=[rrect(0, -1.42, 1.32, 1.02, .07, 5), rrect(0, 1.72, 1.34, .52, .06, 5)], tips=[(-.40, .33, .036), (.40, .33, .036)], lip=.006,
        holes=[lambda b, f0, f1: recess(0, .565, 1.54, .175, .04, f0(.56) - .1, f0(.56) + .08), lambda b, f0, f1: recess(0, .375, 1.10, .085, .03, f0(.37) - .1, f0(.37) + .08), lambda b, f0, f1: recess(0, .60, .84, .24, .03, f1(.6) - .04, f1(.6) + .1)], cab=dict(mats=('leather', 'leather'), dash='wood', spokes=3, sr=.17, seat=.02, scale=.90, lean=.32))
    c = common('wine', S); b, f0, f1 = c.b, c.f0, c.f1; cabin(c, S); zz = f0(.565)
    for s, n in ((-1, 'l'), (1, 'r')):         # four round lamps under one clear cover, and tall upright slats either side of the face
        for x in (.655, .505): lamp_round(c, s * x, .567, .066, zz + .018, n, True, .008)
        signal(c, s * .765 - s * .004, .567, .045, .125, zz + .045, 'bezel_h' + n)
        for i in range(11): c.add('grille', box(s * (.225 + i * .019) - .0032, .488, zz - .002, s * (.225 + i * .019) + .0032, .642, zz + .03, 'chrome', .001, 1))
        c.add('grille', rim_frame(s * .322, .565, .225, .17, .035, zz + .002, 'chrome', .015, .018))
        c.add('bumper_f', lathe([(0, -.010), (.036, -.008), (.043, .0), (.046, .02)], 'z', (s * .50, .375, f0(.37) + .005), 'lensc', 22))
        tail_rect(c, s * .625, .665, .30, .115, lambda y: f1(y) + .002, n, .02, 'gloss', .010, 1); signal(c, s * .625, .722 - .005, .28, .03, f1(.71) + .010, 'bezel_t' + n, True); rev(c, s * .53, .640, .085, .045, f1(.64) + .010, n)
    for i in range(4): c.add('grille', box(-.40, .348 + i * .018, f0(.37) + .01, .40, .354 + i * .018, f0(.37) + .03, 'trim'))
    face(c, .565, zz + .004, .30, .145); c.add('shell', cyl(.030, 'z', (0, .705, f0(.70) - .0), -.006 + .012, .012 + .0, 'chrome', 24)) if 0 else None
    c.add('shell', text('VINOTEK', .030, 'badge', 0, .682 - .004, f0(.68) - .002, 'front', .002, MED, sx=1.4))
    for part, z, sg in (('bumper_f', f0(.42), -1), ('bumper_r', f1(.42), 1)):
        V = [(-.85, .435, z - sg * .30), (-.845, .435, z - sg * .10), (-.76, .435, z + sg * .02), (0, .435, z + sg * .055), (.76, .435, z + sg * .02), (.845, .435, z - sg * .10), (.85, .435, z - sg * .30)]
        c.add(part, tube(V, .024, 'paint', 12, res=6, flat=1.5)); c.add(part, tube([(x, .447, q + sg * .022) for x, _, q in V[1:6]], .007, 'chrome', 6, res=6)); c.add(part, tube([(x, .422, q + sg * .021) for x, _, q in V[1:6]], .010, 'rubber', 6, res=6))
    c.add('shell', b.slab(-.645, .645, -1.915, -.925, r=.07, h=.014)); c.add('shell', b.slab(-.655, .655, 1.475, 1.965, r=.06, h=.012)); fridge_handle(c, 'handle0', .50, 1, -1.86, -1.0, follow=lambda z: b.hood(.50, z) + .012, r=.010, up=.045, flat=1.2)
    door_handle(c, b, .08, .735, 'chrome', .14); door_handle(c, b, .88, .735, 'chrome', .14); door_mirror(c, b.side(-.55, .85) - .02, .855, -.48, 'paint', .16, .10)
    for s in (1, -1):
        c.add('shell', tube([(s * (b.side(z, .52) + .003), .52, z) for z in np.linspace(-1.0, .96, 40)], .009, 'trim', 6, flat=1.8)); c.add('shell', tube([(s * (b.side(z, .523) + .010), .523, z) for z in np.linspace(-1.0, .96, 40)], .003, 'chrome', 5))
        c.add('shell', text('30i', .055, 'badge', s * (b.side(-1.0, .60) + .002), .60, -1.0 + .02, 'right' if s > 0 else 'left', .002, BOLDI))
    marker(c, b, -1.86, .53, 'amber', w=.05); marker(c, b, 1.88, .53, 'lensr', w=.05); coils(c, b, .40, .50, .70, f1(.6) - .035, rows=6, r=.007); c.add('shell', text('Sommelier', .042, 'badge', -.42, .792, f1(.79) + .001, 'rear', .002, BOLDI)); c.add('shell', text('30i', .042, 'badge', .52, .792, f1(.79) + .001, 'rear', .002, BOLDI))
    # the door is glass: a pane in the roof, over the cellar
    R = rrect(0, (c.h.zf + c.h.zr) / 2, .80, c.h.zr - c.h.zf - .22, .06, 5); c.add('glass', prism(R, 'y', b.YT - .004, b.YT + .004, 'glass', .002, 1)); c.add('shell', tube([(x, b.YT + .001, z) for x, z in R], .008, 'gloss', 6, closed=True))
    for x0, x1 in ((-.50, -.04), (.02, .46)): wiper(c, c.h, x0, x1)
    y = c.floor + .30
    for r in range(2):
        rack(c, -.56, .56, y + r * .15, .62, 1.12, 'wood', n=7); [bottle(c, -.48 + i * .16, y + r * .15 + .042, 1.10, 'bottle' if (i + r) % 3 else 'red', .034, .30) for i in []]
        for i in range(7): o = lathe([(0, 0), (.036, .003), (.036, .17), (.027, .205), (.012, .235), (.012, .285), (.0145, .287), (.0145, .30), (0, .30)], 'z', (-.48 + i * .16, y + r * .15 + .042, .70), 'bottle' if (i + r) % 3 else 'red', 14); c.add('cabin', o); c.add('cabin', lathe([(.0365, .05), (.0365, .13)], 'z', (-.48 + i * .16, y + r * .15 + .042, .70), 'milk', 14))
    c.meta = dict(hood=[-1.92, b.hood(0, -1.92) + .014, -.92, b.hood(0, -.92) + .014], deck=b.hood(0, 2.0) + .012, roofz=[c.h.zf + .04, c.h.zr - .04]); return c

# =====================================================================================================================
@spec('sbs')
def sbs():
    """Frost FD-7, 1993. a side-by-side: two doors for a bonnet, ice in the door, pop-up lamps, three round tail lamps a side"""
    S = dict(z=(-2.175, 2.175), hw=.91, y0=.28, yt=1.12, wheels=((-1.36, .31), (1.30, .32)), arch=.05, flare=.060, flarew=1.75, flarep=2.2, rc=.26, rcr=.20, rs=.13, crown=.045, tuck=.08, tumble=.06, belt=.5, fender=(.075, .03), rake=.13, raker=.05, rakef=lambda h: h ** 1.3,
        top=[(-2.175, .585), (-2.0, .635), (-1.6, .705), (-1.0, .765), (-.55, .805), (.5, .815), (1.35, .855), (1.8, .862), (2.175, .815)], bot=[(-2.175, .30), (-1.8, .28), (1.75, .28), (2.175, .36)], plan=[(-2.175, .90), (-1.36, .99), (-.1, .955), (1.2, 1.0), (2.175, .92)],
        gy=.545, sport=1, house=dict(base=(-.74, 1.62, .735), roof=(.02, .52, .53), bow=.17, bowr=.13, rcrown=.04, redge=.045, corner=.10, side=[(.04, .54), (.58, .84)], ns=26, sill=.09, head=.94, curve=.55),
        doors=[(-.52, .52, .345, .77, .02, .06, .07)], toplines=[], tips=[(.50, .34, .056)], tipz=.0, lip=.007,
        holes=[lambda b, f0, f1: recess(0, .385, .92, .125, .05, f0(.38) - .15, f0(.38) + .12), lambda b, f0, f1: recess(-.63, .385, .20, .09, .035, f0(.38) - .15, f0(.38) + .16), lambda b, f0, f1: recess(.63, .385, .20, .09, .035, f0(.38) - .15, f0(.38) + .16), lambda b, f0, f1: recess(0, .655, 1.60, .185, .06, f1(.65) - .05, f1(.65) + .1)], cab=dict(mats=('fabric', 'red'), race=True, spokes=3, sr=.155, seat=.34, scale=.86, lean=.48))
    c = common('sbs', S); b, f0, f1 = c.b, c.f0, c.f1; cabin(c, S)
    c.add('grille', prism(rrect(0, .385, .90, .12, .045), 'z', f0(.38) + .07, f0(.38) + .075, 'alu')); [c.add('grille', box(-.44, .332 + i * .011, f0(.38) + .058, .44, .336 + i * .011, f0(.38) + .068, 'trim')) for i in range(10)]; [c.add('grille', tube([(-.44, y, f0(.38) + .012), (.44, y, f0(.38) + .012)], .006, 'gloss', 6)) for y in (.365, .405)]
    for s, n in ((-1, 'l'), (1, 'r')):
        # pop-ups, up
        x = s * .60; zc = -1.84; yb = b.hood(.60, zc); g = 'bezel_h' + n; W = .30; ht = .115
        c.add(g, prism([(zc - .10, yb - .05), (zc - .115, yb + ht - .01), (zc - .09, yb + ht + .01), (zc + .20, yb + .035), (zc + .24, yb - .03)], 'x', x - W / 2, x + W / 2, 'paint', .014, 3)); c.add(g, prism(rrect(x, yb + ht / 2 - .002, W - .04, ht - .034, .014), 'z', zc - .112, zc - .1165, 'gloss')); L = lambda q: zc - .117
        for i in (-1, 1): c.add(g, lathe([(.036, 0), (.030, .02), (0, .035)], 'z', (x + i * .062, yb + ht / 2 - .002, zc - .1165), 'chrome', 18))
        lens(c, 'lens_h' + n, quadish(x, yb + ht / 2 - .002, W - .055, ht - .048, .012, L, 'lens_h', .010))
        signal(c, s * .655, .505, .19, .048, f0(.50) + .075, 'bumper_f', r=.018)
        for i in range(3): tail_round(c, s * (.70 - i * .150), .655, .060, f1(.655) - .036 + .012, n, 'gloss', i == 2)
        rev(c, s * .155, .66, .11, .06, f1(.66) - .034, n)
        # the two doors, side by side
        c.add('shell', b.slab(.012 if s > 0 else -.60, .60 if s > 0 else -.012, -1.56, -.86, r=.06, h=.017, nx=8)); 
    c.add('seam', box(-.004, b.hood(0, -1.2) - .02, -1.55, .004, b.hood(0, -1.2) - .012, -.87, 'rubber'))
    fridge_handle(c, 'handle0', -.055, 1, -1.48, -.94, follow=lambda z: b.hood(.05, z) + .015, r=.0095, up=.042); fridge_handle(c, 'handle1', .055, 1, -1.48, -.94, follow=lambda z: b.hood(.05, z) + .015, r=.0095, up=.042)
    # ice and water, in the left door
    yy = b.hood(.33, -1.26) + .017; c.add('shell', prism(rrect(-.34, -1.24, .22, .30, .03), 'y', yy - .012, yy + .006, 'gloss', .003)); c.add('shell', tube([(x, yy + .005, z) for x, z in rrect(-.34, -1.24, .22, .30, .03)], .006, 'chrome', 6, closed=True)); c.add('shell', prism(rrect(-.34, -1.19, .17, .15, .02), 'y', yy + .0062, yy + .0072, 'under')); [c.add('shell', box(-.41 + i * .022, yy + .007, -1.255, -.402 + i * .022, yy + .010, -1.125, 'chrome')) for i in range(7)]; [c.add('shell', cyl(.012, 'y', (-.40 + i * .04, 0, -1.325), yy + .006, yy + .010, 'led' if i == 1 else 'alu', 14)) for i in range(4)]
    face(c, .50, f0(.50) - .004 + .012, .30, .10); c.add('shell', text('HAKURO', .034, 'badge', 0, .582 - .006, f0(.575) - .006, 'front', .002, BLACKI, sx=1.5))
    for part, z, sg in (('bumper_f', f0(.33), -1), ('bumper_r', f1(.40), 1)):
        y = .305 if sg < 0 else .42; V = [(-.88, y, z - sg * .48), (-.83, y, z - sg * .22), (-.60, y, z - sg * .035), (0, y, z + sg * .045), (.60, y, z - sg * .035), (.83, y, z - sg * .22), (.88, y, z - sg * .48)]; c.add(part, tube(V, .020, 'paint' if sg > 0 else 'trim', 10, res=6, flat=1.5 if sg > 0 else .8))
    c.add('shell', prism([(1.98, .26), (2.10, .40), (2.17, .40), (2.17, .30), (2.06, .24)], 'x', -.62, .62, 'trim', .01)); [c.add('shell', prism([(1.96, .30), (2.16, .30), (2.18, .20), (2.0, .20)], 'x', x - .006, x + .006, 'trim')) for x in (-.36, -.12, .12, .30)]
    # a low wing on the tail, vents behind the front wheels
    y = b.hood(0, 2.02) ; c.add('shell', prism([(1.86, y + .075), (1.92, y + .098), (2.06, y + .105), (2.15, y + .115), (2.14, y + .10), (1.95, y + .078)], 'x', -.76, .76, 'paint', .006, 2)); [c.add('shell', prism([(1.90, y - .03), (2.08, y - .03), (2.06, y + .09), (1.93, y + .09)], 'x', s * .62 - .012, s * .62 + .012, 'paint', .004)) for s in (-1, 1)]; c.add('shell', box(-.16, y + .098, 2.142, .16, y + .108, 2.152, 'lensr', .002))
    for s in (1, -1):
        for i in range(3): z = -.90 + i * .055; x = b.side(z, .55); c.add('shell', prism([(z, .47 - i * .01), (z + .018, .47 - i * .01), (z + .045, .64), (z + .02, .64)], 'x', s * (x - .015), s * (x + .003), 'under', .003))
        c.add('shell', text('twin rotor turbo', .036, 'badge', s * (b.side(1.0, .45) + .002), .45, .78 + .02 * s, 'right' if s > 0 else 'left', .0015, BOLDI))
    door_handle(c, b, .36, .70, 'gloss', .11); door_mirror(c, b.side(-.45, .79) - .06, .80, -.36, 'paint', .16, .085); marker(c, b, -1.86, .47, 'amber', w=.07); marker(c, b, 1.92, .47, 'lensr', w=.07)
    coils(c, b, .235 - .02, .575, .735, f1(.655) - .046, rows=5, r=.006); wiper(c, c.h, -.50, .02); wiper(c, c.h, -.04, .42); c.add('cabin', tube([(-.56, c.floor, .86), (-.50, .80, .66), (-.40, b.YT - .115, .50), (.40, b.YT - .115, .50), (.50, .80, .66), (.56, c.floor, .86)], .017, 'red', 10, res=5)); c.add('cabin', tube([(-.5, c.floor + .42, .84), (.5, c.floor + .42, .84)], .016, 'red', 10)); carton(c, .3, c.floor + .12, 1.15); [bottle(c, -.3 + i * .09, c.floor + .16, 1.16, 'blue', .03, .2) for i in range(3)]
    c.meta = dict(hood=[-1.60, b.hood(0, -1.6) + .017, -.84, b.hood(0, -.84) + .017], deck=b.hood(0, 2.0) + .0, roofz=[c.h.zf + .04, c.h.zr - .04]); return c

# =====================================================================================================================
@spec('chest')
def chest():
    """Permafrost GT, 1999. a chest freezer that went rallying: tall, square, boxed arches, gold brightwork, red flaps"""
    S = dict(z=(-2.15, 2.15), hw=.97, y0=.32, yt=1.36, wheels=((-1.42, .32), (1.36, .32)), arch=.085, flare=.080, flarew=1.55, flarep=5, flareh=1.25, rc=.13, rcr=.11, rs=.06, crown=.03, tuck=.04, tumble=.035, belt=.62, rake=.02, raker=.02,
        top=[(-2.15, .895), (-2.0, .925), (-1.4, .965), (-.90, .995), (.4, 1.005), (1.3, 1.015), (2.15, .985)], bot=[(-2.15, .40), (-1.95, .33), (1.85, .33), (2.15, .42)], plan=[(-2.15, .965), (-1.4, 1.0), (1.3, 1.0), (2.15, .97)],
        lines=((.72, .008, .008),), gy=.86, sport=1, house=dict(base=(-.98, 1.42, .775), roof=(-.40, .90, .64), bow=.09, bowr=.06, rcrown=.028, redge=.032, corner=.06, side=[(.03, .45), (.48, .80)], ns=29, sill=.08, head=.94, curve=.35),
        doors=[(-.70, .22, .38, .94, 0, .03), (.245, 1.0, .38, .94, 0, .02)], toplines=[rrect(0, -1.50, 1.42, .92, .06, 5), rrect(0, 1.78, 1.46, .56, .05, 5)], tips=[(.45, .36, .052)], tipm='alu', flapm='red', flapt='COLD',
        holes=[lambda b, f0, f1: recess(0, .735, 1.62, .185, .03, f0(.73) - .1, f0(.73) + .08), lambda b, f0, f1: recess(0, .50, 1.20, .16, .03, f0(.5) - .1, f0(.5) + .10), lambda b, f0, f1: recess(0, .70, .90, .29, .03, f1(.7) - .045, f1(.7) + .1)], cab=dict(mats=('fabric', 'blue'), race=True, spokes=3, sr=.17, seat=-.02, scale=.96, lean=.30))
    c = common('chest', S); b, f0, f1 = c.b, c.f0, c.f1; cabin(c, S); zf = f0(.735)
    [c.add('grille', box(-.27, .658 + i * .020, zf + .005, .27, .664 + i * .020, zf + .03, 'trim', .002, 1)) for i in range(8)]; c.add('grille', prism(rrect(0, .50, 1.16, .13, .02), 'z', f0(.5) + .06, f0(.5) + .068, 'alu')); [c.add('grille', box(-.57, .444 + i * .013, f0(.5) + .046, .57, .448 + i * .013, f0(.5) + .058, 'trim')) for i in range(9)]
    for s, n in ((-1, 'l'), (1, 'r')):
        lamp_rect(c, s * .545, .735, .335, .150, zf + .010, n, .02, 'gloss', 2, .012); signal(c, s * .765, .735, .075, .150, zf + .016, 'bezel_h' + n)
        # the night lamps on the bumper
        for x in (.36, .62): c.add('bumper_f', lathe([(.088, .075), (.092, .02), (.092, -.012), (.082, -.012), (.080, .0)], 'z', (s * x, .555, f0(.55) - .105), 'trim', 28)); c.add('bumper_f', lathe([(0, -.018), (.05, -.014), (.081, -.002)], 'z', (s * x, .555, f0(.55) - .105), 'lensc', 28)); c.add('bumper_f', lathe([(.079, .0), (.05, .035), (0, .045)], 'z', (s * x, .555, f0(.55) - .105), 'chrome', 24)); c.add('bumper_f', box(s * x - .012, .46, f0(.55) - .07, s * x + .012, .50, f0(.55) - .04, 'iron')); [c.add('bumper_f', box(s * x - .0022 + k * .03, .485, f0(.55) - .128, s * x + .0022 + k * .03, .625, f0(.55) - .123, 'trim')) for k in (-1, 0, 1)]
        tail_rect(c, s * .70, .765, .26, .195, lambda y: f1(y) + .002, n, .02, 'gloss', .010, 1); signal(c, s * .70, .645, .25, .04, f1(.64) + .004, 'bezel_t' + n, True); rev(c, s * .60, .735, .055, .075, f1(.73) + .011, n)
    face(c, .735, zf + .004 - .028, .36, .15); c.add('shell', text('SUBARCTIC', .036, 'badge', 0, .858, f0(.855) - .001, 'front', .002, BLACKI, sx=1.3))
    for part, z, sg in (('bumper_f', f0(.45), -1), ('bumper_r', f1(.47), 1)):
        y = .425 if sg < 0 else .50; V = [(-.955, y, z - sg * .26), (-.945, y, z - sg * .07), (-.86, y, z + sg * .035), (0, y, z + sg * .055), (.86, y, z + sg * .035), (.945, y, z - sg * .07), (.955, y, z - sg * .26)]
        c.add(part, tube(V, .034, 'paint', 12, res=6, flat=1.5)); c.add(part, tube([(x, y + .012, q + sg * .031) for x, _, q in V[1:6]], .010, 'trim', 6, res=6, flat=1.5))
    c.add('under', prism([(-2.18, .40), (-2.10, .29), (-1.60, .25), (-1.60, .27), (-2.08, .31), (-2.16, .41)], 'x', -.55, .55, 'alu', .004)); [c.add('under', cyl(.012, 'y', (x, 0, z), .235, .262, 'iron', 8)) for x in (-.45, 0, .45) for z in (-1.7, -1.95)]
    c.add('shell', b.slab(-.70, .70, -1.94, -1.06, r=.06, h=.030)); c.add('shell', b.slab(-.72, .72, 1.52, 2.04, r=.05, h=.026)); fridge_handle(c, 'handle0', .56, 1, -1.88, -1.12, follow=lambda z: b.hood(.56, z) + .028, r=.013, up=.055, m='brass')
    for s in (1, -1):      # bonnet vents, and the big one in the middle that feeds the intercooler
        for i in range(5): z = -1.78 + i * .06; y = b.hood(.3, z) + .029; c.add('shell', prism([(z, y), (z + .045, y), (z + .045, y + .016)], 'x', s * .34 - .11, s * .34 + .11, 'under', .002, 1))
    y = b.hood(0, -1.35) + .024; c.add('shell', prism([(-1.52, y), (-1.50, y + .078), (-1.46, y + .092), (-1.18, y + .06), (-1.08, y)], 'x', -.22, .22, 'paint', .018, 3)); c.add('shell', box(-.195, y + .01, -1.525, .195, y + .068, -1.48, 'under', .006)); [c.add('shell', box(-.19, y + .022 + i * .015, -1.53, .19, y + .026 + i * .015, -1.50, 'trim')) for i in range(3)]
    for s in (1, -1):
        Z = np.linspace(-1.02, .96, 30); c.add('shell', tube([(s * (b.side(z, .395) + .012), .395, z) for z in Z], .026, 'trim', 8, flat=1.3)); L = 'right' if s > 0 else 'left'
        for wz, r in b.wz:       # bolts round the boxed arches
            for a in np.linspace(.35, pi - .35, 9): R = r + .085 + .035; z, yb = wz + math.cos(a) * R, r + .012 + math.sin(a) * R; x = b.side(z, yb); c.add('shell', cyl(.009, 'x', (0, yb, z), s * (x - .003), s * (x + .005), 'chrome', 8))
        Zs = np.linspace(-.64, .94, 18); st = mesh('stripe', [(s * (b.side(z, yy + (z + .6) * .05) + .0028), yy + (z + .6) * .05, z) for z in Zs for yy in (.56, .60, .64)], [(i * 3 + j, (i + 1) * 3 + j, (i + 1) * 3 + j + 1, i * 3 + j + 1) for i in range(17) for j in range(2)], 'brass', 60); outward(st, (0, .6, .1)); c.add('shell', st)
        c.add('shell', text('PERMAFROST', .068, 'milk', s * (b.side(0, .77) + .0025), .770, .10, L, .0015, BLACKI)); c.add('shell', text('AWD', .055, 'brass', s * (b.side(1.86, .80) + .002), .80, 1.84, L, .002, BLACKI)); c.add('shell', prism([( -.34, .44), (-.02, .44), (-.02, .535), (-.34, .535)], 'x', s * (b.side(-.2, .49) + .001), s * (b.side(-.2, .49) + .003), 'milk')) if 0 else None
    y = b.hood(0, 2.0) + .02; c.add('shell', prism([(1.80, y + .16), (1.88, y + .185), (2.04, y + .188), (2.13, y + .21), (2.12, y + .185), (1.94, y + .150)], 'x', -.84, .84, 'paint', .006, 2)); [c.add('shell', prism([(1.84, y - .03), (2.06, y - .03), (2.05, y + .18), (1.88, y + .18)], 'x', s * .72 - .014, s * .72 + .014, 'paint', .005)) for s in (-1, 1)]
    c.add('shell', box(-.13, b.YT - .012, -.17, .13, b.YT + .0 - .001, .12, 'trim', .008)) if 0 else None; c.add('trimx', tube([(-.45, b.YT - .02, .82), (-.52, b.YT + .34, 1.02)], .004, 'trim', 6)); c.add('trimx', tube([(-.45, b.YT - .01, .82), (-.45, b.YT + .01, .82)], .012, 'trim', 8))
    door_handle(c, b, .06, .835, 'trim', .14); door_handle(c, b, .86, .835, 'trim', .14); door_mirror(c, b.side(-.66, .96) - .03, .985, -.60, 'paint', .17, .11); marker(c, b, -1.98, .60, 'amber', w=.05); marker(c, b, 1.98, .60, 'lensr', w=.05); coils(c, b, .43, .575, .82, f1(.7) - .04, rows=7, r=.008)
    for x0, x1 in ((-.56, -.06), (.02, .52)): wiper(c, c.h, x0, x1)
    Yt = b.YT - .075; [c.add('cabin', tube(P, .019, 'milk', 10, res=4)) for P in ([(-.60, c.floor, .50), (-.56, Yt - .02, .50), (-.45, Yt, .50), (.45, Yt, .50), (.56, Yt - .02, .50), (.60, c.floor, .50)], [(-.62, c.floor, -.42), (-.58, .98, -.42), (-.52, Yt, -.14), (-.50, Yt, .5)], [(.62, c.floor, -.42), (.58, .98, -.42), (.52, Yt, -.14), (.50, Yt, .5)])]; c.add('cabin', tube([(-.55, c.floor + .06, .52), (.5, Yt, .52)], .017, 'milk', 10)); c.add('cabin', tube([(.55, c.floor + .06, .535), (-.5, Yt, .535)], .017, 'milk', 10))
    for x in (-.28, .28): w = lathe([(.30, -.09), (.31, -.05), (.31, .05), (.30, .09), (.20, .09), (.20, -.09)], 'y', (0, 0, 0), 'rubber', 28, closed=True); move(w, x, c.floor + .14, 1.0); c.add('cabin', w) if x < 0 else bpy.data.objects.remove(w, do_unlink=True)
    c.meta = dict(hood=[-1.96, b.hood(0, -1.96) + .03, -1.04, b.hood(0, -1.04) + .03], deck=b.hood(0, 2.0) + .026, roofz=[c.h.zf + .04, c.h.zr - .04]); return c

# =====================================================================================================================
@spec('exotic')
def exotic():
    """Gelato V12, 2004. restaurant steel, a wedge, the engine under glass behind your head. the bottles are for the V12"""
    S = dict(z=(-2.30, 2.30), hw=1.0, y0=.27, yt=1.07, wheels=((-1.44, .34), (1.42, .35)), arch=.05, flare=.060, flarew=1.7, flarep=2.4, rc=.30, rcr=.16, rs=.11, crown=.05, tuck=.10, tumble=.10, belt=.52, fender=(.135, .05), rake=.20, raker=.08, rakef=lambda h: h ** 1.2,
        top=[(-2.30, .485), (-2.05, .545), (-1.55, .665), (-1.10, .735), (-.6, .765), (.5, .80), (1.3, .885), (1.9, .885), (2.30, .845)], bot=[(-2.30, .275), (-1.9, .27), (1.8, .27), (2.30, .36)], plan=[(-2.30, .86), (-1.44, .98), (-.3, .935), (1.3, 1.0), (2.30, .95)],
        gy=.55, sport=1, house=dict(base=(-1.22, 1.78, .78), roof=(-.22, .28, .56), bow=.24, bowr=.10, rcrown=.04, redge=.04, corner=.12, side=[(.03, .47)], ns=30, sill=.08, head=.95, curve=.5),
        doors=[(-.86, .26, .33, .74, .08, .12, .06)], toplines=[rrect(0, -1.72, 1.16, .62, .10, 5)], tips=[(-.17, .47, .044), (-.06, .47, .044), (.06, .47, .044), (.17, .47, .044)], tipz=-.02, lip=.006,
        holes=[lambda b, f0, f1: recess(-.50, .345, .52, .10, .03, f0(.34) - .2, f0(.34) + .14), lambda b, f0, f1: recess(.50, .345, .52, .10, .03, f0(.34) - .2, f0(.34) + .14), lambda b, f0, f1: recess(0, .665, 1.70, .20, .04, f1(.66) - .05, f1(.66) + .1), lambda b, f0, f1: recess(0, .465, .62, .13, .06, f1(.46) - .06, f1(.46) + .12)], cab=dict(mats=('leather', 'leather'), race=True, spokes=3, sr=.155, seat=-.22, scale=.84, lean=.52, dash='leather'), rwd=False)
    c = common('exotic', S); b, f0, f1 = c.b, c.f0, c.f1; cabin(c, S)
    for s, n in ((-1, 'l'), (1, 'r')):
        for i in range(4): c.add('grille', box(s * .27, .310 + i * .022, f0(.34) + .03, s * .73, .316 + i * .022, f0(.34) + .075, 'gloss', .002, 1))
        # thin lamps swept back into the wing
        g = 'bezel_h' + n; P = [(.36, -2.05), (.54, -2.03), (.70, -1.90), (.775, -1.70), (.735, -1.66), (.64, -1.80), (.48, -1.95), (.37, -1.97)]
        c.add(g, prism([(s * x, z) for x, z in P], 'y', 0, 1, 'under')) if 0 else None
        def drape(P, up, m, sub=5):
            """a flat outline laid on the bodywork"""
            bm = bmesh.new(); Q = path_top(P, .03); vs = [bm.verts.new((x, z, 0)) for x, z in Q]; bm.faces.new(vs); bmesh.ops.triangulate(bm, faces=bm.faces); bmesh.ops.subdivide_edges(bm, edges=[e for e in bm.edges if e.calc_length() > .05], cuts=2, use_grid_fill=True)
            me = bpy.data.meshes.new('d'); bm.to_mesh(me); bm.free(); V = [v.co.copy() for v in me.vertices]; Fs = [tuple(p.vertices) for p in me.polygons]
            o = mesh('drape', [(v.x, b.hood(v.x, v.y) + up, v.y + b.rake(v.y, b.hood(v.x, v.y))) for v in V], Fs, m, None); q = sum(p.normal.z * p.area for p in o.data.polygons); o.data.flip_normals() if q < 0 else None; return shade(o, 60)
        mir = lambda P: [(s * x, z) for x, z in P]
        c.add(g, drape(mir(P), .0015, 'gloss')); O = path_top(mir(P), .03); c.add(g, tube([(x, b.hood(x, z) + .002, z + b.rake(z, b.hood(x, z))) for x, z in O], .006, 'chrome', 6, closed=True))
        for x, z, r in ((.47, -1.995, .032), (.575, -1.93, .032), (.665, -1.835, .028)): y = b.hood(x, z); zz = z + b.rake(z, y); c.add(g, lathe([(r, .0), (r + .005, .008), (r + .009, .0)], 'y', (s * x, y, zz), 'chrome', 20))
        LP = [(.40, -2.035), (.535, -2.015), (.69, -1.89), (.752, -1.72), (.735, -1.69), (.645, -1.82), (.49, -1.965), (.40, -1.985)]; lens(c, 'lens_h' + n, drape(mir(LP), .006, 'lens_h'))
        for i in range(2): tail_round(c, s * (.70 - i * .165), .668, .062, f1(.668) - .032, n, 'alu', i == 1)
        rev(c, s * .335, .668, .075, .05, f1(.66) - .036, n)
        # the big side intakes behind the doors
        for k in range(4):
            z = .46 + k * .085; y0, y1 = .46 - k * .01, .725 + k * .008; x = b.side(z, .6); c.add('shell', prism([(z, y0), (z + .05, y0), (z + .10, y1), (z + .05, y1)], 'x', s * (x - .02), s * (x + .004), 'under', .004)); c.add('shell', prism([(z + .048, y0 - .002), (z + .062, y0 - .002), (z + .112, y1), (z + .098, y1)], 'x', s * (x - .02), s * (x + .018), 'alu', .003, 1))
        c.add('shell', prism([(-1.0, .255), (.95, .255), (.95, .285), (-1.0, .275)], 'x', s * (b.side(0, .33) - .10), s * (b.side(0, .33) + .012), 'carbon', .004)); c.add('shell', text('V12', .05, 'badge', s * (b.side(1.02, .74) + .002), .775, 1.0, 'right' if s > 0 else 'left', .002, BLACKI))
    face(c, .425, f0(.425) + .004, .30, .095); c.add('shell', cyl(.034, 'y', (0, 0, -2.02), b.hood(0, -2.02) - .002, b.hood(0, -2.02) + .005, 'chrome', 28, .002)); c.add('shell', text('M', .05, 'red', 0, b.hood(0, -2.02) + .006, -2.02, 'top', .001, BLACKI))
    for part, z, sg in (('bumper_f', f0(.29), -1), ('bumper_r', f1(.36), 1)):
        if sg < 0: P = [(-.92, -1.72), (-.80, -2.06), (-.45, -2.32), (0, -2.385), (.45, -2.32), (.80, -2.06), (.92, -1.72), (.80, -1.72), (.6, -2.0), (0, -2.12), (-.6, -2.0), (-.80, -1.72)]; c.add(part, prism(P, 'y', .235, .252, 'carbon', .004))
        else: c.add(part, prism([(2.0, .25), (2.32, .30), (2.32, .32), (2.0, .275)], 'x', -.86, .86, 'carbon', .004)); [c.add(part, prism([(1.98, .27), (2.34, .30), (2.36, .19), (2.05, .17)], 'x', x - .006, x + .006, 'carbon')) for x in (-.6, -.36, -.12, .12, .36, .6)]
    c.add('shell', b.slab(-.56, .56, -2.01, -1.43, r=.10, h=.012)); fridge_handle(c, 'handle0', .42, 1, -1.95, -1.50, follow=lambda z: b.hood(.42, z) + .010, r=.009, up=.035, m='alu')
    fridge_handle(c, 'handle1', .60, 1, 1.86, 2.20, follow=lambda z: b.hood(.60, z), r=.009, up=.035, m='alu'); c.add('seam', box(-.70, b.hood(0, 1.86) - .004, 1.853, .70, b.hood(0, 1.86) + .002, 1.862, 'rubber'))
    # the engine, under the glass: two banks of six, chilled
    y = c.floor + .17; c.add('cabin', box(-.30, c.floor, .62, .30, y + .07, 1.42, 'alu', .02)); 
    for s in (-1, 1):
        o = box(-.07, 0, -.40, .07, .10, .40, 'red', .02, 3); rot(o, 'z', s * -.5); move(o, s * .20, y + .08, 1.02); c.add('cabin', o)
        for i in range(6): z = .69 + i * .132; c.add('cabin', tube([(s * .14, y + .15, z), (s * .11, y + .24, z), (s * .02, y + .27, z), (-s * .05, y + .22, z)], .021, 'chrome', 10, res=4)); c.add('cabin', tube([(s * .27, y + .02, z), (s * .36, y - .02, z), (s * .40, y - .10, z + .03)], .017, 'iron', 8, res=3))
    c.add('cabin', box(-.07, y + .20, .64, .07, y + .23, 1.42, 'gloss', .01)); c.add('cabin', text('MONTEFRIGO', .05, 'badge', 0, y + .232, 1.03, 'top', .001, BLACKI)); c.add('cabin', box(-c.wb + .02, c.floor + .02, .50, c.wb - .02, b.top(.5) + .02, .53, 'leather', .01))
    # slats over the glass
    for i in range(6):
        t = .16 + i * .125; z = lerp(1.70, .36, t); q = lerp(b.hood(0, 1.7), 1.045, t); w = lerp(.56, .40, t); c.add('trimx', prism([(z - .035, q + .035), (z + .055, q + .030), (z + .055, q + .022), (z - .03, q + .022)], 'x', -w, w, 'carbon', .003, 1))
    coils(c, b, .22, .585, .745, f1(.665) - .046, rows=5, r=.006); c.add('shell', text('GELATO', .055, 'badge', 0, .795, f1(.79) + .002, 'rear', .002, BLACKI, sx=1.6)); door_handle(c, b, .14, .66, 'alu', .10); door_mirror(c, b.side(-.70, .70) - .10, .745, -.66, 'paint', .19, .085); marker(c, b, -1.84, .42, 'amber', w=.07); marker(c, b, 2.02, .45, 'lensr', w=.07); wiper(c, c.h, -.42, .22)
    c.meta = dict(hood=[-2.02, b.hood(0, -2.02) + .012, -1.42, b.hood(0, -1.42) + .012], deck=b.hood(0, 2.1), roofz=[c.h.zf + .04, c.h.zr - .04]); return c
