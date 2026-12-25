/* ============================================================
   TORTURE ROOM: the janitor.
   a dead man costs the machine as much as a live one: fifteen
   bodies on twenty-eight pins, worked out sixty times a second,
   and fifteen parts painted from scratch every frame. a dozen of
   them and the room crawls.

   so: once a body has stopped moving it's put to rest. it leaves
   the physics (its bodies sleep, its pins come out) and it's drawn
   from one picture of itself. it is still all there. shoot it, saw
   it, pull it, land something on it, and it wakes that same step
   with every pin back where it was, and is him again. the bits on
   the floor get the same: still ones are painted on one sheet.

   none of that takes anything away. when there's truly too much on
   the floor, a man called Ernesto comes in and does (ernesto.js).

   ?janitor=0 turns all of it off, for comparing.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3; if (!G) return;
  var M = Matter, B = M.Body, R = window.TR_ROOM, S = G.S;
  var off = /[?&]janitor=0/.test(location.search);
  var J = TR.janitor = G.jan = { on: !off, resting: 0, bakes: 0, wakes: 0, rests: 0 };
  if (off) return;
  var world = engine.world;

  /* ---------------- a body, out of the physics and back */
  function sleep(b) {
    b.isSleeping = true; b.force.x = b.force.y = b.torque = 0;
    b.positionImpulse.x = b.positionImpulse.y = 0; if (b.constraintImpulse) b.constraintImpulse.x = b.constraintImpulse.y = b.constraintImpulse.angle = 0;
    b.positionPrev.x = b.position.x; b.positionPrev.y = b.position.y; b.anglePrev = b.angle;
    b.velocity.x = b.velocity.y = 0; b.angularVelocity = b.speed = b.angularSpeed = b.motion = 0;
  }
  /* somebody pushed it, threw it, moved it */
  function stirred(b, x, y) { return b.speed > 0.02 || b.angularSpeed > 0.004 || b.force.x !== 0 || b.force.y !== 0 || b.torque !== 0 || Math.abs(b.position.x - x) > 0.05 || Math.abs(b.position.y - y) > 0.05; }

  /* whose is it: his own part, the jaw still hanging off his neck, an eye on its nerve, the guts still in him */
  function owner(b) {
    var p = b && b.plugin; if (!p) return null;
    if (p.guy) return p.guy;
    var o = p.gib; if (o) return o.attached && o.on ? o.on.guy : o.tether && o.from ? o.from.part.guy : null;
    return p.gut && p.gut.anchor ? p.gut.g : null;
  }

  /* ---------------- a man at rest */
  function parts(g) { return g.list.filter(function (p) { return !p.gone && !p.removed; }); }
  function rest(g) {
    var ps = parts(g), r = { ps: ps, at: [], cons: [], more: [], moreAt: [], spr: null, dirty: true, t: G.t };
    for (var i = 0; i < g.joints.length; i++) { var j = g.joints[i]; if (j.c) r.cons.push([j, 'c', j.c]); if (j.lc) r.cons.push([j, 'lc', j.lc]); }
    /* what's still joined to him goes with him */
    var L = G.gibs.list, k;
    for (i = 0; i < L.length; i++) {
      var o = L[i]; if (owner(o.body) !== g) continue;
      r.more.push(o.body); if (o.pins) for (k = 0; k < o.pins.length; k++) r.cons.push([o, 'pins', o.pins[k]]); if (o.tether) r.cons.push([o, 'tether', o.tether]);
    }
    for (i = 0; i < G.gibs.guts.length; i++) { var gt = G.gibs.guts[i]; if (!gt.anchor || gt.g !== g) continue; r.more = r.more.concat(gt.links); r.cons.push([gt, 'anchor', gt.anchor]); for (k = 0; k < gt.cons.length; k++) r.cons.push([gt, 'cons', gt.cons[k]]); }
    var out = new Set(r.cons.map(function (c) { return c[2]; }));
    world.constraints = world.constraints.filter(function (c) { return !out.has(c); }); M.Composite.setModified(world, true, true, false);
    for (i = 0; i < ps.length; i++) { sleep(ps[i].body); r.at.push(ps[i].body.position.x, ps[i].body.position.y); ps[i].contacts.length = 0; }
    for (i = 0; i < r.more.length; i++) { sleep(r.more[i]); r.moreAt.push(r.more[i].position.x, r.more[i].position.y); }
    g.rest = r; J.rests++; if (J.wardrobe) J.wardrobe.drop(g);
  }
  function wake(g) {
    var r = g && g.rest; if (!r) return;
    g.rest = null; g.stillT = 0; J.wakes++;
    for (var i = 0; i < r.ps.length; i++) if (!r.ps[i].removed) r.ps[i].body.isSleeping = false;
    var back = []; for (i = 0; i < r.cons.length; i++) { var c = r.cons[i], now = c[0][c[1]]; if (now === c[2] || (Array.isArray(now) && now.indexOf(c[2]) >= 0 && (c[1] !== 'cons' || G.gibs.guts.indexOf(c[0]) >= 0))) back.push(c[2]); }
    for (i = 0; i < r.more.length; i++) r.more[i].isSleeping = false;
    if (back.length) M.World.add(world, back);
    if (r.spr) { r.spr.width = r.spr.height = 0; r.spr = null; }
  }
  J.wake = wake;
  /* has he stopped? not "is he still": his joints and the floor argue about the last pixel for ever, a buzz you can see
     if you look for it. so: where is each part of him now, against where it was a third of a second ago. going nowhere
     twice running, he's down. and once he's lying on something the buzz is bled off, the way a real body is dead weight */
  function settled(g, h) {
    var dead = G.t - g.diedT, i, p, b, down = 0, ps = g.list;
    for (i = 0; i < ps.length; i++) if (!ps[i].gone && !ps[i].removed && ps[i].attached && ps[i].contacts.length) down++;
    if (down && g.cop) {
      var k = 1 - Math.min(0.16, (dead - 1.2) * 0.05);
      for (i = 0; i < ps.length; i++) { p = ps[i]; if (p.gone || p.removed) continue; b = p.body; B.setVelocity(b, { x: b.velocity.x * k, y: b.velocity.y * k }); B.setAngularVelocity(b, b.angularVelocity * k); }
    }
    g.stillT = (g.stillT || 0) + h; if (g.stillT < 0.33) return false; g.stillT = 0;
    var was = g.was || (g.was = {}), far = 0, mx = 0, my = 0, m = 0;
    for (i = 0; i < ps.length; i++) {
      p = ps[i]; if (p.gone || p.removed) continue; b = p.body; var w = was[p.id], x = b.position.x, y = b.position.y;
      if (!w) { was[p.id] = [x, y]; far = 1e9; continue; }
      far = Math.max(far, Math.hypot(x - w[0], y - w[1])); mx += (x - w[0]) * b.mass; my += (y - w[1]) * b.mass; m += b.mass; w[0] = x; w[1] = y;
    }
    var slack = 1 + Math.min(3, Math.max(0, dead - 4) * 0.4), com = m ? Math.hypot(mx, my) / m : 0;
    g.calm = far < 2.2 * slack && com < 0.7 * slack && down ? (g.calm || 0) + 1 : 0;
    if (g.calm < 2) return false;
    g.calm = 0; return true;
  }
  /* anything done to him wakes him first, so it's done to a body with its pins in */
  function first(o, names) { if (o) names.forEach(function (n) { var f = o[n]; if (typeof f === 'function') o[n] = function (g) { if (g && g.rest) wake(g); return f.apply(this, arguments); }; }); }
  first(G.dmg, ['shot', 'cut', 'blast', 'direct', 'tear', 'headGone', 'impact', 'gibPart', 'die']);
  first(G.body, ['sever', 'split', 'destroy']);
  first(G.gibs, ['blowApart', 'fragment', 'headBurst', 'spill', 'popEye']);
  if (G.skin && G.skin.grab) { var sg = G.skin.grab; G.skin.grab = function (f) { if (f && f.g) wake(f.g); return sg.apply(this, arguments); }; }
  /* something moving lands on him: he's awake before the damage is worked out */
  var hit = G.dmg.collisions;
  G.dmg.collisions = function (pairs) {
    for (var i = 0; i < pairs.length; i++) {
      var a = pairs[i].bodyA, b = pairs[i].bodyB, ga = a.isSleeping && a.plugin && a.plugin.guy, gb = b.isSleeping && b.plugin && b.plugin.guy;
      if (ga && !b.isStatic && !b.isSleeping && b.speed > 1.2) wake(ga);
      if (gb && !a.isStatic && !a.isSleeping && a.speed > 1.2) wake(gb);
    }
    return hit.apply(this, arguments);
  };

  /* ---------------- a bit at rest */
  function restGib(o) { sleep(o.body); o.rest = { x: o.body.position.x, y: o.body.position.y }; sheet.add.push(o); }
  function wakeGib(o) { if (!o.rest) return; o.rest = null; o.still = 0; o.body.isSleeping = false; sheet.all = true; }

  /* ---------------- every step, before the engine moves anything */
  M.Events.on(engine, 'beforeUpdate', function () {
    var h = G.dt, i, k, g, any = false;
    /* whoever has a rope, a nail, a hook or a hand on him isn't resting */
    var held = null, cs = world.constraints;
    for (i = 0; i < cs.length; i++) {
      var c = cs[i], pa = c.bodyA && c.bodyA.plugin, pb = c.bodyB && c.bodyB.plugin, ga = owner(c.bodyA), gb = owner(c.bodyB);
      if (ga && ga === gb) continue;
      if (ga && !ga.alive) { (held = held || new Set()).add(ga); } if (gb && !gb.alive) { (held = held || new Set()).add(gb); }
      if (pa && pa.gib && pa.gib.rest) wakeGib(pa.gib); if (pb && pb.gib && pb.gib.rest) wakeGib(pb.gib);
    }
    var mc = G.mouse && G.mouse(), mb = mc && mc.constraint && mc.constraint.bodyB, mp = mb && mb.plugin, mo = owner(mb);
    if (mo) (held = held || new Set()).add(mo); if (mp && mp.gib && mp.gib.rest) wakeGib(mp.gib);
    J.resting = 0;
    for (i = 0; i < G.guys.length; i++) {
      g = G.guys[i]; if (g.cleared || g.alive) continue;
      if (g.rest) {
        var r = g.rest, up = g.gone || (held && held.has(g));
        for (k = 0; !up && k < r.ps.length; k++) if (stirred(r.ps[k].body, r.at[k * 2], r.at[k * 2 + 1])) up = true;
        for (k = 0; !up && k < r.more.length; k++) if (stirred(r.more[k], r.moreAt[k * 2], r.moreAt[k * 2 + 1])) up = true;
        if (up) wake(g); else J.resting++;
        continue;
      }
      if (g.gone || g.diedT == null || G.t - g.diedT < 1.5 || (held && held.has(g))) { g.stillT = g.calm = 0; continue; }
      if (settled(g, h)) rest(g);
    }
    var L = G.gibs.list;
    for (i = 0; i < L.length; i++) {
      var o = L[i], ob = o.body;
      if (o.rest) { if (stirred(ob, o.rest.x, o.rest.y)) wakeGib(o); continue; }
      if (o.tether || o.pins || o.attached || (G.t - o.born) / G.TUNE.gibLife > 0.84) continue;
      if (ob.speed < 0.2 && ob.angularSpeed < 0.03 && ob.position.y > R.H - 60) { o.still = (o.still || 0) + h; if (o.still > 0.7) restGib(o); } else o.still = 0;
    }
  });

  /* ---------------- the pictures. made at exactly the size the screen shows them, on whole pixels, so there's nothing to see */
  var cam = function () { return TR.cam || { z: 2.5, dpr: 1, ox: 0, oy: 0 }; };
  function lampKey() { var l = TR.room && TR.room.lamp; if (!l || !l.body) return ''; return l.state + Math.round(l.body.position.x / 5) + ',' + Math.round(l.body.position.y / 5); }
  var bakedAt = 0;
  J.frame = 0;
  function picture(g) {
    var r = g.rest, c = cam(), k = c.z * c.dpr, fx = c.ox * c.dpr, fy = c.oy * c.dpr, key = k + ',' + fx + ',' + fy, lk = lampKey(), cp = g.cop;
    if (cp) lk += '|' + (cp.dropped ? 0 : cp.held) + (cp.shield ? cp.shield.state : '');
    if (G.flesh) { if (G.flesh.tick(g)) r.dirty = true; }
    var must = !r.spr || r.key !== key, want = r.dirty || r.lamp !== lk;
    /* one repaint a frame between all of them, unless there's no picture yet */
    if (must || (want && bakedAt !== J.frame && G.t - r.t > 0.12)) {
      bakedAt = J.frame;
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, pad = 9 * S;
      for (var i = 0; i < r.ps.length; i++) { var bb = r.ps[i].body.bounds; if (r.ps[i].gone || r.ps[i].removed) continue; x0 = Math.min(x0, bb.min.x); y0 = Math.min(y0, bb.min.y); x1 = Math.max(x1, bb.max.x); y1 = Math.max(y1, bb.max.y); }
      for (i = 0; i < r.more.length; i++) { bb = r.more[i].bounds; x0 = Math.min(x0, bb.min.x); y0 = Math.min(y0, bb.min.y); x1 = Math.max(x1, bb.max.x); y1 = Math.max(y1, bb.max.y); }
      if (x1 < x0) return null;
      var px0 = Math.floor((x0 - pad) * k + fx), py0 = Math.floor((y0 - pad) * k + fy), pw = Math.ceil((x1 + pad) * k + fx) - px0, ph = Math.ceil((y1 + pad) * k + fy) - py0;
      if (!r.spr) r.spr = document.createElement('canvas');
      if (r.spr.width !== pw || r.spr.height !== ph) { r.spr.width = pw; r.spr.height = ph; }
      var x = r.spr.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.clearRect(0, 0, pw, ph); x.setTransform(k, 0, 0, k, fx - px0, fy - py0);
      x.save(); J.raw = true; try { G.rend.drawGuy(x, g); } finally { J.raw = false; } x.restore();
      r.x = (px0 - fx) / k; r.y = (py0 - fy) / k; r.w = pw / k; r.h = ph / k; r.key = key; r.lamp = lk; r.dirty = false; r.t = G.t; r.v = ++J.bakes;
    }
    return r;
  }
  /* bodies lying next to each other in the order they're drawn are a heap: one picture made of their pictures, so
     twelve of them cost the frame what one does */
  var heaps = [];
  J.drawRun = function (ctx, run, nth) {
    var i, r, key = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, P = [];
    for (i = 0; i < run.length; i++) { r = picture(run[i]); if (!r) continue; P.push(r); key += run[i].id + ':' + r.v + ' '; }
    if (P.length === 1) { r = P[0]; ctx.drawImage(r.spr, r.x, r.y, r.w, r.h); return; }
    if (!P.length) return;
    var h = heaps[nth] || (heaps[nth] = { cv: document.createElement('canvas'), key: '' });
    if (h.key !== key) {
      var c = cam(), k = c.z * c.dpr, fx = c.ox * c.dpr, fy = c.oy * c.dpr;
      for (i = 0; i < P.length; i++) { r = P[i]; x0 = Math.min(x0, r.x); y0 = Math.min(y0, r.y); x1 = Math.max(x1, r.x + r.w); y1 = Math.max(y1, r.y + r.h); }
      var px = Math.round(x0 * k + fx), py = Math.round(y0 * k + fy), pw = Math.round(x1 * k + fx) - px, ph = Math.round(y1 * k + fy) - py, x = h.cv.getContext('2d');
      if (h.cv.width !== pw || h.cv.height !== ph) { h.cv.width = pw; h.cv.height = ph; } else x.clearRect(0, 0, pw, ph);
      for (i = 0; i < P.length; i++) { r = P[i]; x.drawImage(r.spr, Math.round(r.x * k + fx) - px, Math.round(r.y * k + fy) - py); }
      h.key = key; h.x = (px - fx) / k; h.y = (py - fy) / k; h.w = pw / k; h.h = ph / k;
    }
    ctx.drawImage(h.cv, h.x, h.y, h.w, h.h);
  };
  /* the bits: one sheet the shape of the floor. a new one is painted on top; taking one away paints it all again */
  var sheet = { cv: null, add: [], all: true, key: '', t: 0, n: 0 }, SY = R.H - 74;
  J.drawBits = function (ctx, drawGib) {
    var L = G.gibs.list, c = cam(), k = c.z * c.dpr, fx = c.ox * c.dpr, fy = c.oy * c.dpr, key = k + ',' + fx + ',' + fy, i;
    if (key !== sheet.key || G.t - sheet.t > 25) sheet.all = true;
    if (sheet.all || sheet.add.length) {
      var px0 = Math.floor(-R.side * k + fx), py0 = Math.floor(SY * k + fy), pw = Math.ceil((R.W + R.side) * k + fx) - px0, ph = Math.ceil((R.H + R.front) * k + fy) - py0;
      if (!sheet.cv) sheet.cv = document.createElement('canvas');
      var x = sheet.cv.getContext('2d');
      if (sheet.cv.width !== pw || sheet.cv.height !== ph) { sheet.cv.width = pw; sheet.cv.height = ph; }
      x.setTransform(1, 0, 0, 1, 0, 0);
      if (sheet.all) { x.clearRect(0, 0, pw, ph); sheet.n = 0; sheet.x0 = 1e9; sheet.x1 = -1e9; sheet.y0 = 1e9; sheet.t = G.t; }
      x.setTransform(k, 0, 0, k, fx - px0, fy - py0);
      var todo = sheet.all ? L : sheet.add;
      for (i = 0; i < todo.length; i++) { var o = todo[i]; if (!o.rest || o.swept) continue; drawGib(x, o); sheet.n++; }
      sheet.key = key; sheet.all = false; sheet.add.length = 0; sheet.x = (px0 - fx) / k; sheet.y = (py0 - fy) / k; sheet.w = pw / k; sheet.h = ph / k;
    }
    if (sheet.n) ctx.drawImage(sheet.cv, sheet.x, sheet.y, sheet.w, sheet.h);
    for (i = 0; i < L.length; i++) if (!L[i].attached && !L[i].rest) drawGib(ctx, L[i]);
  };
  J.bitGone = function (o) { if (o.rest) { o.rest = null; sheet.all = true; } };
  J.reset = function () { sheet.all = true; sheet.add.length = 0; heaps.forEach(function (h) { h.cv.width = h.cv.height = 0; h.key = ''; }); };
  if (window.TR_BENCH) window.TR_BENCH.jan = J;
})();
