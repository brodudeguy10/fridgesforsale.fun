/* ============================================================
   INTERROGATION ROOM 2: the keys.
   a detective who comes round the table to get in your face has
   his keys on his belt, a foot from your hands, for about two
   seconds. click them in time and they're yours (unless his
   partner sees). late, and they jingle, and he steps back patting
   his belt, and he never comes that close again.

   holding them: the longer you do, the likelier he pats his belt
   and says "where are my keys". using them needs a quiet moment:
   the room empty (the fire alarm), the dark, the tape being
   flipped, everybody watching the guy on the phone. you try keys
   on the ring and every wrong one jingles. a pen does the same job
   slower (three clicks in time pick the cuffs); a little key taped
   under the table does it in one. the ring opens the door too.
   then the bullpen: keep your head down and walk, and nobody looks
   up. run, and everybody does.

   caught: attempted escape on the charges, a black eye in your
   booking photo, and nobody leans near you for the rest of the
   night.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var K = TR.keys = { win: null, game: null, bp: null };
  var HN = T.hands;
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here'; }); }
  var coarse = !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
  function now() { return performance.now(); }

  K.init = function (s) {
    s.wary = s.wary || {};
    if (!s.cuffs) s.cuffs = 'on';
    if (s.ring) { Object.keys(s.keys).forEach(function (k) { if (k === s.ring.from) s.keys[k].keysGone = true; }); }
    K.show();
  };
  /* what's in your fist, drawn, and the little chip that says so (it pulses when there's a moment to use it) */
  K.show = function () {
    var s = S(); if (!s) return;
    HN.holding = s.ring ? 'keys' : s.pen && s.pen.have ? 'pen' : s.cuffKey && s.cuffKey.have ? 'cuffkey' : null;
    HN.loose = s.cuffs === 'loose' ? 1 : s.cuffs === 'off' ? 2 : 0;
    if (U.chip) U.chip(chipText(), !!(K.quiet() && usable()) || s.cuffs === 'loose' && canDoor());
  };
  function chipText() {
    var s = S(), bits = [];
    /* stage 4c: what's in your lap comes first */
    if (TR.gun && TR.gun.chip && TR.gun.chip()) bits.push(TR.gun.chip());
    if (s.ring) bits.push(s.ring.name.toUpperCase() + '\'S KEYS');
    if (s.pen && s.pen.have) bits.push('A PEN');
    if (s.cuffKey && s.cuffKey.have) bits.push('A LITTLE KEY');
    if (s.badge) bits.push('HIS BADGE');
    if (s.doorCode && s.doorCode.known) bits.push('CODE ' + s.doorCode.code);
    if (s.cuffs === 'loose') bits.push('CUFFS OPEN');
    return bits.join(' · ');
  }
  function usable() { var s = S(); return s.cuffs === 'on' && (s.ring || s.pen && s.pen.have || s.cuffKey && s.cuffKey.have); }
  K.quiet = function () { return TR.ev && TR.ev.quietNow ? TR.ev.quietNow() : null; };
  K.quietChanged = function () { K.show(); };
  K.handLine = function () {
    var s = S(), q = K.quiet(), t = [];
    if (TR.gun && TR.gun.handLine && TR.gun.handLine()) t.push(TR.gun.handLine());
    if (s.ring) t.push('you\'re holding ' + s.ring.name + '\'s keys');
    if (s.pen && s.pen.have) t.push('there\'s a pen up your sleeve');
    if (s.cuffKey && s.cuffKey.have) t.push('you\'ve got a little handcuff key');
    if (s.badge) t.push(s.badge.name + '\'s badge is in your sleeve');
    if (s.doorCode && s.doorCode.known) t.push('you know the door code (' + s.doorCode.code + ')');
    if (s.cuffs === 'loose') t.push('the cuffs are open; you\'re holding them shut');
    if (usable() || s.cuffs === 'loose') t.push(q ? (q.kind === 'alone' ? 'you\'re alone' : q.kind === 'dark' ? 'it\'s dark' : q.kind === 'fridge' ? 'the refrigerator isn\'t looking (it doesn\'t have eyes)' : 'nobody\'s looking') : 'they\'re watching your hands');
    return t.join('. ');
  };
  K.handItems = function () {
    var s = S(), q = K.quiet(), it = [], ok = !!q;
    if (s.cuffs === 'on') {
      if (s.ring) it.push({ label: 'TRY HIS KEYS ON THE CUFFS', disabled: !ok, hint: ok ? '' : 'not with them watching', act: function () { K.ringGame(); } });
      if (s.cuffKey && s.cuffKey.have) it.push({ label: 'USE THE LITTLE KEY', disabled: !ok, hint: ok ? '' : 'not with them watching', act: function () { K.cuffKey(); } });
      if (s.pen && s.pen.have) it.push({ label: 'PICK THE CUFFS WITH THE PEN', disabled: !ok, hint: ok ? '' : 'not with them watching', act: function () { K.penGame(); } });
    }
    if (s.cuffs === 'loose') {
      var cd = canDoor();
      it.push({ label: s.ring ? 'SLIP OUT AND GO FOR THE DOOR' : EV().doorOpenNow() ? (TR.people && TR.people.alone ? 'SLIP OUT AND WALK OUT THE OPEN DOOR' : 'SLIP OUT AND RUN FOR THE OPEN DOOR') : 'THE DOOR\'S SHUT (YOU NEED A KEY, OR FOR IT TO OPEN)', disabled: !cd, cls: cd ? 'hot' : '', act: function () { K.goDoor(); } });
      /* stage 4b: the keypad by the door. with the code (a refrigerator's note), it's a door; without it, three guesses */
      if (!cd && !s.padLocked) it.push({ label: s.doorCode && s.doorCode.known ? 'SLIP OUT AND PUNCH IN THE CODE (' + s.doorCode.code + ')' : 'SLIP OUT AND TRY THE KEYPAD BY THE DOOR', cls: 'hot', act: function () { K.keypad(); } });
      it.push({ label: 'LOCK THE CUFFS BACK', act: function () { s.cuffs = 'on'; K.show(); U.toast('click. back on. nobody saw.'); X().save(); } });
    }
    if (s.ring) it.push({ label: 'DROP THE KEYS UNDER THE TABLE', act: function () { dropRing(); } });
    return it;
  };
  function EV() { return TR.ev || { doorOpenNow: function () { return false; }, quietNow: function () { return null; } }; }
  function canDoor() { var s = S(); return !!(s.ring || EV().doorOpenNow()); }

  /* ---------------- the window: he's bent over you, and the ring on his belt swings into view */
  D.onLoom = function (d, side) {
    var s = S(); if (!s || s.done || !d || d.p.lawyer || K.bp || s.wary[d.key] || s.wary.all) return;
    /* stage 4c: some looms, his jacket swings open on the holster too (keys or no keys) */
    var keys = !(s.ring || d.p.keysGone), hol = !!(TR.gun && TR.gun.holsterRoll && TR.gun.holsterRoll(d));
    if (!keys && !hol) return;
    var dur = coarse ? 2400 : 2000;
    K.win = { d: d, side: side, t0: now(), until: now() + dur, late: now() + dur + 700, pants: d.p.look.pants || '#2a2c30', jacket: d.p.look.jacket, keys: keys, holster: hol };
    if (keys) jingle(0.25);
    if (hol && TR.irx) TR.irx.noteOnce(D.name(d.p) + '\'s jacket swings open over his holster when he leans in');
  };
  /* stage 4c: where his hip is on the screen right now (the holster hangs off it) */
  K.hip = function () { var w = K.win; if (!w) return null; var k = slide(w), sd = w.side; return { bx: T.cx + sd * (205 - 70 * k), by: T.yN - 96, sd: sd, k: k }; };
  function ringPos() {
    var w = K.win; if (!w || w.keys === false) return null;
    var k = slide(w), x0 = T.cx + w.side * (150 - 52 * k);
    return { x: x0 - w.side * 6 + Math.sin((now() - w.t0) / 210) * 3, y: T.yN - 50 + Math.cos((now() - w.t0) / 260) * 1.5, r: coarse ? 22 : 15 };
  }
  K.ringPos = function () { return ringPos(); };
  function slide(w) { var t = now(); if (t < w.t0 + 260) return (t - w.t0) / 260; if (t > w.until) return clamp(1 - (t - w.until) / 400, 0, 1); return 1; }
  /* his hip, too close to see the rest of him: trouser, belt, the ring of keys on a short chain off the belt loop */
  K.draw = function (ctx) {
    var w = K.win; if (!w) return;
    if (now() > w.late + 300) { K.win = null; return; }
    var k = slide(w), sd = w.side, bx = T.cx + sd * (205 - 70 * k), by = T.yN - 96;
    ctx.save();
    ctx.fillStyle = w.pants; ctx.beginPath(); ctx.moveTo(bx - sd * 60, by - 20); ctx.quadraticCurveTo(bx - sd * 10, by - 30, bx + sd * 50, by - 26); ctx.lineTo(bx + sd * 70, by + 150); ctx.lineTo(bx - sd * 70, by + 150); ctx.closePath(); ctx.fill();
    /* the jacket: swung back off the hip when the holster's showing */
    if (w.jacket) { var jx = w.holster ? -18 : 0; ctx.fillStyle = w.jacket; ctx.beginPath(); ctx.moveTo(bx - sd * 64, by - 60); ctx.lineTo(bx + sd * (30 + jx), by - 64); ctx.lineTo(bx + sd * (36 + jx * 1.6), by + 16); ctx.lineTo(bx - sd * 66, by + 28); ctx.closePath(); ctx.fill(); if (w.holster) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(bx + sd * (34 + jx * 1.6) - 1, by - 60, 2, 76); } }
    ctx.fillStyle = '#1e140c'; ctx.beginPath(); ctx.moveTo(bx - sd * 62, by + 30); ctx.lineTo(bx + sd * 66, by + 22); ctx.lineTo(bx + sd * 67, by + 31); ctx.lineTo(bx - sd * 62, by + 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9da2a4'; ctx.fillRect(bx - sd * 4 - 4, by + 26, 8, 9); ctx.fillStyle = '#1e140c'; ctx.fillRect(bx - sd * 4 - 2, by + 28, 4, 5);
    var r = ringPos(); if (r) {
      var lx = bx - sd * 30, ly = by + 32;
      ctx.strokeStyle = '#8c9294'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(r.x, r.y - 6); ctx.stroke();
      ctx.strokeStyle = '#c3c8ca'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(r.x, r.y, 5.5, 0, Math.PI * 2); ctx.stroke();
      var sw = Math.sin((now() - w.t0) / 180) * 0.3;
      [[-0.7, '#c9a646'], [-0.2, '#b9bec0'], [0.3, '#9da2a4'], [0.75, '#c9a646'], [1.15, '#7d8284']].forEach(function (kk, i) { ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(kk[0] + sw); ctx.fillStyle = kk[1]; ctx.fillRect(-1.1, 4.6, 2.2, 12); ctx.fillRect(-1.1, 14, 4, 1.6); ctx.fillRect(-1.1, 11.4, 3, 1.2); ctx.beginPath(); ctx.arc(0, 4.6, 2.4, 0, Math.PI * 2); ctx.fill(); ctx.restore(); });
      /* a glint, so you see it */
      if (now() < w.until && Math.sin(now() / 120) > 0.6) { ctx.fillStyle = 'rgba(255,255,240,0.9)'; ctx.fillRect(r.x + 3, r.y - 2, 2, 2); }
    }
    ctx.restore();
  };
  /* a click: on the ring, in time, and it's yours */
  K.click = function (p) {
    var w = K.win; if (!w || w.keys === false) return false;
    var r = ringPos(); if (!r || Math.hypot(p.x - r.x, p.y - r.y - 6) > r.r + 8) return false;
    var t = now();
    if (t <= w.until) palm(w); else if (t <= w.late) fumble(w);
    K.win = null;
    return true;
  };
  function jingle(k) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.01; for (var i = 0; i < 6; i++) Y.tone(o, t + i * rnd(0.025, 0.06), 0.09, 'triangle', rnd(2600, 4200), rnd(2400, 4000), 0.03 * (k || 1), 0.001); }
  K.jingle = jingle;
  function palm(w) {
    var s = S(), x = X(), d = w.d;
    var other = dets().filter(function (q) { return q !== d; })[0], q = K.quiet();
    T.reachFor(T.cx + w.side * 90, T.yN - 40, 0.35);
    if (other && !q && !K.noSee && Math.random() < 0.25) {
      jingle(0.6);
      x.bark(other, pick(['HEY. His hand. His HAND.', 'Whoa whoa whoa. Keys. He\'s got your keys.', 'Check your belt. CHECK YOUR BELT.']), { delay: 200, shout: true });
      setTimeout(function () { K.caught(other, 'palm'); }, 1300);
      return;
    }
    s.ring = { from: d.key, name: D.name(d.p), at: s.turns.length, held: 0, right: Math.floor(Math.random() * 6), tried: [] };
    d.p.keysGone = true;
    jingle(0.35);
    U.toast('you\'ve got his keys. keep your hands still.', 3200);
    if (TR.cctv) TR.cctv.shot('keys', { dur: 2.4 });
    K.show(); x.save();
  }
  function fumble(w) {
    var s = S(), x = X(), d = w.d;
    jingle(1);
    s.wary[d.key] = true; d.noLoom = true;
    D.mood(d, 'angry'); D.setPose(d, 'badge');
    x.bark(d, pick(['...Hey. HEY.', 'Did you just... Nice try.', 'Hands. Off. My belt.']), { delay: 300, shout: d.p.temper >= 6 });
    x.notes.push('he went for ' + D.name(d.p) + '\'s keys on his belt and fumbled it; ' + D.name(d.p) + ' noticed, and moved them out of reach');
    x.save();
  }
  function dropRing() {
    var s = S(), x = X(); if (!s.ring) return;
    T.reachFor(T.cx, T.yN + 30, 0.9); jingle(0.2);
    s.ringDropped = s.ring.from; s.ring = null;
    U.toast('under the table, by the leg. gone.');
    K.show(); x.save();
  }

  /* ---------------- after every exchange: does he notice his belt is lighter; do they notice your cuffs are open */
  K.after = function (next) {
    var s = S(); if (!s || s.done) return next();
    var x = X();
    if (s.ring && s.cuffs !== 'off') {
      s.ring.held++;
      var own = D.get(s.ring.from);
      if (own && own.state === 'here' && !s.ring.rookie && Math.random() < Math.min(0.45, 0.05 + 0.05 * s.ring.held)) return search(own, next);
    }
    if (s.cuffs === 'loose' && dets().length && !K.quiet() && Math.random() < 0.12) {
      var d = dets()[0];
      x.bark(d, pick(['Hold on. Let me see your hands.', 'Why are your cuffs... hey. HEY.']), { delay: 300 });
      setTimeout(function () { K.caught(d, 'loose'); setTimeout(next, 3500); }, 1500);
      return;
    }
    if (s.ringDropped && Math.random() < 0.3) { var o = D.get(s.ringDropped); s.ringDropped = null; if (o && o.state === 'here') { o.p.keysGone = false; var dd = x.bark(o, pick(['...There they are. Must\'ve dropped them.', 'Found my keys. Under the table. Weird.']), { delay: 300 }); setTimeout(next, dd * 1000 + 500); return; } }
    next();
  };
  function search(d, next) {
    var x = X();
    D.setPose(d, 'badge');
    var t = x.bark(d, pick(['...Where are my keys?', 'Hang on. Where are my keys.', 'Anybody seen my keys?']), { delay: 300 });
    setTimeout(function () {
      if (!S() || S().done) return;
      d.lookAt = 'you';
      var t2 = x.bark(d, pick(['Hands. Open them.', 'Open your hands. Slowly.', 'Stand up. Hands.']), { delay: 400, mood: 'angry' });
      D.act(d, 'loom');
      setTimeout(function () { K.caught(d, 'search'); setTimeout(next, 3800); }, 400 + t2 * 1000 + 1200);
    }, 300 + t * 1000 + 900);
  }
  K.backFromAlarm = function () {
    var s = S(); if (!s || s.cuffs !== 'loose') return;
    if (Math.random() < 0.2) { var d = dets()[0]; if (d) { X().bark(d, 'Why are your cuffs open?', { delay: 600 }); setTimeout(function () { K.caught(d, 'loose'); }, 2000); } }
  };

  /* ---------------- the ring on the cuffs: six keys, one of them right. each wrong one jingles */
  K.ringGame = function () {
    var s = S(); if (!s.ring || s.cuffs !== 'on' || !K.quiet()) return;
    var keys = []; for (var i = 0; i < 6; i++) keys.push(i);
    var html = '<div class="mg-ring"><p class="mg-h">' + U.esc(s.ring.name.toUpperCase()) + '\'S KEYS</p><div class="ring">' + keys.map(function (i) { return '<button type="button" class="key' + (s.ring.tried.indexOf(i) >= 0 ? ' no' : '') + '" data-k="' + i + '" style="--a:' + (i * 60 - 150) + 'deg" aria-label="key ' + (i + 1) + '"><i></i></button>'; }).join('') + '<b class="hub"></b></div><p class="mg-s">every wrong one jingles.</p></div>';
    var g = K.game = U.minigame(html, { onClose: function () { K.game = null; } });
    g.querySelectorAll('.key').forEach(function (b) {
      b.onclick = function () {
        if (b.classList.contains('no') || g.busy) return;
        if (!K.quiet()) { U.closeMinigame(); U.toast('they\'re looking again'); return; }
        g.busy = true; b.classList.add('try');
        var k = +b.getAttribute('data-k');
        setTimeout(function () {
          g.busy = false; b.classList.remove('try');
          if (k === s.ring.right) { click(); U.closeMinigame(); free('his keys'); return; }
          b.classList.add('no'); s.ring.tried.push(k); jingle(0.9);
          heard(g);
        }, 560);
      };
    });
  };
  /* in the dark, with them still in the room, a jingle can carry */
  function heard(g) {
    var q = K.quiet(); if (!q || !q.risk) return;
    if (Math.random() < q.risk) {
      var d = dets()[0]; if (!d) return;
      var s = S(); s.heardN = (s.heardN || 0) + 1;
      if (s.heardN >= 2) { U.closeMinigame(); X().bark(d, pick(['That\'s it. Lights or no lights, let me see those hands.', 'I KNOW I heard that.']), { delay: 200, shout: true }); setTimeout(function () { K.caught(d, 'heard'); }, 1400); return; }
      X().bark(d, pick(['What was that?', '...What\'s that noise?', 'Hey. You hear that?']), { delay: 100 });
      if (g) g.classList.add('shh'); setTimeout(function () { if (g) g.classList.remove('shh'); }, 900);
    }
  }
  function click() { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx), t = ac.currentTime + 0.01; Y.noise(o, t, 0.02, 'highpass', 3000, 3000, 0.8, 0.3, 0.001); Y.tone(o, t, 0.06, 'square', 1200, 900, 0.04, 0.001); Y.noise(o, t + 0.12, 0.02, 'highpass', 2600, 2600, 0.8, 0.2, 0.001); }
  K.cuffKey = function () {
    var s = S(); if (!s.cuffKey || !s.cuffKey.have || !K.quiet()) return;
    T.reachFor(T.cx, T.yN - 10, 0.6); click();
    var fromFridge = s.cuffKey.from === 'the refrigerator'; s.cuffKey.have = false; free(fromFridge ? 'the cold little key from the refrigerator' : 'the little key from under the table');
  };
  /* the pen: a needle sweeping a dial, three clicks inside the green */
  K.penGame = function () {
    var s = S(); if (!s.pen || !s.pen.have || s.cuffs !== 'on' || !K.quiet()) return;
    var html = '<div class="mg-pick"><p class="mg-h">THE PEN, IN THE CUFF\'S KEYHOLE</p><div class="dial"><b class="zone"></b><i class="needle"></i></div><div class="pins"><i></i><i></i><i></i></div><button type="button" class="mg-go">PUSH</button><p class="mg-s">push when the needle is in the green. three times.</p></div>';
    var g = K.game = U.minigame(html, { onClose: function () { K.game = null; cancelAnimationFrame(raf); } });
    var needle = g.querySelector('.needle'), zone = g.querySelector('.zone'), pins = g.querySelectorAll('.pins i'), go = g.querySelector('.mg-go');
    var hits = 0, ph = 0, last = now(), z0 = 0, raf = 0, speed = 1.7;
    function newZone() { z0 = rnd(0.15, 0.7); zone.style.left = (z0 * 100) + '%'; zone.style.width = (16 - hits * 3) + '%'; }
    newZone();
    function pos() { return 0.5 + 0.5 * Math.sin(ph); }
    (function tick() { var t = now(); ph += (t - last) / 1000 * speed * Math.PI; last = t; needle.style.left = (pos() * 100) + '%'; raf = requestAnimationFrame(tick); })();
    go.onclick = function () {
      if (hits >= 3) return;
      if (!K.quiet()) { U.closeMinigame(); U.toast('they\'re looking again'); return; }
      var p = pos(), w = (16 - hits * 3) / 100;
      if (p >= z0 && p <= z0 + w) { pins[hits].classList.add('on'); hits++; click(); speed += 0.5; if (hits >= 3) { cancelAnimationFrame(raf); setTimeout(function () { U.closeMinigame(); free('a ballpoint pen'); }, 300); return; } newZone(); }
      else { g.classList.add('miss'); setTimeout(function () { g.classList.remove('miss'); }, 250); var Y = TR.syn, ac = Y && Y.ctx(); if (ac) Y.noise(Y.room(T.cx), ac.currentTime, 0.12, 'highpass', 4000, 3000, 2, 0.06, 0.002); heard(g); }
    };
  };
  /* out: the cuff opens. you keep it closed round your wrist, for now */
  function free(how) {
    var s = S(), x = X();
    s.cuffs = 'loose'; s.freedBy = how;
    U.toast('the cuff springs open. hold it shut and nobody will know.', 3600);
    K.show(); x.save();
    if (TR.cctv && TR.cctv.seeing()) TR.cctv.log('cuffs', {});
  }

  /* ---------------- the door: with his keys, unlocked; without them, only when it's standing open */
  K.goDoor = function (o) {
    var s = S(), x = X(), code = !!(o && o.code); if (s.cuffs !== 'loose' || !(canDoor() || code)) return;
    var q = K.quiet(), ds = dets().filter(function (d) { return !d.p.fridge; }), alone = !ds.length;
    /* nobody in the room and the door standing open (he quit and walked out): no need to run */
    var run = !s.ring && !code && !(TR.people && TR.people.alone);
    if (code) s.byCode = true;
    var p = alone ? 1 : q && q.kind === 'dark' ? 0.55 : q ? 0.3 : 0.15;
    if (run && !alone) p = Math.min(p, 0.35);
    s.cuffs = 'off'; K.show(); U.closeAll && U.closeAll();
    x.setBusy(true, '');
    if (Math.random() >= p) {
      var d = ds[0];
      if (d) { x.bark(d, pick(['WHOA. Where do you think you\'re going?', 'HEY! SIT DOWN!', 'Oh, no you don\'t.']), { delay: 150, shout: true }); D.act(d, 'loom'); }
      setTimeout(function () { K.caught(d || D.alive()[0], 'door'); }, 1300);
      return;
    }
    /* out: through the door, into the hall's light, and the bullpen past it */
    room.openDoor(2.2);
    x.note(run ? 'you run for the open door' : code ? 'you slip out of the cuffs, punch in the code, and the lock clicks' : 'you slip out of the cuffs and let yourself out with his keys');
    if (TR.cctv) TR.cctv.shot('walkout', { dur: 1.6 });
    U.white(true, 600);
    setTimeout(function () { K.bullpen(alone && TR.ev && TR.ev.alone ? 'fire' : run ? 'run' : 'walk'); U.white(false, 500); }, 900);
  };

  /* ---------------- stage 4b: the keypad by the door. one code for the building, kept between nights (in this
     browser): three digits, one of them twice. the three buttons it uses are worn shiny, if you look. it's changed after
     somebody walks out with it */
  var PAD = K.PAD = { x: 546, y: 138 };
  function doorCode() {
    var o = null; try { o = JSON.parse(localStorage.getItem('ffs_torture_door') || 'null'); } catch (e) { o = null; }
    if (!o || !/^\d{4}$/.test(o.code)) {
      var dg = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(function () { return Math.random() - 0.5; }).slice(0, 3);
      o = { code: [dg[0], dg[0], dg[1], dg[2]].sort(function () { return Math.random() - 0.5; }).join(''), worn: dg.slice().sort() };
      try { localStorage.setItem('ffs_torture_door', JSON.stringify(o)); } catch (e) {}
    }
    return o;
  }
  K.doorCode = doorCode;
  K.newCode = function () { try { localStorage.removeItem('ffs_torture_door'); } catch (e) {} return doorCode(); };
  function beep(f, d, g) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; Y.tone(Y.room(PAD.x), ac.currentTime + 0.01, d || 0.08, 'square', f, f, g || 0.03, 0.002); }
  K.keypad = function () {
    var s = S(), dc = doorCode();
    if (s.cuffs !== 'loose') { U.toast('a keypad by the door. four digits. the ' + dc.worn.join(', the ').replace(/, the (\d)$/, ' and the $1') + ' are worn shiny. you\'re chained to a table.', 4200); X().noteOnce('he stares at the keypad by the door'); return; }
    if (s.padLocked) { U.toast('the keypad\'s locked. one red light, very pleased with itself.'); return; }
    if (U.closeAll) U.closeAll();
    var keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'];
    var known = s.doorCode && s.doorCode.known;
    var html = '<div class="mg-pad"><p class="mg-h">THE KEYPAD BY THE DOOR</p><div class="pad-box"><i class="pad-led"></i><div class="pad-scr">____</div><div class="pad-keys">' + keys.map(function (k) { return '<button type="button" data-k="' + k + '"' + (dc.worn.indexOf(k) >= 0 ? ' class="worn"' : '') + '>' + k + '</button>'; }).join('') + '</div></div><p class="mg-s">' + (known ? 'the note said ' + s.doorCode.code.split('').join('-') + '.' : 'four digits. three of the buttons are worn shiny. ' + (3 - (s.padTries || 0)) + ' tries before it locks.') + '</p></div>';
    var g = K.game = U.minigame(html, { onClose: function () { K.game = null; } });
    var scr = g.querySelector('.pad-scr'), led = g.querySelector('.pad-led'), entry = '', done = false;
    function show() { scr.textContent = (entry + '____').slice(0, 4).replace(/\d/g, '*'); }
    g.querySelectorAll('.pad-keys button').forEach(function (b) {
      b.onclick = function () {
        if (done) return;
        var k = b.getAttribute('data-k');
        if (k === '*') { entry = ''; show(); beep(900, 0.05); return; }
        if (k === '#') return;
        entry += k; show(); beep(1400, 0.05);
        if (entry.length < 4) return;
        done = true;
        if (entry === dc.code) {
          led.className = 'pad-led ok'; beep(1800, 0.07); setTimeout(function () { beep(2200, 0.09); }, 110);
          setTimeout(function () { U.closeMinigame(); K.goDoor({ code: true }); }, 650);
          return;
        }
        s.padTries = (s.padTries || 0) + 1;
        led.className = 'pad-led bad'; beep(220, 0.35, 0.05);
        var ds = dets().filter(function (d) { return !d.p.fridge; });
        var heard = ds.length && !K.quiet() && Math.random() < 0.45;
        if (s.padTries >= 3) {
          s.padLocked = true; beep(180, 1.2, 0.06);
          setTimeout(function () { U.closeMinigame(); if (ds.length && Math.random() < 0.7) { X().bark(ds[0], pick(['What is that noise? ...HEY.', 'Who\'s at the... HE\'S AT THE DOOR.']), { shout: true }); setTimeout(function () { s.cuffs = 'off'; K.caught(ds[0], 'keypad'); }, 1200); } else U.toast('the keypad locks itself. one red light. great.'); X().save(); }, 900);
          return;
        }
        if (heard) { setTimeout(function () { U.closeMinigame(); X().bark(ds[0], pick(['Hey. HEY. Sit DOWN.', 'Is he... is he trying the KEYPAD?']), { shout: true }); setTimeout(function () { s.cuffs = 'off'; K.caught(ds[0], 'keypad'); }, 1200); }, 500); return; }
        setTimeout(function () { if (!K.game) return; entry = ''; done = false; show(); led.className = 'pad-led'; var ms = g.querySelector('.mg-s'); if (ms && !known) ms.textContent = 'wrong. ' + (3 - s.padTries) + ' tr' + (3 - s.padTries === 1 ? 'y' : 'ies') + ' left before it locks.'; }, 700);
        X().save();
      };
    });
    show();
  };
  /* on the wall, right of the door: a steel keypad. the worn buttons shine a little when the light catches them */
  K.drawWall = function (ctx) {
    var dc = doorCode(), x = PAD.x, y = PAD.y;
    ctx.save();
    ctx.fillStyle = '#3a3c3e'; ctx.fillRect(x - 6, y - 9, 12, 18); ctx.fillStyle = '#26282a'; ctx.fillRect(x - 6, y + 8, 12, 1);
    ctx.fillStyle = '#1a1c1c'; ctx.fillRect(x - 4.5, y - 7.5, 9, 3);
    var s = S(), lc = s && s.padLocked ? '255,40,30' : '200,40,30'; ctx.fillStyle = 'rgba(' + lc + ',' + (0.5 + 0.4 * Math.sin(performance.now() / 600)).toFixed(2) + ')'; ctx.fillRect(x + 2.5, y - 6.8, 1.2, 1.2);
    var ks = [1, 2, 3, 4, 5, 6, 7, 8, 9, '*', 0, '#'];
    ks.forEach(function (k, i) { var bx = x - 4.2 + (i % 3) * 3, by = y - 3.2 + Math.floor(i / 3) * 2.8; ctx.fillStyle = dc.worn.indexOf(k) >= 0 ? '#a8acae' : '#7c8082'; ctx.fillRect(bx, by, 2.2, 2); });
    ctx.restore();
  };

  /* ---------------- caught: they take it all back, and one of them makes sure you remember it */
  K.caught = function (d, how) {
    var s = S(), x = X(); if (!s || s.done || K.bp) return;
    d = d || dets()[0] || D.alive()[0];
    s.caught = (s.caught || 0) + 1; s.wary.all = true;
    var had = s.ring ? 'Det. ' + s.ring.name.replace(/^Det\.( Sgt\.)? /, '') + '\'s keys' : s.freedBy || (s.pen && s.pen.have ? 'a pen' : 'nothing');
    if (s.ring) { var own = D.get(s.ring.from); if (own) own.p.keysGone = false; Object.keys(s.keys).forEach(function (k) { if (k === s.ring.from) s.keys[k].keysGone = false; }); }
    s.ring = null; if (s.pen) s.pen.have = false; if (s.cuffKey) s.cuffKey.have = false; s.cuffs = 'on'; s.ringDropped = null;
    K.show(); K.win = null; if (U.closeMinigame) U.closeMinigame();
    /* the hit: white, a ring in your ears, the room tilting back */
    setTimeout(function () {
      if (TR.cam) TR.cam.kick(16);
      x.red(0.9);
      var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.cx), t = ac.currentTime; Y.noise(o, t, 0.14, 'lowpass', 900, 200, 0.7, 0.8, 0.001); Y.tone(o, t, 0.25, 'sine', 110, 60, 0.5, 0.001); if (Y.ring) Y.ring(2.5, 0.5); }
      U.white(true, 80); setTimeout(function () { U.white(false, 900); }, 120);
    }, 200);
    var by = d ? D.name(d.p) : 'a detective';
    (s.case.injuries = s.case.injuries || []).push({ what: 'a black eye', where: 'left eye', by: by, caught: true });
    s.blackEye = by;
    x.charge('Attempted escape');
    if (how === 'palm' || how === 'search' || how === 'badge' || /keys/.test(had)) x.charge('Theft of police property');
    if (s.badge) { s.badge = null; }
    x.notes.push('HE WAS CAUGHT TRYING TO ESCAPE (' + ({ palm: 'grabbing a detective\'s keys off his belt', search: 'with ' + had + ' hidden in his hand', loose: 'with his cuffs undone', heard: 'working his cuffs in the dark', door: 'going for the door', bullpen: 'halfway across the bullpen', badge: 'with a detective\'s badge up his sleeve', keypad: 'punching numbers into the keypad by the door', gun: 'with his hand on a detective\'s gun' }[how] || how) + '). ' + by + ' gave him a black eye for it. Attempted escape is on the charges now, and nobody is getting close to him again tonight');
    if (TR.cctv) TR.cctv.shot('caught', { dur: 2.2 });
    if (d) { D.mood(d, 'furious'); dets().forEach(function (q) { q.noLoom = true; }); }
    setTimeout(function () { x.setBusy(false); x.save(); }, 2600);
  };

  /* ============================================================ the bullpen
     the corner camera out there: desks, men at them, the exit at the far end with its green sign. hold WALK (or an
     arrow key) and walk, head down. stop in the open and somebody looks. RUN and everybody does */
  var BW = 480, BH = 270;
  var PATH = [[34, 112], [92, 148], [170, 158], [270, 166], [352, 176], [404, 206], [452, 234]];
  function plen() { var L = 0; for (var i = 1; i < PATH.length; i++) L += Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); return L; }
  function along(d) { for (var i = 1; i < PATH.length; i++) { var a = PATH[i - 1], b = PATH[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l) { var k = d / l; return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, dir: b[0] >= a[0] ? 1 : -1 }; } d -= l; } var e = PATH[PATH.length - 1]; return { x: e[0], y: e[1], dir: 1 }; }
  var DESKS = [[118, 124, 'type'], [226, 128, 'phone'], [336, 130, 'eat'], [86, 192, 'read'], [206, 198, 'sleep'], [318, 202, 'type']];
  var COPCOL = ['#3a4a6a', '#2f3a33', '#4b3e33', '#3b3f45', '#5e584b', '#2b3340'];
  K.bullpen = function (mode) {
    var s = S(), x = X();
    var cv = document.createElement('canvas'); cv.width = BW; cv.height = BH;
    var you = TR.rec ? TR.rec.you(TR.rec.load(), true) : null, mug = null;
    try { var rr = TR.rec.load(), a = TR.rec.find(rr, s.id); if (a && TR.mug) mug = TR.mug.canvas(rr, a, { mode: 'front', scale: 0.16, noSave: true }); } catch (e) { mug = null; }
    var cops = DESKS.map(function (d, i) { return { x: d[0], y: d[1], job: d[2], col: COPCOL[i], look: 0, glanceT: rnd(1.5, 6), up: 0, notice: 0, state: 'work', hat: Math.random() < 0.25, cx: d[0], cy: d[1] - 10, fridge: false }; });
    if (Math.random() < 0.5) { cops[2].fridge = true; }
    if (mode === 'fire') cops = cops.filter(function (c, i) { return i === 0 || i === 4; });
    var walkers = mode === 'fire' ? [{ d: 30, sp: 24 }, { d: 70, sp: 22 }, { d: -20, sp: 26 }] : [];
    K.bp = { badge: !!s.badge, cv: cv, ctx: cv.getContext('2d'), mode: mode, d: 0, L: plen(), walking: false, running: mode === 'run', t: 0, cops: cops, walkers: walkers, sarge: { x: 392, y: 222, said: false, notice: 0 }, you: you, mug: mug, alarm: mode === 'run', done: false, choice: null, stillT: 0, hey: null };
    if (mode === 'run') cops.forEach(function (c) { c.state = 'chase'; c.up = 1; });
    U.lock(true); U.clearLines(); if (U.chip) U.chip('');
    U.bullpen(true, { onWalk: function (on) { if (K.bp) K.bp.walking = on; }, onRun: function () { if (K.bp && !K.bp.running) { K.bp.running = true; alarm('run'); } }, onChoice: function (c) { choose(c); } });
    if (TR.cctv) TR.cctv.shot('bullpen', { src: cv, forever: true, label: 'PRECINCT 9 · BULLPEN · CAM 3', quad: [[0, 0], [1, 0], [1, 1], [0, 1]], bk: 0.22 });
    x.line({ kind: 'note', text: mode === 'fire' ? '[the alarm\'s still going. everybody\'s heading for the stairs]' : mode === 'run' ? '[RUN]' : '[head down. walk.]' });
  };
  function alarm(why) {
    var b = K.bp; if (!b || b.alarm) return;
    b.alarm = true;
    b.cops.forEach(function (c) { c.state = 'chase'; c.up = 1; });
    var Y = TR.syn; try { if (Y && Y.ok()) { Y.heart(1.1); } } catch (e) {}
    X().line({ tag: 'SOMEBODY', text: why === 'run' ? 'HEY! STOP HIM!' : 'HEY. HEY! THAT\'S HIM!', dur: 0.8, col: '#ff8a6a' });
  }
  function choose(c) {
    var b = K.bp; if (!b || !b.choice) return;
    b.choice = null; U.bullpenChoice(null);
    if (c === 'nod') X().line({ kind: 'note', text: '[you nod. he goes back to his crossword]' });
    else if (c === 'say') { if (Math.random() < 0.3) { b.sarge.notice = 0.6; X().line({ tag: 'DESK SERGEANT', text: '...Do I know you?', dur: 0.8, col: '#c8c0a8' }); } else X().line({ tag: 'DESK SERGEANT', text: 'Mm.', dur: 0.3, col: '#c8c0a8' }); }
    else { b.sarge.notice = 0.45; X().line({ tag: 'DESK SERGEANT', text: '...Rude.', dur: 0.4, col: '#c8c0a8' }); }
  }
  K.tick = function (h) {
    var b = K.bp; if (!b || b.done) return;
    b.t += h;
    var sp = b.running ? 64 : b.walking && !b.choice ? 25 : 0;
    b.d = Math.min(b.L, b.d + sp * h);
    var me = along(b.d);
    if (!sp && !b.choice) b.stillT += h; else b.stillT = 0;
    /* the sergeant at the front desk, as you pass */
    if (!b.sarge.said && me.x > 336 && b.mode !== 'run' && !b.alarm) { b.sarge.said = true; b.choice = true; U.bullpenChoice(['NOD', 'SAY "NIGHT"', 'KEEP WALKING']); X().line({ tag: 'DESK SERGEANT', text: b.badge ? 'Night, detective.' : 'Night.', dur: 0.3, col: '#c8c0a8' }); setTimeout(function () { if (K.bp && K.bp.choice) choose('ignore'); }, 2600); }
    /* the men at the desks: work, look up now and then; a look that catches you doing something odd fills up */
    b.cops.forEach(function (c) {
      if (c.state === 'chase') {
        c.cx += clamp(me.x - c.cx, -1, 1) * 68 * h * (b.mode === 'fire' ? 0.7 : 1); c.cy += clamp(me.y - c.cy, -1, 1) * 50 * h;
        if (Math.hypot(me.x - c.cx, me.y - c.cy) < 9) end(false);
        return;
      }
      c.glanceT -= h;
      if (c.glanceT <= 0) { if (c.up > 0) { c.up = 0; c.glanceT = rnd(2.5, 7); } else { c.up = rnd(0.9, 1.6); c.glanceT = c.up; } }
      c.look += ((c.up > 0 ? 1 : 0) - c.look) * Math.min(1, h * 6);
      var dist = Math.hypot(me.x - c.x, me.y - c.y);
      if (c.look > 0.6 && dist < 120 && !c.fridge) {
        var rate = b.stillT > 0.8 ? 0.7 : sp ? 0.06 : 0.25;
        if (b.mode === 'fire') rate *= 0.3;
        /* a detective's badge on your belt: you look like you work here */
        if (b.badge) rate *= 0.35;
        c.notice += rate * h * (1.2 - dist / 120);
        if (c.notice >= 1) { alarm('seen'); }
      } else c.notice = Math.max(0, c.notice - h * 0.05);
    });
    if (b.sarge.notice >= 1) alarm('seen');
    b.walkers.forEach(function (w) { w.d += w.sp * h; });
    if (b.d >= b.L - 0.5) end(true);
    paint(b, me);
  };
  function end(out) {
    var b = K.bp; if (!b || b.done) return;
    b.done = true;
    var x = X(), s = S();
    if (out) {
      var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var t = ac.currentTime; Y.noise(window.TR_AUDIO.fx, t, 0.3, 'lowpass', 800, 200, 0.7, 0.3, 0.002); }
      setTimeout(function () { if (TR.cctv) TR.cctv.stop(); U.bullpen(false); K.bp = null; if (TR.ev) TR.ev.stopAlarm(); x.endKeys(b.mode); }, 600);
      return;
    }
    /* tackled between the desks: the floor, a knee in your back, and the long walk back to Interview 2 */
    if (TR.cam) TR.cam.kick(12);
    x.line({ tag: 'SOMEBODY', text: pick(['GOT HIM. GOT HIM!', 'Stay DOWN.', 'Where you going, sport?']), dur: 0.6, col: '#ff8a6a' });
    setTimeout(function () {
      U.white(true, 300);
      setTimeout(function () {
        if (TR.cctv) TR.cctv.stop(); U.bullpen(false); K.bp = null;
        x.backInRoom();
        U.white(false, 1200);
        /* during the alarm they were all out on the stairs: they come back in with you, and then it's your turn */
        if (TR.ev && TR.ev.alone) TR.ev.finishAlarm(function () { K.caught(dets()[0] || D.alive()[0], 'bullpen'); });
        else K.caught(dets()[0] || D.alive()[0], 'bullpen');
      }, 700);
    }, 900);
  }
  /* ---------------- painting it: the bullpen from up in its corner */
  function paint(b, me) {
    var c = b.ctx, i;
    c.setTransform(1, 0, 0, 1, 0, 0);
    /* the back wall, the windows black with the night, the corkboard, the sign everyone pretends is a joke */
    c.fillStyle = '#7d8676'; c.fillRect(0, 0, BW, 96); c.fillStyle = '#56604f'; c.fillRect(0, 70, BW, 26);
    c.fillStyle = 'rgba(0,0,0,0.12)'; for (i = 0; i < 10; i++) c.fillRect(0, i * 10, BW, 0.6);
    c.fillStyle = '#10141c'; c.fillRect(150, 16, 210, 42); c.fillStyle = 'rgba(200,210,220,0.25)'; for (i = 0; i < 10; i++) c.fillRect(150, 18 + i * 4, 210, 1);
    c.fillStyle = '#7a5a36'; c.fillRect(40, 24, 82, 52);
    c.fillStyle = '#efe9d8'; c.fillRect(46, 28, 22, 28); if (b.mug) c.drawImage(b.mug, 47, 32, 20, 20); c.fillStyle = '#a01a10'; c.font = 'bold 5px Arial'; c.textAlign = 'center'; c.fillText('WANTED', 57, 33); c.fillStyle = '#222'; c.font = '3px Arial'; c.fillText('ARMED, BAD', 57, 55);
    c.fillStyle = '#f2ead0'; c.fillRect(74, 30, 20, 16); c.fillStyle = '#222'; c.font = 'bold 2.6px Arial'; c.fillText('HAVE YOU SEEN', 84, 35); c.fillText('THIS FRIDGE?', 84, 38.4); c.fillText('(OWES ME $40)', 84, 42);
    c.fillStyle = '#d9cfee'; c.fillRect(98, 30, 20, 13); c.fillStyle = '#3d1f5c'; c.font = 'bold 3px Arial'; c.fillText('BARRY GLICK', 108, 36); c.fillStyle = '#b2161c'; c.font = '2px Arial'; c.fillText('YOU DID IT? I DON\'T CARE.', 108, 40);
    c.fillStyle = '#e8e4d8'; c.fillRect(76, 50, 40, 20); c.fillStyle = '#334'; c.font = 'bold 3px Arial'; c.fillText('SOFTBALL SIGN-UP', 96, 56); c.fillText('1. ' + (b.cops[0] ? 'KOWALCZYK' : ''), 96, 61); c.fillText('2. (nobody)', 96, 65);
    c.fillStyle = '#1c1c1a'; c.fillRect(384, 20, 86, 22); c.fillStyle = '#e8e2cf'; c.font = 'bold 4px Arial'; c.fillText('DAYS SINCE LAST', 427, 27); c.fillText('GAS LEAK:', 418, 35); c.fillStyle = '#ff3a28'; c.font = 'bold 9px Arial'; c.fillText('0', 452, 37);
    /* the door you came out of, and the clock */
    c.fillStyle = '#4a4f4c'; c.fillRect(8, 40, 30, 56); c.fillStyle = '#1f2321'; c.fillRect(10, 32, 26, 6); c.fillStyle = '#d9d4c4'; c.font = 'bold 3px Arial'; c.fillText('INTERVIEW 2', 23, 36.4);
    c.fillStyle = '#e6e2d6'; c.beginPath(); c.arc(130, 12, 6, 0, Math.PI * 2); c.fill();
    /* the floor, the tiles getting bigger toward the camera */
    c.fillStyle = '#5e5d58'; c.fillRect(0, 96, BW, BH - 96);
    for (var yy = 96, r = 0, dh = 8; yy < BH; yy += dh, dh *= 1.12, r++) for (var xx = 0, col = 0; xx < BW; xx += 30 + r * 4, col++) { c.fillStyle = (col + r) % 2 ? '#6a685f' : '#52524c'; c.fillRect(xx, yy, 30 + r * 4, dh); }
    /* the exit, its sign lit */
    c.fillStyle = '#3d4240'; c.fillRect(438, 150, 40, 100); c.fillStyle = '#1a3a1a'; c.fillRect(442, 140, 32, 8); c.fillStyle = '#5cff7a'; c.font = 'bold 6px Arial'; c.fillText('EXIT', 458, 146.6);
    c.fillStyle = 'rgba(92,255,122,0.12)'; c.beginPath(); c.arc(458, 144, 18, 0, Math.PI * 2); c.fill();
    /* the TV on a cart, the news crawling */
    c.fillStyle = '#222'; c.fillRect(392, 96, 34, 24); c.fillStyle = '#1a2a4a'; c.fillRect(394, 98, 30, 17); c.fillStyle = '#c0141a'; c.fillRect(394, 111, 30, 4);
    c.save(); c.beginPath(); c.rect(394, 111, 30, 4); c.clip(); c.fillStyle = '#fff'; c.font = 'bold 3px Arial'; c.textAlign = 'left'; var tick = 'BREAKING · PRECINCT 9 · SUSPECT IN BASEMENT HORROR QUESTIONED OVERNIGHT · ' + (S().nick ? '"' + S().nick + '" ' : '') + 'IN CUSTODY · GAS LINES "BEING LOOKED AT" · '; c.fillText(tick + tick, 424 - (b.t * 14) % (tick.length * 1.55), 114.3); c.restore();
    c.fillStyle = '#555'; c.fillRect(396, 120, 2, 30); c.fillRect(420, 120, 2, 30);
    /* the people walking out with you, when the alarm's going */
    b.walkers.forEach(function (w) { if (w.d < 0 || w.d > b.L) return; var p = along(w.d); person(c, p.x, p.y, '#3b3f45', false, w.d * 0.3, p.dir, false); });
    /* the desks, back row first, the men at them; you between them where you are */
    var drawn = false;
    /* every desk, whether or not anybody's at it (the empty ones have a jacket on the chair) */
    var rows = DESKS.map(function (dk) { var cp = b.cops.filter(function (q) { return q.x === dk[0] && q.y === dk[1]; })[0]; return cp || { x: dk[0], y: dk[1], empty: true, job: dk[2] }; });
    rows.sort(function (p, q) { return p.y - q.y; }).forEach(function (cp) {
      if (!drawn && me.y < cp.y - 6) { drawYou(c, b, me); drawn = true; }
      if (cp.empty) emptyDesk(c, cp); else desk(c, cp, b);
    });
    if (!drawn) drawYou(c, b, me);
    /* the front desk and the sergeant behind it, crossword and all */
    c.fillStyle = '#5a4a36'; c.fillRect(374, 222, 50, 18); c.fillStyle = '#6a5a44'; c.fillRect(374, 220, 50, 3);
    person(c, b.sarge.x + 8, b.sarge.y - 2, '#2b3340', true, 0, -1, b.sarge.notice > 0.3, true);
    /* the strobe, when the alarm's going */
    if (b.mode === 'fire' && (b.t * 1.6) % 1 < 0.12) { c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(0, 0, BW, BH); }
    if (b.alarm) { c.fillStyle = 'rgba(255,40,30,' + (0.08 + 0.06 * Math.sin(b.t * 9)).toFixed(3) + ')'; c.fillRect(0, 0, BW, BH); }
  }
  function desk(c, cp, b) {
    if (cp.state === 'chase') { person(c, cp.cx, cp.cy, cp.col, false, b.t * 18, 1, true); c.fillStyle = '#6b6a62'; c.fillRect(cp.x - 18, cp.y, 36, 12); return; }
    person(c, cp.x, cp.y - 6, cp.col, true, 0, 1, cp.look > 0.5, false, cp.hat, cp.fridge);
    c.fillStyle = '#6b6a62'; c.fillRect(cp.x - 18, cp.y, 36, 12); c.fillStyle = '#7d7c74'; c.fillRect(cp.x - 18, cp.y, 36, 2);
    c.fillStyle = '#3a3a36'; c.fillRect(cp.x - 12, cp.y - 9, 10, 8); c.fillStyle = cp.job === 'type' ? '#3a6a4a' : '#1a2a2a'; c.fillRect(cp.x - 11, cp.y - 8, 8, 5);
    c.fillStyle = '#e8e4d8'; c.fillRect(cp.x + 4, cp.y - 3, 7, 3);
    if (cp.job === 'eat') { c.fillStyle = '#f0c8d8'; c.fillRect(cp.x + 6, cp.y - 6, 9, 4); c.fillStyle = '#c98a5a'; c.beginPath(); c.arc(cp.x + 9, cp.y - 6, 1.6, 0, Math.PI * 2); c.fill(); }
    if (cp.fridge) { c.fillStyle = '#d9d4c4'; c.font = 'bold 2.4px Arial'; c.textAlign = 'center'; c.fillText('DET. FRIGIDAIRE', cp.x, cp.y + 8); }
    if (cp.notice > 0.25 && cp.state !== 'chase') { c.fillStyle = 'rgba(255,220,120,' + Math.min(1, cp.notice).toFixed(2) + ')'; c.font = 'bold 8px Arial'; c.textAlign = 'center'; c.fillText('?', cp.x, cp.y - 26); }
  }
  function emptyDesk(c, cp) {
    c.fillStyle = '#3a3a36'; c.fillRect(cp.x - 7, cp.y - 16, 14, 12); c.fillStyle = '#2a3340'; c.fillRect(cp.x - 7, cp.y - 15, 14, 7);
    c.fillStyle = '#6b6a62'; c.fillRect(cp.x - 18, cp.y, 36, 12); c.fillStyle = '#7d7c74'; c.fillRect(cp.x - 18, cp.y, 36, 2);
    c.fillStyle = '#3a3a36'; c.fillRect(cp.x - 12, cp.y - 9, 10, 8); c.fillStyle = '#1a2a2a'; c.fillRect(cp.x - 11, cp.y - 8, 8, 5); c.fillStyle = '#e8e4d8'; c.fillRect(cp.x + 4, cp.y - 3, 7, 3);
  }
  function drawYou(c, b, me) { person(c, me.x, me.y, b.you ? b.you.sleeve : '#2a2b2e', false, b.d * 0.42, me.dir, false, false, false, false, true, b.running); }
  /* a person from up high: head, shoulders, the rest under them; seated ones behind their desks */
  function person(c, x, y, col, seated, walk, dir, looking, sarge, hat, fridge, me, running) {
    c.save(); c.translate(x, y);
    if (fridge) { c.fillStyle = '#e8e6de'; c.fillRect(-6, -20, 12, 20); c.fillStyle = '#9a9a92'; c.fillRect(4, -16, 1, 6); c.fillStyle = '#5a4a36'; c.fillRect(-7, -12, 14, 12); c.restore(); return; }
    if (!seated) { var sw = Math.sin(walk) * (running ? 3.4 : 2.2); c.fillStyle = '#22242a'; c.fillRect(-3 + sw * 0.4, -6, 2.2, 8); c.fillRect(1 - sw * 0.4, -6, 2.2, 8); }
    c.fillStyle = col; c.beginPath(); if (c.roundRect) c.roundRect(-5, seated ? -14 : -18, 10, seated ? 12 : 13, 3); else c.rect(-5, seated ? -14 : -18, 10, seated ? 12 : 13); c.fill();
    var hy = seated ? -18 : me ? -19 + 1.5 : -22;
    c.fillStyle = me ? (TR.rec && TR.rec.skinCss && b0() ? TR.rec.skinCss(b0()) : '#c8a080') : '#b08a6a';
    c.beginPath(); c.arc(looking ? dir * 0.8 : 0, hy, 3.6, 0, Math.PI * 2); c.fill();
    if (me) { c.fillStyle = '#2a1d14'; c.beginPath(); c.arc(0, hy - 0.8, 3.5, Math.PI, 0); c.fill(); }
    else { c.fillStyle = hat ? '#1a1a1a' : '#2a1d14'; c.beginPath(); c.arc(0, hy - 1, 3.6, Math.PI * 1.05, Math.PI * 1.95); c.fill(); if (hat) c.fillRect(-5, hy - 2, 10, 1.4); }
    if (looking && !me) { c.fillStyle = '#111'; c.fillRect(-1.6 + dir * 0.6, hy - 0.4, 1, 1); c.fillRect(0.8 + dir * 0.6, hy - 0.4, 1, 1); }
    c.restore();
  }
  function b0() { return K.bp && K.bp.you; }
})();
