/* ============================================================
   THE FRIDGE DOOR: achievements, for the whole site.

   the main page loads this once. every game reaches it as top.ACH, whether it runs on
   this page (the basement, the palace, the pond, FRDX, the backrooms) or in its own frame
   (the precinct, cold start, the rage room, club freeze):

     ACH.hit('id')                 unlock it. once. a magnet slides up and sticks.
     ACH.flag('name')              remember that something happened, and when. combos read these.
     ACH.count('name', n)          add to a running total. some magnets want a total.
     ACH.collect('set', x, n, id)  remember one more of a kind; unlock id once there are n.
     ACH.egg('name')               the palace's own secrets, passed along.

   it all lives in this browser (localStorage 'fridgedoor_v1'). nothing leaves the page.
   points are cubic feet, so your score is how big your fridge is.
   anything you'd already done before this existed gets picked up from the games' own saves.
   ============================================================ */
(function () {
'use strict';
if (window.ACH) return;

const KEY = 'fridgedoor_v1';
/* where this file lives, so the steam page can find its font and the logo from any page */
const BASE = (() => { try { return new URL('../', document.currentScript.src).href; } catch (e) { return '/'; } })();
const now = () => Date.now();
const day = t => { const d = new Date(t == null ? now() : t); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };

/* ------------------------------------------------------------ where things are on the door */
const AREAS = [
  ['page', 'THE PAGE', '#e8463a'],
  ['basement', 'THE BASEMENT', '#8a63ff'],
  ['palace', 'FRIDGE PALACE', '#e2b33c'],
  ['precinct', 'THE PRECINCT', '#3a7bd5'],
  ['rage', 'RAGE ROOM', '#ff6a1a'],
  ['coldstart', 'COLD START', '#22b89c'],
  ['club', 'CLUB FREEZE', '#2ec8f2'],
  ['pond', 'THE POND', '#3fb85c'],
  ['frdx', 'FRDX', '#8fcf4a'],
  ['elsewhere', 'SOMEWHERE ELSE', '#c2b45a'],
  ['combo', 'COMBOS', '#ff5fa8'],
  ['fridge', 'THE FRIDGE ITSELF', '#8d9aa8'],
];
const AREA = {}; AREAS.forEach(([k, label, col], i) => { AREA[k] = { label, col, i }; });

/* ------------------------------------------------------------ the magnets
   [id, area, cu ft, NAME, what it takes, hint (secret ones show only this), extra] */
const DEF = [
  ['proceed_anyway', 'page', 5, 'PROCEED ANYWAY', 'visit a site your browser says isn\'t safe'],
  ['not_ren', 'page', 10, 'NOT REN', 'die on the first pull with one bullet in'],
  ['one_chamber_short', 'page', 25, 'ONE CHAMBER SHORT', 'survive 5 pulls in a row'],
  ['all_six', 'page', 5, 'ALL SIX', 'load every chamber and pull anyway'],
  ['signature_required', 'page', 10, 'SIGNATURE REQUIRED', 'hit the guy with a fridge from the cannon'],
  ['closed_casket', 'page', 25, 'CLOSED CASKET', 'leave the guy unrecognizable'],
  ['just_a_bug', 'page', 10, 'IT WAS JUST A BUG', 'get got by the cockroach', 'something lives behind the fridges'],
  ['full_album', 'page', 15, 'FULL ALBUM', 'let every song on the player run to the end'],
  ['relay', 'page', 50, 'RELAY', 'tune in to dead air', null, { hidden: 1 }],

  ['no_refunds', 'basement', 5, 'NO REFUNDS', 'die to the vendor'],
  ['cold_feet', 'basement', 25, 'COLD FEET', 'die to him seven times', 'he gets softer every time you die'],
  ['coaster', 'basement', 25, 'THE COASTER GETS USED', 'cold feet: the good ending', 'one of the ways cold feet ends'],
  ['opened_it', 'basement', 25, 'I OPENED IT', 'cold feet: the friends ending', 'one of the ways cold feet ends'],
  ['count_to_ten', 'basement', 25, 'COUNT TO TEN', 'cold feet: the bad ending', 'one of the ways cold feet ends'],
  ['keep_things', 'basement', 25, 'I KEEP THINGS', 'cold feet: the cursed ending', 'one of the ways cold feet ends'],
  ['six_tags', 'basement', 25, 'SIX TAGS AND THE DOOR', 'beat him at tag', 'ask him to play'],
  ['nothing_hums', 'basement', 25, 'NOTHING HUMS', 'unplug him', 'there\'s a plug in the check-in room'],
  ['compressor', 'basement', 25, 'THE COMPRESSOR KICKS ON', 'plug him back in', 'take it back'],
  ['go_to_bed', 'basement', 15, 'GO TO BED', 'say goodbye to him between midnight and 5am', 'visit him way too late'],
  ['got_out', 'basement', 25, 'YOU GOT OUT', 'escape the basement'],
  ['dont_stare', 'basement', 10, 'DONT STARE', 'look at him until the static takes you'],
  ['dead_batteries', 'basement', 10, 'DEAD BATTERIES', 'let the flashlight die'],
  ['held_breath', 'basement', 15, 'HELD MY BREATH', 'hide while he walks right past'],
  ['staff_basement', 'basement', 15, 'STAFF ONLY: BASEMENT', 'flip one of the basement\'s debug switches', 'the address bar takes requests'],

  ['everybody_down', 'palace', 25, 'EVERYBODY GET DOWN', 'rob the palace'],
  ['out_of_coolant', 'palace', 10, 'OUT OF COOLANT', 'die during the job'],
  ['front_door', 'palace', 50, 'OUT THE FRONT DOOR', 'get away with it'],
  ['knew_how', 'palace', 25, 'YOU KNEW HOW THIS ENDS', 'kill clement'],
  ['kick_it', 'palace', 10, 'KICK IT', 'unjam the thermal drill'],
  ['vandal', 'palace', 50, 'VANDAL', 'put a bullet in every button on the page during the getaway'],
  ['nicky_perfect', 'palace', 25, 'NICKY THINKS YOURE PERFECT', 'take too much off three cup nicky', 'win too much by the restrooms'],
  ['play_dead', 'palace', 25, 'PLAY DEAD', 'get through the sweep without anybody seeing you', 'lie still'],
  ['painted_door', 'palace', 15, 'PAINTED DOOR', 'follow the tape footprints all the way', 'somebody walked home'],
  ['family_free', 'palace', 25, 'FAMILY DRINKS FREE', 'get gus to call you family'],
  ['touched_it', 'palace', 10, 'YOU TOUCHED IT', 'flip the breaker in the security room', 'there\'s a switch you shouldn\'t touch'],
  ['pay_respects', 'palace', 10, 'PAY RESPECTS', 'read the plaque on the roulette table'],
  ['return_scene', 'palace', 15, 'RETURN TO THE SCENE', 'come back the morning after the job'],
  ['whale', 'palace', 10, 'WHALE WATCHING', 'let the whale talk at you'],
  ['small_dog', 'palace', 15, 'VERY SMALL DOG', 'get diamond dolores\'s dog to like you'],
  ['just_married', 'palace', 10, 'JUST MARRIED', 'be there when the wedding party walks in'],
  ['lifted', 'palace', 5, 'LIFTED', 'get your chips stolen'],
  ['tank', 'palace', 10, 'THEYRE IN THE TANK NOW', 'go see your catch in the bar\'s aquarium'],
  ['staff_palace', 'palace', 15, 'STAFF ONLY: PALACE', 'type wakedebug', 'type something only a developer would'],

  ['remain_silent', 'precinct', 25, 'RIGHT TO REMAIN SILENT', 'get through an interrogation without saying a word'],
  ['frequent_flyer', 'precinct', 25, 'FREQUENT FLYER', 'get booked 5 times'],
  ['wall_in', 'precinct', 25, 'THEY BLEW THE WALL IN', 'earn the biggest raid there is'],
  ['tenth_free', 'precinct', 50, 'TENTH ONE FREE', 'fill the punch card on barry\'s business card'],
  ['consecutive', 'precinct', 25, 'CONSECUTIVE', 'get over 1,000 years in one sentencing'],
  ['aka', 'precinct', 10, 'AKA', 'earn a nickname from the precinct'],
  ['off_record', 'precinct', 15, 'OFF THE RECORD', 'end up with a transcript that has a hole in it'],
  ['viewer_discretion', 'precinct', 10, 'VIEWER DISCRETION ADVISED', 'watch your night as a true crime video'],

  ['not_chainsaw', 'rage', 10, 'NOT THE CHAINSAW', 'use the chainsaw after a fridge begs you not to'],
  ['eggs', 'rage', 10, 'THERE ARE EGGS IN HERE', 'break a fridge with the eggs still in it'],
  ['chopin', 'rage', 15, 'IS THAT CHOPIN', 'finish a fridge with the piano'],
  ['rule_2', 'rage', 10, 'RULE 2', 'break something that isn\'t a fridge', 'read the house rules'],
  ['seen_videos', 'rage', 10, 'I HAVE SEEN THE VIDEOS', 'crush a fridge in the hydraulic press'],
  ['itemized', 'rage', 50, 'ITEMIZED', 'use every weapon in one session'],
  ['courtesy', 'rage', 10, 'COMMON COURTESY', 'close a fridge\'s door when it asks you to'],

  ['freezer_burn', 'coldstart', 15, 'FREEZER BURN', 'win a race'],
  ['as_is', 'coldstart', 10, 'AS IS', 'buy a car'],
  ['buyers_remorse', 'coldstart', 25, 'BUYERS REMORSE', 'spend $100,000 in cold start', null, { counter: 'cs_spent', goal: 100000 }],
  ['hospital', 'coldstart', 10, 'IT SMELLS LIKE A HOSPITAL', 'buy the sketchy tank'],
  ['totaled', 'coldstart', 15, 'TOTALED', 'wreck your car so bad it goes home on a truck'],

  ['floor_model', 'club', 15, 'FLOOR MODEL', 'pass out at club freeze'],
  ['slushie_muscles', 'club', 25, 'SLUSHIE MUSCLES', 'win a fight blackout drunk'],
  ['hair_of_dog', 'club', 10, 'HAIR OF THE DOG', 'drink your way through a hangover'],
  ['lights_out', 'club', 10, 'LIGHTS OUT', 'lose a fight and get dragged to the curb'],
  ['frozen_solid', 'club', 25, 'FROZEN SOLID', 'get the room down to 0°F'],
  ['designated_driver', 'club', 25, 'DESIGNATED DRIVER', 'play 15 minutes on fridge water and nothing else'],
  ['brain_freeze', 'club', 5, 'BRAIN FREEZE', 'sip a slushie too fast'],

  ['ren_fish', 'pond', 50, 'REN WAS A FISH THE WHOLE TIME', 'catch ren, king of the chamber'],
  ['leviathan', 'pond', 50, 'THE HUMMING LEVIATHAN', 'catch it'],
  ['missingno', 'pond', 25, 'MISSINGNO', 'catch a fish that glitches'],
  ['abyss', 'pond', 15, 'FROM THE ABYSS', 'catch anything in the abyss'],

  ['full_set', 'frdx', 50, 'FULL SET', 'spawn every fridge variant'],
  ['bagholder', 'frdx', 15, 'BAGHOLDER', 'be down 90% on one position'],
  ['after_hours', 'frdx', 10, 'AFTER HOURS', 'trade after the bell'],

  ['wrong_floor', 'elsewhere', 25, 'WRONG FLOOR', 'get noclipped into level 0', 'sometimes the page doesn\'t load where you think'],
  ['wrong_floor_again', 'elsewhere', 25, 'WRONG FLOOR AGAIN', 'fall through to level 1', 'keep walking down there'],
  ['sales_floor', 'elsewhere', 50, 'BACK ON THE SALES FLOOR', 'find a way out of the backrooms', 'there\'s a way out'],
  ['staff_level0', 'elsewhere', 15, 'STAFF ONLY: LEVEL 0', 'open level 0\'s dev page', 'level 0 keeps a page for developers'],

  ['who_is_hank', 'combo', 25, 'WHO IS HANK', 'catch hank the fish and open hank\'s locker', null, { need: ['fish_hank', 'hank_locker'] }],
  ['family_business', 'combo', 50, 'FAMILY BUSINESS', 'get gus to family, then take his crate out of the vault', null, { need: ['gus_family', 'gus_crate'], order: 1 }],
  ['cold_feet_twice', 'combo', 50, 'COLD FEET, TWICE', 'catch the fish named cold feet after finishing the visual novel', null, { need: ['vn_done', 'fish_coldfeet'], order: 1 }],
  ['crime_spree', 'combo', 25, 'CRIME SPREE', 'get raided in the torture room and rob the palace on the same day', null, { need: ['raid', 'heist'], sameDay: 1 }],

  ['f5', 'fridge', 10, 'F5', 'reload 50 times in one sitting'],
  ['regular', 'fridge', 50, 'REGULAR', 'come back 7 days in a row'],
  ['birthday', 'fridge', 25, 'ITS MY BIRTHDAY', 'be here on september 28', 'somebody has a birthday in the fall'],
  ['t1620', 'fridge', 15, '16:20', 'be on the site when dogg plays', 'watch the clock in the afternoon'],
  ['coils', 'fridge', 10, 'DONT TOUCH THE COILS', 'open inspect element', 'look behind the fridge'],
  ['defrost', 'fridge', 5, 'DEFROST', 'wipe every magnet off the door. you get this one back'],
];
const LIST = DEF.map(([id, area, ft, name, desc, hint, x]) => Object.assign({ id, area, ft, name, desc, hint: hint || null, secret: !!hint }, x || {}));
const BY = {}; LIST.forEach(a => { BY[a.id] = a; });
const TOTAL = LIST.reduce((s, a) => s + a.ft, 0);

/* the palace's secrets that are also magnets */
const EGGS = { breaker: 'touched_it', ren: 'pay_respects', regular: 'family_free', whale: 'whale', goodboy: 'small_dog', unseen: 'play_dead', fourtwenty: 't1620', coldopen: 'nicky_perfect' };

/* ------------------------------------------------------------ the save */
const blank = () => ({ v: 1, got: {}, flags: {}, counts: {}, sets: {}, goals: {}, pending: [], visit: null, pos: {}, seen: 0, view: null });
let S = blank();
function read() { try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j && j.v === 1) return Object.assign(blank(), j); } catch (e) {} return null; }
/* two tabs can both be open: fold whatever the other one saved into ours before writing */
function merge(o) {
  if (!o) return;
  for (const k in o.got) if (!S.got[k]) S.got[k] = o.got[k];
  for (const k in o.flags) S.flags[k] = Math.max(S.flags[k] || 0, o.flags[k] || 0);
  for (const k in o.counts) S.counts[k] = Math.max(S.counts[k] || 0, o.counts[k] || 0);
  for (const k in o.sets) { const a = new Set(S.sets[k] || []); (o.sets[k] || []).forEach(x => a.add(x)); S.sets[k] = [...a]; }
  for (const k in o.pos) if (!S.pos[k]) S.pos[k] = o.pos[k];
  for (const k in (o.goals || {})) if (!S.goals[k]) S.goals[k] = o.goals[k];
}
function write() {
  try { const o = read(); if (o && !S.wiped) merge(o); delete S.wiped; localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}
S = read() || blank();
addEventListener('storage', e => { if (e.key === KEY) { const o = read(); if (o) { merge(o); paintButton(); if (door) paintDoor(); if (steam) paintSteam(); } } });

/* ------------------------------------------------------------ unlocking */
function unlock(id, quiet) {
  const a = BY[id]; if (!a || S.got[id]) return false;
  S.got[id] = now(); write();
  if (!quiet) toast(a); paintButton(); if (door) paintDoor(); if (steam) paintSteam(id);
  combos();
  /* the last one: steam's blue ribbon */
  if (!quiet && LIST.every(x => S.got[x.id]) && !S.flags.perfect_toast) { S.flags.perfect_toast = now(); write(); toast(null, { perfect: 1, sum: 1, kicker: 'fridgesforsale.fun', title: 'All Achievements Unlocked', text: LIST.length + ' of ' + LIST.length + '. Your fridge gets a blue ribbon.', life: 9000 }); }
  return true;
}
function combos() {
  for (const a of LIST) {
    if (!a.need || S.got[a.id]) continue;
    const ts = a.need.map(f => S.flags[f]); if (ts.some(t => !t)) continue;
    if (a.order && !ts.every((t, i) => i === 0 || t >= ts[i - 1])) continue;
    if (a.sameDay && !ts.every(t => day(t) === day(ts[0]))) continue;
    unlock(a.id);
  }
}
function flag(name) {
  /* a flag keeps its latest time, so "same day" and "after" read the latest */
  S.flags[name] = now(); write(); combos();
}
function count(name, n) {
  S.counts[name] = (S.counts[name] || 0) + (n == null ? 1 : n); write();
  for (const a of LIST) if (a.counter === name && S.counts[name] >= a.goal) unlock(a.id);
  return S.counts[name];
}
function collect(set, item, goal, id) {
  const a = new Set(S.sets[set] || []); a.add(String(item)); S.sets[set] = [...a];
  if (goal) { S.goals = S.goals || {}; S.goals[set] = goal; }
  write();
  if (id && goal && a.size >= goal) unlock(id);
  return a.size;
}

/* ------------------------------------------------------------ sound: a fridge door, a magnet */
let AC = null, VOL = null;
function ac() {
  try {
    if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); VOL = AC.createGain(); VOL.gain.value = 0.22; VOL.connect(AC.destination); }
    if (AC.state === 'suspended') AC.resume().catch(() => {});
    return AC.state === 'running' ? AC : null;
  } catch (e) { return null; }
}
function noise(c, dur) { const b = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = c.createBufferSource(); s.buffer = b; return s; }
function thup(c, t) {
  /* the seal letting go, then the door landing */
  const n = noise(c, 0.12), f = c.createBiquadFilter(), g = c.createGain();
  f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(140, t + 0.1);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
  n.connect(f); f.connect(g); g.connect(VOL); n.start(t); n.stop(t + 0.12);
  const o = c.createOscillator(), og = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.14);
  og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.8, t + 0.01); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(og); og.connect(VOL); o.start(t); o.stop(t + 0.2);
}
function clack(c, t, k) {
  /* a magnet finding the door: two hard clicks */
  [0, 0.022].forEach((d, i) => {
    const n = noise(c, 0.02), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'bandpass'; f.frequency.value = (i ? 2600 : 3400) * (k || 1); f.Q.value = 2.5;
    g.gain.setValueAtTime(i ? 0.45 : 0.9, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.018);
    n.connect(f); f.connect(g); g.connect(VOL); n.start(t + d); n.stop(t + d + 0.02);
  });
}
function hum(c, t, len) {
  /* the compressor kicking on, for the rare ones */
  const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.25); g.gain.setValueAtTime(0.35, t + len - 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  [58, 116, 174].forEach((fr, i) => { const o = c.createOscillator(); o.type = i ? 'triangle' : 'sawtooth'; o.frequency.value = fr; const og = c.createGain(); og.gain.value = [0.5, 0.25, 0.1][i]; o.connect(og); og.connect(f); o.start(t); o.stop(t + len); });
  f.connect(g); g.connect(VOL);
}
function beep(c, t) { const o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = 2900; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.005); g.gain.setValueAtTime(0.18, t + 0.09); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1); o.connect(g); g.connect(VOL); o.start(t); o.stop(t + 0.11); }
function bell(c, t, f, len, v) {
  /* one soft struck note: a sine with a quieter octave, quick in, long out */
  [[1, v], [2, v * 0.22], [3.01, v * 0.06]].forEach(([m, g0]) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f * m;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(g0, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + len / m);
    o.connect(g); g.connect(VOL); o.start(t); o.stop(t + len / m + 0.02);
  });
}
function sfx(kind) {
  const c = ac(); if (!c) return; const t = c.currentTime + 0.01;
  if (kind === 'pop') { bell(c, t, 987.8, 0.55, 0.55); bell(c, t + 0.085, 1479.98, 0.75, 0.42); }
  else if (kind === 'poprare') { bell(c, t, 987.8, 0.6, 0.5); bell(c, t + 0.085, 1479.98, 0.9, 0.42); [1975.5, 2489.0, 2960.0, 3951.1].forEach((f, i) => bell(c, t + 0.2 + i * 0.055, f, 0.5, 0.12)); }
  else if (kind === 'unlock') { thup(c, t); clack(c, t + 0.16); }
  else if (kind === 'rare') { thup(c, t); clack(c, t + 0.16, 0.8); hum(c, t + 0.2, 1.6); }
  else if (kind === 'open') { thup(c, t); hum(c, t + 0.1, 1.2); }
  else if (kind === 'stick') clack(c, t, 1.1);
  else if (kind === 'ajar') { beep(c, t); beep(c, t + 0.22); beep(c, t + 0.44); }
}

/* ------------------------------------------------------------ the magnets themselves, drawn */
function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; const f = x => Math.max(0, Math.min(255, Math.round(k > 0 ? x + (255 - x) * k : x * (1 + k)))); return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')'; }
function glyph(g, area, s) {
  /* one little white drawing per part of the site, centered on 0,0, about s wide */
  g.save(); g.lineWidth = s * 0.08; g.lineCap = 'round'; g.lineJoin = 'round';
  const L = (pts, close) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x * s, y * s) : g.moveTo(x * s, y * s)); if (close) g.closePath(); g.stroke(); };
  const C = (x, y, r, fill) => { g.beginPath(); g.arc(x * s, y * s, r * s, 0, Math.PI * 2); fill ? g.fill() : g.stroke(); };
  const R = (x, y, w, h, r) => { g.beginPath(); if (g.roundRect) g.roundRect(x * s, y * s, w * s, h * s, r * s); else g.rect(x * s, y * s, w * s, h * s); g.stroke(); };
  switch (area) {
    case 'page': R(-0.25, -0.42, 0.5, 0.84, 0.08); L([[-0.25, -0.12], [0.25, -0.12]]); L([[0.15, -0.3], [0.15, -0.2]]); L([[0.15, 0.0], [0.15, 0.2]]); break;
    case 'basement': C(0, -0.1, 0.24); L([[-0.1, 0.14], [-0.1, 0.3], [0.1, 0.3], [0.1, 0.14]]); L([[-0.08, 0.38], [0.08, 0.38]]); break;
    case 'palace': C(0, 0, 0.34); C(0, 0, 0.18); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; L([[Math.cos(a) * 0.34, Math.sin(a) * 0.34], [Math.cos(a) * 0.42, Math.sin(a) * 0.42]]); } break;
    case 'precinct': L([[0, -0.4], [0.32, -0.26], [0.28, 0.12], [0, 0.4], [-0.28, 0.12], [-0.32, -0.26]], 1); { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.07 : 0.16; p.push([Math.cos(a) * r, Math.sin(a) * r - 0.02]); } L(p, 1); } break;
    case 'rage': L([[-0.3, 0.38], [0.12, -0.04]]); R(-0.02, -0.4, 0.44, 0.22, 0.03); break;
    case 'coldstart': L([[-0.42, 0.1], [-0.42, -0.04], [-0.2, -0.08], [-0.08, -0.24], [0.2, -0.24], [0.32, -0.06], [0.42, -0.02], [0.42, 0.1]], 1); C(-0.22, 0.14, 0.09); C(0.24, 0.14, 0.09); break;
    case 'club': C(0, 0, 0.38); C(0, 0, 0.2); C(0, 0, 0.05, 1); break;
    case 'pond': g.beginPath(); g.ellipse(-0.04 * s, 0, 0.28 * s, 0.17 * s, 0, 0, Math.PI * 2); g.stroke(); L([[0.22, 0], [0.42, -0.16], [0.42, 0.16]], 1); C(-0.16, -0.04, 0.03, 1); break;
    case 'frdx': L([[-0.38, 0.3], [-0.12, 0.02], [0.04, 0.14], [0.36, -0.22]]); L([[0.16, -0.24], [0.36, -0.22], [0.34, -0.02]]); L([[-0.4, 0.4], [0.4, 0.4]]); break;
    case 'elsewhere': R(-0.4, -0.22, 0.8, 0.44, 0.05); L([[-0.2, 0], [0.18, 0]]); L([[0.06, -0.1], [0.18, 0], [0.06, 0.1]]); break;
    case 'combo': C(-0.13, 0, 0.2); C(0.13, 0, 0.2); break;
    default: for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; L([[Math.cos(a) * 0.38, Math.sin(a) * 0.38], [-Math.cos(a) * 0.38, -Math.sin(a) * 0.38]]); [1, -1].forEach(d => { const x = Math.cos(a) * 0.26 * d, y = Math.sin(a) * 0.26 * d, b = a + Math.PI / 2; L([[x + Math.cos(b) * 0.08 - Math.cos(a) * 0.08 * d, y + Math.sin(b) * 0.08 - Math.sin(a) * 0.08 * d], [x, y], [x - Math.cos(b) * 0.08 - Math.cos(a) * 0.08 * d, y - Math.sin(b) * 0.08 - Math.sin(a) * 0.08 * d]]); }); }
  }
  g.restore();
}
function paintMagnet(cv, a, got) {
  const g = cv.getContext('2d'), w = cv.width, h = cv.height, s = w / 72;
  g.clearRect(0, 0, w, h);
  const base = AREA[a.area].col, hv = (hash(a.id) % 7 - 3) * 0.06, col = got ? shade(base, hv) : '#8b8f94';
  /* shadow, body, the gloss along the top */
  g.save(); g.shadowColor = 'rgba(0,0,0,.38)'; g.shadowBlur = 6 * s; g.shadowOffsetY = 3 * s;
  g.fillStyle = col; g.beginPath(); if (g.roundRect) g.roundRect(6 * s, 6 * s, 60 * s, 60 * s, 14 * s); else g.rect(6 * s, 6 * s, 60 * s, 60 * s); g.fill(); g.restore();
  const gr = g.createLinearGradient(0, 6 * s, 0, 66 * s); gr.addColorStop(0, 'rgba(255,255,255,.42)'); gr.addColorStop(0.45, 'rgba(255,255,255,.06)'); gr.addColorStop(1, 'rgba(0,0,0,.18)');
  g.fillStyle = gr; g.beginPath(); if (g.roundRect) g.roundRect(6 * s, 6 * s, 60 * s, 60 * s, 14 * s); else g.rect(6 * s, 6 * s, 60 * s, 60 * s); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2 * s; g.beginPath(); g.moveTo(16 * s, 11 * s); g.lineTo(56 * s, 11 * s); g.stroke();
  g.translate(36 * s, 37 * s);
  g.strokeStyle = got ? '#fff' : 'rgba(40,44,48,.5)'; g.fillStyle = g.strokeStyle;
  if (got && a.secret) { g.shadowColor = 'rgba(190,240,255,.9)'; g.shadowBlur = 8 * s; }
  glyph(g, a.area, 38 * s);
  g.setTransform(1, 0, 0, 1, 0, 0);
}

/* ------------------------------------------------------------ styles (injected into whichever document is showing) */
const CSS = `
@font-face{font-family:"FD Sans";font-weight:100 1000;font-style:normal;font-display:swap;src:url("${BASE}ach/dmsans.woff2") format("woff2")}
.fd-toasts{position:fixed;right:16px;bottom:16px;z-index:2147483647;display:flex;flex-direction:column-reverse;align-items:flex-end;gap:8px;pointer-events:none}
.fd-toast{position:relative;display:flex;align-items:center;gap:12px;width:332px;max-width:calc(100vw - 32px);min-height:84px;padding:10px 14px 10px 10px;box-sizing:border-box;border-radius:4px;background:linear-gradient(180deg,rgba(42,47,56,.97),rgba(27,30,36,.97));box-shadow:0 0 0 1px rgba(255,255,255,.06),0 10px 28px rgba(0,0,0,.6);color:#dcdedf;font:430 13px/1.3 "Motiva Sans","FD Sans",Arial,Helvetica,sans-serif;text-align:left;-webkit-font-smoothing:antialiased;transform:translateY(calc(100% + 24px));opacity:0;transition:transform .38s cubic-bezier(.2,.9,.3,1),opacity .25s;pointer-events:auto;cursor:pointer;overflow:hidden}
.fd-toast.in{transform:none;opacity:1}
.fd-toast.out{transform:translateX(calc(100% + 24px));opacity:0;transition:transform .34s ease-in,opacity .3s}
.fd-toast .fd-i{position:relative;flex:0 0 64px;width:64px;height:64px}
.fd-toast .fd-i img{display:block;width:64px;height:64px;border-radius:2px;box-shadow:0 0 5px rgba(0,0,0,.45)}
.fd-toast .fd-tx{flex:1;min-width:0}
.fd-toast .fd-k{display:flex;align-items:center;gap:6px;font-size:12.5px;line-height:16px;color:#b8bcbf}
.fd-toast .fd-k svg{flex:0 0 auto;width:12px;height:13px;fill:currentColor}
.fd-toast .fd-n{margin-top:2px;font-size:16px;line-height:20px;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fd-toast .fd-d{margin-top:1px;font-size:12.5px;line-height:16px;color:#8b929a;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fd-toast .fd-bar{position:absolute;left:0;bottom:0;height:2px;background:#1a9fff;opacity:.75;animation:fd-life linear forwards}
@keyframes fd-life{from{width:100%}to{width:0}}
.fd-toast.rare{background:linear-gradient(180deg,rgba(52,46,38,.97),rgba(29,27,25,.97));box-shadow:0 0 0 1px rgba(232,180,90,.35),0 10px 28px rgba(0,0,0,.6),0 0 22px rgba(224,160,60,.18)}
.fd-toast.rare .fd-k{color:#e8b65a}
.fd-toast.rare .fd-i img{box-shadow:0 0 0 1px rgba(255,219,150,.75),0 0 7px 2px rgba(232,170,74,.95),0 0 16px 5px rgba(212,150,60,.45)}
.fd-toast.rare .fd-i::after{content:"";position:absolute;inset:0;border-radius:2px;pointer-events:none;background:linear-gradient(115deg,transparent 35%,rgba(255,240,200,.6) 48%,transparent 60%) 0 0/300% 100% no-repeat;mix-blend-mode:screen;animation:fd-glint 1.6s .35s ease-in-out 2}
@keyframes fd-glint{from{background-position:130% 0}to{background-position:-60% 0}}
.fd-toast.rare::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 10% 20%,rgba(255,230,170,.5) 0 1px,transparent 1.6px),radial-gradient(circle at 34% 78%,rgba(255,230,170,.45) 0 1px,transparent 1.6px),radial-gradient(circle at 70% 14%,rgba(255,230,170,.4) 0 1px,transparent 1.6px),radial-gradient(circle at 92% 64%,rgba(255,230,170,.45) 0 1px,transparent 1.6px);animation:fd-twinkle 1.4s ease-in-out infinite alternate}
@keyframes fd-twinkle{from{opacity:.25}to{opacity:1}}
.fd-toast.perfect{box-shadow:0 0 0 1px rgba(26,159,255,.45),0 10px 28px rgba(0,0,0,.6),0 0 24px rgba(26,159,255,.25)}
.fd-toast.perfect .fd-k{color:#66c0f4}
.fd-toast.sum .fd-i img{object-fit:contain;padding:6px;box-sizing:border-box;background:#16121a}
@media (max-width:520px){.fd-toasts{right:8px;bottom:8px;left:8px;align-items:stretch}.fd-toast{width:auto;max-width:none}}
#fdOpenBtn .fd-badge{display:inline-block;margin-left:5px;padding:0 5px;border-radius:8px;background:#e8463a;color:#fff;font-size:10px;line-height:15px;vertical-align:1px}
#fdOpenBtn.fd-glow{animation:fd-glow 1.4s ease-in-out 4}
@keyframes fd-glow{50%{box-shadow:0 0 0 3px #ffd36e,0 0 18px #ffd36e}}
#fd-door{position:fixed;inset:0;z-index:2147483646;display:flex;align-items:center;justify-content:center;font:13px/1.3 "Trebuchet MS",Verdana,sans-serif;color:#262a2f}
#fd-door .fd-scrim{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 30%,rgba(30,40,52,.72),rgba(5,8,12,.92));animation:fd-fade .3s}
@keyframes fd-fade{from{opacity:0}}
#fd-door .fd-fridge{position:relative;width:min(980px,95vw);height:min(860px,94vh);border-radius:22px 22px 14px 14px;background:linear-gradient(90deg,#d9d6cd 0,#f4f2ec 7%,#fbfaf6 40%,#f1efe8 78%,#dedbd2 100%);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 2px 0 #fff,inset 0 -6px 18px rgba(0,0,0,.08);display:flex;flex-direction:column;overflow:hidden;transform-origin:0 50%;animation:fd-swing .5s cubic-bezier(.2,1.1,.3,1)}
@keyframes fd-swing{from{transform:perspective(1400px) rotateY(-28deg) scale(.96);opacity:0}}
#fd-door .fd-handle{position:absolute;right:16px;top:90px;width:16px;height:240px;border-radius:9px;background:linear-gradient(90deg,#8d9399,#eef1f4 45%,#a9afb5);box-shadow:-3px 4px 8px rgba(0,0,0,.25)}
#fd-door .fd-top{display:flex;align-items:center;gap:16px;padding:16px 58px 10px 26px}
#fd-door .fd-brand{padding:5px 12px;border-radius:5px;background:linear-gradient(180deg,#f8f9fa,#b7bdc3);box-shadow:inset 0 1px 0 #fff,0 1px 2px rgba(0,0,0,.3);font:bold 12px/1 Georgia,serif;letter-spacing:.2em;color:#4a5157}
#fd-door .fd-title{font:bold 26px/1 Impact,"Arial Black",sans-serif;letter-spacing:.04em;color:#2b3036}
#fd-door .fd-lcd{margin-left:auto;padding:6px 10px;border-radius:6px;background:#0d1a14;color:#6dff9e;font:bold 18px/1 "Courier New",monospace;box-shadow:inset 0 2px 6px rgba(0,0,0,.8);text-shadow:0 0 6px rgba(109,255,158,.7);min-width:92px;text-align:center}
#fd-door .fd-lcd small{display:block;font-size:8px;letter-spacing:.2em;color:#3faf6a;margin-top:2px}
#fd-door .fd-lcd.ajar{color:#ff6b5a;text-shadow:0 0 6px rgba(255,107,90,.8);animation:fd-blink 1s steps(2) infinite}
@keyframes fd-blink{50%{opacity:.35}}
#fd-door .fd-cap{padding:0 58px 0 26px;font-size:12px;color:#5d656d}
#fd-door .fd-bar{margin:6px 58px 10px 26px;height:8px;border-radius:4px;background:#d6d3cb;box-shadow:inset 0 1px 2px rgba(0,0,0,.2);overflow:hidden}
#fd-door .fd-bar i{display:block;height:100%;background:linear-gradient(90deg,#7fd3ff,#2e8fd8);border-radius:4px;transition:width .6s}
#fd-door .fd-body{flex:1;overflow:auto;padding:4px 58px 20px 26px;scrollbar-width:thin}
#fd-door section{margin:6px 0 14px}
#fd-door h3{display:inline-block;margin:6px 0 8px -4px;padding:3px 12px;font:bold 11px/1.4 "Courier New",monospace;letter-spacing:.16em;color:#333;transform:rotate(-1.2deg);background:repeating-linear-gradient(90deg,rgba(255,255,255,.25) 0 6px,transparent 6px 12px),var(--tape,#f3d77a);box-shadow:0 1px 2px rgba(0,0,0,.18);opacity:.92}
#fd-door .fd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:12px 10px}
#fd-door .fd-m{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;padding:2px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:12px;outline:none}
#fd-door .fd-m:focus-visible{box-shadow:0 0 0 2px #2e8fd8}
#fd-door .fd-m.drag{cursor:grabbing;z-index:5}
#fd-door .fd-m canvas{width:72px;height:72px}
#fd-door .fd-m b{font-size:10px;line-height:1.15;letter-spacing:.04em;text-align:center;color:#2f353b;max-width:104px}
#fd-door .fd-m.lock b{color:#8a9096}
#fd-door .fd-m .fd-note{position:absolute;left:52%;top:30px;width:92px;padding:6px 6px 7px;background:#fff59a;box-shadow:1px 2px 4px rgba(0,0,0,.25);font:11px/1.15 "Comic Sans MS","Chalkboard SE","Marker Felt",cursive;color:#4a3d00;transform:rotate(4deg);z-index:2;pointer-events:none}
#fd-door .fd-m.gap{cursor:default}
#fd-door .fd-m.gap .fd-dust{width:60px;height:60px;margin:6px;border-radius:14px;border:2px dashed rgba(120,110,90,.28);background:radial-gradient(circle at 40% 40%,rgba(150,140,110,.08),transparent 70%)}
#fd-door .fd-info{min-height:52px;margin:0 58px 0 26px;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.7);box-shadow:inset 0 1px 3px rgba(0,0,0,.12);font-size:13px;color:#3a4148}
#fd-door .fd-info b{font-size:14px;color:#22272c}
#fd-door .fd-info i{color:#7a828a;font-style:normal;font-size:11px;letter-spacing:.1em}
#fd-door .fd-foot{display:flex;gap:10px;align-items:center;padding:12px 58px 16px 26px}
#fd-door .fd-foot button{font:bold 12px/1 "Trebuchet MS",sans-serif;letter-spacing:.06em;padding:9px 14px;border-radius:8px;border:0;cursor:pointer;background:#e4e1d9;color:#30363c;box-shadow:inset 0 -2px 0 rgba(0,0,0,.12)}
#fd-door .fd-foot button:hover{background:#d9d6cc}
#fd-door .fd-foot .fd-close{margin-left:auto;background:#2b3036;color:#fff}
#fd-door .fd-foot .fd-def{position:relative;overflow:hidden}
#fd-door .fd-foot .fd-def i{position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(80,170,255,.45)}
`;
function css(doc) {
  if (doc.getElementById('fd-css')) return;
  const st = doc.createElement('style'); st.id = 'fd-css'; st.textContent = CSS; (doc.head || doc.documentElement).appendChild(st);
}

/* ------------------------------------------------------------ the toast
   if a game has gone fullscreen, the toast goes inside whatever is fullscreen
   (into the frame itself if a frame is), or nobody would see it */
function toastHost() {
  const fe = document.fullscreenElement || document.webkitFullscreenElement;
  let doc = document, parent = document.body;
  if (fe && fe.tagName === 'IFRAME') { try { if (fe.contentDocument && fe.contentDocument.body) { doc = fe.contentDocument; parent = doc.body; } } catch (e) {} }
  else if (fe) parent = fe;
  css(doc);
  let box = parent.querySelector(':scope > .fd-toasts');
  if (!box) { box = doc.createElement('div'); box.className = 'fd-toasts'; parent.appendChild(box); }
  return { doc, box };
}
const Q = []; let showing = 0;
function toast(a, opts) {
  if (!document.body) { if (a && BY[a.id]) { S.pending.push(a.id); write(); } return; }
  Q.push({ a, opts: opts || {} }); pump();
}
const TROPHY = '<svg viewBox="0 0 12 13" aria-hidden="true"><path d="M2.5 0h7v1.2H12v1.6c0 1.9-1.3 3.4-3 3.7-.5 1-1.3 1.7-2.3 1.9V10h2.1v1.4H2.2V10h2.1V8.4C3.3 8.2 2.5 7.5 2 6.5 1.3 6.2 0 4.7 0 2.8V1.2h2.5zM1.2 2.4v.4c0 1 .5 1.9 1.3 2.3V2.4zm9.6 0H9.5v2.7c.8-.4 1.3-1.3 1.3-2.3z"/></svg>';
function pump() {
  while (showing < 3 && Q.length) {
    const { a, opts } = Q.shift(); showing++;
    const { doc, box } = toastHost();
    const real = a && BY[a.id], rare = real && gpct(a) < 10, life = opts.life || 5600;
    const el = doc.createElement('div'); el.className = 'fd-toast' + (rare ? ' rare' : '') + (opts.sum ? ' sum' : '') + (opts.perfect ? ' perfect' : '');
    el.setAttribute('role', 'status');
    const ic = doc.createElement('div'); ic.className = 'fd-i'; const im = doc.createElement('img'); im.alt = '';
    im.src = real ? icon(a, false) : BASE + 'apple-touch-icon.png'; ic.appendChild(im);
    const tx = doc.createElement('div'); tx.className = 'fd-tx';
    const k = doc.createElement('div'); k.className = 'fd-k';
    k.innerHTML = TROPHY; k.appendChild(doc.createTextNode(opts.kicker ? (opts.sum ? opts.kicker : sent(opts.kicker)) : rare ? 'Rare Achievement Unlocked' : 'Achievement Unlocked'));
    const n = doc.createElement('div'); n.className = 'fd-n'; n.textContent = opts.title || (real ? tname(a) : '');
    const d = doc.createElement('div'); d.className = 'fd-d'; d.textContent = opts.text || (real ? sent(a.desc) : '');
    tx.append(k, n, d);
    const bar = doc.createElement('div'); bar.className = 'fd-bar'; bar.style.animationDuration = life + 'ms';
    el.append(ic, tx, bar);
    /* like steam: click one and it takes you to the list */
    el.addEventListener('click', () => { try { el.remove(); } catch (e) {} if (doc === document && !document.fullscreenElement) openView(); });
    box.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
    sfx(rare || opts.perfect ? 'poprare' : 'pop');
    setTimeout(() => { el.classList.add('out'); setTimeout(() => { el.remove(); showing--; pump(); }, 380); }, life);
  }
}

/* ------------------------------------------------------------ the button upstairs */
let btn = null;
function paintButton() {
  if (!btn) return;
  const n = Object.keys(S.got).filter(k => BY[k]).length;
  btn.innerHTML = 'the fridge door <span class="fd-badge">' + n + '/' + LIST.length + '</span>';
}
function addButton() {
  if (window.top !== window) return;
  css(document);
  btn = document.createElement('button'); btn.id = 'fdOpenBtn'; btn.type = 'button';
  btn.title = 'achievements: every magnet you\'ve earned on this site';
  btn.addEventListener('click', () => openView());
  /* start fetching the font and drawing icons the moment a mouse heads for it */
  btn.addEventListener('pointerenter', prewarm, { once: true });
  const box = document.getElementById('economyBox');
  if (!box) { btn = null; return; }
  box.appendChild(btn);
  paintButton();
}

/* ------------------------------------------------------------ the door */
let door = null, ajarT = 0, info = null, picked = null;
function isGot(a) { return !!S.got[a.id]; }
function openView() { if (S.view === 'door') openDoor(); else openSteam(); }
function openDoor() {
  if (door) return;
  closeSteam();
  css(document);
  door = document.createElement('div'); door.id = 'fd-door';
  door.innerHTML = `<div class="fd-scrim"></div><div class="fd-fridge" role="dialog" aria-label="the fridge door: achievements">
    <div class="fd-handle"></div>
    <div class="fd-top"><div class="fd-brand">FRIDGESFORSALE</div><div class="fd-title">THE FRIDGE DOOR</div><div class="fd-lcd"><span class="fd-temp">--</span><small>FRESH FOOD</small></div></div>
    <div class="fd-cap"></div><div class="fd-bar"><i></i></div>
    <div class="fd-body"></div>
    <div class="fd-info">hover a magnet. drag them around if you want, they stay where you put them.</div>
    <div class="fd-foot"><button class="fd-tidy" type="button">tidy the magnets</button><button class="fd-def" type="button"><i></i>hold to defrost</button><button class="fd-steamv" type="button">steam view</button><button class="fd-close" type="button">close the door</button></div>
  </div>`;
  document.body.appendChild(door);
  info = door.querySelector('.fd-info');
  door.querySelector('.fd-scrim').addEventListener('click', closeDoor);
  door.querySelector('.fd-close').addEventListener('click', closeDoor);
  door.querySelector('.fd-tidy').addEventListener('click', () => { S.pos = {}; write(); paintDoor(); sfx('stick'); });
  holdToDefrost(door.querySelector('.fd-def'));
  door.querySelector('.fd-steamv').addEventListener('click', () => { S.view = 'steam'; write(); closeDoor(true); openSteam(); });
  addEventListener('keydown', esc, true);
  paintDoor(); sfx('open');
  clearTimeout(ajarT); ajarT = setTimeout(() => { if (!door) return; door.querySelector('.fd-lcd').classList.add('ajar'); door.querySelector('.fd-temp').textContent = 'DOOR AJAR'; sfx('ajar'); }, 60000);
}
function esc(e) { if (e.key === 'Escape' && door) { e.stopPropagation(); closeDoor(); } }
function closeDoor(quiet) { if (!door) return; clearTimeout(ajarT); removeEventListener('keydown', esc, true); door.remove(); door = null; picked = null; if (!quiet) sfx('unlock'); }
function paintDoor() {
  if (!door) return;
  const got = LIST.filter(isGot), ft = got.reduce((s, a) => s + a.ft, 0), frac = ft / TOTAL;
  /* the more you've done, the colder it gets: 40°F empty, -4°F full */
  const tmp = door.querySelector('.fd-temp'); if (!tmp.closest('.ajar')) tmp.textContent = Math.round(40 - 44 * frac) + '°F';
  door.querySelector('.fd-cap').textContent = 'your fridge: ' + ft.toLocaleString() + ' of ' + TOTAL.toLocaleString() + ' cu ft · ' + got.length + ' of ' + LIST.length + ' magnets';
  door.querySelector('.fd-bar i').style.width = (frac * 100).toFixed(1) + '%';
  const body = door.querySelector('.fd-body'); const top = body.scrollTop; body.innerHTML = '';
  for (const [key, label, col] of AREAS) {
    const as = LIST.filter(a => a.area === key); if (!as.length) continue;
    const sec = document.createElement('section'); const h = document.createElement('h3'); h.textContent = label; h.style.setProperty('--tape', shade(col, 0.55)); sec.appendChild(h);
    const grid = document.createElement('div'); grid.className = 'fd-grid'; sec.appendChild(grid);
    for (const a of as) grid.appendChild(magnetEl(a));
    body.appendChild(sec);
  }
  body.scrollTop = top;
}
function magnetEl(a) {
  const got = isGot(a), m = document.createElement('div');
  if (a.hidden && !got) {
    /* the one that isn't there: a clean patch where a magnet used to be */
    m.className = 'fd-m gap'; m.innerHTML = '<div class="fd-dust"></div><b>&nbsp;</b>';
    m.addEventListener('pointerenter', () => { info.innerHTML = '<i>THERE\'S A CLEAN SPOT ON THE DOOR HERE</i>'; });
    return m;
  }
  m.className = 'fd-m ' + (got ? 'got' : 'lock'); m.tabIndex = 0;
  const cv = document.createElement('canvas'); cv.width = 144; cv.height = 144; paintMagnet(cv, a, got); m.appendChild(cv);
  const b = document.createElement('b'); b.textContent = got || !a.secret ? a.name : '? ? ?'; m.appendChild(b);
  if (!got) { const n = document.createElement('span'); n.className = 'fd-note'; n.textContent = a.secret ? a.hint : a.desc; n.style.transform = 'rotate(' + ((hash(a.id) % 9) - 4) + 'deg)'; n.style.display = 'none'; m.appendChild(n); }
  const r = (hash(a.id + 'r') % 11) - 5, p = S.pos[a.id] || [0, 0];
  m.style.transform = 'translate(' + p[0] + 'px,' + p[1] + 'px) rotate(' + r * 0.8 + 'deg)';
  const show = () => {
    const when = got ? new Date(S.got[a.id]).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : '';
    info.innerHTML = '';
    const t = document.createElement('b'); t.textContent = got || !a.secret ? a.name : '? ? ?';
    const d = document.createElement('div'); d.textContent = got ? a.desc : (a.secret ? 'secret. the note says: ' + a.hint : a.desc);
    const i = document.createElement('i'); i.textContent = (AREA[a.area].label + ' · ' + a.ft + ' CU FT' + (got ? ' · STUCK ON ' + when.toUpperCase() : ' · NOT YET'));
    info.append(t, document.createTextNode(' '), i, d);
    const note = m.querySelector('.fd-note'); if (note) note.style.display = '';
  };
  const hide = () => { const note = m.querySelector('.fd-note'); if (note && picked !== m) note.style.display = 'none'; };
  m.addEventListener('pointerenter', show); m.addEventListener('focus', show);
  m.addEventListener('pointerleave', hide); m.addEventListener('blur', hide);
  drag(m, a, r);
  return m;
}
function drag(m, a, r) {
  let sx = 0, sy = 0, ox = 0, oy = 0, on = false, moved = false;
  m.addEventListener('pointerdown', e => {
    if (e.button) return; on = true; moved = false; sx = e.clientX; sy = e.clientY; const p = S.pos[a.id] || [0, 0]; ox = p[0]; oy = p[1];
    m.setPointerCapture(e.pointerId); m.classList.add('drag');
  });
  m.addEventListener('pointermove', e => {
    if (!on) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    m.style.transform = 'translate(' + (ox + dx) + 'px,' + (oy + dy) + 'px) rotate(' + (r * 0.8 + dx * 0.05) + 'deg)';
  });
  const up = e => {
    if (!on) return; on = false; m.classList.remove('drag');
    if (moved) { S.pos[a.id] = [Math.round(ox + e.clientX - sx), Math.round(oy + e.clientY - sy)]; write(); m.style.transform = 'translate(' + S.pos[a.id][0] + 'px,' + S.pos[a.id][1] + 'px) rotate(' + r * 0.8 + 'deg)'; sfx('stick'); }
    else { picked = picked === m ? null : m; }
  };
  m.addEventListener('pointerup', up); m.addEventListener('pointercancel', up);
}
function holdToDefrost(b) {
  const bar = b.querySelector('i'); let t0 = 0, raf = 0;
  const step = () => {
    const k = Math.min(1, (performance.now() - t0) / 2200); bar.style.width = (k * 100) + '%';
    if (k >= 1) { stop(); defrost(); return; } raf = requestAnimationFrame(step);
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; bar.style.width = '0'; };
  b.addEventListener('pointerdown', e => { if (e.button) return; t0 = performance.now(); step(); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => { if (raf) stop(); }));
}
function defrost() {
  const keep = { visit: S.visit, seen: 1 };
  S = Object.assign(blank(), keep); S.wiped = true; write();
  unlock('defrost');
  paintButton(); paintDoor(); if (steam) paintSteam();
}

/* ------------------------------------------------------------ the steam page
   what the button opens now: a straight copy of steam's achievements page.
   MY ACHIEVEMENTS is the new steam client. GLOBAL ACHIEVEMENTS is the old community stats page.
   there's no server, so the "% of players" numbers are made up: the same every day, give or take a hair.
   the fridge door is still in here, one link away, and it's where the defrost lives. */
const STEAM_CSS = `
@font-face{font-family:"FD Sans";font-weight:100 1000;font-style:normal;font-display:swap;src:url("${BASE}ach/dmsans.woff2") format("woff2")}
#fd-steam{position:fixed;inset:0;z-index:2147483646;display:flex;justify-content:center;align-items:flex-start;padding:3vh 34px;box-sizing:border-box;font-family:"Motiva Sans","FD Sans",Arial,Helvetica,sans-serif;font-weight:430;line-height:normal;color:#dcdedf;text-align:left;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
#fd-steam *{box-sizing:border-box}
#fd-steam .st-scrim{position:absolute;inset:0;background:rgba(0,0,0,.76);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);animation:st-fade .18s ease-out}
@keyframes st-fade{from{opacity:0}}
#fd-steam .st-wrap{position:relative;width:min(1112px,100%);max-height:94vh;display:flex;animation:st-in .22s ease-out}
@keyframes st-in{from{opacity:0;transform:translateY(10px)}}
#fd-steam .st-win{flex:1;min-width:0;overflow-y:auto;overflow-x:hidden;background:#0e141b;box-shadow:0 0 0 1px #2d3036,0 24px 70px rgba(0,0,0,.7);scrollbar-width:thin;scrollbar-color:#3d4450 transparent}
#fd-steam .st-win::-webkit-scrollbar{width:10px}
#fd-steam .st-win::-webkit-scrollbar-thumb{background:#3d4450;border-radius:5px;border:2px solid #0e141b}
#fd-steam .st-x{position:absolute;top:13px;right:-22px;z-index:3;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:#383b42;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(0,0,0,.45);transition:background .15s}
#fd-steam .st-x:hover{background:#4b4f58}
#fd-steam .st-x svg{width:15px;height:15px;stroke:#9e9ead;stroke-width:2.6;stroke-linecap:round;fill:none}
#fd-steam .st-x:hover svg{stroke:#fff}
#fd-steam .st-head{position:relative;height:256px;padding:0 33px;overflow:hidden;background:#1a0807}
#fd-steam .st-art{position:absolute;inset:-40px;background:
  radial-gradient(ellipse 52% 70% at 60% 4%,rgba(232,62,34,.78),transparent 72%),
  radial-gradient(ellipse 40% 90% at 10% 100%,rgba(156,24,16,.9),transparent 70%),
  radial-gradient(ellipse 32% 64% at 94% 78%,rgba(120,16,44,.75),transparent 70%),
  repeating-linear-gradient(116deg,transparent 0 58px,rgba(255,178,150,.07) 58px 66px,transparent 66px 120px),
  linear-gradient(112deg,#260807,#430d0a 42%,#2c080c 72%,#150406);filter:blur(9px);animation:st-drift 26s ease-in-out infinite alternate}
@keyframes st-drift{to{transform:translate3d(-26px,6px,0) scale(1.04)}}
#fd-steam .st-ghost{position:absolute;right:10px;top:-90px;width:360px;height:680px;background:url("${BASE}fridge3.png") 50% 0/100% auto no-repeat;opacity:.5;filter:blur(5px);mix-blend-mode:screen;transform:rotate(-6deg);pointer-events:none}
#fd-steam .st-tint{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(12,3,4,.38))}
#fd-steam .st-game{position:relative;display:flex;align-items:center;gap:13px;height:92px;padding-top:49px}
#fd-steam .st-logo{flex:0 0 43px;width:43px;height:43px;border-radius:2px;background:#16121a url("${BASE}apple-touch-icon.png") 50% 50%/86% no-repeat;box-shadow:0 2px 8px rgba(0,0,0,.45)}
#fd-steam .st-name{font-size:29px;font-weight:700;letter-spacing:.005em;color:#fff;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 2px 12px rgba(0,0,0,.35)}
#fd-steam .st-prog{position:relative;margin-top:7px;height:80px;padding:19px 19px 0;border-radius:2px;background:rgba(255,255,255,.075)}
#fd-steam .st-pt{display:flex;justify-content:space-between;gap:12px;font-size:16.5px;line-height:20px;font-weight:700;letter-spacing:.01em;color:#dcdedf;text-transform:uppercase}
#fd-steam .st-bar{margin-top:12px;height:11px;border-radius:2px;background:#3d4450;overflow:hidden}
#fd-steam .st-bar i{display:block;height:100%;background:#1a9fff;transition:width .6s ease}
#fd-steam .st-prog.perfect .st-bar i{background:linear-gradient(90deg,#1a9fff,#9fdcff,#1a9fff);background-size:200% 100%;animation:st-shim 2.4s linear infinite}
#fd-steam .st-prog.perfect .st-pc::before{content:"";display:inline-block;width:12px;height:17px;margin-right:9px;vertical-align:-3px;background:linear-gradient(180deg,#5cc0ff,#1a9fff);clip-path:polygon(0 0,100% 0,100% 100%,50% 74%,0 100%)}
@keyframes st-shim{to{background-position:-200% 0}}
#fd-steam .st-tabs{position:relative;display:flex;justify-content:center;gap:4px;margin-top:18px}
#fd-steam .st-tabs button{height:41px;padding:0 22px;border:0;border-radius:21px;background:transparent;color:#dcdedf;font:700 16.5px/41px "Motiva Sans","FD Sans",Arial,sans-serif;letter-spacing:.01em;text-transform:uppercase;cursor:pointer;transition:background .15s,color .15s}
#fd-steam .st-tabs button:hover{color:#fff;background:rgba(255,255,255,.07)}
#fd-steam .st-tabs button.on{color:#fff;background:rgba(255,255,255,.15)}
#fd-steam .st-body{padding:11px 28px 24px}
#fd-steam .st-tools{display:flex;justify-content:flex-end}
#fd-steam .st-search{width:293px;height:56px;padding:0 14px;border:0;border-radius:3px;outline:none;background:#252a31;color:#dcdedf;font:430 17px "Motiva Sans","FD Sans",Arial,sans-serif}
#fd-steam .st-search::placeholder{color:#969696;font-style:italic;opacity:1}
#fd-steam .st-search:focus{background:#2b3038}
#fd-steam .st-list{margin-top:11px;display:flex;flex-direction:column;gap:11px}
#fd-steam .st-row{position:relative;display:flex;align-items:center;min-height:107px;padding:0 11px;background:#23262e}
#fd-steam .st-row.new{animation:st-new 2.6s ease-out}
@keyframes st-new{0%,18%{background:#38465a}100%{background:#23262e}}
#fd-steam .st-ico{position:relative;flex:0 0 64px;width:64px;height:64px;margin-right:11px}
#fd-steam .st-ico img,#fd-steam .st-ico canvas{display:block;width:64px;height:64px;border-radius:2px;box-shadow:0 0 5px rgba(0,0,0,.42)}
#fd-steam .st-ico canvas{image-rendering:pixelated}
#fd-steam .st-row.rare .st-ico img{box-shadow:0 0 0 1px rgba(255,219,150,.75),0 0 7px 2px rgba(232,170,74,.95),0 0 16px 5px rgba(212,150,60,.45)}
#fd-steam .st-row.rare .st-ico::after{content:"";position:absolute;inset:0;border-radius:2px;pointer-events:none;background:linear-gradient(115deg,transparent 35%,rgba(255,240,200,.55) 48%,transparent 60%) 0 0/300% 100% no-repeat;mix-blend-mode:screen;animation:st-glint 5.5s ease-in-out infinite}
@keyframes st-glint{0%,62%{background-position:130% 0}100%{background-position:-60% 0}}
#fd-steam .st-txt{flex:1;min-width:0;padding:12px 0 8px}
#fd-steam .st-n{font-size:20.8px;line-height:28px;font-weight:600;color:#dcdedf}
#fd-steam .st-d{font-size:16.3px;line-height:23px;color:#b8bcbf}
#fd-steam .st-p{font-size:16.3px;line-height:23px;color:#8b929a}
#fd-steam .st-r{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-end;gap:11px;margin-left:20px;text-align:right}
#fd-steam .st-when{font-size:17px;line-height:20px;color:#8b929a;white-space:nowrap}
#fd-steam .st-pb{width:267px;height:11px;border-radius:2px;background:#3d4450;overflow:hidden}
#fd-steam .st-pb i{display:block;height:100%;background:#1a9fff}
#fd-steam .st-rev{height:38px;padding:0 20px;border:0;border-radius:2px;background:rgba(255,255,255,.1);color:#dcdedf;font:500 15px "Motiva Sans","FD Sans",Arial,sans-serif;cursor:pointer}
#fd-steam .st-rev:hover{background:rgba(255,255,255,.2);color:#fff}
#fd-steam .st-relay .st-d{font-family:Consolas,"Courier New",monospace;letter-spacing:.05em;color:#7d838b}
#fd-steam .st-empty{padding:46px 0;text-align:center;font-size:16.5px;color:#8b929a}
#fd-steam .st-foot{display:flex;justify-content:flex-end;margin-top:22px}
#fd-steam .st-foot a{font-size:14px;color:#8b929a;text-decoration:none}
#fd-steam .st-foot a:hover{color:#dcdedf;text-decoration:underline}
#fd-steam .st-gl{display:block;font-family:Arial,Helvetica,sans-serif;font-weight:normal;-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto}
#fd-steam .st-gli{display:flex;justify-content:space-between;align-items:center;height:56px;padding:0 14px 0 12px;margin-bottom:20px;background:#0a0f15;font-size:13px;line-height:17px;color:#898989}
#fd-steam .st-gli b{font-weight:normal;color:#e1e1e1}
#fd-steam .st-gli a{color:#898989;text-decoration:none;cursor:pointer}
#fd-steam .st-gli a:hover{color:#fff;text-decoration:underline}
#fd-steam .st-glc{text-align:right}
#fd-steam .st-gr{display:flex;height:64px;margin-bottom:13px}
#fd-steam .st-gi{flex:0 0 64px;height:64px;margin-right:9px}
#fd-steam .st-gi img{display:block;width:64px;height:64px}
#fd-steam .st-gb{position:relative;flex:1;min-width:0;border:1px solid #17435c}
#fd-steam .st-gf{position:absolute;left:2px;top:2px;bottom:2px;background:#17435c}
#fd-steam .st-gt{position:absolute;left:7px;right:96px;top:16px}
#fd-steam .st-gt h3{margin:0;font:normal 16px/20px Arial,Helvetica,sans-serif;color:#c6d4df;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#fd-steam .st-gt h5{margin:0;font:normal 11px/14px Arial,Helvetica,sans-serif;color:#8f98a0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#fd-steam .st-gp{position:absolute;right:22px;top:26.5px;font:normal 13px/16px Arial,Helvetica,sans-serif;color:#66c0f4}
@media (max-width:760px){
  #fd-steam{padding:10px}
  #fd-steam .st-x{right:8px;top:8px;width:36px;height:36px}
  #fd-steam .st-head{height:auto;padding:0 14px 14px}
  #fd-steam .st-game{height:auto;padding:16px 40px 0 0}
  #fd-steam .st-logo{flex-basis:34px;width:34px;height:34px}
  #fd-steam .st-name{font-size:19px}
  #fd-steam .st-prog{height:auto;margin-top:14px;padding:12px 12px 13px}
  #fd-steam .st-pt{font-size:12.5px;line-height:16px}
  #fd-steam .st-bar{margin-top:9px;height:9px}
  #fd-steam .st-tabs{margin-top:12px}
  #fd-steam .st-tabs button{height:34px;padding:0 12px;font-size:12px;line-height:34px}
  #fd-steam .st-body{padding:10px 10px 18px}
  #fd-steam .st-search{width:100%;height:44px;font-size:15px}
  #fd-steam .st-row{flex-wrap:wrap;min-height:0;padding:10px}
  #fd-steam .st-ico{flex-basis:48px;width:48px;height:48px}
  #fd-steam .st-ico img,#fd-steam .st-ico canvas{width:48px;height:48px}
  #fd-steam .st-txt{flex-basis:calc(100% - 59px);padding:0}
  #fd-steam .st-n{font-size:16.5px;line-height:21px}
  #fd-steam .st-d,#fd-steam .st-p,#fd-steam .st-when{font-size:13.5px;line-height:18px}
  #fd-steam .st-r{flex-basis:100%;align-items:flex-start;margin:8px 0 0 59px;gap:7px}
  #fd-steam .st-pb{width:min(267px,100%)}
  #fd-steam .st-gt{right:62px}
  #fd-steam .st-gp{right:10px}
}
`;
const SMALL = new Set('a an the and but or nor for so yet as at by in of on to up via'.split(' '));
const KEEPN = { AKA: 'AKA', F5: 'F5', MISSINGNO: 'MissingNo' };
function tname(a) {
  if (a._t) return a._t;
  const w = a.name.split(' ');
  return (a._t = w.map((x, i) => {
    if (KEEPN[x]) return KEEPN[x];
    const l = x.toLowerCase();
    if (i && i < w.length - 1 && SMALL.has(l)) return l;
    return l.charAt(0).toUpperCase() + l.slice(1);
  }).join(' '));
}
const PROPER = [['diamond dolores', 'Diamond Dolores'], ['three cup nicky', 'Three Cup Nicky'], ['cold feet', 'Cold Feet'], ['cold start', 'Cold Start'], ['club freeze', 'Club Freeze'], ['september', 'September'], ['level 0', 'Level 0'], ['level 1', 'Level 1'], ['clement', 'Clement'], ['barry', 'Barry'], ['hank', 'Hank'], ['gus', 'Gus'], ['ren', 'Ren'], ['dogg', 'Dogg']];
function sent(s) {
  if (!s) return '';
  for (const [k, v] of PROPER) s = s.replace(new RegExp('\\b' + k + '\\b', 'g'), v);
  return s.charAt(0).toUpperCase() + s.slice(1);
}
/* the made-up global numbers. most come from how big the magnet is. some are jokes */
const JOKE = { proceed_anyway: 96.4, not_ren: 38.0, ren_fish: 3.8, all_six: 71.3, no_refunds: 88.2, brain_freeze: 64.0, lifted: 52.6, t1620: 4.2, birthday: 0.3, relay: 0.1, defrost: 0.8, missingno: 0.4, crime_spree: 0.9, vandal: 0.6, regular: 3.1, f5: 6.9, coils: 23.8 };
function gpct(a) {
  if (JOKE[a.id] != null) return JOKE[a.id];
  /* spread on a log scale inside a range picked by the magnet's size, like real unlock rates fall */
  const r = (hash(a.id + '%') % 1000) / 1000;
  const b = a.ft <= 5 ? [30, 80] : a.ft <= 10 ? [14, 55] : a.ft <= 15 ? [9, 38] : a.ft <= 25 ? [6.5, 32] : [2, 16];
  let p = Math.exp(Math.log(b[0]) + (Math.log(b[1]) - Math.log(b[0])) * r);
  if (a.secret) p *= 0.72;
  if (a.need) p *= 0.5;
  p *= 1 + 0.015 * Math.sin(Math.floor(now() / 864e5) * 0.7 + (hash(a.id) % 100));
  return Math.max(0.1, Math.min(99.9, p));
}
const pctTxt = p => p.toFixed(1) + '%';
const when = t => new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
/* the ones steam would draw a progress bar for: [how far, how far it has to go] */
function prog(a) {
  const j = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  switch (a.id) {
    case 'buyers_remorse': return [Math.round(S.counts.cs_spent || 0), 100000];
    case 'regular': return [(S.visit && S.visit.streak) || 0, 7];
    case 'f5': { let n = 0; try { n = +sessionStorage.getItem('fd-loads') || 0; } catch (e) {} return [n, 50]; }
    case 'full_album': { let g = (S.goals || {}).songs || 0; if (!g) { try { g = typeof songs !== 'undefined' && songs && songs.length || 0; } catch (e) {} } return g ? [(S.sets.songs || []).length, g] : null; }
    case 'full_set': return [(S.sets.variants || []).length, 13];
    case 'cold_feet': { const v = j('vendor_memory_v1'); return [(v && v.deaths) || 0, 7]; }
    case 'frequent_flyer': { const r = j('ffs_torture_rapsheet'); return [(r && r.arrests && r.arrests.length) || 0, 5]; }
  }
  return null;
}
/* icons: a badge on a backdrop, like a real game's. same badge per part of the site, a different backdrop per achievement */
const ICON = {};
function icon(a, locked) {
  const key = a.id + (locked ? ':l' : ':g'); if (ICON[key]) return ICON[key];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), col = AREA[a.area].col, h = hash(a.id), tone = ((h >>> 3) % 7 - 3) * 0.06;
  const bg = g.createLinearGradient(0, 0, 128, 128); bg.addColorStop(0, shade(col, -0.48 + tone)); bg.addColorStop(1, shade(col, -0.86));
  g.fillStyle = bg; g.fillRect(0, 0, 128, 128);
  g.save(); g.globalAlpha = 0.17; g.strokeStyle = g.fillStyle = shade(col, 0.55); g.lineWidth = 3;
  g.translate(64, 64); g.rotate(((h >>> 7) % 360) * Math.PI / 180);
  const kind = h % 5;
  if (kind === 0) for (let i = 0; i < 16; i++) { g.rotate(Math.PI / 8); g.beginPath(); g.moveTo(0, 0); g.lineTo(110, -10); g.lineTo(110, 10); g.closePath(); g.fill(); }
  else if (kind === 1) for (let r = 50; r < 104; r += 9) { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); }
  else if (kind === 2) for (let x = -104; x < 104; x += 13) { g.beginPath(); g.moveTo(x, -104); g.lineTo(x, 104); g.stroke(); }
  else if (kind === 3) for (let x = -96; x <= 96; x += 15) for (let y = -96; y <= 96; y += 15) { g.beginPath(); g.arc(x, y, 2.6, 0, Math.PI * 2); g.fill(); }
  else for (let i = -7; i <= 7; i++) { g.beginPath(); g.moveTo(i * 15 - 104, -104); g.lineTo(i * 15 + 104, 104); g.stroke(); g.beginPath(); g.moveTo(i * 15 + 104, -104); g.lineTo(i * 15 - 104, 104); g.stroke(); }
  g.restore();
  const R = 45;
  g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 10; g.shadowOffsetY = 3;
  const bd = g.createRadialGradient(50, 44, 4, 64, 64, R); bd.addColorStop(0, shade(col, 0.45 + tone)); bd.addColorStop(0.6, shade(col, tone)); bd.addColorStop(1, shade(col, -0.5));
  g.fillStyle = bd; g.beginPath(); g.arc(64, 64, R, 0, Math.PI * 2); g.fill(); g.restore();
  g.lineWidth = 3.5; g.strokeStyle = 'rgba(255,255,255,.82)'; g.beginPath(); g.arc(64, 64, R - 2, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 2; g.strokeStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(64, 64, R - 6.5, 0, Math.PI * 2); g.stroke();
  g.save(); g.translate(64, 65); g.strokeStyle = g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 4; g.shadowOffsetY = 1.5; glyph(g, a.area, 58); g.restore();
  const gl = g.createLinearGradient(0, 19, 0, 64); gl.addColorStop(0, 'rgba(255,255,255,.4)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gl; g.beginPath(); g.ellipse(64, 41, 33, 21, 0, 0, Math.PI * 2); g.fill();
  if (locked) {
    const im = g.getImageData(0, 0, 128, 128), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const y = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) * 0.5 + 16; d[i] = d[i + 1] = d[i + 2] = y; }
    g.putImageData(im, 0, 0);
  }
  return (ICON[key] = cv.toDataURL());
}
function hidIcon() {
  if (ICON._hid) return ICON._hid;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 128); bg.addColorStop(0, '#3b4048'); bg.addColorStop(1, '#1c1f25'); g.fillStyle = bg; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = g.fillStyle = '#a9afb6'; g.lineWidth = 9; g.lineCap = 'round';
  g.beginPath(); g.moveTo(45, 62); g.lineTo(45, 49); g.arc(64, 49, 19, Math.PI, 0); g.lineTo(83, 62); g.stroke();
  g.beginPath(); if (g.roundRect) g.roundRect(34, 58, 60, 44, 7); else g.rect(34, 58, 60, 44); g.fill();
  g.fillStyle = '#262a31'; g.beginPath(); g.arc(64, 75, 7, 0, Math.PI * 2); g.fill(); g.fillRect(61, 77, 6, 14);
  return (ICON._hid = cv.toDataURL());
}
const GARB = '▓▒░█▌▐▄▀■▪';
function garble() { let s = ''; for (let i = 0; i < 30; i++) s += Math.random() < 0.16 ? ' ' : GARB[Math.random() * GARB.length | 0]; return s; }

let steam = null, stTab = 'my', stQ = '', stHidden = false, stTick = 0;
function steamCss() {
  if (document.getElementById('fd-steam-css')) return;
  const st = document.createElement('style'); st.id = 'fd-steam-css'; st.textContent = STEAM_CSS; (document.head || document.documentElement).appendChild(st);
}
function prewarm() {
  steamCss();
  try { if (document.fonts) { document.fonts.load('600 20px "FD Sans"'); document.fonts.load('italic 430 17px "FD Sans"'); } } catch (e) {}
  [BASE + 'fridge3.png', BASE + 'apple-touch-icon.png'].forEach(u => { const im = new Image(); im.src = u; });
  /* draw the icons a few at a time while the browser has nothing better to do */
  const todo = []; LIST.forEach(a => { todo.push([a, !S.got[a.id]]); if (!S.got[a.id]) todo.push([a, false]); });
  const idle = window.requestIdleCallback || (f => setTimeout(f, 16));
  const step = () => { try { for (let n = 0; n < 6 && todo.length; n++) { const [a, l] = todo.shift(); icon(a, l); } hidIcon(); } catch (e) { return; } if (todo.length) idle(step); };
  idle(step);
}
function openSteam() {
  if (steam) return;
  closeDoor(true); css(document); steamCss();
  steam = document.createElement('div'); steam.id = 'fd-steam';
  steam.innerHTML = `<div class="st-scrim"></div>
  <div class="st-wrap" role="dialog" aria-label="fridgesforsale.fun achievements">
    <div class="st-win">
      <div class="st-head"><div class="st-art"></div><div class="st-ghost"></div><div class="st-tint"></div>
        <div class="st-game"><div class="st-logo"></div><div class="st-name">fridgesforsale.fun</div></div>
        <div class="st-prog"><div class="st-pt"><span class="st-earned"></span><span class="st-pc"></span></div><div class="st-bar"><i></i></div></div>
        <div class="st-tabs" role="tablist"><button type="button" role="tab" data-t="my">My Achievements</button><button type="button" role="tab" data-t="global">Global Achievements</button></div>
      </div>
      <div class="st-body">
        <div class="st-tools"><input class="st-search" type="text" placeholder="Search" spellcheck="false" autocomplete="off" aria-label="search achievements"></div>
        <div class="st-list"></div>
        <div class="st-foot"><a href="#" class="st-door">open the fridge door instead</a></div>
      </div>
    </div>
    <button class="st-x" type="button" aria-label="close"><svg viewBox="0 0 16 16"><path d="M2 2L14 14M14 2L2 14"/></svg></button>
  </div>`;
  document.body.appendChild(steam);
  steam.querySelector('.st-scrim').addEventListener('click', closeSteam);
  steam.querySelector('.st-x').addEventListener('click', closeSteam);
  steam.querySelectorAll('.st-tabs button').forEach(b => b.addEventListener('click', () => { if (stTab === b.dataset.t) return; stTab = b.dataset.t; paintSteam(); steam.querySelector('.st-win').scrollTop = 0; }));
  const q = steam.querySelector('.st-search'); q.value = stQ;
  q.addEventListener('input', () => { stQ = q.value.trim().toLowerCase(); paintList(); });
  /* the page has its own typed secrets: keep the search box's keys to the search box */
  ['keydown', 'keypress', 'keyup'].forEach(ev => q.addEventListener(ev, e => { if (e.key !== 'Escape') e.stopPropagation(); }));
  steam.querySelector('.st-door').addEventListener('click', e => { e.preventDefault(); S.view = 'door'; write(); closeSteam(); openDoor(); });
  addEventListener('keydown', stEsc, true);
  paintSteam();
}
function stEsc(e) {
  if (e.key !== 'Escape' || !steam) return;
  e.stopPropagation();
  const q = steam.querySelector('.st-search');
  if (document.activeElement === q && q.value) { q.value = ''; stQ = ''; paintList(); return; }
  closeSteam();
}
function closeSteam() {
  if (!steam) return;
  removeEventListener('keydown', stEsc, true); clearInterval(stTick); stTick = 0;
  steam.remove(); steam = null; stQ = '';
}
function paintSteam(flash) {
  if (!steam) return;
  const n = LIST.filter(a => S.got[a.id]).length;
  steam.querySelector('.st-earned').textContent = n + ' of ' + LIST.length + ' achievements earned';
  steam.querySelector('.st-pc').textContent = '(' + Math.round(n / LIST.length * 100) + '%)';
  steam.querySelector('.st-bar i').style.width = (n / LIST.length * 100).toFixed(2) + '%';
  steam.querySelector('.st-prog').classList.toggle('perfect', n === LIST.length);
  steam.querySelectorAll('.st-tabs button').forEach(b => { const on = b.dataset.t === stTab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
  paintList(flash);
}
function paintList(flash) {
  if (!steam) return;
  const box = steam.querySelector('.st-list'), win = steam.querySelector('.st-win'), top = win.scrollTop;
  clearInterval(stTick); stTick = 0;
  box.innerHTML = ''; box.className = 'st-list' + (stTab === 'global' ? ' st-gl' : '');
  const q = stQ, hit = (...xs) => !q || xs.some(x => x && x.toLowerCase().includes(q));
  const hidden = a => (a.secret || a.hidden) && !S.got[a.id];
  let shown = 0;
  if (stTab === 'my') {
    const got = LIST.filter(a => S.got[a.id]).sort((x, y) => S.got[y.id] - S.got[x.id] || LIST.indexOf(x) - LIST.indexOf(y));
    const open = LIST.filter(a => !S.got[a.id] && !(a.secret || a.hidden)).sort((x, y) => gpct(y) - gpct(x));
    const hid = LIST.filter(hidden).sort((x, y) => gpct(y) - gpct(x));
    for (const a of got) if (hit(tname(a), sent(a.desc))) { box.appendChild(myRow(a, 1, flash === a.id)); shown++; }
    for (const a of open) if (hit(tname(a), sent(a.desc))) { box.appendChild(myRow(a, 0)); shown++; }
    const peek = stHidden ? hid.filter(a => hit('hidden achievement', sent(a.hint))) : [];
    if (hid.length && (!q || hit('hidden achievements remaining') || peek.length)) { box.appendChild(hidRow(hid.length)); shown++; }
    for (const a of peek) { box.appendChild(myRow(a, 0, 0, 1)); shown++; }
  } else {
    box.appendChild(glInfo());
    for (const a of LIST.slice().sort((x, y) => gpct(y) - gpct(x))) {
      const h = hidden(a);
      if (!hit(h ? 'hidden achievement' : tname(a), h ? '' : sent(a.desc))) continue;
      box.appendChild(glRow(a, h)); shown++;
    }
  }
  if (!shown) { const e = document.createElement('div'); e.className = 'st-empty'; e.textContent = 'No achievements match your search.'; box.appendChild(e); }
  win.scrollTop = top;
  if (box.querySelector('.st-relay')) { relayTick(); stTick = setInterval(relayTick, 110); }
}
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function myRow(a, got, isNew, peek) {
  const r = el('div', 'st-row' + (got ? '' : ' lock')); r.dataset.id = a.id;
  const p = gpct(a);
  if (got && p < 10) r.classList.add('rare');
  if (isNew) r.classList.add('new');
  const ic = el('div', 'st-ico');
  if (peek && a.hidden) { const cv = el('canvas'); cv.width = cv.height = 32; ic.appendChild(cv); r.classList.add('st-relay'); }
  else { const im = el('img'); im.alt = ''; im.src = icon(a, !got); ic.appendChild(im); }
  const tx = el('div', 'st-txt');
  tx.append(el('div', 'st-n', peek ? 'Hidden Achievement' : tname(a)), el('div', 'st-d', peek ? (a.hidden ? garble() : sent(a.hint)) : sent(a.desc)), el('div', 'st-p', pctTxt(p) + ' of players have this achievement'));
  r.append(ic, tx);
  const pr = peek ? null : prog(a);
  if (got || (pr && pr[1])) {
    const rt = el('div', 'st-r');
    if (got) rt.appendChild(el('div', 'st-when', 'Unlocked ' + when(S.got[a.id])));
    if (pr && pr[1]) {
      if (!got) rt.appendChild(el('div', 'st-when', Math.min(pr[0], pr[1]).toLocaleString('en-US') + ' / ' + pr[1].toLocaleString('en-US')));
      const b = el('div', 'st-pb'), i = el('i'); i.style.width = (got ? 100 : Math.min(100, pr[0] / pr[1] * 100)).toFixed(2) + '%'; b.appendChild(i); rt.appendChild(b);
    }
    r.appendChild(rt);
  }
  return r;
}
function hidRow(n) {
  const r = el('div', 'st-row st-hidrow'), ic = el('div', 'st-ico'), im = el('img'); im.alt = ''; im.src = hidIcon(); ic.appendChild(im);
  const tx = el('div', 'st-txt'); tx.append(el('div', 'st-n', n + ' hidden achievement' + (n === 1 ? '' : 's') + ' remaining'), el('div', 'st-d', 'Details for each achievement will be revealed once unlocked'));
  const rt = el('div', 'st-r'), b = el('button', 'st-rev', stHidden ? 'Hide' : 'Reveal'); b.type = 'button';
  b.addEventListener('click', () => { stHidden = !stHidden; paintList(); });
  rt.appendChild(b); r.append(ic, tx, rt);
  return r;
}
function glInfo() {
  const d = el('div', 'st-gli');
  d.innerHTML = '<div>Total achievements: <b></b><br><a href="#">Compare these achievements to your own</a></div><div class="st-glc">% of all<br>players</div>';
  d.querySelector('b').textContent = LIST.length;
  d.querySelector('a').addEventListener('click', e => { e.preventDefault(); stTab = 'my'; paintSteam(); steam.querySelector('.st-win').scrollTop = 0; });
  return d;
}
function glRow(a, h) {
  const p = gpct(a), r = el('div', 'st-gr'); r.dataset.id = a.id;
  const gi = el('div', 'st-gi'), im = el('img'); im.alt = ''; im.src = h ? hidIcon() : icon(a, false); gi.appendChild(im);
  const gb = el('div', 'st-gb'), gf = el('div', 'st-gf'); gf.style.width = 'calc((100% - 4px) * ' + (p / 100).toFixed(4) + ')';
  const gt = el('div', 'st-gt'); gt.append(el('h3', '', h ? 'Hidden Achievement' : tname(a)), el('h5', '', h ? '' : sent(a.desc)));
  gb.append(gf, el('div', 'st-gp', pctTxt(p)), gt); r.append(gi, gb);
  return r;
}
function relayTick() {
  if (!steam) return;
  steam.querySelectorAll('.st-relay').forEach(r => {
    const cv = r.querySelector('canvas'), g = cv.getContext('2d'), im = g.createImageData(32, 32);
    for (let i = 0; i < im.data.length; i += 4) { const v = Math.random() * 190 | 0; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
    g.putImageData(im, 0, 0);
    r.querySelector('.st-d').textContent = garble();
  });
}

/* ------------------------------------------------------------ catching up from the games' own saves */
function backfill() {
  const j = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const found = [];
  const q = id => { if (BY[id] && !S.got[id]) { S.got[id] = now(); found.push(id); } };
  const f = name => { if (!S.flags[name]) S.flags[name] = now(); };
  const P = j('fridgepalace_v1');
  if (P) {
    for (const k in (P.eggs || {})) if (EGGS[k]) q(EGGS[k]);
    if (P.eggs && P.eggs.regular) f('gus_family');
    const H = P.heist || {};
    if (H.runs > 0 || H.robbedAt > 0) q('everybody_down');
    if (H.deaths > 0) q('out_of_coolant');
    if (H.totalStolen > 0) q('front_door');
    if (H.clementDead) q('knew_how');
  }
  const V = j('vendor_memory_v1');
  if (V) {
    if (V.deaths > 0) q('no_refunds');
    if (V.sevenSeen || V.deaths >= 7) q('cold_feet');
    if (V.escaped > 0) q('got_out');
    if (V.tagModeWins > 0) q('six_tags');
    if (V.relationship === 'together' || V.lastRoute) f('vn_done');
  }
  const F = j('fridgefish_v1');
  if (F && F.dex) {
    const dex = F.dex;
    if (dex.ren38) q('ren_fish');
    if (dex.leviathan) q('leviathan');
    if (dex.hank) f('fish_hank');
    if (['freon_fry', 'void_eel', 'absolute_zero', 'unplugged', 'static_snapper'].some(id => dex[id])) q('missingno');
    if (dex.leviathan) q('abyss');
  }
  const R = j('ffs_torture_rapsheet');
  if (R && R.arrests) {
    if (R.arrests.length >= 5 || (R.closed || []).some(c => c.arrests && c.arrests.length >= 5)) q('frequent_flyer');
  }
  if (found.length) write();
  return found;
}

/* ------------------------------------------------------------ the fridge itself: visits, reloads, the clock */
function arrive() {
  const t = new Date();
  /* REGULAR: seven days running */
  const today = day(), yest = day(now() - 864e5), v = S.visit || { last: null, streak: 0 };
  if (v.last !== today) { v.streak = v.last === yest ? v.streak + 1 : 1; v.last = today; S.visit = v; write(); }
  if (v.streak >= 7) unlock('regular');
  /* F5: fifty loads in one sitting (this tab) */
  try { const n = (+sessionStorage.getItem('fd-loads') || 0) + 1; sessionStorage.setItem('fd-loads', n); if (n >= 50) unlock('f5'); } catch (e) {}
  if (t.getMonth() === 8 && t.getDate() === 28) setTimeout(() => unlock('birthday'), 3500);
  if (location.protocol === 'http:') setTimeout(() => unlock('proceed_anyway'), 2200);
}

/* ------------------------------------------------------------ the back of the fridge */
function coils() {
  addEventListener('keydown', e => {
    const k = (e.key || '').toLowerCase(), mod = e.ctrlKey || e.metaKey;
    if (e.key === 'F12' || (mod && e.shiftKey && 'ijcke'.includes(k) && k) || (mod && e.altKey && 'ijc'.includes(k) && k) || (mod && k === 'u')) unlock('coils');
  }, true);
  window.coils = () => { unlock('coils'); return 'ow. hot.'; };
  try {
    console.log('%c\n   ________\n  |  ____  |\n  | |    | |   you found the back of the fridge.\n  | |____| |   dont touch the coils.\n  |  ____  |\n  | |    | |   (if you have to: coils())\n  |_|____|_|\n', 'font:12px/1.2 monospace;color:#6fb7ff');
  } catch (e) {}
}

/* ------------------------------------------------------------ the api */
const ACH = window.ACH = {
  hit: id => unlock(id),
  flag,
  count,
  collect,
  egg: name => { const id = EGGS[name]; if (name === 'regular') flag('gus_family'); return id ? unlock(id) : false; },
  has: id => !!S.got[id],
  open: () => openView(),
  close: () => { closeDoor(); closeSteam(); },
  list: () => LIST.map(a => Object.assign({ got: S.got[a.id] || 0 }, a)),
  /* for a page that's about to navigate away: unlock now, show it next time */
  later: id => { if (BY[id] && !S.got[id]) { S.got[id] = now(); S.pending.push(id); write(); paintButton(); combos(); } },
  /* show what later() saved up, now (somewhere that hid the page just gave it back) */
  flush: kicker => { const p = S.pending.splice(0); write(); p.forEach(id => BY[id] && toast(BY[id], { kicker: kicker || 'while you were out' })); },
  _state: () => S, _total: TOTAL,
};
window.ach = ACH.hit;

function start() {
  addButton();
  coils();
  const fresh = !S.seen;
  const found = backfill();
  if (found.length) {
    combos();
    const a = { id: 'sum', area: 'fridge', ft: found.reduce((s, id) => s + BY[id].ft, 0), secret: 0 };
    toast(a, { sum: 1, kicker: 'fridgesforsale.fun', title: found.length + (found.length === 1 ? ' Achievement Unlocked' : ' Achievements Unlocked'), text: fresh ? 'You earned these before anything was counting. Click to see them.' : 'Picked up from your game saves. Click to see them.', life: 7000 });
    if (btn) btn.classList.add('fd-glow');
  }
  if (!S.seen) { S.seen = 1; write(); }
  /* things that happened on the way out of the last page */
  if (S.pending.length) { const p = S.pending.splice(0); write(); setTimeout(() => p.forEach(id => BY[id] && toast(BY[id], { kicker: 'while you were out' })), 1500); }
  arrive();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
