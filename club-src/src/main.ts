/* ============================================================
   CLUB FREEZE · stage 1: THE BOOTH
   the door, the keys, the frame loop, and a few things to find.
============================================================ */
import './styles.css';
import { Engine } from './audio/engine';
import { Booth } from './ui/booth';
import { Bag } from './ui/browser';
import { Backdrop } from './ui/backdrop';
import { toast } from './ui/dom';
import { FX_KINDS } from './audio/mixer';
import { Floor } from './floor/floor';

const E = new Engine();
const boothEl = document.getElementById('booth')!;
const booth = new Booth(E, boothEl);
const bag = new Bag(booth, boothEl);
const bd = new Backdrop(document.getElementById('backdrop') as HTMLCanvasElement, document.querySelector('#frost canvas') as HTMLCanvasElement, E);
const floor = new Floor(E, booth, bag, boothEl);
(window as unknown as { CLUB: unknown }).CLUB = { E, booth, bag, floor };       // for poking at it from the console

/* ---------------------------------------------- fit the booth to the window */
Object.assign(boothEl.style, { position: 'absolute', left: '50%', top: '50%' });
function fit() {
  const s = Math.min(innerWidth / 1280, innerHeight / 760);
  boothEl.style.transform = `translate(-50%, -50%) scale(${s})`;
  for (const u of booth.ui) { u.wave.resize(); u.ov.resize(); u.jog.resize(); }
  floor.resize();
}
fit(); window.addEventListener('resize', fit);
void bag.init().then(() => bag.tick(true));

/* ---------------------------------------------- the door */
const BOUNCER = [
  'the bouncer looks at your shoes for a long time.',
  'the bouncer checks your fridge ID. it\'s expired. he lets you in anyway.',
  'coat check takes your jacket. you\'re going to want it back.',
  'the line wraps around the block. the block is a fridge.',
  'somebody at the door says ren is already inside. nobody believes him.',
  'the bouncer stamps your hand. the stamp is a snowflake. it doesn\'t wash off.',
  'precinct 9 is parked across the street with the lights off.',
  'no outside drinks. no outside fridges.',
];
document.getElementById('bouncer')!.textContent = BOUNCER[Math.floor(Math.random() * BOUNCER.length)];
let inside = false;
document.getElementById('enter')!.addEventListener('click', async () => {
  await E.resume(); inside = true; void floor.start();
  const door = document.getElementById('door')!; door.style.transition = 'opacity 0.5s'; door.style.opacity = '0';
  setTimeout(() => door.remove(), 520);
  // the house greets you
  const hi = bag.pages[0]?.pads.find(p => p.id === 'club_freeze');
  if (hi) { const q = E.pads.quant; E.pads.quant = 0; void E.pads.fire(hi, () => E.ctx.currentTime, 0.5).finally(() => { E.pads.quant = q; }); }
  setTimeout(() => toast('load a record: double-click it, drag it to a deck, or hit its <b>A</b> / <b>B</b>. <b>?</b> shows every key', 6000), 900);
});

/* ---------------------------------------------- keys */
const held = new Set<string>();
const typing = (e: KeyboardEvent) => { const t = e.target as HTMLElement; return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable); };
const PAD_CODES: Record<string, number> = { KeyZ: 8, KeyX: 9, KeyC: 10, KeyV: 11, KeyB: 12, KeyN: 13, KeyM: 14, Comma: 15 };
const HOT: Record<string, [number, number]> = { Digit1: [0, 0], Digit2: [0, 1], Digit3: [0, 2], Digit4: [0, 3], Digit7: [1, 0], Digit8: [1, 1], Digit9: [1, 2], Digit0: [1, 3] };
function deckBtn(i: number, which: 'play' | 'cue' | 'sync' | 'loop', down: boolean) {
  const d = E.decks[i];
  if (which === 'cue') { if (down) d.cueDown(); else d.cueUp(); booth.sync(i); return; }
  if (!down) return;
  const u = booth.ui[i];
  const b = which === 'play' ? u.play : which === 'sync' ? u.sync : u.loopBtn;
  b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'mouse', button: 0 }));
  b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerType: 'mouse', button: 0 }));
}
// drunk hands hit the other deck's key sometimes
const MISFIRE: Record<string, string> = { KeyQ: 'KeyP', KeyP: 'KeyQ', KeyW: 'KeyO', KeyO: 'KeyW', KeyE: 'KeyI', KeyI: 'KeyE', KeyR: 'KeyU', KeyU: 'KeyR', Digit1: 'Digit7', Digit2: 'Digit8', Digit3: 'Digit9', Digit4: 'Digit0', Digit7: 'Digit1', Digit8: 'Digit2', Digit9: 'Digit3', Digit0: 'Digit4', KeyA: 'KeyK', KeyK: 'KeyA', KeyS: 'KeyL', KeyL: 'KeyS', ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' };
const swapped = new Map<string, string>(), keyLag = new Map<string, number>();
window.addEventListener('keydown', e => {
  if (typing(e) || !inside) return;
  const help = document.getElementById('help')!;
  if (e.key === 'Escape') { help.classList.remove('show'); return; }
  if (e.key === '?') { help.classList.toggle('show'); e.preventDefault(); return; }
  if (e.key === 'Tab') { floor.cycleView(); e.preventDefault(); return; }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  e.preventDefault();
  if (floor.drunk.blacked) return;                                   // you're not really there right now
  if (e.repeat && !['ArrowUp', 'ArrowDown'].includes(e.code)) return;
  let code = e.code;
  if (!e.repeat && MISFIRE[code] && floor.drunk.misfire()) { code = MISFIRE[code]; swapped.set(e.code, code); } else swapped.delete(e.code);
  const lag = e.repeat ? 0 : floor.drunk.delay(); keyLag.set(e.code, lag);
  const ts = e.timeStamp, shift = e.shiftKey, run = () => keyDown(code, shift, ts);
  if (lag > 1) setTimeout(run, lag); else run();
});
function keyDown(c: string, shift: boolean, ts: number) {
  void E.resume();
  if (floor.key(c, true, ts)) return;
  // pads: shift + 1..8, then the bottom row on Z..comma
  if (shift && /^Digit[1-8]$/.test(c)) { bag.fire(+c.slice(5) - 1); return; }
  if (c in PAD_CODES) { bag.fire(PAD_CODES[c]); return; }
  if (floor.melted) { if (c === 'Space') { held.add(c); booth.freeze(true, ts); } return; }     // the booth is in pieces: FREEZE and the pads still work
  if (c in HOT) { const [i, k] = HOT[c]; E.decks[i].hotCue(k); booth.sync(i); return; }
  held.add(c);
  switch (c) {
    case 'KeyQ': deckBtn(0, 'play', true); break;
    case 'KeyW': deckBtn(0, 'cue', true); break;
    case 'KeyE': deckBtn(0, 'sync', true); break;
    case 'KeyR': deckBtn(0, 'loop', true); break;
    case 'KeyP': deckBtn(1, 'play', true); break;
    case 'KeyO': deckBtn(1, 'cue', true); break;
    case 'KeyI': deckBtn(1, 'sync', true); break;
    case 'KeyU': deckBtn(1, 'loop', true); break;
    case 'KeyA': E.decks[0].setBend(-0.04); break;
    case 'KeyS': E.decks[0].setBend(0.04); break;
    case 'KeyK': E.decks[1].setBend(-0.04); break;
    case 'KeyL': E.decks[1].setBend(0.04); break;
    case 'Space': booth.freeze(true, ts); break;
    case 'KeyF': E.master.fx.on = !E.master.fx.on; E.master.fx.apply(); booth.syncFx(); toast('beat fx ' + (E.master.fx.on ? '<b>on</b>: ' + E.master.fx.kind : 'off'), 1200); break;
    case 'KeyG': { const k = FX_KINDS[(FX_KINDS.indexOf(E.master.fx.kind) + 1) % FX_KINDS.length]; E.master.fx.setKind(k); E.master.fx.apply(); booth.syncFx(); toast('fx: <b>' + k + '</b>', 1000); break; }
    case 'Backslash': booth.xf.set(0.5); break;
    case 'ArrowUp': bag.move(-1); break;
    case 'ArrowDown': bag.move(1); break;
    case 'Enter': bag.loadSel(undefined, shift); break;
    case 'BracketLeft': bag.loadSel(0, shift); break;
    case 'BracketRight': bag.loadSel(1, shift); break;
  }
}
window.addEventListener('keyup', e => {
  if (!inside) return;
  const code = swapped.get(e.code) || e.code; swapped.delete(e.code);
  const lag = keyLag.get(e.code) || 0, ts = e.timeStamp, run = () => keyUp(code, ts);
  if (lag > 1) setTimeout(run, lag); else run();
});
function keyUp(c: string, ts: number) {
  held.delete(c);
  if (floor.key(c, false, ts)) return;
  switch (c) {
    case 'KeyW': deckBtn(0, 'cue', false); break;
    case 'KeyO': deckBtn(1, 'cue', false); break;
    case 'KeyA': case 'KeyS': if (!held.has('KeyA') && !held.has('KeyS')) E.decks[0].setBend(0); break;
    case 'KeyK': case 'KeyL': if (!held.has('KeyK') && !held.has('KeyL')) E.decks[1].setBend(0); break;
    case 'Space': booth.freeze(false, ts); break;
  }
}
window.addEventListener('blur', () => { held.clear(); booth.freeze(false); for (const d of E.decks) d.setBend(0); });

/* ---------------------------------------------- things to find */
// both turntables lose power inside half a second: the breaker goes
let lastBrake = [-9, -9];
E.decks.forEach((d, i) => {
  const orig = d.brake.bind(d);
  d.brake = (s?: number) => {
    orig(s); lastBrake[i] = performance.now();
    if (Math.abs(lastBrake[0] - lastBrake[1]) < 500) { bd.dark = 2.2; toast('somebody tripped the breaker. <b>the whole club goes dark.</b>', 3000); lastBrake = [-9, -9]; }
  };
});
// hold FREEZE for 32 beats and the whole club ices over
let frozeFor = 0;
booth.beforeRelease = ts => floor.freezeUp(ts);
bag.onPad = (p, at) => floor.padFired(p, at);
// thrown out: back to the fridge page
floor.onOut = () => { if (window.parent !== window) window.parent.postMessage({ club: 'exit' }, '*'); else location.href = '../'; };
booth.onFreeze = (down, heldFor, ts) => {
  bd.freeze(down); if (down) floor.freezeDown(ts);
  if (!down) { const beats = heldFor / (60 / E.bpm()); if (beats >= 32) { frozeFor++; toast(frozeFor > 1 ? `froze the club again. that's ${frozeFor} times. maintenance has your name.` : 'you froze the <b>whole club</b> solid. somebody call maintenance.', 3600); } }
};
// the logo, five times fast: the club reminds you where you are
let logoHits: number[] = [];
document.getElementById('logo')?.addEventListener('click', () => {
  const t = performance.now(); logoHits = logoHits.filter(x => t - x < 1600); logoHits.push(t);
  if (logoHits.length >= 5) { logoHits = []; const p = bag.pages[0]?.pads.find(x => x.id === 'this_is_a_website'); if (p) { void E.resume(); void E.pads.fire(p, () => E.ctx.currentTime, 0.5); } }
});
// both decks on the same record, synced and playing
let doublesSaid = false, lockedBars = 0, lastBar = -1;
// 3:33
let spooky = false;
setInterval(() => {
  const n = new Date(), is333 = (n.getHours() % 12 === 3) && n.getMinutes() === 33;
  const chip = document.getElementById('clock'); chip?.classList.toggle('spooky', is333);
  if (is333 && !spooky && inside) toast('the clock says 3:33. something in the back room hums.', 4200);
  spooky = is333;
  const [A, B] = E.decks;
  if (!doublesSaid && A.playing && B.playing && A.track && B.track && A.track.id === B.track.id && (A.sync || B.sync)) { doublesSaid = true; toast('doubles. <b>respect.</b>', 2400); }
  if (E.rec.on && (performance.now() - E.rec.started) > 20 * 60 * 1000 && !(E.rec as unknown as { said?: boolean }).said) { (E.rec as unknown as { said: boolean }).said = true; toast('twenty minutes on tape. that\'s a whole night.', 3600); }
}, 1000);

/* ---------------------------------------------- every frame */
let lastT = performance.now();
function frame() {
  const nowT = performance.now(), dt = Math.min(0.1, (nowT - lastT) / 1000); lastT = nowT;
  // the crossfader rides while an arrow is held
  const dx = (held.has('ArrowRight') ? 1 : 0) - (held.has('ArrowLeft') ? 1 : 0);
  if (dx && !floor.melted) booth.xf.set(booth.xf.value + dx * 1.68 * dt);
  booth.tick(); bd.frame(); bag.tick(); if (inside) floor.frame(dt);
  // the beat fx ride the master tempo: the same leading deck the pads quantize to
  { const m = E.leader(); if (m && m.bpm) E.master.fx.follow(m.effBpm); }
  // two playing decks, synced, beats landing together: the logo locks green after 16 bars
  const [A, B] = E.decks;
  if (A.playing && B.playing && A.bpm && B.bpm && (A.sync || B.sync)) {
    const ba = A.beatAt(A.heard), bb = B.beatAt(B.heard); const off = Math.abs(((ba - bb) % 1 + 1.5) % 1 - 0.5);
    const bar = Math.floor(ba / 4); if (bar !== lastBar) { lastBar = bar; lockedBars = off < 0.03 ? lockedBars + 1 : 0; }
  } else lockedBars = 0;
  boothEl.classList.toggle('locked', lockedBars >= 16);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------------------------------------------- the parent page can ask us to stop */
window.addEventListener('message', e => {
  if (e.data && e.data.club === 'pause') { for (const d of E.decks) if (d.playing) d.stop(); void E.ctx.suspend(); }
});
