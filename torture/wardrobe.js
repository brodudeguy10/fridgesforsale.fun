/* ============================================================
   TORTURE ROOM: the wardrobe.
   an officer is fifteen parts, and every one of them used to be
   dressed again from nothing every frame: his skin and shirt
   copied over, the outline drawn, the vest, the badge, the belt,
   POLICE written across his chest. he doesn't change that often.

   so each officer has a rack: every part of him, dressed, painted
   once, and the frame takes them off the hangers. a part is painted
   again when something happens to it, his head when his face moves.

   the man on the hooks doesn't use this. you're looking at him.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, J = G && G.jan; if (!J || !J.on) return;
  var S = G.S, q = function (v, n) { return Math.round((v || 0) * n); };
  var W = J.wardrobe = { paints: 0 };
  /* a bit finer than the screen shows, so turning a part doesn't soften it */
  function scale() { var c = TR.cam || { z: 2.5, dpr: 1 }; return Math.min(6, Math.max(2, Math.ceil(c.z * c.dpr * 1.2 * 2) / 2)); }
  /* round him with room for what hangs off that part: the holster, the collar, the cap */
  var ROOM = { pelvis: 5, chest: 2.6, hand: 2.4, abdomen: 1.6 };
  function size(d) { var m = (ROOM[d.kind] || 1.3) * S * 2; return d.r ? [d.r * 3.2 * S, d.r * 3.2 * S] : [d.wh[0] * S + m, d.wh[1] * S + m]; }
  function sheet(g, ks) {
    var L = g.sheet; if (L && L.ks === ks) return L;
    drop(g);
    L = g.sheet = { ks: ks, head: document.createElement('canvas'), slot: {}, headKey: '', headT: -9 };
    /* a hanger each, not one big sheet: chrome counts the whole of a picture every time a corner of it is used, and
       stops to flush when that adds up */
    g.list.forEach(function (p) {
      if (p.kind === 'head' || p.def.piece) return;
      var s = size(p.def), c = document.createElement('canvas'); c.width = Math.ceil(s[0] * ks); c.height = Math.ceil(s[1] * ks);
      L.slot[p.id] = { cv: c, key: '' };
    });
    var hs = Math.ceil(size(g.parts.head.def)[0] * ks); L.head.width = L.head.height = hs;
    return L;
  }
  function drop(g) { var L = g.sheet; if (!L) return; g.sheet = null; L.head.width = 0; for (var k in L.slot) L.slot[k].cv.width = 0; }
  /* does the frame take this part from the sheet? R (render.js) hands over the pieces of its own drawing, so what's on
     the sheet is drawn by the same code that would have drawn it live */
  W.part = function (ctx, g, p, R) {
    if (!g.cop || J.raw || !p.tex || p.def.piece || !p.attached) return 0;
    var t = p.tex, ks = scale(), d = p.def, head = p.kind === 'head';
    var L = sheet(g, ks), open = t.openings.length || t.ends.length;
    if (!head) {
      if (t.frac.length && t.frac.some(function (f) { return !f.out && f.bend; })) return 0;
      if (p.kind === 'hand' && g.br && g.br.surr > 0.3) return 0;
      var sl = L.slot[p.id]; if (!sl) return 0; var pc = sl.cv;
      var key = t.ver + '|' + t.frac.length + '|' + (open ? 1 : 0);
      if (sl.key !== key) {
        var x = pc.getContext('2d'); W.paints++; sl.key = key;
        x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, pc.width, pc.height); x.save(); x.setTransform(ks, 0, 0, ks, pc.width / 2, pc.height / 2);
        R.base(x, g, p); if (p.kind === 'hand') R.fingers(x, g, p); if (!open && G.gear) G.gear(x, g, p); x.restore();
      }
      ctx.drawImage(pc, -pc.width / 2 / ks, -pc.height / 2 / ks, pc.width / ks, pc.height / ks);
      return open ? 1 : 2;                       /* 1: his kit still goes on over the blood */
    }
    if (open || !g.alive || g.face || t.bruises.length || t.frac.length) return 0;
    var dm = g.dm || {}, br = g.br || {}, e = br.eye || { x: 0, y: 0 }, rg = dm.regions || {};
    var hk = [t.ver, q(dm.cons, 6), q(Math.max(-1, Math.min(1, e.x)), 7), q(Math.max(-1, Math.min(1, e.y)), 5), q((dm.pain || 0) / 130, 14), q(g.mouth, 14), br.mode === 'getup' ? 1 : 0, g.eyeOut ? g.eyeOut.join('') : '', g.teeth || 0, q(dm.mouthBlood, 8), rg.face ? rg.face.ais : 0, rg.cranium ? rg.cranium.ais + '.' + q(rg.cranium.organ, 5) : 0].join(',');
    var c = L.head, now = performance.now();
    if (hk !== L.headKey && (now - L.headT > 45 || L.headKey === '')) {
      var y = c.getContext('2d'); W.paints++; L.headKey = hk; L.headT = now;
      y.setTransform(1, 0, 0, 1, 0, 0); y.clearRect(0, 0, c.width, c.height); y.save(); y.setTransform(ks, 0, 0, ks, c.width / 2, c.height / 2);
      R.base(y, g, p, true); R.face(y, g, p); if (G.gear) G.gear(y, g, p); y.restore();
    }
    ctx.drawImage(c, -c.width / 2 / ks, -c.height / 2 / ks, c.width / ks, c.height / ks);
    return 3;
  };
  G.on('destroy', drop); W.drop = drop;
  /* the light on him: it comes from one lamp, so there are only so many ways it can fall on a forearm. each way is
     painted once (every seven degrees, six strengths) and shared between all of them */
  var lit = new Map();
  W.shade = function (ctx, g, p, paint) {
    var b = p.body, d = p.def, ks = scale() * 0.7, Lt = G.lightAt(b.position.x, b.position.y), u = G.dirLocal(b, Lt.x, Lt.y);
    var a = Math.round(Math.atan2(u.y, u.x) / (Math.PI * 2) * 48), lk = Math.round(Lt.k * 5) / 5; a = (a + 48) % 48;
    var key = (p.kind === 'foot' || p.kind === 'hand' ? d.id : p.kind) + a + '|' + lk + '|' + ks, c = lit.get(key);
    if (!c) {
      if (lit.size > 900) { var old = lit.keys(); for (var i = 0; i < 300; i++) lit.delete(old.next().value); }
      c = document.createElement('canvas'); var w = d.r ? d.r * 2 : d.wh[0], h = d.r ? d.r * 2 : d.wh[1], an = a / 48 * Math.PI * 2;
      c.width = Math.ceil((w * S + 2) * ks); c.height = Math.ceil((h * S + 2) * ks);
      var z = c.getContext('2d'); z.setTransform(ks, 0, 0, ks, c.width / 2, c.height / 2);
      paint(z, d, { x: Math.cos(an), y: Math.sin(an) }, (d.r || Math.max(d.wh[0], d.wh[1]) / 2) * S, lk, true);
      lit.set(key, c); W.lit = lit.size;
    }
    ctx.drawImage(c, -c.width / 2 / ks, -c.height / 2 / ks, c.width / ks, c.height / ks);
  };
  /* the round caps over the joints and the shadows on the floor: the same few shapes over and over */
  var dots = new Map();
  W.dot = function (ctx, x, y, r, fill, line, lw) {
    var ks = scale(), key = fill + line + r.toFixed(1) + ks, c = dots.get(key);
    if (!c) { if (dots.size > 160) dots.clear(); c = document.createElement('canvas'); c.width = c.height = Math.ceil((r + 1) * 2 * ks); var z = c.getContext('2d'); z.setTransform(ks, 0, 0, ks, c.width / 2, c.height / 2); z.beginPath(); z.arc(0, 0, r, 0, Math.PI * 2); z.fillStyle = fill; z.fill(); z.strokeStyle = line; z.lineWidth = lw; z.stroke(); dots.set(key, c); }
    ctx.drawImage(c, x - c.width / 2 / ks, y - c.width / 2 / ks, c.width / ks, c.width / ks);
  };
  var sh = document.createElement('canvas'); sh.width = 128; sh.height = 32; (function () { var z = sh.getContext('2d'); z.fillStyle = '#000'; z.beginPath(); z.ellipse(64, 16, 63, 15, 0, 0, Math.PI * 2); z.fill(); })();
  W.shadow = function (ctx, x, y, rx, ry, a) { var was = ctx.globalAlpha; ctx.globalAlpha = was * a; ctx.drawImage(sh, x - rx, y - ry, rx * 2, ry * 2); ctx.globalAlpha = was; };
})();
