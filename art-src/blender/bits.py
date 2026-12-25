from body import *

def lens(car, name, ob):
    """a lamp lens: the game lights these itself, so they go out as their own nodes"""
    car.add(name, ob); return ob
def quadish(cx, cy, w, h, r, z, m, dome=.012, back=False, slant=0, n=6):
    """a pillow-shaped rounded rectangle facing the front (or the back). slant leans it with the bodywork"""
    P = rrect(cx, cy, w, h, r, n); k = len(P); sg = 1 if back else -1; V = []; F = []; R = [(0, 0), (.06, .55), (.2, .85), (.5, .97)]
    for d, q in R:
        for x, y in P: V.append((cx + (x - cx) * (1 - d), cy + (y - cy) * (1 - d), z(y) + sg * dome * q if callable(z) else z + sg * dome * q + slant * (y - cy)))
    V.append((cx, cy, (z(cy) if callable(z) else z) + sg * dome)); L = len(R)
    for s in range(L - 1): F += [(s * k + i, s * k + (i + 1) % k, (s + 1) * k + (i + 1) % k, (s + 1) * k + i) for i in range(k)]
    F += [((L - 1) * k + i, (L - 1) * k + (i + 1) % k, L * k) for i in range(k)]
    o = mesh('lens', V, F, m, None); s = sum((-f.normal.y) * f.area for f in o.data.polygons)
    if s * sg < 0: o.data.flip_normals()
    return shade(o, 60)
def rim_frame(cx, cy, w, h, r, z, m, t=.012, d=.014, back=False, n=6):
    """a raised surround"""
    P = rrect(cx, cy, w, h, r, n); f = z if callable(z) else (lambda y: z); sg = 1 if back else -1
    return tube([(x, y, f(y) + sg * d * .2) for x, y in P], t / 2, m, 8, closed=True, flat=max(1, d / t))
def recess(cx, cy, w, h, r, z0, z1, m='under', n=6): return prism(rrect(cx, cy, w, h, r, n), 'z', z0, z1, m)

def lamp_round(car, x, y, r, z, side, chrome=True, ring=.014, bulb=True):
    P = 'bezel_h' + side; m = 'chrome' if chrome else 'gloss'
    car.add(P, lathe([(r + ring, .012), (r + ring, -.004), (r + ring * .55, -.016), (r + .001, -.012), (r - .004, .004)], 'z', (x, y, z), m, 36))
    car.add(P, lathe([(r - .002, 0), (r * .86, .035), (r * .5, .066), (r * .16, .074), (0, .075)], 'z', (x, y, z), 'chrome', 32))
    if bulb: car.add(P, lathe([(0, -.0), (.013, .008), (.015, .03), (.011, .06)], 'z', (x, y, z + .012), 'lensc', 14))
    lens(car, 'lens_h' + side, lathe([(0, -.022), (r * .35, -.02), (r * .7, -.013), (r * .93, -.004), (r, .004)], 'z', (x, y, z), 'lens_h', 32))
def lamp_rect(car, x, y, w, h, z, side, r=.02, m='gloss', cells=2, dome=.012):
    P = 'bezel_h' + side; f = z if callable(z) else (lambda q: z)
    car.add(P, rim_frame(x, y, w + .012, h + .012, r + .006, f, m, .014, .016))
    for i in range(cells):       # reflector bowls behind the glass
        cx = x - w / 2 + w * (i + .5) / cells; rr = min(w / cells, h) * .44
        car.add(P, lathe([(rr, .012), (rr * .8, .035), (rr * .4, .055), (0, .06)], 'z', (cx, y, f(y)), 'chrome', 20)); car.add(P, lathe([(0, .012), (.011, .02), (.011, .05)], 'z', (cx, y, f(y)), 'lensc', 10))
    lens(car, 'lens_h' + side, quadish(x, y, w, h, r, f, 'lens_h', dome))
def tail_rect(car, x, y, w, h, z, side, r=.015, m='trim', dome=.012, ribs=0):
    P = 'bezel_t' + side; f = z if callable(z) else (lambda q: z)
    car.add(P, rim_frame(x, y, w + .012, h + .012, r + .006, f, m, .013, .014, True)); lens(car, 'lens_t' + side, quadish(x, y, w, h, r, f, 'lens_t', dome, True))
    for i in range(ribs): yy = y - h / 2 + h * (i + 1) / (ribs + 1); car.add(P, box(x - w / 2 + .006, yy - .002, f(yy) + dome * .9, x + w / 2 - .006, yy + .002, f(yy) + dome * 1.5, m))
def tail_round(car, x, y, r, z, side, m='chrome', inner=True):
    P = 'bezel_t' + side
    car.add(P, lathe([(r + .012, -.012), (r + .012, .006), (r + .006, .016), (r - .002, .01), (r - .004, -.004)], 'z', (x, y, z), m, 32))
    lens(car, 'lens_t' + side, lathe([(r * .42 if inner else 0, .018), (r * .6, .018), (r * .9, .009), (r, -.002)], 'z', (x, y, z), 'lens_t', 32))
    if inner: car.add(P, lathe([(r * .42, .02), (r * .36, .016), (0, .014)], 'z', (x, y, z), 'chrome', 24))
def rev(car, x, y, w, h, z, side): lens(car, 'rev_' + side, quadish(x, y, w, h, .008, z, 'lensc', .006, True))
def signal(car, x, y, w, h, z, part, back=False, r=.008): car.add(part, quadish(x, y, w, h, r, z, 'amber', .007, back)); car.add(part, rim_frame(x, y, w + .006, h + .006, r + .003, z, 'trim', .007, .008, back))
def marker(car, b, z, y, m, s=1, w=.06, h=.02):
    """a side marker lamp"""
    x = b.side(z, y)
    for sg in (1, -1): car.add('shell', box(sg * (x - .008), y - h / 2, z - w / 2, sg * (x + .006), y + h / 2, z + w / 2, m, .004))
def face(car, y, z, w=.42, h=.21, m='gloss', pad=.03):
    """the fridge's face: a black glass panel. the screen itself is drawn by the game on the node called face"""
    car.add('shell', prism(rrect(0, y, w + pad, h + pad, .022), 'z', z + .03, z - .006, m, .004)); car.add('shell', rim_frame(0, y, w + pad, h + pad, .022, z - .006, 'chrome', .006, .006))
    V = [(-w / 2, y - h / 2, z - .0085), (w / 2, y - h / 2, z - .0085), (w / 2, y + h / 2, z - .0085), (-w / 2, y + h / 2, z - .0085)]; car.add('face', mesh('face', V, [(0, 1, 2, 3)], 'led'))
def fridge_handle(car, part, x, y, z0, z1, m='chrome', r=.013, up=.055, follow=None, flat=1.5):
    """the long bar you'd open it with"""
    f = follow or (lambda z: y); k = 9; Z = [lerp(z0, z1, i / k) for i in range(k + 1)]
    car.add(part, tube([(x, f(z) + up, z) for z in Z], r, m, 10, flat=flat)); 
    for z in (z0 + .05, z1 - .05): car.add(part, box(x - .014, f(z) - .004, z - .022, x + .014, f(z) + up, z + .022, m, .006)); car.add(part, cyl(.02, 'y', (x, f(z), z), -.002, .006, m, 16, .002))
    for z in (z0, z1): car.add(part, lathe([(0, -.012), (r, -.008), (r * 1.15, 0), (r, .008), (0, .012)], 'z', (x, f(z) + up, z), 'trim', 12))
def door_handle(car, b, z, y, m='chrome', w=.15):
    x = b.side(z, y)
    for s in (1, -1):
        car.add('shell', box(s * (x - .01), y - .018, z - w / 2 - .008, s * (x + .002), y + .018, z + w / 2 + .008, 'trim', .004)); car.add('shell', tube([(s * (x + .004), y, z - w / 2), (s * (x + .024), y, z - w / 2 + .025), (s * (x + .026), y, z + w / 2 - .025), (s * (x + .004), y, z + w / 2)], .0085, m, 8, res=3, flat=1.2))
def door_mirror(car, x, y, z, m='paint', w=.17, h=.105, style='box'):
    for s in (1, -1):
        if style == 'round': car.add('trimx', lathe([(0, -.05), (.035, -.044), (.054, -.02), (.058, 0), (.054, .004)], 'z', (s * (x + .1), y + .05, z), m, 24)); car.add('trimx', cyl(.05, 'z', (s * (x + .1), y + .05, z), .002, .005, 'chrome', 24)); car.add('trimx', tube([(s * (x - .02), y - .03, z), (s * (x + .05), y, z), (s * (x + .09), y + .035, z - .02)], .008, 'chrome', 8, res=3))
        else:
            c = box(s * (x + .035), y, z - .045, s * (x + .035 + w), y + h, z + .03, m, .026, 3); car.add('trimx', c); car.add('trimx', prism(rrect(s * (x + .035 + w / 2), y + h / 2, w - .026, h - .026, .018), 'z', z + .028, z + .033, 'chrome'))
            car.add('trimx', box(s * (x - .015), y + .005, z - .025, s * (x + .05), y + .035, z + .015, 'trim', .008))
def wiper(car, h, x0, x1, dirn=1):
    """lies along the foot of the windscreen"""
    def pt(x, t): q = x / (h.wb - h.S.get('corner', .06)); z = lerp(h.zc, h.zf, t) + h.bow * q * q; lo = h.b.hood(x, z) - .012; return (x, lo + (h.YT - h.crown - h.S.get('redge', .03) - lo) * t + .008, z - .010)
    a, b = pt(x0, .05), pt(x1, .16); car.add('trimx', tube([a, pt(lerp(x0, x1, .5), .09), b], .0045, 'trim', 6, res=3)); car.add('trimx', cyl(.012, 'y', a, -.012, .012, 'trim', 10))
    c, d = pt(lerp(x0, x1, .35), .10), pt(x1 + (x1 - x0) * .22, .20); car.add('trimx', tube([c, d], .0035, 'rubber', 5))
def coils(car, b, x, y0, y1, zf, m='coil', rows=7, r=.008):
    """the condenser: one long pipe folded back and forth, with wire fins across it"""
    P = []; zz = zf + .022
    for i in range(rows):
        y = lerp(y0 + .02, y1 - .02, i / (rows - 1)); s = 1 if i % 2 == 0 else -1; P += [(-s * (x - .03), y, zz), (s * (x - .03), y, zz)]
        if i < rows - 1: P.append((s * (x - .008), y + (y1 - y0 - .04) / (rows - 1) / 2, zz))
    car.add('coils', tube(P, r, m, 8))
    n = int(x * 2 / .034)
    for i in range(n + 1): xx = -x + .02 + (2 * x - .04) * i / n; car.add('coils', tube([(xx, y0, zz + .011), (xx, y1, zz + .011)], .0022, 'chrome', 4))
    for s in (1, -1): car.add('coils', box(s * (x - .004), y0 - .012, zz - .02, s * (x + .012), y1 + .012, zz + .012, 'trim', .003))
    for y in (y0 - .004, y1 + .004): car.add('coils', box(-x, y - .006, zz - .018, x, y + .006, zz + .010, 'trim', .002))
def tip(car, i, x, y, z, r=.045, L=.17, m='chrome', oval=1):
    o = lathe([(r * .82, 0), (r * .9, L - .01), (r * .96, L), (r, L - .004), (r, L - .03), (r * .86, L - .1), (r * .8, 0)], 'z', (0, 0, 0), m, 28)
    inn = lathe([(r * .8, L - .02), (r * .74, L - .09), (0, L - .1)], 'z', (0, 0, 0), 'under', 20)
    for q in (o, inn): q.data.transform(Matrix.Diagonal((oval, 1, 1, 1))); move(q, x, y, z); car.add('tip%d' % i, q)
def flap(car, x, y0, y1, z, w=.17, m='rubber', tx=None):
    for s, p in ((-1, 'flap_l'), (1, 'flap_r')):
        car.add(p, box(s * x - w / 2, y0, z - .005, s * x + w / 2, y1, z + .005, m, .003, 1)); car.add(p, box(s * x - w / 2, y1 - .02, z - .009, s * x + w / 2, y1, z + .009, 'alu', .002, 1))
        if tx: car.add(p, text(tx, .035, 'badge', s * x, lerp(y0, y1, .35), z + .006, 'rear', .001))
def gasket(car, b, y, m='rubber', r=.011):
    """the magnetic door seal: the line all the way round it where the door meets the box. it follows the nose down"""
    def Y(z): return min(y, b.top(z) - b.S.get('crown', .03) - min(b.S.get('rs', .08), (b.top(z) - b.bot(z)) * .45) * .45)
    g0, g1 = b.S.get('gs', (0, 0)); Z = [lerp(b.z0 + g0, b.z1 - g1, (1 - math.cos(pi * i / 90)) / 2) for i in range(91)]
    for s, p in ((-1, 'gasket_l'), (1, 'gasket_r')): car.add(p, tube([(s * (b.side(z, Y(z)) + .001), Y(z), z + b.rake(z, Y(z))) for z in Z], r, m, 8, flat=1.1))
    for z, p in ((b.z0, 'gasket_n'), (b.z1, 'gasket_t')): q = Y(z); w = b.side(z, q); zz = z + b.rake(z, q); [car.add(p, tube([(lerp(a, d, k / 4), q, zz) for k in range(5)], r, m, 8, flat=1.1)) for a, d in b.S.get('gn' if p == 'gasket_n' else 'gt', [(-w, w)])]

def seat(car, x, z, y, s=1.0, m='leather', m2='fabric', race=False, lean=.35):
    out = []
    def cushion(w, h, l, bv): return box(-w / 2, 0, -l / 2, w / 2, h, l / 2, m, bv, 3)
    base = cushion(.44, .11, .48, .035); move(base, 0, .02, 0); out.append(base)
    for q in (-1, 1): b = box(q * .17, .03, -.24, q * .245, .165, .2, m, .03, 3); out.append(b)
    inlay = box(-.15, .128, -.2, .15, .136, .16, m2, .003, 1); out.append(inlay); ribs = [box(-.15, .134, -.19 + i * .06, .15, .142, -.19 + i * .06 + .045, m2, .006, 2) for i in range(6)]; out += ribs
    bk = [box(-.23, 0, 0, .23, .60 if not race else .74, .11, m, .04, 3, (.86, 1))] + [box(q * .16, .08, -.055, q * .245, .5, .06, m, .03, 3, (.9, 1)) for q in (-1, 1)] + [box(-.145, .1 + i * .068, -.014, .145, .1 + i * .068 + .055, .02, m2, .008, 2) for i in range(6)]
    if race: bk += [box(-.13, .60, -.012, .13, .72, .02, m2, .02, 3), box(-.10, .55, -.03, -.04, .575, .12, 'under', .004), box(.04, .55, -.03, .10, .575, .12, 'under', .004)] + [box(q * .2, .56, -.05, q * .25, .7, .06, m, .02, 3) for q in (-1, 1)]
    else: bk += [box(-.13, .66, .005, .13, .80, .09, m, .035, 3)] + [cyl(.007, 'y', (q * .06, 0, .05), .58, .69, 'chrome', 8) for q in (-1, 1)]
    for o in bk: rot(o, 'x', lean); move(o, 0, .06, .19)
    out += bk; out += [box(q * .19 - .015, -.05, -.22, q * .19 + .015, .025, .22, 'iron', .004) for q in (-1, 1)]
    j = join(out); j.data.transform(Matrix.Scale(s, 4)); move(j, x, y, z); car.add('cabin', j); return j
def steering(car, x, y, z, r=.17, tilt=.42, m='leather', spokes=3, dish=.03):
    out = [lathe([(r + math.cos(a) * .013, math.sin(a) * .013) for a in [2 * pi * i / 10 for i in range(10)]], 'z', (0, 0, 0), m, 36, closed=True), lathe([(0, .0), (.035, .002), (.042, .012), (.03, .04), (.0, .045)][::-1], 'z', (0, 0, -dish - .02), 'gloss', 24)]
    A = {3: (pi, 0, -pi / 2), 4: (pi * .9, pi * .1, -pi * .3, -pi * .7), 2: (pi, 0)}[spokes]
    for a in A: o = tube([(math.cos(a) * .035, math.sin(a) * .035, -dish), (math.cos(a) * r * .97, math.sin(a) * r * .97, 0)], .011, 'alu', 8, flat=.5); out.append(o)
    out.append(cyl(.022, 'z', (0, 0, 0), -.42, -dish, 'trim', 14)); out += [tube([(q * .03, .012, -.07), (q * .13, .03, -.062)], .006, 'trim', 6) for q in (-1, 1)]
    j = join(out); rot(j, 'x', -tilt); move(j, x, y, z); car.add('wheelx', j)
def dash(car, x0, x1, y, z, d=.30, h=.20, m='trim', col='led', driver=-1, w=None, vents=4, big=False):
    """profile along x: a padded top, a lip, the face leaning back"""
    P = [(z - d, y + .0), (z - d * .5, y + .018), (z - .05, y + .012), (z, y - .012), (z - .012, y - .045), (z - .05, y - h), (z - d, y - h)]; car.add('cabin', prism(P, 'x', x0, x1, m, .012, 3))
    xd = driver * (x1 - x0) * .25
    # the binnacle, two dials and two little ones
    car.add('cabin', prism([(z - .16, y), (z - .13, y + .05), (z + .0, y + .058), (z + .015, y + .045), (z + .0, y - .02)], 'x', xd - .15, xd + .15, m, .01, 3))
    for dx, r in ((-.068, .042), (.03, .042), (.098, .022), (-.13, .018)):
        c = (xd + dx, y + .012, z + .004); car.add('cabin', lathe([(r, .0), (r + .004, .006), (r + .006, 0)], 'z', c, 'chrome', 24)); car.add('cabin', cyl(r, 'z', c, -.004, .001, 'dial', 24)); a = -.7 if dx < 0 else .5; car.add('cabin', tube([c, (c[0] + math.sin(a) * r * .8, c[1] + math.cos(a) * r * .8, c[2] + .003)], .0014, 'red', 4))
        for i in range(9): q = -2.2 + 4.4 * i / 8; car.add('cabin', box(c[0] + math.sin(q) * r * .86 - .0012, c[1] + math.cos(q) * r * .86 - .0012, c[2] + .001, c[0] + math.sin(q) * r * .86 + .0012, c[1] + math.cos(q) * r * .86 + .0012, c[2] + .002, col))
    # the middle: radio, thermostat, vents
    car.add('cabin', box(-.10, y - h + .02, z - .06, .10, y - .035, z + .004, 'gloss', .006)); car.add('cabin', box(-.075, y - .085, z + .003, .075, y - .06, z + .006, col, .001))
    for i in range(3): car.add('cabin', cyl(.014, 'z', (-.055 + .055 * i, y - .13, z + .002), 0, .016, 'alu', 16, .002))
    for i in range(vents):
        vx = lerp(x0 + .07, x1 - .07, i / max(1, vents - 1))
        if abs(vx - xd) < .16: continue
        car.add('cabin', box(vx - .05, y - .065, z - .02, vx + .05, y - .03, z - .004, 'under', .004)); [car.add('cabin', box(vx - .046, y - .06 + k * .009, z - .008, vx + .046, y - .057 + k * .009, z + .001, 'trim')) for k in range(3)]
def pedals(car, x, y, z):
    for i, (dx, w) in enumerate(((-.11, .05), (-.02, .06), (.07, .035))): car.add('cabin', box(x + dx - w / 2, y + .09, z - .01, x + dx + w / 2, y + .16, z + .004, 'alu', .004)); car.add('cabin', tube([(x + dx, y + .12, z - .01), (x + dx, y + .3, z - .08)], .007, 'iron', 6))
def console(car, y, z0, z1, m='trim', shifter='ball', w=.13):
    car.add('cabin', box(-w, y, z0, w, y + .14, z1, m, .02, 3, (.8, 1))); zc = lerp(z0, z1, .35)
    car.add('cabin', lathe([(.05, 0), (.03, .03), (.012, .06)], 'y', (0, y + .14, zc), 'leather', 14)); car.add('cabin', tube([(0, y + .16, zc), (0, y + .28, zc + .03)], .007, 'chrome', 8)); car.add('cabin', lathe([(0, .028), (.018, .02), (.024, 0), (.016, -.02), (0, -.024)], 'y', (0, y + .295, zc + .032), 'milk' if shifter == 'milk' else 'gloss', 16))
    car.add('cabin', tube([(.05, y + .15, z1 - .08), (.05, y + .2, z1 - .24)], .011, 'trim', 8)); car.add('cabin', cyl(.013, 'y', (.05, y + .2, z1 - .24), -.004, .01, 'chrome', 10))
def bottle(car, x, y, z, m='bottle', r=.036, h=.30, lay=None, part='cabin'):
    o = lathe([(0, 0), (r, .003), (r, h * .56), (r * .75, h * .68), (r * .33, h * .78), (r * .33, h * .95), (r * .4, h * .955), (r * .4, h), (0, h)], 'y', (0, 0, 0), m, 16); l = lathe([(r + .0006, h * .16), (r + .0006, h * .44)], 'y', (0, 0, 0), 'milk', 16); f = lathe([(r * .42, h * .84), (r * .42, h * 1.002), (0, h * 1.004)], 'y', (0, 0, 0), 'red', 12)
    j = join([o, l, f])
    if lay == 'z': rot(j, 'x', pi / 2)
    move(j, x, y, z); car.add(part, j)
def carton(car, x, y, z, s=1): car.add('cabin', box(x - .045 * s, y, z - .045 * s, x + .045 * s, y + .19 * s, z + .045 * s, 'milk', .004)); car.add('cabin', prism([(x - .045 * s, y + .19 * s), (x + .045 * s, y + .19 * s), (x + .004, y + .24 * s), (x - .004, y + .24 * s)], 'z', z - .045 * s, z + .045 * s, 'milk')); car.add('cabin', box(x - .046 * s, y + .06 * s, z - .046 * s, x + .046 * s, y + .12 * s, z + .046 * s, 'blue'))
def rack(car, x0, x1, y, z0, z1, m='chrome', n=9):
    """a wire shelf out of the fridge"""
    car.add('cabin', tube([(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], .005, m, 6, closed=True)); [car.add('cabin', tube([(lerp(x0, x1, (i + 1) / (n + 1)), y, z0), (lerp(x0, x1, (i + 1) / (n + 1)), y, z1)], .0028, m, 5)) for i in range(n)]
def bulb(car, x, y, z): car.add('cabin', box(x - .05, y, z - .03, x + .05, y + .014, z + .03, 'enamel', .004)); car.add('bulb', box(x - .036, y - .006, z - .02, x + .036, y + .001, z + .02, 'led', .003))
def under(car, b, S, pipes=(0,), muf=True, rwd=True):
    """what you see when it's upside down: floor, exhaust, arms, diff, sump"""
    y = b.y0; P = 'under'; W = b.HW - .20
    zf, rf = b.wz[0]; zr, rr = b.wz[1]
    car.add(P, box(-W, y - .012, zf + rf + .08, W, y + .006, zr - rr - .08, 'under', .004)); [car.add(P, box(sx * W * .55 - .03, y - .03, zf + rf + .1, sx * W * .55 + .03, y - .01, zr - rr - .1, 'under', .006)) for sx in (-1, 1)]
    car.add(P, box(-.22, y - .035, zf - .2, .22, y + .03, zf + .22, 'iron', .02)); car.add(P, box(-W * .8, y - .02, b.z0 + .16, W * .8, y + .0, zf - rf - .05, 'under', .004))
    if rwd: car.add(P, tube([(0, y - .0, zf + .25), (0, y + .02, zr - .12)], .032, 'iron', 10)); car.add(P, lathe([(0, -.12), (.06, -.11), (.11, -.03), (.11, .04), (.05, .12), (0, .13)], 'x', (0, rr - .02, zr), 'iron', 16))
    for wz, r in b.wz:
        for s in (1, -1):
            xo = b.HW - .24; car.add(P, tube([(s * .24, y + .0, wz - .12), (s * xo, r - .07, wz), (s * .24, y + .0, wz + .12)], .014, 'iron', 6)); car.add(P, tube([(s * .15, r, wz), (s * xo, r, wz)], .016, 'iron', 8))
            sx = b.HW - .33; car.add(P, tube([(s * sx, r + .16 + .012 * 0, wz + .0), (s * sx, r - .06, wz)], .014, 'alu', 8)); car.add(P, tube([(s * (sx + math.cos(a) * .042), r - .01 + a * .0052, wz + math.sin(a) * .042) for a in np.linspace(0, 10 * pi, 60)], .0065, 'red' if S.get('sport') else 'iron', 5))
    for px in pipes:
        z1 = b.z1; car.add(P, tube([(px * .3, y - .0, zf + .3), (px * .6, y - .018, 0), (px * .8, y - .012, zr - rr - .15)] + ([(px * .8, y + .06, zr)] if 1 else []) + [(px, S['tips'][0][1] if S.get('tips') else y + .03, z1 - .32), (px, S['tips'][0][1] if S.get('tips') else y + .03, z1 + .0)], .024, 'iron', 8, res=3))
        if muf: car.add(P, lathe([(0, -.16), (.05, -.158), (.066, -.14), (.066, .14), (.05, .158), (0, .16)], 'z', (px, (S['tips'][0][1] if S.get('tips') else y + .03) + .0, z1 - .26), 'alu', 18))
