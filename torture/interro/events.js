/* ============================================================
   INTERROGATION ROOM 2: what happens to the room.
   the power going (a storm, the wiring City Hall never fixed, the
   4:20 broadcast overloading the observation room, coffee where
   it shouldn't be) and the generator catching two or three
   exchanges later. somebody's phone going off mid-sentence. the
   captain on the intercom. the lab on speakerphone. the wrong
   person opening the door. the fire alarm, which empties the room
   and leaves you cuffed to the table for a minute with everything
   in reach. a detective whose temper redlines trying to flip the
   table, which is bolted to the floor. the first time. and the
   rights: if nobody read you yours and you say so, the captain
   hears about it.

   about one night in three gets interrupted. the game picks what
   and when; whoever is playing the detectives plays what they
   make of it.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var EV = TR.ev = { q: null, visitor: null, alone: false, doorOpen: 0 };
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here'; }); }
  /* the special people in the room (the psychiatrist alone with him, his good lawyer, the polygraph running): nothing
     interrupts that */
  function scene() { var s = S(); return !!(s && (s.psych && s.psych.here || s.cel && s.cel.here || s.poly && s.poly.on || TR.people && TR.people.alone)); }
  EV.scene = scene;
  function now() { return performance.now(); }
  var CAPT = 'CAPT. HALLORAN (INTERCOM)', CAPTCOL = '#f0b060';

  /* ---------------- tonight's plan: whether anything interrupts, and when; whether it's storming */
  var KINDS = [['phone', 30], ['icom', 24], ['lab', 15], ['door', 19], ['fire', 12]];
  function weighted() { var t = 0, i; for (i = 0; i < KINDS.length; i++) t += KINDS[i][1]; var r = Math.random() * t; for (i = 0; i < KINDS.length; i++) { r -= KINDS[i][1]; if (r <= 0) return KINDS[i][0]; } return 'phone'; }
  EV.init = function (s) {
    /* a night set up from the console, to check something without waiting on the dice. before an arrest:
       localStorage.setItem('ffs_torture_force', 'fire')   (or several at once: 'keys,tape,cuffkey'). used up by the
       next interrogation that starts (the opener is exchange 1, his first answer exchange 2).
       fire phone icom lab door: that interruption right after his first answer (only one: the first in that order).
       dark: the power goes after his second answer. storm: a stormy night. tape: side A nearly used up.
       rights: nobody reads them. flip: the table, in the answer to his second (bolted), and again two later.
       keys: the next one to answer him comes round and looms. cuffkey: the little key is the third thing under the
       table. pen: a pen on the table, in reach */
    if (s.intr === undefined && !s.force) {
      var fz = ''; try { fz = localStorage.getItem('ffs_torture_force') || ''; if (fz) localStorage.removeItem('ffs_torture_force'); } catch (e) {}
      s.force = {}; String(fz).toLowerCase().split(/[^a-z]+/).forEach(function (k) { if (k) s.force[k] = true; });
      if (fz) try { console.info('[interrogation] tonight is set up: ' + Object.keys(s.force).join(', ')); } catch (e) {}
      var fk = ['fire', 'phone', 'icom', 'lab', 'door'].filter(function (k) { return s.force[k]; })[0];
      if (fk) s.intr = { at: 2, kind: fk, done: false };
      if (s.force.storm) s.storm = true;
      if (s.force.dark || s.force.power) s.force.cutAt = 3;
      if (s.force.tape && s.tape) s.tape.used = Math.max(s.tape.used, 41);
    }
    /* stage 4ba: Madame Starling's last column, written for this arrest. more often than not, she's right. a console
       setup wins over her (the word "prophecy" makes her right for sure) */
    if (!s.prophecy) {
      var pp = null; try { pp = JSON.parse(localStorage.getItem('ffs_torture_prophecy') || 'null'); } catch (e) {}
      if (pp && s.case && pp.for === s.case.n) {
        try { localStorage.removeItem('ffs_torture_prophecy'); } catch (e) {}
        var fset = s.force && Object.keys(s.force).filter(function (k) { return k !== 'prophecy' && k !== 'cutAt'; }).length;
        var come = s.force && s.force.prophecy ? true : !fset && Math.random() < 0.6;
        s.prophecy = { kind: pp.kind, forced: come };
        if (come) {
          if (/^(fire|phone|icom|lab|door)$/.test(pp.kind) && (s.intr === undefined || s.intr === null)) s.intr = { at: 3 + Math.floor(Math.random() * 4), kind: pp.kind, done: false };
          if (pp.kind === 'storm') s.storm = true;
          if (pp.kind === 'dark') { s.force = s.force || {}; s.force.cutAt = 4 + Math.floor(Math.random() * 3); }
        }
      }
    }
    if (s.intr === undefined) s.intr = Math.random() < 0.34 ? { at: 4 + Math.floor(Math.random() * 10), kind: weighted(), done: false } : null;
    if (s.storm == null) s.storm = Math.random() < 0.18;
    if (!s.power) s.power = { out: false, cuts: 0 };
    if (!s.rights) s.rights = { plan: s.force && s.force.rights ? 'forget' : Object.keys(s.keys).some(function (k) { return s.keys[k].role === 'book'; }) ? 'read' : Math.random() < 0.6 ? 'read' : 'forget', read: null, called: null, late: false };
    room.storm = !!s.storm;
    thunderAt = now() + rnd(8000, 30000);
    if (s.power.out) { room.powerCut(); }
  };
  /* the lab results, decided when they're called in, kept for the night */

  /* ---------------- quiet: a few seconds where nobody's looking at your hands (the tape being flipped, a phone call,
     the captain on the box), or longer (the dark; the room empty while the alarm goes) */
  EV.quiet = function (kind, secs) { EV.q = { kind: kind, until: now() + secs * 1000 }; if (TR.keys && TR.keys.quietChanged) TR.keys.quietChanged(); };
  EV.quietNow = function () {
    var s = S(); if (!s || s.done) return null;
    if (EV.alone || !dets().length && D.here().length === 0 && !s.lawyer) return { kind: 'alone', risk: 0 };
    if (TR.people && TR.people.alone) return { kind: 'alone', risk: 0 };
    /* stage 4b: nobody but the refrigerator. it doesn't have eyes */
    var ds = dets(); if (ds.length && ds.every(function (q) { return q.p.fridge; }) && D.here().every(function (q) { return q.p.fridge || q.state !== 'here'; })) return { kind: 'fridge', risk: 0.02 };
    if (EV.q && now() < EV.q.until) return { kind: EV.q.kind, risk: 0.07, left: (EV.q.until - now()) / 1000 };
    if (room.power === false) return { kind: 'dark', risk: 0.17 };
    return null;
  };
  EV.doorOpenNow = function () { return room.door.open > 0.5; };

  /* ---------------- after every exchange, in order: the generator, the weather, an interruption, the captain */
  EV.after = function (next) {
    var s = S(); if (!s || s.done) return next();
    var steps = [restoreCheck, chanceCut, rightsCheck, interruptCheck];
    (function run(i) { if (i >= steps.length || !S() || S().done) return next(); steps[i](function () { run(i + 1); }); })(0);
  };

  /* ---------------- the power */
  var DARK = { bad: ['Oh, perfect. Perfect.', 'Nobody move. Especially you.'], good: ['Okay. Everybody stay calm. It\'s just the power.', 'It\'s okay. It\'s the building. It does this.'], burned: ['Twenty years. The lights go every winter.', 'City Hall. Every single time.'], book: ['For the record, the power has failed. The recorder has stopped.', 'The power has failed. Nobody move.'], dirty: ['Well. Now it\'s just us.', 'Huh. Lights out. Camera too.'], truecrime: ['Oh my god. This is so atmospheric.', 'Okay this is the scariest thing that\'s ever happened to me and I love it.'] };
  var BACK = { bad: ['About time.', 'Generator. Finally.'], good: ['There we go. Everybody okay?', 'Lights. Okay. Good.'], burned: ['Generator. Took its sweet time.', 'And we\'re back. Hooray.'], book: ['Power restored. Recording resumes.', 'For the record: the power has been restored.'], dirty: ['Shame.', 'Lights. Party\'s over.'], truecrime: ['Aww. I liked it dark.', 'Okay, we\'re back. That was incredible.'] };
  var CAUSE = { storm: 'the storm takes the power out', wiring: 'the building\'s wiring gives out (City Hall never fixed it)', broadcast: 'whatever played on the glass overloads something in the observation room', coffee: 'coffee shorts the power strip under the table and trips the breaker', vigilante: 'somebody pulled the breaker' };
  EV.cut = function (cause, quietly) {
    var s = S(); if (!s || s.done || room.power === false) return false;
    room.powerCut();
    if (TR.poly && TR.poly.on && s.poly && s.poly.on) setTimeout(function () { TR.poly.void('power'); }, 600);
    var n = s.turns.length;
    s.power = { out: true, cause: cause, at: n, back: n + 2 + (Math.random() < 0.5 ? 1 : 0), cuts: (s.power.cuts || 0) + 1, chance: !!s.power.chance };
    var x = X();
    x.mark('POWER FAILURE', 'dark');
    x.notes.push('THE POWER WENT OUT: ' + (CAUSE[cause] || cause) + '. Red emergency light only; the recorder and the corner camera are dead');
    if (TR.cctv) TR.cctv.shot('lights', { dur: 2.2, nosigAfter: 0.35, nosig: false });
    if (!quietly) { var d = dets()[0]; if (d) { D.mood(d, d.p.role === 'truecrime' ? 'amused' : 'annoyed'); x.bark(d, pick(DARK[d.p.role] || DARK.burned), { delay: 900, why: 'dark' }); } }
    if (TR.keys && TR.keys.quietChanged) TR.keys.quietChanged();
    x.save();
    return true;
  };
  function restoreCheck(next) {
    var s = S(); if (!s.power || !s.power.out || s.turns.length < s.power.back) return next();
    room.powerOn(); s.power.out = false;
    T.recorder(s.recorder);
    var x = X(), d = dets()[0];
    setTimeout(function () {
      x.mark('POWER RESTORED', '');
      if (!d) return next();
      var dur = x.bark(d, pick(BACK[d.p.role] || BACK.burned), { delay: 200 });
      setTimeout(next, 200 + dur * 1000 + 300);
    }, 1500);
  }
  function chanceCut(next) {
    var f = S().force; if (f && f.cutAt && S().turns.length >= f.cutAt && room.power !== false) { f.cutAt = 0; setTimeout(function () { EV.cut(S().storm ? 'storm' : 'wiring'); setTimeout(next, 2200); }, 300); return; }
    /* once a night at most, and never right after the lights came back */
    var s = S(); if (room.power === false || s.turns.length < 5 || s.power.chance || s.power.at != null && s.turns.length - s.power.at < 6 || s.lawyer && s.lawyer.here || s.psych && s.psych.here || s.cel && s.cel.here || s.intr && !s.intr.done && s.intr.at <= s.turns.length + 1) return next();
    if (Math.random() < (s.storm ? 0.05 : 0.012)) { s.power.chance = true; if (s.storm) room.thunder(1.3); setTimeout(function () { EV.cut(s.storm ? 'storm' : 'wiring'); setTimeout(next, 2200); }, s.storm ? 900 : 200); return; }
    next();
  }
  /* 4:20: now and then the broadcast takes the power with it */
  EV.doggCut = 0.25;
  EV.afterDogg = function () { var s = S(); if (!s || s.done || room.power === false) return; if (Math.random() < EV.doggCut) setTimeout(function () { EV.cut('broadcast'); }, 1800); };

  /* the storm, outside: thunder through the walls now and then */
  var thunderAt = 0;
  EV.tick = function () {
    var s = S(); if (!s || !s.storm || s.done) return;
    if (now() > thunderAt) { thunderAt = now() + rnd(22000, 70000); room.thunder(rnd(0.5, 1.2)); }
  };

  /* ---------------- the rights. read, or not; and what happens when you call it */
  var RIGHTS = 'You have the right to remain silent. Anything you say can and will be used against you in a court of law. You have the right to an attorney. If you cannot afford one, one will be appointed for you. Do you understand these rights?';
  EV.RIGHTS = RIGHTS;
  EV.rightsRead = function (by) { var s = S(); if (!s || s.rights.read != null) return; s.rights.read = s.turns.length; s.rights.by = by || null; if (s.rights.called != null) s.rights.late = true; };
  EV.readsRights = function (text) { var t = String(text || '').toLowerCase(); return /right to remain silent/.test(t) && /(attorney|lawyer|court of law|used against you)/.test(t); };
  /* you said it: nobody read them. it goes up to the captain after they've answered you */
  EV.callRights = function () { var s = S(); if (!s || s.rights.called != null) return false; if (s.rights.read != null) return false; s.rights.called = s.turns.length; s.rights.pending = true; return true; };
  function rightsCheck(next) {
    var s = S(); if (!s.rights || !s.rights.pending) return next();
    s.rights.pending = false;
    var x = X(), cops = (s.case.copsKilled || []).length;
    var p = 0.3 + (s.confessed ? 0.3 : 0) + (s.claims.length >= 3 ? 0.08 : 0) - (cops ? 0.25 : 0) - (s.rights.read != null ? 0.08 : 0);
    p = clamp(p, 0.1, 0.75);
    var walk = Math.random() < p;
    s.rights.captain = walk ? 'walk' : 'read';
    room.intercom(6);
    captain(['Hold it. Did anybody in there read him his rights?', 'Stop. Stop the tape. Did somebody read him his rights?'], 600, function () {
      var d = dets()[0];
      var d2 = d ? x.bark(d, pick(['...Sir?', '...We were getting to it, sir.', '...I thought you did.']), { delay: 300 }) : 0;
      setTimeout(function () {
        if (walk) {
          captain([s.confessed ? 'He confessed before anybody read them? Then I can\'t use a word of it. Cut him loose. I am not losing this in front of a judge.' : 'Then everything he said tonight is garbage, and so is this case. Cut him loose. Now.'], 200, function () {
            x.endNow('walk', { lines: [{ who: null, say: 'Cut him loose.' }], byTag: 'CAPT. HALLORAN', why: 'rights' });
          });
          return;
        }
        captain(['Read them. Now. On the tape. And this better hold up.', 'Then read them. Right now. Every word.'], 200, function () {
          if (s.rights.read != null) { next(); return; }
          var r = dets().filter(function (q) { return q.p.role === 'book'; })[0] || dets()[0];
          if (!r) { EV.rightsRead('the captain, over the intercom'); next(); return; }
          var lead = D.act(r, 'rights') * 1000;
          var dur = x.bark(r, RIGHTS, { delay: lead + 200 });
          EV.rightsRead(D.name(r.p));
          x.notes.push('the captain came on the intercom and made ' + D.name(r.p) + ' read him his rights, late, after he called it out');
          setTimeout(next, lead + 200 + dur * 1000 + 400);
        });
      }, d2 * 1000 + 500);
    });
  }
  /* the captain, out of the box by the door */
  function captain(lines, delay, done) {
    var x = X(), line = pick(lines);
    setTimeout(function () {
      if (!S() || S().done) return;
      room.intercom(3);
      var Y = TR.syn, dur = Y && Y.radio ? Y.radio(line, { pitch: 96, gain: 0.9 }) : 0; if (!dur) dur = line.length * 0.055;
      x.line({ tag: CAPT, text: line, dur: dur, col: CAPTCOL });
      x.log('det', CAPT, line);
      room.intercom(dur + 0.4);
      setTimeout(done, dur * 1000 + 400);
    }, delay || 0);
  }
  EV.captain = captain;

  /* ---------------- the interruptions */
  function interruptCheck(next) {
    var s = S(), it = s.intr;
    if (!it || it.done || s.turns.length < it.at || s.lawyer && s.lawyer.on || scene() || room.power === false && it.kind === 'fire') return next();
    if (!dets().length) return next();
    it.done = true; it.when = s.turns.length;
    EV.run(it.kind, next);
  }
  EV.run = function (kind, next) {
    next = next || function () {};
    var f = { phone: phone, icom: icom, lab: lab, door: door, fire: fire }[kind];
    if (!f) return next();
    if (TR.cctv && kind === 'fire') TR.cctv.shot('alarm', { dur: 2.6 });
    f(next);
  };
  /* a phone, going off in a pocket: the ringtone says something about him */
  function ring(d, secs) {
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return;
    var o = Y.room(d.g.parts.chest.body.position.x), t = ac.currentTime + 0.05, role = d.p.role, i;
    if (role === 'truecrime') { var m = [196, 233, 196, 294]; for (i = 0; i < 8; i++) Y.tone(o, t + i * 0.32, 0.3, 'triangle', m[i % 4], m[i % 4], 0.06, 0.01); }
    else if (role === 'good' || role === 'book') { var n = [523, 659, 784, 659, 880, 784]; for (i = 0; i < 12; i++) Y.tone(o, t + i * 0.19, 0.16, 'square', n[i % 6], n[i % 6], 0.025, 0.004); }
    else { for (i = 0; i < Math.round(secs * 4); i++) Y.tone(o, t + i * 0.25, 0.1, 'square', i % 2 ? 1320 : 1580, i % 2 ? 1320 : 1580, 0.03, 0.002); }
  }
  /* the voice on the other end, tinny and too loud */
  function earpiece(text, gain) { var Y = TR.syn, ac = Y && Y.ctx(), rb = Y && Y.bus && Y.bus('radio'); if (!ac || !rb) return String(text).length * 0.05; return Y.babble(rb, text, { pitch: rnd(150, 230), gain: gain || 0.1, delay: 0.05 }) || String(text).length * 0.05; }
  var CALLS = [
    [/divorced/, 'his ex-wife, about the boat payment', ['Yeah. I\'m working, Linda.', 'No, I can\'t talk about the boat right now.', 'Because I\'m in an interview. With a murderer. ...Yes, a real one.', 'Then sell the boat. ...Then sell it to Ray. ...FINE.'], '\\b(linda|boat|ex-?wife|ray)\\b'],
    [/daughter/, 'his teenage daughter, who never calls', ['Hey. Hey, kiddo. ...No, I\'m not busy.', '...Yeah? That\'s great. That\'s really great.', 'I\'ll be there. I promise. ...Okay. Love you too.', '(to the room) Nobody say a word.'], '\\b(kiddo|daughter|love you too|you promised|be there)\\b'],
    [/smoking/, 'somebody checking on him three days off cigarettes', ['Yeah. Day three. ...I\'m fine.', 'I\'m great. I\'m so great. ...No, I don\'t want to talk about it.', '(to you) Don\'t look at me like that.'], '\\b(day three|cigarettes?|smok\\w*|nicotine|so great)\\b'],
    [/half marathon/, 'his running club', ['Saturday? Six a.m.? Put me down.', '...The half. I said the half. Not the 10K.', 'Because I\'ve been training. ...I have been training.'], '\\b(marathon|the half|10k|training|running club)\\b'],
    [/mother/, 'his mother', ['Ma. Ma. I\'m at work.', '...No, I ate. ...I ate, Ma.', 'Okay. Okay. Bye. ...Love you. (quieter) Bye.'], '\\b(ma|mom|mommy|mother|did you eat|i ate)\\b'],
    [/baby/, 'his wife: the baby will not sleep', ['Did you try the car? ...Drive around the block.', 'I know. I know. I\'ll be home at... (he looks at you) I\'ll be home late.'], '\\b(baby|around the block|home late|sleep)\\b'],
    [/owes money/, 'Gus, from the Palace Club, about the money', ['Gus. Hey, Gus. ...Friday.', 'I said Friday. ...Don\'t send anybody, Gus, I\'m a cop.', '...Gus?'], '\\b(gus|palace|friday|send anybody|the money)\\b'],
    [/knee/, 'his physical therapist', ['Yeah, Thursday. ...The knee\'s fine.', 'It\'s fine. I chased a guy on it last week. ...That\'s not funny.'], '\\b(knee|physical therap\\w*|thursday)\\b'],
    [/vinyl/, 'the record store', ['You found it? The first pressing?', 'Hold it. Hold it for me. I\'ll pay whatever. ...Not whatever. Hold it.'], '\\b(first pressing|record store|vinyl|hold it for me|pay whatever)\\b'],
    [/promotion/, 'the lieutenant, about the promotion', ['Sir. ...Yes, sir. We\'re close, sir.', 'Very close. (he looks at you) Extremely close.'], '\\b(lieutenant|promotion|extremely close|very close|yes,? sir)\\b'],
    [/retirement/, 'payroll, about his pension', ['Nineteen days. ...No, nineteen.', 'Then recount. ...Then get somebody who can count.'], '\\b(nineteen|pension|payroll|recount|count)\\b'],
    [/therapy/, 'his couples therapist', ['Thursday\'s fine. ...Yes, I\'ve been using the I-statements.', 'I feel like... this is a bad time.'], '\\b(i-?statements?|couples|therap\\w*|i feel like)\\b'],
    [/goldfish/, 'the neighbor watching his goldfish, Miranda', ['Is she floating, or is she resting? ...They don\'t rest, Carol.', 'Then poke her. ...Gently. ...Okay. Okay. Thank you.'], '\\b(miranda|goldfish|fish|carol|floating|poke her)\\b'],
    [/Nicky/, 'Three Cup Nicky, collecting forty dollars', ['Nicky? How\'d you get this number?', 'I\'m not paying forty bucks for a game where the ball was never under the cup.', '...Fine. FINE.'], '\\b(nicky|forty|40|cups?|the ball)\\b']
  ];
  function callFor(d) { var b = (d.p.backstory || []).join(' '); for (var i = 0; i < CALLS.length; i++) if (CALLS[i][0].test(b)) return CALLS[i]; return [null, 'a man about his car\'s extended warranty', ['No. ...No, I don\'t want to extend the warranty.', 'How do you have this number? ...This is a police department.', 'Don\'t call this number again.'], '\\b(warranty|extended|car)\\b']; }
  function phone(next) {
    var x = X(), d = pick(dets().filter(function (q) { return !q.p.fridge; })); if (!d) return next();
    var c = callFor(d), lines = c[2], other = dets().filter(function (q) { return q !== d; })[0];
    ring(d, 2.4); d.lookAt = { x: d.g.parts.chest.body.position.x + 8, y: d.g.parts.chest.body.position.y + 30 };
    if (other) { other.lookAt = d.g.parts.head.body.position; D.mood(other, 'amused'); }
    x.note(D.name(d.p) + '\'s phone goes off');
    var t = 2600, total = 0;
    EV.quiet('phone', 2.6 + lines.length * 2.8);
    lines.forEach(function (l, i) {
      var filler = FILL.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 4 + i).join(' '), eDur = filler.split(' ').length * 0.27;
      (function (at, txt) { setTimeout(function () { if (S() && !S().done) earpiece(txt, 0.09); }, at); })(t, filler);
      t += eDur * 1000 + 300;
      var dd = x.bark(d, l, { delay: t, mood: i === lines.length - 1 ? 'annoyed' : null });
      t += dd * 1000 + 350;
    });
    total = t;
    x.notes.push(D.name(d.p) + '\'s phone rang in the middle of the interview and he took it: ' + c[1] + '. The suspect heard every word of his side of it');
    s0().calls = (s0().calls || []).concat([{ who: D.name(d.p), what: c[1], key: d.key, kw: c[3] || null }]);
    setTimeout(function () { if (other) { other.lookAt = 'you'; } D.mood(d, 'nervous'); next(); }, total + 300);
  }
  function s0() { return S(); }
  var FILL = ['yeah', 'listen', 'I told you', 'about the', 'and then', 'no but', 'Friday', 'you said', 'every time', 'okay', 'whatever', 'the thing', 'are you even', 'hello'];
  var ICOM = [['Wrap it up in there.', 'pressure'], ['The DA\'s on line two. She wants to know if we have a confession. Do we?', 'the DA'], ['The press is outside. Somebody tell me we have something.', 'the press'], ['Is that tape running? ...It better be running.', 'the tape'], ['Whoever\'s parked in my spot has four minutes.', 'his parking spot'], ['Is that coffee machine still broken? Somebody find out.', 'the coffee machine']];
  function icom(next) {
    var s = S(), x = X(), cut = Math.random() < (s.suspicion < 40 ? 0.2 : 0.07);
    var line = cut ? ['Cut him loose. Now. Don\'t ask me why.', 'cut loose'] : pick(ICOM);
    var a = dets(); a.forEach(function (q) { q.lookAt = { x: room.icom.x, y: room.icom.y }; });
    EV.quiet('icom', 4);
    room.intercom(2);
    x.note('the intercom crackles');
    captain([line[0]], 900, function () {
      var d = a[0];
      a.forEach(function (q) { q.lookAt = 'you'; });
      if (cut) {
        var dd = d ? x.bark(d, pick(['...Sir? ...Yes, sir.', 'You heard him. Get out of here.', 'Unbelievable.']), { delay: 300, mood: 'angry' }) : 0;
        setTimeout(function () { x.endNow('walk', { lines: [{ who: d ? d.key : null, say: 'Cut him loose.' }], byTag: 'CAPT. HALLORAN', why: 'captain' }); }, dd * 1000 + 900);
        return;
      }
      x.notes.push('the captain came on the intercom: "' + line[0] + '"');
      var dd2 = d ? x.bark(d, pick(['Yes, sir.', '...Copy that.', 'Working on it.', 'Love that guy.']), { delay: 300 }) : 0;
      setTimeout(next, dd2 * 1000 + 600);
    });
  }
  var HELP = ['The blood on his sleeve? It\'s his. All of it. And some ketchup.', 'The prints on {tool} are smudged. We can\'t use them.', 'The neighbor who called it in? Ninety-one, and legally blind.', 'Your hair sample is a cat\'s.', 'The boot prints in the basement are a size eleven. He\'s a nine.'];
  var SINK = ['His prints are all over {tool}.', 'We matched his boots to the prints in the basement.', 'The blood on his cuffs isn\'t his.', 'Fibers from his sleeve are on all of them. Every one.', 'We got a print off the light switch. It\'s his.'];
  function lab(next) {
    var s = S(), x = X(), d = pick(dets()); if (!d) return next();
    var help = Math.random() < 0.45, e = s.case, tools = [].concat.apply([], (e.victims || []).map(function (v) { return v.tools || []; })).filter(function (t) { return /^(the|a) /.test(t) && !/walls|blast|crushing|dragging|eyes|hands/.test(t); });
    var res = pick(help ? HELP : SINK).replace('{tool}', tools.length ? pick(tools) : 'the chair');
    ring(d, 1.6);
    EV.quiet('lab', 9);
    var t = 1800, dd = x.bark(d, pick(['It\'s the lab. Hang on, I\'ll put you on speaker.', 'Lab. Speaker. Everybody shut up.']), { delay: t }); t += dd * 1000 + 500;
    setTimeout(function () {
      if (!S() || S().done) return;
      var Y = TR.syn, du = Y && Y.radio ? Y.radio(res, { pitch: 170, gain: 0.55 }) : 0; if (!du) du = res.length * 0.055;
      x.line({ tag: 'THE LAB (ON SPEAKER)', text: res, dur: du, col: '#a8d8b0' });
      x.log('det', 'THE LAB (ON SPEAKER)', res);
      s.lab = { help: help, text: res };
      s.suspicion = clamp(s.suspicion + (help ? -14 : 12), 0, 100);
      x.notes.push('the lab called with results, on speakerphone, in front of him: "' + res + '"' + (help ? ' (that helps him)' : ' (that sinks him)'));
      var d2 = x.bark(d, help ? pick(['...Thanks. Great. Thanks a lot.', 'Are you sure? ...Check again.', 'That doesn\'t change anything.']) : pick(['Thank you. Thank you very much.', 'Hear that?', 'Did you get all that?']), { delay: du * 1000 + 600, mood: help ? 'annoyed' : 'smug' });
      setTimeout(next, du * 1000 + 600 + d2 * 1000 + 500);
    }, t);
  }
  /* the wrong door: somebody in the doorway for a few seconds, the hall's light all over the floor, then gone */
  var VISIT = [
    { k: 'janitor', line: 'Oh. Sorry. I\'ll come back for this one.', tag: 'THE JANITOR', what: 'the janitor, with his mop' },
    { k: 'pizza', line: 'Large pepperoni for... {last}?', tag: 'A PIZZA GUY', what: 'a pizza delivery guy looking for one of the detectives' },
    { k: 'dmv', line: 'Is this the DMV? I\'ve been in line since Tuesday.', tag: 'A MAN', what: 'a man looking for the DMV' },
    { k: 'janitor', line: 'You guys done in here? I gotta mop. ...No? Okay.', tag: 'THE JANITOR', what: 'the janitor, wanting to mop' }
  ];
  function door(next) {
    var x = X(), v = Math.random() < 0.08 ? { k: 'fridge', line: '', tag: '', what: 'a refrigerator in a trench coat rolling past in the hall. Nobody says anything about it' } : pick(VISIT);
    var d = dets()[0], last = d ? d.p.last : 'Kowalczyk';
    EV.visitor = { k: v.k, t0: now() };
    room.openDoor(3.4); EV.quiet('door', 3.6);
    if (TR.keys && TR.keys.quietChanged) TR.keys.quietChanged();
    dets().forEach(function (q) { q.lookAt = { x: room.door.cx, y: 150 }; });
    x.note(v.k === 'fridge' ? 'the door opens. something goes past in the hall' : 'the door opens: ' + v.what);
    var t = 700;
    if (v.line) {
      setTimeout(function () { if (!S() || S().done) return; var line = v.line.replace('{last}', last), Y = TR.syn, du = 0; var dst = Y && Y.bus && Y.bus('door'); if (dst) du = Y.babble(dst, line, { pitch: v.k === 'pizza' ? 150 : 110, gain: 0.3 }); if (!du) du = line.length * 0.05; x.line({ tag: v.tag, text: line, dur: du, col: '#c8c0a8' }); x.log('det', v.tag, line); }, t);
      t += 2600;
      var rep = v.k === 'pizza' ? pick(['That\'s mine. Break room. Go.', 'Not now. Put it in the break room.']) : v.k === 'dmv' ? pick(['Wrong building, pal.', 'Third floor. No. Out.']) : pick(['Out.', 'Later, Ed.', 'Door. Close it.']);
      if (d) t += x.bark(d, rep, { delay: t }) * 1000 + 300;
    } else t += 3000;
    x.notes.push('the door opened for a few seconds: ' + v.what);
    setTimeout(function () { EV.visitor = null; dets().forEach(function (q) { q.lookAt = 'you'; }); next(); }, t + 600);
  }
  /* who's in the doorway: a dark shape in the hall's light */
  room.hallFig = function (ctx, d) {
    var v = EV.visitor; if (!v) return;
    var k = clamp((now() - v.t0) / 600, 0, 1), cx = d.x0 + (d.x1 - d.x0) * 0.5, base = room.BACK, dark = room.power ? 'rgba(14,14,14,0.85)' : 'rgba(6,2,2,0.9)';
    if (v.k === 'fridge') {
      var fx = d.x0 - 30 + ((now() - v.t0) / 3200) * (d.x1 - d.x0 + 60);
      ctx.fillStyle = dark; ctx.fillRect(fx - 14, base - 104, 28, 104); ctx.fillStyle = 'rgba(40,36,30,0.9)'; ctx.beginPath(); ctx.moveTo(fx - 20, base - 70); ctx.lineTo(fx + 20, base - 70); ctx.lineTo(fx + 24, base - 4); ctx.lineTo(fx - 24, base - 4); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(40,36,30,0.9)'; ctx.fillRect(fx - 12, base - 112, 24, 6);
      return;
    }
    ctx.globalAlpha = k; ctx.fillStyle = dark;
    var hy = base - 92;
    ctx.beginPath(); ctx.arc(cx, hy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx - 16, base); ctx.lineTo(cx - 14, hy + 14); ctx.lineTo(cx + 14, hy + 14); ctx.lineTo(cx + 16, base); ctx.closePath(); ctx.fill();
    if (v.k === 'janitor') { ctx.fillRect(cx + 18, hy + 4, 1.6, 92); ctx.fillRect(cx + 12, base - 6, 14, 6); ctx.fillStyle = 'rgba(200,170,40,0.8)'; ctx.fillRect(cx - 30, base - 18, 14, 18); }
    if (v.k === 'pizza') { ctx.fillStyle = 'rgba(200,170,120,0.95)'; ctx.fillRect(cx - 14, hy + 30, 28, 5); ctx.fillStyle = 'rgba(180,30,24,0.9)'; ctx.fillRect(cx - 9, hy - 9, 18, 4); }
    if (v.k === 'dmv') { ctx.fillStyle = 'rgba(240,240,230,0.9)'; ctx.fillRect(cx + 10, hy + 26, 6, 8); }
    ctx.globalAlpha = 1;
  };
  /* ---------------- the fire alarm: horn, strobe, everybody out, and you, cuffed to a steel table, alone with it */
  var horn = null;
  function hornOn() {
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return;
    var o = Y.room(room.fire.x), beat = 0;
    function cycle() { if (!horn) return; var t = ac.currentTime + 0.02; for (var i = 0; i < 3; i++) { Y.tone(o, t + i * 1, 0.5, 'square', 2950, 2950, 0.035, 0.005); Y.tone(o, t + i * 1, 0.5, 'square', 1480, 1480, 0.02, 0.005); } beat++; }
    horn = setInterval(cycle, 4500); cycle();
  }
  function hornOff() { if (horn) { clearInterval(horn); horn = null; } }
  EV.hornOff = hornOff;
  var OUT = { bad: ['Are you kidding me? Don\'t. Move.', 'Unbelievable. Stay there.'], good: ['It\'s okay. Stay put, we\'ll be right back.', 'Sit tight. Sorry. It\'s probably nothing.'], burned: ['Somebody burned popcorn again.', 'Every time. Come on.'], book: ['Procedure is to evacuate. The suspect remains secured to the table.', 'Evacuating. The suspect is cuffed to the table.'], dirty: ['Don\'t go anywhere, pal.', 'Be right back. Don\'t touch anything.'], truecrime: ['Oh no. Okay. Okay, I\'m going. Don\'t... don\'t do anything without me.'] };
  var IN = ['False alarm. Somebody burned popcorn in the break room.', 'Fire department says it was the toaster. We don\'t have a toaster.', 'False alarm. Where were we.', 'Okay. Nobody\'s on fire. Where were we.'];
  EV.alarmSecs = 46;
  function fire(next) {
    var s = S(), x = X(), ds = dets();
    room.strobe(true); hornOn();
    x.note('the fire alarm goes off');
    var d = ds[0], t = 600;
    if (d) t += x.bark(d, pick(OUT[d.p.role] || OUT.bad), { delay: 600 }) * 1000 + 200;
    setTimeout(function () {
      if (!S() || S().done) { stopAlarm(); return; }
      /* on the way out somebody bumps the table: what was out of your reach slides into it */
      if (T.flip.st === 'up' && !T.inReach(T.props.file) && !T.props.file.held && Math.random() < 0.6) { var sp = T.nearSpot(T.props.file); T.moveTo(T.props.file, sp.u, sp.v, 0.6); }
      if (T.props.file.held) { var hd = T.props.file.held; T.props.file.held = null; if (hd) hd.held = null; var sp2 = T.nearSpot(T.props.file); T.props.file.u = 0; T.props.file.v = 0.2; T.moveTo(T.props.file, sp2.u, sp2.v, 0.6); }
      ds.forEach(function (q) { D.leave(q); });
      EV.alone = true; EV.quiet('alone', EV.alarmSecs);
      x.setBusy(true, 'you\'re alone in here. the alarm\'s too loud to think.');
      x.notes.push('the fire alarm went off and both detectives left the room; he was alone in it for about a minute, cuffed to the table');
      if (TR.keys && TR.keys.quietChanged) TR.keys.quietChanged();
      EV.alarmEnd = now() + EV.alarmSecs * 1000; EV.alarmNext = next;
      EV.alarmT = setTimeout(function () { back(next); }, EV.alarmSecs * 1000);
      /* nobody shuts a door on the way out of a fire: with the cuffs open, a pen or the little key is enough tonight */
      (function prop() {
        if (!EV.alone || !S() || S().done) return;
        if (D.list.some(function (q) { return q.state === 'walkout' || q.state === 'leaving'; })) { setTimeout(prop, 350); return; }
        room.openDoor(Math.max(3, (EV.alarmEnd - now()) / 1000 - 3)); x.note('the last one out leaves the door open');
        if (TR.keys && TR.keys.quietChanged) TR.keys.quietChanged();
      })();
    }, t + 400);
  }
  function stopAlarm() { room.strobe(false); hornOff(); EV.alone = false; clearTimeout(EV.alarmT); }
  EV.stopAlarm = stopAlarm;
  /* cut short: the alarm stops early and they come straight back in (after an escape that didn't make it) */
  EV.finishAlarm = function (then) { clearTimeout(EV.alarmT); back(EV.alarmNext || function () {}, then); };
  function back(next, then) {
    var s = S(), x = X(); if (!s || s.done) { stopAlarm(); return; }
    stopAlarm();
    x.note('the alarm stops');
    setTimeout(function () {
      if (!S() || S().done) return;
      var keys = s.present.filter(function (k) { return k !== 'L'; }), posts = keys.length > 1 ? D.posts.pair : D.posts.solo;
      keys.forEach(function (k, i) { setTimeout(function () { var d2 = D.enter(s.keys[k], k); if (d2) { d2.home = d2.post = posts[Math.min(i, posts.length - 1)]; } }, i * 900); });
      setTimeout(function () {
        if (then) { then(); setTimeout(next, 4200); return; }
        var d = dets()[0]; if (!d) return next();
        var dd = x.bark(d, pick(IN), { delay: 200 });
        setTimeout(function () { if (TR.keys && TR.keys.backFromAlarm) TR.keys.backFromAlarm(); next(); }, dd * 1000 + 600);
      }, 2400 + keys.length * 900);
    }, 1400);
  }
  EV.alarmBack = back;

  /* ---------------- the table: tried (it's bolted down), or flipped (the second time, the bolts already loose) */
  EV.flipFrom = function (d, ai) {
    var s = S(), x = X(); if (!s || s.done || !d || T.flip.st !== 'up') return 0;
    var last = s.flipTry ? s.flipTry.at : -99, loose = T.flip.tries > 0 && s.turns.length - last >= 2;
    if (!loose) {
      T.flipTry();
      s.flipTry = { by: D.name(d.p), at: s.turns.length, key: d.key };
      if (TR.cctv) TR.cctv.shot('flip_try', { dur: 2.6 });
      setTimeout(function () {
        if (!S() || S().done) return;
        d.hurtBack = true; D.setPose(d, 'back'); D.mood(d, 'nervous');
        var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { Y.babble(Y.room(d.g.parts.head.body.position.x), 'ngh', { pitch: d.p.pitch * 0.8, gain: 0.25 }); }
        x.note(D.name(d.p) + ' tries to flip the table. It\'s bolted to the floor');
        x.notes.push(D.name(d.p) + ' tried to flip the table in a rage. It is bolted to the floor: it didn\'t move, and he hurt his back doing it. Everybody is pretending not to notice. The bolts are loose now');
        dets().forEach(function (q) { if (q !== d) { q.lookAt = d.g.parts.head.body.position; D.mood(q, 'amused'); } });
      }, 1300);
      return 1.6;
    }
    var dir = BODY().com(d.g).x < T.cx ? 1 : -1;
    T.flipGo(dir);
    s.flipped = { by: D.name(d.p), at: s.turns.length, key: d.key };
    if (TR.cctv) TR.cctv.shot('flip', { dur: 3.8 });
    D.mood(d, 'furious');
    dets().forEach(function (q) { if (q !== d) D.mood(q, 'shocked'); });
    x.notes.push(D.name(d.p) + ' ripped the table off its bolts and flipped it, on camera. Everything on it went flying, and the chain to the cuff bar dragged the suspect out of his chair onto the floor, still cuffed to the table');
    return 1.2;
  };
  function BODY() { return G.body; }
  /* landing: you hit the floor with it; the recorder may not survive */
  T.onOver = function () {
    var x = X(); if (!x) return;
    if (TR.cam) { TR.cam.kick(16); }
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var t = ac.currentTime + 0.25; Y.noise(Y.room(T.cx), t, 0.3, 'lowpass', 500, 120, 0.7, 0.6, 0.002); Y.tone(Y.room(T.cx), t, 0.4, 'sine', 70, 40, 0.5, 0.002); Y.heart && Y.heart(1); }
    x.onFloor();
    x.note('the table goes over and drags you down with it');
    x.save();
  };
  T.onRecLand = function (o) {
    var x = X(); if (!TR.tape) return;
    if (Math.random() < (o.knock ? 0.85 : 0.55)) { TR.tape.snap(o.knock ? 'he knocked the recorder off the table' : 'it went over with the table'); if (x) x.note('the recorder hits the floor. the tape snaps'); }
    /* it survived the fall, but the cord came out of the wall: it isn't recording anything now */
    else { T.recorder(false); var s = S(); if (s) s.recorder = false; if (x) { x.mark('RECORDING STOPPED (POWER CORD PULLED)', 'off'); x.note('the recorder hits the floor and the cord pulls out: it stops'); } }
    o.knock = false;
  };
})();
