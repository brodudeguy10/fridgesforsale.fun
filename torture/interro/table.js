/* ============================================================
   INTERROGATION ROOM 2: the table, what's on it, and your hands.
   a steel table bolted to the floor, dented and scratched, a bar
   welded across your end of it with your cuffs chained to it. a
   tape recorder with the reels going, a mic on a little stand, a
   detective's mug, a styrofoam cup of coffee they left you that
   went cold an hour ago, an ashtray nobody is supposed to use, the
   case file (fatter every time they add something to it), and the
   photographs when they slide them across. your hands are the
   only part of you that's in the picture: cuffed, resting on the
   steel, what happened tonight still on them.

   stage 4a: what your hands can reach. the chain lets them go a
   forearm past the bar and no further, so the table splits in
   two: what's yours to grab (the coffee once somebody slides it
   over, the photos they shove under your nose, the file when it's
   set down on your side, a pen somebody forgot) and what isn't.
   things leave the table, too: knocked off, thrown, or all at once
   when somebody rips it off its bolts and it goes over, legs up,
   and drags you down to the floor with it. the reels on the
   recorder thin out as the night goes, and the counter climbs.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, R = window.TR_ROOM, RES = window.TR_RES, room = TR.room;
  var W = R.W, H = R.H;
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var lerp = function (a, b, k) { return a + (b - a) * k; };
  var T = TR.table = { yF: 210, yN: 318, hwF: 112, hwN: 186, cx: W / 2, dents: [], spill: null, props: {}, photos: [], hands: null, bangs: 0, blood: [], spills: [], papers: [], bits: [], shake: 0, flip: { st: 'up', t: 0, dir: 1, tries: 0, sh: 0 } };
  /* where the floor is, in the table's own units (the top is 0; a unit is half the table's width at that depth) */
  T.FLOOR = -0.83;
  T.hw = function (v) { return lerp(T.hwF, T.hwN, v); };
  T.yv = function (v) { return lerp(T.yF, T.yN, v); };
  /* a point at (u, v), h above the top (below, when it's negative): u across (-1 left edge, 1 right), v from the far
     edge (0) to your end (1); s is how big something there looks */
  T.P = function (u, v, h) { var hw = T.hw(v); return { x: T.cx + u * hw, y: T.yv(v) - (h || 0) * hw, s: lerp(0.8, 1.8, v) }; };
  T.pt = function (u, v) { return T.P(u, v, 0); };
  /* the other way: a point in the room to (u, v), when it's on the table */
  T.uv = function (x, y) { var v = (y - T.yF) / (T.yN - T.yF), hw = lerp(T.hwF, T.hwN, clamp(v, 0, 1)); return { u: (x - T.cx) / hw, v: v }; };
  T.on = function (x, y) { if (T.flip.st !== 'up') return false; var q = T.uv(x, y); return q.v >= 0 && q.v <= 1.05 && Math.abs(q.u) <= 1; };
  T.over = function () { return T.flip.st === 'over'; };

  /* ---------------- your reach: the chain lets your hands go a forearm past the bar and no further. on the table
     it's the half-oval in front of the bar; on the floor, after it's gone over, whatever landed by your hands */
  T.reachUV = function (u, v) { var a = u / 0.62, b = (v - 0.93) / 0.44; return a * a + b * b <= 1; };
  T.handsUV = function () { return T.over() ? { u: T.flip.sh, v: 1.06 } : { u: 0, v: 0.93 }; };
  T.inReach = function (o) {
    if (!o || o.gone || o.held || o.f) return false;
    if (T.flip.st === 'flip') return false;
    if (T.over()) { if (!o.floor) return false; var c = T.handsUV(), du = (o.u - c.u) / 0.8, dv = (o.v - c.v) / 0.5; return du * du + dv * dv <= 1; }
    if (o.floor) return false;
    return T.reachUV(o.u, o.v);
  };

  /* ---------------- the top, baked: brushed steel, scratches, the bolts, old coffee rings, what people carved */
  var seed = 911;
  function srand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  var X0 = T.cx - T.hwN - 4, Y0 = T.yF - 4, TW = T.hwN * 2 + 8, TH = T.yN - T.yF + 14;
  var cv = document.createElement('canvas'); cv.width = Math.ceil(TW * RES); cv.height = Math.ceil(TH * RES);
  function topPath(x, inset) { var a = T.pt(-1, 0), b = T.pt(1, 0), c = T.pt(1, 1), d = T.pt(-1, 1); inset = inset || 0; x.beginPath(); x.moveTo(a.x + inset, a.y + inset * 0.5); x.lineTo(b.x - inset, b.y + inset * 0.5); x.lineTo(c.x - inset, c.y - inset * 0.3); x.lineTo(d.x + inset, d.y - inset * 0.3); x.closePath(); }
  T.topPath = topPath;
  function bake() {
    var x = cv.getContext('2d'), i;
    x.setTransform(RES, 0, 0, RES, -X0 * RES, -Y0 * RES);
    /* the edge you can see, a thickness of steel at your end and down the sides */
    var a = T.pt(-1, 0), b = T.pt(1, 0), c = T.pt(1, 1), d = T.pt(-1, 1);
    x.fillStyle = '#3c4042'; x.beginPath(); x.moveTo(d.x, d.y); x.lineTo(c.x, c.y); x.lineTo(c.x - 1, c.y + 7); x.lineTo(d.x + 1, d.y + 7); x.closePath(); x.fill();
    x.fillStyle = '#4a4f51'; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(d.x, d.y); x.lineTo(d.x + 1, d.y + 7); x.lineTo(a.x + 0.5, a.y + 3); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(c.x, c.y); x.lineTo(c.x - 1, c.y + 7); x.lineTo(b.x - 0.5, b.y + 3); x.closePath(); x.fill();
    /* the top */
    var g = x.createLinearGradient(0, T.yF, 0, T.yN); g.addColorStop(0, '#6f7476'); g.addColorStop(0.45, '#878c8d'); g.addColorStop(1, '#767b7c');
    topPath(x); x.fillStyle = g; x.fill();
    x.save(); topPath(x); x.clip();
    /* brushed: fine lines across, a little lighter and darker */
    for (i = 0; i < 900; i++) { var yy = T.yF + srand() * (T.yN - T.yF), q = T.uv(0, yy), hw = lerp(T.hwF, T.hwN, q.v), xx = T.cx + (srand() * 2 - 1) * hw; x.fillStyle = srand() < 0.5 ? 'rgba(255,255,255,' + (0.02 + srand() * 0.04).toFixed(3) + ')' : 'rgba(0,0,0,' + (0.02 + srand() * 0.05).toFixed(3) + ')'; x.fillRect(xx, yy, 6 + srand() * 30, 0.3); }
    /* scratches: keys, cuffs, years */
    for (i = 0; i < 70; i++) { var sx = T.cx + (srand() * 2 - 1) * T.hwN, sy = T.yF + srand() * (T.yN - T.yF), an = (srand() - 0.5) * 1.4, ln = 2 + srand() * 14; x.strokeStyle = 'rgba(220,225,228,' + (0.1 + srand() * 0.2).toFixed(3) + ')'; x.lineWidth = 0.25; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + Math.cos(an) * ln, sy + Math.sin(an) * ln * 0.5); x.stroke(); x.strokeStyle = 'rgba(0,0,0,0.12)'; x.beginPath(); x.moveTo(sx, sy + 0.3); x.lineTo(sx + Math.cos(an) * ln, sy + 0.3 + Math.sin(an) * ln * 0.5); x.stroke(); }
    /* rings where cups sat, years of them */
    for (i = 0; i < 7; i++) { var rp = T.pt(srand() * 1.6 - 0.8, 0.1 + srand() * 0.6), rr = 4 + srand() * 3; x.strokeStyle = 'rgba(70,46,24,' + (0.12 + srand() * 0.14).toFixed(3) + ')'; x.lineWidth = 0.7; x.beginPath(); x.ellipse(rp.x, rp.y, rr * rp.s, rr * rp.s * 0.45, 0, srand() * 2, srand() * 2 + 4.5); x.stroke(); }
    /* carved in, over the years: initials, a tally of somebody's hours, "38" (everybody here knows why) */
    x.save(); var cp = T.pt(0.62, 0.78); x.translate(cp.x, cp.y); x.scale(1, 0.55); x.rotate(-0.08); x.font = 'bold 9px Arial, sans-serif'; x.fillStyle = 'rgba(20,22,24,0.35)'; x.fillText('38', 0, 0); x.fillStyle = 'rgba(230,232,235,0.25)'; x.fillText('38', -0.4, -0.5); x.restore();
    x.save(); cp = T.pt(-0.7, 0.66); x.translate(cp.x, cp.y); x.scale(1, 0.55); x.font = 'bold 6px Arial, sans-serif'; x.fillStyle = 'rgba(20,22,24,0.3)'; x.fillText('J.M. + R.', 0, 0); x.restore();
    x.strokeStyle = 'rgba(20,22,24,0.35)'; x.lineWidth = 0.5; cp = T.pt(-0.55, 0.9); for (i = 0; i < 9; i++) { x.beginPath(); x.moveTo(cp.x + i * 2.2, cp.y); x.lineTo(cp.x + i * 2.2 + (i % 5 === 4 ? -9 : 0.4), cp.y - 4); x.stroke(); }
    x.restore();
    /* the bolts at the corners, holding it to the floor */
    [[-0.94, 0.06], [0.94, 0.06], [-0.94, 0.92], [0.94, 0.92]].forEach(function (u) { var p = T.pt(u[0], u[1]); x.fillStyle = '#4b5052'; x.beginPath(); x.ellipse(p.x, p.y, 2.2 * p.s, 1.1 * p.s, 0, 0, Math.PI * 2); x.fill(); x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(p.x - 1, p.y - 0.6, 1.4, 0.4); });
    /* the bar your cuffs go to: welded on at two feet, worn bright where the chain rubs */
    var b0 = T.pt(-0.16, 0.86), b1 = T.pt(0.16, 0.86);
    x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(b0.x - 2, b0.y + 2.6, b1.x - b0.x + 4, 2.4);
    x.fillStyle = '#5a5f61'; x.fillRect(b0.x - 2.5, b0.y - 4.5, 3.6, 6.6); x.fillRect(b1.x - 1.1, b1.y - 4.5, 3.6, 6.6);
    x.fillStyle = '#8f9496'; x.fillRect(b0.x - 2.5, b0.y - 5.6, b1.x - b0.x + 5, 2.6);
    x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(b0.x - 2.5, b0.y - 5.6, b1.x - b0.x + 5, 0.6);
    x.fillStyle = 'rgba(230,235,238,0.4)'; x.fillRect(T.cx - 4, b0.y - 5.6, 8, 2.6);
    /* the far edge, catching the light */
    x.strokeStyle = 'rgba(230,236,238,0.35)'; x.lineWidth = 0.7; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
    x.strokeStyle = 'rgba(0,0,0,0.45)'; x.lineWidth = 0.6; topPath(x); x.stroke();
    /* grain, so it never looks smooth */
    x.setTransform(1, 0, 0, 1, 0, 0);
    var img = x.getImageData(0, 0, cv.width, cv.height), dd = img.data;
    for (i = 0; i < dd.length; i += 4) { if (!dd[i + 3]) continue; var n = (srand() - 0.5) * 12; dd[i] = clamp(dd[i] + n, 0, 255); dd[i + 1] = clamp(dd[i + 1] + n, 0, 255); dd[i + 2] = clamp(dd[i + 2] + n, 0, 255); }
    x.putImageData(img, 0, 0);
  }
  bake();
  T.cuffBar = { x: T.cx, y: T.pt(0, 0.86).y - 4.3 };

  /* ---------------- what's on it. the coffee they left you sits an inch past where the chain lets your hands go */
  var P = T.props = {
    rec: { u: 0.52, v: 0.2, on: true, reel: 0, jump: 0, vy: 0, side: 'A', used: 0, count: 0, state: 'run', door: 0 },
    mic: { u: 0.32, v: 0.3, jump: 0, vy: 0 },
    mug: { u: 0.14, v: 0.07, held: null, jump: 0, vy: 0 },
    cup: { u: -0.3, v: 0.5, jump: 0, vy: 0, spilt: false, fresh: 0, steam: 0, empty: false, sips: 0 },
    file: { u: -0.5, v: 0.17, held: null, docs: 3, jump: 0, vy: 0, label: '', soak: 0, torn: 0, bite: false },
    tray: { u: 0.8, v: 0.44, jump: 0, vy: 0 },
    pen: { u: 0.34, v: 0.6, jump: 0, vy: 0, here: false, opt: true },
    /* stage 4b, only some nights: a badge somebody put down and walked away from, the rookie's keys, a note the
       refrigerator slid over, a tarot card (THE FRIDGE, usually) */
    badge: { u: 0.13, v: 0.62, jump: 0, vy: 0, here: false, opt: true, by: '' },
    rkeys: { u: -0.17, v: 0.6, jump: 0, vy: 0, here: false, opt: true, by: '' },
    note: { u: 0.02, v: 0.66, jump: 0, vy: 0, here: false, opt: true, text: '', key: false },
    tarot: { u: 0.25, v: 0.5, jump: 0, vy: 0, here: false, opt: true, card: '' },
    /* stage 4c: Barry Glick's briefcase, left on the table while he takes a call; a gun, put down */
    case: { u: 0.36, v: 0.6, jump: 0, vy: 0, here: false, opt: true, open: false, gun: true },
    gun: { u: 0.08, v: 0.62, jump: 0, vy: 0, here: false, opt: true, kind: 'pistol' }
  };
  var HOME = {}; for (var hk in P) HOME[hk] = { u: P[hk].u, v: P[hk].v };
  /* where something on the table is, in the room */
  T.at = function (k) { var p = P[k]; return T.P(p.u, p.v, p.h || 0); };
  T.here = function (k) { var p = P[k]; return !!p && !p.gone && (!p.opt || p.here); };

  /* ---------------- a fist on the table: everything on it jumps, the cup goes over if it was close or it was hard */
  T.slam = function (x, y, k) {
    k = k == null ? 1 : k;
    if (T.flip.st !== 'up') { if (room.jolt) room.jolt(k * 0.6); return; }
    var q = T.uv(x, y);
    T.dents.push({ u: clamp(q.u, -0.95, 0.95), v: clamp(q.v, 0.02, 0.95), r: rnd(2.2, 3.6) * (0.7 + 0.4 * k), a: rnd(0, 3) });
    if (T.dents.length > 24) T.dents.shift();
    for (var key in P) { var p = P[key]; if (p.held || p.floor || p.f || p.gone) continue; var d = Math.hypot((p.u - q.u) * 1.2, (p.v - q.v) * 2); p.vy = -(2.6 + rnd(0, 1.6)) * k * clamp(1.4 - d, 0.35, 1.3); }
    var cup = P.cup;
    if (!cup.spilt && !cup.empty && !cup.floor && !cup.f && (k > 1.15 || Math.hypot(cup.u - q.u, (cup.v - q.v) * 2) < 0.5 && k > 0.7 || Math.random() < 0.25 * k)) spillCup();
    if (T.hands) T.hands.flinch = Math.max(T.hands.flinch, 0.9 * k);
    if (room.jolt) room.jolt(k);
  };
  function spillCup() { var cup = P.cup; cup.spilt = true; cup.spillT = 0; T.spill = { u: cup.u + 0.06, v: cup.v + 0.03, r: 0, max: rnd(9, 13), drip: 0 }; if (T.onSpill) T.onSpill(); }
  T.spillCup = spillCup;
  /* the recorder: on, or off "for a minute" */
  T.recorder = function (on) { P.rec.on = !!on; room.cam.on = !!on && room.power !== false && !room.cam.shot; };

  /* ---------------- moving things across the steel: slid over to you, pulled back out of reach */
  T.moveTo = function (o, u, v, dur) {
    if (!o || o.floor || o.gone) return;
    o.mv = { u0: o.u, v0: o.v, u1: u, v1: v, t: 0, d: dur || 0.45 };
    scrape(T.P(o.u, o.v, 0).x, o === P.file ? 0.12 : 0.07);
  };
  function scrape(x, g) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; Y.noise(Y.room(x), ac.currentTime + 0.02, 0.32, 'bandpass', 1500, 700, 0.9, g || 0.08, 0.04); }
  T.scrape = scrape;
  /* a free spot on your side of the table, for the next thing somebody slides over. never under your fists: they're
     drawn over whatever's there, and a click on them is a click on your hands */
  var NEAR = [[-0.4, 0.7], [0.41, 0.71], [-0.53, 0.84], [0.54, 0.85], [-0.19, 0.54], [0.21, 0.55]];
  T.nearSpot = function (skip) {
    var taken = [];
    for (var k in P) if (P[k] !== skip && T.here(k) && !P[k].floor && !P[k].held) taken.push(P[k]);
    T.photos.forEach(function (o) { if (o !== skip && !o.floor && !o.gone) taken.push(o); });
    var best = NEAR[0], bs = -1;
    NEAR.forEach(function (s) { var m = 9; taken.forEach(function (o) { m = Math.min(m, Math.hypot((o.u - s[0]) * 1.2, (o.v - s[1]) * 2.2)); }); if (m > bs) { bs = m; best = s; } });
    return { u: best[0] + rnd(-0.03, 0.03), v: best[1] + rnd(-0.02, 0.02) };
  };
  /* and one on theirs: by the edge in front of whoever pulled it back */
  T.farSpot = function (x) { var q = T.uv(x == null ? T.cx : x, T.yF); return { u: clamp(q.u + rnd(-0.12, 0.12), -0.8, 0.8), v: rnd(0.1, 0.24) }; };

  /* ---------------- through the air: knocked off, thrown, or launched when the table goes over. the same three numbers
     everything else here uses (across, depth, height), a little gravity, a bounce, and the floor */
  T.fly = function (o, du, dv, dh, va, opt) {
    if (!o || o.gone) return;
    opt = opt || {};
    o.h = o.h || 0; o.held = null; o.mv = null; o.jump = 0;
    o.f = { du: du, dv: dv, dh: dh, va: va || 0, g: opt.g || 3.6, flutter: opt.flutter || 0, ph: rnd(0, 6), land: opt.land || null, bounced: 0 };
    o.floor = false;
  };
  function uMax(v) { return (W / 2 - 8) / T.hw(clamp(v, -0.2, 1.4)); }
  function flyTick(o, h) {
    var f = o.f;
    f.dh -= f.g * h;
    if (f.flutter) { f.ph += h * 5; f.du += Math.sin(f.ph) * f.flutter * h * 3; f.dh = Math.max(f.dh, -0.55); f.du *= Math.pow(0.4, h); f.dv *= Math.pow(0.4, h); }
    o.u += f.du * h; o.v += f.dv * h; o.h += f.dh * h; o.a = (o.a || 0) + f.va * h;
    var um = uMax(o.v); if (Math.abs(o.u) > um) { o.u = Math.sign(o.u) * um; f.du = -f.du * 0.4; }
    if (o.v < -0.15) { o.v = -0.15; f.dv = Math.abs(f.dv) * 0.3; } if (o.v > 1.2) { o.v = 1.2; f.dv = -Math.abs(f.dv) * 0.3; }
    /* the table, when it's still standing: things that come down on it stay on it */
    var top = T.flip.st === 'up' && Math.abs(o.u) <= 1 && o.v >= 0 && o.v <= 1 ? 0 : T.FLOOR;
    if (o.h <= top) {
      o.h = top;
      if (Math.abs(f.dh) > 0.45 && f.bounced < 3) { f.bounced++; f.dh = -f.dh * (f.flutter ? 0 : 0.26); f.du *= 0.55; f.dv *= 0.55; f.va *= 0.5; if (f.bounced === 1) { landSound(o, top); if (f.land) f.land(o, top); } }
      else {
        if (!f.bounced) { landSound(o, top); if (f.land) f.land(o, top); }
        o.f = null; if (top !== T.FLOOR && !o.isPhoto) o.a = 0;
        if (top === T.FLOOR) { o.floor = true; clearOfTable(o); }
        else o.h = 0;
      }
    }
  }
  /* nothing ends up under a table that's lying on the floor: it slides out from under the edge, toward you */
  function clearOfTable(o) {
    if (T.flip.st !== 'over' && T.flip.st !== 'flip') return;
    var sh = T.flip.sh, du = Math.abs(o.u - sh);
    if (du < 1.04 && o.v > -0.04 && o.v < 1.04) { if (!o.toward && 1.04 - du < 1.06 - o.v) o.u = sh + Math.sign(o.u - sh || 1) * rnd(1.06, 1.25); else o.v = rnd(1.06, 1.14); }
  }
  function landSound(o, top) {
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var at = T.P(o.u, o.v, o.h), d = Y.room(at.x), t = ac.currentTime + 0.005, k = clamp(Math.abs(o.f ? o.f.dh : 1) / 2, 0.3, 1);
    if (o === P.mug) { for (var i = 0; i < 4; i++) Y.tone(d, t + i * 0.012, 0.2, 'triangle', 2400 + i * 700, 2200, 0.05 * k, 0.001); Y.noise(d, t, 0.25, 'highpass', 3000, 2400, 0.6, 0.22 * k, 0.001); }
    else if (o === P.rec) { Y.noise(d, t, 0.16, 'lowpass', 1400, 300, 0.7, 0.4 * k, 0.001); Y.noise(d, t + 0.03, 0.08, 'bandpass', 2400, 1800, 2, 0.14 * k, 0.001); }
    else if (o === P.cup) { Y.noise(d, t, 0.06, 'bandpass', 1300, 900, 1, 0.06 * k, 0.001); Y.noise(d, t + 0.02, 0.4, 'lowpass', 700, 300, 0.6, 0.05, 0.03); }
    else if (o.ph || o.paper) { Y.noise(d, t, 0.05, 'bandpass', 2600, 1800, 1, 0.03, 0.002); }
    else { Y.noise(d, t, 0.08, 'lowpass', 900, 380, 0.7, 0.14 * k, 0.001); }
  }

  /* ---------------- the photographs: slid across one at a time, or there already, spread out. the first few come
     right up to you (look at it), the rest stay out in the middle */
  var imgs = {};
  function image(ph) { if (!ph.url) return null; var im = imgs[ph.id]; if (!im) { im = imgs[ph.id] = new Image(); im.src = ph.url; } return im.complete && im.naturalWidth ? im : null; }
  var SPOTS = [[-0.4, 0.7, -0.16], [0.41, 0.71, 0.14], [-0.53, 0.84, -0.24], [0.54, 0.85, 0.22], [0.04, 0.4, 0.04], [-0.3, 0.34, -0.12], [0.36, 0.35, 0.1], [-0.68, 0.58, -0.25], [0.7, 0.6, 0.24], [-0.68, 0.3, 0.3]];
  /* put photograph ph on the table: from x (where his hand is), sliding to the next free spot */
  T.slide = function (ph, fromX, instant) {
    if (T.photos.some(function (q) { return q.ph.id === ph.id; })) return null;
    var i = T.photos.length, s = SPOTS[i % SPOTS.length], q = T.uv(fromX == null ? T.cx : fromX, T.yF + 2);
    var o = { ph: ph, u0: clamp(q.u, -0.8, 0.8), v0: 0.02, u: s[0] + rnd(-0.03, 0.03), v: s[1] + rnd(-0.02, 0.02) + Math.floor(i / SPOTS.length) * 0.03, a: s[2] + rnd(-0.08, 0.08), t: instant ? 1 : 0, spin: rnd(-0.6, 0.6), h: 0, isPhoto: true, n: i + 1 };
    T.photos.push(o);
    /* after the table's gone over there's nothing to slide it across: it's thrown down on the floor by your hands */
    if (T.flip.st !== 'up') { o.t = 1; var c = T.handsUV(); o.u = q.u; o.v = 0.2; o.h = 0.2; T.fly(o, (c.u + rnd(-0.5, 0.5) - q.u) * 0.9, (c.v - 0.2 + rnd(-0.1, 0.05)) * 0.9, 0.9, rnd(-3, 3), { g: 2.6, flutter: 0.3 }); }
    if (!instant && TR.syn) { var Y = TR.syn, ac = Y.ctx(); if (ac) Y.noise(Y.room(fromX), ac.currentTime + 0.02, 0.32, 'bandpass', 2400, 900, 0.9, 0.12, 0.05); }
    return o;
  };
  /* which photograph is under a point in the room (the top one) */
  T.photoAt = function (x, y) {
    for (var i = T.photos.length - 1; i >= 0; i--) { var o = T.photos[i]; if (o.t < 1 || o.gone || o.f) continue; var r = rect(o), dx = x - r.x, dy = y - r.y, c = Math.cos(-r.a), s = Math.sin(-r.a), lx = dx * c - dy * s, ly = dx * s + dy * c; if (Math.abs(lx) < r.w / 2 + 1 && Math.abs(ly) < r.h / 2 + 1) return o; }
    return null;
  };
  var PW = 30, PH = 35;
  /* ---------------- the lawyer's card: slapped down face up, crooked, his name in purple */
  T.card = null;
  T.cardSlide = function (fromX, kind) {
    var q = T.uv(fromX == null ? T.cx : fromX, T.yF + 2);
    /* hers lands on top of his: his goes off the edge of the table */
    if (T.card && kind === 'celeste' && T.card.kind !== 'celeste') { var old = { u: T.card.u, v: T.card.v, h: 0, a: T.card.a || 0, bit: 'gcard', sz: 1 }; T.bits.push(old); T.fly(old, rnd(0.3, 0.6), rnd(0.3, 0.5), rnd(0.4, 0.7), rnd(-8, 8), { flutter: 0.6 }); }
    T.card = { u0: clamp(q.u, -0.8, 0.8), v0: 0.03, u: 0.2 + rnd(-0.05, 0.05), v: 0.47, a: rnd(-0.32, 0.32), t: 0, spin: rnd(-0.8, 0.8), h: 0, kind: kind || 'glick' };
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(fromX || T.cx), t = ac.currentTime + 0.32; Y.noise(o, t, 0.05, 'bandpass', 2600, 1400, 1, 0.3, 0.001); Y.noise(o, t + 0.01, 0.12, 'lowpass', 900, 300, 0.7, 0.2, 0.002); }
  };
  function cardRect() { var o = T.card, e = o.t < 1 ? 1 - Math.pow(1 - o.t, 3) : 1, p = T.P(o.f || o.floor ? o.u : lerp(o.u0, o.u, e), o.f || o.floor ? o.v : lerp(o.v0, o.v, e), o.h || 0); return { x: p.x, y: p.y, w: 26 * p.s, h: 15 * p.s * 0.62, a: (o.a || 0) + (o.f ? 0 : (1 - e) * o.spin), s: p.s }; }
  T.cardAt = function (x, y) { if (!T.card || T.card.t < 1 || T.card.f) return false; var r = cardRect(), dx = x - r.x, dy = y - r.y, c = Math.cos(-r.a), sn = Math.sin(-r.a); return Math.abs(dx * c - dy * sn) < r.w / 2 + 2 && Math.abs(dx * sn + dy * c) < r.h / 2 + 2; };
  function bizcard(ctx) {
    var r = cardRect(), w = r.w, h = 15 * r.s;
    ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.a); ctx.scale(1, 0.62);
    /* Ms. Moreau's: heavy cream stock, a visible edge to it, no name, no slogan, a phone number */
    if (T.card.kind === 'celeste') {
      ctx.fillStyle = 'rgba(0,0,0,0.34)'; ctx.fillRect(-w / 2 + 0.8, -h / 2 + 1.4, w, h);
      ctx.fillStyle = '#cfc6b0'; ctx.fillRect(-w / 2, -h / 2 + 0.8 * r.s, w, h);
      ctx.fillStyle = '#f3ecdc'; ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.fillStyle = '#16161a'; ctx.font = (2.3 * r.s).toFixed(2) + 'px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('555\u00b70142', 0, 0.4 * r.s);
      ctx.restore(); return;
    }
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-w / 2 + 0.8, -h / 2 + 1.2, w, h);
    ctx.fillStyle = '#3d1f5c'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = '#f7f3e8'; ctx.fillRect(-w / 2 + 0.9 * r.s, -h / 2 + 0.9 * r.s, w - 1.8 * r.s, h - 1.8 * r.s);
    ctx.fillStyle = '#d9b040'; ctx.beginPath(); ctx.arc(w / 2 - 3.4 * r.s, -h / 2 + 3.4 * r.s, 1.9 * r.s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3d1f5c'; ctx.font = 'bold ' + (2.6 * r.s).toFixed(2) + 'px Impact, "Arial Narrow", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('BARRY GLICK', -w / 2 + 2.2 * r.s, -h / 2 + 3.6 * r.s);
    ctx.fillStyle = '#b2161c'; ctx.font = 'italic ' + (1.6 * r.s).toFixed(2) + 'px Georgia, serif'; ctx.fillText('YOU DID IT? I DON\'T CARE.', -w / 2 + 2.2 * r.s, -h / 2 + 7 * r.s);
    ctx.fillStyle = 'rgba(40,30,60,0.6)'; ctx.fillRect(-w / 2 + 2.2 * r.s, h / 2 - 4.4 * r.s, w * 0.5, 0.7 * r.s); ctx.fillRect(-w / 2 + 2.2 * r.s, h / 2 - 2.8 * r.s, w * 0.36, 0.6 * r.s);
    ctx.restore();
  }
  function rect(o) {
    var e = o.t < 1 ? 1 - Math.pow(1 - o.t, 3) : 1, moving = o.f || o.floor || o.mv;
    var u = moving ? o.u : lerp(o.u0, o.u, e), v = moving ? o.v : lerp(o.v0, o.v, e), p = T.P(u, v, o.h || 0);
    return { x: p.x, y: p.y, w: PW * p.s, h: PH * p.s * 0.62, a: o.a + (moving ? 0 : (1 - e) * o.spin), s: p.s };
  }

  /* ---------------- what's in reach, or under the pointer: one place that knows how big everything is */
  var BOX = { cup: [5, 13, 3], file: [19, 20, 5], rec: [17, 12, 4], mug: [5, 10, 2], tray: [7, 4, 3], pen: [6, 3, 3], mic: [5, 15, 2], badge: [6, 5, 3], rkeys: [6, 5, 3], note: [7, 4, 3], tarot: [5, 5, 3], case: [13, 9, 3] };
  T.propAt = function (x, y) {
    if (T.cardAt(x, y)) return { k: 'card', o: T.card };
    /* stage 4c: Glick's briefcase sits on top of whatever photos it was put down on */
    if (T.here('case') && !P.case.held && !P.case.f) { var ca = T.at('case'), cb = BOX.case, cs = ca.s; if (Math.abs(x - ca.x) < cb[0] * cs + 2 && y > ca.y - cb[1] * cs - 1 && y < ca.y + cb[2] * cs + 1) return { k: 'case', o: P.case }; }
    var ph = T.photoAt(x, y); if (ph) return { k: 'photo', o: ph };
    var order = ['note', 'rkeys', 'badge', 'tarot', 'pen', 'case', 'cup', 'mug', 'mic', 'rec', 'file', 'tray'];
    for (var i = 0; i < order.length; i++) {
      var k = order[i], p = P[k]; if (!T.here(k) || p.held || p.f) continue;
      var at = T.at(k), b = BOX[k], s = at.s;
      if (Math.abs(x - at.x) < b[0] * s + 2 && y > at.y - b[1] * s - 1 && y < at.y + b[2] * s + 1) return { k: k, o: p };
    }
    return null;
  };

  /* ---------------- the table going over. the first try, it's bolted down: it shudders, the bolts bark, he hurts his
     back. the next time the bolts are already loose and it comes up off them, rolls, and lands on its top, legs up,
     everything on it in the air first */
  var LEGS = [[-0.88, 0.1], [0.88, 0.1], [-0.88, 0.9], [0.88, 0.9]], THK = 0.05, CEN = T.FLOOR / 2;
  T.flipTry = function () {
    T.flip.tries++; T.shake = 1.5;
    if (room.jolt) room.jolt(0.7);
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.cx), t = ac.currentTime + 0.05; for (var i = 0; i < 4; i++) { Y.noise(o, t + i * 0.19, 0.12, 'bandpass', 900 + i * 120, 600, 1.4, 0.3, 0.002); Y.tone(o, t + i * 0.19, 0.35, 'triangle', 330 - i * 20, 300, 0.05, 0.002); } Y.tone(o, t + 0.85, 0.9, 'triangle', 611, 600, 0.06, 0.002); }
  };
  T.flipGo = function (dir) {
    if (T.flip.st !== 'up') return false;
    dir = dir < 0 ? -1 : 1;
    T.flip.st = 'flip'; T.flip.t = 0; T.flip.dir = dir; T.flip.sh = dir * 0.45; T.flip.launched = false; T.shake = 0;
    return true;
  };
  /* everything on it, off it: the way it was going, up, and some of it at you */
  function launch() {
    var dir = T.flip.dir, k, sh = dir * 0.45;
    /* two or three things come down right by your hands (whatever lands by your feet is yours to reach); the rest goes
       the way the table went, or anywhere */
    var cand = ['cup', 'file', 'pen', 'rec', 'mug'].filter(function (q) { return T.here(q) && !P[q].held && !P[q].floor; }).concat(T.photos.filter(function (o) { return !o.gone && !o.floor; }));
    cand.sort(function () { return Math.random() - 0.5; });
    var near = cand.slice(0, 2 + (Math.random() < 0.5 ? 1 : 0));
    function toHands(o, g) { var tt = rnd(0.8, 1), tu = sh + rnd(-0.45, 0.45), tv = rnd(1.08, 1.2), h0 = o.h || 0; o.toward = true; return [(tu - o.u) / tt, (tv - o.v) / tt, (T.FLOOR - h0 + g * tt * tt / 2) / tt]; }
    for (k in P) {
      var p = P[k]; if (!T.here(k) || p.held || p.floor) continue;
      if (near.indexOf(k) >= 0) { var v0 = toHands(p, 3.6); T.fly(p, v0[0], v0[1], v0[2], rnd(-6, 6), { land: LAND[k] }); continue; }
      T.fly(p, dir * rnd(0.6, 1.5), rnd(-0.25, 0.45), rnd(1.1, 1.8), rnd(-6, 6), { land: LAND[k] });
    }
    T.photos.forEach(function (o) { if (o.gone || o.floor) return; if (near.indexOf(o) >= 0) { var v1 = toHands(o, 3.6); T.fly(o, v1[0], v1[1], v1[2], rnd(-5, 5), {}); return; } T.fly(o, dir * rnd(0.4, 1.3), rnd(-0.1, 0.8), rnd(0.9, 1.6), rnd(-5, 5), { g: 2.4, flutter: 0.35 }); });
    if (T.card) T.fly(T.card, dir * rnd(0.5, 1.2), rnd(0, 0.6), rnd(1, 1.5), rnd(-6, 6), { g: 2.2, flutter: 0.4 });
    /* the file comes apart in the air: its pages go everywhere */
    var n = Math.min(14, 4 + (P.file.docs | 0));
    for (var i = 0; i < n; i++) { var sh = { u: P.file.u + rnd(-0.1, 0.1), v: P.file.v + rnd(-0.05, 0.05), h: 0.05, a: rnd(0, 6), paper: true, w: rnd(0.8, 1.1), soak: P.file.soak > 0.3 && Math.random() < 0.6 }; T.papers.push(sh); T.fly(sh, dir * rnd(0.2, 1.4), rnd(-0.1, 1), rnd(0.8, 2), rnd(-4, 4), { g: rnd(1.4, 2.2), flutter: rnd(0.5, 1) }); }
    if (T.spill) T.spill = null;
    T.flip.launched = true;
  }
  /* what each thing does when it hits the floor */
  var LAND = {
    cup: function (o) { if (!o.empty) { T.spills.push({ u: o.u + 0.05, v: o.v + 0.02, r: 0, max: rnd(10, 15) }); } o.spilt = true; o.empty = true; },
    mug: function (o) { o.broke = true; for (var i = 0; i < 6; i++) { var b = { u: o.u, v: o.v, h: T.FLOOR, a: rnd(0, 6), bit: 'shard', sz: rnd(0.6, 1.4) }; T.bits.push(b); T.fly(b, rnd(-0.6, 0.6), rnd(-0.3, 0.5), rnd(0.3, 0.8), rnd(-10, 10)); } T.spills.push({ u: o.u, v: o.v, r: 0, max: rnd(5, 8) }); },
    tray: function (o) { for (var i = 0; i < 9; i++) { var b = { u: o.u, v: o.v, h: T.FLOOR, a: rnd(0, 6), bit: i < 3 ? 'butt' : 'ash', sz: rnd(0.6, 1.2) }; T.bits.push(b); T.fly(b, rnd(-0.5, 0.5), rnd(-0.2, 0.4), rnd(0.2, 0.6), rnd(-8, 8)); } },
    rec: function (o) { if (T.onRecLand) T.onRecLand(o); }
  };
  T.LAND = LAND;
  /* the slab at a point in its roll (e: 0 standing, 1 on its back): a function from the table's own (u, v, h) to the room */
  function xf(e, dir) {
    var phi = dir * Math.PI * e, c = Math.cos(phi), s = Math.sin(phi), cu = dir * 0.45 * e, ch = CEN + 0.62 * Math.sin(Math.PI * e);
    return function (u, v, h) { var dh = h - CEN; return T.P(cu + u * c + dh * s, v, ch - u * s + dh * c); };
  }
  T.slabXf = function () { return xf(T.flip.st === 'over' ? 1 : ease(T.flip.t), T.flip.dir); };
  function ease(t) { t = clamp(t, 0, 1); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  var FACES = [
    { n: 'top', c: [[-1, 0, 0], [1, 0, 0], [1, 1, 0], [-1, 1, 0]] },
    { n: 'bot', c: [[-1, 0, -THK], [-1, 1, -THK], [1, 1, -THK], [1, 0, -THK]] },
    { n: 'L', c: [[-1, 0, 0], [-1, 1, 0], [-1, 1, -THK], [-1, 0, -THK]] },
    { n: 'R', c: [[1, 0, 0], [1, 0, -THK], [1, 1, -THK], [1, 1, 0]] },
    { n: 'near', c: [[-1, 1, 0], [1, 1, 0], [1, 1, -THK], [-1, 1, -THK]] },
    { n: 'far', c: [[-1, 0, 0], [-1, 0, -THK], [1, 0, -THK], [1, 0, 0]] }
  ];
  function area(pts) { var a = 0; for (var i = 0; i < pts.length; i++) { var p = pts[i], q = pts[(i + 1) % pts.length]; a += p.x * q.y - q.x * p.y; } return a / 2; }
  function poly(ctx, pts) { ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y); ctx.closePath(); }
  function drawSlab(ctx, e, dir) {
    var X = xf(e, dir), vis = {}, pts = {};
    FACES.forEach(function (f) { pts[f.n] = f.c.map(function (c) { return X(c[0], c[1], c[2]); }); vis[f.n] = area(pts[f.n]) > 0; });
    var legsFront = !vis.top;
    if (!legsFront) legs(ctx, X, e);
    /* the edges first, then whichever big face is towards you */
    ['far', 'L', 'R', 'near'].forEach(function (n) { if (!vis[n]) return; poly(ctx, pts[n]); ctx.fillStyle = n === 'near' ? '#3c4042' : '#4a4f51'; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 0.5; ctx.stroke(); });
    if (vis.top) { poly(ctx, pts.top); var tg = ctx.createLinearGradient(0, pts.top[0].y, 0, pts.top[2].y); tg.addColorStop(0, '#6f7476'); tg.addColorStop(1, '#828788'); ctx.fillStyle = tg; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 0.6; ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,' + (0.35 * Math.sin(Math.PI * e)).toFixed(3) + ')'; ctx.fill(); }
    if (vis.bot) underside(ctx, X, pts.bot);
    if (legsFront) legs(ctx, X, e);
  }
  function legs(ctx, X, e) {
    var order = LEGS.slice().sort(function (a, b) { return a[1] - b[1]; });
    order.forEach(function (L) {
      var a = X(L[0], L[1], -THK), b = X(L[0], L[1], T.FLOOR), w = 0.05 * T.hw(L[1]);
      ctx.strokeStyle = '#3f4446'; ctx.lineWidth = w; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = w * 0.25; ctx.beginPath(); ctx.moveTo(a.x - w * 0.25, a.y); ctx.lineTo(b.x - w * 0.25, b.y); ctx.stroke();
      /* the foot plate, and what's left of the bolts that held it (torn out of the floor) */
      var f0 = X(L[0] - 0.06, L[1], T.FLOOR), f1 = X(L[0] + 0.06, L[1], T.FLOOR);
      ctx.strokeStyle = '#2e3234'; ctx.lineWidth = w * 0.5; ctx.beginPath(); ctx.moveTo(f0.x, f0.y); ctx.lineTo(f1.x, f1.y); ctx.stroke();
      if (e > 0.5) { ctx.fillStyle = '#8a8f90'; ctx.fillRect(b.x - w * 0.6, b.y - w * 0.5, w * 0.25, w * 0.6); ctx.fillRect(b.x + w * 0.35, b.y - w * 0.5, w * 0.25, w * 0.6); }
    });
  }
  /* under the table: nobody's looked at it since it was bolted down. two crossbars, gum, a warning in marker, and
     something taped under the 38 */
  var GUM = [[-0.6, 0.22, '#c98aa0'], [-0.2, 0.84, '#9a9a8a'], [0.3, 0.5, '#d7a0b0'], [0.72, 0.3, '#b0b098'], [-0.78, 0.7, '#c090a8'], [0.1, 0.12, '#a8a090']];
  function underside(ctx, X, pts) {
    poly(ctx, pts); ctx.fillStyle = '#383c3e'; ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 0.6; ctx.stroke();
    var hb = -THK - 0.004;
    ctx.strokeStyle = '#2b2f31'; [0.28, 0.72].forEach(function (v) { var a = X(-0.86, v, hb), b = X(0.86, v, hb); ctx.lineWidth = 0.035 * T.hw(v); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); });
    var r0 = X(0, 0.05, hb), r1 = X(0, 0.95, hb); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(r0.x, r0.y); ctx.lineTo(r1.x, r1.y); ctx.stroke();
    GUM.forEach(function (g) { var p = X(g[0], g[1], hb), s = p.s; ctx.fillStyle = g[2]; ctx.beginPath(); ctx.ellipse(p.x, p.y, 2.2 * s, 1.1 * s, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(p.x - s, p.y - 0.5 * s, s * 0.8, 0.3 * s); });
    /* in marker, upside down to you now */
    var m = X(-0.35, 0.45, hb); ctx.save(); ctx.translate(m.x, m.y); ctx.scale(1, 0.5); ctx.rotate(Math.PI + 0.06); ctx.fillStyle = 'rgba(20,20,22,0.7)'; ctx.font = 'bold ' + (4 * m.s).toFixed(1) + 'px "Marker Felt", "Comic Sans MS", cursive'; ctx.textAlign = 'center'; ctx.fillText('DONT TRUST NICKY', 0, 0); ctx.restore();
    /* the tape: old grey duct tape, a lot of it, round something heavy */
    var dt = X(0.62, 0.78, hb - 0.01), ds = dt.s;
    ctx.fillStyle = '#8c8c86'; ctx.beginPath(); ctx.ellipse(dt.x, dt.y, 7 * ds, 3 * ds, 0.15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(60,60,56,0.7)'; ctx.lineWidth = 0.5; for (var i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(dt.x + i * 2.6 * ds - 1.5 * ds, dt.y - 2.6 * ds); ctx.lineTo(dt.x + i * 2.6 * ds + 1.5 * ds, dt.y + 2.6 * ds); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(dt.x - 5 * ds, dt.y - 1.6 * ds, 7 * ds, 0.6 * ds);
    T.tapeAt = { x: dt.x, y: dt.y, r: 8 * ds };
  }

  /* ---------------- every frame */
  T.tick = function (dt) {
    var h = Math.min(dt, 0.05), key, p, i;
    for (key in P) { p = P[key]; if (p.f) { flyTick(p, h); continue; } if (p.vy || p.jump > 0) { p.vy += 26 * h; p.jump -= p.vy * h * 2.2; if (p.jump <= 0) { p.jump = 0; if (Math.abs(p.vy) > 2.5 && TR.syn) clink(key, p); p.vy = Math.abs(p.vy) > 2.5 ? -p.vy * 0.28 : 0; } } if (p.mv) mvTick(p, h); }
    var r = P.rec; if (r.on && r.state === 'run' && room.power !== false && !r.dead) r.reel += h * 2.2;
    r.door += ((r.state === 'flip' ? 1 : 0) - r.door) * Math.min(1, h * 8);
    var cup = P.cup; if (cup.fresh > 0) { cup.fresh = Math.min(1, cup.fresh + h * 2); cup.steam += h; }
    if (T.spill && T.spill.r < T.spill.max) { T.spill.r += h * 9; }
    if (T.spill && T.spill.r >= T.spill.max * 0.8) T.spill.drip = Math.min(1, T.spill.drip + h * 0.15);
    for (i = 0; i < T.spills.length; i++) { var sp = T.spills[i]; if (sp.r < sp.max) sp.r += h * 10; }
    for (i = 0; i < T.photos.length; i++) { var o = T.photos[i]; if (o.f) { flyTick(o, h); continue; } if (o.mv) mvTick(o, h); if (o.t < 1) o.t = Math.min(1, o.t + h * 1.7); if (o.lift) o.lift.t += h; }
    for (i = 0; i < T.papers.length; i++) if (T.papers[i].f) flyTick(T.papers[i], h);
    for (i = 0; i < T.bits.length; i++) if (T.bits[i].f) flyTick(T.bits[i], h);
    if (T.card) { if (T.card.f) flyTick(T.card, h); else if (T.card.t < 1) T.card.t = Math.min(1, T.card.t + h * 2.2); }
    if (T.shake > 0) T.shake = Math.max(0, T.shake - h * 1.4);
    if (T.flip.st === 'flip') {
      T.flip.t += h / 0.9;
      if (!T.flip.launched && T.flip.t > 0.16) launch();
      if (T.flip.t >= 1) { T.flip.st = 'over'; T.flip.t = 1; crash(); if (T.onOver) T.onOver(); }
    }
    if (T.hands) handsTick(h);
  };
  function mvTick(o, h) { var m = o.mv; m.t += h / m.d; var e = ease(m.t); o.u = lerp(m.u0, m.u1, e); o.v = lerp(m.v0, m.v1, e); if (o.u0 != null) { o.u0 = o.u; o.v0 = o.v; } if (m.t >= 1) { o.mv = null; o.u = m.u1; o.v = m.v1; } }
  function crash() {
    if (room.jolt) room.jolt(3.2); if (TR.cam) TR.cam.kick(14);
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx + T.flip.sh * 150), t = ac.currentTime + 0.004;
    Y.noise(o, t, 0.5, 'lowpass', 2400, 160, 0.6, 1, 0.001); Y.tone(o, t, 0.9, 'sine', 90, 42, 0.7, 0.002);
    Y.tone(o, t, 2.4, 'triangle', 612, 600, 0.09, 0.002); Y.tone(o, t, 1.9, 'triangle', 1387, 1380, 0.05, 0.002); Y.tone(o, t, 1.4, 'sine', 2210, 2200, 0.025, 0.002);
    for (var i = 0; i < 6; i++) Y.noise(o, t + 0.05 + i * rnd(0.04, 0.09), 0.06, 'bandpass', rnd(1800, 4200), 1500, 2, 0.12, 0.001);
  }
  function clink(key, p) {
    var Y = TR.syn, ac = Y.ctx(); if (!ac) return; var at = T.at(key), o = Y.room(at.x), t = ac.currentTime + 0.005, k = clamp(Math.abs(p.vy) / 6, 0.1, 1);
    if (key === 'mug' || key === 'tray') { Y.tone(o, t, 0.12, 'triangle', 1900, 1700, 0.05 * k, 0.001); Y.noise(o, t, 0.03, 'highpass', 2500, 2500, 0.7, 0.08 * k); }
    else if (key === 'rec' || key === 'mic') { Y.noise(o, t, 0.05, 'bandpass', 900, 500, 1.2, 0.12 * k, 0.001); }
    else if (key === 'cup') { Y.noise(o, t, 0.04, 'bandpass', 1500, 1000, 1, 0.07 * k, 0.001); }
    else { Y.noise(o, t, 0.06, 'lowpass', 900, 400, 0.7, 0.12 * k, 0.001); }
  }

  /* ---------------- drawing the table and what's on it (after the detectives: it's in front of them) */
  T.draw = function (ctx) {
    var i, p, st = T.flip.st, floor = [], top = [];
    collect(floor, top);
    ctx.save();
    if (T.shake > 0) ctx.translate((Math.random() - 0.5) * T.shake * 2.4, (Math.random() - 0.5) * T.shake * 1.2);
    if (st === 'up') {
      /* whatever's already on the floor is behind the table from here (it fell off their side) */
      floor.forEach(function (q) { if (!q.fly) q.draw(ctx); });
      ctx.drawImage(cv, X0, Y0, TW, TH);
      /* dents from fists: a dark dish with a bright lip on the side the light's on */
      for (i = 0; i < T.dents.length; i++) { var d = T.dents[i]; p = T.pt(d.u, d.v); var r = d.r * p.s; ctx.fillStyle = 'rgba(20,22,24,0.32)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + r * 0.08, r, r * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(235,240,242,0.32)'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r * 0.42, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
      /* blood on the steel, when there's been some */
      for (i = 0; i < T.blood.length; i++) { var bd = T.blood[i]; p = T.pt(bd.u, bd.v); ctx.fillStyle = bd.milk ? 'rgba(246,244,236,' + bd.a.toFixed(2) + ')' : 'rgba(' + (96 + (i % 3) * 10) + ',6,4,' + bd.a.toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(p.x, p.y, bd.r * p.s, bd.r * p.s * 0.45, 0, 0, Math.PI * 2); ctx.fill(); }
      /* the coffee that went over: a brown lake, a run to the edge, drips off it */
      if (T.spill) { var sp = T.spill; p = T.pt(sp.u, sp.v); ctx.fillStyle = 'rgba(52,30,14,0.82)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, sp.r * p.s, sp.r * p.s * 0.4, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(p.x + sp.r * 0.6 * p.s, p.y + sp.r * 0.12, sp.r * 0.5 * p.s, sp.r * 0.25 * p.s, 0.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,230,200,0.12)'; ctx.beginPath(); ctx.ellipse(p.x - sp.r * 0.3 * p.s, p.y - sp.r * 0.1, sp.r * 0.35 * p.s, sp.r * 0.08 * p.s, 0.1, 0, Math.PI * 2); ctx.fill();
        if (sp.drip > 0) { var e0 = T.pt(sp.u + 0.08, 1); ctx.strokeStyle = 'rgba(52,30,14,0.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x + sp.r * 0.4, p.y); ctx.quadraticCurveTo(e0.x - 4, (p.y + e0.y) / 2, e0.x, e0.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(e0.x, e0.y); ctx.lineTo(e0.x, e0.y + 6 * sp.drip); ctx.stroke(); } }
      powerCord(ctx);
      top.sort(function (a, b) { return a.v - b.v; });
      top.forEach(function (q) { q.draw(ctx); });
      floor.forEach(function (q) { if (q.fly) q.draw(ctx); });
    } else {
      /* the floor's things first when the table's down there with them: the far side, then the table, then this side */
      floor.sort(function (a, b) { return a.v - b.v; });
      var behind = floor.filter(function (q) { return !q.fly && q.v < 0.55 && Math.abs(q.u - T.flip.sh) > 1; }), front = floor.filter(function (q) { return behind.indexOf(q) < 0; });
      floorSpills(ctx);
      behind.forEach(function (q) { q.draw(ctx); });
      drawSlab(ctx, st === 'over' ? 1 : ease(T.flip.t), T.flip.dir);
      front.forEach(function (q) { q.draw(ctx); });
      top.forEach(function (q) { q.draw(ctx); });
    }
    ctx.restore();
  };
  /* every drawable thing, sorted into on the floor (or flying) and on the table */
  function collect(floor, top) {
    var k;
    for (k in P) { if (!T.here(k) || P[k].held) continue; (function (k2) { var o = P[k2]; (o.floor || o.f ? floor : top).push({ v: o.v + (o.f ? 0.6 : 0), u: o.u, fly: !!o.f, draw: function (ctx) { drawProp(ctx, k2, o); } }); })(k); }
    T.photos.forEach(function (o) { if (o.gone) return; (o.floor || o.f ? floor : top).push({ v: o.v + (o.f ? 0.6 : 0) + 0.001, u: o.u, fly: !!o.f, draw: function (ctx) { polaroid(ctx, o); } }); });
    if (T.card) (T.card.floor || T.card.f ? floor : top).push({ v: (T.card.v || 0.5) + 0.002, u: T.card.u, fly: !!T.card.f, draw: bizcard });
    T.papers.forEach(function (o) { floor.push({ v: o.v + (o.f ? 0.6 : 0), u: o.u, fly: !!o.f, draw: function (ctx) { paper(ctx, o); } }); });
    T.bits.forEach(function (o) { floor.push({ v: o.v, u: o.u, fly: !!o.f, draw: function (ctx) { bit(ctx, o); } }); });
  }
  function drawProp(ctx, k, o) {
    var at = T.P(o.u, o.v, o.h || 0);
    if (o.floor || o.f) {
      ctx.save(); ctx.translate(at.x, at.y); ctx.rotate(o.f ? o.a || 0 : (o.a || 0) * 0.15); ctx.translate(-at.x, -at.y);
      if (o.floor && FLOOR_DRAW[k]) FLOOR_DRAW[k](ctx, o, at); else DRAW[k](ctx, o, at);
      ctx.restore();
    } else DRAW[k](ctx, o, at);
  }
  /* the recorder's power cord, from its back to the near edge of the table and down over it, to wherever it plugs in */
  function powerCord(ctx) {
    var r = P.rec; if (r.floor || r.f || r.gone) return;
    var a = T.at('rec'), e = T.pt(0.46, 1);
    ctx.strokeStyle = '#141414'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(a.x + 10 * a.s, a.y - 1); ctx.bezierCurveTo(a.x + 22, a.y + 30, e.x + 14, e.y - 40, e.x, e.y); ctx.lineTo(e.x - 1, e.y + 8); ctx.stroke();
  }
  function floorSpills(ctx) { for (var i = 0; i < T.spills.length; i++) { var s = T.spills[i], p = T.P(s.u, s.v, T.FLOOR); ctx.fillStyle = 'rgba(46,28,12,0.85)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, s.r * p.s, s.r * p.s * 0.36, 0.05, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,230,200,0.1)'; ctx.beginPath(); ctx.ellipse(p.x - s.r * 0.3 * p.s, p.y - s.r * 0.08 * p.s, s.r * 0.4 * p.s, s.r * 0.07 * p.s, 0, 0, Math.PI * 2); ctx.fill(); } }
  function shadow(ctx, x, y, w, k) { ctx.fillStyle = 'rgba(0,0,0,' + (0.28 * (k == null ? 1 : k)).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.32, 0, 0, Math.PI * 2); ctx.fill(); }
  var DRAW = {
    rec: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s, w = 30 * s, h = 14 * s, live = p.on && p.state === 'run' && room.power !== false && !p.dead;
      if (!p.f) shadow(ctx, at.x, at.y + 3 * s, w * 0.6, 1 - p.jump * 0.08);
      /* the body: the front face and the top */
      ctx.fillStyle = '#1c1d1e'; ctx.fillRect(x - w / 2, y - 2 * s, w, 5 * s);
      ctx.fillStyle = '#2d2f31'; ctx.beginPath(); ctx.moveTo(x - w / 2, y - 2 * s); ctx.lineTo(x + w / 2, y - 2 * s); ctx.lineTo(x + w / 2 - 2 * s, y - h * 0.62); ctx.lineTo(x - w / 2 + 2 * s, y - h * 0.62); ctx.closePath(); ctx.fill();
      /* the window, and the cassette in it: the tape winding off the left reel and onto the right one */
      var wx = x - w * 0.34, wy = y - h * 0.6, ww = w * 0.48, wh = h * 0.42;
      ctx.fillStyle = '#0d0e0f'; ctx.fillRect(wx, wy, ww, wh);
      if (p.state !== 'broken' && p.door < 0.6) {
        ctx.fillStyle = '#3a3632'; ctx.fillRect(wx + 0.5, wy + 0.4, ww - 1, wh - 0.8);
        ctx.fillStyle = '#d8d0b8'; ctx.fillRect(wx + 1, wy + 0.6, ww - 2, wh * 0.26);
        ctx.fillStyle = '#7a1f1a'; ctx.font = 'bold ' + (1.5 * s).toFixed(2) + 'px Arial'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(p.side || 'A', wx + 1.4, wy + 0.6);
        ctx.fillStyle = '#3a3630'; ctx.font = (1.1 * s).toFixed(2) + 'px Arial'; ctx.fillText('C90  ' + (p.label || ''), wx + 1.4 + 2 * s, wy + 0.9);
        var k = clamp((p.used || 0) / 45, 0, 1), cyr = wy + wh * 0.66, rxs = [wx + ww * 0.28, wx + ww * 0.72], rad = [(0.75 + 1.25 * (1 - k)) * s, (0.75 + 1.25 * k) * s];
        for (var ri = 0; ri < 2; ri++) {
          ctx.fillStyle = '#3d2618'; ctx.beginPath(); ctx.ellipse(rxs[ri], cyr, rad[ri], rad[ri] * 0.62, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#d9d2bf'; ctx.beginPath(); ctx.ellipse(rxs[ri], cyr, 0.62 * s, 0.4 * s, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#3a3630'; ctx.lineWidth = 0.35; for (var sp = 0; sp < 3; sp++) { var aa = p.reel * (ri ? 1 + (1 - k) * 0.6 : 1 + k * 0.6) + sp * 2.09; ctx.beginPath(); ctx.moveTo(rxs[ri], cyr); ctx.lineTo(rxs[ri] + Math.cos(aa) * 0.6 * s, cyr + Math.sin(aa) * 0.38 * s); ctx.stroke(); }
        }
      } else if (p.door >= 0.6) { ctx.fillStyle = '#1a1b1c'; ctx.fillRect(wx + 1, wy - wh * 0.4 * p.door, ww - 2, wh * 0.5); }
      /* the keys, play and record down while it records, the light */
      var keys = ['#565a5c', '#565a5c', '#565a5c', '#7a1f1a'];
      for (var i = 0; i < 4; i++) { var down = live && (i === 3 || i === 0); ctx.fillStyle = keys[i]; ctx.fillRect(x + w * 0.17 + i * 3 * s, y - h * 0.52 + (down ? 0.8 * s : 0), 2.4 * s, 2.1 * s); }
      ctx.fillStyle = live ? (Date.now() % 1000 < 600 ? '#ff3a28' : '#9a1c12') : '#2a1210'; ctx.beginPath(); ctx.arc(x + w * 0.42, y - h * 0.2, 0.8 * s, 0, Math.PI * 2); ctx.fill();
      if (live) { ctx.fillStyle = 'rgba(255,60,40,0.18)'; ctx.beginPath(); ctx.arc(x + w * 0.42, y - h * 0.2, 2.6 * s, 0, Math.PI * 2); ctx.fill(); }
      /* the counter: three white wheels in a black slot, climbing */
      var cn = ('00' + (Math.floor(p.count || 0) % 1000)).slice(-3);
      ctx.fillStyle = '#060606'; ctx.fillRect(x + w * 0.17, y - h * 0.22, 7.4 * s, 2.3 * s);
      ctx.fillStyle = '#e8e4d8'; ctx.font = 'bold ' + (1.9 * s).toFixed(2) + 'px "Courier New", monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(cn, x + w * 0.17 + 0.6 * s, y - h * 0.22 + 0.25 * s);
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x - w / 2 + 2 * s, y - h * 0.62, w - 4 * s, 0.5);
      ctx.fillStyle = 'rgba(200,200,190,0.5)'; ctx.font = (2 * s).toFixed(2) + 'px Arial'; ctx.textBaseline = 'alphabetic'; ctx.fillText('MARANTZ', x - w / 2 + 2 * s, y + 1.8 * s);
      if (p.state === 'broken') {
        /* the case split across the window, the cassette half out of it, the tape spilling */
        ctx.strokeStyle = 'rgba(200,205,205,0.6)'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(x - w * 0.3, y - h * 0.62); ctx.lineTo(x - w * 0.08, y - h * 0.3); ctx.lineTo(x + w * 0.05, y - h * 0.5); ctx.lineTo(x + w * 0.2, y + 2 * s); ctx.stroke();
        ctx.fillStyle = '#3a3632'; ctx.save(); ctx.translate(x - w * 0.12, y - h * 0.62); ctx.rotate(-0.4); ctx.fillRect(-5 * s, -2.5 * s, 10 * s, 4.5 * s); ctx.restore();
        ctx.strokeStyle = '#4a2e1c'; ctx.lineWidth = 0.6 * s; ctx.beginPath(); ctx.moveTo(x - w * 0.12, y - h * 0.5); ctx.bezierCurveTo(x - w * 0.4, y + 2 * s, x + w * 0.1, y + 6 * s, x - w * 0.3, y + 9 * s); ctx.bezierCurveTo(x - w * 0.6, y + 11 * s, x - w * 0.1, y + 13 * s, x - w * 0.5, y + 12 * s); ctx.stroke();
      }
      /* stage 4c: where the round went through it */
      if (p.holes) { ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.arc(x - w * 0.05, y - h * 0.35, 1.3 * s, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(200,200,200,0.5)'; ctx.lineWidth = 0.3; for (var hk = 0; hk < 5; hk++) { var ha = hk * 1.3; ctx.beginPath(); ctx.moveTo(x - w * 0.05, y - h * 0.35); ctx.lineTo(x - w * 0.05 + Math.cos(ha) * 3 * s, y - h * 0.35 + Math.sin(ha) * 2 * s); ctx.stroke(); } }
      /* the cable to the mic, while they're both up there */
      if (!p.f && !p.floor && !P.mic.floor && !P.mic.f && T.flip.st === 'up') { var m = T.at('mic'); ctx.strokeStyle = '#111'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo((x + m.x) / 2, Math.max(y, m.y) + 4, m.x, m.y); ctx.stroke(); }
    },
    mic: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) shadow(ctx, at.x, at.y + 1, 4 * s);
      ctx.fillStyle = '#18191a'; ctx.beginPath(); ctx.ellipse(x, y, 4 * s, 1.6 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2b2c2d'; ctx.lineWidth = 0.9 * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 1.2 * s, y - 9 * s); ctx.stroke();
      ctx.fillStyle = '#2f3132'; ctx.save(); ctx.translate(x - 1.4 * s, y - 10.5 * s); ctx.rotate(-0.3); ctx.fillRect(-1.4 * s, -3.6 * s, 2.8 * s, 6 * s); ctx.fillStyle = '#5a5d5f'; for (var i = 0; i < 4; i++) ctx.fillRect(-1.2 * s, -3.2 * s + i * 1.2 * s, 2.4 * s, 0.4 * s); ctx.restore();
    },
    mug: function (ctx, p, at) { mug(ctx, at.x, at.y - p.jump * at.s, at.s, 1); if (!p.f) shadow(ctx, at.x, at.y + 1, 4.5 * at.s, 0.5); },
    cup: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (p.spilt) { cupOnSide(ctx, x, y, s); return; }
      if (!p.f) shadow(ctx, x, at.y + 1.5, 4 * s);
      ctx.fillStyle = '#ece8de'; ctx.beginPath(); ctx.moveTo(x - 3.8 * s, y - 10 * s); ctx.lineTo(x + 3.8 * s, y - 10 * s); ctx.lineTo(x + 2.8 * s, y); ctx.lineTo(x - 2.8 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.moveTo(x + 1 * s, y - 10 * s); ctx.lineTo(x + 3.8 * s, y - 10 * s); ctx.lineTo(x + 2.8 * s, y); ctx.lineTo(x + 0.8 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#d6d0c3'; ctx.beginPath(); ctx.ellipse(x, y - 10 * s, 3.8 * s, 1.2 * s, 0, 0, Math.PI * 2); ctx.fill();
      /* the coffee: cold has a skin on it, fresh steams, gone is a brown ring at the bottom */
      if (p.empty) { ctx.fillStyle = '#e4dfd2'; ctx.beginPath(); ctx.ellipse(x, y - 9.8 * s, 3.2 * s, 0.9 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(70,40,18,0.5)'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.ellipse(x, y - 9.6 * s, 2.2 * s, 0.55 * s, 0, 0, Math.PI * 2); ctx.stroke(); return; }
      ctx.fillStyle = p.fresh > 0 ? '#3d220e' : '#2c1a0b'; ctx.beginPath(); ctx.ellipse(x, y - 9.8 * s, 3.2 * s, 0.9 * s, 0, 0, Math.PI * 2); ctx.fill();
      if (!p.fresh) { ctx.fillStyle = 'rgba(160,130,100,0.18)'; ctx.beginPath(); ctx.ellipse(x - 0.8 * s, y - 9.9 * s, 1.6 * s, 0.4 * s, 0.2, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.strokeStyle = 'rgba(230,230,225,0.16)'; ctx.lineWidth = 1; for (var i = 0; i < 2; i++) { var ph = p.steam * 1.4 + i * 2; ctx.beginPath(); ctx.moveTo(x - 1 + i * 2, y - 11 * s); ctx.bezierCurveTo(x - 3 + Math.sin(ph) * 2, y - 15 * s, x + 2 + Math.cos(ph) * 2, y - 18 * s, x + Math.sin(ph * 0.7) * 3, y - 23 * s); ctx.stroke(); } }
    },
    file: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s, n = Math.max(0, Math.min(14, p.docs)), th = (1.4 + n * 0.55) * s, w = 34 * s, h = 13 * s;
      if (!p.f) shadow(ctx, x, at.y + 2, w * 0.55);
      /* the stack: paper edges, a photo sticking out, the folder over it */
      ctx.fillStyle = '#c9b98f'; ctx.fillRect(x - w / 2, y - th, w, th);
      ctx.fillStyle = '#e9e5da'; for (var i = 0; i < n; i++) ctx.fillRect(x - w / 2 + 1 + (i % 3) * 0.6, y - th + 0.5 + i * 0.55 * s, w - 2 - (i % 2) * 1.5, 0.35 * s);
      ctx.fillStyle = '#d4c49a'; ctx.beginPath(); ctx.moveTo(x - w / 2, y - th); ctx.lineTo(x + w / 2, y - th); ctx.lineTo(x + w / 2 - 3 * s, y - th - h); ctx.lineTo(x - w / 2 + 3 * s, y - th - h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#c3b183'; ctx.fillRect(x - w / 2 + 6 * s, y - th - h - 1.6 * s, 10 * s, 1.8 * s);
      if (p.docs > 4) { ctx.fillStyle = '#f2f0ea'; ctx.save(); ctx.translate(x + w * 0.18, y - th - h * 0.55); ctx.rotate(0.2); ctx.fillRect(-4 * s, -3 * s, 8 * s, 6 * s); ctx.fillStyle = '#3a3430'; ctx.fillRect(-3.3 * s, -2.4 * s, 6.6 * s, 4 * s); ctx.restore(); }
      ctx.fillStyle = '#fbf8ee'; ctx.fillRect(x - w * 0.28, y - th - h * 0.62, w * 0.36, h * 0.3);
      ctx.fillStyle = '#1e1c18'; ctx.font = 'bold ' + (2.2 * s).toFixed(2) + 'px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(p.label || 'CASE', x - w * 0.1, y - th - h * 0.43);
      ctx.fillStyle = 'rgba(160,30,24,0.8)'; ctx.font = 'bold ' + (2.6 * s).toFixed(2) + 'px Arial'; ctx.fillText(p.docs > 6 ? 'HOMICIDE' : 'OPEN', x + w * 0.24, y - th - h * 0.2);
      ctx.strokeStyle = '#9aa0a3'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x - w * 0.38, y - th - h + 0.5); ctx.lineTo(x - w * 0.38, y - th - h + 4 * s); ctx.stroke();
      /* coffee through it: the folder gone dark in blooms, the paper edges brown */
      if (p.soak > 0.02) { var k = clamp(p.soak, 0, 1); ctx.fillStyle = 'rgba(74,44,18,' + (0.55 * k).toFixed(3) + ')'; [[-0.2, 0.5, 9], [0.15, 0.35, 7], [0.32, 0.7, 6], [-0.36, 0.3, 5]].forEach(function (b, bi) { if (bi / 4 > k + 0.1) return; ctx.beginPath(); ctx.ellipse(x + b[0] * w, y - th - h * b[1], b[2] * s * k, b[2] * s * k * 0.45, 0.2, 0, Math.PI * 2); ctx.fill(); }); ctx.fillStyle = 'rgba(90,56,24,' + (0.5 * k).toFixed(3) + ')'; ctx.fillRect(x - w / 2, y - th, w, th); }
      /* a bite out of the corner, where somebody ate a page and took some folder with it */
      if (p.bite) { ctx.fillStyle = '#7d8283'; for (var b = 0; b < 3; b++) { ctx.beginPath(); ctx.arc(x + w / 2 - 3.5 * s - b * 2.2 * s, y - th - h + 0.3, 1.3 * s, 0, Math.PI); ctx.fill(); } }
    },
    tray: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) shadow(ctx, x, at.y + 1, 6 * s, 0.6);
      ctx.fillStyle = '#5c4a30'; ctx.beginPath(); ctx.ellipse(x, y, 6 * s, 2.4 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2b2218'; ctx.beginPath(); ctx.ellipse(x, y - 0.5, 4.4 * s, 1.6 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8e2d2'; ctx.save(); ctx.translate(x - 1.5 * s, y - 0.8); ctx.rotate(-0.3); ctx.fillRect(0, 0, 4 * s, 0.9 * s); ctx.fillStyle = '#c98a3c'; ctx.fillRect(3 * s, 0, 1 * s, 0.9 * s); ctx.restore();
      ctx.fillStyle = '#dcd6c6'; ctx.save(); ctx.translate(x + 0.5 * s, y - 0.2); ctx.rotate(0.5); ctx.fillRect(0, 0, 3 * s, 0.8 * s); ctx.restore();
    },
    pen: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x - 3.4 * s, y + 0.4, 7 * s, 0.9 * s); }
      ctx.save(); ctx.translate(x, y); ctx.rotate(p.rot == null ? (p.rot = rnd(-0.5, 0.5)) : p.rot);
      ctx.fillStyle = '#e9e6dc'; ctx.fillRect(-3.6 * s, -0.55 * s, 6.2 * s, 1.1 * s);
      ctx.fillStyle = '#1c3a7a'; ctx.fillRect(1.6 * s, -0.65 * s, 2.2 * s, 1.3 * s); ctx.fillRect(-3.6 * s, -0.35 * s, 0.6 * s, 0.7 * s);
      ctx.fillStyle = '#9a9a92'; ctx.beginPath(); ctx.moveTo(-3.6 * s, -0.4 * s); ctx.lineTo(-4.5 * s, 0); ctx.lineTo(-3.6 * s, 0.4 * s); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fillRect(-3 * s, -0.5 * s, 4.4 * s, 0.25 * s);
      ctx.restore();
    },
    /* stage 4b. a detective's badge in its leather wallet, flipped open: the gold shield, the ID card opposite */
    badge: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) shadow(ctx, x, y + 1.5 * s, 6 * s, 0.8);
      ctx.save(); ctx.translate(x, y); ctx.rotate((p.a || 0) * 0.3 - 0.1); ctx.scale(1, 0.62);
      ctx.fillStyle = '#2a1a10'; ctx.fillRect(-6.5 * s, -4.5 * s, 13 * s, 8.5 * s);
      ctx.fillStyle = '#3a2416'; ctx.fillRect(-6.2 * s, -4.2 * s, 6 * s, 7.9 * s);
      ctx.fillStyle = '#e8e2d0'; ctx.fillRect(0.6 * s, -3.6 * s, 5.2 * s, 6.8 * s); ctx.fillStyle = '#5a5a5a'; ctx.fillRect(1.2 * s, -2.8 * s, 2 * s, 2.4 * s); ctx.fillStyle = 'rgba(30,30,30,0.5)'; ctx.fillRect(3.6 * s, -2.6 * s, 1.8 * s, 0.4 * s); ctx.fillRect(1.2 * s, 0.6 * s, 4 * s, 0.4 * s); ctx.fillRect(1.2 * s, 1.6 * s, 3 * s, 0.4 * s);
      ctx.fillStyle = '#d9b040'; ctx.beginPath(); ctx.moveTo(-3.2 * s, -3.6 * s); ctx.lineTo(-0.8 * s, -2.6 * s); ctx.lineTo(-1.1 * s, 0.8 * s); ctx.lineTo(-3.2 * s, 3 * s); ctx.lineTo(-5.3 * s, 0.8 * s); ctx.lineTo(-5.6 * s, -2.6 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#a07e22'; ctx.beginPath(); ctx.arc(-3.2 * s, -0.5 * s, 1.1 * s, 0, Math.PI * 2); ctx.fill();
      if (Math.sin(performance.now() / 700) > 0.9) { ctx.fillStyle = 'rgba(255,255,240,0.9)'; ctx.fillRect(-4.4 * s, -2.4 * s, 0.8 * s, 0.8 * s); }
      ctx.restore();
    },
    /* the rookie's keys: a ring, a car key, a little plastic tag his mother put on it (HOME) */
    rkeys: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) shadow(ctx, x, y + 1 * s, 5 * s, 0.6);
      ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.62);
      ctx.strokeStyle = '#c3c8ca'; ctx.lineWidth = 0.7 * s; ctx.beginPath(); ctx.arc(0, 0, 2 * s, 0, Math.PI * 2); ctx.stroke();
      [[-0.5, '#c9a646'], [0.4, '#b9bec0'], [1.3, '#9da2a4'], [2.2, '#1a1a1a']].forEach(function (kk) { ctx.save(); ctx.rotate(kk[0]); ctx.fillStyle = kk[1]; ctx.fillRect(-0.5 * s, 1.8 * s, 1 * s, 4.6 * s); ctx.fillRect(-0.5 * s, 5.4 * s, 1.8 * s, 0.6 * s); ctx.restore(); });
      ctx.fillStyle = '#e04a8a'; ctx.fillRect(-5.6 * s, -1.2 * s, 3.4 * s, 2.2 * s); ctx.fillStyle = '#fff'; ctx.font = (1.2 * s).toFixed(2) + 'px Arial'; ctx.textAlign = 'center'; ctx.fillText('HOME', -3.9 * s, 0.5 * s);
      if (Math.sin(performance.now() / 600) > 0.92) { ctx.fillStyle = 'rgba(255,255,240,0.9)'; ctx.fillRect(1 * s, -1.6 * s, 0.8 * s, 0.8 * s); }
      ctx.restore();
    },
    /* a note on lined paper folded once, slid across; when it's got the key taped to the back you can see the tape */
    note: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) shadow(ctx, x, y + 1 * s, 6 * s, 0.6);
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.06 + (p.a || 0) * 0.2); ctx.scale(1, 0.62);
      ctx.fillStyle = '#fbfaf2'; ctx.fillRect(-6 * s, -4 * s, 12 * s, 8 * s);
      ctx.fillStyle = 'rgba(60,90,170,0.4)'; for (var i = 0; i < 5; i++) ctx.fillRect(-6 * s, -2.6 * s + i * 1.4 * s, 12 * s, 0.22 * s);
      ctx.fillStyle = 'rgba(200,40,40,0.5)'; ctx.fillRect(-4.4 * s, -4 * s, 0.25 * s, 8 * s);
      ctx.fillStyle = 'rgba(20,20,30,0.8)'; for (i = 0; i < 3; i++) ctx.fillRect(-3.6 * s, -2.4 * s + i * 1.4 * s, (7 - i * 1.6) * s, 0.5 * s);
      if (p.key) { ctx.fillStyle = 'rgba(230,220,180,0.75)'; ctx.fillRect(2 * s, 1.4 * s, 4.6 * s, 2 * s); ctx.fillStyle = '#9da2a4'; ctx.fillRect(2.8 * s, 2 * s, 3 * s, 0.6 * s); }
      ctx.restore();
    },
    /* stage 4c: Barry Glick's briefcase, tan, scuffed, a sticker on it (it's his bus bench); open, the lid up */
    case: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s, w = 13 * s, h = 9 * s;
      if (!p.f) shadow(ctx, x, y + 1.5 * s, w * 0.7, 0.8);
      ctx.save(); ctx.translate(x, y); ctx.rotate(0.05);
      if (p.open) {
        ctx.fillStyle = '#6e5228'; ctx.fillRect(-w, -h * 1.5, w * 2, h * 1.1);
        ctx.fillStyle = '#e9dfc6'; ctx.fillRect(-w * 0.9, -h * 1.4, w * 1.8, h * 0.9);
        ctx.fillStyle = 'rgba(40,30,20,0.4)'; for (var i = 0; i < 4; i++) ctx.fillRect(-w * 0.8, -h * 1.25 + i * h * 0.2, w * (1.2 - i * 0.15), 0.4 * s);
      }
      ctx.fillStyle = '#8a6a3a'; ctx.fillRect(-w, -h * 0.4, w * 2, h * 0.9);
      ctx.fillStyle = '#6e5228'; ctx.fillRect(-w, -h * 0.4, w * 2, h * 0.14);
      ctx.strokeStyle = '#3a2a14'; ctx.lineWidth = 0.5 * s; ctx.strokeRect(-w, -h * 0.4, w * 2, h * 0.9);
      ctx.fillStyle = '#d9b040'; ctx.fillRect(-w * 0.6, -h * 0.34, 1.6 * s, 1 * s); ctx.fillRect(w * 0.5, -h * 0.34, 1.6 * s, 1 * s);
      ctx.fillStyle = '#f2d34a'; ctx.fillRect(-w * 0.3, -h * 0.05, w * 0.6, h * 0.32); ctx.fillStyle = '#1a1a1a'; ctx.font = 'bold ' + (1.3 * s).toFixed(2) + 'px Arial'; ctx.textAlign = 'center'; ctx.fillText('GLICK', 0, h * 0.18);
      ctx.restore();
    },
    /* a gun, put down on the steel, pointed at nobody */
    gun: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) shadow(ctx, x, y + 1 * s, 6 * s, 0.6);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-0.3); ctx.scale(1, 0.6);
      var nick = p.kind === 'compact', rev = p.kind === 'revolver' || p.kind === 'snub';
      ctx.fillStyle = nick ? '#b8bcc0' : '#1b1c1f'; ctx.fillRect(-6 * s, -1.2 * s, rev ? 7 * s : 10 * s, 2.4 * s);
      if (rev) { ctx.fillStyle = '#2a2b2f'; ctx.beginPath(); ctx.arc(1.5 * s, 0, 2 * s, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = p.kind === 'revolver' ? '#5a4a3a' : '#0d0d0f'; ctx.save(); ctx.translate(-5 * s, 1 * s); ctx.rotate(0.5); ctx.fillRect(-1.2 * s, 0, 2.6 * s, 4.6 * s); ctx.restore();
      ctx.restore();
    },
    /* a tarot card, face up: a crowned refrigerator */
    tarot: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (!p.f) shadow(ctx, x, y + 1 * s, 4 * s, 0.6);
      ctx.save(); ctx.translate(x, y); ctx.rotate(-0.15 + (p.a || 0) * 0.2); ctx.scale(1, 0.62);
      ctx.fillStyle = '#f2e6c8'; ctx.fillRect(-3.4 * s, -5.6 * s, 6.8 * s, 11.2 * s); ctx.strokeStyle = '#7a4a1a'; ctx.lineWidth = 0.35 * s; ctx.strokeRect(-2.9 * s, -5.1 * s, 5.8 * s, 10.2 * s);
      ctx.fillStyle = '#5a2a5a'; ctx.fillRect(-1.4 * s, -3 * s, 2.8 * s, 5 * s); ctx.fillStyle = '#f2e6c8'; ctx.fillRect(-1.4 * s, -1.4 * s, 2.8 * s, 0.25 * s);
      ctx.fillStyle = '#d9b040'; ctx.beginPath(); ctx.moveTo(-1.2 * s, -3.2 * s); ctx.lineTo(-0.6 * s, -4.4 * s); ctx.lineTo(0, -3.4 * s); ctx.lineTo(0.6 * s, -4.4 * s); ctx.lineTo(1.2 * s, -3.2 * s); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  };
  /* on the floor: the cup on its side in what it held, the mug in pieces, the file splayed open, the ashtray upside down */
  function cupOnSide(ctx, x, y, s) {
    ctx.save(); ctx.translate(x + 3 * s, y); ctx.rotate(1.25);
    ctx.fillStyle = '#ece8de'; ctx.beginPath(); ctx.moveTo(-3.6 * s, -5 * s); ctx.lineTo(3.6 * s, -5 * s); ctx.lineTo(2.6 * s, 5 * s); ctx.lineTo(-2.6 * s, 5 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 0.4; ctx.stroke(); ctx.fillStyle = '#3b2412'; ctx.beginPath(); ctx.ellipse(0, -5 * s, 3.6 * s, 1.1 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  var FLOOR_DRAW = {
    cup: function (ctx, p, at) { cupOnSide(ctx, at.x, at.y, at.s); },
    mug: function (ctx, p, at) { var s = at.s; ctx.fillStyle = '#e7e3d8'; ctx.beginPath(); ctx.moveTo(at.x - 3 * s, at.y); ctx.lineTo(at.x - 1 * s, at.y - 4 * s); ctx.lineTo(at.x + 2 * s, at.y - 3.4 * s); ctx.lineTo(at.x + 3.2 * s, at.y); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1f3561'; ctx.beginPath(); ctx.arc(at.x, at.y - 1.8 * s, 1.2 * s, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#e7e3d8'; ctx.lineWidth = 1 * s; ctx.beginPath(); ctx.arc(at.x + 5 * s, at.y - 1 * s, 1.6 * s, 0.4, 3.6); ctx.stroke(); },
    file: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y;
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x, y + 1, 20 * s, 3.4 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d4c49a'; ctx.beginPath(); ctx.moveTo(x - 19 * s, y); ctx.lineTo(x - 1 * s, y + 1); ctx.lineTo(x + 1 * s, y - 6 * s); ctx.lineTo(x - 16 * s, y - 7 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#cdbd92'; ctx.beginPath(); ctx.moveTo(x + 1 * s, y + 1); ctx.lineTo(x + 19 * s, y - 1); ctx.lineTo(x + 16 * s, y - 7.5 * s); ctx.lineTo(x + 1 * s, y - 6 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#eeebe2'; ctx.fillRect(x + 3 * s, y - 6 * s, 11 * s, 5 * s);
      ctx.fillStyle = 'rgba(30,30,30,0.45)'; for (var i = 0; i < 4; i++) ctx.fillRect(x + 4 * s, y - 5.3 * s + i * 1.1 * s, 8 * s - (i % 2) * 2 * s, 0.3 * s);
      if (p.soak > 0.02) { ctx.fillStyle = 'rgba(74,44,18,' + (0.5 * p.soak).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(x - 4 * s, y - 3 * s, 9 * s, 3 * s, 0.1, 0, Math.PI * 2); ctx.fill(); }
    },
    tray: function (ctx, p, at) { var s = at.s; ctx.fillStyle = '#4c3c26'; ctx.beginPath(); ctx.ellipse(at.x, at.y - 1.2 * s, 6 * s, 2.4 * s, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = '#5c4a30'; ctx.fillRect(at.x - 6 * s, at.y - 1.2 * s, 12 * s, 1.2 * s); },
    rec: function (ctx, p, at) { ctx.save(); ctx.translate(at.x, at.y); ctx.rotate(p.a ? p.a * 0.1 : 0.12); ctx.translate(-at.x, -at.y); DRAW.rec(ctx, p, at); ctx.restore(); }
  };
  /* a page from the file, in the air or on the floor */
  function paper(ctx, o) {
    var p = T.P(o.u, o.v, o.h || 0), s = p.s, w = 9 * s * (o.w || 1), h = 11.5 * s * (o.w || 1);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(o.a || 0); ctx.scale(1, o.f ? 0.4 + 0.6 * Math.abs(Math.sin((o.f.ph || 0) * 0.7)) : 0.36);
    ctx.fillStyle = o.soak ? '#cdb994' : '#efece3'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = 'rgba(30,30,30,0.4)'; for (var i = 0; i < 6; i++) ctx.fillRect(-w / 2 + 1.2 * s, -h / 2 + 1.6 * s + i * 1.5 * s, w - 2.4 * s - (i % 3) * 1.4 * s, 0.32 * s);
    ctx.restore();
  }
  function bit(ctx, o) {
    var p = T.P(o.u, o.v, o.h || 0), s = p.s * (o.sz || 1);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(o.a || 0);
    if (o.bit === 'shard') { ctx.fillStyle = '#e7e3d8'; ctx.beginPath(); ctx.moveTo(-1.4 * s, 0); ctx.lineTo(0, -1.2 * s); ctx.lineTo(1.5 * s, 0.3 * s); ctx.closePath(); ctx.fill(); }
    else if (o.bit === 'gcard') { ctx.fillStyle = '#3d1f5c'; ctx.fillRect(-4 * s, -1.4 * s, 8 * s, 2.8 * s); ctx.fillStyle = '#f7f3e8'; ctx.fillRect(-3.6 * s, -1.1 * s, 7.2 * s, 2.2 * s); ctx.fillStyle = '#3d1f5c'; ctx.fillRect(-3 * s, -0.7 * s, 4 * s, 0.5 * s); }
    else if (o.bit === 'butt') { ctx.fillStyle = '#e8e2d2'; ctx.fillRect(-1.4 * s, -0.4 * s, 2.2 * s, 0.8 * s); ctx.fillStyle = '#c98a3c'; ctx.fillRect(0.6 * s, -0.4 * s, 0.8 * s, 0.8 * s); }
    else { ctx.fillStyle = 'rgba(120,118,112,0.7)'; ctx.beginPath(); ctx.arc(0, 0, 0.6 * s, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  /* a mug: white, chipped, the precinct's crest; drawn on the table and in a detective's hand */
  function mug(ctx, x, y, s, k) {
    ctx.fillStyle = '#e7e3d8'; ctx.fillRect(x - 3.4 * s, y - 8 * s, 6.8 * s, 8 * s);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x + 1 * s, y - 8 * s, 2.4 * s, 8 * s);
    ctx.strokeStyle = '#e7e3d8'; ctx.lineWidth = 1.1 * s; ctx.beginPath(); ctx.arc(x + 3.8 * s, y - 4.6 * s, 2 * s, -1.3, 1.3); ctx.stroke();
    ctx.fillStyle = '#d7d2c5'; ctx.beginPath(); ctx.ellipse(x, y - 8 * s, 3.4 * s, 1 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a170a'; ctx.beginPath(); ctx.ellipse(x, y - 7.9 * s, 2.8 * s, 0.7 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f3561'; ctx.beginPath(); ctx.arc(x - 1 * s, y - 4 * s, 1.6 * s, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#c9a646'; ctx.beginPath(); ctx.arc(x - 1 * s, y - 4 * s, 0.6 * s, 0, Math.PI * 2); ctx.fill();
  }
  T.mug = mug;
  /* a polaroid: thick white border, thicker at the bottom where somebody wrote on it in marker. torn in half, soaked
     brown, turned face down (the back says EVIDENCE), or held up off the table */
  function polaroid(ctx, o) {
    var r = rect(o), im = image(o.ph);
    var lift = o.lift ? Math.sin(clamp(o.lift.t / 1.6, 0, 1) * Math.PI) : 0;
    ctx.save(); ctx.translate(r.x, r.y - lift * 40); ctx.rotate(r.a * (1 - lift)); ctx.scale(1 + lift * 0.4, (o.f ? 0.5 + 0.5 * Math.abs(Math.sin((o.f.ph || 0) * 0.6)) : o.floor ? 0.5 : 0.62) + lift * 0.38);
    var w = PW * r.s, h = PH * r.s;
    if (o.torn) {
      /* two halves, a ragged line between them, pulled apart */
      [-1, 1].forEach(function (sd) { ctx.save(); ctx.translate(sd * 2.2 * r.s, sd * 0.8 * r.s); ctx.rotate(sd * 0.09); ctx.beginPath(); ctx.moveTo(sd * w / 2, -h / 2); ctx.lineTo(0, -h / 2); for (var j = 0; j <= 8; j++) ctx.lineTo((j % 2 ? 1.1 : -1.1) * r.s, -h / 2 + h * j / 8); ctx.lineTo(sd * w / 2, h / 2); ctx.closePath(); ctx.clip(); face(ctx, o, im, w, h, r); ctx.restore(); });
    } else face(ctx, o, im, w, h, r);
    ctx.restore();
  }
  function face(ctx, o, im, w, h, r) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-w / 2 + 1, -h / 2 + 1.6, w, h);
    ctx.fillStyle = '#f1eee6'; ctx.fillRect(-w / 2, -h / 2, w, h);
    if (o.down) {
      /* the back: the lab's sticker, a number in red, somebody's initials */
      ctx.fillStyle = '#e4e0d4'; ctx.fillRect(-w / 2 + 1, -h / 2 + 1, w - 2, h - 2);
      ctx.strokeStyle = 'rgba(160,30,24,0.7)'; ctx.lineWidth = 0.6; ctx.strokeRect(-w * 0.32, -h * 0.18, w * 0.64, h * 0.22);
      ctx.fillStyle = 'rgba(160,30,24,0.8)'; ctx.font = 'bold ' + (2.6 * r.s).toFixed(2) + 'px Arial'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('EVIDENCE', 0, -h * 0.07);
      ctx.fillStyle = '#26303f'; ctx.font = (2.4 * r.s).toFixed(2) + 'px "Marker Felt", "Comic Sans MS", cursive'; ctx.fillText('#' + (o.n || '') + ' ' + String(o.ph.short || '').slice(0, 10), 0, h * 0.2);
      return;
    }
    var iw = w - 3 * r.s, ih = iw;
    if (im) ctx.drawImage(im, -iw / 2, -h / 2 + 1.5 * r.s, iw, ih); else { ctx.fillStyle = '#1b1715'; ctx.fillRect(-iw / 2, -h / 2 + 1.5 * r.s, iw, ih); }
    ctx.fillStyle = 'rgba(255,240,210,0.06)'; ctx.fillRect(-iw / 2, -h / 2 + 1.5 * r.s, iw, ih);
    ctx.fillStyle = '#26303f'; ctx.font = 'bold ' + (2.9 * r.s).toFixed(2) + 'px "Marker Felt", "Segoe Print", "Comic Sans MS", cursive'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(o.ph.short || '').slice(0, 18), 0, h / 2 - 3.1 * r.s);
    if (o.soak > 0.02) { var g = ctx.createRadialGradient(-w * 0.1, h * 0.05, 1, -w * 0.1, h * 0.05, w * 0.75); g.addColorStop(0, 'rgba(70,40,16,' + (0.7 * o.soak).toFixed(3) + ')'); g.addColorStop(0.7, 'rgba(90,56,24,' + (0.45 * o.soak).toFixed(3) + ')'); g.addColorStop(1, 'rgba(90,56,24,0)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); }
    if (o.ph.seen === false) { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(-w / 2, -h / 2, w, h); }
  }

  /* ---------------- your hands: two forearms in from the bottom, cuffed together, chained to the bar */
  var HN = T.hands = { x: 0, y: 0, tx: 0, ty: 0, flinch: 0, bang: 0, clench: 0, tremble: 0, tap: 0, look: null, inj: { L: [], R: [] }, blood: 0, sleeve: '#2a2b2e', go: null, strain: null, holding: null, loose: 0 };
  T.setYou = function (o) {
    /* what's on them: where they hit you (the hands and arms), and how much of tonight is still on your knuckles */
    HN.inj = { L: [], R: [] }; HN.blood = clamp(o.blood || 0, 0, 1); HN.tremble = o.hp != null && o.hp < 45 ? (45 - o.hp) / 45 : 0; HN.sleeve = o.sleeve || HN.sleeve; HN.skin = o.skin || [24, 30, 62];
    (o.hits || []).forEach(function (h) { var w = String(h.where || ''); var side = /left/.test(w) ? 'L' : /right/.test(w) ? 'R' : null; if (!side) return; if (/hand/.test(w)) HN.inj[side].push('hand'); else if (/arm|forearm/.test(w)) HN.inj[side].push('arm'); });
  };
  T.pointer = function (x, y) { HN.look = { x: x, y: y }; };
  /* banging your cuffs on the table (on the floor, after it's gone over) */
  T.bang = function () {
    if (HN.bang > 0.2) return false;
    HN.bang = 1; T.bangs++;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.cx), t = ac.currentTime + 0.11; Y.noise(o, t, 0.1, 'lowpass', 700, 220, 0.8, 0.45, 0.001); Y.tone(o, t, 0.25, 'sine', 140, 90, 0.18, 0.002); for (var i = 0; i < 5; i++) Y.noise(o, t + 0.02 + i * 0.035, 0.03, 'bandpass', 3400 + i * 300, 2800, 3, 0.08, 0.001); }
    setTimeout(function () { T.slam(T.cx, T.yN - 14, 0.45); if (TR.cam) TR.cam.kick(1.2); }, 110);
    return true;
  };
  /* reaching for something: the hands go toward it as far as the chain allows, and come back */
  T.reachFor = function (x, y, dur) { var a = anchor(); HN.go = { dx: clamp(x - a.x, -46, 46), dy: clamp(y - a.y + 20, -44, 34), t: 0, d: dur || 0.7 }; };
  /* too far: the chain goes tight an inch short, and stays there a second, shaking */
  T.strain = function (x, y) { var a = anchor(); HN.strain = { dx: clamp((x - a.x) * 0.35, -18, 18), dy: clamp((y - a.y) * 0.25, -12, 0), t: 0 }; };
  function anchor() {
    if (T.over()) { var c = T.handsUV(), p = T.P(c.u, c.v, T.FLOOR); return { x: p.x, y: p.y - 14, rot: T.flip.dir * -0.22, k: 1.1 }; }
    return { x: T.cx, y: T.yN - 14, rot: 0, k: 1 };
  }
  T.handsAt = function () { var a = anchor(); return { x: a.x + HN.x, y: a.y + HN.y }; };
  function handsTick(h) {
    var lx = 0, ly = 0, a = anchor();
    if (HN.look) { lx = clamp((HN.look.x - a.x) * 0.05, -9, 9); ly = clamp((HN.look.y - (a.y - 4)) * 0.04, -5, 3); }
    if (HN.go) { HN.go.t += h / HN.go.d; var k = Math.sin(clamp(HN.go.t, 0, 1) * Math.PI); lx = HN.go.dx * k; ly = HN.go.dy * k; if (HN.go.t >= 1) HN.go = null; }
    if (HN.strain) { HN.strain.t += h; var ks = clamp(HN.strain.t * 4, 0, 1) * (HN.strain.t > 1.1 ? clamp(1 - (HN.strain.t - 1.1) * 3, 0, 1) : 1); lx = HN.strain.dx * ks + (Math.random() - 0.5) * 1.6 * ks; ly = HN.strain.dy * ks; if (HN.strain.t > 1.5) HN.strain = null; }
    /* stage 4c: dead: the hands go slack and slide off toward the edge, and stay there */
    if (HN.dead) { lx = -14; ly = 26; HN.tremble = 0; HN.clench = 0; }
    /* stage 4c: the gun's out. both hands up off the steel, on whatever it's pointed at, shaking a little */
    if (HN.gunOut && TR.gun && TR.gun.aimOffset && !HN.go) { var ao = TR.gun.aimOffset(a); if (ao) { lx = ao.x + (Math.random() - 0.5) * 0.9; ly = ao.y + (Math.random() - 0.5) * 0.7; } }
    HN.tx = lx; HN.ty = ly;
    HN.x += (HN.tx - HN.x) * Math.min(1, h * (HN.go || HN.strain ? 9 : 4)); HN.y += (HN.ty - HN.y) * Math.min(1, h * (HN.go || HN.strain ? 9 : 4));
    HN.flinch = Math.max(0, HN.flinch - h * 2.6); HN.bang = Math.max(0, HN.bang - h * 3.4);
    HN.tap += h;
  }
  var HK = 1.85;
  T.drawHands = function (ctx) {
    var t = performance.now() / 1000, fl = HN.flinch, bg = HN.bang, a = anchor();
    /* the bang: both fists come up off the steel and down on it */
    var lift = bg > 0 ? Math.sin(Math.min(1, (1 - bg) * 1.6) * Math.PI) * 9 : 0;
    var jx = (Math.random() - 0.5) * (fl * 2.2 + HN.tremble * 0.9), jy = -fl * 5 + (Math.random() - 0.5) * HN.tremble * 0.8 - lift;
    var breathe = Math.sin(t * 1.4) * 0.5;
    var cx = a.x + HN.x + jx, cy = a.y + HN.y + jy + breathe;
    var bar = T.over() ? (function () { var e = T.P(T.flip.sh, 1.0, T.FLOOR); return { x: e.x, y: e.y }; })() : T.cuffBar;
    /* the chain from the bar to the cuffs, under the hands (snapped off it, when you've pulled the bar loose; tight when
       you're straining against it; just hanging off the bar with the cuffs open on it, once you're out of them) */
    if (HN.free) { chain(ctx, cx, cy + 5 * HK, cx + 10, cy + 22, 3); }
    else if (HN.loose === 2) { chain(ctx, bar.x, bar.y + 0.5, bar.x + 3, bar.y + 12, 3); openCuffs(ctx, bar.x + 3, bar.y + 13); }
    else chain(ctx, bar.x, bar.y + 0.5, cx, cy + 4 * HK, 4, HN.strain ? 0 : null);
    ctx.save(); ctx.translate(cx, cy); if (a.rot) ctx.rotate(a.rot); ctx.scale(HK * a.k, HK * a.k);
    /* stage 4c: with the gun out the fists come together round the grip */
    var ws = HN.gunOut ? 6.5 : 11;
    if (HN.gunOut && TR.gun && TR.gun.drawHeld) TR.gun.drawHeld(ctx, t);
    arm(ctx, { x: -ws, y: 0 }, -1, t); arm(ctx, { x: ws, y: 0 }, 1, t);
    if (HN.loose !== 2) chain(ctx, -ws + 3, 4, ws - 3, 4, 3);
    if (HN.holding && !HN.gunOut) held(ctx, HN.holding, t);
    ctx.restore();
  };
  /* what's in your right fist: the ring you lifted off his belt, a pen, a little key */
  function held(ctx, what, t) {
    var hx = 13, hy = -9;
    if (what === 'keys') {
      var sw = Math.sin(t * 2.3) * 0.25;
      ctx.save(); ctx.translate(hx + 4, hy + 6); ctx.rotate(sw);
      ctx.strokeStyle = '#b9bec0'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(0, 0, 2.4, 0, Math.PI * 2); ctx.stroke();
      [[-0.6, '#c9a646'], [0.1, '#b9bec0'], [0.7, '#9da2a4'], [1.2, '#c9a646']].forEach(function (k) { ctx.save(); ctx.rotate(k[0]); ctx.fillStyle = k[1]; ctx.fillRect(-0.5, 2.2, 1, 5.4); ctx.fillRect(-0.5, 6.4, 1.8, 0.7); ctx.fillRect(-0.5, 5.2, 1.4, 0.6); ctx.restore(); });
      ctx.restore();
    } else if (what === 'pen') {
      ctx.save(); ctx.translate(hx - 2, hy - 4); ctx.rotate(-0.9); ctx.fillStyle = '#e9e6dc'; ctx.fillRect(-1, -0.4, 7, 0.9); ctx.fillStyle = '#1c3a7a'; ctx.fillRect(4.5, -0.5, 2.4, 1.1); ctx.restore();
    } else if (what === 'cuffkey') {
      ctx.fillStyle = Math.sin(t * 3) > 0.6 ? '#f2f2ea' : '#a8adaf'; ctx.fillRect(hx - 6, hy + 2, 2.2, 0.8);
    }
  }
  function openCuffs(ctx, x, y) {
    ctx.strokeStyle = '#9aa0a2'; ctx.lineWidth = 1.6;
    [-1, 1].forEach(function (s) { ctx.beginPath(); ctx.arc(x + s * 5, y + 4, 4.2, s < 0 ? 0.4 : -0.9, s < 0 ? 4.6 : 3.2); ctx.stroke(); });
    ctx.fillStyle = '#c9cdcf'; ctx.fillRect(x - 9, y + 2.6, 2, 0.6); ctx.fillRect(x + 6, y + 2, 2, 0.6);
  }
  function skin(k) { var s = HN.skin || [24, 30, 62]; return 'hsl(' + s[0] + ',' + s[1] + '%,' + Math.max(8, s[2] - (k || 0)) + '%)'; }
  function arm(ctx, wr, sd, t) {
    /* the forearm, in a sleeve, from below the frame up to the wrist */
    var bx = wr.x + sd * 30, by = 60;
    ctx.fillStyle = HN.sleeve; ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(bx - 17, by); ctx.lineTo(wr.x - sd * 1 - 7, wr.y + 7); ctx.quadraticCurveTo(wr.x, wr.y + 2, wr.x + 7 - sd * 1, wr.y + 7); ctx.lineTo(bx + 17, by); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 0.7; for (var i = 0; i < 3; i++) { var k = 0.3 + i * 0.2; ctx.beginPath(); ctx.moveTo(lerp(wr.x - 6, bx - 15, k), lerp(wr.y + 8, by, k)); ctx.quadraticCurveTo(lerp(wr.x, bx, k) + sd * 3, lerp(wr.y + 8, by, k) - 3, lerp(wr.x + 6, bx + 15, k), lerp(wr.y + 8, by, k)); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.beginPath(); ctx.moveTo(bx - sd * 15, by); ctx.lineTo(wr.x - sd * 6, wr.y + 7); ctx.lineTo(wr.x - sd * 3, wr.y + 7); ctx.lineTo(bx - sd * 8, by); ctx.closePath(); ctx.fill();
    var side = sd < 0 ? 'L' : 'R';
    if (HN.inj[side].indexOf('arm') >= 0) {
      /* where a round went through the sleeve: a wad of gauze taped round the forearm, soaked through */
      var gx = lerp(wr.x, bx, 0.35), gy = lerp(wr.y + 8, by, 0.35);
      ctx.fillStyle = '#e9e6dd'; ctx.beginPath(); ctx.ellipse(gx, gy, 13, 6, sd * -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(130,10,8,0.75)'; ctx.beginPath(); ctx.ellipse(gx + sd * 2, gy + 1, 6, 3.4, 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(150,150,140,0.7)'; ctx.lineWidth = 0.4; for (i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(gx - 12, gy + i * 2.2); ctx.lineTo(gx + 12, gy + i * 2.2 - sd * 3); ctx.stroke(); }
    }
    /* the hand: the back of a loose fist, knuckles away from you, the fingers folded under them, the thumb along the
       inside. it tightens when it's bad (the knuckles go pale), a finger taps when it's slow */
    var cl = HN.holding ? Math.max(HN.clench, 0.5) : HN.clench, hx = wr.x, hy = wr.y, kw = 6.4 + cl * 0.3, ww = 4.4, ky = hy - 13.5, inner = -sd;
    ctx.fillStyle = skin(0); ctx.strokeStyle = 'rgba(14,8,6,0.62)'; ctx.lineWidth = 0.6;
    /* the thumb first, tucked along the inside under the hand's edge */
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(14,8,6,0.62)'; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(hx + inner * (ww - 0.5), hy - 2); ctx.quadraticCurveTo(hx + inner * (kw + 1.6), hy - 7, hx + inner * (kw - 1.2), ky + 2.6); ctx.stroke();
    ctx.strokeStyle = skin(4); ctx.lineWidth = 3.4; ctx.stroke(); ctx.restore();
    ctx.fillStyle = skin(0); ctx.beginPath(); ctx.moveTo(hx - ww, hy); ctx.quadraticCurveTo(hx - kw - 0.8, hy - 6, hx - kw, ky + 0.8); ctx.quadraticCurveTo(hx, ky - 2.2, hx + kw, ky + 0.8); ctx.quadraticCurveTo(hx + kw + 0.8, hy - 6, hx + ww, hy); ctx.closePath(); ctx.fill(); ctx.stroke();
    /* the tendons, faint, from the wrist to each knuckle */
    ctx.strokeStyle = 'rgba(90,40,30,0.18)'; ctx.lineWidth = 0.5;
    for (var f = 0; f < 4; f++) { var fx0 = hx - kw + 1.8 + f * (2 * kw - 3.6) / 3; ctx.beginPath(); ctx.moveTo(hx + (f - 1.5) * 1.2, hy - 1.5); ctx.lineTo(fx0, ky + 1.5); ctx.stroke(); }
    /* the folded fingers: four rounded segments past the knuckles */
    for (f = 0; f < 4; f++) {
      var fx = hx - kw + 1.8 + f * (2 * kw - 3.6) / 3, fy = ky - 0.6 + Math.abs(f - 1.5) * 0.45;
      var tap = f === (sd < 0 ? 3 : 0) && !cl ? Math.max(0, Math.sin(HN.tap * 7)) * (Math.sin(HN.tap * 0.6) > 0.6 ? 1.6 : 0) : 0;
      ctx.fillStyle = skin(2 + cl * 5); ctx.strokeStyle = 'rgba(14,8,6,0.6)'; ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(fx - 1.75, fy - 4.2 - tap, 3.5, 4.6, 1.6); else ctx.rect(fx - 1.75, fy - 4.2 - tap, 3.5, 4.6);
      ctx.fill(); ctx.stroke();
      /* the knuckle itself, catching the light */
      ctx.fillStyle = cl > 0.3 ? 'rgba(255,240,230,0.35)' : 'rgba(255,235,220,0.16)'; ctx.beginPath(); ctx.ellipse(fx, ky + 0.6, 1.3, 0.8, 0, 0, Math.PI * 2); ctx.fill();
      if (HN.blood > 0.05) { ctx.fillStyle = 'rgba(110,10,8,' + (0.25 + HN.blood * 0.55).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(fx + 0.3, ky + 0.2, 0.8 + HN.blood * 0.6, 0, Math.PI * 2); ctx.fill(); }
    }
    /* the cuff: a steel band round the wrist, the hinge, a glint (open, the gap showing, once you've got it undone and
       you're only holding it shut) */
    if (HN.loose !== 2) {
      ctx.fillStyle = '#9aa0a2'; ctx.strokeStyle = '#3a3e40'; ctx.lineWidth = 0.6;
      ctx.beginPath(); ctx.ellipse(wr.x, wr.y + 2.2, 6.2, 2.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#5d6264'; ctx.beginPath(); ctx.ellipse(wr.x, wr.y + 2.2, 4.4, 1.3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#c9cdcf'; ctx.fillRect(wr.x - 5, wr.y + 0.6, 10, 0.6);
      ctx.fillStyle = '#7d8284'; ctx.fillRect(wr.x + inner * 4.8 - 1, wr.y + 1.2, 2, 2.2);
      if (HN.loose === 1) { ctx.fillStyle = skin(6); ctx.fillRect(wr.x - inner * 5.6 - 0.8, wr.y + 0.4, 1.8, 3.6); }
    } else { ctx.fillStyle = 'rgba(150,40,40,0.35)'; ctx.fillRect(wr.x - 5, wr.y + 1, 10, 1.4); }
    var hy0 = hy; hy = hy - 7;
    /* what's on them: dried spatter on the back of the hand, worse the worse tonight was */
    if (HN.blood > 0.05) {
      var R0 = G.srand ? G.srand(sd * 7.1 + 3) : Math.random;
      ctx.fillStyle = 'rgba(96,8,6,' + (0.3 + HN.blood * 0.5).toFixed(3) + ')';
      for (i = 0; i < 4 + HN.blood * 10; i++) { ctx.beginPath(); ctx.arc(hx + (R0() - 0.5) * 13, hy + (R0() - 0.5) * 8, 0.3 + R0() * (0.6 + HN.blood), 0, Math.PI * 2); ctx.fill(); }
      if (HN.blood > 0.5) { ctx.strokeStyle = 'rgba(90,6,6,0.5)'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.moveTo(hx - 4, hy + 3); ctx.quadraticCurveTo(hx, hy + 6, hx + 3, hy + 9); ctx.stroke(); }
    }
    if (HN.inj[side].indexOf('hand') >= 0) {
      /* a hand that took a round: wrapped, the wrap gone red in the middle */
      ctx.fillStyle = '#ebe8df'; ctx.beginPath(); ctx.ellipse(hx, hy + 0.5, 8.6, 5.6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(150,150,140,0.7)'; ctx.lineWidth = 0.4; for (i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(hx - 8, hy + i * 2); ctx.lineTo(hx + 8, hy + i * 2 + sd); ctx.stroke(); }
      ctx.fillStyle = 'rgba(140,10,8,0.7)'; ctx.beginPath(); ctx.ellipse(hx + sd, hy + 0.5, 3.6, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  function chain(ctx, x0, y0, x1, y1, n, sagK) {
    var sag = sagK === 0 ? 0 : 3 + Math.abs(x1 - x0) * 0.05;
    ctx.strokeStyle = '#8c9294'; ctx.lineWidth = 0.9;
    for (var i = 0; i < n; i++) {
      var k0 = (i + 0.5) / n, x = lerp(x0, x1, k0), y = lerp(y0, y1, k0) + Math.sin(k0 * Math.PI) * sag;
      ctx.beginPath(); ctx.ellipse(x, y, i % 2 ? 1.6 : 2.4, i % 2 ? 2.4 : 1.3, Math.atan2(y1 - y0, x1 - x0), 0, Math.PI * 2); ctx.stroke();
    }
  }

  /* ---------------- the state of it all, for the save (and back again on a reload) */
  var KEEP = ['u', 'v', 'h', 'floor', 'spilt', 'empty', 'fresh', 'sips', 'soak', 'torn', 'bite', 'docs', 'here', 'broke', 'a', 'gone', 'by', 'text', 'key', 'card', 'bk', 'gun', 'kind', 'holes'];
  T.save = function () {
    var o = { props: {}, photos: {}, flip: { st: T.flip.st === 'flip' ? 'over' : T.flip.st, dir: T.flip.dir, tries: T.flip.tries, sh: T.flip.sh }, spills: T.spills.map(function (s) { return { u: s.u, v: s.v, r: s.max, max: s.max }; }), papers: T.papers.slice(0, 16).map(function (p) { return { u: p.u, v: p.v, h: T.FLOOR, a: p.a, w: p.w, soak: p.soak, paper: true }; }), spill: T.spill ? { u: T.spill.u, v: T.spill.v, r: T.spill.max, max: T.spill.max, drip: 1 } : null };
    for (var k in P) { var q = {}; KEEP.forEach(function (f) { if (P[k][f] != null) q[f] = P[k][f]; }); o.props[k] = q; }
    T.photos.forEach(function (ph) { o.photos[ph.ph.id] = { u: ph.u, v: ph.v, h: ph.h || 0, floor: !!ph.floor, torn: !!ph.torn, soak: ph.soak || 0, down: !!ph.down, gone: !!ph.gone, a: ph.a, n: ph.n }; });
    return o;
  };
  T.load = function (o) {
    if (!o) return;
    for (var k in o.props || {}) { if (!P[k]) continue; var q = o.props[k]; for (var f in q) P[k][f] = q[f]; if (P[k].floor) P[k].h = T.FLOOR; }
    if (o.flip) { T.flip.st = o.flip.st || 'up'; T.flip.dir = o.flip.dir || 1; T.flip.tries = o.flip.tries || 0; T.flip.sh = o.flip.sh || 0; T.flip.t = T.flip.st === 'over' ? 1 : 0; T.flip.launched = T.flip.st === 'over'; }
    T.spills = (o.spills || []).slice(); T.papers = (o.papers || []).slice(); T.spill = o.spill || null;
    T.photoState = o.photos || {};
  };
  /* a photo laid down from a save: where it was, the way it was */
  T.applyPhoto = function (ob) { var s = T.photoState && T.photoState[ob.ph.id]; if (!s) return; ['u', 'v', 'h', 'floor', 'torn', 'soak', 'down', 'gone', 'a', 'n'].forEach(function (f) { if (s[f] != null) ob[f] = s[f]; }); ob.u0 = ob.u; ob.v0 = ob.v; ob.t = 1; };
  T.reset = function () {
    T.card = null; T.dents.length = 0; T.blood.length = 0; T.spill = null; T.photos.length = 0; T.spills.length = 0; T.papers.length = 0; T.bits.length = 0; T.shake = 0;
    T.flip.st = 'up'; T.flip.t = 0; T.flip.tries = 0; T.flip.sh = 0; T.photoState = null;
    for (var k in P) { var p = P[k]; p.u = HOME[k].u; p.v = HOME[k].v; p.h = 0; p.floor = false; p.f = null; p.mv = null; p.gone = false; p.a = 0; p.held = null; }
    P.cup.spilt = false; P.cup.fresh = 0; P.cup.empty = false; P.cup.sips = 0; P.file.docs = 3; P.file.soak = 0; P.file.torn = 0; P.file.bite = false; P.pen.here = false; P.mug.broke = false;
    P.badge.here = false; P.badge.by = ''; P.rkeys.here = false; P.rkeys.by = ''; P.note.here = false; P.note.text = ''; P.note.key = false; P.tarot.here = false; P.tarot.card = '';
    P.rec.on = true; P.rec.state = 'run'; P.rec.side = 'A'; P.rec.used = 0; P.rec.count = 0; P.rec.holes = 0; room.cam.on = true; room.cam.shot = false;
    P.case.here = false; P.case.open = false; P.case.gun = true; P.gun.here = false;
    HN.free = false; HN.loose = 0; HN.holding = null; HN.go = null; HN.strain = null; HN.gun = null; HN.gunOut = false; HN.aimAt = null; HN.recoil = 0; HN.dead = false;
  };
})();
