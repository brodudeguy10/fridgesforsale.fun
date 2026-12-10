/* ============================================================
   THE RECORD BAG: the crates, loading, decoding, the analysis cache.
   HOUSE: the club's own records (exact grids, made here)
   COLD START RADIO: the racing game's station, straight off the site
   MY FILES: whatever you drop in. kept in this browser, never uploaded
============================================================ */
import { get, set, del, keys, createStore } from 'idb-keyval';
import { SR, VERSION, type Analysis } from '../analysis/analyze';
import type { Track } from '../audio/deck';

const store = createStore('club-freeze', 'bag');
export interface Crate { id: string; name: string; tracks: Track[]; note?: string }

let worker: Worker | null = null; let seq = 0;
const waiting = new Map<string, { res: (a: Analysis) => void; rej: (e: unknown) => void; prog?: (f: number) => void }>();
function getWorker() {
  if (worker) return worker;
  worker = new Worker(new URL('../analysis/worker.ts', import.meta.url), { type: 'module' });
  worker.onmessage = (e: MessageEvent<{ id: string; progress?: number; analysis?: Analysis; error?: string }>) => {
    const w = waiting.get(e.data.id); if (!w) return;
    if (e.data.progress != null) { w.prog?.(e.data.progress); return; }
    waiting.delete(e.data.id);
    if (e.data.error) w.rej(e.data.error); else w.res(e.data.analysis!);
  };
  return worker;
}
export async function toMono(ctx: BaseAudioContext, buf: AudioBuffer): Promise<Float32Array> {
  const C = (window.OfflineAudioContext || (window as unknown as { webkitOfflineAudioContext: typeof OfflineAudioContext }).webkitOfflineAudioContext);
  const off = new C(1, Math.ceil(buf.duration * SR), SR);
  const s = off.createBufferSource(); s.buffer = buf; s.connect(off.destination); s.start();
  const r = await off.startRendering(); return r.getChannelData(0).slice();
}
export async function analyzeBuffer(ctx: BaseAudioContext, buf: AudioBuffer, prog?: (f: number) => void): Promise<Analysis> {
  const pcm = await toMono(ctx, buf); const id = 'a' + (++seq);
  return new Promise((res, rej) => { waiting.set(id, { res, rej, prog }); getWorker().postMessage({ id, pcm }, [pcm.buffer]); });
}
const akey = (t: Track) => `an:${VERSION}:${t.crate}:${t.id}`;
export async function cachedAnalysis(t: Track) { try { return (await get(akey(t), store)) as Analysis | undefined; } catch { return undefined; } }
export async function saveAnalysis(t: Track, a: Analysis) { try { await set(akey(t), a, store); } catch { /* full or private mode: fine */ } }

export async function fetchBuffer(ctx: BaseAudioContext, t: Track): Promise<AudioBuffer> {
  const data = t.blob ? await t.blob.arrayBuffer() : await (await fetch(t.url!)).arrayBuffer();
  return await new Promise<AudioBuffer>((res, rej) => { const p = ctx.decodeAudioData(data, res, rej); if (p && (p as Promise<AudioBuffer>).then) (p as Promise<AudioBuffer>).then(res, rej); });
}
/** everything a deck needs: the audio and what it means. the crate's own grid wins over the analyzer's */
export async function loadTrack(ctx: BaseAudioContext, t: Track, prog?: (stage: string, f: number) => void) {
  prog?.('pulling it out of the sleeve', 0);
  const buf = await fetchBuffer(ctx, t);
  let a = t.analysis || await cachedAnalysis(t);
  if (!a) { a = await analyzeBuffer(ctx, buf, f => prog?.('reading the grooves', f)); await saveAnalysis(t, a); }
  if (t.meta) a = { ...a, ...t.meta } as Analysis;
  t.analysis = a; t.duration = buf.duration;
  return { buf, a };
}

/* ------------------------------------------------ the crates */
export async function houseCrate(): Promise<Crate> {
  try {
    const j = await (await fetch('house/house.json')).json() as { tracks: Array<Track & { file: string }> };
    return { id: 'house', name: 'HOUSE CRATE', note: 'made here, gridded to the sample', tracks: j.tracks.map(x => ({ ...x, crate: 'house', url: 'house/' + x.file })) };
  } catch { return { id: 'house', name: 'HOUSE CRATE', tracks: [] }; }
}
export async function radioCrate(): Promise<Crate> {
  try {
    const j = await (await fetch('../racing/music/tracks.json')).json() as { station?: string; tracks: Array<{ id: string; file: string; art?: string; title: string; artist: string; duration?: number; version?: string | null }> };
    return {
      id: 'radio', name: 'COLD START RADIO', note: j.station || 'the racing station',
      tracks: j.tracks.map(x => ({ id: x.id, crate: 'radio', title: x.title + (x.version && /extended|remix|edit/i.test(x.version) ? ` (${x.version})` : ''), artist: x.artist, url: '../racing/' + x.file, art: x.art ? '../racing/' + x.art : undefined, duration: x.duration }))
    };
  } catch { return { id: 'radio', name: 'COLD START RADIO', tracks: [] }; }
}
interface Mine { id: string; title: string; artist: string; blob: Blob; art?: Blob; duration?: number; added: number }
export async function myCrate(): Promise<Crate> {
  const ks = (await keys(store)).filter(k => String(k).startsWith('mine:'));
  const items = (await Promise.all(ks.map(k => get(k, store)))) as Mine[];
  items.sort((a, b) => a.added - b.added);
  return { id: 'mine', name: 'MY FILES', note: 'drop music anywhere. it stays in this browser', tracks: items.map(m => ({ id: m.id, crate: 'mine', title: m.title, artist: m.artist, blob: m.blob, art: m.art ? URL.createObjectURL(m.art) : undefined, duration: m.duration })) };
}
export async function addFiles(files: File[]): Promise<number> {
  let n = 0;
  for (const f of files) {
    if (!/^audio\//.test(f.type) && !/\.(mp3|m4a|aac|wav|flac|ogg|opus|webm)$/i.test(f.name)) continue;
    let title = f.name.replace(/\.[^.]+$/, ''), artist = '', art: Blob | undefined;
    try {
      const mm = await import('music-metadata');
      const m = await mm.parseBlob(f, { duration: false, skipCovers: false });
      if (m.common.title) title = m.common.title; if (m.common.artist) artist = m.common.artist;
      const pic = m.common.picture?.[0]; if (pic) art = new Blob([new Uint8Array(pic.data)], { type: pic.format });
    } catch { /* no tags: the file name will do */ }
    if (!artist && / - /.test(title)) { const [x, y] = title.split(' - '); title = y ? x : title; artist = y || ''; }
    const id = 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    await set('mine:' + id, { id, title, artist, blob: f, art, added: Date.now() } as Mine, store); n++;
  }
  return n;
}
export async function removeMine(id: string) { await del('mine:' + id, store); }
