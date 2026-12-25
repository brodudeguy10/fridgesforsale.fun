/* ============================================================
   FRIDGE PALACE: renderer, post, quality, resize, frame loop
============================================================ */
import * as THREE from '../lib/three.module.min.js';
import { EffectComposer } from '../lib/addons/postprocessing/EffectComposer.js';
import { RenderPass } from '../lib/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from '../lib/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from '../lib/addons/postprocessing/ShaderPass.js';
import { RoomEnvironment } from '../lib/addons/environments/RoomEnvironment.js';

/* a last pass for the drunk wobble, the vignette and a touch of film grain */
const FinishShader = {
  uniforms: { tDiffuse:{ value:null }, uTime:{ value:0 }, uDrunk:{ value:0 }, uVig:{ value:0.9 }, uGrain:{ value:0.035 }, uFlash:{ value:0 }, uTint:{ value:new THREE.Vector3(1,1,1) }, uSat:{ value:1 }, uChroma:{ value:0 }, tBloom:{ value:null }, uBloom:{ value:0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse, tBloom; uniform float uBloom; uniform float uTime, uDrunk, uVig, uGrain, uFlash, uSat, uChroma; uniform vec3 uTint; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    /* the glow is added here, in the one pass that touches every pixel anyway, instead of being blended into the
       big anti-aliased buffer (which then had to be boiled down a second time) */
    vec4 pic(vec2 p){ vec4 c = texture2D(tDiffuse, p); if(uBloom > 0.0){ vec4 b = texture2D(tBloom, p); c.rgb += b.rgb*b.a; } return c; }
    void main(){
      vec2 uv = vUv;
      float d = uDrunk;
      uv += vec2(sin(uTime*1.3 + uv.y*6.0), cos(uTime*1.1 + uv.x*5.0))*0.006*d;
      vec4 c = pic(uv);
      if(d > 0.01){
        vec2 o = vec2(sin(uTime*0.7), cos(uTime*0.9))*0.012*d;
        vec4 g = pic(uv + o);
        c = mix(c, g, 0.45*min(1.0, d));
        c.rgb *= 1.0 + 0.08*d*sin(uTime*2.0);
      }
      if(uChroma > 0.0){ c.r = pic(uv + vec2(uChroma, 0.0)).r; c.b = pic(uv - vec2(uChroma, 0.0)).b; }
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114)); c.rgb = mix(vec3(l), c.rgb, uSat);
      c.rgb *= uTint;
      vec2 q = vUv - 0.5;
      c.rgb *= mix(1.0, smoothstep(0.85, 0.2, length(q)*(1.0 + d*0.35)), uVig);
      c.rgb += (h(vUv*vec2(1920.0,1080.0) + fract(uTime)) - 0.5)*uGrain;
      c.rgb = mix(c.rgb, vec3(1.0), uFlash);
      gl_FragColor = c;
      /* this is the last pass, so it does the output pass's job too: tone map and
         convert to sRGB here instead of paying for one more full-screen pass */
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
};

/* a lamp that can't reach a pixel, or is behind the surface, used to be worked out in full and then
   multiplied by nothing. now it's skipped. the picture is the same (clearcoat and sheen look at other normals: left alone) */
{
  const k = 'lights_fragment_begin', src = THREE.ShaderChunk[k], call = 'RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );';
  if(src && !src.includes('FP_SKIP')) THREE.ShaderChunk[k] = `#if defined( STANDARD ) && ! defined( USE_CLEARCOAT ) && ! defined( USE_SHEEN )
	#define FP_SKIP if ( directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0 )
#else
	#define FP_SKIP
#endif
` + src.replace(call, 'FP_SKIP ' + call);
}
/* soft light from the room depends only on which way a surface faces, so on a flat wall it is one number.
   it was looked up again for every pixel. now it's looked up at the corners and carried across */
function cornerLight(env){
  const H = env.image && env.image.height, P = THREE.ShaderLib.physical; if(!H || P.vertexShader.includes('FP_CORNER')) return;
  const mip = Math.log2(H) - 2, tw = 1/(3*Math.max(Math.pow(2, mip), 7*16)), th = 1/H, on = '( defined( USE_ENVMAP ) && defined( ENVMAP_MODE_REFLECTION_CUBE ) )';
  const cond = '#if defined( FP_ENV ) && ! defined( FLAT_SHADED ) && ! defined( USE_NORMALMAP ) && ! defined( USE_BUMPMAP ) && ! defined( DOUBLE_SIDED )\n\t#define FP_CORNER\n#endif\n';
  P.vertexShader = P.vertexShader.replace('#include <common>', '#include <common>\n#ifdef USE_ENVMAP\n#define FP_ENV\n#endif\n' + cond + `#ifdef FP_CORNER
	varying vec3 vCornerLight; uniform sampler2D envMap; uniform mat3 envMapRotation;
	#ifndef ENVMAP_TYPE_CUBE_UV
	#define ENVMAP_TYPE_CUBE_UV
	#endif
	#define CUBEUV_TEXEL_WIDTH ${tw.toFixed(12)}
	#define CUBEUV_TEXEL_HEIGHT ${th.toFixed(12)}
	#define CUBEUV_MAX_MIP ${mip.toFixed(1)}
	#include <cube_uv_reflection_fragment>
#endif`).replace('#include <normal_vertex>', '#include <normal_vertex>\n#ifdef FP_CORNER\n\tvCornerLight = textureCubeUV( envMap, envMapRotation * inverseTransformDirection( normalize( transformedNormal ), viewMatrix ), 1.0 ).rgb;\n#endif');
  P.fragmentShader = P.fragmentShader.replace('#include <common>', '#include <common>\n#ifdef USE_ENVMAP\n#define FP_ENV\n#endif\n' + cond + '#ifdef FP_CORNER\n\tvarying vec3 vCornerLight;\n#endif');
  const k = 'lights_fragment_maps'; THREE.ShaderChunk[k] = THREE.ShaderChunk[k].replace('iblIrradiance += getIBLIrradiance( geometryNormal );', '#ifdef FP_CORNER\n\tiblIrradiance += PI * vCornerLight * envMapIntensity;\n#else\n\tiblIrradiance += getIBLIrradiance( geometryNormal );\n#endif');
}
/* the bloom pass, minus its last step: the finish pass does that */
class Glow extends UnrealBloomPass {
  render(r, w, rb){
    const old = r.getClearColor(new THREE.Color()), oa = r.getClearAlpha(), ac = r.autoClear, Q = this.fsQuad; r.autoClear = false; r.setClearColor(this.clearColor, 0);
    const go = (m, t)=>{ Q.material = m; r.setRenderTarget(t); r.clear(); Q.render(r); };
    this.highPassUniforms.tDiffuse.value = rb.texture; this.highPassUniforms.luminosityThreshold.value = this.threshold; go(this.materialHighPassFilter, this.renderTargetBright);
    let src = this.renderTargetBright;
    for(let i=0;i<this.nMips;i++){ const m = this.separableBlurMaterials[i], u = m.uniforms, a = this.renderTargetsHorizontal[i], b = this.renderTargetsVertical[i];
      u.colorTexture.value = src.texture; u.direction.value = UnrealBloomPass.BlurDirectionX; go(m, a);
      u.colorTexture.value = a.texture; u.direction.value = UnrealBloomPass.BlurDirectionY; go(m, b); src = b; }
    const c = this.compositeMaterial.uniforms; c.bloomStrength.value = this.strength; c.bloomRadius.value = this.radius; c.bloomTintColors.value = this.bloomTintColors; go(this.compositeMaterial, this.renderTargetsHorizontal[0]);
    this.late.tBloom.value = this.renderTargetsHorizontal[0].texture; this.late.uBloom.value = 1;
    r.setClearColor(old, oa); r.autoClear = ac;
  }
}
export class Engine {
  constructor(C, mount){
    this.C = C;
    this.mount = mount;
    this.quality = C.save.settings.quality || 'auto';
    const canvas = document.createElement('canvas');
    canvas.id = 'fp-canvas';
    mount.appendChild(canvas);
    this.canvas = canvas;
    let r = null;
    try{ r = new THREE.WebGLRenderer({ canvas, antialias:false, powerPreference:'high-performance', stencil:false }); }
    catch(e){ throw new Error('webgl'); }
    this.renderer = r;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.95;
    r.shadowMap.enabled = false;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07060a);
    this.scene.fog = new THREE.Fog(0x120a14, 26, 70);
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.05, 160);
    this.scene.add(this.camera);
    /* the gun in your hands lives in its own little scene, drawn after the
       world with a cleared depth buffer, so it never clips into walls */
    this.vmScene = new THREE.Scene();
    this.vmCamera = new THREE.PerspectiveCamera(58, 1, 0.01, 10);
    this.vmScene.add(this.vmCamera);
    this.afterRender = [];
    /* reflections for the gold and the chrome come from a generated room */
    const pm = new THREE.PMREMGenerator(r);
    const env = new RoomEnvironment(r);
    this.envMap = pm.fromScene(env, 0.035).texture;
    this.scene.environment = this.envMap; cornerLight(this.envMap);
    this.vmScene.environment = this.envMap;
    this.scene.environmentIntensity = 0.55;
    env.dispose(); pm.dispose();
    this.clock = new THREE.Clock();
    this.updaters = [];
    this.t = 0;
    this.fpsAcc = 0; this.fpsN = 0; this.fps = 60; this.scale = 1;
    this.setupPost();
    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize);
    /* everything that listens on the canvas passes this signal, so leaving drops every listener at once */
    this.abort = new AbortController(); this.signal = this.abort.signal;
    this.resize();
  }
  isMobile(){ return (navigator.maxTouchPoints > 0 && Math.min(innerWidth, innerHeight) < 900) || innerWidth < 760; }
  preset(){
    let q = this.quality;
    if(q === 'auto') q = this.isMobile() ? 'low' : 'high';
    return q;
  }
  /* the post chain. tier is what it's built for: high (MSAA x4 + bloom),
     med (MSAA x2 + bloom), low (no MSAA, no bloom). on 'auto' the tier can
     step down at runtime if frames drag even at the lowest render scale. */
  setupPost(tier){
    const r = this.renderer, q = tier || this.postTier || this.preset();
    this.postTier = q;
    /* the finish uniforms object survives a rebuild, so anything holding it keeps working */
    const keep = this.finish ? this.finish.uniforms : null;
    if(this.composer){ try{ this.composer.renderTarget1.dispose(); this.composer.renderTarget2.dispose(); }catch(e){} try{ this.bloom && this.bloom.dispose(); }catch(e){} }
    const rt = new THREE.WebGLRenderTarget(4, 4, { type:THREE.HalfFloatType, samples: q === 'high' ? 4 : q === 'med' ? 2 : 0 });
    this.composer = new EffectComposer(r, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.vmPass = new RenderPass(this.vmScene, this.vmCamera); this.vmPass.clear = false; this.vmPass.clearDepth = true;
    this.vmPass.enabled = !!this.vmOn;
    this.composer.addPass(this.vmPass);
    this.bloom = new Glow(new THREE.Vector2(256, 256), 0.55, 0.5, 0.9);
    this.bloom.enabled = q !== 'low';
    this.composer.addPass(this.bloom);
    this.finish = new ShaderPass(FinishShader);
    this.composer.addPass(this.finish);
    if(keep){ this.finish.uniforms = keep; this.finish.material.uniforms = keep; }
    else this.finish.uniforms.uGrain.value = q === 'low' ? 0.02 : 0.035;
    this.bloom.late = this.finish.uniforms; this.finish.uniforms.uBloom.value = 0;
  }
  setQuality(q){ this.quality = q; this.C.save.settings.quality = q; this.C.save.write(); this.setupPost(this.preset()); this.scale = 1; this.resize(); }
  resize(){
    const w = this.mount.clientWidth || innerWidth, h = this.mount.clientHeight || innerHeight;
    const q = this.postTier || this.preset();
    /* device pixel ratio, capped per tier, and then capped again by a pixel
       budget so a 4K or retina screen doesn't render 8 million pixels a frame */
    const cap = q === 'low' ? 1.25 : q === 'med' ? 1.5 : 2;
    const budget = q === 'low' ? 1.2e6 : q === 'med' ? 2.4e6 : 3.8e6;
    let base = Math.min(cap, devicePixelRatio || 1);
    if(w*h*base*base > budget) base = Math.max(0.6, Math.sqrt(budget/(w*h)));
    this.pr = base*this.scale;
    this.renderer.setPixelRatio(this.pr);
    this.renderer.setSize(w, h, false);
    this.canvas.style.width = w + 'px'; this.canvas.style.height = h + 'px';
    this.composer.setPixelRatio(this.pr);
    this.composer.setSize(w, h);
    this.bloom.setSize(Math.round(w*this.pr/2), Math.round(h*this.pr/2));
    this.camera.aspect = w/h;
    this.camera.fov = w/h < 0.8 ? 82 : 72;
    this.camera.updateProjectionMatrix();
    this.vmCamera.aspect = w/h; this.vmCamera.fov = w/h < 0.8 ? 70 : 58; this.vmCamera.updateProjectionMatrix();
  }
  on(fn){ this.updaters.push(fn); return fn; }
  off(fn){ const i = this.updaters.indexOf(fn); if(i >= 0) this.updaters.splice(i, 1); }
  start(){
    if(this.running) return;
    this.running = true; this.clock.getDelta();
    const loop = ()=>{
      if(!this.running) return;
      this.raf = requestAnimationFrame(loop);
      /* timeScale: the cold open's slow motion when you get spotted */
      const dt = Math.min(0.05, this.clock.getDelta())*(this.timeScale === undefined ? 1 : this.timeScale);
      this.t += dt;
      for(let i=0;i<this.updaters.length;i++){ try{ this.updaters[i](dt, this.t); }catch(e){ console.error(e); } }
      this.finish.uniforms.uTime.value = this.t;
      this.vmPass.enabled = !!this.vmOn;
      this.composer.render(dt);
      /* anything that needs the finished frame (the heist's last screenshot) reads it here,
         before the browser clears the drawing buffer */
      if(this.afterRender.length){ const a = this.afterRender.splice(0); a.forEach(f=>{ try{ f(this.canvas); }catch(e){ console.error(e); } }); }
      this.adapt(dt);
    };
    loop();
  }
  stop(){ this.running = false; cancelAnimationFrame(this.raf); }
  /* advance the world without drawing (used by tests and by the blackout skip) */
  tick(dt, n){ if(this.timeScale !== undefined) dt *= this.timeScale; for(let k=0;k<(n || 1);k++){ this.t += dt; for(let i=0;i<this.updaters.length;i++){ try{ this.updaters[i](dt, this.t); }catch(e){ console.error(e); } } } }
  /* dynamic resolution: if frames drag, render fewer pixels. timed on the wall clock: dt is capped for the game's
     sake, so a machine crawling at 3 fps used to look like 20 from in here and took a minute to get any help */
  adapt(){
    const now = performance.now(), gap = now - (this.adLast || now); this.adLast = now;
    if(gap > 1500 || document.hidden || !this.adT){ this.adT = now; this.fpsN = 0; return; }   /* came back from another tab: don't count it */
    this.fpsN++;
    const el = (now - this.adT)/1000;
    if(el < 2) return;
    this.fps = this.fpsN/el; this.adT = now; this.fpsN = 0;
    if(!this.adWarm){ this.adWarm = 1; return; }   /* the first two seconds are the doors opening, not the machine */
    if(this.noAdapt) return;
    const old = this.scale, auto = this.quality === 'auto';
    /* really crawling, twice running: straight to the light version, no walking down the stairs */
    this.crawl = this.fps < 14 ? (this.crawl || 0) + 1 : 0;
    if(auto && this.crawl >= 2 && this.postTier !== 'low'){ this.crawl = 0; this.setupPost('low'); this.scale = 0.7; this.resize(); console.info('fridge palace: post effects stepped down to low'); return; }
    if(this.fps < 40 && this.scale > 0.55) this.scale = Math.max(0.55, Math.min(this.scale - 0.12, this.scale*Math.max(0.6, Math.sqrt(this.fps/45))));
    else if(this.fps > 57 && this.scale < 1) this.scale = Math.min(1, this.scale + 0.06);
    /* still dragging at the lowest scale: on auto, drop the post tier one step */
    if(auto && this.fps < 32 && old <= 0.56){
      this.slowN = (this.slowN || 0) + 1;
      if(this.slowN >= 2 && this.postTier !== 'low'){ this.slowN = 0; this.setupPost(this.postTier === 'high' ? 'med' : 'low'); this.scale = 0.8; this.resize(); console.info('fridge palace: post effects stepped down to ' + this.postTier); }
    } else this.slowN = 0;
    if(old !== this.scale) this.resize();
  }
  dispose(){
    this.stop();
    window.removeEventListener('resize', this.resize);
    try{ this.abort.abort(); }catch(e){}
    /* release everything the scene used before the renderer goes. three hangs a 'dispose' listener on every
       geometry, material and texture it uploads; the ones that outlive a visit (shared, module-level ones) would
       otherwise keep the old renderer, its context and all its buffers alive, about 5 MB a visit */
    try{
      const geos = new Set(), mats = new Set(), texs = new Set();
      const addTex = v => { if(v && v.isTexture) texs.add(v); };
      const addMat = m => { if(!m || mats.has(m)) return; mats.add(m); for(const k in m){ const v = m[k]; addTex(v); if(v && v.value) addTex(v.value); } if(m.uniforms) for(const k in m.uniforms){ const u = m.uniforms[k]; if(u) addTex(u.value); } };
      this.scene.traverse(o => { if(o.geometry) geos.add(o.geometry); if(o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(addMat); });
      addTex(this.scene.background); addTex(this.scene.environment);
      geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); texs.forEach(t => t.dispose());
      if(this.composer){ for(const p of this.composer.passes) try{ p.dispose && p.dispose(); }catch(e){} try{ this.composer.dispose && this.composer.dispose(); }catch(e){} }
    }catch(e){ console.warn('engine dispose', e); }
    try{ this.renderer.renderLists.dispose(); this.renderer.dispose(); this.renderer.forceContextLoss(); }catch(e){}
    this.canvas.remove();
  }
}
