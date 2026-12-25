/* the platter. the top scratches (vinyl mode) or nudges, the ring always nudges. one turn is 1.8 seconds of record,
   like a 33 at speed. the dot on the rim walks around once a beat, so you can see two decks drift apart */
import type { Deck } from '../audio/deck';
const TURN = 1.8;
export class Jog {
  readonly c: HTMLCanvasElement; private g: CanvasRenderingContext2D; private dpr = 1; private art: HTMLImageElement | null = null; private artFor = '';
  private grab: { mode: 'scratch' | 'nudge'; a: number; moved: boolean } | null = null; private lastMove = 0;
  constructor(c: HTMLCanvasElement, private deck: Deck, private color: string) {
    this.c = c; this.g = c.getContext('2d')!; this.resize();
    const angle = (e: PointerEvent) => { const r = c.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)); };
    const rad = (e: PointerEvent) => { const r = c.getBoundingClientRect(); return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) / (r.width / 2); };
    c.addEventListener('pointerdown', e => {
      if (!deck.buf) return; e.preventDefault(); c.setPointerCapture(e.pointerId);
      const top = rad(e) < 0.8 && deck.vinyl;
      this.grab = { mode: top ? 'scratch' : 'nudge', a: angle(e), moved: false };
      if (top) deck.scratchStart();
    });
    c.addEventListener('pointermove', e => {
      if (!this.grab || !c.hasPointerCapture(e.pointerId)) return;
      const a = angle(e); let d = a - this.grab.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; this.grab.a = a;
      if (this.grab.mode === 'scratch') deck.scratchMove(d / (2 * Math.PI) * TURN);
      else deck.setBend(Math.max(-0.25, Math.min(0.25, d * 2.2)));
      this.grab.moved = true; this.lastMove = performance.now();
    });
    const up = () => { if (!this.grab) return; if (this.grab.mode === 'scratch') deck.scratchEnd(); else deck.setBend(0); this.grab = null; };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', e => { e.preventDefault(); if (!deck.playing) { deck.beatJump(Math.sign(e.deltaY) * (e.shiftKey ? 4 : 0.25)); } else { deck.setBend(-Math.sign(e.deltaY) * 0.04); window.setTimeout(() => deck.setBend(0), 120); } }, { passive: false });
  }
  /* the parts that never change, painted once: the ring with its glow (lit and unlit), and the grooves */
  private still: { key: string; ring: HTMLCanvasElement[]; plate: HTMLCanvasElement } | null = null; private sig = '';
  private parts(W: number) {
    const { dpr } = this, key = W + this.color; if (this.still?.key === key) return this.still;
    const R = W / 2, mk = (draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = c.height = W; const g = c.getContext('2d')!; g.translate(R, R); draw(g); return c; };
    const ring = [false, true].map(on => mk(g => { g.beginPath(); g.arc(0, 0, R - 2 * dpr, 0, Math.PI * 2); g.fillStyle = '#060a10'; g.fill(); g.lineWidth = 3 * dpr; g.strokeStyle = on ? this.color : 'rgba(150,205,255,0.25)'; g.shadowColor = this.color; g.shadowBlur = on ? 14 * dpr : 0; g.stroke(); }));
    const plate = mk(g => {
      const pr = R * 0.8, grd = g.createRadialGradient(0, 0, pr * 0.2, 0, 0, pr); grd.addColorStop(0, '#1a2533'); grd.addColorStop(1, '#0b1119');
      g.beginPath(); g.arc(0, 0, pr, 0, Math.PI * 2); g.fillStyle = grd; g.fill(); g.strokeStyle = 'rgba(150,205,255,0.07)'; g.lineWidth = 1;
      for (let r = pr * 0.45; r < pr; r += 3 * dpr) { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); }
    });
    return this.still = { key, ring, plate };
  }
  resize() { this.sig = ''; this.dpr = Math.min(2, window.devicePixelRatio || 1); this.c.width = 160 * this.dpr; this.c.height = 160 * this.dpr; }
  frame() {
    const { deck } = this;
    if (this.grab?.mode === 'scratch' && performance.now() - this.lastMove > 30) deck.scratchIdle();
    if (this.grab?.mode === 'nudge' && performance.now() - this.lastMove > 60) deck.setBend(0);
    this.draw();
  }
  private draw() {
    const { g, c, deck, dpr } = this, W = c.width, R = W / 2;
    const playing = deck.playing || deck.scratching;
    const sig = [deck.buf ? deck.heard.toFixed(3) : '', playing, deck.scratching, deck.track?.art, this.art?.complete, deck.track?.title].join('|'); if (sig === this.sig) return; this.sig = sig;
    const still = this.parts(W);
    g.clearRect(0, 0, W, W); g.save(); g.translate(R, R);
    // the ring
    g.drawImage(still.ring[playing ? 1 : 0], -R, -R);
    // beat dot on the rim
    if (deck.bpm && deck.buf) { const b = deck.beatAt(deck.heard), ph = b - Math.floor(b), bar = ((Math.floor(b) % 4) + 4) % 4; const an = -Math.PI / 2 + ph * Math.PI * 2;
      g.fillStyle = bar === 0 ? '#ffffff' : this.color; g.beginPath(); g.arc(Math.cos(an) * (R - 7 * dpr), Math.sin(an) * (R - 7 * dpr), (bar === 0 ? 4.5 : 3) * dpr, 0, Math.PI * 2); g.fill(); }
    // the platter, turning
    const rot = deck.buf ? (deck.heard / TURN) * Math.PI * 2 : 0; g.rotate(rot);
    const pr = R * 0.8;
    g.drawImage(still.plate, -R, -R);
    // the label: the cover if there is one
    const lr = pr * 0.4;
    g.beginPath(); g.arc(0, 0, lr, 0, Math.PI * 2); g.save(); g.clip();
    const art = deck.track?.art;
    if (art && this.artFor !== art) { this.artFor = art; this.art = new Image(); this.art.src = art; }
    if (art && this.art && this.art.complete && this.art.naturalWidth) g.drawImage(this.art, -lr, -lr, lr * 2, lr * 2);
    else { g.fillStyle = this.color; g.globalAlpha = 0.2; g.fillRect(-lr, -lr, lr * 2, lr * 2); g.globalAlpha = 1; g.fillStyle = '#e9f7ff'; g.font = `${Math.round(13 * dpr)}px Anton, sans-serif`; g.textAlign = 'center'; g.fillText(deck.id === 'A' ? 'CLUB' : 'FREEZE', 0, 5 * dpr); }
    g.restore();
    // the marker
    g.fillStyle = '#e9f7ff'; g.fillRect(-1.5 * dpr, -pr, 3 * dpr, pr * 0.42);
    g.restore();
    if (deck.scratching) { g.strokeStyle = 'rgba(233,247,255,0.5)'; g.lineWidth = 2 * dpr; g.beginPath(); g.arc(R, R, R * 0.8, 0, Math.PI * 2); g.stroke(); }
  }
}
