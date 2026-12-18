/* ============================================================================
   christmas in COLD FEET.
   snow comes down in front of everything but the words, and drifts on the floor.
   his room gets lights along the top of the freezer wall, a wreath, a tree in
   the corner with presents under it, a stocking hung off the crooked chair,
   and mistletoe tied to the bulb cord, swinging right over the two of you.
   with the light off, the christmas lights are all that's on.
   the shelves get tinsel and a few ornaments, the corridor gets lights along
   the pipes, the stairs get a wreath on the door at the top.
   and he wears a santa hat. it droops.
   ============================================================================ */
(function () {
  'use strict';
  var X = window.XMAS; if (!X || !X.on) return;

  /* ------------------------------------------------------------ painted once into each scene */
  X.vnPaint = function (x, name, w, h) {
    if (name === 'room' || name === 'roomOff') {
      var off = name === 'roomOff';
      X.wreath(x, w * 0.2, h * 0.2, h * 0.055, null);
      /* the tree, bottom left, under the shelf */
      X.tree(x, w * 0.1, h * 0.9, h * 0.3, 0, { seed: 12 });
      X.present(x, w * 0.035, h * 0.86, h * 0.06, h * 0.045, '#b3141c', '#ffd60a');
      X.present(x, w * 0.13, h * 0.875, h * 0.05, h * 0.035, '#1e7b34', '#e8e8e8');
      X.present(x, w * 0.165, h * 0.855, h * 0.04, h * 0.055, '#2b4fa8', '#ffd60a');
      /* a stocking off the back of the chair */
      X.stocking(x, w * 0.79, h * 0.49, h * 0.075, '#b3141c', 'YOU');
      if (off) { x.fillStyle = 'rgba(0,0,0,0.45)'; x.fillRect(0, 0, w, h); }
    } else if (name === 'shelves') {
      for (var k = 0; k < 3; k++) {
        var yy = h * (0.12 + k * 0.3);
        X.garland(x, w * 0.06, yy + 4, w * 0.94, yy + 4, h * 0.03, 0, k % 2 ? '#c9cfd6' : '#c9a227');
        for (var i = 0; i < 7; i++) X.bauble(x, w * (0.1 + i * 0.13 + k * 0.02), yy + h * 0.045 + (i % 2) * h * 0.012, h * 0.011, X.PAL[(i + k) % 6]);
      }
    } else if (name === 'stairs') {
      X.wreath(x, w / 2, h * 0.15, h * 0.045, null);
    }
  };

  /* ------------------------------------------------------------ every frame */
  var snow = null, root = null, lastLive = 0, curScene = 'black';
  function strandFor(scene, w, h) {
    if (scene === 'room' || scene === 'roomOff') { var p = []; for (var i = 0; i <= 6; i++) p.push([w * i / 6, h * (0.03 + (i % 2) * 0.012)]); return { pts: p, gap: h * 0.045, sag: h * 0.035, r: h * 0.0065 }; }
    if (scene === 'corridor') return { pts: [[0, h * 0.1], [w * 0.42, h * 0.38]], pts2: [[w, h * 0.1], [w * 0.58, h * 0.38]], gap: h * 0.035, sag: h * 0.02, r: h * 0.006 };
    if (scene === 'shelves') return { pts: [[w * 0.06, h * 0.43], [w * 0.5, h * 0.44], [w * 0.94, h * 0.43]], gap: h * 0.04, sag: h * 0.025, r: h * 0.005 };
    if (scene === 'stairs') { var q = []; for (var j = 0; j <= 4; j++) q.push([w * (0.2 + j * 0.15), h * 0.04 + (j % 2) * h * 0.015]); return { pts: q, gap: h * 0.04, sag: h * 0.03, r: h * 0.006 }; }
    return null;
  }
  X.vnLive = function (g, scene, w, h, t, swing) {
    curScene = scene; lastLive = performance.now();
    var s = strandFor(scene, w, h);
    if (s) {
      X.lights(g, s.pts, t, { gap: s.gap, sag: s.sag, r: s.r, seed: 6, wire: Math.max(1, h * 0.0018) });
      if (s.pts2) X.lights(g, s.pts2, t, { gap: s.gap, sag: s.sag, r: s.r, seed: 3, wire: Math.max(1, h * 0.0018) });
      /* in the dark the lights are the only thing on: let them glow */
      if (scene === 'roomOff' || scene === 'corridor') { g.save(); g.globalCompositeOperation = 'lighter'; X.lights(g, s.pts, t, { gap: s.gap, sag: s.sag, r: s.r, seed: 6, glowOnly: 1, dim: 0.8 }); if (s.pts2) X.lights(g, s.pts2, t, { gap: s.gap, sag: s.sag, r: s.r, seed: 3, glowOnly: 1, dim: 0.8 }); g.restore(); }
    }
    if (scene === 'room' || scene === 'roomOff') {
      X.tree(g, w * 0.1, h * 0.9, h * 0.3, t, { seed: 12, glowOnly: 1, dim: scene === 'roomOff' ? 1 : 0.7 });
      /* mistletoe on the bulb cord, swinging with it */
      if (swing != null) {
        var len = h * 0.3, mx = w * 0.5 + Math.sin(swing) * len * 0.55, my = Math.cos(swing) * len * 0.55;
        g.save(); g.translate(mx, my); g.rotate(-swing); X.mistletoe(g, 0, h * 0.035, h * 0.03); g.restore();
      }
    }
    if (!snow) {
      root = document.getElementById('vVN');
      if (root) snow = X.Snow({ parent: root, before: document.getElementById('vnHearts'), fixed: false, z: 'auto', count: 150, depth: [0.15, 1], crystals: 4, bank: 22, wind: 0.15, seed: 21,
        active: function () { return root.isConnected && performance.now() - lastLive < 400 && curScene !== 'black' && getComputedStyle(root).display !== 'none'; } });
    } else if (!root.isConnected) { snow.destroy(); snow = null; }
  };

  /* ------------------------------------------------------------ his hat: a nightcap, the end of it hanging down the side of his head */
  X.vnHat = function (c, t, p) {
    var sway = Math.sin(t * 1.3) * 3, top = -98;
    c.save(); c.lineJoin = 'round';
    c.fillStyle = '#b80f22'; c.strokeStyle = 'rgba(0,0,0,0.6)'; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-72, top - 6);
    c.bezierCurveTo(-62, top - 62, 30, top - 78, 70 + sway * 0.3, top - 42);
    c.bezierCurveTo(98 + sway, top - 18, 104 + sway, top + 30, 96 + sway, top + 62);
    c.lineTo(80 + sway, top + 58);
    c.bezierCurveTo(84, top + 20, 76, top - 6, 60, top - 6);
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.22)'; c.beginPath(); c.moveTo(20, top - 8); c.bezierCurveTo(40, top - 50, 64, top - 52, 74 + sway * 0.3, top - 38); c.bezierCurveTo(96 + sway, top - 14, 100 + sway, top + 30, 92 + sway, top + 60); c.lineTo(82 + sway, top + 58); c.bezierCurveTo(84, top + 18, 74, top - 6, 56, top - 8); c.closePath(); c.fill();
    /* the fur band, sitting on the edge of his head */
    c.fillStyle = '#f3f1ea'; c.strokeStyle = 'rgba(0,0,0,0.45)'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(-80, top - 14); c.lineTo(80, top - 14); c.quadraticCurveTo(88, top, 80, top + 12); c.lineTo(-80, top + 12); c.quadraticCurveTo(-88, top, -80, top - 14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = 'rgba(0,0,0,0.08)'; for (var i = -70; i < 76; i += 12) { c.beginPath(); c.arc(i, top + 4, 3, 0, 7); c.fill(); }
    /* the pom-pom at the end */
    c.fillStyle = '#f6f4ee'; c.beginPath(); c.arc(90 + sway, top + 70, 15, 0, 7); c.fill(); c.stroke();
    c.restore();
  };
})();
