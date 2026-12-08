/* ============================================================
   INTERROGATION ROOM 2, stage 4b: insanity, and Dr. Halloway.

   act unhinged (talk to the fridge, bark, insist you're Ren,
   answer in rhyme) and enough of it gets them on the phone to the
   psychiatrist. Dr. Ingrid Halloway: tweed, a yellow legal pad,
   sixty-one, has seen every kind of faking there is. the
   detectives wait outside.

   she shows you inkblots (each one drawn fresh, mirror-perfect)
   and asks what you see; her questions are built to catch faking.
   at the end she writes one of three things. unfit: Marlow State
   Hospital, a walk with an asterisk. faking: "malingering" in the
   file and the detectives back in, angrier. and now and then she
   decides the detective is the one who needs help, and takes him
   with her.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var PS = TR.psych = {};
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here'; }); }
  function forced(k) { var s = S(); return !!(s && s.force && s.force[k]); }
  var TAGCOL = '#c8b49a';

  PS.profile = function () {
    var p = {
      id: 'PSYCH', first: 'Ingrid', last: 'Halloway', civ: true, role: 'psych', female: true, age: 61, years: 30, rank: 'Consulting psychiatrist', noKeys: true,
      temper: 1, swear: 0, voice: 'dry, unhurried, clinical, faintly amused, never raises her voice', tactics: [], tell: { t: 'underlines something on her pad when she has caught you', vis: null }, backstory: [],
      skin: [24, 40, 70], pitch: 172, met: [], dispName: 'Dr. Halloway', tagName: 'DR. HALLOWAY (PSYCHIATRIST)'
    };
    p.look = {
      hair: { col: '#8a8078', gray: 0.85, style: 'bun' }, facial: null, glasses: 'wire', shirt: '#e8e0d0', pants: '#3a3228', jacket: '#7a6a4a', tweed: true,
      rolled: false, holster: false, tie: null, watch: 'gold', ring: false, badge: null, suspenders: false, vest: null, tattoo: null, pearlEar: true
    };
    return p;
  };

  /* ---------------- unhinged: what counts */
  var KINDS = [
    ['barking', /\b(woof+|bark(s|ing)?|arf+|ruff+|grr+|awoo+|yip+|bow ?wow)\b/i, 1],
    ['meowing', /\b(meo+w|mew|purr+|hiss+)\b/i, 1],
    ['talking to the fridge', /\b((hey|hi|hello|listen|sorry|thanks|thank you|talk to|tell|ask) (the |my |you )?(fridge|refrigerator|frigidaire)|fridge,|^fridge\b|mr\.? fridge)/i, 1],
    ['insisting he is Ren', /\b(i('?m| am) ren|my name('?s| is) ren|call me ren|it'?s me,? ren|i('?m| am) the real ren|ren is me|i survived (the )?38)\b/i, 2],
    ['hearing voices', /\b(the voices|voices (say|said|told|tell)|they told me to|the walls (talk|are talking|told)|lizard (people|men)|chip in my (head|brain|teeth)|i('?m| am) (god|jesus|the devil|a ghost|invisible|dead)|the moon told|the birds (told|are|know))\b/i, 2],
    ['making robot noises', /\b(beep+|boop+|bzzt+|bleep|blorp|does not compute)\b/i, 1],
    ['singing', /\b(la la|fa la|tra la|do re mi)\b|♪|♫/i, 1],
    ['talking gibberish', /(\w)\1{4,}|\b[bcdfghjklmnpqrstvwxz]{6,}\b/i, 1],
    ['talking to the mirror', /\b(mirror|glass),? (who|tell me|what)|\bmirror mirror\b/i, 1]
  ];
  /* a rhyme: two clauses whose last words end the same way (and aren't the same word) */
  function rhymes(t) {
    var parts = String(t).toLowerCase().split(/[.,;!?\n\/]+|\band\b|\bbut\b/).map(function (c) { return c.trim(); }).filter(Boolean);
    var ends = parts.map(function (c) { var w = c.split(/\s+/); return (w[w.length - 1] || '').replace(/[^a-z]/g, ''); }).filter(function (w) { return w.length >= 3; });
    for (var i = 0; i < ends.length; i++) for (var j = i + 1; j < ends.length; j++) { var a = ends[i], b = ends[j]; if (a !== b && a.slice(-3) === b.slice(-3)) return true; if (a !== b && a.length >= 4 && b.length >= 4 && a.slice(-2) === b.slice(-2) && /[aeiouy]/.test(a.slice(-3, -1))) return true; }
    return false;
  }
  PS.unhinged = function (t) {
    t = String(t || ''); if (!t) return null;
    for (var i = 0; i < KINDS.length; i++) if (KINDS[i][1].test(t)) return { kind: KINDS[i][0], w: KINDS[i][2] };
    if (rhymes(t) && t.split(/\s+/).length >= 6) return { kind: 'answering in rhyme', w: 1 };
    return null;
  };
  PS.onYou = function (turn, t) {
    var s = S(); if (!s || s.done || s.psych && (s.psych.here || s.psych.on)) return;
    var u = PS.unhinged(t); if (!u) return;
    s.psych = s.psych || { score: 0, acts: [], verdict: null, called: false };
    s.psych.score += u.w; s.psych.acts.push(u.kind); if (s.psych.acts.length > 8) s.psych.acts.shift();
    turn.notes.push('he is acting unhinged (' + u.kind + ')' + (s.psych.score >= 4 && !s.psych.called ? '. That makes ' + s.psych.acts.length + ' times tonight: you could call the department psychiatrist (do "psych")' : ''));
  };
  /* they called her (do "psych"), or the game does once it's been enough */
  PS.order = function (d) { var s = S(); s.psych = s.psych || { score: 0, acts: [], verdict: null, called: false }; if (s.psych.called || s.psych.verdict || s.lawyer && s.lawyer.here || s.cel && s.cel.here || s.poly && s.poly.on) return false; s.psych.called = true; s.psych.by = d ? d.key : null; s.psych.pending = true; return true; };
  PS.after = function (next) {
    var s = S(); if (!s || s.done || !s.psych || s.psych.verdict) return next();
    var p = s.psych;
    if (p.here) return next();
    if (!p.called && p.score >= (forced('psych') ? 1 : 4) && !(s.lawyer && s.lawyer.here) && !(s.cel && s.cel.here) && !(s.poly && s.poly.on) && dets().length && (p.score >= 5 || forced('psych') || Math.random() < 0.5)) {
      var d = dets().filter(function (q) { return !q.p.fridge; })[0] || dets()[0];
      p.called = true; p.by = d ? d.key : null; p.pending = true;
      var dur = d ? X().bark(d, pick(['Okay. That\'s it. I\'m calling Halloway.', 'Get the shrink down here. Now.', 'Nope. I\'m not doing this. Somebody call the psychiatrist.']), { delay: 300 }) : 0;
      setTimeout(function () { start(next); }, dur * 1000 + 900);
      return;
    }
    if (p.pending) return start(next);
    next();
  };

  /* ---------------- her session */
  function start(next) {
    var s = S(), x = X(), p = s.psych;
    p.pending = false; p.on = true; p.beat = 0; p.blots = [0, 0, 0, 0].map(function () { return Math.floor(Math.random() * 1e9); }); p.answers = [];
    x.setBusy(true, 'they\'re calling somebody...');
    x.note('they call the department psychiatrist. the detectives step outside to wait');
    p.out = dets().map(function (q) { return q.key; });
    p.out.forEach(function (k) { var d = D.get(k); if (d) D.leave(d); });
    s.present = s.present.filter(function (k) { return p.out.indexOf(k) < 0; });
    if (TR.cctv) setTimeout(function () { TR.cctv.shot('psych', { dur: 2.6 }); }, 4200);
    setTimeout(function () {
      if (!S() || S().done) return;
      x.note('you sit alone for a while. then the door');
      var d = D.enter(PS.profile(), 'P');
      if (d) { d.home = d.post = 280; d.held = 'pad'; D.mood(d, 'calm'); }
      p.here = true; s.present.push('P');
      x.log('note', '', 'Dr. Ingrid Halloway, the department psychiatrist, comes in');
      setTimeout(function () {
        if (!S() || S().done) return;
        p.beat = 1;
        var t2 = { psych: 'arrive', you: null, notes: ['Dr. Halloway has just come in and sat down. The detectives are outside. Introduce yourself, mention what they told you he has been doing (' + (p.acts.slice(-2).join(', ') || 'acting strangely') + '), and show him the first inkblot'], psychBeat: 1 };
        s.turns.push(t2);
        PS.blot(1);
        x.ask();
      }, 2600);
    }, 3200);
  }
  PS.here = function () { var s = S(); return !!(s && s.psych && s.psych.here); };
  /* your answer in her session: kept for her, and the next plate comes up after she's answered */
  PS.onBeat = function (turn, t) {
    var s = S(), p = s.psych; p.beat++; turn.psychBeat = p.beat; p.answers.push(t || '(silence)'); if (p.answers.length > 8) p.answers.shift();
    PS.blot(0);
  };
  /* the verdict, hers: unfit, faking, or (now and then) the detective */
  PS.decide = function (r) {
    var s = S(), p = s.psych;
    if (p.verdict) return p.verdict;
    var v = r && (r.verdict === 'unfit' || r.verdict === 'faking') ? r.verdict : null;
    if (!v) {
      var acts = p.acts.length, theatrical = p.answers.filter(function (a) { return /\b(blood|death|murder|kill|satan|devil|guts|knife|corpse)\b/i.test(a); }).length;
      var agreed = p.answers.filter(function (a) { return /^\s*(yes|yeah|yep|totally|all the time|definitely|always)\b/i.test(a); }).length;
      var pu = clamp(0.3 + acts * 0.05 - theatrical * 0.12 - agreed * 0.1 - (s.confessed ? 0.15 : 0), 0.08, 0.7);
      v = Math.random() < pu ? 'unfit' : 'faking';
    }
    if (forced('psychunfit')) v = 'unfit'; if (forced('psychfake') || forced('psychflip')) v = 'faking';
    /* the flip only ever comes out of a "he's faking": she's already decided he isn't the problem */
    if (v === 'faking' && (forced('psychflip') || Math.random() < 0.15) && !forced('psychfake')) v = 'flip';
    p.verdict = v;
    return v;
  };
  PS.verdictLines = function (v) {
    if (v === 'unfit') return [pick(['I\'ve seen enough. He isn\'t fit to be questioned. I\'m recommending Marlow State.', 'He\'s not performing. That\'s the problem. Marlow State, tonight.'])];
    if (v === 'faking') return [pick(['He\'s faking. Badly. My nephew does a better one.', 'Malingering. That\'s the word I\'m writing down. Malingering.'])];
    return [pick(['Detective? A word. ...Actually, a few weeks. Bring your toothbrush.', 'I\'m not worried about him. I\'m worried about the one who brought him in.'])];
  };
  /* after she's said it: unfit ends the night; faking brings them back in; the flip takes one of them away */
  PS.resolve = function (r, done) {
    var s = S(), x = X(), p = s.psych, v = p.verdict, d = D.get('P');
    PS.blot(0);
    if (v === 'unfit') { setTimeout(function () { x.endNow('unfit', { lines: [{ who: 'P', say: (r.lines[r.lines.length - 1] || {}).say || 'Marlow State.' }], why: 'unfit' }); }, 900); return; }
    p.here = false; p.on = false;
    var lead = 0;
    if (d && v === 'flip') lead = x.bark(d, PS.verdictLines('flip')[0], { delay: 500 }) * 1000 + 800;
    if (d) { setTimeout(function () { x.note('Dr. Halloway tears a page off her pad and leaves it on the table'); if (d.g && !d.g.cleared) D.leave(d); }, lead + 1200); }
    s.present = s.present.filter(function (k) { return k !== 'P'; });
    setTimeout(function () {
      if (!S() || S().done) return;
      var back = (p.out || []).filter(function (k) { return s.keys[k] && !(s.quits || []).some(function (q) { return q.key === k; }); });
      if (v === 'flip') {
        /* she takes the one with the least left in him */
        var take = back.slice().sort(function (a, b) { return (s.comp && s.comp[a] != null ? s.comp[a] : 50) - (s.comp && s.comp[b] != null ? s.comp[b] : 50); })[0];
        p.took = take; back = back.filter(function (k) { return k !== take; }); (s.left = s.left || []).push(take);
        x.mark('DR. HALLOWAY LEAVES WITH ' + D.name(s.keys[take]).toUpperCase(), '');
        x.notes.push('DR. HALLOWAY DECIDED ' + D.name(s.keys[take]).toUpperCase() + ' IS THE ONE WHO NEEDS HELP, and took him with her. ' + (back.length ? D.name(s.keys[back[0]]) + ' came back in alone, shaken' : 'Nobody else came back in'));
        if (TR.cctv) TR.cctv.shot('psychflip', { dur: 2.4 });
        if (!back.length) {
          TR.ev.captain(['...She took him? She TOOK him? ...Fine. Cut the suspect loose. I\'ve got nobody to put on him.', '...Halloway just walked out with my detective. Cut the suspect loose.'], 1200, function () {
            x.endNow('walk', { lines: [{ who: null, say: 'Cut the suspect loose.' }], byTag: 'CAPT. HALLORAN', why: 'flip' });
          });
          return;
        }
      } else {
        s.malinger = true; s.suspicion = clamp((s.suspicion || 50) + 15, 0, 100);
        x.mark('PSYCHIATRIC NOTE: MALINGERING', '');
        x.notes.push('Dr. Halloway examined him and wrote "MALINGERING" in the file: he was faking it. The detectives are back, and angrier for having to wait');
        if (TR.ev && TR.ev.quiet) TR.ev.quiet('door', 1);
      }
      var posts = back.length > 1 ? D.posts.pair : D.posts.solo;
      back.forEach(function (k, i) { setTimeout(function () { var dd = D.enter(s.keys[k], k); if (dd) { dd.home = dd.post = posts[Math.min(i, posts.length - 1)]; D.mood(dd, v === 'flip' ? 'nervous' : 'angry'); } if (s.present.indexOf(k) < 0) s.present.push(k); }, 600 + i * 900); });
      if (v === 'flip' && back[0] && TR.people) TR.people.drain(back[0], 25, 'his partner was taken away');
      setTimeout(function () {
        if (!S() || S().done) return;
        var b0 = D.get(back[0]);
        var t = b0 ? x.bark(b0, v === 'flip' ? pick(['...She took him. She actually took him.', '...Okay. So. It\'s just me now.']) : pick(['Malingering. MALINGERING. You know what that means? It means you wasted forty minutes of my night.', 'The doctor says you\'re faking. So stop.']), { delay: 300, mood: v === 'flip' ? 'nervous' : 'angry' }) : 0;
        setTimeout(function () { X().save(); done(); }, t * 1000 + 600);
      }, 2600 + back.length * 900);
    }, lead + 2200);
  };

  /* ---------------- the inkblots: a seed, a few dozen splashes on one side, the same splashes on the other */
  var blotEl = null;
  PS.blot = function (n) {
    var s = S(); if (!blotEl) { blotEl = document.createElement('div'); blotEl.id = 'ir-blot'; (document.getElementById('ir-ui') || document.body).appendChild(blotEl); }
    if (!n || !s || !s.psych || !s.psych.blots) { blotEl.classList.remove('on'); return; }
    var seed = s.psych.blots[(n - 1) % s.psych.blots.length];
    blotEl.innerHTML = '<b>PLATE ' + ['I', 'II', 'III', 'IV', 'V'][n - 1] + '</b>';
    var cv = document.createElement('canvas'); cv.width = 240; cv.height = 160; blotEl.appendChild(cv);
    PS.drawBlot(cv, seed, n);
    blotEl.classList.add('on');
  };
  PS.drawBlot = function (cv, seed, n) {
    var c = cv.getContext('2d'), W = cv.width, H = cv.height, R = G.srand ? G.srand(seed) : Math.random;
    c.fillStyle = '#f2ede0'; c.fillRect(0, 0, W, H);
    var half = document.createElement('canvas'); half.width = W / 2; half.height = H; var h = half.getContext('2d');
    var ink = n === 2 ? ['20,10,10', '150,20,20'] : n === 4 ? ['20,16,30', '60,40,120'] : ['16,14,12', '16,14,12'];
    var cx = W / 2, blobs = 18 + Math.floor(R() * 14);
    for (var i = 0; i < blobs; i++) {
      var x = cx - Math.pow(R(), 1.6) * W * 0.42, y = H * (0.15 + R() * 0.7), r = 4 + R() * 18, col = R() < 0.25 ? ink[1] : ink[0];
      var g = h.createRadialGradient(x, y, r * 0.2, x, y, r); g.addColorStop(0, 'rgba(' + col + ',0.95)'); g.addColorStop(0.7, 'rgba(' + col + ',0.85)'); g.addColorStop(1, 'rgba(' + col + ',0)');
      h.fillStyle = g; h.beginPath(); h.ellipse(x, y, r * (0.8 + R() * 0.6), r * (0.6 + R() * 0.6), R() * 3, 0, Math.PI * 2); h.fill();
      if (R() < 0.3) { h.fillStyle = 'rgba(' + col + ',0.8)'; h.fillRect(x - 0.8, y, 1.6, 6 + R() * 22); }
    }
    for (i = 0; i < 26; i++) { h.fillStyle = 'rgba(' + ink[0] + ',0.9)'; h.beginPath(); h.arc(cx - R() * W * 0.48, H * R(), 0.6 + R() * 2.2, 0, Math.PI * 2); h.fill(); }
    c.drawImage(half, 0, 0);
    c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(half, 0, 0); c.restore();
  };

  /* ---------------- whoever plays her */
  PS.prompt = function (s) {
    var p = s.psych;
    return 'DR. INGRID HALLOWAY (key "P") is in the room: the department\'s consulting psychiatrist. Tweed, a yellow legal pad, sixty-one, dry, unhurried, faintly amused, has seen every kind of faking there is. The detectives are OUTSIDE: only she speaks (every line is "who": "P"). She is deciding whether he is fit to be questioned or putting it on. What he did tonight that got her called: ' + (p.acts.join(', ') || 'acting strangely') + '. Each beat the game shows him an inkblot (plate ' + p.beat + ' now): ask what he sees, and ask one question built to catch faking (an absurd symptom check like "do your teeth ever feel like they are wearing tiny hats?"; reminding him of something he said earlier to see if it holds; asking when it started; asking him to do it again). She writes things down. She never raises her voice. Use do "none", "stare" or "sit_back" only. ' + (p.beat >= 4 ? 'THIS IS HER LAST BEAT: she gives her finding now. verdict "unfit" if he seems genuinely not fit (consistent, strange, not performing for her); verdict "faking" if he is putting it on (theatrical, inconsistent, agrees to absurd symptoms). Say it in her own words.' : 'verdict: "" (not yet; she decides at the fourth plate).');
  };
  PS.script = function (s, beat, you) {
    var lines = [], v = '';
    if (beat === 1) lines = [{ who: 'P', say: pick(['Hello. I\'m Dr. Halloway. They tell me you\'ve been ' + (s.psych.acts[s.psych.acts.length - 1] || 'acting strangely') + '.', 'Good evening. Dr. Halloway. Don\'t get up. ...You can\'t, I see.']), do: 'none' }, { who: 'P', say: 'I\'m going to show you some pictures. Tell me what you see. There are no wrong answers. Mostly.', do: 'none' }];
    else if (beat === 2) lines = [{ who: 'P', say: pick(['Mm. Interesting.', 'Mm-hm.', 'I see.']), do: 'none' }, { who: 'P', say: pick(['Do your teeth ever feel like they\'re wearing tiny hats?', 'Have you ever felt that the furniture is judging you? Specifically the chairs.']), do: 'stare' }];
    else if (beat === 3) lines = [{ who: 'P', say: pick(['And when did it start? The ' + (s.psych.acts[0] || 'behavior') + '?', 'Earlier you said ' + (s.psych.answers[0] ? '"' + String(s.psych.answers[0]).slice(0, 40) + '"' : 'something else') + '. Do you still think so?']), do: 'none' }, { who: 'P', say: 'Here\'s another one.', do: 'none' }];
    else { var dv = PS.decide(null); v = dv === 'flip' ? 'faking' : dv; lines = [{ who: 'P', say: pick(['That\'ll do.', 'Thank you. That\'s all I need.', 'Mm. That\'s enough.']), do: 'none' }].concat(PS.verdictLines(v).map(function (t) { return { who: 'P', say: t, do: 'sit_back' }; })); }
    return { lines: lines, verdict: v === 'unfit' ? 'unfit' : beat >= 4 ? 'faking' : '', claims: [], charges: s.charges.slice(), suspicion: s.suspicion, mood: {}, photo: 0 };
  };
  PS.status = function (s) {
    var p = s.psych; if (!p) return [];
    if (p.here) return [];
    if (p.verdict === 'faking') return ['Dr. Halloway examined him and wrote "MALINGERING" in the file: he was faking the crazy act. You know it, he knows you know it.'];
    if (p.verdict === 'flip' && p.took) return ['Dr. Halloway took ' + D.name(s.keys[p.took]) + ' with her (she decided he was the one who needed help).'];
    if (p.score >= 2) return ['He has been acting unhinged tonight (' + p.acts.join(', ') + ').'];
    return [];
  };
})();
