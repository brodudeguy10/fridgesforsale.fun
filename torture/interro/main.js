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
   stage 4a: the room fights back. the tape runs out, the power
   goes, phones ring, the captain comes on the intercom, the fire
   alarm empties the room, a temper redlines and the table goes
   over, and your hands can reach what they can reach. the corner
   camera takes the big moments. everything that happens goes into
   the case status the detectives are given every exchange.
   stage 4b: the people. a rookie, a psychic, the legend, and once
   in a long while a refrigerator in a trench coat. a history
   between the two of them, and how much of each of them is left.
   the polygraph, the psychiatrist, and Celeste Moreau.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, M = Matter, R = window.TR_ROOM, room = TR.room, T = TR.table, D = TR.dets, AI = TR.ai, U = TR.iui;
  /* stage 3: the record (your face, your name at the precinct, the judge, the paper), the paperwork, your lawyer */
  var REC = TR.rec, PRESS = TR.press, LW = TR.lawyer;
  /* stage 4a: the tape, the room's own trouble, your reach, the keys, the camera in the corner */
  var TP = TR.tape, EV = TR.ev, RC = TR.reach, KY = TR.keys, CC = TR.cctv;
  /* stage 4b: the people, the polygraph, the psychiatrist, Ms. Moreau */
  var PE = TR.people, PG = TR.poly, PS = TR.psych, CEL = TR.celeste;
  /* stage 4c: the gun, Lt. Voss at the door, the quiet one, the tape */
  var GN = TR.gun, VS = TR.voss, VG = TR.vigil, REEL = TR.reel;
  /* the refrigerator doesn't talk. it writes */
  var FRIDGE_TAG = 'DET. FRIGIDAIRE (A NOTE)';
  function fridgeText(t) { return String(t || '...').toUpperCase().slice(0, 120); }
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var W = R.W, H = R.H;
  var view = document.getElementById('ir-view'), ctx = view.getContext('2d'), dried = document.getElementById('driedBloodCanvas');
  var parentTR = null; try { parentTR = window.parent !== window ? window.parent : null; } catch (e) {}
  function tell(msg) { try { if (parentTR) parentTR.postMessage(Object.assign({ interro: '' }, msg), location.origin); } catch (e) {} }
  /* the gore code looks for the page's tools: there are none in here */
  G.tools = G.tools || { pointer: null, current: function () { return 'hand'; }, set: function () {}, step: function () {}, drawFx: function () {} };

  /* ---------------- the camera: you, in the chair. the whole room on a wide screen; on a tall one, the middle of
     it, panning to the door when something's happening there. it comes in close when one of them leans in */
  var cam = TR.cam = { z: 1, ox: 0, oy: 0, dpr: 1, shake: 0, zk: 1, zkT: 1, fx: W / 2, fy: 168, fxT: W / 2, base: 1, narrow: false, floorK: 0, floorT: 0, roll: 0 };
  var UIB = 78, UIT = 30;
  TR.fit = function () {
    var dpr = Math.min(2, window.devicePixelRatio || 1), cw = window.innerWidth, ch = window.innerHeight;
    /* the input and the small print at the bottom, and a band over them for the line being said (a film's subtitles,
       under the picture, so they never sit on your hands) */
    UIB = ch >= 520 ? 148 : 108; UIT = ch >= 520 ? 30 : 24; cam.uib = UIB;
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
    /* on the floor, with the table: the view drops to the floor and tilts (you're lying on your side) */
    cam.floorK += (cam.floorT - cam.floorK) * Math.min(1, dt * (cam.floorT > cam.floorK ? 5 : 2));
    cam.roll = -T.flip.dir * 0.055 * cam.floorK;
    var z = cam.base * cam.zk, cw = cam.cw, availH = cam.availH, ext = room.EXT * cam.floorK;
    var halfW = cw / z / 2, halfH = availH / z / 2;
    var cx = clamp(cam.fx, room.VX0 + Math.min(halfW, room.VW / 2), room.VX0 + room.VW - Math.min(halfW, room.VW / 2));
    var cy = cam.zk > 1.01 ? clamp(cam.fy, room.VY0 + Math.min(halfH, room.VH / 2), room.VY0 + room.VH - Math.min(halfH, room.VH / 2)) : room.VY0 + room.VH / 2;
    if (cam.floorK > 0.001) cy = clamp(room.VY0 + room.VH / 2 + 150 * cam.floorK, room.VY0 + Math.min(halfH, (room.VH + ext) / 2), room.VY0 + room.VH + ext - Math.min(halfH, (room.VH + ext) / 2));
    if (room.VW * z <= cw) cx = room.VX0 + room.VW / 2;
    cam.z = z; cam.ox = cw / 2 - cx * z; cam.oy = UIT + availH / 2 - cy * z;
  }
  cam.toWorld = function (sx, sy) { return { x: (sx - cam.ox) / cam.z, y: (sy - cam.oy) / cam.z }; };
  cam.toScreen = function (wx, wy) { return { x: wx * cam.z + cam.ox, y: wy * cam.z + cam.oy }; };
  cam.kick = function (k) { cam.shake = Math.max(cam.shake, k); };
  /* in on one of them, and back out */
  function closeUp(d, s) { if (!d || !d.g || d.g.cleared || cam.floorT > 0) return; var hd = d.g.parts.head; if (hd.gone) return; cam.zkT = 1.34; cam.fxT = hd.body.position.x; cam.fy = hd.body.position.y + 34; cam.closeUntil = performance.now() + (s || 3) * 1000; }

  /* ---------------- the physics: 60 a second, like the room upstairs */
  var STEP = 1000 / 60;
  function step() { M.Engine.update(engine, STEP); }

  /* ---------------- the frame, back to front */
  var frameK = 1;   /* 60ths of a second since the last picture */
  function draw() {
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, view.width, view.height);
    var sx = 0, sy = 0;
    if (cam.shake > 0) { sx = (Math.random() - 0.5) * cam.shake; sy = (Math.random() - 0.5) * cam.shake; cam.shake *= Math.pow(0.82, frameK); if (cam.shake < 0.05) cam.shake = 0; }
    var k = cam.z * cam.dpr, ext = cam.floorK > 0.002 || T.flip.st !== 'up' ? room.EXT : 0;
    ctx.setTransform(k, 0, 0, k, (cam.ox + sx) * cam.dpr, (cam.oy + sy) * cam.dpr);
    if (cam.roll) { var cc = cam.toWorld(cam.cw / 2, UIT + cam.availH / 2); ctx.translate(cc.x, cc.y); ctx.rotate(cam.roll); ctx.scale(1 + Math.abs(cam.roll) * 0.6, 1 + Math.abs(cam.roll) * 0.6); ctx.translate(-cc.x, -cc.y); }
    ctx.save(); ctx.beginPath(); ctx.rect(room.VX0, room.VY0, room.VW, room.VH + ext); ctx.clip();
    room.drawBack(ctx);
    if (KY && KY.drawWall) KY.drawWall(ctx);
    if (ext) room.drawFloorExt(ctx);
    if (smoke.length) drawSmoke(ctx);
    ctx.drawImage(dried, room.VX0, room.VY0, room.VW, room.VH);
    /* the polygraph on its cart, behind whoever's standing beside it */
    if (PG) PG.draw(ctx);
    try { G.draw(ctx); } catch (e) { G.err('draw', e); }
    /* the refrigerator, over the body nobody sees */
    D.drawFridges(ctx);
    T.draw(ctx);
    D.drawOver(ctx);
    T.drawHands(ctx);
    if (PG) PG.drawWires(ctx);
    if (KY) KY.draw(ctx);
    if (GN) GN.drawLoom(ctx);
    if (RC) RC.drawFx(ctx);
    if (GN) GN.drawWorld(ctx);
    room.drawFixture(ctx);
    room.drawLight(ctx, 1);
    ctx.restore();
    /* over the whole picture: red when their heads go, the edges dark */
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (redK > 0.01) { ctx.fillStyle = 'rgba(150,8,4,' + (redK * 0.45).toFixed(3) + ')'; ctx.fillRect(0, 0, view.width, view.height); redK *= Math.pow(0.93, frameK); }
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
    else t = prior.length + ' prior arrest' + (prior.length > 1 ? 's' : '') + ' (' + prior.slice(-5).map(function (a) { return '#' + a.n + ': ' + (a.outcome === 'walked' ? 'walked' : a.outcome === 'jailed' ? 'charged, ' + ((a.charges || [])[0] || 'booked') : a.outcome === 'escaped' ? (a.press && a.press.kind === 'keys' ? 'escaped custody (walked out of Precinct 9 in the middle of the interview' + (a.press.how === 'keys' ? ', with a detective\'s keys)' : ')') : 'escaped custody (the detectives\' heads exploded mid-interview; the department calls it a gas leak)') : 'booked and let go') + '; ' + (a.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length + ' dead'; }).join(' | ') + ').' + (o.bodies ? ' ' + o.bodies + ' bodies across them.' : '') + (o.cops ? ' ' + o.cops + ' police officers killed across them.' : '');
    if (o.escapes) t += ' Ran from police ' + o.escapes + ' time' + (o.escapes > 1 ? 's' : '') + '.';
    return { text: t, priors: o };
  }
  /* what the precinct called you before tonight */
  function nickBefore(r, id) { if (!REC) return null; var i = 0; for (; i < r.arrests.length; i++) if (r.arrests[i].id === id) break; var nk = i ? REC.nickname(r, i) : null; return nk && nk.name !== 'NEW GUY' ? nk.name : null; }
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
    /* a lineup set up from the console (fridge, legend, rookie, psychic; pair, solo, tag). events.js reads the rest
       of the words, and clears them, a moment later */
    var fz = {}; try { String(localStorage.getItem('ffs_torture_force') || '').toLowerCase().split(/[^a-z]+/).forEach(function (k) { if (k) fz[k] = true; }); } catch (e) {}
    var lu = D.lineup({ severity: sev }, fz);
    /* stage 4c: on a night a cop died, maybe the quiet one sits in */
    var vg = VG ? VG.roll(e, lu, fz) : null;
    var keys = { A: lu.dets[0] }; if (lu.dets[1]) keys.B = lu.dets[1];
    return {
      v: 1, id: e.id, case: e, mode: mode, lineup: lu.kind, keys: keys, present: lu.kind === 'tag' ? ['A'] : Object.keys(keys),
      turns: [], log: [], claims: [], charges: (e.charges || []).slice(), suspicion: clamp(Math.round(35 + sev * 0.6), 20, 92), recorder: true, silence: 0,
      started: Date.now(), elapsed: 0, rapText: rp.text, priors: rp.priors, clock: clockText(), docs: mode === 'all' ? 6 : 3, script: null, done: false, bangs: 0,
      nick: nickBefore(r, e.id), confessed: false, nicky: false, lawyer: null,
      confessions: [], extraCharges: [], moments: [],
      vig: vg ? { key: vg.key, at: fz.vigilante ? 2 : 3 + Math.floor(Math.random() * 3), stage: 'waiting', outcome: '' } : null
    };
  }

  /* ---------------- bringing them in */
  var TAGCOL = { A: '#e8d27a', B: '#9fc3d8', L: '#d6a8f0', T: '#9ad0a0', P: '#c8b49a', C: '#f0e6d0' };
  function tagOf(key) { return D.tag(S.keys[key]); }
  function spawnPresent(atPosts) {
    var keys = S.present.filter(function (k) { return S.keys[k]; }), posts = keys.length > 1 ? D.posts.pair : D.posts.solo;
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
    if (S.table) T.load(S.table);
    /* some nights the last one in here left his pen on the table, on your side of it (kept with the table after that) */
    else if (!S.penRolled) { S.penRolled = true; var rookieIn = Object.keys(S.keys).some(function (k) { return S.keys[k].rookie; }); if (Math.random() < (rookieIn ? 0.7 : 0.3)) T.props.pen.here = true; }
    T.props.file.label = S.case.id; T.props.file.docs = S.docs;
    T.recorder(S.recorder);
    if (T.over()) { cam.floorT = cam.floorK = 1; }
    var e = S.case, dead = (e.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length;
    var blood = clamp(dead * 0.18 + (e.victims || []).filter(function (v) { return v.hurt; }).length * 0.06 + ((e.chainsaw || 0) > 0 ? 0.25 : 0), 0, 1);
    var you = REC ? REC.you(REC.load()) : null;
    T.setYou({ hits: e.injuries || [], hp: e.hp, blood: blood, skin: you ? you.skin : null, sleeve: you ? you.sleeve : null });
    S.photos.forEach(function (ph) { if (ph.shown) { var ob = T.slide(ph, T.cx, true); if (ob) T.applyPhoto(ob); } });
    if (S.mode === 'all' && !S.turns.length) S.photos.forEach(function (ph) { ph.shown = true; T.slide(ph, T.cx, true); });
  }

  /* ---------------- the night */
  var busy = false, notes = [], playing = null;
  function log(kind, tag, text, off, extra) {
    if (off == null) off = TP ? !TP.recording() : !S.recorder;
    var e = { t: Date.now() - S.started + (S.elapsed || 0), kind: kind, tag: tag, text: text, off: !!off };
    if (off && TP) e.why = TP.why() || 'off';
    if (extra) for (var k in extra) e[k] = extra[k];
    S.log.push(e); if (S.log.length > 400) S.log.splice(0, S.log.length - 400);
    return e;
  }
  function save() {
    if (!S || S.done) return;
    try { S.table = T.save(); } catch (e) { G.err('table.save', e); }
    var st = Object.assign({}, S, { photos: S.photos.map(function (p) { return { id: p.id, shown: p.shown }; }), elapsed: (S.elapsed || 0) + (Date.now() - S.started), started: Date.now() });
    store(CKEY, { v: 1, id: S.id, state: st });
    S.elapsed = st.elapsed; S.started = st.started;
  }
  function listen() {
    if (dogg.pending) { dogg.pending = false; doggReact(); return; }
    if (EV && EV.alone) return;
    if (PE && PE.alone) return;
    busy = false; U.busy(false); U.focus();
    if (KY) KY.show();
    /* the polygraph times your answer from here */
    if (PG) PG.ready();
    D.here().forEach(function (d) { D.settle(d); });
    idleSince = performance.now();
  }
  /* what you said: on the record, and to them */
  function youSay(text) {
    if (busy || !S || S.done || PE && PE.alone) return;
    var t = String(text || '').slice(0, 400);
    if (/^(\.|…|\s)*$/.test(t)) t = '';
    /* the polygraph's control questions: the answer goes on the chart, not to them */
    if (PG && PG.phase() === 'calib') {
      if (t) { U.line({ kind: 'you', tag: 'YOU', text: t }); log('you', 'YOU', t); }
      else { U.line({ kind: 'note', text: '[you say nothing]' }); log('note', '', 'the suspect says nothing'); }
      busy = true; U.busy(true, '');
      PG.calibAnswer(t);
      return;
    }
    S.silence = t ? 0 : (S.silence || 0) + 1;
    var turn = { you: t, notes: notes.slice() }; notes.length = 0;
    S.turns.push(turn);
    /* somebody on the other side of the glass, once in a night: a knock, the light behind it for a second */
    if (!S.knocked && S.turns.length >= 5 && Math.random() < 0.12) {
      S.knocked = true; turn.notes.push('somebody knocks on the glass from the observation room');
      setTimeout(function () { D.knockGlass(room.mirror.x0 + 90); room.watchers(true, watchers()); setTimeout(function () { room.watchers(false); }, 900); D.here().forEach(function (d) { d.lookAt = { x: room.mirror.x0 + 90, y: 110 }; }); note('somebody knocks on the glass'); }, 600);
    }
    if (t) { U.line({ kind: 'you', tag: 'YOU', text: t }); log('you', 'YOU', t); }
    else { U.line({ kind: 'note', text: '[you say nothing]' }); log('note', '', 'the suspect says nothing'); }
    var cl = t ? AI.classify(t) : 'silence';
    if (cl === 'confess') {
      S.confessed = true;
      var onT = TP ? TP.recording() : !!S.recorder;
      (S.confessions = S.confessions || []).push({ turn: S.turns.length - 1, onTape: onT, why: onT ? '' : TP ? TP.why() : 'off' });
      if (CC) CC.shot('confess', { dur: 2.8 });
    }
    if (cl === 'nicky') S.nicky = true;
    /* nobody read you your rights, and you say so: they answer, and then it goes up to the captain */
    if (cl === 'rights' && EV) { if (EV.callRights()) turn.notes.push('HE CALLED IT OUT: nobody has read him his rights tonight'); else turn.notes.push('he says nobody read him his rights' + (S.rights.read != null ? ', but they were read at exchange ' + S.rights.read : '')); }
    /* stage 4c: she's at the door, or a gun's out: nothing else happens until that's over */
    if (VS && VS.on()) { VS.onYou(turn, t); ask(); return; }
    if (GN && GN.out()) { turn.gun = true; ask(); return; }
    /* Glick stepped out to take a call: he's back before anybody says anything */
    if (S.lawyer && S.lawyer.out && GN) GN.lawyerBack();
    /* Dr. Halloway's session: an answer for her (the detectives are outside) */
    if (PS && PS.here()) { PS.onBeat(turn, t); ask(); return; }
    /* Ms. Moreau is here: nobody's asking you anything any more */
    if (CEL && CEL.here()) { S.cel.beat++; turn.celBeat = S.cel.beat; ask(); return; }
    /* "get me Celeste": the best there is, if she's free and you haven't confessed on tape */
    if (t && CEL && !S.cel && CEL.wants(t)) { if ((S.celAsks || 0) < 2) { CEL.start(turn); return; } turn.notes.push('he asks for Celeste Moreau again. She is not coming'); }
    /* you asked for a lawyer: you get the one on call */
    if (t && LW && !S.lawyer && LW.wants(t)) { lawyerStart(turn); return; }
    if (S.lawyer && S.lawyer.here) { S.lawyer.beat++; turn.lawyerBeat = S.lawyer.beat; }
    /* stage 4b: a polygraph, asked for; an answer while the needles run; acting crazy; and what it all does to them */
    if (t && PG && PG.wants(t)) PG.ask(turn);
    if (PG && PG.phase() === 'test') PG.testAnswer(turn, t);
    if (PS) PS.onYou(turn, t);
    if (PE) PE.onYou(turn, t, cl);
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
      : new Promise(function (ok) { setTimeout(function () { var r; try { var lt = S.turns[S.turns.length - 1] || {}; r = VS && VS.on() ? VS.script(S, lt.you) : GN && GN.out() ? GN.script(S) : S.cel && S.cel.here && CEL ? CEL.script(S, S.cel.beat, lt.you) : S.psych && S.psych.here && PS ? PS.script(S, S.psych.beat, lt.you) : S.lawyer && S.lawyer.here && LW ? LW.script(S, S.lawyer.beat, lt.you) : AI.script(S); } catch (e) { G.err('script', e); r = null; } ok(r ? { ok: true, reply: r } : { ok: false, code: 'garbled' }); }, rnd(900, 2100)); });
    p.then(function (res) {
      /* a reply that comes back instantly still waits a beat: nobody answers that fast in that room */
      var wait = Math.max(0, 700 - (performance.now() - t0));
      setTimeout(function () { clearInterval(thinkLoop); U.thinking(false); if (!S || S.done) return; if (!res || !res.ok) fail(res ? res.code : 'network', res && res.why, res && res.cap); else play(res.reply); }, wait);
    }, function () { U.thinking(false); fail('network'); });
  }
  /* their answer: the lines in order, each with what goes with it */
  function play(r) {
    var turn = S.turns[S.turns.length - 1]; if (turn) turn.reply = r;
    /* stage 4b: what the model says about how much of them is left (down only, and not all at once), and a quit it
       asked for too early */
    if (PE) PE.onReply(r);
    /* the lawyer's scene: three exchanges, and it only ends one way */
    if (S.lawyer && S.lawyer.here) {
      if (r.verdict === 'walk') r.verdict = 'jail';
      if (!r.verdict && S.lawyer.beat >= 3) { var dj = D.here().filter(function (q) { return !q.p.lawyer; })[0]; if (dj) r.lines.push({ who: dj.key, say: pick(['Thank you, counselor. Book him.', 'You heard your lawyer. Book him.', 'That\'s a plea. On tape. Book him.']), do: 'point' }); r.verdict = 'jail'; }
      r.lines.forEach(function (l) { if (l.who === 'L' && /^recorder_/.test(l.do)) l.do = 'point'; });
    }
    /* Ms. Moreau's scene: two exchanges. she sits down, then she reads their night back to them. the holes in it
       decide how it ends, not the model */
    if (S.cel && S.cel.here) {
      var cv = S.cel.outcome === 'walk' ? 'walk' : 'jail';
      if (S.cel.beat >= 2) {
        if (r.verdict !== cv) {
          var dc = D.here().filter(function (q) { return !q.p.civ && !q.p.lawyer; })[0];
          r.lines.push({ who: 'C', say: cv === 'walk' ? pick(['Cut him loose, detective. Now.', 'He leaves with me. Or you explain all of that to a judge.']) : pick(['The charges you can\'t prove go away. We discuss the rest at a discount.', 'Drop what won\'t stick, and we talk about years. Or I take this to a judge.']), do: 'none' });
          if (dc) r.lines.push({ who: dc.key, say: cv === 'walk' ? '...Go.' : '...Fine. Fine.', do: 'none' });
        }
        r.verdict = cv; if (cv === 'walk') r.why = 'celeste';
      } else r.verdict = '';
      r.lines.forEach(function (l) { if (l.who === 'C' && !/^(none|stare|sit_back|point)$/.test(l.do || 'none')) l.do = 'none'; });
      r.enter = null; r.leave = null;
    }
    /* Dr. Halloway's session: three plates and her finding. only she talks; the detectives are in the hall */
    if (S.psych && S.psych.here) {
      var mv = r.verdict;
      if (S.psych.beat >= 4 || S.psych.beat >= 3 && (mv === 'unfit' || mv === 'faking')) {
        r.psychV = PS.decide(r);
        var ve = r.psychV === 'flip' ? 'faking' : r.psychV;
        if (mv !== ve) r.lines.push({ who: 'P', say: PS.verdictLines(ve)[0], do: 'sit_back' });
      }
      r.verdict = ''; r.enter = null; r.leave = null;
      r.lines = r.lines.filter(function (l) { return l.who === 'P'; });
      if (!r.lines.length) r.lines.push({ who: 'P', say: pick(['Mm.', 'Mm-hm.', 'I see.']), do: 'none' });
      r.lines.forEach(function (l) { if (!/^(none|stare|sit_back)$/.test(l.do || 'none')) l.do = 'none'; });
    }
    /* stage 4c: Voss's scene is hers; with the gun out, the game ends the night, not them */
    if (VS && VS.on()) VS.onReply(r);
    else if (GN && GN.out()) GN.sanitize(r);
    /* nobody comes back in who quit, stormed out, or went with the doctor */
    if (r.enter && (S.left || []).indexOf(r.enter) >= 0) r.enter = null;
    if (r.claims && r.claims.length) r.claims.forEach(function (c) { if (S.claims.indexOf(c) < 0) { S.claims.push(c); S.docs++; } });
    if (S.claims.length > 24) S.claims.splice(0, S.claims.length - 24);
    if (r.charges && r.charges.length) { var before = S.charges.slice(); S.charges = r.charges.filter(function (c) { return !(RC && RC.unproven && RC.unproven(c, before)); }); mergeCharges(); }
    if (r.suspicion != null) S.suspicion = r.suspicion;
    T.props.file.docs = S.docs;
    var entering = null;
    if (r.enter && S.keys[r.enter] && S.present.indexOf(r.enter) < 0) {
      entering = r.enter; S.present.push(r.enter); S.everEntered = true;
      var d0 = D.enter(S.keys[r.enter], r.enter);
      if (d0) { U.line({ kind: 'note', text: '[' + D.name(S.keys[r.enter]) + ' comes in]' }); log('note', '', D.name(S.keys[r.enter]) + ' enters the room'); }
    }
    for (var k in r.mood) { var dm = D.get(k); if (dm) D.mood(dm, r.mood[k]); }
    /* stage 4c: somebody who isn't in the room right now (Glick on the phone with his mother in the hall, say) doesn't
       get his lines read out by a detective */
    var OUTSIDE = { L: 1, C: 1, P: 1, T: 1 };
    var kept = r.lines.filter(function (l) { return !(OUTSIDE[l.who] && !D.get(l.who)); });
    if (kept.length < r.lines.length) {
      if (!kept.length) { var dq = D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ; })[0]; if (dq) kept.push({ who: dq.key, say: S.lawyer && S.lawyer.out ? pick(['Your lawyer\'s on the phone with his mother. We\'ll wait.', '...We\'ll wait for Mr. Glick.']) : pick(['...', 'Mm.']), do: 'none' }); }
      r.lines = kept;
    }
    var i = 0;
    var photoDone = !r.photo;
    function next() {
      if (!S || S.done) return;
      if (i >= r.lines.length) return finish();
      var l = r.lines[i++];
      /* stage 4c: Lt. Voss isn't in the room: her lines come through the door */
      if (l.who === 'V' && VS) { var dv = VS.say(l.say); setTimeout(next, dv * 1000 + 420); return; }
      var d = D.get(l.who) || D.here()[0];
      if (!d) return finish();
      /* the one who just came in finishes coming in first */
      var gate = d.state === 'entering' || d.state === 'walkin' ? 1200 : 0;
      setTimeout(function () {
        var pause = 260 + Math.min(900, l.say.length * 7) + (i > 1 ? 280 : 0);
        var lead = 0;
        /* the room's own ideas about what a man does when his temper goes, or when he leans in */
        if (l.do === 'slam' && T.flip.st === 'up' && d.mood === 'furious' && d.p.temper >= 8 && S.turns.length >= 5 && Math.random() < 0.22) l.do = 'flip_table';
        if (l.do === 'lean' && /bad|dirty|burned/.test(d.p.role) && !(S.wary && (S.wary.all || S.wary[d.key])) && Math.random() < 0.35) l.do = 'loom';
        /* a night set up from the console (events.js): the table at the second exchange and two after; a loom */
        var fz = S.force || {};
        if (fz.flip && l === r.lines[0] && !d.p.lawyer && T.flip.st === 'up' && S.turns.length >= 3 && (!S.flipTry || S.turns.length - S.flipTry.at >= 2)) l.do = 'flip_table';
        else if (fz.keys && l === r.lines[0] && S.turns.length >= 2 && !d.p.lawyer && !d.p.keysGone && !S.ring && !(S.wary && (S.wary.all || S.wary[d.key]))) { l.do = 'loom'; fz.keys = false; }
        /* stage 4c: his holster, from the console (gun.js clears it when the jacket swings open) */
        else if (fz.holster && l === r.lines[0] && S.turns.length >= 2 && !d.p.lawyer && !d.p.civ && !d.p.noKeys && !d.p.fridge && !(S.gun && S.gun.have) && !(S.wary && (S.wary.all || S.wary[d.key]))) l.do = 'loom';
        if (l.do === 'loom' && S.wary && (S.wary.all || S.wary[d.key])) l.do = 'lean';
        /* stage 4b: the polygraph and the doctor only get called for if they can come; visions are the psychic's and
           index cards are the rookie's */
        if (l.do === 'polygraph' && !(PG && PG.order(d))) l.do = 'point';
        if (l.do === 'psych' && !(PS && PS.order(d))) l.do = 'point';
        if (l.do === 'vision' && d.p.role !== 'psychic' || l.do === 'cards' && d.p.role !== 'rookie') l.do = 'none';
        if (l.do && l.do !== 'none') {
          lead = (D.act(d, l.do, { what: l.what }) || 0) * 1000;
          if (l.do === 'vision' && PE) PE.onVision(d);
          if (l.do === 'lean' || l.do === 'loom') closeUp(d, 4);
          if (l.do === 'slam' && CC && (!slamShotAt || performance.now() - slamShotAt > 25000) && (!slamShots || Math.random() < 0.35)) { slamShotAt = performance.now(); slamShots++; setTimeout(function () { CC.shot('slam', { dur: 2.2 }); }, 420); }
          if (l.do === 'flip_table' && EV) { (function (dd) { setTimeout(function () { if (!S.done) EV.flipFrom(dd, true); }, lead + 300); })(d); lead += 600; }
          if (l.do === 'rights' && EV) EV.rightsRead(D.name(d.p));
          if (l.do === 'slide_near' || l.do === 'pull_away') { var pn = { coffee: 'the coffee', cup: 'the coffee', file: 'the case file', photo: 'a photo', recorder: 'the tape recorder' }[l.what] || 'the coffee'; (function (dd, nn, near) { setTimeout(function () { note(D.name(dd.p) + (near ? ' slides ' + nn + ' over, within your reach' : ' pulls ' + nn + ' back out of your reach')); }, 900); })(d, pn, l.do === 'slide_near'); }
          if (l.do === 'recorder_off') note('Detective ' + d.p.last + ' switches the recorder off');
          if (l.do === 'recorder_on') {
            var tw = TP && S.tape ? S.tape.state : 'run';
            if (room.power === false) note('Detective ' + d.p.last + ' jabs at the recorder. nothing: the power is out');
            else if (tw === 'flip' && TP.finishNow()) note('the cassette goes back in, side ' + S.tape.side + ', and the recorder is switched back on');
            else if (tw === 'broken') note('Detective ' + d.p.last + ' tries the recorder. the cassette is wrecked');
            else if (tw === 'done') note('Detective ' + d.p.last + ' presses record. the tape is used up');
            else note('the recorder is switched back on');
          }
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
          if (!d.p.lawyer && !d.p.civ && !portraits[d.key]) requestAnimationFrame(function () { portraits[d.key] = portrait(d); });
          /* the refrigerator doesn't say it: it writes it down and slides it across */
          var say = d.p.fridge ? fridgeText(l.say) : l.say, tg = d.p.fridge ? FRIDGE_TAG : D.tag(d.p);
          var dur = D.say(d, say, { shout: l.do === 'slam' });
          if (d.p.fridge && PE) PE.noteFrom(d, say);
          /* the hand gets to the switch a moment after the line starts: the line that goes with it counts with it */
          if (EV && !d.p.fridge && EV.readsRights(say)) EV.rightsRead(D.name(d.p));
          var off = l.do === 'recorder_off' ? true : l.do === 'recorder_on' ? !(TP && S.tape && S.tape.state === 'run' && room.power !== false) : TP ? !TP.recording() : !S.recorder || !T.props.rec.on;
          U.line({ tag: tg, text: say, dur: dur, col: TAGCOL[d.key], off: off, why: off && TP ? TP.why() : '' });
          log('det', tg, say, off);
          S.recorder = T.props.rec.on;
          setTimeout(next, dur * 1000 + 380);
        }, Math.max(pause, lead));
      }, gate);
    }
    function finish() {
      S.recorder = T.props.rec.on;
      if (r.leave && S.keys[r.leave] && S.present.filter(function (k) { return S.keys[k]; }).length > 1) { var dl = D.get(r.leave); if (dl) { D.leave(dl); S.present = S.present.filter(function (k) { return k !== r.leave; }); note(D.name(dl.p) + ' leaves the room'); } }
      /* Dr. Halloway's finding: unfit ends the night; faking brings them back in; the other one takes one of them away */
      if (r.psychV) { PS.resolve(r, function () { afterExchange(function () { if (!S || S.done) return; save(); listen(); }); }); return; }
      if (S.psych && S.psych.here) PS.blot(S.psych.beat);
      if (r.verdict) {
        var go = function () { setTimeout(function () { end(r.verdict, r); }, 900); };
        /* a walk the psychic gave you goes past the captain first */
        if (r.verdict === 'walk' && PE && !(S.cel && S.cel.here)) PE.beforeEnd(r, go); else go();
        return;
      }
      /* a night that won't end on its own: past sixty-odd exchanges, the game decides for them */
      if (S.turns.length >= 66) {
        var dz = D.here().filter(function (q) { return !q.p.civ && !q.p.lawyer; })[0] || D.here()[0], v = S.suspicion >= 50 ? 'jail' : 'walk', t = v === 'jail' ? 'That\'s enough. We\'re done. Book him.' : 'That\'s enough. I can\'t look at you anymore. Get out.';
        if (dz) bark(dz, t);
        setTimeout(function () { end(v, { lines: [{ who: dz ? dz.key : 'A', say: t }] }); }, 2400);
        return;
      }
      /* then whatever the room has to say for itself: the tape, the generator, the weather, a phone, the captain, a man
         patting his belt for his keys */
      afterExchange(function () { if (!S || S.done) return; save(); listen(); });
    }
    next();
  }
  var slamShotAt = 0, slamShots = 0;
  function afterExchange(done) {
    var steps = [function (n) { var ms = TP ? TP.exchange() : 0; setTimeout(n, ms); }, function (n) { if (EV) EV.after(n); else n(); },
      /* stage 4b: the polygraph (wheeled in, or finished), the doctor (called, or not), the people (the history, a quit,
         the rookie's tape and keys, the psychic, the legend, the refrigerator's notes, the badge) */
      function (n) { if (PG) { PG.forceCheck(); PG.after(n); } else n(); }, function (n) { if (PS) PS.after(n); else n(); }, function (n) { if (PE) PE.after(n); else n(); },
      function (n) { if (KY) KY.after(n); else n(); },
      /* stage 4c: Glick's phone, Lt. Voss's patience, the hall outside a gun, the quiet one */
      function (n) { if (GN) GN.lawyerAfter(n); else n(); }, function (n) { if (VS) VS.after(n); else n(); }, function (n) { if (GN) GN.after(n); else n(); }, function (n) { if (VG) VG.after(n); else n(); }];
    (function run(i) { if (!S || S.done) return; if (i >= steps.length) return done(); try { steps[i](function () { run(i + 1); }); } catch (e) { G.err('after', e); run(i + 1); } })(0);
  }
  function note(t) { U.line({ kind: 'note', text: '[' + t + ']' }); log('note', '', t); }
  /* a mark in the transcript itself: [SIDE A ENDS], [POWER FAILURE], what the tape did */
  function mark(t, why) { U.line({ kind: 'note', text: '[' + t + ']' }); log('note', '', t, why ? true : TP ? !TP.recording() : false, { mark: true, why: why || (TP && !TP.recording() ? TP.why() : '') }); }
  /* one of them says something the scene didn't ask for (a reaction, a bark): out loud, on screen, in the transcript.
     returns how long it'll take, roughly, so whatever comes after can wait for it */
  function bark(d, text, o) {
    o = o || {};
    var fr = !!(d && d.p && d.p.fridge); if (fr) text = fridgeText(text);
    var est = Math.max(0.8, String(text).length * 0.056);
    if (!d || !d.g || d.g.cleared || !d.g.alive || KY && KY.bp) return est;
    setTimeout(function () {
      if (!S || S.done && !o.after || !d.g || d.g.cleared || KY && KY.bp) return;
      if (o.mood) D.mood(d, o.mood);
      var dur = D.say(d, text, { shout: !!o.shout }) || est;
      if (fr && PE) PE.noteFrom(d, text);
      var off = TP ? !TP.recording() : !S.recorder, tg = fr ? FRIDGE_TAG : D.tag(d.p);
      U.line({ tag: tg, text: text, dur: dur, col: TAGCOL[d.key], off: off, why: off && TP ? TP.why() : '' });
      log('det', tg, text, off);
    }, o.delay || 0);
    return est;
  }
  /* charges the room adds on its own (the model's list replaces itself every exchange; these stay) */
  function charge(c) { S.extraCharges = S.extraCharges || []; if (S.extraCharges.indexOf(c) < 0) S.extraCharges.push(c); mergeCharges(); }
  function mergeCharges() { (S.extraCharges || []).forEach(function (c) { if (S.charges.indexOf(c) < 0) S.charges.push(c); }); }
  function watchers() {
    /* who's behind the glass tonight. now and then, something that shouldn't be */
    if (!S.watch) S.watch = Math.random() < 0.09 ? [{ x: 0.3, kind: 'man', h: 30 }, { x: 0.68, kind: 'fridge' }] : [{ x: 0.32, kind: 'man', h: 28, glint: Math.random() < 0.5 }, { x: 0.62, kind: 'man', h: 33 }];
    return S.watch;
  }

  /* ---------------- the end: you walk, or you don't */
  function end(verdict, r) {
    if (S.done) return;
    /* the fridge door */ try { if (S.turns && S.turns.length >= 3 && S.turns.every(function (t) { return !t.you; })) top.ACH.hit('remain_silent'); } catch (e) {} 
    S.done = true; busy = true; U.busy(true, ''); U.lock(true); U.closeAll && U.closeAll(); stopRoom();
    if (S.lawyer && S.lawyer.here) verdict = 'jail';
    /* unfit is a walk, with an asterisk */
    var unfit = verdict === 'unfit', walk = verdict === 'walk' || unfit, cel = !!(S.cel && S.cel.here), last = r && r.lines && r.lines.length ? r.lines[r.lines.length - 1] : null, by = last ? D.get(last.who) : null;
    var kind = unfit ? 'unfit' : walk ? 'walk' : S.lawyer && S.lawyer.here ? 'lawyer' : cel ? 'celeste' : 'jail', why = r && r.why || (walk && cel ? 'celeste' : '');
    S.endKind = kind;
    /* the photograph for the paper when you walk: the room, the way you left them in it */
    if (walk && !unfit && REC) { var rp = snapRoom(); if (rp) REC.pressPut(S.id, { photo: rp, kind: 'walk' }); }
    record(walk ? 'walked' : 'jailed', { headline: r && r.headline, kind: kind, why: why, how: r && r.gun || '' });
    var e = S.case, charges = S.charges.length ? S.charges : e.charges;
    var byTag = r && r.byTag ? r.byTag : by ? (by.p.fridge ? FRIDGE_TAG : D.tag(by.p)) : '';
    var badge = S.badge ? '<p>' + U.esc(S.badge.name) + '\'s badge is still up your sleeve.</p>' : '';
    var W = WALKS[why] || WALKS[''];
    setTimeout(function () {
      if (unfit) U.card({ kind: 'walk', stamp: 'UNFIT', title: 'MARLOW STATE HOSPITAL', quote: last ? last.say : '', by: byTag, body: '<p>Dr. Halloway signs something without looking at it. Two orderlies come in, very gently, and nobody in the building argues with them.</p>' + badge + '<p class="mut">It counts as a walk. With an asterisk. There\'s still a car on the street for a while.</p>', button: PRESS ? 'TOMORROW\'S PAPER' : 'BACK TO THE ROOM', onDone: function () { if (PRESS) paper('unfit'); else leave('walk'); } });
      else if (walk) U.card({ kind: 'walk', stamp: 'RELEASED', title: W[0], quote: last ? last.say : '', by: byTag, body: '<p>' + W[1] + '</p>' + badge + '<p class="mut">There\'s a car on the street for a while. Anything loud counts for more.</p>', button: PRESS ? 'TOMORROW\'S PAPER' : 'BACK TO THE ROOM', onDone: function () { if (PRESS) paper('walk'); else leave('walk'); } });
      else if (why === 'gun') U.card({ kind: 'jail', stamp: 'CHARGED', title: GUNEND[r.gun] || 'THEY TOOK THE GUN', quote: last ? last.say : '', by: byTag, body: '<ul>' + charges.slice(0, 9).map(function (c) { return '<li>' + U.esc(c) + '</li>'; }).join('') + '</ul>' + '<p class="mut">' + (r.gun === 'down' ? 'You put it down yourself. The judge will hear that. It won\'t help much.' : r.gun === 'empty' ? 'Ren\'s revolver only ever had the one. Everybody in the building knew that but you.' : 'Next: a judge, who has already read the file' + (room.cam.shot ? ', and seen what\'s left of the footage.' : ', and seen the footage.')) + '</p>', button: PRESS ? 'TO SENTENCING' : 'BACK TO THE ROOM', onDone: function () { if (PRESS) sentencing(kind); else leave('jail'); } });
      else U.card({ kind: 'jail', stamp: 'CHARGED', title: kind === 'lawyer' ? 'YOUR LAWYER DID THIS' : kind === 'celeste' ? 'MOREAU CUT A DEAL' : 'HELD WITHOUT BAIL', quote: last ? last.say : '', by: byTag, body: '<ul>' + charges.slice(0, 8).map(function (c) { return '<li>' + U.esc(c) + '</li>'; }).join('') + '</ul>' + badge + '<p class="mut">' + (kind === 'lawyer' ? 'Barry Glick has asked the court to "go big." The court is happy to.' : kind === 'celeste' ? 'The charges they can\'t prove go away, and years come off the rest. The judge has met Ms. Moreau before.' : 'Next: a judge, who has already read the file.') + '</p>', button: PRESS ? 'TO SENTENCING' : 'BACK TO THE ROOM', onDone: function () { if (PRESS) sentencing(kind); else leave('jail'); } });
    }, 700);
  }
  /* why you walked, on the card */
  var WALKS = {
    '': ['PENDING FURTHER INVESTIGATION', 'They let you go. The room is the way you left it.'],
    rights: ['NOBODY READ YOU YOUR RIGHTS', 'The captain wasn\'t going to lose it in front of a judge. You\'re out on a technicality, and every detective in the building knows it.'],
    captain: ['THE CAPTAIN SAYS CUT HIM LOOSE', 'Nobody tells you why. Nobody in the room knows why either.'],
    resign: ['HE QUIT. YOU WALK.', 'He put the badge down and walked out, and nobody else wanted the case. The captain let you go himself.'],
    partners: ['THE CAPTAIN PULLED THEM BOTH', 'The thing between those two got loud, and got on tape. The captain cut you loose rather than let a judge hear it.'],
    psychic: ['THE SPIRITS SAY YOU DIDN\'T DO IT', 'Ms. Starling saw where you were. The captain believes her. He always has.'],
    legend: ['NOT HIS GUY', 'Halvorsen tapped the 38 and let you go. Nobody argued with him. Nobody ever has.'],
    rookie: ['THE ROOKIE BELIEVED YOU', 'First day on the job, and he let you walk. His training officer is going to have words with him.'],
    celeste: ['RELEASED TO COUNSEL', 'Ms. Moreau read their night back to them, one hole at a time, and walked you out the front door.'],
    flip: ['THE DOCTOR TOOK HIS DETECTIVE', 'Dr. Halloway decided the detective needed her more than you did, and nobody was left to put on you.'],
    vigilante: ['THE DETECTIVE GOES TO JAIL INSTEAD', 'When the lights came back he was standing over you with a gun that wasn\'t his. The case didn\'t survive the next ten minutes. Neither did his career.']
  };
  /* stage 4c: how the gun ended it */
  var GUNEND = { down: 'YOU PUT IT DOWN', tackled: 'THEY TOOK IT OFF YOU', empty: 'IT ONLY EVER HAD THE ONE', breach: 'SWAT TOOK YOU ALIVE', riot: 'THROUGH THE GLASS, AND YOU\'RE STILL BREATHING' };
  /* whatever the room was doing stops when the night does: the alarm, the camera, the windows */
  function stopRoom() { try { if (EV) { EV.stopAlarm(); } if (KY) KY.win = null; if (U.closeMinigame) U.closeMinigame(); var vg = document.getElementById('ir-vig'); if (vg) vg.remove(); } catch (e) {} }
  /* ---------------- out the front: across the bullpen and through the exit, with a detective's keys (or not) */
  function endKeys(mode) {
    if (S.done) return;
    /* the fridge door */ try { if (S.turns && S.turns.length >= 3 && S.turns.every(function (t) { return !t.you; })) top.ACH.hit('remain_silent'); } catch (e) {} 
    S.done = true; busy = true; U.busy(true, ''); U.lock(true); stopRoom();
    var how = S.freedBy && /keys/.test(S.freedBy) || S.ring ? 'keys' : S.freedBy && /pen/.test(S.freedBy) ? 'pen' : S.freedBy ? 'cuffkey' : 'keys';
    var own = S.ring ? D.get(S.ring.from) : null, ownName = S.ring ? S.ring.name : null;
    var code = !!S.byCode, frKey = /refrigerator/.test(S.freedBy || ''), badge = S.badge ? S.badge.name : '';
    S.endKind = 'keys';
    record('escaped', { kind: 'keys', how: how, lostKeys: S.ring ? S.ring.from : null, mode: mode });
    /* the code he used is no good to anybody now */
    if (code && KY && KY.newCode) KY.newCode();
    var w = document.getElementById('ir-white'); w.classList.add('black'); U.white(true, 900);
    setTimeout(function () {
      U.card({ kind: 'escape', stamp: 'ESCAPED CUSTODY', title: code ? 'OUT THE FRONT DOOR. YOU KNEW THE CODE.' : how === 'keys' ? 'OUT THE FRONT DOOR WITH HIS KEYS' : 'OUT THE FRONT DOOR', button: PRESS ? 'TOMORROW\'S PAPER' : 'BACK TO THE ROOM', body: '<p>' + (mode === 'fire' ? 'Down the fire stairs with everybody else, out into the cold with the whole precinct standing around in the lot. Nobody counts heads.' : mode === 'run' ? 'Through the bullpen at a dead run, through the exit, down the steps, gone.' : 'Head down, hands in your pockets, past the desks and the desk sergeant and out the exit. Nobody looked up.') + '</p>' + (badge && mode !== 'run' ? '<p>' + U.esc(badge) + '\'s badge on your belt. "Night, detective," the desk sergeant said, and went back to his crossword.</p>' : '') + '<p>' + (how === 'keys' ? (ownName || 'The detective') + ' is going to have a very bad morning.' : how === 'pen' ? 'Somebody\'s going to find a ballpoint pen in an empty pair of cuffs.' : frKey ? 'Somebody\'s going to find a little key in an empty pair of cuffs. It\'s cold.' : 'Somebody\'s going to wonder where that little key under the table came from.') + ' You\'re wanted: the street starts hot.</p>', onDone: function () { if (PRESS) paper('keys'); else leave('escape'); } });
      w.classList.remove('black'); U.white(false, 600);
    }, 1100);
  }
  /* ---------------- stage 4c: you don't leave the room. the corner camera keeps the picture for good, its red light
     still blinking; no white this time; the card is the coroner's */
  function die(how, by) {
    if (!S || S.done) return;
    S.done = true; busy = true; U.busy(true, ''); U.lock(true); U.closeAll && U.closeAll(); stopRoom();
    S.dead = { how: how, by: by || '', at: S.turns.length };
    var camSaw = !!(CC && CC.seeing && CC.seeing());
    S.endKind = 'died';
    log('note', '', 'the suspect is dead', false, { mark: true });
    U.line({ kind: 'note', text: '[the suspect is dead]' });
    T.hands.gunOut = false; T.hands.gun = null; T.hands.flinch = 1; T.hands.tremble = 0; T.hands.dead = true;
    /* what comes out of you onto the steel, slowly, toward the near edge (the camera sees it spread) */
    if (T.flip.st === 'up') for (var bi = 0; bi < 22; bi++) (function (k) { setTimeout(function () { T.blood.push({ u: clamp(-0.12 + rnd(-0.16, 0.12) - k * 0.004, -0.9, 0.9), v: clamp(0.8 + k * 0.009 + rnd(-0.04, 0.04), 0, 0.99), r: 1.2 + k * 0.32 + rnd(0, 1.2), a: rnd(0.6, 0.9) }); }, 300 + k * 420); })(bi);
    /* they stop holding their hands up */
    D.here().forEach(function (q) { q.frozen = null; q.drawn = false; if (q.held === 'gun') q.held = null; D.setPose(q, q.p.role === 'rookie' ? 'temples' : 'cross'); D.mood(q, 'shocked'); q.lookAt = { x: T.cx, y: T.yN - 10 }; });
    cam.floorT = 1; cam.closeUntil = 0; cam.zkT = 1;
    if (CC && !room.cam.shot) { CC.stop(); setTimeout(function () { CC.shot('death', { forever: true }); }, 700); }
    var Y = TR.syn; try { if (Y && Y.heart) { Y.heart(0.8); setTimeout(function () { Y.heart(0.55); }, 1500); setTimeout(function () { Y.heart(0.3); }, 3400); } if (Y && Y.muffle) Y.muffle(8, 260); } catch (e) {}
    record('died', { kind: 'died', how: how, by: by });
    var ttl = how === 'vigilante' ? String(by || 'the detective').toUpperCase() + ' SAYS YOU GRABBED FOR HIS GUN' : how === 'riot' ? 'THE RIOT TEAM CAME THROUGH THE GLASS' : 'PRECINCT 9 SWAT CAME THROUGH THE DOOR';
    setTimeout(function () {
      var rr = REC ? REC.load() : null, nk = rr && REC ? REC.nickname(rr) : null, n = S.case.n || 1;
      U.card({ kind: 'died', stamp: 'DECEASED', title: ttl, body: '<p>Case ' + U.esc(S.id) + ' is closed, by death of the suspect. ' + (camSaw ? 'The corner camera got all of it.' : room.cam.shot ? 'You shot the corner camera earlier. There\'s no footage of any of it.' : 'The corner camera was dead with the lights. There\'s no footage. There\'s ' + (how === 'vigilante' ? 'his report.' : 'their report.')) + '</p><div class="obit"><b>JOHN DOE' + (nk && nk.name !== 'NEW GUY' ? ' (&ldquo;' + U.esc(nk.name) + '&rdquo;)' : '') + '.</b> Arrested ' + (REC ? REC.times(n) : n + ' times') + ' at Marlow and Fifth. Never gave his name. Died in Interview Room 2, ' + U.esc(clockText()) + '.</div><p class="mut">The next time they book somebody down there, it won\'t be you. A new face, no priors, and nobody at Precinct 9 will know him. Mostly.</p>', button: PRESS ? 'THE OBITUARY' : 'BACK TO THE ROOM', onDone: function () { if (PRESS) paper('died'); else leave('died'); } });
    }, 4800);
  }
  /* ---------------- stage 4c: the walk, with Voss's deal: out of the room, through the bullpen, down the steps, gone */
  function endHostage(v) {
    if (!S || S.done) return;
    S.done = true; busy = true; U.busy(true, ''); U.lock(true); stopRoom();
    S.endKind = 'hostage';
    var hn = v && v.name ? v.name : 'the detective';
    record('escaped', { kind: 'hostage', how: 'hostage', hostage: hn });
    var w = document.getElementById('ir-white'); w.classList.add('black'); U.white(true, 1200);
    setTimeout(function () {
      U.card({ kind: 'escape', stamp: 'ESCAPED CUSTODY', title: 'OUT THE FRONT DOOR WITH ' + hn.toUpperCase(), body: '<p>Through the bullpen with ' + U.esc(hn) + ' in front of you and the barrel at his ear. Thirty cops with their hands on their holsters, and not one of them moves. Lt. Voss walks backwards in front of you the whole way, talking.</p><p>Down the steps. At the curb you shove him at her, and you run, and you keep running.</p><p class="mut">You\'re wanted and armed, and every cop in Marlow has seen your face now. The street starts hot.</p>', button: PRESS ? 'TOMORROW\'S PAPER' : 'BACK TO THE ROOM', onDone: function () { if (PRESS) paper('hostage'); else leave('escape'); } });
      w.classList.remove('black'); U.white(false, 600);
    }, 1500);
  }
  /* the tape: built when the night ended; the AI may still be writing it */
  function tape() {
    if (!REEL) return;
    var go = function () { REEL.show(REEL.last && REEL.last.id === S.id ? REEL.last : S.id, {}); };
    var p = REEL.pending && REEL.pending();
    if (p) { U.toast('the tape\'s still being cut (the narrator\'s slow tonight). it opens on its own when it\'s done.', 6000); p.then(go); } else go();
  }
  /* the judge: every year itemised, your photo clipped to it, and sometimes somebody in the next cell over */
  function sentencing(kind) {
    U.hideCard();
    var rr = REC.load(), a = REC.find(rr, S.id); if (!a) { leave('jail'); return; }
    var sv = S.sentence || REC.sentence(a, rr, { lawyer: kind === 'lawyer', celeste: kind === 'celeste' && CEL ? CEL.deal(S) : null });
    var nicky = S.nicky || REC.rng('nicky' + a.id)() < 0.3;
    PRESS.show(PRESS.sentence(a, rr, sv, { lawyer: kind === 'lawyer', celeste: kind === 'celeste', confessed: S.confessed && confessOnTape(), nicky: nicky }), { esc: false, record: rr, buttons: [{ label: 'PRINT IT', keep: true, onClick: PRESS.print }, { label: 'TOMORROW\'S PAPER', cls: 'go', onClick: function () { paper(kind); } }] });
  }
  /* the morning paper: every ending gets one */
  function paper(kind, waited) {
    U.hideCard();
    var CRr = TR.crisper, pend = CRr && CRr.aiPending && CRr.aiPending(S.id);
    if (pend && !waited) {
      var go = false, t0 = Date.now(), fin = function () { if (go) return; go = true; paper(kind, true); };
      PRESS.show('<div class="cr-presses"><b>STOP THE PRESSES</b><span>the night desk is still writing it</span><i></i></div>', { esc: false, cls: 'card', sound: 'feed', buttons: [{ label: 'PRINT IT AS IS', cls: 'go', keep: true, onClick: fin }] });
      pend.then(function () { setTimeout(fin, Math.max(0, 1200 - (Date.now() - t0))); });
      setTimeout(fin, 12000);
      return;
    }
    var rr = REC.load(), a = REC.find(rr, S.id); if (!a) { leave(outOf(kind)); return; }
    var pr = REC.press(S.id) || {};
    var o = { sentence: kind === 'jail' || kind === 'lawyer' || kind === 'celeste' ? (S.sentence || REC.sentence(a, rr, { lawyer: kind === 'lawyer', celeste: kind === 'celeste' && CEL ? CEL.deal(S) : null })) : null, photo: pr.photo, heads: S.heads || 1, lawyer: !!S.lawyerBurst, years: S.firstYears, confessed: S.confessed && confessOnTape(), aiHead: a.press && a.press.aiHead, cam: pr.cam || null };
    PRESS.show(PRESS.front(a, rr, kind, o), { esc: false, record: rr, buttons: [{ label: 'TRANSCRIPT', onClick: function () { transcriptView(kind); } }].concat(REEL ? [{ label: '\u25b6 THE TAPE', keep: true, onClick: tape }] : []).concat([{ label: 'PRINT IT', keep: true, onClick: PRESS.print }, { label: 'BACK TO THE ROOM', cls: 'go', onClick: function () { leave(outOf(kind)); } }]) });
    /* the night desk's story came in after the presses ran: a late edition, on top of the paper you're holding */
    if (pend && !a.story) pend.then(function (st) {
      var c = document.querySelector('.ppr.on .crp'); if (!st || !c || c.querySelector('.cr-late')) return;
      var b = document.createElement('div'); b.className = 'cr-late'; b.innerHTML = '<b>LATE EDITION</b><span>' + PRESS.esc(st.by === 'dee' ? 'Dee Kincaid' : st.by === 'mar' ? 'Marguerite Oyelaran-Pike' : st.by === 'tyler' ? 'Tyler Moss' : 'Walt Brennan') + '\'s story just came in off the night desk.</span><button type="button">REPRINT IT</button>';
      b.querySelector('button').onclick = function () { paper(kind, true); };
      c.insertBefore(b, c.firstChild); if (PRESS.sound) PRESS.sound('feed');
    });
  }
  /* what the room upstairs hears about it: unfit is a walk, her deal is jail */
  function outOf(kind) { return kind === 'escape' || kind === 'keys' || kind === 'hostage' ? 'escape' : kind === 'walk' || kind === 'unfit' ? 'walk' : kind === 'died' ? 'died' : 'jail'; }
  function transcriptView(kind) {
    var rr = REC.load(), a = REC.find(rr, S.id); if (!a) { paper(kind); return; }
    PRESS.show(PRESS.transcript(a, rr), { esc: false, record: rr, sound: 'feed', buttons: [{ label: 'PRINT IT', keep: true, onClick: PRESS.print }, { label: 'BACK TO THE PAPER', cls: 'go', onClick: function () { paper(kind); } }] });
  }
  function leave(outcome) {
    U.white(true, 700);
    setTimeout(function () { tell({ interro: 'done', outcome: outcome, id: S.id, sentence: S.sentence ? S.sentence.short : null }); }, 760);
  }
  /* the rap sheet, and the detectives who'll remember you */
  function record(outcome, extra) {
    store(CKEY, null);
    var r = REC ? REC.load() : load(RKEY); if (r && r.arrests) {
      var a = r.arrests.filter(function (x) { return x.id === S.id; })[0];
      if (a) {
        a.lawyer = S.lawyer && S.lawyer.here ? { calls: S.lawyer.calls } : a.lawyer || null;
        a.press = { kind: extra && extra.kind || (outcome === 'escaped' ? 'escape' : outcome === 'walked' ? 'walk' : 'jail'), aiHead: extra && extra.headline || '', why: extra && extra.why || '', how: extra && extra.how || '', mode: extra && extra.mode || '', lost: extra && extra.lostKeys && S.keys[extra.lostKeys] ? D.name(S.keys[extra.lostKeys]) : extra && extra.hostage || '', badge: S.badge ? S.badge.name : '', door: S.byCode ? 'code' : '' };
        /* what tonight added to your face and your charges, and what happened to the tape */
        (S.case.injuries || []).forEach(function (h) { if (h.caught && !(a.injuries || []).some(function (q) { return q.caught; })) (a.injuries = a.injuries || []).push(h); });
        a.outcome = outcome; a.detectives = Object.keys(S.keys).map(function (k) { return D.name(S.keys[k]); });
        a.interview = { turns: S.turns.length, mode: S.mode, lineup: S.lineup, claims: S.claims.slice(0, 12), charges: (S.charges || []).slice(0, 10), suspicion: S.suspicion, minutes: +(((S.elapsed || 0) + Date.now() - S.started) / 60000).toFixed(1), transcript: S.log.slice(-120), failed: extra && extra.code || null };
        if (S.charges.length && outcome === 'jailed') a.charges = S.charges.slice(0, 12);
        if (outcome === 'walked') r.walks = (r.walks || 0) + 1;
        if (outcome === 'escaped') { r.custody = (r.custody || 0) + 1; r.wanted = { since: Date.now(), custody: true, id: S.id }; }
        a.interview.confessed = !!S.confessed;
        a.interview.tape = S.tape ? { side: S.tape.side, tapes: S.tape.tapes, flips: S.tape.flips, snapped: S.tape.state === 'broken', ended: S.tape.state === 'done', confessOnTape: confessOnTape(), offConfess: !!(S.confessions || []).length && !confessOnTape() } : null;
        a.interview.flipped = !!S.flipped; a.interview.flipTry = !!S.flipTry; a.interview.power = S.power && S.power.cuts || 0; a.interview.caught = S.caught || 0;
        a.interview.rights = S.rights ? { read: S.rights.read, late: !!S.rights.late, called: S.rights.called } : null;
        a.interview.wrecked = S.ev ? S.ev.log.length : 0;
        /* stage 4b: the doctor's finding, Ms. Moreau, the tape nobody started, the polygraph, who quit */
        if (extra && extra.kind === 'unfit') a.unfit = true;
        if (S.cel) {
          a.celeste = { outcome: extra && extra.kind === 'celeste' ? 'deal' : extra && extra.why === 'celeste' ? 'walk' : 'none', holes: (S.cel.holes || []).length, score: S.cel.score || 0 };
          r.celeste = r.celeste || { count: 0, walks: 0, deals: 0 }; if (a.celeste.outcome === 'walk') r.celeste.walks = (r.celeste.walks || 0) + 1; if (a.celeste.outcome === 'deal') r.celeste.deals = (r.celeste.deals || 0) + 1;
        }
        if (S.tape && a.interview.tape) { a.interview.tape.dead = !!S.tape.dead; a.interview.tape.deadFound = S.tape.deadFound != null ? S.tape.deadFound : null; a.interview.tape.over = !!S.tape.over; }
        if (S.poly && S.poly.done) a.interview.poly = { result: S.poly.result || 'void', voided: S.poly.voided || '', by: S.poly.by && S.keys[S.poly.by] ? D.name(S.keys[S.poly.by]) : '', asked: !!S.poly.asked };
        if (S.psych && S.psych.verdict) a.interview.psych = { verdict: S.psych.verdict, acts: (S.psych.acts || []).slice(-4), took: S.psych.took && S.keys[S.psych.took] ? D.name(S.keys[S.psych.took]) : '' };
        a.interview.malinger = !!S.malinger;
        a.interview.quits = (S.quits || []).map(function (q) { return { name: q.name, at: q.at }; });
        if (S.hist) a.interview.hist = { k: S.hist.k, done: S.hist.done || '', one: S.keys[S.hist.one] ? D.name(S.keys[S.hist.one]) : '', other: S.keys[S.hist.other] ? D.name(S.keys[S.hist.other]) : '', dog: S.hist.dog || '' };
        /* stage 4ba: what the paper needs. what you did (and who saw it), the interruption, the storm, the corner
           camera's moments, and whether Madame Starling's last prophecy came true */
        a.interview.acts = S.ev ? S.ev.log.slice(-12).map(function (e) { return { what: e.what, seen: e.seen }; }) : [];
        a.interview.intr = S.intr && S.intr.done ? S.intr.kind : ''; a.interview.storm = !!S.storm;
        a.interview.paper = Object.keys(S.force || {}).filter(function (k) { return /^(intern|walt|marguerite|dee|icebox|dog)$/.test(k); });
        a.interview.cam = TR.cctv && TR.cctv.moments ? TR.cctv.moments.slice(-20).map(function (m) { return m.k; }) : [];
        if (S.cuffKey) a.interview.cuffKey = true;
        /* stage 4c: the gun, Voss, the quiet one, and if you didn't leave the room, that */
        if (S.gun) a.interview.gun = { out: S.gun.at != null, from: S.gun.from, kind: S.gun.kind, shots: S.gun.shots.map(function (q) { return q.what; }), killed: S.gun.killed.length, killedNames: S.gun.killed.map(function (k) { return S.keys[k] ? D.name(S.keys[k]) : ''; }).filter(Boolean), end: S.gun.end || '', hostage: S.gun.hostage && S.keys[S.gun.hostage] ? D.name(S.keys[S.gun.hostage]) : '' };
        if (S.voss) a.interview.voss = { name: S.voss.name, outcome: S.voss.outcome, beat: S.voss.beat, trust: S.voss.trust };
        if (S.vig) a.interview.vig = { outcome: S.vig.outcome || '', stage: S.vig.stage, name: S.keys[S.vig.key] ? D.name(S.keys[S.vig.key]) : '', brother: S.keys[S.vig.key] ? S.keys[S.vig.key].brotherFull || '' : '' };
        if (outcome === 'died') { a.died = { how: extra.how, by: extra.by || '', at: Date.now() }; r.dead = { id: S.id, date: Date.now(), how: extra.how, by: extra.by || '' }; r.wanted = null; }
        if (S.prophecy) { var pk = S.prophecy.kind; a.interview.prophecy = { kind: pk, forced: !!S.prophecy.forced, came: pk === 'storm' ? !!S.storm : pk === 'dark' ? !!(S.power && S.power.cuts) : !!(S.intr && S.intr.done && S.intr.kind === pk) }; }
        a.interview.fridge = !!S.fr; a.interview.rookie = !!S.rk; if (S.badge) a.interview.badge = S.badge.name;
        if (S.extraCharges && S.extraCharges.length && outcome === 'jailed') S.extraCharges.forEach(function (c) { if ((a.charges || []).indexOf(c) < 0) (a.charges = a.charges || []).push(c); });
        if (outcome === 'jailed' && REC) { S.sentence = REC.sentence(a, r, { lawyer: !!(S.lawyer && S.lawyer.here), celeste: extra && extra.kind === 'celeste' && CEL ? CEL.deal(S) : null }); a.sentence = REC.sentenceBrief(S.sentence); }
        if (REC) REC.save(r); else store(RKEY, r);
        /* the corner camera's best still goes with the arrest (beside the room photo, not over it); the stars get
           written for next time; and the paper's reporter starts on the story while you read the card */
        if (REC && TR.cctv && TR.cctv.still && REC.pressAdd) REC.pressAdd(S.id, { cam: TR.cctv.still.url, camKind: TR.cctv.still.k });
        if (TR.crisper) {
          try { TR.crisper.saveProphecy(a); } catch (e) {}
          var pk2 = extra && extra.kind || (outcome === 'escaped' ? 'escape' : outcome === 'walked' ? 'walk' : 'jail');
          /* not when the AI is what ended the night (it refused, or you're out of requests): the paper writes its own */
          try { if (TR.crisper.aiOn() && !S.failCode) TR.crisper.aiStart(S.id, pk2, { sentence: S.sentence || null, heads: S.heads || 1, aiHead: a.press && a.press.aiHead }); } catch (e) { if (window.console) console.warn('[paper] reporter', e); }
        }
      }
    }
    var ds = D.load(), heads = outcome === 'escaped' && !(extra && (extra.kind === 'keys' || extra.kind === 'hostage')) ? S.present.slice(0, 2) : [];
    Object.keys(S.keys).forEach(function (k) {
      var p = S.keys[k], o = ds.list.filter(function (q) { return q.id === p.id; })[0];
      if (!o) { o = JSON.parse(JSON.stringify(p)); delete o.returning; ds.list.push(o); }
      var quit = (S.quits || []).some(function (q) { return q.key === k; }), took = !!(S.psych && S.psych.took === k);
      /* stage 4c: the one he shot; the quiet one; the one he walked out the front door; the night he died */
      var shotK = !!(S.gun && S.gun.killed.indexOf(k) >= 0), vigK = !!(S.vig && S.vig.key === k && /caught|nerve|shot|disarmed/.test(S.vig.outcome || '')), hostK = !!(S.voss && S.voss.key === k);
      o.met = (o.met || []).concat([{ case: S.id, n: S.case.n, date: Date.now(), outcome: quit ? 'I quit on that one' : took ? 'the doctor took me off it' : outcome === 'died' ? 'he died in that room' : hostK && extra && extra.kind === 'hostage' ? 'he walked me out the front door at gunpoint' : outcome === 'walked' ? 'he walked' : outcome === 'jailed' ? (S.gun && S.gun.at != null ? 'charged (he pulled a gun on us)' : 'charged') : extra && extra.kind === 'keys' ? (extra.lostKeys === k ? 'he walked out with my keys' : 'he walked out of the building') : extra && extra.kind === 'hostage' ? 'he took my partner hostage and walked out' : 'he escaped', notes: S.claims.slice(0, 2).map(function (c) { return 'claimed "' + c + '"'; }).join(', ') }]).slice(-6);
      if (shotK) o.retired = 'shot';
      if (vigK) o.retired = 'vigilante';
      delete o.keysGone; delete o.keysOnTable;
      /* the refrigerator's door blows open, the milk goes over, and it's back the next week */
      if (heads.indexOf(k) >= 0 && !p.fridge) o.retired = 'head';
      /* stage 4b: the one who quit doesn't come back; the one the doctor took is on leave */
      if (quit) { o.retired = 'resigned'; o.resignedOn = S.id; }
      if (took) o.retired = 'halloway';
      /* the one who lost his keys to you: demoted, bitter, and likelier to be the one waiting for you next time */
      if (extra && extra.lostKeys === k) { o.demoted = true; o.lostKeys = S.id; if (o.rank === 'Detective Sergeant') o.rank = 'Detective'; }
    });
    D.save(ds);
    /* stage 4c: somebody on the internet starts cutting the tape (a beat later: the camera's still rolling) */
    if (REEL && REEL.build) setTimeout(function () { try { REEL.build({ ai: AI.live() && !S.failCode, portraits: portraits }); } catch (e) { G.err('tape', e); } }, outcome === 'died' ? 6500 : 2600);
  }

  /* ---------------- the end nobody planned: whatever is playing them stops, and so do they */
  var CUT = ['You think I\'m gonna let you walk out of here after what you', 'Listen to me very carefully, because I am only going to say this', 'Okay. Here\'s what\'s going to happen. You\'re going to sit there and', 'I\'ve been doing this a long time and I have never once seen a', 'Look at me. Look at me. You know what you did to that poor', 'You want to know what I think? I think you\'re the kind of'];
  var WHY = { policy: 'OpenRouter\'s privacy settings are blocking the free model (the fix is in INSTALL.md).', model: 'the AI model isn\'t on OpenRouter any more (free models come and go: INSTALL.md says how to switch).', limit: 'the AI is out of free requests for today (it resets at midnight UTC).', busy: 'the AI was swamped with requests.', refused: 'the AI refused to play, twice.', garbled: 'the AI answered with nonsense, twice.', timeout: 'the AI took too long to answer.', network: 'the AI couldn\'t be reached.', crash: 'the AI worker crashed (a Cloudflare error).', upstream: 'the AI service fell over.', origin: 'the AI worker doesn\'t answer this address.', nokey: 'the AI worker has no key set up.', bad: 'the AI worker didn\'t like the request.', empty: 'the AI answered with nothing.' };
  /* the worker's own caps say which one it was */
  var NETWHY = { blocked: 'the AI couldn\'t be reached at all (offline, a blocker, or a wrong address in ai-config.js).', cors: 'the AI worker answered, but not in a way this page can read (old worker code in Cloudflare, or a Cloudflare error page).' };
  /* the worker says which cap it was and how big (an older worker only says which) */
  function limitWhy(why, cap) {
    var n = +cap > 0 ? +cap : 0;
    if (why === 'hour') return 'you hit the hour\'s limit for talking to them (' + (n ? n + ' messages an hour per player' : 'the worker\'s cap per player') + ').';
    if (why === 'day') return 'you hit the day\'s limit for talking to them (' + (n ? n + ' messages a day per player' : 'the worker\'s cap per player') + ').';
    if (why === 'site') return 'the whole site used up its ' + (n ? n + ' ' : '') + 'messages for today.';
    return '';
  }
  function confessOnTape() { return (S.confessions || []).some(function (c) { return c.onTape && !c.lost; }) || S.confessed && !(S.confessions || []).length; }
  function fail(code, why, cap) {
    if (S.done) return;
    S.done = true; busy = true; U.busy(true, ''); U.lock(true); stopRoom(); if (KY && KY.bp) return;
    S.failCode = code; S.failWhy = why || null; S.failCap = cap || null;
    var here = D.here(); if (!here.length) here = D.alive();
    /* the detective goes first (the lawyer, if he's here, last) */
    here.sort(function (p1, p2) { return (p1.p.lawyer ? 1 : 0) - (p2.p.lawyer ? 1 : 0); });
    var d = here[0], other = here[1], third = here[2];
    S.heads = here.filter(function (q) { return !q.p.lawyer; }).length || 1; S.lawyerBurst = here.some(function (q) { return q.p.lawyer; }); S.firstYears = d ? d.p.years : null;
    if (d && REC) { var ph = portraits[d.key] || portrait(d); if (ph) REC.pressPut(S.id, { photo: ph, kind: 'escape' }); }
    record('escaped', { code: code, kind: 'escape' });
    if (!d) { door(); return; }
    var text = pick(CUT) + ' ' + pick(['little', 'sick', 'whole', 'one', 'very', 'goddamn']) + ' ' + pick(['thing', 'piece of', 'man', 'son of a', 'kind of', 'room']);
    if (d.p.fridge) text = pick(['YOU DIDN\'T HEAR THIS FROM ME, BUT THE CAPTAIN IS', 'LISTEN. THE CODE TO THE BACK DOOR IS', 'THEY KNOW ABOUT THE BASEMENT. THEY DON\'T KNOW ABOUT THE']);
    D.mood(d, pick(['angry', 'furious', 'smug']));
    var dur = D.say(d, text) || text.length * 0.05;
    var L = U.line({ tag: d.p.fridge ? FRIDGE_TAG : D.tag(d.p), text: text, dur: dur, col: TAGCOL[d.key] });
    var cutAt = 0.45 + Math.random() * 0.2;
    setTimeout(function () {
      L.cutAt && L.cutAt(Math.round(text.length * cutAt));
      try { var ac = TR.syn.ctx(); if (ac) { var o = TR.syn.room(d.g.parts.head.body.position.x), t = ac.currentTime; TR.syn.noise(o, t, 0.5, 'lowpass', 2400, 160, 0.7, 1, 0.001); TR.syn.tone(o, t, 0.6, 'sine', 70, 34, 0.6, 0.002); } } catch (e) {}
      D.burst(d); redK = 1; room.flicker(2.5); log('note', '', D.name(d.p) + (d.p.fridge ? '\'s door blows open. the milk goes everywhere' : '\'s head bursts'));
      if (CC) CC.shot('heads', { dur: 3.4 });
      setTimeout(function () {
        if (other && other.g.alive) {
          D.mood(other, 'shocked'); other.lookAt = d.g.parts.chest.body.position; D.setPose(other, 'flail');
          var fn = d.p.first.toUpperCase(), t2 = pick(['WHAT THE', 'OH GOD, OH', fn + '? ' + fn.slice(0, 2), 'NO NO NO NO', fn + '!']); var d2 = D.say(other, t2 + '-', { shout: true });
          U.line({ tag: D.tag(other.p), text: t2, dur: d2, col: TAGCOL[other.key] });
          setTimeout(function () { D.burst(other); redK = 1; room.flicker(2); log('note', '', D.name(other.p) + '\'s head bursts too');
            if (third && third.g.alive) { D.mood(third, 'shocked'); D.setPose(third, 'flail'); var t3 = third.p.lawyer ? pick(['OBJECTION!', 'I\'M NOT EVEN ON THE CLOCK-', 'MY CLIENT HAD NOTHING TO DO WITH TH-']) : pick(['NO-', 'WHAT IS HAPPENING-']); var d3 = D.say(third, t3, { shout: true }); U.line({ tag: D.tag(third.p), text: t3, dur: d3, col: TAGCOL[third.key] }); setTimeout(function () { D.burst(third); redK = 1; room.flicker(2); log('note', '', D.name(third.p) + '\'s head bursts as well'); setTimeout(door, 900); }, Math.max(500, d3 * 700)); }
            else setTimeout(door, 900); }, Math.max(500, d2 * 700));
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
      U.card({ kind: 'escape', stamp: 'ESCAPED CUSTODY', title: 'CASE ' + S.id + ' STAYS OPEN', button: PRESS ? 'TOMORROW\'S PAPER' : 'BACK TO THE ROOM', body: '<p>Out the back, down the stairs, across the lot. Nobody looks up from what\'s left of ' + (dn.length > 1 ? 'the two detectives' : 'the detective') + ' in Interview 2.</p><p>The department is calling it a gas leak. You\'re wanted: the street starts hot.</p><p class="mut">the truth: ' + U.esc(S.failCode === 'limit' && limitWhy(S.failWhy, S.failCap) ? limitWhy(S.failWhy, S.failCap) : S.failCode === 'network' && NETWHY[S.failWhy] ? NETWHY[S.failWhy] : WHY[S.failCode] || 'the AI stopped answering.') + '</p>', onDone: function () { if (PRESS) paper('escape'); else leave('escape'); } });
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
  /* a tap on a phone is followed by a click the browser makes up, at the same spot, a moment later. if this tap opened a
     menu or held up a photo, that click would land on it (and pick whatever button is under your thumb, or put the
     photo straight back down). so the one click after a tap goes nowhere */
  var ghostUntil = 0;
  document.addEventListener('click', function (e) { if (ghostUntil && performance.now() < ghostUntil) { ghostUntil = 0; e.stopPropagation(); e.preventDefault(); } }, true);
  /* a real second touch is never the made-up click: it comes with its own pointerdown (the made-up one doesn't) */
  document.addEventListener('pointerdown', function (e) { if (e.target !== view) ghostUntil = 0; }, true);
  view.addEventListener('pointerup', function (e) {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 12 || !S) { down = null; return; }
    down = null;
    if (e.pointerType === 'touch') ghostUntil = performance.now() + 500;
    if (S.done || KY && KY.bp) return;
    var p = cam.toWorld(e.clientX, e.clientY), m = room.mirror, dr = room.door;
    if (cam.roll) { var cc = cam.toWorld(cam.cw / 2, UIT + cam.availH / 2), sc = 1 + Math.abs(cam.roll) * 0.6, dx = (p.x - cc.x) / sc, dy = (p.y - cc.y) / sc, cr = Math.cos(-cam.roll), sr = Math.sin(-cam.roll); p = { x: cc.x + dx * cr - dy * sr, y: cc.y + dx * sr + dy * cr }; }
    /* stage 4c: a holster under a swung-open jacket; with a gun out, whatever you tap is what you shoot */
    if (GN && GN.click(p, e)) return;
    /* the keys on his belt, while they're there to be had */
    if (KY && KY.click(p)) return;
    /* his card lies on top of everything on the table, so it's first */
    if (T.cardAt && T.cardAt(p.x, p.y) && PRESS) { var celCard = T.card && T.card.kind === 'celeste'; noteOnce(celCard ? 'he reads Celeste Moreau\'s card. there\'s nothing on it but a phone number' : 'he reads his lawyer\'s business card'); PRESS.show(celCard ? PRESS.bizcard(1, 'celeste') : PRESS.bizcard(S.lawyer ? S.lawyer.calls : 1), { cls: 'card', sound: 'card', buttons: [{ label: 'PUT IT DOWN', cls: 'go', onClick: refocus }] }); return; }
    /* your own hands: what you can do with them (and whatever's in them) */
    var ha = T.handsAt(); if (Math.abs(p.x - ha.x) < 44 && p.y > ha.y - 30 && p.y < ha.y + 60) { RC.hands(e.clientX, e.clientY); return; }
    /* anything on the table (or the floor): in reach, a menu; out of it, the chain */
    var hit = T.propAt(p.x, p.y);
    if (hit && RC.click(hit, e.clientX, e.clientY)) return;
    if (T.over() && T.tapeAt && Math.hypot(p.x - T.tapeAt.x, p.y - T.tapeAt.y) < T.tapeAt.r + 4) {
      /* stage 4c: it comes loose now, with the table on its side and the tape right in front of you */
      if (GN && !(S.gun && S.gun.have) && !(S.renTape && S.renTape.done)) { GN.tapeFound(); GN.pullTape(); return; }
      U.toast('duct tape, old and grey, under the 38. whatever it held, it doesn\'t now.', 4200); noteOnce('he stares at a wad of duct tape under the upturned table'); return;
    }
    /* stage 4b: the keypad by the door (four digits, three buttons worn shiny) */
    if (KY && KY.PAD && Math.abs(p.x - KY.PAD.x) < 10 && Math.abs(p.y - KY.PAD.y) < 13) { KY.keypad(); return; }
    /* the wall: the rights on their placard, the intercom, the fire alarm, the light over the door */
    if (p.x > 296 && p.x < 354 && p.y > 92 && p.y < 142) { U.toast('YOU HAVE THE RIGHT TO REMAIN SILENT. ANYTHING YOU SAY CAN AND WILL BE USED AGAINST YOU... (somebody drew a moustache on the C in COURT)', 4200); noteOnce('he reads the YOUR RIGHTS placard on the wall'); return; }
    if (Math.abs(p.x - room.icom.x) < 10 && Math.abs(p.y - room.icom.y) < 11) { U.toast('PUSH TO TALK. it doesn\'t. it never has.'); return; }
    if (Math.abs(p.x - room.fire.x) < 9 && Math.abs(p.y - room.fire.y) < 10) { U.toast('PULL. there\'s no handle. somebody took the handle.'); return; }
    if (Math.abs(p.x - room.emer.x) < 11 && Math.abs(p.y - room.emer.y) < 7) { U.toast(room.power ? 'EMERGENCY LIGHT. the test button has a cobweb on it.' : 'the only light in here now'); return; }
    if (p.x > m.x0 && p.x < m.x1 && p.y > m.y0 && p.y < m.y1) { room.watchers(true, watchers()); setTimeout(function () { room.watchers(false); }, 500); noteOnce('he stares at the mirror'); knockBack(p.x); return; }
    if (p.x > dr.x0 && p.x < dr.x1 && p.y > dr.top && p.y < R.H - R.seam) { noteOnce('he looks at the door'); if (room.door.open > 0.5 && S.cuffs === 'loose') RC.hands(e.clientX, e.clientY); return; }
    if (T.on(p.x, p.y) && p.y > T.yN - 40) { doBang(); refocus(); return; }
    refocus();
  });
  function doBang() { if (T.bang()) { S.bangs = (S.bangs || 0) + 1; notes.push(T.flip.st === 'up' ? 'he bangs his cuffs on the table' : 'he bangs his cuffs on the floor'); if (!busy && S.bangs % 3 === 0) bangBack(); } }
  /* back to typing after a click on the room (not on a phone: that would pop the keyboard up) */
  function refocus() { setTimeout(function () { if (!U.anyOpen() && !busy) U.focus(); }, 30); }
  function noteOnce(t) { if (notes.indexOf(t) < 0) notes.push(t); }
  /* stare at the glass long enough and somebody on the other side knocks on it. now and then it's not somebody */
  var knockAt = 0;
  function knockBack(x) {
    if (!S || S.done || performance.now() - knockAt < 5000) return;
    knockAt = performance.now();
    setTimeout(function () {
      if (!S || S.done) return;
      var fridge = Math.random() < 0.07, who = fridge ? [{ x: 0.5, kind: 'fridge' }] : watchers();
      D.knockGlass(clamp(x, m0().x0 + 20, m0().x1 - 20)); room.watchers(true, who); setTimeout(function () { room.watchers(false); }, 1100);
      note(fridge ? 'something on the other side of the glass knocks back. it isn\'t a person' : 'somebody on the other side of the glass knocks back');
      notes.push(fridge ? 'something behind the one-way mirror knocked back at him. its silhouette was a refrigerator' : 'somebody behind the one-way mirror knocked back at him');
      D.here().forEach(function (d) { if (!busy) d.lookAt = { x: x, y: 110 }; });
    }, 700 + Math.random() * 700);
  }
  function m0() { return room.mirror; }
  /* bang on their table enough and somebody answers it without being asked */
  function bangBack() {
    var ds = D.here().filter(function (q) { return !q.p.civ && !q.p.lawyer; }), d = ds.filter(function (q) { return q.p.temper >= 5; })[0] || ds[0]; if (!d) return;
    var t = pick(['Do that again.', 'Hey. Hey! That\'s city property.', 'You done?', 'Bang on my table one more time.']);
    setTimeout(function () { if (busy || S.done) return; if (d.p.temper >= 7) D.act(d, 'slam'); bark(d, t, { shout: d.p.temper >= 7 }); }, 500);
  }
  U.onSay(youSay);
  U.onPhoto = function () {};
  U.onExit = function () { if (S && !S.done) save(); tell({ interro: 'exit' }); };
  ['keydown', 'pointerdown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { if (window.ensureAudioContext) ensureAudioContext(); idleSince = performance.now(); }, { passive: true }); });

  /* ---------------- 4:20. the site upstairs plays its video over everything for a minute, and in here they see it too:
     it's on the glass. they stare at the mirror the whole minute, and when it goes dark they react to it, and the
     vent breathes something sweet for a while after */
  var dogg = { on: false, pending: false, forced: null, n: 0 };
  function doggEl() { try { var w = window.top; return w && w.document ? w.document.getElementById('dogg420') : null; } catch (e) { return null; } }
  function doggTick() {
    var el = dogg.forced == null ? doggEl() : null, on = dogg.forced != null ? !!dogg.forced : !!(el && el.style.display && el.style.display !== 'none');
    if (on && !dogg.on) doggStart(); else if (!on && dogg.on) doggEnd();
  }
  function doggStart() {
    dogg.on = true; if (!S || S.done) return;
    D.here().forEach(function (d) { d.lookAt = { x: room.mirror.x0 + 97, y: 112 }; D.mood(d, 'shocked'); D.setPose(d, 'rest'); });
    room.watchers(true, [{ x: 0.5, kind: 'man', h: 34 }]); log('note', '', 'the observation mirror lights up and plays something for a minute');
  }
  function doggEnd() {
    dogg.on = false; room.watchers(false); if (!S || S.done) return;
    dogg.n++; smokeUntil = performance.now() + 95000;
    if (EV) EV.afterDogg();
    notes.push('at 4:20 something played on the one-way mirror for a whole minute: a smiling man in a hoodie, music, the whole room saw it, nobody knows where it came from');
    if (busy) dogg.pending = true; else doggReact();
  }
  var DOGG = {
    bad: ['What the hell was that? Who put that on my glass?', 'Somebody in the observation room is getting fired. Tonight.'],
    good: ['...Did everybody see that? Okay. Good. I thought it was only me.', 'Okay. Let\'s all take a breath. That was... a man. In a hood.'],
    burned: ['Every day at this time. Every damn day. I\'ve stopped asking.', 'Four twenty. Like clockwork. Don\'t look at the vent.'],
    book: ['For the record: at four twenty there was an unexplained broadcast on the observation glass. The interview continues.', 'Let the tape show nobody in this room did that.'],
    dirty: ['I didn\'t see anything. You didn\'t see anything. Nobody saw anything.', 'That\'s going to cost somebody. Not me.'],
    truecrime: ['Oh, that\'s going in the episode. That\'s the cold open.', 'Okay, I need that footage. For the podcast. For the case.'],
    lawyer: ['Objection. ...To whatever that was.', 'I\'d like that entered into evidence. All of it. Especially the song.'],
    rookie: ['Is that... a training video? Nobody told me about this at the academy.', 'Is this a thing? Is this a normal thing?'],
    psychic: ['I knew that was going to happen. I said so this morning.', 'The spirits are... vibing, actually. That\'s new.'],
    legend: ['Forty-one years. That\'s a new one.', 'Ren used to hum that song. ...No he didn\'t. I don\'t know why I said that.'],
    fridge: ['I SAW NOTHING.', 'THAT WAS NOT ME.', '...'],
    tech: ['That\'s not going on my chart.', 'I am not paid enough for whatever that was.'],
    psych: ['Fascinating. Everyone saw that? ...Good. Good.', 'I\'m going to need to examine all of you now.'],
    celeste: ['I\'ll be including that in my motion.', 'My client had nothing to do with that. Write it down.']
  };
  function doggReact() {
    if (!S || S.done) return;
    var here = D.here(); if (!here.length) { listen(); return; }
    busy = true; U.busy(true, 'they\'re staring at the mirror...');
    var who = here.slice(0, 2), i = 0;
    (function next() {
      if (i >= who.length || !S || S.done) { here.forEach(function (q) { q.lookAt = 'you'; D.mood(q, D.ROLES[q.p.role] ? D.ROLES[q.p.role].moods[0] : 'calm'); }); log('note', '', 'the detectives stare at the mirror long after it goes dark'); setTimeout(listen, 400); return; }
      var d = who[i++], t = pick(DOGG[d.p.role] || DOGG.bad), dur = bark(d, t);
      setTimeout(next, dur * 1000 + 450);
    })();
  }
  var smoke = [], smokeUntil = 0, smokeAcc = 0;
  function drawSmoke(ctx) {
    for (var i = 0; i < smoke.length; i++) { var q = smoke[i]; var a = Math.max(0, q.a * (1 - q.t / q.life)); if (a <= 0.002) continue; var g = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r); g.addColorStop(0, 'rgba(196,204,186,' + a.toFixed(3) + ')'); g.addColorStop(1, 'rgba(196,204,186,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, q.r, 0, Math.PI * 2); ctx.fill(); }
  }
  function smokeTick(h) {
    if (performance.now() < smokeUntil) { smokeAcc += h; while (smokeAcc > 0.45) { smokeAcc -= 0.45; smoke.push({ x: rnd(100, 128), y: 26, vx: rnd(2, 7), vy: rnd(-1.5, 2.5), r: rnd(6, 10), a: rnd(0.1, 0.2), t: 0, life: rnd(7, 12) }); } }
    for (var i = smoke.length - 1; i >= 0; i--) { var q = smoke[i]; q.t += h; q.x += q.vx * h; q.y += q.vy * h; q.r += h * 3.2; if (q.t > q.life) smoke.splice(i, 1); }
  }
  /* ---------------- photographs for the paper: a detective's face (the file photo they'll run if his head goes),
     and the room the way you leave it (when you walk). cut out of the frame on screen */
  var portraits = {};
  function portrait(d) {
    try {
      if (!d || !d.g || d.g.cleared) return null; var hd = d.g.parts.head; if (!hd || hd.gone || !hd.attached) return null;
      var hr = ((hd.def && hd.def.r) || 9) * (G.S || 1), c0 = hd.body.position, s0 = cam.toScreen(c0.x, c0.y + hr * 0.7), k = cam.z * cam.dpr;
      var w = hr * 5.4 * k, h = w * 1.05, sx = s0.x * cam.dpr - w / 2, sy = s0.y * cam.dpr - h * 0.5;
      var c = document.createElement('canvas'); c.width = 240; c.height = 252; c.getContext('2d').drawImage(view, sx, sy, w, h, 0, 0, 240, 252);
      return c.toDataURL('image/jpeg', 0.8);
    } catch (e) { return null; }
  }
  function snapRoom() {
    try {
      var a = cam.toScreen(room.VX0 + 20, room.VY0 + 30), b = cam.toScreen(room.VX0 + room.VW - 20, room.VY0 + room.VH - 40);
      var sx = Math.max(0, a.x * cam.dpr), sy = Math.max(0, a.y * cam.dpr), w = Math.min(view.width - sx, (b.x - a.x) * cam.dpr), h = Math.min(view.height - sy, (b.y - a.y) * cam.dpr);
      if (w < 40 || h < 40) return null;
      var c = document.createElement('canvas'); c.width = 640; c.height = Math.round(640 * h / w); c.getContext('2d').drawImage(view, sx, sy, w, h, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', 0.76);
    } catch (e) { return null; }
  }

  /* ---------------- your lawyer: you asked, and somebody's on call */
  function lawyerStart(turn) {
    busy = true; U.busy(true, 'they\'re making a call...');
    var calls = 1;
    if (REC) { var rr = REC.load(); rr.lawyer = rr.lawyer || { calls: 0 }; rr.lawyer.calls++; calls = rr.lawyer.calls; REC.save(rr); }
    S.lawyer = { on: true, here: false, beat: 0, calls: calls };
    turn.lawyerAsked = true;
    if (PG && PG.void) PG.void('counsel');
    var d = D.here().filter(function (q) { return !q.p.civ; })[0], t = d ? LW.asked(d) : '', dur = 1.2;
    if (d) { dur = D.say(d, t); U.line({ tag: D.tag(d.p), text: t, dur: dur, col: TAGCOL[d.key] }); log('det', D.tag(d.p), t, !S.recorder); D.mood(d, d.p.role === 'truecrime' ? 'amused' : 'annoyed'); turn.reply = { lines: [{ who: d.key, say: t, do: 'none' }] }; }
    setTimeout(function () {
      if (!S || S.done) return;
      note('they leave you alone with the clock for forty minutes');
      var dets = D.here().filter(function (q) { return !q.p.civ; }); dets.forEach(function (q, i) { q.home = q.post = dets.length > 1 ? [168, 254][i] : 214; D.setPose(q, 'cross'); q.lookAt = { x: room.door.cx, y: 130 }; });
      setTimeout(function () {
        if (!S || S.done) return;
        S.lawyerP = LW.profile(calls);
        var dl = D.enter(S.lawyerP, 'L');
        dets.forEach(function (q, i) { q.home = q.post = dets.length > 1 ? [168, 254][i] : 214; });
        if (dl) { dl.home = dl.post = 372; dl.held = 'case'; D.mood(dl, 'amused'); }
        S.lawyer.here = true;
        log('note', '', 'Barry Glick, attorney at law, comes in');
        if (CC) CC.shot('glick', { dur: 3 });
        setTimeout(function () {
          if (!S || S.done) return;
          var hp = dl && dl.g && dl.g.parts.handR; T.cardSlide(hp && !hp.gone ? hp.body.position.x : 360);
          note('Barry Glick slaps a business card on the table');
          dets.forEach(function (q) { q.lookAt = 'you'; });
          var t2 = { lawyer: 'arrive', you: null, notes: [], lawyerBeat: 1 }; S.lawyer.beat = 1; S.turns.push(t2);
          ask();
        }, 2700);
      }, 2400);
    }, dur * 1000 + 600);
  }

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
    var dt = now - last; last = now; if (dt > 250) dt = 250; frameK = dt * 0.06;
    acc += dt; var n = 0;
    while (acc >= STEP && n < 3) { step(); acc -= STEP; n++; }
    if (n >= 3) acc = 0;
    var h = dt / 1000;
    room.tick(h); T.tick(h); D.tick(h);
    if (TR.sfx && TR.sfx.frame) TR.sfx.frame();
    if (cam.closeUntil && performance.now() > cam.closeUntil) { cam.closeUntil = 0; cam.zkT = 1; cam.fxT = W / 2; }
    /* on a narrow screen, the camera goes where the people are */
    if (cam.narrow && !cam.closeUntil && !(S && S.failCode)) { var mv = D.list.filter(function (d) { return d.state === 'entering' || d.state === 'walkout' || d.state === 'leaving'; })[0]; cam.fxT = mv ? BODYX(mv) : T.over() ? T.handsAt().x : W / 2; }
    else if (!cam.closeUntil && T.over() && !(S && S.failCode)) cam.fxT = W / 2 + (T.handsAt().x - W / 2) * 0.5;
    if (KY) KY.tick(h);
    if (GN) GN.tick(h);
    camUpdate(h);
    draw();
    if (CC) CC.frame();
    if (EV) EV.tick();
    idleTick();
    clockTick();
    smokeTick(h);
    if ((doggN += dt) > 330) { doggN = 0; doggTick(); }
  }
  var doggN = 0;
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
    /* stage 4a's share of the case: the tape, tonight's weather and interruptions, the rights, the evidence, the keys */
    if (S.photos) S.photos.forEach(function (ph, i) { ph.n = i + 1; });
    if (!S.confessions) S.confessions = []; if (!S.extraCharges) S.extraCharges = [];
    setTable();
    try { TP.init(S); EV.init(S); RC.init(S); KY.init(S); if (S.moments && CC) CC.moments = S.moments.slice(); } catch (e) { G.err('4a.init', e); }
    /* stage 4b's share: how much of each of them is left, the history between them, the rookie's tape, the refrigerator */
    try { if (PE) PE.init(S); if (TP && TP.show) TP.show(); } catch (e) { G.err('4b.init', e); }
    if (S.force && S.force.pen) { T.props.pen.here = true; S.force.pen = false; }
    /* stage 4c's share: the gun, Lt. Voss, the quiet one; the tape starts empty every night */
    try { if (REEL) REEL.reset(); if (GN) GN.init(S); if (VS) VS.init(S); if (VG) VG.init(S); } catch (e) { G.err('4c.init', e); }
    document.body.classList.add('lit');
    if (window.ensureAudioContext) ensureAudioContext();
    requestAnimationFrame(function (t) { last = t; frame(t); });
    tell({ interro: 'ready', id: S.id });
    U.busy(true, '...');
    /* out of the white */
    setTimeout(function () { U.white(false, 1600); }, 120);
    if (S.resumed) {
      spawnPresent(true);
      if (KY) KY.init(S);
      if (S.lawyer && S.lawyer.here && S.lawyerP && !S.lawyer.out) { var dl0 = D.spawn(S.lawyerP, 'L', 372); if (dl0) { dl0.home = dl0.post = 372; dl0.held = 'case'; } var dz = D.here().filter(function (q) { return !q.p.lawyer; }); dz.forEach(function (q, i) { q.home = q.post = dz.length > 1 ? [168, 254][i] : 214; }); T.cardSlide(372); T.card.t = 1; }
      /* stage 4b: Ms. Moreau, still in her chair; Dr. Halloway, mid-session; a polygraph nobody finished */
      if (S.cel && S.cel.here && CEL) { var dc0 = D.spawn(CEL.profile(), 'C', 372); if (dc0) { dc0.home = dc0.post = 372; dc0.held = 'case2'; } var dz2 = D.here().filter(function (q) { return !q.p.civ && !q.p.lawyer; }); dz2.forEach(function (q, i) { q.home = q.post = dz2.length > 1 ? [168, 254][i] : 214; }); T.cardSlide(372, 'celeste'); T.card.t = 1; }
      if (S.psych && S.psych.here && PS) { var dp0 = D.spawn(PS.profile(), 'P', 280); if (dp0) { dp0.home = dp0.post = 280; dp0.held = 'pad'; } PS.blot(S.psych.beat || 1); }
      if (S.poly && S.poly.on) { S.poly.on = false; S.poly.done = true; S.poly.result = 'void'; S.poly.voided = 'left'; S.poly.phase = 'done'; }
      S.log.slice(-2).forEach(function (l) { if (l.kind === 'det') U.line({ tag: l.tag, text: l.text, dur: 0.01 }); });
      /* he quit, you were alone with the door open, and you left: the captain made up his mind while you were gone */
      if (S.quit && S.quit.alone && !S.present.some(function (k) { return S.keys[k]; })) {
        setTimeout(function () { EV.captain(['...You came BACK? Cut him loose. Somebody. Anybody.', 'Nobody in there? Then cut him loose. I\'m not paying overtime for an empty room.'], 300, function () { end('walk', { lines: [{ who: null, say: 'Cut him loose.' }], byTag: 'CAPT. HALLORAN', why: 'resign' }); }); }, 1900);
        return;
      }
      setTimeout(function () {
        if (GN && GN.out() || VS && VS.on()) return listen();
        var d = D.here().filter(function (q) { return !q.p.civ && !q.p.lawyer; })[0] || D.here()[0]; if (!d) return listen();
        var t = d.p.role === 'psych' ? 'Ah. You\'re back. Where were we.' : d.p.role === 'celeste' ? 'Sit down. You\'re still not talking.' : pick(['Where were we.', 'Welcome back. Sit down.', 'Thought you could leave? Sit.', 'Look who\'s back. We didn\'t go anywhere.']);
        var dur = bark(d, t);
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
  /* ---------------- what the other stage-4a pieces get to do to the night */
  TR.irx = {
    S: function () { return S; }, notes: notes, note: note, noteOnce: noteOnce, mark: mark, bark: bark, line: function (o) { return U.line(o); },
    log: function (kind, tag, text, off, extra) { return log(kind, tag, text, off, extra); }, save: save, charge: charge, busy: function () { return busy; },
    setBusy: function (on, why) { if (on) { busy = true; U.busy(true, why || ''); } else if (!(EV && EV.alone) && !(PE && PE.alone) && !S.done) { busy = false; U.busy(false); } },
    /* stage 4b: put the turn on the table to them now (the polygraph, the doctor, Ms. Moreau); is there a confession on tape */
    ask: function () { ask(); }, onTape: function () { return confessOnTape(); },
    red: function (k) { redK = Math.max(redK, k || 1); }, watchers: watchers, bang: doBang, endKeys: endKeys,
    endNow: function (v, r) { end(v, r); },
    /* stage 4c */
    die: function (how, by) { die(how, by); }, endHostage: function (v) { endHostage(v); }, portraits: function () { return portraits; },
    /* the table's gone over and you with it */
    onFloor: function () { cam.floorT = 1; cam.closeUntil = 0; cam.zkT = 1; },
    /* dragged back in from the bullpen: cuffed to the bar again, the detectives in their places */
    backInRoom: function () {
      U.lock(false); U.busy(true, '...'); busy = true;
      var keys = S.present.filter(function (k) { return S.keys[k]; }), posts = keys.length > 1 ? D.posts.pair : D.posts.solo;
      if (!(EV && EV.alone)) keys.forEach(function (k, i) { if (!D.get(k)) { var d = D.spawn(S.keys[k], k, posts[Math.min(i, posts.length - 1)]); if (d) { d.home = d.post = posts[Math.min(i, posts.length - 1)]; } } });
      room.closeDoor();
    }
  };
  /* the test hooks: drive it without the network */
  TR.interro = { S: function () { return S; }, say: youSay, fail: fail, end: end, play: play, closeUp: closeUp, busy: function () { return busy; }, dogg: function (on) { dogg.forced = on == null ? null : !!on; doggTick(); }, portraits: function () { return portraits; }, paper: function (k) { paper(k); }, smoke: function () { return smoke.length; },
    /* stage 4a */
    after: afterExchange, cut: function (c) { return EV.cut(c || 'wiring'); }, run: function (k) { busy = true; U.busy(true, ''); EV.run(k, function () { save(); listen(); }); }, flip: function (key) { var d = D.get(key || 'A') || D.here()[0]; if (d) { D.act(d, 'flip_table'); return EV.flipFrom(d); } return 0; },
    loom: function (key) { var d = D.get(key || 'A') || D.here()[0]; if (d) return D.act(d, 'loom'); }, slide: function (what, near, key) { var d = D.get(key || 'A') || D.here()[0]; if (d) return D.act(d, near === false ? 'pull_away' : 'slide_near', { what: what || 'coffee' }); },
    endKeys: function (m) { endKeys(m || 'walk'); }, status: function () { return AI.status(S); }, system: function () { return AI.system(S); }, cam: function () { return cam; }, draw: draw, listen: listen,
    /* stage 4b */
    bark: function (key, text) { var d = D.get(key || 'A'); return d ? bark(d, text) : 0; }, ask: function () { ask(); },
    /* stage 4c */
    gun: function (kind, from, out) { GN.give(kind || 'pistol', from || 'holster', { owner: 'A', ownerName: S.keys.A ? D.name(S.keys.A) : '', out: false }); if (out) GN.pull(); return S.gun; },
    pull: function () { GN.pull(); }, fire: function (what, key) { var d = key ? D.get(key) : null; GN.fire(what === 'det' ? { k: 'det', d: d || D.here()[0], part: 'chest' } : { k: what || 'light' }, { x: room.mirror.x0 + 90, y: 110 }); },
    hostage: function (key) { S.cuffs = 'off'; var d = D.get(key || 'A') || D.here()[0]; if (!GN.out()) GN.pull(); GN.takeHostage(d); }, putDown: function () { GN.putDown(); }, breach: function (how) { GN.breach(how || 'door'); },
    vig: function (how) { VG.start(how); }, die: function (how, by) { die(how || 'swat', by || 'Precinct 9 SWAT'); }, tape: function () { tape(); }, reel: function () { return REEL; }, paperKind: function (k) { paper(k); } };
  boot();
})();
