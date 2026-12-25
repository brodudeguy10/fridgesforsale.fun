"""kit.py - the parts bin. everything is written in the game's axes: x right, y up, z back (the nose is -z), metres.
Blender gets (x, -z, y) and the glTF exporter turns that back into the same numbers."""
import bpy, bmesh, math, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
pi = math.pi

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
MATS = {}
PREVIEW = dict(paint=((.35,.4,.42,1),.0,.28), trim=((.02,.02,.022,1),0,.55), chrome=((.75,.77,.8,1),1,.08), rubber=((.015,.015,.016,1),0,.8), glass=((.05,.07,.08,1),0,.03),
    coil=((.03,.03,.03,1),.3,.4), gloss=((.01,.01,.012,1),0,.08), alu=((.5,.51,.53,1),1,.35), leather=((.09,.045,.03,1),0,.5), fabric=((.05,.05,.06,1),0,.95), enamel=((.75,.76,.74,1),0,.35),
    red=((.5,.02,.02,1),0,.3), amber=((.9,.35,.03,1),0,.15), lensr=((.5,.01,.015,1),0,.1), lensc=((.7,.72,.75,1),0,.05), led=((.6,.9,1,1),0,.3), wood=((.2,.09,.04,1),0,.35), bottle=((.02,.06,.025,1),0,.08),
    under=((.03,.03,.032,1),.2,.7), badge=((.8,.8,.82,1),1,.15), iron=((.12,.11,.1,1),.8,.6), caliper=((.55,.03,.02,1),0,.3), lens_h=((1,.95,.85,1),0,.1), lens_t=((.6,.02,.02,1),0,.1), milk=((.85,.85,.82,1),0,.4), blue=((.05,.18,.5,1),0,.4), brass=((.75,.52,.18,1),1,.28), carbon=((.02,.02,.022,1),0,.2), rim=((.6,.61,.63,1),1,.25), white=((.8,.8,.78,1),0,.3), sidewall=((.35,.35,.35,1),0,.7), dial=((.01,.012,.014,1),0,.4))
def mat(n):
    if n in MATS and MATS[n].name in bpy.data.materials: return MATS[n]
    m = bpy.data.materials.new(n); c, me, ro = PREVIEW.get(n, ((.5,.5,.5,1),0,.5)); m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    if b: b.inputs['Base Color'].default_value = c; b.inputs['Metallic'].default_value = me; b.inputs['Roughness'].default_value = ro
    MATS[n] = m; return m
def B(p): return (p[0], -p[2], p[1])

class Car:
    """collects objects by part name. a part is one node in the .glb, with a child mesh per material"""
    def __init__(s, name): s.name = name; s.parts = {}
    def add(s, part, ob):
        for o in (ob if isinstance(ob, (list, tuple)) else [ob]):
            if o is not None: s.parts.setdefault(part, []).append(o)
        return ob

def mesh(name, V, F, m, smooth=35):
    me = bpy.data.meshes.new(name); me.from_pydata([B(v) for v in V], [], [list(f) for f in F]); me.validate()
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(mat(m))
    fixn(o)
    if smooth is not None: shade(o, smooth)
    return o
def fixn(o):
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
def flip(o):
    o.data.flip_normals(); return o
def shade(o, ang=35):
    for p in o.data.polygons: p.use_smooth = True
    o.data.set_sharp_from_angle(angle=math.radians(ang)); return o
def bake_xf(o):
    o.data.transform(o.matrix_world); o.matrix_world = Matrix.Identity(4); return o
def dup(o, name=None):
    c = o.copy(); c.data = o.data.copy(); bpy.context.collection.objects.link(c); return c
def mirror(o):
    c = dup(o); c.data.transform(Matrix.Scale(-1, 4, (1, 0, 0))); c.data.flip_normals(); return c
def both(o): return [o, mirror(o)]
def move(o, x=0, y=0, z=0): o.data.transform(Matrix.Translation(B((x, y, z)))); return o
def rot(o, ax, a, c=(0, 0, 0)):
    """turn about a game axis through the point c"""
    v = {'x': (1, 0, 0), 'y': (0, 0, 1), 'z': (0, -1, 0)}[ax]; C = Vector(B(c))
    o.data.transform(Matrix.Translation(C) @ Matrix.Rotation(a, 4, v) @ Matrix.Translation(-C)); return o
def modapply(o, md):
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    with bpy.context.temp_override(object=o, active_object=o, selected_objects=[o]): bpy.ops.object.modifier_apply(modifier=md.name)
def bevel(o, w=.01, seg=2, ang=35, smooth=35):
    md = o.modifiers.new('b', 'BEVEL'); md.width = w; md.segments = seg; md.limit_method = 'ANGLE'; md.angle_limit = math.radians(ang); md.harden_normals = False; md.use_clamp_overlap = True
    modapply(o, md); return shade(o, smooth)
def join(obs, name=None):
    obs = [o for o in obs if o]; a = obs[0]
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = a
    if len(obs) > 1: bpy.ops.object.join()
    if name: a.name = name
    return a
def cut(o, cutters, keep_mat=True, smooth=30, solver='EXACT'):
    """take the cutters out of o. faces made by the cut get the cutter's material. shading normals of the original skin are kept"""
    ref = dup(o)
    c = join(cutters)
    md = o.modifiers.new('c', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = c; md.solver = solver
    try: md.material_mode = 'TRANSFER'
    except Exception: pass
    if solver == 'EXACT':
        try: md.use_self = True
        except Exception: pass
    modapply(o, md); shade(o, smooth)
    dt = o.modifiers.new('n', 'DATA_TRANSFER'); dt.object = ref; dt.use_loop_data = True; dt.data_types_loops = {'CUSTOM_NORMAL'}; dt.loop_mapping = 'POLYINTERP_NEAREST'; dt.use_max_distance = True; dt.max_distance = .0009
    modapply(o, dt)
    for x in (ref, c): bpy.data.objects.remove(x, do_unlink=True)
    return o

# ---------------------------------------------------------------- simple solids
def box(x0, y0, z0, x1, y1, z1, m, bv=.0, seg=2, taper=None):
    x0, x1 = min(x0, x1), max(x0, x1); y0, y1 = min(y0, y1), max(y0, y1); z0, z1 = min(z0, z1), max(z0, z1)
    V = [(x, y, z) for x in (x0, x1) for y in (y0, y1) for z in (z0, z1)]
    if taper:   # shrink the top about its middle: (tx, tz)
        cx, cz = (x0 + x1) / 2, (z0 + z1) / 2; V = [((cx + (x - cx) * taper[0]) if y == y1 else x, y, (cz + (z - cz) * taper[1]) if y == y1 else z) for x, y, z in V]
    F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    o = mesh('box', V, F, m, None)
    return bevel(o, bv, seg) if bv else shade(o, 30)
def prism(pts, ax, a, b, m, bv=0, seg=2, smooth=30):
    """extrude an outline. ax 'x': pts are (z, y). ax 'z': (x, y). ax 'y': (x, z)"""
    f = {'x': lambda p, t: (t, p[1], p[0]), 'z': lambda p, t: (p[0], p[1], t), 'y': lambda p, t: (p[0], t, p[1])}[ax]
    n = len(pts); V = [f(p, a) for p in pts] + [f(p, b) for p in pts]
    F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    o = mesh('prism', V, F, m, None)
    return bevel(o, bv, seg, smooth=smooth) if bv else shade(o, smooth)
def ax_pt(ax, c, r, a, t):
    ca, sa = math.cos(a) * r, math.sin(a) * r
    return {'x': (c[0] + t, c[1] + ca, c[2] + sa), 'y': (c[0] + ca, c[1] + t, c[2] + sa), 'z': (c[0] + ca, c[1] + sa, c[2] + t)}[ax]
def lathe(prof, ax, c, m, n=32, closed=False, smooth=30, a0=0, a1=2 * pi):
    """spin a profile [(radius, along)] round an axis through c"""
    full = abs(a1 - a0 - 2 * pi) < 1e-6; k = n if full else n + 1; V = []; F = []
    for i in range(k):
        a = a0 + (a1 - a0) * i / n; V += [ax_pt(ax, c, max(r, 1e-5), a, t) for r, t in prof]
    q = len(prof); segs = q if closed else q - 1
    for i in range(n):
        j = (i + 1) % k
        for s in range(segs): t = (s + 1) % q; F.append((i * q + s, j * q + s, j * q + t, i * q + t))
    o = mesh('lathe', V, F, m, None)
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=2e-5); bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free()
    return shade(o, smooth)
def cyl(r, ax, c, a, b, m, n=24, bv=0, r2=None):
    r2 = r if r2 is None else r2
    p = [(0, a), (r, a), (r2, b), (0, b)]
    if bv: p = [(0, a), (r - bv, a), (r, a + bv * (1 if b > a else -1)), (r2, b - bv * (1 if b > a else -1)), (r2 - bv, b), (0, b)]
    return lathe(p, ax, c, m, n)
def tube(pts, r, m, n=10, closed=False, res=1, caps=True, flat=None):
    """a round bar along a path, with smooth corners if res > 1"""
    P = [np.array(p, float) for p in pts]
    if res > 1:
        Q = []; k = len(P)
        for i in range(k if closed else k - 1):
            p0, p1, p2, p3 = P[(i - 1) % k] if closed or i else P[0], P[i], P[(i + 1) % k], P[(i + 2) % k] if closed or i + 2 < k else P[-1]
            for j in range(res):
                t = j / res; Q.append(.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
        if not closed: Q.append(P[-1])
        P = Q
    k = len(P); V = []; F = []; up = None
    for i in range(k):
        a, b = P[(i - 1) % k] if closed or i else P[0], P[(i + 1) % k] if closed or i < k - 1 else P[-1]
        d = b - a; d = d / (np.linalg.norm(d) or 1)
        if up is None: up = np.array([0, 1, 0]) if abs(d[1]) < .9 else np.array([1, 0, 0])
        s = np.cross(d, up); s /= np.linalg.norm(s) or 1; up = np.cross(s, d)
        rr = r[i] if isinstance(r, (list, tuple)) else r; fy = flat or 1
        V += [tuple(P[i] + s * math.cos(2 * pi * j / n) * rr + up * math.sin(2 * pi * j / n) * rr * fy) for j in range(n)]
    for i in range(k if closed else k - 1):
        q = (i + 1) % k; F += [(i * n + j, i * n + (j + 1) % n, q * n + (j + 1) % n, q * n + j) for j in range(n)]
    if caps and not closed: F += [tuple(range(n)), tuple(range((k - 1) * n, k * n))]
    return mesh('tube', V, F, m, 40)
def rrect(cx, cy, w, h, r, n=5):
    """a rounded rectangle outline, corner by corner"""
    r = min(r, w / 2 - 1e-4, h / 2 - 1e-4); P = []
    for k, (sx, sy) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for i in range(n + 1): a = k * pi / 2 + pi / 2 * i / n; P.append((cx + sx * (w / 2 - r) + math.cos(a) * r, cy + sy * (h / 2 - r) + math.sin(a) * r))
    return P
def grid(fn, nu, nv, m, smooth=40, thick=0):
    V = [fn(i / nu, j / nv) for i in range(nu + 1) for j in range(nv + 1)]
    F = [(i * (nv + 1) + j, (i + 1) * (nv + 1) + j, (i + 1) * (nv + 1) + j + 1, i * (nv + 1) + j + 1) for i in range(nu) for j in range(nv)]
    o = mesh('grid', V, F, m, None)
    if thick:
        md = o.modifiers.new('s', 'SOLIDIFY'); md.thickness = abs(thick); md.offset = -1 if thick > 0 else 1; modapply(o, md)
    return shade(o, smooth)
def text(s, size, m, x, y, z, face='front', depth=.004, font=None, align='CENTER', sx=1, bv=0):
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = s; cu.size = size; cu.extrude = depth; cu.align_x = align; cu.align_y = 'CENTER'; cu.resolution_u = 3; cu.bevel_depth = bv; cu.bevel_resolution = 1
    if font: cu.font = bpy.data.fonts.load(font, check_existing=True)
    o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o)
    me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o, do_unlink=True)
    n = bpy.data.objects.new('text', me); bpy.context.collection.objects.link(n); me.materials.clear(); me.materials.append(mat(m))
    R = {'front': Matrix(((-1, 0, 0), (0, 0, 1), (0, 1, 0))), 'rear': Matrix(((1, 0, 0), (0, 0, -1), (0, 1, 0))), 'right': Matrix(((0, 0, 1), (1, 0, 0), (0, 1, 0))), 'left': Matrix(((0, 0, -1), (-1, 0, 0), (0, 1, 0))), 'top': Matrix(((1, 0, 0), (0, 1, 0), (0, 0, 1)))}[face]
    me.transform(Matrix.Scale(sx, 4, (1, 0, 0))); me.transform(R.to_4x4()); me.transform(Matrix.Translation(B((x, y, z))))
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(me); bm.free()
    return shade(n, 30)

# ---------------------------------------------------------------- curves
def lerp(a, b, t): return a + (b - a) * t
def ss(a, b, x): t = min(1, max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def pchip(pts):
    """a smooth curve through (x, y) points that never overshoots"""
    X = np.array([p[0] for p in pts], float); Y = np.array([p[1] for p in pts], float); h = np.diff(X); d = np.diff(Y) / h; n = len(X); M = np.zeros(n)
    if n > 2:
        for i in range(1, n - 1): M[i] = 0 if d[i - 1] * d[i] <= 0 else 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i])
    M[0], M[-1] = d[0], d[-1]
    def f(x):
        x = min(max(x, X[0]), X[-1]); i = min(n - 2, int(np.searchsorted(X, x, 'right')) - 1); i = max(0, i); t = (x - X[i]) / h[i]
        return (1 + 2 * t) * (1 - t) ** 2 * Y[i] + t * (1 - t) ** 2 * h[i] * M[i] + t * t * (3 - 2 * t) * Y[i + 1] + t * t * (t - 1) * h[i] * M[i + 1]
    return f
