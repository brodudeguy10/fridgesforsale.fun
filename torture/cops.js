/* ============================================================
   TORTURE ROOM: the police.
   the officers who come through the door are the same men as the
   one on the hooks: the same body, the same muscles, the same
   damage, bones and blood. what's different is what they have on
   (a cap and a badge, or a helmet, a mask and a plate carrier),
   what's in their hands (a pistol, a taser, an orange beanbag
   shotgun, a rifle with a light on it, a ballistic shield), and
   what they're doing: walking to a spot, shouting at you, aiming
   at you, firing at you.

   you're the one behind the glass: they aim at the camera. a gun
   pointed at you is seen from the muzzle end, the hands together
   under the chin, the bore looking at you.

   a vest stops what a vest stops: a pistol round on a soft vest
   is a hard punch, not a hole; a plate stops nearly everything;
   a helmet takes the top of the head; the shield takes whatever
   hits it. a hand that can't hold anything drops what it had,
   and what's dropped lies where it fell (you can pick it up).
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, M = Matter, B = M.Body, R = window.TR_ROOM, room = TR.room, Y = TR.syn, BR = G.brain, BODY = G.body;
  var clamp = G.clamp, rnd = G.rnd, S = G.S, pick = G.pick;
  var C = TR.cops = { list: [], items: [], fx: [] };
  var BACK = R.H - R.seam, DOOR = room.door;

  /* ---------------- who they are */
  var FIRST_M = ['Ray', 'Lyle', 'Marcus', 'Hector', 'Pete', 'Carl', 'Terrence', 'Rudy', 'Walt', 'Doug', 'Frank', 'Omar', 'Sal', 'Glenn', 'Hank', 'Dmitri', 'Earl', 'Vince', 'Curtis', 'Benny'];
  var FIRST_F = ['Tasha', 'Dana', 'Ellen', 'Joanne', 'Monica', 'Nadia', 'Gail', 'Ines', 'Keisha', 'Rosa', 'Lena', 'Bev', 'Tina', 'Priya', 'Wendy'];
  var LAST = ['Kowalczyk', 'Monroe', 'Pruitt', 'Diaz', 'Okafor', 'Brennan', 'Vasquez', 'Lindqvist', 'Haddad', 'Mercer', 'Oyelaran', 'Tran', 'Duffy', 'Castellano', 'Novak', 'Reyes', 'Fitch', 'Abernathy', 'Ruiz', 'Halloran', 'Szabo', 'Whitlock', 'Petrakis', 'Moreau', 'Dunleavy', 'Achebe', 'Kerrigan', 'Salazar', 'Bauer', 'Yoon'];
  var SKINS = [[24, 34, 72], [26, 38, 64], [22, 40, 56], [20, 36, 46], [18, 32, 36], [25, 30, 68], [28, 42, 60]];
  var used = {};
  function name() {
    var f = Math.random() < 0.3, fn, ln, i = 0;
    do { fn = pick(f ? FIRST_F : FIRST_M); ln = pick(LAST); } while (used[ln] && i++ < 20);
    used[ln] = 1; return { first: fn, last: ln, female: f };
  }
  /* each kind: what he wears, how good his armour is, how he holds his gun */
  var KIND = {
    patrol: { rank: 'Officer', abbr: 'OFC.', shirt: '#1f2c4c', pants: '#1a2236', boots: '#0d0e0f', head: 'cap', vest: 'soft', sleeves: false, gloves: false, mask: false, acc: [0.8, 1.05], react: [0.5, 0.85] },
    sergeant: { rank: 'Sergeant', abbr: 'SGT.', shirt: '#1f2c4c', pants: '#1a2236', boots: '#0d0e0f', head: 'cap', vest: 'soft', sleeves: true, gloves: false, mask: false, chevrons: true, acc: [0.95, 1.15], react: [0.4, 0.7] },
    swat: { rank: 'SWAT Officer', abbr: 'SWAT', shirt: '#2b2e29', pants: '#252821', boots: '#0b0b0b', head: 'helmet', vest: 'plate', sleeves: true, gloves: true, mask: true, acc: [1, 1.2], react: [0.3, 0.55] },
    heavy: { rank: 'SWAT Officer', abbr: 'SWAT', shirt: '#1d1f1c', pants: '#1a1c19', boots: '#090909', head: 'visor', vest: 'heavy', sleeves: true, gloves: true, mask: true, acc: [1.05, 1.25], react: [0.25, 0.5] }
  };
  C.KIND = KIND;
  var WEAP = {
    pistol: { name: 'a 9 mm pistol', base: 0.3, mag: 15, reload: 2.1, burst: [1, 3], gap: 0.27, pause: [0.75, 1.5], dmg: [12, 18], snd: 'pistol', what: '9 mm round' },
    rifle: { name: 'a 5.56 rifle', base: 0.32, mag: 30, reload: 2.6, burst: [2, 3], gap: 0.1, pause: [1, 1.8], dmg: [14, 20], snd: 'rifle', what: '5.56 round' },
    beanbag: { name: 'a beanbag shotgun', base: 0.5, mag: 5, reload: 3.2, burst: [1, 1], gap: 0.9, pause: [1.2, 1.8], dmg: [7, 10], snd: 'shotgun', what: 'beanbag round', stun: 0.7, lessLethal: true },
    taser: { name: 'a taser', base: 0.7, mag: 1, reload: 0, burst: [1, 1], gap: 1, pause: [1, 1], dmg: [10, 12], snd: null, what: 'taser darts', lessLethal: true }
  };
  C.WEAP = WEAP;

  /* ---------------- in through the door: a man, dressed, with a job */
  C.make = function (kind, held, x, opt) {
    opt = opt || {};
    var K = KIND[kind] || KIND.patrol, nm = name();
    var cloth = { chest: 'shirt', abdomen: 'shirt', pelvis: 'pants', uarm: 'shirt', larm: K.sleeves ? 'shirt' : null, hand: null, uleg: 'pants', lleg: 'pants', foot: 'boot' };
    var look = { style: 'dummy', skin: pick(SKINS).slice(), cloth: cloth, shirt: K.shirt, pants: K.pants, boots: K.boots, hat: false, noName: true, stripe: false };
    var g = G.spawn({ x: x, name: K.rank + ' ' + nm.last, look: look, force: true, dusty: false });
    if (!g) return null;
    G.wake(g);
    /* they stand at different depths: in front of him, behind him, behind each other. in this flat world that means
       not touching anyone (the floor, the walls, loose limbs and the bits of the wall still hit them) */
    for (var i = 0; i < g.list.length; i++) { var f = g.list[i].body.collisionFilter; f.mask = f.mask & ~G.CAT.GUY; }
    var acc = rnd(K.acc[0], K.acc[1]);
    g.cop = {
      kind: kind, K: K, first: nm.first, last: nm.last, female: nm.female, rank: K.rank,
      tag: (kind === 'swat' || kind === 'heavy' ? 'SWAT ' + (opt.n || '') : K.abbr + ' ' + nm.last.toUpperCase()).trim(),
      held: held === 'shield' ? 'pistol' : held, side: held === 'taser' ? 'pistol' : null,
      shield: held === 'shield' ? { state: 'held' } : null,
      state: 'enter', post: opt.post != null ? opt.post : x, born: G.t, aimK: 0, aimedT: 0,
      react: rnd(K.react[0], K.react[1]), acc: acc, mag: 0, reload: 0, nextShot: 0, burst: 0,
      pitch: nm.female ? rnd(170, 205) : rnd(96, 138), talkUntil: 0, orderT: rnd(0.6, 1.6), said: {}, hurt: 0, hits: 0, shots: 0,
      flashT: 0, laser: held === 'taser' || held === 'rifle', light: held === 'rifle' && (kind === 'swat' || kind === 'heavy')
    };
    g.cop.mag = WEAP[g.cop.held] ? WEAP[g.cop.held].mag : 0;
    g.cop.arms = armsPose;
    g.pitch = g.cop.female ? rnd(1.18, 1.3) : rnd(0.86, 1.06);
    C.list.push(g);
    return g;
  };
  C.alive = function () { return C.list.filter(function (g) { return !g.cleared && g.alive; }); };
  C.up = function () { return C.list.filter(function (g) { return !g.cleared && g.alive && g.br && g.br.mode === 'stand' && (!g.dm || g.dm.cons > 0.45); }); };
  /* still a threat to you: on his feet, awake, something in his hands */
  C.fighting = function () { return C.up().filter(function (g) { return g.cop.held && !g.cop.dropped; }); };

  /* ---------------- the pose: weapon up, both hands on it, under his chin; or low ready, at his belt */
  function armsPose(g, h, strength) {
    var c = g.cop; if (!c || (!c.held && !c.shield) || c.dropped && !(c.shield && c.shield.state === 'held')) return false;
    var api = BR.api, br = g.br, s = br.s, ch = g.parts.chest, hd = g.parts.head;
    if (!ch.attached || ch.gone || !api) return false;
    var up = c.aimK, top = G.toWorld(ch.body, 0, -ch.def.wh[1] * S * 0.5);
    var hold = 0.95;
    /* the aim: just under the chin; low: in front of his belt buckle */
    var ax = top.x, ay = top.y + 2.5 * S, lx = top.x, ly = top.y + 24 * S;
    var tx = lx + (ax - lx) * up, ty = ly + (ay - ly) * up;
    var arms = [['R', -1], ['L', 1]];
    for (var i = 0; i < arms.length; i++) {
      var L2 = arms[i][0], sd = arms[i][1], cap = L2 === 'L' ? s.cap.armL : s.cap.armR;
      var px = tx + sd * 1.4 * S, py = ty;
      if (c.shield && c.shield.state === 'held') {
        /* the shield in his left hand, held up in front; the pistol in his right comes round its edge */
        if (L2 === 'L') { px = top.x + 5 * S; py = top.y + 16 * S; }
        else { px = top.x - 13 * S; py = ty + (1 - up) * 4 * S; }
      }
      var r = api.reach(g, 'uarm' + L2, 'larm' + L2, px, py, true);
      if (!r) continue;
      var k = clamp(1.05 * strength * Math.max(0.3, cap), 0, 1.3);
      api.blendTo(br, r.j1.id, r.r1, k, hold); api.blendTo(br, r.j2.id, r.r2, k, hold);
      api.blendTo(br, 'wrist' + L2, 0, 0.5 * strength, hold);
    }
    return true;
  }

  /* ---------------- what's in his hands, where */
  function handPos(g) {
    var hr = g.parts.handR, hl = g.parts.handL;
    var a = hr && hr.attached && !hr.gone ? hr.body.position : null, b = hl && hl.attached && !hl.gone ? hl.body.position : null;
    var c = g.cop;
    if (c && c.shield && c.shield.state === 'held') return a;
    if (a && b && Math.hypot(a.x - b.x, a.y - b.y) < 16 * S) return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    return a || b;
  }
  /* the muzzle: just above where the hands meet */
  var BORE = { pistol: -9.1, taser: -10, beanbag: -14.4, rifle: -8.3 };
  C.muzzle = function (g) {
    var p = handPos(g); if (!p) return null;
    var c = g.cop, up = c && c.aimK > 0.55 && g.br && g.br.mode === 'stand';
    return { x: p.x, y: p.y + (up ? BORE[c.held] || -6 : -3.4) };
  };
  /* the shield, where it is: in front of his trunk, top at his chin, bottom at his knees */
  function shieldRect(g) {
    var ch = g.parts.chest, hl = g.parts.handL; if (!ch.attached || ch.gone) return null;
    var c = G.toWorld(ch.body, 0, 0), hx = hl && hl.attached && !hl.gone ? hl.body.position.x : c.x + 8 * S;
    var w = 27 * S, h = 64 * S, cx = (c.x * 0.55 + hx * 0.45) + 1 * S, y0 = c.y - 13 * S;
    return { x0: cx - w / 2, x1: cx + w / 2, y0: y0, y1: y0 + h, cx: cx, win: { x0: cx - 7 * S, x1: cx + 7 * S, y0: y0 + 4 * S, y1: y0 + 9 * S } };
  }
  C.shieldRect = shieldRect;

  /* ---------------- drawing what they wear, on each part, in the part's own frame */
  var GOLD = '#c9a646', SILVER = '#b9bcc0';
  G.gear = function (ctx, g, p) {
    var c = g.cop, K = c.K, d = p.def, kind = p.kind;
    if (kind === 'head') { head(ctx, g, p, d.r * S); return; }
    var w = (d.wh ? d.wh[0] : 8) * S, h = (d.wh ? d.wh[1] : 8) * S;
    if (kind === 'chest') {
      if (K.vest === 'soft') {
        /* the carrier over the shirt: darker panels, a seam, the badge on the left breast, the name strip on the right */
        rr(ctx, -w * 0.46, -h * 0.4, w * 0.92, h * 0.9, 2, 'rgba(10,14,26,0.55)');
        ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(-w * 0.46, -h * 0.4, w * 0.92, 1);
        badge(ctx, w * 0.22, -h * 0.12, 2.6 * S);
        ctx.fillStyle = '#d8d4c6'; ctx.fillRect(-w * 0.36, -h * 0.17, w * 0.24, 1.6 * S);
        /* the radio on his shoulder */
        ctx.fillStyle = '#111'; ctx.fillRect(-w * 0.44, -h * 0.47, 3.2 * S, 2.2 * S); ctx.fillStyle = '#2a2a2a'; ctx.fillRect(-w * 0.44 + 0.6, -h * 0.47 + 0.6, 1.2 * S, 0.8 * S);
        if (K.chevrons) { ctx.fillStyle = GOLD; ctx.fillRect(w * 0.12, -h * 0.29, w * 0.2, 0.9); }
      } else {
        /* a plate carrier: olive, pouches across the front, POLICE across the chest */
        var heavy = K.vest === 'heavy';
        rr(ctx, -w * 0.52, -h * 0.48, w * 1.04, h * 1.02, 2.5, heavy ? '#2a2d27' : '#3a3e33');
        ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 0.6; ctx.strokeRect(-w * 0.52, -h * 0.48, w * 1.04, h * 1.02);
        ctx.fillStyle = '#e8e2c8'; ctx.font = 'bold ' + (3.1 * S).toFixed(1) + 'px ' + 'Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('POLICE', 0, -h * 0.2);
        for (var i = 0; i < 3; i++) { rr(ctx, -w * 0.4 + i * w * 0.28, h * 0.08, w * 0.24, h * 0.3, 1, heavy ? '#22241f' : '#30332a'); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(-w * 0.4 + i * w * 0.28, h * 0.08, w * 0.24, 0.8); }
        if (heavy) { rr(ctx, -w * 0.36, -h * 0.62, w * 0.72, h * 0.18, 2, '#22241f'); }   /* the collar */
      }
      return;
    }
    if (kind === 'abdomen') {
      if (K.vest === 'soft') rr(ctx, -w * 0.47, -h * 0.5, w * 0.94, h * 0.62, 2, 'rgba(10,14,26,0.5)');
      else { rr(ctx, -w * 0.55, -h * 0.55, w * 1.1, h * 0.7, 2, K.vest === 'heavy' ? '#2a2d27' : '#3a3e33'); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-w * 0.55, h * 0.12, w * 1.1, 0.9); }
      return;
    }
    if (kind === 'pelvis') {
      /* the duty belt: black leather, a buckle, the holster on his right hip (your left), cuffs, a magazine pouch */
      ctx.fillStyle = '#0b0b0c'; ctx.fillRect(-w * 0.55, -h * 0.5, w * 1.1, 2.6 * S);
      ctx.fillStyle = SILVER; ctx.fillRect(-1.3 * S, -h * 0.5 + 0.4, 2.6 * S, 1.8 * S);
      ctx.fillStyle = '#121213'; rr(ctx, -w * 0.62, -h * 0.5, 4 * S, 9 * S, 1, '#121213');
      ctx.strokeStyle = SILVER; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(w * 0.34, -h * 0.5 + 3.6 * S, 1.3 * S, 0, Math.PI * 2); ctx.stroke();
      rr(ctx, w * 0.06, -h * 0.5 + 2.6 * S, 2.4 * S, 3.2 * S, 0.6, '#111');
      return;
    }
    if (kind === 'uarm') {
      /* a patch on each shoulder; three stripes for the sergeant */
      if (c.kind === 'sergeant') { ctx.strokeStyle = GOLD; ctx.lineWidth = 0.8; for (var j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(-w * 0.42, -h * 0.05 + j * 1.6); ctx.lineTo(0, -h * 0.13 + j * 1.6); ctx.lineTo(w * 0.42, -h * 0.05 + j * 1.6); ctx.stroke(); } }
      ctx.fillStyle = c.K.vest === 'soft' ? '#1a2440' : '#2f322a'; rr(ctx, -w * 0.36, -h * 0.4, w * 0.72, h * 0.22, 1.2, ctx.fillStyle);
      ctx.fillStyle = c.K.vest === 'soft' ? GOLD : '#6b6e5e'; ctx.fillRect(-w * 0.2, -h * 0.34, w * 0.4, 0.8);
      return;
    }
    if (kind === 'hand' && K.gloves) {
      /* gloves: black, the knuckles a little lighter */
      ctx.fillStyle = '#121212'; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.62, h * 0.62, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(-w * 0.35, h * 0.15, w * 0.7, 0.8);
      return;
    }
    if (kind === 'uleg' && K.vest !== 'soft') {
      /* a thigh rig: a holster strapped to the right leg */
      if (p.side < 0) { rr(ctx, -w * 0.4, -h * 0.3, w * 0.8, h * 0.32, 1, '#111'); ctx.fillStyle = '#2a2d27'; ctx.fillRect(-w * 0.5, -h * 0.36, w, 1.2); }
      return;
    }
    if (kind === 'lleg' && K.vest !== 'soft') {
      /* knee pads */
      rr(ctx, -w * 0.48, -h * 0.5, w * 0.96, h * 0.22, 2, '#1b1c1a');
    }
  };
  function rr(ctx, x, y, w, h, r, col) { ctx.fillStyle = col; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); ctx.fill(); }
  function badge(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = GOLD; ctx.beginPath();
    for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2 - Math.PI / 2, r = i % 2 ? s * 0.55 : s; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill(); ctx.fillStyle = '#8a6e22'; ctx.beginPath(); ctx.arc(0, 0, s * 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,230,0.5)'; ctx.fillRect(-s * 0.3, -s * 0.7, s * 0.25, s * 0.25);
    ctx.restore();
  }
  /* the head: a peaked cap, or a helmet over a balaclava, or a helmet with a visor down */
  function head(ctx, g, p, r) {
    var K = g.cop.K;
    if (K.mask) {
      /* the balaclava: everything but a band for the eyes, clipped to his head */
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r * 1.02, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#121312';
      ctx.fillRect(-r * 1.1, -r * 1.1, r * 2.2, r * 0.82);              /* above the eyes (the helmet covers most of it) */
      ctx.fillRect(-r * 1.1, r * 0.06, r * 2.2, r * 1.1);               /* below them */
      ctx.fillRect(-r * 1.1, -r * 0.3, r * 0.48, r * 0.38); ctx.fillRect(r * 0.62, -r * 0.3, r * 0.5, r * 0.38);
      ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (var i = 0; i < 6; i++) ctx.fillRect(-r, r * 0.12 + i * r * 0.14, r * 2, 0.5);
      ctx.restore();
      /* ears under it: covered too */
      ctx.fillStyle = '#121312'; for (var sd = -1; sd <= 1; sd += 2) { ctx.beginPath(); ctx.ellipse(sd * r * 0.97, r * 0.04, r * 0.18, r * 0.28, 0, 0, Math.PI * 2); ctx.fill(); }
    }
    if (K.head === 'cap') {
      /* the crown, the band, the visor, the badge on the front */
      ctx.fillStyle = '#16203a'; ctx.strokeStyle = '#05070c'; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-r * 0.86, -r * 0.62); ctx.lineTo(-r * 1.08, -r * 1.18); ctx.quadraticCurveTo(0, -r * 1.42, r * 1.08, -r * 1.18); ctx.lineTo(r * 0.86, -r * 0.62); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0a0c12'; ctx.fillRect(-r * 0.88, -r * 0.82, r * 1.76, r * 0.22);
      ctx.fillStyle = '#060606'; ctx.beginPath(); ctx.moveTo(-r * 0.9, -r * 0.62); ctx.quadraticCurveTo(0, -r * 0.36, r * 0.9, -r * 0.62); ctx.lineTo(r * 0.8, -r * 0.58); ctx.quadraticCurveTo(0, -r * 0.48, -r * 0.8, -r * 0.58); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.beginPath(); ctx.ellipse(-r * 0.25, -r * 0.55, r * 0.3, r * 0.05, -0.1, 0, Math.PI * 2); ctx.fill();
      if (g.cop.kind === 'sergeant') { ctx.fillStyle = GOLD; ctx.fillRect(-r * 0.88, -r * 0.84, r * 1.76, r * 0.05); }
      badge(ctx, 0, -r * 0.97, r * 0.2);
    } else if (K.head === 'helmet' || K.head === 'visor') {
      /* a ballistic helmet: the dome, the rails at the sides, the strap, goggles pushed up or (the visor) a face shield down */
      ctx.fillStyle = K.head === 'visor' ? '#232521' : '#353a30'; ctx.strokeStyle = '#0b0c0a'; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(-r * 1.08, -r * 0.3); ctx.quadraticCurveTo(-r * 1.18, -r * 1.32, 0, -r * 1.34); ctx.quadraticCurveTo(r * 1.18, -r * 1.32, r * 1.08, -r * 0.3); ctx.lineTo(r * 0.9, -r * 0.38); ctx.quadraticCurveTo(0, -r * 0.62, -r * 0.9, -r * 0.38); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#0d0e0c'; ctx.fillRect(-r * 1.1, -r * 0.58, r * 0.2, r * 0.28); ctx.fillRect(r * 0.9, -r * 0.58, r * 0.2, r * 0.28);
      ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 1.02, r * 0.4, r * 0.12, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#0d0e0c'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(-r * 0.95, -r * 0.35); ctx.quadraticCurveTo(-r * 0.75, r * 0.6, 0, r * 0.95); ctx.quadraticCurveTo(r * 0.75, r * 0.6, r * 0.95, -r * 0.35); ctx.stroke();
      if (K.head === 'visor') {
        /* the face shield, down: dark, a highlight across it */
        ctx.fillStyle = 'rgba(20,28,30,0.62)'; ctx.beginPath(); ctx.moveTo(-r * 0.95, -r * 0.42); ctx.quadraticCurveTo(0, -r * 0.62, r * 0.95, -r * 0.42); ctx.lineTo(r * 0.85, r * 0.42); ctx.quadraticCurveTo(0, r * 0.62, -r * 0.85, r * 0.42); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(200,230,240,0.35)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-r * 0.7, -r * 0.3); ctx.quadraticCurveTo(-r * 0.1, -r * 0.42, r * 0.5, -r * 0.18); ctx.stroke();
      } else {
        /* goggles up on the helmet */
        ctx.fillStyle = '#0c0d0c'; ctx.fillRect(-r * 0.8, -r * 0.92, r * 1.6, r * 0.26); ctx.fillStyle = 'rgba(150,180,170,0.5)'; ctx.fillRect(-r * 0.68, -r * 0.88, r * 0.55, r * 0.17); ctx.fillRect(r * 0.13, -r * 0.88, r * 0.55, r * 0.17);
      }
    }
  }

  /* ---------------- drawing what they hold, in front of them, in the room's own frame */
  G.gearOver = function (ctx, g) {
    var c = g.cop; if (g.cleared) return;
    if (c.shield && c.shield.state === 'held') drawShield(ctx, g);
    if (!c.held || c.dropped) return;
    var P = handPos(g); if (!P) return;
    var up = c.aimK, standing = g.br && g.br.mode === 'stand';
    ctx.save(); ctx.translate(P.x, P.y);
    if (up > 0.55 && standing) front(ctx, c.held, c, P.x > R.W / 2 ? 1 : -1);
    else {
      /* low, or he's down: the gun pointed at the floor, seen from the side */
      var hr = g.parts.handR, a = hr.attached && !hr.gone ? hr.body.angle : 0;
      ctx.rotate(standing ? 0.2 : a);
      side(ctx, c.held);
    }
    ctx.restore();
  };
  /* the muzzle end, at you, a little off straight so the body of the gun shows behind it: you're looking down it.
     sd: the side the back of it sits on (out toward his own side of the room) */
  function quadF(ctx, pts, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); }
  /* a box seen from its near end: the far end smaller and set back (bx, by) behind it, the side and the top that show,
     then the near face over them */
  function box(ctx, x, y, w, h, bx, by, kr, face, side, top, r) {
    var fw = w * kr, fh = h * kr, fx = x + (w - fw) / 2 + bx, fy = y + (h - fh) / 2 + by;
    if (by < 0) quadF(ctx, [[x, y], [x + w, y], [fx + fw, fy], [fx, fy]], top); else quadF(ctx, [[x, y + h], [x + w, y + h], [fx + fw, fy + fh], [fx, fy + fh]], top);
    if (bx > 0) quadF(ctx, [[x + w, y], [fx + fw, fy], [fx + fw, fy + fh], [x + w, y + h]], side); else quadF(ctx, [[x, y], [fx, fy], [fx, fy + fh], [x, y + h]], side);
    rr(ctx, x, y, w, h, r == null ? 0.8 : r, face);
  }
  function bore(ctx, x, y, r, ring) {
    ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ring || 'rgba(190,190,185,0.42)'; ctx.lineWidth = 0.35; ctx.beginPath(); ctx.arc(x, y, r * 1.45, 0, Math.PI * 2); ctx.stroke();
  }
  function front(ctx, w, c, sd) {
    var bx = sd * 2.4, by = -2.1;
    ctx.save();
    if (w === 'pistol') {
      ctx.scale(1.75, 1.75);
      /* the grip going down into his hands, the trigger guard, then the slide end on */
      rr(ctx, -2, -2.8, 4, 4.4, 0.8, '#0e0f10');
      ctx.strokeStyle = '#1d1e20'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.arc(sd * -0.4, -1.6, 1.4, 0, Math.PI); ctx.stroke();
      box(ctx, -2.6, -7.4, 5.2, 4.7, bx, by, 0.72, '#1a1b1d', '#141516', '#2c2e31', 0.9);
      ctx.fillStyle = 'rgba(255,255,255,0.13)'; ctx.fillRect(-2.4, -7.3, 4.8, 0.45);
      ctx.fillStyle = '#3c3e41'; ctx.fillRect(-0.45 + bx * 0.35, -8.3 + by * 0.35, 0.9, 1);           /* the front sight */
      bore(ctx, 0, -5.2, 1.05);
    } else if (w === 'taser') {
      ctx.scale(1.7, 1.7);
      rr(ctx, -2, -2.4, 4, 4.2, 0.8, '#1a1a12');
      box(ctx, -3.5, -8, 7, 6, bx, by, 0.7, '#e3be22', '#a88a12', '#f2d454', 1.2);
      /* the cartridge on the front: black, two dart ports, the laser under them */
      rr(ctx, -2.9, -7.4, 5.8, 3.4, 0.6, '#111');
      ctx.fillStyle = '#e3be22'; ctx.fillRect(-2.3, -6.9, 1.7, 2.2); ctx.fillRect(0.6, -6.9, 1.7, 2.2);
      ctx.fillStyle = '#000'; ctx.fillRect(-1.9, -6.5, 0.9, 1.4); ctx.fillRect(1, -6.5, 0.9, 1.4);
      ctx.fillStyle = '#ff2a1a'; ctx.beginPath(); ctx.arc(0, -3, 0.7, 0, Math.PI * 2); ctx.fill();
    } else if (w === 'beanbag') {
      ctx.scale(1.6, 1.6);
      /* the orange forend round the magazine tube, the barrel over it */
      box(ctx, -3.6, -6.4, 7.2, 5, bx, by * 0.8, 0.6, '#e8631a', '#a8440f', '#f07a35', 1.4);
      ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(0, -2.4, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e1e1f'; ctx.beginPath(); ctx.arc(bx * 0.25, -9 + by * 0.25, 2.5, 0, Math.PI * 2); ctx.fill();
      bore(ctx, 0, -9, 1.9, 'rgba(120,120,120,0.6)');
    } else if (w === 'rifle') {
      ctx.scale(1.6, 1.6);
      /* the magazine under it, the receiver and the optic behind, the handguard, then the flash hider closest to you */
      rr(ctx, -1.5 + bx * 0.6, -1.5 + by * 0.6, 3, 9, 0.6, '#141514');
      box(ctx, -3.5, -8.4, 7, 6.6, bx, by, 0.66, '#1d1e1d', '#151615', '#2b2c2b', 1);
      rr(ctx, -1.7 + bx * 0.7, -13 + by * 0.7, 3.4, 3.8, 0.6, '#0f100f');
      ctx.fillStyle = 'rgba(255,60,40,0.75)'; ctx.beginPath(); ctx.arc(bx * 0.7, -11.1 + by * 0.7, 0.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#121312'; ctx.beginPath(); ctx.arc(0, -5.2, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#3d3f3d'; ctx.lineWidth = 0.5; for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 1.4, -5.2 + Math.sin(a) * 1.4); ctx.lineTo(Math.cos(a) * 2.4, -5.2 + Math.sin(a) * 2.4); ctx.stroke(); }
      bore(ctx, 0, -5.2, 0.95);
      if (c.light) { box(ctx, 3.4, -7.2, 2.8, 2.8, bx * 0.6, by * 0.6, 0.8, '#0e0e0e', '#0a0a0a', '#222', 0.8); ctx.fillStyle = '#fffbe8'; ctx.beginPath(); ctx.arc(4.8, -5.8, 1, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  }
  function side(ctx, w) {
    if (w === 'pistol') { rr(ctx, -1.2, -1, 2.4, 9, 0.6, '#171819'); rr(ctx, -1.4, -2.6, 2.8, 4, 0.6, '#0f0f10'); }
    else if (w === 'taser') { rr(ctx, -1.4, -1, 2.8, 8.4, 0.8, '#e2bd22'); ctx.fillStyle = '#111'; ctx.fillRect(-1.4, 6, 2.8, 1.6); }
    else if (w === 'beanbag') { rr(ctx, -1.2, -10, 2.4, 26, 0.6, '#1a1a1a'); rr(ctx, -1.8, 2, 3.6, 7, 0.8, '#e8631a'); rr(ctx, -1.8, -10, 3.6, 5, 0.8, '#e8631a'); }
    else if (w === 'rifle') { rr(ctx, -1.3, -12, 2.6, 30, 0.6, '#1c1d1c'); rr(ctx, -2.2, -3, 4.4, 9, 0.8, '#232423'); rr(ctx, -1.2, 2, 2.4, 6, 0.4, '#111'); }
  }
  function drawShield(ctx, g) {
    var s = shieldRect(g); if (!s) return;
    var w = s.x1 - s.x0, h = s.y1 - s.y0;
    ctx.save();
    rr(ctx, s.x0, s.y0, w, h, 3, '#0f1011');
    ctx.strokeStyle = '#3a3d3f'; ctx.lineWidth = 1.2; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(s.x0 + 0.6, s.y0 + 0.6, w - 1.2, h - 1.2, 3); else ctx.rect(s.x0 + 0.6, s.y0 + 0.6, w - 1.2, h - 1.2); ctx.stroke();
    /* the viewport: dark glass with a glint */
    rr(ctx, s.win.x0, s.win.y0, s.win.x1 - s.win.x0, s.win.y1 - s.win.y0, 1.2, 'rgba(40,60,66,0.75)');
    ctx.strokeStyle = 'rgba(200,230,240,0.35)'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(s.win.x0 + 2, s.win.y1 - 1.5); ctx.lineTo(s.win.x0 + 7, s.win.y0 + 1); ctx.stroke();
    ctx.fillStyle = '#ece6d2'; ctx.font = 'bold ' + (4.4 * S).toFixed(1) + 'px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('POLICE', s.cx, s.win.y1 + 7 * S);
    /* scuffs, and every round it's stopped */
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(s.x0 + 3, s.y0 + h * 0.6, w - 6, 0.8);
    var dn = g.cop.shield.dents || [];
    for (var i = 0; i < dn.length; i++) { var dx = s.cx + dn[i].x, dy = s.y0 + dn[i].y; ctx.fillStyle = 'rgba(190,190,180,0.55)'; ctx.beginPath(); ctx.arc(dx, dy, 1.4, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.beginPath(); ctx.arc(dx, dy, 0.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }

  /* ---------------- the light pass: muzzle flashes at you, the lights on the rifles, puffs off a vest */
  C.drawLit = function (ctx) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < C.list.length; i++) {
      var g = C.list[i], c = g.cop; if (g.cleared || !g.alive && c.flashT <= 0) continue;
      var P = C.muzzle(g); if (!P) continue;
      var standing = g.br && g.br.mode === 'stand';
      if (c.flashT > 0) {
        /* a muzzle flash seen from in front: a star, bigger than you'd think */
        c.flashT--;
        var big = c.held === 'rifle' || c.held === 'beanbag' ? 1.25 : 1, rot = Math.random() * 6;
        ctx.save(); ctx.translate(P.x, P.y); ctx.rotate(rot);
        var fg = ctx.createRadialGradient(0, 0, 0, 0, 0, 16 * big); fg.addColorStop(0, 'rgba(255,250,220,1)'); fg.addColorStop(0.25, 'rgba(255,200,110,0.85)'); fg.addColorStop(1, 'rgba(255,120,40,0)');
        ctx.fillStyle = fg; ctx.beginPath();
        for (var k = 0; k < 10; k++) { var a = k / 10 * Math.PI * 2, rr2 = (k % 2 ? 4 : 15 + Math.random() * 6) * big; ctx.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
        ctx.closePath(); ctx.fill(); ctx.restore();
      }
      /* the rifle lights pointed at you: a glare you can't look straight at */
      if (c.light && standing && c.aimK > 0.6 && !c.dropped) {
        var lx = P.x + 7.7, ly = P.y - 1, k2 = (c.aimK - 0.6) / 0.4;
        var lg = ctx.createRadialGradient(lx, ly, 0, lx, ly, 26); lg.addColorStop(0, 'rgba(255,252,235,' + (0.9 * k2).toFixed(3) + ')'); lg.addColorStop(0.2, 'rgba(255,250,225,' + (0.35 * k2).toFixed(3) + ')'); lg.addColorStop(1, 'rgba(255,250,225,0)');
        ctx.fillStyle = lg; ctx.fillRect(lx - 26, ly - 26, 52, 52);
        ctx.fillStyle = 'rgba(255,250,230,' + (0.18 * k2).toFixed(3) + ')'; ctx.fillRect(lx - 40, ly - 0.4, 80, 0.8);
      }
      /* the taser's laser dot is a small red point on its front; the rifle's sight glows */
      if (c.held === 'taser' && c.aimK > 0.7 && standing && !c.dropped) { ctx.fillStyle = 'rgba(255,40,30,0.7)'; ctx.beginPath(); ctx.arc(P.x, P.y + 4.9, 1.6, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalCompositeOperation = 'source-over';
    for (i = C.fx.length - 1; i >= 0; i--) {
      var f = C.fx[i]; f.t++; f.x += f.vx; f.y += f.vy; f.vy += f.g || 0;
      var a2 = 1 - f.t / f.life; if (a2 <= 0) { C.fx.splice(i, 1); continue; }
      ctx.fillStyle = 'rgba(' + f.col + ',' + (a2 * (f.a || 0.6)).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * (f.grow ? 1 + f.t / f.life : 1), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };
  function puff(x, y, col, n, spd, r, life) { for (var i = 0; i < n; i++) C.fx.push({ x: x, y: y, vx: rnd(-spd, spd), vy: rnd(-spd, spd * 0.4), r: rnd(r * 0.6, r * 1.3), t: 0, life: life || rnd(14, 30), col: col, grow: true, a: 0.5 }); if (C.fx.length > 200) C.fx.splice(0, C.fx.length - 200); }
  C.puff = puff;

  /* ---------------- your rounds against their kit */
  /* the shield in the way (and the dark of an open doorway, where a round just goes) */
  C.block = function (x, y, dir, L, kind) {
    for (var i = 0; i < C.list.length; i++) {
      var g = C.list[i], c = g.cop; if (g.cleared || !c.shield || c.shield.state !== 'held') continue;
      var s = shieldRect(g); if (!s || x < s.x0 || x > s.x1 || y < s.y0 || y > s.y1) continue;
      var win = x > s.win.x0 && x < s.win.x1 && y > s.win.y0 && y < s.win.y1;
      /* the window is the weak spot: a rifle round goes through it now and then */
      if (win && kind === 'rifle' && Math.random() < 0.3) { c.shield.cracked = (c.shield.cracked || 0) + 1; return false; }
      room.sparkAt(x, y, 9); if (TR.sfx) TR.sfx.ricochet(x, true);
      (c.shield.dents = c.shield.dents || []).push({ x: x - s.cx, y: y - s.y0 }); if (c.shield.dents.length > 40) c.shield.dents.shift();
      /* a hit on the shield shoves him back a little */
      var ch = g.parts.chest; if (ch.attached) B.setVelocity(ch.body, { x: ch.body.velocity.x + dir.x * (L.dv || 3) * 0.12, y: ch.body.velocity.y });
      c.shield.hits = (c.shield.hits || 0) + 1;
      if (TR.raid && TR.raid.copHit) TR.raid.copHit(g, 'shield');
      return true;
    }
    if (TR.raid && TR.raid.holeAt && TR.raid.holeAt(x, y) && !(TR.tools && TR.tools.partAt(x, y))) return true;
    return false;
  };
  /* the vest, the plate, the helmet, the visor: what they stop, what gets through, what it costs him anyway */
  C.armor = function (g, p, l, L, kind, x, y, dir) {
    var K = g.cop.K, k = p.kind, E = L.energy || 500, out = null;
    var trunk = k === 'chest' || k === 'abdomen', r = (p.def.r || 10) * S;
    if (trunk && K.vest === 'soft') {
      /* a soft vest catches handgun rounds and shot; a rifle round goes through it with most of its energy */
      if (kind === 'rifle') out = { L: soften(L, 0.3) };
      else if (L.energy >= 2000) out = { L: soften(L, 0.65) };
      else out = { stop: true, push: 0.8, bruise: E / 900 };
    } else if (trunk && (K.vest === 'plate' || K.vest === 'heavy')) {
      if (kind === 'rifle' && Math.random() < (K.vest === 'heavy' ? 0.06 : 0.16)) out = { L: soften(L, 0.45) };
      else out = { stop: true, push: 0.6, bruise: E / 1400, plate: true };
    } else if (k === 'head' && (K.head === 'helmet' || K.head === 'visor')) {
      var high = l.y < -r * 0.3, face = !high && Math.abs(l.x) < r * 0.85 && l.y < r * 0.45;
      if (high) out = kind === 'rifle' && Math.random() < 0.45 ? { L: soften(L, 0.5) } : { stop: true, push: 0.7, bruise: E / 700, plate: true };
      else if (face && K.head === 'visor') out = kind === 'rifle' && Math.random() < 0.5 ? { L: soften(L, 0.4) } : { stop: true, push: 0.5, bruise: E / 1000, plate: true, visor: true };
    } else if (k === 'head' && K.head === 'cap' && l.y < -r * 0.75) {
      /* the cap: it goes flying, he doesn't (much) */
      g.cop.capOff = true;
    }
    if (out && out.stop) {
      if (out.plate) { room.sparkAt(x, y, out.visor ? 4 : 8); if (TR.sfx) TR.sfx.ricochet(x, true); }
      else { puff(x, y, '40,48,70', 5, 0.5, 1.4, 20); if (TR.sfx) TR.sfx.play('fridge_light', { x: x, gain: 0.25, rate: 0.6 }); }
      /* behind the armour: a punch to the chest that knocks the wind out of him */
      if (g.dm) { g.dm.pain = (g.dm.pain || 0) + 18 + out.bruise * 22; g.dm.jolt = Math.min(1, (g.dm.jolt || 0) + 0.35); }
      if (g.br) g.br.flinchUntil = G.t + 0.35;
      G.emit('voice', g, 'hurt', 0.8);
      g.cop.armorHits = (g.cop.armorHits || 0) + 1;
      if (TR.raid && TR.raid.copHit) TR.raid.copHit(g, out.plate ? 'plate' : 'vest');
    }
    return out;
  };
  function soften(L, keep) { var o = {}; for (var k in L) o[k] = L[k]; o.energy = L.energy * keep; o.size = (L.size || 1) * (0.6 + keep * 0.4); o.dv = (L.dv || 3) * keep; o.src = L.src + ', through body armour'; return o; }

  /* ---------------- what falls: a gun from a hand that can't hold it, a shield from a man who's down */
  function drop(g, what) {
    var c = g.cop, at = handPos(g) || (g.parts.chest.attached ? g.parts.chest.body.position : g.parts.pelvis.body.position);
    if (!at) return;
    if (what === 'shield') {
      if (!c.shield || c.shield.state !== 'held') return;
      c.shield.state = 'dropped';
      var s = shieldRect(g) || { cx: at.x, y1: R.H - 4 };
      var b = M.Bodies.rectangle(clamp(s.cx, 30, R.W - 30), Math.min(R.H - 6, s.y1 - 4), 27 * S, 4.2, { density: 0.004, friction: 0.7, restitution: 0.05, frictionAir: 0.02, collisionFilter: G.filterGib(), label: 'shield', plugin: { name: { src: 'a ballistic shield', kind: 'shield', mat: 'metal' }, area: 'edge', item: 'shield' } });
      M.World.add(engine.world, b); C.items.push({ body: b, what: 'shield' });
      if (TR.sfx) TR.sfx.play('fridge_med', { x: at.x, gain: 0.4, rate: 0.9 });
      return;
    }
    if (!c.held || c.dropped) return;
    c.dropped = true; var w = c.held;
    var bw = w === 'rifle' || w === 'beanbag' ? 22 : 7.5, bh = w === 'rifle' || w === 'beanbag' ? 3.2 : 3;
    var gb = M.Bodies.rectangle(at.x, at.y, bw, bh, { density: 0.006, friction: 0.6, restitution: 0.25, frictionAir: 0.01, collisionFilter: G.filterGib(), label: 'gun', plugin: { item: w } });
    B.setVelocity(gb, { x: rnd(-1.2, 1.2), y: rnd(-2, -0.5) }); B.setAngularVelocity(gb, rnd(-0.3, 0.3));
    M.World.add(engine.world, gb); C.items.push({ body: gb, what: w });
    if (TR.sfx) TR.sfx.play('step_metal', { x: at.x, gain: 0.3, rate: 1.4 });
    if (C.items.length > 24) { var o = C.items.shift(); try { M.World.remove(engine.world, o.body); } catch (e) {} }
  }
  C.drop = drop;
  /* the hand can pick them up */
  var tx0 = TR.tools.extraBodies;
  TR.tools.extraBodies = function () { var a = tx0 ? tx0() : []; for (var i = 0; i < C.items.length; i++) a.push(C.items[i].body); return a; };
  C.drawItems = function (ctx) {
    for (var i = 0; i < C.items.length; i++) {
      var it = C.items[i], b = it.body; ctx.save(); ctx.translate(b.position.x, b.position.y); ctx.rotate(b.angle);
      if (it.what === 'shield') { rr(ctx, -13.5 * S, -2.1, 27 * S, 4.2, 1.2, '#101112'); ctx.fillStyle = '#3a3d3f'; ctx.fillRect(-13.5 * S, -2.1, 27 * S, 0.8); }
      else { ctx.rotate(-Math.PI / 2); side(ctx, it.what); }
      ctx.restore();
    }
  };

  /* ---------------- talking: the words on screen, the syllables out loud */
  C.say = function (g, text, o) {
    o = o || {};
    var c = g && g.cop; if (!c || !g.alive || g.cleared || (g.dm && g.dm.cons < 0.35)) return false;
    var hd = g.parts.head; if (hd.gone || !hd.attached) return false;
    if (G.t < c.talkUntil && !o.force) return false;
    var d = Y.babble(Y.room(hd.body.position.x), text, { pitch: c.pitch, shout: o.shout !== false, gain: o.gain || 0.3 });
    c.talkUntil = G.t + Math.max(0.9, (d || text.length * 0.06) + 0.25);
    TR.subs.say(c.tag, text, { shout: o.shout !== false });
    g.mouth = 1; g.talkEnd = G.t + (d || text.length * 0.06); c.lastLine = text;
    return true;
  };
  /* one of them says it: whoever's up and not already talking */
  C.someone = function (text, o) {
    var up = C.up().filter(function (g) { return G.t >= g.cop.talkUntil; });
    if (!up.length) up = C.alive();
    if (!up.length) return null;
    var g = o && o.prefer ? up.find(o.prefer) || pick(up) : pick(up);
    return C.say(g, typeof text === 'function' ? text(g) : text, o) ? g : null;
  };

  /* ---------------- thinking: every frame, for each of them */
  C.update = function (dt) {
    for (var i = 0; i < C.list.length; i++) { var g = C.list[i]; if (g.cleared) continue; try { think(g, dt); } catch (e) { G.err('cop', e); } }
    for (i = C.list.length - 1; i >= 0; i--) if (C.list[i].cleared) C.list.splice(i, 1);
  };
  function think(g, dt) {
    var c = g.cop, t = G.t, br = g.br; if (!br || !br.s) return;
    if (!g.alive) { if (c.state !== 'dead') { c.state = 'dead'; drop(g); drop(g, 'shield'); } c.aimK = 0; return; }
    var cap = br.s.cap, cons = g.dm ? g.dm.cons : 1, mode = br.mode;
    /* a hand that can't hold it lets it go; no hands, nothing */
    var hr = g.parts.handR, hl = g.parts.handL, haveR = hr.attached && !hr.gone, haveL = hl.attached && !hl.gone;
    var arm = Math.max(haveR ? cap.armR : 0, haveL ? cap.armL : 0);
    if (!c.dropped && c.held && (arm < 0.22 || (!haveR && !haveL))) drop(g);
    if (c.shield && c.shield.state === 'held' && (!haveL || cap.armL < 0.25)) drop(g, 'shield');
    var standing = mode === 'stand' && cons > 0.45;
    if (!standing) {
      c.aimK = Math.max(0, c.aimK - dt * 3); c.aimedT = 0; c.downT = (c.downT || 0) + dt;
      if (c.state !== 'down') { c.state = 'down'; if (TR.raid && TR.raid.copDown) TR.raid.copDown(g); }
      if (c.shield && c.shield.state === 'held' && c.downT > 0.6) drop(g, 'shield');
      return;
    }
    if (c.state === 'down') { c.state = 'post'; c.downT = 0; }
    /* walking to his spot, and holding it. the brain's own walking drifts a man off one way with his arms up in front
       of him until he walks into a wall, so it isn't used: his body is pushed toward a walking speed (a brisk walk when
       his spot is far, slowing as he gets there, nothing once he's on it) and his balance takes the steps. a round, a
       shove, a kick still knock him off it */
    var com = br.s.com, e = com.x - c.post;
    br.walkTo = null;
    if (Math.abs(e) < 8 * S && c.state === 'enter') c.state = 'post';
    drive(g, e, com.vx, dt);
    /* weapon up */
    var roe = TR.raid ? TR.raid.roe : 2, armed = c.held && !c.dropped;
    var want = armed && (roe >= 1 || c.state === 'post' || t - c.born > 1.4);
    c.aimK += ((want ? 1 : 0) - c.aimK) * Math.min(1, dt * (want ? 2.6 : 2));
    if (want && c.aimK > 0.82) c.aimedT += dt; else c.aimedT = 0;
    /* orders while they're giving orders */
    c.orderT -= dt;
    if (c.orderT <= 0 && TR.raid && TR.raid.order) { c.orderT = rnd(2.2, 3.8); TR.raid.order(g); }
    if (!armed) return;
    var W = WEAP[c.held];
    if (c.reload > 0) { c.reload -= dt; if (c.reload <= 0) { c.mag = W.mag; if (c.held === 'taser' && !(c.cart > 0)) { c.held = c.side || 'pistol'; c.mag = WEAP[c.held].mag; c.laser = false; } } return; }
    var you = TR.raid && TR.raid.you; if (!you || you.down || you.cuffed) return;
    if (c.aimedT < c.react || t < c.nextShot) return;
    if ((W.lessLethal && roe < 1) || (!W.lessLethal && roe < 2)) return;
    fire(g, W);
  }
  function drive(g, e, vx, dt) {
    var n = Math.min(4, dt * 60), vt = clamp(-e * 0.03, -0.9, 0.9), a = clamp((vt - vx) * 0.2, -0.06, 0.06) * n;
    if (Math.abs(a) < 1e-4) return;
    for (var i = 0; i < g.list.length; i++) { var p = g.list[i]; if (!p.attached || p.gone || p.removed) continue; var v = p.body.velocity; B.setVelocity(p.body, { x: v.x + a, y: v.y }); }
  }
  /* ---------------- firing: at you */
  function fire(g, W) {
    var c = g.cop, t = G.t, P = C.muzzle(g); if (!P) return;
    if (c.burst <= 0) c.burst = Math.round(rnd(W.burst[0], W.burst[1]));
    c.burst--; c.mag--; c.shots++;
    c.nextShot = t + (c.burst > 0 ? W.gap * rnd(0.85, 1.15) : rnd(W.pause[0], W.pause[1]));
    if (c.mag <= 0) { c.reload = W.reload; c.burst = 0; if (c.held !== 'taser' && Math.random() < 0.6) C.say(g, pick(['Reloading!', 'Changing mags!', 'Cover me, I\'m out!']), { force: true }); }
    if (c.held === 'taser') {
      /* two cartridges: a miss gets a second try, then it's the pistol */
      c.cart = (c.cart == null ? 2 : c.cart) - 1;
      Y.noise(Y.room(P.x), Y.now() + 0.01, 0.05, 'highpass', 3000, 4000, 0.8, 0.5);
      if (TR.raid && TR.raid.taserShot) TR.raid.taserShot(g, P);
      c.reload = 1.4;
      return;
    }
    if (TR.sfx && TR.sfx.gunRaw) TR.sfx.gunRaw(W.snd, P.x);
    room.flash(P.x, P.y, c.held === 'rifle' ? 0.9 : 1.1, '255,205,150', 170);
    c.flashT = 2;
    puff(P.x, P.y - 2, '120,118,112', 2, 0.25, 2.2, 40);
    if (TR.cam) TR.cam.kick(c.held === 'rifle' ? 1.1 : 1.4);
    /* the odds he hits you: the gun, the man, how long he's had you in his sights, how much he hurts, how good his arm is */
    var cap = g.br.s.cap, pain = g.dm ? g.dm.pain || 0 : 0;
    var p = W.base * c.acc * clamp(1 - pain / 260, 0.5, 1) * clamp(0.4 + 0.6 * Math.max(cap.armR, cap.armL), 0.4, 1) * (c.aimedT > 2 ? 1.12 : 1) * (c.shield && c.shield.state === 'held' ? 0.85 : 1);
    if (TR.raid && TR.raid.you && TR.raid.you.stunT > 0) p += 0.12;
    p = clamp(p, 0.08, 0.86);
    if (Math.random() < p) { if (TR.raid) TR.raid.hitYou(g, W); }
    else Y.whizz(P.x + rnd(-80, 80));
  }
  C.fire = fire;

  /* ---------------- everybody out: the room's reset */
  C.clear = function () {
    for (var i = 0; i < C.items.length; i++) { try { M.World.remove(engine.world, C.items[i].body); } catch (e) {} }
    C.items.length = 0; C.list.length = 0; C.fx.length = 0; used = {};
  };
})();
