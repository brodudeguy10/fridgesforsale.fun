/* ============================================================
   INTERROGATION ROOM 2: the gun. (stage 4c)
   four ways one gets into your hands, each rare enough to feel
   like an event: a detective's holster (his jacket swings open
   when he comes round to get in your face: the strap, then the
   grip, two clicks before he straightens up), Barry Glick's
   briefcase (he steps out to take a call and leaves it on the
   table: "for protection. licensed. mostly."), Ren's revolver
   (taped under the table, below the carved 38, one round in the
   cylinder, the way it always was), and the vigilante's
   throwdown (win it off him in the dark).

   once it's out, the night ends one of three ways: you walk out
   of the building behind a hostage, you go down for a lot more
   than you came in for, or you don't leave Interview 2 at all.
   point it and each of them does what he does: the rookie hands
   over his keys, the old-timer tells you the safety's on (and on
   a pistol, half the time, it is), the dirty one laughs and keeps
   talking. shoot the light and it's dark; the camera, and there's
   no footage; the recorder, and there's no tape of anything that
   came before; the mirror, and you finally see who's been behind
   it. shoot one of them and the other one draws, and a few
   seconds later the door comes in.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var GN = TR.gun = { fx: [], bits: [] };
  var HN = T.hands;
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here' && q.g && q.g.alive; }); }
  function inRoom() { return D.here().filter(function (q) { return q.state === 'here' && q.g && q.g.alive; }); }
  function now() { return performance.now(); }
  var coarse = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  function forced(k) { var s = S(); return !!(s && s.force && s.force[k]); }
  function nameOf(d) { return d ? D.name(d.p) : 'the detective'; }
  function lastOf(d) { return d ? (d.p.dispName ? d.p.dispName.replace(/^(Ms\.|Det\.( \(Ret\.\))?) /, '') : d.p.last) : 'him'; }
  function veteran(d) { return d && (d.p.years >= 20 || d.p.role === 'legend' || d.p.role === 'burned'); }

  /* ---------------- what it is */
  var KINDS = {
    revolver: { name: 'Ren\'s revolver', chip: 'REN\'S REVOLVER', rounds: 1, safety: false, sound: 'pistol', desc: 'an old revolver with tape still on it, six chambers, one round' },
    pistol: { name: 'service pistol', chip: 'PISTOL', rounds: 15, safety: true, sound: 'pistol', desc: 'a detective\'s service pistol' },
    compact: { name: 'Barry Glick\'s pistol', chip: 'GLICK\'S PISTOL', rounds: 6, safety: true, sound: 'pistol', desc: 'a little nickel-plated pistol out of Barry Glick\'s briefcase' },
    snub: { name: 'the throwdown', chip: 'THE THROWDOWN', rounds: 5, safety: false, sound: 'pistol', desc: 'a snub-nosed .38 with tape on the grip and the numbers filed off' }
  };
  GN.KINDS = KINDS;
  GN.init = function (s) {
    if (s.gun && s.gun.have) { HN.gun = s.gun.kind; HN.gunOut = !!s.gun.out; }
    else { HN.gun = null; HN.gunOut = false; }
    HN.aimAt = null;
    if (s.gun && s.gun.out && !s.done) {
      /* back after a reload with it out: the building hasn't forgotten. the clock starts again from now */
      s.gun.swatDue = Date.now() + (s.gun.hostage ? 9e9 : 20000); s.gun.warnDue = Date.now() + (s.gun.hostage ? 9e9 : 9000);
      setTimeout(function () { freeze(true); }, 2600);
    }
  };
  GN.has = function () { var s = S(); return !!(s && s.gun && s.gun.have); };
  GN.out = function () { var s = S(); return !!(s && s.gun && s.gun.have && s.gun.out); };
  GN.chip = function () {
    var s = S(); if (!s || !s.gun || !s.gun.have) return '';
    var g = s.gun, k = KINDS[g.kind] || KINDS.pistol, n = g.kind === 'pistol' && g.ownerName ? g.ownerName.replace(/^Det\.( Sgt\.)? /, '').toUpperCase() + '\'S PISTOL' : k.chip;
    return n + (g.out ? '' : ' (HIDDEN)') + (g.kind === 'revolver' ? (g.rounds ? ' · ONE ROUND' : ' · EMPTY') : '');
  };
  /* a gun is yours now: where it came from goes in the night (and, if anybody saw, in their notes) */
  GN.give = function (kind, from, o) {
    o = o || {};
    var s = S(), x = X(); if (!s) return;
    var k = KINDS[kind] || KINDS.pistol;
    s.gun = { have: true, kind: kind, from: from, owner: o.owner || '', ownerName: o.ownerName || '', rounds: o.rounds != null ? o.rounds : k.rounds, safety: false, out: !!o.out, at: o.out ? s.turns.length : null, got: s.turns.length, shots: [], killed: [], hostage: null, clicks: 0, seen: !!o.out };
    HN.gun = kind; HN.gunOut = !!o.out;
    if (TR.keys) TR.keys.show();
    x.save();
  };

  /* ============================================================ source one: Ren's revolver, under the table
     the tape under the carved 38 has always been there; tonight it comes loose. three pulls with your hands chained
     (each one a different moment, and each one a chance somebody asks what you're doing under there), one with them
     free, or with the table on its side and the tape right in front of you */
  GN.tapeFound = function () { var s = S(); if (!s) return; s.renTape = s.renTape || { pulls: 0 }; s.renTape.found = true; };
  GN.tapeNeed = function () { var s = S(); return T.over() || s.cuffs === 'loose' || s.cuffs === 'off' ? 1 : forced('ren') ? 2 : 3; };
  GN.canPull = function () { var s = S(); return !!(s && !s.done && (s.renTape && s.renTape.found || T.over() && T.tapeAt) && !(s.renTape && s.renTape.done) && !(s.gun && s.gun.have)); };
  GN.pullTape = function () {
    var s = S(), x = X(); if (!GN.canPull()) return;
    s.renTape = s.renTape || { pulls: 0, found: true };
    var t = s.renTape;
    if (t.turn === s.turns.length && t.tries >= 1 && GN.tapeNeed() > 1) { U.toast('not again so soon. they\'re right there.'); return; }
    t.tries = t.turn === s.turns.length ? (t.tries || 0) + 1 : 1; t.turn = s.turns.length;
    T.reachFor(T.cx + rnd(-14, 14), T.yN + 34, 1.3);
    var w = TR.reach && TR.reach.witness ? TR.reach.witness() : { eyes: dets().length > 0, cam: false };
    if (w.eyes && Math.random() < 0.3) {
      var d = dets()[0];
      x.bark(d, pick(['Hands. On the table.', 'What are you doing under there?', 'Both hands where I can see them.']), { delay: 400 });
      x.noteOnce('he was pulling at something under the table and they caught him at it');
      return;
    }
    t.pulls++;
    scrape(0.6);
    if (t.pulls < GN.tapeNeed()) {
      U.toast(t.pulls === 1 ? 'it gives a little. whatever\'s in there is heavy, and it\'s shaped like you think it is.' : 'almost. one more and it\'s loose.', 3800);
      x.noteOnce('he works at an old wad of duct tape under the table');
      x.save();
      return;
    }
    t.done = true;
    GN.give('revolver', 'ren', { rounds: 1 });
    U.sheet('<div class="unote ren"><p>A REVOLVER.</p><small>old, and heavy, and greasy with the tape. six chambers. you thumb the cylinder round: one round in it, the other five empty. somebody scratched an R into the grip a long time ago.</small></div>', { cls: 'unote-s', button: 'KEEP IT IN YOUR LAP' });
    x.notes.push(w.cam ? 'he pulled something out from under the table' : 'he quietly got hold of something under the table');
    x.log('note', '', 'the suspect works an old revolver free of the tape under the table', true, { secret: true });
    x.save();
  };
  function scrape(k) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.02; Y.noise(o, t, 0.28 * k + 0.1, 'bandpass', 1400, 700, 1.4, 0.16 * k, 0.02); Y.noise(o, t + 0.12, 0.08, 'highpass', 2600, 2200, 0.8, 0.06, 0.002); }

  /* ============================================================ source two: his holster
     the jacket swings open when he comes round the table and bends over you. not every time: when it does, there's
     the holster on his belt, the grip, the strap across it with its snap. click the snap, then the grip, before he
     straightens up */
  GN.holsterRoll = function (d) {
    var s = S(); if (!s || s.done || !d || s.gun && s.gun.have) return false;
    if (d.p.lawyer || d.p.civ || d.p.noKeys || d.p.fridge || d.p.role === 'legend' || d.p.noGun || d.p.gunGone) return false;
    if (s.force && s.force.holster) { s.force.holster = false; return true; }
    return Math.random() < 0.3;
  };
  var HOL = { strap: false, w: null };
  function holsterPos() {
    var K = TR.keys, w = K && K.win; if (!w || !w.holster || !K.hip) return null;
    var h = K.hip(); if (!h) return null;
    var sd = h.sd, hx = h.bx + sd * 22, hy = h.by + 34;
    return { x: hx, y: hy, sd: sd, snap: { x: hx - sd * 1, y: hy - 9, r: coarse ? 15 : 9 }, grip: { x: hx + sd * 2, y: hy - 16, r: coarse ? 17 : 11 } };
  }
  GN.drawLoom = function (ctx) {
    var hp = holsterPos(); if (!hp) return;
    var K = TR.keys, w = K.win, sd = hp.sd, x0 = hp.x, y0 = hp.y;
    if (HOL.w !== w) { HOL.w = w; HOL.strap = false; }
    ctx.save();
    /* the holster: black leather, worn shiny at the edges, hanging off the belt */
    ctx.fillStyle = '#16110d'; ctx.beginPath(); ctx.moveTo(x0 - 6, y0 - 6); ctx.lineTo(x0 + 6, y0 - 6); ctx.lineTo(x0 + 5, y0 + 22); ctx.quadraticCurveTo(x0, y0 + 27, x0 - 5, y0 + 22); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x0 - 5, y0 - 5); ctx.lineTo(x0 - 4, y0 + 21); ctx.stroke();
    ctx.strokeStyle = 'rgba(140,110,70,0.5)'; ctx.setLineDash([1.2, 1.2]); ctx.beginPath(); ctx.moveTo(x0 + 4, y0 - 4); ctx.lineTo(x0 + 3.5, y0 + 20); ctx.stroke(); ctx.setLineDash([]);
    /* the grip coming out of it: black polymer, a texture you can almost feel */
    ctx.fillStyle = '#0c0c0e'; ctx.beginPath(); ctx.moveTo(x0 - 4.6, y0 - 6); ctx.lineTo(x0 + 4.4, y0 - 6); ctx.lineTo(x0 + 6 * sd + 0.5, y0 - 21); ctx.lineTo(x0 + 6 * sd - 7.5, y0 - 22.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.07)'; for (var i = 0; i < 5; i++) ctx.fillRect(x0 - 3 + sd * i * 0.9, y0 - 19 + i * 2.6, 5, 0.6);
    /* the strap across it, and its snap (or the strap hanging loose, once you've popped it) */
    if (!HOL.strap) { ctx.fillStyle = '#1c1612'; ctx.fillRect(x0 - 6.5, y0 - 11, 13, 3.6); ctx.fillStyle = '#b9bec0'; ctx.beginPath(); ctx.arc(hp.snap.x, hp.snap.y, 1.8, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.fillStyle = '#1c1612'; ctx.save(); ctx.translate(x0 + 6, y0 - 9); ctx.rotate(0.9 * sd); ctx.fillRect(0, -1.8, 8, 3.4); ctx.restore(); }
    /* a glint on whichever comes next */
    var t = now(), tgt = HOL.strap ? hp.grip : hp.snap;
    if (t < w.until && Math.sin(t / 110) > 0.55) { ctx.fillStyle = 'rgba(255,255,240,0.85)'; ctx.fillRect(tgt.x + 2, tgt.y - 2, 2, 2); }
    ctx.restore();
  };
  /* a click: the snap, then the grip, both before the window closes */
  function holsterClick(p) {
    var hp = holsterPos(); if (!hp) return false;
    var K = TR.keys, w = K.win, s = S(), x = X(), d = w.d, t = now();
    if (HOL.w !== w) { HOL.w = w; HOL.strap = false; }
    var onSnap = Math.hypot(p.x - hp.snap.x, p.y - hp.snap.y) < hp.snap.r + 6, onGrip = Math.hypot(p.x - hp.grip.x, p.y - hp.grip.y) < hp.grip.r + 6;
    if (!onSnap && !onGrip) return false;
    if (t > w.late) return false;
    if (!HOL.strap) {
      if (!onSnap) { fumbleHolster(w, 'grip'); return true; }
      if (t > w.until) { fumbleHolster(w, 'late'); return true; }
      HOL.strap = true; snapSound(); T.reachFor(hp.snap.x, hp.snap.y + 30, 0.3);
      return true;
    }
    if (t > w.until) { fumbleHolster(w, 'late'); return true; }
    if (!onGrip) return true;
    /* yours: unless his partner's looking at your hands */
    T.reachFor(hp.grip.x, hp.grip.y + 30, 0.45);
    var other = dets().filter(function (q) { return q !== d; })[0], q = TR.ev && TR.ev.quietNow ? TR.ev.quietNow() : null;
    K.win = null;
    if (other && !q && Math.random() < 0.25) {
      x.bark(other, pick(['GUN! His GUN! He\'s got your GUN!', 'Whoa WHOA. Your holster. YOUR HOLSTER.', 'HANDS! Drop it! DROP IT!']), { delay: 150, shout: true });
      setTimeout(function () { caughtGun(other, d); }, 1200);
      return true;
    }
    d.p.gunGone = true; S().keys[d.key].gunGone = true;
    GN.give('pistol', 'holster', { owner: d.key, ownerName: nameOf(d) });
    s.gun.safety = false;
    U.toast('his gun. in your lap, under your hands. don\'t look at it.', 3600);
    if (TR.cctv) TR.cctv.shot('gungrab', { dur: 2.4 });
    x.save();
    return true;
  }
  function snapSound() { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.01; Y.noise(o, t, 0.025, 'highpass', 3200, 3200, 1, 0.25, 0.001); Y.tone(o, t, 0.03, 'triangle', 1800, 1200, 0.06, 0.001); }
  function fumbleHolster(w, why) {
    var s = S(), x = X(), d = w.d; TR.keys.win = null;
    s.wary[d.key] = true; d.noLoom = true;
    D.mood(d, 'furious'); D.setPose(d, 'badge');
    x.bark(d, why === 'late' ? pick(['...Did you just touch my holster?', 'HEY. My strap. Did you- HEY.']) : pick(['Don\'t. You. DARE.', 'Hands off the GUN.']), { delay: 250, shout: true });
    x.notes.push('he went for ' + nameOf(d) + '\'s gun on his belt and fumbled it; ' + nameOf(d) + ' noticed, and is furious');
    x.charge('Attempted disarming of a peace officer');
    x.save();
  }
  /* caught with his hand on a detective's gun: worse than the keys */
  function caughtGun(by, owner) {
    var s = S(), x = X(); if (!s || s.done) return;
    if (TR.keys && TR.keys.caught) TR.keys.caught(by, 'gun');
    x.charge('Attempted disarming of a peace officer');
    x.notes.push('HE TRIED TO TAKE ' + nameOf(owner).toUpperCase() + '\'S GUN OFF HIS BELT AND ' + nameOf(by).toUpperCase() + ' CAUGHT HIM');
  }

  /* ============================================================ source three: Barry Glick's briefcase (main.js leaves it) */
  GN.caseLeft = function () { var P = T.props; if (!P.case) return; P.case.here = true; P.case.open = false; P.case.gun = true; };
  GN.openCase = function () {
    var s = S(), x = X(), P = T.props; if (!P.case || !P.case.here) return;
    var w = TR.reach && TR.reach.witness ? TR.reach.witness() : { eyes: dets().length > 0 };
    T.reachFor(T.at('case').x, T.at('case').y, 0.7);
    P.case.open = true;
    var html = '<div class="gcase"><h3>BARRY GLICK, ATTORNEY AT LAW</h3><ul>' +
      '<li>a sandwich in wax paper, half eaten. tuna.</li><li>forty blank punch cards: "10 PLEAS = 1 FREE PLEA"</li><li>a photo of his bus bench, framed</li><li>a law degree, folded in quarters. it says "EXTENSION SCHOOL" very small</li>' +
      (P.case.gun ? '<li class="g">a little nickel-plated pistol, and a note taped to it: "for protection. licensed. mostly."</li>' : '<li>an empty space shaped like a little pistol</li>') + '</ul></div>';
    var mg = U.minigame(html + '<div class="gcase-bt">' + (P.case.gun ? '<button type="button" class="hot" data-a="take">TAKE THE PISTOL</button>' : '') + '<button type="button" data-a="shut">SHUT IT</button></div>', { onClose: function () { P.case.open = false; } });
    mg.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-a');
        if (a === 'take') {
          P.case.gun = false;
          GN.give('compact', 'briefcase', { owner: 'L', ownerName: 'Barry Glick' });
          if (s.gun) s.gun.safety = Math.random() < 0.5;
          U.toast('the little pistol\'s in your lap. it\'s lighter than it should be.', 3600);
          x.log('note', '', 'the suspect takes a pistol out of his own lawyer\'s briefcase', true, { secret: !w.eyes });
          x.notes.push(w.eyes ? 'he went through his lawyer\'s briefcase on the table' : 'he quietly went through his lawyer\'s briefcase while nobody was looking');
        }
        U.closeMinigame();
        x.save();
      };
    });
    if (w.eyes) { var d = dets()[0]; if (d) x.bark(d, pick(['Is that your lawyer\'s briefcase? ...Whatever. It\'s his problem.', 'That\'s not yours. ...Actually, I don\'t care.']), { delay: 600 }); }
  };

  /* the call: some nights, after his first go at it, Barry Glick's phone rings. it's his mother. he takes it in the hall
     and leaves the briefcase on the table, a foot from your hands */
  GN.lawyerAfter = function (next) {
    var s = S(), x = X(); if (!s || s.done || !s.lawyer || !s.lawyer.here || s.lawyer.out || s.lawyer.beat !== 1 || s.lawyer.callRolled) return next();
    s.lawyer.callRolled = true;
    if (!forced('briefcase') && Math.random() >= 0.3) return next();
    if (s.force) s.force.briefcase = false;
    var dl = D.get('L'); if (!dl || !dl.g || !dl.g.alive) return next();
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(BX(dl)), t = ac.currentTime + 0.05; for (var i = 0; i < 6; i++) Y.tone(o, t + i * 0.16 + (i > 2 ? 0.5 : 0), 0.12, 'square', 1320, 1320, 0.035, 0.004); }
    var dur = x.bark(dl, pick(['Hold that thought. ...Barry Glick. ...Ma? Ma, I\'m with a client. ...No. No, I didn\'t eat. Hold on.', 'Excuse me. I have to take this. ...Barry Glick, you did it, I don\'t care. ...Oh. Hi, Ma.', 'One second. This is my mother. She only calls when it\'s important or when it\'s Tuesday.']), { delay: 900 });
    setTimeout(function () {
      if (!S() || S().done) return;
      dl.held = null; GN.caseLeft();
      var at = T.at('case'); T.slam(at.x, at.y, 0.25);
      s.lawyer.out = true; D.leave(dl); x.note('Barry Glick steps into the hall to take a call. his briefcase is still on the table');
      x.notes.push('Barry Glick took a phone call in the hall (his mother) and left his briefcase on the table, right by the suspect\'s hands');
      if (TR.ev && TR.ev.quiet) TR.ev.quiet('door', 9);
      x.save();
      setTimeout(next, 1600);
    }, 900 + dur * 1000 + 400);
  };
  function BX(d) { return d && d.g && G.body ? G.body.com(d.g).x : T.cx; }
  /* back from the hall before the next word: he picks his briefcase up (it's lighter. he doesn't notice) */
  GN.lawyerBack = function () {
    var s = S(), x = X(); if (!s || !s.lawyer || !s.lawyer.out) return;
    s.lawyer.out = false;
    var P = T.props, dl = D.enter(s.lawyerP, 'L');
    if (dl) { dl.home = dl.post = 372; D.mood(dl, 'amused'); setTimeout(function () { if (!dl.g) return; if (P.case.here) { P.case.here = false; P.case.open = false; dl.held = 'case'; } }, 1200); }
    x.note('Barry Glick comes back in' + (P.case.gun === false ? ', picks up his briefcase and does not notice anything about it' : ' and picks up his briefcase'));
  };

  /* ============================================================ your hands: what the gun lets you do */
  GN.handItems = function () {
    var s = S(), it = []; if (!s || s.done || !s.gun || !s.gun.have) return it;
    var g = s.gun, ds = dets();
    if (!g.out) {
      it.push({ label: 'PULL THE GUN', cls: 'hot', act: function () { GN.pull(); } });
      it.push({ label: 'LEAVE IT WHERE IT IS', act: function () { U.toast('in your lap. nobody knows. yet.'); } });
      return it;
    }
    if (g.hostage) {
      it.push({ label: 'PUT IT DOWN. GIVE UP.', act: function () { GN.putDown(); } });
      return it;
    }
    ds.forEach(function (d) { if (!(g.aim === d.key)) it.push({ label: 'POINT IT AT ' + nameOf(d).toUpperCase(), act: function () { GN.aim(d.key); } }); });
    var aimed = D.get(g.aim);
    if (aimed && s.cuffs !== 'off' && !aimed.p.keysGone && !aimed.p.noKeys) it.push({ label: 'TELL ' + lastOf(aimed).toUpperCase() + ' TO UNCUFF YOU', act: function () { GN.uncuffMe(aimed); } });
    if (aimed && s.cuffs === 'off' && !TR.voss.busy()) it.push({ label: 'TAKE ' + lastOf(aimed).toUpperCase() + ' HOSTAGE', cls: 'hot', act: function () { GN.takeHostage(aimed); } });
    if (g.safety) it.push({ label: 'FLIP THE SAFETY OFF', act: function () { GN.safetyOff(); } });
    it.push({ label: 'PUT IT DOWN ON THE TABLE', act: function () { GN.putDown(); } });
    return it;
  };
  GN.handLine = function () {
    var s = S(); if (!s || !s.gun || !s.gun.have) return '';
    var g = s.gun, k = KINDS[g.kind] || KINDS.pistol;
    if (!g.out) return 'you\'ve got ' + (g.kind === 'pistol' ? g.ownerName + '\'s gun' : k.name) + ' in your lap. nobody knows';
    var a = D.get(g.aim);
    return 'the gun\'s out' + (a ? ', on ' + nameOf(a) : '') + '. tap what you want to shoot';
  };

  /* ============================================================ out: everybody freezes */
  GN.pull = function (o) {
    o = o || {};
    var s = S(), x = X(); if (!s || s.done || !s.gun || !s.gun.have || s.gun.out) return;
    var g = s.gun;
    g.out = true; g.seen = true; g.at = s.turns.length; HN.gunOut = true;
    if (TR.keys && TR.keys.show) TR.keys.show();
    var ds = dets(), first = ds.filter(function (q) { return q.p.role === 'rookie'; })[0] || ds.filter(function (q) { return q.p.role === 'bad'; })[0] || ds[0];
    if (first) GN.aim(first.key, true);
    /* the building: somebody behind the glass hits the button. a minute, give or take, and the door comes in */
    g.warnDue = Date.now() + (o.vigil ? 26000 : 32000); g.swatDue = Date.now() + (o.vigil ? 46000 : 58000); g.swatTurn = s.turns.length + (o.vigil ? 2 : 3);
    if (TR.cctv) TR.cctv.shot('gun', { dur: 3.4 });
    if (TR.cam) TR.cam.kick(4);
    heart();
    x.mark('HE HAS A GUN');
    x.notes.push('HE PULLED A GUN: ' + describe(g) + (g.aim && S().keys[g.aim] ? ', and pointed it at ' + D.name(S().keys[g.aim]) : ''));
    x.charge('Assault with a firearm on a peace officer');
    x.charge('Possession of a firearm inside a police station');
    if (g.from === 'holster') x.charge('Theft of a peace officer\'s firearm');
    freeze(true);
    room.watchers(true, [{ x: 0.3, kind: 'man', h: 30 }, { x: 0.64, kind: 'man', h: 33 }]); setTimeout(function () { room.watchers(false); }, 1200);
    /* who says what, first */
    var lead = 900;
    ds.forEach(function (d, i) { setTimeout(function () { react(d, g); }, lead + i * 1800); });
    /* and whoever else is in here tonight who isn't a cop */
    inRoom().filter(function (q) { return q.p.lawyer || q.p.civ; }).forEach(function (c, i) {
      setTimeout(function () { if (S() && !S().done && c.g && c.g.alive) x.bark(c, pick(CIV[c.p.role] || CIV.lawyer)); }, lead + (ds.length + i) * 1800);
    });
    x.save();
  };
  var CIV = {
    lawyer: ['Whoa. WHOA. I am not your lawyer for this part.', 'As your attorney, I advise you to put that- okay. Okay. I\'ll be quiet.', 'I have a card for a lot of things. I don\'t have a card for this.'],
    celeste: ['Put it on the table, dear. You\'re embarrassing both of us.', 'Mm. That\'s going to cost you extra.'],
    psych: ['Fascinating. Put it down and tell me about your father.', 'I\'m going to write that down. Slowly. With your permission.'],
    tech: ['I just run the machine! I just run the machine!', 'The needles are going crazy. Mine. My needles.']
  };
  function describe(g) {
    var k = KINDS[g.kind] || KINDS.pistol;
    return g.from === 'ren' ? 'an old revolver he got loose from under the table (Ren\'s, by the look of it: one round in it)' : g.from === 'holster' ? g.ownerName + '\'s own service pistol, lifted off his belt' : g.from === 'briefcase' ? 'a little pistol out of his own lawyer\'s briefcase' : g.from === 'vigilante' ? 'the throwdown the detective pulled on him in the dark' : k.desc;
  }
  /* everybody in the room stops: hands up, or hands near their own gun */
  function freeze(on) {
    inRoom().forEach(function (d) {
      if (!on) { d.frozen = null; return; }
      if (d.drawn) { d.frozen = 'aim'; D.setPose(d, 'aim'); d.held = 'gun'; return; }
      d.frozen = d.p.fridge ? null : 'hands'; if (d.frozen) D.setPose(d, 'hands');
      if (d.held && d.held !== 'case' && d.held !== 'case2') { if (d.held === 'file') T.props.file.held = null; if (d.held === 'mug') T.props.mug.held = null; d.held = null; }
      d.lookAt = 'you'; D.mood(d, d.p.role === 'dirty' ? 'smug' : d.p.role === 'bad' ? 'furious' : 'shocked');
      d.post = d.home;
    });
  }
  GN.freeze = freeze;
  var REACT = {
    rookie: ['Okay! OKAY! Take them! Take the keys!', 'Don\'t shoot! I- here! My keys! Take my keys!'],
    good: ['Hey. Hey. Easy. Nobody has to get hurt tonight.', 'Okay. Okay, son. Look at me. Just look at me.'],
    bad: ['Do it. Go on. DO IT.', 'You just made the worst mistake of your life.'],
    burned: ['...Twenty-two years. First time. Huh.', 'Oh, perfect. Perfect. That\'s how tonight\'s going.'],
    book: ['Sir. Put the weapon on the table. This is being recorded.', 'Put. It. Down. Slowly. On the table.'],
    dirty: ['Heh. You\'re not gonna shoot anybody.', 'Ha! Okay. Okay. You and me should talk about what that\'s worth.'],
    truecrime: ['Oh my god. Oh my GOD. This is- don\'t shoot me, this is the best night of my life.', 'Okay this is so bad. This is so, so bad. Is the camera on?'],
    psychic: ['I saw this. I saw this this morning, and I didn\'t say anything. I\'m so sorry.', 'Dear. The energy in here just went very, very bad.'],
    legend: ['...Put it down, son.', 'Forty-one years. I\'ve been looked at down a barrel by better than you.'],
    vigilante: ['...That\'s funny. That\'s really funny.', 'Go ahead.'],
    fridge: ['PLEASE DON\'T.', 'THIS IS NOT NECESSARY.']
  };
  function react(d, g) {
    var s = S(), x = X(); if (!s || s.done || !d || !d.g || !d.g.alive) return;
    var r = d.p.role, t = pick(REACT[r] || REACT.good);
    /* the old-timer knows a pistol when he sees one */
    if (veteran(d) && g.kind !== 'revolver' && g.kind !== 'snub' && !g.safetyCalled && Math.random() < 0.85) {
      g.safetyCalled = d.key; g.safety = g.safety || Math.random() < 0.5;
      t = pick(['Safety\'s on, son.', 'You know the safety\'s on, right?', '...The safety. It\'s on. Look at it.']);
    }
    if (g.kind === 'revolver' && (r === 'legend' || veteran(d) && Math.random() < 0.4)) t = r === 'legend' ? '...That\'s Ren\'s gun. Where\'d you... There\'s one in it. There was always one in it.' : '...Is that- that\'s Ren\'s. That\'s Ren\'s gun.';
    x.bark(d, t, { shout: r === 'bad' || r === 'rookie' });
    /* the rookie empties his pockets onto the table */
    if (r === 'rookie' && !d.p.keysGone && !s.ring) setTimeout(function () {
      var P = T.props; if (!S() || S().done || !P.rkeys) return;
      P.rkeys.here = true; P.rkeys.by = nameOf(d); P.rkeys.u = -0.12; P.rkeys.v = 0.7; d.p.keysGone = true;
      x.note(nameOf(d) + ' tosses his keys across the table, right in front of your hands');
    }, 1600);
  }
  /* the hands go where the gun goes */
  GN.aim = function (key, quiet) {
    var s = S(); if (!s || !s.gun) return;
    var d = D.get(key); if (!d) return;
    s.gun.aim = key; HN.aimAt = aimPoint(d);
    if (!quiet) { var x = X(); x.noteOnce('he points the gun at ' + nameOf(d)); D.mood(d, d.p.role === 'dirty' ? 'smug' : 'shocked'); }
  };
  function aimPoint(d) { var hd = d.g && d.g.parts.head; return hd && !hd.gone && hd.attached ? { x: hd.body.position.x, y: hd.body.position.y } : { x: T.cx, y: T.yN - 120 }; }

  /* ============================================================ the trigger */
  /* what's under the click, while it's out: one of them, the light, the camera, the recorder, the mirror, the clock */
  function targetAt(p) {
    var hit = null, best = 1e9;
    inRoom().forEach(function (d) {
      var g = d.g, hd = g.parts.head, ch = g.parts.chest;
      if (hd && !hd.gone && hd.attached) { var dh = Math.hypot(p.x - hd.body.position.x, p.y - hd.body.position.y); if (dh < 15 && dh < best) { best = dh; hit = { k: 'det', d: d, part: 'head' }; } }
      if (ch && !ch.gone && ch.attached) { var dc = Math.hypot(p.x - ch.body.position.x, (p.y - ch.body.position.y) * 0.7); if (dc < 22 && dc + 6 < best) { best = dc + 6; hit = { k: 'det', d: d, part: 'chest' }; } }
    });
    if (hit) return hit;
    var L = room.lampPos ? room.lampPos() : null;
    if (L && Math.abs(p.x - L.x) < 56 && Math.abs(p.y - L.y) < 12 && !room.lamp.shot) return { k: 'light' };
    if (Math.hypot(p.x - room.cam.x, p.y - room.cam.y) < 16 && !room.cam.shot) return { k: 'cam' };
    var rc = T.at('rec'); if (T.here('rec') && Math.abs(p.x - rc.x) < 16 && Math.abs(p.y - rc.y) < 11 && !T.props.rec.holes) return { k: 'rec' };
    var c = room.clock; if (Math.hypot(p.x - c.x, p.y - c.y) < c.r + 4 && !room.clockShot) return { k: 'clock' };
    var m = room.mirror; if (p.x > m.x0 && p.x < m.x1 && p.y > m.y0 && p.y < m.y1 && !m.broken) return { k: 'mirror' };
    return null;
  }
  GN.click = function (p, ev) {
    var s = S(); if (!s) return false;
    if (holsterClick(p)) return true;
    if (s.done || !s.gun || !s.gun.out) return false;
    /* your own hands open the menu, as always */
    var ha = T.handsAt(); if (Math.abs(p.x - ha.x) < 44 && p.y > ha.y - 30 && p.y < ha.y + 60) return false;
    if (TR.vigil && TR.vigil.struggling && TR.vigil.struggling()) return false;
    var tg = targetAt(p);
    if (!tg) { U.toast('tap what you want to shoot. your hands, to put it down.', 2600); return true; }
    if (tg.k === 'det') GN.aim(tg.d.key, true);
    else HN.aimAt = tg.k === 'light' ? room.lampPos() : tg.k === 'cam' ? { x: room.cam.x, y: room.cam.y } : tg.k === 'rec' ? T.at('rec') : tg.k === 'clock' ? { x: room.clock.x, y: room.clock.y } : { x: p.x, y: p.y };
    setTimeout(function () { GN.fire(tg, p); }, 140);
    return true;
  };
  GN.fire = function (tg, p) {
    var s = S(), x = X(); if (!s || s.done || !s.gun || !s.gun.out) return;
    var g = s.gun, hand = muzzle();
    /* the safety the old-timer told you about */
    if (g.safety) {
      g.clicks++; dryClick(); HN.recoil = 0.25;
      var vet = D.get(g.safetyCalled) || dets().filter(veteran)[0];
      if (vet && !g.safetyLunge) {
        g.safetyLunge = true;
        x.bark(vet, pick(['Told you.', 'Safety\'s on. Told you.', '...Told you, son.']), { delay: 250 });
        if (Math.random() < 0.45) { setTimeout(function () { lunge(vet, 'safety'); }, 1400); return; }
      }
      U.toast('the safety. it\'s on. find it.', 2400);
      return;
    }
    /* Ren's revolver had the one round in it. it always did */
    if (g.rounds <= 0) {
      g.clicks++; dryClick(); HN.recoil = 0.2;
      if (g.clicks >= 1) {
        var who = dets()[0];
        if (who) x.bark(who, g.kind === 'revolver' ? pick(['...It only ever had the one.', 'One round. Ren\'s gun only ever had the one. GET HIM.']) : pick(['He\'s empty! GET HIM!', 'EMPTY! GO!']), { delay: 300, shout: true });
        setTimeout(function () { lunge(who, 'empty'); }, 1100);
      }
      return;
    }
    g.rounds--;
    bang(hand);
    var what = tg.k, turn = s.turns.length, rec = { turn: turn, what: what, key: tg.d ? tg.d.key : null, t: Date.now() };
    g.shots.push(rec);
    x.charge('Discharging a firearm inside a police station');
    if (TR.cctv && TR.cctv.seeing && TR.cctv.seeing() && what !== 'cam') TR.cctv.shot('shot', { dur: 2.2 });
    if (what === 'det') shootDet(tg.d, tg.part, p);
    else if (what === 'light') shootLight();
    else if (what === 'cam') shootCam();
    else if (what === 'rec') shootRec();
    else if (what === 'clock') shootClock();
    else if (what === 'mirror') shootMirror(p);
    /* the building heard that */
    if (!g.hostage) { g.swatDue = Math.min(g.swatDue || 9e15, Date.now() + (what === 'det' ? 9000 : 26000)); g.warnDue = Math.min(g.warnDue || 9e15, Date.now() + (what === 'det' ? 3500 : 9000)); g.swatTurn = Math.min(g.swatTurn || 99, turn + 1); }
    else if (TR.voss) TR.voss.onShot(what, tg.d);
    x.save();
  };
  function muzzle() { var a = T.handsAt(); return { x: a.x + (HN.aimDX || 0) * 0.4, y: a.y - 46 }; }
  function bang(at) {
    if (TR.sfx && TR.sfx.gun) TR.sfx.gun('pistol', at.x);
    else { var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(at.x), t = ac.currentTime; Y.noise(o, t, 0.12, 'bandpass', 1200, 500, 0.8, 1.2, 0.001); Y.tone(o, t, 0.2, 'sine', 150, 50, 0.9, 0.001); } }
    var Y2 = TR.syn; if (Y2 && Y2.ring) setTimeout(function () { Y2.ring(2.8, 0.55); }, 60);
    room.flash(at.x, at.y, 1, '255,220,150', 340);
    if (TR.cam) TR.cam.kick(7);
    HN.recoil = 1;
    GN.fx.push({ k: 'flash', x: at.x, y: at.y, t: 0, life: 0.09 });
    for (var i = 0; i < 6; i++) GN.fx.push({ k: 'smoke', x: at.x + rnd(-3, 3), y: at.y + rnd(-2, 2), vx: rnd(-6, 6), vy: rnd(-16, -6), r: rnd(3, 6), t: 0, life: rnd(1.2, 2.4) });
    X().red(0.15);
  }
  function dryClick() { if (TR.sfx && TR.sfx.dry) TR.sfx.dry(T.cx); else { var Y = TR.syn, ac = Y && Y.ctx(); if (ac) Y.noise(Y.room(T.cx), ac.currentTime, 0.03, 'highpass', 2800, 2800, 1, 0.3, 0.001); } }
  function heart() { var Y = TR.syn; if (Y && Y.heart) { Y.heart(1); setTimeout(function () { Y.heart(1.1); }, 650); setTimeout(function () { Y.heart(1.2); }, 1250); } }

  /* ---------------- what each shot does */
  function shootDet(d, part, p) {
    var s = S(), x = X(), g = s.gun; if (!d || !d.g || !d.g.alive) return;
    var name = nameOf(d);
    g.killed.push(d.key); s.keys[d.key].shotBy = s.id;
    /* the gore code's own bullet, from where your hands are to where he is */
    var pt = part === 'head' ? d.g.parts.head : d.g.parts.chest;
    if (!pt || pt.gone || !pt.attached || !G.dmg || !G.dmg.shot) D.burst(d);
    else {
      var cp = pt.body.position, from = muzzle(), dx = cp.x - from.x, dy = cp.y - from.y, L = Math.hypot(dx, dy) || 1;
      try { G.dmg.shot(d.g, pt, { lx: 0, ly: 0, wx: cp.x + rnd(-2, 2), wy: cp.y + rnd(-3, 2), dir: { x: dx / L * 0.4, y: dy / L * 0.4 + 0.1 }, size: part === 'head' ? 1 : 1.2, energy: part === 'head' ? 900 : 600, exit: true, src: 'a pistol, across the table', srcKind: 'bullet', what: part === 'head' ? 'gunshot wound to the head' : 'gunshot wound to the chest', painK: 3, bleedK: 2, boneK: 1.5, powder: true }); } catch (e) { G.err('gun.shot', e); }
      room.flash(cp.x, cp.y, 0.6, '255,60,40', 160);
      var q = T.uv(cp.x, T.yF); for (var bi = 0; bi < 10; bi++) T.blood.push({ u: clamp(q.u + rnd(-0.3, 0.3), -0.98, 0.98), v: rnd(0, 0.35), r: rnd(0.4, 2.2), a: rnd(0.5, 0.9) });
      /* it's a police station: nobody walks that off */
      setTimeout(function () { if (d.g && d.g.alive) { try { if (G.dmg.die) G.dmg.die(d.g, 'gunshot'); } catch (e) {} if (d.g.alive) d.g.alive = false; } }, part === 'head' ? 250 : 900);
    }
    d.frozen = null; d.state = 'down';
    S().keys[d.key].retired = 'shot';
    x.mark('SHOTS FIRED: ' + name.toUpperCase() + ' IS DOWN');
    x.notes.push('HE SHOT ' + name.toUpperCase() + ' (' + (part === 'head' ? 'in the head' : 'in the chest') + '). ' + name + ' is dead');
    x.charge('Murder of a peace officer (Interview Room 2)');
    if (TR.cctv) TR.cctv.shot('detshot', { dur: 3 });
    /* the other one draws */
    var o = dets().filter(function (q) { return q !== d; })[0];
    if (o) setTimeout(function () { GN.draw(o); }, 700);
    else setTimeout(function () { quietRoom(); }, 1200);
  }
  /* a detective draws his own gun on you */
  GN.draw = function (d, line) {
    var s = S(), x = X(); if (!s || s.done || !d || !d.g || !d.g.alive) return;
    if (d.p.gunGone || d.p.noGun || d.p.civ || d.p.lawyer || d.p.fridge || d.p.role === 'psychic') { D.setPose(d, 'hands'); d.frozen = 'hands'; x.bark(d, pick(['Oh God. Oh God oh God.', 'Please. Please.']), { shout: true }); return; }
    d.drawn = true; d.frozen = 'aim'; d.held = 'gun'; D.setPose(d, 'aim'); D.mood(d, 'furious'); d.lookAt = 'you';
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(G.body ? G.body.com(d.g).x : T.cx), t = ac.currentTime + 0.02; Y.noise(o, t, 0.05, 'bandpass', 2000, 1400, 1.5, 0.3, 0.002); Y.noise(o, t + 0.12, 0.04, 'highpass', 2600, 2600, 1, 0.25, 0.001); }
    x.bark(d, line || pick(['DROP IT! DROP IT NOW!', 'PUT IT DOWN! PUT IT DOWN OR I PUT YOU DOWN!', 'DON\'T YOU MOVE. DON\'T YOU EVEN BREATHE.']), { delay: 120, shout: true, mood: 'furious' });
    x.notes.push(nameOf(d) + ' has his own gun drawn and pointed at him');
    x.save();
  };
  function quietRoom() { var x = X(); x.note('nobody else in the room. the hall is very loud'); }
  function shootLight() {
    var s = S(), x = X(), L = room.lampPos();
    room.lamp.shot = true; room.lamp.state = 'dead'; room.lamp.lvl = 0; room.sparkAt(L.x + rnd(-20, 20), L.y + 2, 16); room.jolt(1.4);
    for (var i = 0; i < 9; i++) GN.bits.push({ x: L.x + rnd(-30, 30), y: L.y + 3, vx: rnd(-1.2, 1.2), vy: rnd(-1.5, 0.3), a: rnd(0, 6), va: rnd(-0.3, 0.3), w: rnd(2, 5), glass: true });
    s.gun.dark = true;
    x.mark('THE LIGHT IS SHOT OUT');
    x.notes.push('he shot the light out: the room is dark except the hall light through the door\'s little window');
    x.charge('Destruction of city property');
    if (TR.keys && TR.keys.quietChanged) TR.keys.quietChanged();
  }
  function shootCam() {
    var s = S(), x = X();
    room.cam.on = false; room.cam.shot = true; room.sparkAt(room.cam.x + 4, room.cam.y + 4, 12);
    if (TR.cctv) TR.cctv.stop();
    x.mark('THE CORNER CAMERA IS SHOT: NO FOOTAGE FROM HERE ON');
    x.notes.push('he shot the camera in the corner off its arm: nothing from here on is on video');
    x.charge('Destruction of city property');
  }
  function shootRec() {
    var s = S(), x = X(), rc = T.at('rec');
    if (TR.tape && TR.tape.snap) TR.tape.snap('shot to pieces');
    T.props.rec.on = false; T.props.rec.vy = -4; T.props.rec.holes = 1; s.recorder = false;
    room.sparkAt(rc.x, rc.y - 2, 10);
    for (var i = 0; i < 7; i++) GN.bits.push({ x: rc.x, y: rc.y - 3, vx: rnd(-1.6, 1.6), vy: rnd(-2.2, -0.4), a: rnd(0, 6), va: rnd(-0.4, 0.4), w: rnd(1.5, 3.5), tape: Math.random() < 0.5 });
    x.notes.push('he shot the tape recorder to pieces: every word on that tape is gone');
    x.charge('Destruction of evidence');
  }
  function shootClock() {
    var x = X(); room.clockShot = Date.now(); room.sparkAt(room.clock.x, room.clock.y, 8);
    x.mark('THE CLOCK STOPS');
    x.notes.push('he shot the clock on the wall. it stopped');
  }
  function shootMirror(p) {
    var s = S(), x = X(), m = room.mirror;
    m.broken = { x: clamp(p.x, m.x0 + 14, m.x1 - 14), y: clamp(p.y, m.y0 + 12, m.y1 - 12), t: Date.now(), who: whoBehind() };
    for (var i = 0; i < 26; i++) GN.bits.push({ x: m.broken.x + rnd(-40, 40), y: m.broken.y + rnd(-20, 30), vx: rnd(-1.4, 1.4), vy: rnd(-1, 0.6), a: rnd(0, 6), va: rnd(-0.3, 0.3), w: rnd(2, 6), glass: true, mirror: true });
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(m.broken.x), t = ac.currentTime + 0.03; for (var j = 0; j < 14; j++) Y.noise(o, t + j * rnd(0.01, 0.05), rnd(0.03, 0.09), 'highpass', rnd(3000, 6000), rnd(2500, 5000), 1.2, rnd(0.08, 0.22), 0.001); }
    room.watchers(true, m.broken.who);
    var who = m.broken.who.map(function (w) { return w.label; }).filter(Boolean);
    x.mark('THE MIRROR IS SHOT OUT');
    x.notes.push('he shot out the one-way mirror. behind it: ' + (who.length ? who.join(' and ') : 'nobody') + ', ducking');
    x.charge('Destruction of city property');
    setTimeout(function () { U.toast('behind the glass: ' + (who.length ? who.join(', ') : 'an empty chair') + '.', 4200); }, 900);
  }
  /* who was watching the whole time */
  function whoBehind() {
    var r = Math.random();
    if (r < 0.12) return [{ x: 0.5, kind: 'fridge', label: 'a refrigerator' }];
    return [{ x: 0.28, kind: 'man', h: 30, label: 'Captain Halloran', glint: true }, { x: 0.66, kind: 'man', h: 33, label: pick(['the DA', 'the assistant DA, with a sandwich', 'a man from the mayor\'s office']) }];
  }

  /* ---------------- they rush you: the safety, an empty gun */
  function lunge(d, why) {
    var s = S(), x = X(); if (!s || s.done) return;
    if (!d) d = dets()[0];
    if (TR.cam) TR.cam.kick(14);
    x.red(0.8);
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.cx), t = ac.currentTime; Y.noise(o, t, 0.2, 'lowpass', 800, 160, 0.7, 0.9, 0.002); Y.tone(o, t, 0.3, 'sine', 90, 45, 0.6, 0.002); if (Y.ring) Y.ring(3, 0.6); }
    U.white(true, 60); setTimeout(function () { U.white(false, 900); }, 140);
    HN.gun = null; HN.gunOut = false; HN.aimAt = null;
    s.gun.out = false; s.gun.have = false; s.gun.taken = why;
    (s.case.injuries = s.case.injuries || []).push({ what: 'a broken nose', where: 'face', by: d ? nameOf(d) : 'a detective', caught: true });
    x.charge('Resisting arrest');
    x.mark(why === 'empty' ? 'THE GUN WAS EMPTY. THEY HAVE HIM' : 'THEY HAVE THE GUN');
    setTimeout(function () { endGun(why === 'empty' ? 'empty' : 'tackled'); }, 1800);
  }

  /* ---------------- PUT IT DOWN */
  GN.putDown = function () {
    var s = S(), x = X(); if (!s || s.done || !s.gun || !s.gun.out) return;
    var g = s.gun;
    g.dropped = true; g.out = false; HN.gunOut = false; HN.aimAt = null; HN.gun = null;
    var P = T.props; if (P.gun) { P.gun.here = true; P.gun.kind = g.kind; P.gun.u = 0.08; P.gun.v = 0.62; }
    T.reachFor(T.at('gun').x, T.at('gun').y, 0.6);
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.cx), t = ac.currentTime + 0.25; Y.noise(o, t, 0.05, 'bandpass', 900, 500, 1.2, 0.3, 0.002); Y.tone(o, t, 0.08, 'sine', 210, 150, 0.12, 0.002); }
    x.mark('HE PUTS THE GUN DOWN');
    if (g.hostage && TR.voss) { TR.voss.giveUp(); return; }
    var d = dets()[0];
    if (d) x.bark(d, pick(['Hands. On your HEAD. NOW.', 'Back. Hands where I can see them. Don\'t you move.', 'Okay. Okay. Hands up. Don\'t touch it.']), { delay: 400, shout: true });
    setTimeout(function () { if (P.gun) P.gun.here = false; endGun('down'); }, 2600);
  };

  /* ---------------- UNCUFF ME */
  GN.uncuffMe = function (d) {
    var s = S(), x = X(); if (!s || s.done || !d || s.cuffs === 'off') return;
    if (s.gun && s.gun.safety && veteran(d) && Math.random() < 0.4) { x.bark(d, pick(['With the safety on? No.', 'Flip the safety first, genius.']), { delay: 300 }); return; }
    x.bark(d, pick(['Okay. Okay. I\'m coming round. Slow.', 'Easy. Easy. I\'m getting my keys.', 'Alright. Don\'t... alright.']), { delay: 300 });
    d.frozen = null; D.setPose(d, 'loom'); d.post = clamp(T.cx + (d.home < T.cx ? -1 : 1) * 128, 120, 440); d.lookAt = 'you';
    setTimeout(function () {
      if (!S() || S().done || !d.g || !d.g.alive) return;
      if (TR.keys && TR.keys.jingle) TR.keys.jingle(0.6);
      T.reachFor(T.cx, T.yN - 10, 0.6);
      s.cuffs = 'off'; HN.loose = 2; HN.free = false;
      x.note(nameOf(d) + ' unlocks your cuffs with his hands shaking. they hang off the bar');
      x.notes.push('at gunpoint, ' + nameOf(d) + ' took his cuffs off him. he is standing right beside him');
      d.post = d.home; d.frozen = 'hands'; D.setPose(d, 'hands');
      if (TR.keys) TR.keys.show();
      x.save();
    }, 2600);
  };
  GN.safetyOff = function () { var s = S(); if (!s || !s.gun) return; s.gun.safety = false; snapSound(); U.toast('click. off.', 1600); };

  /* ---------------- a hostage: voss.js has the rest */
  GN.takeHostage = function (d) {
    var s = S(); if (!s || s.done || !d || !s.gun || !s.gun.out || s.cuffs !== 'off') return;
    s.gun.hostage = d.key; s.gun.swatDue = 9e15; s.gun.warnDue = 9e15;
    GN.aim(d.key, true);
    if (TR.voss) TR.voss.start(d);
  };

  /* ============================================================ the door comes in */
  GN.tick = function (dt) {
    var s = S();
    var h = Math.min(dt, 0.05);
    for (var i = GN.fx.length - 1; i >= 0; i--) { var f = GN.fx[i]; f.t += h; if (f.k === 'smoke') { f.x += f.vx * h; f.y += f.vy * h; f.r += h * 6; } if (f.t > f.life) GN.fx.splice(i, 1); }
    for (i = GN.bits.length - 1; i >= 0; i--) { var b = GN.bits[i]; if (b.rest) continue; b.vy += 7.2 * h; b.x += b.vx * h * 60; b.y += b.vy * h * 60; b.a += b.va * h * 60; if (b.y > (b.mirror ? room.BACK : T.yF + 8)) { b.y = b.mirror ? room.BACK : T.yF + 8; b.vy *= -0.2; b.vx *= 0.5; if (Math.abs(b.vy) < 0.3) b.rest = true; } }
    HN.recoil = Math.max(0, (HN.recoil || 0) - h * 4);
    if (!s || s.done || !s.gun || !s.gun.out) return;
    var aimed = D.get(s.gun.aim); if (aimed && aimed.g && aimed.g.alive) HN.aimAt = aimPoint(aimed);
    if (s.gun.hostage) return;
    var t = Date.now(), x = X();
    if (s.gun.warnDue && t > s.gun.warnDue && !s.gun.warned) { s.gun.warned = true; warn(); }
    if (s.gun.swatDue && t > s.gun.swatDue && !s.gun.breach && !(x && x.busy && x.busy() && t < s.gun.swatDue + 8000)) GN.breach('door');
  };
  GN.after = function (next) {
    var s = S(); if (!s || s.done || !s.gun) return next();
    var g = s.gun;
    /* his holster's lighter than it was. a couple of exchanges, and he notices: use it or lose it */
    if (g.have && !g.out && g.from === 'holster') {
      g.held = (g.held || 0) + 1;
      var own = D.get(g.owner);
      if (own && own.state === 'here' && own.g && own.g.alive && g.held >= 2 && Math.random() < Math.min(0.6, 0.15 + 0.12 * g.held)) return noticeGun(own, next);
      return next();
    }
    if (!g.out || g.hostage) return next();
    if (!g.warned && s.turns.length >= (g.swatTurn || 99) - 1) { g.warned = true; warn(); setTimeout(next, 4200); return; }
    if (g.warned && s.turns.length >= (g.swatTurn || 99) && !g.breach) { GN.breach('door'); return; }
    next();
  };
  function noticeGun(own, next) {
    var s = S(), x = X(), g = s.gun;
    D.setPose(own, 'badge');
    var t = x.bark(own, pick(['...Hang on. Where\'s my- where\'s my GUN?', 'Why is my holster... where is my gun.', '...My gun. My GUN. Who has my gun?']), { delay: 300, shout: true });
    setTimeout(function () {
      if (!S() || S().done) return;
      var o = dets().filter(function (q) { return q !== own; })[0] || own;
      x.bark(o, pick(['HANDS! HANDS ON THE TABLE! NOW!', 'Don\'t you MOVE. Hands. HANDS.']), { delay: 100, shout: true });
      setTimeout(function () {
        if (!S() || S().done) return;
        g.have = false; g.taken = 'found'; HN.gun = null; HN.gunOut = false;
        own.p.gunGone = false; if (s.keys[own.key]) s.keys[own.key].gunGone = false;
        x.charge('Theft of a peace officer\'s firearm');
        if (TR.keys && TR.keys.caught) TR.keys.caught(o, 'gun');
        x.notes.push(nameOf(own) + ' NOTICED HIS GUN WAS GONE AND THEY FOUND IT ON HIM, IN HIS LAP');
        setTimeout(next, 3800);
      }, 1400);
    }, 300 + t * 1000 + 800);
  }
  function warn() {
    var s = S(), x = X(); if (!s || s.done || !s.gun || s.gun.breach) return;
    var line = vossName(s) + ' Put it on the table, slide it away from you, and put your hands on your head. That\'s the only way this goes where you walk out of that room.';
    if (TR.ev && TR.ev.captain) {
      room.intercom(4);
      var Y = TR.syn, dur = Y && Y.radio ? Y.radio(line, { pitch: 188, gain: 0.9 }) : line.length * 0.055; if (!dur) dur = line.length * 0.055;
      x.line({ tag: 'LT. VOSS (INTERCOM)', text: line, dur: dur, col: '#f0a0a0' }); x.log('det', 'LT. VOSS (INTERCOM)', line);
    }
    x.notes.push('Lt. Mara Voss of the county crisis team came on the intercom: SWAT is in the hall; put the gun down or they come in');
    var Y2 = TR.syn; if (Y2 && Y2.boots) setTimeout(function () { Y2.boots(14, 3); }, 1800);
  }
  function vossName(s) { var nk = s.nick || 'son'; return 'This is Lieutenant Mara Voss, county crisis team. ' + (nk === 'son' ? 'I\'ve got your file in my hand.' : 'I know who you are, ' + (nk.charAt(0) + nk.slice(1).toLowerCase()) + '. I\'ve got your file in my hand.'); }
  GN.vossName = vossName;
  /* through the door (or, the riot team, through the glass): white, boots, shouting, and whatever's in your hands decides */
  GN.breach = function (how) {
    var s = S(), x = X(); if (!s || s.done || !s.gun || s.gun.breach) return;
    var g = s.gun; g.breach = how || 'door';
    x.setBusy(true, '');
    if (TR.cctv && !TR.cctv.dead) TR.cctv.shot('breach', { dur: 5 });
    if (how === 'mirror') { var m = room.mirror; if (!m.broken) { m.broken = { x: (m.x0 + m.x1) / 2, y: (m.y0 + m.y1) / 2, t: Date.now(), who: [], big: true }; for (var i = 0; i < 30; i++) GN.bits.push({ x: m.broken.x + rnd(-80, 80), y: m.broken.y + rnd(-40, 40), vx: rnd(-1, 2.6), vy: rnd(-1, 1), a: rnd(0, 6), va: rnd(-0.3, 0.3), w: rnd(2, 7), glass: true, mirror: true }); } }
    else room.openDoor(1e9);
    var Y = TR.syn, ac = Y && Y.ctx();
    if (ac) { var o = Y.room(how === 'mirror' ? 120 : room.door.cx), t = ac.currentTime + 0.02; Y.noise(o, t, 0.35, 'lowpass', 700, 120, 0.7, 1.1, 0.001); Y.tone(o, t, 0.4, 'sine', 70, 35, 0.9, 0.002); if (Y.ring) setTimeout(function () { Y.ring(5, 1); }, 300); }
    U.white(true, 40); setTimeout(function () { U.white(false, 1400); }, 260);
    if (TR.cam) TR.cam.kick(18);
    x.mark(how === 'mirror' ? 'THE RIOT TEAM COMES THROUGH THE MIRROR' : 'SWAT COMES THROUGH THE DOOR');
    var shout = ['DROP IT! DROP IT!', 'GET DOWN! GET DOWN ON THE GROUND!', 'GUN! GUN! GUN!', 'HANDS! SHOW ME YOUR HANDS!'];
    setTimeout(function () { if (Y && Y.radio) Y.radio(pick(shout), { pitch: 120, gain: 1.2 }); }, 500);
    setTimeout(function () { if (Y && Y.radio) Y.radio(pick(shout), { pitch: 104, gain: 1.1 }); }, 1300);
    setTimeout(function () {
      if (!S() || S().done) return;
      /* what's in your hands */
      var held = g.out && !g.dropped, killed = g.killed.length, p = !held ? 0 : killed ? 0.9 : g.shots.length ? 0.55 : 0.4;
      if (s.force && s.force.swatdie) p = 1; if (s.force && s.force.swatlive) p = 0;
      if (Math.random() < p) {
        if (TR.sfx && TR.sfx.gun) { TR.sfx.gun('rifle', T.cx - 80); setTimeout(function () { TR.sfx.gun('rifle', T.cx + 60); }, 120); setTimeout(function () { TR.sfx.gun('pistol', T.cx); }, 260); }
        X().red(1);
        x.die(how === 'mirror' ? 'riot' : 'swat', how === 'mirror' ? 'the county riot team' : 'Precinct 9 SWAT');
      } else {
        if (held) { if (TR.sfx && TR.sfx.gun) TR.sfx.gun('pistol', T.cx); (s.case.injuries = s.case.injuries || []).push({ what: 'a gunshot wound', where: 'left shoulder', by: 'SWAT', caught: true }); x.red(0.9); }
        else (s.case.injuries = s.case.injuries || []).push({ what: 'a knee in the back', where: 'back', by: 'SWAT', caught: true });
        HN.gun = null; HN.gunOut = false; g.out = false; g.have = false;
        x.charge('Resisting arrest');
        setTimeout(function () { endGun(how === 'mirror' ? 'riot' : 'breach'); }, 1200);
      }
    }, 2100);
  };
  /* the night ends in handcuffs (the gun ones): main.js does the card and the record */
  function endGun(how) {
    var s = S(), x = X(); if (!s || s.done) return;
    s.gun.end = how;
    var d = dets()[0], line = { down: 'Get him up. Get him OUT of my room.', tackled: 'Got it! I got it! I got the gun!', empty: 'One round. Ren\'s gun only ever had the one.', breach: 'Suspect down! Suspect down! Gun\'s clear!', riot: 'CLEAR! Suspect\'s down! Hostage is out!' }[how] || 'Book him.';
    x.endNow('jail', { lines: [{ who: d ? d.key : 'A', say: line }], why: 'gun', gun: how, byTag: how === 'breach' || how === 'riot' ? 'SWAT' : '' });
  }
  GN.endGun = endGun;

  /* ============================================================ what the model is told about it */
  GN.status = function (s) {
    var L = []; if (!s.gun) return L;
    var g = s.gun, k = KINDS[g.kind] || KINDS.pistol;
    if (g.have && !g.out) return L;
    if (!g.have && !g.out) return L;
    var aimed = g.aim && s.keys[g.aim] ? D.name(s.keys[g.aim]) : null;
    L.push('HE HAS A GUN: ' + describe(g) + ', out since exchange ' + g.at + (aimed ? ', pointed at ' + aimed : '') + '. ' + (g.rounds > 0 ? '' : 'It is empty (nobody in the room knows that for sure). ') + 'This is the whole scene now. Everybody in the room is frozen with their hands up or open. Nobody lunges for it and nobody touches anything on the table. The detectives try to talk him down, each in their own way: calm voices, his name, what happens to him if he does this, what is waiting in the hall. Short lines. verdict MUST be "": the game decides how this ends, not you. Do not use "slam", "lean", "loom", "flip_table", "pace", "photo", "slide_near", "pull_away", "rights" or "recorder_off"/"recorder_on"; use "hands_up" or "none".');
    if (g.shots.length) L.push('Shots fired so far: ' + g.shots.map(function (q) { return q.what === 'det' ? 'he shot ' + (s.keys[q.key] ? D.name(s.keys[q.key]) : 'a detective') + ' dead' : 'he shot the ' + { light: 'light out', cam: 'corner camera off the wall', rec: 'tape recorder to pieces', clock: 'clock on the wall', mirror: 'one-way mirror out' }[q.what]; }).join('; ') + '.');
    if (g.killed.length) L.push('A DETECTIVE IS DEAD on the floor of this room. Anyone still standing is terrified and furious. ' + dets().filter(function (q) { return q.drawn; }).map(function (q) { return D.name(q.p) + ' has his own gun drawn on him.'; }).join(' '));
    if (g.warned) L.push('SWAT is in the hall. Lt. Voss told him on the intercom to put it down. They come in any moment.');
    if (s.cuffs === 'off') L.push('His cuffs are off.');
    return L;
  };
  /* a reply from the model, while it's out: nobody ends it, nobody leans on him, nobody touches the tape */
  var SAFE = { none: 1, stare: 1, hands_up: 1, point: 0, sit_back: 0 };
  GN.sanitize = function (r) {
    var s = S(); if (!s || !s.gun || !s.gun.out || !r) return r;
    r.verdict = ''; r.enter = ''; r.leave = ''; r.photo = 0;
    (r.lines || []).forEach(function (l) { if (!SAFE[l.do]) l.do = 'none'; });
    return r;
  };
  /* the script, while it's out (no model, or the model fell over) */
  var TALK = {
    good: ['Look at me. Nobody in this room wants to die tonight. That includes you.', 'You can still walk this back. Put it on the table. I\'ll tell them you put it down yourself.', 'Think about what happens after. There\'s an after. Make it a good one.'],
    bad: ['You think you\'re walking out of here? There\'s twenty guys in that hall.', 'Do it, then. Go on. You haven\'t got the stones.', 'You put that down or so help me God.'],
    burned: ['I\'m too tired to die tonight. Put it down.', 'Two weeks from my pension. Two weeks. Put it down.', 'Whatever you\'re thinking, they already thought of it out in the hall.'],
    book: ['For the record, the suspect is armed. Sir, place the weapon on the table.', 'Everything you do now is being written down. Put it down.', 'There is no version of this where the gun helps you.'],
    dirty: ['Okay. Okay. Let\'s talk numbers. What do you want?', 'Heh. You and me, we can work something out. Put it down and we\'re just two guys talking.', 'Nobody has to know about any of this. Nobody.'],
    truecrime: ['Okay so in like ninety percent of cases this ends really badly. Please don\'t be the ninety percent.', 'I have so many questions. Please don\'t shoot me before I ask them.', 'This is the episode. This is THE episode. Please let me live to record it.'],
    rookie: ['I-I have a mom. I have a mom!', 'Please. It\'s my first day. It\'s my FIRST DAY.', 'The cards don\'t cover this. None of the cards cover this.'],
    psychic: ['I see you putting it down. I really, really see it.', 'The cards said the Tower. I should have listened to the cards.'],
    legend: ['Ren had a gun in this room once. You know what he did with it? Nothing. Think about that.', 'Put it down, son. It\'s not a door.'],
    vigilante: ['Go on.', 'You\'re already dead. You just don\'t know it yet.'],
    fridge: ['PUT IT DOWN.', 'PLEASE.']
  };
  GN.script = function (s) {
    var ds = dets(), lines = [], lt = (s.turns[s.turns.length - 1] || {}).you || '';
    ds.slice(0, 2).forEach(function (d, i) {
      var r = d.drawn ? ['Drop it. DROP IT.', 'I will put you down. Don\'t make me.', 'One more word. One.'] : TALK[d.p.role] || TALK.good;
      var t = pick(r);
      if (/\b(car|door|out|leave|let me go|walk)\b/i.test(lt) && i === 0 && !d.drawn) t = pick(['There\'s no car. There\'s a hallway full of guys with rifles.', 'Out where? Out THERE? Listen to the hall.']);
      if (/\b(kill|shoot|die|dead)\b/i.test(lt) && i === 0) t = pick(['Nobody is dying tonight. Not you. Not me.', 'You don\'t want that. You don\'t.']);
      lines.push({ who: d.key, say: t, do: d.drawn ? 'none' : 'hands_up' });
    });
    if (!lines.length) lines.push({ who: 'A', say: '...', do: 'none' });
    return { lines: lines, verdict: '', claims: [], charges: s.charges.slice(), suspicion: s.suspicion, mood: {}, photo: 0 };
  };

  /* ============================================================ drawing */
  /* the gun in your hands, in their space (called from table.js inside the hands' transform, scale ~1.85) */
  GN.drawHeld = function (ctx, t) {
    var kind = HN.gun; if (!kind || !HN.gunOut) return;
    var rc = HN.recoil || 0, ang = clamp((HN.aimDX || 0) * 0.01, -0.5, 0.5);
    ctx.save(); ctx.translate(0, -10 - rc * 5); ctx.rotate(ang - rc * 0.08);
    var dark = '#141416', mid = '#2a2b2f', hi = 'rgba(255,255,255,0.16)';
    if (kind === 'revolver' || kind === 'snub') {
      var bl = kind === 'snub' ? 5 : 9;
      /* the frame and the grip between your fists, the cylinder, the hammer, the barrel going away from you */
      ctx.fillStyle = kind === 'revolver' ? '#5a4a3a' : '#2b2a28'; ctx.fillRect(-2.6, -3, 5.2, 7);
      if (kind === 'revolver') { ctx.fillStyle = 'rgba(190,190,180,0.45)'; ctx.fillRect(-2.6, -1, 5.2, 2.2); }
      ctx.fillStyle = mid; ctx.beginPath(); ctx.ellipse(0, -6, 4.6, 3.1, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark; for (var c = 0; c < 5; c++) { var ca = -Math.PI * 0.9 + c * Math.PI * 0.45; ctx.beginPath(); ctx.arc(Math.cos(ca) * 3.1, -6 + Math.sin(ca) * 2, 0.8, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = hi; ctx.fillRect(-3.6, -7.6, 2.2, 0.7);
      ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(-1.6, -8.6); ctx.lineTo(1.6, -8.6); ctx.lineTo(1.1, -8.6 - bl); ctx.lineTo(-1.1, -8.6 - bl); ctx.closePath(); ctx.fill();
      ctx.fillStyle = mid; ctx.fillRect(-0.5, -10.2 - bl, 1, 1.8);
      ctx.fillStyle = '#0a0a0b'; ctx.fillRect(-1.2, -9.4, 2.4, 1.2);
    } else {
      var nick = kind === 'compact';
      var sl = nick ? '#b8bcc0' : '#1b1c1f', sl2 = nick ? '#8a8e92' : '#2c2e32';
      ctx.fillStyle = '#0d0d0f'; ctx.fillRect(-2.8, -3, 5.6, 7);
      ctx.fillStyle = sl2; ctx.beginPath(); ctx.moveTo(-4.4, -4); ctx.lineTo(4.4, -4); ctx.lineTo(4.2, -9.4); ctx.lineTo(-4.2, -9.4); ctx.closePath(); ctx.fill();
      ctx.fillStyle = sl; ctx.beginPath(); ctx.moveTo(-3.4, -9.4); ctx.lineTo(3.4, -9.4); ctx.lineTo(2, -17); ctx.lineTo(-2, -17); ctx.closePath(); ctx.fill();
      ctx.fillStyle = hi; ctx.fillRect(-3.2, -9.2, 6.4, 0.6);
      /* the rear sight's notch, the front post down the slide */
      ctx.fillStyle = '#060607'; ctx.fillRect(-2.8, -10.4, 1.8, 1.2); ctx.fillRect(1, -10.4, 1.8, 1.2); ctx.fillRect(-0.45, -17.8, 0.9, 1.6);
      if (HN.gun && S() && S().gun && S().gun.safety) { ctx.fillStyle = '#d23a2a'; ctx.fillRect(3.1, -6.6, 1, 1); }
    }
    ctx.restore();
  };
  /* in the room: the flash, the smoke, the glass, what's left of the light; the gun on the table */
  GN.drawWorld = function (ctx) {
    for (var i = 0; i < GN.bits.length; i++) { var b = GN.bits[i]; ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.fillStyle = b.tape ? '#3a2416' : b.mirror ? 'rgba(160,180,190,0.75)' : 'rgba(220,230,235,0.75)'; ctx.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / (b.tape ? 6 : 2)); ctx.restore(); }
    for (i = 0; i < GN.fx.length; i++) {
      var f = GN.fx[i], k = 1 - f.t / f.life;
      if (f.k === 'flash') { var g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, 26); g.addColorStop(0, 'rgba(255,250,220,' + (0.95 * k).toFixed(3) + ')'); g.addColorStop(0.35, 'rgba(255,190,90,' + (0.7 * k).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, 26, 0, Math.PI * 2); ctx.fill(); }
      else if (f.k === 'smoke') { ctx.fillStyle = 'rgba(200,200,195,' + (0.16 * k).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill(); }
    }
  };
  /* the hands' aim, every frame: how far over and up the target is from where your hands rest */
  GN.aimOffset = function (a) {
    if (!HN.gunOut || !HN.aimAt) { HN.aimDX = 0; return null; }
    var dx = HN.aimAt.x - a.x, dy = HN.aimAt.y - a.y;
    HN.aimDX = dx;
    return { x: clamp(dx * 0.1, -26, 26), y: clamp(-18 + dy * 0.02, -30, -10) };
  };
  GN.holsterPos = function () { return holsterPos(); };
  GN.reset = function () { GN.fx.length = 0; GN.bits.length = 0; HOL.strap = false; HOL.w = null; HN.gun = null; HN.gunOut = false; HN.aimAt = null; HN.recoil = 0; };
})();
