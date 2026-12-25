# nothing may read the picture it is being drawn into
r("e.clear(!0, !0, !1), e.render(t, o), (t.background = s), (t.fog = c));","e.clear(!0, !0, !1), HD.on && (Yh.refl.value = null), e.render(t, o), (Yh.refl.value = this.rt.texture), (t.background = s), (t.fog = c));")
r("        e.clear(!0, !0, !1),\n        e.render(t, r),\n        (this.face = (this.face + 1) % 6));","        e.clear(!0, !0, !1),\n        HD.on && (Yh.envCube.value = null),\n        e.render(t, r),\n        (Yh.envCube.value = this.rt.texture),\n        (this.face = (this.face + 1) % 6));")
r("HD.on && (await HD.loadTex());","HD.on && (await Promise.all([HD.loadTex(), HD.loadProps()]));")
r("this.baker.add(t.key, t.mat, e, void 0, { lit: t.lit }));","this.baker.add(t.key, t.mat, e, void 0, { lit: t.lit, base: t.base }));")
r("        r = new cn().makeRotationY(n).setPosition(e.x, e.cy, e.z),\n        i = [];","        r = new cn().makeRotationY(n).setPosition(e.x, e.cy, e.z),\n        i = [];\n      HD.on && (e.pieces = HD.swap(e));")
# street furniture
r("      let u = n.at(t, l + 0.5, i, 0, 1, 0, new L()),\n        d = new R(o, M[e].clone());","      let u = n.at(t, l + 0.5, i, 0, 1, 0, new L()),\n        hp = HD.thing(e),\n        d = new R(hp || o, (hp ? HD.pm() : M[e]).clone());")
# containers
r("  T.forEach((e, t) => {\n    if (!E[t].length) return;\n","  T.forEach((e, t) => {\n    if (!E[t].length) return;\n    if (HD.on && HD.q > 0 && HD.props.container) return HD.crates(r, j, e, E[t], D[t]);\n")
# horizon
r("        l = new R(new Ia(c, s, 7), e);","        l = HD.on && HD.props.peak0 ? HD.far(`peak`, r, c * 1.25, s * 1.12, [380, 300, -560], [0.035, 0.045, 0.075], 0.34, r * 1.7) : new R(new Ia(c, s, 7), e);")
r("      let u = new R(new Ia(c * 0.28, s * 0.28, 7), n);\n","      if (HD.on && HD.props.peak0) continue;\n      let u = new R(new Ia(c * 0.28, s * 0.28, 7), n);\n")
r("        c = new R(new Fa(o * 0.42, o * 0.5, s, 7), e);","        c = HD.on && HD.props.mesa0 ? HD.far(`mesa`, n, o * 0.8, s * 1.15, [-300, 260, 500], [0.045, 0.045, 0.07], 0.34, n * 2.1) : new R(new Fa(o * 0.42, o * 0.5, s, 7), e);")
# rail
r("        let f = new zr();\n        (f.setAttribute(`position`, new Dr(u, 3)),","        let f = new zr();\n        if (HD.on) {\n          let e_ = [];\n          for (let r = a; r <= n; r++) e_.push([o.cx[r] + o.nx(r) * i, e.y[r], o.cz[r] + o.nz(r) * i, o.nx(r), o.nz(r)]);\n          l.push(HD.rail(e_, t));\n        } else\n        (f.setAttribute(`position`, new Dr(u, 3)),")
# planting
r("  let T = B_(i, `#02040c`, `#0a1222`, `#2a3a5a`, 700, [380, 300, -560]);","  HD.scatter(i, n, r, [{ g: `tuft`, card: `grass`, n: 5200, s: [0.25, 0.85], road: 0.75, top: 60, tint: [0.8, 0.9, 0.8] }, { g: `rock0`, n: 260, s: [0.12, 0.9], road: 0.5, gap: 2, sink: 0.25, slope: 1.6 }, { g: `rock1`, n: 200, s: [0.15, 1.5], road: 0.3, gap: 3, sink: 0.3, slope: 2 }]);\n  let T = B_(i, `#02040c`, `#0a1222`, `#2a3a5a`, 700, [380, 300, -560]);")
r("  let k = B_(i, `#020308`, `#0a0e1e`, `#3a2a3a`, 1100, [-300, 260, 500]);","  HD.scatter(i, n, r, [{ g: `sage0`, card: `sage`, n: 1100, s: [0.35, 1.1], road: 0.45, gap: 1.8, not: T_ }, { g: `sage1`, card: `sage`, n: 700, s: [0.3, 0.8], road: 0.6, gap: 1.6, not: T_ }, { g: `tuft`, card: `grass`, n: 1800, s: [0.2, 0.5], road: 0.7, not: T_, tint: [1.15, 0.95, 0.7] }, { g: `rock2`, n: 420, s: [0.1, 0.9], road: 0.4, gap: 1.8, sink: 0.25, tint: [1.2, 0.85, 0.7] }, { g: `rock0`, n: 90, s: [0.6, 2], gap: 7, sink: 0.35, tint: [1.2, 0.8, 0.65], not: T_ }]);\n  let k = B_(i, `#020308`, `#0a0e1e`, `#3a2a3a`, 1100, [-300, 260, 500]);")
# smoke is lit by what's around it, sparks are their own light
r("fragmentShader: `uniform sampler2D tMap; varying vec4 vC; void main(){ vec4 t = texture2D(tMap, gl_PointCoord); gl_FragColor = vec4(vC.rgb*t.rgb, vC.a*t.a); }`,","fragmentShader: HD.on\n          ? `uniform sampler2D tMap; varying vec4 vC; void main(){ vec4 t = texture2D(tMap, gl_PointCoord); gl_FragColor = vec4(pow(vC.rgb*t.rgb, vec3(2.2))*${n ? `7.0` : `0.16`}, vC.a*t.a${n ? `` : `*0.75`}); }`\n          : `uniform sampler2D tMap; varying vec4 vC; void main(){ vec4 t = texture2D(tMap, gl_PointCoord); gl_FragColor = vec4(vC.rgb*t.rgb, vC.a*t.a); }`,")
r("a = Math.max(0, 1 - Math.max((r - 0.45) / 0.55, (i - 0.6) / 0.4, 0)) ** 1.6 * 255,","a = Math.max(0, 1 - (HD.on ? Math.hypot(Math.max(0, r - 0.35) / 0.65, Math.max(0, i - 0.5) / 0.5) : Math.max((r - 0.45) / 0.55, (i - 0.6) / 0.4, 0))) ** (HD.on ? 2.2 : 1.6) * 255,")
# smooth, wrapped body kits
r("  (n !== e && e.dispose(), n.computeVertexNormals());","  (n !== e && e.dispose(), (HD.on && e.hs && n.attributes.normal) || n.computeVertexNormals());")
r("  let u = new Fa(t, e, n, r, 1, l);\n  return (i ===","  let u = new Fa(t, e, n, HD.on ? r * 2 + 4 : r, 1, l);\n  u.hs = 1;\n  return (i ===")
r("function Gb(e, t, n, r, i = 1) {\n","function Gb(e, t, n, r, i = 1) {\n  let S_ = HD.slices(n, r, t);\n  if (S_ > 1) return Vg(Array.from({ length: S_ }, (a, o) => Gb(e, `X`, n + ((r - n) * o) / S_, n + ((r - n) * (o + 1)) / S_, i)), !1);\n  t === `X` && (t = `x`);\n")
r("          this.m.hd && zone && n.forEach((e) => HD.fit(this, zone, e, a));","          this.m.hd && (zone ? n.forEach((e) => HD.fit(this, zone, e, a)) : lip && n.forEach((e) => HD.wrap(this, e, lip)));")
r("        zone = null,\n        u = (e, t, ...n) => {","        zone = null,\n        lip = -1,\n        u = (e, t, ...n) => {")
r("      let T = e.bumperR;\n","      lip = 1;\n      let T = e.bumperR;\n")
r("      let E = (e, t, n = 0) => {\n        if (!m.length","      lip = 0;\n      let E = (e, t, n = 0) => {\n        if (!m.length")
r("          C === `street` &&\n            e.bumperF === `stock` &&\n            u(","          (lip = -1),\n          C === `street` &&\n            e.bumperF === `stock` &&\n            u(")
r("      if (C === `wide`) {\n        E(0.085, `paint`);\n        for (let e of p) {","      lip = 0;\n      if (C === `wide`) {\n        E(0.085, `paint`);\n        this.m.hd && HD.flares(this, u);\n        for (let e of this.m.hd ? [] : p) {")
r("        (C === `race` || S) && (u(`body`, `trim`, Wb(n.x0 + 0.02, i - 0.1, o - 0.22, n.x1 - 0.02, i - 0.08, o + 0.12)), C === `race`))","        (C === `race` || S) && ((lip = -1), u(`body`, `trim`, ...HD.wide(n.x0 + 0.02, i - 0.1, o - 0.22, n.x1 - 0.02, i - 0.08, o + 0.12)), (lip = 0), C === `race`))")
r("    summary(e, t) {\n      let n = this.g;","    summary(e, t) {\n      if (!e) return t && t();\n      let n = this.g;")

# ps2 mode: the new scene goes in where the old one did, and everything after it is the console's own
r("      (i.setRenderTarget(this.fieldRT),\n        i.render(e, t),","      let hdT = null;\n      (HD.on ? (hdT = HD.scene(this, e, t)) : (i.setRenderTarget(this.fieldRT), i.render(e, t)),")
r("((l.tField.value = this.fieldRT.texture),","((l.tField.value = hdT || this.fieldRT.texture),")
r("        _ = this.M.final.uniforms,\n        v = this.grade;","        _ = this.M.final.uniforms,\n        v = HD.on ? HD.flat : this.grade;")
r("(_.uFlash.value = this.flash),\n        (_.uFade.value = this.fade),","(_.uFlash.value = HD.on ? 0 : this.flash),\n        (_.uFade.value = HD.on ? 0 : this.fade),")
r("(_.uSpeedBlur.value = r.trails ? this.speedBlur : 0),","(_.uSpeedBlur.value = r.trails && !HD.on ? this.speedBlur : 0),")
r("Yh.snapRes.value.set(this.w, this.fieldH), (Yh.focal.value = this.h / 2));","Yh.snapRes.value.set(this.w, this.fieldH), (Yh.focal.value = this.h / 2), HD.on && HD.targets(this));")
r("        i.setViewport(0, 0, window.innerWidth, window.innerHeight));\n    }\n  },\n  hg =","        i.setViewport(0, 0, window.innerWidth, window.innerHeight),\n        HD.on && HD.pace(this));\n    }\n  },\n  hg =")
# no palette crunch on the new textures
r("(hg.on = this.save.d.settings.clut),","(hg.on = !HD.on && this.save.d.settings.clut),")

r("""        ((e.name = `brk_` + e.name), this.meshes.set(e.name.slice(4), e),""","""        ((e.name = `brk_` + e.name), HD.on && HD.pack(this, e, e.name.slice(4)), this.meshes.set(e.name.slice(4), e),""")
# the hud is one big picture. it goes to the graphics card thirty times a second in the default look (a field each, the way the picture itself is woven), sixty in hd
# no soft bodies in this game, so don't re-list every wall in town looking for bits of one 120 times a second
r("""      ),
        this.mapNewSoftBodies());
    }""","""      ),
        this.softBodies.len() && this.mapNewSoftBodies());
    }""")
r("            (this.hudTex.needsUpdate = !0),","            (HD.on && HD.crt && this.frame & 1 && this.hudTex.version > 1) || (this.hudTex.needsUpdate = !0),")
