/* ============================================================
   THE BOOTH: two decks, the mixer, the waveforms, the record bag.
   builds the page, wires every control to the engine, runs the
   frame loop (waveforms, platters, meters, readouts, sync follow).
============================================================ */
import { Engine } from '../audio/engine';
import type { Deck, Track } from '../audio/deck';
import { Channel, FX_KINDS, type FxKind } from '../audio/mixer';
import { loadTrack, saveAnalysis } from '../library/library';
import { h, btn, press, Knob, Slider, fmtTime, toast } from './dom';
import { WaveView, Overview } from './waves';
import { Jog } from './jog';

export interface DeckUI {
  deck: Deck; wave: WaveView; ov: Overview; jog: Jog; waveBox: HTMLElement;
  title: HTMLElement; artist: HTMLElement; art: HTMLElement; bpm: HTMLElement; sub: HTMLElement; time: HTMLElement; key: HTMLElement; live: HTMLElement;
  play: HTMLButtonElement; cue: HTMLButtonElement; sync: HTMLButtonElement; master: HTMLButtonElement; vinyl: HTMLButtonElement;
  hot: HTMLButtonElement[]; loopBtn: HTMLButtonElement; loopLbl: HTMLElement; range: HTMLButtonElement; pval: HTMLElement; tempo: Slider;
  elapsed: boolean; loadingFor: string | null;
}
const COL = { A: '#4fd1ff', B: '#ff5c8a' };
const ROLLS: [string, number][] = [['1/4', 0.25], ['1/8', 0.125], ['1/16', 1 / 16], ['1/32', 1 / 32]];

export class Booth {
  readonly E: Engine; readonly ui: DeckUI[] = []; root: HTMLElement;
  onLoaded?: (i: number, t: Track) => void;
  private meters: HTMLElement[] = []; private fxBtns: HTMLButtonElement[] = []; private beatBtns: HTMLButtonElement[] = []; private fxOn!: HTMLButtonElement;
  private freezeBtn!: HTMLButtonElement; private recBtn!: HTMLButtonElement; private recT!: HTMLElement; private leadChip!: HTMLElement; private clock!: HTMLElement;
  /** the mixer's controls, so the autopilot's hands show up on screen */
  ctl: { eq: { hi: Knob; mid: Knob; lo: Knob; filter: Knob }[]; fader: Slider[] } = { eq: [], fader: [] };
  private frame = 0; private mbuf: Float32Array | null = null; private trims: Knob[] = []; private knobs: { k: Knob; ch: Channel; band: 'lo' | 'mid' | 'hi'; lbl: HTMLElement }[] = [];
  xf!: Slider; freezeHeld = false; beforeRelease?: (ts?: number) => void; onFreeze?: (down: boolean, heldFor: number, ts?: number) => void;

  constructor(E: Engine, root: HTMLElement) {
    this.E = E; this.root = root;
    const top = h('div', 'panel', '', root); top.id = 'top'; this.buildTop(top);
    const waves = h('div', 'panel', '', root); waves.id = 'waves';
    const mid = h('div', '', '', root); mid.id = 'mid';
    for (let i = 0; i < 2; i++) this.ui.push(this.buildDeck(i, i === 0 ? mid : null, waves));
    const mixer = h('div', 'panel', '', mid); mixer.id = 'mixer';
    // deck B goes after the mixer
    mid.appendChild(this.ui[1].title.closest('.deck')!);
    this.buildMixer(mixer);
    const ovs = h('div', '', '', waves); ovs.id = 'ovs';
    for (const u of this.ui) ovs.appendChild(u.ov.c.parentElement!);
    for (const u of this.ui) { u.wave.resize(); u.ov.resize(); }
    window.addEventListener('resize', () => { for (const u of this.ui) { u.wave.resize(); u.ov.resize(); u.jog.resize(); } });
    E.decks.forEach((d, i) => { d.onEnd = () => this.sync(i); });
  }

  /* ---------------------------------------------------- the header */
  private buildTop(top: HTMLElement) {
    h('div', '', 'CLUB <b>FREEZE</b><small>STAGE 3</small>', top).id = 'logo';
    this.leadChip = h('div', 'chip', 'MASTER <b>—</b>', top);
    this.recBtn = h('button', 'tbtn', '● REC', top); this.recBtn.id = 'rec'; this.recBtn.title = 'record the master. it downloads when you stop';
    this.recT = h('div', 'chip', '<b>0:00</b>', top); this.recT.style.display = 'none';
    this.recBtn.onclick = () => this.toggleRec();
    const q = h('button', 'tbtn on', 'QUANT', top); q.title = 'cues, loops, jumps and pads land on the beat';
    q.onclick = () => { const on = !q.classList.contains('on'); q.classList.toggle('on', on); for (const d of this.E.decks) d.quantize = on; };
    const xc = h('button', 'tbtn', 'XF: SMOOTH', top); xc.title = 'crossfader curve: smooth for blends, cut for scratching';
    xc.onclick = () => { this.E.xcurve = this.E.xcurve === 'smooth' ? 'cut' : 'smooth'; xc.textContent = 'XF: ' + this.E.xcurve.toUpperCase(); this.E.applyX(); };
    const mv = h('div', 'chip', 'VOL', top); mv.style.display = 'flex'; mv.style.alignItems = 'center'; mv.style.gap = '6px';
    const ms = new Slider(mv, false, 70, 0.9, 0.9); ms.el.style.height = '18px'; ms.onChange = v => { this.E.master.volume.gain.setTargetAtTime(v * v * 1.1, this.E.ctx.currentTime, 0.02); };
    this.clock = h('div', 'chip', '', top); this.clock.id = 'clock';
    const help = h('button', 'tbtn', '?', top); help.title = 'every key'; help.onclick = () => document.getElementById('help')!.classList.toggle('show');
    const leave = h('button', 'tbtn', 'LEAVE', top); leave.title = 'back to the fridge page';
    leave.onclick = () => { if (window.parent !== window) window.parent.postMessage({ club: 'exit' }, '*'); else location.href = '../'; };
  }
  private async toggleRec() {
    const R = this.E.rec;
    if (!R.supported) { toast('this browser can\'t record the master'); return; }
    if (!R.on) { R.start(); this.recBtn.classList.add('on'); this.recBtn.textContent = '■ STOP'; this.recT.style.display = ''; return; }
    const blob = await R.stop(); this.recBtn.classList.remove('on'); this.recBtn.textContent = '● REC'; this.recT.style.display = 'none';
    if (!blob) return;
    const ext = /mp4/.test(blob.type) ? 'm4a' : /ogg/.test(blob.type) ? 'ogg' : 'webm';
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    const d = new Date(); a.download = `club-freeze-set-${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}-${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}.${ext}`;
    document.body.appendChild(a); a.click(); a.remove(); toast('your set is downloading');
  }

  /* ---------------------------------------------------- a deck */
  private buildDeck(i: number, parent: HTMLElement | null, waves: HTMLElement): DeckUI {
    const E = this.E, d = E.decks[i], id = d.id, col = COL[id];
    // waveform + overview
    const wb = h('div', 'wave ' + id, '', waves); const wc = h('canvas', '', '', wb); h('div', 'tag', 'DECK ' + id, wb); const ld = h('div', 'loading', '', wb);
    const ob = h('div', 'ov ' + id, ''); const oc = h('canvas', '', '', ob);
    const wave = new WaveView(wc, d, col), ov = new Overview(oc, d, col);
    wc.addEventListener('wheel', e => { e.preventDefault(); wave.zoom = Math.max(2, Math.min(32, wave.zoom * (e.deltaY > 0 ? 1.15 : 0.87))); }, { passive: false });
    wc.title = 'scroll: zoom. double-click a beat: make it the 1 (when the bar numbers are off)';
    wc.addEventListener('dblclick', e => { if (d.setDownbeat(wave.posAtX(e.clientX)) && d.track) { void saveAnalysis(d.track, d.a!); toast(`deck ${d.id}: the 1 moved. the bars count from there now`); } });
    ld.textContent = '';
    // the panel
    const p = h('div', 'deck panel ' + id, '', parent || undefined);
    const info = h('div', 'info', '', p);
    const art = h('div', 'art', '', info); const tt = h('div', 'tt', '', info);
    const title = h('div', 'title', 'empty', tt); const artist = h('div', 'artist', 'load a record from the bag below', tt);
    const read = h('div', 'read', '', info);
    const bpm = h('div', 'bpm', '—', read); const sub = h('div', 'sub', '', read); const key = h('span', '', '', sub); const time = h('div', 'sub', '', read); const live = h('div', 'sub live', '', read);
    time.style.cursor = 'pointer';
    // jog
    const jw = h('div', 'jogwrap', '', p); const jc = h('canvas', 'jog', '', jw); const jog = new Jog(jc, d, col);
    // the controls
    const ctrl = h('div', 'ctrl', '', p);
    const r1 = h('div', 'row', '', ctrl);
    const ui = {} as DeckUI;
    const cue = btn('CUE', 'big cue', r1, () => { E.resume(); d.cueDown(); this.sync(i); }, () => { d.cueUp(); this.sync(i); }, 'paused: set the cue (hold to hear it). playing: back to the cue');
    const play = btn('▶ ❚❚', 'big play', r1, () => { E.resume(); if (d.playing && d.cueHeld) d.holdCue(); else d.toggle(); this.sync(i); });
    const r2 = h('div', 'row', '', ctrl);
    const sync = btn('SYNC', 'sync', r2, () => { if (d.sync) { d.sync = false; } else { const m = E.decks[1 - i]; if (!m.bpm || !d.bpm) { toast('both decks need a record with a beat'); return; } d.sync = true; m.sync = false; E.lead = (1 - i) as 0 | 1; d.syncTo(m); } this.sync(i); }, undefined, 'match the other deck\'s tempo and beat, and keep following it');
    const master = btn('MASTER', 'master', r2, () => { E.lead = i as 0 | 1; for (const x of E.decks) x.sync = x === d ? false : x.sync; this.sync(0); this.sync(1); }, undefined, 'this deck leads: sync and the pads follow it');
    const vinyl = btn('VINYL', 'vinyl on', r2, () => { d.vinyl = !d.vinyl; this.sync(i); }, undefined, 'vinyl: the top of the platter scratches. off: it nudges');
    btn('KEY', 'dis', r2, () => toast('KEY LOCK needs the secure door: the site runs on plain http, where the browser won\'t run the pitch engine. stage 4'), undefined, 'key lock: coming with https');
    const lab = h('div', 'lbl', 'HOT CUES <span style="color:var(--dimmer)">· right-click clears</span>', ctrl);
    lab.style.marginBottom = '-2px';
    const hotRows = [h('div', 'row hot', '', ctrl), h('div', 'row hot', '', ctrl)];
    const hot: HTMLButtonElement[] = [];
    for (let k = 0; k < 8; k++) {
      const b = btn(String(k + 1), '', hotRows[k >> 2], e => { E.resume(); if (e.shiftKey) { d.clearHot(k); this.sync(i); return; } d.hotCue(k); this.sync(i); });
      b.addEventListener('contextmenu', e => { e.preventDefault(); d.clearHot(k); this.sync(i); });
      hot.push(b);
    }
    const r4 = h('div', 'row tight', '', ctrl);
    btn('½', '', r4, () => { d.loopSize(0.5); this.sync(i); });
    const loopBtn = btn('LOOP 4', 'loop', r4, () => { if (d.loop.on) d.exitLoop(); else d.autoLoop(); this.sync(i); }, undefined, 'a loop of this many beats, on the grid. press again to let go');
    btn('×2', '', r4, () => { d.loopSize(2); this.sync(i); });
    btn('◀◀', '', r4, e => d.beatJump(e.shiftKey ? -16 : -4), undefined, 'jump back 4 beats (shift: 16)');
    btn('▶▶', '', r4, e => d.beatJump(e.shiftKey ? 16 : 4), undefined, 'jump ahead 4 beats (shift: 16)');
    const r5 = h('div', 'row tight', '', ctrl);
    for (const [lbl, b] of ROLLS) btn(lbl, 'roll', r5, () => { E.resume(); d.rollOn(b); this.sync(i); }, () => { d.rollOff(); this.sync(i); }, `hold: roll ${lbl} of a beat. the record keeps going underneath`);
    btn('BRAKE', '', r5, () => { d.brake(); this.sync(i); }, undefined, 'the turntable\'s power, off');
    btn('SPIN', '', r5, () => { d.spinback(); this.sync(i); }, undefined, 'spin it back');
    // tempo
    const pc = h('div', 'pitchcol', '', p);
    const range = btn('±8', '', pc, () => { const rs = [0.08, 0.16, 0.5]; d.range = rs[(rs.indexOf(d.range) + 1) % 3]; d.setPitch(d.pitch); this.syncTempo(i); this.sync(i); }, undefined, 'the tempo fader\'s range');
    range.style.padding = '4px 6px';
    const tempo = new Slider(pc, true, 196, 0.5, 0.5, { detents: [0.5], ticks: [0, 0.25, 0.5, 0.75, 1] });
    tempo.onChange = v => { d.sync = false; d.setPitch((0.5 - v) * 2 * d.range); this.sync(i); };          // up is slower, like a turntable
    const pval = h('div', 'pval', '0.00%', pc);
    time.onclick = () => { ui.elapsed = !ui.elapsed; };
    Object.assign(ui, { deck: d, wave, ov, jog, waveBox: wb, title, artist, art, bpm, sub, key, time, live, play, cue, sync, master, vinyl, hot, loopBtn, loopLbl: loopBtn, range, pval, tempo, elapsed: false, loadingFor: null });
    // drop a row from the bag on the deck
    for (const el of [p, wb]) {
      el.addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('text/club-track')) { e.preventDefault(); el.style.outline = `2px solid ${col}`; } });
      el.addEventListener('dragleave', () => { el.style.outline = ''; });
      el.addEventListener('drop', e => { el.style.outline = ''; const k = e.dataTransfer?.getData('text/club-track'); if (k) { e.preventDefault(); e.stopPropagation(); window.dispatchEvent(new CustomEvent('club-load', { detail: { key: k, deck: i, force: e.shiftKey } })); } });
    }
    return ui;
  }
  syncTempo(i: number) { const d = this.E.decks[i], u = this.ui[i]; u.tempo.set(0.5 - d.pitch / (2 * d.range), true); }

  /* ---------------------------------------------------- the mixer */
  private buildMixer(m: HTMLElement) {
    const E = this.E;
    const strips: HTMLElement[] = [];
    for (let i = 0; i < 2; i++) {
      const ch = E.ch[i], id = i ? 'B' : 'A', col = COL[id as 'A' | 'B'];
      const s = h('div', 'strip ' + id, ''); strips.push(s);
      const knob = (label: string, val: number, def: number, bip: boolean, set: (v: number) => void, band?: 'lo' | 'mid' | 'hi', title = '') => {
        const w = h('div', 'knobwrap', '', s); const k = new Knob(w, val, def, { bipolar: bip, color: col, title }); k.onChange = set;
        const l = h('div', 'lbl', label, w);
        if (band) { l.title = 'click to kill'; l.onclick = () => { ch.kill[band] = !ch.kill[band]; ch.apply(E.ctx.currentTime); l.classList.toggle('kill', ch.kill[band]); }; this.knobs.push({ k, ch, band, lbl: l }); }
        return k;
      };
      this.trims.push(knob('TRIM', 0.5, 0.5, true, v => { ch.trimDb = (v - 0.5) * 24; ch.apply(E.ctx.currentTime); }, undefined, 'input gain. loading a record sets it so every record hits the same loudness'));
      const kh = knob('HI', 0.5, 0.5, true, v => { ch.eq.hi = v; ch.apply(E.ctx.currentTime); }, 'hi');
      const km = knob('MID', 0.5, 0.5, true, v => { ch.eq.mid = v; ch.apply(E.ctx.currentTime); }, 'mid');
      const kl = knob('LOW', 0.5, 0.5, true, v => { ch.eq.lo = v; ch.apply(E.ctx.currentTime); }, 'lo');
      const kf = knob('FILTER', 0.5, 0.5, true, v => { ch.filter = v; ch.apply(E.ctx.currentTime); }, undefined, 'left: low-pass. right: high-pass');
      this.ctl.eq.push({ hi: kh, mid: km, lo: kl, filter: kf });
      const fad = h('div', 'fad', '', s); h('div', 'chname ' + id, id, fad);
      const f = new Slider(fad, true, 120, ch.level, 0.8, { ticks: [0, 0.25, 0.5, 0.75, 1] }); f.onChange = v => { ch.level = v; ch.apply(E.ctx.currentTime); }; this.ctl.fader.push(f);
      const met = h('div', 'meter met', '<i></i>', s); this.meters.push(met.firstChild as HTMLElement);
    }
    m.appendChild(strips[0]);
    const c = h('div', 'mcenter', '', m); h('div', 'lbl', 'OUT', c); const mm = h('div', 'meter', '<i></i>', c); this.meters.push(mm.firstChild as HTMLElement);
    m.appendChild(strips[1]);
    // crossfader
    const xr = h('div', '', '', m); xr.id = 'xrow';
    h('div', 'chname A', 'A', xr); const xf = new Slider(xr, false, 250, 0.5, 0.5, { detents: [0.5], ticks: [0, 0.5, 1] }); h('div', 'chname B', 'B', xr);
    xf.onChange = v => { E.xfader = v; E.applyX(); }; this.xf = xf;
    // fx + freeze
    const fr = h('div', '', '', m); fr.id = 'fxrow';
    const box = h('div', '', '', fr); box.id = 'fxbox';
    const tr = h('div', 'row', '', box);
    for (const k of FX_KINDS) this.fxBtns.push(btn(k, k === 'ECHO' ? 'on' : '', tr, () => { E.master.fx.setKind(k as FxKind); this.syncFx(); }));
    const br = h('div', 'row', '', box);
    for (const [lbl, b] of [['¼', 0.25], ['½', 0.5], ['¾', 0.75], ['1', 1], ['2', 2], ['4', 4]] as [string, number][]) this.beatBtns.push(btn(lbl, b === 0.75 ? 'on' : '', br, () => { E.master.fx.beats = b; E.master.fx.apply(); this.syncFx(); }, undefined, `${lbl} beat`));
    const amt = new Knob(br, 0.5, 0.5, { small: true, title: 'how much' }); amt.onChange = v => { E.master.fx.amount = v; E.master.fx.apply(); };
    this.fxOn = btn('ON', '', br, () => { E.resume(); E.master.fx.on = !E.master.fx.on; E.master.fx.apply(); this.syncFx(); }, undefined, 'beat fx on the master. echo and reverb tails keep ringing when you switch off');
    this.freezeBtn = h('button', '', 'FREEZE<small>HOLD · SPACE</small>', fr); this.freezeBtn.id = 'freeze';
    this.freezeBtn.title = 'hold: everything locks on its last sliver and goes cold. let go on the 1';
    press(this.freezeBtn, e => this.freeze(true, e?.timeStamp), e => this.freeze(false, e?.timeStamp));
  }
  syncFx() {
    const fx = this.E.master.fx;
    this.fxBtns.forEach((b, i) => b.classList.toggle('on', FX_KINDS[i] === fx.kind));
    this.beatBtns.forEach((b, i) => b.classList.toggle('on', [0.25, 0.5, 0.75, 1, 2, 4][i] === fx.beats));
    this.fxOn.classList.toggle('on', fx.on);
  }
  /** ts: the event's timeStamp, so judging can see past a slow frame */
  freeze(down: boolean, ts?: number) {
    if (down === this.freezeHeld) return;
    this.freezeHeld = down; this.E.resume();
    if (down) { this.E.freezeDown(); this.freezeBtn.classList.add('on'); this.onFreeze?.(true, 0, ts); }
    else { this.beforeRelease?.(ts); const held = this.E.freezeUp(); this.freezeBtn.classList.remove('on'); this.onFreeze?.(false, held, ts); }
  }

  /* ---------------------------------------------------- loading a record */
  async load(i: number, t: Track, force = false) {
    const d = this.E.decks[i], u = this.ui[i];
    if (d.playing && !force && this.audible(i)) { toast(`deck ${d.id} is live on the floor. stop it first, or shift-click to swap it anyway`); return; }
    this.E.resume();
    u.loadingFor = t.id; u.waveBox.classList.add('busy'); const ld = u.waveBox.querySelector('.loading')!;
    ld.textContent = 'pulling it out of the sleeve…';
    try {
      const { buf, a } = await loadTrack(this.E.ctx, t, (stage, f) => { if (u.loadingFor === t.id) ld.textContent = `${stage}… ${Math.round(f * 100)}%`; });
      if (u.loadingFor !== t.id) return;
      d.load(t, buf, a);
      this.E.ch[i].trimDb = Math.max(-12, Math.min(12, a.gainDb || 0)); this.E.ch[i].apply(this.E.ctx.currentTime); this.trims[i].set(0.5 + this.E.ch[i].trimDb / 24, true);
      u.title.textContent = t.title; u.artist.textContent = t.artist || '—';
      u.art.style.backgroundImage = t.art ? `url("${t.art}")` : '';
      this.syncTempo(i); this.sync(i); this.onLoaded?.(i, t);
      if (a.variable) toast(`${t.title}: played live, the tempo moves. the grid is a best guess, sync will drift`, 4200);
    } catch (e) { console.error(e); toast(`couldn't play that one (${String(e).slice(0, 80)})`); }
    finally { if (u.loadingFor === t.id) { u.loadingFor = null; u.waveBox.classList.remove('busy'); } }
  }
  audible(i: number) { const ch = this.E.ch[i]; const x = i === 0 ? 1 - this.E.xfader : this.E.xfader; return ch.level > 0.05 && (this.E.xcurve === 'cut' ? x > 0.01 : x > 0.04); }

  /* ---------------------------------------------------- the buttons' lights */
  sync(i: number) {
    const d = this.E.decks[i], u = this.ui[i];
    u.play.classList.toggle('on', d.playing); u.cue.classList.toggle('on', !d.playing && !!d.buf && Math.abs(d.posAt(d.ctx.currentTime) - d.cue) < 0.02);
    u.sync.classList.toggle('on', d.sync); u.master.classList.toggle('on', this.E.leader() === d); u.vinyl.classList.toggle('on', d.vinyl);
    u.hot.forEach((b, k) => { b.classList.toggle('set', d.hot[k] != null); b.style.background = d.hot[k] != null ? ['#ff5c8a', '#ffb340', '#ffe14a', '#5dff9d', '#4fd1ff', '#7f6bff', '#d66bff', '#ff8a5c'][k] : ''; });
    u.loopBtn.classList.toggle('on', d.loop.on && !d.slipping);
    const lb = d.loop.beats; u.loopBtn.textContent = 'LOOP ' + (lb >= 1 ? lb : '1/' + Math.round(1 / lb));
    u.range.textContent = '±' + Math.round(d.range * 100);
  }
  private camOk(a: string, b: string) {
    if (!a || !b) return false; const na = parseInt(a), nb = parseInt(b), la = a.slice(-1), lb = b.slice(-1);
    return (na === nb) || (la === lb && (Math.abs(na - nb) === 1 || Math.abs(na - nb) === 11));
  }

  /* ---------------------------------------------------- every frame */
  tick() {
    const E = this.E; this.frame++;
    const lead = E.leader();
    // SYNC follows the leader's tempo
    for (const d of E.decks) if (d.sync && lead && lead !== d && d.bpm) d.matchRate(lead);
    for (let i = 0; i < 2; i++) { const u = this.ui[i]; u.wave.draw(); u.ov.draw(); u.jog.frame(); }
    // meters
    const lv = [E.ch[0].levelDb(), E.ch[1].levelDb()];
    const md = this.mbuf && this.mbuf.length === E.master.meter.fftSize ? this.mbuf : (this.mbuf = new Float32Array(E.master.meter.fftSize)); E.master.meter.getFloatTimeDomainData(md as Float32Array<ArrayBuffer>); let mp = 0; for (const v of md) mp = Math.max(mp, Math.abs(v));
    lv.push(20 * Math.log10(mp + 1e-6));
    this.meters.forEach((m, k) => { const f = Math.max(0, Math.min(1, (lv[k] + 48) / 48)); m.style.height = (f * 100).toFixed(1) + '%'; });
    if (this.frame % 4) return;
    // readouts, four times slower
    for (let i = 0; i < 2; i++) {
      const d = E.decks[i], u = this.ui[i], a = d.a;
      if (!a) { u.bpm.textContent = '—'; u.time.textContent = ''; continue; }
      u.bpm.textContent = d.bpm ? d.effBpm.toFixed(1) : '—';
      const pct = (d.rate - 1) * 100; u.pval.textContent = (pct >= 0 ? '+' : '') + pct.toFixed(2) + '%';
      const other = E.decks[1 - i].a;
      u.key.innerHTML = `<b style="color:${other && this.camOk(a.camelot, other.camelot) ? 'var(--go)' : 'inherit'}">${a.camelot}</b> ${a.key}` + (d.bpm ? ` · ${d.bpm.toFixed(2)}` : '');
      const p = d.heard; u.time.innerHTML = u.elapsed ? fmtTime(p) : '-' + fmtTime(d.duration - p);
      u.live.textContent = a.variable ? 'LIVE · THE GRID WANDERS' : (d.slipping ? 'SLIP' : '');
    }
    if (this.frame % 8 === 0) {
      for (let i = 0; i < 2; i++) this.sync(i);
      this.leadChip.innerHTML = lead ? `MASTER <b style="color:${COL[lead.id]}">${lead.id} · ${lead.effBpm.toFixed(1)}</b>` : 'MASTER <b>—</b>';
      const n = new Date(); this.clock.innerHTML = `<b>${n.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</b>`;
      if (E.rec.on) this.recT.innerHTML = '<b>' + fmtTime((performance.now() - E.rec.started) / 1000, false) + '</b>';
    }
  }
}
