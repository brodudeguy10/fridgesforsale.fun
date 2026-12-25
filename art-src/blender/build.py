import sys, time; sys.path.insert(0, '/home/claude/art/cars')
from cars import *
def preview(c, out, views=((-.62, 1.15, 1.5, .55), (2.55, 1.25, 1.5, .55)), res=(800, 450), spp=12, paint=None):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = spp; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; sc.render.resolution_x, sc.render.resolution_y = res; sc.render.image_settings.file_format = 'JPEG'
    if paint and 'paint' in bpy.data.materials: bpy.data.materials['paint'].node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*[(v / 255) ** 2.2 for v in paint], 1); bpy.data.materials['paint'].node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value = 1
    g = bpy.data.materials['glass'].node_tree.nodes['Principled BSDF']; g.inputs['Alpha'].default_value = .30
    for n, e in (('lens_h', .9), ('lens_t', 1.5), ('led', 2)):
        if n in bpy.data.materials: q = bpy.data.materials[n].node_tree.nodes['Principled BSDF']; q.inputs['Emission Color'].default_value = q.inputs['Base Color'].default_value; q.inputs['Emission Strength'].default_value = e
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.32, .36, .42, 1); bg.inputs[1].default_value = .55
    def area(p, s, e, col=(1, 1, 1)):
        L = bpy.data.lights.new('a', 'AREA'); L.energy = e; L.size = s; L.color = col; o = bpy.data.objects.new('a', L); bpy.context.collection.objects.link(o); o.location = B(p); o.rotation_euler = (Vector((0, 0, .5)) - Vector(B(p))).to_track_quat('-Z', 'Y').to_euler()
    area((-3, 4.5, -4), 3, 420); area((4, 3, 3), 2.5, 260, (.8, .9, 1)); area((0, 5, 0), 5, 200)
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and o.data.materials and o.data.materials[0] and o.data.materials[0].name in ('rubber2',): pass
    wh = []
    for wz, r in c.b.wz:
        for s in (1, -1): o = cyl(r, 'x', (s * (c.b.HW - .14), r, wz), -.11, .11, 'rubber', 32, .02); p = cyl(r * .66, 'x', (s * (c.b.HW - .14), r, wz), -.112, .112, 'alu', 32); wh += [o, p]
    fl = mesh('floor', [(-20, 0, -20), (20, 0, -20), (20, 0, 20), (-20, 0, 20)], [(0, 1, 2, 3)], 'under'); wh.append(fl)
    cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(co); sc.camera = co; cam.lens = 45; Lc = c.b.z1 - c.b.z0
    for i, (a, h, d, ly) in enumerate(views):
        D = Lc * d * .9; p = (math.sin(a) * D, h, -math.cos(a) * D); co.location = B(p); co.rotation_euler = (Vector(B((0, ly, 0))) - Vector(B(p))).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = f'{out}_{i}.jpg'; bpy.ops.render.render(write_still=True)
    for o in wh: bpy.data.objects.remove(o, do_unlink=True)
if __name__ == '__main__':
    P = dict(topfreeze=(106, 138, 90), dorm=(244, 242, 238), kei=(230, 90, 60), wine=(94, 26, 36), sbs=(232, 232, 236), chest=(26, 58, 122), exotic=(190, 194, 200))
    for n in sys.argv[1].split(','):
        t = time.time(); c = SPEC[n](); tri = sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for L in c.parts.values() for o in L); print(n, 'tris', tri, 'parts', len(c.parts), round(time.time() - t, 1), 's', flush=True)
        preview(c, f'/home/claude/art/out/{n}', paint=P[n]); print(round(time.time() - t, 1), 's')
