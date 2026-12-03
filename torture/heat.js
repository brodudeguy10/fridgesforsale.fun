/* ============================================================
   TORTURE ROOM: heat.
   the neighbours. every gunshot, every scream that gets out of him,
   the chainsaw running, the light going: each one adds heat, and
   more when it comes on top of the last minute's noise. quiet time
   takes it off again, faster the longer the quiet lasts. a knife
   and a gag make no noise at all.

   as it climbs, the outside answers: a dog a few houses down, a
   radio through the wall, a siren a long way off, the siren close,
   red and blue under the door, a bullhorn. at the top the police
   come in (torture/raid.js). a short loud burst and then nothing
   brings one patrol car slowly past instead: stay quiet and it
   goes, make a sound while it's out there and it stops.

   also here: the subtitles, for everything anybody says that the
   sound only gives you the shape of.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, R = window.TR_ROOM, room = TR.room, Y = TR.syn;
  var clamp = G.clamp, rnd = G.rnd;
  var W = R.W, H0 = R.H, BACK = R.H - R.seam, DOOR = room.door;

  /* ---------------- subtitles: who said it, and what */
  var subsEl = document.createElement('div'); subsEl.id = 'tr-subs'; document.getElementById('tr-ui').appendChild(subsEl);
  var SUBS = TR.subs = { lines: [] };
  SUBS.say = function (who, text, o) {
    o = o || {};
    var el = document.createElement('div'); el.className = 'ln' + (o.out ? ' out' : '') + (o.radio ? ' radio' : '') + (o.shout ? ' shout' : '') + (o.cls ? ' ' + o.cls : '');
    el.innerHTML = (who ? '<b>' + who + '</b>' : '') + '<span></span>';
    el.querySelector('span').textContent = text;
    subsEl.appendChild(el);
    var life = o.life || clamp(2.2 + text.length / 16, 2.4, 7);
    SUBS.lines.push({ el: el, t: life });
    while (SUBS.lines.length > 4) { var old = SUBS.lines.shift(); old.el.remove(); }
    return el;
  };
  SUBS.tick = function (dt) {
    for (var i = SUBS.lines.length - 1; i >= 0; i--) {
      var L = SUBS.lines[i]; L.t -= dt;
      if (L.t < 0.4) L.el.classList.add('fade');
      if (L.t <= 0) { L.el.remove(); SUBS.lines.splice(i, 1); }
    }
  };
  SUBS.clear = function () { for (var i = 0; i < SUBS.lines.length; i++) SUBS.lines[i].el.remove(); SUBS.lines.length = 0; };

  /* ---------------- the state */
  var HT = TR.heat = { v: 0, quiet: 0, stage: 0, peak: 0, log: [], recent: [], shots: 0, screams: 0, sawT: 0, lights: 0, sweep: -1, hold: false, drive: null, lastDrive: -999, burst: [] };
  var STAGES = [
    { at: 0, word: 'QUIET' },
    { at: 25, word: 'SOMEONE HEARD' },
    { at: 45, word: 'CALLED IN' },
    { at: 60, word: 'SIRENS' },
    { at: 75, word: 'OUTSIDE' },
    { at: 90, word: 'SURROUNDED' }
  ];
  HT.STAGES = STAGES;

  /* noise in: raw is how loud it was. the last minute's noise makes the next one count for more (a neighbour who
     heard one bang shrugs; ten in a row and he's on the phone) */
  HT.add = function (raw, kind, x) {
    if (!(raw > 0)) return;
    var t = G.t;
    if (TR.raid && TR.raid.active && TR.raid.active()) { if (TR.raid.noise) TR.raid.noise(raw, kind); return; }
    if (HT.hold) return;
    HT.recent.push({ t: t, v: raw }); while (HT.recent.length && t - HT.recent[0].t > 60) HT.recent.shift();
    var sum = 0; for (var i = 0; i < HT.recent.length; i++) sum += HT.recent[i].v;
    var mult = 1 + clamp((sum - raw) / 70, 0, 1.4), add = raw * mult;
    /* let go by the detectives: there's a car on the street for a while, and they hear everything */
    if (HT.watched()) add *= HT.watch.k;
    HT.v = Math.min(100, HT.v + add); HT.quiet = 0;
    HT.peak = Math.max(HT.peak, HT.v);
    HT.burst.push({ t: t, v: add }); while (HT.burst.length && t - HT.burst[0].t > 5) HT.burst.shift();
    if (raw >= 3.5) { HT.log.push({ t: t, kind: kind, heat: Math.round(HT.v), raw: +raw.toFixed(1) }); if (HT.log.length > 80) HT.log.shift(); }
    /* a sound while the patrol car is crawling past */
    if (HT.drive && HT.drive.state === 'pass' && raw >= 1.2) HT.drive.heard = kind;
    pulse = 1;
  };

  /* ---------------- what makes noise */
  /* gunshots: the room's gun sound is asked for by load (a suppressed round barely registers) */
  var LOUD = { pistol: 7, suppressed: 1.1, shotgun: 11, bird: 8.5, slug: 12, rifle: 5.2 };
  var gun0 = TR.sfx.gun;
  TR.sfx.gunRaw = gun0;          /* the police's own guns: the same sound, no heat, no count */
  TR.sfx.gun = function (kind, x) { HT.shots++; HT.add(LOUD[kind] || 6, kind === 'suppressed' ? 'suppressed shot' : 'gunshot', x); return gun0.apply(this, arguments); };
  var nail0 = TR.sfx.nailgun, staple0 = TR.sfx.staple;
  if (nail0) TR.sfx.nailgun = function (x) { HT.add(1, 'nail gun', x); return nail0.apply(this, arguments); };
  if (staple0) TR.sfx.staple = function (x) { HT.add(0.35, 'staple gun', x); return staple0.apply(this, arguments); };
  var lamp0 = room.breakLamp;
  room.breakLamp = function (x, y) { if (room.lamp.state === 'ok') HT.add(3, 'the light breaking', x); return lamp0.apply(this, arguments); };
  /* his voice: only what really got out of him. the voice code plays one thing at a time and drops the rest, so this
     goes by what it started (it sets g.voice when it does), not by every time he wanted to make a sound */
  var VOX = { v_scream: 3.2, v_hurt: 2.2, v_panic: 2, v_choke: 0.8, v_plead: 0.9, v_gasp: 0.4, v_groan: 0.55, v_cough: 0.3, v_effort: 0.35, v_grunt: 0.2, v_whimper: 0.2, v_pant: 0.1 };
  var LOUDKIND = { scream: 1, hurt: 1, air: 1 };
  G.on('voice', function (g, kind, k) {
    if (!g || !g.alive || g.dusty || !g.dm || g.dm.cons < 0.3) return;
    var hd = g.parts.head; if (hd.gone || !hd.attached) return;
    var v = g.voice, ac = Y.ctx();
    if (v && v !== g.__heatV && ac && Math.abs(v.start - ac.currentTime) < 0.06) {
      g.__heatV = v; var raw = (VOX[v.name] || 0.2) * clamp(0.6 + (k || 1) * 0.4, 0.5, 1.3);
      if (v.name === 'v_scream' || v.name === 'v_hurt' || v.name === 'v_panic') HT.screams++;
      HT.add(raw, g.cop ? 'an officer screaming' : 'screaming', hd.body.position.x);
    } else if ((!G.audio || !G.audio.ready || !G.audio.ready()) && LOUDKIND[kind]) {
      /* the recordings haven't loaded: the synthesized scream that stands in is just as loud */
      HT.screams++; HT.add(2.6, 'screaming', hd.body.position.x);
    }
  });
  /* a body thrown into the wall: a thud the neighbours feel more than hear */
  G.on('hurt', function (g, p, h) { if (h && h.type === 'blunt' && h.E > 400) HT.add(Math.min(1.4, h.E / 1800), 'a body hitting the wall', p && p.body.position.x); });

  /* ---------------- outside */
  var DISPATCH = [
    ['DISPATCH', 'Any unit near Marlow and Fifth. Caller reports screaming from a basement.'],
    ['UNIT 14', 'Fourteen, copy. Show me en route.'],
    ['DISPATCH', 'Caller says it\'s been going on a while. Possible shots fired.'],
    ['DISPATCH', 'Old cold storage building. All units, use caution.'],
    ['UNIT 14', 'Fourteen. Two minutes out.']
  ];
  var BULLHORN = [
    'This is the police. We know you\'re in there.',
    'Come out with your hands where we can see them.',
    'Nobody else has to get hurt tonight.',
    'The building is surrounded. Open the door.',
    'Last chance. Open the door.'
  ];
  var fx = { dogT: 3, dispI: 0, dispT: 1.5, hornI: 0, hornT: 1, idle: null, arrivedT: 0 };
  /* the second time round, if the precinct has a name for you, they use it */
  function hornLine(i) { if (i === 1 && TR.rec) { try { var nk = TR.rec.nickname(TR.rec.load()); if (nk && nk.name !== 'NEW GUY') return 'We know who you are, ' + nk.name.replace(/^THE /, '').toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); }) + '. Come out with your hands up.'; } catch (e) {} } return BULLHORN[Math.min(BULLHORN.length - 1, i)]; }
  function sub(who, text, o) { return SUBS.say(who, text, o); }
  /* one stage up or down: the siren, the lights, the car out front */
  function setStage(s) {
    var was = HT.stage; if (s === was) return;
    HT.stage = s;
    if (s > was) {
      if (s >= 3 && was < 3) { Y.siren.on(0.95); if (!Y.ok()) fx.sirenDue = true; if (TR.ui) TR.ui.toast('sirens, a long way off'); }
      if (s >= 4 && was < 4) { fx.arrivedT = 3.5; Y.siren.on(0.25); }
      if (s >= 5 && was < 5) { fx.hornT = 1.2; }
    } else {
      if (s < 4 && was >= 4) { if (fx.idle) { fx.idle.stop(1.5); fx.idle = null; } if (TR.ui) TR.ui.toast('the car outside pulls away'); Y.car(7); }
      if (s < 3 && was >= 3) { Y.siren.off(2.5); if (was < 4 && TR.ui) TR.ui.toast('the sirens go somewhere else'); }
    }
  }
  function stageFor(v, cur) {
    var s = 0;
    for (var i = STAGES.length - 1; i > 0; i--) { var at = STAGES[i].at; if (v >= (i <= cur ? at - 7 : at)) { s = i; break; } }
    return s;
  }

  /* ---------------- the patrol car: a short loud burst, then quiet, and somebody drives by to look */
  function driveTick(dt) {
    var d = HT.drive, t = G.t;
    if (!d) {
      var b = 0; for (var i = 0; i < HT.burst.length; i++) b += HT.burst[i].v;
      if (HT.v < 58 && HT.stage < 3 && t - HT.lastDrive > 110) {
        if (b >= 14 && !HT.pending) HT.pending = t;
        if (HT.pending && t - HT.pending > 2.2 && HT.quiet > 2.2) { HT.pending = 0; startDrive(); }
        if (HT.pending && t - HT.pending > 12) HT.pending = 0;
      }
      return;
    }
    d.t += dt;
    var p = clamp(d.t / d.dur, 0, 1);
    HT.sweep = d.state === 'pass' ? p : -1;
    if (d.state === 'pass' && d.heard) {
      d.state = 'stop'; d.t = 0; HT.sweep = -1;
      if (d.car) d.car.stop(0.3);
      Y.noise(Y.bus('wall'), Y.now() + 0.05, 0.6, 'bandpass', 2600, 1800, 6, 0.12, 0.05);
      Y.whoop(1);
      sub('UNIT 14', 'Fourteen. I heard that. I\'m going in.', { out: true, radio: true });
      Y.radio('Fourteen. I heard that. I\'m going in.', { through: 'wall' });
      HT.lastDrive = t;
      setTimeout(function () { HT.drive = null; HT.v = 100; if (TR.raid) TR.raid.start({ from: 'drive-by', heard: d.heard, minTier: 1 }); }, 2400);
      return;
    }
    if (d.state === 'pass' && p >= 1) {
      HT.drive = null; HT.lastDrive = t; HT.sweep = -1; HT.v = Math.max(0, HT.v - 12);
      sub('UNIT 14', 'Fourteen. Drove by. Nothing. Clearing.', { out: true, radio: true }); Y.radio('Fourteen. Drove by, nothing. Clearing.', { through: 'wall', gain: 0.7 });
      if (TR.ui) TR.ui.toast('the car didn\'t stop');
    }
  }
  function startDrive() {
    var dur = 9;
    HT.drive = { state: 'pass', t: 0, dur: dur, heard: null, car: Y.car(dur) };
    sub('DISPATCH', 'Fourteen, swing past Marlow and Fifth. Caller heard a bang.', { out: true, radio: true }); Y.radio('Fourteen, swing past Marlow and Fifth. Caller heard a bang.', { through: 'wall', gain: 0.7 });
    if (TR.ui) TR.ui.toast('a car, slow, outside. don\'t make a sound');
    setTimeout(function () { if (HT.drive && HT.drive.state === 'pass') Y.whoop(0.5); }, dur * 450);
  }

  /* ---------------- every frame */
  var pulse = 0;
  HT.tick = function (dt) {
    SUBS.tick(dt);
    HT.under();
    if (dt <= 0) return;
    /* the siren that should have been going before there was any sound to play it with (a page loaded hot) */
    if (fx.sirenDue && Y.ok()) { fx.sirenDue = false; if (HT.stage === 3) Y.siren.on(0.95); }
    /* the chainsaw: noise for as long as it runs, more flat out, more still when it's in him */
    var s = TR.saw;
    if (s && s.state !== 'off') { var on = s.state === 'crank' ? 0.5 : 0.6 + (s.thr || 0) * 1.7 + (s.load || 0) * 1.5; HT.add(on * dt, 'the chainsaw', s.body ? s.body.position.x : null); HT.sawT += dt; }
    var raiding = TR.raid && TR.raid.active && TR.raid.active();
    if (raiding || HT.hold) { hud(); return; }
    HT.quiet += dt;
    if (HT.quiet > 4) HT.v = Math.max(0, HT.v - (1.1 + Math.min(3.2, (HT.quiet - 4) * 0.12)) * dt);
    setStage(stageFor(HT.v, HT.stage));
    var st = HT.stage;
    /* the dog */
    if (st >= 1) { fx.dogT -= dt; if (fx.dogT <= 0) { fx.dogT = st >= 3 ? rnd(2.5, 5) : rnd(5, 10); Y.dog(st >= 3 ? 0.9 : 0.6); } }
    /* the radio through the wall */
    if (st >= 2 && fx.dispI < DISPATCH.length) { fx.dispT -= dt; if (fx.dispT <= 0) { var dl = DISPATCH[fx.dispI++]; fx.dispT = rnd(7, 11); sub(dl[0], dl[1], { out: true, radio: true }); Y.radio(dl[1], { through: 'wall', gain: 0.8 }); } }
    /* the siren coming closer the hotter it gets */
    if (st === 3) Y.siren.dist(clamp(0.95 - (HT.v - 60) / 15 * 0.5, 0.4, 0.95));
    if (st >= 4) {
      if (fx.arrivedT > 0) {
        Y.siren.dist(clamp(fx.arrivedT / 3.5 * 0.25, 0.02, 0.25));
        fx.arrivedT -= dt;
        if (fx.arrivedT <= 0) { Y.siren.cut(); Y.slam(2); fx.idle = Y.car(0, true); sub('UNIT 14', 'Fourteen on scene. Setting up on the door.', { out: true, radio: true }); Y.radio('Fourteen on scene. Setting up on the door.', { through: 'door', gain: 0.8 }); }
      }
    }
    /* the lights under the door */
    var wantL = st >= 4 ? 1 : st === 3 ? 0.12 : 0;
    HT.lights += (wantL - HT.lights) * Math.min(1, dt * 1.5);
    /* the bullhorn */
    if (st >= 5) { fx.hornT -= dt; if (fx.hornT <= 0) { var line = hornLine(fx.hornI++); fx.hornT = rnd(6, 9); sub('BULLHORN, OUTSIDE', line, { out: true }); Y.babble(Y.bus('horn'), line, { pitch: 128, shout: true, gain: 0.5 }); } }
    if (st < 2) fx.dispI = Math.min(fx.dispI, 1);
    if (st < 5) fx.hornI = Math.min(fx.hornI, 1);
    driveTick(dt);
    /* the top: they come in */
    if (HT.v >= 99.5 && TR.raid && TR.raid.start) TR.raid.start({ from: 'heat' });
    hud();
  };

  /* ---------------- watched: after you walk out of the interrogation, everything you do counts for more */
  HT.watch = null;
  try { var w0 = JSON.parse(localStorage.getItem('ffs_torture_watch') || 'null'); if (w0 && w0.until > Date.now()) HT.watch = w0; } catch (e) {}
  HT.watched = function () { return !!(HT.watch && Date.now() < HT.watch.until); };
  HT.setWatch = function (ms, k) { HT.watch = ms > 0 ? { until: Date.now() + ms, k: k || 1.5 } : null; try { if (HT.watch) localStorage.setItem('ffs_torture_watch', JSON.stringify(HT.watch)); else localStorage.removeItem('ffs_torture_watch'); } catch (e) {} hud(true); };
  /* ---------------- back to nothing: after the arrest */
  HT.reset = function () {
    HT.v = 0; HT.quiet = 0; HT.stage = 0; HT.lights = 0; HT.sweep = -1; HT.recent.length = 0; HT.burst.length = 0; HT.drive = null; HT.pending = 0; HT.hold = false;
    HT.peak = 0; HT.log.length = 0; HT.shots = 0; HT.screams = 0; HT.sawT = 0;
    fx.dispI = 0; fx.hornI = 0; fx.dogT = 3; fx.arrivedT = 0; fx.sirenDue = false; heardKind = '';
    if (fx.idle) { fx.idle.stop(0.5); fx.idle = null; }
    Y.siren.off(0.4);
    hud(true);
  };
  /* the raid takes over the lights and the noise outside */
  HT.quietOutside = function () { if (fx.idle) { fx.idle.stop(1); fx.idle = null; } Y.siren.off(0.8); };

  /* ---------------- the light that gets in: red and blue under the door and through the slot in it, a headlight going
     past. drawn after the room's own light, added on top of it */
  HT.draw = function (ctx) {
    var L = HT.lights, sw = HT.sweep, t = performance.now() / 1000;
    if (L < 0.01 && sw < 0 && !(TR.raid && TR.raid.outsideLights)) return;
    var lk = Math.max(L, TR.raid && TR.raid.outsideLights ? TR.raid.outsideLights() : 0);
    var open = TR.raid && TR.raid.doorOpen ? TR.raid.doorOpen() : 0;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    var cx = (DOOR.x0 + DOOR.x1) / 2;
    if (lk > 0.01) {
      /* a lightbar: red, red, blue, blue, the pattern every car runs */
      var ph = (t * 2.2) % 1, red = ph < 0.25 || (ph > 0.3 && ph < 0.42), blue = (ph > 0.5 && ph < 0.75) || (ph > 0.8 && ph < 0.92);
      var cols = [];
      if (red) cols.push('255,40,30'); if (blue) cols.push('40,90,255');
      for (var i = 0; i < cols.length; i++) {
        var c = cols[i], k = lk * (1 - open * 0.3);
        /* the line of light under the door, and the spill on the floor in front of it */
        ctx.fillStyle = 'rgba(' + c + ',' + (0.55 * k).toFixed(3) + ')'; ctx.fillRect(DOOR.x0 + 1, BACK - 1.4, DOOR.x1 - DOOR.x0 - 2, 1.4);
        var g = ctx.createRadialGradient(cx, BACK, 2, cx, BACK + 6, 70); g.addColorStop(0, 'rgba(' + c + ',' + (0.32 * k).toFixed(3) + ')'); g.addColorStop(1, 'rgba(' + c + ',0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, BACK + 6, 80, 14, 0, 0, Math.PI * 2); ctx.fill();
        /* the slot at eye height */
        if (open < 0.2) { ctx.fillStyle = 'rgba(' + c + ',' + (0.35 * k).toFixed(3) + ')'; ctx.fillRect(DOOR.x0 + 14, DOOR.top + 30, DOOR.x1 - DOOR.x0 - 28, 6); }
        /* round the frame */
        var fg = ctx.createRadialGradient(cx, DOOR.top + 60, 10, cx, DOOR.top + 60, 120); fg.addColorStop(0, 'rgba(' + c + ',' + (0.06 * k).toFixed(3) + ')'); fg.addColorStop(1, 'rgba(' + c + ',0)');
        ctx.fillStyle = fg; ctx.fillRect(cx - 130, DOOR.top - 60, 260, 200);
      }
    }
    if (sw >= 0) {
      /* headlights: a bar of white sliding along under the door, brightest in the middle of the pass */
      var k2 = Math.sin(sw * Math.PI), hx = DOOR.x0 + (DOOR.x1 - DOOR.x0) * sw;
      var hg = ctx.createRadialGradient(hx, BACK, 1, hx, BACK + 4, 60); hg.addColorStop(0, 'rgba(255,250,225,' + (0.5 * k2).toFixed(3) + ')'); hg.addColorStop(1, 'rgba(255,250,225,0)');
      ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(hx, BACK + 5, 70, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,250,225,' + (0.7 * k2).toFixed(3) + ')'; ctx.fillRect(Math.max(DOOR.x0 + 1, hx - 18), BACK - 1.3, Math.min(36, DOOR.x1 - 1 - Math.max(DOOR.x0 + 1, hx - 18)), 1.3);
      ctx.fillStyle = 'rgba(255,250,225,' + (0.4 * k2).toFixed(3) + ')'; ctx.fillRect(DOOR.x0 + 14, DOOR.top + 30, DOOR.x1 - DOOR.x0 - 28, 6);
    }
    ctx.restore();
  };

  /* ---------------- the meter */
  var hudEl = document.createElement('div'); hudEl.id = 'tr-heat';
  hudEl.innerHTML = '<div class="hl"><b>HEAT</b><span class="hw">QUIET</span></div><i class="hb"></i><div class="hx"></div>';
  document.getElementById('tr-ui').appendChild(hudEl);
  hudEl.title = 'how much noise the neighbours have heard. it drains while you stay quiet.';
  HT.el = hudEl;
  var lastWord = '', lastV = -1, lastX = '';
  function hud(force) {
    if (TR.raid && TR.raid.active && TR.raid.active()) return;          /* the raid draws its own panel in here */
    var hb = hudEl.querySelector('.hb'), hw = hudEl.querySelector('.hw'), hx = hudEl.querySelector('.hx'); if (!hb || !hw) return;
    var v = Math.round(HT.v), word = HT.drive ? 'A CAR OUTSIDE' : STAGES[HT.stage].word;
    if (force || v !== lastV) { hb.style.setProperty('--v', v + '%'); hb.style.setProperty('--c', v < 25 ? '#6c6b66' : v < 45 ? '#c79a34' : v < 75 ? '#e07a2e' : '#e0412f'); lastV = v; }
    if (force || word !== lastWord) { hw.textContent = word; lastWord = word; hudEl.classList.toggle('hot', HT.stage >= 3 || !!HT.drive); }
    /* under the bar: what they heard last, or that it's draining while you keep quiet */
    var x = HT.drive ? 'don\'t make a sound' : G.t - heardT < 2.6 && heardKind ? 'heard: ' + heardKind : HT.v > 0.5 && HT.quiet > 4 ? 'laying low' : HT.watched() ? 'they\'re watching the building' : '';
    if (hx && (force || x !== lastX)) { hx.textContent = x; lastX = x; }
    if (pulse > 0) { hudEl.classList.add('bump'); pulse = 0; clearTimeout(hud.t); hud.t = setTimeout(function () { hudEl.classList.remove('bump'); }, 140); }
  }
  var heardKind = '', heardT = -9;
  var add0 = HT.add;
  HT.add = function (raw, kind, x) { var v0 = HT.v; add0(raw, kind, x); if (HT.v > v0 + 0.4 && kind) { heardKind = kind; heardT = G.t; } };
  HT.hud = hud;
  /* the meter sits over the room's top right corner: clicks go through it, and it fades while the cursor works under it */
  HT.under = function () {
    var T = TR.tools, P = T && T.pointer, sc = P && TR.cam && TR.cam.toScreen ? TR.cam.toScreen(P.x, P.y) : null; if (!sc) return;
    var r = hudEl.getBoundingClientRect(), u = !!(P.over && sc.x > r.left - 6 && sc.x < r.right + 6 && sc.y > r.top - 6 && sc.y < r.bottom + 6);
    if (u !== hudEl.classList.contains('under')) hudEl.classList.toggle('under', u);
    /* the subtitles sit above the palette and the toast line, wherever the palette's top is */
    var b = TR.ui && TR.ui.reserved ? TR.ui.reserved().bottom : 0;
    if (b !== HT.under.b) { HT.under.b = b; subsEl.style.bottom = Math.round(Math.max(160, b + 62)) + 'px'; }
  };
  hud(true);
})();
