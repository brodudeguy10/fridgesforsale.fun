/* ============================================================
   INTERROGATION ROOM 2: the tape.
   a C90 in the Marantz: forty-five minutes a side, and every
   exchange eats a minute or three of it while it's recording.
   you can watch it go: the left reel thins out, the right one
   fattens, the counter climbs. at the end of side A it clicks off,
   loud, and somebody has to flip it (gently, or with a slam), and
   whatever you say while it's out of the machine never gets on
   it: [SIDE A ENDS] ... [SIDE B]. side B running out is the end of
   the recording, unless somebody finds a spare in the file. knock
   the recorder off the table and the tape snaps, and everything
   on it before then is gone.

   the room, the transcript and the AI all ask this one place the
   same question: is what's being said right now on the record?
============================================================ */
(function () {
  'use strict';
  var T = TR.table, room = TR.room, D = TR.dets;
  var TP = TR.tape = {};
  var SIDE = 45, PER_MIN = 8.6;
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }

  TP.init = function (s) {
    if (!s.tape) s.tape = { side: 'A', used: 0, count: 0, state: 'run', tapes: 1, spare: Math.random() < 0.45, snapAt: null, flips: 0 };
    TP.show();
  };
  /* the recorder on the table shows what the tape is doing */
  TP.show = function () {
    var s = S(); if (!s || !s.tape) return; var t = s.tape, r = T.props.rec;
    r.side = t.side; r.used = t.used; r.count = t.count; r.label = t.tapes > 1 ? '#2' : ''; r.dead = !!t.dead;
    r.state = t.state === 'run' ? 'run' : t.state === 'flip' ? 'flip' : t.state === 'broken' ? 'broken' : 'stop';
  };
  /* on the record right now: switched on, the power on, a tape in it and moving */
  TP.recording = function () { var s = S(); if (!s || !s.tape) return false; return !!(s.recorder && T.props.rec.on && room.power !== false && s.tape.state === 'run' && !s.tape.dead); };
  TP.why = function () {
    var s = S(); if (!s || !s.tape) return 'off'; var t = s.tape;
    if (t.state === 'broken') return 'broken'; if (room.power === false) return 'dark'; if (t.state === 'flip') return 'flip'; if (t.state === 'done') return 'end'; if (t.dead) return 'dead'; if (!s.recorder || !T.props.rec.on) return 'off'; return '';
  };
  /* what the counter says, for anybody who looks */
  TP.readout = function () {
    var s = S(), t = s && s.tape; if (!t) return '';
    if (t.state === 'broken') return 'the cassette is cracked and the tape is spilling out of it in loops.';
    if (t.state === 'flip') return 'the cassette door is open. nothing\'s in the machine.';
    if (t.state === 'done') return 'counter ' + pad(t.count) + '. both sides used up. it\'s just sitting there.';
    /* stage 4b: the rookie's tape. everything looks right except the reels */
    if (t.dead && s.recorder && T.props.rec.on && room.power !== false) return 'counter 000 · side A · the reels aren\'t moving. the little red light isn\'t on. nobody\'s noticed.';
    var k = t.used / SIDE;
    return 'counter ' + pad(t.count) + ' · side ' + t.side + (t.tapes > 1 ? ' (tape 2)' : '') + ' · ' + (k < 0.25 ? 'the left reel\'s still fat' : k < 0.6 ? 'about half the tape\'s gone across' : k < 0.85 ? 'the left reel\'s getting thin' : 'the left reel\'s nearly bare. not long now.') + (TP.recording() ? '' : ' (it isn\'t running)');
  };
  function pad(n) { return ('00' + (Math.floor(n) % 1000)).slice(-3); }

  /* ---------------- after every exchange: its minutes come off the side (when it was recording), a side that's out
     clicks off, and a flip that took the whole exchange finishes. returns how long its own beat takes, in ms */
  TP.exchange = function () {
    var s = S(); if (!s || !s.tape) return 0; var t = s.tape;
    if (t.state === 'flip') return finishFlip();
    if (!TP.recording()) return 0;
    var m = 1 + Math.random() * 2;
    t.used = Math.min(SIDE, t.used + m); t.count += m * PER_MIN;
    TP.show();
    if (t.used >= SIDE) return sideOut();
    return 0;
  };
  function mark(txt, why) { var x = X(); if (!x) return; x.mark(txt, why); }
  /* the click at the end of a side: the play key jumps up, the reels stop dead */
  function click() {
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var at = T.at('rec'), o = Y.room(at.x), t = ac.currentTime + 0.01;
    Y.noise(o, t, 0.03, 'highpass', 1800, 1800, 0.8, 0.5, 0.001); Y.tone(o, t, 0.08, 'square', 700, 300, 0.07, 0.001); Y.noise(o, t + 0.05, 0.12, 'lowpass', 600, 200, 0.7, 0.2, 0.001);
  }
  TP.click = click;
  function eject() { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.at('rec').x), t = ac.currentTime + 0.02; Y.noise(o, t, 0.05, 'bandpass', 1400, 900, 1.5, 0.3, 0.001); Y.noise(o, t + 0.25, 0.08, 'bandpass', 2200, 1600, 1.2, 0.18, 0.002); Y.noise(o, t + 0.7, 0.04, 'highpass', 2500, 2500, 0.8, 0.25, 0.001); }
  var FLIP = {
    bad: ['Piece of junk.', 'Every time. Every damn time.', 'Who buys a tape that runs out?'],
    good: ['Hang on, the tape ran out. Give me one second.', 'One sec. Don\'t go anywhere. ...I mean, you can\'t. Sorry.'],
    burned: ['Tape\'s out. Course it is.', 'Forty-five minutes. Felt like four hours.'],
    book: ['Side A has ended. I am turning the tape over.', 'For the record, which is not recording: side A has ended.'],
    dirty: ['Huh. Tape\'s out. Guess it\'s just us talking now.', 'Well, would you look at that. Nobody\'s listening.'],
    truecrime: ['Oh, the tape ran out. That\'s fine. I\'ll remember everything. I have a great memory. For the podcast.', 'No no no, not now, that was a great bit.']
  };
  var SPARE = ['That\'s both sides. There\'s a spare in the file. Somewhere. Here.', 'Side B\'s done. Hold on, I think there\'s another tape in here.', 'Out again. Good thing somebody packed a spare.'];
  var NOSPARE = ['That\'s both sides, and that\'s the only tape. So that\'s that.', 'Out of tape. Nobody brought a spare. Of course nobody brought a spare.', 'No more tape. Whatever you say now, it\'s between us.'];
  var ROLLING = ['Okay. We\'re rolling.', 'Tape\'s back on.', 'And we\'re back. Where were we.'];
  var BOOK_ROLL = ['This is side B. The interview continues.', 'Recording resumed. Side B.'];
  /* the one nearest the machine flips it: the book one if he's here (it's procedure), or whoever */
  function flipper() { var s = S(), here = D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && !q.p.fridge; }); var rk = s && s.rk ? here.filter(function (q) { return q.key === s.rk.key; })[0] : null; if (rk && (s.rk.flipBack || Math.random() < 0.5)) return rk; return here.filter(function (q) { return q.p.role === 'book'; })[0] || here[0] || null; }
  var ROOKIE_FLIP = ['I got it! I got it. I know how these work.', 'Let me, let me. My dad had one of these.', 'Oh! The tape. I can do the tape.'];
  var ROOKIE_ROLL = ['Okay! We\'re rolling. ...That\'s the right way round, right?', 'Done! ...It goes in with the little window facing... yeah. Yeah.'];
  /* one of them says the recorder's back on while the cassette is still out: it goes back in right then */
  TP.finishNow = function () { var s = S(), t = s && s.tape; if (!t || t.state !== 'flip' || room.power === false) return false; finishFlip(true); return true; };
  TP.flipper = function () { var s = S(), t = s && s.tape; return t && t.by ? t.by : null; };
  function sideOut() {
    var s = S(), t = s.tape, d = flipper(), x = X();
    click();
    if (t.side === 'A' || t.spare && t.tapes < 2) {
      var spare = t.side === 'B';
      t.state = 'flip'; t.newTape = spare; t.by = d ? D.name(d.p) : null;
      mark(spare ? 'SIDE B ENDS' : 'SIDE A ENDS', 'flip');
      TP.show();
      if (TR.ev) TR.ev.quiet('flip', 5.5);
      if (!d) return 600;
      var lead = D.act(d, 'flip_tape') * 1000;
      setTimeout(function () { eject(); T.props.rec.state = 'flip'; }, lead + 200);
      var line = spare ? pick(SPARE) : d.p.role === 'rookie' ? pick(ROOKIE_FLIP) : pick(FLIP[d.p.role] || FLIP.burned);
      var dur = x.bark(d, line, { delay: lead + 400, why: 'flip' });
      if (d.p.role === 'bad' && !spare && d.p.temper >= 6) setTimeout(function () { T.slam(T.at('rec').x, T.at('rec').y, 0.5); }, lead + 900);
      return lead + 400 + dur * 1000 + 300;
    }
    t.state = 'done'; t.by = null;
    mark('END OF TAPE', 'end');
    TP.show();
    if (!d) return 500;
    var dd = x.bark(d, pick(NOSPARE), { delay: 500, why: 'end' });
    return 500 + dd * 1000 + 300;
  }
  /* the flip, done: the cassette back in, the door shut, record pressed */
  function finishFlip(quiet) {
    var s = S(), t = s.tape, x = X(), d = flipper();
    /* the rookie puts it back in the same way round: side A again, recording over itself. everything on it goes */
    var back = !t.newTape && t.side === 'A' && d && TR.people && TR.people.rookieFlips(d) && !t.overDone;
    if (t.newTape) { t.tapes = 2; t.side = 'A'; t.newTape = false; } else if (!back) t.side = 'B';
    t.used = 0; t.count = 0; t.state = 'run'; t.flips++; t.by = null;
    if (back) {
      t.over = true; t.overDone = true; t.overAt = s.turns.length;
      s.log.forEach(function (l) { if (!l.off && !l.lost) { l.lost = true; l.lostWhy = 'over'; } });
      (s.confessions || []).forEach(function (c) { if (c.onTape) { c.lost = true; c.why = 'over'; } });
      TP.show(); T.props.rec.state = 'run'; T.recorder(true); s.recorder = true;
      var Y0 = TR.syn, ac0 = Y0 && Y0.ctx(); if (ac0) { var o0 = Y0.room(T.at('rec').x), t0 = ac0.currentTime + 0.05; Y0.noise(o0, t0, 0.04, 'bandpass', 1600, 1100, 1.4, 0.3, 0.001); Y0.noise(o0, t0 + 0.3, 0.03, 'highpass', 2000, 2000, 0.8, 0.35, 0.001); }
      mark('THE CASSETTE WENT BACK IN THE SAME WAY ROUND. SIDE A IS BEING RECORDED OVER', 'over');
      if (x) x.notes.push('the tape flip happened (the rookie did it)');
      if (!d || quiet) return 300;
      var dr = x.bark(d, pick(ROOKIE_ROLL), { delay: 300 });
      return 300 + dr * 1000 + 250;
    }
    TP.show(); T.props.rec.state = 'run'; T.recorder(true); s.recorder = true;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.at('rec').x), tt = ac.currentTime + 0.05; Y.noise(o, tt, 0.04, 'bandpass', 1600, 1100, 1.4, 0.3, 0.001); Y.noise(o, tt + 0.3, 0.03, 'highpass', 2000, 2000, 0.8, 0.35, 0.001); }
    mark(t.tapes > 1 && t.side === 'A' ? 'TAPE 2, SIDE A' : 'SIDE B', '');
    if (!d || quiet) return 300;
    var dur = x.bark(d, d.p.role === 'book' ? pick(BOOK_ROLL) : pick(ROLLING), { delay: 300 });
    return 300 + dur * 1000 + 250;
  }
  /* the rookie's tape, found: record, pressed properly this time */
  TP.revive = function () { var s = S(), t = s && s.tape; if (!t) return; t.dead = false; T.recorder(true); s.recorder = true; TP.show(); click(); };
  /* ---------------- knocked off the table (or gone over with it): the cassette cracks, the tape snaps, and everything
     recorded before is lost with it */
  TP.snap = function (how) {
    var s = S(); if (!s || !s.tape) return; var t = s.tape;
    if (t.state === 'broken') return;
    t.state = 'broken'; t.snapAt = s.turns.length; t.how = how || 'knocked off the table';
    s.log.forEach(function (l) { if (!l.off) l.lost = true; });
    (s.confessions || []).forEach(function (c) { if (c.onTape) c.lost = true; });
    T.props.rec.state = 'broken';
    mark('TAPE DAMAGED: EVERYTHING RECORDED BEFORE THIS POINT IS LOST', 'broken');
    TP.show();
  };

  /* ---------------- what the detectives are told about it, every exchange */
  TP.status = function () {
    var s = S(), t = s && s.tape; if (!t) return [];
    if (t.state === 'broken') return ['Tape: SNAPPED at exchange ' + t.snapAt + ' (' + t.how + '). Everything recorded before that is gone, and nothing is being recorded now.'];
    if (room.power === false) return ['Tape: dead with the power. Nothing said in the dark is on tape.'];
    if (t.state === 'flip') return ['Tape: side ' + (t.newTape ? 'B' : 'A') + ' just ran out and ' + (t.by || 'a detective') + ' is ' + (t.newTape ? 'putting in a spare cassette' : 'turning it over') + '. NOTHING said in this exchange is on tape (the detectives know it).'];
    if (t.state === 'done') return ['Tape: both sides are used up and there is no spare: nothing from here on is being recorded.'];
    if (!s.recorder || !T.props.rec.on) return ['Tape: switched OFF (off the record).'];
    /* the rookie's tape, found out: they know now */
    if (t.deadFound != null) return ['Tape: recording since exchange ' + t.deadFound + ' (the rookie never pressed record before that: NOTHING earlier is on tape, and they know it), side ' + t.side + '.'];
    return ['Tape: recording, side ' + t.side + (t.tapes > 1 ? ' of the spare cassette' : '') + ', ' + Math.round(t.used) + ' of 45 minutes used' + (t.used > 38 ? ' (it will run out soon)' : '') + '.'];
  };
})();
