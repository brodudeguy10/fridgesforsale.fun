/* ============================================================
   INTERROGATION ROOM 2, stage 4b: the people.

   the ones who don't come every night. a rookie on his first day,
   reading off index cards (some nights he never presses record;
   some nights he puts his keys down on the table and forgets
   them). a psychic the department hired by mistake: play along
   with her visions and she'll swear you're innocent, and the
   captain believes her. the legend, the man who arrested Ren,
   pulled back for one case: keep your nerve and he decides you're
   not his guy. and, very rarely, a refrigerator in a trench coat
   that slides you notes. nobody mentions it. sometimes the note
   is the door code.

   and what's between the ones who do come: two detectives always
   have a history (married once; one retires Friday; forty dollars
   lost to Three Cup Nicky; the same promotion; Internal Affairs;
   a life saved and never let go of). it shows if you watch. pick
   at it and one of them storms out, or the captain pulls both of
   them, or they make up and come at you twice as hard.

   and how much of each of them is left. composure: their own
   phone call thrown back at them, their tell called out, the
   history, a humiliation that lands. at zero the badge goes down
   on the table, and he goes. it stays where he put it.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var PE = TR.people = { alone: false };
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function dets() { return D.here().filter(function (q) { return !q.p.lawyer && !q.p.civ && q.state === 'here'; }); }
  function chance(p) { return Math.random() < p; }
  function forced(k) { var s = S(); return !!(s && s.force && s.force[k]); }
  function has(role) { var s = S(); return Object.keys(s.keys).filter(function (k) { return s.keys[k].role === role; })[0] || null; }
  function present(k) { var s = S(); return s.present.indexOf(k) >= 0 && !!D.get(k) && D.get(k).state === 'here'; }
  function nm(k) { var s = S(); return s.keys[k] ? D.name(s.keys[k]) : ''; }
  function pro(k) { var s = S(); return D.pronoun(s.keys[k] || {}); }
  function words(t) { return String(t || '').trim().split(/\s+/).filter(Boolean).length; }

  /* ---------------- composure: where each of them starts the night */
  var COMP0 = { bad: [55, 70], good: [60, 75], burned: [28, 42], book: [80, 92], dirty: [65, 80], truecrime: [50, 62], rookie: [45, 55], psychic: [62, 72], legend: [88, 95] };
  PE.init = function (s) {
    if (!s.comp) {
      s.comp = {};
      Object.keys(s.keys).forEach(function (k) { var p = s.keys[k], r = COMP0[p.role]; if (p.fridge || !r) return; s.comp[k] = Math.round(rnd(r[0], r[1]) - (p.demoted ? 10 : 0)); });
      if (s.force && s.force.quit) Object.keys(s.comp).forEach(function (k) { s.comp[k] = Math.min(s.comp[k], 22); });
    }
    if (s.hist === undefined) s.hist = roll(s);
    if (s.hist && s.hist.k === 'exes') Object.keys(s.keys).forEach(function (k) { s.keys[k].look.tan = true; s.keys[k].look.ring = false; });
    if (s.rk === undefined) s.rk = rookie0(s);
    if (s.fr === undefined) s.fr = fridge0(s);
    if (s.psy === undefined) s.psy = has('psychic') ? { belief: forced('psychicwalk') ? 2 : 0, convinced: null, visions: 0, tarot: 0, mocked: 0 } : null;
    if (s.leg === undefined) s.leg = has('legend') ? { nerve: forced('legendwalk') ? 4 : 0, decided: null, told: false, sil: 0 } : null;
    PE.alone = false;
  };
  function drain(k, n, why) {
    var s = S(); if (!s.comp || s.comp[k] == null || n <= 0) return 0;
    var before = s.comp[k]; s.comp[k] = clamp(Math.round(s.comp[k] - n), 0, 100);
    (s.drained = s.drained || {})[k] = s.turns.length;
    if (why) (s.compLog = s.compLog || []).push({ k: k, n: before - s.comp[k], why: why, turn: s.turns.length });
    if (s.compLog && s.compLog.length > 30) s.compLog.shift();
    var d = D.get(k); if (d && s.comp[k] <= 30 && before > 30) D.mood(d, 'nervous');
    return before - s.comp[k];
  }
  PE.drain = drain;

  /* ---------------- the history between two of them */
  var DOGS = ['Biscuit', 'Waffles', 'Sergeant', 'Meatball', 'Duchess', 'Pickles', 'Gravy'];
  var HIST = {
    exes: {
      t: '{A} and {B} were married. They divorced three years ago and still split custody of a dog named {dog}',
      kw: '\\b(ex|exes|ex-?wife|ex-?husband|divorc\\w*|married|marriage|wife|husband|custody|alimony|wedding|ring|tan ?line|the dog|your dog|{dog})\\b',
      seam: [['one', 'You\'ve got {dog} this weekend, by the way.'], ['other', 'Not. Now.']],
      storm: 'You know what? Keep the dog.',
      fight: [['other', 'You want to do this here? Fine. You never walked {dog}. Not once.'], ['one', 'I walked that dog every single day we were married!'], ['other', 'You walked him to the BAR.']],
      make: [['one', '...{dog} misses you, you know.'], ['other', '...Yeah. I miss him too. Come on.']]
    },
    friday: {
      t: '{A} retires on Friday, and {B} wants {A} to go out on a win: this case',
      kw: '\\b(retir\\w*|friday|pension|last (day|case|week|shift)|gold watch|cake|going out|one more|fishing|old man)\\b',
      seam: [['other', 'Three more days, huh? Then it\'s fishing.'], ['one', 'Don\'t start.']],
      storm: 'You know what? Friday came early.',
      fight: [['one', 'I don\'t need a win. I need you to stop babysitting me.'], ['other', 'Babysitting? I signed your card! I bought the CAKE!'], ['one', 'It\'s carrot cake. I hate carrot cake. Twenty-two years and you never noticed.']],
      make: [['one', '...Carrot cake, huh?'], ['other', '...I\'ll get chocolate. Let\'s finish this.']]
    },
    forty: {
      t: '{A} owes {B} forty dollars, lost to Three Cup Nicky last month, and still hasn\'t paid it back',
      kw: '\\b(forty|40|owes?|owed|owing|debt|pay (him|her|you|it) back|nicky|three cup|cups|shell game|bucks)\\b',
      seam: [['other', 'Coffee\'s on me, by the way. Again. Like everything.'], ['one', 'Real mature.']],
      storm: 'Keep your forty bucks. Keep all of it.',
      fight: [['other', 'Forty dollars. Five weeks.'], ['one', 'The ball was never under the cup! NOBODY wins that game!'], ['other', 'Then why\'d you bet MY money on it?']],
      make: [['one', '...I\'ll pay you Friday.'], ['other', '...Friday. Okay. Let\'s nail this guy.']]
    },
    promo: {
      t: '{A} and {B} are up for the same promotion (sergeant), and whoever closes this case gets it',
      kw: '\\b(promot\\w*|sergeant|stripes|career|credit|rivals?|compet\\w*|lieutenant|collar|who gets)\\b',
      seam: [['one', 'I\'ll do the paperwork on this one. My collar.'], ['other', 'Your collar.']],
      storm: 'Take it. Take the promotion. Take the whole thing.',
      fight: [['other', 'You want sergeant so bad, YOU do the interview.'], ['one', 'I AM doing the interview. You\'re doing the coffee.'], ['other', 'I have been doing the coffee for SIX YEARS.']],
      make: [['one', '...Whoever gets it buys the drinks.'], ['other', '...Deal. Now let\'s actually close it.']]
    },
    ia: {
      t: 'years ago {A} reported {B} to Internal Affairs. {B} was cleared. Neither of them has forgotten it',
      kw: '\\b(ia|i\\.a\\.|internal affairs|rat|ratted|rats|snitch\\w*|reported|complaint|cleared|investigat\\w*|trust (him|her|each other))\\b',
      seam: [['other', 'Careful what you say in here. Somebody might write it down.'], ['one', 'That was eight years ago.']],
      storm: 'Write THAT down. Put it in my file.',
      fight: [['other', 'Eight years I\'ve been watching my back in my own squad room.'], ['one', 'You took the money!'], ['other', 'I was CLEARED!']],
      make: [['one', '...I should\'ve talked to you first. Back then.'], ['other', '...Yeah. You should have. ...Come on. Let\'s work.']]
    },
    saved: {
      t: '{A} saved {B}\'s life in 2014, on the Dock Street job, and never lets {B} forget it',
      kw: '\\b(sav\\w*|(your|his|her) life|hero|owe (you|him|her)|dock street|2014|bullet)\\b',
      seam: [['one', 'Get the door for me, would you? You owe me that much.'], ['other', 'Here we go.']],
      storm: 'Next time? Let me drown.',
      fight: [['other', 'Every day. Every single day. "Dock Street."'], ['one', 'You were IN THE WATER. I went in after you!'], ['other', 'It was four feet deep! I was STANDING UP!']],
      make: [['other', '...Thanks. For Dock Street. I never said it.'], ['one', '...You didn\'t have to. Let\'s go.']]
    },
    training: {
      t: '{B} is {A}\'s training officer, and today is {A}\'s first day',
      kw: '\\b(rookie|first day|day one|training|trainee|new guy|new girl|the kid|kid|index cards?|baby cop|your mom|mommy|packed lunch|lunch)\\b',
      seam: [['one', 'Should I... do the thing now? The thing we practiced?'], ['other', 'No.']],
      storm: 'I\'m sorry. I can\'t. I\'m going back to patrol. I\'m so sorry.',
      fight: [['other', 'Stop. Agreeing. With him.'], ['one', 'You said build rapport!'], ['other', 'I said build rapport, not BECOME HIS FRIEND.']],
      make: [['other', '...You\'re doing fine, kid.'], ['one', '...Really? ...Okay. OKAY. Let\'s do this.']]
    },
    student: {
      t: '{B} was {A}\'s rookie twenty years ago, and still wants {A} to be proud of {B}',
      kw: '\\b(mentor|proud|taught|twenty years|old man|grandpa|dad|daddy|father|teacher|student|rookie|legend|hero)\\b',
      seam: [['other', 'Coffee, Dutch? I got it the way you like it.'], ['one', 'I don\'t drink coffee anymore, son.']],
      storm: 'Twenty years. You never once said good job.',
      fight: [['other', 'I learned everything I know from you!'], ['one', 'Then you learned it wrong, son.'], ['other', '...Wow.']],
      make: [['one', '...You did good, son. With this one. You did good.'], ['other', '...Thanks, Dutch.']]
    },
    fraud: {
      t: '{B} thinks {A} is a fraud, has said so in writing to the captain, and was made to bring {A} anyway',
      kw: '\\b(fraud|fake|scam|con artist|quack|hocus|nonsense|crystal|tarot|psychic|spirits?|aura)\\b',
      seam: [['one', 'Your aura is very muddy today, detective.'], ['other', 'Please don\'t.']],
      storm: 'I\'m not doing this. I am not doing this with a woman who reads my AURA.',
      fight: [['other', 'You read tarot by the cloakroom at the Palace!'], ['one', 'And you lost forty dollars to a man with three cups, dear.'], ['other', '...Who told you that?']],
      make: [['other', '...Fine. What does the aura say.'], ['one', '...It says we work together, dear.']]
    }
  };
  PE.HIST = HIST;
  var SIX = ['exes', 'friday', 'forty', 'promo', 'ia', 'saved'];
  function roll(s) {
    var ks = Object.keys(s.keys); if (ks.length < 2) return null;
    if (s.keys.A.fridge || s.keys.B.fridge) return null;
    var find = function (r) { return ks.filter(function (k) { return s.keys[k].role === r; })[0]; };
    var rk = find('rookie'), lg = find('legend'), ps = find('psychic'), k, one;
    var f6 = SIX.filter(function (h) { return s.force && s.force[h]; })[0];
    if (rk && !f6) { k = 'training'; one = rk; }
    else if (lg && !f6 && chance(0.65)) { k = 'student'; one = lg; }
    else if (ps && !f6 && chance(0.65)) { k = 'fraud'; one = ps; }
    else {
      k = f6 || pick(SIX); one = pick(['A', 'B']);
      if (k === 'friday') one = (s.keys.A.years || 0) >= (s.keys.B.years || 0) ? 'A' : 'B';
      if (k === 'friday' && s.keys[one].role === 'psychic') k = 'promo';
    }
    var h = { k: k, one: one, other: one === 'A' ? 'B' : 'A', dog: pick(DOGS), seam: forced('history') ? 2 : 0, picks: 0, hinted: false, done: null };
    return h;
  }
  function fill(t, h) {
    var s = S(); h = h || s.hist;
    return String(t).replace(/\{A\}/g, nm(h.one)).replace(/\{B\}/g, nm(h.other)).replace(/\{dog\}/g, h.dog);
  }
  function histText(h) { return fill(HIST[h.k].t, h); }
  PE.histText = function () { var s = S(); return s && s.hist ? histText(s.hist) : ''; };
  function bothHere() { var s = S(); return s.hist && present(s.hist.one) && present(s.hist.other); }
  /* a little exchange between the two of them, in order. who: 'one' or 'other' */
  function exchange(lines, next, gap) {
    var s = S(), x = X(), t = 300, h = s.hist;
    lines.forEach(function (l) {
      var d = D.get(h[l[0]]); if (!d) return;
      (function (dd, at, txt) { setTimeout(function () { if (!S() || S().done) return; x.bark(dd, txt, {}); }, at); })(d, t, fill(l[1], h));
      t += Math.max(900, fill(l[1], h).length * 58) + 420;
      var o = D.get(h[l[0] === 'one' ? 'other' : 'one']); if (o) o.lookAt = d.g.parts.head.body.position;
    });
    setTimeout(function () { D.here().forEach(function (q) { q.lookAt = 'you'; }); if (next) next(); }, t + (gap || 400));
    return t;
  }

  /* ---------------- the rookie: a tape nobody started, a tape put back in the wrong way round, his keys */
  function rookie0(s) {
    var k = Object.keys(s.keys).filter(function (q) { return s.keys[q].role === 'rookie'; })[0]; if (!k) return null;
    var atStart = s.present.indexOf(k) >= 0;
    var r = { key: k, dead: atStart && (forced('rookierec') || chance(0.4)), keysAt: forced('rookiekeys') ? 2 : chance(0.35) ? 2 + Math.floor(rnd(0, 3)) : 0, keysDone: false, flipBack: forced('backwards') || chance(0.55), told: false, tellTape: false };
    if (r.dead && s.tape && !s.turns.length) s.tape.dead = true;
    if (s.force && s.force.backwards && s.tape) s.tape.used = Math.max(s.tape.used || 0, 41);
    return r;
  }
  PE.rookieFlips = function (d) { var s = S(); return !!(s && s.rk && d && d.key === s.rk.key && s.rk.flipBack); };
  function rookieTapeFound(next) {
    var s = S(), x = X(), rk = D.get(s.rk.key), other = dets().filter(function (q) { return q.key !== s.rk.key; })[0] || rk;
    s.tape.deadFound = s.turns.length;
    var t = 0;
    if (other && other !== rk) {
      other.lookAt = { x: T.at('rec').x, y: T.at('rec').y }; D.act(other, 'point');
      t += x.bark(other, pick(['Hang on. Is that thing even on? ...Kid. The counter\'s at zero.', 'Why aren\'t the reels moving. ...Why aren\'t the reels MOVING.']), { delay: 300 }) * 1000 + 500;
      if (rk) t += x.bark(rk, pick(['I pressed it! I pressed... that one. ...Is that one play?', 'Oh no. Oh no no no. I pressed the big one!']), { delay: t + 200, mood: 'nervous' }) * 1000 + 400;
      if (rk) drain(rk.key, 18, 'the tape he never started');
    }
    setTimeout(function () {
      if (!S() || S().done) return;
      if (TR.tape && TR.tape.revive) TR.tape.revive();
      x.mark('THE TAPE WAS NEVER RUNNING. NOTHING BEFORE THIS POINT WAS RECORDED', '');
      x.notes.push('they found out the recorder was never started: the rookie never pressed record. NOTHING before exchange ' + s.turns.length + ' is on tape, including anything he said. It is recording now');
      x.save(); next();
    }, t + 400);
  }
  function rookieKeys(next) {
    var s = S(), x = X(), rk = D.get(s.rk.key); s.rk.keysDone = true;
    if (!rk || rk.state !== 'here' || T.flip.st !== 'up' || rk.p.keysGone) return next();
    var spot = T.nearSpot(), k = T.props.rkeys, at = T.pt(spot.u, spot.v);
    D.setPose(rk, 'reach'); rk.reach = { x: at.x, y: at.y - 2 };
    setTimeout(function () {
      if (!S() || S().done) return;
      var q = T.uv(rk.g.parts.chest.body.position.x, T.yF); k.u = clamp(q.u, -0.6, 0.6); k.v = 0.3; k.here = true; k.by = D.name(rk.p); k.bk = rk.key; k.floor = false; k.gone = false;
      T.moveTo(k, spot.u, spot.v, 0.4); if (TR.keys) TR.keys.jingle(0.3);
      rk.p.keysGone = true; rk.p.keysOnTable = true;
      x.note(D.name(rk.p) + ' puts ' + pro(rk.key).his + ' keys down on the table to free up a hand for ' + pro(rk.key).his + ' index cards');
      D.setPose(rk, 'cross'); D.act(rk, 'cards');
      x.save(); setTimeout(next, 900);
    }, 700);
  }
  PE.rkeysMenu = function (o) { return [{ label: 'PALM THEM', cls: 'hot', act: function () { palmRookie(o); } }]; };
  function palmRookie(o) {
    if (!o || !o.here) return;
    var s = S(), x = X(), rk = D.get(o.bk) || D.get(s.rk && s.rk.key);
    var partner = dets().filter(function (q) { return !rk || q.key !== rk.key; })[0], q = TR.keys && TR.keys.quiet();
    T.reachFor(T.at('rkeys').x, T.at('rkeys').y, 0.5);
    if (partner && !q && chance(0.25)) {
      if (TR.keys) TR.keys.jingle(0.6);
      x.bark(partner, pick(['Hey. Kid. Your KEYS.', 'Whoa. Hands. Kid, he\'s got your keys.', 'Are you kidding me? Kid. KEYS.']), { delay: 200, shout: true });
      setTimeout(function () { o.here = false; if (rk) rk.p.keysGone = false; if (TR.keys) TR.keys.caught(partner, 'palm'); }, 1300);
      return;
    }
    o.here = false;
    s.ring = { from: o.bk || (rk && rk.key), name: o.by || (rk ? D.name(rk.p) : 'the rookie'), at: s.turns.length, held: 0, right: Math.floor(Math.random() * 4), tried: [], rookie: true };
    if (TR.keys) TR.keys.jingle(0.35);
    U.toast('the rookie\'s keys. he didn\'t even look up.', 3200);
    if (TR.cctv) TR.cctv.shot('keys', { dur: 2.4 });
    if (TR.keys) TR.keys.show(); x.save();
  }

  /* ---------------- the psychic: visions, a tarot card, and whether she believes you */
  var TAROT = [['THE FRIDGE', 'cold on the outside. something kept inside. "it means you\'re hiding something, dear, or that you\'re a fridge."'], ['THE FRIDGE', 'a crowned refrigerator on a hill. "very rare. very, very rare."'], ['THE TOWER', 'lightning, a tower, two people falling. "a sudden change. a door opening."'], ['THE HANGED MAN', 'a man hanging upside down by one foot, calm about it. "surrender. waiting."'], ['DEATH', 'a skeleton on a horse. "it doesn\'t mean death, dear. it means change. mostly."'], ['THE FOOL', 'a man about to step off a cliff, smiling. "new beginnings. or a cliff."'], ['THE MOON', 'a moon with a face, a dog and a wolf howling at it. "nothing is what it seems."']];
  PE.onVision = function (d) {
    var s = S(), x = X(); if (!s.psy) return;
    s.psy.visions++;
    if (T.flip.st !== 'up' || T.props.tarot.here || !(s.psy.visions === 1 ? chance(0.75) : chance(0.35))) return;
    var c = pick(TAROT), o = T.props.tarot, spot = T.nearSpot(), q = T.uv(d.g.parts.chest.body.position.x, T.yF);
    setTimeout(function () {
      if (!S() || S().done) return;
      o.u = clamp(q.u, -0.6, 0.6); o.v = 0.2; o.here = true; o.card = c[0]; o.text = c[1]; o.floor = false; o.gone = false;
      T.moveTo(o, spot.u, spot.v, 0.5); s.psy.tarot++;
      x.note('Ms. Starling turns over a tarot card and slides it across: ' + c[0]);
    }, 2200);
  };
  PE.tarotMenu = function (o) {
    return [{ label: 'LOOK AT IT', act: function () { U.sheet('<h3 class="sh-h">A TAROT CARD</h3><div class="tarot-sheet"><div class="tarot-card' + (/FRIDGE/.test(o.card || 'THE FRIDGE') ? ' fr' : '') + '"><i></i><b>' + U.esc(o.card || 'THE FRIDGE') + '</b></div><p>' + U.esc(T.props.tarot.text || 'a crowned refrigerator on a hill.') + '</p></div>', { cls: 'tarot', button: 'PUT IT DOWN' }); X().noteOnce('he looks at the tarot card: ' + (o.card || 'THE FRIDGE')); } },
      { label: 'POCKET IT', act: function () { o.here = false; U.toast('it goes up your sleeve. it feels lucky. it isn\'t.'); X().noteOnce('he pockets Ms. Starling\'s tarot card'); var s = S(); s.tarotKept = o.card || 'THE FRIDGE'; X().save(); } }];
  };
  var ALONG = /\b(yes|yeah|yep|i see (it|them|that|him|her)|i see\b|i can see|i feel (it|that|them)|i felt|the spirits?|spirit|you('re| are) right|exactly|i saw|vision|aura|the cards?|energy|go on|what else|tell me more|i believe you|believe in|psychic|third eye|the stars|it was dark|a door|water|a light|chakra|crystal|she'?s right|she knows)\b/i;
  var STRONG = /\b(i see it too|i saw it too|i feel it too|the spirits (are|told|say|know)|you'?re right about|you have the gift|you see it|she sees it|show me more|exactly what happened)\b/i;
  var MOCK = /\b(fraud|fake|scam|con artist|quack|hocus|nonsense|bullshit|bs|crazy lady|witch|ridiculous|lunatic|kook|nut ?job|wack(o|y))\b/i;

  /* ---------------- the refrigerator: the notes, the code, the key */
  function fridge0(s) {
    var k = Object.keys(s.keys).filter(function (q) { return s.keys[q].fridge; })[0]; if (!k) return null;
    /* the building's own code (the keypad by the door): the refrigerator knows it */
    var dc = TR.keys && TR.keys.doorCode ? TR.keys.doorCode() : { code: '4471', worn: [1, 4, 7] };
    return { key: k, code: dc.code, worn: dc.worn, giveCode: forced('fridgecode') || chance(0.6), codeAt: forced('fridgecode') ? 2 : 3 + Math.floor(rnd(0, 3)), giveKey: forced('fridgekey') || chance(0.25), keyAt: forced('fridgekey') ? 2 : 5 + Math.floor(rnd(0, 3)), notes: 0, given: {} };
  }
  PE.code = function () { var s = S(); return s && s.fr ? s.fr.code : null; };
  /* a note, slid across from wherever it's standing; o: { code, key } */
  PE.noteFrom = function (d, text, o) {
    var s = S(), x = X(), n = T.props.note; o = o || {};
    if (T.flip.st !== 'up') return;
    var spot = T.nearSpot(n.here ? n : null), q = T.uv(BODYX(d), T.yF);
    n.u = clamp(q.u, -0.6, 0.6); n.v = 0.1; n.here = true; n.text = String(text).toUpperCase().slice(0, 120); n.key = !!o.key || n.key && !!n.keyLeft; n.keyLeft = !!o.key || n.keyLeft; n.floor = false; n.gone = false;
    D.act(d, 'note'); T.moveTo(n, spot.u, spot.v, 0.55);
    if (s.fr) s.fr.notes++;
    if (o.code) { s.doorCode = { code: s.fr.code, known: true, at: s.turns.length }; if (TR.keys) TR.keys.show(); }
  };
  function BODYX(d) { return d && d.g && !d.g.cleared ? G.body.com(d.g).x : T.cx; }
  PE.noteMenu = function (o) {
    var it = [{ label: 'READ IT', act: function () { readNote(o); } }];
    if (o.key && o.keyLeft) it.push({ label: 'PEEL OFF THE KEY TAPED TO THE BACK', cls: 'hot', act: function () { peelKey(o); } });
    it.push({ label: 'POCKET IT', act: function () { o.here = false; if (o.key && o.keyLeft) peelKey(o, true); U.toast('folded twice. up your sleeve.'); X().save(); } });
    return it;
  };
  function readNote(o) {
    var s = S(), code = s.fr && s.doorCode && o.text.indexOf(s.fr.code.split('').join('-')) >= 0;
    U.sheet('<h3 class="sh-h">A NOTE</h3><div class="fr-note"><p>' + U.esc(o.text || '...') + '</p>' + (o.key && o.keyLeft ? '<small>(something is taped to the back)</small>' : '') + (code ? '<small>a door code. there\'s a keypad by the door.</small>' : '') + '</div>', { cls: 'note', button: 'FOLD IT BACK UP' });
    X().noteOnce('he reads the note');
  }
  function peelKey(o, quiet) {
    var s = S(); o.keyLeft = false; o.key = false;
    s.cuffKey = { have: true, from: 'the refrigerator' };
    if (!quiet) U.toast('a tiny handcuff key, cold to the touch. it was kept at 37 degrees.', 3400);
    if (TR.keys) TR.keys.show(); X().save();
  }
  var FRIDGE_TIPS = ['THEY HAVE NOTHING.', 'THE PRINTS ARE SMUDGED.', 'DON\'T DRINK THE COFFEE.', 'KEEP YOUR HANDS STILL.', 'THE CAPTAIN IS BLUFFING.', 'I WAS NEVER HERE.', 'IT IS VERY COLD IN HERE.', 'STAY QUIET.', 'THE MILK IS EXPIRED. SO IS THEIR CASE.'];

  /* ---------------- quitting: the badge on the table, and the door */
  var QUIT = {
    bad: ['I\'m done. You hear me? I am DONE.', 'That\'s it. That\'s it. I\'m out.'],
    good: ['I can\'t do this anymore. I\'m sorry. I can\'t.', 'I used to like this job. ...I\'m done.'],
    burned: ['Twenty years. ...That\'s the one. That\'s the last one.', 'You know what? I\'m going home. For good.'],
    book: ['I am resigning, effective immediately. Note the time.', 'For the record: I resign. Effective now.'],
    dirty: ['Keep it. Keep all of it. I\'m out.', 'You know what? This town can have it back.'],
    truecrime: ['This is the worst episode. I quit. I\'m going full-time on the podcast.', 'I\'m done. I\'m going to go record a cold open about THIS.'],
    rookie: ['I think I\'m going back to patrol. I\'m sorry. I\'m so sorry.', 'My mom was right. I\'m sorry. I\'m going home.'],
    legend: ['I\'m too old for this, son. I was too old for this two years ago.', 'Forty-one years. ...I\'m going home.'],
    psychic: ['The energy in this room is poison, dear. I\'m going home.', 'The spirits say I\'m done. So I\'m done.']
  };
  var RATTLED = ['...Did he just quit? Did that just happen?', '...Okay. Okay. It\'s just you and me now.', '...He\'ll be back. ...He\'s not coming back.'];
  D.onQuitSpot = function (d) { var sp = T.nearSpot(); d.quitSpot = sp; return T.pt(sp.u, sp.v); };
  D.onQuitBadge = function (d) {
    var b = T.props.badge, sp = d.quitSpot || T.nearSpot();
    b.u = sp.u; b.v = sp.v; b.here = true; b.by = D.name(d.p); b.bk = d.key; b.floor = false; b.gone = false; b.jump = 1;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) Y.noise(Y.room(T.at('badge').x), ac.currentTime, 0.06, 'lowpass', 1200, 400, 0.8, 0.25, 0.002);
  };
  function quit(d, next) {
    var s = S(), x = X(), k = d.key;
    var alone = dets().filter(function (q) { return q !== d; }).length === 0;
    var badge = !!d.p.look.badge && d.p.role !== 'psychic' && T.flip.st === 'up';
    D.mood(d, d.p.role === 'psychic' ? 'calm' : 'tired');
    var lead = badge ? D.act(d, 'quit') * 1000 : 300;
    var dur = x.bark(d, pick(QUIT[d.p.role] || QUIT.bad), { delay: 200 });
    s.quit = { key: k, name: D.name(d.p), at: s.turns.length, alone: alone, badge: badge, role: d.p.role };
    (s.quits = s.quits || []).push({ key: k, name: D.name(d.p), at: s.turns.length });
    (s.left = s.left || []).push(k);
    if (TR.cctv) setTimeout(function () { TR.cctv.shot('quit', { dur: 2.6 }); }, lead + 300);
    setTimeout(function () {
      if (!S() || S().done) return;
      x.mark(D.name(d.p).toUpperCase() + (badge ? ' PUTS ' + pro(k).his.toUpperCase() + ' BADGE ON THE TABLE AND WALKS OUT' : ' WALKS OUT'), '');
      D.leave(d); s.present = s.present.filter(function (q) { return q !== k; });
      /* he lets the door swing shut on his own way out, so it's propped open once he's through it, not before */
      if (alone) {
        var tq = performance.now();
        (function out() {
          if (!S() || S().done) return;
          if ((d.state === 'walkout' || d.state === 'leaving') && performance.now() - tq < 12000) { setTimeout(out, 300); return; }
          room.openDoor(15); aloneAfterQuit();
        })();
        return;
      }
      var o = dets()[0];
      if (o) { drain(o.key, 18, 'the partner who quit'); D.mood(o, 'nervous'); o.lookAt = { x: room.door.cx, y: 140 }; var t2 = x.bark(o, pick(RATTLED), { delay: 1200 }); setTimeout(function () { if (o.g) o.lookAt = 'you'; }, 1200 + t2 * 1000); }
      x.notes.push(D.name(d.p) + ' QUIT in the middle of the interview' + (badge ? ': put ' + pro(k).his + ' badge on the table and walked out. The badge is still on the table, in the suspect\'s reach' : ' and walked out') + (o ? '. ' + D.name(o.p) + ' is alone with him now, and rattled' : ''));
      x.save();
      setTimeout(next, 3400);
    }, Math.max(lead, dur * 1000) + 700);
  }
  /* he was the last one: the door's open behind him, you're alone with whatever's on the table, and then the box by
     the door comes on */
  function aloneAfterQuit() {
    var s = S(), x = X();
    PE.alone = true; x.setBusy(true, 'you\'re alone in here');
    if (TR.ev) TR.ev.quiet('alone', 14);
    U.lock(true); U.toast('nobody in the room. the door\'s open.', 3000);
    if (TR.keys) TR.keys.show();
    x.note('the door\'s standing open. nobody comes in');
    var t0 = performance.now();
    (function wait() {
      if (!S() || S().done || TR.keys && TR.keys.bp) return;
      var busyHands = TR.keys && TR.keys.game || U.anyOpen && U.anyOpen();
      if (performance.now() - t0 < 10500 || busyHands && performance.now() - t0 < 30000) { setTimeout(wait, 500); return; }
      room.closeDoor && room.closeDoor();
      TR.ev.captain(['...Did he just quit? On my tape?', '...Somebody tell me he didn\'t just quit.'], 200, function () {
        TR.ev.captain(['We\'ve got no lead detective and no case. Cut the suspect loose.', 'Cut him loose. I\'m not putting this in front of a judge.'], 400, function () {
          PE.alone = false;
          x.endNow('walk', { lines: [{ who: null, say: 'Cut him loose.' }], byTag: 'CAPT. HALLORAN', why: 'resign' });
        });
      });
    })();
  }
  PE.badgeMenu = function (o) { return [{ label: 'TAKE IT', cls: 'hot', act: function () { takeBadge(o); } }]; };
  function takeBadge(o) {
    var s = S(), x = X(), ds = dets(), q = TR.keys && TR.keys.quiet(), d = ds[0];
    T.reachFor(T.at('badge').x, T.at('badge').y, 0.5);
    if (d && !q && chance(0.4)) {
      x.bark(d, pick(['Put. That. Down.', 'That\'s not yours. Hands off.', 'Don\'t you DARE.']), { delay: 200, shout: true });
      setTimeout(function () { if (!S() || S().done) return; o.here = false; x.note(D.name(d.p) + ' picks the badge up off the table and pockets it'); s.badgeGone = true; x.save(); }, 1400);
      return;
    }
    o.here = false;
    s.badge = { from: o.bk, name: o.by, at: s.turns.length };
    U.toast('his badge. it\'s heavier than it looks.', 3000);
    if (TR.cctv && TR.cctv.seeing && TR.cctv.seeing()) TR.cctv.log('badge', {});
    if (TR.keys) TR.keys.show(); x.save();
  }

  /* ---------------- what you said: what it does to them */
  var TELLRX = { glasses: /glasses|specs/, ring: /\bring\b|wedding band/, badge: /badge/, watch: /watch\b|the time/, knuckles: /knuckle|crack/, cig: /cigarette|smok|\bcig\b/, hum: /\bhum(ming|s)?\b/, pen: /\bpen\b|click/, temples: /temples?|rub(bing)?/, cards: /cards?/, pendant: /crystal|pendant|necklace/, tap: /\btap(ping|s)?\b|38|thirty-eight/ };
  var CALLOUT = /(every time|whenever|when you|you always|you keep|you do that|your tell|\btell\b|bluff|lying|nervous|giveaway|gives you away|i saw that|you just did it|you('re| are) doing it)/;
  var FACTS = [[/divorced/, /divorc|ex-?wife|ex-?husband|linda|\bboat\b/], [/daughter/, /daughter|kiddo/], [/smoking/, /smok|cigarette|nicotine|day three/], [/half marathon/, /marathon|\brunning\b|\bjog/], [/mother/, /your mom|your mother|mommy|\bma\b|mama/], [/baby/, /\bbaby\b|diaper/], [/owes money/, /\bgus\b|owe money|the palace/], [/knee/, /\bknee\b|limp/], [/vinyl/, /vinyl|record store|first pressing/], [/promotion/, /promot|sergeant/], [/retirement/, /retir|pension/], [/therapy/, /therap|couples|i-statement/], [/goldfish/, /goldfish|miranda/], [/Nicky/, /nicky|three cup/], [/podcast|listeners/, /podcast|listeners|subscribers|episode|downloads/], [/demoted|lost his keys/, /demot|lost your keys/]];
  var LOOKS = [['facial', /moustache|mustache|\bstache\b|caterpillar|lip hair/], ['glasses', /glasses|four ?eyes|specs/], ['big', /suit (is|'s) too big|dad'?s suit|too big|clip-?on/], ['fedora', /\bhat\b|fedora/], ['shawl', /shawl|bangles|hoops|earrings|headscarf/], ['shades', /sunglasses|shades/]];
  function lastSpeaker() {
    var s = S(), lt = s.turns[s.turns.length - 2], r = lt && lt.reply; if (!r || !r.lines || !r.lines.length) return null;
    var k = r.lines[r.lines.length - 1].who, d = D.get(k); return d && d.state === 'here' && !d.p.civ && !d.p.lawyer ? d : null;
  }
  PE.onYou = function (turn, t, cl) {
    var s = S(); if (!s || !s.comp) return;
    var low = String(t || '').toLowerCase(), ds = dets().filter(function (q) { return !q.p.fridge; }), x = X(), notes = turn.notes;
    var target = lastSpeaker() || ds[0], hit = {}, before = {};
    Object.keys(s.comp).forEach(function (k) { before[k] = s.comp[k]; });
    if (t) {
      /* 1. the history, picked at */
      if (s.hist && !s.hist.done && bothHere()) {
        var rx = new RegExp(HIST[s.hist.k].kw.replace('{dog}', s.hist.dog.toLowerCase()), 'i');
        if (rx.test(low)) {
          s.hist.picks++; s.hist.seam += /(you two|both of you|each other|your partner|between you)/.test(low) ? 2 : 1;
          var hurt = s.hist.k === 'exes' ? [10, 10] : [8, 13];
          drain(s.hist.one, hurt[0], 'the history'); drain(s.hist.other, hurt[1], 'the history'); hit[s.hist.one] = hit[s.hist.other] = 1;
          notes.push('HE PICKED AT THEIR HISTORY (' + histText(s.hist) + '). It landed: they glance at each other' + (s.hist.seam >= 2 ? '; the seam between them is showing now' : ''));
        }
      }
      ds.forEach(function (d) {
        var k = d.key, p = d.p;
        /* 2. his tell, called out */
        var tr = TELLRX[p.tell && p.tell.vis];
        if (tr && tr.test(low) && CALLOUT.test(low)) { var n1 = s.tellCalled && s.tellCalled[k] ? 6 : 18; (s.tellCalled = s.tellCalled || {})[k] = true; drain(k, n1, 'his tell'); hit[k] = 1; notes.push('HE CALLED OUT ' + D.name(p).toUpperCase() + '\'S TELL (' + p.tell.t + '). It landed'); }
        /* 3. his own phone call, thrown back at him */
        (s.calls || []).forEach(function (c) {
          if (c.key !== k || !c.kw) return; var cr = new RegExp(c.kw, 'i');
          if (cr.test(low)) { var n2 = c.thrown ? 10 : 25; c.thrown = true; drain(k, n2, 'his phone call'); hit[k] = 1; notes.push('HE THREW ' + D.name(p).toUpperCase() + '\'S OWN PHONE CALL BACK AT HIM (' + c.what + '). It landed hard'); }
        });
        /* 4. something about him that's true, said like that */
        var bs = (p.backstory || []).join(' ');
        FACTS.forEach(function (f) { if (f[0].test(bs) && f[1].test(low)) { var id = k + f[0].source; if ((s.facts = s.facts || {})[id]) { drain(k, 3, 'again'); return; } s.facts[id] = 1; drain(k, 10, 'a humiliation'); hit[k] = 1; notes.push('that one was personal (about ' + D.name(p) + '\'s life): it landed'); } });
        LOOKS.forEach(function (lk) { if (p.look && p.look[lk[0]] && lk[1].test(low)) { var id2 = k + lk[0]; if ((s.facts = s.facts || {})[id2]) return; s.facts[id2] = 1; drain(k, 6, 'his looks'); hit[k] = 1; } });
      });
      /* 5. a plain insult lands on whoever just spoke */
      if ((cl === 'insult' || cl === 'threat') && target && target.key && s.comp[target.key] != null) { drain(target.key, cl === 'insult' ? 6 : 2, cl); hit[target.key] = 1; }
      if (target && target.p.role === 'rookie' && /\b(kid|rookie|baby|your mom|first day|index cards?|clip-?on)\b/.test(low)) { drain(target.key, 7, 'the rookie, ribbed'); hit[target.key] = 1; }
      if (target && target.p.role === 'legend' && /\b(old man|grandpa|dinosaur|geezer|boomer|retired)\b/.test(low)) { drain(target.key, 3, 'age'); }
      /* 6. the psychic: playing along, or not */
      if (s.psy && has('psychic') && present(has('psychic'))) {
        var pk = has('psychic');
        if (MOCK.test(low)) { s.psy.belief = Math.max(0, s.psy.belief - 1); s.psy.mocked++; drain(pk, 6, 'mocked'); hit[pk] = 1; notes.push('he mocks Ms. Starling'); }
        else if (ALONG.test(low) && !/\b(no|nope|nah|never)\b/.test(low.slice(0, 6)) && cl !== 'confess') {
          s.psy.belief = Math.min(3, s.psy.belief + (STRONG.test(low) ? 2 : 1));
          notes.push('he is playing along with Ms. Starling (her belief that he is innocent: ' + s.psy.belief + ' out of 3)');
          if (s.psy.belief >= 3 && s.psy.convinced == null) { s.psy.convinced = s.turns.length; notes.push('MS. STARLING IS NOW CONVINCED HE IS INNOCENT. She says so. The captain believes everything she says'); }
        }
      }
      /* 7. the rookie's tape: you tell them */
      if (s.tape && s.tape.dead && !s.tape.deadFound && /(tape|recorder|record(ing)?|reels?|counter)\b[^.?!]{0,40}\b(not|isn'?t|never|wasn'?t|off|zero|000|broken|running|moving|stopped)|never (pressed|hit|pushed) (record|play)|nothing('?s| is| was)? (being )?recorded/.test(low)) s.rk.tellTape = true;
    }
    /* 8. the legend, watching your nerve */
    if (s.leg && has('legend') && present(has('legend')) && s.leg.decided == null) {
      var w = words(t), n0 = s.leg.nerve;
      if (!t) { if (s.leg.sil < 2) s.leg.nerve++; s.leg.sil++; }
      else {
        s.leg.sil = 0;
        if (cl === 'confess') s.leg.nerve = -3;
        else if (cl === 'beg') s.leg.nerve -= 2;
        else if (cl === 'insult' || cl === 'threat') s.leg.nerve -= 1;
        else if (w > 35 || /!{2,}/.test(t)) s.leg.nerve -= 1;
        else if (w <= 7 && !/\?/.test(t) && cl !== 'joke') s.leg.nerve += 1;
      }
      s.leg.nerve = clamp(s.leg.nerve, -3, 6);
      if (s.leg.nerve !== n0) notes.push('Halvorsen is weighing his nerve: ' + s.leg.nerve + ' out of 5' + (s.leg.nerve > n0 ? ' (that impressed him)' : ' (that did not)'));
      if (s.leg.nerve >= 5 && s.turns.length >= 6) { s.leg.decided = s.turns.length; notes.push('HALVORSEN HAS DECIDED HE IS NOT HIS GUY. He says so, quietly, and means it'); }
    }
    /* one line can only take so much out of one man, however many of his sore spots it finds */
    Object.keys(s.comp).forEach(function (k) { if (before[k] != null && before[k] - s.comp[k] > 22) s.comp[k] = before[k] - 22; });
    /* a quiet exchange gives a little back */
    Object.keys(s.comp).forEach(function (k) { if (!hit[k] && s.comp[k] > 0 && s.comp[k] < 100 && present(k)) s.comp[k] = Math.min(100, s.comp[k] + 1); });
  };
  /* what the model said about them: lower only, and not all at once. and quitting, if he asked, when it's nearly true */
  PE.onReply = function (r) {
    var s = S(); if (!s || !s.comp || !r) return;
    if (r.composure) for (var k in r.composure) { if (s.comp[k] == null) continue; var v = clamp(+r.composure[k] || 0, 0, 100); if (v < s.comp[k]) s.comp[k] = Math.max(v, s.comp[k] - 15); }
    (r.lines || []).forEach(function (l) {
      if (l.do !== 'quit') return;
      if (s.comp[l.who] != null && s.comp[l.who] <= 35 && present(l.who)) { s.comp[l.who] = 0; l.do = 'none'; }
      else l.do = 'sit_back';
    });
  };

  /* ---------------- after every exchange */
  PE.after = function (next) {
    var s = S(); if (!s || s.done) return next();
    /* not while Ms. Moreau is talking, and not while the polygraph is being set up */
    if (s.cel && s.cel.here || s.poly && s.poly.on && s.poly.phase !== 'test') return next();
    var steps = [hint, histOutcome, quitCheck, rookieCheck, psychicCheck, legendCheck, fridgeCheck, badgeCheck];
    (function run(i) { if (!S() || S().done) return; if (i >= steps.length) return next(); try { steps[i](function () { run(i + 1); }); } catch (e) { G.err('people', e); run(i + 1); } })(0);
  };
  /* the history shows, once, early: a joke that lands wrong */
  function hint(next) {
    var s = S(); if (!s.hist || s.hist.hinted || !bothHere() || s.turns.length < 3 || s.lawyer && s.lawyer.here) return next();
    if (!(s.turns.length >= 4 || chance(0.5))) return next();
    s.hist.hinted = true;
    X().notes.push('their history showed for a second (' + histText(s.hist) + '): "' + fill(HIST[s.hist.k].seam[0][1]) + '" / "' + fill(HIST[s.hist.k].seam[1][1]) + '"');
    exchange(HIST[s.hist.k].seam, next);
  }
  function histOutcome(next) {
    var s = S(), h = s.hist; if (!h || h.done || h.seam < 3 || !bothHere()) return next();
    var c1 = s.comp[h.one] == null ? 50 : s.comp[h.one], c2 = s.comp[h.other] == null ? 50 : s.comp[h.other];
    var r = Math.random(), out = r < 0.45 ? 'storm' : r < 0.7 ? 'pulled' : 'made';
    if (Math.min(c1, c2) < 30) out = 'storm';
    if (c1 < 35 && c2 < 35) out = 'pulled';
    if (s.force && s.force.pulled) out = 'pulled'; if (s.force && s.force.stormout) out = 'storm'; if (s.force && s.force.makeup) out = 'made';
    h.done = out;
    var x = X(), H = HIST[h.k];
    if (out === 'storm') {
      var who = c1 <= c2 ? h.one : h.other, d = D.get(who), o = D.get(who === h.one ? h.other : h.one);
      exchange([H.fight[0]], function () {
        if (!S() || S().done || !d) return next();
        var dur = x.bark(d, fill(H.storm), { shout: true, mood: 'furious' });
        setTimeout(function () {
          if (!S() || S().done) return;
          D.leave(d); s.present = s.present.filter(function (q) { return q !== who; }); (s.left = s.left || []).push(who);
          x.note(D.name(d.p) + ' storms out');
          if (o) { drain(o.key, 20, 'the partner who stormed out'); D.mood(o, 'nervous'); }
          x.notes.push('their history blew up: ' + D.name(d.p) + ' STORMED OUT. ' + (o ? D.name(o.p) + ' is alone with him now, and rattled' : ''));
          if (TR.cctv) TR.cctv.shot('storm', { dur: 2.2 });
          x.save(); setTimeout(next, 2400);
        }, dur * 1000 + 600);
      });
      return;
    }
    if (out === 'pulled') {
      exchange(H.fight, function () {
        if (!S() || S().done) return;
        if (TR.cctv) TR.cctv.shot('partners', { dur: 2.6 });
        TR.ev.captain(['Both of you. My office. NOW.', 'Enough. ENOUGH. Both of you, out. My office.'], 300, function () {
          s.present.slice().forEach(function (k) { var d = D.get(k); if (d && !d.p.civ && !d.p.lawyer) D.leave(d); });
          TR.ev.captain(['...And cut him loose. I am not having THAT on tape.', '...And somebody cut the suspect loose. I can\'t use any of this.'], 1600, function () {
            x.endNow('walk', { lines: [{ who: null, say: 'Cut him loose.' }], byTag: 'CAPT. HALLORAN', why: 'partners' });
          });
        });
      });
      return;
    }
    exchange(H.fight.slice(0, 1).concat(H.make), function () {
      if (!S() || S().done) return;
      [h.one, h.other].forEach(function (k) { if (s.comp[k] != null) s.comp[k] = Math.min(100, s.comp[k] + 25); var d = D.get(k); if (d) D.mood(d, 'angry'); });
      s.suspicion = clamp((s.suspicion || 50) + 12, 0, 100);
      x.notes.push('THEY MADE UP, right there in front of him, and now they are coming at him together, twice as hard');
      x.save(); next();
    }, 600);
  }
  function quitCheck(next) {
    var s = S(); if (!s.comp || PE.alone) return next();
    var d = dets().filter(function (q) { return s.comp[q.key] != null && s.comp[q.key] <= 0 && !q.p.fridge; })[0];
    if (!d || s.lawyer && s.lawyer.here || s.cel && s.cel.here) return next();
    quit(d, next);
  }
  function rookieCheck(next) {
    var s = S(); if (!s.rk) return next();
    if (s.tape && s.tape.dead && !s.tape.deadFound) {
      var partner = dets().filter(function (q) { return q.key !== s.rk.key; })[0];
      if (partner && (s.rk.tellTape || s.turns.length >= 4 && chance(0.12) || s.rk.partnerIn != null && s.turns.length - s.rk.partnerIn >= 1 && chance(0.5))) return rookieTapeFound(next);
      if (partner && s.rk.partnerIn == null) s.rk.partnerIn = s.turns.length;
    }
    if (s.rk.keysAt && !s.rk.keysDone && s.turns.length >= s.rk.keysAt && present(s.rk.key)) return rookieKeys(next);
    next();
  }
  /* she's sure, and nobody's said it out loud yet: she does, and the captain listens to her */
  function psychicCheck(next) {
    var s = S(), pk = has('psychic'); if (!s.psy || s.psy.convinced == null || !pk || !present(pk) || s.turns.length - s.psy.convinced < 2) return next();
    var x = X(), d = D.get(pk), o = dets().filter(function (q) { return q.key !== pk; })[0];
    D.act(d, 'vision');
    var t = x.bark(d, pick(['He didn\'t do it. I\'ve seen it. The spirits don\'t lie, detective.', 'I saw where he was, dear. It wasn\'t there. He\'s innocent.']), { delay: 1200 }) * 1000 + 1500;
    if (o) t += x.bark(o, pick(['...Ma\'am, with respect...', 'Oh, come ON.', '...You can\'t be serious.']), { delay: t }) * 1000 + 300;
    setTimeout(function () {
      if (!S() || S().done) return;
      TR.ev.captain(['...She\'s never been wrong. Not once. Cut him loose.', 'If Ms. Starling says he didn\'t do it, he didn\'t do it. Cut him loose.'], 300, function () {
        x.endNow('walk', { lines: [{ who: null, say: 'She\'s never been wrong. Cut him loose.' }], byTag: 'CAPT. HALLORAN', why: 'psychic' });
      });
    }, t);
  }
  function legendCheck(next) {
    var s = S(), lk = has('legend'); if (!s.leg || !lk || !present(lk)) return next();
    var x = X(), d = D.get(lk);
    if (!s.leg.told && s.turns.length >= 2 && s.turns.length <= 5 && T.flip.st === 'up' && chance(0.6)) {
      s.leg.told = true; D.act(d, 'tap');
      var t0 = x.bark(d, pick(['See that? The 38, there. I carved that. The night Ren walked out of this room.', 'Thirty-eight. Carved it myself, with my car key. Same chair you\'re in. Same cuffs.']), { delay: 300 });
      x.notes.push('Halvorsen told him he carved the 38 into the table the night Ren walked out');
      setTimeout(next, t0 * 1000 + 700); return;
    }
    if (s.leg.decided == null || s.turns.length - s.leg.decided < 2) return next();
    var o = dets().filter(function (q) { return q.key !== lk; })[0];
    D.act(d, 'tap');
    var t = x.bark(d, '...You\'re not my guy, son.', { delay: 900 }) * 1000 + 1200;
    if (o) t += x.bark(o, pick(['Dutch? ...You sure?', 'Wait. What?']), { delay: t }) * 1000 + 300;
    t += x.bark(d, pick(['Forty-one years. Let him go.', 'I know. Let him go.']), { delay: t + 200 }) * 1000 + 500;
    setTimeout(function () { if (!S() || S().done) return; x.endNow('walk', { lines: [{ who: lk, say: 'You\'re not my guy, son.' }], why: 'legend' }); }, t);
  }
  function fridgeCheck(next) {
    var s = S(), f = s.fr; if (!f || !present(f.key) || T.flip.st !== 'up') return next();
    var d = D.get(f.key), x = X();
    if (f.giveCode && !f.given.code && s.turns.length >= f.codeAt) {
      f.given.code = true;
      setTimeout(function () {
        if (!S() || S().done) return;
        var txt = pick(['DOOR. ', 'THE DOOR: ', 'KEYPAD. ']) + f.code.split('').join('-') + '.';
        D.say(d, txt); PE.noteFrom(d, txt, { code: true });
        x.line({ tag: 'DET. FRIGIDAIRE (A NOTE)', text: txt, dur: 2, col: '#e8d27a' }); x.log('det', 'DET. FRIGIDAIRE (A NOTE)', txt);
        setTimeout(next, 2400);
      }, 900);
      return;
    }
    if (f.giveKey && !f.given.key && s.turns.length >= f.keyAt) {
      f.given.key = true;
      setTimeout(function () {
        if (!S() || S().done) return;
        var txt = pick(['YOU DIDN\'T GET THIS FROM ME.', 'CHECK THE BACK. DON\'T LOOK DOWN.', 'COLD HANDS. WARM HEART.']);
        D.say(d, txt); PE.noteFrom(d, txt, { key: true });
        x.line({ tag: 'DET. FRIGIDAIRE (A NOTE)', text: txt, dur: 2, col: '#e8d27a' }); x.log('det', 'DET. FRIGIDAIRE (A NOTE)', txt);
        setTimeout(next, 2400);
      }, 900);
      return;
    }
    next();
  }
  /* the badge you took: somebody notices it's gone. or, left on the table, somebody pockets it */
  function badgeCheck(next) {
    var s = S(), x = X(), d = dets().filter(function (q) { return !q.p.fridge; })[0];
    if (s.badge && d && !s.badge.noticed && s.turns.length - s.badge.at >= 1 && chance(0.12)) {
      s.badge.noticed = true;
      var t = x.bark(d, pick(['Hang on. Where\'s his badge? It was right there.', 'Where did the badge go. ...Where did the BADGE go.']), { delay: 300 });
      setTimeout(function () { if (!S() || S().done) return; x.bark(d, 'Empty your hands. Now.', { delay: 200, mood: 'angry' }); setTimeout(function () { s.badge = null; if (TR.keys) TR.keys.caught(d, 'badge'); setTimeout(next, 3200); }, 1500); }, t * 1000 + 600);
      return;
    }
    if (T.props.badge.here && d && s.quit && s.turns.length - s.quit.at >= 2 && chance(0.4)) {
      T.props.badge.here = false; s.badgeGone = true;
      x.note(D.name(d.p) + ' picks the badge up off the table and pockets it');
      return setTimeout(next, 800);
    }
    next();
  }

  /* ---------------- the reason a walk happened, for the card and the paper */
  PE.walkWhy = function (r) {
    var s = S(), last = r && r.lines && r.lines.length ? r.lines[r.lines.length - 1] : null, d = last ? D.get(last.who) : null;
    if (s.psy && has('psychic') && (s.psy.convinced != null || d && d.p.role === 'psychic')) return 'psychic';
    if (s.leg && has('legend') && (s.leg.decided != null || d && d.p.role === 'legend')) return 'legend';
    if (d && d.p.role === 'rookie') return 'rookie';
    return '';
  };
  /* a walk the model gave: if it was the psychic's, the captain has a word first */
  PE.beforeEnd = function (r, go) {
    var s = S(); if (!s || !r || r.verdict !== 'walk' || r.why) return go();
    r.why = PE.walkWhy(r);
    if (r.why === 'psychic' && TR.ev) { TR.ev.captain(['...She\'s never been wrong. Not once. Cut him loose.', 'If Ms. Starling says so, that\'s good enough for me. Cut him loose.'], 600, function () { r.byTag = 'CAPT. HALLORAN'; go(); }); return; }
    go();
  };

  /* ---------------- what whoever's playing them needs to know about all this */
  PE.status = function (s) {
    var out = [];
    if (s.comp) {
      var parts = Object.keys(s.comp).filter(function (k) { return s.present.indexOf(k) >= 0; }).map(function (k) { var c = s.comp[k]; return k + ' ' + c + '/100' + (c <= 20 ? ' (one more push and he quits)' : c <= 40 ? ' (rattled)' : ''); });
      if (parts.length) out.push('Composure (how much of each of them is left; the game makes one quit at 0): ' + parts.join(', '));
    }
    if (s.hist && s.present.indexOf(s.hist.one) >= 0 && s.present.indexOf(s.hist.other) >= 0) out.push('Partners A and B: ' + histText(s.hist) + '. ' + (s.hist.done === 'made' ? 'They just made up in front of him and are now coming at him together, twice as hard' : s.hist.picks ? 'He has picked at it ' + s.hist.picks + ' time' + (s.hist.picks > 1 ? 's' : '') + '; it is getting to them' : 'He does not know about it; let it show in small ways (sniping, covering for each other, a joke that lands wrong)'));
    if (s.quit) out.push(s.quit.name + ' quit at exchange ' + s.quit.at + (s.quit.badge ? (s.badge ? '; his badge went missing off the table' : T.props.badge.here ? '; his badge is still on the table' : '') : ''));
    if (s.psy && s.present.indexOf(has('psychic')) >= 0) out.push('Ms. Starling\'s belief that he is innocent: ' + s.psy.belief + '/3' + (s.psy.convinced != null ? '. SHE IS CONVINCED HE IS INNOCENT: she says so now, and the captain believes her (verdict "walk")' : ''));
    if (s.leg && s.present.indexOf(has('legend')) >= 0) out.push('Halvorsen is weighing his nerve: ' + s.leg.nerve + '/5' + (s.leg.decided != null ? '. HALVORSEN HAS DECIDED HE IS NOT HIS GUY: he says so (verdict "walk")' : ''));
    if (s.fr && s.present.indexOf(s.fr.key) >= 0) out.push(s.fr.key + ' (Det. Frigidaire) is a refrigerator in a trench coat. It cannot speak: each of its "say" lines is a note it slides across the table, ALL CAPS, under 12 words, blunt or cryptic. Use do "note" for it. Nobody in the building ever acknowledges it is a refrigerator. It decides the verdict like any detective');
    return out;
  };
  PE.profile = function (p, k, s) {
    var t = '';
    if (s.hist && (s.hist.one === k || s.hist.other === k)) t += ' HISTORY: ' + histText(s.hist) + '.';
    if (s.comp && s.comp[k] != null) t += ' COMPOSURE: ' + s.comp[k] + '/100.';
    return t;
  };
  /* the console: setting a night up by hand */
  PE.set = function (o) { var s = S(); if (!s) return false; for (var k in o) { if (k === 'comp') Object.keys(o.comp).forEach(function (q) { s.comp[q] = o.comp[q]; }); else s[k] = o[k]; } X().save(); return true; };
})();
