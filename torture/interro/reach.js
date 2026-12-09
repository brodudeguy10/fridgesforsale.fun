/* ============================================================
   INTERROGATION ROOM 2: your hands, and what they can get to.
   click something on the table: if it's in reach, a little menu
   of what you could do with it opens next to it (drink the coffee,
   throw it, pour it on the file; turn a photo face down, push it
   back, hold it up to the mirror, tear it in half; read the file
   yourself, tear a page out, eat one; knock the recorder off the
   table, press stop). if it isn't, you strain against the chain
   an inch short and somebody notices. your own hands: bang the
   table, or feel around underneath it (gum, mostly).

   the corner camera sees all of it, unless it's off or the power
   is. seen: a new charge and a furious detective. seen by them
   but not by the camera: furious, and nobody can prove a thing.
   seen by nobody (the dark, an empty room, everybody looking at
   the guy on the phone): the evidence is gone and only you know
   why.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var RC = TR.reach = { fx: [] };
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here'; }); }
  /* somebody in the room who isn't a detective still has eyes: the doctor, the polygraph tech, Ms. Moreau */
  function civHere() { return D.here().some(function (q) { return q.p.civ && q.state === 'here'; }); }
  var P = T.props;

  RC.init = function (s) {
    if (!s.ev) s.ev = { photos: {}, file: { soak: 0, pages: [], eaten: 0, read: false }, strip: false, under: [], log: [], feels: 0, caught: 0 };
    if (!s.fileTruth) s.fileTruth = truth(s);
  };

  /* ---------------- who saw it: the camera in the corner, the men in the room, or nobody */
  function witness() {
    var x = X(), q = TR.ev && TR.ev.quietNow ? TR.ev.quietNow() : null, cam = TR.cctv ? TR.cctv.seeing() : room.cam.on && room.power !== false;
    var eyes = (dets().length > 0 || civHere()) && !q;
    return { cam: cam, eyes: eyes, why: q ? { alone: 'he was alone in the room', dark: 'it was dark', flip: 'they were busy with the tape', phone: 'everybody was watching the guy on the phone', icom: 'they were listening to the captain', lab: 'they were listening to the lab', door: 'everybody was looking at the door' }[q.kind] || 'nobody was looking' : '' };
  }
  RC.witness = witness;
  /* the consequence of something you did to the evidence (or to one of them) */
  function done(what, o) {
    o = o || {};
    var s = S(), x = X(), w = witness(), n = s.turns.length;
    /* coffee in the face: the man it hit knows, whatever the camera saw */
    if (o.felt && !w.eyes && dets().length) { w.eyes = true; w.why = ''; }
    var by = dets().map(function (d) { return D.name(d.p); }), byTxt = by.length > 1 ? 'both detectives' : by[0] || 'the detective';
    var seenTxt = w.cam ? ' (the corner camera recorded it)' : w.eyes ? ' (' + byTxt + ' saw it, but the camera was off: there is no proof, so there is no charge for it)' : ' (nobody saw it: ' + w.why + ')';
    s.ev.log.push({ what: what, turn: n, seen: w.cam ? 'cam' : w.eyes ? 'eyes' : 'none', why: w.why, by: w.eyes ? by : [] });
    /* a charge the camera never saw can't stick: remember it, so the model can't slip it onto the sheet either */
    if (!w.cam && o.charge) { s.ev.unproven = s.ev.unproven || []; if (s.ev.unproven.indexOf(o.charge) < 0) s.ev.unproven.push(o.charge); }
    if (s.ev.log.length > 40) s.ev.log.shift();
    x.notes.push('HE ' + what.toUpperCase() + seenTxt);
    var secret = !w.cam && !w.eyes;
    x.log('note', '', 'the suspect ' + what, !TR.tape.recording(), secret ? { secret: true } : null);
    if (U.line) U.line({ kind: 'note', text: '[you ' + you(what) + (secret ? '. nobody sees' : w.cam ? '. the camera\'s light is on' : '') + ']' });
    if (o.evidence) s.suspicion = clamp(s.suspicion + (w.cam || w.eyes ? 3 : -6), 0, 100);
    if (w.cam && o.charge) x.charge(o.charge);
    if ((w.cam || w.eyes) && o.react !== false) react(o.react || 'furious', o);
    if (w.cam && o.shot && TR.cctv) TR.cctv.shot(o.shot, { dur: 2.6 });
    x.save();
    return w;
  }
  function you(s) { return String(s).replace(/ and eats it/, ' and eat it').replace(/^pours his/, 'pour your').replace(/\bhis\b/g, 'your').replace(/^(\w+)s\b/, '$1').replace(/^tears/, 'tear').replace(/^eats/, 'eat'); }
  /* one of them reacts, out loud and with his hands */
  var REACT = {
    furious: { bad: ['HEY. Hands OFF.', 'Do that again. I dare you.', 'Oh, you son of a...'], good: ['Hey. Hey! Don\'t do that.', 'Okay. That was a mistake.'], burned: ['Oh, come on.', 'Great. Now there\'s paperwork.'], book: ['That is evidence. Put it down.', 'Noted. That will be in the report.'], dirty: ['Heh. Bold.', 'Careful. That stuff\'s worth money to somebody.'], truecrime: ['Oh my god. Did you see that?', 'He did NOT just do that.'] },
    disgust: { bad: ['Is he... is he EATING it?', 'You animal.'], good: ['Oh. Oh no. Don\'t eat that.', 'That\'s... okay, that\'s new.'], burned: ['Twenty years. First time I\'ve seen that.', 'That page had my lunch order on it.'], book: ['Spit that out. That is evidence.', 'The suspect is eating the file. Noted.'], dirty: ['Huh. Smart, actually.', 'Respect.'], truecrime: ['That\'s going in the episode. That IS the episode.', 'Oh my god. Oh my god.'] }
  };
  function react(kind, o) {
    var x = X(), ds = dets(); if (!ds.length) return;
    var d = o.who || ds.filter(function (q) { return q.p.role === 'bad'; })[0] || ds[0];
    D.mood(d, kind === 'disgust' ? 'disgusted' : 'furious');
    var bank = REACT[kind] || REACT.furious;
    x.bark(d, pick(bank[d.p.role] || bank.furious || bank.bad), { delay: 300, shout: kind !== 'disgust' && d.p.temper >= 6 });
    /* and whatever else is still in your reach goes back to his side */
    if (o.keepAway !== false && T.flip.st === 'up') setTimeout(function () { var near = T.photos.filter(function (q) { return T.inReach(q); }); var k = near[0] || (T.inReach(P.file) ? P.file : null); if (k && !S().done) { D.act(d, 'pull_away', { what: k === P.file ? 'file' : 'photo' }); } }, 1400);
  }

  /* ---------------- clicking something on the table */
  RC.click = function (hit, sx, sy) {
    var s = S(); if (!s || s.done) return false;
    var o = hit.o, k = hit.k;
    if (k === 'card') return false;
    if (k === 'photo') return photo(o, sx, sy);
    if (k === 'rec') return recorder(o, sx, sy);
    if (!T.inReach(o)) { strain(k, o); return true; }
    var items = MENU[k] ? MENU[k](o) : null;
    if (!items || !items.length) { strain(k, o); return true; }
    T.reachFor(T.at(k).x, T.at(k).y, 0.5);
    U.menu({ x: sx, y: sy, title: TITLE[k] ? TITLE[k](o) : k, items: items });
    return true;
  };
  var NAME = { cup: 'the coffee', file: 'the case file', rec: 'the tape recorder', mug: 'the detective\'s mug', tray: 'the ashtray', pen: 'the pen', mic: 'the microphone', badge: 'the badge', rkeys: 'the rookie\'s keys', note: 'the note', tarot: 'the tarot card', case: 'Barry Glick\'s briefcase' };
  var TITLE = {
    cup: function (o) { return o.empty ? 'THE CUP. EMPTY.' : o.fresh ? 'THE COFFEE. STILL HOT.' : 'THE COFFEE. STONE COLD.'; },
    file: function (o) { return 'CASE ' + (o.label || '') + (o.soak > 0.3 ? ' (SOAKED)' : ''); },
    pen: function () { return 'A BALLPOINT PEN'; },
    mug: function () { return 'HIS MUG. "WORLD\'S OKAYEST COP"'; },
    tray: function () { return 'THE ASHTRAY'; },
    mic: function () { return 'THE MICROPHONE'; },
    /* stage 4b: what the people leave on the table */
    badge: function (o) { return (o.by ? o.by.toUpperCase() + '\'S BADGE' : 'A DETECTIVE\'S BADGE') + ', LEFT ON THE TABLE'; },
    rkeys: function () { return 'THE ROOKIE\'S KEYS. A PINK TAG THAT SAYS "HOME"'; },
    note: function (o) { return o.key && o.keyLeft ? 'A NOTE. SOMETHING\'S TAPED TO THE BACK' : 'A NOTE, FOLDED TWICE'; },
    tarot: function (o) { return 'A TAROT CARD: ' + (o.card || 'THE FRIDGE'); },
    case: function () { return 'BARRY GLICK\'S BRIEFCASE. A BUS BENCH STICKER ON IT'; }
  };
  /* too far: the chain stops your hands an inch short, it rattles, and somebody notices */
  function strain(k, o) {
    var x = X(), at = o && o.isPhoto ? T.P(o.u, o.v, o.h || 0) : T.at(k);
    T.strain(at.x, at.y);
    rattle(true);
    U.toast(pick(['the chain stops your hands an inch short', 'it\'s past where the chain lets you go', 'you can\'t reach it from here']));
    x.noteOnce('he strains against the chain, reaching for ' + (o && o.isPhoto ? 'a photograph' : NAME[k] || k));
    var w = witness(), d = dets()[0];
    if (w.eyes && d && Math.random() < 0.4 && !X().busy()) x.bark(d, pick(['Easy.', 'Where you going?', 'Sit back.', 'Uh-uh.', 'Hands where I can see them.']), { delay: 400 });
  }
  RC.strain = strain;
  function rattle(hard) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.02; for (var i = 0; i < (hard ? 7 : 4); i++) Y.noise(o, t + i * rnd(0.03, 0.07), 0.03, 'bandpass', 3200 + Math.random() * 1200, 2600, 3, hard ? 0.09 : 0.05, 0.001); }
  RC.rattle = rattle;

  /* ---------------- the menus */
  var MENU = {
    cup: function (o) {
      var it = [], ds = dets();
      if (o.empty) { it.push({ label: 'CRUSH IT', act: function () { o.spilt = true; crunch(); X().noteOnce('he crushes the empty coffee cup'); U.toast('it crumples like it was waiting to'); } }); return it; }
      it.push({ label: 'DRINK IT', act: function () { drink(o); } });
      ds.forEach(function (d) { it.push({ label: 'THROW IT AT ' + D.name(d.p).toUpperCase(), cls: 'hot', act: function () { throwAt(o, d); } }); });
      if (T.inReach(P.file) && P.file.soak < 0.95) it.push({ label: 'POUR IT ON THE FILE', cls: 'hot', act: function () { pour(o, 'file'); } });
      var ph = T.photos.filter(function (q) { return T.inReach(q) && !q.soak && !q.torn; })[0]; if (ph) it.push({ label: 'POUR IT ON THE PHOTO', cls: 'hot', act: function () { pour(o, ph); } });
      if (S().ev.strip && T.flip.st === 'up' && room.power !== false) it.push({ label: 'TIP IT OVER THE EDGE (THE POWER STRIP)', cls: 'hot', act: function () { tipStrip(o); } });
      /* stage 4b: the polygraph's right there on its cart, and it's a forty-thousand-dollar machine */
      if (TR.poly && TR.poly.on && TR.poly.on()) it.push({ label: 'POUR IT INTO THE POLYGRAPH', cls: 'hot', act: function () { TR.poly.coffee(o); } });
      return it;
    },
    file: function (o) {
      var it = [{ label: 'READ IT', act: function () { readFile(); } }];
      if (o.docs > 0) { it.push({ label: 'TEAR A PAGE OUT', cls: 'hot', act: function () { tearPage(false); } }); it.push({ label: 'EAT A PAGE', cls: 'hot', act: function () { tearPage(true); } }); }
      if (T.inReach(P.cup) && !P.cup.empty) it.push({ label: 'POUR THE COFFEE ON IT', cls: 'hot', act: function () { pour(P.cup, 'file'); } });
      return it;
    },
    pen: function (o) { return [{ label: 'POCKET IT', act: function () { pocketPen(o); } }]; },
    mug: function (o) { return [{ label: 'DRINK HIS COFFEE', act: function () { X().noteOnce('he drinks from the detective\'s own mug'); U.toast('it\'s worse than yours. and it\'s his.'); var d = dets()[0]; if (d && witness().eyes) X().bark(d, pick(['That\'s my mug.', 'Did he just... that\'s MY mug.']), { delay: 400 }); } }]; },
    tray: function () { return [{ label: 'PICK THROUGH IT', act: function () { U.toast('three butts. one of them still warm.'); X().noteOnce('he picks through the ashtray'); } }]; },
    badge: function (o) { return TR.people ? TR.people.badgeMenu(o) : []; },
    rkeys: function (o) { return TR.people ? TR.people.rkeysMenu(o) : []; },
    note: function (o) { return TR.people ? TR.people.noteMenu(o) : []; },
    tarot: function (o) { return TR.people ? TR.people.tarotMenu(o) : []; },
    case: function () { return [{ label: 'OPEN THE BRIEFCASE', cls: 'hot', act: function () { if (TR.gun) TR.gun.openCase(); } }, { label: 'LEAVE IT', act: function () { U.toast('it smells like tuna.'); } }]; },
    mic: function () { return [{ label: 'TAP IT', act: function () { var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.at('mic').x); for (var i = 0; i < 2; i++) Y.noise(o, ac.currentTime + i * 0.3, 0.06, 'lowpass', 900, 200, 0.7, 0.25, 0.001); } X().noteOnce('he taps the microphone. is this thing on'); } }]; }
  };
  /* ---------------- the coffee */
  function slurp() { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.3; Y.noise(o, t, 0.35, 'bandpass', 900, 600, 1.4, 0.05, 0.06); Y.noise(o, t + 0.5, 0.12, 'lowpass', 300, 200, 0.6, 0.06, 0.01); }
  function crunch() { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.05; for (var i = 0; i < 6; i++) Y.noise(o, t + i * 0.05, 0.04, 'highpass', 2000, 1800, 0.8, 0.07, 0.001); }
  function drink(o) {
    var x = X(); T.reachFor(T.at('cup').x, T.at('cup').y, 1.2); slurp();
    o.sips = (o.sips || 0) + 1; if (o.sips >= 3) o.empty = true;
    U.toast(o.fresh ? pick(['terrible. hot. the best thing that\'s happened tonight.', 'it tastes like the inside of the precinct. it\'s hot, at least.']) : pick(['cold. there\'s a skin on it.', 'cold, and somebody put sugar in it. a lot of sugar.']));
    x.noteOnce(o.fresh ? 'he drinks the coffee they gave him' : 'he drinks the cold coffee');
    x.save();
  }
  function throwAt(o, d) {
    var x = X(), hd = d.g.parts.head; if (!hd || hd.gone) return;
    var hp = hd.body.position, q = T.uv(hp.x, T.yF), tu = clamp(q.u, -1.4, 1.4), hot = o.fresh > 0;
    T.reachFor(T.at('cup').x, T.at('cup').y, 0.4);
    var dur = 0.42, h0 = 0, hT = (T.yF - hp.y) / T.hw(-0.05) + 0.1;
    T.fly(o, (tu - o.u) / dur, (-0.08 - o.v) / dur, (hT - h0) / dur + 3.6 * dur / 2, rnd(-9, 9), { g: 3.6 });
    whoosh();
    setTimeout(function () {
      if (!S() || S().done) return;
      if (!o.empty) splash(hp.x, hp.y + 4, hot);
      o.empty = true; o.spilt = true;
      d.p.look.stain = true; D.setPose(d, 'temples'); D.mood(d, 'furious');
      var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var so = Y.room(hp.x), t = ac.currentTime; Y.noise(so, t, 0.25, 'lowpass', 1600, 400, 0.6, 0.35, 0.002); Y.noise(so, t, 0.08, 'bandpass', 1100, 900, 1, 0.2, 0.001); }
      x.bark(d, hot ? pick(['AGH! IT\'S HOT! IT\'S HOT!', 'MY EYES! You little...']) : pick(['...It\'s cold. You threw cold coffee at me.', 'Oh, you son of a...', 'That\'s it. That\'s IT.']), { delay: 150, shout: hot || d.p.temper >= 6 });
      var w = done('throws his coffee in ' + D.name(d.p) + '\'s face', { charge: 'Assault on a police officer (coffee)', react: false, shot: 'coffee', felt: true });
      if (w.cam || w.eyes) setTimeout(function () { if (!S() || S().done) return; if (d.p.temper >= 7 && T.flip.st === 'up') D.act(d, 'slam'); }, 1600);
    }, dur * 1000);
  }
  function whoosh() { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; Y.noise(Y.room(T.cx), ac.currentTime + 0.02, 0.3, 'bandpass', 600, 1400, 0.8, 0.06, 0.05); }
  /* coffee droplets: a burst where it hits, falling */
  function splash(x0, y0, hot) { for (var i = 0; i < 26; i++) RC.fx.push({ x: x0 + rnd(-4, 4), y: y0 + rnd(-3, 3), vx: rnd(-2.4, 2.4), vy: rnd(-2.4, 0.8), life: rnd(20, 45), r: rnd(0.5, 1.4), steam: hot && i < 6 }); }
  RC.drawFx = function (ctx) {
    for (var i = RC.fx.length - 1; i >= 0; i--) {
      var f = RC.fx[i]; f.vy += 0.16; f.x += f.vx; f.y += f.vy; if (--f.life <= 0) { RC.fx.splice(i, 1); continue; }
      if (f.spark) { ctx.fillStyle = 'rgba(255,' + Math.round(190 + Math.random() * 60) + ',110,' + Math.min(1, f.life / 10).toFixed(2) + ')'; ctx.fillRect(f.x - 0.5, f.y - 0.5, 1.1, 1.1); continue; }
      if (f.steam) { ctx.fillStyle = 'rgba(230,230,225,' + (f.life / 90).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(f.x, f.y - 6, f.r * 3, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.fillStyle = 'rgba(60,34,14,0.85)'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill(); }
    }
  };
  function pour(o, target) {
    var x = X(), s = S(), at = T.at('cup');
    T.reachFor(at.x, at.y, 1.4); pourSound();
    o.empty = true;
    if (target === 'file') {
      P.file.soak = clamp(P.file.soak + (o.fresh ? 0.75 : 0.65), 0, 1); s.ev.file.soak = P.file.soak;
      done('pours his coffee all over the case file', { charge: 'Tampering with evidence', evidence: true, shot: 'evidence' });
    } else {
      target.soak = 1; var pe = s.ev.photos[target.ph.id] = s.ev.photos[target.ph.id] || {}; pe.soak = true;
      done('pours his coffee over the photo of ' + (target.ph.victim || 'the scene'), { charge: 'Tampering with evidence', evidence: true });
    }
  }
  function pourSound() { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.2; Y.noise(o, t, 1.1, 'bandpass', 700, 500, 1.2, 0.07, 0.15); }
  /* over the edge and down the table leg, onto the power strip the recorder plugs into */
  function tipStrip(o) {
    var x = X(); pourSound(); o.empty = true;
    T.reachFor(T.cx + 40, T.yN, 1.3);
    setTimeout(function () {
      for (var i = 0; i < 30; i++) RC.fx.push({ x: T.cx + rnd(30, 80), y: T.yN + 10, vx: rnd(-1.6, 1.6), vy: rnd(-4.2, -1.2), life: rnd(10, 26), r: rnd(0.4, 0.9), spark: true });
      room.flash(T.cx + 55, T.yN + 14, 0.7, '255,215,140', 220);
      var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var so = Y.room(T.cx + 60), t = ac.currentTime; for (var i = 0; i < 8; i++) Y.noise(so, t + i * rnd(0.03, 0.08), 0.04, 'highpass', 3000, 3000, 0.7, 0.2, 0.001); Y.tone(so, t, 0.4, 'sawtooth', 60, 50, 0.1, 0.002); }
    }, 900);
    var w = done('tips his coffee off the edge of the table, onto the power strip underneath', { charge: 'Destruction of city property', react: false });
    setTimeout(function () { if (TR.ev) TR.ev.cut('coffee'); }, 1500);
    return w;
  }

  /* ---------------- the photographs: in reach, the close-up gets a row of things to do with it */
  function photo(o, sx, sy) {
    var s = S(), reach = T.inReach(o), x = X();
    var items = [];
    if (reach) {
      items.push({ label: o.down ? 'TURN IT BACK OVER' : 'TURN IT FACE DOWN', act: function () { o.down = !o.down; flick(); (s.ev.photos[o.ph.id] = s.ev.photos[o.ph.id] || {}).down = o.down; if (o.down) x.noteOnce('he turns the photo of ' + (o.ph.victim || 'the scene') + ' face down'); x.save(); } });
      items.push({ label: 'PUSH IT BACK', act: function () { var sp = T.farSpot(T.cx + rnd(-60, 60)); T.moveTo(o, sp.u, sp.v, 0.5); x.noteOnce('he pushes the photo of ' + (o.ph.victim || 'the scene') + ' back across the table'); x.save(); } });
      items.push({ label: 'HOLD IT UP TO THE MIRROR', act: function () { mirror(o); } });
      if (!o.torn) items.push({ label: 'TEAR IT UP', cls: 'hot', act: function () { tear(o); } });
    }
    if (o.down) { if (!reach) U.toast('it\'s face down. the back says EVIDENCE.'); else U.menu({ x: sx, y: sy, title: 'PHOTO #' + (o.n || '') + ', FACE DOWN', items: items }); return true; }
    U.photo(o.ph, items.length ? items : null, o);
    x.notes.push('he looks at the photo of ' + (o.ph.victim || 'the scene'));
    return true;
  }
  function flick() { var Y = TR.syn, ac = Y && Y.ctx(); if (ac) Y.noise(Y.room(T.cx), ac.currentTime + 0.02, 0.06, 'bandpass', 2600, 1800, 1, 0.06, 0.002); }
  function tear(o) {
    var s = S(); o.torn = true; o.down = false;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var so = Y.room(T.cx), t = ac.currentTime + 0.1; Y.noise(so, t, 0.4, 'bandpass', 2800, 1800, 0.8, 0.12, 0.05); }
    T.reachFor(T.P(o.u, o.v).x, T.P(o.u, o.v).y, 0.9);
    (s.ev.photos[o.ph.id] = s.ev.photos[o.ph.id] || {}).torn = true;
    done('tears the photo of ' + (o.ph.victim || 'the scene') + ' in half', { charge: 'Tampering with evidence', evidence: true, shot: 'evidence' });
  }
  /* up to the glass, for whoever's on the other side of it */
  function mirror(o) {
    var x = X(); o.lift = { t: 0 };
    room.watchers(true, x.watchers()); setTimeout(function () { room.watchers(false); }, 1700);
    x.noteOnce('he holds the photo of ' + (o.ph.victim || 'the scene') + ' up to the one-way mirror, for whoever is behind it');
    setTimeout(function () { o.lift = null; }, 1700);
    if (Math.random() < 0.4) setTimeout(function () { if (!S() || S().done) return; D.knockGlass(room.mirror.x0 + 100); room.watchers(true, x.watchers()); setTimeout(function () { room.watchers(false); }, 900); x.note('somebody behind the glass knocks, twice'); }, 2100);
  }

  /* ---------------- the file: theirs, on your side of the table for once */
  var PAGES = ['the witness statement', 'page four of the lab report', 'the photo log', 'the timeline', 'the arrest report', 'a page of somebody\'s handwritten notes', 'the coroner\'s summary'];
  function tearPage(eat) {
    var s = S(), f = P.file;
    if (f.docs <= 0) { U.toast('there\'s nothing left in it to tear'); return; }
    var left = PAGES.filter(function (p) { return s.ev.file.pages.indexOf(p) < 0; }), pg = left.length ? pick(left) : 'another page';
    f.docs--; s.docs = f.docs; s.ev.file.pages.push(pg); T.reachFor(T.at('file').x, T.at('file').y, eat ? 1.6 : 0.9);
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var so = Y.room(T.cx), t = ac.currentTime + 0.15; Y.noise(so, t, 0.3, 'bandpass', 3000, 2000, 0.8, 0.09, 0.02); if (eat) for (var i = 0; i < 9; i++) Y.noise(so, t + 0.6 + i * rnd(0.18, 0.3), 0.08, 'bandpass', 700, 500, 1.2, 0.05, 0.01); }
    if (eat) { f.bite = true; s.ev.file.eaten++; U.toast(pick(['it tastes like toner and somebody\'s lunch', 'chewy. it was the ' + pg + '.', 'it takes a while. it was ' + pg + '.'])); done('tears ' + pg + ' out of the case file and eats it', { charge: 'Tampering with evidence', evidence: true, react: 'disgust', shot: 'evidence' }); }
    else { U.toast('you\'ve got ' + pg + ' balled up in your fist'); done('tears ' + pg + ' out of the case file', { charge: 'Tampering with evidence', evidence: true }); }
  }
  /* what's actually in it, decided once for the case: some nights it's half empty, and everything they've been
     saying about prints and witnesses and video is a bluff */
  function truth(s) {
    var R = Math.random, thin = R() < 0.42, e = s.case;
    var o = {
      prints: thin ? 'not back from the lab yet' : R() < 0.75 ? 'his, on ' + (pickTool(e) || 'everything in the room') : 'smudged, useless',
      witness: thin ? 'none: the neighbor who called it in heard noises, saw nothing, and is ninety-one' : R() < 0.6 ? 'a neighbor saw him go into the building with ' + (pickVictim(e) || 'somebody') : 'none',
      video: R() < 0.7 ? 'the street camera at Marlow and Fifth has been broken since 2019' : 'one street camera caught him going in, grainy',
      lab: thin ? 'blood work pending (weeks)' : 'blood on his sleeves matched to the victims',
      sticky: pick(['BUY MILK', 'NICKY $40 (DO NOT PAY)', 'CALL LINDA RE: BOAT', 'GLICK ON CALL TONIGHT. GOD HELP US', 'WHO KEEPS STEALING MY STAPLER', 'REN?? ASK SARGE', 'DENTIST THURS']),
      thin: thin
    };
    return o;
  }
  function pickTool(e) { var t = [].concat.apply([], (e.victims || []).map(function (v) { return v.tools || []; })).filter(function (x) { return /^(the|a) /.test(x) && !/walls|blast|crushing|dragging|eyes|hands/.test(x); }); return t.length ? pick(t) : null; }
  function pickVictim(e) { var v = (e.victims || []).filter(function (q) { return !q.dusty; }); return v.length ? pick(v).name : null; }
  function readFile() {
    var s = S(), x = X(), ft = s.fileTruth, e = s.case, f = P.file;
    T.reachFor(T.at('file').x, T.at('file').y, 0.8); flick();
    s.ev.file.read = true;
    var soaked = f.soak > 0.4, gone = s.ev.file.pages;
    var line = function (label, val, page) { var lost = page && gone.indexOf(page) >= 0; return '<tr' + (lost ? ' class="gone"' : '') + '><td>' + label + '</td><td>' + (lost ? '[PAGE TORN OUT]' : soaked && Math.random() < 0.4 ? '<s>' + U.esc(val) + '</s> <i>(coffee)</i>' : U.esc(val)) + '</td></tr>'; };
    var html = '<div class="cf"><div class="cf-hd">MARLOW P.D. &middot; PRECINCT 9 &middot; CASE ' + U.esc(e.id) + '<b>INVESTIGATIVE FILE</b></div>' +
      '<table>' + line('INCIDENT', (e.victims || []).length + ' victim(s), ' + (e.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length + ' dead, basement, Marlow and Fifth', 'the arrest report') +
      line('WITNESS', ft.witness, 'the witness statement') + line('PRINTS', ft.prints, 'page four of the lab report') + line('VIDEO', ft.video, 'the timeline') + line('LAB', ft.lab, 'the coroner\'s summary') +
      line('PHOTOS', (s.photos || []).length + ' in the photo log', 'the photo log') + '</table>' +
      (ft.thin ? '<p class="cf-thin">Most of the folder is blank forms. Somebody stuffed it to make it look thick.</p>' : '<p class="cf-thin">It\'s thick because it\'s full.</p>') +
      '<div class="cf-sticky">' + U.esc(ft.sticky) + '</div>' + (soaked ? '<div class="cf-stain"></div>' : '') + '</div>';
    U.sheet(html, { cls: 'cfile', button: 'PUT IT BACK' });
    var w = witness();
    x.notes.push('he read the case file himself' + (w.eyes ? ' (they watched him do it)' : '') + ': he now knows the prints are "' + ft.prints + '", the witness is "' + ft.witness + '", the video is "' + ft.video + '" and the lab is "' + ft.lab + '". Bluffing him about any of that will not work now');
    if (w.eyes) { var d = dets()[0]; if (d) setTimeout(function () { if (!S() || S().done) return; x.bark(d, pick(['Give me that.', 'Hey. That\'s not for you.', 'Done reading? Give it.']), { delay: 0 }); D.act(d, 'pull_away', { what: 'file' }); }, 2400); }
    x.save();
  }
  function pocketPen(o) {
    var s = S(), x = X(), w = witness();
    o.here = false; s.pen = { have: true, at: s.turns.length };
    if (TR.keys && TR.keys.show) TR.keys.show();
    T.reachFor(T.at('pen').x, T.at('pen').y, 0.6);
    if (w.eyes && Math.random() < 0.3) {
      var d = dets()[0]; s.pen.have = false; o.here = false;
      x.bark(d, pick(['Hey. The pen. Give it.', 'Nice try. Pen.']), { delay: 500 });
      x.noteOnce('he tried to pocket a detective\'s pen; they saw, and took it back');
      if (TR.keys && TR.keys.show) TR.keys.show();
      return;
    }
    U.toast('the pen goes up your sleeve');
    x.save();
  }

  /* ---------------- the recorder: in reach only when they push it over ("say it into the recorder") */
  function recorder(o, sx, sy) {
    var x = X(), reach = T.inReach(o), s = S(), tp = TR.tape;
    if (!reach) { U.toast(tp.readout()); x.noteOnce('he stares at the tape recorder'); return true; }
    var it = [];
    if (s.tape.state !== 'broken') it.push({ label: 'KNOCK IT OFF THE TABLE', cls: 'hot', act: function () { knock(o); } });
    if (tp.recording()) it.push({ label: 'PRESS STOP', act: function () { press(false); } });
    else if (s.tape.state === 'run' && room.power !== false && !T.props.rec.on) it.push({ label: 'PRESS RECORD', act: function () { press(true); } });
    T.reachFor(T.at('rec').x, T.at('rec').y, 0.5);
    U.menu({ x: sx, y: sy, title: 'THE TAPE RECORDER', sub: tp.readout(), items: it });
    return true;
  }
  function knock(o) {
    var at = T.at('rec'); T.reachFor(at.x, at.y, 0.35);
    o.knock = true;
    T.fly(o, (o.u >= 0 ? 1 : -1) * rnd(1.4, 2), rnd(0.2, 0.6), 0.9, rnd(-8, 8), { land: T.LAND.rec });
    done('knocks the tape recorder off the table', { charge: 'Destruction of evidence', evidence: true, shot: 'recorder' });
  }
  function press(on) {
    var s = S(), x = X(), tp = TR.tape;
    T.reachFor(T.at('rec').x, T.at('rec').y, 0.5); TR.tape.click();
    T.recorder(on); s.recorder = on;
    x.mark(on ? 'RECORDING RESUMED (BY THE SUSPECT)' : 'RECORDING STOPPED (BY THE SUSPECT)', on ? '' : 'off');
    x.notes.push(on ? 'he reached over and pressed RECORD on the tape recorder himself: the tape is running again' : 'he reached over and pressed STOP on the tape recorder: the tape is off');
    var d = dets()[0]; if (!d) return;
    var dirty = d.p.role === 'dirty';
    if (!on && !dirty) setTimeout(function () { if (!S() || S().done) return; x.bark(d, pick(['Hands off the machine.', 'Nice try.', 'Touch that again and you lose the hand.']), { delay: 0 }); D.act(d, 'recorder_on'); setTimeout(function () { s.recorder = true; x.mark('RECORDING RESUMED', ''); }, 1000); }, 900);
    else if (!on && dirty) x.bark(d, pick(['...Leave it.', 'Heh. Now we\'re talking.']), { delay: 700 });
    else if (on && dirty) x.bark(d, pick(['Oh, you think you\'re smart.', 'Turn that off.']), { delay: 700, mood: 'angry' });
  }

  /* ---------------- your own hands: bang the table, or feel around underneath it */
  RC.hands = function (sx, sy) {
    var s = S(), x = X(), it = [];
    it.push({ label: T.flip.st === 'up' ? 'BANG ON THE TABLE' : 'BANG ON THE FLOOR', act: function () { x.bang(); } });
    if (T.flip.st === 'up') it.push({ label: 'FEEL AROUND UNDER THE TABLE', act: function () { feel(); } });
    else it.push({ label: 'FEEL AROUND ON THE FLOOR', act: function () { feelFloor(); } });
    /* stage 4c: the tape under the 38 comes loose now. with your hands chained, it takes a few goes */
    var GN = TR.gun;
    if (GN && GN.canPull()) it.push({ label: 'PULL AT THE TAPE UNDER THE TABLE', cls: 'hot', act: function () { GN.pullTape(); } });
    else if (T.over() && T.tapeAt && !(s.renTape && s.renTape.done)) it.push({ label: 'PULL AT THE TAPE UNDER THE TABLE', act: function () { if (GN) { GN.tapeFound(); GN.pullTape(); } } });
    var gi = GN && GN.handItems ? GN.handItems() : [];
    /* with a gun out, there's nothing else your hands are for */
    if (GN && GN.out && GN.out()) { U.menu({ x: sx, y: sy, title: 'YOUR HANDS', sub: GN.handLine(), items: gi }); return; }
    var ki = TR.keys && TR.keys.handItems ? TR.keys.handItems() : [];
    U.menu({ x: sx, y: sy, title: 'YOUR HANDS', sub: TR.keys && TR.keys.handLine ? TR.keys.handLine() : '', items: gi.concat(ki, it) });
  };
  /* what's under there, decided once per case: gum (always), the power strip (the second time, if not the first),
     a note somebody left, sometimes a little key, now and then something you can't get loose */
  function underPool(s) {
    if (s.ev.pool) return s.ev.pool;
    var pool = ['gum', 'gum', 'strip'];
    if (Math.random() < 0.65) pool.push('note');
    if (Math.random() < 0.07) pool.push('cuffkey');
    if (Math.random() < 0.14 || s.force && s.force.ren) pool.push('tape');
    if (Math.random() < 0.18) pool.push('iou');
    if (Math.random() < 0.1) pool.push('tooth');
    if (Math.random() < 0.08) pool.push('ring');
    pool.sort(function () { return Math.random() - 0.5; });
    var si = pool.indexOf('strip'); if (si > 1) { pool.splice(si, 1); pool.splice(1, 0, 'strip'); }
    if (s.force && s.force.cuffkey) { var ck = pool.indexOf('cuffkey'); if (ck >= 0) pool.splice(ck, 1); pool.splice(Math.min(2, pool.length), 0, 'cuffkey'); }
    /* stage 4c: Ren's tape, from the console: it's the first thing your fingers find */
    if (s.force && s.force.ren) { var tp = pool.indexOf('tape'); if (tp >= 0) pool.splice(tp, 1); pool.unshift('tape'); }
    s.ev.pool = pool;
    return pool;
  }
  function feel() {
    var s = S(), x = X(), w = witness();
    if (s.ev.feelTurn === s.turns.length && s.ev.feelN >= 2) { U.toast('you\'ve already had your hands under there. they\'ll notice.'); return; }
    s.ev.feelN = s.ev.feelTurn === s.turns.length ? (s.ev.feelN || 0) + 1 : 1; s.ev.feelTurn = s.turns.length;
    T.reachFor(T.cx + rnd(-20, 20), T.yN + 30, 1.4); rattle(false);
    if (w.eyes && Math.random() < 0.35) {
      var d = dets()[0]; s.ev.caught = (s.ev.caught || 0) + 1;
      x.bark(d, s.ev.caught > 1 ? 'Hands. ON. The table.' : pick(['Hands on the table.', 'What are you doing under there?', 'Hands where I can see them.']), { delay: 500, shout: s.ev.caught > 1 });
      if (s.ev.caught > 1 && d.p.temper >= 6) setTimeout(function () { if (S() && !S().done) D.act(d, 'slam'); }, 1300);
      x.noteOnce('he was feeling around under the table and they caught him at it');
      return;
    }
    var pool = underPool(s), found = pool.shift() || 'gum';
    if (!pool.length) pool.push('gum');
    s.ev.under.push(found);
    var msg = {
      gum: pick(['gum. old gum. a lot of it.', 'gum, hard as a rock. somebody\'s initials pressed into it.', 'gum. still a little soft. you\'d rather not think about it.']),
      strip: 'a power strip, taped to the table leg. the recorder\'s cord runs into it.',
      note: null, cuffkey: 'a tiny key on a strip of old tape. a handcuff key.',
      tape: 'duct tape, old and hard, under the carved 38, wrapped round something heavy and cold. it gives a little when you pull. (your hands: PULL AT THE TAPE)',
      iou: 'a folded slip: "I.O.U. $40. -N." the N has a little smiley face in it.',
      tooth: 'a tooth. a human tooth. you put it back.',
      ring: 'a wedding ring, stuck in the gum. engraved inside: FOREVER, R.'
    }[found];
    if (found === 'strip') s.ev.strip = true;
    if (found === 'cuffkey') { s.cuffKey = { have: true, at: s.turns.length }; if (TR.keys && TR.keys.show) TR.keys.show(); }
    if (found === 'tape' && TR.gun) TR.gun.tapeFound();
    if (found === 'note') { noteFound(); }
    else U.toast(msg, 4200);
    x.noteOnce('he feels around under the table');
    x.save();
  }
  function feelFloor() {
    var s = S(), x = X(); T.reachFor(T.handsAt().x + rnd(-30, 30), T.handsAt().y + 10, 1);
    var k = pick(['grit, a cigarette butt, and a button off somebody\'s shirt', 'coffee, cold, soaking into your sleeve', 'the floor. it\'s been a while since anybody mopped it', 'a paperclip, bent straight. somebody had the same idea once']);
    U.toast(k, 3600); x.noteOnce('he feels around on the floor');
  }
  /* a note somebody left under there, folded small: a past suspect's advice. sometimes it's in your own handwriting */
  function noteFound() {
    var s = S(), x = X(), ds = Object.keys(s.keys).map(function (k) { return s.keys[k]; }), mine = s.priors && s.priors.arrests >= 1 && Math.random() < 0.4;
    var tips = [];
    ds.forEach(function (p) { if (p.tell && p.tell.t) tips.push(p.last.toUpperCase() + ' ' + p.tell.t.toUpperCase() + '.'); });
    tips.push('IF THE LIGHTS GO, THE CAMERA GOES WITH THEM.', 'THE TAPE RUNS OUT. LISTEN FOR THE CLICK.', 'DONT ASK FOR A LAWYER. YOU GET GLICK.', 'THE COFFEE IS A TRICK. DRINK IT ANYWAY.', 'IF THEY NEVER READ YOU YOUR RIGHTS, SAY SO.', 'THE MIRROR KNOCKS BACK.', 'THEIR KEYS ARE ON THEIR BELTS.');
    var tip = tips.length > 7 && Math.random() < 0.55 ? tips[Math.floor(Math.random() * Math.min(2, ds.length))] : pick(tips);
    var by = mine ? 'in your own handwriting. arrest #' + (1 + Math.floor(Math.random() * s.priors.arrests)) + '. you don\'t remember writing it.' : pick(['signed "a friend, room 2, \'09"', 'unsigned', 'signed with a drawing of a fridge', 'signed "R."']);
    U.sheet('<div class="unote"><p>' + U.esc(tip) + '</p><small>' + U.esc(by) + '</small></div>', { cls: 'unote-s', button: 'PUT IT BACK' });
    s.ev.note = { tip: tip, mine: mine };
    x.noteOnce('he finds a folded note under the table and reads it');
  }

  /* ---------------- charges the camera never saw. the model writes them its own way, so each one is a shape:
     every pattern has to match. one it already had before tonight's stunt, or one the camera did see, stays */
  var LIKE = {
    'Assault on a police officer (coffee)': [/assault|batter|attack|thr[eo]w/i, /officer|police|peace|detective|\bdet\b|\bcop\b/i],
    'Tampering with evidence': [/tamper|spoliat/i],
    'Destruction of evidence': [/destr|damag|smash|broke|wreck/i, /evidence|tape|recorder|recording/i],
    'Destruction of city property': [/destr|damag|vandal|smash|mischief|wreck/i, /property|city|outlet|power|strip|electric/i]
  };
  RC.unproven = function (c, before) {
    var s = S(), u = s && s.ev && s.ev.unproven; if (!u || !u.length) return false;
    var lc = String(c || '').toLowerCase(), same = function (b) { return String(b || '').toLowerCase() === lc; };
    if ((before || []).some(same) || (s.extraCharges || []).some(same)) return false;
    return u.some(function (k) { var L = LIKE[k]; return !!L && L.every(function (re) { return re.test(c); }); });
  };

  /* ---------------- what the detectives are told about all this, every exchange */
  RC.status = function () {
    var s = S(); if (!s || !s.ev) return [];
    var L = [], ev = s.ev, ph = [];
    T.photos.forEach(function (o) { var bits = []; if (o.torn) bits.push('torn in half'); if (o.soak) bits.push('soaked with coffee'); if (o.down) bits.push('turned face down'); if (o.floor) bits.push('on the floor'); if (bits.length) ph.push('photo ' + (S().photos.indexOf(o.ph) + 1) + ' (' + (o.ph.victim || 'the room') + ') ' + bits.join(', ')); });
    var f = [];
    if (P.file.soak > 0.6) f.push('soaked through with coffee: most of it is unreadable'); else if (P.file.soak > 0.2) f.push('stained with coffee');
    if (ev.file.pages.length) f.push(ev.file.pages.length + ' page' + (ev.file.pages.length > 1 ? 's' : '') + ' torn out (' + ev.file.pages.join(', ') + ')' + (ev.file.eaten ? ', ' + ev.file.eaten + ' of them eaten' : ''));
    if (ph.length || f.length) L.push('Evidence: ' + ph.concat(f.length ? ['the case file ' + f.join('; ')] : []).join('; ') + '.');
    var unseen = ev.log.filter(function (l) { return l.seen === 'none'; }), eyes = ev.log.filter(function (l) { return l.seen === 'eyes'; });
    if (unseen.length) L.push('Happened where nobody saw (it was dark, the room was empty, or they were busy): he ' + unseen.slice(-4).map(function (l) { return l.what; }).join('; he ') + '. The detectives can only find out by noticing the damage.');
    if (eyes.length) L.push('Seen, but the camera was off, so there is no proof and NO CHARGE for it (do not put it in "charges"; they can only threaten him with it): ' + eyes.slice(-3).map(function (l) { var b = l.by || []; return (b.length > 1 ? 'both detectives saw it' : b.length ? b[0] + ' saw it' : 'they saw it') + ': he ' + l.what; }).join('; ') + '.');
    if (ev.file.read) L.push('He has read the case file himself: he knows the prints are "' + s.fileTruth.prints + '", the witness is "' + s.fileTruth.witness + '", the video is "' + s.fileTruth.video + '". Bluffs about those will not work on him.');
    var reach = [];
    if (T.inReach(P.cup) && !P.cup.empty) reach.push(P.cup.fresh ? 'a hot coffee' : 'the cold coffee');
    if (T.inReach(P.file)) reach.push('the case file');
    if (T.inReach(P.rec)) reach.push('the tape recorder');
    var nph = T.photos.filter(function (q) { return T.inReach(q) && !q.torn; }).length; if (nph) reach.push(nph + ' photo' + (nph > 1 ? 's' : ''));
    if (reach.length) L.push('Within reach of his cuffed hands right now: ' + reach.join(', ') + ' (use slide_near / pull_away to play keep-away).');
    if (s.fileTruth && s.fileTruth.thin) L.push('The truth about the file (only the detectives know, unless he reads it): it is half empty. The prints are not back, there is no real witness. Any claim otherwise is a bluff.');
    return L;
  };
})();
