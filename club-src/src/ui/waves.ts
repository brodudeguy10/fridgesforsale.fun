/* the scrolling waveforms and the overviews. three bands, layered: lows deep blue, mids ice, highs white.
   the beat grid, bar numbers, phrase names, cues, the loop, where the record would be under a roll */
import type { Deck } from '../audio/deck';

const LOW = '#2a5cff', MID = '#4fc8ff', HIGH = '#eaf8ff';
const HOTC = ['#ff5c8a', '#ffb340', '#ffe14a', '#5dff9d', '#4fd1ff', '#7f6bff', '#d66bff', '#ff8a5c'];
const PHRASE: Record<string, string> = { drop: '#ff5c8a', break: '#7f6bff', build: '#ffb340', intro: '#5dff9d', outro: '#5dff9d' };

export class WaveView {
  readonly c: HTMLCanvasElement; private g: CanvasRenderingContext2D; zoom = 8; private dpr = 1;
  /** set by the floor: where the next FREEZE lands (pos, the hold zone before it, a label) */
  mark: { pos: number; hold: number; label: string } | null = null;
  constructor(c: HTMLCanvasElement, private deck: Deck, private color: string) { this.c = c; this.g = c.getContext('2d', { alpha: false })!; this.resize(); }
  /** the record position under a point on the screen */
  posAtX(clientX: number) { const r = this.c.getBoundingClientRect(); const fx = (clientX - r.left) / Math.max(1, r.width); return this.deck.heard + (fx - 0.5) * this.zoom; }
  resize() { this.dpr = Math.min(2, window.devicePixelRatio || 1); const r = this.c.getBoundingClientRect(); this.c.width = Math.max(10, Math.round(r.width * this.dpr)); this.c.height = Math.max(10, Math.round(r.height * this.dpr)); }
  draw() {
    const { c, g, deck } = this; const W = c.width, H = c.height;
    // nothing moved since the last picture: leave it up
    const a0 = deck.a, sig = !a0 || !deck.buf ? 'empty' + W + H : [Math.round(deck.heard / this.zoom * W * 2), this.zoom, W, H, deck.cue, deck.hot.join(), deck.loop.on ? deck.loop.start + '_' + deck.loop.end : '', deck.bpm, deck.slipping ? Math.random() : '', this.mark ? this.mark.pos + this.mark.label : '', this.ghost].join('|');
    if (sig === this.sig && a0 === this.sigA) return; this.sig = sig; this.sigA = a0;
    g.fillStyle = '#03060b'; g.fillRect(0, 0, W, H);
    const a = deck.a; if (!a || !deck.buf) { this.centre(); return; }
    const pos = deck.heard, spp = this.zoom / W;
    // loop shading first, under everything
    if (deck.loop.on) { const x0 = W / 2 + (deck.loop.start - pos) / spp, x1 = W / 2 + (deck.loop.end - pos) / spp; g.fillStyle = 'rgba(255, 225, 74, 0.13)'; g.fillRect(x0, 0, x1 - x0, H); }
    this.strip(a, pos, W, H);
    // the grid
    if (deck.bpm) {
      const T = deck.beat, k0 = Math.ceil(deck.beatAt(pos - W / 2 * spp)), k1 = Math.floor(deck.beatAt(pos + W / 2 * spp));
      const showBeats = T / spp > 6;
      g.font = `${Math.round(10 * this.dpr)}px Anon, monospace`;
      for (let k = k0; k <= k1; k++) {
        const x = Math.round(W / 2 + (deck.posOfBeat(k) - pos) / spp), bar = Math.floor(k / 4), down = ((k % 4) + 4) % 4 === 0;
        if (!down && !showBeats) continue;
        g.fillStyle = down ? 'rgba(233,247,255,0.55)' : 'rgba(233,247,255,0.16)'; g.fillRect(x, 0, down ? 2 : 1, down ? H : H * 0.12); if (!down) g.fillRect(x, H * 0.88, 1, H * 0.12);
        if (down && bar >= 0 && bar % 4 === 0) { g.fillStyle = 'rgba(233,247,255,0.6)'; g.fillText(String(bar + 1), x + 3, H - 4 * this.dpr); }
      }
      // phrase names along the top
      for (const p of a.phrases) {
        if (p.kind === 'phrase') continue;
        const x = W / 2 + (deck.posOfBeat(p.bar * 4) - pos) / spp; if (x < -80 || x > W) continue;
        g.fillStyle = PHRASE[p.kind] || '#fff'; g.fillRect(x, 0, 3, H * 0.3); g.fillText(p.kind.toUpperCase(), x + 5, 11 * this.dpr);
      }
    }
    // cues
    const tri = (p: number, col: string, label = '') => {
      const x = W / 2 + (p - pos) / spp; if (x < -10 || x > W + 10) return;
      g.fillStyle = col; g.beginPath(); g.moveTo(x - 6 * this.dpr, 0); g.lineTo(x + 6 * this.dpr, 0); g.lineTo(x, 9 * this.dpr); g.fill(); g.fillRect(x, 0, 1, H);
      if (label) { g.fillStyle = '#021018'; g.font = `bold ${Math.round(8 * this.dpr)}px DM, sans-serif`; g.fillText(label, x - 2.5 * this.dpr, 7 * this.dpr); }
    };
    tri(deck.cue, '#ffb340');
    deck.hot.forEach((p, i) => { if (p != null) tri(p, HOTC[i], String(i + 1)); });
    if (deck.slipping) { const s = deck as unknown as { slip: { t: number; p: number; r: number } }; const sp = s.slip.p + s.slip.r * (deck.ctx.currentTime - s.slip.t); const x = W / 2 + (sp - pos) / spp; g.fillStyle = 'rgba(138,230,255,0.6)'; g.fillRect(x, 0, 2, H); }
    // the next FREEZE: an icy band over the bar before it, a hard line on its 1
    const mk = this.mark;
    if (mk) {
      const x1 = W / 2 + (mk.pos - pos) / spp, x0 = W / 2 + (mk.pos - mk.hold - pos) / spp;
      if (x1 > -40 && x0 < W + 40) {
        const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, 'rgba(138,230,255,0)'); gr.addColorStop(1, 'rgba(138,230,255,0.3)');
        g.fillStyle = gr; g.fillRect(x0, 0, x1 - x0, H);
        g.fillStyle = '#e9f7ff'; g.fillRect(x1 - this.dpr, 0, 3 * this.dpr, H);
        g.font = `${Math.round(10 * this.dpr)}px Anon, monospace`; g.fillStyle = '#8ae6ff'; g.fillText(mk.label, x1 + 4 * this.dpr, H - 5 * this.dpr);
      }
    }
    // seeing double: a ghost of the whole thing, a little to the side
    if (this.ghost > 0.5) { g.globalAlpha = 0.33; g.drawImage(this.c, this.ghost * this.dpr, 0); g.globalAlpha = 1; }
    this.centre();
  }
  /* the record, painted once in lengths of 512 pixels and slid along under the needle. it used to be eight thousand
     little rectangles a frame for the two decks. each length comes twice: as it'll look coming, and dimmed, gone by */
  private sig = ''; private sigA: unknown = null; private tiles = new Map<number, [HTMLCanvasElement, HTMLCanvasElement]>(); private tilesFor: unknown = null; private tilesKey = '';
  private strip(a: NonNullable<Deck['a']>, pos: number, W: number, H: number) {
    const TW = 512, pps = W / this.zoom, key = `${W}|${H}|${this.zoom}`;
    if (this.tilesFor !== a || this.tilesKey !== key) { this.tiles.clear(); this.tilesFor = a; this.tilesKey = key; }
    const x0 = Math.round(W / 2 - pos * pps), half = Math.floor(W / 2), k0 = Math.max(0, Math.floor(-x0 / TW)), k1 = Math.floor((W - 1 - x0) / TW), last = Math.floor(a.wave.low.length / a.wave.rate * pps / TW);
    for (let k = k0; k <= Math.min(k1, last); k++) {
      let t = this.tiles.get(k); if (!t) { t = this.tile(a, k, TW, H, pps); this.tiles.set(k, t); }
      const x = x0 + k * TW, cut = Math.max(0, Math.min(TW, half - x));
      if (cut > 0) this.g.drawImage(t[1], 0, 0, cut, H, x, 0, cut, H);
      if (cut < TW) this.g.drawImage(t[0], cut, 0, TW - cut, H, x + cut, 0, TW - cut, H);
    }
    if (this.tiles.size > 24) for (const k of this.tiles.keys()) if (k < k0 - 4 || k > k1 + 4) this.tiles.delete(k);
  }
  private tile(a: NonNullable<Deck['a']>, k: number, TW: number, H: number, pps: number): [HTMLCanvasElement, HTMLCanvasElement] {
    const { rate } = a.wave, n = a.wave.low.length, mid = H / 2, out: HTMLCanvasElement[] = [];
    for (const alpha of [1, 0.42]) {
      const c = document.createElement('canvas'); c.width = TW; c.height = H; const g = c.getContext('2d')!; g.globalAlpha = alpha;
      for (const [arr, col, scale] of [[a.wave.low, LOW, 0.98], [a.wave.mid, MID, 0.8], [a.wave.high, HIGH, 0.55]] as const) {
        g.fillStyle = col; g.beginPath();
        for (let x = 0; x < TW; x++) {
          const t = (k * TW + x) / pps; let b0 = Math.floor(t * rate), b1 = Math.floor((t + 1 / pps) * rate); if (b0 >= n) break; b1 = Math.min(n - 1, Math.max(b0, b1));
          let v = 0; for (let b = b0; b <= b1; b++) if (arr[b] > v) v = arr[b]; if (!v) continue;
          const hgt = v / 255 * mid * scale; g.rect(x, mid - hgt, 1, hgt * 2);
        }
        g.fill();
      }
      out.push(c);
    }
    return out as [HTMLCanvasElement, HTMLCanvasElement];
  }
  /** double vision, in px (the drinks set it) */
  ghost = 0;
  private centre() { const { g, c } = this; g.fillStyle = this.color; g.fillRect(c.width / 2 - 1, 0, 2 * this.dpr, c.height); }
}

export class Overview {
  readonly c: HTMLCanvasElement; private g: CanvasRenderingContext2D; private img: HTMLCanvasElement | null = null; private builtFor: unknown = null; private sig = ''; private sigA: unknown = null;
  constructor(c: HTMLCanvasElement, private deck: Deck, private color: string) {
    this.c = c; this.g = c.getContext('2d')!; this.resize();
    const seek = (e: PointerEvent) => { const r = c.getBoundingClientRect(); if (this.deck.buf) this.deck.seekFraction(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))); };
    c.addEventListener('pointerdown', e => { c.setPointerCapture(e.pointerId); seek(e); });
    c.addEventListener('pointermove', e => { if (c.hasPointerCapture(e.pointerId)) seek(e); });
  }
  resize() { const d = Math.min(2, window.devicePixelRatio || 1), r = this.c.getBoundingClientRect(); this.c.width = Math.max(10, Math.round(r.width * d)); this.c.height = Math.max(4, Math.round(r.height * d)); this.img = null; }
  private build() {
    const a = this.deck.a!, W = this.c.width, H = this.c.height, img = document.createElement('canvas'); img.width = W; img.height = H;
    const g = img.getContext('2d')!, n = a.wave.low.length, per = n / W;
    for (const [arr, col, sc] of [[a.wave.low, LOW, 1], [a.wave.mid, MID, 0.8], [a.wave.high, HIGH, 0.55]] as const) {
      g.fillStyle = col;
      for (let x = 0; x < W; x++) { let m = 0; const b0 = Math.floor(x * per), b1 = Math.min(n, Math.floor((x + 1) * per) + 1); for (let b = b0; b < b1; b++) if (arr[b] > m) m = arr[b]; const hh = m / 255 * H / 2 * sc; g.fillRect(x, H / 2 - hh, 1, hh * 2); }
    }
    this.img = img; this.builtFor = a;
  }
  draw() {
    const { g, c, deck } = this, W = c.width, H = c.height;
    if (deck.a && this.builtFor !== deck.a) this.sig = '';
    const sig = deck.a && deck.buf ? [Math.round(deck.heard / deck.duration * W * 2), W, H, deck.cue, deck.hot.join(), deck.loop.on ? deck.loop.start + '_' + deck.loop.end : '', !!this.img].join('|') : 'empty' + W + H;
    if (sig === this.sig && this.builtFor === this.sigA) return; this.sig = sig;
    g.clearRect(0, 0, W, H);
    if (!deck.a || !deck.buf) return;
    if (!this.img || this.builtFor !== deck.a) { this.build(); this.sig = ''; }
    this.sigA = this.builtFor;
    g.drawImage(this.img!, 0, 0);
    const f = deck.heard / deck.duration;
    g.fillStyle = 'rgba(2,4,8,0.55)'; g.fillRect(0, 0, f * W, H);
    if (deck.loop.on) { g.fillStyle = 'rgba(255,225,74,0.35)'; g.fillRect(deck.loop.start / deck.duration * W, 0, Math.max(2, (deck.loop.end - deck.loop.start) / deck.duration * W), H); }
    deck.hot.forEach((p, i) => { if (p != null) { g.fillStyle = HOTC[i]; g.fillRect(p / deck.duration * W, 0, 2, H); } });
    g.fillStyle = '#ffb340'; g.fillRect(deck.cue / deck.duration * W, 0, 2, H);
    g.fillStyle = this.color; g.fillRect(f * W - 1, 0, 3, H);
  }
}
