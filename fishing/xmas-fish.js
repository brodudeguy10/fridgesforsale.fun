/* ============================================================================
   christmas at the pond.
   it snows the whole time you're fishing (the pond's own weather still does
   whatever it was going to do, so no fish goes missing for the season).
   the fridges on the far shore have snow on their tops and lights strung
   between them, there's a big tree lit up over there, and all of it shows in
   the water. a strand of lights is wound down your rod. the bobber has a hat.
   ============================================================================ */
(function () {
  'use strict';
  var X = window.XMAS; if (!X || !X.on) return;
  var LIGHTS = [], snow = null, root = null, last = 0;

  X.fishShore = function (c, W, H, hz, rect, t, loc, day) {
    last = performance.now();
    if (loc === 'drain') { LIGHTS.length = 0; return; }
    /* snow on every fridge on the far shore, then lights from top to top */
    var pts = [];
    for (var i = 0; i < 26; i++) { var r = rect(i); X.cap(c, r[0], r[1], r[2], Math.max(2, r[2] * 0.18), i + 7); pts.push([r[0] + r[2] / 2, r[1] - 1]); }
    X.lights(c, pts, t, { gap: Math.max(10, W * 0.012), sag: hz * 0.05, r: Math.max(1.4, W * 0.0017), seed: 8, wire: 0.8, wireCol: 'rgba(0,0,0,.55)' });
    /* the big tree */
    var tx = W * 0.6, th = hz * 0.5;
    X.tree(c, tx, hz + 2, th, t, { seed: 17 });
    /* remember where the light is, for the water */
    LIGHTS.length = 0;
    for (var k = 0; k < pts.length; k++) LIGHTS.push([pts[k][0], pts[k][1] + hz * 0.035, X.PAL[(k + 8) % 7]]);
    LIGHTS.push([tx, hz - th + 2, '#ffd60a']);
    if (day > 0.6) for (var m = 0; m < LIGHTS.length; m++) LIGHTS[m][3] = 0.35; /* faint by day */

    if (!snow) {
      root = document.getElementById('fishing');
      if (root) snow = X.Snow({ parent: root, before: document.getElementById('fs-hud'), fixed: false, z: 'auto', count: 200, depth: [0, 1], crystals: 4, wind: -0.2, seed: 31,
        active: function () { return root.isConnected && performance.now() - last < 400 && getComputedStyle(root).display !== 'none'; } });
    } else if (!root.isConnected) { snow.destroy(); snow = null; }
  };
  /* the lights, wobbling in the water under the far shore */
  X.fishWater = function (c, W, H, hz, t, loc) {
    if (loc === 'drain' || !LIGHTS.length) return;
    c.save(); c.globalCompositeOperation = 'lighter';
    for (var i = 0; i < LIGHTS.length; i++) {
      var L = LIGHTS[i], a = (L[3] || 1) * (0.55 + 0.45 * Math.sin(t * 1.7 + i * 1.3));
      var ry = hz + (hz - L[1]) * 0.55, len = Math.min(H - ry, (H - hz) * 0.35);
      for (var j = 0; j < 6; j++) {
        var y = ry + j * len / 6, wob = Math.sin(t * 2.2 + y * 0.09 + i) * (2 + j * 1.4);
        c.globalAlpha = a * 0.16 * (1 - j / 6); c.fillStyle = L[2];
        c.fillRect(L[0] - 3 - j * 0.6 + wob, y, 6 + j * 1.2, len / 7);
      }
    }
    c.restore();
  };
  X.fishRod = function (c, x1, y1, x2, y2, t) {
    X.lights(c, [[x1, y1], [x2, y2]], t, { gap: 22, sag: 0, r: 2.6, seed: 2, wire: 1.2, mode: 'chase', colors: ['#ff3b30', '#30d158', '#ffd60a', '#ffffff'] });
  };
  X.fishBob = function (c, bx, by, t) {
    c.save(); c.translate(bx, by - 9); c.rotate(Math.sin(t * 2.4) * 0.15); X.santaHat(c, 4.2, t); c.restore();
  };
})();
