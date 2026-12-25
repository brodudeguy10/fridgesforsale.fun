"""patch.py - takes the unpacked game (pretty.js), adds the hd renderer (src/hd.js) and the hooks it needs, writes src/game.js"""
import re,sys
S=open('/home/claude/cs/pretty.js').read(); H=open('/home/claude/cs/src/hd.js').read()
def r(a,b,n=1):
    global S
    c=S.count(a)
    if c!=n: print('!!',c,'x',a[:110].replace('\n','\\n')); sys.exit(1)
    S=S.replace(a,b)
# shared
r("  Xh = `uniform vec2 uSnapRes; uniform float uWobble;","  Xh = `uniform vec2 uSnapRes; uniform float uWobble;")
r("    r = e.wet || 0,\n    i = !!(e.map && e.emit);\n  return (","    r = e.wet || 0,\n    i = !!(e.map && e.emit);\n  if (HD.on) return HD.world(e, t);\n  return (")
r("function rg(e, t) {\n","function rg(e, t) {\n  if (HD.on) return HD.carMat(e, t);\n")
r("e !== Yh.envMap.value && e !== Yh.refl.value","e !== HD.u.sm.value && e !== Yh.envMap.value && e !== Yh.refl.value")
S=S.replace("var ag = `varying vec2 vUv; void main()", H+"\nvar ag = `varying vec2 vUv; void main()",1); assert 'HD.pace' in S
# renderer
r("((this.settings = t), (this.canvas = document.createElement(`canvas`))","((this.settings = () => HD.settings(t())), (this.settings.raw = t), (this.canvas = document.createElement(`canvas`))")
r("(n.toneMapping = 0), (this.gl = n));","(n.toneMapping = 0), (this.gl = n), HD.start(t(), n));")
r("(this.viewport = { x: Math.floor((t - i) / 2), y: Math.floor((n - a) / 2), w: i, h: a }),\n        e.res === `native`)\n      )","(this.viewport = { x: Math.floor((t - i) / 2), y: Math.floor((n - a) / 2), w: i, h: a }),\n        HD.on && !HD.crt)\n      ) {\n        ((this.canvas.style.width = t + `px`), (this.canvas.style.height = n + `px`));\n        return HD.resize(this);\n      }\n      if (e.res === `native`)")
r("    render(e, t, n) {\n      let r = this.settings(),\n        i = this.gl;","    render(e, t, n) {\n      if (HD.on && !HD.crt) return HD.render(this, e, t);\n      let r = this.settings(),\n        i = this.gl;")
# textures
r("  await Promise.all(\n    Object.entries(e).map(\n      ([e, t]) =>\n        new Promise((n) => {\n          let r = new Image();","  await Promise.all(\n    Object.entries(e).filter(([e]) => !HD.on || !HD.names || e === `apart_mask`).map(\n      ([e, t]) =>\n        new Promise((n) => {\n          let r = new Image();")
r("            (r.src = new URL(`tex/` + t.file, document.baseURI).href));\n        }),\n    ),\n  );\n}","            (r.src = new URL(`tex/` + t.file, document.baseURI).href));\n        }),\n    ),\n  );\n  HD.on && (await HD.loadTex());\n}")
r("(r.getContext(`2d`).drawImage(n, 0, 0, r.width, r.height), Cg(r, { repeat: t.repeat || [1, 1], nearest: t.nearest, mip: t.mip, clut: t.clut }));","(r.getContext(`2d`).drawImage(n, 0, 0, r.width, r.height), HD.tag(Cg(r, { repeat: t.repeat || [1, 1], nearest: t.nearest, mip: t.mip, clut: t.clut }), e));")
# reflection + cube
r("((this.rt = new an(e, t, { minFilter: s, magFilter: s })), this.cam.layers.set(1)","((this.rt = new an(e, t, HD.on ? { type: HD.half, minFilter: 1008, magFilter: 1006, generateMipmaps: !0 } : { minFilter: s, magFilter: s })), this.cam.layers.set(1)")
r("this.rt = new xc(e, { generateMipmaps: !1, minFilter: s, magFilter: s });","this.rt = new xc(e, HD.on ? { type: HD.half, generateMipmaps: !0, minFilter: 1008, magFilter: 1006 } : { generateMipmaps: !1, minFilter: s, magFilter: s });")
r("(this.env = new Xg(32)),","(this.env = new Xg(HD.on ? HD.L().cube : 32)),")
r("this.wet.resize(this.r.w >> 1, this.r.fieldH >> 1)","this.wet.resize(HD.on ? this.r.w * HD.L().refl : this.r.w >> 1, HD.on ? this.r.h * HD.L().refl : this.r.fieldH >> 1)")
r("        (this.r.pre = (e, t) => {\n          let n = this.save.d.settings,\n            r = t;","        (this.r.pre = (e, t) => {\n          let n = this.save.d.settings,\n            r = t;\n          HD.on && HD.frame(this, e, this.scene, t);")
r("(t.background = this.bg), e.setRenderTarget(this.rt), e.setClearColor(329486, 1)","(t.background = HD.on ? HD.lin(this.bg) : this.bg), e.setRenderTarget(this.rt), e.setClearColor(HD.on ? 0 : 329486, 1)")
r("e.setRenderTarget(this.rt, this.face),\n        e.setClearColor(526866, 1)","e.setRenderTarget(this.rt, this.face),\n        e.setClearColor(HD.on ? 0 : 526866, 1)")
# cars
r("        await Fy(bx),\n","        await Fy(bx),\n        HD.on && (await HD.loadCars(bx, (t) => e(0.8 + t * 0.18, `rolling the cars out of the truck`))),\n")
r("    m = { canvas: l, tex: d, glass: u, glassTex: f, box: p },","    m = { canvas: l, tex: d, glass: u, glassTex: f, box: p },\n    hd = HD.on && HD.models[e.id] ? !0 : null,")
r("    E = My[e.id],\n    D = (e) =>","    E = hd ? null : My[e.id],\n    D = (e) =>")
r("  if (E) ({ parts: O, merged: k } = Iy(E, i, D));\n  else {","  if (hd);\n  else if (E) ({ parts: O, merged: k } = Iy(E, i, D));\n  else {")
r("(j.rotation.y = Math.PI), j.position.set(0, w + s * 0.55, T - 0.012), i.add(j), !E)) {","(j.rotation.y = Math.PI), j.position.set(0, w + s * 0.55, T - 0.012), i.add(j), !E && !hd)) {")
r("  if (!E)\n    for (let t of e.wheels) {","  if (hd) {\n    for (let e of [...ee, ...te, ...M, ...ne]) i.remove(e);\n    for (let e of de) r.remove(e);\n    for (let e of pe) r.remove(e);\n    se.scale.setScalar(1e-5);\n    hd = HD.build(e, t, { light: n, overlay: m, body: i, root: r, livery: _, face: j, pool: le });\n    ((O = hd.parts), (k = hd.merged), (ee = hd.head), (te = hd.tail), (M = hd.brake), (ne = hd.rev), (re = hd.hM), (ie = hd.tM), (ae = hd.bM), (de = hd.beams), (pe = hd.wheels), (me = hd.spin));\n    ((v = hd.mats.paint), (y = hd.mats.trim), (b = hd.mats.chrome), (x = hd.mats.rubber), (S = hd.mats.glass), (C = hd.mats.coil));\n  }\n  if (!E && !hd)\n    for (let t of e.wheels) {")
r("    parts: O,\n    merged: k,\n    mats: { paint: v, trim: y, chrome: b, rubber: x, glass: S, coil: C },","    parts: O,\n    merged: k,\n    hd,\n    hdH: hd,\n    mats: hd ? hd.mats : { paint: v, trim: y, chrome: b, rubber: x, glass: S, coil: C },")
# the model picks near or far version; what drives it is recorded for the lights
r("(this.model = Uy(e, a)),","(HD.next = s ? `hi` : `lo`),\n        (this.model = Uy(e, a)),\n        (HD.next = `hi`),")
r("    draw(e, t, n, r) {\n      let i = this.model,\n        a = this.v;","    draw(e, t, n, r) {\n      let i = this.model,\n        a = this.v;\n      n && n.near && (HD.lf = n);")
r("      let p = i.light,\n        m = this.lightOverride;","      i.hd && HD.sync(i, this);\n      let p = i.light,\n        m = this.lightOverride;")
r("    applyGeometry() {\n","    applyGeometry() {\n      this.model.hd && this.vars.some((e) => e.s > 0) && HD.dents(this.model, this.hdId);\n")
r("this.damage = new yb(this.model, Ny[e.id], e.mass, () => this.model.paint[0].uniforms.uColor.value.getHex())),","(this.damage = new yb(this.model, Ny[e.id], e.mass, () => this.model.paint[0].uniforms.uColor.value.getHex())), (this.damage.hdId = e.id)),")
# looks
r("(this.B = Vb(e, t)), e.body.add(this.group));","(this.B = Vb(e, t)), HD.measure(this), e.body.add(this.group));")
r("(this.mats.vc = rg({ color: 16777215, env: 0.2, spec: 0.5, shine: 16 }, i)),","(this.mats.vc = rg({ color: 16777215, env: 0.2, spec: 0.5, shine: 16, tint: 1 }, i)),")
r("        u = (e, t, ...n) => {\n          l.has(e) || l.set(e, new Map());","        zone = null,\n        u = (e, t, ...n) => {\n          this.m.hd && zone && n.forEach((e) => HD.fit(this, zone, e, a));\n          l.has(e) || l.set(e, new Map());")
r("      if (e.hood === `scoop`) {\n        let e = A - j * 0.3,","      zone = `hood`;\n      if (e.hood === `scoop`) {\n        let e = A - j * 0.3,")
r("        M = ee ? ee.z1 : o + c * 0.6;\n      if (","        M = ee ? ee.z1 : o + c * 0.6;\n      zone = `roof`;\n      if (")
r("      let ne = r - 0.03;\n      if (\n        (b === `duck` &&","      let ne = r - 0.03;\n      zone = `deck`;\n      if (\n        (b === `duck` &&")
r("      let N = this.B.tips,\n        re = N.length","      zone = null;\n      let N = this.B.tips,\n        re = N.length")
r("    wheels(e) {\n      let t = this.m,\n        n = Math.max(0, Math.min(3, e.size | 0));","    wheels(e) {\n      let t = this.m,\n        n = Math.max(0, Math.min(3, e.size | 0));\n      if (t.hd) return HD.wheelSwap(this, e, n);")
r("for (let t of e.spin) this.stockWheel.push([...t.children]);","for (let t of e.spin) this.stockWheel.push([...t.children]);")
# settings
r("          { label: `DISPLAY`, gap: !0 },\n          {\n            label: `VIDEO OUTPUT`,","          { label: `DISPLAY`, gap: !0 },\n          ...HD.menu(this, t),\n          HD.on || {\n            label: `VIDEO OUTPUT`,")
r("this.menu.open({ title: `SETTINGS`, items: a,","this.menu.open({ title: `SETTINGS`, items: HD.rows(a),")
r("          HD.on || {\n            label: `VIDEO OUTPUT`,","          {\n            label: `VIDEO OUTPUT`,")
# facades
a=S.index("function Mg(e, t) {"); b=S.index("function Ng(e, t, n) {"); M=S[a:b]
def m(x,y,n=1):
    global M
    assert M.count(x)==n,(M.count(x),x); M=M.replace(x,y)
m("r = Sg(256, 512),\n    i = r.getContext(`2d`),","r = Sg(256 * HD.K(), 512 * HD.K()),\n    i = r.getContext(`2d`),\n    W_ = HD.wall(256, 512, 2),")
m("  if (t === `apart` && yg.apart && yg.apart_mask) {","  HD.on && i.scale(HD.K(), HD.K());\n  if (t === `apart` && yg.apart && yg.apart_mask) {\n    W_ && W_.tile(`apart`, 256, 256);")
m("  if (t === `glass` && yg.glass) {","  if (t === `glass` && yg.glass) {\n    W_ && W_.tile(`glass`, 256, 256);")
m("return Cg(r, { repeat: [1, 1] });","{\n    let e = Cg(r, { repeat: [1, 1] });\n    return W_ ? W_.done(e) : e;\n  }",3)
m("    d = t === `ware` ? 128 : 64;","    d = t === `ware` ? 128 : 64;\n  W_ && W_.tile(u, d, yg[u] ? (d * yg[u].height) / yg[u].width : 64);")
m("        n.chance(s) ? c(a, o, u, d) :","        W_ && W_.win(a, o, u, d),\n        n.chance(s) ? (c(a, o, u, d), HD.room(i, a, o, u, d, e * 31 + r * 7 + o)) :")
S=S[:a]+M+S[b:]
# painted signs, drawn bigger
r("    i = Sg(256, 64),\n    a = i.getContext(`2d`);\n  ((a.fillStyle = `#1a1614`),","    i = Sg(256 * HD.K(), 64 * HD.K()),\n    a = i.getContext(`2d`);\n  HD.on && a.scale(HD.K(), HD.K());\n  ((a.fillStyle = `#1a1614`),")
r("    a = Sg(256, 96),\n    o = a.getContext(`2d`);\n","    a = Sg(256 * HD.K(), 96 * HD.K()),\n    o = a.getContext(`2d`);\n  HD.on && o.scale(HD.K(), HD.K());\n")
r("  let a = Sg(r, i),\n    o = a.getContext(`2d`);\n  return (","  let a = Sg(r * HD.K(), i * HD.K()),\n    o = a.getContext(`2d`);\n  HD.on && o.scale(HD.K(), HD.K());\n  return (")
exec(open('/home/claude/cs/patch2.py').read())
open('/home/claude/cs/src/game.js','w').write(S)
