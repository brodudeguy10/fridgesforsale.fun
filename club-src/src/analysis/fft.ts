/* a radix-2 FFT for real frames: magnitudes only, reused buffers, no allocations per frame */
export class FFT {
  readonly n: number; private re: Float64Array; private im: Float64Array; private cos: Float64Array; private sin: Float64Array; private rev: Uint32Array;
  constructor(n: number) {
    this.n = n; this.re = new Float64Array(n); this.im = new Float64Array(n);
    this.cos = new Float64Array(n / 2); this.sin = new Float64Array(n / 2);
    for (let i = 0; i < n / 2; i++) { this.cos[i] = Math.cos(2 * Math.PI * i / n); this.sin[i] = -Math.sin(2 * Math.PI * i / n); }
    const bits = Math.log2(n) | 0; this.rev = new Uint32Array(n);
    for (let i = 0; i < n; i++) { let r = 0; for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b); this.rev[i] = r; }
  }
  /** windowed frame in, magnitude spectrum (n/2+1 bins) out */
  mag(frame: Float32Array | Float64Array, win: Float64Array, out: Float64Array) {
    const { n, re, im, rev, cos, sin } = this;
    for (let i = 0; i < n; i++) { const j = rev[i]; re[j] = frame[i] * win[i]; im[j] = 0; }
    for (let size = 2; size <= n; size <<= 1) {
      const half = size >> 1, step = n / size;
      for (let i = 0; i < n; i += size) {
        for (let j = 0, k = 0; j < half; j++, k += step) {
          const a = i + j, b = a + half, c = cos[k], s = sin[k];
          const tr = re[b] * c - im[b] * s, ti = re[b] * s + im[b] * c;
          re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        }
      }
    }
    for (let i = 0; i <= n / 2; i++) out[i] = Math.hypot(re[i], im[i]);
  }
}
export function hann(n: number) { const w = new Float64Array(n); for (let i = 0; i < n; i++) w[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / n); return w; }
