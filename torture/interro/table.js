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
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, R = window.TR_ROOM, RES = window.TR_RES, room = TR.room;
  var W = R.W, H = R.H;
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var lerp = function (a, b, k) { return a + (b - a) * k; };
  var T = TR.table = { yF: 210, yN: 318, hwF: 112, hwN: 186, cx: W / 2, dents: [], spill: null, props: {}, photos: [], hands: null, bangs: 0, blood: [] };
  /* a point on the table: u across (-1 left edge, 1 right), v from the far edge (0) to your end (1); s is how big
     something there looks */
  T.pt = function (u, v) { var hw = lerp(T.hwF, T.hwN, v); return { x: T.cx + u * hw, y: lerp(T.yF, T.yN, v), s: lerp(0.8, 1.8, v) }; };
  /* the other way: a point in the room to (u, v), when it's on the table */
  T.uv = function (x, y) { var v = (y - T.yF) / (T.yN - T.yF), hw = lerp(T.hwF, T.hwN, clamp(v, 0, 1)); return { u: (x - T.cx) / hw, v: v }; };
  T.on = function (x, y) { var q = T.uv(x, y); return q.v >= 0 && q.v <= 1.05 && Math.abs(q.u) <= 1; };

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

  /* ---------------- what's on it */
  var P = T.props = {
    rec: { u: 0.52, v: 0.2, on: true, reel: 0, jump: 0, vy: 0 },
    mic: { u: 0.32, v: 0.3, jump: 0, vy: 0 },
    mug: { u: 0.14, v: 0.07, held: null, jump: 0, vy: 0 },
    cup: { u: -0.22, v: 0.6, jump: 0, vy: 0, spilt: false, fresh: 0, steam: 0 },
    file: { u: -0.5, v: 0.17, held: null, docs: 3, jump: 0, vy: 0, label: '' },
    tray: { u: 0.8, v: 0.44, jump: 0, vy: 0 }
  };
  /* where something on the table is, in the room */
  T.at = function (k) { var p = P[k]; return T.pt(p.u, p.v); };

  /* ---------------- a fist on the table: everything on it jumps, the cup goes over if it was close or it was hard */
  T.slam = function (x, y, k) {
    k = k == null ? 1 : k;
    var q = T.uv(x, y);
    T.dents.push({ u: clamp(q.u, -0.95, 0.95), v: clamp(q.v, 0.02, 0.95), r: rnd(2.2, 3.6) * (0.7 + 0.4 * k), a: rnd(0, 3) });
    if (T.dents.length > 24) T.dents.shift();
    for (var key in P) { var p = P[key]; if (p.held) continue; var d = Math.hypot((p.u - q.u) * 1.2, (p.v - q.v) * 2); p.vy = -(2.6 + rnd(0, 1.6)) * k * clamp(1.4 - d, 0.35, 1.3); }
    var cup = P.cup;
    if (!cup.spilt && (k > 1.15 || Math.hypot(cup.u - q.u, (cup.v - q.v) * 2) < 0.5 && k > 0.7 || Math.random() < 0.25 * k)) { cup.spilt = true; cup.spillT = 0; T.spill = { u: cup.u + 0.06, v: cup.v + 0.03, r: 0, max: rnd(9, 13), drip: 0 }; }
    if (T.hands) T.hands.flinch = Math.max(T.hands.flinch, 0.9 * k);
    if (room.jolt) room.jolt(k);
  };
  /* the recorder: on, or off "for a minute" */
  T.recorder = function (on) { P.rec.on = !!on; room.cam.on = !!on; };

  /* ---------------- the photographs: slid across one at a time, or there already, spread out */
  var imgs = {};
  function image(ph) { if (!ph.url) return null; var im = imgs[ph.id]; if (!im) { im = imgs[ph.id] = new Image(); im.src = ph.url; } return im.complete && im.naturalWidth ? im : null; }
  var SPOTS = [[-0.1, 0.5, -0.1], [0.22, 0.52, 0.12], [-0.42, 0.46, -0.2], [0.52, 0.48, 0.18], [0.06, 0.32, 0.04], [-0.26, 0.3, -0.12], [0.36, 0.31, 0.1], [-0.66, 0.6, -0.25], [0.7, 0.62, 0.24], [-0.68, 0.32, 0.3]];
  /* put photograph ph on the table: from x (where his hand is), sliding to the next free spot */
  T.slide = function (ph, fromX, instant) {
    if (T.photos.some(function (q) { return q.ph.id === ph.id; })) return null;
    var i = T.photos.length, s = SPOTS[i % SPOTS.length], q = T.uv(fromX == null ? T.cx : fromX, T.yF + 2);
    var o = { ph: ph, u0: clamp(q.u, -0.8, 0.8), v0: 0.02, u: s[0] + rnd(-0.03, 0.03), v: s[1] + rnd(-0.02, 0.02) + Math.floor(i / SPOTS.length) * 0.03, a: s[2] + rnd(-0.08, 0.08), t: instant ? 1 : 0, spin: rnd(-0.6, 0.6) };
    T.photos.push(o);
    if (!instant && TR.syn) { var Y = TR.syn, ac = Y.ctx(); if (ac) Y.noise(Y.room(fromX), ac.currentTime + 0.02, 0.32, 'bandpass', 2400, 900, 0.9, 0.12, 0.05); }
    return o;
  };
  /* which photograph is under a point in the room (the top one) */
  T.photoAt = function (x, y) {
    for (var i = T.photos.length - 1; i >= 0; i--) { var o = T.photos[i]; if (o.t < 1) continue; var r = rect(o), dx = x - r.x, dy = y - r.y, c = Math.cos(-r.a), s = Math.sin(-r.a), lx = dx * c - dy * s, ly = dx * s + dy * c; if (Math.abs(lx) < r.w / 2 + 1 && Math.abs(ly) < r.h / 2 + 1) return o; }
    return null;
  };
  var PW = 30, PH = 35;
  /* ---------------- the lawyer's card: slapped down face up, crooked, his name in purple */
  T.card = null;
  T.cardSlide = function (fromX) {
    var q = T.uv(fromX == null ? T.cx : fromX, T.yF + 2);
    T.card = { u0: clamp(q.u, -0.8, 0.8), v0: 0.03, u: 0.2 + rnd(-0.05, 0.05), v: 0.47, a: rnd(-0.32, 0.32), t: 0, spin: rnd(-0.8, 0.8) };
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(fromX || T.cx), t = ac.currentTime + 0.32; Y.noise(o, t, 0.05, 'bandpass', 2600, 1400, 1, 0.3, 0.001); Y.noise(o, t + 0.01, 0.12, 'lowpass', 900, 300, 0.7, 0.2, 0.002); }
  };
  function cardRect() { var o = T.card, e = o.t < 1 ? 1 - Math.pow(1 - o.t, 3) : 1, p = T.pt(lerp(o.u0, o.u, e), lerp(o.v0, o.v, e)); return { x: p.x, y: p.y, w: 26 * p.s, h: 15 * p.s * 0.62, a: o.a + (1 - e) * o.spin, s: p.s }; }
  T.cardAt = function (x, y) { if (!T.card || T.card.t < 1) return false; var r = cardRect(), dx = x - r.x, dy = y - r.y, c = Math.cos(-r.a), sn = Math.sin(-r.a); return Math.abs(dx * c - dy * sn) < r.w / 2 + 2 && Math.abs(dx * sn + dy * c) < r.h / 2 + 2; };
  function bizcard(ctx) {
    var r = cardRect(), w = r.w, h = 15 * r.s;
    ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.a); ctx.scale(1, 0.62);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-w / 2 + 0.8, -h / 2 + 1.2, w, h);
    ctx.fillStyle = '#3d1f5c'; ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.fillStyle = '#f7f3e8'; ctx.fillRect(-w / 2 + 0.9 * r.s, -h / 2 + 0.9 * r.s, w - 1.8 * r.s, h - 1.8 * r.s);
    ctx.fillStyle = '#d9b040'; ctx.beginPath(); ctx.arc(w / 2 - 3.4 * r.s, -h / 2 + 3.4 * r.s, 1.9 * r.s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3d1f5c'; ctx.font = 'bold ' + (2.6 * r.s).toFixed(2) + 'px Impact, "Arial Narrow", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('BARRY GLICK', -w / 2 + 2.2 * r.s, -h / 2 + 3.6 * r.s);
    ctx.fillStyle = '#b2161c'; ctx.font = 'italic ' + (1.6 * r.s).toFixed(2) + 'px Georgia, serif'; ctx.fillText('YOU DID IT? I DON\'T CARE.', -w / 2 + 2.2 * r.s, -h / 2 + 7 * r.s);
    ctx.fillStyle = 'rgba(40,30,60,0.6)'; ctx.fillRect(-w / 2 + 2.2 * r.s, h / 2 - 4.4 * r.s, w * 0.5, 0.7 * r.s); ctx.fillRect(-w / 2 + 2.2 * r.s, h / 2 - 2.8 * r.s, w * 0.36, 0.6 * r.s);
    ctx.restore();
  }
  function rect(o) { var e = o.t < 1 ? 1 - Math.pow(1 - o.t, 3) : 1, u = lerp(o.u0, o.u, e), v = lerp(o.v0, o.v, e), p = T.pt(u, v); return { x: p.x, y: p.y, w: PW * p.s, h: PH * p.s * 0.62, a: o.a + (1 - e) * o.spin, s: p.s }; }

  /* ---------------- every frame */
  T.tick = function (dt) {
    var h = Math.min(dt, 0.05);
    for (var key in P) { var p = P[key]; if (p.vy || p.jump > 0) { p.vy += 26 * h; p.jump -= p.vy * h * 2.2; if (p.jump <= 0) { p.jump = 0; if (Math.abs(p.vy) > 2.5 && TR.syn) clink(key, p); p.vy = Math.abs(p.vy) > 2.5 ? -p.vy * 0.28 : 0; } } }
    P.rec.reel += P.rec.on ? h * 2.2 : 0;
    var cup = P.cup; if (cup.fresh > 0) { cup.fresh = Math.min(1, cup.fresh + h * 2); cup.steam += h; }
    if (T.spill && T.spill.r < T.spill.max) { T.spill.r += h * 9; }
    if (T.spill && T.spill.r >= T.spill.max * 0.8) T.spill.drip = Math.min(1, T.spill.drip + h * 0.15);
    for (var i = 0; i < T.photos.length; i++) { var o = T.photos[i]; if (o.t < 1) o.t = Math.min(1, o.t + h * 1.7); }
    if (T.card && T.card.t < 1) T.card.t = Math.min(1, T.card.t + h * 2.2);
    if (T.hands) handsTick(h);
  };
  function clink(key, p) {
    var Y = TR.syn, ac = Y.ctx(); if (!ac) return; var at = T.at(key), o = Y.room(at.x), t = ac.currentTime + 0.005, k = clamp(Math.abs(p.vy) / 6, 0.1, 1);
    if (key === 'mug' || key === 'tray') { Y.tone(o, t, 0.12, 'triangle', 1900, 1700, 0.05 * k, 0.001); Y.noise(o, t, 0.03, 'highpass', 2500, 2500, 0.7, 0.08 * k); }
    else if (key === 'rec' || key === 'mic') { Y.noise(o, t, 0.05, 'bandpass', 900, 500, 1.2, 0.12 * k, 0.001); }
    else if (key === 'cup') { Y.noise(o, t, 0.04, 'bandpass', 1500, 1000, 1, 0.07 * k, 0.001); }
    else { Y.noise(o, t, 0.06, 'lowpass', 900, 400, 0.7, 0.12 * k, 0.001); }
  }

  /* ---------------- drawing the table and what's on it (after the detectives: it's in front of them) */
  T.draw = function (ctx) {
    ctx.drawImage(cv, X0, Y0, TW, TH);
    var i, p;
    /* dents from fists: a dark dish with a bright lip on the side the light's on */
    for (i = 0; i < T.dents.length; i++) { var d = T.dents[i]; p = T.pt(d.u, d.v); var r = d.r * p.s; ctx.fillStyle = 'rgba(20,22,24,0.32)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + r * 0.08, r, r * 0.42, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(235,240,242,0.32)'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r * 0.42, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
    /* blood on the steel, when there's been some */
    for (i = 0; i < T.blood.length; i++) { var bd = T.blood[i]; p = T.pt(bd.u, bd.v); ctx.fillStyle = 'rgba(' + (96 + (i % 3) * 10) + ',6,4,' + bd.a.toFixed(2) + ')'; ctx.beginPath(); ctx.ellipse(p.x, p.y, bd.r * p.s, bd.r * p.s * 0.45, 0, 0, Math.PI * 2); ctx.fill(); }
    /* the coffee that went over: a brown lake, a run to the edge, drips off it */
    if (T.spill) { var sp = T.spill; p = T.pt(sp.u, sp.v); ctx.fillStyle = 'rgba(52,30,14,0.82)'; ctx.beginPath(); ctx.ellipse(p.x, p.y, sp.r * p.s, sp.r * p.s * 0.4, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(p.x + sp.r * 0.6 * p.s, p.y + sp.r * 0.12, sp.r * 0.5 * p.s, sp.r * 0.25 * p.s, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,230,200,0.12)'; ctx.beginPath(); ctx.ellipse(p.x - sp.r * 0.3 * p.s, p.y - sp.r * 0.1, sp.r * 0.35 * p.s, sp.r * 0.08 * p.s, 0.1, 0, Math.PI * 2); ctx.fill();
      if (sp.drip > 0) { var e0 = T.pt(sp.u + 0.08, 1); ctx.strokeStyle = 'rgba(52,30,14,0.75)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x + sp.r * 0.4, p.y); ctx.quadraticCurveTo(e0.x - 4, (p.y + e0.y) / 2, e0.x, e0.y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(e0.x, e0.y); ctx.lineTo(e0.x, e0.y + 6 * sp.drip); ctx.stroke(); } }
    /* what's on it, back to front */
    var order = Object.keys(P).sort(function (a, b) { return P[a].v - P[b].v; });
    for (i = 0; i < order.length; i++) { var k = order[i]; if (P[k].held) continue; DRAW[k](ctx, P[k], T.at(k)); }
    for (i = 0; i < T.photos.length; i++) polaroid(ctx, T.photos[i]);
    if (T.card) bizcard(ctx);
  };
  function shadow(ctx, x, y, w, k) { ctx.fillStyle = 'rgba(0,0,0,' + (0.28 * (k == null ? 1 : k)).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.32, 0, 0, Math.PI * 2); ctx.fill(); }
  var DRAW = {
    rec: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s, w = 30 * s, h = 14 * s;
      shadow(ctx, at.x, at.y + 3 * s, w * 0.6, 1 - p.jump * 0.08);
      /* the body: the front face and the top, and the window with the cassette's reels in it */
      ctx.fillStyle = '#1c1d1e'; ctx.fillRect(x - w / 2, y - 2 * s, w, 5 * s);
      ctx.fillStyle = '#2d2f31'; ctx.beginPath(); ctx.moveTo(x - w / 2, y - 2 * s); ctx.lineTo(x + w / 2, y - 2 * s); ctx.lineTo(x + w / 2 - 2 * s, y - h * 0.62); ctx.lineTo(x - w / 2 + 2 * s, y - h * 0.62); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0d0e0f'; ctx.fillRect(x - w * 0.3, y - h * 0.55, w * 0.42, h * 0.36);
      for (var r = 0; r < 2; r++) { var rx = x - w * 0.21 + r * w * 0.24, ry = y - h * 0.37; ctx.fillStyle = '#b9b3a2'; ctx.beginPath(); ctx.ellipse(rx, ry, 2.2 * s, 1.1 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a3630'; ctx.lineWidth = 0.4; for (var k = 0; k < 3; k++) { var aa = p.reel * (r ? 1.3 : 1) + k * 2.09; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + Math.cos(aa) * 2 * s, ry + Math.sin(aa) * s); ctx.stroke(); } }
      /* the keys, the red one down while it records, the light */
      var keys = ['#565a5c', '#565a5c', '#565a5c', '#7a1f1a'];
      for (var i = 0; i < 4; i++) { var down = p.on && (i === 3 || i === 0); ctx.fillStyle = keys[i]; ctx.fillRect(x + w * 0.16 + i * 3.1 * s, y - h * 0.5 + (down ? 0.8 * s : 0), 2.5 * s, 2.2 * s); }
      ctx.fillStyle = p.on ? (Date.now() % 1000 < 600 ? '#ff3a28' : '#9a1c12') : '#2a1210'; ctx.beginPath(); ctx.arc(x + w * 0.38, y - h * 0.22, 0.8 * s, 0, Math.PI * 2); ctx.fill();
      if (p.on) { ctx.fillStyle = 'rgba(255,60,40,0.18)'; ctx.beginPath(); ctx.arc(x + w * 0.38, y - h * 0.22, 2.6 * s, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x - w / 2 + 2 * s, y - h * 0.62, w - 4 * s, 0.5);
      ctx.fillStyle = 'rgba(200,200,190,0.5)'; ctx.font = (2 * s).toFixed(2) + 'px Arial'; ctx.textAlign = 'left'; ctx.fillText('MARANTZ', x - w / 2 + 2 * s, y + 1.8 * s);
      /* the cable to the mic */
      var m = T.at('mic'); ctx.strokeStyle = '#111'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo((x + m.x) / 2, Math.max(y, m.y) + 4, m.x, m.y); ctx.stroke();
    },
    mic: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      shadow(ctx, at.x, at.y + 1, 4 * s);
      ctx.fillStyle = '#18191a'; ctx.beginPath(); ctx.ellipse(x, y, 4 * s, 1.6 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2b2c2d'; ctx.lineWidth = 0.9 * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 1.2 * s, y - 9 * s); ctx.stroke();
      ctx.fillStyle = '#2f3132'; ctx.save(); ctx.translate(x - 1.4 * s, y - 10.5 * s); ctx.rotate(-0.3); ctx.fillRect(-1.4 * s, -3.6 * s, 2.8 * s, 6 * s); ctx.fillStyle = '#5a5d5f'; for (var i = 0; i < 4; i++) ctx.fillRect(-1.2 * s, -3.2 * s + i * 1.2 * s, 2.4 * s, 0.4 * s); ctx.restore();
    },
    mug: function (ctx, p, at) { mug(ctx, at.x, at.y - p.jump * at.s, at.s, 1); shadow(ctx, at.x, at.y + 1, 4.5 * at.s, 0.5); },
    cup: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      if (p.spilt) {
        /* on its side, rolled a little, empty */
        ctx.save(); ctx.translate(x + 3 * s, y); ctx.rotate(1.25);
        ctx.fillStyle = '#ece8de'; ctx.beginPath(); ctx.moveTo(-3.6 * s, -5 * s); ctx.lineTo(3.6 * s, -5 * s); ctx.lineTo(2.6 * s, 5 * s); ctx.lineTo(-2.6 * s, 5 * s); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 0.4; ctx.stroke(); ctx.fillStyle = '#3b2412'; ctx.beginPath(); ctx.ellipse(0, -5 * s, 3.6 * s, 1.1 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        return;
      }
      shadow(ctx, x, at.y + 1.5, 4 * s);
      ctx.fillStyle = '#ece8de'; ctx.beginPath(); ctx.moveTo(x - 3.8 * s, y - 10 * s); ctx.lineTo(x + 3.8 * s, y - 10 * s); ctx.lineTo(x + 2.8 * s, y); ctx.lineTo(x - 2.8 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.moveTo(x + 1 * s, y - 10 * s); ctx.lineTo(x + 3.8 * s, y - 10 * s); ctx.lineTo(x + 2.8 * s, y); ctx.lineTo(x + 0.8 * s, y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#d6d0c3'; ctx.beginPath(); ctx.ellipse(x, y - 10 * s, 3.8 * s, 1.2 * s, 0, 0, Math.PI * 2); ctx.fill();
      /* the coffee: cold has a skin on it, fresh steams */
      ctx.fillStyle = p.fresh > 0 ? '#3d220e' : '#2c1a0b'; ctx.beginPath(); ctx.ellipse(x, y - 9.8 * s, 3.2 * s, 0.9 * s, 0, 0, Math.PI * 2); ctx.fill();
      if (!p.fresh) { ctx.fillStyle = 'rgba(160,130,100,0.18)'; ctx.beginPath(); ctx.ellipse(x - 0.8 * s, y - 9.9 * s, 1.6 * s, 0.4 * s, 0.2, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.strokeStyle = 'rgba(230,230,225,0.16)'; ctx.lineWidth = 1; for (var i = 0; i < 2; i++) { var ph = p.steam * 1.4 + i * 2; ctx.beginPath(); ctx.moveTo(x - 1 + i * 2, y - 11 * s); ctx.bezierCurveTo(x - 3 + Math.sin(ph) * 2, y - 15 * s, x + 2 + Math.cos(ph) * 2, y - 18 * s, x + Math.sin(ph * 0.7) * 3, y - 23 * s); ctx.stroke(); } }
    },
    file: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s, n = Math.min(14, p.docs), th = (1.4 + n * 0.55) * s, w = 34 * s, h = 13 * s;
      shadow(ctx, x, at.y + 2, w * 0.55);
      /* the stack: paper edges, a photo sticking out, the folder over it */
      ctx.fillStyle = '#c9b98f'; ctx.fillRect(x - w / 2, y - th, w, th);
      ctx.fillStyle = '#e9e5da'; for (var i = 0; i < n; i++) ctx.fillRect(x - w / 2 + 1 + (i % 3) * 0.6, y - th + 0.5 + i * 0.55 * s, w - 2 - (i % 2) * 1.5, 0.35 * s);
      ctx.fillStyle = '#d4c49a'; ctx.beginPath(); ctx.moveTo(x - w / 2, y - th); ctx.lineTo(x + w / 2, y - th); ctx.lineTo(x + w / 2 - 3 * s, y - th - h); ctx.lineTo(x - w / 2 + 3 * s, y - th - h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#c3b183'; ctx.fillRect(x - w / 2 + 6 * s, y - th - h - 1.6 * s, 10 * s, 1.8 * s);
      if (p.docs > 4) { ctx.fillStyle = '#f2f0ea'; ctx.save(); ctx.translate(x + w * 0.18, y - th - h * 0.55); ctx.rotate(0.2); ctx.fillRect(-4 * s, -3 * s, 8 * s, 6 * s); ctx.fillStyle = '#3a3430'; ctx.fillRect(-3.3 * s, -2.4 * s, 6.6 * s, 4 * s); ctx.restore(); }
      ctx.fillStyle = '#fbf8ee'; ctx.fillRect(x - w * 0.28, y - th - h * 0.62, w * 0.36, h * 0.3);
      ctx.fillStyle = '#1e1c18'; ctx.font = 'bold ' + (2.2 * s).toFixed(2) + 'px Arial'; ctx.textAlign = 'center'; ctx.fillText(p.label || 'CASE', x - w * 0.1, y - th - h * 0.43);
      ctx.fillStyle = 'rgba(160,30,24,0.8)'; ctx.font = 'bold ' + (2.6 * s).toFixed(2) + 'px Arial'; ctx.fillText(p.docs > 6 ? 'HOMICIDE' : 'OPEN', x + w * 0.24, y - th - h * 0.2);
      ctx.strokeStyle = '#9aa0a3'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(x - w * 0.38, y - th - h + 0.5); ctx.lineTo(x - w * 0.38, y - th - h + 4 * s); ctx.stroke();
    },
    tray: function (ctx, p, at) {
      var s = at.s, x = at.x, y = at.y - p.jump * s;
      shadow(ctx, x, at.y + 1, 6 * s, 0.6);
      ctx.fillStyle = '#5c4a30'; ctx.beginPath(); ctx.ellipse(x, y, 6 * s, 2.4 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2b2218'; ctx.beginPath(); ctx.ellipse(x, y - 0.5, 4.4 * s, 1.6 * s, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8e2d2'; ctx.save(); ctx.translate(x - 1.5 * s, y - 0.8); ctx.rotate(-0.3); ctx.fillRect(0, 0, 4 * s, 0.9 * s); ctx.fillStyle = '#c98a3c'; ctx.fillRect(3 * s, 0, 1 * s, 0.9 * s); ctx.restore();
      ctx.fillStyle = '#dcd6c6'; ctx.save(); ctx.translate(x + 0.5 * s, y - 0.2); ctx.rotate(0.5); ctx.fillRect(0, 0, 3 * s, 0.8 * s); ctx.restore();
    }
  };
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
  /* a polaroid: thick white border, thicker at the bottom where somebody wrote on it in marker */
  function polaroid(ctx, o) {
    var r = rect(o), im = image(o.ph);
    ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.a); ctx.scale(1, 0.62);
    var w = PW * r.s, h = PH * r.s;
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-w / 2 + 1, -h / 2 + 1.6, w, h);
    ctx.fillStyle = '#f1eee6'; ctx.fillRect(-w / 2, -h / 2, w, h);
    var iw = w - 3 * r.s, ih = iw;
    if (im) ctx.drawImage(im, -iw / 2, -h / 2 + 1.5 * r.s, iw, ih); else { ctx.fillStyle = '#1b1715'; ctx.fillRect(-iw / 2, -h / 2 + 1.5 * r.s, iw, ih); }
    ctx.fillStyle = 'rgba(255,240,210,0.06)'; ctx.fillRect(-iw / 2, -h / 2 + 1.5 * r.s, iw, ih);
    ctx.fillStyle = '#26303f'; ctx.font = 'bold ' + (2.9 * r.s).toFixed(2) + 'px "Marker Felt", "Segoe Print", "Comic Sans MS", cursive'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(o.ph.short || '').slice(0, 18), 0, h / 2 - 3.1 * r.s);
    if (o.ph.seen === false) { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(-w / 2, -h / 2, w, h); }
    ctx.restore();
  }

  /* ---------------- your hands: two forearms in from the bottom, cuffed together, chained to the bar */
  var HN = T.hands = { x: 0, y: 0, tx: 0, ty: 0, flinch: 0, bang: 0, clench: 0, tremble: 0, tap: 0, look: null, inj: { L: [], R: [] }, blood: 0, sleeve: '#2a2b2e' };
  T.setYou = function (o) {
    /* what's on them: where they hit you (the hands and arms), and how much of tonight is still on your knuckles */
    HN.inj = { L: [], R: [] }; HN.blood = clamp(o.blood || 0, 0, 1); HN.tremble = o.hp != null && o.hp < 45 ? (45 - o.hp) / 45 : 0; HN.sleeve = o.sleeve || HN.sleeve; HN.skin = o.skin || [24, 30, 62];
    (o.hits || []).forEach(function (h) { var w = String(h.where || ''); var side = /left/.test(w) ? 'L' : /right/.test(w) ? 'R' : null; if (!side) return; if (/hand/.test(w)) HN.inj[side].push('hand'); else if (/arm|forearm/.test(w)) HN.inj[side].push('arm'); });
  };
  T.pointer = function (x, y) { HN.look = { x: x, y: y }; };
  /* banging your cuffs on the table */
  T.bang = function () {
    if (HN.bang > 0.2) return false;
    HN.bang = 1; T.bangs++;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(T.cx), t = ac.currentTime + 0.11; Y.noise(o, t, 0.1, 'lowpass', 700, 220, 0.8, 0.45, 0.001); Y.tone(o, t, 0.25, 'sine', 140, 90, 0.18, 0.002); for (var i = 0; i < 5; i++) Y.noise(o, t + 0.02 + i * 0.035, 0.03, 'bandpass', 3400 + i * 300, 2800, 3, 0.08, 0.001); }
    setTimeout(function () { T.slam(T.cx, T.yN - 14, 0.45); if (TR.cam) TR.cam.kick(1.2); }, 110);
    return true;
  };
  function handsTick(h) {
    var lx = 0, ly = 0;
    if (HN.look) { lx = clamp((HN.look.x - T.cx) * 0.05, -9, 9); ly = clamp((HN.look.y - (T.yN - 18)) * 0.04, -5, 3); }
    HN.tx = lx; HN.ty = ly;
    HN.x += (HN.tx - HN.x) * Math.min(1, h * 4); HN.y += (HN.ty - HN.y) * Math.min(1, h * 4);
    HN.flinch = Math.max(0, HN.flinch - h * 2.6); HN.bang = Math.max(0, HN.bang - h * 3.4);
    HN.tap += h;
  }
  var HK = 1.85;
  T.drawHands = function (ctx) {
    var t = performance.now() / 1000, fl = HN.flinch, bg = HN.bang;
    /* the bang: both fists come up off the steel and down on it */
    var lift = bg > 0 ? Math.sin(Math.min(1, (1 - bg) * 1.6) * Math.PI) * 9 : 0;
    var jx = (Math.random() - 0.5) * (fl * 2.2 + HN.tremble * 0.9), jy = -fl * 5 + (Math.random() - 0.5) * HN.tremble * 0.8 - lift;
    var breathe = Math.sin(t * 1.4) * 0.5;
    var cx = T.cx + HN.x + jx, cy = T.yN - 14 + HN.y + jy + breathe;
    /* the chain from the bar to the cuffs, under the hands (or snapped off it, when you've pulled the bar loose) */
    if (HN.free) { chain(ctx, cx, cy + 5 * HK, cx + 10, cy + 22, 3); }
    else chain(ctx, T.cuffBar.x, T.cuffBar.y + 0.5, cx, cy + 4 * HK, 4);
    ctx.save(); ctx.translate(cx, cy); ctx.scale(HK, HK);
    arm(ctx, { x: -11, y: 0 }, -1, t); arm(ctx, { x: 11, y: 0 }, 1, t);
    chain(ctx, -8, 4, 8, 4, 3);
    ctx.restore();
  };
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
    var cl = HN.clench, hx = wr.x, hy = wr.y, kw = 6.4 + cl * 0.3, ww = 4.4, ky = hy - 13.5, inner = -sd;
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
    /* the cuff: a steel band round the wrist, the hinge, a glint */
    ctx.fillStyle = '#9aa0a2'; ctx.strokeStyle = '#3a3e40'; ctx.lineWidth = 0.6;
    ctx.beginPath(); ctx.ellipse(wr.x, wr.y + 2.2, 6.2, 2.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#5d6264'; ctx.beginPath(); ctx.ellipse(wr.x, wr.y + 2.2, 4.4, 1.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c9cdcf'; ctx.fillRect(wr.x - 5, wr.y + 0.6, 10, 0.6);
    ctx.fillStyle = '#7d8284'; ctx.fillRect(wr.x + inner * 4.8 - 1, wr.y + 1.2, 2, 2.2);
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
  function chain(ctx, x0, y0, x1, y1, n) {
    var sag = 3 + Math.abs(x1 - x0) * 0.05;
    ctx.strokeStyle = '#8c9294'; ctx.lineWidth = 0.9;
    for (var i = 0; i < n; i++) {
      var k0 = (i + 0.5) / n, x = lerp(x0, x1, k0), y = lerp(y0, y1, k0) + Math.sin(k0 * Math.PI) * sag;
      ctx.beginPath(); ctx.ellipse(x, y, i % 2 ? 1.6 : 2.4, i % 2 ? 2.4 : 1.3, Math.atan2(y1 - y0, x1 - x0), 0, Math.PI * 2); ctx.stroke();
    }
  }
  T.reset = function () { T.card = null; T.dents.length = 0; T.blood.length = 0; T.spill = null; T.photos.length = 0; P.cup.spilt = false; P.cup.fresh = 0; P.file.docs = 3; P.rec.on = true; room.cam.on = true; };
})();
