import sys,subprocess,re
D='/home/claude/cs/l0/'; O='/home/claude/site/level0/'
F={k:open(D+k+'.p.js').read() for k in ('chunk-DzztkRuy','chunk-DlHoQweO','bake-BhlzaEsy')}
def r(f,a,b,n=1):
    c=F[f].count(a)
    if c!=n: print('!!',f,c,a[:120].replace('\n','\\n')); sys.exit(1)
    F[f]=F[f].replace(a,b)
E0,E1,BK='chunk-DzztkRuy','chunk-DlHoQweO','bake-BhlzaEsy'
air=open('/home/claude/cs/src/air.js').read()
air=air.replace('airGeo','Ct').replace('airAttr','ht').replace('airPoints','Uf').replace('airM4',sys.argv[1])
r(E0,"class kv {\n  constructor(e, t, n) {",air+"class kv {\n  constructor(e, t, n) {")
r(E0,"this.scene = new _n(this.SW, this.SH, { type: i, samples: n >= 1 ? 4 : 0, depthBuffer: !0, generateMipmaps: !0, minFilter: mn, magFilter: ut });","this.scene = new _n(this.SW, this.SH, { type: i, samples: n >= 1 ? 4 : 0, depthBuffer: !0, minFilter: ut, magFilter: ut, depthTexture: new ss(this.SW, this.SH) });")
r(E0,"const a = (o, l) => new Vt({ vertexShader: Lv, fragmentShader: o, uniforms: l, depthTest: !1, depthWrite: !1 });\n","const a = (o, l) => new Vt({ vertexShader: Lv, fragmentShader: o, uniforms: l, depthTest: !1, depthWrite: !1 });\n    AIR.make(this, a);\n")
F[E0]=F[E0].replace("uScene: { value: this.scene.texture }","uScene: { value: this.comp.texture }")
r(E0,"(i.setRenderTarget(this.scene), i.render(e, t));","(i.setRenderTarget(this.scene), i.render(e, t));\n    AIR.run(this, t, this.airSh, this.airK);")
r(E0,"for (const e of [this.scene, this.sig,","for (const e of [this.scene, this.comp, ...this.airR, this.sig,")
r(E0,"this.norender || this.post.render(this.voidView ? this.voidScene : this.scene, f, s.cam));","this.norender || ((this.post.airSh = this.shared), (this.post.airK = this.voidView ? [0, 0, 0] : [0.0042, 0.3025, 1]), this.motes || (this.motes = airMotes(this.scene, this.shared)), this.post.render(this.voidView ? this.voidScene : this.scene, f, s.cam)));")
r(E0,"export {\n","export {\n  airMotes as airMotes,\n")
# ---- level 0 surfaces
r(E0,"  /* two copies of the tile, one shifted, mixed by a slow noise sharpened by the pile height: no repeat to find */","""  /* near your feet the pile has depth: look along the view ray until it meets a tuft */
  { float dn = length(cameraPosition - vP); if (dn < 3.6 && V.y > 0.12) { vec2 st = -V.xz / V.y * (0.0075 / 0.3048) / 7.0; float hgt = 1.0, fade = 1.0 - smoothstep(2.2, 3.6, dn); vec2 du = vec2(0.0); for (int i = 0; i < 7; i++) { hgt -= 1.0 / 7.0; if (textureLod(uO, uv + du, 0.0).b > hgt) break; du += st; } uv += du * fade; } }
  /* two copies of the tile, one shifted, mixed by a slow noise sharpened by the pile height: no repeat to find */""")
r(E0,"  float spot = smoothstep(0.80, 0.86, s3.g * 0.7 + s2.r * 0.3); alb *= 1.0 - 0.38 * spot;\n","""  float spot = smoothstep(0.80, 0.86, s3.g * 0.7 + s2.r * 0.3); alb *= 1.0 - 0.38 * spot;
  /* it came on rolls twelve feet wide. the seams have opened a hair, and here and there it has let go of the glue and buckled into a long low ripple */
  float rl = abs(fract(vP.x / 3.6576 + 0.31) - 0.5) * 3.6576, rs = 1.8288 - rl; float seam = 1.0 - smoothstep(0.0015, 0.0055, rs + (o1.b - 0.5) * 0.003); alb *= 1.0 - 0.42 * seam; alb *= 1.0 - 0.08 * (1.0 - smoothstep(0.0, 0.05, rs));
  float bk = smoothstep(0.60, 0.78, s1.g), bw = vP.z * 0.8 + (s2.r - 0.5) * 2.2; float bx = (fract(bw / 1.7) - 0.5) * 1.7; float rip = -bx * exp(-bx * bx * 95.0) * 7.5 * bk;
""")
r(E0,"  vec3 N = normalize(vec3(nt.x, nt.z * mix(1.0, 2.2, damp), nt.y));\n","  vec3 N = normalize(vec3(nt.x, nt.z * mix(1.0, 2.2, damp), nt.y + rip)); alb *= 1.0 - 0.10 * smoothstep(0.0, 0.25, abs(rip));\n")
r(E0,"  /* scuffs at trolley height */","""  /* the paste has failed in places: the paper has gone a little slack on the wall, only just enough to catch the light, and where one has torn there's grey board behind it */
  { vec2 q = vec2(along * 0.31, vP.y * 0.13) + Ng.xz * 0.7; float bl = smoothstep(0.70, 0.95, sm(q).g); if (bl > 0.0) { vec2 e = vec2(0.02, 0.0); vec2 w = vec2(along * 0.34, vP.y * 0.09) + Ng.zx; float h0 = sm(w).r, hx = sm(w + e.xy).r, hy = sm(w + e.yx).r; nt.xy += vec2(h0 - hx, h0 - hy) * 0.32 * bl; }
    float tear = smoothstep(0.945, 0.957, sm(vec2(along * 0.115, vP.y * 0.17) + Ng.xz * 1.9).b * 0.8 + sm(vec2(along, vP.y) * 0.9).r * 0.2); float lip = smoothstep(0.930, 0.945, sm(vec2(along * 0.115, vP.y * 0.17) + Ng.xz * 1.9).b * 0.8 + sm(vec2(along, vP.y) * 0.9).r * 0.2) * (1.0 - tear);
    alb = mix(alb, vec3(0.52, 0.45, 0.30) * (0.8 + 0.4 * s2.r), tear); alb *= 1.0 + 0.22 * lip; nt.xy *= 1.0 - 0.7 * tear; orh.g = mix(orh.g, 0.92, tear); }
  /* hands, on the way round a corner */
  { float hd = smoothstep(0.70, 0.86, sm(vec2(along * 0.23, 0.4) + Ng.xz).g) * smoothstep(0.32, 0.0, abs(vP.y - 1.18)) * (0.5 + 0.5 * sm(vec2(along, vP.y) * 1.7).b); alb *= mix(vec3(1.0), vec3(0.80, 0.77, 0.70), hd * 0.7); orh.g = mix(orh.g, 0.42, hd * 0.6); }
  /* scuffs at trolley height */""")
r(E0,"  /* dust drawn in along the grid by the air handling */","""  /* mineral fibre drinks. each tile has sagged by its own few millimetres, so the light rolls across it, and one edge has dropped off the tee */
  { vec2 k = f - 0.5; float sag = (0.3 + 0.7 * hash12(cell + 4.4)) * (h2 < 0.35 ? 1.0 : 0.35); vec2 tl = (hash22(cell + 11.0) - 0.5) * 0.10; alb *= 1.0 - sag * 0.10 * (0.5 - dot(k, k) * 2.0) + dot(k, tl) * 0.9; vec3 nt = texture2D(uN, uv).rgb * 2.0 - 1.0; alb *= 1.0 + nt.x * 0.10 + nt.y * 0.06;
    float gap = step(0.90, hash12(cell + 6.1)); vec2 sd = hash22(cell + 2.7); float eg = sd.x < 0.5 ? (sd.y < 0.5 ? f.x : 1.0 - f.x) : (sd.y < 0.5 ? f.y : 1.0 - f.y); alb *= 1.0 - gap * 0.75 * (1.0 - smoothstep(0.006, 0.030, eg)); }
  /* dust drawn in along the grid by the air handling */""")
r(E0,"  /* lambertian-ish, a little brighter straight on */","""  /* the acrylic has gone yellow toward the ends, and thirty years of flies got in and never got out */
  { float hf = hash12(floor(vP.xz / 0.61) + 3.7); vec2 q = vUv - vec2(0.5); q += 0.02 * vec2(hash12(floor(vUv * 26.0) + hf), hash12(floor(vUv * 26.0) + hf + 5.0)); vec2 g = floor(vUv * vec2(15.0, 26.0)), fl = fract(vUv * vec2(15.0, 26.0)) - 0.5; float dens = smoothstep(0.55, 0.05, abs(vUv.y - (hf < 0.5 ? 0.12 : 0.88))) * 0.5 + 0.03; float bug = step(1.0 - dens * 0.32 * step(0.35, hf), hash12(g + hf * 91.0)); vec2 bo = (vec2(hash12(g + 1.3), hash12(g + 7.9)) - 0.5) * 0.5; float ba = hash12(g + 4.4) * 6.283; vec2 bd = fl - bo; bd = vec2(cos(ba) * bd.x - sin(ba) * bd.y, sin(ba) * bd.x + cos(ba) * bd.y); pat *= 1.0 - 0.62 * bug * (1.0 - smoothstep(0.05, 0.13, length(bd * vec2(1.0, 2.1)))); pat *= 1.0 - 0.10 * smoothstep(0.32, 0.5, abs(q.y)); }
  /* lambertian-ish, a little brighter straight on */""")
# ---- the floor
i=F[E0].index("const ys = { odds: 180"); j=F[E0].index("  qi = (r, e, t) => {",i)
F[E0]=F[E0][:i]+"""/* the weak spots. every fifteen to thirty metres or so there's a place where the floor isn't quite sure of itself. you cross it, it is asked
   once, and one time in five it lets go. the other four it only gives a little under your foot. nothing here runs per frame except counting metres */
const ys = { odds: 5, gap: [15, 30], settle: 18, first: 9, near: 6 },
"""+F[E0][j:]
r(E0,"  sx = 0;\n  sz = 0;\n  odds = ys.odds;","  sx = 0;\n  sz = 0;\n  next = ys.first + Math.random() * 14;\n  soft = -1;\n  softs = 0;\n  odds = ys.odds;")
a=F[E0].index("    if (((this.t += e), this.state === \"idle\")) {"); b=F[E0].index("    if (this.state === \"armed\") {",a)
F[E0]=F[E0][:a]+"""    this.t += e;
    if (this.soft >= 0) this.give(e);
    if (this.state === "idle") {
      if (n.t < ys.settle) return;
      this.walked += t;
      if (this.walked < this.next || !this.eligible()) return;
      /* one weak spot, one question */
      ((this.walked = 0), (this.next = ys.gap[0] + Math.random() * (ys.gap[1] - ys.gap[0])), (this.lastRoll = n.t), this.rolls++);
      if (Math.random() * this.odds < 1) this.win("weak spot " + this.rolls);
      else ((this.soft = 0), this.softs++, (this.sx = i.x), (this.sz = i.z), this.log.push({ t: n.t, what: "weak spot " + this.rolls + " held" }));
      return;
    }
"""+F[E0][b:]
r(E0,"  force() {\n    this.state === \"idle\" && this.win(\"forced\");\n  }","""  force() {
    this.state === "idle" && this.win("forced");
  }
  /* walking, nothing else going on, not at the way out, and room in front of you */
  eligible() {
    const n = this.h,
      i = n.rig;
    if (i.speed < 0.5 || i.lock || (n.events && n.events.live.some((h) => h.def.tier >= 2))) return !1;
    if (n.door && n.door.placed && (n.door.x - i.x) ** 2 + (n.door.z - i.z) ** 2 < ys.near * ys.near) return !1;
    return i.ray(n.region, -Math.sin(i.yaw), -Math.cos(i.yaw), 3) > 1.2;
  }
  /* it held. the pile slides an inch, something under it creaks, and it's carpet again. you never lose the controls */
  give(e) {
    const n = this.h,
      i = n.rig,
      a = n.audio,
      s = (this.soft += e),
      k = Math.sin(Math.min(1, s / 1.1) * Math.PI);
    if (this.state !== "idle" || s >= 1.1) {
      ((this.soft = -1), this.state === "idle" && (n.shared.uSink.value.set(0, 0, 0, 0), (i.fallY = 0)));
      return;
    }
    (n.shared.uSink.value.set(this.sx, this.sz, 0.28 + 0.3 * k, 0.34 * k), (i.fallY = -0.035 * k * k));
    s - e <= 0 && ((i.kickV -= 0.12), a.live && a.shot("wet" + Math.floor(Math.random() * 8), i.x, 0.02, i.z, 0.9, 0.55, 0.3, 1500));
  }""")
r(E0,"((this.state = \"failed\"), this.log.push({ t: this.h.t, what: \"level 1 failed: \" + t }));","((this.state = \"idle\"), (this.walked = 0), this.log.push({ t: this.h.t, what: \"level 1 failed: \" + t }));")
r(E0,"noclipInfo: () => ({ state: this.noclip.state, rolls: this.noclip.rolls,","noclipInfo: () => ({ state: this.noclip.state, rolls: this.noclip.rolls, softs: this.noclip.softs, next: this.noclip.next, walked: this.noclip.walked,")
# you see it go: the hole opens past your feet, and your head drops to look at it
r(E0,"(o.set(this.sx, this.sz, 0.35 + 0.9 * qi(0, 0.9, s), qi(0, 0.5, s)),","(o.set(this.sx, this.sz, 0.4 + 2.3 * qi(0, 0.95, s), qi(0, 0.55, s)),\n        s < 0.95 && i.pitchT > -0.96 && (i.pitchT += (-0.98 - i.pitchT) * Math.min(1, e * 8)),")
r(E0,"sinkK = uSink.w * (1.0 - smoothstep(0.05, uSink.z, r));","r += (sm(vP.xz * 0.35 + uTime * 0.02).r - 0.5) * 0.35 * uSink.w; sinkK = uSink.w * (1.0 - smoothstep(0.05 + uSink.z * 0.42 * uSink.w * uSink.w, uSink.z, r));")
r(E0,"  c *= 1.0 - 0.92 * sinkK * sinkK;","  /* the lip catches a little light as it stretches, then there's nothing under it */\n  c *= 1.0 + 0.35 * uSink.w * sinkK * (1.0 - sinkK) * 4.0 * step(0.5, uSink.w); c *= 1.0 - 0.985 * sinkK * sinkK;")
# ---- level 1
r(E1,"  u as ls,\n} from \"./chunk-DzztkRuy.js\";","  u as ls,\n  airMotes as airMotes,\n} from \"./chunk-DzztkRuy.js\";")
r(E1,"      s.norender || s.post.render(this.scene, h, a.cam));","      s.norender || ((s.post.airSh = this.shared), (s.post.airK = [0.012, 0.36, 1]), this.motes || (this.motes = airMotes(this.scene, this.shared, 340)), s.post.render(this.scene, h, a.cam)));")
r(E1,"        (g.z += (m[2] * M + m[3] * 0.42 * M * 0.4 - g.z) * 0.25));\n","""        (g.z += (m[2] * M + m[3] * 0.42 * M * 0.4 - g.z) * 0.25));
      /* what you can't see the end of is still full of the same lit air: the openings at the far end of a hall fade into it instead of showing black holes */
      const V = (1 - Math.exp(-g.w * d.w)) * 0.5;
      (d.set(22e-5 + g.x * V, 23e-5 + g.y * V, 24e-5 + g.z * V, d.w), this.scene.background.setRGB(d.x, d.y, d.z));
""")
r(E1,"float damp = smoothstep(0.66, 0.76, s2.g * 0.6 + s3.r * 0.4) * (vTag > 0.5 ? 0.35 : 1.0);","float damp = smoothstep(0.60, 0.76, s2.g * 0.6 + s3.r * 0.4) * (vTag > 0.5 ? 0.35 : 1.0);")
# worn aggregate and trowel marks close to the camera; hairline map cracking
r(E1,"  /* sawn control joints every 4.2 m","""  { float nd = length(cameraPosition - vP); if (nd < 7.0) { float fk = 1.0 - smoothstep(3.0, 7.0, nd); vec2 gc = floor(p * 95.0), gf = fract(p * 95.0) - 0.5; float gh = hash12(gc); float ex = smoothstep(0.52, 0.74, s2.r * 0.6 + s3.g * 0.4); float st = step(0.72, gh) * (1.0 - smoothstep(0.16, 0.42, length(gf - (hash22(gc) - 0.5) * 0.3))) * ex * fk; alb = mix(alb, alb * mix(vec3(0.62, 0.60, 0.58), vec3(1.42, 1.36, 1.25), hash12(gc + 3.0)), st * 0.8);
      float c1 = vn(p * 3.1 + 9.0) + 0.4 * vn(p * 9.0), cm = smoothstep(0.55, 0.8, s1.b); alb *= 1.0 - 0.42 * (1.0 - smoothstep(0.0, 0.012, abs(c1 - 0.7))) * cm * fk; } }
  /* sawn control joints every 4.2 m""")
# ---- the baker: rounder pipes, and cable trays down some of the lanes
r(BK,"m = o.kind === H0 ? 4 : o.kind === $t ? 6 : o.kind === K0 ? 16 : o.r > 0.05 ? 12 : 8;","m = o.kind === H0 ? 4 : o.kind === $t ? 9 : o.kind === K0 ? 24 : o.r > 0.05 ? 20 : 12;")
r(BK,"        c = 8,\n        E = 5;","        c = 14,\n        E = 8;")
r(BK,"(A(C, m, U, tt, I, Y, o.r, 12, o.paint, o.id, 9, !0),","(A(C, m, U, tt, I, Y, o.r, 20, o.paint, o.id, 9, !0),")
r(BK,"A(C, m, U, tt, I, Y, o.r, 12, o.kind === b0 ? 1 : o.paint, o.id, 9, !0);","A(C, m, U, tt, I, Y, o.r, 20, o.kind === b0 ? 1 : o.paint, o.id, 9, !0);")
r(BK,"        const at = g - (H ? 0.3 : 0.2) - u0;\n","""        /* a cable tray keeping the main company down one lane in two: two rails, rungs, whatever was pulled through it, and a trapeze every couple of metres */
        if (n.h(l, i, 781) < 0.5) {
          const o_ = W + 1.15,
            y_ = v + 0.03,
            q_ = (t, h, off) => (i === 0 ? [t, h, o_ + off] : [o_ + off, h, t]);
          for (let t = L; t <= O; t++) {
            const [ci, cj] = i === 0 ? [t, Math.floor(o_ / 1.2)] : [Math.floor(o_ / 1.2), t];
            if (!pt(n.kind(ci, cj))) continue;
            const t0 = Math.max(t * 1.2, X),
              t1 = Math.min((t + 1) * 1.2, N);
            if (t1 - t0 < 0.05) continue;
            const R_ = (a, b, h, off, r_, paint, kind) => {
              const p0 = q_(a, h, off),
                p1 = q_(b, h, off);
              B(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], r_, kind, paint);
            };
            (R_(t0, t1, y_, -0.15, 0.022, 1, H0), R_(t0, t1, y_, 0.15, 0.022, 1, H0));
            R_(t0, t1, y_ + 0.012, -0.085, 0.021, 2, $t);
            R_(t0, t1, y_ + 0.009, -0.035, 0.016, 2, $t);
            n.h(l, i, 782) < 0.7 && R_(t0, t1, y_ + 0.017, 0.02, 0.026, n.h(l, i, 783) < 0.5 ? 2 : 9, $t);
            n.h(l, i, 784) < 0.6 && R_(t0, t1, y_ + 0.006, 0.075, 0.011, 8, $t);
            for (const f of [0.25, 0.75]) {
              const a = q_(t0 + (t1 - t0) * f, y_ - 0.014, -0.15),
                b = q_(t0 + (t1 - t0) * f, y_ - 0.014, 0.15);
              B(a[0], a[1], a[2], b[0], b[1], b[2], 0.009, H0, 1);
            }
            if (Zt(t, 2) === 0) {
              const m_ = (t0 + t1) / 2,
                a = q_(m_, y_ - 0.035, -0.21),
                b = q_(m_, y_ - 0.035, 0.21);
              B(a[0], a[1], a[2], b[0], b[1], b[2], 0.02, H0, 1);
              for (const s_ of [-0.19, 0.19]) {
                const e_ = q_(m_, y_ - 0.05, s_);
                B(e_[0], e_[1], e_[2], e_[0], n.slab(ci, cj) || g, e_[2], eo, H0, 1);
              }
            }
          }
        }
        const at = g - (H ? 0.3 : 0.2) - u0;
""")
for k,v in F.items():
    open('/tmp/'+k+'.js','w').write(v)
    e=subprocess.run(['npx','esbuild','/tmp/'+k+'.js','--minify','--format=esm','--target=es2022','--legal-comments=none','--outfile='+O+k+'.js','--allow-overwrite','--log-level=error'],cwd='/home/claude/cs',capture_output=True,text=True); print(k,e.returncode,e.stderr[:800])
