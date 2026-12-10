/* ============================================================
   THE BARTENDER ON THE DECKS: the autopilot.
   what she does, every record:
   - picks the next one: a key that fits (Camelot), a tempo she can
     blend into (half and double time count), something nobody has
     heard yet tonight, leaning a little faster as the night goes
   - loads it early so it's read before she needs it
   - finds where the playing record starts to leave (its outro, or
     32 bars from the end on a phrase line) and lands the new record's
     first downbeat right on that phrase
   - blends: brings it in with no bass, opens the highs, swaps the
     bass on the downbeat halfway through, sweeps the old one out
     through a high-pass, stops it, then eases the new record back to
     its own tempo so nothing plays pitched forever
   - records that don't line up (tempos too far apart, played live,
     keys that clash) get an echo-out cut or a spinback on the phrase
   you see her hands: the faders and knobs move on screen.
============================================================ */
import type { Engine } from '../audio/engine';
import type { Deck, Track } from '../audio/deck';
import type { Booth } from '../ui/booth';
import type { Bag } from '../ui/browser';

type Style = 'blend' | 'filter' | 'echo' | 'spin';
interface Plan { out: number; inn: number; track: Track; start: number; len: number; style: Style; why: string; state: 'load' | 'cue' | 'run'; fxDone?: boolean; ride?: { from: number; to: number; b0: number; b1: number; on?: boolean } }
type Meta = { bpm?: number; camelot?: string; variable?: boolean; confidence?: number };
const meta = (t: Track | null | undefined): Meta | null => (t ? (t.analysis || t.meta || t.hint || null) as Meta | null : null);
function camScore(a?: string, b?: string) {
  if (!a || !b) return 0.3;
  const na = parseInt(a), nb = parseInt(b), la = a.slice(-1), lb = b.slice(-1), dn = Math.min(Math.abs(na - nb), 12 - Math.abs(na - nb));
  if (na === nb) return la === lb ? 1 : 0.85;                // same key, or its relative major/minor
  if (la === lb && dn === 1) return 0.8; if (la === lb && dn === 2) return 0.3; return 0;
}
const fold = (r: number) => { while (r > 1.5) r /= 2; while (r < 0.75) r *= 2; return r; };
const ease = (x: number) => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);

export class Autopilot {
  on = false; who = 'THE BARTENDER'; status = ''; plan: Plan | null = null;
  private played = new Set<string>(); private glideDeck: Deck | null = null; private busy = false; private lastKey = '';
  onChange?: (on: boolean) => void;

  constructor(private E: Engine, private booth: Booth, private bag: Bag) {}

  setOn(v: boolean) {
    if (v === this.on) return; this.on = v; this.plan = null; this.glideDeck = null;
    if (v) { this.E.xfader = 0.5; this.E.applyX(); this.booth.xf.set(0.5, true); }
    this.status = v ? `${this.who} is on the decks` : ''; this.onChange?.(v);
  }

  /** what's playing for the room: the louder of the playing decks */
  private outgoing(): number {
    const E = this.E, g = [0, 1].map(i => (E.decks[i].playing ? E.ch[i].level * E.ch[i].xf.gain.value : -1));
    return g[0] < 0 && g[1] < 0 ? -1 : g[0] >= g[1] ? 0 : 1;
  }
  private allTracks(): Track[] { return this.bag.crates.flatMap(c => c.tracks); }

  /** the next record: key, tempo, freshness, and a small lean upward in tempo as the night goes on */
  private pick(cur: Track | null, curBpm: number): { t: Track; why: string } | null {
    const curM = meta(cur), onDecks = new Set(this.E.decks.map(d => d.track?.id));
    let best: { t: Track; s: number; why: string } | null = null;
    for (const t of this.allTracks()) {
      if (onDecks.has(t.id)) continue;
      const m = meta(t); if (!m?.bpm) continue;
      let s = 0; const why: string[] = [];
      if (curBpm) {
        const d = Math.abs(fold(m.bpm / curBpm) - 1);
        s += d <= 0.02 ? 3 : d <= 0.06 ? 2.2 : d <= 0.1 ? 0.7 : -1.5;
        if (fold(m.bpm / curBpm) >= 0.995 && d <= 0.06) { s += 0.5; why.push('tempo up'); }
        const k = camScore(curM?.camelot, m.camelot); s += k * 2.5; if (k >= 0.8) why.push(curM?.camelot === m.camelot ? 'same key' : `${curM?.camelot}→${m.camelot}`);
      }
      s += this.played.has(t.id) ? -5 : 1;
      if (m.variable) s -= 1.5;
      if (cur && t.crate === cur.crate) s += 0.4;
      if (t.crate === this.bag.cur) s += 0.6;
      s += Math.random() * 0.7;
      if (!best || s > best.s) best = { t, s, why: why.join(' · ') };
    }
    return best ? { t: best.t, why: best.why } : null;
  }

  /** where the playing record starts to leave: its outro, else 32 bars from the end, on an 8-bar line */
  private exitBar(O: Deck) {
    const a = O.a!, total = Math.floor((O.duration - O.first) / (4 * O.beat)), nowBar = O.beatAt(O.posAt(this.E.ctx.currentTime)) / 4;
    const outro = [...(a.phrases || [])].reverse().find(p => p.kind === 'outro' && p.bar < total - 6);
    let bar = outro ? outro.bar : Math.floor(Math.max(8, total - 32) / 8) * 8;
    if (bar < nowBar + 3) bar = Math.ceil((nowBar + 3) / 8) * 8;              // too late for that one: the next phrase
    if (bar > total - 4) bar = Math.max(Math.ceil(nowBar + 1), total - 4);
    return { bar, room: total - bar };
  }

  private setCh(i: number, k: { level?: number; lo?: number; mid?: number; hi?: number; filter?: number }) {
    const ch = this.E.ch[i], ui = this.booth.ctl; let ch2 = false;
    const near = (a: number, b: number) => Math.abs(a - b) < 0.003;
    if (k.level !== undefined && !near(ch.level, k.level)) { ch.level = k.level; ui.fader[i]?.set(k.level, true); ch2 = true; }
    for (const b of ['lo', 'mid', 'hi'] as const) { const v = k[b]; if (v !== undefined && (!near(ch.eq[b], v) || ch.kill[b])) { ch.eq[b] = v; ch.kill[b] = false; ui.eq[i]?.[b].set(v, true); ch2 = true; } }
    if (k.filter !== undefined && !near(ch.filter, k.filter)) { ch.filter = k.filter; ui.eq[i]?.filter.set(k.filter, true); ch2 = true; }
    if (ch2) ch.apply(this.E.ctx.currentTime);
  }
  private flat(i: number, level = 0) { this.setCh(i, { level, lo: 0.5, mid: 0.5, hi: 0.5, filter: 0.5 }); }

  update(dt: number) {
    if (!this.on) return;
    const E = this.E, now = E.ctx.currentTime, P = this.plan;
    // the record she just brought in eases back to its own tempo (unless she's riding it toward the next one)
    const g = this.glideDeck;
    if (g && g.playing && (!P || (P.state !== 'run' && !(P.ride && P.state === 'cue' && E.decks[P.out].beatAt(E.decks[P.out].posAt(now)) >= P.ride.b0)))) { const p = g.pitch; if (Math.abs(p) > 0.0006) { g.setPitch(p - Math.sign(p) * Math.min(Math.abs(p), 0.0012 * dt)); this.booth.syncTempo(E.decks.indexOf(g)); } else this.glideDeck = null; }
    if (P) { if (P.state !== 'load') this.run(P, now); return; }
    const o = this.outgoing();
    // nothing on: she starts the night
    if (o < 0) {
      if (this.busy) return;
      const first = this.pick(null, 0); if (!first) { this.status = `${this.who} has nothing to play`; return; }
      this.busy = true; this.status = `${this.who} is pulling ${first.t.title}`;
      void this.booth.load(0, first.t, true).then(() => {
        const A = E.decks[0]; if (!A.buf) return; A.sync = false; this.flat(0, 0.8); this.flat(1, 0); A.jumpTo(Math.max(0, A.first)); A.play();
        this.played.add(first.t.id); E.lead = 0;
      }).finally(() => { this.busy = false; });
      return;
    }
    const O = E.decks[o], inn = 1 - o;
    if (O.track) this.played.add(O.track.id);
    if (this.busy || !O.a || !O.bpm) return;
    const pk = this.pick(O.track, O.effBpm); if (!pk) { this.status = `${this.who} is out of records`; return; }
    this.busy = true;
    this.plan = { out: o, inn, track: pk.t, start: 0, len: 16, style: 'blend', why: pk.why, state: 'load' };
    this.status = `${this.who} is pulling ${pk.t.title}`;
    this.flat(inn, 0);
    void this.booth.load(inn, pk.t, true).then(() => this.finishPlan()).catch(() => { this.plan = null; }).finally(() => { this.busy = false; });
  }

  private run(P: Plan, now: number) {
    const E = this.E, O = E.decks[P.out], N = E.decks[P.inn];
    if (N.track?.id !== P.track.id || !N.buf) { this.plan = null; return; }                 // somebody else loaded that deck
    const label = P.style === 'blend' ? 'BLEND' : P.style === 'filter' ? 'FILTER BLEND' : P.style === 'echo' ? 'ECHO OUT' : 'SPINBACK';
    if (P.state === 'cue') {
      // the old record ran out early (or somebody stopped it): bring the new one in now
      if (!O.playing && P.style !== 'spin') { this.setCh(P.inn, { level: 0.8, lo: 0.5, mid: 0.5, hi: 0.5, filter: 0.5 }); N.sync = false; N.play(); this.finish(O, N); return; }
      const b = O.beatAt(O.posAt(now)), barsTo = (P.start - b) / 4;
      this.status = `${this.who} · NEXT: ${P.track.title}${P.why ? ` (${P.why})` : ''} · ${label} IN ${Math.max(0, Math.ceil(barsTo))} BAR${Math.ceil(barsTo) === 1 ? '' : 'S'}`;
      const tStart = now + (O.posOfBeat(P.start) - O.posAt(now)) / O.rate;
      if (P.ride && b >= P.ride.b0) { const R = P.ride; if (!R.on) { R.on = true; R.from = O.pitch; } const k = Math.min(1, (b - R.b0) / Math.max(1, R.b1 - R.b0)); if (this.glideDeck === O) this.glideDeck = null; O.range = Math.max(O.range, 0.16); O.setPitch(R.from + (R.to - R.from) * ease(k)); this.booth.syncTempo(P.out); }
      if (P.style === 'echo' && !P.fxDone && b >= P.start - 1) { P.fxDone = true; const fx = E.master.fx; fx.setKind('ECHO'); fx.beats = 0.75; fx.amount = 0.62; fx.on = true; fx.apply(); this.booth.syncFx(); }
      if (P.style === 'spin' && !P.fxDone && b >= P.start - 1.25) { P.fxDone = true; O.spinback(); }
      if (tStart - now < 0.05 || (P.style === 'spin' && P.fxDone && !O.playing)) {
        E.lead = P.out as 0 | 1;
        const blend = P.style === 'blend' || P.style === 'filter';
        N.sync = blend; O.sync = false; if (blend) N.matchRate(O);
        if (blend) this.setCh(P.inn, { level: 0, lo: 0, mid: 0.36, hi: 0.32, filter: 0.5 }); else this.setCh(P.inn, { level: 0.8, lo: 0.5, mid: 0.5, hi: 0.5, filter: 0.5 });
        const at = Math.max(now + 0.004, tStart);
        // echo out: the old fader drops and the echo send shuts on the exact downbeat, on the audio clock, so only the old record rings
        if (P.style === 'echo') {
          const ch = E.ch[P.out]; ch.level = 0; ch.apply(at); this.booth.ctl.fader[P.out]?.set(0, true);
          if (E.master.fx.on) { E.master.fx.offAt(at); this.booth.syncFx(); }
        }
        N.play(at); P.state = 'run';
      }
      return;
    }
    // running: count bars on whichever record is still going
    const ref = O.playing ? O : N, x = ref === O ? (O.beatAt(O.posAt(now)) - P.start) / 4 : (N.beatAt(N.posAt(now)) - N.beatAt(Math.max(0, N.first))) / 4;
    if (P.style === 'echo' || P.style === 'spin') {
      this.status = `${this.who} · ${label}`;
      if (x >= 0) this.setCh(P.out, { level: 0 });
      // the echo is a send: shut it on the downbeat so only the old record rings out over the new one
      if (P.style === 'echo' && x >= 0 && E.master.fx.on) { E.master.fx.on = false; E.master.fx.apply(); this.booth.syncFx(); }
      if (x >= 1) this.finish(O, N);
      return;
    }
    const L = P.len, half = Math.round(L / 2), swapped = x >= half;
    this.status = `${this.who} · ${label} · BAR ${Math.max(1, Math.min(L, Math.floor(x) + 1))}/${L}${swapped ? '' : ' · BASS SWAP ON ' + (half + 1)}`;
    // the new record: fader up over the first quarter, highs and mids open by the middle, the bass lands on the swap
    this.setCh(P.inn, { level: 0.8 * ease(x / Math.max(2, L / 4)), hi: 0.32 + 0.18 * ease(x / half), mid: 0.36 + 0.14 * ease(x / half), lo: swapped ? 0.5 : 0 });
    // the old one: bass out on the swap, then a high-pass and the fader take it away
    const outX = (x - half) / (L - half);
    this.setCh(P.out, { lo: swapped ? 0 : 0.5, hi: 0.5 - 0.08 * ease(x / half), level: swapped ? 0.8 * (1 - ease(outX)) : 0.8, filter: 0.5 + (P.style === 'filter' ? 0.4 : 0.32) * ease(outX * 1.15) });
    if (x >= L || !O.playing) this.finish(O, N);
  }

  /** the new record is read: decide how it goes in, and where */
  private finishPlan() {
    const P = this.plan; if (!P) return;
    const E = this.E, O = E.decks[P.out], N = E.decks[P.inn];
    if (!N.buf || !O.a) { this.plan = null; return; }
    const oa = O.a, na = N.a, ex = this.exitBar(O);
    const reliable = (d: Deck) => !!d.a && !d.a.variable && d.a.confidence >= 0.3 && !!d.bpm;
    const gap = Math.abs(fold(N.bpm / O.bpm) - 1);                     // native to native: she brings both home anyway
    const tempoOk = reliable(O) && reliable(N) && gap <= 0.16;
    const k = camScore(oa.camelot, na?.camelot);
    const introBars = (() => { const ph = na?.phrases || []; const nxt = ph.find(p => p.bar > 0 && p.kind !== 'intro'); return nxt ? nxt.bar : 16; })();
    // a gap past 6% needs a tempo ride, and a ride needs at least 12 bars of road before the blend.
    // planned too late for that (autopilot switched on near the end of a record): she cuts it instead of a pitch-up anyone could hear
    const nowB0 = O.beatAt(O.posAt(E.ctx.currentTime)), road = ex.bar * 4 - nowB0 - 4;
    const canBlend = tempoOk && (gap <= 0.06 || road >= 48);
    let style: Style, len = 16;
    if (canBlend) { style = k === 0 ? 'filter' : 'blend'; len = Math.max(8, Math.min(k === 0 ? 8 : 16, ex.room, introBars >= 8 ? introBars : 8)); len = len >= 16 ? 16 : 8; }
    else style = O.effBpm < 110 && Math.random() < 0.4 ? 'spin' : 'echo';
    if (tempoOk && !canBlend) P.why = (P.why ? P.why + ' · ' : '') + 'no road to ride';
    // the new record starts on its first downbeat, cued, synced for blends
    N.sync = false; N.stop(); N.jumpTo(Math.max(0, N.first)); N.cue = Math.max(0, N.first);
    P.start = ex.bar * 4; P.len = style === 'echo' || style === 'spin' ? 1 : len; P.style = style; P.state = 'cue';
    // 6 to 16% apart: she rides the old record's tempo halfway to the new one over the 32 bars before the blend (12 at the least)
    if (canBlend && gap > 0.06) {
      const ratio = fold(N.bpm / O.bpm), mid = O.bpm * (1 + (ratio - 1) / 2);
      P.ride = { from: O.pitch, to: mid / O.bpm - 1, b0: Math.max(nowB0 + 4, P.start - 128), b1: P.start };
      P.why = (P.why ? P.why + ' · ' : '') + 'riding the tempo';
    }
    // a blend needs the room: if the exit comes too soon for the full length, shorten it
    if ((P.style === 'blend' || P.style === 'filter') && ex.room < P.len) P.len = Math.max(4, Math.floor(ex.room / 4) * 4);
  }

  private finish(O: Deck, N: Deck) {
    const E = this.E, oi = E.decks.indexOf(O), ni = E.decks.indexOf(N);
    O.stop(); O.sync = false; N.sync = false; E.lead = ni as 0 | 1;
    this.flat(oi, 0); this.setCh(ni, { level: 0.8, lo: 0.5, mid: 0.5, hi: 0.5, filter: 0.5 });
    if (E.master.fx.on && this.plan?.style === 'echo') { E.master.fx.on = false; E.master.fx.apply(); this.booth.syncFx(); }
    if (N.track) this.played.add(N.track.id);
    this.glideDeck = Math.abs(N.pitch) > 0.004 ? N : null;
    this.plan = null; this.status = `${this.who} is on the decks`;
    this.booth.sync(0); this.booth.sync(1);
  }
}
