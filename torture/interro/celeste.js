/* ============================================================
   INTERROGATION ROOM 2, stage 4b: Celeste Moreau.

   "a lawyer" still gets you Barry Glick. "get me Celeste" gets you
   the best defense attorney in Marlow. you hear of her before you
   ever need her: the sidebar in the paper (MOREAU GETS ANOTHER ONE
   OFF), the way the detectives say her name.

   she takes every other case (the one after hers, her office says
   she's in court), and she has one rule: no confession on tape.
   "You confessed. On tape. Call Barry."

   when she comes: a sharp suit, a briefcase full of files that are
   all real, and the detectives go quiet. "My client is done
   talking." then she reads the night back to them, every hole in
   it: the rights nobody read, how long the tape was off, the flip,
   the dark, the evidence somebody wrecked, the polygraph, the
   table on its side. the game counts the holes. enough of them and
   you walk out with her; fewer, and she gets charges dropped and
   years taken off, where Barry would have added ten.

   she and Barry went to law school together. he takes it hard.
   her card is heavy stock: no name on it, no slogan, a phone
   number.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var CEL = TR.celeste = {};
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here'; }); }
  function forced(k) { var s = S(); return !!(s && s.force && s.force[k]); }

  CEL.profile = function () {
    var p = {
      id: 'CELESTE', first: 'Celeste', last: 'Moreau', civ: true, counsel: true, role: 'celeste', female: true, age: 46, years: 19, rank: 'Attorney', noKeys: true,
      temper: 2, swear: 1, voice: 'low, even, precise; never hurries, never repeats herself; calls the detectives by their rank and last name', tactics: [], tell: { t: 'none anybody has found', vis: null }, backstory: [],
      skin: [22, 46, 52], pitch: 168, met: [], dispName: 'Celeste Moreau', tagName: 'MS. MOREAU (YOUR LAWYER)'
    };
    p.look = {
      hair: { col: '#16100c', gray: 0.05, style: 'bun' }, facial: null, glasses: null, shirt: '#f4f1ea', pants: '#1c1c22', jacket: '#1c1c22',
      rolled: false, holster: false, tie: null, watch: 'gold', ring: false, badge: null, suspenders: false, vest: null, tattoo: null, pearls: true, pearlEar: true
    };
    return p;
  };

  /* ---------------- asked for by name */
  CEL.wants = function (t) {
    t = String(t || '').toLowerCase();
    if (/\b(don'?t|no|not|never)\b[^.!?]{0,12}\b(celeste|moreau)\b/.test(t)) return false;
    return /\b(celeste|moreau)\b/.test(t) && (/\b(get|call|want|bring|need|where|i'?ll take|send for|phone|ring)\b/.test(t) || t.trim().split(/\s+/).length <= 4);
  };
  /* is she free: the case after one of hers, she's in court. confessed on tape, she won't come at all */
  CEL.check = function () {
    var s = S(), x = X(); if (forced('celeste')) return 'ok';
    if (x.onTape && x.onTape()) return 'confessed';
    try { var rr = TR.rec.load(), a = TR.rec.find(rr, s.id), prev = a ? rr.arrests.filter(function (q) { return q.n === a.n - 1; })[0] : null; if (prev && prev.celeste) return 'court'; } catch (e) {}
    return 'ok';
  };
  var DREAD = {
    bad: ['...Moreau. You want MOREAU.', 'Oh, you son of a... Moreau? Fine. FINE.'], good: ['...Celeste Moreau? Oh. Oh, no.', 'Okay. Okay. I\'ll... make the call.'],
    burned: ['Twenty years and I still hate that name.', '...Of course you do.'], book: ['You are requesting Ms. Moreau. Noted. ...God help us.', 'The suspect requests counsel. Specifically, Ms. Moreau. I will make the call.'],
    dirty: ['Heh. Moreau. You got money I don\'t know about?', '...Moreau. Okay. Nobody touch anything.'], truecrime: ['Celeste MOREAU? Oh my god. Can I get her on the podcast?', 'THE Celeste Moreau? She\'s a legend. I mean. She\'s the enemy. But a legend.'],
    rookie: ['Who\'s Celeste? ...Why is everybody looking at me like that?'], legend: ['...Moreau. She got Ren out of here too, you know.'], psychic: ['Oh dear. Her aura is terrifying.'], fridge: ['...']
  };
  CEL.start = function (turn) {
    var s = S(), x = X(), st = CEL.check();
    x.setBusy(true, 'they\'re making a call...');
    var d = dets().filter(function (q) { return !q.p.fridge; })[0] || dets()[0];
    turn.celeste = st;
    var t = d ? pick(DREAD[d.p.role] || DREAD.burned) : '', dur = d ? x.bark(d, t, { mood: 'nervous' }) : 0.5;
    if (d) turn.reply = { lines: [{ who: d.key, say: t, do: 'none' }] };
    s.celAsks = (s.celAsks || 0) + 1;
    /* Barry, if he's here, takes it hard */
    var gl = D.get('L');
    if (gl && s.lawyer && s.lawyer.here && st === 'ok') {
      setTimeout(function () {
        if (!S() || S().done) return;
        var gt = x.bark(gl, pick(['Celeste? ...We went to law school together. She was top of the class. I was also in the class.', 'Moreau? Oh, that\'s... that\'s great. That\'s great. Good for her. Good for you. I\'ll just... go.']), { mood: 'sad' });
        setTimeout(function () { if (gl.g && !gl.g.cleared) D.leave(gl); s.lawyer.here = false; s.lawyer.on = false; s.lawyer.fired = true; s.present = s.present.filter(function (k) { return k !== 'L'; }); x.note('Barry Glick picks up his briefcase and leaves. He leaves his card'); }, gt * 1000 + 300);
      }, dur * 1000 + 300);
      dur += 6;
    }
    setTimeout(function () {
      if (!S() || S().done) return;
      if (st !== 'ok') {
        var back = st === 'court' ? pick(['Her office says she\'s in court. All week. Huh. Shame.', 'She\'s in court. Took your last one, didn\'t she? Doesn\'t do two in a row.']) : pick(['She says... and I\'m quoting... "You confessed. On tape. Call Barry."', 'Her office called back. "He confessed on tape. Tell him to call Barry."']);
        var d2 = dets()[0], dd = d2 ? x.bark(d2, back, { delay: 1600, mood: st === 'court' ? 'smug' : 'amused' }) : 0;
        x.note('they make the call');
        turn.notes.push(st === 'court' ? 'he asked for Celeste Moreau. Her office says she is in court (she took his last case and never takes two in a row). The detectives are relieved' : 'he asked for Celeste Moreau. She refused: he confessed on tape, and that is her one rule. "Call Barry"');
        setTimeout(function () { if (!S() || S().done) return; X().ask(); }, 1600 + dd * 1000 + 500);
        return;
      }
      s.cel = { on: true, here: false, beat: 0, holes: [], score: 0, outcome: null };
      /* a test in progress is over the moment she's on her way */
      if (TR.poly && TR.poly.void) TR.poly.void('counsel');
      try { var rr = TR.rec.load(); rr.celeste = rr.celeste || { count: 0, walks: 0, deals: 0 }; rr.celeste.count++; TR.rec.save(rr); s.cel.n = rr.celeste.count; } catch (e) {}
      x.note('they make the call. twenty minutes. nobody says anything');
      var ds = dets(); ds.forEach(function (q, i) { q.home = q.post = ds.length > 1 ? [168, 254][i] : 214; D.setPose(q, 'cross'); q.lookAt = { x: room.door.cx, y: 130 }; });
      setTimeout(function () {
        if (!S() || S().done) return;
        var dc = D.enter(CEL.profile(), 'C');
        if (dc) { dc.home = dc.post = 372; dc.held = 'case2'; D.mood(dc, 'calm'); }
        s.cel.here = true; s.present.push('C');
        ds.forEach(function (q) { D.mood(q, 'nervous'); });
        x.log('note', '', 'Celeste Moreau, attorney at law, comes in');
        if (TR.cctv) TR.cctv.shot('celeste', { dur: 3 });
        setTimeout(function () {
          if (!S() || S().done) return;
          var hp = dc && dc.g && dc.g.parts.handR; T.cardSlide(hp && !hp.gone ? hp.body.position.x : 360, 'celeste');
          x.note('Celeste Moreau lays a card on the table. there\'s nothing on it but a phone number');
          ds.forEach(function (q) { q.lookAt = 'you'; });
          CEL.score();
          var t2 = { celeste: 'arrive', you: null, notes: [], celBeat: 1 }; s.cel.beat = 1; s.turns.push(t2);
          X().ask();
        }, 2600);
      }, 2400);
    }, dur * 1000 + 600);
  };
  CEL.here = function () { var s = S(); return !!(s && s.cel && s.cel.here); };

  /* ---------------- the holes in their night, and how many */
  CEL.score = function () {
    var s = S(), h = [], add = function (k, n, t) { h.push({ k: k, n: n, t: t }); };
    var r = s.rights || {};
    if (r.read == null) add('rights', 3, 'Nobody read him his rights. Not once.');
    else if (r.late) add('rights', 2, 'You read him his rights at exchange ' + r.read + ', after he had to ask for them.');
    var off = s.log.filter(function (l) { return l.off && (l.kind === 'det' || l.kind === 'you'); }).length;
    if (off >= 3) add('tape', off >= 10 ? 2 : 1, 'Your tape was off for ' + Math.max(4, Math.round(off * 1.4)) + ' minutes of it' + (s.tape && s.tape.flips ? ', counting the flip' : '') + '.');
    if (s.tape && s.tape.state === 'broken') add('snapped', 2, 'Your tape is in pieces.');
    if (s.tape && (s.tape.dead || s.tape.deadFound != null)) add('rookie', 2, 'Your new detective never pressed record.');
    if (s.tape && s.tape.over) add('over', 2, 'Somebody recorded over side A.');
    if (s.power && s.power.cuts) add('dark', 1, 'You questioned him in the dark.');
    if (s.flipped) add('table', 2, 'One of you flipped a steel table. On camera.'); else if (s.flipTry) add('table', 1, 'One of you tried to flip a bolted-down table.');
    if (s.ev && s.ev.log && s.ev.log.length >= 2) add('evidence', 1, 'Half your evidence is soaked, torn, or eaten.');
    if (s.poly && s.poly.result === 'ndi') add('poly', 2, 'Your own polygraph cleared him.'); else if (s.poly && (s.poly.voided === 'coffee' || s.poly.voided === 'power')) add('poly', 1, 'Your polygraph is broken, and so is your chart.');
    if (s.caught && s.blackEye) add('eye', 1, 'My client has a black eye he did not walk in with.');
    if (s.quit) add('quit', 1, 'Your detective quit halfway through. I have the time written down.');
    if (s.hist && s.hist.done === 'storm') add('storm', 1, 'One of you stormed out over a personal matter.');
    if (Object.keys(s.keys).some(function (k) { return s.keys[k].role === 'psychic'; })) add('psychic', 1, 'You brought a psychic.');
    if (s.malinger) add('malinger', 0, 'And I read the psychiatrist\'s note. Cute.');
    if ((s.claims || []).length < 2) add('thin', 1, 'Your file is mostly blank forms.');
    var n = 0; h.forEach(function (x) { n += x.n; });
    s.cel.holes = h; s.cel.score = n;
    s.cel.outcome = forced('celestewalk') ? 'walk' : forced('celestedeal') ? 'deal' : n >= 5 ? 'walk' : 'deal';
    return s.cel;
  };

  /* ---------------- whoever plays her */
  CEL.prompt = function (s) {
    var c = s.cel, holes = c.holes.filter(function (h) { return h.n > 0 || h.k === 'malinger'; }).map(function (h) { return '- ' + h.t; }).join('\n') || '- (almost nothing: they did this by the book)';
    return 'CELESTE MOREAU (key "C") is in the room: his lawyer, the best defense attorney in Marlow. Sharp charcoal suit, pearls, a black briefcase full of files that are all real. Low voice, precise, never hurries, never repeats herself. The detectives are afraid of her and it shows (they get quiet, polite, they say "counselor"). She went to law school with Barry Glick and does not mention it. She shuts the questioning down the moment she sits: "My client is done talking." She tells HIM to stop talking too, if he talks. Then she reads their night back to them, hole by hole, using ONLY these (do not invent others):\n' + holes + '\n' + (c.beat >= 2 ? 'THIS IS HER LAST BEAT: she reads the holes back now, coldly, then ' + (c.outcome === 'walk' ? 'tells them to cut him loose, or she takes all of it to a judge and reads it out loud. The detectives fold. verdict "walk".' : 'makes them a deal: charges dropped and years off, or she takes it to a judge. The detectives take the deal. verdict "jail" (it is a deal: say so).') : 'This is her first beat: she arrives, sits, says her client is done talking, and lets them sweat. verdict "".') + ' Lines from her are "who": "C"; the detectives can answer, briefly.';
  };
  CEL.script = function (s, beat, you) {
    var c = s.cel, ds = dets(), d = ds[0], lines = [], v = '';
    if (beat <= 1) {
      lines.push({ who: 'C', say: 'My client is done talking.', do: 'none' });
      lines.push({ who: 'C', say: pick(['Celeste Moreau. Sit down, detective. You\'ll want to be sitting down.', 'You know who I am. Let\'s not do the part where you pretend you don\'t.']), do: 'stare' });
      if (d) lines.push({ who: d.key, say: pick(['...Counselor.', '...Ms. Moreau.', 'Oh, come on.']), do: 'none' });
      if (you) lines.splice(1, 0, { who: 'C', say: 'That includes to me. Not a word.', do: 'none' });
    } else {
      var hs = c.holes.filter(function (h) { return h.n > 0; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 3);
      if (!hs.length) lines.push({ who: 'C', say: 'You did this by the book. I\'m almost impressed.', do: 'none' });
      hs.forEach(function (h) { lines.push({ who: 'C', say: h.t, do: 'none' }); });
      if (c.outcome === 'walk') { lines.push({ who: 'C', say: pick(['Cut him loose. Or I take all of this to Judge Achterberg and we read it out loud together.', 'So here\'s what happens now. He walks out with me, and nobody ever says the word "tape" again.']), do: 'none' }); if (d) lines.push({ who: d.key, say: pick(['...Get him out of here.', '...Go. Both of you. Go.']), do: 'none' }); v = 'walk'; }
      else { lines.push({ who: 'C', say: pick(['Here\'s what happens. The charges you can\'t prove go away, and the rest we talk about with years taken off. Or I take this to a judge.', 'You drop what you can\'t make stick, and we discuss the rest at a discount. Now.']), do: 'none' }); if (d) lines.push({ who: d.key, say: pick(['...Fine. Fine.', '...We\'ll take the deal.']), do: 'none' }); v = 'jail'; }
    }
    return { lines: lines, verdict: v, claims: [], charges: s.charges.slice(), suspicion: s.suspicion, mood: {}, photo: 0 };
  };
  CEL.status = function (s) {
    if (!s.cel) return (s.celAsks ? ['He asked for Celeste Moreau tonight and did not get her.'] : []);
    if (s.cel.here) return [];
    return [];
  };
  /* what she gets taken off, for the judge */
  CEL.deal = function (s) {
    var c = s && s.cel; if (!c || c.outcome !== 'deal') return null;
    /* the same sums the record uses to reopen the sentence later */
    if (TR.rec && TR.rec.celDeal) return TR.rec.celDeal({ celeste: { outcome: 'deal', score: c.score, holes: (c.holes || []).length } });
    return { drop: Math.min(2, Math.max(1, Math.floor(c.score / 2))), off: Math.max(12, c.score * 18 + 12), holes: c.holes.length };
  };
})();
