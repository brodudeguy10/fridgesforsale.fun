/* ============================================================
   TORTURE ROOM: the sounds from outside, and the police.
   everything the raid needs that the room didn't have: a voice
   that shouts in syllables (no words, the words go on screen), a
   dog through the wall, a radio, a siren a long way off and then
   close, a car going past, the ring a flashbang leaves in your ears
   and the way everything goes dull for a few seconds after. all
   made here from oscillators and noise, through a few places a
   sound can come from: this room, the other side of the concrete,
   the other side of the steel door, a radio's little speaker, a
   bullhorn in the street.
============================================================ */
(function () {
  'use strict';
  var R = window.TR_ROOM;
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var Y = TR.syn = {};
  var nb = null, nbCtx = null, buses = {}, curves = {}, muff = null;
  function au() { return window.TR_AUDIO || null; }
  Y.ctx = function () { var a = au(); return a && a.ctx && a.ctx.state !== 'closed' ? a.ctx : null; };
  Y.ok = function () { return !!Y.ctx(); };
  Y.now = function () { var c = Y.ctx(); return c ? c.currentTime : 0; };
  function noiseBuf(ac) {
    if (nb && nbCtx === ac) return nb;
    var n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    nb = b; nbCtx = ac; return b;
  }
  function curve(k) {
    var key = Math.round(k * 10); if (curves[key]) return curves[key];
    var n = 1025, c = new Float32Array(n);
    for (var i = 0; i < n; i++) { var x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(x * k) / Math.tanh(k); }
    curves[key] = c; return c;
  }
  Y.curve = curve;
  /* the ring and the heartbeat go round the muffle, so they follow the master volume themselves */
  function mv() { return TR.vol && TR.vol.master != null ? TR.vol.master : 1; }
  function later(ms, nodes) { setTimeout(function () { for (var i = 0; i < nodes.length; i++) { try { nodes[i].disconnect(); } catch (e) {} } }, ms); }
  Y.later = later;

  /* ---------------- where a sound comes from */
  Y.bus = function (name) {
    var a = au(), ac = Y.ctx(); if (!a || !ac) return null;
    if (buses[name] && buses[name].ac === ac) return buses[name].input;
    var input = ac.createGain(), last = input;
    var add = function (n) { last.connect(n); last = n; return n; };
    if (name === 'wall') {
      /* outside, through a metre of concrete: only the low end gets in */
      var lp = add(ac.createBiquadFilter()); lp.type = 'lowpass'; lp.frequency.value = 620; lp.Q.value = 0.4;
      var lp2 = add(ac.createBiquadFilter()); lp2.type = 'lowpass'; lp2.frequency.value = 1400; lp2.Q.value = 0.3;
    } else if (name === 'door') {
      /* outside, through the steel door and the gap under it */
      var dl = add(ac.createBiquadFilter()); dl.type = 'lowpass'; dl.frequency.value = 1700; dl.Q.value = 0.5;
    } else if (name === 'radio') {
      /* a small speaker on somebody's shoulder: no bottom, no top, broken up */
      var rh = add(ac.createBiquadFilter()); rh.type = 'highpass'; rh.frequency.value = 420;
      var rl = add(ac.createBiquadFilter()); rl.type = 'lowpass'; rl.frequency.value = 2900;
      var rs = add(ac.createWaveShaper()); rs.curve = curve(4);
      var rg = add(ac.createGain()); rg.gain.value = 0.55;
    } else if (name === 'horn') {
      /* a bullhorn in the street, heard through the door: the horn's honk, then the door's muffle */
      var hh = add(ac.createBiquadFilter()); hh.type = 'highpass'; hh.frequency.value = 520;
      var hp = add(ac.createBiquadFilter()); hp.type = 'peaking'; hp.frequency.value = 1500; hp.Q.value = 1.4; hp.gain.value = 9;
      var hs = add(ac.createWaveShaper()); hs.curve = curve(6);
      var hl = add(ac.createBiquadFilter()); hl.type = 'lowpass'; hl.frequency.value = 1900;
      var hg = add(ac.createGain()); hg.gain.value = 0.6;
    }
    last.connect(a.fx);
    buses[name] = { ac: ac, input: input };
    return input;
  };
  /* a sound at a place in the room, left to right */
  Y.at = function (dest, x) {
    var ac = Y.ctx(); if (!ac || !dest) return dest;
    if (!ac.createStereoPanner) return dest;
    var p = ac.createStereoPanner(); p.pan.value = clamp(((x == null ? R.W / 2 : x) / R.W - 0.5) * 1.5, -0.9, 0.9); p.connect(dest);
    later(9000, [p]);
    return p;
  };
  Y.room = function (x) { var a = au(); return a ? Y.at(a.fx, x) : null; };

  /* ---------------- the pieces */
  Y.noise = function (dest, t, dur, type, f0, f1, q, g0, attack) {
    var ac = Y.ctx(); if (!ac || !dest) return;
    var s = ac.createBufferSource(); s.buffer = noiseBuf(ac); s.loop = true;
    var f = ac.createBiquadFilter(); f.type = type || 'bandpass'; f.Q.value = q == null ? 1 : q;
    f.frequency.setValueAtTime(Math.max(20, f0), t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1 || f0), t + dur);
    var g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, g0), t + (attack || 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest);
    s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
    later((t - ac.currentTime + dur) * 1000 + 300, [s, f, g]);
  };
  Y.tone = function (dest, t, dur, type, f0, f1, g0, attack) {
    var ac = Y.ctx(); if (!ac || !dest) return;
    var o = ac.createOscillator(); o.type = type || 'sine';
    o.frequency.setValueAtTime(Math.max(10, f0), t); o.frequency.exponentialRampToValueAtTime(Math.max(10, f1 || f0), t + dur);
    var g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, g0), t + (attack || 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
    later((t - ac.currentTime + dur) * 1000 + 300, [o, g]);
  };

  /* ---------------- a voice: the words go on screen, the sound is their syllables in a man's (or a woman's) voice.
     a sawtooth for the throat, two band-passes for the mouth, moved to a different vowel every syllable; a hiss for
     the consonants; shouting pushes it up, harder, into a clipper */
  var VOW = [[730, 1090], [270, 2290], [300, 870], [530, 1840], [640, 1190], [570, 840], [440, 1020], [490, 1350], [390, 1990], [660, 1720]];
  Y.babble = function (dest, text, o) {
    o = o || {}; var ac = Y.ctx(); if (!ac || !dest) return 0;
    var t0 = ac.currentTime + (o.delay || 0.02), pitch = o.pitch || 118, shout = o.shout ? 1 : 0, g0 = o.gain == null ? 0.28 : o.gain;
    var words = String(text).toLowerCase().replace(/[^a-z0-9' .,!?-]/g, ' ').split(/\s+/).filter(Boolean);
    if (!words.length) return 0;
    var osc = ac.createOscillator(); osc.type = 'sawtooth';
    var vib = ac.createOscillator(); vib.frequency.value = 5.2; var vg = ac.createGain(); vg.gain.value = pitch * 0.012; vib.connect(vg); vg.connect(osc.frequency);
    var f1 = ac.createBiquadFilter(); f1.type = 'bandpass'; f1.Q.value = 5.5;
    var f2 = ac.createBiquadFilter(); f2.type = 'bandpass'; f2.Q.value = 8;
    var f3 = ac.createBiquadFilter(); f3.type = 'bandpass'; f3.Q.value = 7; f3.frequency.value = 2600;
    var g1 = ac.createGain(); g1.gain.value = 1; var g2 = ac.createGain(); g2.gain.value = 0.55; var g3 = ac.createGain(); g3.gain.value = 0.18 + shout * 0.2;
    var env = ac.createGain(); env.gain.value = 0.0001;
    osc.connect(f1); osc.connect(f2); osc.connect(f3); f1.connect(g1); f2.connect(g2); f3.connect(g3);
    var mix = ac.createGain(); mix.gain.value = 1; g1.connect(mix); g2.connect(mix); g3.connect(mix);
    var nodes = [osc, vib, vg, f1, f2, f3, g1, g2, g3, env, mix];
    if (shout) { var sh = ac.createWaveShaper(); sh.curve = curve(2.2 + shout * 1.6); mix.connect(sh); sh.connect(env); nodes.push(sh); } else mix.connect(env);
    env.connect(dest);
    /* stage 4c: slow (the tape's narrator: the same beeps, a long way down and slowed) */
    var t = t0, up = 1 + shout * 0.28, slow = o.slow || 1;
    for (var w = 0; w < words.length; w++) {
      var word = words[w], n = clamp((word.match(/[aeiouy]+/g) || ['x']).length, 1, 4);
      for (var s = 0; s < n; s++) {
        var d = ((shout ? 0.135 : 0.1) + Math.random() * 0.06) * slow, v = VOW[(Math.random() * VOW.length) | 0];
        var p = pitch * up * (1 + (Math.random() - 0.5) * 0.16) * (s === 0 && shout ? 1.08 : 1);
        osc.frequency.setValueAtTime(p, t); osc.frequency.linearRampToValueAtTime(p * (s === n - 1 ? 0.88 : 1.02), t + d);
        f1.frequency.setValueAtTime(v[0] * (1 + shout * 0.18), t); f2.frequency.setValueAtTime(v[1] * (1 + shout * 0.1), t);
        env.gain.setValueAtTime(0.0001, t); env.gain.linearRampToValueAtTime(g0, t + 0.018); env.gain.setValueAtTime(g0, t + d - 0.025); env.gain.linearRampToValueAtTime(0.0001, t + d);
        if (Math.random() < 0.65) Y.noise(dest, t, 0.035, 'highpass', 2600, 3800, 0.8, g0 * (0.35 + shout * 0.25));
        t += d + 0.012;
      }
      t += (/[.!?]$/.test(word) ? 0.24 : /,$/.test(word) ? 0.13 : 0.045) * slow;
    }
    osc.start(t0); vib.start(t0); osc.stop(t + 0.05); vib.stop(t + 0.05);
    later((t - ac.currentTime) * 1000 + 400, nodes);
    return t - t0;
  };

  /* ---------------- a dog, a few houses down: three or four barks, through the wall */
  Y.dog = function (k) {
    var ac = Y.ctx(), b = Y.bus('wall'); if (!ac || !b) return;
    var t = ac.currentTime + 0.05, n = 2 + ((Math.random() * 3) | 0), big = Math.random() < 0.5;
    for (var i = 0; i < n; i++) {
      var ti = t + i * rnd(0.22, 0.34), f0 = big ? rnd(330, 400) : rnd(520, 640);
      Y.tone(b, ti, 0.13, 'sawtooth', f0, f0 * 0.62, 0.22 * k, 0.008);
      Y.noise(b, ti, 0.11, 'bandpass', 900, 520, 1.4, 0.45 * k, 0.005);
    }
  };
  /* ---------------- somebody's radio: a squelch, a voice, a squelch */
  Y.radio = function (text, o) {
    o = o || {}; var ac = Y.ctx(), rb = Y.bus('radio'); if (!ac || !rb) return 0;
    var dest = rb;
    if (o.through) { var w = Y.bus(o.through); var tap = ac.createGain(); tap.gain.value = 1; dest = tap; tap.connect(w); later(12000, [tap]); }
    var t = ac.currentTime + 0.02;
    Y.noise(dest, t, 0.09, 'highpass', 1200, 1800, 0.7, 0.3 * (o.gain || 1));
    var d = Y.babble(dest, text, { pitch: o.pitch || rnd(105, 150), gain: 0.32 * (o.gain || 1), delay: 0.11 });
    Y.noise(dest, t + 0.11 + d + 0.02, 0.16, 'highpass', 1400, 1100, 0.7, 0.32 * (o.gain || 1));
    return d + 0.3;
  };

  /* ---------------- the siren: one car, its wail, and how far away it is (0 at the door, 1 a long way off) */
  var siren = null;
  Y.siren = {
    on: function (dist) {
      var ac = Y.ctx(), a = au(); if (!ac || !a) return;
      if (!siren || siren.ac !== ac) {
        var o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 940;
        var lfo = ac.createOscillator(); lfo.type = 'sine'; lfo.frequency.value = 0.23;
        var lg = ac.createGain(); lg.gain.value = 360; lfo.connect(lg); lg.connect(o.frequency);
        var yel = ac.createOscillator(); yel.type = 'square'; yel.frequency.value = 7; var yg = ac.createGain(); yg.gain.value = 0; yel.connect(yg); yg.connect(o.frequency);
        var bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.9;
        var sh = ac.createWaveShaper(); sh.curve = curve(3);
        var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
        var g = ac.createGain(); g.gain.value = 0;
        o.connect(bp); bp.connect(sh); sh.connect(lp); lp.connect(g); g.connect(a.fx);
        o.start(); lfo.start(); yel.start();
        siren = { ac: ac, o: o, lfo: lfo, yel: yel, yg: yg, lg: lg, lp: lp, g: g, dist: 1, on: true };
      }
      siren.on = true; this.dist(dist == null ? 1 : dist);
    },
    /* far: quiet and dull; near: loud and bright, and the yelp comes in for the last bit */
    dist: function (d) {
      if (!siren) return; var ac = siren.ac, t = ac.currentTime; d = clamp(d, 0, 1); siren.dist = d;
      siren.g.gain.setTargetAtTime(siren.on ? 0.012 + (1 - d) * (1 - d) * 0.09 : 0, t, 0.8);
      siren.lp.frequency.setTargetAtTime(380 + (1 - d) * (1 - d) * 1800, t, 0.8);
      siren.yg.gain.setTargetAtTime(d < 0.18 ? 140 : 0, t, 0.3);
      siren.lg.gain.setTargetAtTime(d < 0.18 ? 60 : 360, t, 0.3);
    },
    off: function (fade) { if (!siren) return; siren.on = false; var t = siren.ac.currentTime; siren.g.gain.cancelScheduledValues(t); siren.g.gain.setTargetAtTime(0, t, fade == null ? 0.6 : fade); },
    /* cut short, the way they kill it when they pull up */
    cut: function () { if (!siren) return; siren.on = false; var t = siren.ac.currentTime; siren.o.frequency.cancelScheduledValues(t); siren.g.gain.cancelScheduledValues(t); siren.g.gain.setValueAtTime(siren.g.gain.value, t); siren.g.gain.linearRampToValueAtTime(0, t + 0.35); },
    playing: function () { return !!(siren && siren.on); }
  };
  /* one whoop: the short yelp a patrol car gives instead of the whole siren */
  Y.whoop = function (k) {
    var ac = Y.ctx(), b = Y.bus('door'); if (!ac || !b) return;
    var t = ac.currentTime + 0.02;
    var o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(1500, t + 0.32); o.frequency.exponentialRampToValueAtTime(700, t + 0.55);
    var g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09 * (k || 1), t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    var sh = ac.createWaveShaper(); sh.curve = curve(3);
    o.connect(sh); sh.connect(g); g.connect(b); o.start(t); o.stop(t + 0.7); later(1500, [o, g, sh]);
  };
  /* ---------------- a car going slowly past outside: tyres, an engine, left to right over a few seconds */
  Y.car = function (dur, idle) {
    var ac = Y.ctx(), b = Y.bus('wall'); if (!ac || !b) return null;
    var t = ac.currentTime, o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 34;
    var o2 = ac.createOscillator(); o2.type = 'square'; o2.frequency.value = 51;
    var s = ac.createBufferSource(); s.buffer = noiseBuf(ac); s.loop = true;
    var nf = ac.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 260;
    var g = ac.createGain(); g.gain.value = 0.0001;
    var og = ac.createGain(); og.gain.value = 0.5;
    o.connect(og); o2.connect(og); og.connect(g); s.connect(nf); nf.connect(g);
    var p = ac.createStereoPanner ? ac.createStereoPanner() : null;
    if (p) { g.connect(p); p.connect(b); p.pan.setValueAtTime(idle ? 0.35 : -0.9, t); if (!idle) p.pan.linearRampToValueAtTime(0.9, t + dur); } else g.connect(b);
    if (idle) { g.gain.setTargetAtTime(0.16, t, 1.2); }
    else { g.gain.exponentialRampToValueAtTime(0.18, t + dur * 0.45); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); }
    o.start(t); o2.start(t); s.start(t);
    var stop = function (fade) { var n = ac.currentTime; g.gain.cancelScheduledValues(n); g.gain.setTargetAtTime(0.0001, n, fade || 0.8); setTimeout(function () { try { o.stop(); o2.stop(); s.stop(); } catch (e) {} later(100, [o, o2, s, nf, g, og, p].filter(Boolean)); }, (fade || 0.8) * 5000); };
    if (!idle) setTimeout(function () { stop(0.2); }, dur * 1000 + 200);
    return { stop: stop };
  };
  /* car doors, outside */
  Y.slam = function (n) {
    var ac = Y.ctx(), b = Y.bus('wall'); if (!ac || !b) return;
    var t = ac.currentTime + 0.1;
    for (var i = 0; i < n; i++) { var ti = t + i * rnd(0.25, 0.7); Y.noise(b, ti, 0.12, 'lowpass', 500, 160, 0.7, 0.55, 0.002); Y.tone(b, ti, 0.18, 'sine', 90, 60, 0.25, 0.002); }
  };
  /* boots on concrete outside the door, closing in */
  Y.boots = function (n, dur) {
    var ac = Y.ctx(), b = Y.bus('door'); if (!ac || !b) return;
    var t = ac.currentTime + 0.05;
    for (var i = 0; i < n; i++) { var ti = t + i * (dur / n) + rnd(-0.03, 0.03), k = 0.2 + 0.5 * (i / n); Y.noise(b, ti, 0.06, 'bandpass', 700, 300, 1, 0.35 * k, 0.002); Y.tone(b, ti, 0.08, 'sine', 110, 80, 0.12 * k, 0.002); }
  };

  /* ---------------- a flashbang: the ring in your ears, and everything else gone dull for a while */
  Y.ready = function () {
    var a = au(), ac = Y.ctx(); if (!a || !ac || muff) return;
    try {
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 20000; lp.Q.value = 0.3;
      a.master.disconnect(); a.master.connect(lp); lp.connect(a.comp);
      muff = { lp: lp, ac: ac };
    } catch (e) {}
  };
  Y.muffle = function (secs, low) {
    Y.ready(); if (!muff) return;
    var t = muff.ac.currentTime, f = muff.lp.frequency;
    f.cancelScheduledValues(t); f.setValueAtTime(low || 260, t); f.setValueAtTime(low || 260, t + secs * 0.35); f.exponentialRampToValueAtTime(20000, t + secs);
  };
  Y.unmuffle = function () { if (!muff) return; var t = muff.ac.currentTime, f = muff.lp.frequency; f.cancelScheduledValues(t); f.setValueAtTime(20000, t); };
  Y.ring = function (secs, k) {
    var ac = Y.ctx(), a = au(); if (!ac || !a) return;
    var t = ac.currentTime, o = ac.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(rnd(3100, 3500), t); o.frequency.linearRampToValueAtTime(rnd(2900, 3200), t + secs);
    var g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.09 * (k || 1) * mv()), t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + secs);
    o.connect(g); g.connect(a.comp); o.start(t); o.stop(t + secs + 0.1); later(secs * 1000 + 400, [o, g]);
  };
  /* a heartbeat, for when you're hurt: two thumps */
  Y.heart = function (k) {
    var ac = Y.ctx(), a = au(); if (!ac || !a) return;
    var t = ac.currentTime + 0.01;
    Y.tone(a.comp, t, 0.16, 'sine', 62, 40, 0.3 * k * mv(), 0.006); Y.tone(a.comp, t + 0.21, 0.14, 'sine', 55, 38, 0.22 * k * mv(), 0.006);
  };
  /* a crack overhead that isn't the room's: a round going past your ear */
  Y.whizz = function (x) {
    var ac = Y.ctx(), d = Y.room(x); if (!ac || !d) return;
    var t = ac.currentTime + 0.01; Y.noise(d, t, 0.09, 'bandpass', 4200, 1800, 2.5, 0.22, 0.003); Y.tone(d, t, 0.07, 'sine', 2400, 900, 0.05, 0.002);
  };
})();
