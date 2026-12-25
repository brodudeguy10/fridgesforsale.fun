/* =====================================================================================================================
   HD: the other renderer. the ps2 one is untouched and one menu row away (OPTIONS > GRAPHICS).
   the ps2 look multiplies colours the way the console did, straight in screen space. this one works in linear light and
   high dynamic range: every surface gets a normal map and a roughness, the nearest streetlights are real lights with real
   highlights, your headlights are real headlights, and the picture is tone mapped at the end.
   three.js names inside the bundle: R Mesh, In Group, Fn Object3D, zr BufferGeometry, wr BufferAttribute, Dr Float32BufferAttribute,
   I Vector3, It Vector2, nn Vector4, L Color, cn Matrix4, Po ShaderMaterial, _i MeshBasicMaterial, an WebGLRenderTarget, Ps/zs cameras,
   Aa DepthTexture, tn Texture, ka CanvasTexture, ea InstancedMesh
   ===================================================================================================================== */
var HDN = 8, HDH = 3;
var HD = {
  on: false, q: 2, auto: true, tex: {}, man: {}, models: {}, lod: {}, meta: {}, wheels: {}, wheelsLod: {}, props: {}, anis: 8, cars: [], noise: null,
  u: {
    lp: { value: Array.from({ length: HDN }, () => new nn(0, -500, 0, 1)) }, lc: { value: Array.from({ length: HDN }, () => new I()) },
    hp: { value: Array.from({ length: HDH * 2 }, () => new nn(0, -500, 0, 0)) }, hd: { value: Array.from({ length: HDH }, () => new I(0, 0, -1)) }, hc: { value: Array.from({ length: HDH }, () => new I(1, .93, .8)) },
    sm: { value: null }, sk: { value: 0 }, sM: { value: new cn() }, sP: { value: new I(0, -500, 0) }, px: { value: new It(1, 1) }, room: { value: 0 }, damp: { value: 0 },
  },
};
/* what each level of detail buys */
HD.levels = [
  { name: 'LOW', scale: .7, msaa: 0, ao: 0, shadow: 0, refl: .25, cube: 32, hud: 720, heads: 1, lod0: 0 },
  { name: 'MEDIUM', scale: .85, msaa: 2, ao: 0, shadow: 512, refl: .35, cube: 64, hud: 720, heads: 1, lod0: 1 },
  { name: 'HIGH', scale: 1, msaa: 4, ao: 1, shadow: 1024, refl: .5, cube: 128, hud: 900, heads: 3, lod0: 1 },
  { name: 'ULTRA', scale: 1, msaa: 4, ao: 1, shadow: 2048, refl: .75, cube: 128, hud: 1080, heads: 3, lod0: 9 },
];
HD.L = () => HD.levels[HD.q];
HD.start = function (s, gl) {
  let q = null; try { const p = new URLSearchParams(location.search); q = p.get('gfx'); if (p.has('hdq')) { HD.q = +p.get('hdq'); HD.force = 1; } } catch (e) {}
  const mode = q || s.gfx || 'ps2'; HD.on = mode !== 'classic'; HD.crt = mode !== 'hd';
  const touch = matchMedia('(pointer: coarse)').matches;
  if (!HD.force) { HD.auto = !s.hdq || s.hdq === 'auto'; HD.q = HD.auto ? (touch ? 0 : 2) : Math.max(0, ['low', 'medium', 'high', 'ultra'].indexOf(s.hdq)); } else HD.auto = false;
  if (HD.on && !(gl.getContext().getExtension('EXT_color_buffer_float') || gl.getContext().getExtension('EXT_color_buffer_half_float'))) HD.on = false;     // no hdr targets: the ps2 one it is
  if (!HD.on) return;
  HD.anis = Math.min(8, gl.capabilities.getMaxAnisotropy());
  /* sprites are sized for the window. a field has far fewer pixels to put them in */
  HD.ptScale = { value: 1 };
  if (HD.crt) xa.prototype.onBeforeCompile = function (s) { s.uniforms.hdPt = HD.ptScale; s.vertexShader = 'uniform float hdPt;\n' + s.vertexShader.replace('gl_PointSize = size;', 'gl_PointSize = size;\n#ifdef USE_SIZEATTENUATION\ngl_PointSize *= hdPt;\n#endif'); };
  /* everything three draws for us with its own materials (sprites, signs, halos, sky) was painted in screen colours: take them to linear light on the way out */
  dc.colorspace_fragment = 'gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.2))*1.25;';
  dc.fog_fragment = '#ifdef USE_FOG\n#ifdef FOG_EXP2\nfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );\n#else\nfloat fogFactor = smoothstep( fogNear, fogFar, vFogDepth );\n#endif\ngl_FragColor.rgb = mix( gl_FragColor.rgb, pow(fogColor, vec3(2.2)), fogFactor );\n#endif';
};
/* the settings the ps2 look needs and this one doesn't */
/* the default: everything new, seen through the old console. the scene is drawn new, then goes down the same cable as before (fields, dither, frame blend, s-video, scanlines) */
HD.settings = s => HD.on && HD.crt ? { ...s, wobble: false, clut: false } : HD.on ? { ...s, video: 'component', field: false, dither: false, wobble: false, trails: false, filter: 'bilinear', res: 'native', clut: false } : s;

HD.lin = c => new L(Math.pow(Math.max(0, c.r), 2.2), Math.pow(Math.max(0, c.g), 2.2), Math.pow(Math.max(0, c.b), 2.2));
HD.half = 1016; /* HalfFloatType */

/* ------------------------------------------------------------------------------------------------ light, shared by everything */
HD.glsl = `
#define NL ${HDN}
#define NH ${HDH}
#define HPI 3.14159265
uniform vec4 uNLp[NL]; uniform vec3 uNLc[NL]; uniform vec4 uHp[NH*2]; uniform vec3 uHd[NH]; uniform vec3 uHc[NH];
uniform sampler2D tSh; uniform float uShK; uniform mat4 uShM; uniform vec3 uShP;
float hsh(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y)*p3.z); }
float D_ggx(float nh, float a){ float a2 = a*a, d = nh*nh*(a2 - 1.0) + 1.0; return a2/(HPI*d*d); }
float V_ggx(float nl, float nv, float a){ float k = a*0.5; return 0.25/((nl*(1.0 - k) + k)*(nv*(1.0 - k) + k)); }
vec3 F_s(vec3 f0, float vh){ return f0 + (1.0 - f0)*pow(1.0 - vh, 5.0); }
vec3 spec1(vec3 N, vec3 V, vec3 L, float a, vec3 f0){ vec3 H = normalize(L + V); float nl = max(dot(N, L), 0.0), nv = max(dot(N, V), 0.03), nh = max(dot(N, H), 0.0); return min(D_ggx(nh, a)*V_ggx(nl, nv, a), 60.0)*nl*F_s(f0, max(dot(V, H), 0.0)); }
/* the lens of a dipped headlight: a wide flat pool that cuts off above the horizon, and a hot spot down the road */
float headCone(vec3 dir, vec3 L){
  vec3 rt = normalize(vec3(-dir.z, 0.0, dir.x)); vec3 up = cross(rt, dir); vec3 l = -L; float f = dot(l, dir); if (f < 0.1) return 0.0;
  float x = dot(l, rt)/f, y = dot(l, up)/f;
  float wide = exp(-x*x*3.4)*smoothstep(-0.95, -0.10, y)*smoothstep(0.075, -0.015, y), hot = exp(-(x*x*26.0 + (y + 0.055)*(y + 0.055)*240.0));
  return wide*0.55 + hot*1.9;
}
float carShadow(vec3 P){
  if (uShK < 0.01) return 1.0;
  vec4 q = uShM*vec4(P, 1.0); if (q.w <= 0.0) return 1.0; vec3 c = q.xyz/q.w*0.5 + 0.5; if (c.x < 0.01 || c.x > 0.99 || c.y < 0.01 || c.y > 0.99) return 1.0;
  float s = 0.0, r = hsh(gl_FragCoord.xy)*6.2832; float px = 1.6/1024.0;
  for (int i = 0; i < 8; i++) { float a = r + float(i)*2.399, d = sqrt((float(i) + 0.5)/8.0)*px*2.6; s += step(q.w, texture2D(tSh, c.xy + vec2(cos(a), sin(a))*d).r + 0.10); }
  float edge = smoothstep(0.0, 0.12, min(min(c.x, 1.0 - c.x), min(c.y, 1.0 - c.y)));
  return 1.0 - (1.0 - s/8.0)*edge*uShK;
}
`;
HD.lightU = u => { u.uNLp = HD.u.lp; u.uNLc = HD.u.lc; u.uHp = HD.u.hp; u.uHd = HD.u.hd; u.uHc = HD.u.hc; u.tSh = HD.u.sm; u.uShK = HD.u.sk; u.uShM = HD.u.sM; u.uShP = HD.u.sP; };

/* ------------------------------------------------------------------------------------------------ the world */
HD.world = function (e, t) {
  const nr = e.map && e.map.userData && e.map.userData.nr || null, wet = e.wet || 0, emit = !!(e.map && e.emit), rough = e.rough ?? (e.map ? .85 : .55), bump = e.bump ?? 1;
  if (e.map) { e.map.anisotropy = HD.anis; }
  delete t.userData.nr;
  t.onBeforeCompile = s => {
    const u = s.uniforms; HD.lightU(u); u.uWorldTint = Yh.worldTint; u.uWetness = Yh.wetness; u.tRefl = Yh.refl; u.uReflMat = Yh.reflMat; u.uReflOn = Yh.reflOn; u.uWet = { value: wet }; u.uTime = Yh.time; u.tNr = { value: nr }; u.uRough = { value: rough }; u.uBump = { value: bump }; u.uEnvCube = Yh.envCube; u.uCubeOn = Yh.cubeOn; u.uRoom = HD.u.room;
    s.vertexShader = 'varying vec3 vWPos; varying vec3 vHN;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  { vec4 hw = vec4(transformed, 1.0); vec3 hn = normal;
  #ifdef USE_INSTANCING
  hw = instanceMatrix*hw; hn = mat3(instanceMatrix)*hn;
  #endif
  vWPos = (modelMatrix*hw).xyz; vHN = mat3(modelMatrix)*hn; }`);
    s.fragmentShader = HD.glsl + `
uniform float uWetness, uReflOn, uWet, uTime, uRough, uBump, uCubeOn, uRoom; uniform vec3 uWorldTint; uniform mat4 uReflMat; uniform sampler2D tRefl, tNr; uniform samplerCube uEnvCube; varying vec3 vWPos, vHN;
float wnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f); return mix(mix(hsh(i), hsh(i + vec2(1.0, 0.0)), f.x), mix(hsh(i + vec2(0.0, 1.0)), hsh(i + vec2(1.0, 1.0)), f.x), f.y); }
` + s.fragmentShader
      .replace('#include <map_fragment>', `vec3 hAlb = diffuse;
#ifdef USE_MAP
  vec4 hTx = texture2D(map, vMapUv);
  ${wet ? `/* a second, bigger copy of the same texture breaks up the repeat over a long road */
  vec3 hAv = textureLod(map, vMapUv, 9.0).rgb; float hG = dot(texture2D(map, vMapUv*vec2(4.7, 4.3) + 0.31).rgb, vec3(0.333))/max(dot(hAv, vec3(0.333)), 0.02), hM = dot(texture2D(map, vMapUv*0.137 + 0.31).rgb, vec3(0.333))/max(dot(hAv, vec3(0.333)), 0.02); hTx.rgb = mix(hAv, hTx.rgb, 0.52)*mix(1.0, clamp(hG, 0.3, 2.2), 0.55)*mix(1.0, clamp(hM, 0.6, 1.5), 0.25);` : ''}
  hAlb *= hTx.rgb; diffuseColor.a *= hTx.a;
#endif`)
      .replace('#include <color_fragment>', `vec3 hBk = vec3(1.0);
#if defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
  hBk = vColor.rgb;
#endif`)
      .replace('#include <opaque_fragment>', `
  vec3 V = normalize(cameraPosition - vWPos), Ng = normalize(vHN); if (dot(vHN, vHN) < 0.01) Ng = normalize(cross(dFdx(vWPos), dFdy(vWPos))); if (dot(Ng, V) < 0.0) Ng = -Ng;
  vec3 N = Ng; float rg = uRough; vec3 dx = dFdx(vWPos), dy = dFdy(vWPos); float dist = length(cameraPosition - vWPos);
#ifdef USE_MAP
  ${nr ? `vec3 nt = texture2D(tNr, vMapUv).rgb; ${wet ? 'vec3 ntb = texture2D(tNr, vMapUv*vec2(4.7, 4.3) + 0.31).rgb; nt = vec3(nt.rg*0.45 + ntb.rg*0.65 - 0.05, nt.b*0.6 + ntb.b*0.4);' : ''} rg = nt.b; vec2 nxy = (nt.rg*2.0 - 1.0)*uBump*(1.0 - smoothstep(25.0, 90.0, dist)*0.7);
  { vec2 du = dFdx(vMapUv), dv = dFdy(vMapUv); vec3 r1 = cross(dy, Ng), r2 = cross(Ng, dx); vec3 T = r1*du.x + r2*dv.x, B = r1*du.y + r2*dv.y; float im = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12)); N = normalize(T*im*nxy.x + B*im*nxy.y + Ng*1.0); }` : ''}
#endif
  float ePud = 0.0, eWet = 0.0;
#ifdef HWET
  { float low = wnoise(vWPos.xz*0.07)*0.7 + wnoise(vWPos.xz*0.31)*0.3; ePud = smoothstep(0.46, 0.66, low + (wnoise(vWPos.xz*3.1) - 0.5)*0.05); eWet = clamp(uWet*(0.18 + 0.82*uWetness), 0.0, 1.0); ePud *= eWet*step(0.4, Ng.y);
    /* water fills the grain: flat, glossy and darker underneath */
    rg = mix(rg, mix(0.42, 0.045, ePud), clamp(eWet*0.75 + ePud, 0.0, 1.0)); N = normalize(mix(N, Ng, clamp(ePud*1.1 + eWet*0.25, 0.0, 1.0))); }
#endif
  vec3 alb = pow(max(hAlb*uWorldTint, 0.0), vec3(2.2)); alb *= mix(1.0, 0.55, clamp(eWet*0.5 + ePud*0.6, 0.0, 1.0));
  vec3 bk = pow(max(hBk, 0.0), vec3(2.2)); float bl = dot(bk, vec3(0.33));
  float a = max(rg*rg, 0.012); vec3 f0 = vec3(0.04); vec3 sp = vec3(0.0); float dg = 0.0, dn = 0.0;
  for (int i = 0; i < NL; i++) { vec3 d = uNLp[i].xyz - vWPos; float l = length(d); float f = max(0.0, 1.0 - l/uNLp[i].w); if (f <= 0.0) continue; f *= f; vec3 Lv = d/max(l, 0.01); float g = max(dot(Ng, Lv), 0.0), b = max(dot(N, Lv), 0.0); float w = f*dot(uNLc[i], vec3(0.33)); dg += w*(0.25 + 0.75*g); dn += w*(0.25 + 0.75*b);
    /* a streetlight is a panel, not a point: widen the lobe with its size */
    float a2 = clamp(a + 0.22/max(l, 0.5), 0.0, 1.0); sp += uNLc[i]*f*spec1(N, V, Lv, a2, f0)*(a*a)/(a2*a2)*3.0; }
  float sh = carShadow(vWPos);
  float rel = (dn + 0.02)/(dg + 0.02); vec3 col = alb*bk*clamp(mix(1.0, rel, 0.85), 0.35, 1.8)*mix(1.0, sh, 0.8);
  sp *= sh*clamp(bl*6.0, 0.0, 1.0);
  /* headlights */
  for (int i = 0; i < NH; i++) { if (uHp[i*2].w <= 0.0) continue;
    for (int k = 0; k < 2; k++) { vec4 hp = uHp[i*2 + k]; vec3 d = hp.xyz - vWPos; float l2 = dot(d, d); if (l2 > 6400.0) continue; float l = sqrt(l2); vec3 Lv = d/l; float c = headCone(uHd[i], Lv); if (c < 0.002) continue;
      float at = hp.w*c/(l2*0.35 + 32.0)*(1.0 - smoothstep(50.0, 80.0, l)); float nl = max(dot(N, Lv), 0.0); nl = nl*0.8 + 0.2*step(0.0, dot(Ng, Lv));
      /* tarmac throws a headlight back at you: rough surfaces are brighter at a grazing angle than lambert says */
      float gr = 1.0 + 1.6*pow(1.0 - max(dot(Ng, Lv), 0.0), 4.0)*(1.0 - eWet*0.7);
      col += alb*uHc[i]*at*nl*gr; sp += uHc[i]*at*spec1(N, V, Lv, max(a, 0.02), f0)*0.5; } }
#ifdef HWET
  if (uReflOn > 0.5) {
    vec4 rp = uReflMat*vec4(vWPos, 1.0); vec2 ruv = rp.xy/rp.w; float fr = 0.03 + 0.97*pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
    vec2 wob = (N.xz - Ng.xz)*0.10*(1.0 - ePud) + (vec2(wnoise(vWPos.xz*2.3 + uTime*0.4), wnoise(vWPos.zx*2.1 - uTime*0.35)) - 0.5)*0.006*ePud*uWetness;
    float lod = mix(4.2, 0.4, ePud); vec3 r = vec3(0.0); for (int i = -2; i <= 2; i++) r += textureLod(tRefl, ruv + wob + vec2(0.0, float(i)*mix(0.030, 0.002, ePud)), lod).rgb*(3.0 - abs(float(i))); r /= 9.0;
    float k = clamp((fr*1.5 + 0.03)*(eWet*0.55 + ePud), 0.0, 1.0); col = col*(1.0 - k*0.7) + r*k*1.15;
  }
#endif
  ${emit ? `/* lit windows: the brightest texels are lamps in rooms, not paint. each room a little different, and the glass around them is glass */
  { float mx = max(hTx.r, max(hTx.g, hTx.b)); float e = smoothstep(0.66, 0.82, mx); col = mix(col, pow(hTx.rgb, vec3(2.2))*2.4, e); sp *= 1.0 - e*0.7; }` : ''}
  if (uCubeOn > 0.5 && rg < 0.5) { vec3 Rv = reflect(-V, N); float fr = 0.04 + 0.96*pow(1.0 - max(dot(N, V), 0.0), 5.0); vec3 er = textureLod(uEnvCube, vec3(-Rv.x, Rv.y, Rv.z), rg*7.0).rgb; col += er*fr*(1.0 - smoothstep(0.28, 0.5, rg))*(1.0 - eWet); }
  outgoingLight = col + sp;
  #include <opaque_fragment>`).replace('#include <colorspace_fragment>', '');
    if (wet) s.fragmentShader = '#define HWET\n' + s.fragmentShader;
  };
  t.clone = function () { const c = new _i(); c.copy(t); return HD.world(e, c); };
  t.customProgramCacheKey = () => 'hdw' + (wet ? 'W' : '') + (nr ? 'N' : '') + (emit ? 'E' : '');
  return t;
};

/* ------------------------------------------------------------------------------------------------ the cars */
HD.carV = `
#include <common>
#include <fog_pars_vertex>
varying vec3 vWP, vN, vLP, vLN, vCol;
#ifdef USE_UV_MAP
varying vec2 vUv;
#endif
void main(){ vec4 wp = modelMatrix*vec4(position, 1.0); vWP = wp.xyz; vLP = position; vLN = normal; vCol = color; vN = normalize((vec4(normalMatrix*normal, 0.0)*viewMatrix).xyz);
  #ifdef USE_UV_MAP
  vUv = uv;
  #endif
  vec4 mvPosition = viewMatrix*wp; gl_Position = projectionMatrix*mvPosition;
  #include <fog_vertex>
}`;
HD.carF = HD.glsl + `
#include <common>
#include <fog_pars_fragment>
uniform vec3 uSky, uGround, uKeyDir, uKeyCol, uLocalPos, uLocalCol, uLocal2Pos, uLocal2Col; uniform float uLocalRange;
uniform vec3 uColor, uEmissive, uPearlCol; uniform float uEnvAmt, uSpec, uShine, uPearl, uOpacity, uFlake, uFlip, uCubeOn, uRoughX, uMetalX, uCoat, uGrain, uCab; uniform samplerCube uEnvCube; uniform sampler2D uEnvMap;
varying vec3 vWP, vN, vLP, vLN, vCol;
#ifdef USE_UV_MAP
uniform sampler2D uMap; varying vec2 vUv;
#endif
#if defined(USE_DMG) || defined(USE_LIV)
uniform vec4 uDmgBox;
vec2 boxUV(){ vec3 a = abs(vLN); vec2 uv; float u = clamp((vLP.z + uDmgBox.y*0.5)/uDmgBox.y, 0.0, 1.0), h = clamp(vLP.y/uDmgBox.z, 0.0, 1.0), w = clamp((vLP.x + uDmgBox.x*0.5)/uDmgBox.x, 0.0, 1.0);
  if (a.y > a.x && a.y > a.z && vLN.y > 0.0) uv = vec2(u*0.5, 0.3 + w*0.5); else if (a.z > a.x) uv = vLN.z < 0.0 ? vec2(0.5 + w*0.25, 0.3 + h*0.25) : vec2(0.75 + (1.0 - w)*0.25, 0.3 + h*0.25); else uv = vLN.x < 0.0 ? vec2(u*0.5, h*0.3) : vec2(0.5 + u*0.5, h*0.3); return uv; }
#endif
#ifdef USE_DMG
uniform sampler2D uDmg;
#endif
#ifdef USE_LIV
uniform sampler2D uLiv;
#endif
float h31(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719)))*43758.5453); }
float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 env(vec3 R, float r){ vec3 c = textureLod(uEnvCube, vec3(-R.x, R.y, R.z), r*7.0).rgb; /* the sky is never quite black: a low band of city glow gives metal a horizon */
  float h = R.y; vec3 sk = pow(max(uSky, 0.0), vec3(2.2)); c += sk*(0.30*smoothstep(-0.1, 0.5, h) + 0.75*exp(-h*h*26.0)); return c; }
void main(){
  vec3 V = normalize(cameraPosition - vWP), N = normalize(vN);
  #ifndef GLASS
  if (!gl_FrontFacing) N = -N;
  #endif
  float ao = vCol.g; vec3 base = pow(max(uColor, 0.0), vec3(2.2));
  #ifdef TINT
  base *= pow(vCol, vec3(2.2)); ao = 1.0;
  #endif
  float nv = max(dot(N, V), 0.0), fv = pow(1.0 - nv, 2.0);
  base = mix(base, pow(max(uPearlCol, 0.0), vec3(2.2)), smoothstep(0.05, 0.7, fv)*uFlip);
  #ifdef USE_UV_MAP
  base *= pow(texture2D(uMap, vUv).rgb, vec3(2.2));
  #endif
  float rough = uRoughX >= 0.0 ? uRoughX : clamp(sqrt(2.0/(uShine + 2.0)), 0.06, 0.95), metal = uMetalX >= 0.0 ? uMetalX : smoothstep(0.42, 1.0, uEnvAmt), coat = uCoat, alpha = uOpacity;
  if (uGrain > 0.0) { float g = n3(vLP*vec3(260.0)), g2 = n3(vLP*vec3(70.0)); rough = clamp(rough + (g - 0.5)*0.25*uGrain, 0.05, 1.0); base *= 1.0 + (g2 - 0.5)*0.5*uGrain; N = normalize(N + (vec3(g, n3(vLP*260.0 + 7.0), n3(vLP*260.0 + 13.0)) - 0.5)*0.16*uGrain); }
  #if defined(USE_DMG) || defined(USE_LIV)
  vec2 buv = boxUV();
  #endif
  #ifdef USE_LIV
  vec4 lv = texture2D(uLiv, buv); base = mix(base, pow(lv.rgb, vec3(2.2)), lv.a); metal *= 1.0 - lv.a*0.8;
  #endif
  #ifdef USE_DMG
  vec4 dm = texture2D(uDmg, buv); base = mix(base, pow(dm.rgb, vec3(2.2)), dm.a); rough = mix(rough, 0.7, dm.a*0.85); coat *= 1.0 - dm.a; alpha = max(alpha, dm.a);
  #endif
  vec3 f0 = mix(vec3(0.04), base, metal), df = base*(1.0 - metal); vec3 R = reflect(-V, N); float a = max(rough*rough, 0.004);
  vec3 dif = pow(max(mix(uGround, uSky, N.y*0.5 + 0.5), 0.0), vec3(2.2))*1.5 + pow(max(uKeyCol, 0.0), vec3(2.2))*max(dot(N, uKeyDir), 0.0); dif *= ao; vec3 sp = vec3(0.0), cs = vec3(0.0); float occ = mix(0.45, 1.0, ao);
  /* metal flake: thousands of little mirrors under the lacquer, each tipped its own way */
  vec3 Nf = N; float fk = 0.0; if (uFlake > 0.0) { vec3 c = floor(vLP*170.0); Nf = normalize(N + (vec3(h31(c), h31(c + 3.1), h31(c + 7.7)) - 0.5)*0.75); fk = uFlake*(1.0 - smoothstep(4.0, 16.0, length(cameraPosition - vWP))); }
  #define LAMP(P, C, f) { vec3 d = (P) - vWP; float l = length(d); vec3 Lv = d/max(l, 0.01); float w = (f); dif += (C)*w*(max(dot(N, Lv), 0.0)*0.85 + 0.10)*occ; float a2 = clamp(a + 0.16/max(l, 0.6), 0.0, 1.0); sp += (C)*w*spec1(N, V, Lv, a2, f0)*2.2; if (coat > 0.0) cs += (C)*w*spec1(N, V, Lv, 0.012 + 0.05/max(l, 0.6), vec3(0.05))*1.6; if (fk > 0.0) sp += (C)*w*(base*0.6 + 0.4)*pow(max(dot(Nf, normalize(Lv + V)), 0.0), 260.0)*fk*7.0; }
  { float l = length(uLocalPos - vWP), f = max(0.0, 1.0 - l/uLocalRange); vec3 c = pow(max(uLocalCol, 0.0), vec3(2.0)); if (f > 0.0) LAMP(uLocalPos, c, f*f*1.15) }
  { float l = length(uLocal2Pos - vWP), f = max(0.0, 1.0 - l/uLocalRange); vec3 c = pow(max(uLocal2Col, 0.0), vec3(2.0)); if (f > 0.0) LAMP(uLocal2Pos, c, f*f*1.0) }
  for (int i = 0; i < NL; i++) { vec3 P = uNLp[i].xyz; float l = length(P - vWP), f = 1.0 - l/(uNLp[i].w*2.4); if (f <= 0.0) continue; /* far lamps still put a glint on the paint */
    if (distance(P, uLocalPos) < 0.5 || distance(P, uLocal2Pos) < 0.5) continue; f *= f; vec3 Lv = (P - vWP)/max(l, 0.01); vec3 C = uNLc[i]; dif += C*f*max(dot(N, Lv), 0.0)*0.45*occ; sp += C*f*spec1(N, V, Lv, clamp(a + 0.05, 0.0, 1.0), f0)*1.4; if (coat > 0.0) cs += C*f*spec1(N, V, Lv, 0.02, vec3(0.05))*1.4; }
  for (int i = 0; i < NH; i++) { if (uHp[i*2].w <= 0.0) continue; for (int k = 0; k < 2; k++) { vec4 hp = uHp[i*2 + k]; vec3 d = hp.xyz - vWP; float l2 = dot(d, d), l = sqrt(l2); vec3 Lv = d/l; if (l < 0.7 || l > 70.0) continue; float c = headCone(uHd[i], Lv); if (c < 0.002) continue; float at = hp.w*c/(l2*0.35 + 32.0)*0.4; dif += uHc[i]*at*max(dot(N, Lv), 0.0)*occ; sp += uHc[i]*at*spec1(N, V, Lv, clamp(a + 0.01, 0.0, 1.0), f0); } }
  vec3 Fe = f0 + (max(vec3(1.0 - rough), f0) - f0)*pow(1.0 - nv, 5.0);
  vec3 er = uCubeOn > 0.5 ? env(R, rough) : pow(texture2D(uEnvMap, R.xy*0.5 + 0.5).rgb, vec3(2.2)); sp += er*Fe*occ*mix(1.0, 1.35, metal)*(0.55 + min(uEnvAmt, 1.4)*0.6);
  if (coat > 0.0) { float Fc = 0.045 + 0.955*pow(1.0 - nv, 5.0); vec3 ec = uCubeOn > 0.5 ? env(R, 0.03) : er; cs += ec*Fc*occ*1.25; df *= 1.0 - Fc*coat; }
  sp += pow(max(uPearlCol, 0.0), vec3(2.2))*fv*uPearl*0.6*dif;
  vec3 col = df*dif + sp + cs*coat + uEmissive*uCab;
  #ifdef GLASS
  /* the tint is how dark the glass is; what it reflects sits on top of that */
  float tint = pow(clamp(alpha, 0.0, 1.0), 5.0); float Fg = 0.05 + 0.95*pow(1.0 - abs(dot(N, V)), 5.0); vec3 rf = env(R, 0.02)*Fg*1.3 + sp*0.25 + cs; float lr = clamp(dot(rf, vec3(0.5)), 0.0, 1.0);
  #ifdef USE_DMG
  tint = max(tint, dm.a);
  #endif
  alpha = clamp(tint + Fg*0.35 + lr*0.6, 0.0, 1.0); col = (df*dif*tint + rf)/max(alpha, 0.02);
  #endif
  gl_FragColor = vec4(col, alpha);
  #include <fog_fragment>
}`;
HD.carMat = function (e, t) {
  const defs = { ...(e.map ? { USE_UV_MAP: '' } : {}), ...(e.dmg ? { USE_DMG: '' } : {}), ...(e.liv ? { USE_LIV: '' } : {}), ...(e.glass ? { GLASS: '' } : {}), ...(e.tint ? { TINT: '' } : {}) };
  const n = new Po({ vertexShader: HD.carV, fragmentShader: HD.carF, fog: true, vertexColors: true, transparent: (e.opacity ?? 1) < 1, side: e.side ?? 0, depthWrite: (e.opacity ?? 1) >= 1, defines: defs, uniforms: jo.merge([z.fog, {
    uColor: { value: new L(e.color) }, uEnvAmt: { value: e.env ?? .25 }, uEmissive: { value: new L(e.emissive ?? 0) }, uSpec: { value: e.spec ?? .6 }, uShine: { value: e.shine ?? 24 }, uPearl: { value: e.pearl ?? 0 }, uPearlCol: { value: new L(e.pearlCol ?? 8405247) }, uOpacity: { value: e.opacity ?? 1 },
    uMap: { value: e.map || null }, uLocalRange: { value: 16 }, uDmg: { value: null }, uLiv: { value: null }, uFlake: { value: e.flake ?? 0 }, uFlip: { value: e.flip ?? 0 }, uDmgBox: { value: new nn(1, 1, 1, 0) }, uRoughX: { value: e.rough ?? -1 }, uMetalX: { value: e.metal ?? -1 }, uCoat: { value: e.coat ?? 0 }, uGrain: { value: e.grain ?? 0 }, uCab: { value: 1 } }]) });
  if (e.dmg) { n.uniforms.uDmg.value = e.dmg.tex; n.uniforms.uDmgBox.value = e.dmg.box; }
  if (e.liv) n.uniforms.uLiv.value = e.liv;
  HD.lightU(n.uniforms);
  Object.assign(n.uniforms, { uSky: Yh.sky, uGround: Yh.ground, uKeyDir: Yh.keyDir, uKeyCol: Yh.keyCol, uEnvMap: Yh.envMap, uEnvCube: Yh.envCube, uCubeOn: Yh.cubeOn, uLocalPos: t.localPos, uLocalCol: t.localCol, uLocal2Pos: t.local2Pos, uLocal2Col: t.local2Col });
  return n;
};

/* ------------------------------------------------------------------------------------------------ lamps, headlights, shadows: once a frame */
HD.slots = Array.from({ length: HDN }, () => ({ l: null, k: 0 }));
HD.key = { l: null, k: 0 };
HD.beam = (m, v, looks, dmg, on) => { m.hdH = { m, v, looks, dmg, on }; };
HD.frame = function (g, gl, scene, cam) {
  /* where everything is, worked out once for the whole frame. the shadow, the puddles, the paint's sky and the picture each used to do it again */
  scene.updateMatrixWorld(); scene.matrixWorldAutoUpdate = false;
  /* get the crash damage ready before anybody needs it */
  if (g.state !== 'boot') HD.ready(g);
  const now = performance.now(), dt = Math.min(.1, (now - (HD.lastT || now)) / 1000); HD.lastT = now; const U = HD.u, car = g.car, L0 = HD.L();
  const me = car ? car.model.root.position : cam.position, ov = car && car.lightOverride;
  U.room.value = g.inGarage ? 1 : 0;
  /* the eight lamps that matter most, faded in and out so nothing pops as you drive */
  const v = HD.v || (HD.v = [new I(), new I(), new I(), new I(), new cn()]); cam.getWorldDirection(v[0]); v[1].copy(cam.position).addScaledVector(v[0], 12); let want = [];
  if (g.inGarage && ov) want = [{ x: ov.pos.x, y: ov.pos.y, z: ov.pos.z, r: ov.col.r, g: ov.col.g, b: ov.col.b, power: 1, radius: 16, ov: 1 }, { x: ov.pos2.x, y: ov.pos2.y, z: ov.pos2.z, r: ov.col2.r, g: ov.col2.g, b: ov.col2.b, power: 1, radius: 16, ov: 2 }];
  else if (HD.lf) { const seen = new Set(), c = []; for (const [dx, dz] of [[0, 0], [24, 0], [-24, 0], [0, 24], [0, -24]]) for (const l of HD.lf.near(v[1].x + dx, v[1].z + dz)) { if (seen.has(l)) continue; seen.add(l); const d = Math.min(Math.hypot(l.x - v[1].x, l.z - v[1].z), Math.hypot(l.x - me.x, l.z - me.z)); c.push([l.power * (l.r + l.g + l.b) * l.radius / (6 + d), l]); } c.sort((a, b) => b[0] - a[0]); want = c.slice(0, HDN).map(q => q[1]); }
  const same = (a, b) => a === b || a && b && a.ov && a.ov === b.ov; const free = want.filter(w => !HD.slots.some(s => same(s.l, w)));
  HD.slots.forEach((s, i) => { const w = s.l && want.find(q => same(q, s.l)); if (w) { s.l = w; s.k = Math.min(1, s.k + dt * 4); } else { s.k -= dt * 4; if (s.k <= 0) { s.l = free.shift() || null; s.k = s.l && g.inGarage ? 1 : 0; } }
    const l = s.l; if (l) { U.lp.value[i].set(l.x, l.y, l.z, l.radius); const p = l.power * 1.25 * Math.max(0, s.k); U.lc.value[i].set(Math.pow(l.r, 2.2) * p, Math.pow(l.g, 2.2) * p, Math.pow(l.b, 2.2) * p); } else { U.lp.value[i].set(0, -500, 0, 1); U.lc.value[i].set(0, 0, 0); } });
  /* headlights: yours, then the nearest rivals' */
  let hs = [car, ...(g.race ? g.race.ai.map(e => e.car) : [])].filter(c => c && c.model.hdH && c.model.root.visible !== false && c.model.root.parent);
  hs = hs.map(c => [c === car ? -1 : c.model.root.position.distanceToSquared(me), c]).sort((a, b) => a[0] - b[0]).slice(0, L0.heads).map(q => q[1]);
  for (let i = 0; i < HDH; i++) { const c = hs[i]; if (!c || !c.headlights || g.state === 'boot') { U.hp.value[i * 2].w = 0; U.hp.value[i * 2 + 1].w = 0; U.hp.value[i * 2].y = U.hp.value[i * 2 + 1].y = -500; continue; }
    const m = c.model, dm = c.damage; U.hd.value[i].set(0, -.012, -1).applyQuaternion(m.root.quaternion).normalize(); const hc = c.looks.headCol; U.hc.value[i].set(Math.pow(hc.r, 2.2), Math.pow(hc.g, 2.2), Math.pow(hc.b, 2.2));
    for (let k = 0; k < 2; k++) { const lm = dm ? dm.lamps[k] : 0, on = lm >= 3 ? 0 : lm === 2 ? (Math.random() > .3 ? .55 : .05) : 1; v[2].copy(m.lampHome[k]); v[2].z -= .06; v[2].applyQuaternion(m.root.quaternion).add(m.root.position); U.hp.value[i * 2 + k].set(v[2].x, v[2].y, v[2].z, on * c.looks.headK * (c === car ? 120 : 60) + .0001); } }
  /* one real shadow: the strongest lamp above your car */
  const S = L0.shadow; let best = null;
  if (S && car && HD.lf && !g.inGarage) { best = HD.lf.strongest(me.x, me.y + 1, me.z)[0]; if (best && best.y < me.y + 2.5) best = null; }
  if (S && car && g.inGarage && ov) best = want[0];
  const K = HD.key; if (same(K.l, best) && best) { K.l = best; K.k = Math.min(1, K.k + dt * 5); } else { K.k -= dt * 6; if (K.k <= 0) { K.k = 0; K.l = best; } }
  if (K.l && S) { const l = K.l, d = Math.hypot(l.x - me.x, l.y - me.y, l.z - me.z); U.sk.value = Math.max(0, K.k) * .85 * (l.ov ? 1 : Math.max(0, 1 - d / l.radius) ** .5); HD.shadow(gl, scene, l, me, d, S); } else U.sk.value = 0;
  g.trails && (g.trails.mesh.visible = false);
  if ((HD.sweep = (HD.sweep || 0) + 1) % 90 === 0) HD.lods = HD.lods.filter(l => { let o = l.hi; while (o.parent) o = o.parent; return o === scene; });
  for (const l of HD.lods) { const near = l.b.distanceToPoint(cam.position) < l.d; l.hi.visible = near; if (!l.lo) continue; if (l.swap) { l.lo.visible = !near; continue; } l.hi.layers.mask = 1; l.lo.layers.mask = near ? 2 : 3; }
  /* the insides of the other cars, and their bolts and brake discs, once they're too far off to see in */
  if (g.race || HD.sweep % 20 === 0) for (const c of g.race ? g.race.ai.map(e => e.car) : []) { const m = c && c.model; if (!m || !m.hdIn) continue; const on = m.root.position.distanceTo(cam.position) < (HD.crt ? 13 : 40); if (m.hdInOn === on) continue; m.hdInOn = on; for (const o of m.hdIn) on ? o.layers.enable(0) : o.layers.disable(0); }
};
HD.shadow = function (gl, scene, l, me, d, S) {
  if (!HD.sRT || HD.sRT.width !== S) { HD.sRT?.dispose(); HD.sRT = new an(S, S, { type: HD.half, minFilter: 1003, magFilter: 1003, generateMipmaps: false }); HD.u.sm.value = HD.sRT.texture; HD.sCam ||= new Ps(60, 1, .3, 60); HD.sMat ||= new Po({ side: 2, vertexShader: 'varying float vW; void main(){ vec4 p = vec4(position, 1.0);\n#ifdef USE_INSTANCING\np = instanceMatrix*p;\n#endif\ngl_Position = projectionMatrix*modelViewMatrix*p; vW = gl_Position.w; }', fragmentShader: 'varying float vW; void main(){ gl_FragColor = vec4(vW, 0.0, 0.0, 1.0); }' }); HD.sCam.layers.set(2); }
  const c = HD.sCam; c.position.set(l.x, l.y, l.z); if (Math.hypot(l.x - me.x, l.z - me.z) < .2) c.position.x += .2; c.fov = Math.min(100, 2 * Math.atan2(5.2, d) * 57.3 + 6); c.near = Math.max(.2, d - 7); c.far = d + 14; c.updateProjectionMatrix(); c.lookAt(me.x, me.y, me.z); c.updateMatrixWorld();
  const b = scene.background, f = scene.fog; scene.background = null; scene.fog = null; scene.overrideMaterial = HD.sMat; gl.setRenderTarget(HD.sRT); gl.setClearColor(0xffffff, 1); const cc = gl.getContext(); gl.state.buffers.color.setClear(999, 999, 999, 1); cc.clearColor(999, 999, 999, 1); cc.clear(cc.COLOR_BUFFER_BIT | cc.DEPTH_BUFFER_BIT); const ac = gl.autoClear; gl.autoClear = false; gl.render(scene, c); gl.autoClear = ac; scene.overrideMaterial = null; scene.background = b; scene.fog = f;
  HD.u.sM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
};

/* ------------------------------------------------------------------------------------------------ the picture */
HD.fs = {
  down: `uniform sampler2D tSrc; uniform vec2 uT; uniform float uK; varying vec2 vUv;
void main(){ vec3 a = texture2D(tSrc, vUv + uT*vec2(-1.0,-1.0)).rgb, b = texture2D(tSrc, vUv + uT*vec2(1.0,-1.0)).rgb, c = texture2D(tSrc, vUv + uT*vec2(-1.0,1.0)).rgb, d = texture2D(tSrc, vUv + uT*vec2(1.0,1.0)).rgb, e = texture2D(tSrc, vUv).rgb;
  if (uK > 0.0) { /* first step: weigh by brightness so one hot pixel can't sparkle, and keep only what is really bright */ a /= 1.0 + max(a.r, max(a.g, a.b))*0.25; b /= 1.0 + max(b.r, max(b.g, b.b))*0.25; c /= 1.0 + max(c.r, max(c.g, c.b))*0.25; d /= 1.0 + max(d.r, max(d.g, d.b))*0.25; e /= 1.0 + max(e.r, max(e.g, e.b))*0.25; }
  vec3 o = (a + b + c + d)*0.18 + e*0.28; if (uK > 0.0) { float m = max(o.r, max(o.g, o.b)); o *= smoothstep(0.25, 1.4, m)*0.96 + 0.04; } gl_FragColor = vec4(min(o, vec3(40.0)), 1.0); }`,
  up: `uniform sampler2D tSrc, tAdd; uniform vec2 uT; varying vec2 vUv;
void main(){ vec3 s = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) s += texture2D(tSrc, vUv + vec2(float(x), float(y))*uT).rgb*(2.0 - abs(float(x)))*(2.0 - abs(float(y))); gl_FragColor = vec4(s/16.0*0.85 + texture2D(tAdd, vUv).rgb, 1.0); }`,
  ao: `uniform sampler2D tD; uniform vec2 uT; uniform mat4 uIP, uP; uniform float uFar; varying vec2 vUv;
vec3 pos(vec2 uv){ float d = texture2D(tD, uv).r; vec4 p = uIP*vec4(uv*2.0 - 1.0, d*2.0 - 1.0, 1.0); return p.xyz/p.w; }
float h(vec2 p){ return fract(52.9829189*fract(dot(p, vec2(0.06711056, 0.00583715)))); }
void main(){ float d0 = texture2D(tD, vUv).r; if (d0 > 0.99999) { gl_FragColor = vec4(1.0, 1.0, 0.0, 1.0); return; } vec3 p = pos(vUv); if (-p.z > 90.0) { gl_FragColor = vec4(1.0, -p.z/200.0, 0.0, 1.0); return; }
  vec3 px = pos(vUv + vec2(uT.x, 0.0)) - p, mx = p - pos(vUv - vec2(uT.x, 0.0)), py = pos(vUv + vec2(0.0, uT.y)) - p, my = p - pos(vUv - vec2(0.0, uT.y));
  vec3 n = normalize(cross(abs(px.z) < abs(mx.z) ? px : mx, abs(py.z) < abs(my.z) ? py : my)); float R = 0.85, o = 0.0, a = h(gl_FragCoord.xy)*6.2832; float pr = min(R*uP[1][1]*0.5/(-p.z), 0.16);
  for (int i = 0; i < 12; i++) { float t = (float(i) + 0.5)/12.0, an = a + float(i)*2.39996; vec2 uv = vUv + vec2(cos(an)*uP[0][0]/uP[1][1], sin(an))*pr*t; vec3 q = pos(uv) - p; float l = length(q); o += max(0.0, dot(n, q)/max(l, 1e-3) - 0.10)*(1.0 - smoothstep(R*0.5, R*1.3, l)); }
  gl_FragColor = vec4(clamp(1.0 - o/12.0*2.3, 0.0, 1.0), -p.z/200.0, 0.0, 1.0); }`,
  aob: `uniform sampler2D tSrc; uniform vec2 uT; varying vec2 vUv;
void main(){ vec2 c = texture2D(tSrc, vUv).rg; float s = c.r, w = 1.0; for (int i = -3; i <= 3; i++) { if (i == 0) continue; vec2 q = texture2D(tSrc, vUv + uT*float(i)).rg; float k = exp(-abs(q.g - c.g)*900.0/(1.0 + c.g*60.0))*(1.0 - abs(float(i))*0.18); s += q.r*k; w += k; } gl_FragColor = vec4(s/w, c.g, 0.0, 1.0); }`,
  fin: `uniform sampler2D tF, tB, tA; uniform vec2 uRes; uniform float uAo, uGlow, uGamma, uSat, uFlash, uFade, uVig, uSB, uT; uniform vec3 uLift, uGain, uTint; varying vec2 vUv;
vec3 tone(vec3 c){ /* leaves everything under three quarters alone, then rolls the lamps off softly instead of clipping them to flat white */ float m = max(c.r, max(c.g, c.b)); const float s = 0.62; if (m < s) return c; float d = 1.0 - s, n = 1.0 - d*d/(m + d - s); c *= n/m; float g = 1.0 - 1.0/(0.10*(m - n) + 1.0); return mix(c, vec3(n), g); }
void main(){ vec2 uv = vUv, d = uv - 0.5; vec3 col = texture2D(tF, uv).rgb;
  if (uSB > 0.001) { float k0 = clamp(length(d*vec2(1.0, 1.25))*2.6 - 0.55, 0.0, 1.0); if (k0 > 0.0) { float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))); vec3 a = vec3(0.0); for (int i = 0; i < 8; i++) a += min(texture2D(tF, uv - d*(float(i) + j)*uSB*0.0055*k0).rgb, vec3(12.0)); col = mix(col, a/8.0, min(1.0, k0*2.0)); } }
  if (uAo > 0.5) { float o = texture2D(tA, uv).r; float l = dot(col, vec3(0.3, 0.59, 0.11)); col *= mix(o, 1.0, smoothstep(0.15, 1.2, l)); }
  col += texture2D(tB, uv).rgb*uGlow;
  col = pow(max(tone(col), 0.0), vec3(1.0/2.2)); col = uLift + col*(uGain - uLift); col = pow(max(col, 0.0), vec3(1.0/uGamma)); float l = dot(col, vec3(0.299, 0.587, 0.114)); col = max(mix(vec3(l), col, uSat), 0.0)*uTint;
  col *= 1.0 - smoothstep(0.45, 0.95, length(d*vec2(1.0, 0.85)))*uVig; col = mix(col, vec3(1.0), uFlash); col *= 1.0 - uFade;
  /* half a step of noise hides the banding a night sky would have */ col += (fract(sin(dot(gl_FragCoord.xy + uT, vec2(12.9898, 78.233)))*43758.5453) - 0.5)/255.0; gl_FragColor = vec4(col, 1.0); }`,
  out: `uniform sampler2D tF, tH; uniform vec2 uT; uniform float uHud, uFx; varying vec2 vUv;
float L(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
void main(){ vec3 c = texture2D(tF, vUv).rgb;
  if (uFx > 0.5) { float m = L(c), a = L(texture2D(tF, vUv + uT*vec2(-0.5,-0.5)).rgb), b = L(texture2D(tF, vUv + uT*vec2(0.5,-0.5)).rgb), d = L(texture2D(tF, vUv + uT*vec2(-0.5,0.5)).rgb), e = L(texture2D(tF, vUv + uT*vec2(0.5,0.5)).rgb); float mn = min(m, min(min(a,b),min(d,e))), mx = max(m, max(max(a,b),max(d,e)));
    if (mx - mn > max(0.03, mx*0.1)) { vec2 g = vec2(-((a + b) - (d + e)), (a + d) - (b + e)); float r = max((a+b+d+e)*0.03125, 0.0078); g = clamp(g/(min(abs(g.x), abs(g.y)) + r), -8.0, 8.0)*uT; vec3 A = 0.5*(texture2D(tF, vUv - g/6.0).rgb + texture2D(tF, vUv + g/6.0).rgb), B = A*0.5 + 0.25*(texture2D(tF, vUv - g*0.5).rgb + texture2D(tF, vUv + g*0.5).rgb); float l = L(B); c = l < mn || l > mx ? A : B; } }
  if (uHud > 0.5) { vec4 h = texture2D(tH, vUv); c = c*(1.0 - h.a) + h.rgb; } gl_FragColor = vec4(c, 1.0); }`,
};
HD.rt = (w, h, o = {}) => new an(Math.max(1, w | 0), Math.max(1, h | 0), { type: HD.half, minFilter: 1006, magFilter: 1006, generateMipmaps: false, depthBuffer: false, ...o });
HD.resize = function (r) {
  const L0 = HD.L(), vp = r.viewport, dpr = Math.min(window.devicePixelRatio || 1, HD.q >= 2 ? 2 : 1); let s = dpr * L0.scale; const cap = [1.0e6, 1.6e6, 3.8e6, 8.4e6][HD.q]; const px = vp.w * vp.h * s * s; if (px > cap) s *= Math.sqrt(cap / px);
  r.dpr = dpr; r.w = Math.max(2, Math.round(vp.w * s)); r.h = Math.max(2, Math.round(vp.h * s)); r.fieldH = r.h; r.field = false;
  r.gl.setSize(Math.round(window.innerWidth * dpr), Math.round(window.innerHeight * dpr), false); Yh.focal.value = r.h / 2; HD.targets(r); };
/* the buffers. in ps2 mode the picture is one field tall (224 lines) and the weave puts two together */
HD.targets = function (r) { const L0 = HD.L(), W = r.w, H = HD.crt ? r.fieldH : r.h; HD.u.px.value.set(1 / W, 1 / H);
  if (HD.crt) HD.ptScale.value = Math.min(1, Math.sqrt(H * W / r.aspect) / Math.max(1, window.innerHeight) * 1.1);
  for (const k of ['main', 'aoA', 'aoB', 'ldr', ...Array.from({ length: 6 }, (_, i) => 'b' + i), ...Array.from({ length: 6 }, (_, i) => 'u' + i)]) if (HD[k]) { HD[k].depthTexture?.dispose(); HD[k].dispose(); HD[k] = null; }
  HD.main = HD.rt(W, H, { depthBuffer: true, samples: L0.msaa, ...(L0.ao ? { depthTexture: new Aa(W, H) } : {}) }); HD.ldr = HD.rt(W, H, { type: 1009, ...(HD.crt ? { minFilter: 1003, magFilter: 1003 } : {}) });
  if (L0.ao) { const k = HD.crt ? 1 : 2; HD.aoA = HD.rt(W / k, H / k); HD.aoB = HD.rt(W / k, H / k); }
  for (let i = 0, w = r.w, h = r.h; i < 6; i++) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); HD['b' + i] = HD.rt(w, h); if (i < 5) HD['u' + i] = HD.rt(w, h); }
  HD.stats = { q: HD.q, w: r.w, h: r.h };
};
HD.scene = function (r, scene, cam) {
  const g = r.gl, L0 = HD.L(), raw = r.settings.raw(), W = HD.main.width, H = HD.main.height;
  if (!HD.M) { const mk = (f, u) => new Po({ vertexShader: ag, fragmentShader: f, depthTest: false, depthWrite: false, uniforms: Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])) });
    HD.M = { down: mk(HD.fs.down, { tSrc: null, uT: new It(), uK: 0 }), up: mk(HD.fs.up, { tSrc: null, tAdd: null, uT: new It() }), ao: mk(HD.fs.ao, { tD: null, uT: new It(), uIP: new cn(), uP: new cn(), uFar: 1 }), aob: mk(HD.fs.aob, { tSrc: null, uT: new It() }),
      fin: mk(HD.fs.fin, { tF: null, tB: null, tA: null, uRes: new It(), uAo: 0, uGlow: 0, uGamma: 1, uSat: 1, uFlash: 0, uFade: 0, uVig: 0, uSB: 0, uT: 0, uLift: new I(), uGain: new I(), uTint: new I() }), out: mk(HD.fs.out, { tF: null, tH: null, uT: new It(), uHud: 0, uFx: 0 }) }; }
  const M = HD.M, bg = scene.background; if (bg && bg.isColor) scene.background = HD.lin(bg);
  g.setRenderTarget(HD.main); g.render(scene, cam); scene.background = bg;
  if (L0.ao) { const u = M.ao.uniforms; u.tD.value = HD.main.depthTexture; u.uT.value.set(1 / W, 1 / H); u.uIP.value.copy(cam.projectionMatrixInverse); u.uP.value.copy(cam.projectionMatrix); r.pass(M.ao, HD.aoA); const b = M.aob.uniforms; b.tSrc.value = HD.aoA.texture; b.uT.value.set(1 / HD.aoA.width, 0); r.pass(M.aob, HD.aoB); b.tSrc.value = HD.aoB.texture; b.uT.value.set(0, 1 / HD.aoA.height); r.pass(M.aob, HD.aoA); }
  let src = HD.main; for (let i = 0; i < 6; i++) { const u = M.down.uniforms; u.tSrc.value = src.texture; u.uT.value.set(1 / src.width, 1 / src.height); u.uK.value = i ? 0 : 1; r.pass(M.down, HD['b' + i]); src = HD['b' + i]; }
  for (let i = 4; i >= 0; i--) { const u = M.up.uniforms; u.tSrc.value = src.texture; u.tAdd.value = HD['b' + i].texture; u.uT.value.set(1 / src.width, 1 / src.height); r.pass(M.up, HD['u' + i]); src = HD['u' + i]; }
  const f = M.fin.uniforms, v = r.grade; f.tF.value = HD.main.texture; f.tB.value = HD.u0.texture; f.tA.value = HD.aoA?.texture || null; f.uAo.value = L0.ao; f.uGlow.value = v.glow * .16; f.uLift.value.set(...v.lift).multiplyScalar(.35); f.uGain.value.set(...v.gain); f.uGamma.value = v.gamma; f.uSat.value = v.sat; f.uTint.value.set(...v.tint); f.uFlash.value = r.flash; f.uFade.value = r.fade; f.uVig.value = v.vig * .8; f.uSB.value = raw.trails ? r.speedBlur : 0; f.uT.value = r.frame % 64;
  scene.matrixWorldAutoUpdate = true; r.pass(M.fin, HD.ldr); return HD.ldr.texture;
};
HD.flat = { lift: [0, 0, 0], gain: [1, 1, 1], gamma: 1, sat: 1, tint: [1, 1, 1], glow: 0, vig: 0 };
/* hd: straight to the screen */
HD.render = function (r, scene, cam) {
  const g = r.gl, L0 = HD.L(); r.frame++; Yh.wobble.value = 0; r.pre && r.pre(g, cam); HD.scene(r, scene, cam); const M = HD.M;
  const d = r.dpr, vp = r.viewport; g.setRenderTarget(null); g.setViewport(0, 0, g.domElement.width, g.domElement.height); g.setScissorTest(false); g.setClearColor(0, 1); g.clear(true, true, false); g.setViewport(vp.x * d, vp.y * d, vp.w * d, vp.h * d);
  const o = M.out.uniforms; o.tF.value = HD.ldr.texture; o.uT.value.set(1 / r.w, 1 / r.h); o.uFx.value = L0.msaa ? 0 : 1;
  if (r.hud && r.hudOn()) { if (!r.hudTex || r.hudTex._w !== r.hud.width || r.hudTex._h !== r.hud.height) { r.hudTex?.dispose(); r.hudTex = new ka(r.hud); r.hudTex.colorSpace = ''; r.hudTex.premultiplyAlpha = true; r.hudTex.generateMipmaps = false; r.hudTex.minFilter = r.hudTex.magFilter = 1006; r.hudTex._w = r.hud.width; r.hudTex._h = r.hud.height; } r.hudTex.needsUpdate = true; o.tH.value = r.hudTex; o.uHud.value = 1; } else o.uHud.value = 0;
  r.pass(M.out, null); g.setViewport(0, 0, g.domElement.width, g.domElement.height);
  HD.pace(r);
};
/* if the machine can't keep up, quietly drop a level. never climbs back up by itself, so it can't flap */
HD.pace = function (r) {
  const t = performance.now(), d = t - (HD.pt || t); HD.pt = t; if (!HD.auto || document.hidden || d > 400 || d <= 0) { HD.pn = []; return; } (HD.pn ||= []).push(d); if (HD.pn.length < 100) return;
  const s = HD.pn.sort((a, b) => a - b), m = s[60]; HD.pn = []; const cap = r.settings.raw().fps === 30 ? 41 : 23.5; HD.ms = m; if (HD.warm === undefined) { HD.warm = 1; return; }
  if (m > cap) { if (++HD.warm > 2 && HD.q > 0) { HD.q--; HD.warm = 1; r.resize(); HD.onq?.(); } } else HD.warm = 1;
};

/* ------------------------------------------------------------------------------------------------ the models */
HD.loadCars = async function (ids, prog) {
  const t = new Av(); t.setMeshoptDecoder(jy); let done = 0; const url = f => new URL('hd/' + f, document.baseURI).href, total = ids.length * 2 + 2;
  const load = f => new Promise(res => t.load(url('models/' + f + '.glb'), g => { prog && prog(++done / total); res(g.scene); }, undefined, () => { ++done; res(null); }));
  const grab = (scene, names) => { const out = []; scene.updateMatrixWorld(true); scene.traverse(o => { if (!o.isMesh) return; const g = o.geometry, a = new zr();
    for (const k of ['position', 'normal', 'color', 'uv']) { const s = g.attributes[k]; if (!s) continue; const n = k === 'uv' ? 2 : 3, q = new Float32Array(s.count * n); for (let i = 0; i < s.count; i++) { q[i * n] = s.getX(i); q[i * n + 1] = s.getY(i); if (n > 2) q[i * n + 2] = s.getZ(i); } a.setAttribute(k, new Dr(q, n)); }
    if (g.index) a.setIndex(new wr(new Uint32Array(g.index.array), 1)); a.applyMatrix4(o.matrixWorld); { const n = a.attributes.normal; if (n) for (let i = 0; i < n.count; i++) { const l = Math.hypot(n.getX(i), n.getY(i), n.getZ(i)) || 1; n.setXYZ(i, n.getX(i) / l, n.getY(i) / l, n.getZ(i) / l); } } if (!a.attributes.color) a.setAttribute('color', new Dr(new Float32Array(a.attributes.position.count * 3).fill(1), 3));
    let nm = null; for (let n = o; n; n = n.parent) { const b = (n.name || '').replace(/_\d+$/, ''); if (names && names.has(n.name)) { nm = n.name; break; } if (names && names.has(b)) { nm = b; break; } if (!nm && n.name && n.parent && n.parent !== scene) nm = b; if (n.parent === scene && !nm) nm = n.name; }
    out.push({ geo: a, mat: (o.material && o.material.name) || 'paint', node: nm || 'part', morphs: new Map() }); }); return out; };
  const ex = ['lens_hl', 'lens_hr', 'lens_tl', 'lens_tr', 'rev_l', 'rev_r', 'face', 'cabin', 'under', 'bulb', 'trimx', 'wheelx'];
  await Promise.all([...ids.map(async id => { const nm = new Set([...Object.keys(Ny[id]?.parts || {}), ...ex]); const [a, b, m] = await Promise.all([load(id), load(id + '.lod'), fetch(url('models/' + id + '.json')).then(r => r.json()).catch(() => null)]); if (a && m) { HD.models[id] = grab(a, nm); HD.lod[id] = b ? grab(b, nm) : HD.models[id]; HD.meta[id] = m; } }),
    ...['wheels', 'wheels.lod'].map(async f => { const s = await load(f); if (!s) return; const by = {}; s.updateMatrixWorld(true); s.traverse(o => { if (!o.isMesh) return; }); for (const n of grab(s, new Set(s.children.map(c => c.name)))) (by[n.node] ||= []).push(n); HD[f === 'wheels' ? 'wheels' : 'wheelsLod'] = by; })]);
};
HD.loadTex = async function () { let m; try { m = await (await fetch(new URL('hd/tex/manifest.json', document.baseURI).href)).json(); } catch (e) { return; } const im = f => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = new URL('hd/tex/' + f, document.baseURI).href; });
  await Promise.all(Object.entries(m).map(async ([k, v]) => { const [c, n] = await Promise.all([im(v.c), v.n ? im(v.n) : null]); if (c) { yg[k] = c; if (n) HD.tex[k] = { im: n, t: null }; } })); };
HD.nr = function (k, rep) { const e = HD.tex[k]; if (!e) return null; if (!e.t || e.t._gone) { const x = new tn(e.im); x.colorSpace = ''; x.wrapS = x.wrapT = 1e3; x.minFilter = 1008; x.magFilter = 1006; x.anisotropy = HD.anis; x.needsUpdate = true; x.addEventListener('dispose', function () { this._gone = true; }); e.t = x; } return e.t; };

/* what each new material on the cars is made of. rough / metal / coat are physical, env is how much sky it picks up, grain is leather, cloth and iron */
HD.mats = {
  gloss: { color: 0x0a0a0c, rough: .18, metal: 0, coat: 1, env: .8, dmg: 1 }, alu: { color: 0xa8acb2, rough: .34, metal: 1, env: .9, dmg: 1 }, leather: { color: 0x241c18, rough: .55, metal: 0, grain: 1, env: .3 }, fabric: { color: 0x303238, rough: .95, metal: 0, grain: 1.4, env: .1 }, enamel: { color: 0xe9ebe8, rough: .2, metal: 0, coat: .8, env: .7 }, red: { color: 0xb01418, rough: .3, metal: 0, coat: .5, env: .5 },
  amber: { color: 0xe07a10, rough: .12, metal: 0, coat: 1, env: .8, emissive: 0x1c0a00 }, lensr: { color: 0xa00c0c, rough: .12, metal: 0, coat: 1, env: .8, emissive: 0x160000 }, lensc: { color: 0xcfd8e0, rough: .05, metal: 0, env: 1, opacity: .72, glass: 1 }, led: { color: 0x9adfff, rough: .4, metal: 0, emissive: 0x4aa8d8 }, wood: { color: 0x5a3416, rough: .32, metal: 0, coat: .7, grain: .8, env: .5 }, bottle: { color: 0x143a1c, rough: .08, metal: 0, coat: 1, env: 1 }, milk: { color: 0xf0f0ea, rough: .5, metal: 0, env: .3 }, blue: { color: 0x1c4ab8, rough: .3, metal: 0, coat: .5, env: .5 }, brass: { color: 0xb08a3c, rough: .25, metal: 1, env: 1 },
  carbon: { color: 0x17181a, rough: .22, metal: .2, coat: 1, grain: .5, env: .7 }, badge: { color: 0xd8dce0, rough: .14, metal: 1, env: 1.2, dmg: 1 }, iron: { color: 0x3a3634, rough: .6, metal: .8, grain: .8, env: .5 }, under: { color: 0x101113, rough: .9, metal: 0, env: .05, side: 2 }, caliper: { color: 0xb81c1c, rough: .3, metal: .1, coat: .6, env: .6 }, dial: { color: 0xe8f4ff, rough: .5, metal: 0, emissive: 0x35608a }, white: { color: 0xe8e8e4, rough: .6, metal: 0, env: .2 }, sidewall: { color: 0x1b1b1d, rough: .74, metal: 0, env: .1 },
  lens_h: { color: 0xc4ccd4, rough: .06, metal: .55, env: 1.2 }, lens_t: { color: 0x7a0a0a, rough: .1, metal: 0, coat: 1, env: .9, emissive: 0x120000 }, rimsteel: { color: 0x9aa0a8, rough: .28, metal: 1, env: 1 },
};
HD.build = function (e, paint, base) { /* base: the two shared pieces of the old builder (overlay canvases, face, light holder) */
  const { light, overlay, body, root } = base, hi = HD.next !== 'lo' || HD.L().lod0 >= 9, src = (hi ? HD.models : HD.lod)[e.id], W = hi ? HD.wheels : HD.wheelsLod, meta = HD.meta[e.id], dm = { tex: overlay.tex, box: overlay.box }, gd = { tex: overlay.glassTex, box: overlay.box }, liv = base.livery;
  const M = { paint: rg({ color: paint, env: .3, spec: .7, shine: 22, dmg: dm, liv: liv.tex, coat: 1 }, light), trim: rg({ color: 0x131315, env: .12, rough: .62, metal: 0, dmg: dm }, light), chrome: rg({ color: 0xc4c8ce, env: 1.1, rough: .09, metal: 1, dmg: dm }, light), rubber: rg({ color: 0x0d0d0e, env: .05, rough: .82, metal: 0, dmg: dm }, light), glass: rg({ color: 0x0c1410, env: .9, spec: 1.2, shine: 70, opacity: .85, dmg: gd, glass: 1, side: 0 }, light), coil: rg({ color: 0x0c0d0e, env: .4, rough: .4, metal: .7, dmg: dm }, light) };
  M.glass.uniforms.uCoat.value = 0; const get = k => M[k] ||= HD.mats[k] ? rg({ ...HD.mats[k], dmg: HD.mats[k].dmg ? dm : null }, light) : M.trim;
  const skip = new Set(['lens_hl', 'lens_hr', 'lens_tl', 'lens_tr', 'rev_l', 'rev_r', 'face']); const { parts, merged } = Iy(src.filter(s => !skip.has(s.node)), body, get);
  for (const { mesh } of merged.values()) mesh.renderOrder = mesh.material.transparent ? 3 : 0;
  const piece = n => { const l = src.filter(s => s.node === n); if (!l.length) return null; const g = l.length > 1 ? Vg(l.map(q => { const c = q.geo.clone(); c.deleteAttribute('uv'); return c; }), false) : l[0].geo.clone(); g.computeBoundingBox(); const c = g.boundingBox.getCenter(new I()), s = g.boundingBox.getSize(new I()); g.translate(-c.x, -c.y, -c.z); const p = g.attributes.position, u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i) / (s.x || 1) + .5; u[i * 2 + 1] = p.getY(i) / (s.y || 1) + .5; } g.setAttribute('uv', new Dr(u, 2)); return { g, c, s, mat: l[0].mat }; };
  const glow = (c, k, o = 1) => { const m = $h(c, { add: true, opacity: o }); m.side = 2; m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = m.polygonOffsetUnits = -2; m.onBeforeCompile = s => { s.vertexShader = 'varying vec2 vQ;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvQ = uv;'); s.fragmentShader = 'varying vec2 vQ;\n' + s.fragmentShader.replace('#include <colorspace_fragment>', `{ vec2 q = (vQ - 0.5)*2.0; float r = clamp(1.0 - dot(q, q)*0.55, 0.0, 1.0); gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.0), vec3(2.2))*(${k.toFixed(1)}*(0.25 + 0.75*r*r)); }`); }; m.customProgramCacheKey = () => 'hdg' + k; return m; };
  const head = [], tail = [], brake = [], rev = [], hM = [], tM = [], bM = [], lens = []; const rM = glow(0xffffff, 5, 0);
  for (const s of ['l', 'r']) {
    const h = piece('lens_h' + s), t = piece('lens_t' + s), r = piece('rev_' + s), sx = s === 'l' ? -1 : 1; const put = (p, m, arr) => { const x = new R(p.g, m); x.position.copy(p.c); body.add(x); arr.push(x); return x; }; const fb = z => ({ g: new Co(.12, .08), c: new I(sx * e.body.W * .36, e.body.clearance + e.body.H * .5, z), s: new I(1, 1, 1) });
    const H = h || fb(-e.body.L / 2), T = t || fb(e.body.L / 2), h1 = glow(0xfff4d8, 14), t1 = glow(0x701010, 9), b1 = glow(0xff2a1a, 7, 0); hM.push(h1); tM.push(t1); bM.push(b1);
    if (h) { const b = put(h, get(h.mat === 'lens_h' ? 'lens_h' : h.mat), []); lens.push([b, 0 + (s === 'r'), h.c]); } if (t) { const b = put(t, get('lens_t'), []); lens.push([b, 2 + (s === 'r'), t.c]); } if (r) put(r, get('milk'), []);
    put(H, h1, head); put(T, t1, tail); put(T, b1, brake); if (r) { const x = put(r, rM, rev); }
  }
  /* the shafts of light you get in rain and fog */
  const beams = head.map(h => { const g = new Ia(2.6, 16, 40, 12, true); g.translate(0, -8, 0); g.rotateX(-Math.PI / 2 - .05); const u = { uC: { value: new L(1, .93, .8) }, uO: { value: 0 } }; const m = new Po({ transparent: true, depthWrite: false, blending: 2, side: 2, uniforms: u, vertexShader: 'varying vec3 vP, vN, vV; void main(){ vP = position; vec4 p = modelViewMatrix*vec4(position, 1.0); vN = normalMatrix*normal; vV = -p.xyz; gl_Position = projectionMatrix*p; }', fragmentShader: 'uniform vec3 uC; uniform float uO; varying vec3 vP, vN, vV; void main(){ float d = clamp(-vP.z/16.0, 0.0, 1.0), e = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(pow(uC, vec3(2.2)), 1.0)*(uO*0.42*pow(e, 2.0)*pow(1.0 - d, 2.2)*smoothstep(0.0, 0.03, d)); }' }); m.color = u.uC.value; Object.defineProperty(m, 'opacity', { get: () => u.uO.value, set: v => { if (u) u.uO.value = v; }, configurable: true }); const b = new R(g, m); b.position.copy(h.position); b.position.z -= .05; b.renderOrder = 5; b.frustumCulled = false; root.add(b); return b; });
  /* the face, behind its own glass */
  const f = meta.face || (meta.lens && meta.lens.face), face = base.face; if (f) { const w = f[1][0] - f[0][0], h = f[1][1] - f[0][1]; face.scale.set(w / .42, h / .21, 1); face.position.set((f[0][0] + f[1][0]) / 2, (f[0][1] + f[1][1]) / 2, Math.min(f[0][2], f[1][2]) - .004); const fp = piece('face'); if (fp && Math.abs(f[0][2] - f[1][2]) > .01) face.rotation.x = -Math.atan2(f[0][2] - f[1][2], h); }
  /* wheels: tyre, rim, disc on the turning part; the caliper stays with the hub and doesn't */
  const wheels = [], spin = [], ty = e.id === 'chest' ? 'mud' : ['exotic', 'sbs'].includes(e.id) ? 'sport' : 'road';
  for (const t of e.wheels) { const hub = new Fn(); hub.position.set(t.x, t.r, t.z); root.add(hub); const sp = new Fn(); hub.add(sp); const sx = t.w * (t.left ? -1 : 1), add = (n, to, k = 1) => (W[n] || []).map(p => { const x = new R(p.geo, get(p.mat === 'rim' ? 'rimsteel' : p.mat)); x.scale.set(sx, t.r * k, t.r * k); x.userData.kind = n; to.add(x); return x; });
    add(hi ? 'tyre_' + ty : 'tyre_lod', sp); if (!hi && !W.tyre_lod) add('tyre_' + ty, sp); add('rim_s_' + e.id, sp); add('disc', sp); if (hi) { const c = add('caliper', hub); if (t.front) c.forEach(q => (q.rotation.x = Math.PI)); } wheels.push(hub); spin.push(sp); }
  base.pool.material.map = HD.tailT ||= HD.pool(0, 0, 0, 1.5); base.pool.scale.set(1.9, 1.5, 1); base.pool.position.z -= .75; base.pool.position.y = .03; base.pool.material.color.multiplyScalar(.5);
  /* a soft patch of dark under the sills. your own car also has the old blob, which follows the ground */
  return { parts, merged, mats: M, head, tail, brake, rev, hM, tM, bM, beams, wheels, spin, lens, W, get, src };
};
HD.wheelSwap = function (looks, look, n) { /* the custom rims, in the same five sizes the shop sells */
  const t = looks.m, K = t.hd; looks.spinners.forEach(s => s.o.parent?.remove(s.o)); looks.spinners = []; t.spin.forEach((sp, i) => { const a = looks.def.wheels[i], sx = a.w * (a.left ? -1 : 1), k = Xb[n] / Xb[0], stock = look.wheel === 'stock' || !K.W['rim_' + look.wheel]; for (const c of [...sp.children]) if (/^rim_|^spinner/.test(c.userData.kind || '')) sp.remove(c);
    for (const p of K.W[stock ? 'rim_s_' + looks.def.id : 'rim_' + look.wheel] || []) { const x = new R(p.geo, p.mat === 'rim' ? looks.mats.rim : K.get(p.mat)); x.scale.set(sx * (n ? 1.01 : 1), a.r * k, a.r * k); x.userData.kind = 'rim_'; x.layers.mask = t.root.layers.mask; sp.add(x); }
    if (look.wheel === 'spin' && K.W.spinner) for (const p of K.W.spinner) { const x = new R(p.geo, K.get(p.mat === 'rim' ? 'chrome' : p.mat)); x.scale.set(sx, a.r * k, a.r * k); x.layers.mask = t.root.layers.mask; t.wheels[i].add(x); looks.spinners.push({ o: x, a: 0, w: 0, last: 0 }); }
    for (const c of sp.children) if (/^tyre/.test(c.userData.kind || '') && n) c.scale.set(sx, a.r, a.r); }); };
/* the crash damage was sculpted on the old models. every vertex of a new one borrows the movement of the old vertices around it, so all of it still works. done the first time you hit something */
HD.bins = (S, n) => { const s = .09, m = new Map(); let x = 1e9, y = 1e9, z = 1e9; for (let i = 0; i < n; i++) { x = Math.min(x, S[i * 3]); y = Math.min(y, S[i * 3 + 1]); z = Math.min(z, S[i * 3 + 2]); } for (let i = 0; i < n; i++) { const k = Math.floor((S[i * 3] - x) / s) * 1e6 + Math.floor((S[i * 3 + 1] - y) / s) * 1e3 + Math.floor((S[i * 3 + 2] - z) / s); let b = m.get(k); if (!b) m.set(k, b = []); b.push(i); } return { s, m, x, y, z }; };
HD.dents = function (car, id) { /* somebody hit something: whatever's left of the job, now */
  if (car.hdDent === 1) return; const j = HD.job && HD.job.car === car ? HD.job.it : HD.dentJob(car, id); if (HD.job && HD.job.car === car) HD.job = null; for (; !j.next().done;); car.hdDent = 1; };
/* the same job in three millisecond slices, starting while everybody's sat on the grid */
HD.ready = function (g) {
  if (!HD.job) { const l = [g.car, ...(g.race ? g.race.ai.map(e => e.car) : [])], c = l.find(c => c && c.damage && c.model.hd && c.model.hdDent !== 1); if (!c) return; HD.job = { car: c.model, it: (function* () { yield* HD.dentJob(c.model, c.damage.hdId); /* and the way every panel faced before anybody touched it */ for (const [, part] of c.model.parts) for (const k of part.chunks) { c.damage.baseCN(k); yield; } })() }; }
  const t = performance.now(); do { if (HD.job.it.next().done) { HD.job.car.hdDent = 1; HD.job = null; return; } } while (performance.now() - t < 3); };
HD.dentJob = function* (car, id) {
  const old = My[id]; if (!old) return; const key = (car.hd.src === HD.models[id] ? 'h' : 'l') + id, C = HD.dc ||= {}; let done = C[key];
  if (!done) { done = new Map(); const pool = {}; for (const o of old) (pool[o.node] ||= []).push(o); const flat = l => { const P = [], own = []; for (const o of l) { const p = o.geo.attributes.position; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); own.push(o, i); } } const names = new Set(); l.forEach(o => { for (const k of o.morphs.keys()) names.add(k); }); const D = {}; let b = 0; for (const o of l) { for (const [k, m] of o.morphs) { const d = D[k] ||= new Float32Array(P.length); for (let i = 0; i < m.idx.length; i++) for (let c = 0; c < 3; c++) d[(b + m.idx[i]) * 3 + c] = m.d[i * 3 + c]; } b += o.geo.attributes.position.count; } return { P: new Float32Array(P), D }; };
    const all = flat(old.filter(o => o.morphs.size)), by = {}; for (const [name, part] of car.parts) { const s = pool[name] ? (by[name] ||= flat(pool[name])) : all, n = s.P.length / 3, keys = Object.keys(s.D); if (!keys.length) continue; const S = s.P, G = s.grid ||= HD.bins(S, n);
      for (let ci = 0; ci < part.chunks.length; ci++) { const c = part.chunks[ci], m = new Map(), tmp = {}; keys.forEach(k => (tmp[k] = { idx: [], d: [] })); const B = c.base; for (let v = 0; v < c.n; v++) { if (!(v & 63)) yield; const x = B[v * 3], y = B[v * 3 + 1], q = B[v * 3 + 2]; let a0 = 1e9, a1 = 1e9, a2 = 1e9, a3 = 1e9, i0 = 0, i1 = 0, i2 = 0, i3 = 0;
          /* only the old corners nearby: the 27 bins round it, then 125, and all of them only if that still isn't four. asking all of them every time stopped the game for a moment the first time each car was hit */
          const see = i => { const dx = S[i * 3] - x, dy = S[i * 3 + 1] - y, dz = S[i * 3 + 2] - q, d = dx * dx + dy * dy + dz * dz; if (d < a3) { if (d < a0) { a3 = a2; i3 = i2; a2 = a1; i2 = i1; a1 = a0; i1 = i0; a0 = d; i0 = i; } else if (d < a1) { a3 = a2; i3 = i2; a2 = a1; i2 = i1; a1 = d; i1 = i; } else if (d < a2) { a3 = a2; i3 = i2; a2 = d; i2 = i; } else { a3 = d; i3 = i; } } };
          const cx = Math.floor((x - G.x) / G.s), cy = Math.floor((y - G.y) / G.s), cz = Math.floor((q - G.z) / G.s); let ok = 0;
          for (const w of [1, 2]) { if (ok) break; a0 = a1 = a2 = a3 = 1e9; for (let gx = cx - w; gx <= cx + w; gx++) for (let gy = cy - w; gy <= cy + w; gy++) for (let gz = cz - w; gz <= cz + w; gz++) { const bin = G.m.get(gx * 1e6 + gy * 1e3 + gz); if (bin) for (const i of bin) see(i); } ok = a3 <= (w * G.s) ** 2; }
          if (!ok) { a0 = a1 = a2 = a3 = 1e9; for (let i = 0; i < n; i++) see(i); }
          const w0 = 1 / (a0 + .002), w1 = 1 / (a1 + .002), w2 = 1 / (a2 + .002), w3 = 1 / (a3 + .002), w = 1 / (w0 + w1 + w2 + w3); for (const k of keys) { const D = s.D[k], X = (D[i0 * 3] * w0 + D[i1 * 3] * w1 + D[i2 * 3] * w2 + D[i3 * 3] * w3) * w, Y = (D[i0 * 3 + 1] * w0 + D[i1 * 3 + 1] * w1 + D[i2 * 3 + 1] * w2 + D[i3 * 3 + 1] * w3) * w, Z = (D[i0 * 3 + 2] * w0 + D[i1 * 3 + 2] * w1 + D[i2 * 3 + 2] * w2 + D[i3 * 3 + 2] * w3) * w; if (X * X + Y * Y + Z * Z > 1e-8) { tmp[k].idx.push(v); tmp[k].d.push(X, Y, Z); } } }
        for (const k of keys) if (tmp[k].idx.length) m.set(k, { idx: new Uint32Array(tmp[k].idx), d: new Float32Array(tmp[k].d) }); done.set(name + '#' + ci, m); } } C[key] = done; }
  for (const [name, part] of car.parts) part.chunks.forEach((c, i) => { if (!c.morphs.size) c.morphs = done.get(name + '#' + i) || c.morphs; });
};
/* where the roof is over a point, for racks and scoops */
HD.top = function (car, x, q) { let h = -1; for (const { mesh } of car.merged.values()) { if (mesh.material.transparent && mesh.material !== car.mats.glass) continue; const p = mesh.geometry.attributes.position.array, ix = mesh.geometry.index.array; for (let i = 0; i < ix.length; i += 3) { const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, x1 = p[a] - x, z1 = p[a + 2] - q, x2 = p[b] - x, z2 = p[b + 2] - q, x3 = p[c] - x, z3 = p[c + 2] - q, w0 = x2 * z3 - x3 * z2, w1 = x3 * z1 - x1 * z3, w2 = x1 * z2 - x2 * z1; if ((w0 >= 0 && w1 >= 0 && w2 >= 0) || (w0 <= 0 && w1 <= 0 && w2 <= 0)) { const s = w0 + w1 + w2; if (Math.abs(s) > 1e-9) h = Math.max(h, (p[a + 1] * w0 + p[b + 1] * w1 + p[c + 1] * w2) / s); } } } return h; };
/* body kits were cut for a flat slab: move each piece onto the surface that's there now */
HD.fit = function (looks, zone, g, a) { const m = HD.meta[looks.def.id]; if (!m || !zone) return; const p = g.attributes.position; if (zone === 'hood') { const [z0, y0, z1, y1] = m.hood; for (let i = 0; i < p.count; i++) { const k = (p.getZ(i) - z0) / (z1 - z0); p.setY(i, p.getY(i) - a + y0 + (y1 - y0) * k); } }
  else { const dy = (zone === 'deck' ? m.deck : (looks.roofY ??= HD.top(looks.m, 0, (m.roofz[0] + m.roofz[1]) / 2))) - a; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + dy); } p.needsUpdate = true; g.computeVertexNormals(); };
HD.measure = function (looks) { const m = looks.m.hd && HD.meta[looks.def.id], B = looks.B; if (!m) return; const c = (B.shell.x1 - B.shell.x0) / 2; B.lid = { z0: m.hood[0], z1: m.hood[2], x0: -c * .62, x1: c * .62 }; B.glass = { ...(B.glass || B.shell), z0: m.roofz[0], z1: m.roofz[1] }; };
/* the lens glass rides along with the lamp when a crash moves it */
HD.sync = function (m, car) { const all = [...m.head, ...m.tail]; for (const [b, i, home] of m.hd.lens) { const g = all[i], h = m.lampHome[i]; if (g && h) b.position.set(home.x + g.position.x - h.x, home.y + g.position.y - h.y, home.z + g.position.z - h.z); } if (!m.hdL) { m.hdL = 1; m.hdIn = [];
  /* what makes the shape of a car goes in its shadow and its reflection. the seats, the engine, the brakes and the badges don't */
  const by = new Map(Object.entries(m.mats || m.hd.mats || {}).map(([k, v]) => [v, k])), shape = new Set(['paint', 'trim', 'rubber', 'chrome', 'glass']), low = new Set(['lensc', 'lensr', 'lens_h', 'lens_t', 'amber', 'badge', 'enamel', 'red']);
  m.root.traverse(o => { if (!o.isMesh || o.material.isMeshBasicMaterial) return; const k = by.get(o.material), kind = o.userData.kind || '', wheel = /^(tyre|rim)/.test(kind); if (k === undefined && !wheel) { if (!o.material.transparent) o.layers.enable(2); return; }
    const out = wheel ? k === 'sidewall' : kind ? true : !shape.has(k); if (!out) { if (!o.material.transparent && k !== 'chrome') o.layers.enable(2); return; } o.layers.disable(2); if (!low.has(k)) { o.layers.disable(1); if (k !== 'under') m.hdIn.push(o); } }); } };
HD.tag = (t, k) => { if (HD.on && t && HD.tex[k]) t.userData.nr = HD.nr(k); return t; };
/* a normal + roughness sheet to go with a painted wall: tiles of the same brick, and smooth dark glass where the windows are */
HD.K = () => HD.on ? (HD.crt ? 2 : [2, 2, 3, 4][HD.q]) : 1;
HD.wall = function (w, h, k) { if (!HD.on) return null; const c = document.createElement('canvas'); c.width = w * k; c.height = h * k; const g = c.getContext('2d'); g.scale(k, k); g.fillStyle = 'rgb(128,128,200)'; g.fillRect(0, 0, w, h);
  return { c, tile(n, a, b) { const e = HD.tex[n]; if (!e) return; for (let y = 0; y < h; y += b) for (let x = 0; x < w; x += a) g.drawImage(e.im, x, y, a, b); }, win(x, y, a, b) { g.fillStyle = 'rgb(128,40,110)'; g.fillRect(x - .6, y - .8, a + 1.2, 1); g.fillStyle = 'rgb(128,215,110)'; g.fillRect(x - .6, y + b - .2, a + 1.2, 1); g.fillStyle = 'rgb(215,128,110)'; g.fillRect(x - .8, y, 1, b); g.fillStyle = 'rgb(40,128,110)'; g.fillRect(x + a - .2, y, 1, b); g.fillStyle = 'rgb(128,128,18)'; g.fillRect(x + .2, y + .2, a - .4, b - .4); },
    done(t) { const x = new ka(c); x.colorSpace = ''; x.wrapS = x.wrapT = 1e3; x.minFilter = 1008; x.magFilter = 1006; x.anisotropy = HD.anis; t.userData.nr = x; return t; } }; };
/* somebody left their stuff in there */
HD.room = function (g, x, y, w, h, s) { if (!HD.on) return; const r = k => { const v = Math.sin(s * 12.9 + k * 78.2) * 43758.5; return v - Math.floor(v); }; g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = 'rgba(255,255,245,.75)'; if (r(1) < .6) g.fillRect(x + w * (.25 + r(2) * .3), y + h * .07, w * .22, Math.max(.5, h * .035)); g.fillStyle = 'rgba(40,26,16,.7)'; if (r(3) < .7) g.fillRect(x + w * r(4) * .6, y + h * (.62 + r(5) * .15), w * (.2 + r(6) * .3), h * .4); if (r(7) < .4) { g.fillStyle = 'rgba(30,60,30,.75)'; g.beginPath(); g.arc(x + w * (.15 + r(8) * .7), y + h * .72, h * .13, 0, 7); g.fill(); } if (r(9) < .55) { const c = r(10) < .5 ? '150,90,60' : '190,180,160', q = w * (.08 + r(11) * .16); g.fillStyle = `rgba(${c},.75)`; g.fillRect(x, y, q, h); g.fillRect(x + w - q, y, q, h); g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < q; i += 1.2) { g.fillRect(x + i, y, .4, h); g.fillRect(x + w - q + i, y, .4, h); } } g.restore(); };
HD.ps2n = new Set(['PALETTE TEXTURES', 'VERTEX WOBBLE']);
HD.ps2 = new Set(['VIDEO OUTPUT', 'RESOLUTION', 'WIDTH', 'FIELD RENDER', 'PALETTE TEXTURES', 'TEXTURES', '16-BIT DITHER', 'VERTEX WOBBLE']);
HD.menu = function (g, t) {
  const G = ['ps2', 'hd', 'classic'], N = { ps2: 'PS2', hd: 'HD', classic: 'CLASSIC' }, now = HD.on ? HD.crt ? 'ps2' : 'hd' : 'classic'; let want = now; const pick = d => () => { want = G[(G.indexOf(want) + d + 3) % 3]; }, go = () => { if (want === now) return pick(1)(); t.gfx = want; g.applySettings(); const f = setInterval(() => { g.r.fade = Math.min(1, g.r.fade + .12); }, 30); setTimeout(() => { clearInterval(f); const u = new URL(location.href); u.searchParams.delete('gfx'); location.replace(u.href); }, 420); };
  const O = ['auto', 'low', 'medium', 'high', 'ultra'], set = d => { const c = Math.max(0, O.indexOf(t.hdq || 'auto')); t.hdq = O[(c + d + O.length) % O.length]; HD.auto = t.hdq === 'auto'; HD.q = HD.auto ? 2 : O.indexOf(t.hdq) - 1; HD.warm = undefined; g.applySettings(); };
  const say = { ps2: 'the new cars and the new city, down the old yellow cable', hd: 'the same thing with the ps2 taken off. native resolution, no scanlines', classic: 'the old models, the old lights. the way it shipped' };
  const rows = [{ label: 'GRAPHICS', value: () => N[want] + (want === now ? '' : ' · ENTER TO RESTART'), left: pick(-1), right: pick(1), ok: go, hint: () => say[want] + (want === now ? '' : '. enter restarts the game, so finish your race first') }];
  if (HD.on) rows.push({ label: 'DETAIL', value: () => HD.auto ? 'AUTO (' + HD.L().name + ')' : HD.L().name, left: () => set(-1), right: () => set(1), hint: 'auto starts high and steps down if your machine struggles. ultra draws every rival with the full model' }); return rows; };
HD.rows = a => a.filter(e => e && !(HD.on && (HD.crt ? HD.ps2n : HD.ps2).has(e.label))).map(e => HD.on && !HD.crt && e.label === 'FRAME BLEND' ? { ...e, label: 'SPEED BLUR', hint: 'the edges of the picture streak past when you go fast' } : e);
HD.names = 1;

/* ------------------------------------------------------------------------------------------------ roadside things, from props.glb. every one keeps the old one's origin and size, so what you can hit hasn't moved */
HD.pm = () => HD._pm ||= X({ rough: .6 });
HD.card = k => (HD._c ||= {})[k] ||= (() => { const t = new tn(HD.cards[k]); t.colorSpace = ''; t.minFilter = 1008; t.magFilter = 1006; t.anisotropy = HD.anis; t.needsUpdate = true; const m = X({ map: t, alphaTest: .42, side: 2, rough: .9 }); m.alphaToCoverage = HD.L().msaa > 0; return m; })();
HD.loadProps = async function () {
  const t = new Av(); t.setMeshoptDecoder(jy); HD.cards = {}; const u = f => new URL('hd/' + f, document.baseURI).href;
  await Promise.all([new Promise(res => t.load(u('models/props.glb'), g => { g.scene.updateMatrixWorld(true); g.scene.traverse(o => { if (!o.isMesh) return; const s = o.geometry, a = new zr(); for (const [k, n] of [['position', 3], ['normal', 3], ['color', 3], ['uv', 2]]) { const q = s.attributes[k]; const c = s.attributes.position.count, d = new Float32Array(c * n); for (let i = 0; i < c; i++) { if (q) { d[i * n] = q.getX(i); d[i * n + 1] = q.getY(i); if (n > 2) d[i * n + 2] = q.getZ(i); } else if (k === 'color') d[i * n] = d[i * n + 1] = d[i * n + 2] = 1; } if (k === 'uv') for (let i = 1; i < d.length; i += 2) d[i] = 1 - d[i]; a.setAttribute(k, new Dr(d, n)); }
      a.setIndex(new wr(new Uint32Array(s.index.array), 1)); a.applyMatrix4(o.matrixWorld); const N = a.attributes.normal; for (let i = 0; i < N.count; i++) { const l = Math.hypot(N.getX(i), N.getY(i), N.getZ(i)) || 1; N.setXYZ(i, N.getX(i) / l, N.getY(i) / l, N.getZ(i) / l); }
      if (/^(pine|oak\d|sage|tuft)/.test(o.name)) { /* leaves take the light of the whole crown, not of one card */ const p = a.attributes.position; for (let i = 0; i < N.count; i++) { let x = p.getX(i), y = p.getY(i) * .5 + .35, q = p.getZ(i); const l = Math.hypot(x, y, q) || 1; N.setXYZ(i, x / l, y / l, q / l); } } HD.props[o.name] = a; }); res(); }, undefined, res)),
    ...['pine', 'leaf', 'grass', 'sage'].map(k => new Promise(r => { const i = new Image(); i.onload = () => { HD.cards[k] = i; r(); }; i.onerror = r; i.src = u('tex/card_' + k + '.webp'); }))]);
};
HD.hash = (x, z) => { const v = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return v - Math.floor(v); };
HD.swap = function (e) {
  const P = HD.props; if (!HD.on || !P.lamp) return e.pieces; const o = e.pieces, bb = g => { g.boundingBox || g.computeBoundingBox(); return g.boundingBox; }, one = (g, key = 'hdprop', mat = HD.pm(), fall) => ({ key, mat, local: g, lit: true, base: true, fall: fall || (() => X({ rough: .6 })) }), cardP = (g, k) => ({ key: 'hd' + k, mat: HD.card(k), local: g, lit: true, base: true, fall: () => X({ map: HD.card(k).map, alphaTest: .42, side: 2, rough: .9 }) });
  if (e.kind === 'lamp') { const b = bb(o[0].local), h = b.max.y - b.min.y, hd = o[2]; const s = h / 8, L = P.lamp.clone().scale(1, s, 1), H = P.lamphead.clone(); H.translate(0, (s - 1) * 4, 0); return [one(L), { ...hd, local: hd.bank === false ? hd.local : H, base: true }]; }
  if (e.kind === 'signal') { const l = o.find(q => q.key === 'lens'), c = bb(l.local).getCenter(new I()); return [one(P.signal.clone().rotateY(Math.atan2(-c.x, -c.z))), ...o.filter(q => q.key === 'lens')]; }
  if (e.kind === 'lotlamp') return [one(P.lotlamp.clone()), ...o.slice(1)];
  if (e.kind === 'pole') return [one(P.pole.clone()), ...(HD.hash(e.x, e.z) < .3 ? [one(P.poletrafo.clone())] : [])];
  if (e.kind === 'tree') { const r = HD.hash(e.x, e.z);
    if (o[0].key === 'cactus') { const b = bb(o[0].local), s = b.max.y - b.min.y, arms = (o.length - 1) / 2; return [one(P['saguaro' + arms].clone().scale(1, s + .15, 1).translate(0, -.05, 0))]; }
    const tr = bb(o[0].local), co = bb(o[1].local), y0 = tr.min.y, y1 = co.max.y, h = y1 - y0, R = (co.max.x - co.min.x) / 2;
    if (o[1].key === 'leaf') { const k = r * 2 | 0, w = R * 1.35, m = g => g.clone().scale(w, h * .92, w).translate(0, y0 + h * .46, 0); return [one(m(P['oaktrunk' + k])), cardP(m(P['oak' + k]), 'leaf')]; }
    const k = r * 3 | 0, t = new Fa(.05, .26, h * .8, 7).translate(0, y0 + h * .4, 0), n = t.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const q = .8 + .4 * HD.hash(i, e.x); c[i * 3] = .25 * q; c[i * 3 + 1] = .19 * q; c[i * 3 + 2] = .15 * q; } t.setAttribute('color', new Dr(c, 3)); return [one(t), cardP(P['pine' + k].clone().scale(R * 1.45, h * 1.02, R * 1.45).translate(0, y0 + h * .51, 0), 'pine')]; }
  return o; };
HD.thing = k => HD.on && HD.props[k] ? HD.props[k].clone() : null;
/* mountains and mesas: the moonlight is worked out once, when they are placed */
HD.far = function (kind, i, w, h, moon, amb, k, rot) { const g = HD.props[kind + (i % 3)].clone(); g.rotateY(rot); if (i % 2) { g.scale(-1, 1, 1); const x = g.index.array; for (let j = 0; j < x.length; j += 3) { const a = x[j]; x[j] = x[j + 1]; x[j + 1] = a; } } g.scale(w, h, w); g.computeVertexNormals(); const n = g.attributes.normal, c = g.attributes.color, p = g.attributes.position, l = new I(...moon).normalize(); for (let j = 0; j < n.count; j++) { const d = Math.max(0, n.getX(j) * l.x + n.getY(j) * l.y + n.getZ(j) * l.z), f = (1 - Math.exp(-Math.max(0, p.getY(j)) / (h * .5))) * .75 + .25, s = d * k * f; c.setXYZ(j, Math.pow(c.getX(j) * (amb[0] + s * .86), .75), Math.pow(c.getY(j) * (amb[1] + s * .93), .75), Math.pow(c.getZ(j) * (amb[2] + s * 1.1), .75)); } g.translate(0, -h / 2, 0); return new R(g, X({ fog: false, rough: 1 })); };
/* grass, scrub and stones. nothing here has a body: you drive straight through it, same as before when it wasn't there */
HD.scatter = function (group, net, LF, spec) { if (!HD.on || !HD.props.tuft) return; let s = 41; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, m = new cn(), q = new Lt(), up = new I(0, 1, 0), N = [.4, .7, 1, 1.2][HD.q];
  for (const it of spec) { const n = it.n * N | 0, mats = [], cols = []; for (let k = 0, t = 0; k < n && t < n * 8; t++) { let x, z, a; if (it.road && r() < it.road) { const rd = net.roads[r() * net.roads.length | 0], i = r() * rd.path.n | 0, o = (r() < .5 ? -1 : 1) * (rd.def.half + 1.3 + r() * r() * 16); if (rd.tunnel[i]) continue; x = rd.path.cx[i] + rd.path.nx(i) * o; z = rd.path.cz[i] + rd.path.nz(i) * o; } else { x = (r() - .5) * 580; z = (r() - .5) * 580; }
      const nr = net.near(x, z, 14); if (nr && nr.d < nr.half + (it.gap || 1.2)) continue; if (it.not && it.not(x, z)) continue; const y = net.groundAt(x, z); if (it.top && y > it.top) continue; const gx = net.groundAt(x + 1, z) - y, gz = net.groundAt(x, z + 1) - y; if (Math.abs(gx) + Math.abs(gz) > (it.slope || .9)) continue; const sc = it.s[0] + (it.s[1] - it.s[0]) * r() * r(); q.setFromAxisAngle(up, r() * 6.283); mats.push(new cn().compose(new I(x, y - sc * (it.sink || .03), z), q, new I(sc * (.8 + r() * .5), sc * (.75 + r() * .5), sc * (.8 + r() * .5)))); const c = LF.at(x, y + .4, z, 0, 1, 0, new L()), t2 = it.tint || [1, 1, 1], v = .8 + r() * .4; cols.push(new L(Math.min(1.5, c.r * t2[0] * v), Math.min(1.5, c.g * t2[1] * v), Math.min(1.5, c.b * t2[2] * v))); k++; }
    /* in blocks: the grass behind you isn't drawn, and neither is grass so far off a clump of it is a pixel */
    const cells = new Map(); mats.forEach((a, i) => { const e = a.elements, k = Math.floor(e[12] / 72) + ',' + Math.floor(e[14] / 72); cells.has(k) || cells.set(k, []); cells.get(k).push(i); });
    for (const ix of cells.values()) { const im = new ea(HD.props[it.g], it.card ? HD.card(it.card) : HD.pm(), ix.length); ix.forEach((q, i) => { im.setMatrixAt(i, mats[q]); im.setColorAt(i, cols[q]); }); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.computeBoundingBox(); im.name = 'hdscatter'; group.add(im); HD.lods.push({ hi: im, lo: null, b: im.boundingBox.clone(), d: HD.crt ? 80 : 170 }); } } };
/* a w-beam guardrail: the real folded profile, instead of a strip of paper */
HD.rail = function (st, side) { const pr = [[.0, .44], [.055, .475], [.055, .535], [.0, .585], [-.012, .62], [.0, .655], [.055, .705], [.055, .765], [.0, .80]], n = pr.length, P = [], X_ = [], U = []; st.forEach(([x, y, z, nx, nz], i) => pr.forEach(([o, h]) => { P.push(x - nx * side * o, y + h, z - nz * side * o); U.push(i * .5, h); })); for (let i = 0; i < st.length - 1; i++) for (let k = 0; k < n - 1; k++) { const a = i * n + k, b = a + n; X_.push(a, b, a + 1, a + 1, b, b + 1, a, a + 1, b, a + 1, b + 1, b); } const front = X_, g = new zr(); g.setAttribute('position', new Dr(P, 3)); g.setAttribute('uv', new Dr(U, 2));
  /* two sheets back to back, so both sides shade properly */ const A = [], B = []; for (let i = 0; i < front.length; i += 6) { A.push(front[i], front[i + 1], front[i + 2]); B.push(front[i + 3], front[i + 4], front[i + 5]); } const mk = ix => { const q = g.clone(); q.setIndex(ix); q.computeVertexNormals(); return q.toNonIndexed(); }; return Vg([mk(A.filter((_, i) => 1)), mk(B)], false); };
HD.pool = (w, h, r, k) => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), d = g.createImageData(128, 128); for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const px = Math.max(0, Math.abs(x / 63.5 - 1) - w) / (1 - w), py = Math.max(0, Math.abs(y / 63.5 - 1) - h) / (1 - h), q = Math.max(0, 1 - Math.hypot(px, py)), i = (y * 128 + x) * 4; d.data[i] = d.data[i + 1] = d.data[i + 2] = 255 * Math.pow(q * q * (3 - 2 * q), k); d.data[i + 3] = 255; } g.putImageData(d, 0, 0); const t = new ka(c); t.colorSpace = ''; return t; };
/* where the bodywork really is, asked of the model itself */
HD.probe = function (looks) { const lk = looks.look || {}, key = (lk.bumperF === 'stock') + ',' + (lk.bumperR === 'stock'); if (looks._pr && looks._pk === key) return looks._pr; looks._pk = key; const V = []; for (const n of ['shell', ...(lk.bumperF === 'stock' ? ['bumper_f'] : []), ...(lk.bumperR === 'stock' ? ['bumper_r'] : []), 'seam', 'gasket']) { const p = looks.m.parts.get(n); if (p) for (const c of p.chunks) for (let i = 0; i < c.n; i++) V.push(c.base[i * 3], c.base[i * 3 + 1], c.base[i * 3 + 2]); }
  const memo = new Map(), y0 = looks.B.shell.y0; const P = { nose(x, s) { x = Math.abs(x); const k = (s < 0 ? 'f' : 'b') + (x / .06 | 0); let r = memo.get(k); if (r) return r; let z = 0, w = .09; for (let i = 0; i < V.length; i += 3) if (Math.abs(Math.abs(V[i]) - x) < w && V[i + 1] < y0 + .24 && V[i + 2] * s > z) z = V[i + 2] * s; let y = 9; for (let i = 0; i < V.length; i += 3) if (Math.abs(Math.abs(V[i]) - x) < w && V[i + 2] * s > z - .16) y = Math.min(y, V[i + 1]); if (y > 5) y = y0; r = { z: z * s, y: Math.max(y0 - .06, Math.min(y0 + .22, y)) }; memo.set(k, r); return r; },
    /* one clean curve through those samples, so an air intake doesn't put a kink in the lip */ fair(s) { const k = 'c' + s; let f = memo.get(k); if (f) return f; const X = looks.B.shell.x1 - .07, N = 12, z = [], y = []; for (let i = 0; i <= N; i++) { const n = this.nose(X * i / N, s); z.push(n.z * s); y.push(n.y); } for (let i = N - 1; i >= 0; i--) z[i] = Math.max(z[i], z[i + 1]); let sx = 0, sxx = 0, sz = 0, sxz = 0; for (let i = 0; i <= N; i++) { const u = (i / N) ** 3; sx += u; sxx += u * u; sz += z[i]; sxz += u * z[i]; } const n = N + 1, b = Math.min(0, (n * sxz - sx * sz) / (n * sxx - sx * sx)), c = (sz - b * sx) / n, ym = y.slice().sort((p, q) => p - q)[4]; f = x => ({ z: (c + b * Math.min(1, Math.abs(x) / X) ** 3) * s, y: ym }); memo.set(k, f); return f; },
    side(y, z) { const k = 's' + (y / .06 | 0) + ',' + (z / .1 | 0); let r = memo.get(k); if (r !== undefined) return r; r = 0; for (let i = 0; i < V.length; i += 3) if (Math.abs(V[i + 1] - y) < .09 && Math.abs(V[i + 2] - z) < .14) r = Math.max(r, Math.abs(V[i])); memo.set(k, r); return r; } }; return looks._pr = P; };
/* a lip that follows the nose */
HD.wrap = function (looks, g, s) { const P = HD.probe(looks), B = looks.B.shell, z0 = s < 0 ? B.z0 : B.z1, p = g.attributes.position; for (let i = 0; i < p.count; i++) { const n = P.fair(s)(p.getX(i)); p.setZ(i, p.getZ(i) - z0 + n.z); p.setY(i, p.getY(i) + (n.y - B.y0) * .8); } p.needsUpdate = true; g.computeVertexNormals(); return g; };
HD.slices = (a, b, ax) => HD.on && ax === 'x' && Math.abs(b - a) > .7 ? 14 : 1;
/* bolt-on flares: a rolled lip round the wheel that blends into the door skin */
HD.flares = function (looks, u) { const P = HD.probe(looks); for (const e of looks.def.wheels) { const t = e.x < 0 ? -1 : 1, N = 30, pr = [[.24, 0, 0], [.17, .25, .02], [.10, .78, .05], [.045, 1, .075], [.02, .98, .08], [.012, .80, .07], [.012, .2, .0]], V = [], I_ = []; const w = Math.abs(e.x) + e.w * .5 + .035;
    for (let i = 0; i <= N; i++) { const a = -.22 + (Math.PI + .44) * i / N, f = Math.min(1, Math.sin(Math.PI * i / N) * 3 + .25); pr.forEach(([o, k]) => { const R_ = e.r + .035 + o * f, y = e.r + Math.sin(a) * R_, z = e.z + Math.cos(a) * R_, sx = P.side(Math.max(.2, y), z) || w - .06; V.push(t * (sx - .012 + Math.max(.03, w - sx + .012) * k), y, z); }); }
    const n = pr.length; for (let i = 0; i < N; i++) for (let k = 0; k < n - 1; k++) { const a = i * n + k, b = a + n; t > 0 ? I_.push(a, b, a + 1, a + 1, b, b + 1) : I_.push(a, a + 1, b, a + 1, b + 1, b); } const g = new zr(); g.setAttribute('position', new Dr(V, 3)); g.setIndex(I_); g.computeVertexNormals(); { const nn = g.attributes.normal, p = g.attributes.position; let s = 0; for (let i = 0; i < nn.count; i++) s += nn.getX(i) * t; if (s < 0) { const x = g.index.array; for (let j = 0; j < x.length; j += 3) { const q = x[j]; x[j] = x[j + 1]; x[j + 1] = q; } g.computeVertexNormals(); } } g.hs = 1; u('body', 'paint', Hb(g));
    for (let i = 0; i < 9; i++) { const a = .12 + (Math.PI - .24) * i / 8, R_ = e.r + .15, y = e.r + Math.sin(a) * R_, z = e.z + Math.cos(a) * R_, sx = P.side(Math.max(.2, y), z) || w - .06, x = t * (sx + (w - sx) * .56); u('body', 'chrome', Kb(.011, .011, .018, 6, 'x', x, y, z)); } } };
HD.wide = (x0, y0, z0, x1, y1, z1) => { const n = HD.on ? 14 : 1, o = []; for (let i = 0; i < n; i++) o.push(Wb(x0 + (x1 - x0) * i / n, y0, z0, x0 + (x1 - x0) * (i + 1) / n, y1, z1)); return o; };

HD.lods = [];
/* the street furniture used to be one lump the size of the city: half a million triangles in downtown, every corner of every one
   stored three times over, all of it sent to be drawn even with your back to it. same models, packed properly: corners shared, cut
   into blocks so the ones you can't see are skipped, and a plainer copy of the small stuff for the blocks down the road.
   the pieces keep their own run of corners, so knocking a lamp over still just moves its run */
HD.pack = function (B, mesh, key) {
  const g = mesh.geometry, at = g.attributes; if (!HD.on || g.index || at.position.count < 24000) return;
  const names = ['position', 'normal', 'color', 'uv'], size = [3, 3, 3, 2], src = names.map(n => at[n].array), bits = src.map(a => new Uint32Array(a.buffer, a.byteOffset, a.length)), N = at.position.count, out = size.map(k => new Float32Array(N * k)), P = src[0], card = /^hd(pine|leaf|grass|sage)/.test(key), C = 64, cells = new Map(); let top = 0;
  let cap = 1 << 12, table = new Int32Array(cap);
  for (const it of B.list) for (const q of B.ranges.get(it.id) || []) {
    if (q.key !== key) continue; const a = q.start, n = q.count, first = top; while (cap < n * 2) { cap *= 2; table = new Int32Array(cap); } table.fill(0); const mask = cap - 1, ix = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const v = a + i; let h = 2166136261; for (let k = 0; k < 4; k++) for (let c = 0, z = size[k]; c < z; c++) h = Math.imul(h ^ bits[k][v * z + c], 16777619); h ^= h >>> 15; let t = h & mask, e;
      for (;;) { e = table[t]; if (!e) break; const w = e - 1; let same = 1; for (let k = 0; same && k < 4; k++) for (let c = 0, z = size[k]; c < z; c++) if (out[k][w * z + c] !== src[k][v * z + c]) { same = 0; break; } if (same) break; t = (t + 1) & mask; }
      if (!e) { for (let k = 0; k < 4; k++) for (let c = 0, z = size[k]; c < z; c++) out[k][top * z + c] = src[k][v * z + c]; e = table[t] = ++top; } ix[i] = e - 1; }
    q.start = first; q.count = top - first;
    /* the far copy: corners closer together than you could tell at that range become one */
    let far = ix; if (!card) { const seen = new Map(), rep = new Uint32Array(top - first), T = out[0]; for (let v = first; v < top; v++) { const k = (Math.round(T[v * 3] / .055) * 73856093) ^ (Math.round(T[v * 3 + 1] / .13) * 19349663) ^ (Math.round(T[v * 3 + 2] / .055) * 83492791); let o = seen.get(k); if (o === undefined) seen.set(k, o = v); rep[v - first] = o; } const f = []; for (let i = 0; i < n; i += 3) { const x = rep[ix[i] - first], y = rep[ix[i + 1] - first], z = rep[ix[i + 2] - first]; if (x !== y && y !== z && x !== z) f.push(x, y, z); } far = f; }
    const ck = Math.floor(it.x / C) + ',' + Math.floor(it.z / C); let c = cells.get(ck); if (!c) cells.set(ck, c = { hi: [], lo: [], b: new or() }); c.hi.push(ix); c.lo.push(far); HD._p ||= new I(); for (let v = first; v < top; v++) c.b.expandByPoint(HD._p.set(out[0][v * 3], out[0][v * 3 + 1], out[0][v * 3 + 2]));
  }
  const attr = names.map((n, k) => new Dr(out[k].slice(0, top * size[k]), size[k])), geo = () => { const q = new zr(); names.forEach((n, k) => q.setAttribute(n, attr[k])); return q; }, join = l => { let n = 0; for (const a of l) n += a.length; const o = new Uint32Array(n); n = 0; for (const a of l) { o.set(a, n); n += a.length; } return o; };
  const base = geo(); base.setIndex(new wr(new Uint32Array(0), 1)); base.boundingSphere = g.boundingSphere; g.dispose(); mesh.geometry = base;
  for (const c of cells.values()) { const mk = l => { const q = geo(); q.setIndex(new wr(join(l), 1)); q.boundingSphere = c.b.getBoundingSphere(g.boundingSphere.clone()); const m = new R(q, mesh.material); m.matrixAutoUpdate = false; m.layers = mesh.layers; m.name = mesh.name + '_block'; mesh.add(m); return m; }; const hi = mk(c.hi), lo = card ? null : mk(c.lo); if (lo) HD.lods.push({ hi, lo, b: c.b, d: HD.crt ? 42 : 95, swap: 1 }); }
};
/* containers: modelled steel up close, painted boxes further off and in reflections. split into blocks so the ones behind you aren't drawn */
/* a plain box wearing the average grime of the real thing: every side gets the shade that side has up close, fitted from bottom to top */
HD.grime = function (hi, box) { const G = box.index ? box.toNonIndexed() : box.clone(), p = hi.attributes.position, c = hi.attributes.color, uv = hi.attributes.uv, ix = hi.index, S = {}, side = (P, N) => { const m = N.map(Math.abs), k = m.indexOf(Math.max(...m)); return k * 2 + (N[k] > 0 ? 1 : 0); };
  const tri = (a, get) => { const P = a.map(get), e = P[1].map((x, i) => x - P[0][i]), f = P[2].map((x, i) => x - P[0][i]), N = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; return { P, N, A: Math.hypot(...N) / 2 }; };
  for (let t = 0, n = (ix ? ix.count : p.count) / 3; t < n; t++) { const v = [0, 1, 2].map(k => (ix ? ix.getX(t * 3 + k) : t * 3 + k)), T = tri(v, i => [p.getX(i), p.getY(i), p.getZ(i)]); if (!T.A) continue; const s = S[side(T.P, T.N)] ||= { w: 0, y: 0, yy: 0, c: [0, 0, 0], yc: [0, 0, 0], v0: 9, v1: -9 };
    v.forEach((i, q) => { const w = T.A / 3, y = T.P[q][1], C = [c.getX(i), c.getY(i), c.getZ(i)]; s.w += w; s.y += w * y; s.yy += w * y * y; C.forEach((x, k) => { s.c[k] += w * x; s.yc[k] += w * x * y; }); s.v0 = Math.min(s.v0, uv.getY(i)); s.v1 = Math.max(s.v1, uv.getY(i)); }); }
  const P = G.attributes.position, U = G.attributes.uv, C = new Float32Array(P.count * 3); for (let t = 0; t < P.count; t += 3) { const T = tri([t, t + 1, t + 2], i => [P.getX(i), P.getY(i), P.getZ(i)]), k = side(T.P, T.N), s = S[k]; if (!s) { C.fill(.4, t * 3, t * 3 + 9); continue; }
    const D = s.w * s.yy - s.y * s.y; for (let q = 0; q < 3; q++) { for (let m = 0; m < 3; m++) { const b = D > 1e-3 && k >> 1 !== 1 ? (s.w * s.yc[m] - s.y * s.c[m]) / D : 0, a = (s.c[m] - b * s.y) / s.w; C[(t + q) * 3 + m] = Math.min(1, Math.max(0, a + b * T.P[q][1])); } if (k >> 1 === 1) U.setY(t + q, s.v0 + (s.v1 - s.v0) * U.getY(t + q)); } }
  G.setAttribute('color', new wr(C, 3)); return G; };
HD.crates = function (group, box, map, mats, cols) { const hiG = HD.thing('container'), loG = HD.grime(hiG, box), cells = new Map(); mats.forEach((m, i) => { const e = m.elements, k = Math.floor(e[12] / 40) + ',' + Math.floor(e[14] / 40); cells.has(k) || cells.set(k, []); cells.get(k).push(i); }); const mh = X({ map, vc: true, rough: .5 }), ml = X({ map, vc: true, rough: .5 });
  for (const ix of cells.values()) { const mk = (g, m) => { const n = new ea(g, m, ix.length); ix.forEach((q, i) => { n.setMatrixAt(i, mats[q]); n.setColorAt(i, cols[q]); }); n.instanceMatrix.needsUpdate = true; n.computeBoundingSphere(); group.add(n); return n; }; const hi = mk(hiG, mh), lo = mk(loG, ml), b = new or(); hi.computeBoundingBox(); b.copy(hi.boundingBox); HD.lods.push({ hi, lo, b, d: HD.crt ? 24 : 62 }); } };
