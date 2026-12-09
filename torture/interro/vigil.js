/* ============================================================
   INTERROGATION ROOM 2: the quiet one. (stage 4c)
   only on a night a cop died in the raid, and not every one of
   those: a detective with the dead officer's last name and a black
   band round his sleeve asks to sit in. he's polite. too polite. he
   offers you a cigarette. he looks at the camera in the corner, and
   at the clock, and at the camera.
   when it's dark (the power goes on its own, or he sends his
   partner upstairs for the good coffee and pulls the breaker
   himself) he comes round the table with a gun that isn't his
   service weapon. "you grabbed my gun. that's what the report's
   gonna say."
   then it's the two of you in the red light: grab for his wrist
   when it swings through your reach (three times and it's yours),
   or talk (his brother's name, a camera with a battery in it, a
   dare), and hope: an old gun jams, a partner comes back early with
   two coffees, a generator catches. or it doesn't.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var VG = TR.vigil = {};
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function him() { var s = S(); return s && s.vig ? D.get(s.vig.key) : null; }
  function partner() { var s = S(), h = him(); return D.here().filter(function (q) { return q !== h && !q.p.lawyer && !q.p.civ; })[0] || null; }
  var coarse = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);

  /* ---------------- who he is: decided with the lineup, before anybody comes in */
  VG.roll = function (e, lu, fz) {
    var cops = (e && e.copsKilled) || []; if (!cops.length) return null;
    if (lu.spec === 'fridge' || lu.dets.some(function (p) { return p.fridge; })) return null;
    if (!(fz && fz.vigilante)) {
      /* a night set up from the console gets the lineup it asked for */
      if (fz && Object.keys(fz).length) return null;
      /* my test suites for the stages before this one (their made-up raids all have a dead officer in them) */
      try { if (localStorage.getItem('ffs_torture_test_novig')) return null; } catch (e) {}
      if (Math.random() >= 0.35) return null;
    }
    var cop = cops[0], parts = String(cop.name || 'Officer Danny Kessler').split(' '), last = parts[parts.length - 1], first = parts.length > 2 ? parts[parts.length - 2] : 'Danny';
    var p = D.make('vigilante', { avoid: lu.dets, female: false, years: Math.round(rnd(9, 19)) });
    p.last = last; p.brother = first; p.brotherFull = cop.name; p.vig = true; p.noKeys = false;
    p.look.armband = true; p.look.jacket = null; p.look.rolled = false; p.look.holster = true; p.look.tie = { col: '#1a1a1a', pat: 'plain', loose: 0.15 }; p.look.cig = true;
    p.tagName = 'DET. ' + last.toUpperCase(); p.dispName = 'Det. ' + last;
    /* where he sits: with somebody (he needs somebody to send for coffee) */
    if (lu.dets.length === 1) { lu.dets.push(p); lu.kind = 'pair'; return { key: 'B', p: p }; }
    var spec = function (q) { return q.role === 'legend' || q.role === 'rookie' || q.role === 'psychic'; };
    var i = spec(lu.dets[1]) ? 0 : 1;
    lu.dets[i] = p; if (lu.kind === 'tag') lu.kind = 'pair';
    return { key: i === 0 ? 'A' : 'B', p: p };
  };
  VG.init = function (s) {
    if (!s.vig) return;
    /* back after a reload in the middle of it: the lights came back while you were gone, and he put it away */
    if (s.vig.stage === 'drawn') {
      s.vig.stage = 'done'; s.vig.outcome = 'interrupted';
      setTimeout(function () { var h = him(); if (h) { h.frozen = null; h.drawn = false; h.held = null; D.setPose(h, 'cross'); } X().notes.push('when the lights came back, Det. ' + (h ? h.p.last : '') + ' was in his chair again like nothing happened. nothing has been said about it'); }, 2400);
    }
  };
  VG.struggling = function () { return !!ST; };

  /* ---------------- after every exchange: is it time */
  VG.after = function (next) {
    var s = S(); if (!s || s.done || !s.vig || s.vig.stage !== 'waiting') return next();
    var h = him(); if (!h || h.state !== 'here' || !h.g || !h.g.alive) return next();
    if (TR.gun && TR.gun.out() || TR.voss && TR.voss.on() || s.lawyer && s.lawyer.here || s.cel && s.cel.here || s.psych && s.psych.here) return next();
    var n = s.turns.length, v = s.vig;
    if (n >= v.at && room.power === false) { move('dark'); return; }
    if (n >= v.at + 2 || s.force && s.force.vigilante && n >= v.at) { move('coffee'); return; }
    /* the little things, before: he looks at the camera, at the clock */
    if (n >= 2 && Math.random() < 0.45) { h.lookAt = Math.random() < 0.5 ? { x: room.cam.x + 6, y: room.cam.y + 4 } : { x: room.clock.x, y: room.clock.y }; setTimeout(function () { if (h.g) h.lookAt = 'you'; }, 1800); }
    next();
  };
  function move(how) {
    var s = S(), x = X(), h = him(); if (!s || !h) return;
    var v = s.vig; v.stage = 'moving'; v.plan = how; v.movedAt = s.turns.length;
    x.setBusy(true, '');
    var p = partner();
    if (how === 'coffee' && p) {
      x.bark(h, pick(['Do me a favor. Get us coffees. From upstairs. The good machine.', 'Hey. Go get us some real coffee. Upstairs. I got him.', 'You want to grab coffees? Not that stuff. Upstairs. I\'ll sit with him.']), { delay: 300 });
      setTimeout(function () {
        if (!S() || S().done) return;
        var dur = x.bark(p, pick(['...Sure. Two?', 'Yeah. Okay. Black?', 'Sure thing. Don\'t start without me.']), { delay: 100 });
        setTimeout(function () { if (!S() || S().done) return; D.leave(p); s.present = s.present.filter(function (k) { return k !== p.key; }); v.sent = p.key; x.note(D.name(p.p) + ' goes upstairs for coffee'); }, dur * 1000 + 500);
        setTimeout(function () { if (!S() || S().done) return; breaker(); }, dur * 1000 + 3600);
      }, 2600);
      return;
    }
    if (how === 'coffee') { setTimeout(breaker, 800); return; }
    /* it's already dark: he just gets up */
    setTimeout(function () { approach('It\'s funny. The lights.'); }, 900);
  }
  /* he goes to the door, his hand on the frame where the panel is, he looks back at you: dark */
  function breaker() {
    var s = S(), x = X(), h = him(); if (!s || s.done || !h) return;
    h.post = room.door.cx - 34; h.lookAt = 'you'; D.setPose(h, 'rest');
    x.bark(h, pick(['Lights in here are terrible.', 'You mind if I turn these down?', 'Hang on.']), { delay: 1200 });
    setTimeout(function () {
      if (!S() || S().done) return;
      if (TR.ev && TR.ev.cut) TR.ev.cut('vigilante', true);
      x.notes.push('Det. ' + h.p.last + ' sent his partner upstairs and went to the door; the power went out. the corner camera is dead');
      setTimeout(function () { approach(pick(['There.', 'That\'s better.'])); }, 1800);
    }, 3200);
  }
  /* round the table, close, the snub-nose out of his ankle holster, low, at your chest */
  function approach(first) {
    var s = S(), x = X(), h = him(); if (!s || s.done || !h) return;
    var side = h.home < T.cx ? -1 : 1;
    h.post = clamp(T.cx + side * 118, 120, 440); h.lookAt = 'you'; D.setPose(h, 'cross');
    var d1 = x.bark(h, first, { delay: 400 });
    setTimeout(function () {
      if (!S() || S().done) return;
      h.drawn = true; h.held = 'gun'; h.frozen = 'aim'; D.setPose(h, 'aim'); D.mood(h, 'calm');
      var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.cx + side * 90), t = ac.currentTime + 0.05; Y.noise(o, t, 0.05, 'bandpass', 1800, 1200, 1.4, 0.22, 0.002); Y.tone(o, t + 0.12, 0.06, 'triangle', 2400, 1800, 0.05, 0.001); }
      x.mark('DET. ' + h.p.last.toUpperCase() + ' HAS A GUN ON HIM');
      s.vig.stage = 'drawn'; x.save();
      var d2 = x.bark(h, 'You grabbed my gun. That\'s what the report\'s gonna say.', { delay: 200 });
      setTimeout(function () { if (S() && !S().done) struggle(); }, d2 * 1000 + 700);
    }, d1 * 1000 + 1500);
  }

  /* ============================================================ the struggle */
  var ST = null, raf = 0;
  var SAY = {
    open: ['You know who Danny was? No. You don\'t. You never asked.', 'Twelve years on the job. Two kids. You didn\'t even look at his face.', 'I asked for this one. Nobody else wanted it. I did.'],
    brother: ['...Don\'t. Don\'t you say his name.', '...Where\'d you hear that name.', 'You don\'t get to say his name. You don\'t GET to.'],
    camera: ['...', 'There\'s no battery. ...Is there a battery?', 'The light\'s off. ...The light\'s off.'],
    beg: ['He begged. Did you know that? On the radio. He begged.', 'Yeah. Say please. Say it again.', 'Please. That\'s what he said.'],
    dare: ['You think I won\'t?', 'Don\'t tell me what I\'ll do.', '...I will. I will.'],
    family: ['Don\'t talk about my family.', 'You don\'t know a thing about my family.'],
    sorry: ['Sorry. You\'re SORRY.', 'Sorry doesn\'t bring him back to my mother\'s table.'],
    talk: ['Keep talking. It doesn\'t change anything.', 'Nobody\'s listening. Nobody\'s recording. It\'s just us.', 'Shh.'],
    hit: ['Hey-', 'Don\'t you-', 'Get OFF-'],
    miss: ['Uh-uh.', 'Sit down.', 'Nope.']
  };
  function struggle() {
    var s = S(), x = X(), h = him(); if (!s || s.done || !h) return;
    x.setBusy(true, '');
    var forced = s.force || {}, now = performance.now();
    ST = {
      t0: now, last: now, k: 0, dir: 1, speed: 0.55, hits: 0, misses: 0, finger: 0.12, resolve: 72, said: {}, cool: 0,
      lightsAt: now + (forced.vigjam ? 99e6 : rnd(16000, 26000)), backAt: s.vig.sent ? now + rnd(13000, 24000) : 99e6,
      jam: forced.vigjam ? 1 : 0.14, zone: coarse ? [0.4, 0.62] : [0.43, 0.59], done: false, line: ''
    };
    s.vig.struggle = { at: Date.now() };
    var el = document.createElement('div'); el.id = 'ir-vig';
    el.innerHTML = '<div class="vg-in"><div class="vg-hd"><b>DET. ' + U.esc(h.p.last.toUpperCase()) + ' HAS A GUN ON YOU</b><span class="vg-ln"></span></div>' +
      '<div class="vg-bar"><i class="vg-zone"></i><i class="vg-wr"></i></div><div class="vg-tr"><span>HIS FINGER</span><b class="vg-fb"><i class="vg-fn"></i></b></div>' +
      '<div class="vg-bt"><button type="button" class="hot vg-grab">GRAB HIS WRIST</button></div>' +
      '<form class="vg-say"><input type="text" maxlength="120" placeholder="say something. fast." autocomplete="off"><button type="submit">SAY IT</button></form>' +
      '<div class="vg-q"><button type="button" data-q="Please. Please don\'t.">"PLEASE. DON\'T."</button><button type="button" data-q="The camera has a battery backup. It\'s still recording.">"THE CAMERA HAS A BATTERY."</button><button type="button" data-q="Do it, then.">"DO IT, THEN."</button></div>' +
      '<p class="vg-hint">grab when his wrist crosses the light. three times and it\'s yours. three misses and he stops waiting.</p></div>';
    document.body.appendChild(el); ST.el = el;
    el.querySelector('.vg-grab').onclick = function (e) { e.preventDefault(); grab(); };
    el.querySelector('.vg-say').onsubmit = function (e) { e.preventDefault(); var i = el.querySelector('.vg-say input'); talk(i.value); i.value = ''; };
    [].forEach.call(el.querySelectorAll('.vg-q button'), function (b) { b.onclick = function () { talk(b.getAttribute('data-q')); }; });
    ST.key = function (e) { if (!ST || ST.done) return; if (e.code === 'Space' && document.activeElement !== el.querySelector('.vg-say input')) { e.preventDefault(); grab(); } };
    window.addEventListener('keydown', ST.key);
    if (TR.cctv) TR.cctv.log('vigilante');
    hb(); loop();
    setTimeout(function () { if (ST && !ST.done) say(pick(SAY.open).replace('Danny', h.p.brother || 'Danny')); }, 2200);
  }
  function hb() { var Y = TR.syn; if (!Y || !Y.heart || !ST || ST.done) return; Y.heart(1 + ST.finger * 0.5); ST.hbT = setTimeout(hb, 900 - ST.finger * 420); }
  function say(t) { var h = him(); if (!ST || !h) return; ST.line = t; var l = ST.el.querySelector('.vg-ln'); if (l) l.textContent = '"' + t + '"'; X().bark(h, t, {}); }
  function loop() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(function tick() {
      if (!ST || ST.done) return;
      var t = performance.now(), dt = Math.min(0.05, (t - ST.last) / 1000); ST.last = t;
      /* his wrist, back and forth, faster as it goes on */
      ST.k += ST.dir * dt * ST.speed * (1 + ST.hits * 0.35 + ST.finger * 0.6);
      if (ST.k > 1) { ST.k = 1; ST.dir = -1; } if (ST.k < 0) { ST.k = 0; ST.dir = 1; }
      /* his finger, tightening: faster when his mind's made up, slower while something you said is working on him */
      if (ST.cool > 0) ST.cool -= dt; else ST.finger += dt * (0.024 + ST.resolve / 100 * 0.05);
      ST.finger = clamp(ST.finger, 0, 1);
      var w = ST.el.querySelector('.vg-wr'), f = ST.el.querySelector('.vg-fn'), z = ST.el.querySelector('.vg-zone');
      if (w) w.style.left = (ST.k * 100).toFixed(2) + '%';
      if (z) { z.style.left = (ST.zone[0] * 100) + '%'; z.style.width = ((ST.zone[1] - ST.zone[0]) * 100) + '%'; }
      if (f) f.style.width = (ST.finger * 100).toFixed(1) + '%';
      var h = him(); if (h && h.g && h.g.parts.handR && !h.g.parts.handR.gone) T.hands.aimAt = null;
      /* the world, getting in his way */
      if (t > ST.backAt) return luck('back');
      if (t > ST.lightsAt) return luck('lights');
      if (ST.finger >= 1) return fire();
      if (ST.resolve <= 0) return nerve();
      raf = requestAnimationFrame(tick);
    });
  }
  function grab() {
    if (!ST || ST.done) return;
    var inZ = ST.k >= ST.zone[0] && ST.k <= ST.zone[1], h = him();
    T.reachFor(T.cx + (ST.k - 0.5) * 120, T.yN - 60, 0.3);
    var Y = TR.syn, ac = Y && Y.ctx();
    if (inZ) {
      ST.hits++; ST.finger = Math.max(0, ST.finger - 0.22); ST.dir *= -1;
      if (ac) { var o = Y.room(T.cx), tt = ac.currentTime; Y.noise(o, tt, 0.08, 'lowpass', 900, 300, 0.8, 0.4, 0.002); }
      if (TR.cam) TR.cam.kick(5);
      flash('hit');
      if (ST.hits >= 3) return disarm();
      if (h) X().bark(h, pick(SAY.hit), { shout: true });
    } else {
      ST.misses++; ST.finger = Math.min(1, ST.finger + 0.12); ST.resolve = Math.min(100, ST.resolve + 6);
      if (ac) Y.noise(Y.room(T.cx), ac.currentTime, 0.04, 'bandpass', 3200, 2600, 3, 0.1, 0.001);
      flash('miss');
      if (TR.reach && TR.reach.rattle) TR.reach.rattle(true);
      if (ST.misses >= 3) { ST.finger = 1; return fire(); }
      if (h && Math.random() < 0.6) X().bark(h, pick(SAY.miss), {});
    }
  }
  function flash(k) { var b = ST.el.querySelector('.vg-bar'); if (!b) return; b.classList.remove('hit', 'miss'); void b.offsetWidth; b.classList.add(k); }
  /* what you say to him: the right thing buys you seconds, the wrong thing doesn't */
  function talk(t) {
    if (!ST || ST.done) return; t = String(t || '').trim(); if (!t) return;
    var s = S(), x = X(), h = him(); if (!h) return;
    x.line({ kind: 'you', tag: 'YOU', text: t }); x.log('you', 'YOU', t, true);
    var bro = h.p.brother || '', k = 'talk';
    if (bro && new RegExp('\\b' + bro + '\\b', 'i').test(t) || /\bbrother\b/i.test(t)) k = 'brother';
    else if (/\b(camera|battery|backup|recording|record|tape|watching|mirror)\b/i.test(t)) k = 'camera';
    else if (/\b(please|beg|don'?t|no no|mercy)\b/i.test(t)) k = 'beg';
    else if (/\b(do it|go ahead|shoot|pussy|coward|you won'?t)\b/i.test(t)) k = 'dare';
    else if (/\b(kids?|wife|mother|mom|family|daughter|son)\b/i.test(t)) k = 'family';
    else if (/\b(sorry|i didn'?t mean|forgive)\b/i.test(t)) k = 'sorry';
    var used = ST.said[k] || 0; ST.said[k] = used + 1;
    var eff = { brother: [-34, 3.4], camera: [Math.random() < 0.55 ? -26 : -6, 2.8], beg: [8, 0], dare: [Math.random() < 0.5 ? -30 : 26, Math.random() < 0.5 ? 2 : 0], family: [-12, 1.6], sorry: [-6, 0.8], talk: [-3, 0.6] }[k];
    var dr = eff[0] / (1 + used * 1.5), cool = eff[1] / (1 + used);
    ST.resolve = clamp(ST.resolve + dr, -1, 100); ST.cool = Math.max(ST.cool, cool);
    if (dr > 0) ST.finger = Math.min(1, ST.finger + 0.1);
    if (k === 'camera') { h.lookAt = { x: room.cam.x + 6, y: room.cam.y + 4 }; setTimeout(function () { if (h.g) h.lookAt = 'you'; }, 1600); }
    s.vig.said = (s.vig.said || []).concat([k]).slice(-6);
    var bank = SAY[k] || SAY.talk;
    setTimeout(function () { if (ST && !ST.done) say(pick(bank)); }, 350);
  }
  function end(outcome) {
    if (!ST) return; ST.done = true; cancelAnimationFrame(raf); clearTimeout(ST.hbT);
    window.removeEventListener('keydown', ST.key);
    var el = ST.el; setTimeout(function () { try { el.remove(); } catch (e) {} }, 300); el.classList.add('out');
    var s = S(); if (s && s.vig) { s.vig.stage = 'done'; s.vig.outcome = outcome; }
    ST = null;
  }
  /* he fires. it's an old gun */
  function fire() {
    var s = S(), x = X(), h = him(); if (!ST || ST.done) return;
    var Y = TR.syn;
    if (Math.random() < ST.jam) {
      ST.jam = 0; ST.finger = 0.35; ST.resolve = Math.max(ST.resolve, 40);
      if (TR.sfx && TR.sfx.dry) TR.sfx.dry(T.cx); else if (Y && Y.ctx()) Y.noise(Y.room(T.cx), Y.ctx().currentTime, 0.03, 'highpass', 2800, 2800, 1, 0.35, 0.001);
      say(pick(['...', 'Come ON.', 'No. No no no.']));
      x.mark('CLICK. THE OLD GUN JAMMED');
      ST.zone = [ST.zone[0] - 0.08, ST.zone[1] + 0.08];
      raf = requestAnimationFrame(function () { loop(); });
      return;
    }
    end('shot');
    var at = h && h.g ? h.g.parts.handR.body.position : { x: T.cx, y: T.yN - 100 };
    if (TR.sfx && TR.sfx.gun) TR.sfx.gun('pistol', at.x);
    room.flash(at.x, at.y, 1, '255,220,150', 360); x.red(1);
    if (TR.cam) TR.cam.kick(16);
    if (Y && Y.ring) Y.ring(4, 1);
    s.case.injuries = s.case.injuries || []; s.case.injuries.push({ what: 'a gunshot wound', where: 'chest', by: 'Det. ' + (h ? h.p.last : ''), caught: true });
    x.notes.push('Det. ' + (h ? h.p.last : '') + ' shot him in the dark');
    setTimeout(function () { x.die('vigilante', h ? 'Det. ' + h.p.last : 'a detective'); }, 600);
  }
  /* he can't. he sits down on the floor with it in his lap */
  function nerve() {
    var s = S(), x = X(), h = him(); end('nerve');
    if (h) { h.frozen = null; h.drawn = false; D.setPose(h, 'temples'); D.mood(h, 'tired'); x.bark(h, pick(['...I can\'t. I can\'t. He\'d hate this.', '...He\'d never have let me. Never.', '...Go on. Get out of my sight.']), { delay: 300 }); }
    x.mark('HE LOWERS THE GUN');
    s.vig.lowered = true;
    setTimeout(function () { luck(s.vig.sent ? 'back' : 'lights', true); }, 4200);
  }
  /* the world comes back in: the partner with two coffees, or the generator */
  function luck(kind, after) {
    var s = S(), x = X(), h = him(); if (!s || s.done) return;
    if (!after) end('caught');
    var p = s.vig.sent ? s.keys[s.vig.sent] : null;
    if (kind === 'back' && p) {
      room.openDoor(1e9);
      var d = D.spawn(p, s.vig.sent, room.door.cx, { enter: true }); if (d) { d.post = room.door.cx - 40; d.held = 'mug'; s.present.push(s.vig.sent); }
      setTimeout(function () { if (d) x.bark(d, pick([h.p.first + '? ...' + h.p.first + ', what are you doing?', 'Hey- HEY. What is that? Put that DOWN.', h.p.first + '. Put it down. Put it DOWN.']), { shout: true }); }, 900);
    } else {
      room.powerOn(); if (s.power) s.power.out = false; if (TR.table && TR.table.recorder) TR.table.recorder(s.recorder);
      x.mark('THE LIGHTS COME BACK ON');
      if (TR.cctv && !room.cam.shot) TR.cctv.shot('lightsback', { dur: 3 });
      setTimeout(function () { if (TR.ev && TR.ev.captain) TR.ev.captain([h ? h.p.last + '. ' + h.p.last + '! What is in your hand? Get AWAY from him.' : 'What is going on in there?'], 600, function () {}); }, 400);
    }
    if (h && h.held === 'gun') setTimeout(function () { h.held = null; h.drawn = false; h.frozen = null; D.setPose(h, 'hands'); }, 2600);
    x.notes.push('Det. ' + (h ? h.p.last : '') + ' was caught with a gun on the suspect in the dark');
    s.vig.caught = kind;
    setTimeout(function () {
      if (!S() || S().done) return;
      room.openDoor(1e9);
      X().endNow('walk', { lines: [{ who: null, say: pick(['Get him out of there. Now. ...Not you, ' + (h ? h.p.last : 'detective') + '. You stay right where you are.', 'Cut him loose. Somebody get ' + (h ? h.p.last + '\'s' : 'that') + ' gun.']) }], byTag: 'CAPT. HALLORAN', why: 'vigilante' });
    }, 5200);
  }
  /* three times you get his wrist, and the third time it twists the right way: it's yours */
  function disarm() {
    var s = S(), x = X(), h = him(); end('disarmed');
    if (h) { h.held = null; h.drawn = false; h.frozen = 'hands'; D.setPose(h, 'hands'); D.mood(h, 'shocked'); x.bark(h, pick(['...', 'Okay. Okay.', 'Go on, then. Go on.']), { delay: 600 }); }
    x.mark('HE TAKES THE GUN OFF DET. ' + (h ? h.p.last.toUpperCase() : ''));
    if (TR.gun) { TR.gun.give('snub', 'vigilante', { owner: s.vig.key, ownerName: h ? 'Det. ' + h.p.last : '', out: true }); setTimeout(function () { TR.gun.pull({ vigil: true, already: true }); }, 50); }
    x.notes.push('Det. ' + (h ? h.p.last : '') + ' came at him in the dark with a throwdown gun; he wrestled it off him');
    x.setBusy(false);
  }

  /* ---------------- what the model is told about him */
  VG.profile = function (p, s) {
    if (!p.vig) return '';
    var st = s.vig || {};
    var t = '  SECRET (play it, never say it unless he works it out): this detective\'s little brother, ' + p.brotherFull + ', was killed tonight in the raid where this suspect was arrested. He volunteered for this interview. He wears a black band round his sleeve. He is calm, quiet and much too polite: he offers the suspect a cigarette, he asks almost nothing about the case, and he keeps glancing up at the corner camera and at the clock. He never threatens out loud. If the suspect asks about the armband or says the name ' + p.brother + ', he goes very still, and may admit who he is. Nobody else in the room knows.';
    if (st.stage === 'done' && st.outcome === 'interrupted') t += ' Earlier, in the dark, he had a gun on the suspect; the lights came back and he put it away. Nobody has said a word about it.';
    return t;
  };
  VG.status = function (s) {
    var L = [], v = s.vig; if (!v) return L;
    var p = s.keys[v.key]; if (!p) return L;
    if (v.stage === 'waiting' && s.turns.length >= 2) L.push(D.name(p) + ' keeps looking at the corner camera and the clock.');
    return L;
  };
  /* the console's view, for checking it */
  VG.debug = function () { return ST ? { k: ST.k, hits: ST.hits, misses: ST.misses, finger: ST.finger, resolve: ST.resolve } : null; };
  VG.grab = function () { grab(); };
  VG.talk = function (t) { talk(t); };
  VG.start = function (how) { var s = S(); if (s && s.vig) { s.vig.stage = 'waiting'; move(how || 'coffee'); } };
})();
