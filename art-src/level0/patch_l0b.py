import subprocess
S='/home/claude/site/art-src/level0/'; O='/home/claude/perf2/before_src/'
import os,shutil
os.makedirs(O,exist_ok=True)
for f in ('chunk-DzztkRuy.src.js','chunk-DlHoQweO.src.js'):
    if not os.path.exists(O+f): shutil.copy(S+f,O+f)
A=open(O+'chunk-DzztkRuy.src.js').read(); B=open(O+'chunk-DlHoQweO.src.js').read()
def ra(a,b,n=1):
    global A
    assert A.count(a)==n,('L0',A.count(a),a[:110]); A=A.replace(a,b)
def rb(a,b,n=1):
    global B
    assert B.count(a)==n,('L1',B.count(a),a[:110]); B=B.replace(a,b)
# ---------------------------------------------------------------- a lamp that can't reach this pixel isn't worked out. same numbers, less sums
ra("    vec3 Lv = uL[i].xyz - P; float d2 = max(dot(Lv, Lv), 0.06);","    vec3 Lv = uL[i].xyz - P; if (uL[i].w == 0.0 || Lv.y <= 0.0 || dot(Lv.xz, Lv.xz) >= 64.0) continue;   /* too far off, or behind the ceiling: adds nothing */\n    float d2 = max(dot(Lv, Lv), 0.06);")
ra("dg += w * a; dn += w * b;\n","dg += w * a; dn += w * b; if (w * b <= 0.0) continue;\n")
ra("    vec3 Lv = uL[i].xyz - vP; float d2 = max(dot(Lv, Lv), 0.06);","    vec3 Lv = uL[i].xyz - vP; if (uL[i].w == 0.0 || Lv.y <= 0.0 || dot(Lv.xz, Lv.xz) >= 64.0) continue;\n    float d2 = max(dot(Lv, Lv), 0.06);")
ra("float b = max(dot(N, L), 0.0); dif += uLC[i] * w * b;\n","float b = max(dot(N, L), 0.0); if (w * b <= 0.0) continue; dif += uLC[i] * w * b;\n")
rb("    vec3 Lv = uL[i].xyz - P; float d2 = max(dot(Lv, Lv), 0.04);","    vec3 Lv = uL[i].xyz - P; if (uL[i].w == 0.0 || dot(Lv, Lv) >= 110.25) continue;   /* too far off: adds nothing */\n    float d2 = max(dot(Lv, Lv), 0.04);")
rb("dg += w * a; dn += w * b;\n","dg += w * a; dn += w * b; if (w * b <= 0.0) continue;\n")
rb("    vec3 Lv = uL[i].xyz - vP; float d2 = max(dot(Lv, Lv), 0.04);","    vec3 Lv = uL[i].xyz - vP; if (uL[i].w == 0.0 || dot(Lv, Lv) >= 110.25) continue;\n    float d2 = max(dot(Lv, Lv), 0.04);",2)
rb("float b = max(dot(N, L), 0.0); dif += uLC[i] * w * b;\n","float b = max(dot(N, L), 0.0); if (w * b <= 0.0) continue; dif += uLC[i] * w * b;\n",2)
# ---------------------------------------------------------------- past the fog there's only fog: say so before painting the wallpaper
FAR="  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }\n"
import re
def far(src,tag):
    n=src.count(tag); return re.sub(r'(\n  FLAT\([^\n]*\)\n)',lambda m:m.group(1)+FAR,src)
n0=len(re.findall(r'\n  FLAT\([^\n]*\)\n',A)); n1=len(re.findall(r'\n  FLAT\([^\n]*\)\n',B)); A=far(A,''); B=far(B,''); print('fog exits',n0,n1)
# ---------------------------------------------------------------- the walls, once with nothing on them, before anything is painted: what's behind a wall is never painted at all.
# (pushed back a hair, so the painted wall always lands in front of its own ghost)
GH="new %s({ vertexShader: \"void main(){ gl_Position = projectionMatrix * viewMatrix * (modelMatrix * vec4(position, 1.0)); }\", fragmentShader: \"void main(){ gl_FragColor = vec4(0.0); }\", colorWrite: !1, polygonOffset: !0, polygonOffsetFactor: 1, polygonOffsetUnits: 2 })"
ra("const Nt = Et * ne,","let ghostM = null;\nconst ghost = (g, on) => { ghostM ||= "+GH%'Vt'+"; const m = new wt(g, ghostM); m.matrixAutoUpdate = !1; m.renderOrder = -5; m.userData.ghost = !0; on.add(m); };\nconst Nt = Et * ne,")
ra("      ((M.matrixAutoUpdate = !1), o.add(M), (l += x.idx.length / 3));","      ((M.matrixAutoUpdate = !1), o.add(M), p === \"wall\" && ghost(y, o), (l += x.idx.length / 3));")
rb("  Gs = [\"floor\",","  L1SOLID = new Set([\"wall\", \"brick\", \"pillar\", \"beam\"]),\n  Gs = [\"floor\",")
rb("      ((M.matrixAutoUpdate = !1), i.add(M), (n += m.idx.length / 3));","      ((M.matrixAutoUpdate = !1), i.add(M), L1SOLID.has(v) && ghost(g, i), (n += m.idx.length / 3));")
ra("export {\n  airMotes as airMotes,\n","export {\n  airMotes as airMotes,\n  ghost as ghost,\n"); rb("  airMotes as airMotes,\n","  airMotes as airMotes,\n  ghost as ghost,\n")
# nearest first. it used to go by which chunk was built first, so far rooms were painted and then painted over
ra("""      : r.material.id !== e.material.id
        ? r.material.id - e.material.id
        : r.materialVariant !== e.materialVariant
          ? r.materialVariant - e.materialVariant
          : r.z !== e.z
            ? r.z - e.z
            : r.id - e.id;""","""      : r.z !== e.z
        ? r.z - e.z
        : r.id - e.id;""")
# ---------------------------------------------------------------- the tape only records every other line each frame. the lens was drawing all of them and half went in the bin.
# now the lens and the tape work on one field (720 x 240, the lines that will be kept) and a last tiny pass weaves it in with the field before. a real camcorder does the same
ra("uniform float uFocus, uSkew, uZoom; uniform vec2 uMove; uniform vec3 uWB; uniform float uAspect, uAwb;\n","uniform float uFocus, uSkew, uZoom; uniform vec2 uMove; uniform vec3 uWB; uniform float uAspect, uAwb, uHalf;   /* uHalf: which field this is. -1: the whole picture */\n")
ra("void main(){\n  float e = texture2D(uExp, vec2(0.5)).r;\n  vec2 uv = vUv;","void main(){\n  vec4 ex = texture2D(uExp, vec2(0.5)); float e = ex.r;\n  vec2 uv = vUv; if (uHalf > -0.5) uv.y = (floor(vUv.y * 240.0) * 2.0 + uHalf + 0.5) / 480.0;")
ra("  vec3 c = vec3(0.0);\n  for (int i = 0; i < 6; i++) {\n    float t = (float(i) + 0.5) / 6.0 - 0.5; float a","  vec2 gu = distort(uv, kb), gx = dFdx(gu), gy = dFdy(gu) * (uHalf > -0.5 ? 0.5 : 1.0);   /* half as many lines: say how big a line really is, or it reads a blurrier copy */\n  vec3 c = vec3(0.0);\n  for (int i = 0; i < 6; i++) {\n    float t = (float(i) + 0.5) / 6.0 - 0.5; float a")
ra("c.r += texture2D(uScene, distort(uv + o, kb * 1.018) + (uv - 0.5) * 0.0016).r;","c.r += textureGrad(uScene, distort(uv + o, kb * 1.018) + (uv - 0.5) * 0.0016, gx, gy).r;")
ra("c.g += texture2D(uScene, distort(uv + o, kb)).g;","c.g += textureGrad(uScene, distort(uv + o, kb), gx, gy).g;")
ra("c.b += texture2D(uScene, distort(uv + o, kb * 0.982) - (uv - 0.5) * 0.0016).b;","c.b += textureGrad(uScene, distort(uv + o, kb * 0.982) - (uv - 0.5) * 0.0016, gx, gy).b;")
ra("  vec2 uvd = distort(uv, kb);\n","  vec2 uvd = gu;\n")
ra("float awb = texture2D(uExp, vec2(0.5)).a * uAwb; c *= uWB","float awb = ex.a * uAwb; c *= uWB")
ra("        uAwb: { value: 0 },\n","        uAwb: { value: 0 },\n        uHalf: { value: -1 },\n")
i=A.index("  Ov = `\n"); j=A.index("  zv = `\n"); t=A[i:j]
t=t.replace("vUv","tv").replace("varying vec2 tv;","varying vec2 vUv;").replace("uniform float uDrop;","uniform float uHalf; uniform float uDrop;")
assert t.count("void main(){\n  float row = floor(tv.y * uRes.y); float line = row;")==1
t=t.replace("void main(){\n  float row = floor(tv.y * uRes.y); float line = row;","void main(){\n  vec2 tv = vUv; if (uHalf > 0.5) tv.y = (floor(vUv.y * uRes.y * 0.5) * 2.0 + uField + 0.5) / uRes.y;   /* one field: which line of the whole picture this is */\n  float row = floor(tv.y * uRes.y); float line = row;")
assert t.count("vec2 uv = vec2(tv.x + jit * px, vy);")==1
t=t.replace("vec2 uv = vec2(tv.x + jit * px, vy);","vec2 uv = vec2(tv.x + jit * px, uHalf > 0.5 ? vUv.y : vy);")
A=A[:i]+t+"""  WV = `
varying vec2 vUv; uniform sampler2D uTex, uPrev; uniform float uField;
void main(){ gl_FragColor = vec4(mod(floor(vUv.y * 480.0) + uField, 2.0) > 0.5 ? texture2D(uPrev, vUv).rgb : texture2D(uTex, vec2(vUv.x, (floor(vUv.y * 240.0) + 0.5) / 240.0)).rgb, 1.0); }`,
"""+A[j:]
ra("        uDrop: { value: 0 },\n","        uDrop: { value: 0 },\n        uHalf: { value: 0 },\n")
ra("    ((this.sig = s(this.W, this.H)),\n","    ((this.sig = s(this.W, this.H)),\n      (this.sigH = s(this.W, this.H / 2)),\n      (this.outH = s(this.W, this.H / 2)),\n")
ra("      (this.m.show = a(zv,","      (this.m.weave = a(WV, { uTex: { value: this.outH.texture }, uPrev: { value: null }, uField: { value: 0 } })),\n      (this.m.show = a(zv,")
ra("    const c = s.lens.uniforms;\n","    const half = !this.first && l.vshift === 0 && l.black === 0,\n      c = s.lens.uniforms;\n")
ra("      this.pass(s.lens, this.sig));\n","      (c.uHalf.value = half ? this.frame & 1 : -1),\n      this.pass(s.lens, half ? this.sigH : this.sig));\n")
ra("      this.pass(s.tape, u),\n      this.first &&","      (f.uHalf.value = half ? 1 : 0),\n      (f.uSig.value = (half ? this.sigH : this.sig).texture),\n      this.pass(s.tape, half ? this.outH : u),\n      half && ((s.weave.uniforms.uPrev.value = h.texture), (s.weave.uniforms.uField.value = f.uField.value), this.pass(s.weave, u)),\n      this.first &&")
ra("for (const e of [this.scene, this.comp, ...this.airR, this.sig,","for (const e of [this.scene, this.comp, ...this.airR, this.sigH, this.outH, this.sig,")
# ---------------------------------------------------------------- marks that aren't there: worked out only where they'd show. same picture
ra("  float lift = step(0.93, hash12(vec2(di, 4.0))) * smoothstep(0.012, 0.0, seamD) * smoothstep(0.3, 0.9, sm(vec2(di * 0.37, vP.y * 0.4)).r);","  float lift = step(0.93, hash12(vec2(di, 4.0))) * smoothstep(0.012, 0.0, seamD); if (lift > 0.0) lift *= smoothstep(0.3, 0.9, sm(vec2(di * 0.37, vP.y * 0.4)).r);")
ra("  float run = smoothstep(0.52, 0.7, sm(vec2(along * 1.9, vP.y * 0.07)).g) * smoothstep(0.9, 2.6, vP.y + (s2.g - 0.5) * 0.8);\n","  float run = 0.0; if (leak > 0.0) run = smoothstep(0.52, 0.7, sm(vec2(along * 1.9, vP.y * 0.07)).g) * smoothstep(0.9, 2.6, vP.y + (s2.g - 0.5) * 0.8);\n")
ra("    float tear = smoothstep(0.945, 0.957, sm(vec2(along * 0.115, vP.y * 0.17) + Ng.xz * 1.9).b * 0.8 + sm(vec2(along, vP.y) * 0.9).r * 0.2); float lip = smoothstep(0.930, 0.945, sm(vec2(along * 0.115, vP.y * 0.17) + Ng.xz * 1.9).b * 0.8 + sm(vec2(along, vP.y) * 0.9).r * 0.2) * (1.0 - tear);","    float tn = sm(vec2(along * 0.115, vP.y * 0.17) + Ng.xz * 1.9).b * 0.8; tn += tn > 0.72 ? sm(vec2(along, vP.y) * 0.9).r * 0.2 : 0.0; float tear = smoothstep(0.945, 0.957, tn); float lip = smoothstep(0.930, 0.945, tn) * (1.0 - tear);")
ra("  { float hd = smoothstep(0.70, 0.86, sm(","  if (abs(vP.y - 1.18) < 0.32) { float hd = smoothstep(0.70, 0.86, sm(")
ra("  float scuff = smoothstep(0.83, 0.9, sm(vec2(along * 0.5, vP.y * 6.0 + 0.2)).r) * smoothstep(0.25, 0.1, abs(vP.y - 0.82));","  float scuff = smoothstep(0.25, 0.1, abs(vP.y - 0.82)); if (scuff > 0.0) scuff *= smoothstep(0.83, 0.9, sm(vec2(along * 0.5, vP.y * 6.0 + 0.2)).r);")
rb("    float wear = smoothstep(0.3, 0.72,","    float stall = floor(q.x / 2.8);\n    if (marked > 0.5) {\n    float wear = smoothstep(0.3, 0.72,")
rb("    float stall = floor(q.x / 2.8), lx = abs(","    float lx = abs(")
rb("clamp(line + ink + arw, 0.0, 1.0) * marked * wear * 0.85);\n","clamp(line + ink + arw, 0.0, 1.0) * marked * wear * 0.85);\n    }\n")
rb("    float col = vn(vec2(along * 1.5 + seed * 5.0, 0.5)) * 0.62","    if (cl > 0.0) {\n    float col = vn(vec2(along * 1.5 + seed * 5.0, 0.5)) * 0.62")
rb("rim * 0.32); rough = mix(rough, 0.5, st * 0.6);\n","rim * 0.32); rough = mix(rough, 0.5, st * 0.6);\n    }\n")
rb("    float rs = step(0.93, hash12(vec2(floor(along * 1.5), seed))) * (1.0","    float rs = step(0.93, hash12(vec2(floor(along * 1.5), seed))); if (rs > 0.0) rs *= (1.0")
rb("    float cn = vn(uv * vec2(1.3, 0.85) + seed * 2.3) + 0.35 * vn(uv * 5.0 + seed);\n    alb *= 1.0 - 0.5 * (1.0 - smoothstep(0.0, 0.011, abs(cn - 0.62))) * smoothstep(0.68, 0.84, sm(uv * 0.11 + seed * 0.7).r);","    float ck = smoothstep(0.68, 0.84, sm(uv * 0.11 + seed * 0.7).r); if (ck > 0.0) { float cn = vn(uv * vec2(1.3, 0.85) + seed * 2.3) + 0.35 * vn(uv * 5.0 + seed);\n    alb *= 1.0 - 0.5 * (1.0 - smoothstep(0.0, 0.011, abs(cn - 0.62))) * ck; }")
ra("float l = dot(c, vec3(0.3, 0.6, 0.1)); gl_FragColor = vec4(c * mix(1.0, a, uAir.z","float l = dot(c, vec3(0.3, 0.6, 0.1)); if (!(l >= 0.0 && l < 6e4)) { c = vec3(0.0); l = 0.0; }   /* one bad pixel in a blue moon: don't let the exposure meter eat it */\n  gl_FragColor = vec4(c * mix(1.0, a, uAir.z")
# ---------------------------------------------------------------- a slow machine gets the light pipeline without having to ask (?q=0, 720x540, no msaa). once, and only when it has really been struggling
ra("  tick = (e) => {\n","""  /* two and a bit seconds in a row under forty: this machine wants the smaller picture. the tape hides most of it */
  ease(e) {
    if (this.quality < 1 || this.frames < 24) return;
    this.slowT = e > 0.0255 ? (this.slowT || 0) + e : Math.max(0, (this.slowT || 0) - e * 2);
    if (this.slowT < 2.4) return;
    const t = this.post, n = (this.post = new kv(this.renderer, this.mats.tex.noise, (this.quality = 0)));
    ((n.fx = t.fx), (n.target = t.target), (n.awb = t.awb), (n.raw = t.raw), (n.frame = t.frame), t.dispose(), n.layout(innerWidth, innerHeight), console.info("level 0: small picture, for speed"));
  }
  tick = (e) => {
""")
ra("((this.lastFrame = e), this.frame(t), this.leaving && this.leave());","const real = Math.min(0.5, (e - this.lastFrame) / 1e3);\n    ((this.lastFrame = e), this.frame(t), this.ease(real), this.leaving && this.leave());")
# chunks wholly past the fog: nothing in them but fog and the odd lamp
ra("    const _ = Math.floor(i.x / Uc),\n","""    if (this.frames % 6 === 2) for (const w of this.chunks.map.values()) if (w.group) { const X = Math.max(w.cx * Nt - i.x, i.x - (w.cx + 1) * Nt, 0), Y = Math.max(w.cz * Nt - i.z, i.z - (w.cz + 1) * Nt, 0), on = m.w < 40.6 || X * X + Y * Y < (m.w + 0.6) * (m.w + 0.6); for (const E of w.group.children) E.isInstancedMesh || E.visible === on || (E.visible = on); }
    const _ = Math.floor(i.x / Uc),
""")
open(S+'chunk-DzztkRuy.src.js','w').write(A); open(S+'chunk-DlHoQweO.src.js','w').write(B)
for f in ('chunk-DzztkRuy','chunk-DlHoQweO'):
    print(f,subprocess.run(['npx','esbuild',S+f+'.src.js','--minify','--format=esm','--target=es2022','--legal-comments=none','--outfile=/home/claude/site/level0/'+f+'.js','--allow-overwrite','--log-level=error'],cwd='/home/claude/cs',capture_output=True,text=True).stderr[:400],os.path.getsize('/home/claude/site/level0/'+f+'.js'))
