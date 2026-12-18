/* ============================================================================
   christmas in the basement, small, because it's his basement.
   a little tree in the corner at the bottom of the stairs with warm lights
   that twinkle in the dark, and a wreath on the door you came in through.
   that's it. he didn't put them up. nobody knows who did.
   ============================================================================ */
(function () {
  'use strict';
  var X = window.XMAS; if (!X || !X.on) return;
  var V = window.VENDOR; if (!V) return;

  function canvas(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  /* the same shape the game's own sprites have: colour, a glow mask, a glow colour, a height */
  function sprite(main, em, wh, ec) {
    var w = main.width, h = main.height;
    var d = new Uint32Array(main.getContext('2d').getImageData(0, 0, w, h).data.buffer.slice(0));
    var ed = em.getContext('2d').getImageData(0, 0, w, h).data, ei = new Uint8Array(w * h);
    for (var i = 0; i < w * h; i++) ei[i] = ed[i * 4 + 3];
    return { w: w, h: h, d: d, ei: ei, ec: ec, wh: wh, z: 0 };
  }

  /* the tree: two versions with different bulbs lit, swapped back and forth */
  var W = 48, H = 72, BULBS = [], COLS = ['#ff3b30', '#ffd60a', '#30d158', '#64d2ff', '#ffffff'];
  function body(g) {
    g.fillStyle = '#4a2f18'; g.fillRect(W / 2 - 3, H - 10, 6, 10);
    var tiers = [[8, 30, 13], [20, 44, 17], [32, 58, 21], [44, 66, 23]];
    for (var i = 0; i < tiers.length; i++) {
      var t = tiers[i], y0 = t[0], y1 = t[1], half = t[2];
      g.fillStyle = '#0f3d1c'; g.beginPath(); g.moveTo(W / 2, y0); g.lineTo(W / 2 + half, y1); g.lineTo(W / 2 - half, y1); g.closePath(); g.fill();
      g.fillStyle = '#1d5e2c'; g.beginPath(); g.moveTo(W / 2, y0 + 2); g.lineTo(W / 2 + half * 0.25, y1 - 2); g.lineTo(W / 2 - half * 0.8, y1 - 2); g.closePath(); g.fill();
    }
    /* two ornaments that have seen better years */
    [[18, 40, '#9b1b1b'], [30, 52, '#b08d2a'], [22, 60, '#2b4f8f']].forEach(function (o) { g.fillStyle = o[2]; g.beginPath(); g.arc(o[0], o[1], 2.2, 0, 7); g.fill(); });
    /* the star, a bit crooked */
    g.save(); g.translate(W / 2 + 1, 7); g.rotate(0.18); g.fillStyle = '#d8b43a'; g.beginPath();
    for (var k = 0; k < 10; k++) { var a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? 2.4 : 5.5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    g.closePath(); g.fill(); g.restore();
  }
  (function bulbs() {
    var rows = [[16, 26, 5], [30, 40, 6], [44, 54, 7], [56, 63, 8]];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i], n = r[2];
      for (var j = 0; j < n; j++) { var u = (j + 0.5) / n, half = 6 + i * 5; BULBS.push({ x: W / 2 - half + u * half * 2, y: r[0] + (r[1] - r[0]) * u, c: COLS[(i * 3 + j) % COLS.length], set: (i + j) % 2 }); }
    }
  })();
  function version(lit) {
    var m = canvas(W, H), e = canvas(W, H), g = m.getContext('2d'), q = e.getContext('2d');
    body(g);
    for (var i = 0; i < BULBS.length; i++) {
      var b = BULBS[i], on = b.set === lit;
      g.fillStyle = b.c; g.fillRect(b.x - 1, b.y - 1, 2, 2);
      if (on) {
        /* a bright core, and a faint halo that only glows */
        q.fillStyle = 'rgba(255,255,255,1)'; q.fillRect(b.x - 1, b.y - 1, 2, 2);
        var gr = q.createRadialGradient(b.x, b.y, 0, b.x, b.y, 4.5); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
        q.fillStyle = gr; q.fillRect(b.x - 5, b.y - 5, 10, 10);
      }
    }
    var sg = q.createRadialGradient(W / 2 + 1, 7, 0, W / 2 + 1, 7, 9); sg.addColorStop(0, 'rgba(255,255,255,.9)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = sg; q.fillRect(W / 2 - 9, 0, 20, 17);
    return sprite(m, e, 0.62, [255, 206, 140]);
  }

  /* the wreath, painted straight into the door's own texture */
  function wreathOnDoor(B) {
    var tex = B.tex && B.T && B.tex[B.T.door]; if (!tex || tex.__xmas) return !!(tex && tex.__xmas);
    var s = tex.s, c = canvas(s, s), g = c.getContext('2d');
    var img = new ImageData(new Uint8ClampedArray(tex.d.buffer.slice(0)), s, s); g.putImageData(img, 0, 0);
    /* under the door's little window, and no brighter than the door it's hung on */
    var w = canvas(s, s), wg = w.getContext('2d');
    X.wreath(wg, s / 2, s * 0.43, s * 0.085, null);
    wg.globalCompositeOperation = 'source-atop'; wg.fillStyle = 'rgba(0,0,0,.38)'; wg.fillRect(0, 0, s, s);
    g.drawImage(w, 0, 0);
    tex.d.set(new Uint32Array(g.getImageData(0, 0, s, s).data.buffer));
    tex.__xmas = 1; return true;
  }

  var A = null, Bv = null, placed = false, flip = 0;
  function setup() {
    var B = V.B; if (!B || !B.SPR || !B.PROPS || !B.bake) return false;
    if (!A) { A = version(0); Bv = version(1); B.SPR.xmasTree = A; }
    if (!placed) { B.PROPS.push({ t: 'xmasTree', x: 12.55, y: 1.5, s: 0, r: 0.25 }); placed = true; }
    /* the walls get painted the first time you go down: the wreath goes on right after */
    if (!B.bake.__xmas) { var bake = B.bake; B.bake = function () { var r = bake.apply(this, arguments); try { wreathOnDoor(B); } catch (e) {} return r; }; B.bake.__xmas = 1; }
    try { wreathOnDoor(B); } catch (e) {}
    return true;
  }
  var tries = 0, iv = setInterval(function () { tries++; var ok = false; try { ok = setup(); } catch (e) {} if (ok || tries > 120) clearInterval(iv); }, 300);
  /* the twinkle */
  setInterval(function () { try { if (V.B && V.B.SPR && A) { flip ^= 1; V.B.SPR.xmasTree = flip ? Bv : A; } } catch (e) {} }, 520);
})();
