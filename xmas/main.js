/* ============================================================================
   christmas on the main page: snow, mostly.
   - two layers of it: one falls behind the buttons and boxes, one in front
   - it settles on top of the menu, the roulette box, the paint box, the player
     and every fridge. press a button and its snow falls off. throw a fridge
     and its snow falls off. tip one over and it slides off.
   - a drift builds up along the bottom and melts when the weather clears
   - the cannon blows it sideways, the revolver blows it away, the music
     makes it dance (try feedbacker)
   - a strand of lights across the top. they chase when the music's on
   - every guy wears a santa hat
   - none of it runs while you're in the backrooms, or while a game has the screen
   ============================================================================ */
(function () {
  'use strict';
  const X = window.XMAS; if (!X || !X.on) return;
  if (!document.getElementById('economyBox')) return;

  /* ------------------------------------------------------------ when to be quiet */
  const ROOTS = ['vBase', 'vVN', 'fishing', 'fridgepalace', 'cs-wrap', 'tr-wrap', 'rr-wrap', 'cf-wrap', 'bsodOverlay'];
  let covered = false, coverT = 0;
  function cover() {
    const now = performance.now(); if (now - coverT < 250) return covered; coverT = now;
    covered = false;
    for (const id of ROOTS) {
      const el = document.getElementById(id); if (!el) continue;
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
      const r = el.getBoundingClientRect(); if (r.width * r.height > innerWidth * innerHeight * 0.5) { covered = true; break; }
    }
    return covered;
  }
  const active = () => !(window.__noclip && window.__noclip.inside) && !cover();

  /* ------------------------------------------------------------ the music */
  let fb = null, avg = 0;
  function energy() {
    try {
      if (typeof audio === 'undefined' || audio.paused || typeof analyser === 'undefined' || !analyser) return 0;
      if (!fb) fb = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(fb);
      const bass = (fb[1] + fb[2] + fb[3]) / 765;
      avg = avg * 0.96 + bass * 0.04;
      return Math.max(0, bass - avg * 0.8) * 2.6 + bass * 0.25;
    } catch (e) { return 0; }
  }

  /* ------------------------------------------------------------ what snow can sit on */
  function ledges() {
    const out = [], add = (el, id, max) => {
      if (!el || !el.isConnected) return; const r = el.getBoundingClientRect();
      if (r.width < 12 || r.height < 6 || r.bottom < 0 || r.top > innerHeight || r.top < 2) return;
      if (el.offsetParent === null && getComputedStyle(el).position !== 'fixed') return;
      out.push({ id, x1: r.left + 1, x2: r.right - 1, y: r.top, max: max || 7 });
    };
    const eco = document.getElementById('economyBox');
    if (eco) { const er = eco.getBoundingClientRect(); [...eco.children].forEach((c, i) => { const r = c.getBoundingClientRect(); if (r.top >= er.top - 1 && r.bottom <= er.bottom + 1) add(c, 'eco' + i, 6); }); }
    ['rouletteContainer', 'paintContainer', 'musicPlayer', 'vendorBox'].forEach(id => add(document.getElementById(id), id, id === 'vendorBox' ? 8 : 11));
    return out;
  }

  /* ------------------------------------------------------------ the two layers */
  const back = X.Snow({ z: 5, count: 220, depth: [0, 0.55], bank: 26, wind: 0.25, active, energy, seed: 3 });
  const front = X.Snow({ z: 10010, count: 120, depth: [0.55, 1], crystals: 7, ledges, wind: 0.25, active, energy, seed: 7 });
  /* keep both layers in the same weather */
  setInterval(() => { front.weather.gust = back.weather.gust; front.weather.gustT = back.weather.gustT; front.weather.bliz = back.weather.bliz; front.weather.blizT = back.weather.blizT; }, 200);
  const both = (fn) => { try { fn(back); fn(front); } catch (e) {} };

  /* press a button with snow on it and the snow falls off */
  addEventListener('pointerdown', e => {
    const t = e.target && e.target.closest && e.target.closest('#economyBox > *, #rouletteContainer, #paintContainer, #musicPlayer, #vendorBox');
    if (!t) return;
    const eco = document.getElementById('economyBox');
    const id = t.parentElement === eco ? 'eco' + [...eco.children].indexOf(t) : t.id;
    front.shake(id, 1.2);
  }, true);

  /* the cannon: a gust from the left. the revolver: a blast. */
  function wrap(name, after) {
    const f = window[name]; if (typeof f !== 'function' || f.__xmas) return false;
    const w = function () { const r = f.apply(this, arguments); try { after(); } catch (e) {} return r; };
    w.__xmas = 1; window[name] = w; return true;
  }
  function hookGuns() {
    wrap('fireFridgeCannon', () => { both(s => s.gust(1, 1.6)); both(s => s.puff(0, innerHeight * 0.5, 2.2, 420)); });
    wrap('playRoulette', () => {
      const box = document.getElementById('rouletteContainer'); if (!box) return;
      const r = box.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
      let dead = false; try { dead = isDead; } catch (e) {}
      both(s => s.puff(x, y, dead ? 3.2 : 1.1, dead ? 520 : 200));
      front.shake('rouletteContainer', dead ? 3 : 1.4);
      if (dead) { both(s => s.swirl(x, y, 2)); setTimeout(() => { try { ledges().forEach(l => front.shake(l.id, 2)); } catch (e) {} }, 60); }
    });
  }

  /* ------------------------------------------------------------ fridges: snow on top, and the odd hat
     a fridge's picture can be a lot bigger than its physics box (fridge2.png is), so snow goes on the picture */
  const BOX = new Map();
  function opaque(tex) {
    /* where the picture actually has fridge in it (measured once per picture, small) */
    let r = BOX.get(tex.src); if (r) return r;
    r = [0, 0, 1, 1];
    try {
      const k = Math.min(1, 160 / Math.max(tex.naturalWidth, tex.naturalHeight)), w = Math.max(1, Math.round(tex.naturalWidth * k)), h = Math.max(1, Math.round(tex.naturalHeight * k));
      const c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); q.drawImage(tex, 0, 0, w, h);
      const d = q.getImageData(0, 0, w, h).data; let x0 = w, y0 = h, x1 = -1, y1 = -1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 >= 0) r = [x0 / w, y0 / h, (x1 + 1) / w, (y1 + 1) / h];
    } catch (e) {}
    BOX.set(tex.src, r); return r;
  }
  function shape(b) {
    const sp = b.render && b.render.sprite; let tex = null;
    try { tex = sp && sp.texture && render.textures && render.textures[sp.texture]; } catch (e) {}
    if (!tex || !tex.naturalWidth || !tex.complete) return b.vertices;
    const w = tex.naturalWidth * (sp.xScale || 1), h = tex.naturalHeight * (sp.yScale || 1), ox = sp.xOffset != null ? sp.xOffset : 0.5, oy = sp.yOffset != null ? sp.yOffset : 0.5;
    const [u0, v0, u1, v1] = opaque(tex), l = -ox * w, t = -oy * h;
    const P = window.VIEW_POSE ? VIEW_POSE(b) : { x: b.position.x, y: b.position.y, a: b.angle }, c = Math.cos(P.a), s = Math.sin(P.a), px = P.x, py = P.y;
    return [[l + u0 * w, t + v0 * h], [l + u1 * w, t + v0 * h], [l + u1 * w, t + v1 * h], [l + u0 * w, t + v1 * h]].map(([x, y]) => ({ x: px + x * c - y * s, y: py + x * s + y * c }));
  }
  /* ------------------------------------------------------------ */
  let fridges = () => { try { return spawnedFridges; } catch (e) { return []; } };
  let lastT = performance.now();
  back.over((g, W, H, t) => {
    const now = performance.now(), dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
    const storm = back.weather.storm;
    const list = fridges();
    for (const b of list) {
      if (!b || !b.vertices || b.isStatic) continue;
      const s = b.__snow || (b.__snow = { d: 0, seed: Math.random() * 1000, hat: Math.random() < 0.125, hatGone: false });
      const v = shape(b); let best = -1, up = -2, ax = 0, ay = 0, cx = 0, cy = 0, nx = 0, ny = 0;
      for (let i = 0; i < v.length; i++) {
        const a = v[i], c = v[(i + 1) % v.length], ex = c.x - a.x, ey = c.y - a.y, len = Math.hypot(ex, ey);
        if (len < 18) continue;
        const nY = -ex / len;
        if (-nY > up) { up = -nY; best = i; ax = a.x; ay = a.y; cx = c.x; cy = c.y; nx = ey / len; ny = nY; }
      }
      if (best < 0) continue;
      const speed = Math.hypot(b.velocity.x, b.velocity.y), spin = Math.abs(b.angularVelocity);
      const len = Math.hypot(cx - ax, cy - ay);
      /* thrown, spun, or tipped: it all comes off */
      if ((speed > 5.5 || spin > 0.09 || up < 0.6) && s.d > 1) {
        const n = Math.min(14, Math.ceil(len / 9));
        for (let k = 0; k < n; k++) { const u = (k + 0.5) / n; if (back.clumps.length < 400) back.clumps.push({ x: ax + (cx - ax) * u + nx * s.d * 0.5, y: ay + (cy - ay) * u + ny * s.d * 0.5, vx: b.velocity.x * 0.6 + (Math.random() - 0.5) * 2, vy: b.velocity.y * 0.6 - Math.random() * 2, r: X.clamp(s.d * 0.4, 1.4, 4.5), life: 0 }); }
        s.d = 0;
      }
      if (s.hat && !s.hatGone && (up < 0.45 || speed > 14)) s.hatGone = true;
      if (up > 0.6 && speed < 4) s.d = Math.min(14, s.d + dt * 0.9 * up * storm);
      s.d = Math.max(0, s.d - dt * 0.03);
      if (s.d > 0.8) {
        g.beginPath(); g.moveTo(ax, ay);
        const n = Math.max(6, Math.round(len / 5));
        for (let k = 0; k <= n; k++) {
          const u = k / n, prof = Math.pow(Math.sin(Math.min(1, u * 5, (1 - u) * 5) * Math.PI / 2), 0.6) * (0.82 + 0.18 * X.noise(u * 6 + s.seed, 2));
          g.lineTo(ax + (cx - ax) * u + nx * s.d * prof, ay + (cy - ay) * u + ny * s.d * prof);
        }
        g.lineTo(cx, cy); g.closePath(); g.fillStyle = '#f4f8ff'; g.fill(); g.strokeStyle = 'rgba(150,180,225,.6)'; g.lineWidth = 1; g.stroke();
      }
      if (s.hat && !s.hatGone) {
        const mx = (ax + cx) / 2 + nx * (s.d + 2), my = (ay + cy) / 2 + ny * (s.d + 2), ang = Math.atan2(cy - ay, cx - ax);
        g.save(); g.translate(mx, my); g.rotate(ang); g.translate(0, len * 0.13 * 0.66); X.santaHat(g, len * 0.13, t); g.restore();
      }
    }
    /* the lights across the top */
    const music = energy() > 0.12;
    const pts = [], n = 6; for (let i = 0; i <= n; i++) pts.push([i / n * W, 3 + (i % 2) * 6]);
    X.lights(g, pts, t, { gap: 34, sag: 22, r: 3.4, mode: music ? 'chase' : 'twinkle', seed: 4 });
  });

  /* ------------------------------------------------------------ the guys get hats */
  function hats() { if (window.__G3 && window.__G3.rend) X.dressGuys(window.__G3); else setTimeout(hats, 500); }

  function boot() { hookGuns(); hats(); setTimeout(hookGuns, 1500); }
  if (document.readyState === 'complete') boot(); else addEventListener('load', boot);
  window.XMAS.main = { back, front };
})();
