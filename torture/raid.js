/* ============================================================
   TORTURE ROOM: the raid.
   when the heat tops out, the police come, and how many and how
   depends on what you did: one man with a pistol gets two patrol
   officers at the door; a room full of bodies gets SWAT, a
   flashbang and a ram; a massacre gets the wall blown in. they
   give you a few seconds to put your hands up. after that the
   tasers and the beanbags, and if you hurt one of them, or fire,
   or start the chainsaw, everything they have.

   you can fight. they're bodies like any other, and every one you
   drop is another charge and a bigger response next: kill the
   patrol pair and SWAT comes through the door. you can't win. they
   keep coming until you're down, and then there's a white flash.

   you: what they hit, where, with what, who. a round is a red jolt
   and blood on the lens; a taser is your hands locking up; a
   flashbang is white and a ring in your ears. every one of them
   goes on the record the detectives get.

   also here: the record itself. every subject this session, how
   he died or that he didn't, what with; every officer hurt or
   killed; the shots, the screams, the loudest moments. after the
   arrest it goes into the rap sheet in your browser, which only
   ever gets longer.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, M = Matter, B = M.Body, R = window.TR_ROOM, room = TR.room, Y = TR.syn, C = TR.cops, HT = TR.heat, BODY = G.body;
  var clamp = G.clamp, rnd = G.rnd, S = G.S, pick = G.pick;
  var W = R.W, BACK = R.H - R.seam, DOOR = room.door;
  var dried = document.getElementById('driedBloodCanvas'), dctx = dried.getContext('2d');
  var R0 = TR.raid = { on: false, tier: 0, wave: 0, roe: 0, door: { open: 0, target: 0, shake: 0, dents: [], burst: false }, hole: null, smoke: [], debris: [], ins: [], timers: [], waves: [], said: {} };

  /* ---------------- the record: this session, since the last time they took you in */
  var REC = TR.crime = null;
  function newRecord() { REC = TR.crime = { since: Date.now(), t0: G.t, victims: [], copsHurt: {}, copsKilled: [], shotsAtCops: 0, assaults: 0, fled: false, photos: [] }; SNAPQ.length = 0; }
  var SNAPQ = [];
  newRecord();
  var TOOLWORD = { bullet: 'gunshots', pellet: 'shotgun pellets', knife: 'a knife', stab: 'a knife', razor: 'a razor', scalpel: 'a scalpel', chainsaw: 'the chainsaw', spike: 'spikes', nail: 'the nail gun', staple: 'the staple gun', hand: 'bare hands', crush: 'crushing', blast: 'a blast', abrasion: 'dragging', eye: 'his eyes', lamp: 'the light fixture', gun: 'a dropped gun', shield: 'a police shield' };
  function toolsOf(g) {
    var seen = {}, out = [];
    if (g.rec && g.rec.events) for (var i = 0; i < g.rec.events.length; i++) { var ev = g.rec.events[i], w = TOOLWORD[ev.srcKind]; if (!w && (ev.srcKind === 'wall' || ev.srcKind === 'ceiling') && ev.E > 300) w = 'being thrown into the walls'; if (w && !seen[w]) { seen[w] = 1; out.push(w); } }
    /* tied up with the ropes or the chains at any point (a sprain from the hanging is the ropes, not its own tool) */
    if (g.__tied) out.push(g.__tied === 'chain' ? 'chains' : 'ropes');
    return out;
  }
  function victimOf(g, alive) {
    var hd = g.parts.head, gone = 0, k;
    for (k in g.parts) if (g.parts[k].gone || !g.parts[k].attached) gone++;
    var tools = toolsOf(g), iss = G.dmg && G.dmg.iss ? G.dmg.iss(g) : 0;
    var v = { name: g.name, n: g.n || TR.n, dead: !alive, hurt: tools.length > 0 || iss >= 4, cause: g.dusty ? null : g.cause || null, code: g.codeOfDeath || null, dusty: !!g.dusty, tools: tools, iss: iss, t: +(G.t - REC.t0).toFixed(1), headGone: !!(hd && (hd.gone || !hd.attached)), partsOff: gone, hat: !!(g.look && g.look.hat), events: g.rec && g.rec.events ? g.rec.events.length : 0 };
    /* the man himself, kept out of what gets saved: if he's still in the room at the booking, what happened to him
       after he died goes on the record too */
    Object.defineProperty(v, '_g', { value: g, enumerable: false });
    return v;
  }
  function freshVictims() {
    return REC.victims.map(function (v) { var g = v._g; if (!g || g.cleared) return v; var n = victimOf(g, !v.dead); n.t = v.t; n.cause = v.cause || n.cause; n.here = true; return n; });
  }
  G.on('death', function (g) {
    if (!g || g.cop) return;
    shoot(g, 'death');
    if (g.__rec) return; g.__rec = true;
    REC.victims.push(victimOf(g, false));
  });
  /* ---------------- the crime scene photographs: each body a moment after it stopped, the room as they found it.
     taken off the screen's own picture of the room (without what's only on your screen), with a flash, an evidence
     marker in the corner, and a polaroid's colour */
  function shoot(g, kind) { if (!g || g.__shot || !TR.snap) return; g.__shot = true; SNAPQ.push({ g: g, kind: kind, at: performance.now() + (kind === 'officer' ? 1100 : 900) }); }
  function bodyRect(g) {
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0;
    for (var i = 0; i < g.list.length; i++) { var p = g.list[i]; if (p.removed) continue; var b = p.body.bounds; if (!isFinite(b.min.x)) continue; x0 = Math.min(x0, b.min.x); y0 = Math.min(y0, b.min.y); x1 = Math.max(x1, b.max.x); y1 = Math.max(y1, b.max.y); n++; }
    if (!n) return null;
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sz = clamp(Math.max(x1 - x0, y1 - y0) * 1.3, 120, 300);
    return { x: clamp(cx - sz / 2, room.VX0, room.VX0 + room.VW - sz), y: clamp(cy - sz / 2, room.VY0, room.VY0 + room.VH - sz), w: sz, h: sz };
  }
  function film(num) {
    return function (x, w, h) {
      /* the flash: bright in the middle, falling off to the corners; the stock's warm cast */
      var g = x.createRadialGradient(w * 0.5, h * 0.45, w * 0.08, w * 0.5, h * 0.5, w * 0.78);
      g.addColorStop(0, 'rgba(255,248,225,0.2)'); g.addColorStop(0.55, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'multiply'; x.fillStyle = 'rgb(255,236,205)'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
      /* a yellow evidence tent with its number */
      var tx = w * 0.08, ty = h * 0.84, s = w / 300;
      x.fillStyle = 'rgba(0,0,0,0.35)'; x.beginPath(); x.ellipse(tx + 15 * s, ty + 15 * s, 18 * s, 4 * s, 0, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#e8b81e'; x.beginPath(); x.moveTo(tx, ty + 14 * s); x.lineTo(tx + 8 * s, ty - 8 * s); x.lineTo(tx + 26 * s, ty - 8 * s); x.lineTo(tx + 32 * s, ty + 14 * s); x.closePath(); x.fill();
      x.fillStyle = '#b88a0c'; x.beginPath(); x.moveTo(tx + 26 * s, ty - 8 * s); x.lineTo(tx + 32 * s, ty + 14 * s); x.lineTo(tx + 36 * s, ty + 10 * s); x.lineTo(tx + 29 * s, ty - 8 * s); x.closePath(); x.fill();
      x.fillStyle = '#111'; x.font = 'bold ' + Math.round(15 * s) + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(num), tx + 17 * s, ty + 4 * s);
    };
  }
  TR.afterDraw = function () {
    if (!SNAPQ.length) return;
    var now = performance.now(), q = SNAPQ[0]; if (now < q.at) return;
    SNAPQ.shift();
    var g = q.g, r = q.rect || (g && !g.cleared ? bodyRect(g) : null); if (!r) return;
    var n = REC.photos.length + 1, url = TR.snap(r, 360, 360, 0.8, film(n));
    if (!url) return;
    REC.photos.push({ n: n, kind: q.kind, g: g, url: url, at: Date.now(), t: G.t, name: q.name || (g && g.cop ? g.cop.rank + ' ' + g.cop.first + ' ' + g.cop.last : g ? g.name : 'the room') });
    if (REC.photos.length > 24) REC.photos.splice(1, 1);
  };
  /* the reset (game.js asks here first): not with them in the room. and the man on the hooks goes on the record,
     dead or alive, before he's gone */
  R0.blockReset = function () { if (R0.on) { if (TR.ui) TR.ui.toast('not with the police in the room'); return true; } return false; };
  R0.noteSubject = function (all) {
    var g = TR.subject;
    if (g && !g.cleared && !g.__rec && !g.cop && g.dm && (all || !g.alive || g.dusty || (G.dmg && G.dmg.iss && G.dmg.iss(g) > 0))) { g.__rec = true; REC.victims.push(victimOf(g, g.alive && !g.dusty)); }
  };
  /* a hurt officer is your doing when it came from one of your tools, or from the wall you threw him at; a chunk of
     the wall his own team blew in, or tripping over the body, isn't assault */
  var YOURS = { bullet: 1, pellet: 1, stab: 1, knife: 1, razor: 1, scalpel: 1, chainsaw: 1, spike: 1, nail: 1, staple: 1, hand: 1, blast: 1, sever: 1, joint: 1, crush: 1, abrasion: 1, eye: 1, lamp: 1, gun: 1, shield: 1 };
  function byYou(g, h, ev) {
    if (!h) return false;
    var k = (ev && ev.srcKind) || h.srcKind;
    if (YOURS[k]) return true;
    var m = g.br && g.br.mode;
    return (k === 'floor' || k === 'wall' || k === 'ceiling') && (m === 'held' || m === 'air');
  }
  G.on('hurt', function (g, p, h, reg, inj, ev) {
    if (!g || !R0.on || !byYou(g, h, ev)) return;
    /* still at him, with them in the room */
    if (!g.cop) {
      if (g === TR.subject && C.alive().length && inj && inj.some(function (q) { return (q.sev || 0) >= 1; })) R0.escalate('victim');
      return;
    }
    var c = g.cop, sev = 0; if (inj) for (var i = 0; i < inj.length; i++) sev = Math.max(sev, inj[i].sev || 0);
    if (sev >= 1 || (h && h.E > 200)) {
      if (!REC.copsHurt[c.tag]) { REC.copsHurt[c.tag] = { name: c.rank + ' ' + c.first + ' ' + c.last, kind: c.kind }; REC.assaults++; }
      c.hurt += sev;
      R0.escalate('hurt', g);
    }
  });
  G.on('death', function (g) {
    if (!g || !g.cop) return;
    shoot(g, 'officer');
    var c = g.cop; REC.copsKilled.push({ name: c.rank + ' ' + c.first + ' ' + c.last, kind: c.kind, cause: g.cause || null, wave: R0.wave });
    R0.killedThisRaid = (R0.killedThisRaid || 0) + 1;
    R0.escalate('killed', g);
    later(0.7, function () {
      if (C.someone(function () { return pick(['Officer down! Officer down!', 'Man down! We\'ve got a man down!', 'He killed ' + c.first + '! He killed ' + c.first + '!']); }, { force: true })) return;
      /* nobody left in there to say it: the radio does */
      if (G.t - (R0.downCallT || -9) > 4) { R0.downCallT = G.t; radio(pick(['Shots fired! Officer down at Marlow and Fifth!', 'We lost contact with the entry team. Officers down!'])); }
    });
  });
  /* the rap sheet: every arrest, kept in this browser, never shortened */
  var RKEY = 'ffs_torture_rapsheet';
  function rap() { try { var r = JSON.parse(localStorage.getItem(RKEY) || 'null'); if (r && r.arrests) return r; } catch (e) {} return { v: 1, arrests: [], escapes: 0, walks: 0, wanted: null }; }
  function saveRap(r) { try { localStorage.setItem(RKEY, JSON.stringify(r)); } catch (e) {} }
  R0.rap = rap;

  /* ---------------- you */
  var YOU = R0.you = null;
  function newYou() {
    YOU = R0.you = { hp: 100, stunT: 0, down: false, cuffed: false, surrendered: false, tased: 0, hits: [], red: 0, white: 0, crackle: 0, drops: [], heartT: 0, how: null, glare: 0, lastHitT: -9 };
  }
  newYou();
  TR.stunned = function () { return R0.on && (YOU.stunT > 0 || YOU.down || YOU.cuffed); };
  var WHERE = [['the chest', 18, 1], ['the stomach', 12, 1.05], ['the left shoulder', 9, 0.85], ['the right shoulder', 9, 0.85], ['the left arm', 9, 0.7], ['the right arm', 9, 0.7], ['the left thigh', 9, 0.8], ['the right thigh', 9, 0.8], ['the left hand', 3, 0.5], ['the right hand', 3, 0.5], ['the side of the head', 3, 1.5], ['the hip', 6, 0.9], ['the ribs', 7, 0.95]];
  var BEAN = [['the ribs', 4], ['the thigh', 3], ['the stomach', 3], ['the forearm', 2], ['the shoulder', 2]];
  function pickW(list) { var tot = 0, i; for (i = 0; i < list.length; i++) tot += list[i][1]; var r = Math.random() * tot; for (i = 0; i < list.length; i++) { r -= list[i][1]; if (r <= 0) return list[i]; } return list[0]; }
  R0.hitYou = function (g, W) {
    if (!R0.on || YOU.down) return;
    /* a round right on the heels of the last one: more often than not it goes past (they're shooting at a man who's
       just been hit and is moving) */
    if (G.t - YOU.lastHitT < 0.28 && Math.random() < 0.55) { Y.whizz(rnd(60, R.W - 60)); return; }
    YOU.lastHitT = G.t;
    var c = g.cop, wh = W.lessLethal ? pickW(BEAN) : pickW(WHERE), dmg = rnd(W.dmg[0], W.dmg[1]) * (wh[2] || 1);
    YOU.hp -= dmg;
    YOU.hits.push({ what: W.what, where: wh[0], by: c.rank + ' ' + c.first + ' ' + c.last, weapon: W.name, t: +(G.t - R0.t0).toFixed(1), lessLethal: !!W.lessLethal });
    YOU.red = Math.min(1, YOU.red + (W.lessLethal ? 0.45 : 0.75));
    if (TR.cam) TR.cam.kick(W.lessLethal ? 4 : 6);
    lensBlood(W.lessLethal ? 1 : 3);
    Y.heart(0.8);
    if (W.stun) stun(W.stun);
    if (Math.random() < 0.35) later(0.25, function () { if (G.t >= (R0.talkUntil || 0)) sayOrder(g, ['Hit! He\'s hit!', 'Got him!', 'He\'s hit! Keep on him!', 'Hit!']); });
    if (YOU.hp <= 0) goDown(W.lessLethal ? 'beanbagged' : 'shot');
    hudYou();
  };
  /* the taser: two darts and five seconds of nothing working */
  R0.taserShot = function (g, P) {
    var c = g.cop;
    C.say(g, 'Taser! Taser! Taser!', { force: true });
    var hitP = 0.72 * c.acc * (YOU.stunT > 0 ? 1.1 : 1);
    R0.wires = { g: g, t: 0, hit: Math.random() < hitP, P: { x: P.x, y: P.y } };
    if (!R0.wires.hit) { later(0.5, function () { C.say(g, pick(['Missed! Missed!', 'One dart missed!', 'No contact!']), { force: true }); }); return; }
    YOU.tased++;
    YOU.hits.push({ what: 'taser darts', where: pick(['the chest', 'the stomach', 'the back of the shoulder', 'the thigh']), by: c.rank + ' ' + c.first + ' ' + c.last, weapon: 'a taser', t: +(G.t - R0.t0).toFixed(1), lessLethal: true });
    YOU.hp -= rnd(9, 12);
    YOU.crackle = 3.2; stun(3.2);
    if (TR.sfx) { TR.sfx.zap(1); later(0.6, function () { TR.sfx.zap(0.8); }); later(1.4, function () { TR.sfx.zap(0.7); }); later(2.2, function () { TR.sfx.zap(0.6); }); }
    if (YOU.hp < 72 || YOU.tased >= 2 || R0.tier <= 1 && C.fighting().length > 1) later(1.6, function () { goDown('tased'); });
    hudYou();
  };
  function stun(s) { YOU.stunT = Math.max(YOU.stunT, s); if (TR.tools && TR.tools.letGo) TR.tools.letGo(); }
  function lensBlood(n) {
    for (var i = 0; i < n; i++) {
      /* a drop on the lens: a few overlapping blobs, a spray of specks round it, and maybe a run down from it */
      var blobs = [], specks = [], k = 3 + ((Math.random() * 4) | 0), j;
      for (j = 0; j < k; j++) blobs.push([rnd(-0.6, 0.6), rnd(-0.5, 0.5), rnd(0.45, 0.9)]);
      for (j = 0, k = 4 + ((Math.random() * 8) | 0); j < k; j++) { var a = rnd(0, 6.28), d = rnd(1.4, 3.6); specks.push([Math.cos(a) * d, Math.sin(a) * d, rnd(0.06, 0.17)]); }
      YOU.drops.push({ x: rnd(0.05, 0.95), y: rnd(0.05, 0.85), r: rnd(0.006, 0.02), run: 0, max: Math.random() < 0.6 ? rnd(0.02, 0.2) : 0, sp: rnd(0.004, 0.012), blobs: blobs, specks: specks, a: rnd(0.62, 0.86).toFixed(2), dk: Math.random() < 0.5 });
    }
    if (YOU.drops.length > 40) YOU.drops.splice(0, YOU.drops.length - 40);
  }
  function goDown(how) {
    if (YOU.down) return;
    YOU.down = true; YOU.how = how; YOU.hp = Math.max(0, YOU.hp);
    if (TR.tools && TR.tools.letGo) TR.tools.letGo();
    R0.tiltTo = how === 'surrendered' ? 0.05 : 0.22;
    later(0.4, function () { C.someone(pick(['Suspect down! Suspect down!', 'He\'s down! Cuff him!', 'Stay down! Stay down!', 'Got him! Hands behind your back!']), { force: true }); });
    later(1.9, function () { R0.arrest(how); });
    hudYou();
  }
  R0.surrender = function () {
    if (!R0.on || YOU.down || R0.arresting) return;
    YOU.surrendered = true;
    /* nobody in here yet: you walk out to them */
    if (!C.alive().length) { outside(pick(['Hands on your head! Walk out slowly!', 'Come out! Slowly! Hands where we can see them!', 'Keep coming! Down on the ground!'])); later(1.1, function () { Y.boots(6, 1); }); }
    else C.someone(R0.killedThisRaid ? 'Don\'t you move. Don\'t you even breathe.' : 'Don\'t move! Hands on your head! On your knees!', { force: true });
    if (R0.killedThisRaid && Math.random() < 0.8) later(1.2, function () { YOU.hits.push({ what: 'a knee in the back and a baton across the ribs', where: 'the ribs', by: 'more than one of them', weapon: 'a baton', t: +(G.t - R0.t0).toFixed(1), lessLethal: true, afterSurrender: true }); YOU.red = 0.5; if (TR.cam) TR.cam.kick(5); });
    goDown('surrendered');
  };

  /* ---------------- how bad it is: who they send */
  var TIERNAME = ['', 'PATROL', 'BACKUP', 'SWAT', 'HEAVY SWAT'];
  var WAVE = {
    1: [['patrol', 'pistol'], ['patrol', 'taser']],
    2: [['patrol', 'taser'], ['patrol', 'pistol'], ['sergeant', 'pistol'], ['patrol', 'beanbag'], ['patrol', 'pistol']],
    3: [['swat', 'shield'], ['swat', 'rifle'], ['swat', 'rifle'], ['swat', 'shield'], ['swat', 'rifle']],
    4: [['heavy', 'shield'], ['heavy', 'rifle'], ['heavy', 'rifle'], ['heavy', 'shield'], ['heavy', 'rifle'], ['heavy', 'rifle']]
  };
  var MAXIN = { 1: 2, 2: 5, 3: 5, 4: 6 };
  R0.severity = function () {
    var dead = 0, hurt = 0, dusty = 0, v;
    for (var i = 0; i < REC.victims.length; i++) { v = REC.victims[i]; if (v.dusty) dusty++; else if (v.dead) dead++; else if (v.hurt) hurt++; }
    var g = TR.subject; if (g && !g.cleared && !g.__rec && !g.cop && g.dm && G.dmg && G.dmg.iss && G.dmg.iss(g) > 0) { if (g.dusty) dusty++; else if (g.alive && (toolsOf(g).length || G.dmg.iss(g) >= 4)) hurt++; }
    var priors = rap().arrests.length;
    var sev = dead * 10 + hurt * 4 + dusty * 2 + Math.min(30, (HT.shots || 0) * 0.4) + Math.min(20, (HT.sawT || 0) * 0.4) + Math.min(24, priors * 6);
    return { sev: sev, dead: dead, hurt: hurt, dusty: dusty, priors: priors };
  };
  function tierOf(sev) { return sev < 16 ? 1 : sev < 42 ? 2 : sev < 90 ? 3 : 4; }

  /* ---------------- a small clock that stops when the room does */
  function later(s, fn) { R0.timers.push({ t: G.t + s, fn: fn }); }
  R0.later = later;
  function runTimers() {
    for (var i = 0; i < R0.timers.length; i++) { var q = R0.timers[i]; if (G.t >= q.t) { R0.timers.splice(i--, 1); try { q.fn(); } catch (e) { G.err('raid', e); } } }
  }

  /* ---------------- here they come */
  R0.active = function () { return R0.on; };
  R0.start = function (o) {
    if (R0.on) return;
    o = o || {};
    var sv = R0.severity(), tier = Math.max(o.minTier || 1, tierOf(sv.sev));
    /* you ran last time, and you'd killed some of them: they don't send a patrol car twice */
    var wanted = rap().wanted, cold = !!(wanted && wanted.copsKilled);
    if (cold) tier = Math.max(tier, 3);
    if (TR.forceTier) tier = TR.forceTier;
    /* the fridge door */ try { top.ACH.flag('raid'); if (tier >= 4) top.ACH.hit('wall_in'); } catch (e) {}
    R0.on = true; R0.resisted = false; R0.hot = false; R0.tier = tier; R0.startTier = tier; R0.wave = 0; R0.t0 = G.t; R0.from = o.from || 'heat'; R0.sev = sv; R0.killedThisRaid = 0; R0.arresting = false; R0.said = {}; R0.cold = cold;
    R0.roe = cold ? 2 : tier >= 3 ? 1 : 0;
    newYou(); HT.hold = true; HT.v = 100; HT.quietOutside();
    hudRaid();
    entry(tier, true);
    if (TR.ui) TR.ui.toast(tier >= 3 ? 'they sent SWAT' : 'police at the door');
  };
  /* the way in, by tier */
  function entry(tier, first) {
    R0.wave++; R0.waveT0 = G.t;
    var q = WAVE[tier].slice();
    R0.queue = q.map(function (w, i) { return { kind: w[0], held: w[1], n: i + 1 + (R0.wave - 1) * 6, from: 'door' }; });
    var d = R0.door;
    if (tier === 1) {
      Y.boots(8, 2.2);
      later(2.2, function () { if (TR.sfx) TR.sfx.knock(DOOR.x0 + 30); }); later(2.4, function () { outside('POLICE! OPEN THE DOOR!'); });
      later(4.6, function () { outside('Last warning! We\'re coming in!'); });
      later(6.2, function () { bang(0.6); }); later(7.1, function () { bang(0.8); }); later(7.9, function () { bang(1, true); });
      later(8.4, beginSpawns);
    } else if (tier === 2) {
      if (first) { Y.boots(12, 2); later(0.6, function () { outside('Police! Search warrant!'); }); }
      if (d.open < 0.5) { later(2.2, function () { bang(1.1); }); later(3.3, function () { bang(1.2); }); later(4.3, function () { bang(1.4, true); }); later(4.9, beginSpawns); }
      else { later(1.5, function () { radio('Backup on scene. Coming in.'); }); later(2.6, beginSpawns); }
    } else if (tier === 3) {
      if (first) { Y.boots(16, 1.6); later(0.4, function () { outside('Police! Search warrant!'); }); }
      if (d.open < 0.5) { later(1.8, function () { bang(1.5, true); }); later(2.2, flashbang); later(3.9, beginSpawns); }
      else { later(1.2, function () { outside('Flash out!'); }); later(1.5, flashbang); later(3.2, beginSpawns); }
    } else {
      /* the negotiator first, if it's the first wave: thirty seconds, and then the wall comes in */
      if (first) {
        var pri = R0.sev ? R0.sev.priors : 0;
        later(0.6, function () { horn('This is Lieutenant Mara Voss. I\'m with the county crisis team.'); });
        /* she has your file in her other hand, and she reads it to the whole street */
        var hl = !R0.cold && TR.rec ? TR.rec.hornLines(TR.rec.load()) : null;
        if (hl && hl.length) hl.forEach(function (t, i) { later(3.6 + i * 2.6, function () { horn(t); }); });
        else later(5.2, function () { horn(R0.cold ? 'You killed police officers. You ran. You don\'t get to run twice.' : pri ? 'We know who you are. ' + pri + (pri === 1 ? ' prior.' : ' priors.') + ' Nobody wants another one.' : 'We know what\'s in there. We know you\'re armed.'); });
        later(hl && hl.length > 2 ? 11.6 : 10, function () { horn('Come out with your hands up. You have ten seconds.'); if (TR.ui) TR.ui.toast('hands up: H'); });
        later(16.4, function () { radio('Charges set. Breaching in three. Two.'); });
        later(20, breach);
        later(20.7, function () { if (R0.door.open < 0.5) bang(1.6, true); });
        later(21.1, function () { R0.queue.forEach(function (w, i) { if (i % 2) w.from = 'hole'; }); beginSpawns(); });
      } else {
        if (!R0.hole) { later(1.5, breach); later(2.3, beginSpawns); R0.queue.forEach(function (w, i) { if (i % 2) w.from = 'hole'; }); }
        else { later(1, flashbang); later(2.6, beginSpawns); R0.queue.forEach(function (w, i) { if (i % 2) w.from = 'hole'; }); }
      }
    }
  }
  function outside(text) { TR.subs.say('OUTSIDE THE DOOR', text, { out: true, shout: true }); Y.babble(Y.bus('door'), text, { pitch: rnd(105, 135), shout: true, gain: 0.42 }); }
  function horn(text) { TR.subs.say('BULLHORN, OUTSIDE', text, { out: true }); Y.babble(Y.bus('horn'), text, { pitch: 182, shout: true, gain: 0.48 }); }
  function radio(text) { TR.subs.say('RADIO', text, { radio: true }); Y.radio(text, { gain: 0.7 }); }
  R0.radio = radio;
  /* something hitting the door from the other side: a shoulder, a ram. the last one takes it off its lock */
  function bang(k, last) {
    var d = R0.door; d.shake = Math.min(3, 1.2 * k + 0.6);
    var ac = Y.ctx(), b = Y.room(DOOR.x0 + 30);
    if (ac && b) { var t = ac.currentTime + 0.01; Y.noise(b, t, 0.22, 'lowpass', 600, 120, 0.7, 0.9 * k, 0.002); Y.tone(b, t, 0.35, 'sine', 70, 42, 0.5 * k, 0.002); Y.noise(b, t, 0.08, 'bandpass', 2400, 1200, 2, 0.25 * k, 0.002); }
    if (TR.cam) TR.cam.kick(1.5 + k * 2);
    d.dents.push({ x: rnd(DOOR.x0 + 12, DOOR.x1 - 12), y: rnd(DOOR.top + 50, BACK - 30), r: rnd(3, 7) * k });
    C.puff((DOOR.x0 + DOOR.x1) / 2 + rnd(-30, 30), DOOR.top + rnd(0, 8), '150,148,140', 6, 0.4, 2, 50);
    var sub = TR.subject; if (sub && sub.alive && sub.dm && sub.dm.cons > 0.4 && Math.random() < 0.6) G.emit('voice', sub, 'plead', 0.9);
    if (last) {
      d.target = 1; d.burst = true;
      room.sparkAt(DOOR.x1 - 10, DOOR.top + 70, 18);
      if (ac && b) { var t2 = ac.currentTime + 0.02; Y.noise(b, t2, 0.5, 'bandpass', 1800, 500, 1, 0.6, 0.002); if (TR.sfx) TR.sfx.play('fridge_heavy', { x: DOOR.x0, gain: 0.9, rate: 0.8 }); }
      if (TR.cam) TR.cam.kick(5);
    }
  }
  /* the flashbang: in through the door, a second and a half, then white */
  function flashbang() {
    var x = (DOOR.x0 + DOOR.x1) / 2, y = BACK - 6;
    var b = M.Bodies.rectangle(x, y, 3.2, 7.4, { density: 0.004, friction: 0.5, restitution: 0.3, frictionAir: 0.01, collisionFilter: G.filterGib(), label: 'flashbang' });
    B.setVelocity(b, { x: rnd(-4.2, -2.2), y: rnd(-3.2, -2.2) }); B.setAngularVelocity(b, rnd(-0.4, 0.4));
    M.World.add(engine.world, b); R0.debris.push({ body: b, what: 'flashbang' });
    if (TR.sfx) TR.sfx.play('step_metal', { x: x, gain: 0.35, rate: 1.6 });
    later(1.5, function () { var p = b.position; bangFlash(p.x, p.y); try { M.World.remove(engine.world, b); } catch (e) {} R0.debris = R0.debris.filter(function (q) { return q.body !== b; }); });
  }
  function bangFlash(x, y) {
    room.flash(x, y, 4, '255,255,250'); room.flash(x, y, 4, '255,255,250');
    var ac = Y.ctx(), out = Y.room(x);
    if (ac && out) { var t = ac.currentTime + 0.005; Y.noise(out, t, 0.6, 'lowpass', 3000, 200, 0.5, 1.4, 0.001); Y.tone(out, t, 0.5, 'sine', 90, 30, 0.9, 0.001); }
    Y.muffle(4.4, 240); Y.ring(4.2, 1.1);
    YOU.white = 1; stun(2.3);
    if (TR.cam) TR.cam.kick(9);
    if (Math.random() < 0.35) YOU.hits.push({ what: 'a flashbang going off', where: 'the ears (a burst eardrum)', by: 'the SWAT team', weapon: 'a flashbang', t: +(G.t - R0.t0).toFixed(1), lessLethal: true });
    /* a black scorch on the concrete where it went off */
    dctx.save(); var sg = dctx.createRadialGradient(x, R.H - 1, 0, x, R.H - 1, 16); sg.addColorStop(0, 'rgba(8,8,8,0.6)'); sg.addColorStop(1, 'rgba(8,8,8,0)'); dctx.fillStyle = sg; dctx.beginPath(); dctx.ellipse(x, R.H - 1, 18, 5, 0, 0, Math.PI * 2); dctx.fill(); dctx.restore();
    for (var i = 0; i < 6; i++) R0.smoke.push({ x: x + rnd(-10, 10), y: y - rnd(0, 10), vx: rnd(-0.25, 0.25), vy: rnd(-0.25, -0.05), r: rnd(10, 22), t: 0, life: rnd(500, 800), a: 0.4 });
    var sub = TR.subject; if (sub && sub.alive && sub.dm && sub.dm.cons > 0.3) { G.emit('voice', sub, 'scream', 1); if (sub.br) sub.br.flinchUntil = G.t + 1; }
  }
  /* the wall: a charge on the back wall, left of the hooks */
  function breach() {
    var hx = 104, hw = 76, top = BACK - 124;
    var pts = [], n = 22;
    for (var i = 0; i <= n; i++) { var a = Math.PI + i / n * Math.PI, rx = hw / 2 * rnd(0.86, 1.08), ry = 124 * rnd(0.9, 1.02); pts.push([hx + Math.cos(a) * rx, BACK + Math.sin(a) * ry * 1.0]); }
    pts[0][1] = BACK; pts[n][1] = BACK;
    R0.hole = { x: hx, w: hw, top: top, pts: pts, t: G.t, bars: [[hx - 22, top + 30, hx + 18, top + 22], [hx - 30, top + 70, hx + 30, top + 74], [hx - 10, top + 8, hx - 4, BACK - 4]] };
    room.flash(hx, BACK - 60, 5, '255,220,170'); room.flash(hx, BACK - 60, 3, '255,200,140');
    var ac = Y.ctx(), out = Y.room(hx);
    if (ac && out) { var t = ac.currentTime + 0.005; Y.noise(out, t, 1.2, 'lowpass', 2500, 80, 0.6, 1.6, 0.001); Y.tone(out, t, 0.9, 'sine', 60, 22, 1.1, 0.001); Y.noise(out, t + 0.05, 2.5, 'bandpass', 900, 300, 0.8, 0.4, 0.05); }
    Y.muffle(3, 400); Y.ring(2.6, 0.7);
    if (TR.cam) TR.cam.kick(14);
    YOU.white = Math.max(YOU.white, 0.55); stun(1.2);
    /* pieces of the wall, real ones: they bounce, they hit him */
    for (i = 0; i < 9; i++) {
      var r = rnd(3, 8), b = M.Bodies.polygon(hx + rnd(-26, 26), BACK - rnd(20, 100), 5, r, { density: 0.006, friction: 0.8, restitution: 0.15, frictionAir: 0.005, collisionFilter: { category: G.CAT.WORLD, mask: G.CAT.WORLD | G.CAT.GUY | G.CAT.LIMB, group: 0 }, label: 'concrete', plugin: { name: { src: 'a chunk of the wall', kind: 'concrete', mat: 'concrete' }, area: 'edge' } });
      B.setVelocity(b, { x: rnd(1.5, 7), y: rnd(-4, 1) }); B.setAngularVelocity(b, rnd(-0.3, 0.3));
      M.World.add(engine.world, b); R0.debris.push({ body: b, what: 'concrete', r: r });
    }
    for (i = 0; i < 26; i++) R0.smoke.push({ x: hx + rnd(-30, 30), y: BACK - rnd(10, 110), vx: rnd(0.05, 0.6), vy: rnd(-0.2, 0.05), r: rnd(14, 32), t: 0, life: rnd(700, 1400), a: 0.5 });
    for (i = 0; i < 40; i++) room.sparkAt(hx + rnd(-30, 30), BACK - rnd(0, 110), 1);
    var sub = TR.subject; if (sub && sub.alive && sub.dm && sub.dm.cons > 0.3) G.emit('voice', sub, 'scream', 1);
  }
  /* the end of it, when they've lost too many through that door: tear gas, and they wait outside */
  function gasRoom() {
    if (R0.gas) return;
    R0.gas = { t: 0, coughT: 0 };
    radio(pick(['That\'s enough of ours through that door. Gas it.', 'Nobody else goes in there. Gas the room.', 'Command: pull everybody back. Gas it and wait.']));
    if (TR.ui) TR.ui.toast('they\'re gassing the room');
    later(2.2, gasCan); later(2.9, gasCan); later(4.2, gasCan);
    hudRaid();
  }
  function gasCan() {
    var h = R0.hole, fromHole = h && Math.random() < 0.5, x = fromHole ? h.x : (DOOR.x0 + DOOR.x1) / 2, y = fromHole ? BACK - 40 : BACK - 8;
    var b = M.Bodies.rectangle(x, y, 3.6, 8.4, { density: 0.004, friction: 0.5, restitution: 0.3, frictionAir: 0.01, collisionFilter: G.filterGib(), label: 'gas' });
    B.setVelocity(b, { x: x > W / 2 ? rnd(-4.6, -2) : rnd(2, 4.6), y: rnd(-3.2, -1.6) }); B.setAngularVelocity(b, rnd(-0.4, 0.4));
    M.World.add(engine.world, b); R0.debris.push({ body: b, what: 'gas', t: 0 });
    if (TR.sfx) TR.sfx.play('step_metal', { x: x, gain: 0.35, rate: 1.4 });
    var ac = Y.ctx(), out = Y.room(x); if (ac && out) Y.noise(out, ac.currentTime + 0.05, 5, 'highpass', 2400, 1600, 0.6, 0.12, 0.2);
  }
  function gasTick(dt) {
    var gs = R0.gas; if (!gs) return;
    gs.t += dt;
    for (var i = 0; i < R0.debris.length; i++) {
      var d = R0.debris[i]; if (d.what !== 'gas') continue;
      d.t += dt; if (d.t > 9) continue;
      var p = d.body.position, n = Math.random() < 0.6 ? 1 : 2;
      for (var k = 0; k < n; k++) R0.smoke.push({ x: p.x + rnd(-2, 2), y: p.y - 2, vx: rnd(-0.9, 0.9), vy: rnd(-0.6, -0.05), r: rnd(12, 22), t: 0, life: rnd(500, 900), a: 0.27, gas: true });
    }
    if (R0.smoke.length > 280) R0.smoke.splice(0, R0.smoke.length - 280);
    /* in your eyes and your chest: the haze thickens, you cough, and then you're on the floor */
    YOU.gasK = clamp((gs.t - 3) / 7, 0, 1);
    if (YOU.gasK > 0.25 && !YOU.down) { gs.coughT -= dt; if (gs.coughT <= 0) { gs.coughT = rnd(0.5, 1.2) * (1.4 - YOU.gasK); cough(); } }
    if (YOU.gasK >= 1 && !YOU.down) { YOU.hits.push({ what: 'CS gas', where: 'the eyes and the lungs', by: 'the tactical team', weapon: 'tear gas', t: +(G.t - R0.t0).toFixed(1), lessLethal: true }); goDown('gassed'); later(1, function () { C.someone('Go! Masks on! Go!', { force: true }) || outside('Masks on! Go, go!'); }); }
  }
  function cough() {
    var ac = Y.ctx(), a = window.TR_AUDIO; if (!ac || !a) return;
    var t = ac.currentTime + 0.01, n = 1 + ((Math.random() * 3) | 0);
    for (var i = 0; i < n; i++) { var ti = t + i * rnd(0.16, 0.24); Y.noise(a.comp, ti, 0.14, 'bandpass', rnd(500, 750), rnd(300, 420), 1.6, 0.22, 0.004); Y.tone(a.comp, ti, 0.1, 'sawtooth', rnd(110, 140), 80, 0.03, 0.004); }
    if (TR.cam) TR.cam.kick(1.5);
  }
  /* a round that goes into the dark of the doorway, or the hole, just goes */
  R0.holeAt = function (x, y) {
    var d = R0.door;
    if (d.open > 0.4 && x > DOOR.x0 + 1 && x < DOOR.x1 - 1 && y > DOOR.top + 1 && y < BACK) return true;
    var h = R0.hole; if (h && Math.abs(x - h.x) < h.w * 0.42 && y > h.top + 10 && y < BACK) return true;
    return false;
  };
  R0.doorOpen = function () { return R0.door.open; };
  R0.outsideLights = function () { return R0.on ? (R0.door.open > 0.3 ? 0.45 : 1) : 0; };

  /* ---------------- coming through: a shape in the doorway, stepping toward you into the light, then a man */
  function beginSpawns() { R0.spawnT = 0; R0.spawning = true; }
  function freeX(x0, from) {
    var taken = [];
    for (var i = 0; i < G.guys.length; i++) { var g = G.guys[i]; if (g.cleared || (g.cop && !g.alive)) continue; /* the dead don't block the door: they step over them */ var c = BODY.com(g); if (Math.abs(c.y - (R.H - 60)) < 140) taken.push(c.x); }
    var tries = from === 'hole' ? [0, 30, -20, 55] : [0, -36, 36, -70, 70];
    for (var k = 0; k < tries.length; k++) { var x = clamp(x0 + tries[k], 40, W - 40), ok = true; for (var j = 0; j < taken.length; j++) if (Math.abs(taken[j] - x) < 34) { ok = false; break; } if (ok) return x; }
    return null;
  }
  function postFor(from) {
    var list = from === 'hole' ? [96, 150, 60, 205, 250] : [470, 520, 405, 345, 290, 235, 180];
    var taken = [];
    for (var i = 0; i < C.list.length; i++) { var g = C.list[i]; if (!g.cleared && g.alive) taken.push(g.cop.post); }
    for (i = 0; i < R0.ins.length; i++) taken.push(R0.ins[i].post);
    var sub = TR.subject, sx = sub && !sub.cleared ? BODY.com(sub).x : -999;
    for (i = 0; i < list.length; i++) { var x = list[i], ok = Math.abs(x - sx) > 56; for (var j = 0; j < taken.length && ok; j++) if (Math.abs(taken[j] - x) < 44) ok = false; if (ok) return x; }
    return list[(Math.random() * list.length) | 0];
  }
  function spawnTick(dt) {
    if (!R0.spawning || !R0.queue || !R0.queue.length) { R0.spawning = false; return; }
    R0.spawnT -= dt; if (R0.spawnT > 0) return;
    var inRoom = C.alive().length + R0.ins.length;
    if (inRoom >= MAXIN[R0.tier]) { R0.spawnT = 0.6; return; }
    var w = R0.queue[0], from = w.from === 'hole' && R0.hole ? 'hole' : 'door';
    var x0 = from === 'hole' ? R0.hole.x : (DOOR.x0 + DOOR.x1) / 2, x1 = freeX(x0 + (from === 'door' ? -8 : 10), from);
    if (x1 == null) { R0.spawnT = 0.4; return; }
    R0.queue.shift();
    R0.ins.push({ kind: w.kind, held: w.held, n: w.n, x0: x0, x1: x1, t: 0, dur: 0.55, from: from, post: postFor(from) });
    R0.spawnT = rnd(0.8, 1.2);
  }
  function insTick(dt) {
    for (var i = R0.ins.length - 1; i >= 0; i--) {
      var e = R0.ins[i]; e.t += dt;
      if (e.t >= e.dur) {
        R0.ins.splice(i, 1);
        var g = C.make(e.kind, e.held, e.x1, { post: e.post, n: e.n });
        if (g) {
          if (R0.roe >= 2 || R0.killedThisRaid) g.cop.react *= 0.7;
          if (R0.hot && R0.roe < 2) R0.escalate('shots');
          if (!R0.said.enter) { R0.said.enter = 1; var sub = TR.subject; if (sub && sub.alive && !sub.dusty && sub.dm && sub.dm.cons > 0.4) later(0.9, function () { G.emit('voice', sub, 'plead', 1); }); later(0.25, function () { C.say(g, e.kind === 'swat' || e.kind === 'heavy' ? pick(['Police! Search warrant! Hands!', 'SWAT! Show me your hands!', 'Police! Don\'t you move!']) : pick(['Police! Don\'t move!', 'Police! Hands where I can see them!', 'Nobody move! Police!']), { force: true }); }); }
          if (!R0.ordersAt) R0.ordersAt = G.t + (R0.tier <= 2 ? 4.5 : 2.2);
        }
      }
    }
  }

  /* ---------------- the rules they're working to: orders, then less-lethal, then everything */
  R0.escalate = function (why, g) {
    if (!R0.on) return;
    if (why !== 'comply') R0.resisted = true;
    if (R0.roe >= 2) return;
    R0.roe = 2;
    /* it takes them a moment: nobody's finger was on the trigger until now */
    for (var i = 0; i < C.list.length; i++) { var q = C.list[i].cop; q.nextShot = Math.max(q.nextShot, G.t + rnd(0.35, 1.1)); }
    var line = why === 'shots' ? pick(['Shots fired! Shots fired!', 'He\'s shooting! Light him up!', 'Shots fired! Take him!']) : why === 'comply' ? pick(['He\'s not complying! Light him up!', 'That\'s it. Weapons free.', 'Last chance\'s gone! Fire!']) : why === 'killed' ? null : why === 'saw' ? pick(['He\'s coming with the saw! Fire!', 'Chainsaw! Put him down!']) : why === 'aim' ? pick(['He\'s pointing it at us!', 'Gun on us! Fire!']) : why === 'victim' ? pick(['Get away from him! Take the shot!', 'He\'s still at him! Fire!', 'Step away from the victim! Now!']) : pick(['He\'s fighting! Put him down!', 'Officer hit! Weapons free!', 'He\'s attacking! Take him!']);
    if (line) C.someone(line, { force: true });
    hudRaid();
  };
  G.on('gunfire', function () {
    if (!R0.on) return; REC.shotsAtCops++;
    if (C.alive().length || R0.ins.length) R0.escalate('shots');
    /* still outside: they hear it through the door, and they come in hot */
    else { R0.resisted = true; if (!R0.hot) { R0.hot = true; later(0.5, function () { outside(pick(['Shots fired inside! Shots fired!', 'Shots fired! He\'s shooting in there!'])); }); } }
  });
  R0.noise = function (raw, kind) { /* the room's noise during a raid: nothing more to count */ };
  R0.copHit = function (g, what) { if (!R0.on) return; if (!REC.copsHurt[g.cop.tag]) { REC.copsHurt[g.cop.tag] = { name: g.cop.rank + ' ' + g.cop.first + ' ' + g.cop.last, kind: g.cop.kind, armour: true }; REC.assaults++; } R0.escalate('hurt', g); };
  R0.copDown = function (g) {
    if (!R0.on || !g.alive || G.t - g.cop.born < 2) return;
    if (!R0.said['down' + g.id]) { R0.said['down' + g.id] = 1; later(0.6, function () { C.someone(pick(['Officer down!', 'He\'s down! ' + g.cop.first + ' is down!', 'Man down! Cover him!']), { force: true, prefer: function (q) { return q !== g; } }); }); }
  };
  /* what an officer shouts when it's his turn to shout */
  /* one of them at a time, and not the line somebody just shouted */
  R0.recent = [];
  function sayOrder(g, lines) {
    if (typeof lines === 'string') lines = [lines];
    var fresh = lines.filter(function (l) { return R0.recent.indexOf(l) < 0; }); if (!fresh.length) fresh = lines;
    var l = pick(fresh);
    if (!C.say(g, l)) return false;
    R0.recent.push(l); if (R0.recent.length > 6) R0.recent.shift();
    R0.talkUntil = g.cop.talkUntil + rnd(0.3, 0.9);
    return true;
  }
  R0.order = function (g) {
    if (G.t < (R0.talkUntil || 0)) return;
    var c = g.cop, P = TR.tools.pointer, cur = TR.tools.cur, grp = P.right ? 'hand' : cur ? cur.group : 'hand', swat = c.kind === 'swat' || c.kind === 'heavy';
    if (YOU.down || YOU.cuffed) { sayOrder(g, ['Stay down!', 'Don\'t move!', 'Hands behind your back!']); return; }
    /* the first look at what's in here */
    var sub = TR.subject;
    if (!R0.said.victim && c.state === 'post' && sub && !sub.cleared) {
      R0.said.victim = 1;
      var unhurt = sub.alive && !sub.dusty && !toolsOf(sub).length && !(G.dmg && G.dmg.iss && G.dmg.iss(sub) >= 4);
      sayOrder(g, sub.dusty ? pick(['How long has this one been dead? Months?', 'This one\'s been dead a while. What is this place?']) : !sub.alive ? pick(['Jesus Christ.', 'Oh my god. Oh my god.', 'We\'ve got a body in here!', 'What did you do to him?']) : unhurt ? pick(['He\'s not even hurt. What were you shooting at?', 'Victim\'s unharmed! What is going on in here?']) : pick(['We\'ve got a victim! He\'s alive!', 'Victim on the hooks! He\'s breathing!', 'Hang on, buddy. We\'re getting you out.']));
      if (sub.look && sub.look.hat) later(2.6, function () { C.someone('Why is he wearing a cowboy hat?', { prefer: function (q) { return q !== g; } }); });
      return;
    }
    if (!R0.said.dark && TR.room.lamp.state !== 'ok') { R0.said.dark = 1; sayOrder(g, ['It\'s pitch black in here! Lights!', 'Can\'t see a thing! Get a light on him!']); return; }
    if (!R0.said.ren && ((YOU.hits.length >= 3 && !YOU.down) || R0.killedThisRaid >= 2)) {
      R0.said.ren = 1;
      sayOrder(g, ['Who does this guy think he is, Ren?', 'Nobody gets lucky like Ren. Put him down!', 'He thinks he\'s Ren. He\'s not Ren.']);
      return;
    }
    var lines;
    if (R0.roe >= 2) lines = swat ? ['Contact front!', 'Keep firing!', 'Move up! Move up!', 'Suspect still active!', 'Put him down!'] : ['Keep firing!', 'Put him down!', 'Get down!', 'He\'s still up!', 'Need more units in here!'];
    else if (grp === 'guns') lines = ['Drop the gun!', 'Drop it! Drop it now!', 'Gun! He\'s got a gun!', 'Put the gun down!'];
    else if (grp === 'saw') lines = ['Put the chainsaw down!', 'Turn it off! Turn it off!', 'Drop the saw!'];
    else if (grp === 'blades') lines = ['Drop the knife!', 'Put the blade down! Now!', 'Drop it!'];
    else lines = swat ? ['Hands! Hands! Hands!', 'Comply! Get on the ground!', 'Move and you\'re dead!', 'Show me your hands!'] : ['Show me your hands!', 'Hands up! Now!', 'Get on the ground!', 'Do not move!', 'On your knees!'];
    sayOrder(g, lines);
  };

  /* ---------------- the arrest: a white flash, and you're somewhere else */
  var flashEl = document.createElement('div'); flashEl.id = 'tr-flash'; document.getElementById('tr-ui').appendChild(flashEl);
  var arrEl = document.createElement('div'); arrEl.id = 'tr-arrest'; document.getElementById('tr-ui').appendChild(arrEl);
  R0.arrest = function (how) {
    if (R0.arresting) return;
    R0.arresting = true;
    flashEl.classList.add('on');
    Y.ring(2.4, 0.6);
    /* the room goes quiet under the ringing: whatever was running in there, the saw, him */
    if (TR.tools && TR.tools.letGo) TR.tools.letGo();
    try { var au = window.TR_AUDIO; if (au) { au.master.gain.cancelScheduledValues(au.ctx.currentTime); au.master.gain.setTargetAtTime(0, au.ctx.currentTime, 0.25); } } catch (e) {}
    setTimeout(function () {
      /* the photographs still waiting get taken first, and one of the room the way they found it */
      while (SNAPQ.length) { SNAPQ[0].at = 0; TR.afterDraw(); }
      var sc = TR.snap ? TR.snap({ x: W / 2 - 174, y: room.VY0, w: 348, h: 348 }, 360, 360, 0.8, film(REC.photos.length + 1)) : null;
      if (sc) REC.photos.push({ n: REC.photos.length + 1, kind: 'scene', url: sc, at: Date.now(), t: G.t, name: 'the room' });
      TR.frozen = true;
      var entry = book(how);
      if (!openInterro(entry)) { showBooking(entry); flashEl.classList.add('out'); }
    }, 900);
  };
  /* the charges: what the record adds up to */
  function charges(e) {
    var out = [], dead = e.victims.filter(function (v) { return v.dead && !v.dusty; }).length, alive = e.victims.filter(function (v) { return !v.dead && !v.dusty && v.hurt; }).length, held = e.victims.filter(function (v) { return !v.dead && !v.dusty && !v.hurt; }).length, dusty = e.victims.filter(function (v) { return v.dusty; }).length;
    if (dead) out.push([dead > 1 ? 'Murder in the first degree, ' + dead + ' counts' : 'Murder in the first degree', dead]);
    if (e.copsKilled.length) out.push([e.copsKilled.length > 1 ? 'Murder of a peace officer, ' + e.copsKilled.length + ' counts' : 'Murder of a peace officer', e.copsKilled.length]);
    var hurtOnly = Object.keys(e.copsHurt).length - e.copsKilled.length;
    if (hurtOnly > 0) out.push([hurtOnly > 1 ? 'Assault on a peace officer, ' + hurtOnly + ' counts' : 'Assault on a peace officer', hurtOnly]);
    if (alive) out.push([alive > 1 ? 'Kidnapping and torture, ' + alive + ' counts' : 'Kidnapping and torture', alive]);
    if (held) out.push([held > 1 ? 'Unlawful imprisonment, ' + held + ' counts' : 'Unlawful imprisonment', held]);
    if (e.victims.some(function (v) { return !v.dusty && (v.headGone || v.partsOff > 0); })) out.push(['Mayhem', 1]);
    if (dusty) out.push(['Abuse of a corpse', dusty]);
    if (e.shots > 0) out.push(['Discharging a firearm within city limits', 1]);
    if (e.resisted) out.push(['Resisting arrest', 1]); else if (e.how !== 'surrendered') out.push(['Failure to comply', 1]);
    if (e.fled) out.push(['Fleeing an officer (last time)', 1]);
    if (!out.length) out.push(['Disturbing the peace', 1]);
    return out.map(function (c) { return c[0]; });
  }
  function book(how) {
    var r = rap();
    /* stage 4c: the last man died in Interview 2. this one's somebody else: his file goes in a drawer first */
    var fresh = !!(r.dead && TR.rec && TR.rec.closeFile && TR.rec.closeFile(r));
    var n = r.arrests.length + 1;
    R0.noteSubject(true);
    var hurt = Object.keys(REC.copsHurt).map(function (k) { return REC.copsHurt[k]; });
    var e = {
      id: 'TR-' + String(10000 + Math.floor(Math.random() * 89999)), n: n, date: Date.now(), how: how,
      tier: R0.startTier, maxTier: R0.tier, waves: R0.wave, from: R0.from,
      minutes: +((Date.now() - REC.since) / 60000).toFixed(1),
      victims: freshVictims(), copsKilled: REC.copsKilled.slice(), copsHurt: hurt.filter(function (h) { return !REC.copsKilled.some(function (k) { return k.name === h.name; }); }),
      shots: HT.shots || 0, shotsInRaid: REC.shotsAtCops, screams: HT.screams || 0, chainsaw: Math.round(HT.sawT || 0), peakHeat: Math.round(HT.peak || 100),
      loudest: (HT.log || []).slice().sort(function (a, b) { return b.raw - a.raw; }).map(function (l) { return l.kind; }).filter(function (k, i, a) { return a.indexOf(k) === i; }).slice(0, 5),
      subjects: TR.n, lights: TR.room.lamp.state, hat: !!window.TR_HAT,
      injuries: YOU.hits.slice(), hp: Math.round(YOU.hp), surrendered: how === 'surrendered', resisted: !!R0.resisted, fled: !!(r.wanted), outcome: 'pending'
    };
    e.found = []; e.victims.forEach(function (v) { (v.tools || []).forEach(function (t) { if (e.found.indexOf(t) < 0 && !/^(bare hands|crushing|dragging|being thrown|his eyes)/.test(t)) e.found.push(t); }); });
    e.charges = charges(e);
    savePhotos(e);
    r.arrests.push(e); if (r.wanted) { r.wanted = null; }
    /* your face, for the record: made the first time you're booked */
    if (TR.rec) TR.rec.you(r, true);
    saveRap(r);
    R0.lastBooking = e;
    if (fresh && TR.ui && TR.ui.toast) setTimeout(function () { TR.ui.toast('a new face at the desk. nobody at Precinct 9 has seen this one before'); }, 1200);
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function showBooking(e) {
    var d = new Date(e.date), when = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) + ' · ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    var vict = e.victims.length ? e.victims.map(function (v) { return '<li>' + esc(v.name) + ': ' + (v.dusty ? 'already dead when you started' + (v.here ? ', found in the room' : '') : v.dead ? 'dead, ' + esc(v.cause || 'unknown cause') + (v.here ? ', found in the room' : '') : v.here ? (v.hurt ? 'alive, found in the room' : 'alive and unhurt, found in the room') : 'alive when you moved on') + (v.tools.length ? ' <i>(' + esc(v.tools.slice(0, 4).join(', ')) + ')</i>' : '') + '</li>'; }).join('') : '<li>nobody, as far as they can tell</li>';
    var cops = e.copsKilled.map(function (k) { return '<li class="k">' + esc(k.name) + ', killed</li>'; }).join('') + e.copsHurt.map(function (h) { return '<li>' + esc(h.name) + ', hurt' + (h.armour ? ' (the armour took it)' : '') + '</li>'; }).join('');
    var inj = e.injuries.length ? e.injuries.slice(0, 8).map(function (h) { return '<li>' + esc(h.what) + ', ' + esc(h.where) + (h.by ? ' <i>(' + esc(h.by) + ')</i>' : '') + '</li>'; }).join('') + (e.injuries.length > 8 ? '<li><i>and ' + (e.injuries.length - 8) + ' more</i></li>' : '') : '<li>not a scratch' + (e.surrendered ? ': you put your hands up' : '') + '</li>';
    var r = rap(), two = function (n) { return (n < 10 ? '0' : '') + n; }, stamp = two(d.getMonth() + 1) + ' ' + two(d.getDate()) + ' ' + two(d.getFullYear() % 100);
    arrEl.innerHTML = '<div class="box" role="dialog" aria-label="booked">' +
      '<div class="hd"><span>BOOKED · CASE <b>' + esc(e.id) + '</b></span><span>' + esc(when) + '</span></div>' +
      '<div class="top"><div class="mug' + (TR.mug ? ' real' : '') + '" aria-hidden="true">' + (TR.mug ? '<canvas data-mug="' + esc(e.id) + '" data-mode="front" data-scale="0.5"></canvas>' : '<i class="sil"></i><span class="pl">PRECINCT 9<br>' + esc(e.id) + '<br>' + stamp + '</span><i class="fl"></i>') + '</div><div>' +
      '<h2>INTERROGATION ROOM 2</h2>' +
      '<p class="soon">Somebody on the other side of the glass is reading your file. The interrogation room wouldn\'t open tonight, so they let you sit for an hour, then they let you go.</p>' +
      '<div class="tally">ARREST <b>#' + e.n + '</b> ON YOUR RECORD' + (e.fled ? ' · YOU RAN LAST TIME' : '') + (e.surrendered ? ' · CAME QUIETLY' : '') + '</div>' +
      '</div></div>' +
      '<div class="cols"><div><h3>CHARGES</h3><ul class="ch">' + e.charges.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' +
      '<div><h3>WHAT THEY KNOW</h3><ul>' + vict + cops + '<li>' + e.shots + ' shot' + (e.shots === 1 ? '' : 's') + ' fired, ' + e.screams + ' scream' + (e.screams === 1 ? '' : 's') + ' heard' + (e.chainsaw ? ', the chainsaw ran ' + e.chainsaw + ' s' : '') + '</li></ul></div>' +
      '<div><h3>WHAT THEY DID TO YOU</h3><ul>' + inj + '</ul></div></div>' +
      '<div class="ft">RESPONSE: TIER ' + e.tier + (e.maxTier > e.tier ? ' TO ' + e.maxTier : '') + ' (' + TIERNAME[e.maxTier] + ') · ' + (e.how === 'surrendered' ? 'YOU SURRENDERED' : e.how === 'tased' ? 'TASED' : e.how === 'beanbagged' ? 'BEANBAGGED' : e.how === 'tackled' ? 'TAKEN DOWN' : e.how === 'gassed' ? 'GASSED' : 'SHOT DOWN') + ' · RAP SHEET: ' + r.arrests.length + ' ARREST' + (r.arrests.length === 1 ? '' : 'S') + '</div>' +
      '<div class="bt"><button type="button" data-a="back">BACK TO THE ROOM</button></div></div>';
    arrEl.classList.add('on');
    try { if (TR.mug) TR.mug.hydrate(arrEl); } catch (er) {}
    var bk = arrEl.querySelector('[data-a=back]'); bk.onclick = function () { closeCase(e.id, 'released'); release(); };
    setTimeout(function () { try { bk.focus({ preventScroll: true }); } catch (e) {} }, 50);
  }
  /* ---------------- the photographs that go with the case: the worst few, each with what it shows */
  var PKEY = 'ffs_torture_photos', CKEY = 'ffs_torture_case';
  function savePhotos(e) {
    var vs = e.victims, out = [];
    REC.photos.forEach(function (ph) {
      var v = ph.g ? vs.filter(function (q) { return q._g === ph.g; })[0] : null, k = ph.kind, tag, short, cap, worst = 0;
      var when = new Date(ph.at).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
      if (k === 'scene') { tag = 'the room as the raid team found it'; short = 'THE ROOM'; cap = 'the room, as found · ' + when; worst = 5; }
      else if (k === 'officer') { var c = ph.g && ph.g.cop; tag = ph.name + ', police officer, dead' + (ph.g && ph.g.cause ? ' (' + ph.g.cause + ')' : '') + ', killed during the raid'; short = c ? (c.K.abbr + ' ' + c.last.toUpperCase()) : 'OFFICER'; cap = ph.name + ' · ' + when; worst = 40; }
      else {
        var bits = []; if (v) { if (v.cause) bits.push(v.cause); if (v.headGone) bits.push('head gone'); if (v.partsOff) bits.push(v.partsOff + ' piece' + (v.partsOff > 1 ? 's' : '') + ' off'); if (v.tools && v.tools.length) bits.push(v.tools.slice(0, 3).join(', ')); worst = (v.headGone ? 30 : 0) + v.partsOff * 8 + Math.min(40, v.iss || 0); }
        tag = ph.name + ', dead' + (bits.length ? ': ' + bits.join('; ') : ''); short = String(ph.name).toUpperCase(); cap = ph.name + ' · ' + when + (v && v.headGone ? ' · head never found' : '');
      }
      out.push({ id: 'ph' + ph.n, n: ph.n, kind: k, victim: ph.name, tag: tag, short: short.slice(0, 18), caption: cap, url: ph.url, worst: worst, t: ph.t });
    });
    /* the worst seven, in the order they happened (the room last) */
    var keep = out.slice().sort(function (a, b) { return b.worst - a.worst; }).slice(0, 7);
    keep.sort(function (a, b) { return (a.kind === 'scene') - (b.kind === 'scene') || a.t - b.t; });
    try { localStorage.setItem(PKEY, JSON.stringify({ id: e.id, list: keep.map(function (p) { return { id: p.id, kind: p.kind, victim: p.victim, tag: p.tag, short: p.short, caption: p.caption, url: p.url }; }) })); }
    catch (er) { try { localStorage.setItem(PKEY, JSON.stringify({ id: e.id, list: keep.slice(0, 3).map(function (p) { return { id: p.id, kind: p.kind, victim: p.victim, tag: p.tag, short: p.short, caption: p.caption, url: p.url }; }) })); } catch (er2) {} }
  }
  /* ---------------- the interrogation room: its own page, over this one, this room frozen behind it */
  function openInterro(e, resume) {
    if (!e || R0.interro || TR.noInterro) return false;
    try { if (!resume) localStorage.setItem(CKEY, JSON.stringify({ v: 1, id: e.id })); } catch (er) { return false; }
    var f = document.createElement('iframe'); f.id = 'tr-interro'; f.src = 'interro.html?v=4.5.0'; f.title = 'interview room 2'; f.allow = 'autoplay';
    document.body.appendChild(f);
    var I = R0.interro = { f: f, e: e, ready: false };
    I.to = setTimeout(function () {
      /* it never said it was there: the old way, the booking card */
      if (R0.interro !== I || I.ready) return;
      closeInterro(); showBooking(e); flashEl.classList.add('on', 'out');
    }, 12000);
    return true;
  }
  /* the booking card instead of the interrogation (it wouldn't open): the case closes here, let go */
  function closeCase(id, outcome) {
    try { localStorage.removeItem(CKEY); } catch (er) {}
    var r = rap(), a = r.arrests.filter(function (x) { return x.id === id; })[0];
    if (a && a.outcome === 'pending') { a.outcome = outcome; saveRap(r); }
  }
  function closeInterro() { var I = R0.interro; if (!I) return; clearTimeout(I.to); try { I.f.remove(); } catch (e) {} R0.interro = null; }
  window.addEventListener('message', function (ev) {
    var I = R0.interro, d = ev.data; if (!I || !d || !d.interro || ev.source !== I.f.contentWindow) return;
    if (d.interro === 'ready') { I.ready = true; clearTimeout(I.to); flashEl.classList.remove('on', 'out'); return; }
    if (d.interro === 'exit') { if (TR.ui && TR.ui.exit) TR.ui.exit(); return; }
    if (d.interro === 'done') {
      flashEl.classList.remove('out'); flashEl.classList.add('on');
      setTimeout(function () {
        closeInterro();
        if (d.outcome === 'walk') walkFree('released. there\'s a car on the street for a while: keep it down');
        else if (d.outcome === 'escape') { walkFree('you ran. they\'re looking for you'); HT.v = 72; REC.fled = true; }
        else if (d.outcome === 'died') release('you died in interview room 2. this is somebody else now. nobody down here knows his face');
        else release(d.outcome === 'jail' ? (d.sentence ? 'sentenced: ' + String(d.sentence).toLowerCase() + '. somehow you\'re back down here' : 'charged. somehow you\'re back down here') : null);
        setTimeout(function () { flashEl.classList.add('out'); }, 120);
      }, 260);
    }
  });
  /* let go: the police out of the room (theirs, living and dead, and what they dropped), yours still in it, the heat
     back to nothing but the street watching */
  function walkFree(msg) {
    R0.end();
    for (var i = G.guys.length - 1; i >= 0; i--) if (G.guys[i].cop) BODY.destroy(G.guys[i]);
    TR.frozen = false;
    if (HT.setWatch) HT.setWatch(5 * 60 * 1000, 1.5);
    if (TR.sfx && TR.sfx.vol) TR.sfx.vol();
    if (TR.ui) { TR.ui.toast(msg); if (TR.ui.onReset) TR.ui.onReset(); }
  }
  R0.walkFree = walkFree;
  /* out the front door, for now: the room clean, the heat gone */
  function release(msg) {
    arrEl.classList.remove('on'); flashEl.classList.remove('on', 'out');
    R0.end();
    TR.frozen = false;
    if (TR.resetRoom) TR.resetRoom();
    if (TR.sfx && TR.sfx.vol) TR.sfx.vol();
    if (TR.ui) TR.ui.toast(msg || 'released, pending the detectives');
  }
  R0.end = function () {
    R0.on = false; R0.arresting = false; R0.spawning = false; R0.queue = []; R0.ins.length = 0; R0.timers.length = 0; R0.roe = 0; R0.tier = 0; R0.wave = 0; R0.ordersAt = 0; R0.wires = null; R0.tilt = 0; R0.tiltTo = 0;
    var d = R0.door; d.open = 0; d.target = 0; d.shake = 0; d.dents.length = 0; d.burst = false;
    R0.hole = null; R0.smoke.length = 0; R0.gas = null;
    for (var i = 0; i < R0.debris.length; i++) { try { M.World.remove(engine.world, R0.debris[i].body); } catch (e) {} }
    R0.debris.length = 0;
    C.clear();
    newYou(); newRecord();
    hudRaid();
    HT.reset(); TR.subs.clear();
    Y.unmuffle && Y.unmuffle();
    if (TR.cam) TR.cam.tilt = 0;
    aimT = 0; waveClearT = 0; lastYou = '';
  };

  /* ---------------- every frame of the raid */
  var waveClearT = 0, aimT = 0;
  R0.tick = function (dt) {
    if (!R0.on || dt <= 0) return;
    runTimers();
    spawnTick(dt); insTick(dt);
    C.update(dt);
    var d = R0.door;
    d.open += (d.target - d.open) * Math.min(1, dt * (d.burst ? 9 : 3));
    d.shake *= Math.pow(0.02, dt);
    /* orders, then less-lethal */
    if (R0.roe === 0 && R0.ordersAt && G.t > R0.ordersAt) { R0.roe = 1; hudRaid(); }
    /* guns on you and you just stand there: they walk up and put you on the floor (patrol gives the tasers and the
       beanbags their chance first). heavy SWAT doesn't wait */
    if (R0.roe === 1 && R0.ordersAt && !YOU.down && !R0.arresting && C.fighting().length) {
      var wait = R0.tier >= 4 ? 2.6 : R0.tier >= 3 ? 8 : 14;
      if (G.t > R0.ordersAt + wait) {
        if (R0.tier >= 4) R0.escalate('comply');
        else {
          R0.ordersAt = 0;
          var swatT = R0.tier >= 3;
          C.someone(swatT ? pick(['Moving in! Get him on the floor!', 'Go, go! Put him down!', 'Taking him! Hands, hands!']) : pick(['That\'s it, we\'re taking him. Go!', 'Get him on the ground!', 'Grab him! Grab him!']), { force: true });
          later(0.9, function () { if (YOU.down) return; YOU.hits.push({ what: 'a knee in the back and the cuffs on, face down on the concrete', where: 'the back', by: swatT ? 'the SWAT team' : 'the officers', weapon: 'hands', t: +(G.t - R0.t0).toFixed(1), lessLethal: true }); YOU.red = 0.5; if (TR.cam) TR.cam.kick(7); goDown('tackled'); });
        }
      }
    }
    /* what you're doing that they won't stand for: the saw running, a gun held on one of them */
    var saw = TR.saw; if (saw && saw.state === 'run' && saw.thr > 0.3 && C.up().length) R0.escalate('saw');
    var cur = TR.tools.cur, P = TR.tools.pointer;
    if (cur && cur.group === 'guns' && P.over && !P.right && R0.roe < 2) { var pp = TR.tools.partAt(P.x, P.y, 2); aimT = pp && pp.guy && pp.guy.cop ? aimT + dt : Math.max(0, aimT - dt); if (aimT > 0.9) R0.escalate('aim'); } else aimT = 0;
    /* you */
    YOU.stunT = Math.max(0, YOU.stunT - dt); YOU.crackle = Math.max(0, YOU.crackle - dt);
    YOU.red = Math.max(0, YOU.red - dt * 1.6); YOU.white = Math.max(0, YOU.white - dt * (YOU.white > 0.7 ? 0.25 : 0.5));
    for (var i = 0; i < YOU.drops.length; i++) { var q = YOU.drops[i]; if (q.run < q.max) q.run = Math.min(q.max, q.run + q.sp * dt); }
    if (YOU.hp < 45 && !YOU.down) { YOU.heartT -= dt; if (YOU.heartT <= 0) { YOU.heartT = 0.55 + YOU.hp / 100; Y.heart(clamp(1 - YOU.hp / 60, 0.3, 1)); } }
    if (R0.wires) { R0.wires.t += dt; if (R0.wires.t > 3.6) R0.wires = null; }
    R0.tilt = (R0.tilt || 0) + ((R0.tiltTo || 0) - (R0.tilt || 0)) * Math.min(1, dt * 3);
    if (TR.cam) TR.cam.tilt = R0.tilt;
    gasTick(dt);
    /* smoke drifting */
    for (i = R0.smoke.length - 1; i >= 0; i--) { var s = R0.smoke[i]; var sk = dt * 60; s.t += sk; s.x += s.vx * sk; s.y += s.vy * sk; s.vx *= Math.pow(0.995, sk); s.r += 0.015 * sk; if (s.t > s.life) R0.smoke.splice(i, 1); }
    /* everybody in the room down: the next lot, and bigger */
    if (!YOU.down && !R0.arresting) {
      var fighting = C.fighting().length + R0.ins.length + (R0.queue ? R0.queue.length : 0);
      if (fighting === 0 && R0.wave > 0 && (C.list.length || G.t - R0.waveT0 > 30)) {
        waveClearT += dt;
        if (waveClearT > 4.5 && !R0.gas) {
          waveClearT = 0;
          /* four lots of them, or this many bodies: nobody else goes through that door */
          if (R0.wave >= 4 || G.guys.length >= 14) { gasRoom(); return; }
          var next = Math.min(4, R0.tier + 1);
          radio(next >= 3 ? 'Officers down at Marlow and Fifth. Send SWAT. Send everybody.' : 'Officer needs assistance. Marlow and Fifth. All units.');
          R0.tier = next; entry(next, false); hudRaid();
          if (TR.ui) TR.ui.toast(next >= 3 ? 'SWAT is coming' : 'more of them are coming');
        }
      } else waveClearT = 0;
      /* a wave that can't finish it: backup anyway */
      if (G.t - R0.waveT0 > 55 && (!R0.queue || !R0.queue.length) && !R0.gas) {
        if (R0.wave >= 4 || G.guys.length >= 14) { gasRoom(); return; }
        R0.waveT0 = G.t;
        var nt = Math.min(4, R0.tier + 1); R0.tier = nt;
        R0.queue = WAVE[nt].slice(0, Math.ceil(WAVE[nt].length / 2)).map(function (w, k) { return { kind: w[0], held: w[1], n: 20 + R0.wave * 6 + k, from: k % 2 && R0.hole ? 'hole' : 'door' }; });
        R0.wave++; beginSpawns(); radio('Backup coming in.');
        hudRaid();
      }
    }
    /* chatter on their radios */
    R0.chatT = (R0.chatT || rnd(9, 14)) - dt;
    if (R0.chatT <= 0) {
      R0.chatT = rnd(10, 16);
      var CHAT = ['EMS staging on Fifth. Waiting on the all-clear.', 'Perimeter\'s set. Nobody in, nobody out.', 'Air unit\'s up. Two minutes.', 'Somebody tell Three Cup Nicky his game\'s off tonight.', 'Command, how many inside? Copy, one.', 'Media\'s at the tape already.', 'Units at the casino, hold where you are. We might need you here.', 'Does anybody know if this is Clement\'s crew? Copy. Nobody knows.', 'Dispatch, a caller says she hears a chainsaw. Yeah. We know.'];
      if (R0.killedThisRaid) CHAT.push('Command, we have officers down. Repeat, officers down.', 'Get the coroner\'s van. Get two.');
      if (TR.saw && TR.saw.state !== 'off') CHAT.push('Is that a chainsaw? Copy. Jesus.');
      var line = pick(CHAT); if (line === R0.lastChat) line = pick(CHAT); R0.lastChat = line;
      radio(line);
    }
    hudYou();
  };

  /* ---------------- drawing: the door, the hole, the shapes coming through, what's on the floor */
  function dark(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); }
  R0.drawBack = function (ctx) {
    var d = R0.door;
    if (d.open > 0.01 || d.shake > 0.05 || d.dents.length) {
      var sx = d.shake > 0.05 ? (Math.random() - 0.5) * d.shake : 0;
      if (d.open > 0.01) {
        /* the doorway: a corridor behind it, a bare bulb somewhere down it */
        ctx.fillStyle = '#050505'; ctx.fillRect(DOOR.x0, DOOR.top, DOOR.x1 - DOOR.x0, BACK - DOOR.top);
        var cg = ctx.createLinearGradient(0, DOOR.top, 0, BACK); cg.addColorStop(0, 'rgba(60,62,58,0.5)'); cg.addColorStop(0.5, 'rgba(24,24,22,0.4)'); cg.addColorStop(1, 'rgba(40,38,34,0.6)');
        ctx.fillStyle = cg; ctx.fillRect(DOOR.x0 + 6, DOOR.top + 6, DOOR.x1 - DOOR.x0 - 12, BACK - DOOR.top - 6);
        ctx.fillStyle = '#141414'; ctx.fillRect(DOOR.x0 + 8, BACK - 18, DOOR.x1 - DOOR.x0 - 16, 18);
        /* the panel, swung in on its hinges toward you */
        var a = d.open * 1.75, wd = DOOR.x1 - DOOR.x0, xe = DOOR.x0 + wd * Math.cos(a), f = clamp(wd * Math.sin(a) / 210, 0, 0.32);
        var tf = room.toFront(xe, DOOR.top), bf = room.toFront(xe, BACK);
        var top = { x: xe + (tf.x - xe) * f, y: DOOR.top + (tf.y - DOOR.top) * f }, bot = { x: xe + (bf.x - xe) * f, y: BACK + (bf.y - BACK) * f };
        ctx.fillStyle = '#3a3e3d'; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 0.8;
        dark(ctx, [[DOOR.x0, DOOR.top], [top.x, top.y], [bot.x, bot.y], [DOOR.x0, BACK]]); ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(0,0,0,' + (0.25 + d.open * 0.25).toFixed(2) + ')'; ctx.fill();
        ctx.fillStyle = '#1a1c1b'; ctx.fillRect(top.x - 3 + (DOOR.x0 - top.x) * 0.12, top.y + (bot.y - top.y) * 0.5, 3, 9);
      } else {
        /* still shut, taking it: the whole door jumps in its frame */
        ctx.save(); ctx.translate(sx, 0);
        ctx.drawImage(room.cv, (DOOR.x0 - 5 - room.VX0) * room.cv.width / room.VW, (DOOR.top - 5 - room.VY0) * room.cv.height / room.VH, (DOOR.x1 - DOOR.x0 + 10) * room.cv.width / room.VW, (BACK - DOOR.top + 5) * room.cv.height / room.VH, DOOR.x0 - 5, DOOR.top - 5, DOOR.x1 - DOOR.x0 + 10, BACK - DOOR.top + 5);
        ctx.restore();
      }
      if (d.open < 0.3) for (var i = 0; i < d.dents.length; i++) { var dn = d.dents[i]; var dg = ctx.createRadialGradient(dn.x, dn.y, 0, dn.x, dn.y, dn.r); dg.addColorStop(0, 'rgba(0,0,0,0.35)'); dg.addColorStop(0.7, 'rgba(0,0,0,0.12)'); dg.addColorStop(1, 'rgba(255,255,255,0.05)'); ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(dn.x + sx, dn.y, dn.r, 0, Math.PI * 2); ctx.fill(); }
    }
    var h = R0.hole;
    if (h) {
      /* the hole: rough edges, the aggregate showing, rebar bent out of it, dark behind */
      ctx.fillStyle = '#9a968c'; dark(ctx, h.pts.map(function (p) { return [h.x + (p[0] - h.x) * 1.08, BACK + (p[1] - BACK) * 1.05]; })); ctx.fill();
      ctx.fillStyle = '#060606'; dark(ctx, h.pts); ctx.fill();
      var hg = ctx.createLinearGradient(0, h.top, 0, BACK); hg.addColorStop(0, 'rgba(70,66,58,0.35)'); hg.addColorStop(1, 'rgba(20,18,16,0.2)'); ctx.fillStyle = hg; dark(ctx, h.pts); ctx.fill();
      ctx.strokeStyle = '#5a3a24'; ctx.lineWidth = 1.2; for (var b = 0; b < h.bars.length; b++) { var br = h.bars[b]; ctx.beginPath(); ctx.moveTo(br[0], br[1]); ctx.quadraticCurveTo((br[0] + br[2]) / 2 + 6, (br[1] + br[3]) / 2 - 4, br[2], br[3]); ctx.stroke(); }
    }
    /* coming in: dark shapes against the corridor light, growing as they step toward you */
    for (var k = 0; k < R0.ins.length; k++) {
      var e = R0.ins[k], p = clamp(e.t / e.dur, 0, 1), ease = p * p * (3 - 2 * p);
      var sc = 0.66 + 0.34 * ease, fx = e.x0 + (e.x1 - e.x0) * ease, fy = BACK + (R.H - BACK) * ease;
      silhouette(ctx, fx, fy, sc, e, p);
    }
    C.drawItems(ctx);
    for (var j = 0; j < R0.debris.length; j++) {
      var it = R0.debris[j], bd = it.body;
      if (it.what === 'concrete') { ctx.fillStyle = '#5e5f5b'; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 0.5; ctx.beginPath(); var vs = bd.vertices; ctx.moveTo(vs[0].x, vs[0].y); for (var v = 1; v < vs.length; v++) ctx.lineTo(vs[v].x, vs[v].y); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else if (it.what === 'gas') { ctx.save(); ctx.translate(bd.position.x, bd.position.y); ctx.rotate(bd.angle); ctx.fillStyle = '#3d4a3a'; ctx.fillRect(-1.8, -4.2, 3.6, 8.4); ctx.fillStyle = '#c9b740'; ctx.fillRect(-1.8, -1, 3.6, 1.4); ctx.fillStyle = '#1b1d1b'; ctx.fillRect(-1.2, -5, 2.4, 1); ctx.restore(); }
      else { ctx.save(); ctx.translate(bd.position.x, bd.position.y); ctx.rotate(bd.angle); ctx.fillStyle = '#2c2f2c'; ctx.fillRect(-1.6, -3.7, 3.2, 7.4); ctx.fillStyle = '#b0a060'; ctx.fillRect(-1.6, -3.7, 3.2, 1.2); ctx.restore(); }
    }
  };
  function silhouette(ctx, x, y, s, e, p) {
    var u = S * s, heavy = e.kind === 'swat' || e.kind === 'heavy';
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(8,8,9,' + (0.92 - p * 0.25).toFixed(2) + ')';
    /* legs, trunk, head (a cap's brim or a helmet), arms up on a weapon */
    ctx.fillRect(-9 * u, -50 * u, 7 * u, 50 * u); ctx.fillRect(2 * u, -50 * u, 7 * u, 50 * u);
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(-10 * u, -83 * u, 20 * u, 36 * u, 4 * u); else ctx.rect(-10 * u, -83 * u, 20 * u, 36 * u); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -94 * u, (heavy ? 11.5 : 10) * u, 0, Math.PI * 2); ctx.fill();
    if (!heavy) ctx.fillRect(-11 * u, -101 * u, 22 * u, 3 * u);
    ctx.fillRect(-15 * u, -80 * u, 5 * u, 20 * u); ctx.fillRect(10 * u, -80 * u, 5 * u, 20 * u);
    ctx.fillRect(-4 * u, -74 * u, 8 * u, 6 * u);
    if (e.held === 'shield') ctx.fillRect(-14 * u, -88 * u, 27 * u, 64 * u);
    /* a flashlight on them */
    if (heavy || e.held === 'rifle') { ctx.globalCompositeOperation = 'lighter'; var lg = ctx.createRadialGradient(4 * u, -72 * u, 0, 4 * u, -72 * u, 14 * u); lg.addColorStop(0, 'rgba(255,250,230,0.85)'); lg.addColorStop(1, 'rgba(255,250,230,0)'); ctx.fillStyle = lg; ctx.fillRect(-12 * u, -88 * u, 32 * u, 32 * u); }
    ctx.restore();
  }
  /* pictures made once and stretched, instead of a gradient built for every puff every frame */
  var SPR = {};
  function sprite(k) {
    if (SPR[k]) return SPR[k];
    var c = document.createElement('canvas'), x = c.getContext('2d'), n = k === 'vig' ? 256 : 64; c.width = c.height = n;
    var g = k === 'vig' ? x.createRadialGradient(n / 2, n / 2, n * 0.24, n / 2, n / 2, n * 0.71) : x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    if (k === 'vig') { g.addColorStop(0, 'rgba(120,0,0,0)'); g.addColorStop(1, 'rgba(120,0,0,1)'); }
    else { var col = k === 'gas' ? '206,210,198' : '140,138,132'; g.addColorStop(0, 'rgba(' + col + ',1)'); g.addColorStop(0.5, 'rgba(' + col + ',0.45)'); g.addColorStop(1, 'rgba(' + col + ',0)'); }
    x.fillStyle = g; x.fillRect(0, 0, n, n);
    return (SPR[k] = c);
  }
  /* after the room's own light: what comes in from outside, the smoke, the flashes, the taser wires */
  R0.drawLit = function (ctx) {
    if (!R0.on && !R0.smoke.length) return;
    var d = R0.door;
    ctx.save();
    if (d.open > 0.3) {
      /* light down the corridor, and the flashlights of whoever's in it sweeping the room */
      ctx.globalCompositeOperation = 'lighter';
      var cx = (DOOR.x0 + DOOR.x1) / 2, cl = ctx.createRadialGradient(cx, DOOR.top + 40, 2, cx, DOOR.top + 40, 70); cl.addColorStop(0, 'rgba(150,160,150,0.10)'); cl.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = cl; ctx.fillRect(DOOR.x0 - 40, DOOR.top - 20, 150, 170);
      if (R0.ins.length || (R0.queue && R0.queue.length)) {
        var t = performance.now() / 1000;
        for (var i = 0; i < 2; i++) {
          var ang = Math.sin(t * (0.9 + i * 0.4) + i * 2) * 0.6 + Math.PI * 0.62, L = 330, ox = cx + (i ? 8 : -8), oy = DOOR.top + 60;
          var ex = ox + Math.cos(ang) * L, ey = oy + Math.sin(ang) * L * 0.55;
          var bg = ctx.createLinearGradient(ox, oy, ex, ey); bg.addColorStop(0, 'rgba(255,250,225,0.16)'); bg.addColorStop(1, 'rgba(255,250,225,0)');
          ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ex + Math.sin(ang) * 40, ey - Math.cos(ang) * 40); ctx.lineTo(ex - Math.sin(ang) * 40, ey + Math.cos(ang) * 40); ctx.closePath(); ctx.fill();
        }
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    /* smoke: lit grey, thinning as it spreads */
    var puff = sprite('puff');
    for (var j = 0; j < R0.smoke.length; j++) {
      var s = R0.smoke[j], a = s.a * Math.min(1, s.t / 30) * (1 - s.t / s.life);
      if (a <= 0.004) continue;
      ctx.globalAlpha = a; ctx.drawImage(s.gas ? sprite('gas') : puff, s.x - s.r, s.y - s.r, s.r * 2, s.r * 2);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
    C.drawLit(ctx);
    /* the taser's wires: from the gun out toward you, into the bottom of the frame */
    var w = R0.wires;
    if (w && w.g && !w.g.cleared) {
      var P = C.muzzle(w.g) || w.P, k = Math.min(1, w.t / 0.08);
      ctx.save(); ctx.strokeStyle = 'rgba(220,220,210,0.55)'; ctx.lineWidth = 0.35;
      for (var q = 0; q < 2; q++) { var tx = (w.hit ? R.W / 2 + (q ? 70 : -40) : P.x + (q ? 40 : -30)), ty = w.hit ? R.H + 40 : R.H - 2; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.quadraticCurveTo((P.x + tx) / 2, (P.y + ty) / 2 + 12, P.x + (tx - P.x) * k, P.y + (ty - P.y) * k); ctx.stroke(); }
      ctx.restore();
    }
  };
  /* over the whole picture, in the window's own pixels: what's happening to you */
  R0.drawScreen = function (ctx, w, h) {
    if (!R0.on && YOU.white <= 0 && !(YOU.gasK > 0)) return;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    var hp = clamp(YOU.hp / 100, 0, 1);
    /* hurt: the colour going out of everything, a red edge that comes and goes with your heart */
    if (hp < 0.55) { ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,' + ((0.55 - hp) * 1.3).toFixed(3) + ')'; ctx.fillRect(0, 0, w, h); ctx.globalCompositeOperation = 'source-over'; }
    if (hp < 0.7 || YOU.red > 0) {
      var beat = hp < 0.45 ? 0.5 + 0.5 * Math.sin(performance.now() / 1000 * (2.2 + (1 - hp) * 2)) : 0.4;
      var va = clamp((0.7 - hp) * 0.9 * (0.6 + beat * 0.4) + YOU.red * 0.5, 0, 0.85);
      ctx.globalAlpha = va; ctx.drawImage(sprite('vig'), 0, 0, w, h); ctx.globalAlpha = 1;
    }
    if (YOU.red > 0) { ctx.fillStyle = 'rgba(170,10,4,' + (YOU.red * 0.28).toFixed(3) + ')'; ctx.fillRect(0, 0, w, h); }
    /* blood on the lens */
    for (var i = 0; i < YOU.drops.length; i++) {
      var q = YOU.drops[i], x = q.x * w, y = q.y * h, r = q.r * Math.min(w, h), b, bl;
      ctx.fillStyle = 'rgba(' + (q.dk ? '68,0,0,' : '104,5,4,') + q.a + ')';
      ctx.beginPath(); for (b = 0; b < q.blobs.length; b++) { bl = q.blobs[b]; ctx.moveTo(x + bl[0] * r + bl[2] * r, y + bl[1] * r); ctx.arc(x + bl[0] * r, y + bl[1] * r, bl[2] * r, 0, Math.PI * 2); }
      for (b = 0; b < q.specks.length; b++) { bl = q.specks[b]; ctx.moveTo(x + bl[0] * r + bl[2] * r, y + bl[1] * r); ctx.arc(x + bl[0] * r, y + bl[1] * r, bl[2] * r, 0, Math.PI * 2); }
      ctx.fill();
      /* the run: a streak that thins as it goes, a bead at the bottom */
      if (q.run > 0.002) { var L = q.run * h; ctx.beginPath(); ctx.moveTo(x - r * 0.3, y); ctx.quadraticCurveTo(x - r * 0.12, y + L * 0.6, x - r * 0.06, y + L); ctx.lineTo(x + r * 0.06, y + L); ctx.quadraticCurveTo(x + r * 0.12, y + L * 0.6, x + r * 0.3, y); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(x, y + L, r * 0.2, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,170,160,0.15)'; ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.28, r * 0.3, r * 0.15, -0.6, 0, Math.PI * 2); ctx.fill();
    }
    /* the taser: everything jumping, white-blue crawling across it */
    if (YOU.crackle > 0) {
      var k = Math.min(1, YOU.crackle);
      ctx.strokeStyle = 'rgba(200,225,255,' + (0.55 * k).toFixed(3) + ')'; ctx.lineWidth = 1.2;
      for (var c = 0; c < 6; c++) { var px = Math.random() * w, py = Math.random() * h; ctx.beginPath(); ctx.moveTo(px, py); for (var s2 = 0; s2 < 6; s2++) { px += (Math.random() - 0.5) * w * 0.12; py += (Math.random() - 0.5) * h * 0.12; ctx.lineTo(px, py); } ctx.stroke(); }
      ctx.fillStyle = 'rgba(180,210,255,' + (0.08 * k * Math.random()).toFixed(3) + ')'; ctx.fillRect(0, 0, w, h);
      if (TR.cam) TR.cam.kick(2.5 * k);
    }
    /* the gas: a pale haze over everything, thickening */
    if (YOU.gasK > 0) { ctx.fillStyle = 'rgba(206,210,198,' + (YOU.gasK * 0.62).toFixed(3) + ')'; ctx.fillRect(0, 0, w, h); }
    /* a flashbang: white, slow to go */
    if (YOU.white > 0) { ctx.fillStyle = 'rgba(255,255,252,' + Math.min(1, YOU.white * 1.15).toFixed(3) + ')'; ctx.fillRect(0, 0, w, h); }
    ctx.restore();
  };

  /* ---------------- the panel: in place of the heat meter while they're here */
  var hudEl = HT.el;
  function hudRaid() {
    if (!R0.on) { hudEl.classList.remove('raid'); hudEl.innerHTML = '<div class="hl"><b>HEAT</b><span class="hw">QUIET</span></div><i class="hb"></i><div class="hx"></div>'; HT.hud(true); return; }
    hudEl.classList.add('raid');
    if (!hudEl.querySelector('.rd')) {
      hudEl.innerHTML = '<div class="rd"><b>POLICE</b><span class="rt"></span></div><div class="yr"><span>YOU</span><i class="yb"></i><em class="ys"></em></div><div class="cr"><span class="cc"></span><button type="button" class="hu" title="give up: they cuff you (H)">HANDS UP <kbd>H</kbd></button></div>';
      hudEl.querySelector('.hu').onclick = function () { R0.surrender(); };
    }
    hudEl.querySelector('.rt').textContent = 'TIER ' + R0.tier + ' · ' + TIERNAME[R0.tier] + (R0.gas ? ' · TEAR GAS' : R0.roe >= 2 ? ' · WEAPONS FREE' : R0.roe === 1 ? (R0.tier >= 3 ? ' · GUNS ON YOU' : ' · LESS-LETHAL') : ' · ORDERS');
    hudYou();
  }
  var lastYou = '';
  function hudYou() {
    if (!R0.on || !hudEl.querySelector('.yb')) return;
    var hp = Math.max(0, Math.round(YOU.hp)), st = YOU.down ? (YOU.how === 'surrendered' ? 'hands up' : 'down') : YOU.gasK > 0.25 ? 'coughing' : YOU.stunT > 0 ? (YOU.crackle > 0 ? 'tased' : 'stunned') : YOU.hits.length ? 'hit ' + YOU.hits.length + '×' : 'on your feet';
    var up = C.fighting().length, down = C.alive().length - up, dead = C.list.filter(function (g) { return !g.cleared && !g.alive; }).length;
    var key = hp + st + up + ':' + down + ':' + dead + R0.roe;
    if (key === lastYou) return; lastYou = key;
    var yb = hudEl.querySelector('.yb'); yb.style.setProperty('--v', hp + '%'); yb.style.setProperty('--c', hp > 60 ? '#c9c5b8' : hp > 30 ? '#e07a2e' : '#e0412f');
    hudEl.querySelector('.ys').textContent = st;
    hudEl.querySelector('.cc').textContent = (up ? up + ' UP' : 'NONE UP') + (down ? ' · ' + down + ' DOWN' : '') + (dead ? ' · ' + dead + ' DEAD' : '');
    hudEl.querySelector('.hu').disabled = YOU.down;
  }
  R0.hud = hudRaid;

  /* ---------------- keys: H for hands up. while you're booked, the room's keys do nothing (Esc would pause the room
     under the booking, and the tool keys would change tools you can't see) */
  window.addEventListener('keydown', function (e) {
    if (!R0.arresting) return;
    if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') return;
    e.stopImmediatePropagation(); e.preventDefault();
  }, true);
  window.addEventListener('keydown', function (e) {
    if (!R0.on || TR.paused || e.ctrlKey || e.metaKey || e.altKey) return;
    var tg = e.target; if (tg && (tg.tagName === 'TEXTAREA' || (tg.tagName === 'INPUT' && !/^(range|checkbox|button)$/.test(tg.type)))) return;
    if (e.key.toLowerCase() === 'h') { e.preventDefault(); R0.surrender(); }
  });

  /* ---------------- leaving mid-raid: they'll remember */
  function fled() {
    if (!R0.on || R0.arresting) return;
    var r = rap(); r.escapes = (r.escapes || 0) + 1; r.wanted = { since: Date.now(), tier: R0.tier, copsKilled: REC.copsKilled.length, victims: REC.victims.length }; saveRap(r);
  }
  var exit0 = TR.ui.exit;
  TR.ui.exit = function () { fled(); return exit0.apply(this, arguments); };
  window.addEventListener('pagehide', fled);
  /* back after running: they're still out there */
  (function () {
    var r = rap(), c = null;
    try { c = JSON.parse(localStorage.getItem(CKEY) || 'null'); } catch (e) {}
    var open = c && r.arrests.filter(function (a) { return a.id === c.id && a.outcome === 'pending'; })[0];
    if (open) {
      /* you left in the middle of it: you're still in that chair */
      R0.arresting = true;
      setTimeout(function () { TR.frozen = true; flashEl.classList.add('on'); if (!openInterro(open, true)) { R0.end(); TR.frozen = false; flashEl.classList.add('out'); } }, 400);
      return;
    }
    if (c) try { localStorage.removeItem(CKEY); } catch (e) {}
    if (r.wanted) { HT.v = 72; REC.fled = true; setTimeout(function () { if (TR.ui) TR.ui.toast('they\'re still looking for you'); }, 1400); }
  })();
  hudRaid();
})();
