/* ============================================================================
   THE CHRISTMAS UPDATE
   one file every page shares: when it's christmas, a snow engine, and the
   decorations the 2D games paint into their own scenes.

   it's christmas from december 1 through january 6, then it packs itself away
   and comes back next december on its own. to force it either way:
     ?xmas=1 / ?xmas=0 on any page, or localStorage ffs_xmas = 'on' / 'off'.
   the backrooms never load this file, and the main page stops all of it the
   moment you're down there. absolutely zero christmas in the backrooms.
   ============================================================================ */
(function () {
  'use strict';
  if (window.XMAS) return;

  /* ------------------------------------------------------------ is it christmas */
  function flag() {
    const read = s => { try { const v = new URLSearchParams(s).get('xmas'); return v === '1' ? true : v === '0' ? false : null; } catch (e) { return null; } };
    let f = read(location.search);
    if (f === null) { try { if (window.top !== window) f = read(window.top.location.search); } catch (e) {} }
    if (f !== null) return f;
    try { const o = localStorage.getItem('ffs_xmas'); if (o === 'on') return true; if (o === 'off') return false; } catch (e) {}
    const d = new Date(), m = d.getMonth(), day = d.getDate();
    return m === 11 || (m === 0 && day <= 6);
  }
  const ON = flag();

  /* ------------------------------------------------------------ little helpers */
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  function rng(seed) { let s = (seed >>> 0) || 1; return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; }; }
  function hash(str) { let h = 2166136261; str = String(str); for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  /* smooth 1D value noise, -1..1 */
  function noise(x, seed) {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    const v = n => { let h = Math.imul((n + (seed || 0) * 7919) | 0, 374761393); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295 * 2 - 1; };
    return lerp(v(i), v(i + 1), u);
  }
  const reduced = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
  const small = () => Math.min(innerWidth, innerHeight) < 600 || (navigator.maxTouchPoints > 0 && innerWidth < 1000);

  /* ------------------------------------------------------------ the flake sprites */
  const SPR = {};
  function dot(r) {
    const k = Math.max(1, Math.round(r * 2)) / 2; if (SPR['d' + k]) return SPR['d' + k];
    const s = Math.ceil(k * 2 + 4), c = document.createElement('canvas'); c.width = c.height = s;
    const g = c.getContext('2d'), gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, k + 1);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.55, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, s, s);
    return (SPR['d' + k] = c);
  }
  /* a proper six-armed crystal, for the few big ones that drift right past your face */
  function crystal(r, seed) {
    const key = 'c' + r + ':' + (seed % 4); if (SPR[key]) return SPR[key];
    const s = Math.ceil(r * 2 + 6), c = document.createElement('canvas'); c.width = c.height = s;
    const g = c.getContext('2d'), R = rng(seed + 11);
    g.translate(s / 2, s / 2); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineCap = 'round';
    g.shadowColor = 'rgba(200,230,255,.9)'; g.shadowBlur = 3;
    const b1 = 0.35 + R() * 0.2, b2 = 0.6 + R() * 0.15, bl = 0.22 + R() * 0.16;
    for (let i = 0; i < 6; i++) {
      g.save(); g.rotate(i * TAU / 6);
      g.lineWidth = Math.max(1, r * 0.11); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r); g.stroke();
      g.lineWidth = Math.max(0.8, r * 0.07);
      [[b1, bl], [b2, bl * 0.7]].forEach(([at, len]) => { g.beginPath(); g.moveTo(0, -r * at); g.lineTo(-r * len, -r * (at + len * 0.8)); g.moveTo(0, -r * at); g.lineTo(r * len, -r * (at + len * 0.8)); g.stroke(); });
      g.restore();
    }
    g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, r * 0.12, 0, TAU); g.fill();
    return (SPR[key] = c);
  }

  /* ------------------------------------------------------------ the snow engine
     opts:
       parent      element to live in (default document.body)
       z           z-index of the canvas
       count       flakes at full strength (scaled down on phones)
       depth       [near, far] range of how close flakes get (0 far .. 1 near)
       crystals    how many of the big six-armed ones
       bank        how tall the drift along the bottom can get, px (0 = none)
       ledges      fn -> [{ id, x1, x2, y, max }] tops of things snow can sit on
       active      fn -> bool, false pauses and clears it
       energy      fn -> 0..1, something loud happening (music)
       wind        base wind, px per frame-ish
       fixed       true to cover the viewport, false to fill the parent box
       interact    the mouse pushes flakes around (default true)                  */
  function Snow(o) {
    o = Object.assign({ accum: 0.3, parent: document.body, z: 5, count: 260, depth: [0, 1], crystals: 0, bank: 0, ledges: null, active: () => true, energy: null, wind: 0, fixed: true, interact: true, seed: 1 }, o || {});
    const cv = document.createElement('canvas'); cv.className = 'xmas-snow';
    cv.style.cssText = (o.fixed ? 'position:fixed;left:0;top:0;width:100vw;height:100vh;' : 'position:absolute;left:0;top:0;width:100%;height:100%;') + 'pointer-events:none;z-index:' + o.z + ';';
    if (o.before && o.before.parentNode === o.parent) o.parent.insertBefore(cv, o.before); else o.parent.appendChild(cv);
    const g = cv.getContext('2d');
    let W = 1, H = 1, dpr = 1, raf = 0, last = 0, t = 0, dead = false, paused = false;
    const R = rng(o.seed * 977 + 13);
    const N = Math.round(o.count * (small() ? 0.45 : 1) * (reduced ? 0.4 : 1));
    const F = [];
    function size() {
      const r = o.fixed ? { width: innerWidth, height: innerHeight } : o.parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      bankCols = o.bank ? new Float32Array(Math.ceil(W / 4) + 2).map((_, i) => bankCols && bankCols[i] || 0) : null;
    }
    let bankCols = null;
    function spawn(f, top) {
      f.z = lerp(o.depth[0], o.depth[1], Math.pow(R(), 1.6));
      f.r = lerp(0.7, 3.4, f.z) * (0.75 + R() * 0.5);
      f.x = R() * (W + 200) - 100; f.y = top ? -10 - R() * 40 : R() * H;
      f.vx = 0; f.vy = lerp(0.35, 1.5, f.z) * (0.8 + R() * 0.4);
      f.ph = R() * TAU; f.sw = 0.3 + R() * 0.9; f.sf = 0.6 + R() * 1.4;
      f.a = lerp(0.35, 0.95, f.z); f.kx = 0; f.ky = 0; f.c = 0; f.rot = R() * TAU; f.spin = (R() - 0.5) * 0.02;
      return f;
    }
    function init() { size(); F.length = 0; for (let i = 0; i < N; i++) F.push(spawn({}, false)); for (let i = 0; i < o.crystals; i++) { const f = spawn({}, false); f.c = 1; f.z = 0.97; f.r = 6 + R() * 7; f.a = 0.9; f.vy = 0.9 + R() * 0.6; f.seed = (R() * 1e6) | 0; F.push(f); } }

    /* weather: how hard it's coming down, which way the wind blows, the odd gust */
    const W8 = { storm: 0.7, wind: o.wind, gust: 0, gustT: 0, nextGust: 12 + R() * 30, bliz: 0, nextBliz: 140 + R() * 200, swirl: null };
    function weather(dt) {
      W8.storm = clamp(0.62 + 0.38 * noise(t / 70, o.seed) + W8.bliz * 0.9, 0.25, 1.6);
      let w = o.wind + 0.55 * noise(t / 23, o.seed + 3) + 0.25 * noise(t / 4.7, o.seed + 5);
      W8.nextGust -= dt;
      if (W8.nextGust <= 0) { W8.gust = (R() < 0.5 ? -1 : 1) * (1.4 + R() * 2.2); W8.gustT = 2.5 + R() * 3.5; W8.nextGust = 18 + R() * 40; }
      if (W8.gustT > 0) { W8.gustT -= dt; w += W8.gust * Math.sin(clamp(W8.gustT / 6, 0, 1) * Math.PI); }
      W8.nextBliz -= dt;
      if (W8.nextBliz <= 0) { W8.bliz = 1; W8.blizT = 14 + R() * 14; W8.nextBliz = 220 + R() * 300; }
      if (W8.bliz > 0) { W8.blizT -= dt; if (W8.blizT <= 0) W8.bliz = Math.max(0, W8.bliz - dt * 0.15); w += 1.8 * W8.bliz * Math.sign(o.wind || 1); }
      W8.wind = w;
    }

    /* the mouse: drag through it and it moves */
    const M = { x: -999, y: -999, vx: 0, vy: 0, t: 0 };
    function pm(e) { const r = o.fixed ? { left: 0, top: 0 } : cv.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; if (M.t) { M.vx = lerp(M.vx, x - M.x, 0.5); M.vy = lerp(M.vy, y - M.y, 0.5); } M.x = x; M.y = y; M.t = t; }
    function pd(e) { const r = o.fixed ? { left: 0, top: 0 } : cv.getBoundingClientRect(); puff(e.clientX - r.left, e.clientY - r.top, 1); }
    if (o.interact) { addEventListener('pointermove', pm, { passive: true }); addEventListener('pointerdown', pd, { passive: true }); }

    /* a burst: everything nearby gets shoved away from (x, y) */
    function puff(x, y, k, rad) {
      rad = rad || 150 * (k > 1.5 ? 2 : 1);
      for (const f of F) { const dx = f.x - x, dy = f.y - y, d = Math.hypot(dx, dy); if (d < rad && d > 0.1) { const p = (1 - d / rad) * 4.2 * k; f.kx += dx / d * p; f.ky += dy / d * p - p * 0.3; } }
      for (const c of clumps) { const dx = c.x - x, dy = c.y - y, d = Math.hypot(dx, dy); if (d < rad) { const p = (1 - d / rad) * 3 * k; c.vx += dx / (d || 1) * p; c.vy -= p; } }
    }
    function gust(dir, k) { W8.gust = dir * (2 + (k || 1) * 1.6); W8.gustT = 2 + (k || 1); }
    function swirl(x, y, k) { W8.swirl = { x, y, k: k || 1, life: 1.2 }; }

    /* snow sitting on things */
    const L = new Map(); /* id -> { x1, x2, y, cols, max } */
    let ledgeT = 0;
    function ledges() {
      if (!o.ledges) return;
      let list = []; try { list = o.ledges() || []; } catch (e) {}
      const seen = new Set();
      for (const s of list) {
        seen.add(s.id);
        const w = Math.max(4, s.x2 - s.x1), n = Math.ceil(w / 3) + 1;
        let l = L.get(s.id);
        if (!l) { l = { cols: new Float32Array(n), max: s.max || 9 }; L.set(s.id, l); }
        else if (l.cols.length !== n || Math.abs(l.y - s.y) > 30 || Math.abs(l.x1 - s.x1) > 30) {
          /* it moved a lot: what was on it falls off */
          if (l.x1 != null && l.cols.some(v => v > 1.5)) shed(l);
          l.cols = new Float32Array(n);
        }
        l.x1 = s.x1; l.x2 = s.x2; l.y = s.y; l.max = s.max || l.max;
      }
      for (const [id, l] of L) if (!seen.has(id)) { if (l.cols.some(v => v > 1.5)) shed(l); L.delete(id); }
    }
    function shed(l, k) {
      const n = l.cols.length, step = (l.x2 - l.x1) / Math.max(1, n - 1);
      for (let i = 0; i < n; i += 2) { const h = l.cols[i]; if (h > 1.2 && clumps.length < 400) clumps.push({ x: l.x1 + i * step, y: l.y - h * 0.5, vx: (R() - 0.5) * 1.4 * (k || 1), vy: -R() * 1.5 * (k || 1), r: clamp(h * 0.45, 1.2, 4.5), life: 0 }); l.cols[i] = 0; if (i + 1 < n) l.cols[i + 1] = 0; }
    }
    function shake(id, k) { const l = L.get(id); if (l) shed(l, k); }
    const clumps = [];
    function settle(cols, max) {
      /* a pile can't stand steeper than snow does: let the slopes slide */
      for (let pass = 0; pass < 2; pass++) for (let i = 1; i < cols.length; i++) { const d = cols[i] - cols[i - 1]; if (Math.abs(d) > 1.6) { const m = (Math.abs(d) - 1.6) * 0.5 * Math.sign(d); cols[i] -= m; cols[i - 1] += m; } }
      for (let i = 0; i < cols.length; i++) if (cols[i] > max) cols[i] = max;
    }

    function step(dt) {
      t += dt;
      weather(dt);
      const e = o.energy ? clamp(o.energy() || 0, 0, 1) : 0;
      if (o.ledges && t - ledgeT > 0.5) { ledgeT = t; ledges(); }
      const active = Math.round(N * clamp(W8.storm, 0, 1.6) / 1.6 * 1.6);
      const md = t - M.t < 0.12 ? 1 : 0;
      const slow = Math.pow(0.94, dt * 60);
      const sw = W8.swirl; if (sw) { sw.life -= dt; if (sw.life <= 0) W8.swirl = null; }
      for (let i = 0; i < F.length; i++) {
        const f = F[i];
        if (!f.c && i >= active) { if (f.y > -20) { f.y += f.vy * dt * 60; if (f.y > H + 20) f.y = -999; } continue; }
        if (f.y < -900) { spawn(f, true); }
        const zf = lerp(0.35, 1, f.z);
        f.vx += (W8.wind * zf * 1.25 - f.vx) * (1 - Math.pow(0.96, dt * 60));
        const sway = Math.sin(t * f.sf + f.ph) * f.sw * zf;
        let ex = 0, ey = 0;
        if (e > 0.05) { ex = noise(t * 3 + f.ph * 9, 7) * e * 2.2 * zf; ey = -e * e * 1.1 * zf * (f.y > H * 0.45 ? 1 : 0.3); }
        if (sw) { const dx = f.x - sw.x, dy = f.y - sw.y, d = Math.hypot(dx, dy); if (d < 320 && d > 1) { const p = (1 - d / 320) * 3.2 * sw.k * sw.life; ex += -dy / d * p; ey += dx / d * p; } }
        if (md) { const dx = f.x - M.x, dy = f.y - M.y, d2 = dx * dx + dy * dy; if (d2 < 9000) { const p = (1 - Math.sqrt(d2) / 95) * 0.16 * zf; f.kx += M.vx * p; f.ky += M.vy * p; } }
        f.kx *= slow; f.ky *= slow;
        f.x += (f.vx + sway * 0.35 + f.kx + ex) * dt * 60;
        f.y += (f.vy * (1 + W8.bliz * 0.6) + f.ky + ey) * dt * 60;
        f.rot += f.spin * dt * 60;
        if (f.x < -110) f.x += W + 210; else if (f.x > W + 110) f.x -= W + 210;
        /* landing on a ledge (only the ones in the same plane as the ledges) */
        if (L.size && f.z > 0.42 && !f.c) {
          for (const l of L.values()) {
            if (f.x > l.x1 && f.x < l.x2 && f.y > l.y - 3 && f.y < l.y + 4 && f.vy + f.ky > 0) {
              const ci = Math.round((f.x - l.x1) / 3);
              if (ci >= 0 && ci < l.cols.length && l.cols[ci] < l.max) { l.cols[ci] += f.r * 0.55; if (ci > 0) l.cols[ci - 1] += f.r * 0.25; if (ci + 1 < l.cols.length) l.cols[ci + 1] += f.r * 0.25; }
              f.y = -999; break;
            }
          }
        }
        if (f.y > H + 10) {
          if (bankCols && f.z > 0.25) { const ci = Math.round(f.x / 4); if (ci >= 0 && ci < bankCols.length) { bankCols[ci] += f.r * 0.18; if (ci > 0) bankCols[ci - 1] += f.r * 0.09; if (ci + 1 < bankCols.length) bankCols[ci + 1] += f.r * 0.09; } }
          f.y = -999;
        }
        else if (bankCols && f.z > 0.25) { const ci = Math.round(f.x / 4); if (ci >= 0 && ci < bankCols.length && f.y > H - bankCols[ci] + 2) { bankCols[ci] += f.r * 0.18; f.y = -999; } }
      }
      /* falling clumps */
      for (let i = clumps.length - 1; i >= 0; i--) {
        const c = clumps[i]; c.vy += 0.32 * dt * 60; c.vx *= 0.99; c.x += c.vx * dt * 60; c.y += c.vy * dt * 60; c.life += dt;
        let hit = c.y > H - (bankCols ? (bankCols[Math.round(c.x / 4)] || 0) : 0);
        if (!hit && L.size) for (const l of L.values()) if (c.x > l.x1 && c.x < l.x2 && c.y > l.y - 2 && c.y < l.y + 6 && c.vy > 0 && c.life > 0.15) { const ci = Math.round((c.x - l.x1) / 3); if (l.cols[ci] != null) l.cols[ci] = Math.min(l.max, l.cols[ci] + c.r * 0.8); hit = true; break; }
        if (hit) { if (bankCols && c.y > H - 40) { const ci = Math.round(c.x / 4); if (bankCols[ci] != null) bankCols[ci] += c.r * 0.6; } poofs.push({ x: c.x, y: c.y, r: c.r, t: 0 }); clumps.splice(i, 1); }
        else if (c.life > 6) clumps.splice(i, 1);
      }
      for (let i = poofs.length - 1; i >= 0; i--) { poofs[i].t += dt; if (poofs[i].t > 0.4) poofs.splice(i, 1); }
      /* the steady part: snow builds up faster than you could count flakes landing */
      const acc = dt * o.accum * Math.max(0, W8.storm - 0.35);
      if (acc > 0) {
        let li = 0;
        for (const l of L.values()) { li++; for (let i = 0; i < l.cols.length; i++) l.cols[i] += acc * (0.55 + 0.45 * noise(i * 0.35 + li * 17, 4)); }
        if (bankCols) for (let i = 0; i < bankCols.length; i++) bankCols[i] += acc * 1.4 * (0.6 + 0.4 * noise(i * 0.18, 6));
      }
      /* piles settle and slowly melt */
      const melt = (0.05 + (W8.storm < 0.45 ? 0.14 : 0)) * dt;
      for (const l of L.values()) { settle(l.cols, l.max); for (let i = 0; i < l.cols.length; i++) l.cols[i] = Math.max(0, l.cols[i] - melt * 0.5); }
      if (bankCols) { settle(bankCols, o.bank); for (let i = 0; i < bankCols.length; i++) bankCols[i] = Math.max(0, bankCols[i] - melt * 0.35); }
    }
    const poofs = [];

    function pile(cols, x1, step, y, pad) {
      /* one snow cap: soft top edge, a little blue in the shadow underneath */
      let any = false; for (let i = 0; i < cols.length; i++) if (cols[i] > 0.6) { any = true; break; }
      if (!any) return;
      g.beginPath(); g.moveTo(x1 - pad, y + 1.5);
      for (let i = 0; i < cols.length; i++) { const h = cols[i]; g.lineTo(x1 + i * step, y - (h > 0.6 ? h : 0)); }
      g.lineTo(x1 + (cols.length - 1) * step + pad, y + 1.5); g.closePath();
      g.fillStyle = '#f4f8ff'; g.fill();
      g.strokeStyle = 'rgba(160,190,230,.55)'; g.lineWidth = 1; g.stroke();
    }
    function draw() {
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
      for (const f of F) {
        if (f.y < -20 || f.y > H + 20) continue;
        if (f.c) { const s = crystal(Math.round(f.r), f.seed); g.save(); g.globalAlpha = f.a; g.translate(f.x, f.y); g.rotate(f.rot); g.drawImage(s, -s.width / 2, -s.height / 2); g.restore(); continue; }
        const s = dot(f.r); g.globalAlpha = f.a; g.drawImage(s, f.x - s.width / 2, f.y - s.height / 2);
      }
      g.globalAlpha = 1;
      for (const l of L.values()) pile(l.cols, l.x1, (l.x2 - l.x1) / Math.max(1, l.cols.length - 1), l.y, 1);
      if (bankCols) {
        g.beginPath(); g.moveTo(0, H);
        for (let i = 0; i < bankCols.length; i++) g.lineTo(i * 4, H - bankCols[i]);
        g.lineTo(W, H); g.closePath();
        const gr = g.createLinearGradient(0, H - o.bank, 0, H); gr.addColorStop(0, '#f6f9ff'); gr.addColorStop(1, '#c9d8ee');
        g.fillStyle = gr; g.fill();
      }
      g.fillStyle = '#f4f8ff';
      for (const c of clumps) { g.beginPath(); g.arc(c.x, c.y, c.r, 0, TAU); g.fill(); }
      for (const p of poofs) { const k = p.t / 0.4; g.globalAlpha = (1 - k) * 0.8; for (let j = 0; j < 5; j++) { const a = j / 5 * TAU + p.r; g.beginPath(); g.arc(p.x + Math.cos(a) * k * 9, p.y - Math.abs(Math.sin(a)) * k * 7, p.r * 0.5 * (1 - k * 0.5), 0, TAU); g.fill(); } }
      g.globalAlpha = 1;
      if (extra) try { extra(g, W, H, t); } catch (e) {}
    }
    let extra = null;
    function loop(ts) {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, last ? (ts - last) / 1000 : 0.016); last = ts;
      let on = true; try { on = o.active(); } catch (e) {}
      if (!on || document.hidden) { if (!paused) { paused = true; cv.style.display = 'none'; } return; }
      if (paused) { paused = false; cv.style.display = ''; }
      step(dt); draw();
    }
    const onResize = () => size();
    addEventListener('resize', onResize);
    init(); raf = requestAnimationFrame(loop);
    return {
      canvas: cv, puff, gust, swirl, shake, shed: id => shake(id),
      weather: W8, ledgeMap: L, clumps,
      bank: () => bankCols,
      over: fn => { extra = fn; },
      destroy() { if (dead) return; dead = true; cancelAnimationFrame(raf); removeEventListener('resize', onResize); removeEventListener('pointermove', pm); removeEventListener('pointerdown', pd); cv.remove(); }
    };
  }

  /* ------------------------------------------------------------ decorations, for 2D canvases
     every one of these is safe to call every frame: the heavy parts are drawn once and kept */
  const PAL = ['#ff3b30', '#ffd60a', '#30d158', '#64d2ff', '#ff9f0a', '#ff375f', '#ffffff'];
  const KEEP = new Map();
  function kept(key, w, h, paint) {
    let c = KEEP.get(key); if (c) return c;
    c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h));
    paint(c.getContext('2d'), c.width, c.height); KEEP.set(key, c); return c;
  }
  /* a strand of lights: wire sags between the points, bulbs every `gap` px, twinkling */
  function lights(g, pts, tm, opt) {
    opt = opt || {}; const gap = opt.gap || 26, sag = opt.sag == null ? 14 : opt.sag, r = opt.r || 3.2, mode = opt.mode || 'twinkle', seed = opt.seed || 1, dim = opt.dim == null ? 1 : opt.dim;
    const path = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], n = Math.max(2, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 6));
      for (let j = 0; j <= n; j++) { const u = j / n; path.push([lerp(x1, x2, u), lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag]); }
    }
    g.save();
    if (!opt.glowOnly) { g.lineWidth = opt.wire || 1.4; g.strokeStyle = opt.wireCol || '#12230f'; g.beginPath(); path.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); }
    let acc = 0, k = 0;
    for (let i = 1; i < path.length; i++) {
      acc += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
      if (acc < gap) continue; acc = 0; k++;
      const [x, y] = path[i], col = (opt.colors || PAL)[(k + seed) % (opt.colors || PAL).length];
      let lit = 1;
      if (mode === 'twinkle') lit = 0.55 + 0.45 * Math.sin(tm * (1.3 + ((k * 7 + seed) % 5) * 0.37) + k * 1.7);
      else if (mode === 'chase') lit = ((Math.floor(tm * 6) + k) % 3) === 0 ? 1 : 0.25;
      else if (mode === 'broken') lit = (hash(k + ':' + seed) % 7 === 0) ? (Math.sin(tm * 23 + k) > 0.6 ? 1 : 0.08) : 0.9;
      lit *= dim;
      if (!opt.glowOnly) { g.fillStyle = '#1d2a1a'; g.fillRect(x - r * 0.45, y, r * 0.9, r * 0.9); }
      if (lit > 0.3) { g.globalAlpha = lit * 0.45; const halo = kept('h' + col + r, r * 10, r * 10, (q, w, h) => { const gr = q.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); }); g.drawImage(halo, x - r * 5, y + r * 1.4 - r * 5); }
      g.globalAlpha = 0.35 + 0.65 * lit; g.fillStyle = col; g.beginPath(); g.ellipse(x, y + r * 1.4, r * 0.75, r * 1.15, 0, 0, TAU); g.fill();
      if (!opt.glowOnly) { g.globalAlpha = 0.5 * lit; g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * 0.22, y + r * 1.05, r * 0.25, 0, TAU); g.fill(); }
      g.globalAlpha = 1;
    }
    g.restore();
  }
  function bauble(g, x, y, r, col, tm) {
    g.save();
    const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); gr.addColorStop(0, '#fff'); gr.addColorStop(0.25, col); gr.addColorStop(1, shade(col, -0.55));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.fillStyle = '#c9a43a'; g.fillRect(x - r * 0.3, y - r - r * 0.35, r * 0.6, r * 0.4);
    if (tm != null) { g.globalAlpha = 0.4 + 0.4 * Math.sin(tm * 2 + x); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * 0.4, y - r * 0.4, r * 0.18, 0, TAU); g.fill(); }
    g.restore();
  }
  function shade(hex, k) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, gg = (n >> 8) & 255, b = n & 255; const f = x => Math.max(0, Math.min(255, Math.round(k > 0 ? x + (255 - x) * k : x * (1 + k)))); return 'rgb(' + f(r) + ',' + f(gg) + ',' + f(b) + ')'; }
  /* the tree: layered boughs drawn once, the lights and the star drawn live */
  function tree(g, x, base, h, tm, opt) {
    opt = opt || {}; const w = h * 0.62, seed = opt.seed || 3, sad = opt.sad;
    if (opt.glowOnly) {
      if (sad) return;
      const top = base - h - 2;
      for (let i = 0; i < 4; i++) { const y1 = top + h * (0.18 + i * 0.19), y2 = y1 + h * 0.1, half1 = w * 0.5 * (0.35 + 0.65 * (0.18 + i * 0.19)), half2 = w * 0.5 * (0.35 + 0.65 * (0.28 + i * 0.19)); lights(g, [[x - half1 * 0.85, y1], [x + half2 * 0.85, y2]], tm, { gap: Math.max(7, h * 0.07), sag: h * 0.03, r: Math.max(1.2, h * 0.016), seed: seed + i, glowOnly: 1, dim: opt.dim }); }
      star(g, x, top + 4, Math.max(5, h * 0.07), tm, true);
      return;
    }
    const img = kept('tree' + Math.round(h) + ':' + seed + ':' + (sad ? 1 : 0), w + 20, h + 10, (q, cw, ch) => {
      const R = rng(seed), cx = cw / 2, top = 6, layers = sad ? 3 : 5;
      q.fillStyle = '#5a3a1e'; q.fillRect(cx - h * 0.045, ch - h * 0.14, h * 0.09, h * 0.14);
      for (let i = 0; i < layers; i++) {
        const u = (i + 1) / layers, y1 = top + (i / layers) * (h * 0.8), y2 = top + u * h * 0.86, half = (sad ? 0.35 : 0.5) * w * (0.35 + 0.65 * u);
        const gr = q.createLinearGradient(cx - half, 0, cx + half, 0); gr.addColorStop(0, '#0d3b1a'); gr.addColorStop(0.5, '#1f6b2e'); gr.addColorStop(1, '#0b3016');
        q.fillStyle = gr; q.beginPath(); q.moveTo(cx, y1 - (i ? h * 0.06 : 0));
        const teeth = 5 + i * 2;
        for (let k = 0; k <= teeth; k++) { const tx = lerp(cx + half, cx - half, k / teeth), ty = y2 + (k % 2 ? -h * 0.03 : h * 0.012) + (R() - 0.5) * h * 0.02; q.lineTo(tx, ty); }
        q.closePath(); q.fill();
        q.fillStyle = 'rgba(255,255,255,.08)'; q.beginPath(); q.moveTo(cx, y1); q.lineTo(cx + half * 0.2, y2 - h * 0.02); q.lineTo(cx - half * 0.55, y2 - h * 0.02); q.closePath(); q.fill();
      }
      if (sad) { q.strokeStyle = '#5a3a1e'; q.lineWidth = 1; for (let i = 0; i < 4; i++) { const y = top + h * (0.2 + i * 0.16); q.beginPath(); q.moveTo(cx, y); q.lineTo(cx + (i % 2 ? 1 : -1) * w * 0.32, y + h * 0.05); q.stroke(); } }
      const orn = sad ? 1 : 9 + ((seed * 3) % 5);
      for (let i = 0; i < orn; i++) { const u = 0.2 + R() * 0.72, y = top + u * h * 0.82, half = 0.42 * w * (0.35 + 0.65 * u); const ox = cx + (R() * 2 - 1) * half * 0.75; bauble(q, ox, y, Math.max(2, h * 0.032), sad ? '#c0392b' : PAL[i % 6]); }
    });
    g.drawImage(img, x - img.width / 2, base - img.height + 4);
    /* lights wound round it */
    if (!sad) {
      const top = base - h - 2;
      for (let i = 0; i < 4; i++) { const y1 = top + h * (0.18 + i * 0.19), y2 = y1 + h * 0.1, half1 = w * 0.5 * (0.35 + 0.65 * (0.18 + i * 0.19)), half2 = w * 0.5 * (0.35 + 0.65 * (0.28 + i * 0.19)); lights(g, [[x - half1 * 0.85, y1], [x + half2 * 0.85, y2]], tm, { gap: Math.max(7, h * 0.07), sag: h * 0.03, r: Math.max(1.2, h * 0.016), seed: seed + i, wire: 0.8, wireCol: 'rgba(10,30,12,.6)' }); }
      star(g, x, top + 4, Math.max(5, h * 0.07), tm);
    }
  }
  function star(g, x, y, r, tm, glowOnly) {
    g.save(); g.translate(x, y);
    const glow = 0.6 + 0.4 * Math.sin((tm || 0) * 2.2);
    if (glowOnly) { g.globalAlpha = 0.5 * glow; const hl = kept('star' + Math.round(r), r * 8, r * 8, (q, w, h) => { const gr = q.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(1, 'rgba(255,220,100,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); }); g.drawImage(hl, -r * 4, -r * 4); g.restore(); return; }
    g.globalAlpha = 0.35 * glow; const halo = kept('star' + Math.round(r), r * 8, r * 8, (q, w, h) => { const gr = q.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, '#fff3b0'); gr.addColorStop(1, 'rgba(255,220,100,0)'); q.fillStyle = gr; q.fillRect(0, 0, w, h); });
    g.drawImage(halo, -r * 4, -r * 4); g.globalAlpha = 1;
    g.fillStyle = '#ffd60a'; g.strokeStyle = '#b8860b'; g.lineWidth = 1; g.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    g.closePath(); g.fill(); g.stroke(); g.restore();
  }
  function present(g, x, y, w, h, col, rib) {
    g.save(); col = col || '#c0392b'; rib = rib || '#ffd60a';
    g.fillStyle = col; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + w * 0.62, y, w * 0.38, h);
    g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, y, w, h * 0.14);
    g.fillStyle = rib; g.fillRect(x + w * 0.44, y, w * 0.12, h); g.fillRect(x, y + h * 0.4, w, h * 0.12);
    g.beginPath(); g.ellipse(x + w * 0.4, y - h * 0.08, w * 0.14, h * 0.1, -0.5, 0, TAU); g.ellipse(x + w * 0.6, y - h * 0.08, w * 0.14, h * 0.1, 0.5, 0, TAU); g.fill();
    g.restore();
  }
  function wreath(g, x, y, r, tm) {
    const img = kept('wreath' + Math.round(r), r * 2.6, r * 2.9, (q, w, h) => {
      const cx = w / 2, cy = r * 1.3, R = rng(7);
      for (let i = 0; i < 70; i++) { const a = R() * TAU, rr = r * (0.72 + R() * 0.3); q.fillStyle = ['#0d3b1a', '#1f6b2e', '#2e8b3e', '#145224'][i % 4]; q.beginPath(); q.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, r * 0.2, r * 0.09, a + 1.2, 0, TAU); q.fill(); }
      for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.3; q.fillStyle = '#d0021b'; q.beginPath(); q.arc(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86, r * 0.07, 0, TAU); q.fill(); }
      q.fillStyle = '#c0392b'; q.beginPath(); q.ellipse(cx - r * 0.22, cy + r * 0.86, r * 0.24, r * 0.13, -0.4, 0, TAU); q.ellipse(cx + r * 0.22, cy + r * 0.86, r * 0.24, r * 0.13, 0.4, 0, TAU); q.fill();
      q.beginPath(); q.moveTo(cx - r * 0.06, cy + r * 0.9); q.lineTo(cx - r * 0.28, cy + r * 1.42); q.lineTo(cx - r * 0.1, cy + r * 1.32); q.closePath(); q.moveTo(cx + r * 0.06, cy + r * 0.9); q.lineTo(cx + r * 0.28, cy + r * 1.42); q.lineTo(cx + r * 0.1, cy + r * 1.32); q.closePath(); q.fill();
      q.fillStyle = '#8e1b14'; q.beginPath(); q.arc(cx, cy + r * 0.88, r * 0.09, 0, TAU); q.fill();
    });
    g.drawImage(img, x - img.width / 2, y - r * 1.3);
    if (tm != null) lights(g, Array.from({ length: 9 }, (_, i) => { const a = i / 8 * Math.PI * 1.6 - Math.PI * 1.3; return [x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8]; }), tm, { gap: r * 0.32, sag: 0, r: Math.max(1, r * 0.06), wire: 0.6, wireCol: 'rgba(0,0,0,.2)' });
  }
  function stocking(g, x, y, s, col, name) {
    g.save(); g.translate(x, y); g.scale(s / 40, s / 40);
    g.fillStyle = col || '#c0392b'; g.beginPath(); g.moveTo(-8, 4); g.lineTo(8, 4); g.lineTo(8, 34); g.quadraticCurveTo(8, 44, 18, 46); g.quadraticCurveTo(24, 48, 22, 54); g.quadraticCurveTo(18, 60, 6, 58); g.quadraticCurveTo(-8, 56, -8, 42); g.closePath(); g.fill();
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(2, 4, 6, 40);
    g.fillStyle = '#f4f4f0'; g.fillRect(-10, -4, 20, 10); g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(-10, 3, 20, 3);
    if (name) { g.fillStyle = '#c0392b'; g.font = 'bold 6px Arial'; g.textAlign = 'center'; g.fillText(String(name).slice(0, 6), 0, 3); }
    g.restore();
  }
  /* tinsel: a sagging rope that catches the light as it moves */
  function garland(g, x1, y1, x2, y2, sag, tm, col) {
    col = col || '#d4af37';
    const n = Math.max(6, Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 4));
    g.save(); g.lineCap = 'round';
    for (let layer = 0; layer < 3; layer++) {
      g.beginPath();
      for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x1, x2, u), y = lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag + Math.sin(u * 40 + layer * 2) * 1.6; i ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.strokeStyle = layer === 0 ? shade(col, -0.45) : layer === 1 ? col : 'rgba(255,255,255,.55)'; g.lineWidth = [5, 3, 1][layer]; g.setLineDash(layer === 2 ? [2, 7] : []); g.lineDashOffset = -(tm || 0) * 10; g.stroke();
    }
    g.restore();
  }
  function icicles(g, x1, x2, y, len, tm, seed) {
    const R = rng(seed || 5); g.save();
    for (let x = x1; x < x2; x += 5 + R() * 7) {
      const l = len * (0.3 + R() * 0.7), w = 2 + R() * 2.5;
      const gr = g.createLinearGradient(0, y, 0, y + l); gr.addColorStop(0, 'rgba(235,248,255,.95)'); gr.addColorStop(1, 'rgba(190,225,255,.35)');
      g.fillStyle = gr; g.beginPath(); g.moveTo(x - w, y); g.lineTo(x + w, y); g.lineTo(x + 0.3, y + l); g.closePath(); g.fill();
      if (tm != null && R() < 0.25) { const p = ((tm * 0.35 + R() * 7) % 1); if (p < 0.8) { g.fillStyle = 'rgba(200,235,255,.8)'; g.beginPath(); g.arc(x + 0.3, y + l + p * 30, 1.2, 0, TAU); g.fill(); } }
    }
    g.restore();
  }
  function mistletoe(g, x, y, s) {
    g.save(); g.translate(x, y); g.scale(s / 30, s / 30);
    g.strokeStyle = '#3d2b1f'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, -30); g.lineTo(0, 0); g.stroke();
    [[-1, 0.4], [1, -0.4], [-1, -0.9], [1, 0.9]].forEach(([d, a]) => { g.fillStyle = '#3f7d3a'; g.beginPath(); g.ellipse(d * 7, 4, 9, 4, a, 0, TAU); g.fill(); });
    g.fillStyle = '#f4f4f0'; [[-2, 6], [2, 7], [0, 3]].forEach(([bx, by]) => { g.beginPath(); g.arc(bx, by, 2.4, 0, TAU); g.fill(); });
    g.fillStyle = '#c0392b'; g.beginPath(); g.ellipse(-3, -2, 4, 2.5, -0.6, 0, TAU); g.ellipse(3, -2, 4, 2.5, 0.6, 0, TAU); g.fill();
    g.restore();
  }
  function candyCane(g, x, y, s, a) {
    g.save(); g.translate(x, y); g.rotate(a || 0); g.lineCap = 'round';
    const path = () => { g.beginPath(); g.moveTo(0, s); g.lineTo(0, 0); g.arc(-s * 0.22, 0, s * 0.22, 0, Math.PI, true); };
    g.lineWidth = s * 0.16; g.strokeStyle = '#fff'; path(); g.stroke();
    g.setLineDash([s * 0.12, s * 0.12]); g.strokeStyle = '#d0021b'; path(); g.stroke();
    g.restore();
  }
  function banner(g, x, y, w, text, tm, opt) {
    opt = opt || {}; const h = opt.h || 26, sag = opt.sag || 10, n = text.length;
    g.save();
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n, cx = x + u * w, cy = y + Math.sin(u * Math.PI) * sag + Math.sin((tm || 0) * 1.5 + i) * 1.2;
      g.save(); g.translate(cx, cy); g.rotate(Math.sin((tm || 0) * 1.2 + i * 0.7) * 0.05);
      g.fillStyle = i % 2 ? (opt.b || '#1e7b34') : (opt.a || '#b3141c'); g.beginPath(); g.moveTo(-w / n * 0.45, 0); g.lineTo(w / n * 0.45, 0); g.lineTo(0, h); g.closePath(); g.fill();
      g.fillStyle = '#fff'; g.font = 'bold ' + Math.round(h * 0.46) + 'px Georgia,serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text[i], 0, h * 0.34);
      g.restore();
    }
    g.strokeStyle = '#ddd'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; g.lineTo(x + u * w, y + Math.sin(u * Math.PI) * sag); } g.stroke();
    g.restore();
  }
  /* snow sitting on a flat top */
  function cap(g, x, y, w, h, seed) {
    const R = rng(seed || 9); g.save(); g.fillStyle = '#f4f8ff'; g.beginPath(); g.moveTo(x - 2, y + 1);
    const n = Math.max(3, Math.round(w / 6)); for (let i = 0; i <= n; i++) g.lineTo(x + i / n * w, y - h * (0.55 + R() * 0.45) * Math.sin(Math.min(1, i / n * 4, (n - i) / n * 4) * Math.PI / 2));
    g.lineTo(x + w + 2, y + 1); g.closePath(); g.fill(); g.strokeStyle = 'rgba(150,180,220,.5)'; g.stroke(); g.restore();
  }
  function snowman(g, x, base, h, tm) {
    g.save(); const r1 = h * 0.24, r2 = h * 0.18, r3 = h * 0.13;
    const ball = (cx, cy, r) => { const gr = g.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, '#c9d6ea'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill(); };
    ball(x, base - r1, r1); ball(x, base - r1 * 2 - r2 * 0.8, r2); const hy = base - r1 * 2 - r2 * 1.6 - r3 * 0.8; ball(x, hy, r3);
    g.fillStyle = '#111'; [[-0.35, -0.2], [0.35, -0.2]].forEach(([ex, ey]) => { g.beginPath(); g.arc(x + ex * r3, hy + ey * r3, r3 * 0.1, 0, TAU); g.fill(); });
    for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + (i - 2) * r3 * 0.22, hy + r3 * 0.45 - Math.sin(i / 4 * Math.PI) * r3 * 0.12, r3 * 0.06, 0, TAU); g.fill(); }
    g.fillStyle = '#ff7f11'; g.beginPath(); g.moveTo(x, hy - r3 * 0.05); g.lineTo(x + r3 * 0.9, hy + r3 * 0.05); g.lineTo(x, hy + r3 * 0.15); g.closePath(); g.fill();
    g.fillStyle = '#111'; [0.35, 0.6, 0.85].forEach(k => { g.beginPath(); g.arc(x, base - r1 * 2 - r2 * 1.6 * k + r2 * 0.6, r2 * 0.08, 0, TAU); g.fill(); });
    g.strokeStyle = '#5a3a1e'; g.lineWidth = Math.max(1.5, h * 0.015); g.beginPath(); g.moveTo(x - r2 * 0.9, base - r1 * 2 - r2 * 0.8); g.lineTo(x - r2 * 2.1, base - r1 * 2 - r2 * 1.9 + Math.sin((tm || 0) * 2) * 2); g.moveTo(x + r2 * 0.9, base - r1 * 2 - r2 * 0.8); g.lineTo(x + r2 * 2.1, base - r1 * 2 - r2 * 1.6); g.stroke();
    g.fillStyle = '#c0392b'; g.fillRect(x - r3 * 1.05, hy + r3 * 0.65, r3 * 2.1, r3 * 0.35); g.fillRect(x + r3 * 0.5, hy + r3 * 0.85, r3 * 0.35, r3 * 0.9);
    santaHat(g, r3, tm, x, hy);
    g.restore();
  }
  /* the santa hat. drawn on a head of radius r at the origin (or at hx, hy), flopping a little */
  function santaHat(g, r, tm, hx, hy) {
    g.save(); if (hx != null) g.translate(hx, hy);
    const flop = Math.sin((tm || 0) * 1.7) * 0.05;
    g.lineWidth = Math.max(0.8, r * 0.08); g.strokeStyle = '#000';
    g.fillStyle = '#c8102e'; g.beginPath();
    g.moveTo(-r * 0.92, -r * 0.66);
    g.quadraticCurveTo(-r * 0.75, -r * 1.75, r * (0.3 + flop), -r * 1.95);
    g.quadraticCurveTo(r * (1.2 + flop), -r * 1.9, r * (1.38 + flop), -r * 1.06);
    g.quadraticCurveTo(r * 0.95, -r * 1.42, r * 0.92, -r * 0.66);
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.moveTo(r * 0.35, -r * 0.7); g.quadraticCurveTo(r * 0.5, -r * 1.5, r * (0.3 + flop), -r * 1.93); g.quadraticCurveTo(r * (1.1 + flop), -r * 1.85, r * (1.3 + flop), -r * 1.1); g.quadraticCurveTo(r * 0.9, -r * 1.35, r * 0.9, -r * 0.7); g.closePath(); g.fill();
    g.fillStyle = '#f6f4ef'; g.beginPath(); if (g.roundRect) g.roundRect(-r * 1.05, -r * 0.9, r * 2.1, r * 0.42, r * 0.21); else g.rect(-r * 1.05, -r * 0.9, r * 2.1, r * 0.42); g.fill(); g.stroke();
    g.beginPath(); g.arc(r * (1.38 + flop), -r * 1.0, r * 0.3, 0, TAU); g.fill(); g.stroke();
    g.restore();
  }

  /* ------------------------------------------------------------ santa hats for the gore engine's guys
     every guy gets one while it's christmas. it still gets knocked off like any other hat */
  function dressGuys(G) {
    if (!ON || !G || !G.rend || G.__xmas) return;
    G.__xmas = 1;
    const orig = G.rend.hat;
    G.rend.hat = function (ctx, r, col) { if (col === 'santa') return santaHat(ctx, r * 1.02, performance.now() / 1000); return orig.apply(this, arguments); };
    const each = () => { try { for (const g of G.guys || []) if (!g.__xmas) { g.__xmas = 1; if (!g.look) continue; g.look.hat = true; g.look.hatCol = 'santa'; g.hatOn = true; } } catch (e) {} };
    each(); setInterval(each, 400);
  }

  window.XMAS = {
    on: ON, Snow, noise, rng, hash, clamp, lerp,
    lights, bauble, tree, star, present, wreath, stocking, garland, icicles, mistletoe, candyCane, banner, cap, snowman, santaHat, dressGuys, PAL
  };
})();
