/* ============================================================
   THE CROWD: everybody on the floor is one quad facing the booth,
   all drawn in one call. the shader picks each dancer's frame from
   the leading deck's beat, so they dance in time without the CPU
   touching a single frame. FREEZE stops the beat they see.
   the brain below decides who shows up, who leaves, what move
   each one does and when they cheer or put their hands on their head.
============================================================ */
import * as THREE from 'three';
import { buildAtlas, buildHatAtlas, MOVES, CYCLE, OUTFITS, FRAMES, COLS, CELL_W, CELL_H, ATLAS, type Move } from './sprites';
import { XMAS } from './xmas';

export type DState = 'arrive' | 'dance' | 'leave' | 'gone' | 'staff' | 'fighter';
export interface Dancer {
  x: number; z: number; tx: number; tz: number; state: DState; outfit: number; move: number; pending: number;
  offset: number; scale: number; mirror: number; energy: number; alpha: number; react: number; reactMove: number;
  speed: number; style: number; wander: number; c: [THREE.Color, THREE.Color, THREE.Color]; name?: string;
  hat?: boolean;                                      // FREEZEMAS: came in a santa hat
}
export interface CrowdFrame { bpm: number; beat: number; frozen: boolean; frozenBeat: number; hype: number; section: string; dt: number; cam: THREE.Vector3; lights: { pos: THREE.Vector3; col: THREE.Color }[]; amb: THREE.Color; flash: number; fog: THREE.Color; fogDensity: number }

const MAX = 150;
export const FLOOR = { x0: -6.3, x1: 6.3, z0: 2.6, z1: 11.2 };
export const DOOR = new THREE.Vector3(-9.6, 0, 13.4);
const MV = Object.fromEntries(MOVES.map((m, i) => [m, i])) as Record<Move, number>;
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];

// who comes out on a cold night: puffers in loud colors, black coats, pink fur
const CLOTHES = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6', '#ec4899', '#111827', '#e5e7eb', '#0ea5e9', '#f97316', '#84cc16', '#6b7280', '#1f2937', '#a855f7'];
const SKIN = ['#f3d2b8', '#e8b896', '#c98f6b', '#a86f4c', '#7a4d32', '#5a3825', '#f6dcc8', '#d9a27b'];
const ACCENT = ['#f8fafc', '#fb7185', '#38bdf8', '#facc15', '#4ade80', '#e879f9', '#111827', '#f97316', '#94a3b8'];

const VERT = /* glsl */`
attribute vec4 iPos; attribute vec4 iAnim; attribute vec3 iC1; attribute vec3 iC2; attribute vec3 iC3;
uniform float uBeat; uniform float uFrozen; uniform float uFrozenBeat; uniform float uCycle[10];
uniform vec3 uCam; uniform vec3 uLPos[6]; uniform vec3 uLCol[6]; uniform vec3 uAmb; uniform float uFlash; uniform float uFogDensity;
varying vec2 vUv; varying vec3 vC1; varying vec3 vC2; varying vec3 vC3; varying float vAlpha; varying vec3 vLight; varying float vFog; varying float vHat;
void main() {
  vHat = step(1.5, abs(iAnim.z));
  float om = iAnim.x; float outfit = floor(om / 10.0 + 0.001); float mv = om - outfit * 10.0;
  float beat = mix(uBeat, uFrozenBeat, uFrozen);
  float cyc = 1.0; for (int k = 0; k < 10; k++) { if (float(k) == mv) cyc = uCycle[k]; }
  float frame = floor(fract(beat / cyc + iAnim.y) * ${FRAMES}.0);
  float idx = outfit * ${MOVES.length * FRAMES}.0 + mv * ${FRAMES}.0 + frame;
  float col = mod(idx, ${COLS}.0), row = floor(idx / ${COLS}.0 + 0.001);
  vec2 u = uv; if (iAnim.z < 0.0) u.x = 1.0 - u.x;
  vUv = vec2((col + u.x) * ${CELL_W}.0 / ${ATLAS}.0, 1.0 - (row + 1.0 - u.y) * ${CELL_H}.0 / ${ATLAS}.0);
  vec3 base = iPos.xyz; float s = iPos.w;
  vec2 d = normalize(uCam.xz - base.xz + vec2(0.0001));
  vec3 right = vec3(d.y, 0.0, -d.x);
  vec3 wp = base + right * position.x * s + vec3(0.0, position.y * s, 0.0);
  vec3 L = uAmb;
  for (int k = 0; k < 6; k++) { vec2 dl = uLPos[k].xz - base.xz; L += uLCol[k] / (1.0 + dot(dl, dl) * 0.45); }
  vLight = L + vec3(uFlash);
  vec4 mvp = modelViewMatrix * vec4(wp, 1.0);
  float fz = uFogDensity * -mvp.z; vFog = 1.0 - exp(-fz * fz);
  gl_Position = projectionMatrix * mvp;
  vC1 = iC1; vC2 = iC2; vC3 = iC3; vAlpha = iAnim.w;
}`;
const FRAG = /* glsl */`
uniform sampler2D uAtlas; uniform sampler2D uHats; uniform vec3 uFogColor;
varying vec2 vUv; varying vec3 vC1; varying vec3 vC2; varying vec3 vC3; varying float vAlpha; varying vec3 vLight; varying float vFog; varying float vHat;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec4 t = texture2D(uAtlas, vUv);
#ifdef XMAS
  vec4 h = texture2D(uHats, vUv); bool hat = vHat > 0.5 && h.a > 0.5;    // FREEZEMAS: the hat goes over the sprite, in its own colours
  if (t.a < 0.5 && !hat) discard;
#else
  if (t.a < 0.5) discard;
#endif
  if (vAlpha < 0.999 && hash(gl_FragCoord.xy) > vAlpha) discard;      // fade in and out without sorting anybody
  vec3 c = t.r * vC1 + t.g * vC2 + t.b * vC3;
#ifdef XMAS
  if (hat) c = h.rgb;
#endif
  c *= vLight;
  gl_FragColor = vec4(mix(c, uFogColor, vFog), 1.0);
}`;

export class Crowd {
  readonly mesh: THREE.Mesh; readonly shadows: THREE.InstancedMesh; readonly mat: THREE.ShaderMaterial;
  readonly dancers: Dancer[] = [];
  private aPos: THREE.InstancedBufferAttribute; private aAnim: THREE.InstancedBufferAttribute; private aC: THREE.InstancedBufferAttribute[];
  private geo: THREE.InstancedBufferGeometry; private lastBar = -1; private m4 = new THREE.Matrix4();
  target = 14;                                        // how many people want to be on the floor
  private spawnT = 0; private sortT = 0;

  constructor(scene: THREE.Scene) {
    const tex = new THREE.CanvasTexture(buildAtlas());
    tex.colorSpace = THREE.NoColorSpace; tex.magFilter = THREE.LinearFilter; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 4;
    const plane = new THREE.PlaneGeometry(0.86, 1.72); plane.translate(0, 0.86, 0);
    this.geo = new THREE.InstancedBufferGeometry(); this.geo.index = plane.index;
    this.geo.setAttribute('position', plane.getAttribute('position')); this.geo.setAttribute('uv', plane.getAttribute('uv'));
    const mk = (n: number) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * n), n); a.setUsage(THREE.DynamicDrawUsage); return a; };
    this.aPos = mk(4); this.aAnim = mk(4); this.aC = [mk(3), mk(3), mk(3)];
    this.geo.setAttribute('iPos', this.aPos); this.geo.setAttribute('iAnim', this.aAnim);
    this.geo.setAttribute('iC1', this.aC[0]); this.geo.setAttribute('iC2', this.aC[1]); this.geo.setAttribute('iC3', this.aC[2]);
    this.geo.instanceCount = 0;
    let hats: THREE.Texture | null = null;
    if (XMAS) { hats = new THREE.CanvasTexture(buildHatAtlas()); hats.colorSpace = THREE.SRGBColorSpace; hats.magFilter = THREE.LinearFilter; hats.minFilter = THREE.LinearMipmapLinearFilter; hats.anisotropy = 4; }
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, defines: XMAS ? { XMAS: 1 } : {},
      uniforms: {
        uAtlas: { value: tex }, uHats: { value: hats }, uBeat: { value: 0 }, uFrozen: { value: 0 }, uFrozenBeat: { value: 0 }, uCycle: { value: CYCLE.slice() },
        uCam: { value: new THREE.Vector3() }, uLPos: { value: Array.from({ length: 6 }, () => new THREE.Vector3()) }, uLCol: { value: Array.from({ length: 6 }, () => new THREE.Color(0, 0, 0)) },
        uAmb: { value: new THREE.Color(0.2, 0.22, 0.3) }, uFlash: { value: 0 }, uFogColor: { value: new THREE.Color() }, uFogDensity: { value: 0.03 },
      },
    });
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.frustumCulled = false; scene.add(this.mesh);
    // a soft dark spot under everybody
    const sc = document.createElement('canvas'); sc.width = sc.height = 64; const g = sc.getContext('2d')!;
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,0.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const sg = new THREE.PlaneGeometry(0.9, 0.55); sg.rotateX(-Math.PI / 2);
    this.shadows = new THREE.InstancedMesh(sg, new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false, opacity: 0.85 }), MAX);
    this.shadows.count = 0; this.shadows.frustumCulled = false; this.shadows.renderOrder = 1; scene.add(this.shadows);
    // staff: the bouncer at the door, the bartender behind the bar
    this.add({ x: DOOR.x + 0.9, z: DOOR.z - 0.5, state: 'staff', outfit: 2, move: MV.chill, c: ['#0b0d12', '#7a4d32', '#111827'], name: 'bouncer', scale: 1.12 });
    this.add({ x: 2.6, z: 15.4, state: 'staff', outfit: 1, move: MV.bounce, c: ['#e5e7eb', '#e8b896', '#38bdf8'], name: 'bartender', scale: 1.0 });
    this.add({ x: -1.8, z: 15.4, state: 'staff', outfit: 3, move: MV.sway, c: ['#8ae6ff', '#c98f6b', '#f8fafc'], name: 'bartender 2', scale: 0.98 });
    for (let i = 0; i < 12; i++) this.spawn(true);
  }

  private add(o: { x: number; z: number; state: DState; outfit: number; move: number; c: [string, string, string]; name?: string; scale?: number }) {
    if (this.dancers.length >= MAX) return null;
    const d: Dancer = { x: o.x, z: o.z, tx: o.x, tz: o.z, state: o.state, outfit: o.outfit, move: o.move, pending: -1, offset: Math.random(), scale: o.scale ?? rand(0.9, 1.08),
      mirror: Math.random() < 0.5 ? -1 : 1, energy: rand(0.2, 0.5), alpha: o.state === 'staff' ? 1 : 0, react: 0, reactMove: 0, speed: rand(1.1, 1.6), style: Math.random(), wander: rand(2, 6),
      c: o.c.map(h => new THREE.Color(h)) as [THREE.Color, THREE.Color, THREE.Color], name: o.name, hat: XMAS && (o.state === 'staff' || Math.random() < 0.8) };
    this.dancers.push(d); return d;
  }
  /** somebody new: through the door, onto the floor (or already there at doors-open) */
  spawn(already = false) {
    const spot = this.spot();
    const d = this.add({ x: already ? spot.x : DOOR.x, z: already ? spot.z : DOOR.z, state: already ? 'dance' : 'arrive', outfit: Math.floor(Math.random() * OUTFITS), move: already ? MV.chill : MV.walk,
      c: [pick(CLOTHES), pick(SKIN), pick(ACCENT)] });
    if (d) { d.tx = spot.x; d.tz = spot.z; if (already) d.alpha = 1; }
  }
  /** a free-ish place on the floor. the hotter the room, the closer they crowd the booth */
  private spot(hype = 0.4) {
    for (let k = 0; k < 12; k++) {
      const x = rand(FLOOR.x0, FLOOR.x1), z = FLOOR.z0 + (FLOOR.z1 - FLOOR.z0) * Math.pow(Math.random(), 0.6 + hype * 1.6);
      if (this.dancers.every(o => o.state === 'gone' || (o.tx - x) ** 2 + (o.tz - z) ** 2 > 0.55)) return { x, z };
    }
    return { x: rand(FLOOR.x0, FLOOR.x1), z: rand(FLOOR.z0, FLOOR.z1) };
  }
  get onFloor() { return this.dancers.filter(d => d.state === 'dance' || d.state === 'arrive').length; }
  /** a fight: everybody backs into a circle around it, nobody wanders */
  ringAt: { x: number; z: number; r: number } | null = null;
  ring(x: number, z: number, r: number) {
    this.ringAt = { x, z, r }; const ds = this.dancers.filter(d => d.state === 'dance'); const n = ds.length;
    ds.forEach((d, i) => { const a = Math.PI * (1.12 + 0.76 * ((i + 0.5) / Math.max(1, n))) + (Math.random() - 0.5) * 0.08, rr = r + (i % 3) * 0.75 + Math.random() * 0.3; d.tx = x + Math.cos(a) * rr * 1.25; d.tz = z - Math.sin(a) * rr; d.wander = 999; });
  }
  unring() { this.ringAt = null; for (const d of this.dancers) if (d.state === 'dance') d.wander = Math.random() * 3; }
  /** take one dancer off the floor (they're the fighter now) and give them back after */
  hold(d: Dancer) { d.state = 'fighter'; d.alpha = 0; }
  giveBack(d: Dancer, carried: boolean) { d.alpha = 1; if (carried) { d.state = 'leave'; d.tx = DOOR.x; d.tz = DOOR.z; d.move = MV.walk; } else { d.state = 'dance'; d.wander = 1; } }
  /** the bartender walks behind the decks */
  staffTo(name: string, x: number, z: number, move: Move = 'bounce') { const d = this.dancers.find(o => o.name === name); if (d) { d.x = d.tx = x; d.z = d.tz = z; d.move = MV[move]; } }

  /** the whole room reacts. share: how many of them (0..1). beats: for how long */
  react(kind: 'cheer' | 'boo' | 'hands' | 'jump', share = 1, beats = 2) {
    const mv = kind === 'cheer' || kind === 'jump' ? MV.jump : kind === 'boo' ? MV.boo : MV.hands;
    for (const d of this.dancers) if (d.state === 'dance' && Math.random() < share) { d.react = beats + rand(0, 0.5); d.reactMove = mv; }
  }
  /** a few of them give up and head for the door */
  leave(n: number) {
    const ds = this.dancers.filter(d => d.state === 'dance').sort(() => Math.random() - 0.5).slice(0, n);
    for (const d of ds) { d.state = 'leave'; d.tx = DOOR.x; d.tz = DOOR.z; d.move = MV.walk; }
  }

  update(f: CrowdFrame) {
    const u = this.mat.uniforms; u.uBeat.value = f.beat; u.uFrozen.value = f.frozen ? 1 : 0; u.uFrozenBeat.value = f.frozenBeat; u.uCam.value.copy(f.cam);
    for (let k = 0; k < 6; k++) { const L = f.lights[k]; if (L) { u.uLPos.value[k].copy(L.pos); u.uLCol.value[k].copy(L.col); } else u.uLCol.value[k].setRGB(0, 0, 0); }
    u.uAmb.value.copy(f.amb); u.uFlash.value = f.flash; u.uFogColor.value.copy(f.fog); u.uFogDensity.value = f.fogDensity;
    const dt = f.frozen ? 0 : f.dt;
    // the door: people come when it's good, leave when it isn't
    const n = this.onFloor;
    this.spawnT -= f.dt;
    if (!f.frozen && this.spawnT <= 0) {
      if (n < this.target) { this.spawn(); this.spawnT = rand(0.25, 1.2) / (0.6 + f.hype); }
      else if (n > this.target + 3) { this.leave(1); this.spawnT = rand(0.8, 2.4); }
      else this.spawnT = 0.5;
    }
    // moves change on the bar line, like real people (sort of)
    const bar = Math.floor(f.beat / 4), newBar = bar !== this.lastBar; this.lastBar = bar;
    // nearest first: whoever's behind somebody's puffer jacket doesn't get painted and then painted over
    if ((this.sortT -= f.dt) <= 0) { this.sortT = 0.5; this.dancers.sort((a, b) => a.z - b.z); }
    let i = 0;
    for (const d of this.dancers) {
      if (d.state === 'gone') continue;
      if (d.state === 'fighter') { d.alpha = 0; }
      if (d.state === 'arrive' || d.state === 'leave') {
        const dx = d.tx - d.x, dz = d.tz - d.z, dist = Math.hypot(dx, dz);
        if (dist < 0.08) { if (d.state === 'arrive') { d.state = 'dance'; d.move = MV.chill; } else d.state = 'gone'; }
        else { const st = Math.min(dist, d.speed * dt); d.x += dx / dist * st; d.z += dz / dist * st; d.mirror = dx < 0 ? 1 : -1; }
        d.alpha = d.state === 'leave' ? Math.min(1, Math.max(0, dist / 1.2)) : Math.min(1, d.alpha + dt * 1.5);
      } else if (d.state === 'dance') {
        d.alpha = Math.min(1, d.alpha + dt);
        d.energy += ((f.hype * (0.75 + d.style * 0.5)) - d.energy) * Math.min(1, dt * (0.3 + d.style * 0.4));
        // drift a little: nobody dances on one tile all night
        d.wander -= dt; if (d.wander < 0) { d.wander = rand(3, 9); const s2 = this.spot(f.hype); if ((s2.x - d.x) ** 2 + (s2.z - d.z) ** 2 < 4) { d.tx = s2.x; d.tz = s2.z; } }
        const dx = d.tx - d.x, dz = d.tz - d.z, dist = Math.hypot(dx, dz); if (dist > 0.02) { const st = Math.min(dist, (0.35 + Math.min(1.9, dist * 0.8)) * dt); d.x += dx / dist * st; d.z += dz / dist * st; }
        if (d.react > 0) d.react -= dt * (f.bpm || 124) / 60;
        if (newBar) d.move = this.chooseMove(d, f);
      }
      const reacting = d.state === 'dance' && d.react > 0;
      const mv = d.state === 'arrive' || d.state === 'leave' ? MV.walk : reacting ? d.reactMove : d.move;
      const o4 = i * 4, o3 = i * 3;
      this.aPos.array[o4] = d.x; this.aPos.array[o4 + 1] = 0.03; this.aPos.array[o4 + 2] = d.z; this.aPos.array[o4 + 3] = d.scale;
      this.aAnim.array[o4] = d.outfit * 10 + mv; this.aAnim.array[o4 + 1] = d.state === 'staff' ? d.offset : (reacting ? 0 : d.offset * 0.25); this.aAnim.array[o4 + 2] = d.mirror * (d.hat ? 2 : 1); this.aAnim.array[o4 + 3] = d.alpha;
      for (let k = 0; k < 3; k++) { const cc = d.c[k]; this.aC[k].array[o3] = cc.r; this.aC[k].array[o3 + 1] = cc.g; this.aC[k].array[o3 + 2] = cc.b; }
      this.m4.makeTranslation(d.x, 0.035, d.z - 0.05); this.shadows.setMatrixAt(i, this.m4);
      i++;
    }
    // sweep out the ones who left
    if (this.dancers.length > 40 && this.dancers.some(d => d.state === 'gone')) for (let k = this.dancers.length - 1; k >= 0; k--) if (this.dancers[k].state === 'gone') this.dancers.splice(k, 1);
    this.geo.instanceCount = i; this.shadows.count = i;
    this.aPos.needsUpdate = true; this.aAnim.needsUpdate = true; for (const a of this.aC) a.needsUpdate = true; this.shadows.instanceMatrix.needsUpdate = true;
  }

  /** what this one does next bar: their energy, their personality, the part of the record */
  private chooseMove(d: Dancer, f: CrowdFrame): number {
    const e = d.energy, sec = f.section, p = d.style;
    if (sec === 'break') return e > 0.6 && p > 0.6 ? MV.sway : MV.chill;
    if (sec === 'build') return e > 0.45 ? (p > 0.5 ? MV.bounce : MV.pump) : MV.sway;
    if (e < 0.22) return MV.chill;
    if (e < 0.42) return p < 0.5 ? MV.sway : MV.bounce;
    if (sec === 'drop' && e > 0.7) return pick([MV.hands, MV.pump, MV.jump, p > 0.5 ? MV.shuffle : MV.bang, MV.hands]);
    if (e < 0.65) return pick(p < 0.33 ? [MV.bounce, MV.sway] : p < 0.66 ? [MV.bounce, MV.pump] : [MV.shuffle, MV.bounce]);
    return pick(p < 0.33 ? [MV.pump, MV.hands, MV.bounce] : p < 0.66 ? [MV.bang, MV.pump, MV.shuffle] : [MV.shuffle, MV.hands, MV.jump]);
  }
}
