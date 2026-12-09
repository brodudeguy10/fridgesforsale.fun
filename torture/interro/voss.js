/* ============================================================
   INTERROGATION ROOM 2: Lt. Mara Voss, county crisis team. (stage 4c)
   your cuffs are off and the gun's in his ear. the other one backs
   out with his hands up, the door shuts, and a woman's voice comes
   through it, calm, like she's ordering lunch: "This is Lieutenant
   Mara Voss. I'm not coming in. You're not coming out. So let's
   talk."
   she talks through the door; whoever's playing them plays her and
   the man you're holding. what you say moves a number she never
   tells you: make demands she can work with, give her your name,
   keep him breathing, and around sixty she offers you the walk (out
   through the bullpen with him in front of you, down the steps,
   shove him at her at the curb and run). threaten him, scream, fire
   a round, or let it drag past seven exchanges, and the county riot
   team comes through the one-way mirror. put it down, and it's over
   the way those always end.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, T = TR.table, room = TR.room, D = TR.dets, U = TR.iui;
  var clamp = G.clamp, rnd = G.rnd, pick = G.pick;
  var VS = TR.voss = {};
  var TAG = 'LT. VOSS (THROUGH THE DOOR)', COL = '#e6a3b4';
  VS.TAG = TAG; VS.COL = COL;
  function X() { return TR.irx; }
  function S() { var x = X(); return x && x.S ? x.S() : null; }
  function GN() { return TR.gun; }
  function hostage() { var s = S(); return s && s.voss ? D.get(s.voss.key) : null; }

  VS.on = function () { var s = S(); return !!(s && s.voss && !s.voss.outcome && !s.done); };
  VS.busy = function () { var s = S(); return !!(s && s.voss); };
  VS.init = function (s) {
    if (!s.voss || s.voss.outcome) return;
    /* back after a reload: he's still standing where you left him, hands up; she's still at the door */
    setTimeout(function () { var h = hostage(); if (h) { h.frozen = 'hands'; D.setPose(h, 'hands'); h.post = T.cx + (h.home < T.cx ? -60 : 60); } }, 2600);
  };

  /* ---------------- it starts: the other one backs out, the door shuts, her voice */
  VS.start = function (d) {
    var s = S(), x = X(); if (!s || s.done || !d) return;
    s.voss = { key: d.key, name: D.name(d.p), beat: 0, trust: 35, offered: false, outcome: '', said: [], demands: [], shots: 0, at: s.turns.length };
    x.setBusy(true, '');
    x.mark('HOSTAGE: ' + D.name(d.p).toUpperCase());
    x.charge('Kidnapping of a peace officer');
    x.charge('Hostage taking');
    /* him: round the table to you, your free arm across his chest (as far as this room is concerned: right in front of
       you, hands up, the barrel at his ear) */
    d.frozen = 'hands'; D.setPose(d, 'hands'); d.lookAt = 'you'; D.mood(d, d.p.role === 'dirty' ? 'smug' : 'nervous');
    d.post = T.cx + (d.home < T.cx ? -60 : 60);
    x.bark(d, pick(d.p.role === 'dirty' ? ['Easy. Easy, partner. I\'m worth more to you breathing.', 'Okay. Okay. You and me. Let\'s keep this friendly.'] : d.p.role === 'rookie' ? ['Oh no. Oh no no no. It\'s my FIRST DAY.', 'Please. I-I just got my badge. Please.'] : d.p.role === 'legend' ? ['...Forty-one years. And it\'s a hostage. Huh.', '...All right, son. All right.'] : ['Okay. Okay. I\'m not gonna do anything stupid.', 'Easy. Easy. I\'m right here. I\'m not going anywhere.']), { delay: 300 });
    /* the other one, out, backwards, hands up, the door shut behind him */
    var other = D.here().filter(function (q) { return q !== d && !q.p.lawyer && !q.p.civ; })[0];
    if (other) {
      setTimeout(function () {
        if (!S() || S().done) return;
        other.frozen = null; other.drawn = false; other.held = null;
        x.bark(other, pick(['I\'m going. I\'m going. Nobody do anything.', 'Okay. I\'m backing out. Easy.', 'I\'m out. I\'m out. Don\'t you hurt him.']), { delay: 100 });
        setTimeout(function () { if (!S() || S().done) return; D.leave(other); s.present = s.present.filter(function (k) { return k !== other.key; }); x.note(D.name(other.p) + ' backs out of the room with his hands up'); }, 1400);
      }, 2200);
    }
    var law = D.here().filter(function (q) { return q.p.lawyer || q.p.civ; });
    law.forEach(function (q, i) { setTimeout(function () { if (!S() || S().done) return; D.leave(q); x.note(D.name(q.p) + ' leaves, fast, without a word'); }, 3000 + i * 700); });
    if (TR.cctv && !room.cam.shot) TR.cctv.shot('hostage', { dur: 3.6 });
    setTimeout(function () {
      if (!S() || S().done) return;
      room.closeDoor();
      var Y = TR.syn; if (Y && Y.boots) Y.boots(18, 4);
      setTimeout(function () {
        if (!S() || S().done) return;
        var nk = s.nick ? ' I know they call you ' + titled(s.nick) + '. I\'d rather call you something else, if you\'ll tell me what.' : '';
        var dur = VS.say('This is Lieutenant Mara Voss, county crisis team. I\'m not coming in, and you\'re not coming out, so let\'s just talk.' + nk + ' Is ' + D.name(d.p) + ' hurt?');
        x.notes.push('HE TOOK ' + D.name(d.p).toUpperCase() + ' HOSTAGE AT GUNPOINT. ' + (other ? D.name(other.p) + ' backed out of the room. ' : '') + 'The door is shut. Lt. Mara Voss of the county crisis team is talking to him through it');
        var t = { voss: 'arrive', you: null, notes: [] };
        setTimeout(function () { if (!S() || S().done) return; s.turns.push(t); t.reply = { lines: [{ who: 'V', say: s.voss.said[0] || '', do: 'none' }] }; x.save(); x.setBusy(false); U.focus(); }, dur * 1000 + 400);
      }, 2400);
    }, 3800);
  };
  function titled(n) { return String(n).toLowerCase().replace(/(^|\s)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }

  /* ---------------- her voice: through the steel door and the gap under it */
  VS.say = function (text) {
    var s = S(), x = X(); if (!s) return 1;
    var Y = TR.syn, b = Y && Y.bus ? Y.bus('door') : null, dur = 0;
    if (b) dur = Y.babble(b, text, { pitch: 176, gain: 0.36 }) || 0;
    if (!dur) dur = Math.max(1, String(text).length * 0.055);
    x.line({ tag: TAG, text: text, dur: dur, col: COL });
    x.log('det', TAG, text);
    if (s.voss) { s.voss.said.push(text); if (s.voss.said.length > 12) s.voss.said.shift(); }
    room.door.shake = 0.3;
    return dur;
  };

  /* ---------------- what you said, and what it does to the number she never says out loud */
  var KIND = [
    ['quit', /\b(i give up|i'?m coming out|i surrender|i'?ll put it down|putting it down|you win|i'?m done|okay i'?m done|i'?ll come out)\b/i, 0],
    ['threat', /\b(kill (him|you|everyone|everybody)|blow (his|your) (head|brains)|i'?ll shoot|i will shoot|he'?s dead|he dies|paint the wall|count(ing)? to|last chance|one more step)\b/i, -18],
    ['abuse', /\b(fuck|shut up|bitch|cunt|screw you|go to hell|piss off)\b/i, -9],
    ['silly', /\b(pizza|burger|helicopter|jet|boat|a fridge|refrigerator|limo|milkshake|cigarettes?|a beer|tacos?|lawyer|celeste|glick|a puppy|my mom|ice cream)\b/i, 4],
    ['demand', /\b(car|van|ride|let me (go|walk|leave|out)|out of here|walk out|clear the (hall|hallway|building)|nobody follow|no cops|back off|step back|i want|i need|give me|get me)\b/i, 9],
    ['name', /\b(my name is|i'?m [A-Z][a-z]+|call me|they call me)\b/, 8],
    ['calm', /\b(okay|ok|fine|alright|all right|i hear you|i understand|deal|yes|yeah|sure|i'?m listening|nobody has to get hurt|nobody'?s getting hurt|he'?s fine|he'?s okay|not hurt)\b/i, 6],
    ['ask', /\b(why should i|how do i know|what happens|promise|guarantee|swear)\b/i, 4]
  ];
  function classify(t) {
    if (!t) return { k: 'silence', d: -6 };
    for (var i = 0; i < KIND.length; i++) if (KIND[i][1].test(t)) return { k: KIND[i][0], d: KIND[i][2] };
    if (/[A-Z]{6,}/.test(t) && t === t.toUpperCase()) return { k: 'scream', d: -7 };
    return { k: 'talk', d: 3 };
  }
  VS.classify = classify;
  VS.onYou = function (turn, t) {
    var s = S(); if (!s || !s.voss) return;
    var v = s.voss, c = classify(t);
    v.beat++; turn.vossBeat = v.beat; turn.vossKind = c.k;
    v.trust = clamp(v.trust + c.d, 0, 100);
    if (c.k === 'demand' || c.k === 'silly') { v.demands.push(String(t).slice(0, 80)); if (v.demands.length > 5) v.demands.shift(); }
    if (c.k === 'quit') v.quit = true;
    /* she offered and you said yes */
    if (v.offered && /\b(yes|yeah|ok|okay|deal|fine|alright|all right|do it|let'?s go|sure)\b/i.test(t) && !/\b(no|not|don'?t|never)\b/i.test(t)) v.accept = true;
    X().save();
  };
  /* the model's own read on how it went, a little: it can't run the number, only lean on it */
  VS.onReply = function (r) {
    var s = S(); if (!s || !s.voss || !r) return;
    if (r.trust != null && isFinite(r.trust)) s.voss.trust = clamp(s.voss.trust + clamp(Math.round(r.trust), -10, 10), 0, 100);
    r.verdict = ''; r.enter = ''; r.leave = ''; r.photo = 0;
    var hk = s.voss.key;
    r.lines = (r.lines || []).filter(function (l) { return l.who === 'V' || l.who === hk; });
    r.lines.forEach(function (l) { if (l.who !== 'V' && !/^(none|stare)$/.test(l.do || '')) l.do = 'none'; if (l.who === 'V') l.do = 'none'; });
    if (!r.lines.length) r.lines.push({ who: 'V', say: pick(['I\'m still here.', 'Talk to me.', 'Still listening.']), do: 'none' });
    /* she offers the walk when the number's there (or, a minute later, if it's nearly there) */
    var v = s.voss;
    if (!v.offered && !v.quit && (v.trust >= 60 && v.beat >= 2 || v.trust >= 45 && v.beat >= 4)) {
      v.offered = v.beat;
      r.lines.push({ who: 'V', say: pick(OFFER).replace('{h}', v.name), do: 'none' });
    }
  };
  var OFFER = [
    'Okay. Here\'s what I can do. You walk {h} out the front. Nobody touches you in the bullpen. You get to the street, you let him go. That\'s the deal. Yes or no.',
    'Listen to me. I can clear the bullpen. You walk him out the front door, down the steps, and at the curb you let him go. Nobody follows you for a count of sixty. Say yes.',
    'I\'ve got the captain on the other line and he hates this, so listen. Out the front, with {h}. Let him go at the curb. Nobody\'s going to stop you. Do we have a deal?'
  ];

  /* ---------------- after her line: the deal, the breach, or another round */
  VS.after = function (next) {
    var s = S(), x = X(); if (!s || s.done || !s.voss || s.voss.outcome) return next();
    var v = s.voss, h = hostage();
    if (v.quit) { setTimeout(function () { GN().putDown(); }, 600); return; }
    if (v.accept) { v.outcome = 'deal'; x.save(); setTimeout(walk, 900); return; }
    if (!h || !h.g || !h.g.alive) { v.outcome = 'breach'; setTimeout(function () { breach('he shot his hostage'); }, 1200); return; }
    if (v.trust < 10 || v.beat >= 7 || v.shots) { v.outcome = 'breach'; x.save(); setTimeout(function () { breach(v.shots ? 'shots fired' : v.trust < 10 ? 'she lost him' : 'out of time'); }, 900); return; }
    next();
  };
  /* a shot in here, while she's talking: the glass comes in */
  VS.onShot = function (what, d) {
    var s = S(); if (!s || !s.voss || s.voss.outcome) return;
    s.voss.shots++;
    if (what === 'det' && d && d.key === s.voss.key) X().notes.push('HE SHOT HIS HOSTAGE');
    s.voss.outcome = 'breach';
    setTimeout(function () { breach('shots fired'); }, 1400);
  };
  function breach(why) {
    var s = S(), x = X(); if (!s || s.done) return;
    x.mark('VOSS: "GO. GO. GO."');
    VS.say(why === 'out of time' ? 'I\'m sorry. I am. We\'re out of time.' : why === 'she lost him' ? 'Okay. Okay. ...Go.' : 'GO! GO! GO!');
    setTimeout(function () { if (GN()) GN().breach('mirror'); }, 1300);
  }
  /* you put it down: she was always going to get that one */
  VS.giveUp = function () {
    var s = S(), x = X(); if (!s || s.done || !s.voss) return;
    s.voss.outcome = 'quit';
    VS.say(pick(['Good. That\'s good. Hands on your head. Step back from it. They\'re coming in now, nice and slow.', 'Thank you. Hands on your head. Nobody is going to hurt you. Nice and slow.']));
    var h = hostage(); if (h) { h.frozen = null; D.setPose(h, 'cross'); x.bark(h, pick(['...Thank you.', 'Oh, thank God.', 'You... okay. Okay.']), { delay: 1800 }); }
    setTimeout(function () { room.openDoor(1e9); }, 3800);
    setTimeout(function () { if (GN()) GN().endGun('down'); }, 5600);
  };

  /* ---------------- the walk: out of the room with him in front of you, through the bullpen, out the front */
  function walk() {
    var s = S(), x = X(); if (!s || s.done) return;
    var v = s.voss, h = hostage();
    x.setBusy(true, '');
    VS.say(pick(['Okay. The hall\'s clear. Open the door. Slow.', 'Okay. They\'re back. Open the door, nice and slow, and walk.']));
    x.mark('THE WALK');
    setTimeout(function () {
      if (!S() || S().done) return;
      room.openDoor(1e9);
      if (h) { h.frozen = null; D.setPose(h, 'hands'); h.post = room.door.cx; h.lookAt = { x: room.door.cx, y: 140 }; }
      if (TR.cctv) TR.cctv.shot('walkout', { dur: 3 });
      var Y = TR.syn; if (Y) { if (Y.heart) { Y.heart(1); setTimeout(function () { Y.heart(1.1); }, 700); } if (Y.radio) setTimeout(function () { Y.radio('All units, hold. Hold. Nobody moves. Let him walk.', { pitch: 120, gain: 0.8 }); }, 1500); }
      setTimeout(function () { X().endHostage(v); }, 3400);
    }, 2400);
  }

  /* ---------------- what the model is told while she's at the door */
  VS.status = function (s) {
    var L = []; if (!s.voss || s.voss.outcome) return L;
    var v = s.voss;
    L.push('HOSTAGE SCENE: he has his cuffs off and ' + v.name + ' (key ' + v.key + ') at gunpoint, the barrel at his ear. The other detective backed out; the door is shut. Lt. Mara Voss (key "V"), the county crisis negotiator, talks to him through the door. Exchange ' + v.beat + ' of at most 7 with her.' + (v.offered ? ' She has offered him a deal (he walks the hostage out the front and lets him go at the curb) and is waiting for a yes.' : ''));
    if (v.demands.length) L.push('His demands so far: ' + v.demands.map(function (d) { return '"' + d + '"'; }).join('; ') + '.');
    L.push('How it is going (Voss would never say this number): ' + (v.trust >= 60 ? 'well; she thinks she can get everybody out of this' : v.trust >= 35 ? 'it could go either way' : v.trust >= 15 ? 'badly; she is losing him' : 'it is about to go very wrong'));
    return L;
  };
  VS.prompt = function (s) {
    var v = s.voss || {}, h = s.keys[v.key];
    return 'THIS SCENE (overrides the interrogation): a hostage negotiation. You play only two people now.\n' +
      '[V] Lt. Mara Voss, 49, county crisis team, twenty-two years of these. Talks through the steel door: calm, warm, slow, plain words, never threatens, never lies about small things, uses his name if she has it, asks about the hostage, repeats his words back to him, makes him feel heard. She will not promise what she cannot deliver. She can deliver food, cigarettes, a phone call, the captain backing off, and (only when the game says so) a walk out the front. Silly demands she handles with a straight face. Her lines are 1 to 3 short sentences.\n' +
      '[' + v.key + '] ' + (h ? D.name(h) : 'the hostage') + ', the hostage, at gunpoint, standing in front of him with his hands up. Terrified, in his own voice and role (' + (h ? D.ROLES[h.role] ? D.ROLES[h.role].label : h.role : 'a detective') + '). Short lines, if any. He can try to talk the suspect down, or make it worse.\n' +
      'Usually: one line from V, sometimes a line from the hostage first. No other detective speaks. Every "do" is "none". verdict MUST be "": the game decides how this ends. You may add "trust": a number from -10 to 10 for how much this exchange moved Voss toward a peaceful end.';
  };

  /* ---------------- no model: her side, and his, from the kind of thing you said */
  var V = {
    silence: ['I\'m still here. Take your time. I\'ve got nowhere to be.', 'You don\'t have to say anything. But I\'d like to hear your voice, so I know you\'re okay.', 'Quiet\'s okay. I\'ll wait.'],
    threat: ['I hear you. I do. But if anything happens to him, I can\'t help you anymore. Nobody can. Help me help you.', 'Okay. I heard that. Everybody heard that. Let\'s back up one step, you and me.', 'Nobody has to die in that room tonight. Not him, not you. Breathe.'],
    abuse: ['That\'s fine. Yell at me. I\'d rather you yell at me than at him.', 'I\'ve been called worse by better. Keep talking.', 'Okay. You\'re angry. You\'re allowed to be. Is he hurt?'],
    silly: ['{x}? I can work on that. It\'ll take a while, and I\'ll need something from you for it. How\'s {h} doing?', 'I\'m writing it down. {x}. That\'s a new one. I can ask. What do I get?', 'Okay. {x}. Let me make a call. While I do: is {h} okay?'],
    demand: ['I hear you. I can\'t do all of that. Some of it, maybe. What I need first is to hear {h}\'s voice.', 'Okay. That\'s something I can take to the captain. He\'s going to want something from you first. Let me hear {h}.', 'I can work with that. Nobody\'s going to rush that door while you and I are talking. That\'s a promise.'],
    name: ['Thank you. That helps. I\'m Mara. We\'re just two people talking through a door now.', 'Good. Good. That\'s a real name, I can use that. Is that what your mother calls you?'],
    calm: ['Good. That\'s good. Keep doing exactly that.', 'Okay. You\'re doing fine. Better than most.', 'That\'s it. Slow. We\'ve got all night.'],
    ask: ['What happens is up to you. I can tell you what happens if he walks out of there breathing: a lot less than what happens if he doesn\'t.', 'I don\'t make promises I can\'t keep. That\'s why you can trust the ones I make.'],
    scream: ['Okay. Okay. I hear you. Lower. Let\'s both go lower.', 'Hey. HEY. I\'m right here. You don\'t have to shout.'],
    talk: ['I\'m listening. Go on.', 'Tell me more about that.', 'Okay. And then what?', 'I hear you. What do you need right now?'],
    quit: ['Okay. That\'s the bravest thing anybody\'s done in this building all year. Put it down.']
  };
  var HOST = {
    good: ['Listen to her. Please. She knows what she\'s doing.', 'It\'s okay. It\'s going to be okay. Right?'],
    bad: ['You\'re making this so much worse for yourself.', 'Just shoot me or let me go. I can\'t take the talking.'],
    burned: ['Twenty-two years. This is how it ends. A hostage. Unbelievable.', 'Can somebody get me a chair at least.'],
    book: ['For the record, I am unharmed. For now.', 'Lieutenant, I am fine. Proceed.'],
    dirty: ['I got money. Real money. Let\'s talk about money.', 'Whatever she\'s offering, I\'ll double it.'],
    truecrime: ['This is the worst and best night of my life.', 'If I live I\'m doing a whole season on this.'],
    rookie: ['I want my mom.', 'Is this- is this normal? Is this a normal first day?'],
    legend: ['...', 'Easy, son. Do what she says.'],
    psychic: ['I saw this. I didn\'t say anything. I\'m sorry.', 'The energy in here is very bad, dear.'],
    vigilante: ['Do it.', 'You don\'t have the guts.']
  };
  VS.script = function (s, you) {
    var v = s.voss, c = classify(you || ''), h = s.keys[v.key], lines = [];
    var hostTalks = Math.random() < 0.35 && h;
    if (hostTalks) lines.push({ who: v.key, say: pick(HOST[h.role] || HOST.good), do: 'none' });
    /* never the same line twice in a row of hers */
    var bank = (V[c.k] || V.talk).filter(function (q) { return v.said.indexOf(q.replace(/\{h\}/g, v.name)) < 0; }); if (!bank.length) bank = V.talk.concat(V.calm).filter(function (q) { return v.said.indexOf(q) < 0; }); if (!bank.length) bank = V.talk;
    var t = pick(bank).replace(/\{h\}/g, v.name).replace(/\{x\}/g, (String(you || '').match(KIND[3][1]) || ['that'])[0]);
    lines.push({ who: 'V', say: t, do: 'none' });
    return { lines: lines, verdict: '', claims: [], charges: s.charges.slice(), suspicion: s.suspicion, mood: {}, photo: 0 };
  };
})();
