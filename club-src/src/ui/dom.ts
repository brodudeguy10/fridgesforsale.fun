/* little pieces: elements, knobs, faders, buttons that know press and release */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = '', parent?: HTMLElement): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.appendChild(e); return e;
}
export function press(el: HTMLElement, down: (e: PointerEvent) => void, up?: (e: PointerEvent) => void) {
  el.addEventListener('pointerdown', e => { if (e.button > 0 && e.pointerType === 'mouse') return; e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch { /* */ } down(e); });
  if (up) { const u = (e: PointerEvent) => { up(e); }; el.addEventListener('pointerup', u); el.addEventListener('pointercancel', u); }
}
export function btn(label: string, cls: string, parent: HTMLElement, down?: (e: PointerEvent) => void, up?: (e: PointerEvent) => void, title = '') {
  const b = h('button', 'db ' + cls, label, parent); if (title) b.title = title; b.type = 'button';
  if (down) press(b, down, up);
  return b;
}

/** hand tremor: the drinks set this. every drag wobbles by up to this much */
export const hands = { tremor: 0 };
const shake = () => (hands.tremor ? (Math.random() - 0.5) * 2 * hands.tremor : 0);

/* a knob: drag up and down, double-click for its home, the wheel for a nudge. bipolar ones draw from the middle */
export class Knob {
  readonly el: HTMLDivElement; value: number; readonly def: number; onChange?: (v: number) => void;
  private arc: SVGPathElement; private dot: SVGLineElement; private bipolar: boolean; private color: string;
  constructor(parent: HTMLElement, value: number, def: number, opts: { bipolar?: boolean; color?: string; small?: boolean; title?: string } = {}) {
    this.value = value; this.def = def; this.bipolar = !!opts.bipolar; this.color = opts.color || 'var(--ice)';
    this.el = h('div', 'knob' + (opts.small ? ' sm' : ''), '', parent); if (opts.title) this.el.title = opts.title;
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '0 0 44 44');
    const bg = document.createElementNS(ns, 'path'); bg.setAttribute('d', this.path(0, 1)); bg.setAttribute('stroke', 'rgba(150,205,255,0.16)'); bg.setAttribute('stroke-width', '4'); bg.setAttribute('fill', 'none'); bg.setAttribute('stroke-linecap', 'round');
    const cap = document.createElementNS(ns, 'circle'); cap.setAttribute('cx', '22'); cap.setAttribute('cy', '22'); cap.setAttribute('r', '13'); cap.setAttribute('fill', '#0e1724'); cap.setAttribute('stroke', 'rgba(150,205,255,0.35)');
    this.arc = document.createElementNS(ns, 'path'); this.arc.setAttribute('stroke', this.color); this.arc.setAttribute('stroke-width', '4'); this.arc.setAttribute('fill', 'none'); this.arc.setAttribute('stroke-linecap', 'round');
    this.dot = document.createElementNS(ns, 'line'); this.dot.setAttribute('stroke', '#e9f7ff'); this.dot.setAttribute('stroke-width', '2.4'); this.dot.setAttribute('stroke-linecap', 'round');
    svg.append(bg, cap, this.arc, this.dot); this.el.appendChild(svg);
    let y0 = 0, v0 = 0;
    this.el.addEventListener('pointerdown', e => { e.preventDefault(); this.el.setPointerCapture(e.pointerId); y0 = e.clientY; v0 = this.value; });
    this.el.addEventListener('pointermove', e => { if (!this.el.hasPointerCapture(e.pointerId)) return; this.set(v0 + (y0 - e.clientY) / (e.shiftKey ? 600 : 150) + shake()); });
    this.el.addEventListener('dblclick', () => this.set(this.def));
    this.el.addEventListener('wheel', e => { e.preventDefault(); this.set(this.value - Math.sign(e.deltaY) * 0.03); }, { passive: false });
    this.draw();
  }
  private ang(v: number) { return (135 + 270 * v) * Math.PI / 180; }
  private path(a: number, b: number) {
    const p = (v: number) => [22 + 18 * Math.cos(this.ang(v)), 22 + 18 * Math.sin(this.ang(v))];
    const [x0, y0] = p(a), [x1, y1] = p(b); const large = (b - a) * 270 > 180 ? 1 : 0;
    return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A 18 18 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }
  set(v: number, quiet = false) {
    v = Math.max(0, Math.min(1, v)); if (this.bipolar && Math.abs(v - 0.5) < 0.012) v = 0.5;
    if (v === this.value && !quiet) { this.draw(); return; }
    this.value = v; this.draw(); if (!quiet) this.onChange?.(v);
  }
  private draw() {
    const v = this.value; const a = this.bipolar ? Math.min(0.5, v) : 0, b = this.bipolar ? Math.max(0.5, v) : v;
    this.arc.setAttribute('d', b - a < 0.004 ? '' : this.path(a, b));
    const an = this.ang(v); this.dot.setAttribute('x1', String(22 + 5 * Math.cos(an))); this.dot.setAttribute('y1', String(22 + 5 * Math.sin(an)));
    this.dot.setAttribute('x2', String(22 + 12 * Math.cos(an))); this.dot.setAttribute('y2', String(22 + 12 * Math.sin(an)));
  }
}

/* a fader. vertical ones have 1 at the top. detents snap when you're close */
export class Slider {
  readonly el: HTMLDivElement; value: number; readonly def: number; onChange?: (v: number) => void;
  private cap: HTMLDivElement; private vert: boolean; private detents: number[]; private len: number;
  constructor(parent: HTMLElement, vertical: boolean, length: number, value: number, def: number, opts: { detents?: number[]; ticks?: number[]; invert?: boolean } = {}) {
    this.vert = vertical; this.value = value; this.def = def; this.detents = opts.detents || []; this.len = length;
    this.el = h('div', 'slider ' + (vertical ? 'v' : 'h'), '', parent);
    if (vertical) this.el.style.height = length + 'px'; else this.el.style.width = length + 'px';
    h('div', 'trk', '', this.el);
    for (const t of opts.ticks || []) { const k = h('div', 'tick', '', this.el); if (vertical) k.style.top = (6 + (1 - t) * (length - 12)) + 'px'; else k.style.left = (6 + t * (length - 12)) + 'px'; }
    this.cap = h('div', 'cap', '', this.el);
    const pick = (e: PointerEvent) => {
      const r = this.el.getBoundingClientRect(), sc = vertical ? r.height / this.len : r.width / this.len;
      const pos = vertical ? (e.clientY - r.top) / sc : (e.clientX - r.left) / sc; let v = (pos - 6) / (this.len - 12); if (vertical) v = 1 - v;
      return v;
    };
    let grabOff = 0;
    this.el.addEventListener('pointerdown', e => {
      e.preventDefault(); this.el.setPointerCapture(e.pointerId);
      const v = pick(e); grabOff = Math.abs(v - this.value) < 0.08 ? this.value - v : 0; this.set(v + grabOff);
    });
    this.el.addEventListener('pointermove', e => { if (this.el.hasPointerCapture(e.pointerId)) this.set(pick(e) + grabOff + shake()); });
    this.el.addEventListener('dblclick', () => this.set(this.def));
    this.el.addEventListener('wheel', e => { e.preventDefault(); this.set(this.value - Math.sign(e.deltaY) * (vertical ? 0.01 : 0.02)); }, { passive: false });
    this.draw();
  }
  set(v: number, quiet = false) {
    v = Math.max(0, Math.min(1, v)); for (const d of this.detents) if (Math.abs(v - d) < 0.015) v = d;
    if (v === this.value && !quiet) { this.draw(); return; }
    this.value = v; this.draw(); if (!quiet) this.onChange?.(v);
  }
  private draw() { const p = 6 + (this.vert ? 1 - this.value : this.value) * (this.len - 12); if (this.vert) this.cap.style.top = p + 'px'; else this.cap.style.left = p + 'px'; }
}

export function fmtTime(s: number, tenths = true) {
  if (!isFinite(s)) s = 0; const neg = s < 0; s = Math.abs(s);
  const m = Math.floor(s / 60), r = s - m * 60;
  return (neg ? '-' : '') + m + ':' + (r < 10 ? '0' : '') + (tenths ? r.toFixed(1) : Math.floor(r));
}
let toastT = 0;
export function toast(msg: string, ms = 2600) {
  const t = document.getElementById('toast')!; t.innerHTML = msg; t.classList.add('show'); clearTimeout(toastT); toastT = window.setTimeout(() => t.classList.remove('show'), ms);
}
