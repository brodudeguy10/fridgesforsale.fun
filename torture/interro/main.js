/* ============================================================
   INTERROGATION ROOM 2: the night, start to finish.
   the white of the flash clears and you're in a chair. the
   detectives come in (one; two; or one, and the second when he's
   wanted), and it goes back and forth: you type, they think about
   it (reading the file, drinking their coffee, staring), they
   answer and do what goes with it. nobody's timing it. they
   decide when it's over: you walk out (the room as you left it,
   a car watching the building for a while), or you're booked.
   if whatever is playing them stops working, their heads go, the
   door's open, and you run.
   it's saved after every exchange: leave, reload, come back
   tomorrow, and you're still in this chair.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, M = Matter, R = window.TR_ROOM, room = TR.room, T = TR.table, D = TR.dets, AI = TR.ai, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var W = R.W, H = R.H;
  var view = document.getElementById('ir-view'), ctx = view.getContext('2d'), dried = document.getElementById('driedBloodCanvas');
  var parentTR = null; try { parentTR = window.parent !== window ? window.parent : null; } catch (e) {}
  function tell(msg) { try { if (parentTR) parentTR.postMessage(Object.assign({ interro: '' }, msg), location.origin); } catch (e) {} }
  /* the gore code looks for the page's tools: there are none in here */
  G.tools = G.tools || { pointer: null, current: function () { return 'hand'; }, set: function () {}, step: function () {}, drawFx: function () {} };

  /* ---------------- the camera: you, in the chair. the whole room on a wide screen; on a tall one, the middle of
     it, panning to the door when something's happening there. it comes in close when one of them leans in */
  var cam = TR.cam = { z: 1, ox: 0, oy: 0, dpr: 1, shake: 0, zk: 1, zkT: 1, fx: W / 2, fy: 168, fxT: W / 2, base: 1, narrow: false };
  var UIB = 78, UIT = 30;
  TR.fit = function () {
    var dpr = Math.min(2, window.devicePixelRatio || 1), cw = window.innerWidth, ch = window.innerHeight;
    /* the input and the small print at the bottom, and a band over them for the line being said (a film's subtitles,
       under the picture, so they never sit on your hands) */
    UIB = ch >= 520 ? 148 : 108; UIT = ch >= 520 ? 30 : 24;
    view.width = Math.round(cw * dpr); view.height = Math.round(ch * dpr); view.style.width = cw + 'px'; view.style.height = ch + 'px';
    cam.dpr = dpr; cam.cw = cw; cam.ch = ch;
    var availH = Math.max(120, ch - UIB - UIT), full = Math.min(cw / room.VW, availH / room.VH);
    /* too narrow to show the whole room at a readable size: show the middle */
    cam.narrow = cw / ch < 1.05;
    cam.base = cam.narrow ? Math.min(cw / 262, availH / room.VH) : full;
    cam.availH = availH;
  };
  function camUpdate(dt) {
    var k = Math.min(1, dt * 3);
    cam.zk += (cam.zkT - cam.zk) * Math.min(1, dt * 2.2);
    cam.fx += (cam.fxT - cam.fx) * k;
    var z = cam.base * cam.zk, cw = cam.cw, availH = cam.availH;
    var halfW = cw / z / 2, halfH = availH / z / 2;
    var cx = clamp(cam.fx, room.VX0 + Math.min(halfW, room.VW / 2), room.VX0 + room.VW - Math.min(halfW, room.VW / 2));
    var cy = cam.zk > 1.01 ? clamp(cam.fy, room.VY0 + Math.min(halfH, room.VH / 2), room.VY0 + room.VH - Math.min(halfH, room.VH / 2)) : room.VY0 + room.VH / 2;
    if (room.VW * z <= cw) cx = room.VX0 + room.VW / 2;
    cam.z = z; cam.ox = cw / 2 - cx * z; cam.oy = UIT + availH / 2 - cy * z;
  }
  cam.toWorld = function (sx, sy) { return { x: (sx - cam.ox) / cam.z, y: (sy - cam.oy) / cam.z }; };
  cam.toScreen = function (wx, wy) { return { x: wx * cam.z + cam.ox, y: wy * cam.z + cam.oy }; };
  cam.kick = function (k) { cam.shake = Math.max(cam.shake, k); };
  /* in on one of them, and back out */
  function closeUp(d, s) { if (!d || !d.g || d.g.cleared) return; var hd = d.g.parts.head; if (hd.gone) return; cam.zkT = 1.34; cam.fxT = hd.body.position.x; cam.fy = hd.body.position.y + 34; cam.closeUntil = performance.now() + (s || 3) * 1000; }

  /* ---------------- the physics: 60 a second, like the room upstairs */
  var STEP = 1000 / 60;
  function step() { M.Engine.update(engine, STEP); }

  /* ---------------- the frame, back to front */
  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, view.width, view.height);
    var sx = 0, sy = 0;
    if (cam.shake > 0) { sx = (Math.random() - 0.5) * cam.shake; sy = (Math.random() - 0.5) * cam.shake; cam.shake *= 0.82; if (cam.shake < 0.05) cam.shake = 0; }
    var k = cam.z * cam.dpr;
    ctx.setTransform(k, 0, 0, k, (cam.ox + sx) * cam.dpr, (cam.oy + sy) * cam.dpr);
    ctx.save(); ctx.beginPath(); ctx.rect(room.VX0, room.VY0, room.VW, room.VH); ctx.clip();
    room.drawBack(ctx);
    ctx.drawImage(dried, room.VX0, room.VY0, room.VW, room.VH);
    try { G.draw(ctx); } catch (e) { G.err('draw', e); }
    T.draw(ctx);
    D.drawOver(ctx);
    T.drawHands(ctx);
    room.drawFixture(ctx);
    room.drawLight(ctx, 1);
    ctx.restore();
    /* over the whole picture: red when their heads go, the edges dark */
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (redK > 0.01) { ctx.fillStyle = 'rgba(150,8,4,' + (redK * 0.45).toFixed(3) + ')'; ctx.fillRect(0, 0, view.width, view.height); redK *= 0.93; }
  }
  var redK = 0;

  /* ---------------- the case: what the room upstairs left for us */
  function load(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var CKEY = 'ffs_torture_case', PKEY = 'ffs_torture_photos', RKEY = 'ffs_torture_rapsheet';
  var S = null;
  function rapText(r, id) {
    var prior = r.arrests.filter(function (a) { return a.id !== id; });
    var o = { arrests: prior.length, walks: 0, jails: 0, escapes: r.escapes || 0, custody: 0, bodies: 0, cops: 0 };
    prior.forEach(function (a) { if (a.outcome === 'walked') o.walks++; else if (a.outcome === 'jailed') o.jails++; else if (a.outcome === 'escaped') o.custody++; o.bodies += (a.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length; o.cops += (a.copsKilled || []).length; });
    var t;
    if (!prior.length) t = 'no prior arrests. First time in this room.';
    else t = prior.length + ' prior arrest' + (prior.length > 1 ? 's' : '') + ' (' + prior.slice(-5).map(function (a) { return '#' + a.n + ': ' + (a.outcome === 'walked' ? 'walked' : a.outcome === 'jailed' ? 'charged, ' + ((a.charges || [])[0] || 'booked') : a.outcome === 'escaped' ? 'escaped custody (the detectives\' heads exploded mid-interview; the department calls it a gas leak)' : 'booked and let go') + '; ' + (a.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length + ' dead'; }).join(' | ') + ').' + (o.bodies ? ' ' + o.bodies + ' bodies across them.' : '') + (o.cops ? ' ' + o.cops + ' police officers killed across them.' : '');
    if (o.escapes) t += ' Ran from police ' + o.escapes + ' time' + (o.escapes > 1 ? 's' : '') + '.';
    return { text: t, priors: o };
  }
  function severity(e) {
    var vs = e.victims || [], dead = vs.filter(function (v) { return v.dead && !v.dusty; }).length;
    return dead * 10 + vs.filter(function (v) { return v.hurt; }).length * 4 + (e.copsKilled || []).length * 18 + (e.shots || 0) * 0.3 + (e.chainsaw || 0) * 0.3;
  }
  function photosFor(e) {
    var p = load(PKEY), list = p && p.id === e.id && Array.isArray(p.list) ? p.list : [];
    return list.map(function (ph, i) { return { id: ph.id || 'p' + i, kind: ph.kind || 'death', victim: ph.victim || '', tag: ph.tag || ph.short || 'a photograph', short: ph.short || '', caption: ph.caption || ph.tag || '', url: ph.url || '', shown: false }; });
  }
  function clockText() { try { return new Date().toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); } catch (e) { return 'late'; } }
  function newState(e, c) {
    var r = load(RKEY) || { arrests: [] }, rp = rapText(r, e.id);
    var sev = severity(e), messy = (e.victims || []).length >= 3 || (e.victims || []).some(function (v) { return v.headGone || v.partsOff >= 2; }) || (e.chainsaw || 0) > 5 || (e.copsKilled || []).length > 0;
    var mode = messy ? (Math.random() < 0.75 ? 'piece' : 'all') : (Math.random() < 0.7 ? 'all' : 'piece');
    var lu = D.lineup({ severity: sev });
    var keys = { A: lu.dets[0] }; if (lu.dets[1]) keys.B = lu.dets[1];
    return {
      v: 1, id: e.id, case: e, mode: mode, lineup: lu.kind, keys: keys, present: lu.kind === 'tag' ? ['A'] : Object.keys(keys),
      turns: [], log: [], claims: [], charges: (e.charges || []).slice(), suspicion: clamp(Math.round(35 + sev * 0.6), 20, 92), recorder: true, silence: 0,
      started: Date.now(), elapsed: 0, rapText: rp.text, priors: rp.priors, clock: clockText(), docs: mode === 'all' ? 6 : 3, script: null, done: false, bangs: 0
    };
  }

  /* ---------------- bringing them in */
  var TAGCOL = { A: '#e8d27a', B: '#9fc3d8' };
  function tagOf(key) { return D.tag(S.keys[key]); }
  function spawnPresent(atPosts) {
    var keys = S.present, posts = keys.length > 1 ? D.posts.pair : D.posts.solo;
    keys.forEach(function (k, i) {
      if (D.get(k)) return;
      if (atPosts) { var d = D.spawn(S.keys[k], k, posts[i]); if (d) { d.home = d.post = posts[i]; D.setPose(d, 'cross'); } }
      else {
        /* in through the door, one after the other */
        setTimeout(function () { var d2 = D.enter(S.keys[k], k); if (d2) { d2.home = keys.length > 1 ? posts[i] : posts[0]; d2.post = d2.home; } }, i * 900);
      }
    });
  }

  /* ---------------- the table, set for this case */
  function setTable() {
    T.reset();
    T.props.file.label = S.case.id; T.props.file.docs = S.docs;
    T.recorder(S.recorder);
    var e = S.case, dead = (e.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length;
    var blood = clamp(dead * 0.18 + (e.victims || []).filter(function (v) { return v.hurt; }).length * 0.06 + ((e.chainsaw || 0) > 0 ? 0.25 : 0), 0, 1);
    T.setYou({ hits: e.injuries || [], hp: e.hp, blood: blood });
    S.photos.forEach(function (ph) { if (ph.shown) T.slide(ph, T.cx, true); });
    if (S.mode === 'all' && !S.turns.length) S.photos.forEach(function (ph) { ph.shown = true; T.slide(ph, T.cx, true); });
  }

  /* ---------------- the night */
  var busy = false, notes = [], playing = null;
  function log(kind, tag, text, off) { S.log.push({ t: Date.now() - S.started + (S.elapsed || 0), kind: kind, tag: tag, text: text, off: !!off }); if (S.log.length > 400) S.log.splice(0, S.log.length - 400); }
  function save() {
    if (!S || S.done) return;
    var st = Object.assign({}, S, { photos: S.photos.map(function (p) { return { id: p.id, shown: p.shown }; }), elapsed: (S.elapsed || 0) + (Date.now() - S.started), started: Date.now() });
    store(CKEY, { v: 1, id: S.id, state: st });
    S.elapsed = st.elapsed; S.started = st.started;
  }
  function listen() {
    busy = false; U.busy(false); U.focus();
    D.here().forEach(function (d) { D.settle(d); });
    idleSince = performance.now();
  }
  /* what you said: on the record, and to them */
  function youSay(text) {
    if (busy || !S || S.done) return;
    var t = String(text || '').slice(0, 400);
    if (/^(\.|…|\s)*$/.test(t)) t = '';
    S.silence = t ? 0 : (S.silence || 0) + 1;
    var turn = { you: t, notes: notes.slice() }; notes.length = 0;
    S.turns.push(turn);
    /* somebody on the other side of the glass, once in a night: a knock, the light behind it for a second */
    if (!S.knocked && S.turns.length >= 5 && Math.random() < 0.12) {
      S.knocked = true; turn.notes.push('somebody knocks on the glass from the observation room');
      setTimeout(function () { D.knockGlass(room.mirror.x0 + 90); room.watchers(true, watchers()); setTimeout(function () { room.watchers(false); }, 900); D.here().forEach(function (d) { d.lookAt = { x: room.mirror.x0 + 90, y: 110 }; }); note('somebody knocks on the glass'); }, 600);
    }
    if (t) { U.line({ kind: 'you', tag: 'YOU', text: t }); log('you', 'YOU', t, !S.recorder); }
    else { U.line({ kind: 'note', text: '[you say nothing]' }); log('note', '', 'the suspect says nothing'); }
    ask();
  }
  var thinkLoop = 0;
  function ask() {
    busy = true; U.busy(true, 'they\'re thinking...'); U.thinking(true);
    D.here().forEach(function (d, i) { setTimeout(function () { D.think(d); }, 200 + i * 500); });
    /* a long think: they find something else to do every few seconds (the file, the coffee, the clock, you) */
    clearInterval(thinkLoop); thinkLoop = setInterval(function () { if (!busy || !S || S.done) { clearInterval(thinkLoop); return; } D.here().forEach(function (d, i) { setTimeout(function () { if (busy && !S.done) { D.settle(d); D.think(d); } }, i * 1300); }); }, 6500);
    var t0 = performance.now();
    /* the exploding heads on demand, for checking them: localStorage ffs_torture_fail set to a code fails the next
       request with it, once (works on the script too) */
    var forced = null; try { forced = localStorage.getItem('ffs_torture_fail'); if (forced) localStorage.removeItem('ffs_torture_fail'); } catch (e) {}
    var p = forced ? new Promise(function (ok) { setTimeout(function () { ok({ ok: false, code: WHY[forced] ? forced : 'network' }); }, 1500); })
      : AI.live() ? AI.ask(S, function (code) { if (code === 'busy') U.toast('they\'re conferring...'); })
      : new Promise(function (ok) { setTimeout(function () { var r; try { r = AI.script(S); } catch (e) { G.err('script', e); r = null; } ok(r ? { ok: true, reply: r } : { ok: false, code: 'garbled' }); }, rnd(900, 2100)); });
    p.then(function (res) {
      /* a reply that comes back instantly still waits a beat: nobody answers that fast in that room */
      var wait = Math.max(0, 700 - (performance.now() - t0));
      setTimeout(function () { clearInterval(thinkLoop); U.thinking(false); if (!S || S.done) return; if (!res || !res.ok) fail(res ? res.code : 'network', res && res.why); else play(res.reply); }, wait);
    }, function () { U.thinking(false); fail('network'); });
  }
  /* their answer: the lines in order, each with what goes with it */
  function play(r) {
    var turn = S.turns[S.turns.length - 1]; if (turn) turn.reply = r;
    if (r.claims && r.claims.length) r.claims.forEach(function (c) { if (S.claims.indexOf(c) < 0) { S.claims.push(c); S.docs++; } });
    if (S.claims.length > 24) S.claims.splice(0, S.claims.length - 24);
    if (r.charges && r.charges.length) S.charges = r.charges;
    if (r.suspicion != null) S.suspicion = r.suspicion;
    T.props.file.docs = S.docs;
    var entering = null;
    if (r.enter && S.keys[r.enter] && S.present.indexOf(r.enter) < 0) {
      entering = r.enter; S.present.push(r.enter); S.everEntered = true;
      var d0 = D.enter(S.keys[r.enter], r.enter);
      if (d0) { U.line({ kind: 'note', text: '[' + D.name(S.keys[r.enter]) + ' comes in]' }); log('note', '', D.name(S.keys[r.enter]) + ' enters the room'); }
    }
    for (var k in r.mood) { var dm = D.get(k); if (dm) D.mood(dm, r.mood[k]); }
    var i = 0;
    var photoDone = !r.photo;
    function next() {
      if (!S || S.done) return;
      if (i >= r.lines.length) return finish();
      var l = r.lines[i++], d = D.get(l.who) || D.here()[0];
      if (!d) return finish();
      /* the one who just came in finishes coming in first */
      var gate = d.state === 'entering' || d.state === 'walkin' ? 1200 : 0;
      setTimeout(function () {
        var pause = 260 + Math.min(900, l.say.length * 7) + (i > 1 ? 280 : 0);
        var lead = 0;
        if (l.do && l.do !== 'none') {
          lead = (D.act(d, l.do) || 0) * 1000;
          if (l.do === 'lean') closeUp(d, 4);
          if (l.do === 'recorder_off') note('Detective ' + d.p.last + ' switches the recorder off');
          if (l.do === 'recorder_on') note('the recorder is switched back on');
          if (l.do === 'knock') setTimeout(function () { room.watchers(true, watchers()); setTimeout(function () { room.watchers(false); }, 1400); }, 1500);
          if (l.do === 'slam') { setTimeout(function () { note(d.p.last + ' slams the table'); }, 560); }
          if (l.do === 'give_coffee') setTimeout(function () { note(d.p.last + ' slides you a coffee'); }, 700);
        }
        /* the photograph goes across with the first line that isn't busy with something else */
        if (!photoDone && (l.do === 'none' || l.do === 'point' || l.do === 'stare' || i === r.lines.length)) {
          photoDone = true;
          var ph = S.photos[r.photo - 1];
          if (ph && !ph.shown) { ph.shown = true; D.act(d, 'photo'); lead = Math.max(lead, 380); setTimeout(function () { var hp = d.g.parts.handR; T.slide(ph, hp && !hp.gone ? hp.body.position.x : T.cx); note(d.p.last + ' slides a photograph across: ' + ph.short); }, 380); }
        }
        setTimeout(function () {
          if (!S || S.done) return;
          var dur = D.say(d, l.say, { shout: l.do === 'slam' });
          var off = !S.recorder || !T.props.rec.on;
          U.line({ tag: D.tag(d.p), text: l.say, dur: dur, col: TAGCOL[d.key], off: off });
          log('det', D.tag(d.p), l.say, off);
          S.recorder = T.props.rec.on;
          setTimeout(next, dur * 1000 + 380);
        }, Math.max(pause, lead));
      }, gate);
    }
    function finish() {
      S.recorder = T.props.rec.on;
      if (r.leave && S.present.length > 1) { var dl = D.get(r.leave); if (dl) { D.leave(dl); S.present = S.present.filter(function (k) { return k !== r.leave; }); note(D.name(dl.p) + ' leaves the room'); } }
      if (r.verdict) { setTimeout(function () { end(r.verdict, r); }, 900); return; }
      /* a night that won't end on its own: past sixty-odd exchanges, the game decides for them */
      if (S.turns.length >= 66) {
        var dz = D.here()[0], v = S.suspicion >= 50 ? 'jail' : 'walk', t = v === 'jail' ? 'That\'s enough. We\'re done. Book him.' : 'That\'s enough. I can\'t look at you anymore. Get out.';
        if (dz) { var du = D.say(dz, t); U.line({ tag: D.tag(dz.p), text: t, dur: du, col: TAGCOL[dz.key] }); log('det', D.tag(dz.p), t, !S.recorder); }
        setTimeout(function () { end(v, { lines: [{ who: dz ? dz.key : 'A', say: t }] }); }, 2400);
        return;
      }
      save();
      listen();
    }
    next();
  }
  function note(t) { U.line({ kind: 'note', text: '[' + t + ']' }); log('note', '', t); }
  function watchers() {
    /* who's behind the glass tonight. now and then, something that shouldn't be */
    if (!S.watch) S.watch = Math.random() < 0.09 ? [{ x: 0.3, kind: 'man', h: 30 }, { x: 0.68, kind: 'fridge' }] : [{ x: 0.32, kind: 'man', h: 28, glint: Math.random() < 0.5 }, { x: 0.62, kind: 'man', h: 33 }];
    return S.watch;
  }

  /* ---------------- the end: you walk, or you don't */
  function end(verdict, r) {
    if (S.done) return;
    S.done = true; busy = true; U.busy(true, ''); U.lock(true);
    var walk = verdict === 'walk', last = r && r.lines.length ? r.lines[r.lines.length - 1] : null, by = last ? D.get(last.who) : null;
    record(walk ? 'walked' : 'jailed');
    var e = S.case, charges = S.charges.length ? S.charges : e.charges;
    setTimeout(function () {
      if (walk) U.card({ kind: 'walk', stamp: 'RELEASED', title: 'PENDING FURTHER INVESTIGATION', quote: last ? last.say : '', by: by ? D.tag(by.p) : '', body: '<p>They let you go. The room is the way you left it.</p><p class="mut">There\'s a car on the street for a while. Anything loud counts for more.</p>', onDone: function () { leave('walk'); } });
      else U.card({ kind: 'jail', stamp: 'CHARGED', title: 'HELD WITHOUT BAIL', quote: last ? last.say : '', by: by ? D.tag(by.p) : '', body: '<ul>' + charges.slice(0, 8).map(function (c) { return '<li>' + U.esc(c) + '</li>'; }).join('') + '</ul><p class="mut">Sentencing comes in the next update. For now the room gets cleaned out and you\'re back in it.</p>', onDone: function () { leave('jail'); } });
    }, 700);
  }
  function leave(outcome) {
    U.white(true, 700);
    setTimeout(function () { tell({ interro: 'done', outcome: outcome, id: S.id }); }, 760);
  }
  /* the rap sheet, and the detectives who'll remember you */
  function record(outcome, extra) {
    store(CKEY, null);
    var r = load(RKEY); if (r && r.arrests) {
      var a = r.arrests.filter(function (x) { return x.id === S.id; })[0];
      if (a) {
        a.outcome = outcome; a.detectives = Object.keys(S.keys).map(function (k) { return D.name(S.keys[k]); });
        a.interview = { turns: S.turns.length, mode: S.mode, lineup: S.lineup, claims: S.claims.slice(0, 12), charges: (S.charges || []).slice(0, 10), suspicion: S.suspicion, minutes: +(((S.elapsed || 0) + Date.now() - S.started) / 60000).toFixed(1), transcript: S.log.slice(-120), failed: extra && extra.code || null };
        if (S.charges.length && outcome === 'jailed') a.charges = S.charges.slice(0, 12);
        if (outcome === 'walked') r.walks = (r.walks || 0) + 1;
        if (outcome === 'escaped') { r.custody = (r.custody || 0) + 1; r.wanted = { since: Date.now(), custody: true, id: S.id }; }
        store(RKEY, r);
      }
    }
    var ds = D.load(), heads = outcome === 'escaped' ? S.present.slice(0, 2) : [];
    Object.keys(S.keys).forEach(function (k) {
      var p = S.keys[k], o = ds.list.filter(function (q) { return q.id === p.id; })[0];
      if (!o) { o = JSON.parse(JSON.stringify(p)); delete o.returning; ds.list.push(o); }
      o.met = (o.met || []).concat([{ case: S.id, n: S.case.n, date: Date.now(), outcome: outcome === 'walked' ? 'he walked' : outcome === 'jailed' ? 'charged' : 'he escaped', notes: S.claims.slice(0, 2).map(function (c) { return 'claimed "' + c + '"'; }).join(', ') }]).slice(-6);
      if (heads.indexOf(k) >= 0) o.retired = 'head';
    });
    D.save(ds);
  }

  /* ---------------- the end nobody planned: whatever is playing them stops, and so do they */
  var CUT = ['You think I\'m gonna let you walk out of here after what you', 'Listen to me very carefully, because I am only going to say this', 'Okay. Here\'s what\'s going to happen. You\'re going to sit there and', 'I\'ve been doing this a long time and I have never once seen a', 'Look at me. Look at me. You know what you did to that poor', 'You want to know what I think? I think you\'re the kind of'];
  var WHY = { policy: 'OpenRouter\'s privacy settings are blocking the free model (the fix is in INSTALL.md).', model: 'the AI model isn\'t on OpenRouter any more (free models come and go: INSTALL.md says how to switch).', limit: 'the AI is out of free requests for today (it resets at midnight UTC).', busy: 'the AI was swamped with requests.', refused: 'the AI refused to play, twice.', garbled: 'the AI answered with nonsense, twice.', timeout: 'the AI took too long to answer.', network: 'the AI couldn\'t be reached.', upstream: 'the AI service fell over.', origin: 'the AI worker doesn\'t answer this address.', nokey: 'the AI worker has no key set up.', bad: 'the AI worker didn\'t like the request.', empty: 'the AI answered with nothing.' };
  /* the worker's own caps say which one it was */
  var LIMITWHY = { hour: 'you hit the hour\'s limit for talking to them (30 messages an hour per player).', day: 'you hit the day\'s limit for talking to them (150 messages a day per player).', site: 'the whole site used up its messages for today.' };
  function fail(code, why) {
    if (S.done) return;
    S.done = true; busy = true; U.busy(true, ''); U.lock(true);
    S.failCode = code; S.failWhy = why || null;
    var here = D.here(); if (!here.length) here = D.alive();
    record('escaped', { code: code });
    var d = here[0], other = here[1];
    if (!d) { door(); return; }
    var text = pick(CUT) + ' ' + pick(['little', 'sick', 'whole', 'one', 'very', 'goddamn']) + ' ' + pick(['thing', 'piece of', 'man', 'son of a', 'kind of', 'room']);
    D.mood(d, pick(['angry', 'furious', 'smug']));
    var dur = D.say(d, text) || text.length * 0.05;
    var L = U.line({ tag: D.tag(d.p), text: text, dur: dur, col: TAGCOL[d.key] });
    var cutAt = 0.45 + Math.random() * 0.2;
    setTimeout(function () {
      L.cutAt && L.cutAt(Math.round(text.length * cutAt));
      try { var ac = TR.syn.ctx(); if (ac) { var o = TR.syn.room(d.g.parts.head.body.position.x), t = ac.currentTime; TR.syn.noise(o, t, 0.5, 'lowpass', 2400, 160, 0.7, 1, 0.001); TR.syn.tone(o, t, 0.6, 'sine', 70, 34, 0.6, 0.002); } } catch (e) {}
      D.burst(d); redK = 1; room.flicker(2.5); log('note', '', D.name(d.p) + '\'s head bursts');
      setTimeout(function () {
        if (other && other.g.alive) {
          D.mood(other, 'shocked'); other.lookAt = d.g.parts.chest.body.position; D.setPose(other, 'flail');
          var fn = d.p.first.toUpperCase(), t2 = pick(['WHAT THE', 'OH GOD, OH', fn + '? ' + fn.slice(0, 2), 'NO NO NO NO', fn + '!']); var d2 = D.say(other, t2 + '-', { shout: true });
          U.line({ tag: D.tag(other.p), text: t2, dur: d2, col: TAGCOL[other.key] });
          setTimeout(function () { D.burst(other); redK = 1; room.flicker(2); log('note', '', D.name(other.p) + '\'s head bursts too'); setTimeout(door, 900); }, Math.max(500, d2 * 700));
        } else setTimeout(door, 900);
      }, 1100);
    }, Math.max(350, dur * 1000 * cutAt));
  }
  function door() {
    room.openDoor(1e9);
    if (TR.sfx) TR.sfx.play('latch', { x: room.door.cx, gain: 0.7, rate: 0.8 });
    cam.fxT = cam.narrow ? room.door.cx : W / 2;
    T.hands.free = true;
    note('the door swings open');
    setTimeout(function () { note('the cuff bar comes off the table in your hands'); U.run(true, run); }, 900);
  }
  function run() {
    U.run(false);
    var Y = TR.syn; try { if (Y.ok()) { Y.boots(10, 2.4); Y.heart(0.9); setTimeout(function () { Y.heart(1); }, 700); setTimeout(function () { Y.heart(1.1); }, 1300); } } catch (e) {}
    var w = document.getElementById('ir-white'); w.classList.add('black'); U.white(true, 1400);
    setTimeout(function () {
      var dn = D.list.map(function (d) { return d.p; });
      U.card({ kind: 'escape', stamp: 'ESCAPED CUSTODY', title: 'CASE ' + S.id + ' STAYS OPEN', body: '<p>Out the back, down the stairs, across the lot. Nobody looks up from what\'s left of ' + (dn.length > 1 ? 'the two detectives' : 'the detective') + ' in Interview 2.</p><p>The department is calling it a gas leak. You\'re wanted: the street starts hot.</p><p class="mut">the truth: ' + U.esc(S.failCode === 'limit' && LIMITWHY[S.failWhy] ? LIMITWHY[S.failWhy] : WHY[S.failCode] || 'the AI stopped answering.') + '</p>', button: 'BACK TO THE ROOM', onDone: function () { leave('escape'); } });
      w.classList.remove('black'); U.white(false, 600);
    }, 1700);
  }

  /* ---------------- pointing at things: the photos, the file, the mirror, the door, your own cuffs */
  var down = null;
  view.addEventListener('pointermove', function (e) { var p = cam.toWorld(e.clientX, e.clientY); T.pointer(p.x, p.y); });
  view.addEventListener('pointerdown', function (e) {
    if (window.ensureAudioContext) ensureAudioContext();
    down = { x: e.clientX, y: e.clientY };
  });
  view.addEventListener('pointerup', function (e) {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12 || !S) { down = null; return; }
    down = null;
    var p = cam.toWorld(e.clientX, e.clientY), m = room.mirror, dr = room.door;
    var ph = T.photoAt(p.x, p.y);
    if (ph) { U.photo(ph.ph); notes.push('he looks at the photo of ' + (ph.ph.victim || 'the scene')); return; }
    var f = T.at('file'); if (!T.props.file.held && Math.abs(p.x - f.x) < 20 && p.y > f.y - 16 && p.y < f.y + 5) { U.renderFile(); document.querySelector('[data-a=file]').click(); return; }
    var rc = T.at('rec'); if (Math.abs(p.x - rc.x) < 18 && Math.abs(p.y - rc.y + 4) < 9) { noteOnce('he stares at the tape recorder'); return; }
    var cu = T.at('cup'); if (Math.abs(p.x - cu.x) < 8 && p.y > cu.y - 14 && p.y < cu.y + 3) { noteOnce(T.props.cup.fresh ? 'he tries to drink the coffee with his hands cuffed to the table' : 'he looks at the cold coffee'); U.toast(T.props.cup.fresh ? 'the chain stops your hands an inch short' : 'it\'s been cold for an hour'); return; }
    if (p.x > m.x0 && p.x < m.x1 && p.y > m.y0 && p.y < m.y1) { room.watchers(true, watchers()); setTimeout(function () { room.watchers(false); }, 500); noteOnce('he stares at the mirror'); return; }
    if (p.x > dr.x0 && p.x < dr.x1 && p.y > dr.top && p.y < R.H - R.seam) { noteOnce('he looks at the door'); return; }
    if (T.on(p.x, p.y) && p.y > T.yN - 40) { if (T.bang()) { S.bangs = (S.bangs || 0) + 1; notes.push('he bangs his cuffs on the table'); if (!busy && S.bangs % 3 === 0) bangBack(); } refocus(); return; }
    refocus();
  });
  /* back to typing after a click on the room (not on a phone: that would pop the keyboard up) */
  function refocus() { setTimeout(function () { if (!U.anyOpen() && !busy) U.focus(); }, 30); }
  function noteOnce(t) { if (notes.indexOf(t) < 0) notes.push(t); }
  /* bang on their table enough and somebody answers it without being asked */
  function bangBack() {
    var d = D.here().filter(function (q) { return q.p.temper >= 5; })[0] || D.here()[0]; if (!d) return;
    var t = pick(['Do that again.', 'Hey. Hey! That\'s city property.', 'You done?', 'Bang on my table one more time.']);
    setTimeout(function () { if (busy || S.done) return; if (d.p.temper >= 7) D.act(d, 'slam'); var dur = D.say(d, t, { shout: d.p.temper >= 7 }); U.line({ tag: D.tag(d.p), text: t, dur: dur, col: TAGCOL[d.key] }); log('det', D.tag(d.p), t, !S.recorder); }, 500);
  }
  U.onSay(youSay);
  U.onPhoto = function () {};
  U.onExit = function () { if (S && !S.done) save(); tell({ interro: 'exit' }); };
  ['keydown', 'pointerdown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { if (window.ensureAudioContext) ensureAudioContext(); idleSince = performance.now(); }, { passive: true }); });

  /* ---------------- sitting there too long without a word */
  var idleSince = performance.now(), idleFired = 0;
  function idleTick() {
    if (busy || !S || S.done || U.anyOpen()) return;
    if (document.activeElement === U.input && U.input.value.length) { idleSince = performance.now(); return; }
    if (performance.now() - idleSince > 75000 && idleFired < 3) { idleFired++; youSay(''); }
  }

  /* ---------------- going */
  var last = performance.now(), acc = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    var dt = now - last; last = now; if (dt > 250) dt = 250;
    acc += dt; var n = 0;
    while (acc >= STEP && n < 3) { step(); acc -= STEP; n++; }
    if (n >= 3) acc = 0;
    var h = dt / 1000;
    room.tick(h); T.tick(h); D.tick(h);
    if (TR.sfx && TR.sfx.frame) TR.sfx.frame();
    if (cam.closeUntil && performance.now() > cam.closeUntil) { cam.closeUntil = 0; cam.zkT = 1; cam.fxT = W / 2; }
    /* on a narrow screen, the camera goes where the people are */
    if (cam.narrow && !cam.closeUntil && !(S && S.failCode)) { var mv = D.list.filter(function (d) { return d.state === 'entering' || d.state === 'walkout' || d.state === 'leaving'; })[0]; cam.fxT = mv ? BODYX(mv) : W / 2; }
    camUpdate(h);
    draw();
    idleTick();
    clockTick();
  }
  var lastSec = -1;
  function clockTick() {
    var sec = Math.floor(Date.now() / 1000); if (sec === lastSec) return; lastSec = sec;
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac || ac.state !== 'running' || (S && S.failCode)) return;
    var quiet = Math.min(1, (performance.now() - idleSince) / 20000), g = 0.012 + quiet * 0.03;
    var o = Y.room(room.clock.x), t = ac.currentTime + 0.01;
    Y.noise(o, t, 0.012, 'highpass', 3800, 3800, 0.9, g, 0.001); Y.tone(o, t, 0.03, 'triangle', 1900, 1500, g * 0.4, 0.001);
  }
  function BODYX(d) { var g = d.g; return g && !g.cleared ? G.body.com(g).x : W / 2; }
  window.addEventListener('resize', function () { TR.fit(); });

  /* ---------------- the start */
  function boot() {
    TR.fit();
    var c = load(CKEY), r = load(RKEY), e = null;
    if (c && r && r.arrests) e = r.arrests.filter(function (a) { return a.id === c.id; })[0];
    if (!e) {
      U.smallPrint(AI.live());
      U.card({ kind: 'jail', stamp: 'NO FILE', title: 'NOBODY IS WAITING FOR YOU IN HERE', body: '<p>There\'s no open case in this browser. Get yourself arrested first.</p>', onDone: function () { leave('none'); } });
      U.white(false, 400); document.body.classList.add('lit');
      requestAnimationFrame(function (t) { last = t; frame(t); });
      tell({ interro: 'ready' });
      return;
    }
    if (c.state && c.state.id === e.id) {
      S = c.state; S.case = e; S.resumed = true; S.done = false;
      var phs = photosFor(e), shown = {}; (S.photos || []).forEach(function (p) { shown[p.id] = p.shown; });
      S.photos = phs.map(function (p) { p.shown = !!shown[p.id]; return p; });
      S.started = Date.now(); S.clock = clockText();
    } else {
      S = newState(e, c);
      S.photos = photosFor(e);
    }
    U.bind(S); U.header(S); U.smallPrint(AI.live());
    busy = true;
    setTable();
    document.body.classList.add('lit');
    if (window.ensureAudioContext) ensureAudioContext();
    requestAnimationFrame(function (t) { last = t; frame(t); });
    tell({ interro: 'ready', id: S.id });
    U.busy(true, '...');
    /* out of the white */
    setTimeout(function () { U.white(false, 1600); }, 120);
    if (S.resumed) {
      spawnPresent(true);
      S.log.slice(-2).forEach(function (l) { if (l.kind === 'det') U.line({ tag: l.tag, text: l.text, dur: 0.01 }); });
      setTimeout(function () {
        var d = D.here()[0]; if (!d) return listen();
        var t = pick(['Where were we.', 'Welcome back. Sit down.', 'Thought you could leave? Sit.', 'Look who\'s back. We didn\'t go anywhere.']);
        var dur = D.say(d, t); U.line({ tag: D.tag(d.p), text: t, dur: dur, col: TAGCOL[d.key] }); log('det', D.tag(d.p), t, !S.recorder);
        setTimeout(listen, dur * 1000 + 300);
      }, 1900);
      return;
    }
    /* alone with the clock for a moment, then the door */
    U.line({ kind: 'note', text: '[' + (S.mode === 'all' ? 'the photos are already on the table' : 'you sit alone with the clock for a while') + ']' });
    setTimeout(function () {
      spawnPresent(false);
      setTimeout(function () {
        var t = { open: true, you: null, notes: [] }; S.turns.push(t);
        ask();
      }, 2600 + (S.present.length > 1 ? 900 : 0));
    }, 2400);
  }
  /* the test hooks: drive it without the network */
  TR.interro = { S: function () { return S; }, say: youSay, fail: fail, end: end, play: play, closeUp: closeUp, busy: function () { return busy; } };
  boot();
})();
