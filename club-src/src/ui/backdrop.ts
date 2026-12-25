/* ============================================================
   THE ROOM behind the booth: light beams that hit on the leading
   deck's beat (harder on the one), snow that drifts through them,
   a floor glow that breathes with the low end. hold FREEZE and the
   snow stops in the air while frost grows in from the edges.
============================================================ */
import type { Engine } from '../audio/engine';

interface Flake { x: number; y: number; z: number; vx: number; vy: number; tw: number }
interface Beam { x: number; ang: number; sp: number; w: number; col: string; ph: number }

export class Backdrop {
  private g: CanvasRenderingContext2D; private fg: CanvasRenderingContext2D;
  private W = 0; private H = 0; private flakes: Flake[] = []; private beams: Beam[] = [];
  private frostImg: HTMLCanvasElement | null = null; private frost = 0; private holding = false; private holdT = 0;
  private spec: Uint8Array<ArrayBuffer>; private last = performance.now(); private flash = 0; private lastBeat = -1;
  /* the panels over it. snow behind one is behind four-fifths black: it isn't drawn, and the panels don't have to blur it.
     (they used to blur the whole moving picture behind them, every one of them, every frame) */
  private cover: [number, number, number, number][] = []; private coverT = 0;
  private hidden(x: number, y: number) { for (const c of this.cover) if (x > c[0] && x < c[1] && y > c[2] && y < c[3]) return true; return false; }
  private static INK = Array.from({ length: 41 }, (_, i) => `rgba(233,247,255,${i / 40})`);
  dark = 0;                                            // > 0: the lights are out (both decks braked at once)
  constructor(private c: HTMLCanvasElement, private fc: HTMLCanvasElement, private E: Engine) {
    this.g = c.getContext('2d', { alpha: false })!; this.fg = fc.getContext('2d')!;
    this.spec = new Uint8Array(E.master.spectrum.frequencyBinCount);
    const cols = ['138,230,255', '79,209,255', '255,92,138', '233,247,255'];
    for (let i = 0; i < 6; i++) this.beams.push({ x: (i + 0.5) / 6, ang: (Math.random() - 0.5) * 0.6, sp: 0.15 + Math.random() * 0.25, w: 0.07 + Math.random() * 0.05, col: cols[i % cols.length], ph: Math.random() * 6.28 });
    this.resize(); window.addEventListener('resize', () => this.resize());
  }
  private resize() {
    const s = 0.5; this.W = this.c.width = Math.max(64, Math.round(innerWidth * s)); this.H = this.c.height = Math.max(64, Math.round(innerHeight * s));
    this.fc.width = Math.round(innerWidth * 0.5); this.fc.height = Math.round(innerHeight * 0.5); this.frostImg = null;
    const n = Math.round(this.W * this.H / 900);
    while (this.flakes.length < n) this.flakes.push(this.flake(true)); this.flakes.length = n;
  }
  private flake(any: boolean): Flake {
    const z = 0.3 + Math.random() * 0.7;
    return { x: Math.random() * this.W, y: any ? Math.random() * this.H : -4, z, vx: (Math.random() - 0.5) * 6, vy: 6 + 16 * z, tw: Math.random() * 6.28 };
  }
  /** hold and release, from the FREEZE button */
  freeze(down: boolean) { this.holding = down; if (down) this.holdT = 0; }

  frame() {
    const now = performance.now(), dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
    const { g, W, H, E } = this;
    // the beat: the leading deck's grid
    const L = E.leader(); let ph = 0, down = false;
    if (L && L.playing && L.bpm) { const b = L.beatAt(L.heard); ph = b - Math.floor(b); const bi = Math.floor(b); if (bi !== this.lastBeat) { this.lastBeat = bi; down = ((bi % 4) + 4) % 4 === 0; this.flash = down ? 1 : 0.6; } }
    this.flash = Math.max(0, this.flash - dt * 3.2);
    E.master.spectrum.getByteFrequencyData(this.spec);
    let lo = 0; for (let i = 1; i < 12; i++) lo += this.spec[i]; lo /= 11 * 255;
    let hi = 0; for (let i = 200; i < 500 && i < this.spec.length; i++) hi += this.spec[i]; hi /= 300 * 255;
    const live = !!(L && L.playing);
    // the room
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#03050a'); bg.addColorStop(1, '#070d18'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    this.dark = Math.max(0, this.dark - dt);
    const lights = this.dark > 0 ? 0 : 1;
    // beams from the rig
    g.globalCompositeOperation = 'lighter';
    const t = now / 1000, fz = this.frost;
    for (const b of this.beams) {
      const sway = fz > 0.5 ? 0 : Math.sin(t * b.sp + b.ph) * 0.5;
      const a = b.ang + sway, x0 = b.x * W, len = H * 1.25;
      const inten = lights * (live ? 0.05 + 0.16 * this.flash + 0.1 * lo : 0.035) * (1 - fz * 0.6);
      if (inten < 0.003) continue;
      const x1 = x0 + Math.sin(a) * len, y1 = Math.cos(a) * len, hw = b.w * W * (1 + 0.3 * this.flash);
      const gr = g.createLinearGradient(x0, 0, x1, y1); gr.addColorStop(0, `rgba(${b.col},${inten * 2.4})`); gr.addColorStop(1, `rgba(${b.col},0)`);
      g.fillStyle = gr; g.beginPath(); g.moveTo(x0 - 2, -2); g.lineTo(x0 + 2, -2); g.lineTo(x1 + hw, y1); g.lineTo(x1 - hw, y1); g.closePath(); g.fill();
    }
    // the floor breathes with the low end
    const fl = g.createRadialGradient(W / 2, H * 1.05, 0, W / 2, H * 1.05, W * 0.6);
    fl.addColorStop(0, `rgba(79,209,255,${lights * (0.05 + lo * 0.35)})`); fl.addColorStop(1, 'rgba(79,209,255,0)'); g.fillStyle = fl; g.fillRect(0, 0, W, H);
    // snow
    if ((this.coverT -= dt) < 0) { this.coverT = 0.7; const kx = W / innerWidth, ky = H / innerHeight; this.cover = [...document.querySelectorAll('.panel, #club')].map(e => e.getBoundingClientRect()).filter(r => r.width > 4 && r.height > 4).map(r => [r.left * kx, r.right * kx, r.top * ky, r.bottom * ky]); }
    const still = Math.min(1, fz * 1.6);
    for (const f of this.flakes) {
      const sp = (1 - still) * (live ? 1 + hi * 2 : 0.6);
      f.x += f.vx * dt * sp; f.y += f.vy * dt * sp; f.tw += dt * 3;
      if (f.y > H + 4) Object.assign(f, this.flake(false)); if (f.x < -4) f.x = W + 4; if (f.x > W + 4) f.x = -4;
      if (this.hidden(f.x, f.y)) continue;
      const a = (0.25 + 0.45 * f.z) * (0.75 + 0.25 * Math.sin(f.tw)) * (1 + still * 0.8 + this.flash * 0.4 * f.z);
      g.fillStyle = Backdrop.INK[Math.round(Math.min(1, a * (lights ? 1 : 0.25)) * 40)]; const r = 0.5 + f.z * 1.1; g.fillRect(f.x - r / 2, f.y - r / 2, r, r);
    }
    g.globalCompositeOperation = 'source-over';
    // frost creeps in while FREEZE is held, over about four beats, and melts fast when let go
    const beat = 60 / E.bpm();
    if (this.holding) { this.holdT += dt; this.frost = Math.min(1, this.holdT / (beat * 4)); } else this.frost = Math.max(0, this.frost - dt * 2.5);
    this.drawFrost();
  }

  private drawFrost() {
    const el = this.fc.parentElement as HTMLElement; const f = this.frost;
    const vis = f > 0.002 ? '1' : '0'; if (el.style.opacity !== vis) el.style.opacity = vis;
    if (f <= 0.002) return;
    if (!this.frostImg) this.frostImg = this.makeFrost();
    const { fg } = this, W = this.fc.width, H = this.fc.height;
    fg.clearRect(0, 0, W, H);
    // reveal from the edges in: a mask that shrinks toward the centre as it gets colder
    fg.save(); fg.globalAlpha = Math.min(1, f * 1.3); fg.drawImage(this.frostImg, 0, 0, W, H);
    fg.globalCompositeOperation = 'destination-out';
    const m = fg.createRadialGradient(W / 2, H / 2, Math.min(W, H) * (0.15 + 0.6 * (1 - f)), W / 2, H / 2, Math.max(W, H) * (0.35 + 0.55 * (1 - f)));
    m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); fg.fillStyle = m; fg.fillRect(0, 0, W, H);
    fg.restore();
  }
  /** a sheet of frost: branching crystals grown from the edges, drawn once */
  private makeFrost() {
    const c = document.createElement('canvas'); c.width = this.fc.width; c.height = this.fc.height; const g = c.getContext('2d')!;
    const W = c.width, H = c.height; g.lineCap = 'round';
    const grow = (x: number, y: number, a: number, len: number, depth: number) => {
      if (depth <= 0 || len < 2) return;
      const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len;
      g.strokeStyle = `rgba(225,245,255,${0.08 + depth * 0.05})`; g.lineWidth = Math.max(0.5, depth * 0.45);
      g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y1); g.stroke();
      grow(x1, y1, a + (Math.random() - 0.5) * 0.5, len * 0.78, depth - 1);
      if (Math.random() < 0.7) grow(x1, y1, a + 0.6 + Math.random() * 0.3, len * 0.5, depth - 2);
      if (Math.random() < 0.7) grow(x1, y1, a - 0.6 - Math.random() * 0.3, len * 0.5, depth - 2);
    };
    const n = Math.round((W + H) / 9);
    for (let i = 0; i < n; i++) {
      const side = i % 4, u = Math.random();
      const [x, y, a] = side === 0 ? [u * W, 0, Math.PI / 2] : side === 1 ? [u * W, H, -Math.PI / 2] : side === 2 ? [0, u * H, 0] : [W, u * H, Math.PI];
      grow(x, y, a + (Math.random() - 0.5) * 1.2, 10 + Math.random() * 26, 6);
    }
    // a milky haze at the very edge
    const e = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.75);
    e.addColorStop(0, 'rgba(200,235,255,0)'); e.addColorStop(1, 'rgba(200,235,255,0.35)'); g.fillStyle = e; g.fillRect(0, 0, W, H);
    return c;
  }
}
