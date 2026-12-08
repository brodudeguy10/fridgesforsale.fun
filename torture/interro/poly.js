/* ============================================================
   INTERROGATION ROOM 2, stage 4b: the polygraph.

   the by-the-book one orders it, or you ask for one (which reads
   as confidence, and some nights that's all it does). a bored
   tech wheels it in: gum, headphones round her neck. a cuff on
   your arm, clips on your fingers, a band round your chest (over
   the taser darts, if they're still in you).

   it can't hear your voice. it reads your typing: how long before
   you start, the stops in the middle, the backspaces, the bursts,
   the two-word answer to a long question. the needles draw on a
   strip of paper down the side of the screen while you type.

   first the calibration ("Is your name John Doe?" "Are you a
   fridge?"), then their questions. type steady and it reads
   steady. bite your tongue during the calibration and every
   answer after looks calm next to it. coffee in the machine ends
   the test. so does the power.

   at the end: NO DECEPTION INDICATED, INCONCLUSIVE, or DECEPTION
   INDICATED, on the chart, and the chart goes in the file. they
   never see what you deleted. only that you did.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var PG = TR.poly = {};
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here'; }); }
  function now() { return performance.now(); }
  var CART = { x: 62, y: 300 };
  PG.CART = CART;
  var TAGCOL = '#9ad0a0';

  /* ---------------- the tech */
  PG.profile = function () {
    var p = {
      id: 'TECH', first: 'Darlene', last: 'Kopecky', civ: true, role: 'tech', female: true, age: 44, years: 16, rank: 'Polygraph examiner', noKeys: true,
      temper: 2, swear: 1, voice: 'flat, bored, chewing gum, has done this four thousand times', tactics: [], tell: { t: 'blows a bubble when she already knows the answer', vis: null }, backstory: [],
      skin: [26, 44, 64], pitch: 176, met: [], dispName: 'Darlene Kopecky', tagName: 'DARLENE (POLYGRAPH)'
    };
    p.look = {
      hair: { col: '#8a3a1c', gray: 0.1, style: 'curly' }, facial: null, glasses: null, shirt: '#6a7a5a', pants: '#2a2a30', jacket: null,
      rolled: true, holster: false, tie: null, watch: 'black', ring: false, badge: null, suspenders: false, vest: null, tattoo: null, headphones: true, lanyard: 'POLYGRAPH'
    };
    return p;
  };

  /* ---------------- do you want one */
  var WANT = /\b(polygraph|lie[\s-]?detector|lie test|poly)\b/i;
  var ASK = /\b(give me|get me|i('ll| will) take|i want|hook me up|let me take|test me|bring|i'?d pass|i('ll| will) pass|strap me|go ahead|do it|run (it|one)|i demand|why not|put me on)\b/i;
  PG.wants = function (t) {
    t = String(t || ''); if (!WANT.test(t)) return false;
    if (/\b(no|not|never|won'?t|refuse|don'?t|ain'?t)\b[^.!?]{0,24}\b(polygraph|lie|test|poly)/i.test(t)) return false;
    return ASK.test(t) || t.trim().split(/\s+/).length <= 6;
  };
  PG.available = function () {
    var s = S(); if (!s || s.done || room.power === false) return false;
    if (s.poly && (s.poly.on || s.poly.done || s.poly.pending)) return false;
    if (s.lawyer && s.lawyer.here || s.cel && (s.cel.on || s.cel.here) || s.psych && (s.psych.on || s.psych.here)) return false;
    var ds = dets(); return ds.length && !ds.every(function (q) { return q.p.fridge; });
  };
  /* you asked: they'll get one (after they've answered you). it reads as nerve either way */
  PG.ask = function (turn) {
    var s = S();
    if (!PG.available()) { turn.notes.push(s.poly && s.poly.done ? 'he asks for another polygraph. He already had one tonight' : 'he asks for a polygraph'); return false; }
    s.poly = { pending: 'asked', by: null, at: s.turns.length, asked: true };
    s.suspicion = clamp((s.suspicion || 50) - 4, 0, 100);
    turn.notes.push('HE ASKED FOR A POLYGRAPH. They are getting one: the tech is on her way (the test starts after this exchange). Say so');
    return true;
  };
  /* they ordered it (do "polygraph"): same thing, from their side */
  PG.order = function (d) {
    var s = S(); if (!PG.available()) return false;
    s.poly = { pending: 'ordered', by: d ? d.key : null, at: s.turns.length, swore: true };
    return true;
  };

  /* ---------------- the night's step: start it, finish it */
  PG.after = function (next) {
    var s = S(); if (!s || s.done || !s.poly) return next();
    var p = s.poly;
    if (s.force && s.force.polygraph && !p.pending && !p.on && !p.done) { /* handled by the force path below */ }
    if (p.pending && !p.on) return start(next);
    if (p.on && p.phase === 'test' && p.test.length >= 3 && !p.finishing) return finish(next);
    next();
  };
  /* the console: the book cop (or whoever) orders one after his second answer */
  PG.forceCheck = function () {
    var s = S(); if (!s || !s.force || !s.force.polygraph || s.poly || s.turns.length < 2) return;
    var d = dets().filter(function (q) { return q.p.role === 'book'; })[0] || dets()[0];
    s.force.polygraph = false; PG.order(d);
    if (d) X().bark(d, 'That\'s it. Get the polygraph in here.', { delay: 200 });
  };
  function start(next) {
    var s = S(), x = X(), p = s.poly;
    p.on = true; p.pending = null; p.phase = 'strap'; p.calib = []; p.test = []; p.chart = []; p.q = 0;
    x.setBusy(true, 'they\'re getting the machine...');
    x.note('they wheel in the polygraph');
    var d = D.enter(PG.profile(), 'T');
    if (d) { d.home = d.post = 108; D.mood(d, 'tired'); }
    PG.cartK = 0; PG.cartT = now();
    if (TR.cctv) setTimeout(function () { TR.cctv.shot('polygraph', { dur: 2.6 }); }, 1800);
    setTimeout(function () {
      if (!S() || S().done) return;
      var e = s.case, darts = (e.injuries || []).some(function (h) { return /taser|dart/i.test((h.what || '') + ' ' + (h.where || '') + ' ' + (h.by || '')); }) || (e.tased || e.taser);
      var lines = ['Arm.', 'Fingers. These two.', darts ? 'Chest. ...Over the darts? Okay. Over the darts.' : 'Chest. Breathe normal. Or don\'t, I don\'t care.'];
      var t = 0;
      lines.forEach(function (l, i) {
        (function (at, txt, k) { setTimeout(function () { if (!S() || S().done) return; x.bark(d, txt, {}); strapSound(k); }, at); })(t, l, i);
        t += Math.max(900, l.length * 60) + 700;
      });
      setTimeout(function () {
        if (!S() || S().done) return;
        PG.show(true);
        p.phase = 'calib'; p.q = 0;
        x.notes.push('the polygraph is hooked up: a cuff on his arm, clips on his fingers, a band round his chest. It reads his typing. Calibration first');
        askCalib(next);
      }, t + 400);
    }, 2600);
  }
  function strapSound(k) {
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(T.cx - 60), t = ac.currentTime + 0.02;
    if (k === 0) { Y.noise(o, t, 0.35, 'bandpass', 2400, 1800, 0.9, 0.12, 0.01); Y.noise(o, t + 0.5, 0.25, 'lowpass', 400, 200, 0.6, 0.15, 0.04); }
    else if (k === 1) { for (var i = 0; i < 2; i++) Y.noise(o, t + i * 0.3, 0.03, 'highpass', 2600, 2600, 0.8, 0.2, 0.001); }
    else { Y.noise(o, t, 0.5, 'bandpass', 1800, 1200, 0.9, 0.1, 0.02); }
  }
  /* the control questions, from the tech, in the voice of somebody reading off a laminated card */
  var CALIB = [['Is your name John Doe?', 'Answer yes or no. Is your name John Doe?'], ['Are you a fridge?', 'Are you a refrigerator?'], ['Are you sitting down right now?', 'Is the light on in this room?']];
  function askCalib(next) {
    var s = S(), x = X(), p = s.poly, d = D.get('T');
    var q = p.q < 2 ? CALIB[p.q] : CALIB[2], line = pick(q);
    p.curQ = line;
    if (d) x.bark(d, line, {});
    PG.bite(true);
    /* the clock on your answer starts when she stops talking */
    setTimeout(function () { if (!S() || S().done) return; PG.ready(); next ? next() : X().setBusy(false); }, Math.max(900, line.length * 60) + 300);
  }
  /* your answer to a calibration question: measured, never sent to them */
  PG.calibAnswer = function (t) {
    var s = S(), x = X(), p = s.poly, m = PG.measure(t);
    m.bite = !!PG.bit; PG.bit = false;
    p.calib.push(m); p.q++;
    x.setBusy(true, '');
    var d = D.get('T');
    if (p.q < 2) { setTimeout(function () { askCalib(function () { X().setBusy(false); if (TR.iui) TR.iui.focus(); }); }, 900); return; }
    PG.bite(false);
    p.phase = 'test';
    var dur = d ? x.bark(d, pick(['Okay. Baseline\'s good. Go ahead, detectives.', 'That\'s the baseline. He\'s all yours.']), { delay: 600 }) : 0;
    x.notes.push('the polygraph is calibrated. The test is running now: three questions from the detectives, his answers on the chart');
    setTimeout(function () { if (!S() || S().done) return; var t2 = { you: null, notes: ['the polygraph tech says go ahead: ask him your first question while the needles run'], poly: 'begin' }; s.turns.push(t2); X().ask(); }, 600 + dur * 1000 + 300);
  };
  /* your answer during the test: measured, and what the needles did goes to them with it */
  PG.testAnswer = function (turn, t) {
    var s = S(), p = s.poly, m = PG.measure(t);
    p.test.push(m);
    var r = reading(m);
    turn.notes.push('POLYGRAPH (answer ' + p.test.length + ' of 3): ' + r + (m.del >= 8 ? '. They saw him delete ' + m.del + ' characters before he sent it (they can\'t see what)' : ''));
    if (m.score > base() + 2.4 && TR.cctv) TR.cctv.shot('needle', { dur: 1.8 });
  };
  function reading(m) {
    var b = base(), d = m.score - b, bits = [];
    if (m.lat > 6) bits.push('he took ' + Math.round(m.lat) + ' seconds to start typing');
    if (m.pauses) bits.push('he stopped ' + m.pauses + ' time' + (m.pauses > 1 ? 's' : '') + ' mid-answer');
    if (m.del >= 4) bits.push('he deleted and retyped');
    if (m.short) bits.push('a two-word answer to a long question');
    return (d > 2.2 ? 'the needles jumped' : d > 0.8 ? 'the needles twitched' : 'the needles barely moved') + (bits.length ? ' (' + bits.join(', ') + ')' : '');
  }
  function base() { var s = S(), p = s.poly; if (!p.calib.length) return 2; var t = 0; p.calib.forEach(function (c) { t += c.score + (c.bite ? 3 : 0); }); return t / p.calib.length; }
  function finish(next) {
    var s = S(), x = X(), p = s.poly, d = D.get('T');
    p.finishing = true;
    var res = PG.result();
    p.result = res; p.done = true;
    x.setBusy(true, '');
    if (d) { d.held = 'chart'; D.setPose(d, 'file'); }
    tear();
    var LINE = { ndi: ['...No deception indicated.', '...He\'s telling the truth. No deception indicated.'], inc: ['...Inconclusive.', '...It\'s inconclusive. Could go either way.'], di: ['...Deception indicated.', '...Deception indicated. Big time.'], conf: ['...No deception indicated. He\'s telling the truth. About doing it.'] };
    var t = d ? x.bark(d, pick(LINE[res] || LINE.inc), { delay: 900 }) * 1000 + 900 : 600;
    x.mark('POLYGRAPH RESULT: ' + PG.label(res), '');
    if (res === 'ndi') {
      s.suspicion = clamp((s.suspicion || 50) - 20, 0, 100);
      if (p.by && TR.people) TR.people.drain(p.by, 35, 'the polygraph cleared him');
      else if (TR.people) dets().forEach(function (q) { if (q.p.role === 'book') TR.people.drain(q.key, 20, 'the polygraph cleared him'); });
      x.notes.push('THE POLYGRAPH SAYS NO DECEPTION INDICATED. It cleared him' + (p.by ? ', after ' + D.name(S().keys[p.by]) + ' swore it would nail him' : ''));
    } else if (res === 'di') { s.suspicion = clamp((s.suspicion || 50) + 15, 0, 100); x.notes.push('THE POLYGRAPH SAYS DECEPTION INDICATED'); }
    else if (res === 'conf') x.notes.push('THE POLYGRAPH SAYS HE WAS TELLING THE TRUTH WHEN HE CONFESSED');
    else x.notes.push('the polygraph came back INCONCLUSIVE');
    setTimeout(function () { if (!S() || S().done) return; unhook(next); }, t);
  }
  /* the chart coming off the roll: a long rip, and the tech folds it */
  function tear() {
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(CART.x), t = ac.currentTime + 0.05;
    Y.noise(o, t, 0.42, 'highpass', 2600, 1300, 0.9, 0.13, 0.02); Y.noise(o, t + 0.5, 0.12, 'bandpass', 1200, 700, 1.1, 0.08, 0.01);
  }
  PG.label = function (r) { return { ndi: 'NO DECEPTION INDICATED', inc: 'INCONCLUSIVE', di: 'DECEPTION INDICATED', conf: 'NO DECEPTION INDICATED', void: 'NO RESULT' }[r] || 'NO RESULT'; };
  PG.result = function () {
    var s = S(), p = s.poly; if (!p || !p.test.length) return 'void';
    if ((s.confessions || []).some(function (c) { return c.turn >= p.at; })) return 'conf';
    var b = base(), t = 0; p.test.forEach(function (m) { t += m.score; }); var dlt = t / p.test.length - b;
    p.delta = +dlt.toFixed(2);
    return dlt < 0.8 ? 'ndi' : dlt > 2.2 ? 'di' : 'inc';
  };
  function unhook(next) {
    var s = S(), x = X(), d = D.get('T');
    PG.show(false); PG.bite(false);
    strapSound(0);
    if (d) { var t = x.bark(d, pick(['Okay. You\'re free. ...Of the machine.', 'Unhooking you. Don\'t get up.']), { delay: 200 }); setTimeout(function () { if (d.g && !d.g.cleared) { D.leave(d); } PG.cartOut = now(); }, t * 1000 + 600); }
    else PG.cartOut = now();
    s.poly.on = false;
    setTimeout(function () { X().save(); next && next(); }, 1800);
  }
  /* something ended it early: the coffee, the power. no result, and the tech has opinions */
  var VOID = { coffee: 'COFFEE IN THE MACHINE', power: 'THE POWER WENT', counsel: 'COUNSEL STOPPED THE TEST', left: 'THE TEST WAS ABANDONED' };
  PG.voidWhy = function (w) { return { coffee: 'coffee in the machine', power: 'power failure', counsel: 'stopped by counsel', left: 'abandoned' }[w] || 'no result'; };
  PG.void = function (why) {
    var s = S(); if (!s || !s.poly || !s.poly.on) return;
    var x = X(), p = s.poly, d = D.get('T');
    p.result = 'void'; p.voided = why; p.done = true; p.on = false; p.phase = 'done';
    PG.show(false); PG.bite(false);
    x.mark('POLYGRAPH: NO RESULT (' + (VOID[why] || 'NO RESULT') + ')', '');
    x.notes.push(why === 'coffee' ? 'HE POURED HIS COFFEE INTO THE POLYGRAPH. It sparked and died: no result. The tech is furious' : why === 'counsel' ? 'the polygraph was stopped when he asked for a lawyer: no result' : 'the power cut killed the polygraph mid-test: no result');
    if (d) {
      var t = x.bark(d, why === 'coffee' ? pick(['...Did he just... that\'s a forty-thousand-dollar machine.', 'Oh, come ON. That was the good one.']) : why === 'counsel' ? pick(['Lawyer? Great. I\'m unhooking him. Nobody touch the machine.', 'Lawyer. Okay. That\'s me done, then.']) : pick(['Well. That\'s that. Chart\'s garbage.', 'Power\'s out, chart\'s garbage. I\'m going home.']), { delay: 400, mood: 'annoyed' });
      setTimeout(function () { if (d.g && !d.g.cleared) D.leave(d); PG.cartOut = now(); }, t * 1000 + 900);
    }
    x.save();
  };
  PG.on = function () { var s = S(); return !!(s && s.poly && s.poly.on && s.poly.phase !== 'strap'); };
  PG.phase = function () { var s = S(); return s && s.poly && s.poly.on ? s.poly.phase : null; };
  /* the coffee: in reach of your cup when the cart's beside you */
  PG.coffee = function (cup) {
    var s = S(), x = X(); if (!PG.on()) return;
    T.reachFor(T.cx - 120, T.yN - 30, 0.6);
    cup.empty = true; cup.spilt = true;
    PG.sparkT = now();
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(CART.x), t = ac.currentTime + 0.1; Y.noise(o, t, 0.4, 'highpass', 3000, 1500, 0.8, 0.25, 0.01); for (var i = 0; i < 5; i++) Y.noise(o, t + 0.1 + i * rnd(0.05, 0.15), 0.03, 'highpass', 5000, 5000, 1, 0.3, 0.001); Y.tone(o, t + 0.2, 0.6, 'sawtooth', 120, 40, 0.06, 0.02); }
    room.flash(CART.x + 10, CART.y - 50, 0.5, '160,200,255', 140);
    var seen = TR.cctv && TR.cctv.seeing && TR.cctv.seeing();
    if (seen) x.charge('Criminal mischief (the polygraph)');
    if (TR.cctv && seen) TR.cctv.shot('coffee', { dur: 2.2 });
    PG.void('coffee');
  };

  /* ---------------- your typing, measured */
  var KEYS = { ready: 0, first: 0, times: [], del: 0, lastLen: 0, maxLen: 0 };
  PG.ready = function () { KEYS = { ready: now(), first: 0, times: [], del: 0, lastLen: 0, maxLen: 0 }; };
  function bindInput() {
    var inp = U && U.input; if (!inp || inp._poly) return; inp._poly = true;
    inp.addEventListener('keydown', function (e) {
      if (!PG.on()) return;
      var t = now(); if (!KEYS.first) KEYS.first = t;
      KEYS.times.push(t);
      if (e.key === 'Backspace' || e.key === 'Delete') { KEYS.del++; PG.stress(0.14); }
      else if (e.key && e.key.length === 1) PG.stress(0.012);
    });
    inp.addEventListener('input', function () {
      if (!PG.on()) return;
      var L = inp.value.length; if (L < KEYS.lastLen && !KEYS.times.length) KEYS.del += KEYS.lastLen - L;
      KEYS.lastLen = L; KEYS.maxLen = Math.max(KEYS.maxLen, L);
    });
  }
  PG.measure = function (text) {
    var s = S(), t = String(text || ''), tm = KEYS.times, w = t.trim().split(/\s+/).filter(Boolean).length;
    var lat = KEYS.first ? (KEYS.first - KEYS.ready) / 1000 : t ? 2 : 20, gaps = [], i;
    for (i = 1; i < tm.length; i++) gaps.push((tm[i] - tm[i - 1]) / 1000);
    var pauses = gaps.filter(function (g) { return g > 1.6; }).length, mean = 0, sd = 0;
    gaps.forEach(function (g) { mean += Math.min(g, 3); }); mean = gaps.length ? mean / gaps.length : 0;
    gaps.forEach(function (g) { sd += Math.pow(Math.min(g, 3) - mean, 2); }); sd = gaps.length ? Math.sqrt(sd / gaps.length) : 0;
    var cv = mean > 0 ? sd / mean : 0;
    var lastQ = lastQuestion(), short = w > 0 && w <= 2 && lastQ.length > 40 ? 1 : 0;
    var del = Math.max(KEYS.del, Math.max(0, KEYS.maxLen - t.length));
    var score = clamp(lat, 0, 25) * 0.3 + pauses * 0.8 + Math.min(del, 40) * 0.1 + (cv > 1.2 ? 1 : 0) + short * 1.2 + (t ? 0 : 3.5);
    var m = { lat: +lat.toFixed(1), pauses: pauses, del: del, cv: +cv.toFixed(2), short: short, words: w, score: +score.toFixed(2) };
    /* onto the chart: a few samples per answer, for the file */
    if (s && s.poly) { s.poly.chart.push([Math.round(clamp(score, 0, 9) * 10), Math.round(clamp(lat, 0, 20) * 5), Math.min(99, del)]); if (s.poly.chart.length > 12) s.poly.chart.shift(); }
    PG.ready();
    return m;
  };
  function lastQuestion() { var s = S(), l = s.log.slice().reverse().filter(function (e) { return e.kind === 'det'; })[0]; return l ? l.text : ''; }

  /* ---------------- the strip: three pens on a paper roll down the side of the screen */
  var strip = null, sc = null, sx = null, raf = 0, stressK = 0, paper = [], bitBtn = null;
  PG.stress = function (k) { stressK = clamp(stressK + k, 0, 1.4); };
  PG.bit = false;
  PG.bite = function (on) {
    if (!bitBtn) return;
    bitBtn.style.display = on ? '' : 'none';
  };
  function build() {
    if (strip) return;
    strip = document.createElement('div'); strip.id = 'ir-poly';
    strip.innerHTML = '<div class="pg-h">POLYGRAPH</div><canvas width="96" height="300"></canvas><div class="pg-k"><i style="--c:#2a3aa8">BREATH</i><i style="--c:#a82a2a">SKIN</i><i style="--c:#2a8a3a">PULSE</i></div><button type="button" class="pg-bite">BITE YOUR TONGUE</button>';
    (document.getElementById('ir-ui') || document.body).appendChild(strip);
    sc = strip.querySelector('canvas'); sx = sc.getContext('2d');
    bitBtn = strip.querySelector('.pg-bite');
    bitBtn.onclick = function (e) { e.preventDefault(); PG.bit = true; PG.stress(0.9); bitBtn.classList.add('on'); setTimeout(function () { bitBtn.classList.remove('on'); }, 600); var Y = TR.syn, ac = Y && Y.ctx(); if (ac) Y.noise(Y.room(T.cx), ac.currentTime, 0.04, 'lowpass', 500, 200, 0.7, 0.12, 0.001); if (TR.iui) TR.iui.focus(); };
    bindInput();
  }
  PG.show = function (on) {
    build();
    strip.classList.toggle('on', !!on);
    if (on && !raf) { paper = []; tickStrip(); }
    if (!on) { cancelAnimationFrame(raf); raf = 0; }
  };
  var ph = 0, lastT = 0;
  function tickStrip() {
    raf = requestAnimationFrame(tickStrip);
    var t = now(), h = lastT ? Math.min(0.1, (t - lastT) / 1000) : 0.016; lastT = t; ph += h;
    var s = S(); if (!s || !s.poly || !s.poly.on) return;
    var dead = room.power === false;
    if (dead && s.poly.on) { PG.void('power'); return; }
    /* idle in the box with something typed but not sent: a slow climb */
    var inp = U && U.input, typing = inp && inp.value.length > 0, idle = KEYS.times.length ? (t - KEYS.times[KEYS.times.length - 1]) / 1000 : 0;
    if (typing && idle > 1.6) PG.stress(h * 0.25);
    stressK = Math.max(0, stressK - h * 0.18);
    var k = stressK, W = sc.width, H = sc.height;
    /* the newest row of the three traces */
    var br = Math.sin(ph * (1.4 + k * 1.6)) * (9 + k * 10) + (Math.random() - 0.5) * k * 6;
    var gs = clamp(k * 26 + Math.sin(ph * 0.3) * 3, -6, 30);
    var pulseP = (ph * (1.1 + k * 1.5)) % 1, cd = pulseP < 0.08 ? -14 - k * 10 : pulseP < 0.14 ? 8 : (Math.random() - 0.5) * 1.5;
    paper.unshift([br, gs, cd]); if (paper.length > H) paper.length = H;
    sx.fillStyle = '#f4f0e2'; sx.fillRect(0, 0, W, H);
    sx.strokeStyle = 'rgba(200,80,80,0.18)'; sx.lineWidth = 1;
    for (var gx = 8; gx < W; gx += 12) { sx.beginPath(); sx.moveTo(gx, 0); sx.lineTo(gx, H); sx.stroke(); }
    var off = Math.floor(ph * 60) % 12; for (var gy = H - off; gy > 0; gy -= 12) { sx.beginPath(); sx.moveTo(0, gy); sx.lineTo(W, gy); sx.stroke(); }
    [[18, '#2a3aa8', 0], [48, '#a82a2a', 1], [78, '#2a8a3a', 2]].forEach(function (tr) {
      sx.strokeStyle = tr[1]; sx.lineWidth = 1.2; sx.beginPath();
      for (var i = 0; i < paper.length; i++) { var y = H - 6 - i, x = tr[0] + paper[i][tr[2]] * 0.5; if (i) sx.lineTo(x, y); else sx.moveTo(x, y); }
      sx.stroke();
      var p0 = paper[0]; sx.fillStyle = '#1a1a1a'; sx.fillRect(tr[0] + p0[tr[2]] * 0.5 - 1, H - 7, 2, 4);
    });
  }

  /* ---------------- the machine on its cart, in the room: drawn behind the people, beside you */
  PG.draw = function (ctx) {
    var s = S(); if (!s || !s.poly) return;
    var shown = s.poly.on || PG.cartOut && now() - PG.cartOut < 1200;
    if (!shown) return;
    var a = s.poly.on ? clamp((now() - (PG.cartT || 0)) / 900, 0, 1) : clamp(1 - (now() - PG.cartOut) / 1100, 0, 1); if (a <= 0) return;
    var x = CART.x, y = CART.y;
    ctx.save(); ctx.globalAlpha = a;
    /* the cart: two shelves, casters */
    ctx.fillStyle = '#6e7276'; ctx.fillRect(x - 24, y - 58, 48, 3); ctx.fillRect(x - 24, y - 20, 48, 3); ctx.fillRect(x - 23, y - 58, 2, 56); ctx.fillRect(x + 21, y - 58, 2, 56);
    ctx.fillStyle = '#1a1a1a'; [x - 20, x + 20].forEach(function (cx) { ctx.beginPath(); ctx.arc(cx, y - 1, 2.2, 0, Math.PI * 2); ctx.fill(); });
    /* the machine: a grey case, a window with three pens scratching across paper, a roll feeding out of it */
    ctx.fillStyle = '#4a4e52'; ctx.fillRect(x - 22, y - 76, 44, 18); ctx.fillStyle = '#3a3d40'; ctx.fillRect(x - 22, y - 76, 44, 3);
    ctx.fillStyle = '#f4f0e2'; ctx.fillRect(x - 16, y - 72, 32, 11);
    var k = stressK;
    ['#2a3aa8', '#a82a2a', '#2a8a3a'].forEach(function (c, i) { ctx.strokeStyle = c; ctx.lineWidth = 0.5; ctx.beginPath(); for (var xx = 0; xx <= 30; xx++) { var yy = y - 70 + i * 3.4 + Math.sin(xx * 0.8 + now() / 160 + i) * (0.5 + k * 1.2); if (xx) ctx.lineTo(x - 15 + xx, yy); else ctx.moveTo(x - 15 + xx, yy); } ctx.stroke(); });
    ctx.fillStyle = '#e8e2d0'; ctx.beginPath(); ctx.moveTo(x + 16, y - 61); ctx.quadraticCurveTo(x + 24, y - 50, x + 18, y - 22); ctx.lineTo(x + 14, y - 22); ctx.quadraticCurveTo(x + 19, y - 48, x + 12, y - 61); ctx.fill();
    ctx.fillStyle = s.poly.on ? 'rgba(255,60,40,0.9)' : 'rgba(80,20,20,0.6)'; ctx.beginPath(); ctx.arc(x - 18, y - 73, 1, 0, Math.PI * 2); ctx.fill();
    /* the sparks, if somebody fed it coffee */
    if (PG.sparkT && now() - PG.sparkT < 2600) { var sk = (now() - PG.sparkT) / 2600; for (var i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(255,' + (200 + Math.floor(Math.random() * 55)) + ',120,' + (1 - sk).toFixed(2) + ')'; ctx.fillRect(x - 10 + Math.random() * 20, y - 80 - Math.random() * 14 * (1 - sk), 1.2, 1.2); } ctx.fillStyle = 'rgba(60,60,60,' + (0.4 * (1 - sk)).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(x, y - 86 - sk * 20, 6 + sk * 10, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  };
  /* the wires from the machine to your hands, over the table */
  PG.drawWires = function (ctx) {
    var s = S(); if (!s || !s.poly || !s.poly.on || s.poly.phase === 'strap' && now() - (PG.cartT || 0) < 4000) return;
    var hp = T.handsAt ? T.handsAt() : { x: T.cx, y: T.yN - 10 };
    ctx.save(); ctx.lineWidth = 0.8;
    [['#1a1a1a', -8], ['#3a2a8a', -4], ['#8a2a2a', 6]].forEach(function (w, i) { ctx.strokeStyle = w[0]; ctx.beginPath(); ctx.moveTo(CART.x + 14, CART.y - 64 + i * 2); ctx.bezierCurveTo(CART.x + 40, CART.y + 10, hp.x - 80, hp.y + 40, hp.x + w[1], hp.y + 4); ctx.stroke(); });
    ctx.restore();
  };

  /* ---------------- the chart, for the file */
  PG.fileHTML = function () {
    var s = S(), p = s && s.poly; if (!p || !p.done) return '';
    var res = p.result || 'void', cls = res === 'di' ? 'bad' : res === 'ndi' || res === 'conf' ? 'good' : '';
    var rows = (p.chart || []).map(function (c, i) { return '<i style="--h:' + Math.max(4, c[0]) + '%;--l:' + Math.max(2, c[1]) + '%"></i>'; }).join('');
    return '<div class="pg-file"><b>POLYGRAPH</b><div class="pg-bars">' + rows + '</div><p class="pg-res ' + cls + '">' + PG.label(res) + (p.voided ? ' (' + PG.voidWhy(p.voided) + ')' : '') + '</p></div>';
  };
  PG.status = function (s) {
    var p = s.poly; if (!p) return [];
    if (p.pending) return ['Polygraph: ' + (p.pending === 'asked' ? 'HE ASKED FOR ONE and' : 'you ordered one and') + ' the tech is on her way. It starts after this exchange.'];
    if (p.on && p.phase === 'test') return ['Polygraph: RUNNING. He is hooked up; the tech (Darlene) is watching the needles. Question ' + (p.test.length + 1) + ' of 3: ask him something you want the machine to read. You can see the needles; you cannot see what he deletes, only that he does.'];
    if (p.on) return ['Polygraph: the tech is calibrating it. Stay quiet.'];
    if (p.done) return ['Polygraph (done, exchange ' + p.at + '): ' + PG.label(p.result) + (p.voided ? ' (' + ({ coffee: 'he poured coffee into the machine', power: 'the power killed it', counsel: 'stopped when he asked for a lawyer', left: 'it was abandoned' }[p.voided] || 'no result') + ')' : '') + '. The chart is in the file.'];
    return [];
  };
})();
