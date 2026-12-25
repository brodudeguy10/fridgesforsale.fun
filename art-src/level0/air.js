/* ---- the air, and what touches what (dec 2026) ----
   added on top of the camera, before the lens and the tape: contact shadows from the depth buffer, light scattered by dust on its way
   to you (solved exactly for each fixture, not faked with a blur), and the dust itself. both levels use it */
const AIR_AO = `
varying vec2 vUv; uniform sampler2D uD; uniform mat4 uIP, uP; uniform vec2 uT;
vec3 pos(vec2 uv){ vec4 p = uIP * vec4(uv * 2.0 - 1.0, texture2D(uD, uv).r * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
void main(){ float d0 = texture2D(uD, vUv).r; vec3 p = pos(vUv); if (d0 > 0.99999 || -p.z > 40.0) { gl_FragColor = vec4(1.0, min(1.0, -p.z / 80.0), 0.0, 1.0); return; }
  vec3 a = pos(vUv + vec2(uT.x, 0.0)) - p, b = p - pos(vUv - vec2(uT.x, 0.0)), c = pos(vUv + vec2(0.0, uT.y)) - p, d = p - pos(vUv - vec2(0.0, uT.y));
  vec3 n = normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d));
  float an = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))), R = 0.42, o = 0.0, o2 = 0.0; float r1 = min(R * uP[1][1] * 0.5 / -p.z, 0.30);
  for (int i = 0; i < 16; i++) { float t = (float(i) + 0.5) / 16.0, q = an + float(i) * 2.39996; t *= t; vec3 s = pos(vUv + vec2(cos(q) * uP[0][0] / uP[1][1], sin(q)) * r1 * t) - p; float l = length(s); o += max(0.0, dot(n, s) / max(l, 1e-3) - 0.06) * (1.0 - smoothstep(R * 0.4, R * 1.4, l)); }
  gl_FragColor = vec4(clamp(1.0 - o / 16.0 * 2.1, 0.0, 1.0), min(1.0, -p.z / 80.0), 0.0, 1.0); }`,
  AIR_BL = `
varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uT;
void main(){ vec2 c = texture2D(uTex, vUv).rg; float s = c.r, w = 1.0; for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 q = texture2D(uTex, vUv + uT * float(i)).rg; float k = exp(-abs(q.g - c.g) * 260.0 / (1.0 + c.g * 30.0)) * (1.0 - abs(float(i)) * 0.2); s += q.r * k; w += k; } gl_FragColor = vec4(s / w, c.g, 0.0, 1.0); }`,
  AIR_SC = `
#define NL 16
varying vec2 vUv; uniform sampler2D uD; uniform mat4 uIVP; uniform vec3 uCam; uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform vec4 uAir;
void main(){ vec4 q = uIVP * vec4(vUv * 2.0 - 1.0, texture2D(uD, vUv).r * 2.0 - 1.0, 1.0); vec3 v = q.xyz / q.w - uCam; float D = min(length(v), 40.0); v = normalize(v); vec3 s = vec3(0.0);
  for (int i = 0; i < NL; i++) { float pw = abs(uL[i].w); if (pw <= 0.0) continue; vec3 o = uL[i].xyz - uCam; float b = dot(o, v), h = sqrt(max(dot(o, o) - b * b, 0.02)); h = max(h, 0.16);
    /* closest point of the ray to the lamp, kept inside the part you can see: how much the lamp shines that way (they throw light down) */
    vec3 c = v * clamp(b, 0.0, D) - o; float dn = -c.y / max(length(c), 0.05), e = uL[i].w < 0.0 ? 0.6 : smoothstep(-0.15, 0.75, dn);
    float far = 1.0 - smoothstep(6.0, 11.0, length(c)); s += uLC[i] * (pw * uAir.y * e * far * (atan((D - b) / h) + atan(b / h)) / h); }
  gl_FragColor = vec4(s * uAir.x / 12.566, 1.0); }`,
  AIR_MX = `
varying vec2 vUv; uniform sampler2D uTex, uA, uS; uniform vec4 uAir;
void main(){ vec3 c = texture2D(uTex, vUv).rgb; float a = texture2D(uA, vUv).r; vec3 s = texture2D(uS, vUv).rgb; float l = dot(c, vec3(0.3, 0.6, 0.1)); gl_FragColor = vec4(c * mix(1.0, a, uAir.z * (1.0 - smoothstep(0.12, 0.5, l))) + s, 1.0); }`,
  MOTE_V = `
#define NL 16
uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform float uTime, uPx, uGain; varying vec3 vC; varying float vA; attribute vec4 seed;
void main(){ vec3 B = vec3(5.0, 2.6, 5.0); vec3 p = seed.xyz * B + vec3(sin(uTime * 0.21 + seed.w * 40.0) * 0.25 + uTime * 0.013, -uTime * 0.02 * (0.4 + seed.w) + sin(uTime * 0.37 + seed.w * 90.0) * 0.07, cos(uTime * 0.17 + seed.w * 60.0) * 0.25);
  vec3 c = vec3(cameraPosition.x, 1.3, cameraPosition.z); p = mod(p - c + B * 0.5, B) - B * 0.5 + c; vC = vec3(0.0);
  for (int i = 0; i < NL; i++) { vec3 d = uL[i].xyz - p; float d2 = max(dot(d, d), 0.3); vC += uLC[i] * abs(uL[i].w) / d2 * (1.0 - smoothstep(4.0, 7.0, sqrt(d2))); }
  vec4 v = viewMatrix * vec4(p, 1.0); float z = -v.z; vA = smoothstep(0.25, 0.7, z) * (1.0 - smoothstep(1.8, 2.5, z)) * (0.35 + 0.65 * seed.w * seed.w); vC *= uGain; gl_PointSize = clamp(uPx * (0.0016 + 0.0022 * seed.w) / z, 1.0, 5.0); gl_Position = projectionMatrix * v; }`,
  MOTE_F = `
varying vec3 vC; varying float vA; void main(){ vec2 d = gl_PointCoord - 0.5; float k = smoothstep(0.5, 0.1, length(d)); gl_FragColor = vec4(vC * vA * k, 1.0); }`;
const airMotes = (scene, sh, n = 260) => {
  const g = new airGeo(), a = new Float32Array(n * 4); let s = 7; for (let i = 0; i < a.length; i++) a[i] = (s = (s * 16807) % 2147483647) / 2147483647;
  g.setAttribute("position", new airAttr(new Float32Array(n * 3), 3)); g.setAttribute("seed", new airAttr(a, 4));
  const m = new Vt({ vertexShader: MOTE_V, fragmentShader: MOTE_F, transparent: !0, depthWrite: !1, blending: 2, uniforms: { uL: sh.uL, uLC: sh.uLC, uTime: sh.uTime, uPx: { value: 1500 }, uGain: { value: 0.01 } } });
  const p = new airPoints(g, m); p.frustumCulled = !1; p.renderOrder = 9; scene.add(p); return p;
};
const AIR = {
  make(post, mk) { const w = post.SW, h = post.SH, i = rn, r = (a, b) => new _n(a, b, { type: i, depthBuffer: !1, minFilter: ut, magFilter: ut });
    post.comp = new _n(w, h, { type: i, depthBuffer: !1, generateMipmaps: !0, minFilter: mn, magFilter: ut }); post.airR = [r(w >> 1, h >> 1), r(w >> 1, h >> 1), r(w >> 2, h >> 2)];
    const L = Array.from({ length: 16 }, () => new Ze(0, -100, 0, 0)), C = Array.from({ length: 16 }, () => new z(1, 1, 1));
    post.air = { L, C, uAir: new Ze(0, 0, 0, 0), ip: new airM4(), ivp: new airM4(), cam: new z() }; const A = post.air, D = { value: post.scene.depthTexture };
    Object.assign(post.m, { aAo: mk(AIR_AO, { uD: D, uIP: { value: A.ip }, uP: { value: new airM4() }, uT: { value: new Ue(1 / w, 1 / h) } }), aBl: mk(AIR_BL, { uTex: { value: null }, uT: { value: new Ue() } }), aSc: mk(AIR_SC, { uD: D, uIVP: { value: A.ivp }, uCam: { value: A.cam }, uL: { value: L }, uLC: { value: C }, uAir: { value: A.uAir } }), aMx: mk(AIR_MX, { uTex: { value: post.scene.texture }, uA: { value: post.airR[0].texture }, uS: { value: post.airR[2].texture }, uAir: { value: A.uAir } }) }); },
  /* sh: the level's shared uniforms. k: scattering per metre, lens area over pi, contact strength */
  run(post, cam, sh, k) { const A = post.air, m = post.m; A.uAir.set(k[0], k[1], k[2], 0); A.ip.copy(cam.projectionMatrixInverse); A.ivp.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); A.cam.setFromMatrixPosition(cam.matrixWorld); m.aAo.uniforms.uP.value.copy(cam.projectionMatrix);
    for (let i = 0; i < 16; i++) { const a = sh.uL.value[i], c = sh.uLC.value[i]; a ? (A.L[i].copy(a), A.C[i].copy(c)) : A.L[i].set(0, -100, 0, 0); }
    const [a, b, s] = post.airR; post.pass(m.aAo, a); m.aBl.uniforms.uTex.value = a.texture; m.aBl.uniforms.uT.value.set(2 / post.SW, 0); post.pass(m.aBl, b); m.aBl.uniforms.uTex.value = b.texture; m.aBl.uniforms.uT.value.set(0, 2 / post.SH); post.pass(m.aBl, a); post.pass(m.aSc, s); post.pass(m.aMx, post.comp); },
};
