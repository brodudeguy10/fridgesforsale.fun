/* ============================================================
   THE CROWD'S WARDROBE: every dancer, drawn here with canvas at
   load time into one texture. 4 outfits (the dress code is COLD)
   x 10 moves x 12 frames, 64x128 a frame.
   colors go in by channel so every dancer can wear their own:
     red   = clothes (shade)     green = skin (shade)
     blue  = accent: hats, scarves, goggles, boots (shade)
     black = outline             alpha = the silhouette
============================================================ */
export const CELL_W = 64, CELL_H = 128, FRAMES = 12, COLS = 32;
export const MOVES = ['bounce', 'pump', 'sway', 'hands', 'bang', 'shuffle', 'chill', 'jump', 'boo', 'walk'] as const;
export type Move = typeof MOVES[number];
/** beats per cycle for each move, same order */
export const CYCLE = [1, 2, 2, 2, 1, 2, 4, 1, 2, 2];
export const OUTFITS = 4;
export const ATLAS = 2048;
import { santaHat2D } from './xmas';

interface Pose {
  x: number; y: number; lean: number; headTilt: number; headNod: number;
  ua: [number, number]; fa: [number, number];   // upper arm / forearm angles (radians, 0 = straight down, + = outward)
  th: [number, number]; sh: [number, number];   // thigh / shin angles
  lift: [number, number];                        // foot lift
}
const TAU = Math.PI * 2;
const s = Math.sin, c = Math.cos;

/** the moves. ph: 0..1 through the cycle, B: beats in the cycle */
function pose(move: Move, ph: number): Pose {
  const P: Pose = { x: 0, y: 0, lean: 0, headTilt: 0, headNod: 0, ua: [0.25, 0.25], fa: [0.2, 0.2], th: [0.06, 0.06], sh: [0, 0], lift: [0, 0] };
  const beat = (n: number) => (ph * n) % 1;                       // phase inside one beat
  const dip = (b: number) => (1 + c(TAU * b)) / 2;                // 1 on the beat, 0 on the offbeat
  switch (move) {
    case 'bounce': {
      const d = dip(ph); P.y = 5 * d; P.th = [0.1 + 0.25 * d, 0.1 + 0.25 * d]; P.sh = [-0.35 * d, -0.35 * d];
      P.ua = [0.35, 0.35]; P.fa = [1.3 + 0.4 * s(TAU * ph), 1.3 - 0.4 * s(TAU * ph)]; P.headNod = 2 * d; break;
    }
    case 'pump': {
      const b = beat(2), d = dip(b), up = Math.max(0, c(TAU * b)) ** 2;
      P.y = 3 * d; P.th = [0.12 + 0.15 * d, 0.12 + 0.15 * d]; P.sh = [-0.2 * d, -0.2 * d];
      P.ua = [0.45, Math.PI - 0.25 - 0.9 * (1 - up)]; P.fa = [1.6, 0.1 + 1.6 * (1 - up)]; P.headNod = 2 * d; P.lean = -0.04 * up; break;
    }
    case 'sway': {
      const x = s(TAU * ph); P.x = 5 * x; P.lean = -0.1 * x; P.headTilt = 0.15 * x;
      P.th = [0.08 + 0.1 * Math.max(0, x), 0.08 + 0.1 * Math.max(0, -x)]; P.sh = [-0.25 * Math.max(0, x), -0.25 * Math.max(0, -x)];
      P.lift = [3 * Math.max(0, -x), 3 * Math.max(0, x)];
      P.ua = [0.3 + 0.3 * x, 0.3 - 0.3 * x]; P.fa = [1.1 + 0.3 * x, 1.1 - 0.3 * x]; P.y = 2 * dip(beat(2)); break;
    }
    case 'hands': {
      const x = s(TAU * ph); P.y = 3 * dip(beat(2)); P.x = 2 * x;
      P.ua = [Math.PI - 0.35 + 0.25 * x, Math.PI - 0.35 - 0.25 * x]; P.fa = [0.15 + 0.3 * x, 0.15 - 0.3 * x]; P.headTilt = -0.1 * x; P.headNod = -2;
      P.th = [0.1, 0.1]; P.sh = [-0.15 * dip(beat(2)), -0.15 * dip(beat(2))]; break;
    }
    case 'bang': {
      const d = dip(ph); P.lean = 0.28 * d; P.headNod = 7 * d; P.y = 3 * d;
      P.ua = [0.25, 0.25]; P.fa = [0.5 + 0.4 * d, 0.5 + 0.4 * d]; P.th = [0.14, 0.14]; P.sh = [-0.2 * d, -0.2 * d]; break;
    }
    case 'shuffle': {
      const b = beat(2), side = ph < 0.5 ? 1 : -1, k = s(Math.PI * b);
      P.x = 3 * side * k; P.lift = side > 0 ? [8 * k, 0] : [0, 8 * k]; P.th = side > 0 ? [0.5 * k, 0.05] : [0.05, 0.5 * k];
      P.sh = side > 0 ? [-0.9 * k, 0] : [0, -0.9 * k]; P.ua = [0.5 - 0.3 * side, 0.5 + 0.3 * side]; P.fa = [1.2, 1.2]; P.y = 2 * dip(b); break;
    }
    case 'chill': {
      const x = s(TAU * ph); P.x = 2 * x; P.headNod = 2 * dip(beat(4)); P.headTilt = 0.08 * x; P.ua = [0.12, 0.12]; P.fa = [0.15 + 0.1 * x, 0.15 - 0.1 * x]; P.lean = -0.04 * x; break;
    }
    case 'jump': {
      const h = Math.max(0, s(TAU * ph - Math.PI / 2 + Math.PI)) ; const air = Math.max(0, -c(TAU * ph)); P.y = -16 * air + 4 * Math.max(0, c(TAU * ph));
      P.ua = [Math.PI - 0.3, Math.PI - 0.3]; P.fa = [0.1, 0.1]; P.th = [0.2 * air + 0.25 * (1 - air) * h, 0.2 * air + 0.25 * (1 - air) * h]; P.sh = [-0.5 * air, -0.5 * air]; P.headNod = -2; break;
    }
    case 'boo': {
      const x = s(TAU * ph * 2); P.headTilt = 0.18 * x; P.ua = [0.75, 0.75]; P.fa = [2.45, 2.45]; P.lean = 0.03; P.th = [0.06, 0.06]; break;
    }
    case 'walk': {
      const x = s(TAU * ph), y = Math.abs(s(TAU * ph)); P.y = -2 * y;
      P.th = [0.25 * x, -0.25 * x]; P.sh = [-0.4 * Math.max(0, x), -0.4 * Math.max(0, -x)]; P.lift = [4 * Math.max(0, x), 4 * Math.max(0, -x)];
      P.ua = [-0.3 * x + 0.12, 0.3 * x + 0.12]; P.fa = [0.3, 0.3]; break;
    }
  }
  return P;
}

const OUTLINE = 'rgb(0,0,0)';
const clothes = (v: number) => `rgb(${Math.round(255 * v)},0,0)`;
const skin = (v: number) => `rgb(0,${Math.round(255 * v)},0)`;
const accent = (v: number) => `rgb(0,0,${Math.round(255 * v)})`;

/** one limb: two segments from a joint, outlined */
function limb(g: CanvasRenderingContext2D, x: number, y: number, a1: number, l1: number, a2: number, l2: number, w: number, fill: string, endFill?: string, endW?: number, side = 1) {
  const x1 = x + s(a1) * l1 * side, y1 = y + c(a1) * l1, x2 = x1 + s(a1 + a2 * side * 0 + a2) * l2 * side, y2 = y1 + c(a1 + a2) * l2;
  g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = OUTLINE; g.lineWidth = w + 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  g.strokeStyle = fill; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y1); g.lineTo(x2, y2); g.stroke();
  if (endFill) { g.fillStyle = OUTLINE; g.beginPath(); g.arc(x2, y2, (endW || w * 0.6) + 1.5, 0, TAU); g.fill(); g.fillStyle = endFill; g.beginPath(); g.arc(x2, y2, endW || w * 0.6, 0, TAU); g.fill(); }
  return [x2, y2];
}
function blob(g: CanvasRenderingContext2D, path: () => void, fill: string) {
  g.lineJoin = 'round'; path(); g.strokeStyle = OUTLINE; g.lineWidth = 3; g.stroke(); g.fillStyle = fill; g.fill();
}

/** one dancer, one frame, in a 64x128 cell whose top-left is (ox, oy) */
function drawDancer(g: CanvasRenderingContext2D, ox: number, oy: number, outfit: number, P: Pose) {
  g.save(); g.translate(ox + CELL_W / 2 + P.x * 0.9, oy + 4 + P.y * 0.9); g.scale(0.9, 0.9);
  const hipY = 76, shoulderY = 44, legL = [24, 24] as const, armL = [15, 15] as const;
  // legs (behind the body)
  const pants = outfit === 3 ? clothes(0.3) : clothes(0.42);
  for (const side of [-1, 1]) {
    const i = side < 0 ? 0 : 1, hx = side * 6;
    g.save(); g.translate(0, -P.lift[i]);
    const boot = outfit === 2 || outfit === 3 ? accent(0.85) : accent(0.55);
    limb(g, hx, hipY, P.th[i] * side, legL[0], P.sh[i] * side, legL[1], outfit === 3 ? 7 : 9, pants, boot, outfit === 3 ? 6.5 : 5.5, 1);
    if (outfit === 3) { // fluffy leg warmers
      const kx = hx + s(P.th[i] * side) * legL[0], ky = hipY + c(P.th[i] * side) * legL[0];
      const fx = kx + s((P.th[i] + P.sh[i]) * side) * 12, fy = ky + c((P.th[i] + P.sh[i]) * side) * 12;
      g.strokeStyle = OUTLINE; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.moveTo(kx, ky); g.lineTo(fx, fy); g.stroke();
      g.strokeStyle = accent(0.95); g.lineWidth = 11; g.beginPath(); g.moveTo(kx, ky); g.lineTo(fx, fy); g.stroke();
    }
    g.restore();
  }
  // torso, leaning from the hips
  g.save(); g.translate(0, hipY); g.rotate(P.lean); g.translate(0, -hipY);
  const sleeve = clothes(outfit === 3 ? 0.75 : 0.88);
  // back arm first so the body covers its shoulder
  const armW = outfit === 0 ? 10 : 8;
  const arm = (side: number, i: number) => limb(g, side * 11, shoulderY + 3, P.ua[i] * side, armL[0], P.fa[i] * side, armL[1], armW, sleeve, skin(0.95), 3.6, 1);
  arm(-1, 0);
  blob(g, () => {
    g.beginPath();
    if (outfit === 0) { g.roundRect(-14, shoulderY - 2, 28, hipY - shoulderY + 6, 9); }                // puffer
    else if (outfit === 1) { g.roundRect(-12, shoulderY - 1, 24, hipY - shoulderY + 5, 6); }           // hoodie
    else if (outfit === 2) { g.moveTo(-12, shoulderY); g.lineTo(12, shoulderY); g.lineTo(15, hipY + 18); g.lineTo(-15, hipY + 18); g.closePath(); } // long coat
    else { g.roundRect(-11, shoulderY, 22, hipY - shoulderY - 8, 5); }                                // crop top
  }, clothes(1));
  if (outfit === 0) { g.strokeStyle = clothes(0.7); g.lineWidth = 1.5; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(-13, shoulderY + k * 8); g.lineTo(13, shoulderY + k * 8); g.stroke(); } }  // puffer quilting
  if (outfit === 2) { g.strokeStyle = clothes(0.6); g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, shoulderY + 4); g.lineTo(0, hipY + 16); g.stroke(); }
  if (outfit === 3) { blob(g, () => { g.beginPath(); g.roundRect(-10, hipY - 10, 20, 10, 3); }, skin(0.9)); }   // midriff
  // the scarf / hood
  if (outfit === 1) blob(g, () => { g.beginPath(); g.ellipse(0, shoulderY - 1, 13, 6, 0, 0, TAU); }, accent(0.8));
  if (outfit === 0) blob(g, () => { g.beginPath(); g.roundRect(-9, shoulderY - 5, 18, 8, 3); }, accent(0.9));
  arm(1, 1);
  // head
  g.save(); g.translate(0, shoulderY - 12 + P.headNod); g.rotate(P.headTilt);
  blob(g, () => { g.beginPath(); g.roundRect(-3, 6, 6, 6, 2); }, skin(0.75));                     // neck
  blob(g, () => { g.beginPath(); g.ellipse(0, -2, 9, 10.5, 0, 0, TAU); }, skin(1));
  g.fillStyle = OUTLINE; g.fillRect(-4.5, -3, 2, 2.2); g.fillRect(2.5, -3, 2, 2.2);                // eyes
  if (outfit === 0) { // beanie with a pompom
    blob(g, () => { g.beginPath(); g.moveTo(-10, -2); g.quadraticCurveTo(-10, -15, 0, -15); g.quadraticCurveTo(10, -15, 10, -2); g.closePath(); }, accent(1));
    blob(g, () => { g.beginPath(); g.arc(0, -16, 4, 0, TAU); }, accent(0.7));
    g.fillStyle = accent(0.6); g.fillRect(-10, -4, 20, 3);
  } else if (outfit === 1) { // hood up
    g.save(); g.globalCompositeOperation = 'destination-over'; blob(g, () => { g.beginPath(); g.ellipse(0, -1, 13, 14, 0, 0, TAU); }, clothes(0.8)); g.restore();
    blob(g, () => { g.beginPath(); g.moveTo(-12, 4); g.quadraticCurveTo(-13, -15, 0, -15); g.quadraticCurveTo(13, -15, 12, 4); g.quadraticCurveTo(8, -9, 0, -9); g.quadraticCurveTo(-8, -9, -12, 4); g.closePath(); }, clothes(0.8));
  } else if (outfit === 2) { // earmuffs + goggles up on the forehead
    blob(g, () => { g.beginPath(); g.arc(-10, -1, 4.2, 0, TAU); }, accent(0.9)); blob(g, () => { g.beginPath(); g.arc(10, -1, 4.2, 0, TAU); }, accent(0.9));
    g.strokeStyle = OUTLINE; g.lineWidth = 3; g.beginPath(); g.arc(0, -2, 10.5, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    blob(g, () => { g.beginPath(); g.roundRect(-8, -11, 16, 5, 2); }, accent(0.5));
  } else { // fur bucket hat
    blob(g, () => { g.beginPath(); g.ellipse(0, -9, 14, 5, 0, 0, TAU); }, accent(0.95));
    blob(g, () => { g.beginPath(); g.ellipse(0, -13, 10, 6, 0, 0, TAU); }, accent(1));
  }
  g.restore(); g.restore(); g.restore();
}

/** paint the whole atlas. returns a canvas to hand to three.js */
export function buildAtlas(): HTMLCanvasElement {
  const cv = document.createElement('canvas'); cv.width = ATLAS; cv.height = ATLAS;
  const g = cv.getContext('2d')!; g.clearRect(0, 0, ATLAS, ATLAS);
  for (let o = 0; o < OUTFITS; o++) for (let m = 0; m < MOVES.length; m++) for (let f = 0; f < FRAMES; f++) {
    const idx = o * MOVES.length * FRAMES + m * FRAMES + f, col = idx % COLS, row = Math.floor(idx / COLS);
    g.save(); g.beginPath(); g.rect(col * CELL_W, row * CELL_H, CELL_W, CELL_H); g.clip();
    drawDancer(g, col * CELL_W, row * CELL_H, o, pose(MOVES[m], f / FRAMES));
    g.restore();
  }
  return cv;
}

/** FREEZEMAS: a second atlas laid out like the first, nothing in it but a santa hat on every head (in real colours;
    the crowd's shader uses it for whoever came in one). it sits over whatever they already had on, and its tip
    swings against the way they're moving */
export function buildHatAtlas(): HTMLCanvasElement {
  const cv = document.createElement('canvas'); cv.width = ATLAS; cv.height = ATLAS;
  const g = cv.getContext('2d')!; g.clearRect(0, 0, ATLAS, ATLAS);
  for (let o = 0; o < OUTFITS; o++) for (let m = 0; m < MOVES.length; m++) for (let f = 0; f < FRAMES; f++) {
    const idx = o * MOVES.length * FRAMES + m * FRAMES + f, col = idx % COLS, row = Math.floor(idx / COLS);
    const P = pose(MOVES[m], f / FRAMES), ox = col * CELL_W, oy = row * CELL_H;
    g.save(); g.beginPath(); g.rect(ox, oy, CELL_W, CELL_H); g.clip();
    g.translate(ox + CELL_W / 2 + P.x * 0.9, oy + 4 + P.y * 0.9); g.scale(0.9, 0.9);
    const hipY = 76, shoulderY = 44;
    g.translate(0, hipY); g.rotate(P.lean); g.translate(0, -hipY);
    g.translate(0, shoulderY - 12 + P.headNod); g.rotate(P.headTilt);
    // crown of whatever they're wearing: the beanie, the hood, bare (earmuffs), the fur bucket
    const top = o === 0 ? -14 : o === 1 ? -14 : o === 2 ? -11 : -15.5, half = o === 3 ? 14.5 : o === 1 ? 13 : 10.5;
    santaHat2D(g, top, half, Math.max(-1, Math.min(1, -P.x * 0.12 - P.lean * 3 - P.headTilt * 2)));
    g.restore();
  }
  return cv;
}
