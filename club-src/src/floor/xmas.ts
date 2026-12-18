/* ============================================================
   FREEZEMAS: club freeze, december 1 through january 6
   (or ?xmas=1 / ?xmas=0 on the page, or localStorage ffs_xmas on/off).
   - two flocked trees in the back corners, presents under them
   - strands of bulbs on every wall, under both trusses and swagged
     along the bar, chasing on the beat; the drop sets them all off;
     FREEZE stops them where they are
   - stockings on the bar, a wreath on the door, wreaths round the
     top woofers (they breathe with the low end)
   - the disco fridge wears a santa hat and has mistletoe hanging
     off the bottom of it
   - most of the crowd (and the staff) came in santa hats
   - the LED floor draws a tree in the breaks and on every 8th bar
     of a drop; snow comes down from the ceiling all night
============================================================ */
import * as THREE from 'three';

function readFlag(): boolean {
  const q = (s: string) => { try { const v = new URLSearchParams(s).get('xmas'); return v === '1' ? true : v === '0' ? false : null; } catch { return null; } };
  let f = q(location.search);
  if (f === null) { try { if (window.top && window.top !== window) f = q(window.top.location.search); } catch { /* cross-origin */ } }
  if (f !== null) return f;
  try { const o = localStorage.getItem('ffs_xmas'); if (o === 'on') return true; if (o === 'off') return false; } catch { /* no storage */ }
  const d = new Date(), m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}
export const XMAS = readFlag();

/* ------------------------------------------------ the hat, in 2D (the crowd's atlas and the fighter) */
/** a santa hat sitting on a head whose crown is at y = top, `half` wide; `flop` swings the tip (-1..1) */
export function santaHat2D(g: CanvasRenderingContext2D, top: number, half: number, flop = 0, line = 3) {
  const TAU = Math.PI * 2, ol = 'rgb(0,0,0)';
  const tipX = half * (0.95 + 0.35 * flop), tipY = top - half * 0.95 + Math.abs(flop) * 1.5;
  const body = () => {
    g.beginPath(); g.moveTo(-half * 0.92, top + 1);
    g.quadraticCurveTo(-half * 0.75, top - half * 1.55, half * 0.15, top - half * 1.45);
    g.quadraticCurveTo(tipX * 0.9, top - half * 1.35, tipX, tipY);
    g.quadraticCurveTo(half * 0.55, top - half * 0.75, half * 0.92, top + 1); g.closePath();
  };
  g.lineJoin = 'round';
  body(); g.strokeStyle = ol; g.lineWidth = line; g.stroke(); g.fillStyle = '#d5102a'; g.fill();
  // the fold's shadow
  g.save(); body(); g.clip(); g.fillStyle = '#9e0b1f'; g.beginPath(); g.ellipse(half * 0.55, top - half * 0.4, half * 0.6, half * 1.2, 0.5, 0, TAU); g.fill(); g.restore();
  // fur band
  g.beginPath(); g.roundRect(-half - 1, top - 2.5, half * 2 + 2, 6.5, 3.2); g.strokeStyle = ol; g.lineWidth = line; g.stroke(); g.fillStyle = '#f4f6fa'; g.fill();
  g.fillStyle = '#c9d3e0'; g.fillRect(-half, top + 1.8, half * 2, 1.4);
  // pompom
  g.beginPath(); g.arc(tipX, tipY, 3.6, 0, TAU); g.strokeStyle = ol; g.lineWidth = line; g.stroke(); g.fillStyle = '#f4f6fa'; g.fill();
}

/* ------------------------------------------------ the room */
const PAL = [0xff2a1f, 0xffc21a, 0x22e05a, 0x2f9bff, 0xfff4e0, 0xff4fd8].map((h) => new THREE.Color(h));
type Bulb = { p: THREE.Vector3; c: THREE.Color; i: number; run: number; ph: number; tree: boolean };

/* a 13 x 9 picture for the LED floor: row 0 is the row by the booth */
const TREE_PIX = [
  '.....TTT.....',
  '......T......',
  '.GGGGGYGGGRG.',
  '..GGRGGGBGG..',
  '....GGGRG....',
  '...GBGGGYG...',
  '....GGGGG....',
  '.....GRG.....',
  '......S......',
];
const PIXCOL: Record<string, THREE.Color> = { G: new THREE.Color(0.02, 0.4, 0.08), R: new THREE.Color(1, 0.12, 0.1), B: new THREE.Color(0.2, 0.5, 1), Y: new THREE.Color(1, 0.8, 0.1), T: new THREE.Color(0.55, 0.25, 0.06), S: new THREE.Color(1, 0.85, 0.3) };

export interface XState { t: number; dt: number; beat: number; live: boolean; frozen: boolean; section: string; hype: number; low: number; meltdown: boolean }

export class ClubXmas {
  private bulbs: Bulb[] = [];
  private bulbIM: THREE.InstancedMesh | null = null;
  private stars: THREE.MeshBasicMaterial[] = [];
  private treeGlow: THREE.PointLight[] = [];
  private mistle: THREE.Group | null = null;
  private col = new THREE.Color();
  private lastBar = -1; private flash = 0;
  /** 0..1: how much of the floor is the tree right now */
  floorTree = 0;

  constructor(private scene: THREE.Scene, discoFridge: THREE.Group, woofers: THREE.Mesh[]) {
    this.tree(8.7, 15.7, 2.9, 0);
    this.tree(-8.7, 15.95, 2.6, 1);
    this.strands();
    this.wreath(new THREE.Vector3(-10.83, 1.72, 13.4), Math.PI / 2, 0.36, this.scene);   // (its bulbs join the strands: before lightUp)
    this.lightUp();
    for (const w of woofers) if (w.position.y > 1.5) { const r = this.wreath(new THREE.Vector3(0, 0, 0.03), 0, 0.62, w, 0.09); r.renderOrder = 1; }
    this.stockings();
    this.hatOnFridge(discoFridge);
  }

  /* ---------------- trees */
  private tree(x: number, z: number, H: number, seed: number) {
    const g = new THREE.Group(); g.position.set(x, 0, z); this.scene.add(g);
    const tiers: [number, number, number][] = [[1.05, 1.0, 0.35], [0.88, 0.9, 0.85], [0.7, 0.78, 1.3], [0.5, 0.66, 1.7], [0.3, 0.56, 2.05]].map(([r, h, y]) => [r * H / 2.9, h * H / 2.9, y * H / 2.9] as [number, number, number]);
    const fir = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, emissive: 0x04140a, emissiveIntensity: 1 });
    tiers.forEach(([r, h, y], ti) => {
      const seg = 24, geo = new THREE.ConeGeometry(r, h, seg, 4);
      const P = geo.attributes.position, col: number[] = [];
      for (let v = 0; v < P.count; v++) {
        const px = P.getX(v), py = P.getY(v), pz = P.getZ(v), a = Math.atan2(pz, px), u = (py + h / 2) / h;
        const tip = 0.5 + 0.5 * Math.cos(a * seg / 2), k = 0.86 + 0.26 * tip * (1 - u) + Math.sin(a * 5 + ti + seed) * 0.03;
        P.setX(v, px * k); P.setZ(v, pz * k); P.setY(v, py - (1 - u) * (1 - u) * tip * 0.08);
        // flocked: snow on the tips and the tops of the branches
        const snow = Math.max(0, tip * (1 - u) * 1.4 - 0.62) * 1.6;
        const gr = [0.012, 0.09, 0.035];
        col.push(gr[0] + snow * 0.55, gr[1] + snow * 0.55, gr[2] + snow * 0.62);
      }
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
      const c = new THREE.Mesh(geo, fir); c.position.y = y + h / 2; c.rotation.y = ti * 0.41 + seed; g.add(c);
    });
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.4, 8), new THREE.MeshStandardMaterial({ color: 0x2a1a0c, roughness: 0.9 })); trunk.position.y = 0.2; g.add(trunk);
    const top = tiers[4][2] + tiers[4][1];
    const radAt = (y: number) => { let b = 0; for (const [r, h, y0] of tiers) if (y >= y0 && y <= y0 + h) b = Math.max(b, r * (1 - (y - y0) / h)); return b; };
    // lights round it
    const pos: THREE.Vector3[] = [];
    for (let k = 0; k < 70; k++) { const u = k / 70, y = 0.45 + u * (top - 0.6), a = u * Math.PI * 2 * 6 + seed, r = radAt(y) * 0.97 + 0.03; pos.push(new THREE.Vector3(x + Math.cos(a) * r, y, z + Math.sin(a) * r)); }
    pos.forEach((p, k) => this.bulbs.push({ p, c: PAL[k % PAL.length], i: k, run: 100 + seed, ph: Math.random() * 6.28, tree: true }));
    // a star that hits on the kick
    const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.075 : 0.18; const sx = Math.cos(a) * r, sy = -Math.sin(a) * r; i ? sh.lineTo(sx, sy) : sh.moveTo(sx, sy); }
    const sg = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }); sg.center();
    const sm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.75, 0.2).multiplyScalar(2.5), toneMapped: false }); this.stars.push(sm);
    const star = new THREE.Mesh(sg, sm); star.position.y = top + 0.12; star.rotation.y = Math.PI; g.add(star);
    const L = new THREE.PointLight(0xffd9b0, 1.6, 4, 1.6); L.position.set(x * 0.88, 1.2, z - 1.3); this.scene.add(L); this.treeGlow.push(L);
    // presents
    const wraps: [number, number, number, string, string][] = [[0.5, 0.36, 0.42, '#b3141c', '#ffd60a'], [0.36, 0.28, 0.36, '#1e7b34', '#f4f4f0'], [0.3, 0.44, 0.3, '#2b4fa8', '#e9f7ff'], [0.46, 0.22, 0.4, '#e9f7ff', '#ff5c8a']];
    const spots = [[-0.75, -0.55], [0.1, -0.95], [-0.95, 0.25], [0.7, -0.65]];
    wraps.forEach(([w, h, d, c1, c2], i) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = 128; const cg = cv.getContext('2d')!;
      cg.fillStyle = c1; cg.fillRect(0, 0, 128, 128); cg.fillStyle = 'rgba(255,255,255,0.16)'; for (let y = 8; y < 128; y += 18) for (let xx = (y / 18 % 2) * 9 + 4; xx < 128; xx += 18) { cg.beginPath(); cg.arc(xx, y, 3, 0, 6.3); cg.fill(); }
      cg.fillStyle = c2; cg.fillRect(56, 0, 16, 128); cg.fillRect(0, 56, 128, 16);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.08 }));
      b.position.set(x + spots[i][0] * Math.sign(x), h / 2, z + spots[i][1]); b.rotation.y = i * 0.7 + seed; this.scene.add(b);   // (negative x: toward the room)
    });
  }

  /* ---------------- strands of bulbs */
  private strands() {
    const wire = new THREE.LineBasicMaterial({ color: 0x0a0f0a });
    let run = 0;
    const span = (a: THREE.Vector3, b: THREE.Vector3, n: number, sagK = 0.12, every = 2) => {
      const pts: THREE.Vector3[] = [], sag = a.distanceTo(b) * sagK, r = run++;
      for (let k = 0; k <= n; k++) {
        const u = k / n, p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * sag; pts.push(p);
        if (k > 0 && k < n && k % every === 0) { const q = p.clone(); q.y -= 0.04; this.bulbs.push({ p: q, c: PAL[this.bulbs.length % PAL.length], i: k, run: r, ph: Math.random() * 6.28, tree: false }); }
      }
      this.scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wire));
    };
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    // the back wall, either side of the sign, and a run along the sign's bottom edge
    for (let i = 0; i < 3; i++) span(V(-10.8 + i * 2.3, 3.15, 17.1), V(-10.8 + (i + 1) * 2.3, 3.15, 17.1), 18);
    for (let i = 0; i < 3; i++) span(V(3.9 + i * 2.3, 3.15, 17.1), V(3.9 + (i + 1) * 2.3, 3.15, 17.1), 18);
    span(V(-3.75, 2.62, 17.08), V(3.15, 2.62, 17.08), 40, 0.012);
    // the side walls
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) span(V(sx * 10.88, 3.5, -2.4 + i * 3.25), V(sx * 10.88, 3.5, -2.4 + (i + 1) * 3.25), 22);
    // across the room over everybody's heads, wall to wall: an X over the back of the floor, one over the bar
    span(V(-10.9, 3.95, 9.4), V(10.9, 3.95, 12.6), 90, 0.045);
    span(V(10.9, 3.95, 9.4), V(-10.9, 3.95, 12.6), 90, 0.045);
    span(V(-10.9, 3.7, 15.2), V(10.9, 3.7, 15.2), 90, 0.04);
    // under both trusses
    for (const z of [4.2, 8.6]) for (let i = 0; i < 5; i++) span(V(-8.5 + i * 3.4, 5.76, z), V(-8.5 + (i + 1) * 3.4, 5.76, z), 22, 0.1);
    // swagged along the front of the bar, with a garland under it
    const tinsel = new THREE.MeshStandardMaterial({ color: 0x0e3b1c, roughness: 0.8, emissive: 0x03120a });
    for (let i = 0; i < 4; i++) {
      const a = V(-3.6 + i * 2, 1.06, 13.76), b = V(-3.6 + (i + 1) * 2, 1.06, 13.76); span(a, b, 16, 0.1, 2);
      const pts: THREE.Vector3[] = []; for (let k = 0; k <= 14; k++) { const u = k / 14, p = a.clone().lerp(b, u); p.y -= Math.sin(u * Math.PI) * 0.22 + 0.02; p.z -= 0.02; pts.push(p); }
      this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.05, 6, false), tinsel));
    }
  }
  private lightUp() {
    const n = this.bulbs.length;
    const geo = new THREE.SphereGeometry(1, 8, 6); geo.scale(1, 1.4, 1);
    const im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ toneMapped: false }), n);
    const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3();
    this.bulbs.forEach((b, k) => { im.setMatrixAt(k, M.compose(b.p, Q, S.setScalar(b.tree ? 0.026 : 0.034))); im.setColorAt(k, b.c); });
    im.frustumCulled = false; im.instanceMatrix.needsUpdate = true; this.scene.add(im); this.bulbIM = im;
  }

  /* ---------------- wreaths, stockings */
  private wreath(p: THREE.Vector3, ry: number, s: number, parent: THREE.Object3D, tube = 0.3) {
    const g = new THREE.Group(); g.position.copy(p); g.rotation.y = ry; parent.add(g);
    const green = new THREE.MeshStandardMaterial({ color: 0x0f3d1e, roughness: 0.9, emissive: 0x0b3417 });
    g.add(new THREE.Mesh(new THREE.TorusGeometry(s, s * tube, 8, 28), green));
    const berry = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.08, 0.1).multiplyScalar(1.4), toneMapped: false });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + 0.2, b = new THREE.Mesh(new THREE.SphereGeometry(s * 0.06, 6, 5), berry); b.position.set(Math.cos(a) * s, Math.sin(a) * s, s * tube * 0.9); g.add(b); }
    g.updateMatrixWorld(true);
    if (s < 0.5) for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, q = new THREE.Vector3(Math.cos(a) * s, Math.sin(a) * s, s * tube * 1.1); g.localToWorld(q); this.bulbs.push({ p: q, c: PAL[i % PAL.length], i, run: 50, ph: Math.random() * 6.28, tree: true }); }
    const bow = new THREE.MeshStandardMaterial({ color: 0xa80c18, roughness: 0.5, emissive: 0x2a0306 });
    for (const d of [-1, 1]) { const l = new THREE.Mesh(new THREE.TorusGeometry(s * 0.2, s * 0.06, 6, 12), bow); l.position.set(d * s * 0.2, -s, s * 0.15); l.rotation.set(0.2, 0, d * 0.5); g.add(l); }
    return g;
  }
  private stockings() {
    const names = ['DJ', 'BOUNCER', 'BAR', 'FRIDGE', 'YOU'];
    const cols = ['#c8102e', '#1e7b34', '#c8102e', '#2b4fa8', '#c8102e'];
    names.forEach((nm, i) => {
      const cv = document.createElement('canvas'); cv.width = 96; cv.height = 160; const g = cv.getContext('2d')!;
      g.lineJoin = 'round';
      const sock = () => { g.beginPath(); g.moveTo(22, 24); g.lineTo(62, 24); g.lineTo(62, 104); g.quadraticCurveTo(62, 112, 70, 116); g.lineTo(84, 124); g.quadraticCurveTo(94, 132, 88, 144); g.quadraticCurveTo(80, 156, 62, 150); g.lineTo(34, 136); g.quadraticCurveTo(22, 128, 22, 112); g.closePath(); };
      sock(); g.lineWidth = 5; g.strokeStyle = '#05070c'; g.stroke(); g.fillStyle = cols[i]; g.fill();
      g.fillStyle = 'rgba(255,255,255,0.18)'; for (let y = 40; y < 150; y += 16) g.fillRect(22, y, 62, 5);
      g.beginPath(); g.roundRect(16, 6, 52, 26, 8); g.lineWidth = 4; g.stroke(); g.fillStyle = '#f4f6fa'; g.fill();
      g.fillStyle = '#c8102e'; g.font = `bold ${nm.length > 4 ? 11 : 15}px Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nm, 42, 20);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.56), new THREE.MeshStandardMaterial({ map: t, transparent: true, alphaTest: 0.5, roughness: 0.8, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.18, side: THREE.DoubleSide }));
      m.position.set(-2.9 + i * 1.55, 0.78, 13.74); m.rotation.y = Math.PI; m.rotation.z = (Math.random() - 0.5) * 0.08; this.scene.add(m);
    });
  }

  /* ---------------- the disco fridge: hat on top, mistletoe underneath */
  private hatOnFridge(f: THREE.Group) {
    const red = new THREE.MeshStandardMaterial({ color: 0x8a0a14, roughness: 0.75, emissive: 0x2a0205 });
    const fur = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 1, emissive: 0x2a2a2e });
    const hat = new THREE.Group(); hat.position.set(0.17, 0.675, 0.1); hat.rotation.set(0.12, 0, -0.22); f.add(hat);
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 8, 22), fur); brim.rotation.x = Math.PI / 2; brim.position.y = 0.04; hat.add(brim);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.46, 18, 1, true), red); cone.position.set(0.05, 0.27, 0); cone.rotation.z = -0.4; hat.add(cone);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), fur); pom.position.set(0.15, 0.47, 0); hat.add(pom);
    // mistletoe on a string under it. stand under the disco fridge at your own risk
    const m = new THREE.Group(); m.position.set(0, -0.675, 0); f.add(m); this.mistle = m;
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.42), new THREE.MeshBasicMaterial({ color: 0x223 })); str.position.y = -0.21; m.add(str);
    const leaf = new THREE.MeshStandardMaterial({ color: 0x2f7d32, roughness: 0.7, emissive: 0x0b2a0c });
    const berry = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.6, 1.5), toneMapped: false });
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, l = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), leaf); l.scale.set(0.5, 0.35, 1.4); l.position.set(Math.cos(a) * 0.06, -0.47, Math.sin(a) * 0.06); l.rotation.y = -a; l.rotation.x = 0.5; m.add(l); }
    for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 5), berry); b.position.set((i - 2) * 0.02, -0.45 + (i % 2) * 0.015, ((i * 7) % 3 - 1) * 0.015); m.add(b); }
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.01, 6, 10), new THREE.MeshStandardMaterial({ color: 0xc8102e, emissive: 0x300306 })); bow.position.y = -0.42; m.add(bow);
  }

  /** the floor's tree: a colour for this tile, or null */
  floorPix(ix: number, iz: number, t: number): THREE.Color | null {
    const row = TREE_PIX[iz]; if (!row) return null; const ch = row[ix]; if (!ch || ch === '.') return null;
    const c = PIXCOL[ch]; if (!c) return null;
    if (ch === 'G') return c;
    // the ornaments and the star twinkle
    return this.col.copy(c).multiplyScalar(0.8 + 0.6 * (0.5 + 0.5 * Math.sin(t * 5 + ix * 1.7 + iz)));
  }

  update(s: XState) {
    if (!this.bulbIM) return;
    if (s.frozen) return;                    // FREEZE: everything stops where it is
    const t = s.t, dt = s.dt, live = s.live && isFinite(s.beat);
    const beat = live ? s.beat : t * 0.8, bph = beat - Math.floor(beat), kick = live ? Math.exp(-bph * 6) : 0;
    const bar = Math.floor(beat / 4), hot = s.section === 'drop';
    if (live && hot && bar !== this.lastBar && bar % 4 === 0) this.flash = 1;
    this.lastBar = bar;
    this.flash = Math.max(0, this.flash - dt * 1.6);
    const melt = s.meltdown;
    for (let k = 0; k < this.bulbs.length; k++) {
      const b = this.bulbs[k];
      let v: number;
      if (!live) v = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.3 + b.ph));                          // nobody's playing: a slow twinkle
      else if (b.tree) v = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2 + b.ph)) + kick * 0.5;
      else if (hot) v = ((b.i + Math.floor(beat * 2)) & 1) ? 1.25 : 0.25 + kick * 0.4;                  // the drop: alternating, on the eighths
      else if (s.section === 'break') v = 0.3 + 0.4 * (0.5 + 0.5 * Math.sin(t * 0.8 + b.i * 0.3));
      else { const ph = ((beat * 0.5 - b.i * 0.09 + b.run * 0.31) % 1 + 1) % 1; v = 0.3 + 0.9 * Math.pow(1 - ph, 6) + kick * 0.15; }   // chasing on the beat
      v += this.flash * 1.6;
      const base = melt ? (k % 2 ? PIXCOL.R : PIXCOL.Y) : b.c;
      this.col.copy(base).multiplyScalar(v * 2.2); this.bulbIM.setColorAt(k, this.col);
    }
    this.bulbIM.instanceColor!.needsUpdate = true;
    for (const m of this.stars) m.color.setRGB(1, 0.72, 0.2).multiplyScalar(1.6 + kick * 2.4 + this.flash * 2);
    for (const L of this.treeGlow) L.intensity = 1.4 + kick * 1.6 + this.flash * 4;
    if (this.mistle) this.mistle.rotation.z = Math.sin(t * 1.1) * 0.12;
    // the floor: the tree glows through the breaks, and takes over every 8th bar of a drop
    const want = !live ? 0 : s.section === 'break' ? 0.85 : hot && bar % 8 === 7 ? 1 : 0;
    this.floorTree += (want - this.floorTree) * Math.min(1, dt * (want > this.floorTree ? 8 : 3));
  }
}
