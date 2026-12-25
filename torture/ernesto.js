/* ============================================================
   TORTURE ROOM: Ernesto Ruiz, 58, night janitor, Precinct 9.
   "I opened the door, I saw what I saw, I closed the door. I mop.
   That's the whole job."

   when the dead police pile up he comes in through the door they
   broke, with a mop and a cart. he bags them one at a time, mops
   where they were, leaves the sign and goes home. it can be the
   middle of a gunfight. nobody bothers him and he bothers nobody.
   he never touches the man on the hooks: not on his sheet.

   it isn't only for show. everybody he takes out is a body, its
   pictures and its wounds the machine doesn't carry any more.

   ?ernesto=0 gives him the night off. ?ernesto=1 calls him in for
   a single body.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, R = window.TR_ROOM, room = TR.room, R0 = TR.raid, C = TR.cops; if (!G || !R0 || !C) return;
  if (/[?&](ernesto|janitor)=0/.test(location.search)) return;
  var eager = /[?&]ernesto=1/.test(location.search), DOOR = room.door, BACK = R.H - R.seam, LANE = R.H - 7, DX = (DOOR.x0 + DOOR.x1) / 2;
  var pick = G.pick, clamp = G.clamp, CART = 5;
  var E = TR.ernesto = { on: false, x: DX, z: 0, d: -1, st: 'off', t: 0, walk: 0, bags: 0, visits: 0, total: 0, cool: 6, lull: 0, sign: null, wet: [], said: {} };
  var XM = function () { return !!(window.XMAS || G.hatsForAll || document.querySelector('script[src*="xmas-room"]')) && new Date().getMonth() === 11; };

  /* ---------------- what he says. he doesn't say much */
  var L = {
    first: ['Evening. Don\'t get up.', 'They told me there was a spill.', 'I got a call about a smell.'],
    again: ['You again.', 'I just did this floor.', 'Second trip. They pay me by the hour.', 'I should leave the cart here.'],
    fight: ['Excuse me. Coming through.', 'Pretend I\'m not here.', 'Go ahead, I\'ll work around you.'],
    bag: ['Lift with the knees.', 'This one owed me eleven dollars.', 'Big fella.', 'He held the elevator for me once.', 'Nice boots. Shame.', 'Thirty-one years I\'ve had this mop.', 'I had a sandwich waiting for me.', 'Cold water for blood. People use hot. Don\'t use hot.'],
    shot: ['Watch the floor. I just did the floor.', 'That wall is coming out of somebody\'s budget.', 'Do you mind.', 'I\'m on the clock here.'],
    saw: ['You know what grout costs?', 'Every time I get it clean.'],
    him: ['That one\'s not on my sheet.', 'I didn\'t see you. You didn\'t see me.', 'Hang in there.'],
    gas: ['No. I don\'t do gas.', 'That\'s my break.'],
    out: ['I opened the door, I saw what I saw. Good night.', 'Mind the sign.', 'Give it ten minutes to dry.', 'I mop. That\'s the whole job.']
  };
  function say(k, chance) {
    if (chance != null && Math.random() > chance) return; if (E.quiet > 0) return;
    var l = L[k].filter(function (t) { return !E.said[t]; }); if (!l.length) { L[k].forEach(function (t) { delete E.said[t]; }); l = L[k]; }
    var t = pick(l); E.said[t] = 1; E.quiet = 3.2; E.talk = 0.5 + t.length / 17;
    if (TR.subs) TR.subs.say(E.visits > 1 ? 'ERNESTO' : 'JANITOR', t);
    try { TR.syn.babble(TR.syn.room(E.x), t, { pitch: 92, gain: 0.3 }); } catch (e) {}
  }
  function sfx(n, g) { if (TR.sfx) try { TR.sfx.play(n, { x: E.x, gain: g }); } catch (e) {} }

  /* ---------------- whose turn it is: dead, police, and lying still */
  function mine(g) { return g.cop && !g.alive && !g.cleared && !g.gone && g.rest; }
  function sheet() { return G.guys.filter(mine); }
  function where(g) { var p = g.parts.chest && !g.parts.chest.gone ? g.parts.chest : g.list[0]; return clamp(p.body.position.x, 24, R.W - 24); }
  function nearest() { var b = null, bd = 1e9; sheet().forEach(function (g) { var d = Math.abs(where(g) - E.x); if (d < bd) { bd = d; b = g; } }); return b; }
  function bitsNear(x, r) { var o = G.gibs.list, n = 0; for (var i = o.length - 1; i >= 0; i--) if (o[i].rest && Math.abs(o[i].body.position.x - x) < r) { G.gibs.remove(o[i]); n++; } return n; }
  function mop(x) {
    if (G.blood && G.blood.wipe) G.blood.wipe(x, R.H + 5, 21); bitsNear(x, 9);
    var w = E.wet[E.wet.length - 1]; if (w && x > w.a - 12 && x < w.b + 12) { w.a = Math.min(w.a, x); w.b = Math.max(w.b, x); w.t = G.t; } else E.wet.push({ a: x - 4, b: x + 4, t: G.t });
    if (E.wet.length > 8) E.wet.shift();
  }

  function come() { E.on = true; E.st = 'in'; E.t = 0; E.x = DX; E.z = 0; E.d = -1; E.bags = 0; E.visits++; E.sign = null; E.g = null; E.quiet = 0; E.bag = null; E.hurry = 1; E.himT = 0; say(C.up().length ? 'fight' : E.visits > 1 ? 'again' : 'first'); sfx('step_metal', 0.25); }
  function go(why) { if (E.st === 'out' || E.st === 'door') return; E.st = 'out'; E.t = 0; E.quiet = 0; say(why || 'out'); }
  E.reset = function () { E.on = false; E.st = 'off'; E.cool = 6; E.sign = null; E.wet.length = 0; E.g = E.bag = null; E.lull = 0; };

  function tick(dt) {
    if (!dt) return; E.quiet = Math.max(0, (E.quiet || 0) - dt); E.talk = Math.max(0, (E.talk || 0) - dt);
    while (E.wet.length && G.t - E.wet[0].t > 22) E.wet.shift();
    if (R0.arresting) { if (E.on) E.reset(); return; }
    if (!E.on) {
      E.cool -= dt; E.lull = C.up().length ? 0 : E.lull + dt;
      if (E.cool > 0 || R0.gas || R0.door.open < 0.6) return;
      var n = sheet().length; if (n >= (eager ? 1 : 6) || (n >= 3 && E.lull > 1.5)) come();
      return;
    }
    E.t += dt; if (R0.gas && E.st !== 'out' && E.st !== 'door') { E.hurry = 2.1; E.bag = null; go('gas'); }
    var v = 46 * E.hurry * dt, go2 = function (x) { var d = x - E.x; if (Math.abs(d) <= v) { E.x = x; return true; } E.d = d > 0 ? 1 : -1; E.x += E.d * v; E.walk += v; steps(); return false; };
    if (E.st === 'in') { E.z = Math.min(1, E.z + dt * 1.1); E.walk += v * 0.6; steps(); if (E.z >= 1) { E.st = 'go'; E.t = 0; } }
    else if (E.st === 'go') {
      if (!E.g || !mine(E.g)) { E.g = E.bags >= CART ? null : nearest(); if (!E.g) { go(); return; } }
      var tx = where(E.g), s = E.x < tx ? -1 : 1, at = clamp(tx + s * 26, 14, R.W - 14);
      E.swab = (E.swab || 0) - dt; if (E.swab <= 0) { E.swab = 0.16; mop(E.x + E.d * 24); }
      /* past the man on the hooks */
      var h = TR.subject; if (h && !h.cleared && E.himT < 1 && Math.abs(G.body.com(h).x - E.x) < 20) { E.himT = 1; say('him', 0.7); }
      if (go2(at)) { E.d = tx > E.x ? 1 : -1; E.st = 'bag'; E.t = 0; E.bag = null; E.zip = 0; say('bag', 0.55); sfx('leather', 0.3); }
    } else if (E.st === 'bag') {
      if (!E.bag && E.t > 0.55) {
        if (!E.g || !mine(E.g)) { E.g = null; E.st = 'go'; return; }
        var x0 = 1e9, x1 = -1e9; E.g.list.forEach(function (p) { if (p.gone || p.removed) return; x0 = Math.min(x0, p.body.bounds.min.x); x1 = Math.max(x1, p.body.bounds.max.x); });
        E.bag = { x: clamp((x0 + x1) / 2, 30, R.W - 30), w: clamp(x1 - x0, 62, 104), k: 0 }; G.body.destroy(E.g); E.g = null; E.total++; bitsNear(E.bag.x, E.bag.w * 0.55); sfx('cloth', 0.6);
      }
      if (E.bag) { E.bag.k = clamp((E.t - 0.55) / 0.35, 0, 1); if (!E.zip && E.t > 1.0) { E.zip = 1; sfx('tear', 0.35); }
        E.bag.up = clamp((E.t - 1.6) / 0.45, 0, 1); if (E.t > 2.05) { E.bags++; for (var i = -2; i <= 2; i++) mop(E.bag.x + i * E.bag.w / 5); E.bag = null; sfx('fridge_med', 0.16); E.st = 'mop'; E.t = 0; E.mx = E.x; } }
    } else if (E.st === 'mop') { if (E.t > 0.9) { E.st = 'go'; E.t = 0; } }
    else if (E.st === 'out') { if (go2(DX)) { E.st = 'door'; E.t = 0; if (!R0.gas) { E.sign = { x: clamp(DX - 74, 20, R.W - 20), t: G.t }; sfx('click', 0.4); } } else { E.swab = (E.swab || 0) - dt; if (E.swab <= 0 && E.hurry === 1) { E.swab = 0.16; mop(E.x + E.d * 24); } } }
    else if (E.st === 'door') { E.z = Math.max(0, E.z - dt * 1.1 * E.hurry); E.walk += v * 0.6; if (E.z <= 0) { E.on = false; E.st = 'off'; E.cool = 14; E.lull = 0; } }
  }
  function steps() { var s = Math.floor(E.walk / 17); if (s !== E.step) { E.step = s; sfx('step_metal', 0.07); } }
  var heat0 = TR.heat.tick; TR.heat.tick = function (dt) { heat0.apply(this, arguments); try { tick(dt); } catch (e) { G.err('ernesto', e); E.reset(); } };
  G.on('gunfire', function (x, y, tx) { if (E.on && Math.abs(tx - E.x) < 90) say('shot', 0.5); });
  var end0 = R0.end; R0.end = function () { E.reset(); return end0.apply(this, arguments); };
  setTimeout(function () { var f = TR.resetRoom; if (f) TR.resetRoom = function () { E.reset(); return f.apply(this, arguments); }; }, 0);

  /* ---------------- drawing. behind the living, in front of the wall */
  var INK = '#0d0e0e';
  function shape(c, fill, pts, w) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fillStyle = fill; c.fill(); c.strokeStyle = INK; c.lineWidth = w || 1.3; c.stroke(); }
  function limb(c, x0, y0, x1, y1, w, fill) { c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = w + 2.4; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.strokeStyle = fill; c.lineWidth = w; c.stroke(); }
  function oval(c, x, y, a, b, fill, w) { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, 7); c.fillStyle = fill; c.fill(); if (w) { c.strokeStyle = INK; c.lineWidth = w; c.stroke(); } }
  function bagShape(c, x, y, w, h, zip) {
    c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x - w / 2 - 2, y - h * 0.9, x - w * 0.34, y - h * 0.86); c.quadraticCurveTo(x - w * 0.1, y - h * 1.18, x + w * 0.16, y - h * 0.86); c.quadraticCurveTo(x + w / 2 + 2, y - h * 0.8, x + w / 2, y); c.closePath();
    c.fillStyle = '#1c1f20'; c.fill(); c.strokeStyle = INK; c.lineWidth = 1.3; c.stroke();
    c.strokeStyle = 'rgba(190,205,205,0.2)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - w * 0.36, y - h * 0.66); c.quadraticCurveTo(x - w * 0.1, y - h * 0.95, x + w * 0.14, y - h * 0.68); c.stroke();
    if (zip > 0) { c.strokeStyle = '#8b8f8c'; c.setLineDash([1.4, 1.2]); c.lineWidth = 1; c.beginPath(); c.moveTo(x - w * 0.42, y - h * 0.4); c.lineTo(x - w * 0.42 + w * 0.84 * zip, y - h * 0.42); c.stroke(); c.setLineDash([]); }
  }
  function cart(c, x, d) {
    /* a bucket on the front, a shelf, and whoever's on it */
    oval(c, x, 1, 34, 3.4, 'rgba(0,0,0,0.35)');
    [-22, 20].forEach(function (q) { oval(c, x + q, -2.6, 3.4, 3.4, '#1a1b1b', 1); oval(c, x + q, -2.6, 1.1, 1.1, '#6c706e'); });
    shape(c, '#4b5051', [x - 27, -7, x + 27, -7, x + 27, -12, x - 27, -12]);
    limb(c, x - d * 25, -10, x - d * 27, -47, 1.8, '#747a79'); limb(c, x - d * 27, -47, x - d * 20, -49, 1.8, '#747a79');
    for (var i = 0; i < E.bags; i++) bagShape(c, x + (i % 2 ? 2 : -2), -12 - i * 6.5, 58 - i * 2, 9, 1);
    shape(c, '#c9a227', [x + d * 29, -3, x + d * 45, -3, x + d * 47, -19, x + d * 27, -19]); shape(c, '#a5841c', [x + d * 27, -19, x + d * 47, -19, x + d * 46, -22, x + d * 28, -22]);
    c.fillStyle = 'rgba(70,16,14,0.8)'; c.fillRect(Math.min(x + d * 29, x + d * 45), -19.6, 16, 1.4);
  }
  function him(c) {
    var d = E.d, mov = E.st === 'in' || E.st === 'go' || E.st === 'out' || E.st === 'door', ph = E.walk / 11, sw = mov ? Math.sin(ph) : 0, bob = mov ? Math.abs(Math.cos(ph)) * 1.6 : Math.sin(G.t * 1.7) * 0.5;
    var dn = E.st === 'bag' ? Math.min(1, E.t / 0.4) * (E.t > 1.55 ? Math.max(0, 1 - (E.t - 1.55) / 0.4) : 1) : 0, sc = E.st === 'mop' ? Math.sin(E.t * 14) * 7 : mov ? Math.sin(ph * 0.5) * 6 : 0;
    var hip = -50 + dn * 19 - bob * 0.5, sh = hip - 34 + dn * 7, lean = d * (5 + dn * 17), CO = '#4d5a5c', CD = '#3e494b', SK = '#a9785a';
    oval(c, 0, 1, 19, 3.6, 'rgba(0,0,0,0.42)');
    /* the far leg, the near leg, the boots */
    [[-sw, CD], [sw, CO]].forEach(function (l, i) { var fx = l[0] * 13 + (i ? -5 : 5) * (1 + dn), kx = fx * 0.55 + d * (4 + dn * 9), ky = hip * 0.5 + dn * 2, up = mov ? Math.max(0, Math.cos(ph + (i ? 0 : Math.PI))) * 4 : 0; limb(c, i ? -4 : 4, hip, kx, ky, 11, l[1]); limb(c, kx, ky, fx, -6 - up, 9.5, l[1]); shape(c, '#1b1a18', [fx - d * 6, -up, fx + d * 11, -up, fx + d * 9, -6 - up, fx - d * 4, -8 - up]); });
    /* far arm on the mop */
    var mx = E.st === 'bag' ? -d * 12 : d * 24 + sc, top = E.st === 'bag' ? -96 : -88;
    var hx = E.st === 'bag' ? d * (30 + Math.sin(E.t * 16) * 3) : d * 17 + sc * 0.4, hy = E.st === 'bag' ? -14 + Math.cos(E.t * 16) * 2 : sh + 22;
    limb(c, lean * 0.8 + d * 5, sh + 5, hx * 0.6 + d * 5, (sh + hy) / 2 + 5, 8, CD); limb(c, hx * 0.6 + d * 5, (sh + hy) / 2 + 5, hx, hy, 7, SK);
    /* the coveralls, his name on them, a rag in the back pocket */
    shape(c, CO, [-12, hip + 4, 12, hip + 4, lean + 15, sh + 3, lean + 9, sh - 3, lean - 9, sh - 3, lean - 15, sh + 3]);
    c.strokeStyle = 'rgba(0,0,0,0.4)'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(d * 2, hip + 3); c.lineTo(lean + d * 3, sh); c.stroke();
    c.fillStyle = '#d9d4c2'; c.fillRect(lean * 0.8 + (d > 0 ? -10 : 1), sh + 9, 9, 4.6); c.fillStyle = '#7a1f1a'; c.fillRect(lean * 0.8 + (d > 0 ? -8.8 : 2.2), sh + 10.8, 6.6, 1);
    shape(c, '#8f3a30', [-d * 11, hip - 3, -d * 15, hip + 9, -d * 9, hip + 8, -d * 7, hip - 2], 0.9);
    /* the mop: a handle older than the officers */
    limb(c, mx, -6, E.st === 'bag' ? mx - d * 5 : hx - d * 4 + sc * 0.1, top + dn * 4, 2.2, '#9b7a4c');
    c.strokeStyle = '#b9b2a0'; c.lineWidth = 2; c.lineCap = 'round'; c.beginPath(); for (var i = -4; i <= 4; i++) { c.moveTo(mx + i * 0.7, -8); c.quadraticCurveTo(mx + i * 1.7, -4, mx + i * 2.4 - sc * 0.4, 0.5); } c.stroke(); c.strokeStyle = 'rgba(110,26,22,0.55)'; c.lineWidth = 1.2; c.beginPath(); for (i = -3; i <= 3; i += 2) { c.moveTo(mx + i * 1.8, -3); c.lineTo(mx + i * 2.4 - sc * 0.4, 0.5); } c.stroke();
    /* near arm */
    var hx2 = E.st === 'bag' ? d * (22 + Math.cos(E.t * 16) * 3) : d * 13 + sc * 0.3, hy2 = E.st === 'bag' ? -12 : sh + 10;
    limb(c, lean * 0.9 - d * 9, sh + 5, hx2 * 0.4 - d * 5, (sh + hy2) / 2 + 9, 8.5, CO); limb(c, hx2 * 0.4 - d * 5, (sh + hy2) / 2 + 9, hx2, hy2, 7, SK); oval(c, hx2, hy2, 4.2, 4.2, '#c9a227', 1.1);
    /* the head: everybody in this room has a big one */
    c.save(); c.translate(lean * 1.25 + d * 2, sh - 23 + bob); c.rotate(d * (0.05 + dn * 0.22) + Math.sin(G.t * 1.1) * 0.02); c.scale(d, 1);
    limb(c, -1, 20, -1, 16, 9, SK);
    oval(c, -15.5, 3, 4, 5.4, SK, 1.2); oval(c, 0, 0, 17, 19.5, SK, 1.5);
    c.fillStyle = '#8c8d88'; c.beginPath(); c.moveTo(-17, -4); c.quadraticCurveTo(-18, 8, -12.5, 9); c.quadraticCurveTo(-12, 0, -9, -8); c.closePath(); c.fill();
    var bl = (G.t % 4.3) < 0.13;
    [1.5, 10.5].forEach(function (q) { if (bl) { c.strokeStyle = INK; c.lineWidth = 1.2; c.beginPath(); c.moveTo(q - 2.6, 0); c.lineTo(q + 2.6, 0); c.stroke(); } else { oval(c, q, 0, 3, 2.2, '#e9e4d6', 0.9); oval(c, q + 0.9, 0.3, 1.2, 1.3, '#1b1410'); c.fillStyle = SK; c.fillRect(q - 3.4, -2.8, 6.8, 2); c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(q - 3.1, -0.9); c.lineTo(q + 3.1, -0.7); c.stroke(); } });
    c.strokeStyle = '#7d7e79'; c.lineWidth = 2.3; c.lineCap = 'round'; c.beginPath(); c.moveTo(-2, -5); c.lineTo(4.4, -5.8); c.moveTo(8.2, -5.8); c.lineTo(13, -5); c.stroke();
    c.strokeStyle = 'rgba(60,34,22,0.55)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-1.5, 3.4); c.quadraticCurveTo(1.4, 5, 4, 3.6); c.moveTo(-5, 9); c.quadraticCurveTo(-3.6, 12, -4.4, 14); c.stroke();
    oval(c, 7.4, 4.6, 3.5, 3.1, '#b07d5e', 1);
    var jaw = E.talk > 0 ? Math.abs(Math.sin(G.t * 17)) * 2.6 : 0; oval(c, 6, 12.5 + jaw * 0.5, 3.6, 0.7 + jaw, '#3a1512');
    c.fillStyle = '#8c8d88'; c.strokeStyle = INK; c.lineWidth = 1; c.beginPath(); c.moveTo(-1.6, 12); c.quadraticCurveTo(0, 7.4, 6.6, 8.2); c.quadraticCurveTo(13.4, 7.4, 14.4, 11.6); c.quadraticCurveTo(10, 10.4, 6.6, 11); c.quadraticCurveTo(2, 10.8, -1.6, 12); c.closePath(); c.fill(); c.stroke();
    /* the cap */
    c.fillStyle = '#39474a'; c.beginPath(); c.moveTo(-17, -6); c.quadraticCurveTo(-17, -22, 0, -22); c.quadraticCurveTo(15.5, -21, 16.4, -8); c.closePath(); c.fill(); c.lineWidth = 1.5; c.stroke(); shape(c, '#2c383a', [9, -9.6, 27, -7.4, 26, -5.4, 9, -6]);
    if (XM()) { c.strokeStyle = '#6b4a2a'; c.lineWidth = 2.4; c.beginPath(); [[-9, -1], [7, 1]].forEach(function (a) { c.moveTo(a[0], -20); c.lineTo(a[0] + a[1] * 5, -34); c.moveTo(a[0] + a[1] * 2.4, -27); c.lineTo(a[0] + a[1] * 9, -30); c.moveTo(a[0] + a[1] * 3.6, -30); c.lineTo(a[0] - a[1] * 2, -35); }); c.stroke(); oval(c, 10.4, 4.6, 3, 3, '#c4261d', 0.9); oval(c, 9.4, 3.6, 0.9, 0.9, 'rgba(255,220,210,0.8)'); }
    c.restore();
  }
  function draw(c) {
    var i, w;
    for (i = 0; i < E.wet.length; i++) { w = E.wet[i]; var a = clamp(1 - (G.t - w.t) / 22, 0, 1); c.fillStyle = 'rgba(190,215,220,' + (0.07 * a).toFixed(3) + ')'; c.beginPath(); c.ellipse((w.a + w.b) / 2, R.H + 3, (w.b - w.a) / 2 + 9, 7, 0, 0, 7); c.fill(); }
    if (E.sign) { c.save(); c.translate(E.sign.x, LANE); oval(c, 0, 0, 13, 2.4, 'rgba(0,0,0,0.35)'); shape(c, '#a5841c', [-5, -30, 7, -30, 13, 0, 9, 0]); shape(c, '#d8b02c', [-6, -31, 6, -31, 10, 0, -10, 0]); c.fillStyle = INK; c.font = 'bold 4.6px Arial'; c.textAlign = 'center'; c.fillText('WET', 0, -22); c.fillText('FLOOR', 0, -17); c.lineWidth = 1.4; c.strokeStyle = INK; c.beginPath(); c.moveTo(-3, -4); c.lineTo(1, -8); c.lineTo(5, -4); c.moveTo(1, -8); c.lineTo(-3, -11); c.stroke(); oval(c, -4.4, -12.4, 1.5, 1.5, INK); c.restore(); }
    if (!E.on) return;
    var k = 0.8 + E.z * 0.2, y = BACK - 1 + (LANE - BACK + 1) * E.z, side = -E.d;
    c.save(); if (E.z < 0.55) { c.beginPath(); c.rect(DOOR.x0 + 2, 0, DOOR.x1 - DOOR.x0 - 4, R.H + R.front); c.clip(); }
    c.globalAlpha = clamp(E.z * 3, 0, 1); c.translate(E.x, y); c.scale(k, k);
    var bagging = E.st === 'bag' || E.st === 'mop', cx = side * (bagging ? 58 : 56);
    cart(c, cx, bagging ? side : side); him(c);
    if (E.bag) { var b = E.bag, bx = b.x - E.x, up = b.up, xx = bx + (cx - bx) * up, yy = 4 - up * (16 + E.bags * 6.5) - Math.sin(up * Math.PI) * 26, bw = b.w + (58 - b.w) * up; c.globalAlpha = b.k; bagShape(c, xx, yy, bw * (0.7 + b.k * 0.3), 13 - up * 4, clamp((E.t - 1) / 0.45, 0, 1)); }
    c.restore();
  }
  var back0 = R0.drawBack; R0.drawBack = function (c) { back0.apply(this, arguments); c.save(); try { draw(c); } catch (e) { G.err('ernesto.draw', e); } c.restore(); };
  E.come = come; E.tick = tick;
})();
