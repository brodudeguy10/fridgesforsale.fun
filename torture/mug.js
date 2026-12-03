/* ============================================================
   TORTURE ROOM: the booking photo.
   your face, against the height chart, holding the board with the
   case number on it: front and side, the way the precinct takes
   them. it's the same face every arrest (the record made it the
   first time), with that night on it: the gauze where a round took
   the side of your head, the black eye from after you put your
   hands up, the gas still in your eyes, the scrape from the
   concrete, the sling, the taser holes in your shirt, somebody
   else's blood dried on your cheek. and what the arrests before
   it left: a scar, a prison haircut, a teardrop.
   drawn, not photographed: it can be drawn again any time, the
   same, for the rap sheet.
============================================================ */
(function () {
  'use strict';
  var TR = window.TR = window.TR || {};
  var MUG = TR.mug = {};
  var REC = function () { return TR.rec; };
  var PI = Math.PI, TAU = PI * 2;
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lerp(a, b, k) { return a + (b - a) * k; }

  /* ---------------- what tonight left on you, read out of the arrest */
  function marks(a, prior) {
    var inj = a.injuries || [], m = { head: false, ear: false, gas: a.how === 'gassed', scrape: a.how === 'tackled', beat: false, sling: null, shoulder: null, chest: 0, darts: 0, hand: { L: false, R: false }, pale: 0, blood: 0, nose: false, lip: false };
    inj.forEach(function (h) {
      var w = String(h.where || ''), what = String(h.what || '');
      if (/side of the head/.test(w)) m.head = true;
      if (/ears/.test(w)) m.ear = true;
      if (/gas/i.test(what)) m.gas = true;
      if (/concrete/.test(what)) { m.scrape = true; m.nose = true; }
      if (h.afterSurrender || /baton/.test(what)) { m.beat = true; m.lip = true; }
      /* the one from after they caught you leaving */
      if (/black eye/.test(what)) m.beat = true;
      if (/taser/.test(what)) { if (/chest|stomach/.test(w)) m.darts++; }
      else if (/left arm|left forearm/.test(w)) m.sling = m.sling || 'L';
      else if (/right arm|right forearm/.test(w)) m.sling = m.sling || 'R';
      else if (/left shoulder/.test(w)) m.shoulder = 'L';
      else if (/right shoulder|back of the shoulder/.test(w)) m.shoulder = m.shoulder || 'R';
      else if (/chest|stomach|ribs|hip/.test(w) && !h.lessLethal) m.chest++;
      if (/left hand/.test(w)) m.hand.L = true; if (/right hand/.test(w)) m.hand.R = true;
    });
    m.pale = clamp((60 - (a.hp == null ? 100 : a.hp)) / 50, 0, 0.8);
    var vs = a.victims || [], dead = vs.filter(function (v) { return v.dead && !v.dusty; }).length;
    m.blood = clamp(dead * 0.22 + vs.filter(function (v) { return v.hurt; }).length * 0.06 + ((a.chainsaw || 0) > 0 ? 0.35 : 0) + ((a.copsKilled || []).length ? 0.15 : 0), 0, 1);
    /* the ones before: a scar where a round grazed you, a split brow that healed wrong, the prison cut if you've only
       just come out, a teardrop if they put you away for killing police */
    m.scars = []; m.tear = false; m.buzz = false;
    (prior || []).forEach(function (p) {
      (p.injuries || []).forEach(function (h) { if (/side of the head/.test(h.where || '')) m.scars.push('temple'); if (h.afterSurrender) m.scars.push('brow'); if (/concrete/.test(h.what || '')) m.scars.push('chin'); });
      if (p.outcome === 'jailed' && (p.copsKilled || []).length) m.tear = true;
    });
    var last = prior && prior[prior.length - 1]; if (last && last.outcome === 'jailed') m.buzz = true;
    m.scars = m.scars.filter(function (s, i, arr) { return arr.indexOf(s) === i; });
    return m;
  }
  MUG.marks = marks;

  /* ---------------- the face you make for the camera (the same every time this arrest is drawn) */
  function look(a, n, R) {
    var r = R(), lw = a.lawyer;
    if (lw) return { name: 'dazed', lid: 0.18, browUp: 0.8, mouth: -0.1, smirk: 0, open: 0.25, eyeX: 0.4 };
    if (a.how === 'gassed') return { name: 'streaming', lid: 0.45, browIn: 0.4, mouth: -0.4, smirk: 0, open: 0.1, eyeX: 0 };
    if (r < (n >= 3 ? 0.35 : 0.18)) return { name: 'smirk', lid: 0.12, browIn: 0.1, mouth: 0.1, smirk: 0.8, open: 0, eyeX: 0 };
    if (r < 0.42) return { name: 'blank', lid: 0.2, mouth: 0, smirk: 0, open: 0, eyeX: 0 };
    if (r < 0.64) return { name: 'tired', lid: 0.42, mouth: -0.2, smirk: 0, open: 0, eyeX: 0.1 };
    if (r < 0.9) return { name: 'glare', lid: 0.06, browIn: 0.9, mouth: -0.35, smirk: 0, open: 0, eyeX: 0 };
    return { name: 'grin', lid: 0.15, mouth: 0.9, smirk: 0, open: 0.35, eyeX: 0 };
  }

  /* ---------------- paint */
  function hsl(s, dl, pale) { var l = s[2] - (dl || 0), sat = s[1] * (1 - (pale || 0) * 0.6); l += (pale || 0) * 6; return 'hsl(' + s[0] + ',' + sat.toFixed(1) + '%,' + clamp(l, 4, 92).toFixed(1) + '%)'; }
  function shadeHex(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; var f = function (c) { return Math.round(clamp(c * (1 + k), 0, 255)); }; return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')'; }
  function ell(x, cx, cy, rx, ry, rot, fill) { x.beginPath(); x.ellipse(cx, cy, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); if (fill) { x.fillStyle = fill; x.fill(); } }
  function blob(x, cx, cy, r, R, k, fill) {
    var n = 9 + Math.floor(R() * 5); x.beginPath();
    for (var i = 0; i <= n; i++) { var a = i / n * TAU, rr = r * (1 - k + R() * k * 2); var px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr; if (!i) x.moveTo(px, py); else x.lineTo(px, py); }
    x.closePath(); x.fillStyle = fill; x.fill();
  }
  function spatter(x, cx, cy, w, h, n, R, col) { for (var i = 0; i < n; i++) { var r = 0.5 + Math.pow(R(), 3) * 3.2; ell(x, cx + (R() - 0.5) * w, cy + (R() - 0.5) * h, r, r * (0.7 + R() * 0.5), R() * PI, col); } }

  /* the wall behind: the height chart, an inch every 14 pixels, the top of your head at y 70 */
  var PX = 14;
  function wall(x, w, h, y, R) {
    var g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#c4c6bd'); g.addColorStop(1, '#a9aba2'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    var top = 70, hi = y.height;
    x.font = '700 11px "Anonymous Pro", ui-monospace, monospace'; x.textBaseline = 'middle';
    for (var inch = hi - 6; inch <= hi + 30; inch++) {
      var yy = top + (hi - inch) * PX; if (yy < -4 || yy > h + 4) continue;
      var foot = inch % 12 === 0, half = inch % 6 === 0;
      if (inch % 2 && !foot) continue;
      x.fillStyle = foot ? 'rgba(30,32,30,0.55)' : half ? 'rgba(30,32,30,0.38)' : 'rgba(30,32,30,0.2)';
      x.fillRect(0, yy - (foot ? 1 : 0.5), w, foot ? 2 : 1);
      if (half) { var lab = Math.floor(inch / 12) + '\'' + (inch % 12) + '"'; x.fillStyle = 'rgba(25,27,25,0.7)'; x.textAlign = 'left'; x.fillText(lab, 6, yy - 8); x.textAlign = 'right'; x.fillText(lab, w - 6, yy - 8); }
    }
    /* scuffs and old tape on the wall */
    for (var i = 0; i < 26; i++) { x.fillStyle = 'rgba(60,58,50,' + (0.03 + R() * 0.05).toFixed(3) + ')'; x.fillRect(R() * w, R() * h, 2 + R() * 30, 0.6 + R() * 1.4); }
    x.fillStyle = 'rgba(220,214,180,0.35)'; x.fillRect(w * 0.08 + R() * 20, 16 + R() * 20, 26, 9);
  }

  /* ---------------- the front: you, straight on */
  function front(x, y, a, m, ex, R, o) {
    var W = 300, H = 380, cx = 150, cy = 150, pale = m.pale;
    var hw = 43 + y.jaw * 7 + y.face * 3, hh = 61;
    var skin = hsl(y.skin, 0, pale), skinD = hsl(y.skin, 9, pale), skinDD = hsl(y.skin, 18, pale);
    var hairStyle = m.buzz && y.hair !== 'bald' ? 'buzz' : y.hair, hairCol = y.hairCol; /* a bald man stays bald in prison */
    wall(x, W, H, y, R);
    /* the flash puts your shadow on the wall, down and to the right */
    x.save(); x.filter = 'blur(9px)'; x.fillStyle = 'rgba(20,22,20,0.32)'; ell(x, cx + 16, cy + 6, hw + 6, hh + 6, 0); x.fill(); x.fillRect(cx - 120 + 18, 250, 250, 140); x.restore(); x.filter = 'none';
    /* the long hair falls behind you */
    if (hairStyle === 'long' || hairStyle === 'mullet') {
      x.fillStyle = hairCol; x.beginPath(); x.moveTo(cx - hw - 6, cy - 20);
      if (hairStyle === 'long') { x.quadraticCurveTo(cx - hw - 16, cy + 70, cx - hw - 8, 260); x.lineTo(cx + hw + 8, 260); x.quadraticCurveTo(cx + hw + 16, cy + 70, cx + hw + 6, cy - 20); }
      else { x.quadraticCurveTo(cx - hw - 2, cy + 40, cx - hw * 0.7, 238); x.lineTo(cx + hw * 0.7, 238); x.quadraticCurveTo(cx + hw + 2, cy + 40, cx + hw + 6, cy - 20); }
      x.closePath(); x.fill();
    }
    /* the shoulders and the shirt */
    var sh = y.sleeve, shY = 246;
    x.fillStyle = sh; x.beginPath(); x.moveTo(-10, H); x.lineTo(-10, shY + 50); x.quadraticCurveTo(8, shY + 6, cx - 52, shY - 6); x.lineTo(cx + 52, shY - 6); x.quadraticCurveTo(W - 8, shY + 6, W + 10, shY + 50); x.lineTo(W + 10, H); x.closePath(); x.fill();
    x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(cx + 40, shY, W, H);
    if (y.shirt === 'flannel') { x.save(); x.globalAlpha = 0.22; x.strokeStyle = '#111'; x.lineWidth = 4; for (var px2 = -10; px2 < W + 20; px2 += 22) { x.beginPath(); x.moveTo(px2, shY - 10); x.lineTo(px2, H); x.stroke(); } for (var py2 = shY; py2 < H; py2 += 22) { x.beginPath(); x.moveTo(0, py2); x.lineTo(W, py2); x.stroke(); } x.restore(); }
    if (y.shirt === 'tank') { x.fillStyle = skin; x.beginPath(); x.moveTo(-10, shY + 50); x.quadraticCurveTo(8, shY + 6, cx - 52, shY - 6); x.lineTo(cx - 40, shY + 10); x.quadraticCurveTo(cx - 60, shY + 60, cx - 70, H); x.lineTo(-10, H); x.closePath(); x.fill(); x.beginPath(); x.moveTo(W + 10, shY + 50); x.quadraticCurveTo(W - 8, shY + 6, cx + 52, shY - 6); x.lineTo(cx + 40, shY + 10); x.quadraticCurveTo(cx + 60, shY + 60, cx + 70, H); x.lineTo(W + 10, H); x.closePath(); x.fill(); }
    /* the neck, the collar round it */
    var nw = hw * 0.56;
    x.fillStyle = skinD; x.beginPath(); x.moveTo(cx - nw, cy + 30); x.lineTo(cx - nw - 4, shY + 4); x.quadraticCurveTo(cx, shY + 26, cx + nw + 4, shY + 4); x.lineTo(cx + nw, cy + 30); x.closePath(); x.fill();
    x.fillStyle = 'rgba(0,0,0,0.22)'; x.beginPath(); x.moveTo(cx - nw, cy + 46); x.quadraticCurveTo(cx, cy + 82, cx + nw, cy + 46); x.lineTo(cx + nw, cy + 30); x.lineTo(cx - nw, cy + 30); x.closePath(); x.fill();
    if (y.shirt === 'hoodie') { x.fillStyle = shadeHex(sh, -0.12); x.beginPath(); x.ellipse(cx, shY + 2, nw + 26, 20, 0, PI, TAU); x.lineTo(cx + nw + 26, shY + 18); x.quadraticCurveTo(cx, shY + 40, cx - nw - 26, shY + 18); x.closePath(); x.fill(); x.strokeStyle = '#e8e4da'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 12, shY + 20); x.lineTo(cx - 14, shY + 60); x.moveTo(cx + 12, shY + 20); x.lineTo(cx + 14, shY + 58); x.stroke(); }
    else if (y.shirt === 'flannel' || y.shirt === 'work') { x.fillStyle = shadeHex(sh, 0.1); [-1, 1].forEach(function (s) { x.beginPath(); x.moveTo(cx + s * 4, shY + 14); x.lineTo(cx + s * (nw + 14), shY - 6); x.lineTo(cx + s * (nw + 22), shY + 12); x.closePath(); x.fill(); }); if (y.shirt === 'work') { x.fillStyle = 'rgba(0,0,0,0.15)'; x.fillRect(cx + 36, shY + 34, 34, 30); } }
    else if (y.shirt !== 'tank') { x.strokeStyle = shadeHex(sh, 0.18); x.lineWidth = 4; x.beginPath(); x.moveTo(cx - nw - 6, shY + 2); x.quadraticCurveTo(cx, shY + 22, cx + nw + 6, shY + 2); x.stroke(); }
    /* what they did to you below the neck: rounds, darts, the sling */
    var bloodC = 'rgba(92,10,8,0.78)';
    for (var c = 0; c < Math.min(2, m.chest); c++) { blob(x, cx - 30 + c * 64 + (R() - 0.5) * 16, shY + 70 + R() * 30, 20 + R() * 10, R, 0.35, bloodC); }
    if (m.shoulder) { var sx = m.shoulder === 'L' ? cx + 84 : cx - 84; blob(x, sx, shY + 20, 16, R, 0.3, bloodC); x.fillStyle = '#ece8dc'; x.save(); x.translate(sx, shY + 14); x.rotate(m.shoulder === 'L' ? 0.3 : -0.3); x.fillRect(-14, -9, 28, 18); x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 1; x.strokeRect(-14, -9, 28, 18); x.restore(); blob(x, sx + 2, shY + 15, 6, R, 0.3, 'rgba(150,20,14,0.7)'); }
    for (var d = 0; d < m.darts; d++) { var dx = cx - 24 + d * 30, dy = shY + 66 + d * 14; ell(x, dx, dy, 2.2, 2.2, 0, '#140806'); ell(x, dx + 6, dy + 18, 2, 2, 0, '#140806'); ell(x, dx + 1, dy + 2, 4, 3, 0, 'rgba(120,14,10,0.5)'); }
    if (m.sling) { var sL = m.sling === 'L'; x.fillStyle = '#e6e1d3'; x.beginPath(); x.moveTo(cx + (sL ? -nw : nw), shY + 2); x.lineTo(cx + (sL ? -nw - 12 : nw + 12), shY + 4); x.lineTo(cx + (sL ? 110 : -110), H); x.lineTo(cx + (sL ? 70 : -70), H); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 1; x.stroke(); }
    if (m.blood > 0.05) spatter(x, cx, shY + 70, 220, 120, Math.round(m.blood * 60), R, 'rgba(84,10,8,0.7)');
    /* the ears */
    var er = 7 + y.ears * 3, eh = 14 + y.ears * 4;
    [-1, 1].forEach(function (s) { ell(x, cx + s * (hw + 2), cy + 4, er, eh, s * 0.1, skinD); x.strokeStyle = 'rgba(90,40,30,0.35)'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(cx + s * (hw + 3), cy + 5, er * 0.45, eh * 0.6, s * 0.1, s > 0 ? -1.6 : 1.6, s > 0 ? 1.6 : 4.7); x.stroke(); });
    if (m.ear) { x.strokeStyle = 'rgba(96,10,8,0.85)'; x.lineWidth = 2.2; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - hw - 2, cy + 12); x.quadraticCurveTo(cx - hw + 1, cy + 50, cx - nw - 2, cy + 90); x.stroke(); ell(x, cx - hw - 1, cy + 6, 4, 4, 0, '#f2efe6'); }
    /* the head */
    x.fillStyle = skin; x.beginPath();
    x.moveTo(cx, cy - hh);
    x.bezierCurveTo(cx + hw * 0.78, cy - hh, cx + hw, cy - hh * 0.62, cx + hw, cy - 10);
    x.bezierCurveTo(cx + hw * 1.03, cy + 20, cx + hw * 0.86, cy + 42, cx + hw * 0.6, cy + 52);
    x.quadraticCurveTo(cx + hw * 0.32, hh + cy + 2, cx, cy + hh);
    x.quadraticCurveTo(cx - hw * 0.32, hh + cy + 2, cx - hw * 0.6, cy + 52);
    x.bezierCurveTo(cx - hw * 0.86, cy + 42, cx - hw * 1.03, cy + 20, cx - hw, cy - 10);
    x.bezierCurveTo(cx - hw, cy - hh * 0.62, cx - hw * 0.78, cy - hh, cx, cy - hh);
    x.closePath(); x.fill();
    x.save(); x.clip();
    /* shading: the far cheek and the jaw a little darker, the flash bright on the forehead and the nose */
    var gs = x.createLinearGradient(cx - hw, 0, cx + hw, 0); gs.addColorStop(0, 'rgba(255,240,220,0.08)'); gs.addColorStop(0.55, 'rgba(0,0,0,0)'); gs.addColorStop(1, 'rgba(40,16,10,0.22)'); x.fillStyle = gs; x.fillRect(cx - hw - 4, cy - hh - 4, hw * 2 + 8, hh * 2 + 8);
    ell(x, cx - 6, cy - 32, 22, 12, 0, 'rgba(255,250,240,0.12)');
    if (pale > 0.2) ell(x, cx, cy - 10, hw, hh, 0, 'rgba(210,220,210,' + (pale * 0.18).toFixed(3) + ')');
    /* the beating after you gave up: the eye goes purple, the cheek swells */
    if (m.beat) { var bx = cx - 19; var gb = x.createRadialGradient(bx, cy - 4, 2, bx, cy - 4, 22); gb.addColorStop(0, 'rgba(70,20,60,0.75)'); gb.addColorStop(0.6, 'rgba(80,30,70,0.45)'); gb.addColorStop(1, 'rgba(90,40,60,0)'); x.fillStyle = gb; x.fillRect(bx - 26, cy - 30, 52, 52); ell(x, cx - 26, cy + 18, 14, 10, 0.2, 'rgba(120,50,60,0.28)'); }
    if (m.scrape) { x.save(); x.globalAlpha = 0.85; for (var k = 0; k < 40; k++) { x.fillStyle = 'rgba(' + (140 + R() * 40 | 0) + ',' + (40 + R() * 20 | 0) + ',30,' + (0.25 + R() * 0.4).toFixed(2) + ')'; x.fillRect(cx + 10 + R() * 26, cy + 4 + R() * 22, 1 + R() * 3, 0.6 + R()); } for (k = 0; k < 18; k++) { x.fillStyle = 'rgba(130,30,24,0.4)'; x.fillRect(cx - 20 + R() * 34, cy - hh + 22 + R() * 14, 1 + R() * 2.5, 0.8); } x.restore(); }
    if (m.gas) { ell(x, cx - 18, cy - 4, 18, 11, 0, 'rgba(190,50,50,0.22)'); ell(x, cx + 18, cy - 4, 18, 11, 0, 'rgba(190,50,50,0.22)'); }
    x.restore();
    /* eyes */
    var eyY = cy - 6, eyX = 18, ew = 10.5, ehh = 5;
    [-1, 1].forEach(function (s) {
      var exx = cx + s * eyX, lid = clamp(ex.lid + (m.gas ? 0.35 : 0) + (m.beat && s < 0 ? 0.4 : 0), 0, 0.9);
      ell(x, exx, eyY + 1, ew + 4, ehh + 4, 0, 'rgba(60,24,16,0.16)');
      x.save(); x.beginPath(); x.ellipse(exx, eyY, ew, ehh, 0, 0, TAU); x.clip();
      x.fillStyle = m.gas ? '#e9c8c0' : '#efe9de'; x.fillRect(exx - ew, eyY - ehh, ew * 2, ehh * 2);
      if (m.gas || m.pale > 0.4) { x.strokeStyle = 'rgba(190,40,40,0.55)'; x.lineWidth = 0.6; x.beginPath(); x.moveTo(exx - ew, eyY); x.lineTo(exx - 4, eyY + 1); x.moveTo(exx + ew, eyY - 1); x.lineTo(exx + 5, eyY); x.stroke(); }
      var ix = exx + ex.eyeX * 2.5;
      ell(x, ix, eyY + 0.4, 4.3, 4.3, 0, y.eye); ell(x, ix, eyY + 0.4, 2, 2, 0, o.redeye ? '#8a1408' : '#0e0907');
      ell(x, ix - 1.4, eyY - 1.3, 1.1, 1.1, 0, 'rgba(255,255,255,0.85)');
      x.fillStyle = skinD; x.fillRect(exx - ew, eyY - ehh, ew * 2, ehh * 2 * lid);
      x.restore();
      x.strokeStyle = 'rgba(30,14,10,0.85)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(exx - ew, eyY); x.quadraticCurveTo(exx, eyY - ehh * 1.2 + ehh * 2 * lid, exx + ew, eyY); x.stroke();
      x.strokeStyle = 'rgba(80,36,26,0.35)'; x.lineWidth = 0.8; x.beginPath(); x.moveTo(exx - ew * 0.9, eyY + ehh * 0.9); x.quadraticCurveTo(exx, eyY + ehh * 1.7, exx + ew * 0.9, eyY + ehh * 0.9); x.stroke();
      if (m.gas) { x.strokeStyle = 'rgba(210,225,235,0.45)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(exx - s * 5, eyY + 5); x.quadraticCurveTo(exx - s * 6, eyY + 20, exx - s * 4, eyY + 34); x.stroke(); }
    });
    /* brows */
    var bw = 1.6 + y.brow * 2.4, browY = cy - 19 - (ex.browUp || 0) * 4;
    x.strokeStyle = hairCol === '#b89060' ? '#7a5a3a' : shadeHex(hairCol, -0.1); x.lineCap = 'round'; x.lineWidth = bw;
    [-1, 1].forEach(function (s) { var inn = (ex.browIn || 0) * 4; x.beginPath(); x.moveTo(cx + s * 9, browY + inn); x.quadraticCurveTo(cx + s * 19, browY - 4 + inn * 0.2, cx + s * 30, browY + 1); x.stroke(); });
    if (m.beat) { x.strokeStyle = 'rgba(110,12,10,0.9)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(cx - 26, browY - 4); x.lineTo(cx - 19, browY + 3); x.stroke(); }
    /* the nose */
    var nl = 18 + y.nose * 8, nwid = 8 + y.nose * 4 + (m.nose ? 3 : 0), ny = cy + 2;
    x.strokeStyle = 'rgba(90,40,30,0.4)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(cx - 4, ny - 12); x.quadraticCurveTo(cx - 7 + (m.nose ? 3 : 0), ny + nl * 0.5, cx - nwid * 0.6, ny + nl * 0.85); x.stroke();
    ell(x, cx + (m.nose ? 2 : 0), ny + nl * 0.85, nwid * 0.75, 5, 0, skinD);
    [-1, 1].forEach(function (s) { ell(x, cx + s * nwid * 0.42 + (m.nose ? 2 : 0), ny + nl * 0.92, 2.6, 1.6, s * 0.4, 'rgba(40,14,10,0.6)'); });
    if (m.nose) { x.strokeStyle = 'rgba(100,12,10,0.8)'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(cx - 3, ny + nl + 1); x.lineTo(cx - 4, ny + nl + 12); x.stroke(); }
    /* the mouth */
    var my = cy + 36, mw = 14 + y.lips * 4;
    if (ex.open > 0.15) { ell(x, cx + 1, my, mw * 0.9, 3 + ex.open * 6, 0, '#2a0b08'); x.fillStyle = '#ece4d2'; x.fillRect(cx - mw * 0.65, my - 3 - ex.open * 4, mw * 1.3, 2.6 + ex.open * 2); }
    x.strokeStyle = '#6a3830'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(cx - mw, my - ex.mouth * 3); x.quadraticCurveTo(cx, my + 3 * (1 - Math.abs(ex.mouth)) - ex.mouth * -4 + ex.mouth * 1, cx + mw, my - ex.mouth * 3 - ex.smirk * 5); x.stroke();
    x.strokeStyle = 'rgba(110,60,50,0.3)'; x.lineWidth = 1; x.beginPath(); x.moveTo(cx - mw * 0.6, my + 7); x.quadraticCurveTo(cx, my + 10, cx + mw * 0.6, my + 7); x.stroke();
    if (m.lip) { ell(x, cx - 5, my + 4, 3.5, 2.6, 0, 'rgba(120,20,16,0.8)'); x.strokeStyle = 'rgba(100,12,10,0.7)'; x.lineWidth = 1.4; x.beginPath(); x.moveTo(cx - 5, my + 5); x.lineTo(cx - 6, my + 16); x.stroke(); }
    /* the face hair */
    var fc = shadeHex(hairCol, -0.05);
    if (y.facial === 'stubble' || y.facial === 'beard' || y.facial === 'chinstrap') {
      x.save(); x.beginPath(); x.moveTo(cx - hw, cy + 2); x.quadraticCurveTo(cx - hw * 0.9, cy + hh, cx, cy + hh + 2); x.quadraticCurveTo(cx + hw * 0.9, cy + hh, cx + hw, cy + 2);
      if (y.facial === 'chinstrap') { x.lineTo(cx + hw - 8, cy + 6); x.quadraticCurveTo(cx + hw * 0.7, cy + hh - 8, cx, cy + hh - 6); x.quadraticCurveTo(cx - hw * 0.7, cy + hh - 8, cx - hw + 8, cy + 6); }
      else { x.lineTo(cx + hw * 0.62, cy + 14); x.quadraticCurveTo(cx + hw * 0.4, my - 6, cx + 16, my - 8); x.lineTo(cx - 16, my - 8); x.quadraticCurveTo(cx - hw * 0.4, my - 6, cx - hw * 0.62, cy + 14); }
      x.closePath(); x.clip();
      if (y.facial === 'stubble') { for (var s2 = 0; s2 < 420; s2++) { x.fillStyle = 'rgba(30,22,18,' + (0.18 + R() * 0.25).toFixed(2) + ')'; x.fillRect(cx - hw + R() * hw * 2, cy + R() * (hh + 4), 1, 1); } }
      else { x.fillStyle = fc; x.fillRect(cx - hw - 2, cy, hw * 2 + 4, hh + 4); x.globalAlpha = 0.25; for (s2 = 0; s2 < 60; s2++) { x.strokeStyle = 'rgba(0,0,0,0.5)'; x.lineWidth = 0.8; var bx2 = cx - hw + R() * hw * 2, by2 = cy + R() * hh; x.beginPath(); x.moveTo(bx2, by2); x.lineTo(bx2 + (R() - 0.5) * 3, by2 + 4); x.stroke(); } }
      x.restore();
    }
    if (y.facial === 'stache' || y.facial === 'goatee' || y.facial === 'beard') { x.fillStyle = fc; x.beginPath(); x.moveTo(cx - mw - 2, my + 1); x.quadraticCurveTo(cx - 8, my - 10, cx, my - 7); x.quadraticCurveTo(cx + 8, my - 10, cx + mw + 2, my + 1); x.quadraticCurveTo(cx + 6, my - 4, cx, my - 3); x.quadraticCurveTo(cx - 6, my - 4, cx - mw - 2, my + 1); x.fill(); }
    if (y.facial === 'goatee') { ell(x, cx, my + 15, 9, 9, 0, fc); }
    /* marks that stay */
    if (y.mole) ell(x, cx + y.mole.x * hw, cy + y.mole.y * hh * 0.5, 1.8, 1.8, 0, 'rgba(60,30,20,0.85)');
    if (m.tear) { x.fillStyle = 'rgba(30,40,70,0.75)'; x.beginPath(); x.moveTo(cx + eyX + 2, eyY + 11); x.quadraticCurveTo(cx + eyX + 5, eyY + 17, cx + eyX + 2, eyY + 19); x.quadraticCurveTo(cx + eyX - 1, eyY + 17, cx + eyX + 2, eyY + 11); x.fill(); }
    x.strokeStyle = 'rgba(200,170,160,0.55)'; x.lineWidth = 1.2;
    m.scars.forEach(function (sc) { x.beginPath(); if (sc === 'temple') { x.moveTo(cx + hw - 12, cy - 34); x.lineTo(cx + hw - 3, cy - 20); } else if (sc === 'brow') { x.moveTo(cx - 28, browY - 6); x.lineTo(cx - 22, browY + 5); } else { x.moveTo(cx + 6, cy + hh - 8); x.lineTo(cx + 14, cy + hh - 2); } x.stroke(); });
    /* hair, in front */
    hairFront(x, hairStyle, hairCol, cx, cy, hw, hh, y, R);
    /* the gauze, where a round took the side of your head */
    if (m.head) { x.fillStyle = '#efebe0'; x.beginPath(); x.moveTo(cx - hw - 3, cy - 40); x.quadraticCurveTo(cx, cy - 52, cx + hw + 3, cy - 40); x.lineTo(cx + hw + 4, cy - 24); x.quadraticCurveTo(cx, cy - 36, cx - hw - 4, cy - 24); x.closePath(); x.fill(); x.strokeStyle = 'rgba(0,0,0,0.12)'; x.lineWidth = 1; x.stroke(); blob(x, cx - hw + 6, cy - 33, 9, R, 0.3, 'rgba(140,18,14,0.75)'); x.fillStyle = 'rgba(230,225,210,0.9)'; x.fillRect(cx + hw - 18, cy - 40, 10, 15); }
    /* the hat (some nights) */
    if (a.hat) { x.fillStyle = '#3a2a1a'; ell(x, cx, cy - hh + 12, hw + 40, 13, 0); x.fill(); x.beginPath(); x.moveTo(cx - hw + 2, cy - hh + 12); x.quadraticCurveTo(cx - hw + 6, cy - hh - 40, cx, cy - hh - 34); x.quadraticCurveTo(cx + hw - 6, cy - hh - 40, cx + hw - 2, cy - hh + 12); x.closePath(); x.fill(); x.fillStyle = '#1e140c'; x.fillRect(cx - hw + 3, cy - hh + 2, hw * 2 - 6, 7); }
    /* somebody else's blood, dried on your face */
    if (m.blood > 0.1) { x.save(); x.beginPath(); x.ellipse(cx, cy + 6, hw, hh, 0, 0, TAU); x.clip(); spatter(x, cx + 10, cy + 10, hw * 1.6, hh * 1.4, Math.round(m.blood * 34), R, 'rgba(84,10,8,0.75)'); x.restore(); }
    /* the board you hold, and your hands on it */
    if (o.placard !== false) placard(x, a, cx, 304, m, y, skin, skinD);
  }
  function hairFront(x, st, col, cx, cy, hw, hh, y, R) {
    if (st === 'bald') { x.fillStyle = col; [-1, 1].forEach(function (s) { x.beginPath(); x.moveTo(cx + s * hw, cy - 30); x.quadraticCurveTo(cx + s * (hw + 3), cy - 6, cx + s * (hw - 1), cy + 6); x.lineTo(cx + s * (hw - 6), cy - 24); x.closePath(); x.fill(); }); ell(x, cx - 12, cy - hh + 14, 16, 6, -0.3, 'rgba(255,255,255,0.25)'); return; }
    var line = cy - 34 + (y.age > 40 ? 6 : 0);
    x.fillStyle = col; x.beginPath();
    x.moveTo(cx - hw - 2, cy - 4);
    x.bezierCurveTo(cx - hw - 4, cy - hh - 4, cx + hw + 4, cy - hh - 4, cx + hw + 2, cy - 4);
    if (st === 'shaggy') { x.lineTo(cx + hw - 4, cy - 16); x.quadraticCurveTo(cx + 20, cy - 20, cx, cy - 22); x.quadraticCurveTo(cx - 20, cy - 20, cx - hw + 4, cy - 16); }
    else { x.lineTo(cx + hw - 3, cy - 22); x.quadraticCurveTo(cx + hw * 0.4, line - 4, cx, line); x.quadraticCurveTo(cx - hw * 0.4, line - 4, cx - hw + 3, cy - 22); }
    x.closePath();
    if (st === 'buzz') { x.save(); x.globalAlpha = 0.55; x.fill(); x.clip(); x.globalAlpha = 1; for (var i = 0; i < 500; i++) { x.fillStyle = 'rgba(0,0,0,' + (0.1 + R() * 0.25).toFixed(2) + ')'; x.fillRect(cx - hw + R() * hw * 2, cy - hh - 4 + R() * 60, 1, 1); } x.restore(); return; }
    x.fill();
    if (st === 'messy') { for (var k = 0; k < 11; k++) { var ax = cx - hw + 6 + k * (hw * 2 - 12) / 10, ay = cy - hh + 4 + Math.abs(k - 5) * 2.2; x.beginPath(); x.moveTo(ax - 6, ay + 8); x.lineTo(ax + (R() - 0.5) * 10, ay - 8 - R() * 10); x.lineTo(ax + 6, ay + 8); x.closePath(); x.fill(); } }
    if (st === 'curly') { for (k = 0; k < 16; k++) { var a = PI * (1.05 + k * 0.058); ell(x, cx + Math.cos(a) * (hw + 2), cy - 6 + Math.sin(a) * (hh * 0.9), 8 + R() * 3, 8 + R() * 3, 0); x.fill(); } }
    if (st === 'slick') { x.strokeStyle = 'rgba(255,255,255,0.2)'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - hw * 0.5, cy - hh + 6); x.quadraticCurveTo(cx, cy - hh, cx + hw * 0.5, cy - hh + 8); x.stroke(); }
    if (st === 'mullet' || st === 'crop' || st === 'messy' || st === 'long') { x.strokeStyle = 'rgba(0,0,0,0.18)'; x.lineWidth = 1; for (k = 0; k < 12; k++) { var hx = cx - hw * 0.7 + R() * hw * 1.4; x.beginPath(); x.moveTo(hx, line - 2); x.lineTo(hx + (R() - 0.5) * 8, cy - hh + 6); x.stroke(); } }
    if (st === 'long') { x.fillStyle = col; [-1, 1].forEach(function (s) { x.beginPath(); x.moveTo(cx + s * 6, line - 2); x.quadraticCurveTo(cx + s * (hw - 4), cy - 20, cx + s * (hw + 4), cy + 50); x.lineTo(cx + s * (hw + 8), cy - 10); x.quadraticCurveTo(cx + s * hw, cy - hh, cx + s * 6, line - 2); x.fill(); }); }
  }
  function placard(x, a, cx, py, m, y, skin, skinD) {
    var w = 172, h = 74, px = cx - w / 2;
    x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(px + 4, py + 5, w, h);
    x.fillStyle = '#16171a'; x.fillRect(px, py, w, h);
    x.strokeStyle = '#2c2e32'; x.lineWidth = 2; x.strokeRect(px + 3, py + 3, w - 6, h - 6);
    var d = new Date(a.date || Date.now()), two = function (n) { return (n < 10 ? '0' : '') + n; };
    x.fillStyle = '#ecebe4'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = '700 11px "Anonymous Pro", ui-monospace, monospace'; x.fillText('MARLOW POLICE DEPT \u00b7 PCT 9', cx, py + 17);
    x.font = '700 21px "Anonymous Pro", ui-monospace, monospace'; x.fillText(String(a.id || 'TR-00000'), cx, py + 41);
    x.font = '700 13px "Anonymous Pro", ui-monospace, monospace'; x.fillText(two(d.getMonth() + 1) + ' ' + two(d.getDate()) + ' ' + two(d.getFullYear() % 100) + '   #' + (a.n || 1), cx, py + 62);
    /* your hands on the edges of it */
    [-1, 1].forEach(function (s) {
      var hx = cx + s * (w / 2 - 4), hy = py + h - 6, hurt = s < 0 ? m.hand.R : m.hand.L;
      /* the sleeve, the back of the hand, four fingers over the front of the board */
      x.fillStyle = y.sleeve; x.fillRect(hx - 14 + s * 8, hy + 8, 28, 40);
      x.fillStyle = skinD; x.beginPath(); x.ellipse(hx + s * 4, hy + 6, 15, 12, s * 0.25, 0, TAU); x.fill();
      for (var f = 0; f < 4; f++) {
        var fy = hy - 14 + f * 6.2, fx = hx - s * 6;
        x.fillStyle = hurt ? '#ebe6d8' : skin; x.beginPath(); x.ellipse(fx, fy, 9.5, 3.4, s * 0.12, 0, TAU); x.fill();
        x.strokeStyle = hurt ? 'rgba(0,0,0,0.14)' : 'rgba(40,16,10,0.42)'; x.lineWidth = 0.9; x.stroke();
        if (!hurt) { ell(x, fx - s * 7, fy, 1.6, 1.9, 0, 'rgba(255,230,220,0.35)'); }
      }
      x.fillStyle = hurt ? '#ebe6d8' : skin; x.beginPath(); x.ellipse(hx + s * 9, hy - 14, 4.5, 8, s * -0.5, 0, TAU); x.fill();
      if (hurt) { ell(x, hx - s * 4, hy - 6, 4, 3, 0, 'rgba(150,20,14,0.6)'); x.strokeStyle = 'rgba(0,0,0,0.1)'; x.lineWidth = 1; for (f = 0; f < 3; f++) { x.beginPath(); x.moveTo(hx - s * 14, hy - 12 + f * 7); x.lineTo(hx + s * 4, hy - 9 + f * 7); x.stroke(); } }
    });
  }

  /* ---------------- the side: you, turned left */
  function side(x, y, a, m, ex, R) {
    var W = 300, H = 380, cx = 156, cy = 150, pale = m.pale;
    var skin = hsl(y.skin, 0, pale), skinD = hsl(y.skin, 9, pale);
    var hairStyle = m.buzz && y.hair !== 'bald' ? 'buzz' : y.hair, col = y.hairCol, nose = 6 + y.nose * 9 + (m.nose ? 2 : 0);
    wall(x, W, H, y, R);
    x.save(); x.filter = 'blur(9px)'; x.fillStyle = 'rgba(20,22,20,0.3)'; ell(x, cx + 22, cy + 6, 56, 66, 0); x.fill(); x.restore(); x.filter = 'none';
    if (hairStyle === 'long' || hairStyle === 'mullet') { x.fillStyle = col; x.beginPath(); x.moveTo(cx + 20, cy - 50); x.quadraticCurveTo(cx + 70, cy, cx + (hairStyle === 'long' ? 50 : 34), hairStyle === 'long' ? 262 : 236); x.lineTo(cx + 8, hairStyle === 'long' ? 262 : 236); x.lineTo(cx + 10, cy); x.closePath(); x.fill(); }
    /* the body, side on */
    x.fillStyle = y.sleeve; x.beginPath(); x.moveTo(cx - 70, H); x.quadraticCurveTo(cx - 74, 262, cx - 36, 244); x.lineTo(cx + 34, 238); x.quadraticCurveTo(cx + 92, 250, cx + 96, H); x.closePath(); x.fill();
    if (m.sling === 'L') { x.fillStyle = '#e6e1d3'; x.beginPath(); x.moveTo(cx - 10, 244); x.lineTo(cx + 6, 242); x.lineTo(cx - 40, H); x.lineTo(cx - 64, H); x.closePath(); x.fill(); }
    if (m.blood > 0.05) spatter(x, cx, 300, 150, 110, Math.round(m.blood * 40), R, 'rgba(84,10,8,0.7)');
    /* the neck */
    x.fillStyle = skinD; x.beginPath(); x.moveTo(cx - 22, cy + 40); x.lineTo(cx - 26, 248); x.lineTo(cx + 30, 244); x.lineTo(cx + 28, cy + 30); x.closePath(); x.fill();
    /* the head in profile, the nose to the left */
    x.fillStyle = skin; x.beginPath();
    x.moveTo(cx + 26, cy + 46);
    x.bezierCurveTo(cx + 58, cy + 30, cx + 60, cy - 50, cx + 8, cy - 62);
    x.bezierCurveTo(cx - 26, cy - 66, cx - 44, cy - 46, cx - 44, cy - 26);
    x.quadraticCurveTo(cx - 47, cy - 16, cx - 45, cy - 10);
    x.lineTo(cx - 45 - nose * 0.5, cy + 6);
    x.lineTo(cx - 46 - nose, cy + 20);
    x.quadraticCurveTo(cx - 44 - nose * 0.6, cy + 26, cx - 41, cy + 26);
    x.quadraticCurveTo(cx - 44, cy + 31, cx - 42, cy + 34);
    x.lineTo(cx - 38, cy + 36);
    x.quadraticCurveTo(cx - 43, cy + 40, cx - 40, cy + 43);
    x.quadraticCurveTo(cx - 40 - y.jaw * 3, cy + 56, cx - 30, cy + 60);
    x.quadraticCurveTo(cx - 6, cy + 62, cx - 2, cy + 50);
    x.closePath(); x.fill();
    var g = x.createLinearGradient(cx - 46, 0, cx + 56, 0); g.addColorStop(0, 'rgba(255,240,220,0.08)'); g.addColorStop(1, 'rgba(40,16,10,0.22)'); x.fillStyle = g; x.fill();
    if (m.gas) ell(x, cx - 30, cy - 4, 14, 9, 0, 'rgba(190,50,50,0.22)');
    if (m.scrape) { for (var k = 0; k < 26; k++) { x.fillStyle = 'rgba(150,44,30,' + (0.25 + R() * 0.35).toFixed(2) + ')'; x.fillRect(cx - 34 + R() * 20, cy + 6 + R() * 24, 1 + R() * 3, 0.8); } }
    /* the ear, the eye, the brow, the mouth */
    ell(x, cx + 12, cy + 6, 9 + y.ears * 3, 16 + y.ears * 4, 0.15, skinD); x.strokeStyle = 'rgba(90,40,30,0.4)'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(cx + 13, cy + 7, 4, 9, 0.15, -1.4, 1.9); x.stroke();
    if (m.ear) { x.strokeStyle = 'rgba(96,10,8,0.85)'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(cx + 10, cy + 16); x.quadraticCurveTo(cx + 14, cy + 50, cx + 8, cy + 92); x.stroke(); ell(x, cx + 11, cy + 8, 3.5, 3.5, 0, '#f2efe6'); }
    var lid = clamp(ex.lid + (m.gas ? 0.35 : 0), 0, 0.9);
    x.save(); x.beginPath(); x.moveTo(cx - 37, cy - 6); x.quadraticCurveTo(cx - 30, cy - 11, cx - 24, cy - 6); x.quadraticCurveTo(cx - 30, cy - 1, cx - 37, cy - 6); x.clip();
    x.fillStyle = m.gas ? '#e9c8c0' : '#efe9de'; x.fillRect(cx - 40, cy - 14, 20, 14); ell(x, cx - 34, cy - 6, 2.8, 3.6, 0, y.eye); ell(x, cx - 35, cy - 6, 1.3, 1.8, 0, '#0e0907');
    x.fillStyle = skinD; x.fillRect(cx - 40, cy - 12, 20, 12 * lid); x.restore();
    x.strokeStyle = 'rgba(30,14,10,0.85)'; x.lineWidth = 1.1; x.beginPath(); x.moveTo(cx - 37, cy - 6); x.quadraticCurveTo(cx - 30, cy - 11 + 10 * lid, cx - 24, cy - 6); x.stroke();
    x.strokeStyle = shadeHex(col, -0.1); x.lineWidth = 1.6 + y.brow * 2.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - 42, cy - 17 + (ex.browIn || 0) * 3); x.quadraticCurveTo(cx - 32, cy - 22, cx - 20, cy - 19); x.stroke();
    x.strokeStyle = '#6a3830'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(cx - 40, cy + 35); x.lineTo(cx - 30 + ex.smirk * 2, cy + 35 - ex.mouth * 2 - ex.smirk * 2); x.stroke();
    if (m.lip) ell(x, cx - 41, cy + 39, 2.6, 2.2, 0, 'rgba(120,20,16,0.85)');
    if (m.nose) { x.strokeStyle = 'rgba(100,12,10,0.8)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(cx - 44, cy + 26); x.lineTo(cx - 44, cy + 34); x.stroke(); }
    var fc = shadeHex(col, -0.05);
    if (y.facial === 'stubble') { for (k = 0; k < 220; k++) { x.fillStyle = 'rgba(30,22,18,' + (0.18 + R() * 0.25).toFixed(2) + ')'; x.fillRect(cx - 40 + R() * 46, cy + 30 + R() * 30, 1, 1); } }
    if (y.facial === 'beard' || y.facial === 'chinstrap') { x.fillStyle = fc; x.beginPath(); x.moveTo(cx + 4, cy + 18); x.quadraticCurveTo(cx + 6, cy + 54, cx - 30, cy + 62); x.quadraticCurveTo(cx - 44, cy + 56, cx - 41, cy + (y.facial === 'beard' ? 40 : 52)); x.lineTo(cx - 20, cy + 46); x.closePath(); x.fill(); }
    if (y.facial === 'stache' || y.facial === 'goatee' || y.facial === 'beard') { x.fillStyle = fc; x.beginPath(); x.moveTo(cx - 42, cy + 29); x.quadraticCurveTo(cx - 36, cy + 26, cx - 28, cy + 31); x.lineTo(cx - 40, cy + 34); x.closePath(); x.fill(); }
    if (y.facial === 'goatee') ell(x, cx - 38, cy + 50, 6, 8, 0.3, fc);
    if (m.tear) { x.fillStyle = 'rgba(30,40,70,0.75)'; ell(x, cx - 31, cy + 6, 1.6, 2.6, 0); x.fill(); }
    /* the hair from the side */
    if (hairStyle === 'bald') { x.fillStyle = col; x.beginPath(); x.moveTo(cx - 2, cy - 10); x.quadraticCurveTo(cx + 40, cy - 16, cx + 50, cy + 6); x.lineTo(cx + 40, cy + 10); x.quadraticCurveTo(cx + 26, cy - 2, cx + 2, cy - 2); x.closePath(); x.fill(); ell(x, cx - 4, cy - 50, 16, 6, -0.4, 'rgba(255,255,255,0.22)'); }
    else {
      x.fillStyle = col; x.globalAlpha = hairStyle === 'buzz' ? 0.55 : 1; x.beginPath();
      x.moveTo(cx - 38, cy - 34);
      x.bezierCurveTo(cx - 30, cy - 70, cx + 40, cy - 72, cx + 56, cy - 22);
      x.quadraticCurveTo(cx + 62, cy + 12, cx + 46, cy + 30);
      x.lineTo(cx + 26, cy + 6);
      x.quadraticCurveTo(cx + 6, cy - 6, cx + 2, cy - 24);
      x.quadraticCurveTo(cx - 20, cy - 34, cx - 38, cy - 34);
      x.closePath(); x.fill(); x.globalAlpha = 1;
      if (hairStyle === 'messy' || hairStyle === 'shaggy') { for (k = 0; k < 7; k++) { var ax = cx - 24 + k * 11, ay = cy - 62 + Math.abs(k - 3) * 2; x.beginPath(); x.moveTo(ax - 5, ay + 8); x.lineTo(ax + (R() - 0.3) * 10, ay - 10); x.lineTo(ax + 5, ay + 8); x.closePath(); x.fill(); } }
      if (hairStyle === 'curly') { for (k = 0; k < 10; k++) { var a2 = PI * (1.1 + k * 0.1); ell(x, cx + 8 + Math.cos(a2) * 50, cy - 10 + Math.sin(a2) * 58, 8, 8, 0, col); } }
      if (hairStyle === 'shaggy') { x.beginPath(); x.moveTo(cx - 40, cy - 34); x.quadraticCurveTo(cx - 46, cy - 18, cx - 36, cy - 16); x.lineTo(cx - 20, cy - 32); x.fill(); }
    }
    if (m.head) { x.fillStyle = '#efebe0'; x.beginPath(); x.moveTo(cx - 44, cy - 40); x.quadraticCurveTo(cx + 10, cy - 52, cx + 58, cy - 30); x.lineTo(cx + 58, cy - 14); x.quadraticCurveTo(cx + 10, cy - 36, cx - 44, cy - 24); x.closePath(); x.fill(); blob(x, cx + 30, cy - 30, 9, R, 0.3, 'rgba(140,18,14,0.75)'); }
    if (a.hat) { x.fillStyle = '#3a2a1a'; ell(x, cx + 6, cy - 50, 84, 11, -0.08); x.fill(); x.beginPath(); x.moveTo(cx - 36, cy - 52); x.quadraticCurveTo(cx - 30, cy - 104, cx + 10, cy - 100); x.quadraticCurveTo(cx + 50, cy - 102, cx + 50, cy - 56); x.closePath(); x.fill(); }
    if (m.blood > 0.1) spatter(x, cx - 20, cy + 10, 60, 90, Math.round(m.blood * 18), R, 'rgba(84,10,8,0.75)');
    /* the number on the wall beside you, side on there's no board to hold */
    x.fillStyle = '#16171a'; x.fillRect(W - 92, H - 58, 80, 40); x.fillStyle = '#ecebe4'; x.font = '700 15px "Anonymous Pro", ui-monospace, monospace'; x.textAlign = 'center'; x.fillText(String(a.id || ''), W - 52, H - 33);
  }

  /* ---------------- over the whole photo: the flash falling off at the edges, the grain, a crease */
  function finish(x, w, h, R, faded) {
    var v = x.createRadialGradient(w / 2, h * 0.42, Math.min(w, h) * 0.2, w / 2, h / 2, Math.max(w, h) * 0.75); v.addColorStop(0, 'rgba(255,255,250,0.05)'); v.addColorStop(1, 'rgba(10,10,8,0.42)'); x.fillStyle = v; x.fillRect(0, 0, w, h);
    for (var i = 0; i < w * h / 90; i++) { x.fillStyle = R() < 0.5 ? 'rgba(255,255,255,' + (R() * 0.06).toFixed(3) + ')' : 'rgba(0,0,0,' + (R() * 0.08).toFixed(3) + ')'; x.fillRect(R() * w, R() * h, 1, 1); }
    if (faded) { x.fillStyle = 'rgba(200,180,120,' + Math.min(0.22, faded).toFixed(3) + ')'; x.globalCompositeOperation = 'multiply'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; }
  }

  /* ---------------- the public part */
  /* draw arrest a (from record r) on canvas cv. o.mode: 'pair' (front and side, 600x380 drawn), 'front' (300x380) */
  MUG.draw = function (cv, r, a, o) {
    o = o || {};
    var REC0 = REC(); if (!REC0) return;
    var y = REC0.you(r, o.noSave), idx = REC0.indexOf(r, a.id), prior = r.arrests.slice(0, idx < 0 ? r.arrests.length : idx), n = idx < 0 ? r.arrests.length : idx + 1;
    var pair = o.mode === 'pair', LW = pair ? 600 : 300, LH = 380;
    var x = cv.getContext('2d'), k = Math.min(cv.width / LW, cv.height / LH);
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height);
    x.fillStyle = '#0d0d0d'; x.fillRect(0, 0, cv.width, cv.height);
    x.setTransform(k, 0, 0, k, (cv.width - LW * k) / 2, (cv.height - LH * k) / 2);
    var m = marks(a, prior), seed = 'mug' + a.id + (y.seed || 0), ex = look(a, n, REC0.rng(seed + 'look'));
    var redeye = REC0.rng(seed + 'flash')() < 0.12;
    x.save(); x.beginPath(); x.rect(0, 0, 300, LH); x.clip();
    front(x, y, a, m, ex, REC0.rng(seed + 'f'), { redeye: redeye, placard: o.placard });
    x.restore();
    if (pair) { x.save(); x.translate(300, 0); x.beginPath(); x.rect(0, 0, 300, LH); x.clip(); side(x, y, a, m, ex, REC0.rng(seed + 's')); x.restore(); x.fillStyle = '#0d0d0d'; x.fillRect(298, 0, 4, LH); }
    x.setTransform(1, 0, 0, 1, 0, 0);
    finish(x, cv.width, cv.height, REC0.rng(seed + 'g'), o.age ? Math.min(0.22, o.age / 365 * 0.3) : 0);
  };
  /* a canvas, already drawn */
  MUG.canvas = function (r, a, o) {
    o = o || {}; var pair = o.mode === 'pair', s = o.scale || 1;
    var cv = document.createElement('canvas'); cv.width = Math.round((pair ? 600 : 300) * s); cv.height = Math.round(380 * s);
    MUG.draw(cv, r, a, o); return cv;
  };
  MUG.url = function (r, a, o) { try { return MUG.canvas(r, a, o).toDataURL('image/jpeg', (o && o.q) || 0.82); } catch (e) { return ''; } };
  /* every canvas under el with data-mug="case id": drawn (data-mode, data-scale on it) */
  MUG.hydrate = function (el, r) {
    if (!el) return; r = r || (TR.rec && TR.rec.load());
    el.querySelectorAll('canvas[data-mug]').forEach(function (cv) {
      var a = TR.rec.find(r, cv.getAttribute('data-mug')); if (!a) return;
      var mode = cv.getAttribute('data-mode') || 'front', s = +(cv.getAttribute('data-scale') || 1);
      cv.width = Math.round((mode === 'pair' ? 600 : 300) * s); cv.height = Math.round(380 * s);
      MUG.draw(cv, r, a, { mode: mode, noSave: true, placard: cv.getAttribute('data-placard') !== 'no' });
    });
  };
})();
