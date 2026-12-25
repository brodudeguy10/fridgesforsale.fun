"""export.py - bakes the ambient occlusion in Cycles, cuts the lighter copies, writes the .blend and the .glb"""
import sys, time, json, subprocess, os; sys.path.insert(0, '/home/claude/art/cars')
from cars import *
OUT = '/home/claude/art/glb/'; BL = '/home/claude/art/blend/'; os.makedirs(OUT, exist_ok=True); os.makedirs(BL, exist_ok=True)
def bake_ao(ob, dist=.55, spp=48, ground=True, extra=()):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = spp; sc.cycles.use_denoising = False
    w = sc.world or bpy.data.worlds.new('w'); sc.world = w; w.light_settings.distance = dist
    fl = mesh('ground', [(-9, 0, -9), (9, 0, -9), (9, 0, 9), (-9, 0, 9)], [(0, 1, 2, 3)], 'under') if ground else None
    me = ob.data
    if 'ao' in me.color_attributes: me.color_attributes.remove(me.color_attributes['ao'])
    a = me.color_attributes.new('ao', 'BYTE_COLOR', 'CORNER'); me.color_attributes.active_color = a; me.color_attributes.render_color_index = me.color_attributes.active_color_index
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    # one value a vertex per smooth fan keeps the file small and the shading clean
    n = len(me.loops); col = np.zeros(n * 4, 'f'); a.data.foreach_get('color', col); col = col.reshape(-1, 4)[:, 0]; vi = np.zeros(n, 'i'); me.loops.foreach_get('vertex_index', vi); s = np.bincount(vi, col, len(me.vertices)) / np.maximum(1, np.bincount(vi, minlength=len(me.vertices))); v = s[vi]
    v = np.clip(v, 0, 1) ** .9; q = np.ones((n, 4), 'f'); q[:, :3] = v[:, None]; a.data.foreach_set('color', q.ravel()); me.update()
    if fl: bpy.data.objects.remove(fl, do_unlink=True)
def split_mats(ob):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT'); return list(bpy.context.selected_objects)
def tidy(ob):
    """one slot per material, no strays"""
    me = ob.data; names = [m.name.split('.')[0] if m else 'trim' for m in me.materials]; uniq = sorted(set(names)); mp = {i: uniq.index(n) for i, n in enumerate(names)}
    idx = [mp.get(p.material_index, 0) for p in me.polygons]; me.materials.clear(); [me.materials.append(mat(n)) for n in uniq]
    for p, i in zip(me.polygons, idx): p.material_index = i
def dec(ob, r):
    md = ob.modifiers.new('d', 'DECIMATE'); md.ratio = r; md.use_collapse_triangulate = True; modapply(ob, md); shade(ob, 38)
def export(path, obs):
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=True, export_normals=True, export_texcoords=False, export_materials='EXPORT', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True, export_animations=False, export_skins=False, export_morph=False, export_extras=True, export_cameras=False, export_lights=False)
def tris(obs): return sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in obs)
def car(n):
    t = time.time(); c = SPEC[n](); parts = []
    for name, L in c.parts.items(): j = join(L, name); j.name = name; j.data.name = name; tidy(j); parts.append(j)
    # bake the whole car as one so every part sees every other
    glass = [p for p in parts if p.name in ('glass',)]; 
    for g in glass: g.hide_render = True
    for p in parts:
        if p.name in ('face', 'bulb', 'glass'): 
            a = p.data.color_attributes.new('ao', 'BYTE_COLOR', 'CORNER'); a.data.foreach_set('color', [1.0] * (len(p.data.loops) * 4)); p.data.color_attributes.active_color = a; continue
        bake_ao(p, .30 if p.name in ('cabin', 'wheelx') else .6, 32, p.name not in ('cabin', 'wheelx'))
    for g in glass: g.hide_render = False
    m = c.meta; m['lens'] = {}
    for p in parts:
        if p.name.startswith(('lens_', 'rev_', 'face')): V = np.array([(v.co.x, v.co.z, -v.co.y) for v in p.data.vertices]); m['lens'][p.name] = [[round(float(q), 4) for q in V.min(0)], [round(float(q), 4) for q in V.max(0)]]
    bpy.ops.wm.save_as_mainfile(filepath=BL + n + '.blend', compress=True); export(OUT + n + '.glb', parts); T0 = tris(parts)
    # the lighter copy: rivals, reflections, distance
    keep = []
    for p in parts:
        if p.name in ('under', 'bulb'): continue
        k = tris([p]); r = {'shell': .30, 'cabin': .10, 'coils': .35, 'grille': .5, 'glass': .6}.get(p.name, .35); r = max(r, min(1, 60 / max(1, k)))
        if r < 1: dec(p, r)
        keep.append(p)
    export(OUT + n + '.lod.glb', keep); json.dump(m, open(OUT + n + '.json', 'w')); print(n, T0, 'lod', tris(keep), round(time.time() - t), 's', flush=True)
def wheels():
    import wheels as W
    reset(); MATS.clear(); allp = []; x = 0
    def put(name, L, bake=True):
        nonlocal x
        j = join(L, name); j.data.name = name; tidy(j)
        if bake: bake_ao(j, .35, 40, False)
        for o in allp: o.hide_render = True
        allp.append(j); return j
    F = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
    for k in ('road', 'sport', 'mud'): put('tyre_' + k, [W.tyre(k)] + [W.ringtext(t, .80, .062, .511, 'sidewall', a, F) for t, a in (({'road': 'CHILLGRIP', 'sport': 'SUBZERO GT', 'mud': 'PERMAFROST M+S'}[k], 0), ({'road': '165/60 COLD', 'sport': '225/45 ZERO', 'mud': 'IT GRIPS ICE'}[k], pi))])
    put('tyre_lod', [W.tyre(lod=1)])
    for n, f in W.R.items(): put('rim_' + n.strip('_'), f())
    put('spinner', W.spinner()); put('disc', W.disc()); put('caliper', W.caliper())
    [setattr(o, 'hide_render', False) for o in allp]
    bpy.ops.wm.save_as_mainfile(filepath=BL + 'wheels.blend', compress=True); export(OUT + 'wheels.glb', allp); print('wheels', {o.name: tris([o]) for o in allp}, flush=True)
    for o in allp:
        if tris([o]) > 700 and not o.name.startswith('tyre'): dec(o, max(.12, 500 / tris([o])))
    export(OUT + 'wheels.lod.glb', [o for o in allp if o.name not in ('tyre_road', 'tyre_sport', 'tyre_mud')]); print('lod', {o.name: tris([o]) for o in allp})
if __name__ == '__main__':
    for n in sys.argv[1].split(','): wheels() if n == 'wheels' else car(n)
