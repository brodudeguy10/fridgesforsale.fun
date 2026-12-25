/* ============================================================
   THE ROOM: what you see over the decks. an LED floor that hits on
   the beat, six moving heads on the truss, a fridge covered in
   mirror tiles where the disco ball should be, the bar and its
   fridge, the door and the bouncer, speaker stacks that breathe
   with the low end, haze, snow cannons, bloom over all of it.
   everything moves off the leading deck's beat and the part of the
   record it's in. FREEZE stops all of it mid-motion.
============================================================ */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { AfterimagePass } from 'three/addons/postprocessing/AfterimagePass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Crowd, type Dancer } from './crowd';
import type { FightStage } from './fight';
import { XMAS, ClubXmas } from './xmas';

export interface FloorState {
  dt: number; t: number; beat: number; bpm: number; playing: boolean;
  frozen: boolean; frozenBeat: number; held: number;
  hype: number; section: string; build: number;            // build: 0..1 through a build-up
  low: number; mid: number; high: number;                  // the master's energy by band, 0..1
  wA: number; wB: number;                                  // how much of each deck is on the floor
  strobe: boolean;
  meltdown: boolean; double: number; roll: number; trails: number;     // the meltdown, and what the drinks do to your eyes
}
const ICE = new THREE.Color('#8ae6ff'), A = new THREE.Color('#4fd1ff'), B = new THREE.Color('#ff5c8a'), WHITE = new THREE.Color('#eaf7ff');
const RED = new THREE.Color('#ff3b1f'), ORANGE = new THREE.Color('#ffa21f'), EMBER = new THREE.Color('#ff6a2b');
const DRUNK = {
  uniforms: { tDiffuse: { value: null }, uAmt: { value: 0 }, uT: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uAmt; uniform float uT; varying vec2 vUv;
    void main() { vec4 a = texture2D(tDiffuse, vUv); if (uAmt < 0.002) { gl_FragColor = a; return; }
      vec2 o = vec2(cos(uT * 0.7), sin(uT * 0.9)) * uAmt * 0.02; vec4 b = texture2D(tDiffuse, vUv + o);
      vec4 bl = (texture2D(tDiffuse, vUv + vec2(0.003, 0.0) * uAmt) + texture2D(tDiffuse, vUv - vec2(0.003, 0.0) * uAmt) + texture2D(tDiffuse, vUv + vec2(0.0, 0.005) * uAmt) + texture2D(tDiffuse, vUv - vec2(0.0, 0.005) * uAmt)) * 0.25;
      gl_FragColor = mix(mix(a, bl, uAmt * 0.6), b, 0.42 * uAmt); }`,
};
const ROOM = { x: 11, y: 6.6, z0: -3, z1: 17.2 };
const TILE = { nx: 13, nz: 9, x0: -6.5, z0: 2.5, size: 1 };

function canvas(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!); return c;
}
function tex(c: HTMLCanvasElement, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; }
const glow = (c: THREE.Color, k: number) => new THREE.Color(c.r * k, c.g * k, c.b * k);

export class Club implements FightStage {
  readonly renderer: THREE.WebGLRenderer; readonly scene = new THREE.Scene(); readonly camera: THREE.PerspectiveCamera;
  readonly crowd: Crowd; private composer: EffectComposer; private bloom: UnrealBloomPass;
  private tiles!: THREE.InstancedMesh; private tileCol = new THREE.Color(); private xcol = new THREE.Color();
  private beams: { g: THREE.Group; m: THREE.ShaderMaterial; head: THREE.Mesh; pan: number; tilt: number; hit: THREE.Vector3; col: THREE.Color; i: number }[] = [];
  private fridge!: THREE.Group; private dots!: THREE.Points; private dotDirs: THREE.Vector3[] = []; private fridgeAng = 0;
  private haze: THREE.Mesh[] = []; private woofers: THREE.Mesh[] = []; private signMat!: THREE.MeshBasicMaterial; private boothStrip!: THREE.MeshBasicMaterial;
  private snow!: THREE.Points; private snowV!: Float32Array; private snowLife!: Float32Array; private snowN = 1600; private snowHead = 0;
  private lights: THREE.PointLight[] = []; private flash = 0; private shake = 0; private punch = 0; private dolly = 0;
  private lastBeat = -1; private w = 1; private h = 1; private fog: THREE.FogExp2;
  private crowdLights = Array.from({ length: 6 }, () => ({ pos: new THREE.Vector3(), col: new THREE.Color() }));
  private env!: THREE.Texture; private snowLive = 0;
  /** how easy the room is going on the machine: 0 is everything on. it only leaves 0 when the machine can't keep up, and it comes back */
  ease = 0; private slow = 0; private quick = 0; private hold = 0; private tick = 0;
  private beamPhase = 0; private drunkPass: ShaderPass; private after: AfterimagePass;
  private gear: { m: THREE.Mesh; v: THREE.Vector3; w: THREE.Vector3; home: THREE.Vector3; flying: boolean }[] = [];
  private xmas: ClubXmas | null = null; private xsignT = 24;
  private fighter: THREE.Mesh | null = null; private fightK = 0; private fightOnNow = false; private leanX = 0; private duck = 0; private fighterTex: THREE.CanvasTexture | null = null;

  constructor(readonly canvasEl: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 0.95;
    this.camera = new THREE.PerspectiveCamera(30, 4, 0.1, 80);
    this.fog = new THREE.FogExp2(0x03050a, 0.024); this.scene.fog = this.fog; this.scene.background = new THREE.Color(0x05070c);
    const pm = new THREE.PMREMGenerator(this.renderer); this.env = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    this.buildRoom(); this.buildFloor(); this.buildTruss(); this.buildFridge(); this.buildHaze(); this.buildSnow();
    // the reflections go on what reflects: metal, the fridge, the bar. the walls and the ceiling are matte, and working out a
    // reflection for every pixel of them was the most expensive thing in the room. they get the same light flat
    this.scene.traverse(o => { const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial; if (m && m.isMeshStandardMaterial) { m.envMap = this.env; m.envMapIntensity = 0.12; } });
    // nothing in the building moves but what's moved by hand below
    this.scene.updateMatrixWorld(true); this.scene.traverse(o => { if (o !== this.scene && !(o as THREE.Light).isLight) o.matrixAutoUpdate = false; });
    for (const o of [this.fridge, ...this.beams.map(b => b.g), ...this.woofers, ...this.gear.map(g => g.m)]) o.matrixAutoUpdate = true;
    this.crowd = new Crowd(this.scene);
    if (XMAS) this.xmas = new ClubXmas(this.scene, this.fridge, this.woofers);
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.drunkPass = new ShaderPass(DRUNK); this.composer.addPass(this.drunkPass);
    this.after = new AfterimagePass(0.7); this.after.enabled = false; this.composer.addPass(this.after);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 128), 0.6, 0.42, 0.62); this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
  }

  private ratio() { return Math.min(window.devicePixelRatio || 1, 1.5) * [1, 1, 0.85, 0.7][this.ease]; }
  private fit() {
    this.renderer.setPixelRatio(this.ratio()); this.composer.setPixelRatio(this.ratio()); this.renderer.setSize(this.w, this.h, false); this.composer.setSize(this.w, this.h);
    // the first thing to go is the fine end of the glow (nearly a fifth of the frame), then some sharpness
    const k = this.ratio() * (this.ease ? 0.6 : 1); if (this.ease) this.bloom.setSize(this.w * k, this.h * k); this.bloom.radius = this.ease ? 0.2 : 0.42;
  }
  /** one step down only after two bad seconds in a row, one step up after ten good ones. a hidden tab or a hitch isn't "slow" */
  private govern() {
    const now = performance.now(), ms = now - this.tick; this.tick = now; if (ms > 250) { this.slow = this.quick = 0; return; }
    this.hold -= ms; if (ms > 21) { this.slow += ms; this.quick = 0; } else { this.slow = Math.max(0, this.slow - ms * 1.5); this.quick += ms; }
    let to = this.ease;
    if (this.slow > 2000 && this.hold <= 0 && to < 3) to++; else if (this.quick > 10000 && this.hold <= 0 && to > 0) to--;
    if (to === this.ease) return;
    // it came back up and had to go down again: this machine has found its level, so ask less often
    this.hold = to < this.ease ? 4000 : (this.hold0 = Math.min(120000, this.hold0 * 2)); this.ease = to; this.slow = this.quick = 0; this.fit();
  }
  private hold0 = 4000;
  resize(w: number, h: number) {
    w = Math.max(32, Math.round(w)); h = Math.max(16, Math.round(h)); if (w === this.w && h === this.h) return; this.w = w; this.h = h;
    this.fit();
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  /** matte: the room's own soft light added flat, as much as a wall facing that way used to get from the reflections */
  private flat(m: THREE.MeshLambertMaterial, amb: number) {
    m.emissive.copy(m.color).multiplyScalar(amb); m.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.0012);'); }; return m;
  }
  /* ------------------------------------------------------------ the room */
  private buildRoom() {
    const S = this.scene;
    S.add(new THREE.AmbientLight(0x1c2440, 0.55));
    // floor around the dance floor: dark, a little shine
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.x * 2, ROOM.z1 - ROOM.z0), new THREE.MeshStandardMaterial({ color: 0x0a0d14, roughness: 0.38, metalness: 0.35 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, (ROOM.z0 + ROOM.z1) / 2); S.add(floor);
    // walls in frost
    const frost = tex(canvas(512, 512, g => {
      g.fillStyle = '#0c1220'; g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 2600; i++) { const v = 14 + Math.random() * 18; g.fillStyle = `rgba(${v},${v + 8},${v + 22},0.6)`; g.fillRect(Math.random() * 512, Math.random() * 512, 2, 2); }
      g.lineCap = 'round';
      const grow = (x: number, y: number, a: number, L: number, d: number) => { if (d <= 0 || L < 2) return; const x1 = x + Math.cos(a) * L, y1 = y + Math.sin(a) * L; g.strokeStyle = `rgba(170,220,255,${0.05 + d * 0.025})`; g.lineWidth = d * 0.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y1); g.stroke(); grow(x1, y1, a + (Math.random() - 0.5) * 0.5, L * 0.78, d - 1); if (Math.random() < 0.6) grow(x1, y1, a + 0.7, L * 0.5, d - 2); if (Math.random() < 0.6) grow(x1, y1, a - 0.7, L * 0.5, d - 2); };
      for (let i = 0; i < 40; i++) grow(Math.random() * 512, Math.random() * 512, Math.random() * 6.28, 14 + Math.random() * 20, 6);
    }));
    frost.wrapS = frost.wrapT = THREE.RepeatWrapping; frost.repeat.set(4, 1.2);
    const wallMat = (amb: number) => this.flat(new THREE.MeshLambertMaterial({ map: frost, emissiveMap: frost, color: 0x9fb4d8 }), amb);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.x * 2, ROOM.y), wallMat(0.0791)); back.position.set(0, ROOM.y / 2, ROOM.z1); back.rotation.y = Math.PI; S.add(back);
    for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.z1 - ROOM.z0, ROOM.y), wallMat(sx < 0 ? 0.1074 : 0.0879)); w.position.set(sx * ROOM.x, ROOM.y / 2, (ROOM.z0 + ROOM.z1) / 2); w.rotation.y = -sx * Math.PI / 2; S.add(w); }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(ROOM.x * 2, ROOM.z1 - ROOM.z0), this.flat(new THREE.MeshLambertMaterial({ color: 0x05070b }), 0.0619)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, ROOM.y, (ROOM.z0 + ROOM.z1) / 2); S.add(ceil);
    // the sign over the bar
    const sign = canvas(1024, 256, g => this.paintSign(g, 'CLUB FREEZE'));
    this.signCv = sign;
    this.signMat = new THREE.MeshBasicMaterial({ map: tex(sign), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
    this.signMat.color.setScalar(2.2);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.65), this.signMat); sg.position.set(-0.3, 3.45, ROOM.z1 - 0.05); sg.rotation.y = Math.PI; S.add(sg);
    // the little signs
    const small = (txt: string, color: string, w: number, h: number, size: number) => {
      const m = new THREE.MeshBasicMaterial({ map: tex(canvas(512, 128, g => { g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px Anton, Impact, sans-serif`; g.shadowColor = color; g.shadowBlur = 22; g.fillStyle = color; g.fillText(txt, 256, 66); g.shadowBlur = 0; g.fillStyle = '#fff'; g.globalAlpha = 0.85; g.fillText(txt, 256, 66); })), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
      m.color.setScalar(1.8); return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
    };
    const dress = small('DRESS COLD', '#ff5c8a', 3.2, 0.8, 84); dress.position.set(ROOM.x - 0.05, 3.6, 9); dress.rotation.y = -Math.PI / 2; S.add(dress);
    const nof = small('NO OUTSIDE FRIDGES', '#ffb340', 3.6, 0.9, 64); nof.position.set(-ROOM.x + 0.05, 3.5, 7); nof.rotation.y = Math.PI / 2; S.add(nof);
    const exit = small('EXIT', '#ff3b3b', 1.1, 0.28, 90); exit.position.set(-ROOM.x + 0.06, 2.9, 13.4); exit.rotation.y = Math.PI / 2; S.add(exit);
    const open = XMAS ? small('NAUGHTY LIST ONLY', '#5dff9d', 2.4, 0.6, 62) : small('OPEN 12 – 4', '#5dff9d', 1.8, 0.45, 80); open.position.set(-6.2, 2.6, ROOM.z1 - 0.06); open.rotation.y = Math.PI; S.add(open);
    // the door
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.6, 1.6), new THREE.MeshStandardMaterial({ color: 0x1a1d26, roughness: 0.6, metalness: 0.4 })); door.position.set(-ROOM.x + 0.08, 1.3, 13.4); S.add(door);
    const doorLight = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.05), new THREE.MeshBasicMaterial({ color: glow(new THREE.Color('#ff5c5c'), 3), toneMapped: false })); doorLight.position.set(-ROOM.x + 0.17, 2.65, 13.4); doorLight.rotation.y = Math.PI / 2; S.add(doorLight);
    // the bar: counter, glowing edge, the shelf, the house fridge
    const counter = new THREE.Mesh(new THREE.BoxGeometry(8, 1.1, 1), new THREE.MeshStandardMaterial({ color: 0x0d1118, roughness: 0.3, metalness: 0.6 })); counter.position.set(0.4, 0.55, 14.3); S.add(counter);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(8.04, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: glow(ICE, 3.2), toneMapped: false })); edge.position.set(0.4, 1.1, 13.79); S.add(edge);
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(7, 0.06, 0.45), new THREE.MeshBasicMaterial({ color: glow(ICE, 1.4), toneMapped: false })); shelf.position.set(-0.4, 1.95, 16.9); S.add(shelf);
    const bottles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.06, 0.07, 0.36, 8), new THREE.MeshBasicMaterial({ toneMapped: false }), 34);
    const bc = ['#ffb340', '#5dff9d', '#8ae6ff', '#ff5c8a', '#e9f7ff', '#a78bff'];
    for (let i = 0; i < 34; i++) { const m = new THREE.Matrix4().makeTranslation(-3.6 + i * 0.2, 2.17, 16.85 + (i % 2) * 0.12); bottles.setMatrixAt(i, m); bottles.setColorAt(i, glow(new THREE.Color(bc[i % bc.length]), 1.6 + Math.random())); }
    S.add(bottles);
    const fr = new THREE.Group(); fr.position.set(5.3, 0, 16.4); S.add(fr);
    const part = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); fr.add(m); };
    part(new THREE.BoxGeometry(1.3, 2.4, 0.9), new THREE.MeshStandardMaterial({ color: 0xdde6ee, roughness: 0.25, metalness: 0.3 }), 0, 1.2, 0);
    part(new THREE.BoxGeometry(1.32, 0.025, 0.02), new THREE.MeshBasicMaterial({ color: glow(ICE, 4), toneMapped: false }), 0, 1.55, -0.46);
    part(new THREE.BoxGeometry(0.05, 0.5, 0.06), new THREE.MeshStandardMaterial({ color: 0x8a97a6, metalness: 0.8, roughness: 0.3 }), -0.52, 1.95, -0.48);
    const barLight = new THREE.PointLight(0x8ae6ff, 6, 9, 1.6); barLight.position.set(0.5, 2.8, 14.2); S.add(barLight);
    // speaker stacks by the booth: the woofers breathe with the low end
    const wtex = tex(canvas(128, 128, g => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, '#2a3242'); gr.addColorStop(0.25, '#0b0e14'); gr.addColorStop(0.8, '#161b25'); gr.addColorStop(0.92, '#3a4456'); gr.addColorStop(1, '#0b0e14'); g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 62, 0, 6.29); g.fill(); }));
    for (const sx of [-1, 1]) {
      const cab = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.2, 1.1), new THREE.MeshStandardMaterial({ color: 0x0b0d12, roughness: 0.7 })); cab.position.set(sx * 8.3, 1.6, 2.2); S.add(cab);
      for (const y of [0.85, 2.15]) { const wf = new THREE.Mesh(new THREE.CircleGeometry(0.55, 32), new THREE.MeshStandardMaterial({ map: wtex, roughness: 0.6 })); wf.position.set(sx * 8.3, y, 1.64); wf.rotation.y = Math.PI; S.add(wf); this.woofers.push(wf); }
    }
    // the booth you're standing behind
    const booth = new THREE.Mesh(new THREE.BoxGeometry(7.5, 1.25, 1.2), new THREE.MeshStandardMaterial({ color: 0x07090e, roughness: 0.5, metalness: 0.5 })); booth.position.set(0, 0.62, 0.1); S.add(booth);
    // the gear on the booth: two players and a mixer. for now
    const gm = new THREE.MeshStandardMaterial({ color: 0x1b1f28, roughness: 0.35, metalness: 0.6 }), gl = new THREE.MeshBasicMaterial({ color: glow(A, 1.3), toneMapped: false });
    for (const [x, w] of [[-1.25, 0.95], [0, 0.7], [1.25, 0.95]] as [number, number][]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.12, 0.75), gm); m.position.set(x, 1.31, 0); this.scene.add(m);
      const led = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.32, w * 0.32, 0.02, 24), gl); led.position.set(0, 0.07, 0); m.add(led);
      this.gear.push({ m, v: new THREE.Vector3(), w: new THREE.Vector3(), home: m.position.clone(), flying: false });
    }
    this.boothStrip = new THREE.MeshBasicMaterial({ color: glow(A, 3), toneMapped: false });
    const strip = new THREE.Mesh(new THREE.BoxGeometry(7.52, 0.045, 0.04), this.boothStrip); strip.position.set(0, 1.2, 0.72); S.add(strip);
    // moving light rigs for the room: they follow the beams' hits
    for (let i = 0; i < 4; i++) { const L = new THREE.PointLight(0xffffff, 0, 10, 1.4); L.position.set(-5 + i * 3.3, 2.4, 6); S.add(L); this.lights.push(L); }
  }

  private signCv!: HTMLCanvasElement; private signT = 0;
  private paintSign(g: CanvasRenderingContext2D, txt: string) {
    g.clearRect(0, 0, 1024, 256); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '150px Anton, Impact, sans-serif';
    for (const [blur, a] of [[40, 0.9], [18, 1], [4, 1]] as [number, number][]) { g.shadowColor = '#8ae6ff'; g.shadowBlur = blur; g.fillStyle = `rgba(200,245,255,${a})`; g.fillText(txt, 512, 136); }
    g.shadowBlur = 0; g.fillStyle = '#ffffff'; g.fillText(txt, 512, 136);
  }
  /** the sign over the bar says something else for a while */
  sign(txt: string, seconds: number) { this.paintSign(this.signCv.getContext('2d')!, txt); this.signMat.map!.needsUpdate = true; this.signT = seconds; }

  /* ------------------------------------------------------------ the LED floor */
  private buildFloor() {
    const n = TILE.nx * TILE.nz;
    this.tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(TILE.size * 0.94, 0.05, TILE.size * 0.94), new THREE.MeshBasicMaterial({ toneMapped: false }), n);
    const m = new THREE.Matrix4();
    for (let iz = 0; iz < TILE.nz; iz++) for (let ix = 0; ix < TILE.nx; ix++) {
      const i = iz * TILE.nx + ix; m.makeTranslation(TILE.x0 + (ix + 0.5) * TILE.size, 0.01, TILE.z0 + (iz + 0.5) * TILE.size); this.tiles.setMatrixAt(i, m); this.tiles.setColorAt(i, new THREE.Color(0, 0, 0));
    }
    this.scene.add(this.tiles);
  }

  /* ------------------------------------------------------------ the truss and its moving heads */
  private buildTruss() {
    const metal = new THREE.MeshStandardMaterial({ color: 0x2a303c, roughness: 0.4, metalness: 0.8 });
    for (const z of [4.2, 8.6]) { const bar = new THREE.Mesh(new THREE.BoxGeometry(17, 0.22, 0.22), metal); bar.position.set(0, 5.9, z); this.scene.add(bar); }
    const BEAM = /* glsl */`
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
    const BEAMF = /* glsl */`
      uniform vec3 uCol; uniform float uI; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() { float along = vUv.y; float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
        float a = uI * edge * pow(along, 1.6) * 0.38; gl_FragColor = vec4(uCol * a, a); }`;
    const geo = new THREE.ConeGeometry(1.05, 9, 28, 1, true); geo.translate(0, -4.5, 0);
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group(); const x = -6.5 + i * 2.6, z = i % 2 ? 8.6 : 4.2; g.position.set(x, 5.75, z);
      const m = new THREE.ShaderMaterial({ vertexShader: BEAM, fragmentShader: BEAMF, uniforms: { uCol: { value: new THREE.Color() }, uI: { value: 0 } }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const cone = new THREE.Mesh(geo, m); g.add(cone);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.38, 0.34), new THREE.MeshStandardMaterial({ color: 0x1a1e27, metalness: 0.7, roughness: 0.4, emissive: 0x000000 }));
      head.position.y = 0.1; g.add(head);
      this.scene.add(g); this.beams.push({ g, m, head, pan: 0, tilt: 0, hit: new THREE.Vector3(x, 0, z), col: new THREE.Color(), i });
    }
  }

  /* ------------------------------------------------------------ the disco fridge */
  private buildFridge() {
    const tiles = tex(canvas(256, 512, g => {
      for (let y = 0; y < 512; y += 16) for (let x = 0; x < 256; x += 16) { const v = 90 + Math.random() * 150; g.fillStyle = `rgb(${v * 0.9},${v * 0.97},${v})`; g.fillRect(x + 1, y + 1, 14, 14); }
      g.fillStyle = 'rgba(0,0,0,0.6)'; g.fillRect(0, 180, 256, 6); g.fillRect(200, 60, 10, 90); g.fillRect(200, 220, 10, 160);   // the door seam and handles, tiled over
    }));
    this.fridge = new THREE.Group(); this.fridge.position.set(0, 4.6, 6.6); this.scene.add(this.fridge);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.35, 0.62), new THREE.MeshStandardMaterial({ map: tiles, metalness: 1, roughness: 0.18, envMapIntensity: 3.5 }));
    this.fridge.add(body);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.3), new THREE.MeshBasicMaterial({ color: 0x222831 })); rope.position.set(0, 4.6 + 0.67 + 0.65, 6.6); this.scene.add(rope);
    // the spots it throws around the room
    const N = 280; const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const u = Math.random() * 2 - 1, a = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u); this.dotDirs.push(new THREE.Vector3(r * Math.cos(a), u * 0.85 - 0.25, r * Math.sin(a)).normalize()); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dotTex = tex(canvas(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }));
    this.dots = new THREE.Points(dg, new THREE.PointsMaterial({ map: dotTex, size: 0.22, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffffff, toneMapped: false }));
    this.scene.add(this.dots);
  }

  /* ------------------------------------------------------------ haze */
  private buildHaze() {
    const t = tex(canvas(256, 256, g => {
      for (let i = 0; i < 70; i++) { const x = Math.random() * 256, y = Math.random() * 256, r = 30 + Math.random() * 70; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }
    }));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    for (const [z, op] of [[5.5, 0.07], [9.5, 0.06], [13.5, 0.05]] as [number, number][]) {
      const m = new THREE.MeshBasicMaterial({ map: t.clone(), transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, color: 0x6d8fb3 });
      m.map!.wrapS = m.map!.wrapT = THREE.RepeatWrapping; m.map!.needsUpdate = true;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(24, 7), m); p.position.set(0, 3.2, z); p.rotation.y = Math.PI; this.scene.add(p); this.haze.push(p);
    }
  }

  /* ------------------------------------------------------------ snow */
  private buildSnow() {
    const N = this.snowN, g = new THREE.BufferGeometry(); const pos = new Float32Array(N * 3).fill(-999);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.snowV = new Float32Array(N * 3); this.snowLife = new Float32Array(N);
    const st = tex(canvas(32, 32, gg => { const gr = gg.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); gg.fillStyle = gr; gg.fillRect(0, 0, 32, 32); }));
    this.snow = new THREE.Points(g, new THREE.PointsMaterial({ map: st, size: 0.09, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xdff6ff, toneMapped: false }));
    this.snow.frustumCulled = false; this.scene.add(this.snow);
  }
  private emitSnow(n: number, from: THREE.Vector3, vel: THREE.Vector3, spread: number, life = 4) {
    const p = this.snow.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let k = 0; k < n; k++) {
      const i = this.snowHead; this.snowHead = (this.snowHead + 1) % this.snowN;
      p.setXYZ(i, from.x + (Math.random() - 0.5) * 0.3, from.y + (Math.random() - 0.5) * 0.3, from.z + (Math.random() - 0.5) * 0.3);
      this.snowV[i * 3] = vel.x + (Math.random() - 0.5) * spread; this.snowV[i * 3 + 1] = vel.y + (Math.random() - 0.5) * spread; this.snowV[i * 3 + 2] = vel.z + (Math.random() - 0.5) * spread;
      this.snowLife[i] = life * (0.6 + Math.random() * 0.6);
    }
  }

  /** the big moments: the snow cannons, the strobe, the camera */
  burst(kind: 'perfect' | 'great' | 'good' | 'drop' | 'bad', strobe = true) {
    if (kind === 'perfect' || kind === 'drop' || kind === 'great') {
      const n = kind === 'perfect' ? 420 : kind === 'great' ? 260 : 200;
      for (const sx of [-1, 1]) this.emitSnow(n, new THREE.Vector3(sx * 7.6, 3.4, 2.3), new THREE.Vector3(-sx * 3.2, 7.5, 3.4), 3.2, 5);
      if (strobe) this.flash = kind === 'perfect' ? 0.9 : 0.6;
      this.shake = kind === 'perfect' ? 0.07 : 0.045; this.punch = kind === 'perfect' ? 1 : 0.6;
    } else if (kind === 'good') { for (const sx of [-1, 1]) this.emitSnow(110, new THREE.Vector3(sx * 7.6, 3.4, 2.3), new THREE.Vector3(-sx * 2.4, 6, 3), 2.6, 4); this.punch = 0.3; }
    else if (kind === 'bad') this.shake = 0.02;
  }

  /* ------------------------------------------------------------ the meltdown and the fights */
  /** the gear goes flying off the booth */
  flipGear() { for (const g of this.gear) { g.flying = true; g.v.set((Math.random() - 0.5) * 7, 4.5 + Math.random() * 3, 5.5 + Math.random() * 4); g.w.set(Math.random() * 9 - 4.5, Math.random() * 9 - 4.5, Math.random() * 9 - 4.5); } this.shake = 0.12; this.flash = 0.5; this.sign('CLUB MELTDOWN', 1e9); }
  fightOn(canvas: HTMLCanvasElement, d: Dancer) {
    if (!this.fighter) {
      this.fighterTex = new THREE.CanvasTexture(canvas); this.fighterTex.colorSpace = THREE.SRGBColorSpace;
      const geo = new THREE.PlaneGeometry(1.12, 2.24); geo.translate(0, 1.12, 0);
      this.fighter = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.fighterTex, transparent: true, alphaTest: 0.4, toneMapped: true }));
      this.fighter.rotation.y = Math.PI; this.scene.add(this.fighter);
    }
    this.fighter.position.set(0, 0.02, 4.4); this.fighter.visible = true; this.fightOnNow = true;
    this.crowd.hold(d); this.crowd.ring(0, 4.4, 2.6);
  }
  fightOff(d: Dancer, ko: boolean) { if (this.fighter) this.fighter.visible = false; this.fightOnNow = false; this.crowd.unring(); this.crowd.giveBack(d, ko); }
  fighterDirty() { if (this.fighterTex) this.fighterTex.needsUpdate = true; }
  lean(dir: number, duck: boolean) { this.leanX = dir; this.duck = duck ? 1 : 0; }
  hitShake(k: number) { this.shake = Math.max(this.shake, k); this.flash = Math.max(this.flash, 0.15); }
  /** who's under the pointer: the nearest dancer on screen */
  pick(cx: number, cy: number, rect: DOMRect): Dancer | null {
    const x = ((cx - rect.left) / rect.width) * 2 - 1, y = -((cy - rect.top) / rect.height) * 2 + 1, v = new THREE.Vector3();
    let best: Dancer | null = null, bd = 0.09;
    for (const d of this.crowd.dancers) {
      if (d.state !== 'dance') continue; v.set(d.x, 1.0 * d.scale, d.z).project(this.camera);
      const dd = Math.hypot((v.x - x) * this.camera.aspect * 0.5, v.y - y); if (dd < bd && v.z < 1) { bd = dd; best = d; }
    }
    return best;
  }

  /* ------------------------------------------------------------ every frame */
  frame(s: FloorState) {
    const dt = Math.min(0.05, s.dt), t = s.t, fz = s.frozen;
    // a chance per 60th of a second, however many frames the monitor draws in one
    const often = (p: number) => Math.random() < 1 - Math.pow(1 - p, dt * 60);
    const beat = fz ? s.frozenBeat : s.beat, live = s.playing && isFinite(beat);
    const bph = live ? beat - Math.floor(beat) : 0, bi = live ? Math.floor(beat) : -1, barPos = live ? ((bi % 4) + 4) % 4 : 0;
    const kick = live ? Math.exp(-bph * 7) : 0;
    if (live && !fz && bi !== this.lastBeat) {
      this.lastBeat = bi;
      if (s.strobe && s.section === 'drop' && s.hype > 0.55 && barPos === 0) this.flash = Math.max(this.flash, 0.35);
    }
    this.flash = Math.max(0, this.flash - dt * 5); this.shake = Math.max(0, this.shake - dt * 0.12); this.punch = Math.max(0, this.punch - dt * 2.2);
    // the deck colors on the floor right now
    const cA = s.meltdown ? RED : A, cB = s.meltdown ? ORANGE : B, cI = s.meltdown ? EMBER : ICE;
    const wSum = s.wA + s.wB + 1e-6, mixCol = new THREE.Color().copy(cA).multiplyScalar(s.wA / wSum).add(new THREE.Color().copy(cB).multiplyScalar(s.wB / wSum));
    if (s.wA + s.wB < 0.05) mixCol.copy(cI);
    const energy = live ? 0.35 + 0.65 * s.hype : 0.15;
    // ---- the camera: behind the booth, swaying a little, dropping on the kick
    if (fz) this.dolly = Math.min(1, this.dolly + dt * 0.35); else this.dolly = Math.max(0, this.dolly - dt * 2.5);
    const cam = this.camera, sh = this.shake;
    cam.position.set(Math.sin(t * 0.21) * 0.25 + (Math.random() - 0.5) * sh, 4.5 - kick * 0.03 * energy + (Math.random() - 0.5) * sh, -3.4 + this.dolly * 1.3);
    cam.fov = 31 - this.dolly * 2.5 + this.punch * 2.2; cam.updateProjectionMatrix();
    this.fightK += ((this.fightOnNow ? 1 : 0) - this.fightK) * Math.min(1, dt * 2.2);
    if (this.fightK > 0.001) {
      const k = this.fightK, fx = this.leanX * 0.45, fy = 1.6 - this.duck * 0.45;
      cam.position.lerp(new THREE.Vector3(fx + (Math.random() - 0.5) * sh, fy + (Math.random() - 0.5) * sh, 1.0), k);
      cam.fov = cam.fov * (1 - k) + 46 * k; cam.updateProjectionMatrix();
      const look = new THREE.Vector3(Math.sin(t * 0.13) * 0.4, 0.75, 8.2).lerp(new THREE.Vector3(fx * 0.3, 1.22 - this.duck * 0.2, 4.4), k);
      cam.lookAt(look);
    } else cam.lookAt(Math.sin(t * 0.13) * 0.4, 0.75, 8.2);
    if (s.roll) cam.rotateZ(s.roll);
    // the gear, flying
    for (const g of this.gear) if (g.flying) {
      g.v.y -= 9.8 * dt; g.m.position.addScaledVector(g.v, dt); g.m.rotation.x += g.w.x * dt; g.m.rotation.y += g.w.y * dt; g.m.rotation.z += g.w.z * dt;
      if (g.m.position.y < 0.06) { g.m.position.y = 0.06; if (Math.abs(g.v.y) > 1.5) { g.v.y *= -0.35; g.v.x *= 0.6; g.v.z *= 0.6; g.w.multiplyScalar(0.5); } else { g.v.set(0, 0, 0); g.w.set(0, 0, 0); g.flying = false; } }
    }
    // ---- FREEZEMAS: the lights on the beat, the floor's tree, the sign, snow from the ceiling all night
    if (this.xmas) {
      this.xmas.update({ t, dt, beat, live, frozen: fz, section: s.section, hype: s.hype, low: s.low, meltdown: s.meltdown });
      if (!fz) {
        if (often(0.45)) this.emitSnow(1, new THREE.Vector3((Math.random() - 0.5) * 20, 6.4, Math.random() * 17), new THREE.Vector3(0, -0.3, 0), 0.25, 14);
        this.xsignT -= dt;
        if (this.xsignT <= 0 && this.signT <= 0 && !s.meltdown) { this.xsignT = 36 + Math.random() * 24; const m = ['MERRY XMAS', 'HO HO HO', 'FREEZEMAS', 'NAUGHTY', 'SNOW DAY']; this.sign(m[Math.floor(Math.random() * m.length)], 5); }
      }
    }
    // ---- LED floor
    const col = this.tileCol, sec = s.section, hot = sec === 'drop', br = sec === 'break';
    for (let iz = 0; iz < TILE.nz; iz++) for (let ix = 0; ix < TILE.nx; ix++) {
      const i = iz * TILE.nx + ix, cx = ix - (TILE.nx - 1) / 2, d = Math.hypot(cx, iz + 1);
      let v: number; let c: THREE.Color = mixCol;
      if (fz) { const n = Math.sin(ix * 12.9898 + iz * 78.233) * 43758.5453; v = 0.16 + 0.42 * (n - Math.floor(n)) * (0.5 + 0.5 * Math.min(1, s.held)); c = WHITE; }
      else if (!live) { v = 0.06 + 0.04 * Math.sin(t * 0.8 + ix * 0.5 + iz * 0.7); c = cI; }
      else if (hot) { const ring = Math.exp(-Math.pow((d - bph * 9), 2) * 0.35); const chk = ((ix + iz + bi) & 1) ? 1 : 0.25; v = 0.25 * chk + 1.6 * ring * energy + kick * 0.3; c = ((ix + iz + Math.floor(beat / 2)) & 1) ? cA : cB; if (s.wA + s.wB > 0.05 && Math.abs(s.wA - s.wB) > 0.6) c = mixCol; }
      else if (br) { v = 0.12 + 0.18 * (0.5 + 0.5 * Math.sin(t * 0.9 - d * 0.5)); c = cI; }
      else if (sec === 'build') { const sweep = Math.exp(-Math.pow(((iz + bph * 2) % TILE.nz) - TILE.nz / 2, 2) * 0.3); v = 0.12 + s.build * (0.5 * sweep + 0.6 * kick * (iz < 3 ? 1 : 0.4)); }
      else { const ring = Math.exp(-Math.pow((d - bph * 7), 2) * 0.5); v = 0.1 + 0.75 * ring * energy + 0.1 * kick; }
      if (this.fightOnNow) { const rx = (TILE.x0 + (ix + 0.5)) - 0, rz = (TILE.z0 + (iz + 0.5)) - 4.4, rr = Math.hypot(rx * 0.8, rz); v = rr < 2.2 ? 0.08 + (rr > 1.6 ? 0.9 + kick * 0.6 : 0) : v * 0.35; c = rr < 2.2 ? cI : c; }
      col.copy(c).multiplyScalar(v * 1.05);
      if (this.xmas && this.xmas.floorTree > 0.01 && !fz && !this.fightOnNow) {     // FREEZEMAS: a tree drawn in tiles
        const pc = this.xmas.floorPix(ix, iz, t), k = this.xmas.floorTree;
        if (pc) col.lerp(this.xcol.copy(pc).multiplyScalar(0.9 + kick * 0.5), k); else col.multiplyScalar(1 - 0.94 * k);
      }
      this.tiles.setColorAt(i, col);
    }
    this.tiles.instanceColor!.needsUpdate = true;
    // ---- the beams
    if (!fz) this.beamPhase += dt * (live ? (s.bpm || 120) / 60 : 0.3) * (hot ? 0.5 : sec === 'build' ? 0.3 + s.build * 0.6 : br ? 0.12 : 0.22);
    for (const b of this.beams) {
      const k = b.i, ph = this.beamPhase + k * 0.7;
      let pan = 0, tilt = 0, inten = 0;
      if (!live) { pan = Math.sin(t * 0.25 + k) * 0.5; tilt = 0.3; inten = 0.25; }
      else if (hot) { pan = Math.sin(ph * 0.5 * Math.PI) * 0.8 * (k % 2 ? 1 : -1); tilt = 0.35 + 0.25 * Math.sin(ph * Math.PI * 0.5 + k); inten = 0.65 + 0.9 * kick; }
      else if (sec === 'build') { const c2 = 1 - s.build; pan = Math.sin(ph * 1.2) * 0.6 * c2 + (k - 2.5) * -0.08 * s.build; tilt = 0.45 * c2 + 0.1; inten = 0.3 + 0.7 * s.build * (0.6 + 0.4 * Math.sin(ph * 6)); }
      else if (br) { pan = Math.sin(ph * 0.6 + k) * 0.9; tilt = -0.15 + 0.2 * Math.sin(ph * 0.4); inten = 0.35; }
      else { pan = Math.sin(ph * 0.8) * 0.7; tilt = 0.3 + 0.2 * Math.sin(ph * 0.5 + k); inten = 0.4 + 0.25 * kick; }
      if (!fz) { b.pan += (pan - b.pan) * Math.min(1, dt * 5); b.tilt += (tilt - b.tilt) * Math.min(1, dt * 5); }
      b.g.rotation.set(b.tilt, b.pan, 0, 'YXZ');
      const bc = fz ? WHITE : hot ? (((Math.floor(beat / 2) + k) & 1) ? cA : cB) : mixCol;
      b.col.copy(bc); (b.m.uniforms.uCol.value as THREE.Color).copy(bc).multiplyScalar(1.4);
      b.m.uniforms.uI.value = (fz ? 0.5 : inten) * (0.6 + 0.4 * s.hype);
      // where it lands on the floor: for the crowd's light
      const dir = new THREE.Vector3(0, -1, 0).applyEuler(b.g.rotation); const tt = dir.y < -0.1 ? -b.g.position.y / dir.y : 6;
      b.hit.copy(b.g.position).addScaledVector(dir, Math.min(tt, 12));
      const cl = this.crowdLights[k]; cl.pos.copy(b.hit); cl.col.copy(b.col).multiplyScalar(b.m.uniforms.uI.value * 0.9);
    }
    this.lights.forEach((L, k) => { const b = this.beams[k + 1]; L.position.set(b.hit.x, 1.6, b.hit.z); L.color.copy(b.col); L.intensity = 4 + 10 * b.m.uniforms.uI.value; });
    // ---- the fridge turns: one revolution every 8 bars
    if (!fz) this.fridgeAng += dt * (live ? (s.bpm || 120) / 60 / 32 : 0.03) * Math.PI * 2;
    this.fridge.rotation.y = this.fridgeAng; this.fridge.position.y = 4.6 + Math.sin(t * 0.7) * 0.03;
    const dp = this.dots.geometry.getAttribute('position') as THREE.BufferAttribute, o = this.fridge.position, q = new THREE.Quaternion().setFromEuler(this.fridge.rotation), v3 = new THREE.Vector3();
    for (let i = 0; i < this.dotDirs.length; i++) {
      v3.copy(this.dotDirs[i]).applyQuaternion(q);
      const tx = v3.x > 0 ? (ROOM.x - o.x) / v3.x : (-ROOM.x - o.x) / v3.x, ty = v3.y > 0 ? (ROOM.y - o.y) / v3.y : -o.y / v3.y, tz = v3.z > 0 ? (ROOM.z1 - o.z) / v3.z : (ROOM.z0 - o.z) / v3.z;
      const tt = Math.min(tx, ty, tz) * 0.995; dp.setXYZ(i, o.x + v3.x * tt, o.y + v3.y * tt, o.z + v3.z * tt);
    }
    dp.needsUpdate = true; (this.dots.material as THREE.PointsMaterial).color.copy(fz ? WHITE : mixCol).multiplyScalar(br || fz ? 1.6 : 0.7 + 0.6 * s.high);
    // ---- the rest of the room
    for (const w of this.woofers) w.scale.setScalar(1 + s.low * 0.09 * (fz ? 0 : 1));
    this.signMat.color.setScalar((2 + (barPos === 0 ? kick * 0.8 : 0)) * (fz ? 1.4 : 1) * (1 - 0.55 * this.fightK));
    if (this.signT > 0) { this.signT -= dt; if (this.signT <= 0) this.sign('CLUB FREEZE', 0); }
    this.boothStrip.color.copy(fz ? WHITE : mixCol).multiplyScalar(2.2 + kick * 2);
    for (const [k, h] of this.haze.entries()) { const m = h.material as THREE.MeshBasicMaterial; m.map!.offset.x = t * (0.004 + k * 0.002) * (fz ? 0 : 1); m.color.copy(mixCol).lerp(new THREE.Color(0x6d8fb3), 0.6).multiplyScalar(0.35 + 0.4 * s.hype + (fz ? 0.15 : 0)); }
    this.fog.color.setRGB(0.008 + mixCol.r * 0.012, 0.012 + mixCol.g * 0.012, 0.024 + mixCol.b * 0.016);
    this.scene.background = this.fog.color;
    // ---- snow: cannons, and while frozen it falls from the ceiling
    if (fz && often(0.6)) this.emitSnow(3, new THREE.Vector3((Math.random() - 0.5) * 18, 6.3, 2 + Math.random() * 12), new THREE.Vector3(0, -0.4, 0), 0.3, 9);
    const sp = this.snow.geometry.getAttribute('position') as THREE.BufferAttribute, arr = sp.array as Float32Array, V = this.snowV, Lf = this.snowLife;
    const sdt = fz ? dt * 0.15 : dt;
    let flakes = 0;
    for (let i = 0; i < this.snowN; i++) {
      if (Lf[i] <= 0) continue; flakes++; Lf[i] -= dt; const j = i * 3;
      V[j + 1] -= 3.2 * sdt; V[j] *= 1 - 0.9 * sdt; V[j + 1] *= 1 - 0.6 * sdt; V[j + 2] *= 1 - 0.9 * sdt;
      if (V[j + 1] < -0.7) V[j + 1] = -0.7 + (V[j + 1] + 0.7) * 0.1;          // flakes drift, they don't drop
      arr[j] += V[j] * sdt; arr[j + 1] += V[j + 1] * sdt; arr[j + 2] += V[j + 2] * sdt;
      if (arr[j + 1] < 0.02 || Lf[i] <= 0) { arr[j + 1] = -999; Lf[i] = 0; }
    }
    if (flakes || this.snowLive) sp.needsUpdate = true; this.snowLive = flakes; this.snow.visible = flakes > 0;
    // ---- the crowd, lit by the beams
    const amb = new THREE.Color(0.16, 0.18, 0.26).lerp(mixCol, 0.15).multiplyScalar(fz ? 1.5 : 1 + kick * 0.15);
    this.crowd.update({ bpm: s.bpm, beat: live ? s.beat : t * 0.9, frozen: fz, frozenBeat: s.frozenBeat, hype: s.hype, section: s.section, dt, cam: cam.position, lights: this.crowdLights, amb, flash: this.flash * 0.8, fog: this.fog.color, fogDensity: this.fog.density });
    this.drunkPass.enabled = s.double > 0.002;           // sober, it copied the whole picture to change nothing
    this.drunkPass.uniforms.uAmt.value = s.double; this.drunkPass.uniforms.uT.value = t;
    this.after.enabled = s.trails > 0.01; if (this.after.enabled) this.after.uniforms.damp.value = Math.pow(s.trails, dt * 60);   // the same smear at any refresh rate
    if (s.meltdown && !fz && often(0.25)) this.emitSnow(1, new THREE.Vector3(this.fridge.position.x + (Math.random() - 0.5) * 0.6, this.fridge.position.y - 0.7, this.fridge.position.z), new THREE.Vector3(0, -1.5, 0), 0.1, 3);
    this.bloom.strength = (0.5 + 0.3 * s.hype + this.flash * 0.6 + (fz ? 0.12 : 0)) * (1 - 0.45 * this.fightK);
    this.renderer.toneMappingExposure = 0.95 + this.flash * 0.35;
    this.composer.render(); this.govern();
  }
}
