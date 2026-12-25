/* ============================================================
   THE FIGHT: Punch-Out on the beat, with the record as the clock.
   bar one, they swing: every punch is wound up early and lands ON a
   beat. press the arrow it shows on that beat to slip it (← → or ↓
   for hooks). bar two, it's your turn: punch on the eighths (↑, J or
   K). on the beat is a crit. off it is a slap.
   each crowd type fights its own rhythm:
     the puffer: slow and heavy, the 1 and the 3
     the hoodie: little jabs on the sixteenths
     the fur hat: only the offbeats
     the earmuffs: can't hear the music. no pattern at all
   at a quarter health: FINISH. hold FREEZE into the next phrase,
   let go on its 1, freeze-frame knockout.
   damage shows: bruises, a nosebleed, a burst vessel in the eye, a
   black eye that swells shut. yours shows too, on your screen.
   get knocked out and you're on the curb.
============================================================ */
import type { Engine } from '../audio/engine';
import type { Deck } from '../audio/deck';
import type { Dancer } from './crowd';
import { santaHat2D } from './xmas';

export type Style = 'puffer' | 'hoodie' | 'furhat' | 'earmuffs';
type Side = 'L' | 'R' | 'D';
interface Attack { beat: number; side: Side; wind: number; done: boolean; dodged: boolean }
export interface FightStage {
  fightOn(canvas: HTMLCanvasElement, d: Dancer): void; fightOff(d: Dancer, ko: boolean): void; fighterDirty(): void;
  lean(dir: number, duck: boolean): void; hitShake(k: number): void; burst(kind: 'perfect' | 'great' | 'good' | 'drop' | 'bad', strobe?: boolean): void;
  crowd: { react(k: 'cheer' | 'boo' | 'hands' | 'jump', share: number, beats: number): void };
}
interface Face { bruise: number; nose: number; vesselL: number; vesselR: number; blackeye: number; lip: number }
const STYLE_OF = ['puffer', 'hoodie', 'earmuffs', 'furhat'] as Style[];
const DMG: Record<Style, number> = { puffer: 15, hoodie: 6, furhat: 8, earmuffs: 9 };
const HP: Record<Style, number> = { puffer: 130, hoodie: 85, furhat: 100, earmuffs: 95 };
const W = 256, H = 512;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const css = (c: { r: number; g: number; b: number }, k = 1) => `rgb(${Math.round(255 * Math.min(1, c.r * k))},${Math.round(255 * Math.min(1, c.g * k))},${Math.round(255 * Math.min(1, c.b * k))})`;

export class Fight {
  active = false; state: 'walk' | 'fight' | 'ko' | 'lost' | 'won' = 'walk';
  opp: { d: Dancer; style: Style; hp: number; max: number; face: Face } | null = null;
  you = { hp: 100, face: { bruise: 0, nose: 0, vesselL: 0, vesselR: 0, blackeye: 0, lip: 0 } as Face };
  readonly cv = document.createElement('canvas'); private g: CanvasRenderingContext2D;
  readonly over: HTMLCanvasElement; private og: CanvasRenderingContext2D;
  private attacks: Attack[] = []; private plannedBar = -1; private startBar = 0; private slotsUsed = new Set<number>();
  private pose = 'guard'; private poseT = 0; private lastDraw = ''; private flash = 0; private youFlash = 0; private punchAnim = 0; private punchHand = 0;
  private leanDir = 0; private duckT = 0; private finisher: { beat: number } | null = null; private armed = false; private koFreeze = 0;
  private fdt = 1 / 60; private ownDrops: { x: number; y: number; v: number }[] = []; private texts: { t: string; c: string; life: number; y: number; side: number }[] = []; private counter = false;
  wins = 0;
  onEnd?: (r: 'won' | 'lost', style: Style) => void; pop?: (text: string, sub?: string, tone?: 'ice' | 'go' | 'bad' | 'dim' | 'hot', pts?: number) => void;
  sfx?: (kind: 'hit' | 'crit' | 'whiff' | 'block' | 'ouch' | 'ko') => void;

  constructor(private E: Engine, host: HTMLElement, private deck: () => Deck | null, private courage: () => number) {
    this.cv.width = W; this.cv.height = H; this.g = this.cv.getContext('2d')!;
    this.over = document.createElement('canvas'); this.over.className = 'fightover'; host.appendChild(this.over); this.og = this.over.getContext('2d')!;
    try { const j = JSON.parse(localStorage.getItem('club-face') || 'null'); if (j && Date.now() - j.at < 3600e3) { this.you.face = j.face; this.you.hp = Math.max(40, j.hp); } } catch { /* */ }
  }
  private stage: FightStage | null = null;

  /** the clock: the beat you hear on the record the fight keeps time on */
  private clock: Deck | null = null; private lastBar = NaN; switches = 0;
  private beatNow(lag = 0) {
    const d = this.clock || this.deck(); if (!d || !d.bpm) return NaN;
    const E = this.E; return d.beatAt(d.truePos(E.ctx.currentTime - (E.ctx.outputLatency || 0) - (E.ctx.baseLatency || 0) - lag));
  }
  private spb() { const d = this.clock || this.deck(); return d && d.bpm ? 60 / d.effBpm : 0.5; }
  /** which record to keep time on: the same one while it's still in the room (a blend keeps both records in phase),
      the other one only once the old record stops or fades out. no flapping back and forth mid-blend */
  private pickClock(): Deck | null {
    const c = this.clock, E = this.E;
    if (c && c.playing && c.bpm) { const i = E.decks.indexOf(c); if (E.ch[i].fader.gain.value * E.ch[i].xf.gain.value > 0.06) return c; }
    return this.deck();
  }
  /** the bartender changed records under the fight, and every beat number belongs to the old record. count on the new
      one: the swings in the air are gone, whose bar it is carries over, a finisher re-aims at the new record's next phrase */
  private reclock() {
    const b = this.beatNow(); if (!isFinite(b)) return;
    const bar = Math.floor(b / 4), p = isFinite(this.lastBar) ? (((this.lastBar - this.startBar) % 2) + 2) % 2 : 0;
    this.startBar = this.state === 'walk' ? Math.ceil(b / 4 + 0.6) : bar - p;
    this.attacks = []; this.plannedBar = bar; this.slotsUsed.clear(); this.lastBar = bar;
    if (this.finisher) this.finisher = { beat: this.aim(b) };
  }

  start(stage: FightStage, d: Dancer) {
    if (this.active) return;
    const style = STYLE_OF[d.outfit] || 'hoodie';
    this.stage = stage; this.active = true; this.state = 'walk';
    this.opp = { d, style, hp: HP[style], max: HP[style], face: { bruise: 0, nose: 0, vesselL: 0, vesselR: 0, blackeye: 0, lip: 0 } };
    this.attacks = []; this.plannedBar = -1; this.finisher = null; this.armed = false; this.koFreeze = 0; this.slotsUsed.clear();
    this.clock = this.deck(); this.lastBar = NaN;
    stage.fightOn(this.cv, d); this.draw(true);
    const b = this.beatNow(); this.startBar = isFinite(b) ? Math.ceil(b / 4 + 0.6) : 0;
    const names: Record<Style, string> = { puffer: 'THE PUFFER', hoodie: 'THE HOODIE', furhat: 'THE FUR HAT', earmuffs: 'THE EARMUFFS' };
    const tips: Record<Style, string> = { puffer: 'slow and heavy. the 1 and the 3', hoodie: 'quick hands. sixteenths', furhat: 'swings on the offbeats', earmuffs: 'can\'t hear the music. no pattern' };
    this.pop?.(names[style], tips[style], 'hot');
  }
  get name() { return this.opp ? this.opp.style.toUpperCase() : ''; }

  /* ------------------------------------------------ your hands */
  dodge(side: Side, ts?: number) {
    if (!this.active || this.state !== 'fight') return;
    this.leanDir = side === 'L' ? -1 : side === 'R' ? 1 : 0; this.duckT = side === 'D' ? 0.35 : this.duckT; this.stage?.lean(this.leanDir, side === 'D');
    setTimeout(() => { this.leanDir = 0; this.stage?.lean(0, false); }, 260);
    const lag = ts ? clamp((performance.now() - ts) / 1000, 0, 0.25) : 0, b = this.beatNow(lag), spb = this.spb();
    let best: Attack | null = null, bestErr = 1e9;
    for (const a of this.attacks) { if (a.done) continue; const err = (b - a.beat) * spb; if (err > -0.17 && err < 0.08 && Math.abs(err) < Math.abs(bestErr)) { best = a; bestErr = err; } }
    if (!best) { this.sfx?.('whiff'); return; }
    if (best.side !== side) { this.takeHit(best, 'WRONG WAY'); return; }
    best.done = true; best.dodged = true;
    if (Math.abs(bestErr) <= 0.045) { this.counter = true; this.say('SLIPPED', '#8ae6ff'); } else this.say('DODGED', '#e9f7ff');
    this.sfx?.('whiff');
  }
  punch(ts?: number) {
    if (!this.active || !this.opp) return;
    if (this.state !== 'fight') return;
    const lag = ts ? clamp((performance.now() - ts) / 1000, 0, 0.25) : 0, b = this.beatNow(lag), spb = this.spb(); if (!isFinite(b)) return;
    this.punchHand ^= 1; this.punchAnim = 1;
    const bar = Math.floor(b / 4), mine = (bar - this.startBar) % 2 === 1 || this.isOpening(b);
    if (!mine) { this.say('BLOCKED', '#6f8aa3'); this.sfx?.('block'); return; }
    const slot = Math.round(b * 2), err = (b * 2 - slot) / 2 * spb;
    if (this.slotsUsed.has(slot)) { this.say('TOO MANY', '#6f8aa3'); return; }
    this.slotsUsed.add(slot);
    const ae = Math.abs(err), q = ae <= 0.045 ? 2 : ae <= 0.09 ? 1 : 0.4;
    const crit = q === 2 || this.counter; this.counter = false;
    const dmg = 6 * (crit ? 2 : q) * (1 + this.courage() * 4);
    this.hurtOpp(dmg, crit);
    this.say(crit ? 'CRIT' : q === 1 ? 'HIT' : 'SLAP', crit ? '#ffb340' : q === 1 ? '#e9f7ff' : '#6f8aa3');
    this.sfx?.(crit ? 'crit' : q === 1 ? 'hit' : 'block');
  }
  private isOpening(b: number) { return this.attacks.length > 0 && this.attacks.every(a => a.done || a.beat > b + 1.5) && this.attacks.some(a => a.done && b - a.beat < 1.2 && b - a.beat > 0.2); }

  /** FREEZE: the finisher. the floor routes your freeze here while you're fighting */
  freezeDown() { if (this.finisher && this.state === 'fight') { this.armed = true; for (const a of this.attacks) a.done = true; } }
  release(ts?: number) {
    if (!this.armed || !this.finisher || !this.opp) { this.armed = false; return false; }
    this.armed = false; const lag = ts ? clamp((performance.now() - ts) / 1000, 0, 0.25) : 0;
    const err = (this.beatNow(lag) - this.finisher.beat) * this.spb(), ae = Math.abs(err), ms = Math.round(err * 1000);
    if (ae <= 0.12) {
      const grade = ae <= 0.035 ? 'PERFECT' : ae <= 0.07 ? 'GREAT' : 'GOOD';
      this.koFreeze = grade === 'PERFECT' ? 1.6 : 1.0;
      this.pop?.(`${grade} KNOCKOUT`, `${ms > 0 ? '+' : ''}${ms} ms`, 'ice', grade === 'PERFECT' ? 2500 : grade === 'GREAT' ? 1800 : 1200);
      this.stage?.burst(grade === 'PERFECT' ? 'perfect' : 'great'); this.knockOut();
    } else { this.pop?.('MISSED THE ONE', `${Math.abs(ms)} ms ${err < 0 ? 'early' : 'late'}`, 'bad'); if (this.opp) this.opp.hp = Math.min(this.opp.max * 0.4, this.opp.hp + this.opp.max * 0.1); this.finisher = null; }
    return true;
  }

  /* ------------------------------------------------ damage */
  private hurtOpp(dmg: number, crit: boolean) {
    const o = this.opp!; o.hp -= dmg; this.flash = 1; this.pose = 'hurt'; this.poseT = 0.25;
    const f = 1 - clamp(o.hp / o.max), F = o.face;
    F.bruise = Math.max(F.bruise, clamp((f - 0.15) * 1.6)); if (f > 0.35) F.nose = Math.max(F.nose, clamp((f - 0.35) * 2.2));
    if (crit && Math.random() < 0.5) { if (Math.random() < 0.5) F.vesselL = Math.min(1, F.vesselL + 0.5); else F.vesselR = Math.min(1, F.vesselR + 0.5); }
    if (f > 0.55) F.vesselL = Math.max(F.vesselL, clamp((f - 0.55) * 2.5)); if (f > 0.65) F.blackeye = Math.max(F.blackeye, clamp((f - 0.65) * 3)); if (f > 0.75) F.lip = 1;
    if (o.hp <= 0) { this.pop?.('KNOCKOUT', 'they never saw the 1', 'go', 600); this.stage?.burst('good'); this.knockOut(); }
    else if (o.hp <= o.max * 0.25 && !this.finisher) this.setFinisher();
  }
  private takeHit(a: Attack, why = '') {
    a.done = true; const o = this.opp!; const dmg = DMG[o.style] * (1 + Math.max(0, this.wins) * 0.08);
    this.you.hp -= dmg; this.youFlash = 1; this.stage?.hitShake(o.style === 'puffer' ? 0.09 : 0.05); this.sfx?.('ouch');
    const f = 1 - clamp(this.you.hp / 100), F = this.you.face;
    F.bruise = Math.max(F.bruise, clamp(f * 1.4)); if (f > 0.35) F.nose = Math.max(F.nose, clamp((f - 0.35) * 2.5));
    if (f > 0.5) { if (a.side === 'R') F.vesselL = Math.max(F.vesselL, clamp((f - 0.5) * 3)); else F.vesselR = Math.max(F.vesselR, clamp((f - 0.5) * 3)); }
    if (f > 0.7) F.blackeye = Math.max(F.blackeye, clamp((f - 0.7) * 3.3));
    this.say(why || 'HIT', '#ff5c5c');
    if (this.you.hp <= 0) this.lose();
    this.saveFace();
  }
  /** where the finisher lands: the next phrase line at least a bar away, or a drop before it */
  private aim(b: number) {
    let t = Math.ceil((b / 4 + 1) / 8) * 8 * 4; if (t - b < 4) t += 32;
    const d = this.clock || this.deck(); const drop = d?.a?.phrases?.find(p => p.kind === 'drop' && p.bar * 4 > b + 4 && p.bar * 4 < t); if (drop) t = drop.bar * 4;
    return t;
  }
  private setFinisher() {
    const b = this.beatNow(); if (!isFinite(b)) return;
    this.finisher = { beat: this.aim(b) }; this.pop?.('FINISH THEM', 'hold FREEZE into the next phrase. let go on the 1', 'ice');
  }
  private knockOut() {
    if (!this.opp || this.state === 'ko') return;
    this.state = 'ko'; this.pose = 'ko'; this.poseT = 99; this.finisher = null; this.attacks = []; this.wins++;
    this.sfx?.('ko'); this.stage?.crowd.react('cheer', 1, 4);
    setTimeout(() => this.end('won'), 2600);
  }
  private lose() { if (this.state === 'lost') return; this.state = 'lost'; this.attacks = []; this.pop?.('LIGHTS OUT', 'the bouncer drags you to the curb', 'bad'); setTimeout(() => this.end('lost'), 2200); }
  private end(r: 'won' | 'lost') {
    const o = this.opp; if (!o) return;
    this.stage?.fightOff(o.d, r === 'won'); this.active = false; this.opp = null; this.attacks = []; this.texts = [];
    this.og.clearRect(0, 0, this.over.width, this.over.height);
    if (r === 'won') this.you.hp = Math.min(100, this.you.hp + 15);
    this.saveFace(); this.onEnd?.(r, o.style);
  }
  private saveFace() { try { localStorage.setItem('club-face', JSON.stringify({ face: this.you.face, hp: this.you.hp, at: Date.now() })); } catch { /* */ } }
  private textSide = 1;
  private say(t: string, c: string) { this.textSide = -this.textSide; this.texts.push({ t, c, life: 0.7, y: 0, side: this.textSide }); if (this.texts.length > 3) this.texts.shift(); }

  /* ------------------------------------------------ their plan, a bar at a time */
  private plan(bar: number) {
    const o = this.opp!, rel = bar - this.startBar; if (rel < 0 || rel % 2 === 1 || this.armed || this.finisher) return;      // even bars they swing, odd bars are yours
    const d = this.deck(), sec = (() => { const ph = d?.a?.phrases || []; let k = 'phrase'; for (const p of ph) if (p.bar <= bar) k = p.kind; return k; })();
    if (sec === 'break') { this.pose = 'taunt'; this.poseT = 4 * this.spb(); return; }
    const base = bar * 4, hot = sec === 'drop' ? 2 : sec === 'build' ? 1 : 0;
    let hits: [number, Side][] = [];
    const lr = (): Side => (Math.random() < 0.5 ? 'L' : 'R');
    switch (o.style) {
      case 'puffer': hits = [[0, lr()], [2, Math.random() < 0.3 + hot * 0.2 ? 'D' : lr()]]; if (hot === 2) hits.push([3, lr()]); break;
      case 'hoodie': { const n = 2 + hot; for (let k = 0; k < n; k++) hits.push([k * (hot === 2 ? 0.5 : 0.75), k % 2 ? 'L' : 'R']); if (hot) hits.push([3, 'D']); break; }
      case 'furhat': hits = [[0.5, lr()], [1.5, lr()], [2.5, Math.random() < 0.4 ? 'D' : lr()]]; if (hot === 2) hits.push([3.5, lr()]); break;
      case 'earmuffs': { const n = 2 + Math.floor(Math.random() * (2 + hot)); const used = new Set<number>(); for (let k = 0; k < n; k++) { let p = Math.floor(Math.random() * 14) / 4; while (used.has(p)) p = Math.floor(Math.random() * 14) / 4; used.add(p); hits.push([p, Math.random() < 0.25 ? 'D' : lr()]); } hits.sort((a, b) => a[0] - b[0]); break; }
    }
    if (sec === 'intro' || sec === 'outro') hits = hits.slice(0, Math.max(1, hits.length - 1));
    const wind = o.style === 'puffer' ? 1 : 0.5;
    for (const [p, side] of hits) this.attacks.push({ beat: base + p, side, wind, done: false, dodged: false });
  }

  /* ------------------------------------------------ every frame */
  update(dt: number) {
    this.fdt = dt;
    if (!this.active || !this.opp || !this.stage) return;
    // records change under the fight (the bartender never stops): keep time on one, re-anchor when it leaves
    const ck = this.pickClock();
    if (ck && ck !== this.clock) { const had = this.clock; this.clock = ck; if (had && (this.state === 'walk' || this.state === 'fight')) { this.reclock(); this.switches++; } }
    const b = this.beatNow(), spb = this.spb();
    if (isFinite(b)) this.lastBar = Math.floor(b / 4);
    this.flash = Math.max(0, this.flash - dt * 4); this.youFlash = Math.max(0, this.youFlash - dt * 2.5); this.punchAnim = Math.max(0, this.punchAnim - dt * 6); this.duckT = Math.max(0, this.duckT - dt);
    for (const t of this.texts) { t.life -= dt; t.y += dt * 40; } this.texts = this.texts.filter(t => t.life > 0);
    if (this.koFreeze > 0) this.koFreeze -= dt;
    if (isFinite(b)) {
      const bar = Math.floor(b / 4);
      if (this.state === 'walk' && bar >= this.startBar) this.state = 'fight';
      if (this.state === 'fight') {
        for (let k = Math.max(this.plannedBar + 1, bar); k <= bar + 1; k++) { this.plan(k); this.plannedBar = k; }
        // swings that land unanswered
        for (const a of this.attacks) if (!a.done && (b - a.beat) * spb > 0.08) this.takeHit(a);
        this.attacks = this.attacks.filter(a => !a.done || b - a.beat < 2);
        if (this.slotsUsed.size > 64) this.slotsUsed.clear();
        // their pose: winding up, swinging, or guarding
        if (this.poseT > 0) this.poseT -= dt;
        else {
          const next = this.attacks.find(a => !a.done && a.beat - b <= a.wind && a.beat - b > -0.15);
          this.pose = next ? (next.beat - b > 0.12 ? 'wind' + next.side : 'swing' + next.side) : (this.opp.hp < this.opp.max * 0.25 ? 'dizzy' : 'guard');
        }
        if (this.finisher && b > this.finisher.beat + 1 && !this.armed) { this.pop?.('MISSED THE ONE', 'they got their breath back', 'dim'); this.opp.hp = Math.min(this.opp.max * 0.4, this.opp.hp + this.opp.max * 0.1); this.finisher = null; }
      }
    }
    this.draw(); this.overlay(b, spb);
  }

  /* ------------------------------------------------ them, drawn in color, a frame at a time */
  private draw(force = false) {
    const o = this.opp; if (!o) return;
    const b = this.beatNow(), ph = isFinite(b) ? b - Math.floor(b) : (performance.now() / 500) % 1;
    const frame = Math.floor(ph * 8), key = `${this.pose}|${frame}|${this.flash > 0.5}|${JSON.stringify(o.face)}|${this.koFreeze > 0}`;
    if (!force && key === this.lastDraw) return; this.lastDraw = key;
    const g = this.g; g.clearRect(0, 0, W, H); g.save(); g.scale(4, 4);
    drawFighter(g, this.pose, ph, o.d, o.face, this.flash);
    g.restore(); this.stage?.fighterDirty();
  }

  private overlay(b: number, spb: number) {
    const cv = this.over, r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
    const Wd = Math.max(10, Math.round(r.width * dpr)), Hd = Math.max(10, Math.round(r.height * dpr));
    if (cv.width !== Wd || cv.height !== Hd) { cv.width = Wd; cv.height = Hd; }
    const g = this.og, w = cv.width, h = cv.height, s = h / 300; g.clearRect(0, 0, w, h);
    // your fists, bobbing on the beat
    const bob = isFinite(b) ? Math.cos((b % 1) * Math.PI * 2) * 4 * s : 0, duck = this.duckT > 0 ? 40 * s : 0, lean = this.leanDir * 60 * s;
    for (const side of [0, 1]) {
      const pun = this.punchHand === side ? this.punchAnim : 0;
      const x = w / 2 + (side ? 1 : -1) * (150 - pun * 90) * s + lean, y = h - (40 - pun * 70) * s + bob + duck, sc = (1 - pun * 0.35) * s;
      fist(g, x, y, sc, side === 1);
    }
    // the cue: an arrow closing in on the beat it lands
    for (const a of this.attacks) {
      if (a.done || !isFinite(b)) continue; const lead = a.beat - b; if (lead > a.wind + 0.5 || lead < -0.2) continue;
      const k = clamp(1 - lead / (a.wind + 0.5)), cx = w / 2 + (a.side === 'L' ? 1 : a.side === 'R' ? -1 : 0) * 140 * s, cy = h * 0.42 + (a.side === 'D' ? -40 * s : 0);
      g.globalAlpha = 0.25 + 0.75 * k; g.strokeStyle = '#8ae6ff'; g.lineWidth = 3 * s; g.beginPath(); g.arc(cx, cy, (60 - 38 * k) * s, 0, Math.PI * 2); g.stroke();
      g.fillStyle = k > 0.92 ? '#ffffff' : '#8ae6ff'; g.font = `${Math.round(34 * s)}px Anton, Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(a.side === 'L' ? '←' : a.side === 'R' ? '→' : '↓', cx, cy); g.globalAlpha = 1;
    }
    // your turn
    if (isFinite(b) && this.state === 'fight') {
      const bar = Math.floor(b / 4), mine = (bar - this.startBar) % 2 === 1;
      // (a dark shadow so it still reads where it crosses your fists)
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${Math.round(13 * s)}px Anon, monospace`; g.fillStyle = mine ? '#ffb340' : '#8ae6ff';
      g.shadowColor = 'rgba(0,0,0,0.9)'; g.shadowBlur = 6 * s;
      g.fillText(mine ? `YOUR BAR · PUNCH ON THE BEAT  ${'●'.repeat(Math.floor(b % 4) + 1)}${'○'.repeat(3 - Math.floor(b % 4))}` : `THEIR BAR · DODGE  ${'●'.repeat(Math.floor(b % 4) + 1)}${'○'.repeat(3 - Math.floor(b % 4))}`, w / 2, h - 12 * s);
      g.shadowBlur = 0;
      // the countdown sits on a dark pill: the club sign glows right behind it
      if (this.finisher) {
        const left = (this.finisher.beat - b), txt = this.armed ? (left > 0 ? `LET GO ON THE 1 · ${Math.ceil(left)}` : 'NOW') : left <= 4.5 ? 'HOLD FREEZE' : `FINISH IN ${Math.ceil(left / 4)}`;
        g.font = `${Math.round(22 * s)}px Anton, Impact, sans-serif`; const tw = g.measureText(txt).width, ph = 30 * s, px = w / 2 - tw / 2 - 12 * s, py = h * 0.16 - ph / 2;
        g.fillStyle = 'rgba(4,8,14,0.66)'; g.beginPath(); if (g.roundRect) g.roundRect(px, py, tw + 24 * s, ph, ph / 2); else g.rect(px, py, tw + 24 * s, ph); g.fill();
        g.fillStyle = '#e9f7ff'; g.fillText(txt, w / 2, h * 0.16);
      }
    }
    // health
    const bar2 = (x: number, val: number, max: number, col: string, label: string, right = false) => {
      const bw = 180 * s, bh = 9 * s, y = 14 * s; g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(x, y, bw, bh);
      g.fillStyle = col; const fw = bw * clamp(val / max); g.fillRect(right ? x + bw - fw : x, y, fw, bh);
      g.font = `${Math.round(10 * s)}px Anon, monospace`; g.fillStyle = '#e9f7ff'; g.textAlign = right ? 'right' : 'left'; g.fillText(label, right ? x + bw : x, y + bh + 11 * s);
    };
    if (this.opp) { bar2(w - 200 * s, this.opp.hp, this.opp.max, '#ff5c8a', this.name, true); bar2(20 * s, this.you.hp, 100, '#5dff9d', 'YOU'); }
    // what just happened
    // (beside their head, left then right, instead of stacking up the middle into the countdown)
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(0,0,0,0.85)'; g.shadowBlur = 8 * s;
    for (const t of this.texts) { g.globalAlpha = clamp(t.life / 0.7); g.fillStyle = t.c; g.font = `${Math.round(20 * s)}px Anton, Impact, sans-serif`; g.fillText(t.t, w / 2 + t.side * 70 * s, h * 0.3 - t.y * s); }
    g.globalAlpha = 1; g.shadowBlur = 0;
    // your own face, from the inside
    const F = this.you.face;
    if (this.youFlash > 0) { const gr = g.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.7); gr.addColorStop(0, 'rgba(255,0,0,0)'); gr.addColorStop(1, `rgba(200,0,0,${0.55 * this.youFlash})`); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    if (F.bruise > 0) { const gr = g.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, w * 0.65); gr.addColorStop(0, 'rgba(60,10,70,0)'); gr.addColorStop(1, `rgba(60,10,70,${0.35 * F.bruise})`); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    if (F.vesselL > 0 || F.vesselR > 0) for (const [v, x0] of [[F.vesselL, 0], [F.vesselR, w]] as [number, number][]) {
      if (v <= 0) continue; const gr = g.createRadialGradient(x0, h * 0.45, 0, x0, h * 0.45, w * 0.32); gr.addColorStop(0, `rgba(190,0,10,${0.55 * v})`); gr.addColorStop(1, 'rgba(190,0,10,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.strokeStyle = `rgba(150,0,0,${0.5 * v})`; g.lineWidth = 1.2 * s; for (let k = 0; k < 7; k++) { g.beginPath(); let x = x0, y = h * 0.45; g.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (x0 ? -1 : 1) * (8 + Math.sin(k * 7 + j) * 6) * s; y += Math.sin(k * 3.1 + j * 1.7) * 9 * s; g.lineTo(x, y); } g.stroke(); }
    }
    if (F.blackeye > 0) { const gr = g.createRadialGradient(w * 0.95, h * 0.5, h * 0.05, w * 0.95, h * 0.5, w * 0.45); gr.addColorStop(0, `rgba(10,0,15,${0.9 * F.blackeye})`); gr.addColorStop(1, 'rgba(10,0,15,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    if (F.nose > 0.2) {                // it's dripping onto your hands
      if (Math.random() < F.nose * 4.8 * this.fdt) this.ownDrops.push({ x: w / 2 + (Math.random() - 0.5) * 60 * s, y: h * 0.62, v: 0 });
      g.fillStyle = '#9e0a12'; for (const d of this.ownDrops) { d.v += 900 * s * this.fdt; d.y += d.v * this.fdt; g.beginPath(); g.ellipse(d.x, d.y, 3 * s, 5 * s, 0, 0, Math.PI * 2); g.fill(); }
      this.ownDrops = this.ownDrops.filter(d => d.y < h + 10);
    }
    if (this.koFreeze > 0) { g.fillStyle = `rgba(200,240,255,${0.25 * Math.min(1, this.koFreeze)})`; g.fillRect(0, 0, w, h); }
  }
  get blur() { return (1 - clamp(this.you.hp / 100)) * 1.0 + this.youFlash * 0.8; }
}

/* ------------------------------------------------ a fist, from your side */
function fist(g: CanvasRenderingContext2D, x: number, y: number, s: number, right: boolean) {
  g.save(); g.translate(x, y); g.scale(right ? -s : s, s);
  g.fillStyle = '#0b0d12'; g.beginPath(); g.roundRect(-40, -34, 80, 70, 22); g.fill();
  g.fillStyle = '#e8b896'; g.beginPath(); g.roundRect(-37, -31, 74, 64, 20); g.fill();
  g.fillStyle = '#f3d2b8'; for (let k = 0; k < 4; k++) { g.beginPath(); g.roundRect(-33 + k * 17, -31, 15, 20, 7); g.fill(); }
  g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(-34 + k * 17, -29); g.lineTo(-34 + k * 17, -12); g.stroke(); }
  g.fillStyle = '#f8fafc'; g.fillRect(-37, 18, 74, 14); g.strokeStyle = 'rgba(0,0,0,0.25)'; g.beginPath(); g.moveTo(-37, 25); g.lineTo(37, 25); g.stroke();   // the tape
  g.restore();
}

/* ------------------------------------------------ them: the crowd sprite, bigger, in their own colors, with what you did to their face */
function drawFighter(g: CanvasRenderingContext2D, pose: string, ph: number, d: Dancer, F: Face, flash: number) {
  const [C, S, A] = d.c, out = d.outfit, TAU = Math.PI * 2;
  const ol = '#0b0d12', cl = (k = 1) => css(C, k), sk = (k = 1) => css(S, k), ac = (k = 1) => css(A, k);
  g.save(); g.translate(32, 0);
  let bodyY = 0, lean = 0, headX = 0, headR = 0, ua = [1.2, 1.2], fa = [2.3, 2.3], fistK = [1, 1];
  const bob = Math.cos(ph * TAU) * 1.2;
  switch (pose) {
    case 'guard': bodyY = bob; ua = [0.9, 0.9]; fa = [2.5, 2.5]; break;
    case 'windL': ua = [1.0, 0.6]; fa = [2.4, 2.8]; lean = 0.08; bodyY = 1; break;           // their left hand, on your right: you slip left
    case 'windR': ua = [0.6, 1.0]; fa = [2.8, 2.4]; lean = -0.08; bodyY = 1; break;
    case 'windD': ua = [1.6, 1.6]; fa = [1.5, 1.5]; lean = 0; bodyY = 2; break;
    case 'swingL': ua = [1.0, 1.5]; fa = [2.4, 0.2]; fistK = [1, 2.1]; lean = -0.1; break;   // coming at you
    case 'swingR': ua = [1.5, 1.0]; fa = [0.2, 2.4]; fistK = [2.1, 1]; lean = 0.1; break;
    case 'swingD': ua = [2.0, 2.0]; fa = [0.6, 0.6]; fistK = [1.6, 1.6]; bodyY = -1; break;
    case 'hurt': headX = 2.5; headR = 0.3; lean = -0.12; ua = [0.5, 0.5]; fa = [1.5, 1.5]; bodyY = 1; break;
    case 'dizzy': headX = Math.sin(ph * TAU) * 2; headR = Math.sin(ph * TAU) * 0.2; lean = Math.sin(ph * TAU) * 0.1; ua = [0.4, 0.4]; fa = [0.8, 0.8]; break;
    case 'taunt': ua = [0.9, 0.9]; fa = [0.3, 0.3]; bodyY = bob * 2; headR = Math.sin(ph * TAU) * 0.12; break;
    case 'ko': lean = -0.5; bodyY = 26; headR = -0.4; ua = [2.6, 2.6]; fa = [0.2, 0.2]; break;
  }
  g.translate(0, 6 + bodyY); g.scale(0.88, 0.88);
  const hipY = 76, shY = 44;
  // legs
  for (const side of [-1, 1]) {
    g.strokeStyle = ol; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(side * 6, hipY); g.lineTo(side * 10, hipY + 24); g.lineTo(side * 11, hipY + 47); g.stroke();
    g.strokeStyle = cl(0.45); g.lineWidth = 9; g.beginPath(); g.moveTo(side * 6, hipY); g.lineTo(side * 10, hipY + 24); g.lineTo(side * 11, hipY + 47); g.stroke();
    g.fillStyle = ol; g.beginPath(); g.ellipse(side * 12, hipY + 49, 7.5, 4.5, 0, 0, TAU); g.fill(); g.fillStyle = ac(0.8); g.beginPath(); g.ellipse(side * 12, hipY + 49, 6, 3.2, 0, 0, TAU); g.fill();
  }
  g.translate(0, hipY); g.rotate(lean); g.translate(0, -hipY);
  const arm = (side: number, i: number, front: boolean) => {
    const a1 = ua[i] * side, a2 = (ua[i] + fa[i]) * side, x0 = side * 12, y0 = shY + 3;
    const x1 = x0 + Math.sin(a1) * 15, y1 = y0 + Math.cos(a1) * 15, x2 = x1 + Math.sin(a2) * 14, y2 = y1 + Math.cos(a2) * 14;
    g.lineCap = 'round'; g.strokeStyle = ol; g.lineWidth = 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.strokeStyle = cl(front ? 0.9 : 0.75); g.lineWidth = 9; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    const r = 4.6 * fistK[i]; g.fillStyle = ol; g.beginPath(); g.arc(x2, y2, r + 1.6, 0, TAU); g.fill(); g.fillStyle = sk(0.95); g.beginPath(); g.arc(x2, y2, r, 0, TAU); g.fill();
  };
  arm(-1, 0, false);
  g.fillStyle = ol; g.beginPath(); g.roundRect(-16, shY - 3, 32, hipY - shY + 8, 9); g.fill();
  g.fillStyle = cl(1); g.beginPath(); g.roundRect(-14, shY - 1.5, 28, hipY - shY + 5, 8); g.fill();
  if (F.nose > 0.4) { g.fillStyle = `rgba(150,0,10,${0.7 * F.nose})`; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(-4 + (k * 7.3) % 10, shY + 4 + (k * 5.1) % 14, 1.3 + (k % 3) * 0.5, 0, TAU); g.fill(); } }   // it's on their shirt
  if (out === 1 || out === 0) { g.fillStyle = ol; g.beginPath(); g.roundRect(-10, shY - 6, 20, 9, 3); g.fill(); g.fillStyle = ac(0.9); g.beginPath(); g.roundRect(-9, shY - 5, 18, 7, 3); g.fill(); }
  arm(1, 1, true);
  // the head, and the damage
  g.save(); g.translate(headX, shY - 14); g.rotate(headR);
  g.fillStyle = ol; g.beginPath(); g.ellipse(0, -2, 11.5, 13, 0, 0, TAU); g.fill();
  g.fillStyle = flash > 0.5 ? '#ffffff' : sk(1); g.beginPath(); g.ellipse(0, -2, 10, 11.5, 0, 0, TAU); g.fill();
  const bruise = (x: number, y: number, r: number, k: number) => { if (k <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(80,20,110,${0.75 * k})`); gr.addColorStop(0.7, `rgba(60,90,40,${0.35 * k})`); gr.addColorStop(1, 'rgba(60,90,40,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  bruise(-6, 1, 5, F.bruise); bruise(5, -7, 4, F.bruise * 0.7); bruise(4, -3, 5.5, F.blackeye);
  // eyes: whites, pupils, burst vessels, one swelling shut
  for (const [ex, v, shut] of [[-4, F.vesselL, 0], [4, F.vesselR, F.blackeye]] as [number, number, number][]) {
    g.fillStyle = '#f4f4f0'; g.beginPath(); g.ellipse(ex, -3, 2.6, 2 * (1 - shut * 0.8), 0, 0, TAU); g.fill();
    if (v > 0) { g.fillStyle = `rgba(200,0,15,${0.35 + 0.6 * v})`; g.beginPath(); g.ellipse(ex + (ex < 0 ? -0.6 : 0.6), -2.8, 1.9 * v + 0.6, 1.4 * v + 0.4, 0, 0, TAU); g.fill(); }
    if (shut < 0.85) { g.fillStyle = '#111'; g.beginPath(); g.arc(ex + (pose === 'dizzy' ? Math.sin(ph * 12) * 0.8 : 0), -3, 1.05, 0, TAU); g.fill(); }
    if (shut > 0.4) { g.strokeStyle = '#3b1240'; g.lineWidth = 0.9; g.beginPath(); g.moveTo(ex - 2.6, -3); g.quadraticCurveTo(ex, -1.6, ex + 2.6, -3); g.stroke(); }
  }
  // brows, nose, mouth
  g.strokeStyle = '#111'; g.lineWidth = 1; g.beginPath(); g.moveTo(-6.5, -6.5); g.lineTo(-2, pose.startsWith('wind') ? -5 : -6); g.moveTo(6.5, -6.5); g.lineTo(2, pose.startsWith('wind') ? -5 : -6); g.stroke();
  g.fillStyle = sk(0.8); g.beginPath(); g.ellipse(0, 0.6, 1.4, 1.9, 0, 0, TAU); g.fill();
  if (F.nose > 0) {                  // the nosebleed: from both nostrils, over the lip, down the chin
    g.strokeStyle = '#9e0a12'; g.lineCap = 'round'; g.lineWidth = 1.2; const L = 3 + 6 * F.nose;
    for (const nx of [-0.8, 0.8]) { g.beginPath(); g.moveTo(nx, 2.2); g.quadraticCurveTo(nx * 1.6, 2.2 + L * 0.5, nx * 1.2, 2.2 + L); g.stroke(); }
    if (F.nose > 0.5) { g.fillStyle = '#9e0a12'; g.beginPath(); g.arc(-0.6, 2.4 + L + 1.2 + (ph * 4) % 3, 0.8, 0, TAU); g.fill(); }
  }
  g.strokeStyle = '#3a0d12'; g.lineWidth = 1.1; g.beginPath();
  if (pose === 'hurt' || pose === 'ko' || pose === 'dizzy') { g.ellipse(0, 5, 2, 1.4, 0, 0, TAU); } else if (pose === 'taunt') { g.moveTo(-3, 4.5); g.quadraticCurveTo(0, 6.5, 3, 4.5); } else { g.moveTo(-2.8, 5); g.lineTo(2.8, 5); }
  g.stroke();
  if (F.lip > 0) { g.fillStyle = '#b3121b'; g.beginPath(); g.arc(2.6, 5.2, 0.9, 0, TAU); g.fill(); }
  // their hat, the same one they walked in with
  if (out === 0) { g.fillStyle = ol; g.beginPath(); g.ellipse(0, -10, 11.6, 7.5, 0, Math.PI, 0); g.fill(); g.fillStyle = ac(1); g.beginPath(); g.ellipse(0, -10, 10.4, 6.5, 0, Math.PI, 0); g.fill(); g.beginPath(); g.arc(0, -17.5, 3, 0, TAU); g.fill(); }
  else if (out === 1) { g.fillStyle = cl(0.8); g.beginPath(); g.moveTo(-12, 4); g.quadraticCurveTo(-13.5, -16, 0, -16); g.quadraticCurveTo(13.5, -16, 12, 4); g.quadraticCurveTo(9, -10, 0, -10); g.quadraticCurveTo(-9, -10, -12, 4); g.fill(); }
  else if (out === 2) { g.fillStyle = ac(0.9); g.beginPath(); g.arc(-10.5, -1, 4.3, 0, TAU); g.arc(10.5, -1, 4.3, 0, TAU); g.fill(); }
  else { g.fillStyle = ac(1); g.beginPath(); g.ellipse(0, -11, 14, 5, 0, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, -14.5, 10, 6, 0, 0, TAU); g.fill(); }
  // FREEZEMAS: the santa hat they walked in with, until you knock it off
  if (d.hat && pose !== 'ko') santaHat2D(g, out === 3 ? -17.5 : out === 2 ? -12 : -15.5, out === 3 ? 15.5 : out === 1 ? 14 : 12, Math.max(-1, Math.min(1, -lean * 4 - headR * 2 - headX * 0.2)), 2.2);
  if (pose === 'dizzy') { g.fillStyle = '#ffe14a'; for (let k = 0; k < 3; k++) { const a = ph * TAU + k * 2.1; g.beginPath(); g.arc(Math.cos(a) * 12, -18 + Math.sin(a) * 3, 1.6, 0, TAU); g.fill(); } }
  g.restore();
  if (d.hat && pose === 'ko') { g.save(); g.translate(30, 116); g.rotate(1.9); santaHat2D(g, 0, 11, 0.6, 2.2); g.restore(); }
  g.restore();
}
