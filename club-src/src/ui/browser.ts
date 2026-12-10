/* ============================================================
   THE BAG: crates on the left, records on the right. the DROPS
   crate swaps the list for the pads (your voice, lil jon, the tags).
   drag a row onto a deck, double-click it, or hit its A / B.
   drop audio files anywhere on the page and they land in MY FILES.
============================================================ */
import type { Track } from '../audio/deck';
import type { Pad } from '../audio/engine';
import { houseCrate, radioCrate, myCrate, addFiles, removeMine, type Crate } from '../library/library';
import { h, btn, Knob, fmtTime, toast } from './dom';
import type { Booth } from './booth';

interface PadPage { name: string; pads: Pad[] }
const PAD_KEYS = ['⇧1', '⇧2', '⇧3', '⇧4', '⇧5', '⇧6', '⇧7', '⇧8', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ','];
const QUANTS: [string, number][] = [['OFF', 0], ['1/4', 0.25], ['1/2', 0.5], ['BEAT', 1], ['BAR', 4]];

export class Bag {
  crates: Crate[] = []; cur = 'house'; private byKey = new Map<string, Track>();
  private side: HTMLElement; private list: HTMLElement; private pads: HTMLElement; private tbody!: HTMLTableSectionElement;
  private rows = new Map<string, HTMLTableRowElement>(); private sel: string | null = null;
  pages: PadPage[] = []; page = 0; private padEls: HTMLElement[] = []; private quantBtns: HTMLButtonElement[] = []; private chopBtn!: HTMLButtonElement;
  private pageBtns!: HTMLElement; private grid!: HTMLElement; private lastLead = ''; private loaded: [string, string] = ['', ''];

  constructor(private booth: Booth, root: HTMLElement) {
    const bag = h('div', 'panel', '', root); bag.id = 'bag';
    this.side = h('div', '', '', bag); this.side.id = 'crates';
    const right = h('div', '', '', bag); right.style.position = 'relative'; right.style.minHeight = '0'; right.style.display = 'flex'; right.style.flexDirection = 'column';
    this.list = h('div', '', '', right); this.list.id = 'list';
    this.pads = h('div', '', '', right); this.pads.id = 'pads';
    this.buildPads();
    window.addEventListener('club-load', (e: Event) => { const d = (e as CustomEvent<{ key: string; deck: number; force: boolean }>).detail; const t = this.byKey.get(d.key); if (t) void this.booth.load(d.deck, t, d.force); });
    booth.onLoaded = (i, t) => { this.loaded[i] = t.crate + ':' + t.id; this.paintLoaded(); this.tick(true); };
    this.dropZone();
    try { this.cur = localStorage.getItem('club-crate') || 'house'; } catch { /* */ }
  }

  async init() {
    const [house, radio, mine] = await Promise.all([houseCrate(), radioCrate(), myCrate()]);
    // the radio's tempo and key, worked out ahead so the table has them before a record is loaded
    try {
      const j = await (await fetch('data/radio.json')).json() as Record<string, Track['hint']>;
      for (const t of radio.tracks) if (j[t.id]) t.hint = j[t.id];
    } catch { /* fine: they get read when they load */ }
    this.crates = [house, radio, mine];
    for (const c of this.crates) for (const t of c.tracks) this.byKey.set(c.id + ':' + t.id, t);
    try { const j = await (await fetch('drops/drops.json')).json() as { pages: { name: string; pads: { id: string; label: string; file: string; color?: string }[] }[] }; this.pages = j.pages.map(p => ({ name: p.name, pads: p.pads.map(x => ({ id: x.id, label: x.label, group: p.name, url: 'drops/' + x.file, buf: null, onset: 0, color: x.color })) })); } catch { this.pages = []; }
    this.drawPads(); this.drawCrates(); this.show(this.cur);
  }

  /* ------------------------------------------------ the left column */
  private drawCrates() {
    this.side.innerHTML = '';
    const item = (id: string, name: string, note: string) => { const el = h('div', 'crate' + (id === this.cur ? ' on' : ''), `${name}<small>${note}</small>`, this.side); el.dataset.id = id; el.title = note; el.onclick = () => this.show(id); return el; };
    for (const c of this.crates) item(c.id, c.name, `${c.tracks.length} record${c.tracks.length === 1 ? '' : 's'}${c.note ? ' · ' + c.note : ''}`);
    item('drops', 'DROPS', `${this.pages.reduce((n, p) => n + p.pads.length, 0)} pads · your voice, lil jon, the tags, fx`);
    const add = h('button', '', '+ ADD FILES', this.side); add.id = 'addfiles'; add.title = 'mp3, m4a, wav, flac, ogg. they stay in this browser';
    const inp = h('input', '', '', this.side); inp.type = 'file'; inp.multiple = true; inp.accept = 'audio/*,.mp3,.m4a,.wav,.flac,.ogg,.opus'; inp.style.display = 'none';
    add.onclick = () => inp.click(); inp.onchange = () => { if (inp.files?.length) void this.take([...inp.files]); inp.value = ''; };
  }
  show(id: string) {
    this.cur = id; try { localStorage.setItem('club-crate', id); } catch { /* */ }
    this.side.querySelectorAll<HTMLElement>('.crate').forEach(el => el.classList.toggle('on', el.dataset.id === id));
    const pads = id === 'drops'; this.pads.classList.toggle('show', pads); this.list.style.display = pads ? 'none' : '';
    if (!pads) this.drawList();
  }

  /* ------------------------------------------------ the records */
  private drawList() {
    const c = this.crates.find(x => x.id === this.cur) || this.crates[0]; if (!c) return;
    this.list.innerHTML = ''; this.rows.clear();
    if (!c.tracks.length) {
      h('div', 'empty', c.id === 'mine'
        ? '<b>nothing in here yet.</b><br>drag MP3s (or wav, flac, m4a) anywhere onto this page, or hit + ADD FILES.<br>they stay in this browser. nothing gets uploaded anywhere.'
        : '<b>this crate came up empty.</b><br>the files didn\'t load. refresh and try again.', this.list);
      return;
    }
    const tb = h('table', '', '<thead><tr><th>#</th><th></th><th>TITLE</th><th>ARTIST</th><th>BPM</th><th>KEY</th><th>TIME</th><th>LOAD</th></tr></thead>', this.list);
    this.tbody = h('tbody', '', '', tb);
    c.tracks.forEach((t, n) => {
      const key = c.id + ':' + t.id, m = t.analysis || t.meta || t.hint;
      const tr = h('tr', 'trk', '', this.tbody); tr.draggable = true; tr.dataset.key = key; this.rows.set(key, tr);
      h('td', 'num', String(n + 1), tr);
      const cv = h('td', '', '', tr); if (t.art) { const im = h('img', 'cov', '', cv); im.src = t.art; im.loading = 'lazy'; im.alt = ''; }
      h('td', '', esc(t.title), tr); h('td', '', esc(t.artist || '—'), tr);
      h('td', 'bpmc', m?.bpm ? m.bpm.toFixed(m.bpm % 1 ? 1 : 0) + (m.variable ? '~' : '') : '·', tr);
      h('td', 'keyc', m?.camelot || '·', tr).title = m?.key || 'loads to find out';
      h('td', 'time', t.duration ? fmtTime(t.duration, false) : '', tr);
      const ld = h('td', '', '', tr);
      for (const i of [0, 1]) { const b = h('span', 'ld ' + (i ? 'b' : 'a'), i ? 'B' : 'A', ld); b.title = `load on deck ${i ? 'B' : 'A'} (shift: even if it's playing)`; b.onclick = e => { e.stopPropagation(); void this.booth.load(i, t, e.shiftKey); }; }
      if (c.id === 'mine') { const x = h('span', 'x', '✕', ld); x.title = 'take it out of the bag'; x.onclick = async e => { e.stopPropagation(); await removeMine(t.id); await this.refreshMine(); }; }
      tr.onclick = () => this.select(key);
      tr.ondblclick = () => void this.booth.load(this.freeDeck(), t);
      tr.ondragstart = e => { e.dataTransfer!.setData('text/club-track', key); e.dataTransfer!.effectAllowed = 'copy'; };
    });
    this.paintLoaded(); this.lastLead = ''; this.tick(true);
  }
  private select(key: string | null) {
    if (this.sel) this.rows.get(this.sel)?.classList.remove('sel');
    this.sel = key; const r = key ? this.rows.get(key) : null; if (r) { r.classList.add('sel'); r.scrollIntoView({ block: 'nearest' }); }
  }
  /** keyboard: move the selection, load it */
  move(dir: number) {
    const ks = [...this.rows.keys()]; if (!ks.length) return;
    const i = this.sel ? ks.indexOf(this.sel) : -1; this.select(ks[Math.max(0, Math.min(ks.length - 1, i < 0 ? 0 : i + dir))]);
  }
  loadSel(deck?: number, force = false) { const t = this.sel ? this.byKey.get(this.sel) : null; if (t) void this.booth.load(deck ?? this.freeDeck(), t, force); }
  /** the deck that isn't carrying the floor */
  freeDeck() {
    const [A, B] = this.booth.E.decks; const la = A.playing && this.booth.audible(0), lb = B.playing && this.booth.audible(1);
    if (la && !lb) return 1; if (lb && !la) return 0; if (!A.buf) return 0; if (!B.buf) return 1; return A.playing ? 1 : 0;
  }
  private paintLoaded() {
    for (const [k, r] of this.rows) { r.classList.toggle('onA', k === this.loaded[0]); r.classList.toggle('onB', k === this.loaded[1]); }
  }
  /** green keys and tempos: what mixes with the record that's leading */
  tick(force = false) {
    const L = this.booth.E.leader(); const sig = L && L.a ? L.id + L.a.camelot + L.effBpm.toFixed(0) : '';
    if (!force && sig === this.lastLead) return; this.lastLead = sig;
    if (!this.tbody) return;
    for (const [k, r] of this.rows) {
      const t = this.byKey.get(k)!, m = t.analysis || t.meta || t.hint; const kc = r.querySelector('.keyc'), bc = r.querySelector('.bpmc');
      const okKey = !!(L?.a && m?.camelot && camOk(L.a.camelot, m.camelot));
      let okBpm = false; if (L?.a && m?.bpm) { const e = L.effBpm; for (const f of [0.5, 1, 2]) if (Math.abs(m.bpm * f - e) / e < 0.06) okBpm = true; }
      kc?.classList.toggle('match', okKey); bc?.classList.toggle('match', okBpm);
      if (m?.bpm && bc) bc.textContent = m.bpm.toFixed(m.bpm % 1 ? 1 : 0) + (m.variable ? '~' : '');
      if (m?.camelot && kc) kc.textContent = m.camelot;
      const tm = r.querySelector('.time'); if (tm && !tm.textContent && t.duration) tm.textContent = fmtTime(t.duration, false);
    }
  }

  /* ------------------------------------------------ files dropped on the page */
  private dropZone() {
    const z = document.getElementById('drop')!; let depth = 0;
    const isFiles = (e: DragEvent) => !!e.dataTransfer && [...e.dataTransfer.types].includes('Files');
    window.addEventListener('dragenter', e => { if (!isFiles(e)) return; depth++; z.classList.add('show'); });
    window.addEventListener('dragleave', e => { if (!isFiles(e)) return; if (--depth <= 0) { depth = 0; z.classList.remove('show'); } });
    window.addEventListener('dragover', e => { if (isFiles(e)) e.preventDefault(); });
    window.addEventListener('drop', e => {
      if (!isFiles(e)) return; e.preventDefault(); depth = 0; z.classList.remove('show');
      const fs = [...(e.dataTransfer?.files || [])]; if (fs.length) void this.take(fs);
    });
  }
  private async take(files: File[]) {
    toast(`bagging ${files.length} file${files.length === 1 ? '' : 's'}…`);
    const n = await addFiles(files);
    if (!n) { toast('none of those were music the browser can play'); return; }
    await this.refreshMine(); this.show('mine'); toast(`${n} record${n === 1 ? '' : 's'} in MY FILES`);
  }
  private async refreshMine() {
    const mine = await myCrate(); const k = this.crates.findIndex(c => c.id === 'mine');
    for (const key of [...this.byKey.keys()]) if (key.startsWith('mine:')) this.byKey.delete(key);
    for (const t of mine.tracks) this.byKey.set('mine:' + t.id, t);
    this.crates[k] = mine; this.drawCrates(); if (this.cur === 'mine') this.drawList();
  }

  /* ------------------------------------------------ the pads */
  private buildPads() {
    const E = this.booth.E;
    this.grid = h('div', '', '', this.pads); this.grid.id = 'padgrid';
    const side = h('div', '', '', this.pads); side.id = 'padside';
    h('div', 'lbl', 'QUANTIZE', side);
    const qr = h('div', 'row', '', side);
    for (const [lbl, q] of QUANTS) this.quantBtns.push(btn(lbl, q === E.pads.quant ? 'on' : '', qr, () => { E.pads.quant = q; this.quantBtns.forEach((b, k) => b.classList.toggle('on', QUANTS[k][1] === q)); }, undefined, q ? `drops land on the next ${lbl === 'BAR' ? 'bar' : lbl === 'BEAT' ? 'beat' : lbl + ' beat'} of the leading deck` : 'drops fire the moment you hit them'));
    const r2 = h('div', 'row', '', side);
    this.chopBtn = btn('C-C-C-CHOP', '', r2, () => { E.pads.chop = !E.pads.chop; this.chopBtn.classList.toggle('on', E.pads.chop); }, undefined, 'the stutter: the first syllable on sixteenths, then faster and climbing, then the whole drop on the beat');
    btn('STOP', '', r2, () => E.pads.stopAll(), undefined, 'cut every pad that\'s ringing');
    const vr = h('div', 'row', '', side); vr.style.alignItems = 'center';
    h('div', 'lbl', 'PAD VOL', vr);
    const vk = new Knob(vr, E.pads.volume, 0.85, { small: true }); vk.onChange = v => { E.pads.volume = v; E.pads.out.gain.setTargetAtTime(v, E.ctx.currentTime, 0.02); };
    this.pageBtns = h('div', '', '', side); this.pageBtns.id = 'padpages';
  }
  private drawPads() {
    this.grid.innerHTML = ''; this.padEls = []; this.pageBtns.innerHTML = '';
    this.pages.forEach((p, k) => { const b = btn(p.name, k === this.page ? 'on' : '', this.pageBtns, () => { this.page = k; this.drawPads(); }); b.style.width = '100%'; });
    const pg = this.pages[this.page]; if (!pg) { h('div', 'empty', '<b>no drops loaded.</b>', this.grid); return; }
    for (let k = 0; k < 16; k++) {
      const p = pg.pads[k];
      const el = h('div', 'pad', p ? `${esc(p.label)}<span class="k">${PAD_KEYS[k]}</span>` : '', this.grid);
      if (p) { if (p.color) el.style.setProperty('--pc', p.color); el.onpointerdown = e => { e.preventDefault(); this.fire(k); }; }
      else el.style.opacity = '0.25';
      this.padEls.push(el);
    }
    // warm them up so the first hit lands on time
    for (const p of pg.pads) void this.booth.E.pads.loadPad(p).catch(() => { /* */ });
  }
  fire(k: number) {
    const E = this.booth.E, pg = this.pages[this.page], p = pg?.pads[k]; if (!p) return;
    void E.resume();
    void E.pads.fire(p, div => E.nextGrid(div), 60 / E.bpm()).then(at => {
      const el = this.padEls[k]; if (!el) return; const ms = Math.max(0, (at - E.ctx.currentTime) * 1000);
      setTimeout(() => { el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit'); setTimeout(() => el.classList.remove('hit'), 180); }, ms);
      this.onPad?.(p, at);
    }).catch(() => toast('that drop didn\'t load'));
  }
  onPad?: (p: Pad, at: number) => void;
  /** switch the pad page (the floor's pad strip uses this too) */
  setPage(k: number) { if (!this.pages[k]) return; this.page = k; this.drawPads(); }
}

export function camOk(a: string, b: string) {
  if (!a || !b) return false; const na = parseInt(a), nb = parseInt(b), la = a.slice(-1), lb = b.slice(-1);
  if (na === nb) return true; return la === lb && (Math.abs(na - nb) === 1 || Math.abs(na - nb) === 11);
}
function esc(s: string) { return s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!)); }
