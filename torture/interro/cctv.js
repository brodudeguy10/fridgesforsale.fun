/* ============================================================
   INTERROGATION ROOM 2: the camera in the corner.
   it's been up there the whole time, top left, on its arm, its
   red light on whenever the tape is. for the big moments the
   picture is its picture: the same room, from high in the corner,
   bent through a cheap wide lens, gone grey and green and grainy,
   the timestamp ticking in the corner, INTERVIEW 2 · CAM 1, the
   REC dot. a few seconds, then back to your own eyes. when it's
   switched off with the recorder (or the power's out), there's
   nothing to cut to: NO SIGNAL.

   it's one more pass over the frame you're already looking at,
   not a second room: a WebGL shader takes a small copy of the
   frame, tilts it into the corner's angle, bends it through the
   lens, and grades it; with no WebGL it does a plainer version
   on a 2D canvas. every moment it shows goes in a list, for the
   tape (stage 4c).
============================================================ */
(function () {
  'use strict';
  var C = TR.cctv = { moments: [], gl: false };
  var wrap = null, glc = null, fbc = null, gl = null, prog = null, tex = null, src = null, sctx = null, uni = {}, tsEl = null, labEl = null, nsEl = null;
  var shot = null, hum = null;
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------------- the pieces: two canvases (the shader's, the fallback's), the writing over them */
  function build() {
    if (wrap) return;
    wrap = el('div', '', '<canvas class="gl"></canvas><canvas class="fb"></canvas><div class="hud"><span class="lab">INTERVIEW 2 &middot; CAM 1</span><span class="rec"><i></i>REC</span><span class="ts"></span><span class="pr">PRECINCT 9 &middot; MPD</span><div class="ns"><b>NO SIGNAL</b><small>CAM 1</small></div></div>');
    wrap.id = 'ir-cctv'; wrap.setAttribute('aria-hidden', 'true');
    var view = document.getElementById('ir-view'); view.parentNode.insertBefore(wrap, view.nextSibling);
    glc = wrap.querySelector('canvas.gl'); fbc = wrap.querySelector('canvas.fb');
    tsEl = wrap.querySelector('.ts'); labEl = wrap.querySelector('.lab'); nsEl = wrap.querySelector('.ns');
    src = document.createElement('canvas'); sctx = src.getContext('2d');
    try { initGL(); } catch (e) { gl = null; }
    C.gl = !!gl;
    wrap.classList.toggle('nogl', !gl);
  }
  var VS = 'attribute vec2 p; varying vec2 v; void main() { v = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }';
  var FS = [
    'precision mediump float;',
    'varying vec2 v; uniform sampler2D tx; uniform mat3 Hm; uniform float bk, time, aspect, nosig, glitch; uniform vec2 res;',
    'float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }',
    'void main() {',
    '  vec2 c = v - 0.5; c.x *= aspect; float r2 = dot(c, c);',
    '  vec2 d = c * (1.0 + bk * r2 + bk * 0.7 * r2 * r2); d.x /= aspect; d += 0.5;',
    '  float line = floor(d.y * res.y / 3.0);',
    '  d.x += (hash(vec2(line, floor(time * 14.0))) - 0.5) * (0.003 + glitch * 0.05);',
    '  vec3 q = Hm * vec3(d, 1.0); vec2 s = q.xy / q.z; vec3 col;',
    '  if (s.x < 0.0 || s.y < 0.0 || s.x > 1.0 || s.y > 1.0 || d.x < 0.0 || d.x > 1.0 || d.y < 0.0 || d.y > 1.0) col = vec3(0.015);',
    '  else { float ca = 0.0016 + glitch * 0.01; col = vec3(texture2D(tx, s + vec2(ca, 0.0)).r, texture2D(tx, s).g, texture2D(tx, s - vec2(ca, 0.0)).b); }',
    '  float l = dot(col, vec3(0.299, 0.587, 0.114));',
    '  col = mix(vec3(l), col, 0.2) * vec3(0.9, 1.05, 0.97);',
    '  col = (col - 0.5) * 1.22 + 0.53;',
    '  col += (hash(v * res + fract(time * 7.3) * 91.0) - 0.5) * 0.11;',
    '  col *= 0.84 + 0.16 * sin(v.y * res.y * 1.35);',
    '  col *= mix(0.42, 1.0, smoothstep(0.9, 0.3, length((v - 0.5) * vec2(1.0, 1.15))));',
    '  vec3 nsc = vec3(0.04, 0.06, 0.13) + (hash(floor(v * res * 0.33) + floor(time * 30.0)) - 0.5) * 0.3;',
    '  col = mix(col, nsc, nosig);',
    '  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);',
    '}'
  ].join('\n');
  function initGL() {
    gl = glc.getContext('webgl', { antialias: false, preserveDrawingBuffer: false, premultipliedAlpha: false }) || glc.getContext('experimental-webgl');
    if (!gl) return;
    function sh(type, code) { var s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
    gl.useProgram(prog);
    var b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    ['tx', 'Hm', 'bk', 'time', 'aspect', 'nosig', 'glitch', 'res'].forEach(function (n) { uni[n] = gl.getUniformLocation(prog, n); });
    gl.uniform1i(uni.tx, 0);
  }

  /* ---------------- the angle: a homography from the screen's square to a slanted patch of the frame. the top of
     the patch wider than the bottom (the far wall shrinks, the table opens up: you're looking down at it), the whole
     thing turned a little (the camera was never put up straight) */
  function homography(d) {
    var sx = d[0][0] - d[1][0] + d[2][0] - d[3][0], sy = d[0][1] - d[1][1] + d[2][1] - d[3][1], a, b, c, dd, e, f, g = 0, h = 0;
    if (Math.abs(sx) < 1e-9 && Math.abs(sy) < 1e-9) { a = d[1][0] - d[0][0]; b = d[3][0] - d[0][0]; c = d[0][0]; dd = d[1][1] - d[0][1]; e = d[3][1] - d[0][1]; f = d[0][1]; }
    else {
      var dx1 = d[1][0] - d[2][0], dx2 = d[3][0] - d[2][0], dy1 = d[1][1] - d[2][1], dy2 = d[3][1] - d[2][1], den = dx1 * dy2 - dx2 * dy1;
      g = (sx * dy2 - dx2 * sy) / den; h = (dx1 * sy - sx * dy1) / den;
      a = d[1][0] - d[0][0] + g * d[1][0]; b = d[3][0] - d[0][0] + h * d[3][0]; c = d[0][0];
      dd = d[1][1] - d[0][1] + g * d[1][1]; e = d[3][1] - d[0][1] + h * d[3][1]; f = d[0][1];
    }
    return [a, dd, g, b, e, h, c, f, 1];
  }
  C.homography = homography;
  /* the patch, as fractions of the room's own rectangle on screen */
  var QUAD = [[0.0, 0.03], [1.02, -0.02], [0.86, 1.0], [0.1, 0.95]];
  function roomRect(cw, ch) {
    var cam = TR.cam, room = TR.room; if (!cam || !room) return [0, 0, 1, 1];
    var a = cam.toScreen(room.VX0, room.VY0), b = cam.toScreen(room.VX0 + room.VW, room.VY0 + room.VH + (cam.floorK > 0.5 ? room.EXT * 0.6 : 0));
    var x0 = Math.max(0, a.x), y0 = Math.max(0, a.y), x1 = Math.min(cw, b.x), y1 = Math.min(ch - (cam.uib || 0) * 0.35, b.y);
    return [x0 / cw, y0 / ch, Math.max(0.05, (x1 - x0) / cw), Math.max(0.05, (y1 - y0) / ch)];
  }

  /* ---------------- a shot: kind is what it was (a slam, the lights, the keys...), for the list. dur in seconds.
     nosig: show NO SIGNAL (the camera's off); nosigAfter: start on the picture and lose it that many seconds in */
  C.shot = function (kind, o) {
    o = o || {};
    build();
    var now = performance.now(), dur = (o.dur || 3) * 1000;
    var camOn = TR.room ? TR.room.cam.on !== false : true;
    var ns = o.nosig != null ? o.nosig : !camOn && !o.src;
    if (shot && !o.src && !shot.src) { shot.until = Math.max(shot.until, now + dur); if (o.nosigAfter != null) shot.nsAt = now + o.nosigAfter * 1000; C.log(kind, o); return; }
    /* the bullpen's own camera holds the screen: a moment back in the room just goes in the list */
    if (shot && shot.src && !o.src) { C.log(kind, o); return; }
    shot = { kind: kind, t0: now, until: o.forever ? Infinity : now + dur, ns: ns ? 1 : 0, nsAt: o.nosigAfter != null ? now + o.nosigAfter * 1000 : 0, src: o.src || null, label: o.label || 'INTERVIEW 2 · CAM 1', quad: o.quad || QUAD, bk: o.bk == null ? 0.32 : o.bk };
    labEl.innerHTML = shot.label.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    wrap.classList.add('on'); wrap.classList.toggle('nosig', !!ns); document.documentElement.classList.add('cc-on');
    sound(true);
    C.log(kind, o);
    /* stage 4ba: the paper's photo. the biggest moment of the night, grabbed off the camera half a second in */
    if (!ns && !o.src) { var pri = STILL[kind] || 3, k0 = kind; if (!C.still || pri >= C.still.pri) setTimeout(function () { try { if (!shot || shot.ns || !src || src.width < 40) return; C.still = { k: k0, pri: pri, url: src.toDataURL('image/jpeg', 0.72), t: Date.now() }; } catch (e) {} }, 520); }
  };
  var STILL = { recorder: 6, evidence: 5, flip: 10, quit: 9, psychflip: 9, coffee: 8, storm: 8, partners: 8, caught: 8, celeste: 7, keys: 7, walkout: 7, alarm: 7, psych: 6, polygraph: 6, needle: 5, lights: 4,
    /* stage 4c */ gun: 9, gungrab: 8, shot: 9, detshot: 11, breach: 11, hostage: 10, death: 12, vigilante: 10, lightsback: 6 };
  C.log = function (kind, o) { if (o && o.nolog) return; var S = TR.irx && TR.irx.S && TR.irx.S(); C.moments.push({ k: kind, t: Date.now(), turn: S ? S.turns.length : 0, cam: !(o && o.nosig) }); if (C.moments.length > 60) C.moments.shift(); if (S) { S.moments = C.moments.slice(-40); } };
  C.stop = function () { if (!shot) return; shot = null; if (wrap) wrap.classList.remove('on', 'nosig'); document.documentElement.classList.remove('cc-on'); sound(false); };
  C.active = function () { return !!shot; };
  C.kind = function () { return shot ? shot.kind : null; };
  /* the cut in and out: a click and the camera's own hum under it */
  function sound(on) {
    var Y = TR.syn, ac = Y && Y.ctx && Y.ctx(); if (!ac || !window.TR_AUDIO) return;
    var t = ac.currentTime, dst = window.TR_AUDIO.fx;
    Y.noise(dst, t, 0.04, 'highpass', 2600, 2600, 0.8, 0.07, 0.001);
    if (on && !hum) { var o = ac.createOscillator(), g = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 60; g.gain.value = 0.0001; g.gain.setTargetAtTime(0.012, t, 0.05); var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400; o.connect(lp); lp.connect(g); g.connect(dst); o.start(); hum = { o: o, g: g, lp: lp }; }
    else if (!on && hum) { var hh = hum; hum = null; hh.g.gain.setTargetAtTime(0.0001, t, 0.03); setTimeout(function () { try { hh.o.stop(); hh.o.disconnect(); hh.lp.disconnect(); hh.g.disconnect(); } catch (e) {} }, 300); }
  }

  /* ---------------- every frame, after the room is drawn: copy it small, bend it, grade it */
  function two(n) { return (n < 10 ? '0' : '') + n; }
  C.frame = function () {
    if (!shot) return;
    var now = performance.now();
    if (now > shot.until) { C.stop(); return; }
    if (shot.nsAt && now > shot.nsAt && !shot.ns) { shot.ns = 1; wrap.classList.add('nosig'); }
    var view = shot.src || document.getElementById('ir-view'), cw = window.innerWidth, ch = window.innerHeight;
    var d = new Date(); tsEl.textContent = two(d.getMonth() + 1) + '-' + two(d.getDate()) + '-' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds());
    /* the frame, small: CCTV never had the resolution anyway */
    var sw = 520, shh = Math.max(120, Math.round(sw * ch / cw));
    if (src.width !== sw || src.height !== shh) { src.width = sw; src.height = shh; }
    var rr = shot.src ? [0, 0, 1, 1] : roomRect(cw, ch);
    try { sctx.drawImage(view, 0, 0, view.width, view.height, 0, 0, sw, shh); } catch (e) { return; }
    var q = shot.quad.map(function (p) { return [rr[0] + p[0] * rr[2], rr[1] + p[1] * rr[3]]; });
    var glitch = now - shot.t0 < 140 ? 1 : now > shot.until - 90 ? 0.8 : 0;
    var dpr = Math.min(1.5, window.devicePixelRatio || 1), W2 = Math.round(cw * dpr * 0.75), H2 = Math.round(ch * dpr * 0.75);
    if (gl) {
      if (glc.width !== W2 || glc.height !== H2) { glc.width = W2; glc.height = H2; }
      gl.viewport(0, 0, W2, H2);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.uniformMatrix3fv(uni.Hm, false, new Float32Array(homography(q)));
      gl.uniform1f(uni.bk, shot.bk); gl.uniform1f(uni.time, (now - shot.t0) / 1000); gl.uniform1f(uni.aspect, cw / ch); gl.uniform1f(uni.nosig, shot.ns); gl.uniform1f(uni.glitch, glitch); gl.uniform2f(uni.res, W2 / 1.5, H2 / 1.5);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      /* stage 4c: the tape keeps a few frames a second of whatever the camera shows */
      if (TR.reel && TR.reel.tap && !shot.src && !shot.ns) TR.reel.tap(glc, shot, proj(q, cw, ch));
    } else {
      /* no WebGL: the patch drawn turned and stretched, greyed by the canvas filter, grain over it */
      if (fbc.width !== W2 || fbc.height !== H2) { fbc.width = W2; fbc.height = H2; }
      var x = fbc.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#050605'; x.fillRect(0, 0, W2, H2);
      if (shot.ns) { x.fillStyle = '#0a0f1e'; x.fillRect(0, 0, W2, H2); }
      else {
        var px0 = q[0][0] * sw, py0 = q[0][1] * shh, px1 = q[2][0] * sw, py1 = q[2][1] * shh;
        x.save(); x.translate(W2 / 2, H2 / 2); x.rotate(-0.035); x.scale(1.06, 1.06); x.translate(-W2 / 2, -H2 / 2);
        try { x.filter = 'grayscale(0.82) contrast(1.25) brightness(1.05)'; } catch (e) {}
        x.drawImage(src, px0, py0, Math.max(10, px1 - px0), Math.max(10, py1 - py0), 0, 0, W2, H2);
        x.restore(); try { x.filter = 'none'; } catch (e) {}
      }
      x.fillStyle = 'rgba(255,255,255,0.05)'; for (var i = 0; i < 260; i++) x.fillRect(Math.random() * W2, Math.random() * H2, 2, 1);
      x.fillStyle = 'rgba(0,0,0,0.18)'; for (var yy = 0; yy < H2; yy += 3) x.fillRect(0, yy, W2, 1);
      if (TR.reel && TR.reel.tap && !shot.src && !shot.ns) TR.reel.tap(fbc, shot, proj(q, cw, ch));
    }
  };
  /* stage 4c: where a point in the room ends up in the camera's picture (0 to 1 across and down), for the tape's red
     circles: the screen, back through the slant, back through the lens */
  function inv3(m) {
    var a = m[0], b = m[1], c = m[2], d = m[3], e = m[4], f = m[5], g = m[6], h = m[7], i = m[8];
    var A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g, det = a * A + b * B + c * C; if (Math.abs(det) < 1e-12) return null;
    return [A / det, -(b * i - c * h) / det, (b * f - c * e) / det, B / det, (a * i - c * g) / det, -(a * f - c * d) / det, C / det, -(a * h - b * g) / det, (a * e - b * d) / det];
  }
  function proj(q, cw, ch) {
    var M = inv3([].concat.apply([], (function (hm) { return [[hm[0], hm[3], hm[6]], [hm[1], hm[4], hm[7]], [hm[2], hm[5], hm[8]]]; })(homography(q)))), bk = shot ? shot.bk : 0.32, asp = cw / ch;
    return function (wx, wy) {
      if (!M || !TR.cam) return null;
      var sp = TR.cam.toScreen(wx, wy), fx = sp.x / cw, fy = sp.y / ch;
      var X = M[0] * fx + M[1] * fy + M[2], Y = M[3] * fx + M[4] * fy + M[5], Z = M[6] * fx + M[7] * fy + M[8]; if (!Z) return null;
      var dx = X / Z, dy = Y / Z, vx = dx, vy = dy;
      for (var k = 0; k < 4; k++) { var cx = (vx - 0.5) * asp, cy = vy - 0.5, r2 = cx * cx + cy * cy, s = 1 + bk * r2 + bk * 0.7 * r2 * r2; vx = 0.5 + (dx - 0.5) / s; vy = 0.5 + (dy - 0.5) / s; }
      return { x: vx, y: vy };
    };
  }
  C.proj = proj;
  /* the room's own camera, on or off (it goes with the recorder and the power): for what it saw */
  C.seeing = function () { var room = TR.room; return !!(room && room.cam.on !== false && room.power !== false); };
})();
