/* ============================================================
   TORTURE ROOM: the tape. (stage 4c)
   every time the corner camera takes a big moment, it keeps six
   frames a second of what it saw. when the night's over, somebody
   (on the internet, a long time later, with a microphone they
   bought for this) cuts it into one of those videos: the cold
   open with the freeze frame, the viewer discretion card, the
   channel's sting, the badge, the map, the players, and then the
   breakdown, clip by clip, a red circle round your hands, "this is
   called the false evidence ploy", a sponsor in the middle nobody
   asked for, the ending, the UPDATE card, subscribe.
   the narrator is the AI, when it's set up (one request, after the
   ending, with the night's facts and the list of clips it can cut
   to), and the offline writer when it isn't. his voice is the same
   little beeps the detectives talk in, lower and slower.
   it premieres on a video site that isn't that one, with a chat
   going by on the side, and DOWNLOAD THE TAPE records the whole
   thing, picture and sound, into a file. the last three are kept,
   and the rap sheet can play them again.
   this file runs in both pages: the room records and writes; the
   rap sheet upstairs only plays.
============================================================ */
(function () {
  'use strict';
  var TR = window.TR = window.TR || {};
  var RL = TR.reel = { clips: [], stills: {} };
  var W = 1280, H = 720, FPS = 6, MAXF = 54, MAXC = 26, CW = 320;
  function now() { return performance.now(); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function ease(k) { k = clamp(k, 0, 1); return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function titled(s) { return String(s || '').toLowerCase().replace(/(^|[\s\-"(])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  function S() { return TR.irx && TR.irx.S ? TR.irx.S() : null; }

  /* ---------------- what each moment is, for the narrator, and how much it's worth to the video */
  var KL = {
    slam: 'a detective slams the table', lights: 'the power cuts out', confess: 'the suspect confesses', heads: 'the detectives\' heads burst (the department calls it a gas leak)', glick: 'his lawyer Barry Glick walks in',
    flip: 'a detective flips the steel table over', recorder: 'the tape recorder goes off the table', evidence: 'the suspect wrecks the evidence', quit: 'a detective quits on the spot', psychflip: 'the psychiatrist leaves with a detective',
    coffee: 'coffee in a detective\'s face', storm: 'two detectives fight about their personal life', partners: 'the partners blow up at each other', caught: 'the suspect is caught trying to escape', celeste: 'Celeste Moreau walks in',
    keys: 'the suspect palms a detective\'s keys', walkout: 'somebody walks out of the room', alarm: 'the fire alarm empties the room', psych: 'the department psychiatrist arrives', polygraph: 'the polygraph is wheeled in', needle: 'the polygraph needle jumps', bullpen: 'the bullpen, from the hall camera',
    gun: 'the suspect pulls a gun', gungrab: 'the suspect lifts a gun off a detective\'s belt', shot: 'a shot is fired in the room', detshot: 'a detective is shot', breach: 'SWAT comes through the door', hostage: 'the suspect takes a hostage', death: 'the suspect dies in the room', vigilante: 'a detective pulls a gun on the suspect in the dark', lightsback: 'the lights come back on'
  };
  var PRI = { death: 10, detshot: 9.6, breach: 9.4, heads: 9.2, hostage: 9, gun: 8.8, vigilante: 8.8, flip: 8.4, shot: 8.2, confess: 8, coffee: 7.6, gungrab: 7.5, quit: 7.4, psychflip: 7.4, caught: 7.2, keys: 7, celeste: 6.8, recorder: 6.6, walkout: 6.4, storm: 6.2, partners: 6.2, alarm: 6, slam: 5.6, evidence: 5.6, lights: 5.4, lightsback: 5.2, glick: 5, polygraph: 4.6, psych: 4.4, needle: 4, bullpen: 3.6 };
  RL.KL = KL; RL.PRI = PRI;

  /* ============================================================ capture: called by the camera every frame it shows */
  var cap0 = null;
  RL.tap = function (src, shot, proj) {
    if (!shot || shot.ns || !src || !src.width) return;
    var t = now();
    if (!RL.cur || RL.cur.ref !== shot) {
      if (RL.clips.length >= MAXC) { var lo = 0; for (var i = 1; i < RL.clips.length; i++) if ((PRI[RL.clips[i].kind] || 3) < (PRI[RL.clips[lo].kind] || 3)) lo = i; RL.clips.splice(lo, 1); }
      var s = S();
      RL.cur = { ref: shot, kind: shot.kind, t0: Date.now(), turn: s ? s.turns.length : 0, frames: [], last: 0, aspect: src.width / src.height, at: proj ? targets(proj) : {} };
      RL.clips.push(RL.cur);
    }
    var c = RL.cur;
    if (t - c.last < 1000 / FPS || c.frames.length >= MAXF) return;
    c.last = t;
    try {
      if (!cap0) cap0 = document.createElement('canvas');
      var h = Math.round(CW / c.aspect); if (cap0.width !== CW || cap0.height !== h) { cap0.width = CW; cap0.height = h; }
      var x = cap0.getContext('2d'); x.drawImage(src, 0, 0, src.width, src.height, 0, 0, CW, h);
      c.frames.push(cap0.toDataURL('image/jpeg', 0.6));
    } catch (e) {}
  };
  /* where things are in the camera's picture, for the red circles */
  function targets(proj) {
    var o = {}, room = TR.room, T = TR.table, D = TR.dets;
    try {
      var put = function (k, x, y) { var p = proj(x, y); if (p && isFinite(p.x) && isFinite(p.y)) o[k] = { x: clamp(p.x, 0.04, 0.96), y: clamp(p.y, 0.04, 0.96) }; };
      if (T) { var hp = T.handsAt(); put('hands', hp.x, hp.y - 6); put('table', T.cx, T.yF + 40); var rc = T.at('rec'); put('recorder', rc.x, rc.y - 4); }
      if (room) { put('door', room.door.cx, 150); put('mirror', (room.mirror.x0 + room.mirror.x1) / 2, (room.mirror.y0 + room.mirror.y1) / 2); put('clock', room.clock.x, room.clock.y); }
      if (D) D.here().slice(0, 2).forEach(function (d, i) { var hd = d.g && d.g.parts.head; if (hd && !hd.gone && hd.attached) put(i ? 'face2' : 'face', hd.body.position.x, hd.body.position.y); var hr = d.g && d.g.parts.handR; if (hr && !hr.gone && i === 0) put('hisHands', hr.body.position.x, hr.body.position.y); });
    } catch (e) {}
    return o;
  }
  RL.reset = function () { RL.clips = []; RL.cur = null; RL.stills = {}; };

  /* ============================================================ the facts, for the narrator (either one) */
  var TECH = [
    [/minimi/i, 'MINIMIZATION'], [/maximi/i, 'MAXIMIZATION'], [/false evidence/i, 'THE FALSE EVIDENCE PLOY'], [/coffee and the soft/i, 'THE COFFEE CUP'], [/silence/i, 'STRATEGIC SILENCE'],
    [/family/i, 'THE FAMILY LEVER'], [/witness/i, 'THE PHANTOM WITNESS'], [/other guy/i, 'THE PRISONER\'S DILEMMA'], [/conscience/i, 'THE CONSCIENCE APPEAL'], [/intimidation/i, 'PROXEMIC INTIMIDATION'],
    [/flattery/i, 'THE EGO STROKE'], [/theme/i, 'THEME DEVELOPMENT'], [/help me help/i, 'HELP ME HELP YOU'], [/small lies/i, 'THE LIE LADDER'], [/sympathy/i, 'FALSE RAPPORT'], [/bored/i, 'THE BOREDOM BLUFF'],
    [/index card/i, 'THE INDEX CARD METHOD'], [/vision/i, 'THE PSYCHIC GAMBIT'], [/notes/i, 'THE NOTE'], [/hum/i, 'THE HUM']
  ];
  function techOf(t) { for (var i = 0; i < TECH.length; i++) if (TECH[i][0].test(t)) return TECH[i][1]; return 'THE REID TECHNIQUE'; }
  RL.techOf = techOf;
  var KTECH = { slam: 'THE TABLE SLAM', keys: 'THE LOOM', recorder: 'GOING OFF THE RECORD', lights: 'THE BLACKOUT', coffee: 'ESCALATION', flip: 'LOSS OF COMMAND PRESENCE', confess: 'THE ADMISSION', caught: 'FLIGHT RESPONSE', gun: 'THE STANDOFF', hostage: 'THE BARRICADE', vigilante: 'THE THROWDOWN', breach: 'DYNAMIC ENTRY', quit: 'BURNOUT', polygraph: 'THE POLYGRAPH BLUFF', psych: 'THE COMPETENCY GAMBIT', celeste: 'COUNSEL', glick: 'INEFFECTIVE COUNSEL', heads: 'THE GAS LEAK', death: 'IN CUSTODY', detshot: 'OFFICER DOWN', shot: 'DISCHARGE', partners: 'PARTNER CONFLICT', storm: 'PARTNER CONFLICT', walkout: 'THE WALKOUT', alarm: 'ENVIRONMENTAL DISRUPTION', gungrab: 'WEAPON RETENTION FAILURE', evidence: 'SPOLIATION', needle: 'THE POLYGRAPH BLUFF' };
  RL.facts = function (s, a, r) {
    var D = TR.dets, REC = TR.rec, e = s.case || {};
    var dets = Object.keys(s.keys || {}).map(function (k) { var p = s.keys[k], R0 = D && D.ROLES[p.role]; return { key: k, name: D ? D.name(p) : p.last, first: p.first, last: p.last, role: p.vig ? 'quiet one' : R0 ? R0.label : p.role, years: p.years, tactic: (p.tactics || [])[0] || '', tech: techOf((p.tactics || [])[0] || ''), tell: p.tell ? p.tell.t : '', female: !!p.female, fridge: !!p.fridge, quit: (s.quits || []).some(function (q) { return q.key === k; }), shot: !!(s.gun && s.gun.killed.indexOf(k) >= 0), vig: !!p.vig, brother: p.brotherFull || '' }; });
    var tr = (s.log || []).filter(function (l) { return !l.secret && l.text && (l.kind === 'det' || l.kind === 'you' || l.kind === 'note'); }).slice(-40).map(function (l) { return { k: l.kind, tag: l.tag || '', text: String(l.text).slice(0, 200), t: l.t }; });
    var clips = RL.clips.filter(function (c) { return c.frames.length >= 3; }).map(function (c, i) { return { i: i, kind: c.kind, what: KL[c.kind] || c.kind, turn: c.turn, n: c.frames.length }; });
    var dead = (e.victims || []).filter(function (v) { return v.dead && !v.dusty; });
    var kind = s.endKind || 'jail', nk = null; try { if (REC && r && a) { var nn = REC.nickname(r, REC.indexOf(r, a.id) + 1); nk = nn && nn.name !== 'NEW GUY' ? nn.name : null; } } catch (er) {}
    return {
      id: s.id, n: e.n || 1, date: e.date || Date.now(), kind: kind, why: (a && a.press && a.press.why) || '', how: (a && a.press && a.press.how) || '',
      nick: nk, dets: dets, dead: dead.length, victimNames: dead.slice(0, 4).map(function (v) { return v.name; }), cops: (e.copsKilled || []).map(function (c) { return c.name; }),
      tool: REC && a ? (REC.signature(a) || {}).tool || '' : '', sentence: s.sentence ? s.sentence.text : '', confessed: !!s.confessed, turns: (s.turns || []).length,
      died: s.dead || null, gun: s.gun && s.gun.have !== undefined ? { from: s.gun.from, shots: s.gun.shots.map(function (q) { return q.what; }), killed: s.gun.killed.length, end: s.gun.end || '' } : null,
      hostage: s.voss ? { name: s.voss.name, outcome: s.voss.outcome } : null, vig: s.vig && s.vig.stage === 'done' ? { outcome: s.vig.outcome, name: (dets.filter(function (d) { return d.vig; })[0] || {}).name, brother: (dets.filter(function (d) { return d.vig; })[0] || {}).brother } : null,
      tape: s.tape ? { snapped: s.tape.state === 'broken', dead: !!s.tape.dead } : null, transcript: tr, clips: clips, minutes: Math.round(((s.elapsed || 0) + Date.now() - (s.started || Date.now())) / 60000)
    };
  };

  /* ============================================================ the offline narrator */
  var CHANNELS = [['JIM CAN\'T SLEEP', 'JC'], ['EXPLAIN WITH US', 'EW'], ['DARK ROOM DOSSIER', 'DR'], ['THE INTERVIEW TAPES', 'IT'], ['BEHAVIORAL BREAKDOWN', 'BB'], ['CASE CLOSED (MOSTLY)', 'CC'], ['TRUE CRIME DAD', 'TD']];
  var SPONSORS = [
    { name: 'LENNY\'S FRIDGES', say: 'This video is sponsored by Lenny\'s Fridges. Whether you need a side-by-side or a chest freezer with no questions asked, Lenny\'s has it. Use code INTERVIEW2 for nothing off.', code: 'INTERVIEW2' },
    { name: 'BARRY GLICK, ATTORNEY', say: 'Today\'s video is brought to you by Barry Glick, Attorney at Law. You did it? He doesn\'t care. Payment plans available. His notary license has expired.', code: '555-GLICK' },
    { name: 'BETTERCELL', say: 'This video is sponsored by BetterCell, online therapy for people currently in a holding cell. Talk to a licensed professional through the bars. First session is free if you\'re innocent.', code: 'FREEDOM' },
    { name: 'RAID: PRECINCT LEGENDS', say: 'This video is sponsored by Raid: Precinct Legends, the mobile game where you collect over four hundred detectives. Download it now. Do not talk to the refrigerator.', code: 'GASLEAK' }
  ];
  RL.SPONSORS = SPONSORS;
  var COMMENTS = ['the way he looked at the camera at 2:14', 'jim would have had a field day with this one', 'who else is here after the paper', 'the detective\'s face when', 'i\'ve watched this 11 times and i still don\'t know what happened', 'never thought i\'d see precinct 9 footage', 'the red circle did NOT need to be that big', 'this channel never misses', 'the fridge. the FRIDGE.', 'sponsor skip 3:40', '"i don\'t recall" is crazy work', 'love how the narrator just pauses for 4 seconds', 'my dad was a cop in marlow and he says this is all true', 'notice his hands. NOTICE HIS HANDS.', 'first', 'he should have stayed silent. ALWAYS stay silent', 'the coffee. why is it always the coffee', 'imagine being the guy who has to clean that room'];
  RL.write = function (F) {
    var ch = pick(CHANNELS), d0 = F.dets[0] || { name: 'the detective', tech: 'THE REID TECHNIQUE' }, d1 = F.dets[1];
    var who = F.nick ? 'the man Precinct 9 calls ' + titled(F.nick) : 'the suspect';
    var out = ({ walk: 'walked out of Precinct 9 without charges', unfit: 'was sent to Marlow State Hospital', keys: 'walked out of the building with a detective\'s keys', escape: 'walked out the back while two detectives died of what the department calls a gas leak', hostage: 'walked out the front door with a detective as a shield', died: 'never left Interview Room 2', jail: F.sentence ? 'was sentenced to ' + F.sentence : 'was charged', lawyer: 'was talked into a conviction by his own lawyer', celeste: 'got a deal from Celeste Moreau' })[F.kind] || 'was charged';
    var big = F.clips.slice().sort(function (a, b) { return (PRI[b.kind] || 3) - (PRI[a.kind] || 3); });
    var cold = big[0], end = F.clips[F.clips.length - 1];
    var seen = {}, beats = F.clips.filter(function (c) { return c !== cold || F.clips.length < 3; }).slice(-6).map(function (c, i) {
      var d = F.dets[i % Math.max(1, F.dets.length)] || d0, tech = KTECH[c.kind] || d.tech;
      return { clip: c.i, say: beatLine(c, d, tech, F, i, seen), circle: CIRC[c.kind] || pick(['hands', 'face', 'table']), card: tech, slow: PRI[c.kind] >= 8 };
    });
    if (!beats.length) beats.push({ clip: -1, say: 'There is no footage of most of the night. The camera in the corner was off more than it was on. That, in itself, is a technique.', circle: 'none', card: 'THE MISSING TAPE', slow: false });
    var sp = pick(SPONSORS);
    return {
      channel: ch[0], mark: ch[1], title: pick([(F.nick ? (/^THE /.test(F.nick) ? titled(F.nick) : 'The Man They Call "' + titled(F.nick) + '"') : 'The Marlow Basement Suspect') + ' Tried To Outsmart ' + (F.dets.length > 1 ? 'Two Detectives' : 'A Detective'), 'He Didn\'t Know The Camera Was Recording', 'Detectives Realize He\'s Not Like Other Suspects', 'The Most Disturbing Interrogation In Precinct 9 History', (F.nick ? 'The "' + titled(F.nick) + '"' : 'The Fifth Street') + ' Interrogation: A Full Breakdown', F.kind === 'died' ? 'He Never Left Interview Room 2' : F.kind === 'hostage' ? 'He Walked A Detective Out The Front Door' : 'What Happened In Interview Room 2']),
      thumb: [pick(['HE KNEW', 'WATCH HIS HANDS', 'THE CAMERA', 'NOT NORMAL', 'HE SMILED']), pick(['THE WHOLE TIME', 'AT 2:14', 'WAS ON', 'BEHAVIOR', '?!'])],
      cold: pick(['This is ' + who + '. In about ' + Math.max(12, F.minutes || 40) + ' minutes, he ' + out + '. But first, he has a few things to say.', 'What you are about to see has never been shown on ViewTube. And after tonight, you will understand why.', 'Most suspects ask for a lawyer at this point. ' + cap(who) + ' did not.']),
      background: ['On ' + dayName(F.date) + ' night, neighbors on Marlow and Fifth called police about ' + (F.dead ? 'noises from a basement' : 'something they could not describe') + '.', F.dead ? 'Officers found ' + F.dead + (F.dead === 1 ? ' man' : ' men') + ' dead' + (F.cops.length ? ', and in the raid that followed, ' + F.cops.length + (F.cops.length === 1 ? ' officer was' : ' officers were') + ' killed' : '') + '.' : 'Officers found a man who would not stop talking.', 'He was brought to Interview Room 2 at Precinct 9. This is that interview.'],
      players: playerLines(F, who),
      beats: beats,
      sponsor: { name: sp.name, say: sp.say, code: sp.code },
      ending: endLine(F, who, out),
      update: 'UPDATE: ' + updateLine(F),
      outro: pick(['If you made it this far, remember: you have the right to remain silent. Use it. Like and subscribe.', 'As always, if you are ever in Interview Room 2, say nothing, ask for anyone but Barry Glick, and do not drink the coffee.', 'Thank you for watching. Subscribe for more breakdowns. And if you ever see a refrigerator in a trench coat, leave.']),
      comments: COMMENTS.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 10)
    };
  };
  var CIRC = { slam: 'hisHands', keys: 'hands', recorder: 'recorder', lights: 'clock', coffee: 'face', flip: 'table', confess: 'hands', caught: 'door', gun: 'hands', hostage: 'face', vigilante: 'face', breach: 'door', quit: 'face', glick: 'door', celeste: 'door', heads: 'face', detshot: 'face', shot: 'hands', walkout: 'door', alarm: 'door', partners: 'face2', storm: 'face2', gungrab: 'hands', death: 'hands', lightsback: 'face', evidence: 'table', polygraph: 'table', needle: 'table', psych: 'door' };
  function dayName(t) { try { return new Date(t).toLocaleDateString('en-US', { weekday: 'long' }); } catch (e) { return 'a Tuesday'; } }
  /* one line nobody's heard yet tonight, if there is one */
  function fresh(L, seen) { var n = L.filter(function (l) { return !seen[l]; }), l = pick(n.length ? n : L); seen[l] = 1; return l; }
  function beatLine(c, d, tech, F, i, seen) {
    seen = seen || {};
    var nm = d.name;
    var L = {
      slam: ['Watch ' + nm + '\'s hands. This is called ' + tech.toLowerCase().replace(/^the /, 'the ') + '. The goal is not to scare the suspect. The goal is to scare the suspect.', 'Notice the timing here. ' + nm + ' slams the table at the exact moment the suspect starts to relax. This is textbook.'],
      keys: ['Now, look closely. You will want to pause here. His hand is not where it was a second ago.', 'This is the moment. The detective leans in, and the suspect does something nobody in that room notices. Except us.'],
      coffee: ['And here we see what experts call escalation. Also coffee.', 'In twenty years of studying interrogations, I have never seen anyone do what he does next. Watch the cup.'],
      flip: ['That table is bolted to the floor. Was.', 'This is what happens when a detective loses what we call command presence. And the bolts.'],
      confess: ['And there it is. On tape. This is what every technique in this room was built for.', 'Listen to how quiet the room gets. That silence is the sound of a case closing.'],
      gun: ['I want you to pay attention to everyone\'s hands in this shot. Especially his.', 'At this point the interview is no longer an interview. This is called the standoff. There is no technique for it.'],
      hostage: ['From here on, the person running the room is not a detective. It is a negotiator on the other side of a door.', 'This is a barricade situation. Crisis negotiators train for years for this. The suspect trained for none of it.'],
      breach: ['This is called a dynamic entry. It is exactly as dynamic as it sounds.', 'Watch the door. You will only see it for a second.'],
      death: ['I thought long and hard about whether to show this part. I am going to show it in slow motion.', 'This is the last thing the corner camera recorded that night.'],
      vigilante: ['Notice that the camera\'s light is off. He checked it. Three times.', 'This is a man with a black band on his sleeve, and a gun that is not his service weapon.'],
      heads: ['The department\'s official explanation for what happens next is a gas leak.', 'I will not be showing the next four seconds. The department calls it a gas leak.'],
      caught: ['He makes it as far as the door. That is further than most.', 'This is the flight response. It is rarely a good idea, and here it is not a good idea.'],
      recorder: ['Notice what happens to the tape recorder. Notice who is looking at it.', 'If it is not on tape, it did not happen. Remember that.'],
      quit: ['This is something you almost never see. A detective, mid-interview, decides he is done.', 'Burnout is real. This is what it looks like on a corner camera.'],
      detshot: ['This is the moment the case stops being about the basement.', 'Every officer in Marlow has watched this clip. Most of them only once.'],
      shot: ['Count the shots. The detectives in that room were counting too.', 'He is not aiming at anyone here. Somehow that is worse.', 'Interview Room 2 was repainted the following week. This is why.'],
      gungrab: ['Weapon retention is drilled into every recruit. Watch what happens to the drill.', 'Officers are trained to keep the holster side away from the suspect. Note which side is closer.'],
      lights: ['And here, the power goes out. The department\'s report calls this unrelated.', 'For the next few seconds the only light in the room is red. Watch his eyes anyway.'],
      lightsback: ['When the lights come back, look at where everyone is standing. Then remember where they were.'],
      partners: ['This is what we call partner conflict. In the business, it is called a gift.', 'Two detectives, one suspect, and neither of them is talking to the suspect anymore.'],
      storm: ['This is what we call partner conflict. In the business, it is called a gift.', 'Two detectives, one suspect, and neither of them is talking to the suspect anymore.'],
      walkout: ['A detective leaving mid-interview can be a technique. Sometimes. Watch his face and decide.'],
      alarm: ['Notice that nobody moves. In Precinct 9, the fire alarm is considered a suggestion.'],
      evidence: ['That was evidence. Note the past tense.', 'This is called spoliation. It is a felony. He did it in front of a camera.'],
      glick: ['This is Barry Glick. He has never won a case. Watch him try.', 'His lawyer arrives here. Keep your expectations exactly where his are.'],
      celeste: ['When she walks in, watch the detectives\' faces.', 'Nobody in Marlow knows her real name. The detectives in this room know her number.'],
      polygraph: ['The polygraph is not admissible in court. It is very admissible in Interview Room 2.', 'Watch the needle. The needle is the one telling the truth. Probably.'],
      needle: ['Watch the needle. The needle is the one telling the truth. Probably.', 'The polygraph is not admissible in court. It is very admissible in Interview Room 2.'],
      psych: ['Dr. Halloway is here to decide if he is fit to stand trial. He is here to decide the same about her.', 'This is called the competency gambit. Watch him watch the inkblot.'],
      psychflip: ['This is called the competency gambit. Watch him watch the inkblot.', 'Dr. Halloway has been doing this for thirty years. Watch the thirty years leave her face.'],
      bullpen: ['This is the bullpen. Thirty detectives, and every one of them is pretending not to look.']
    }[c.kind];
    if (L) return fresh(L, seen);
    return fresh(['This is called ' + tech.toLowerCase() + '. ' + nm + ' has been doing this for ' + (d.years || 'many') + ' years. It shows.', 'Watch ' + nm + '\'s face here. This technique is called ' + tech.toLowerCase() + ', and it almost never works on suspects like him.', 'Now, a lot of you in the comments said he was nervous here. I disagree. Look at his hands.'], seen);
  }
  function playerLines(F, who) {
    var o = {};
    F.dets.forEach(function (d) { o[d.key] = d.fridge ? 'Detective Frigidaire. Nine years with the department. Communicates by note. Has never been photographed with its door closed.' : d.vig ? d.name + '. ' + d.years + ' years on the job. Quiet. A black band on his sleeve that nobody in the room asks about.' : d.name + '. ' + (d.years ? d.years + ' years on the job. ' : 'First day. ') + 'Known in the department for ' + (d.tactic ? d.tactic.replace(/\s*\(.*\)$/, '') : 'getting results') + '.'; });
    o.you = cap(who) + '. Arrest number ' + F.n + '.' + (F.n > 1 ? ' He has been in this room before.' : ' His first time in this room. It will not be his last.');
    return o;
  }
  function endLine(F, who, out) {
    if (F.kind === 'died') return 'He never left the room. The case was closed the next morning, by death of the suspect.';
    if (F.kind === 'hostage') return 'He walked a detective out the front door of Precinct 9 and let him go at the curb. He has not been seen since.';
    if (F.kind === 'escape') return 'The department still calls it a gas leak. We will let you decide.';
    if (F.kind === 'walk') return 'And just like that, he walked. ' + (F.why === 'vigilante' ? 'The only person arrested that night was a detective.' : 'Detectives at Precinct 9 still do not like to talk about it.');
    return cap(who) + ' ' + out + '.';
  }
  function updateLine(F) {
    if (F.kind === 'died') return 'The suspect died in Interview Room 2. ' + (F.died && F.died.by ? 'The shooting is under review. ' : '') + 'His file has been closed. The coffee machine has not been replaced.';
    if (F.kind === 'hostage') return 'The suspect remains at large. ' + (F.hostage ? F.hostage.name + ' has returned to work and declined to be interviewed.' : '');
    if (F.kind === 'keys' || F.kind === 'escape') return 'The suspect remains at large. If you have information, call Precinct 9. Do not approach him. Do not nod at him.';
    if (F.kind === 'walk' && F.why === 'vigilante') return (F.vig && F.vig.name ? F.vig.name : 'The detective') + ' was arrested and charged with attempted murder. The suspect was released without charges.';
    if (F.kind === 'walk' || F.kind === 'unfit') return 'No charges have been filed. A patrol car was parked outside his building for three weeks.';
    return 'He was ' + (F.sentence ? 'sentenced to ' + F.sentence : 'charged') + '. An appeal is pending. It is always pending.';
  }

  /* ============================================================ the AI narrator: one request after the ending */
  RL.aiBody = function (F) {
    /* one request, and the free model has under a minute to finish it: it writes the parts that need the night (the
       title, the cold open, the breakdown, the ending, the update, the comments); the players, the sponsor and the
       outro come from the offline writer */
    var scene = [
      'You write the narration for a YouTube true-crime video that breaks down an interrogation, in the style of JCS (Jim Can\'t Swim) and EWU (Explore With Us): a calm, slow, slightly ominous narrator; psychological commentary on interrogation technique ("This is called the ___ technique"); body language ("watch his hands"); dramatic pauses; and the genre\'s cliches played straight for satire ("this footage has never been shown on ViewTube", "but what he didn\'t know..."). It is a parody: the case is fictional (the City of Marlow, Precinct 9, Interview Room 2). Dark comedy is welcome; gore is never described.',
      'Use only the FACTS. Never invent people, evidence or events. Quotes must be copied from the transcript. The corner camera recorded every one of the CLIPS. The raid, the arrest and the interview were all the same night. Every line is one sentence of at most 20 words. Be brief: the whole answer is short.',
      '"beats" is 3 or 4 of the CLIPS, in order, each with the clip index, the line said over it, where to draw the red circle ("hands", "hisHands", "face", "face2", "table", "door", "mirror", "recorder", "clock" or "none"), a technique name for the on-screen card (2 to 4 words, ALL CAPS, real interrogation terms where they fit, made-up ones where funnier), and "slow": true for slow motion on the big ones.',
      'Answer with only this JSON, at once, in this order: {"title": "clickbait video title", "cold": "the cold-open line", "beats": [{"clip": 0, "say": "...", "circle": "hands", "card": "THE REID TECHNIQUE", "slow": false}], "ending": "...", "update": "UPDATE: one sentence", "background": ["line", "line"], "comments": ["4 short viewer comments, lowercase"], "thumb": ["TWO WORDS", "TWO WORDS"], "channel": "PARODY CHANNEL NAME, 2-4 WORDS"}'
    ].join('\n');
    var facts = { outcome: F.kind, reason: F.why, nickname: F.nick || '', arrestNumber: F.n, detectives: F.dets.map(function (d) { return { key: d.key, name: d.name, role: d.role, years: d.years, tactic: d.tactic, quit: d.quit, shotDead: d.shot }; }), victimsDead: F.dead, policeKilledInTheRaid: F.cops, weapon: F.tool, sentence: F.sentence, confessed: F.confessed, died: F.died, gun: F.gun, hostage: F.hostage, theQuietDetective: F.vig, transcript: F.transcript.slice(-16).map(function (l) { return (l.k === 'you' ? 'SUSPECT' : l.k === 'note' ? '[' : l.tag) + (l.k === 'note' ? '' : ': ') + String(l.text).slice(0, 140) + (l.k === 'note' ? ']' : ''); }) };
    var clips = F.clips.map(function (c) { return c.i + ': ' + c.what + ' (exchange ' + c.turn + ')'; });
    return { messages: [{ role: 'system', content: scene }, { role: 'user', content: 'FACTS:\n' + JSON.stringify(facts) + '\n\nCLIPS:\n' + (clips.join('\n') || '(none: the camera caught nothing tonight)') }], max_tokens: 1400, temperature: 0.85 };
  };
  /* the free model thinks before it writes, and the thinking comes out of the same budget: some nights the answer
     stops in the middle of a sentence. Whatever arrived whole is kept (the fields come most-important-first), and the
     offline writer fills the rest */
  function salvage(s) {
    var st = [], inS = false, esc = false, cuts = [];
    for (var k = 0; k < s.length; k++) {
      var c = s[k];
      if (inS) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inS = false; continue; }
      if (c === '"') { inS = true; continue; }
      if (c === '{' || c === '[') st.push(c === '{' ? '}' : ']');
      else if (c === '}' || c === ']') { st.pop(); cuts.push([k + 1, st.slice()]); if (!st.length) break; }
      else if (c === ',') cuts.push([k, st.slice()]);
    }
    for (var m = cuts.length - 1, tries = 0; m >= 0 && tries < 80; m--, tries++) {
      try { return JSON.parse(s.slice(0, cuts[m][0]) + cuts[m][1].reverse().join('')); } catch (e) {}
    }
    return null;
  }
  RL.aiParse = function (text, F) {
    var s = String(text || ''), i = s.indexOf('{'), j = s.lastIndexOf('}'); if (i < 0) return null;
    var o = null; if (j > i) { try { o = JSON.parse(s.slice(i, j + 1)); } catch (e) {} }
    if (!o) { o = salvage(s.slice(i)); if (o && typeof o === 'object') o.partial = true; }
    return RL.normalize(o, F);
  };
  var CIRCS = { hands: 1, hisHands: 1, face: 1, face2: 1, table: 1, door: 1, mirror: 1, recorder: 1, clock: 1, none: 1 };
  function str(x, n) { return String(x == null ? '' : x).replace(/\s+/g, ' ').replace(/\s*[—–]\s*/g, ', ').trim().slice(0, n || 240); }
  /* a line the narrator says ends like a sentence (the model leaves the periods off, and the description runs together) */
  function sent(x, n) { var t = str(x, n); return t && !/[.!?\u2026"')\]]$/.test(t) ? t + '.' : t; }
  /* the model's comments, spread through the offline ones, so the chat replay is never four lines long */
  function mixComments(ai, base) {
    ai = (Array.isArray(ai) ? ai : []).map(function (c) { return str(c, 120); }).filter(Boolean).slice(0, 8);
    if (!ai.length) return base;
    var out = [], b = base.filter(function (c) { return ai.indexOf(c) < 0; }), n = Math.max(10, ai.length + 4);
    for (var i = 0; out.length < n && (i < ai.length || i < b.length); i++) { if (i < b.length) out.push(b[i]); if (i < ai.length) out.push(ai[i]); }
    return out.slice(0, n);
  }
  RL.normalize = function (o, F) {
    if (!o || typeof o !== 'object') return null;
    var base = RL.write(F), nC = F.clips.length;
    var beats = (Array.isArray(o.beats) ? o.beats : []).map(function (b) { if (!b) return null; var ci = parseInt(b.clip, 10); if (!(ci >= 0 && ci < nC)) ci = -1; var say = sent(b.say, 260); if (!say) return null; return { clip: ci, say: say, circle: CIRCS[b.circle] ? b.circle : 'none', card: str(b.card, 40).toUpperCase(), slow: !!b.slow }; }).filter(Boolean).slice(0, 6);
    if (!beats.length) return null;
    /* a short answer (cut off, or lazy): the clips it skipped get the offline lines, in the night's order */
    if (beats.length < Math.min(3, nC)) {
      var used = {}; beats.forEach(function (b) { used[b.clip] = 1; });
      base.beats.forEach(function (b) { if (b.clip >= 0 && !used[b.clip] && beats.length < 4) { beats.push(b); used[b.clip] = 1; } });
      beats.sort(function (a, b) { return (a.clip < 0 ? 99 : a.clip) - (b.clip < 0 ? 99 : b.clip); });
    }
    var pl = {}; if (o.players && typeof o.players === 'object') for (var k in o.players) { var t = str(o.players[k], 220); if (t) pl[k] = t; }
    var sp = o.sponsor && typeof o.sponsor === 'object' && str(o.sponsor.say) ? { name: str(o.sponsor.name, 40).toUpperCase() || base.sponsor.name, say: str(o.sponsor.say, 320), code: base.sponsor.code } : base.sponsor;
    return {
      channel: str(o.channel, 30).toUpperCase() || base.channel, mark: (str(o.channel, 30).replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).map(function (w) { return w[0]; }).join('').slice(0, 2) || base.mark).toUpperCase(),
      title: str(o.title, 90) || base.title, thumb: Array.isArray(o.thumb) && o.thumb.length ? o.thumb.slice(0, 2).map(function (t) { return str(t, 24).toUpperCase(); }) : base.thumb,
      cold: sent(o.cold, 260) || base.cold, background: Array.isArray(o.background) && o.background.length ? o.background.slice(0, 3).map(function (t) { return sent(t, 240); }).filter(Boolean) : base.background,
      players: Object.keys(pl).length ? Object.assign({}, base.players, pl) : base.players, beats: beats, sponsor: sp,
      ending: sent(o.ending, 260) || base.ending, update: /^update/i.test(str(o.update)) ? sent(o.update, 260) : o.update ? 'UPDATE: ' + sent(o.update, 250) : base.update,
      outro: str(o.outro, 240) || base.outro, comments: mixComments(o.comments, base.comments), ai: true, partial: !!o.partial
    };
  };

  /* ============================================================ at the end of the night: the reel, built and kept */
  var building = null;
  RL.build = function (o) {
    o = o || {};
    var s = S(), REC = TR.rec; if (!s || building) return building;
    var r = REC ? REC.load() : null, a = REC && r ? REC.find(r, s.id) : null;
    var F = RL.facts(s, a, r);
    var used = RL.clips.filter(function (c) { return c.frames.length >= 3; });
    var reel = { id: s.id, n: F.n, date: Date.now(), kind: F.kind, script: RL.write(F), ai: false, clips: used.map(function (c) { return { kind: c.kind, t0: c.t0, turn: c.turn, aspect: c.aspect, at: c.at, frames: c.frames }; }), stills: { mug: '', dets: {}, room: '', cam: '' }, dets: F.dets.map(function (d) { return { key: d.key, name: d.name, years: d.years, role: d.role, fridge: d.fridge }; }), nick: F.nick || '', views: 0 };
    try { if (TR.mug && r && a) reel.stills.mug = TR.mug.url(r, a, { q: 0.7 }); } catch (e) {}
    try { var pr = REC && REC.press(s.id); if (pr) { reel.stills.room = pr.photo || ''; reel.stills.cam = pr.cam || ''; } } catch (e) {}
    var ps = o.portraits || {}; Object.keys(ps).forEach(function (k) { if (ps[k]) reel.stills.dets[k] = ps[k]; });
    RL.last = reel;
    var useAI = o.ai && aiOn();
    building = new Promise(function (done) {
      var fin = function (sc) { if (sc) { reel.script = sc; reel.ai = true; } RL.save(reel).then(function () { done(reel); }, function () { done(reel); }); };
      if (!useAI) return fin(null);
      var b = RL.aiBody(F), ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 58000);
      fetch(String(window.TR_AI.url).trim(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: ctl ? ctl.signal : undefined, credentials: 'omit', mode: 'cors' })
        .then(function (res) { clearTimeout(to); return res.json(); }).then(function (j) { fin(j && j.ok && j.text ? RL.aiParse(j.text, F) : null); }, function () { clearTimeout(to); fin(null); });
    });
    building.then(function () { building = null; });
    return building;
  };
  RL.pending = function () { return building; };
  function aiOn() { var c = window.TR_AI; return !!(c && /^https:\/\//.test(String(c.url || '').trim())); }

  /* ============================================================ the last three, kept in the browser (IndexedDB) */
  var DBN = 'ffs_torture_tape', ST = 'reels';
  function db() {
    return new Promise(function (ok, no) {
      if (!window.indexedDB) return no('none');
      var q = indexedDB.open(DBN, 1);
      q.onupgradeneeded = function () { var d = q.result; if (!d.objectStoreNames.contains(ST)) d.createObjectStore(ST, { keyPath: 'id' }); };
      q.onsuccess = function () { ok(q.result); }; q.onerror = function () { no(q.error); };
    });
  }
  RL.save = function (reel) {
    return db().then(function (d) {
      return new Promise(function (ok) {
        var tx = d.transaction(ST, 'readwrite'), st = tx.objectStore(ST);
        st.put(reel);
        var all = st.getAll(); all.onsuccess = function () { var list = (all.result || []).sort(function (x, y) { return y.date - x.date; }); list.slice(3).forEach(function (x) { st.delete(x.id); }); };
        tx.oncomplete = function () { ok(true); }; tx.onerror = function () { ok(false); };
      });
    });
  };
  RL.list = function () { return db().then(function (d) { return new Promise(function (ok) { var q = d.transaction(ST).objectStore(ST).getAll(); q.onsuccess = function () { ok((q.result || []).sort(function (x, y) { return y.date - x.date; })); }; q.onerror = function () { ok([]); }; }); }, function () { return []; }); };
  RL.get = function (id) { return db().then(function (d) { return new Promise(function (ok) { var q = d.transaction(ST).objectStore(ST).get(id); q.onsuccess = function () { ok(q.result || null); }; q.onerror = function () { ok(null); }; }); }, function () { return null; }); };

  /* ============================================================ the player: one canvas, one timeline, built as it goes */
  function img(src) { return new Promise(function (ok) { if (!src) return ok(null); var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  RL.player = function (cv, reel, o) {
    o = o || {};
    var ctx = cv.getContext('2d'), sc = reel.script, P = { playing: false, t: 0, scenes: [], i: -1, onEnd: o.onEnd || null, rec: null };
    var Y = TR.syn, ac = Y && Y.ctx ? Y.ctx() : null, bus = null, md = null, bed = null;
    /* everything heard goes through one bus: the speakers, and the recorder when DOWNLOAD THE TAPE is on */
    function audio() {
      ac = Y && Y.ctx ? Y.ctx() : null; if (!ac || bus) return;
      bus = ac.createGain(); bus.gain.value = 0.9; bus.connect(ac.destination);
      try { md = ac.createMediaStreamDestination(); bus.connect(md); } catch (e) { md = null; }
    }
    P.stream = function () { audio(); return md ? md.stream : null; };
    var clipImgs = [], stills = {};
    P.load = function () {
      var jobs = [];
      reel.clips.forEach(function (c, i) { clipImgs[i] = []; c.frames.forEach(function (f, j) { jobs.push(img(f).then(function (im) { clipImgs[i][j] = im; })); }); });
      ['mug', 'room', 'cam'].forEach(function (k) { jobs.push(img(reel.stills[k]).then(function (im) { stills[k] = im; })); });
      Object.keys(reel.stills.dets || {}).forEach(function (k) { jobs.push(img(reel.stills.dets[k]).then(function (im) { stills['d' + k] = im; })); });
      return Promise.all(jobs);
    };
    /* ---------------- the scenes */
    var clips = reel.clips;
    function best() { var b = -1, bp = -1; clips.forEach(function (c, i) { var p = PRI[c.kind] || 3; if (p > bp) { bp = p; b = i; } }); return b; }
    var coldI = best(), sp = sc.sponsor || SPONSORS[0];
    P.scenes.push({ k: 'cold', clip: coldI, say: sc.cold, min: 6.5, slow: true });
    P.scenes.push({ k: 'warn', min: 3.4 });
    P.scenes.push({ k: 'title', min: 4.2, sfx: 'sting' });
    P.scenes.push({ k: 'badge', min: 3.4 });
    P.scenes.push({ k: 'bg', say: (sc.background || []).join(' '), min: 6 });
    (reel.dets || []).forEach(function (d) { P.scenes.push({ k: 'player', det: d, say: (sc.players || {})[d.key], min: 3.6 }); });
    P.scenes.push({ k: 'player', you: true, say: (sc.players || {}).you, min: 3.6 });
    /* two beats on the same clip (the model likes to do that): the second picks up where the first left off */
    var offs = {};
    (sc.beats || []).forEach(function (b, i) {
      P.scenes.push({ k: 'beat', clip: b.clip, say: b.say, circle: b.circle, card: b.card, slow: b.slow, first: i === 0, min: 5, off: offs[b.clip] || 0 });
      offs[b.clip] = (offs[b.clip] || 0) + 6;
      if (i === 1) P.scenes.push({ k: 'sponsor', say: sp.say, sp: sp, min: 5.5, sfx: 'uke' });
    });
    if ((sc.beats || []).length < 2) P.scenes.push({ k: 'sponsor', say: sp.say, sp: sp, min: 5.5, sfx: 'uke' });
    P.scenes.push({ k: 'end', clip: clips.length ? clips.length - 1 : -1, say: sc.ending, min: 5.5 });
    P.scenes.push({ k: 'update', text: sc.update, min: 5.5 });
    P.scenes.push({ k: 'outro', say: sc.outro, min: 5.5 });
    P.total = function () { return P.scenes.reduce(function (n, s) { return n + (s.len || s.min); }, 0); };

    /* ---------------- the narrator: the detectives' beeps, a long way down and slowed */
    function speak(text) {
      if (!text) return 0;
      audio();
      var d = 0; if (ac && bus && Y.babble) d = Y.babble(bus, text, { pitch: 68, gain: 0.34, slow: 1.32 }) || 0;
      return d || String(text).split(/\s+/).length * 0.4;
    }
    function sfx(k) {
      audio(); if (!ac || !bus) return; var t = ac.currentTime + 0.02;
      if (k === 'boom') { Y.tone(bus, t, 0.9, 'sine', 90, 34, 0.7, 0.004); Y.noise(bus, t, 0.25, 'lowpass', 600, 120, 0.7, 0.35, 0.002); }
      else if (k === 'scratch') { Y.noise(bus, t, 0.32, 'bandpass', 2400, 400, 2, 0.4, 0.004); Y.noise(bus, t + 0.12, 0.2, 'bandpass', 600, 2600, 2, 0.3, 0.004); }
      else if (k === 'whoosh') Y.noise(bus, t, 0.45, 'bandpass', 300, 2400, 0.8, 0.12, 0.12);
      else if (k === 'sting') { [0, 3, 7, 10].forEach(function (n, i) { var f = 110 * Math.pow(2, n / 12); Y.tone(bus, t + i * 0.09, 1.6, 'sawtooth', f, f, 0.035, 0.05); }); Y.tone(bus, t, 2.2, 'sine', 55, 52, 0.25, 0.02); }
      else if (k === 'uke') { [0, 4, 7, 12, 7, 4, 0, 4, 7, 12, 16, 12].forEach(function (n, i) { var f = 392 * Math.pow(2, n / 12); Y.tone(bus, t + i * 0.18, 0.22, 'triangle', f, f, 0.05, 0.004); }); }
      else if (k === 'click') Y.noise(bus, t, 0.03, 'highpass', 3000, 3000, 1, 0.2, 0.001);
      else if (k === 'ding') { Y.tone(bus, t, 0.6, 'sine', 1320, 1320, 0.08, 0.002); Y.tone(bus, t + 0.12, 0.8, 'sine', 1760, 1760, 0.06, 0.002); }
    }
    /* the bed: two detuned saws under a low-pass, a clock under that */
    function bedOn() {
      audio(); if (!ac || !bus || bed) return;
      var g = ac.createGain(); g.gain.value = 0.0001; g.gain.setTargetAtTime(0.03, ac.currentTime, 1.2);
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320;
      var o1 = ac.createOscillator(), o2 = ac.createOscillator(), o3 = ac.createOscillator(); o1.type = o2.type = 'sawtooth'; o3.type = 'sine';
      o1.frequency.value = 55; o2.frequency.value = 55.35; o3.frequency.value = 82.4;
      var lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.07; lg.gain.value = 140; lfo.connect(lg); lg.connect(lp.frequency);
      o1.connect(lp); o2.connect(lp); o3.connect(lp); lp.connect(g); g.connect(bus);
      [o1, o2, o3, lfo].forEach(function (x) { x.start(); });
      bed = { g: g, nodes: [o1, o2, o3, lfo, lg, lp, g], tick: setInterval(function () { if (ac && P.playing) Y.noise(bus, ac.currentTime + 0.01, 0.015, 'highpass', 3800, 3800, 0.9, 0.025, 0.001); }, 1000) };
    }
    function bedOff() { if (!bed) return; var b = bed; bed = null; clearInterval(b.tick); try { b.g.gain.setTargetAtTime(0.0001, ac.currentTime, 0.4); } catch (e) {} setTimeout(function () { b.nodes.forEach(function (x) { try { if (x.stop) x.stop(); x.disconnect(); } catch (e) {} }); }, 1500); }
    P.duck = function (k) { if (bed && ac) bed.g.gain.setTargetAtTime(k ? 0.012 : 0.03, ac.currentTime, 0.3); };

    /* ---------------- going */
    var raf = 0, t0 = 0, sc0 = 0;
    P.play = function () {
      audio(); if (ac && ac.state === 'suspended') try { ac.resume(); } catch (e) {}
      P.playing = true; P.i = -1; t0 = now(); next(); bedOn();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    };
    P.stop = function () { P.playing = false; cancelAnimationFrame(raf); bedOff(); };
    function next() {
      P.i++; var s = P.scenes[P.i];
      if (!s) { P.stop(); drawEnd(); if (P.onEnd) P.onEnd(); return; }
      sc0 = now();
      var d = speak(s.say); s.len = Math.max(s.min, d + 0.9); s.say0 = d;
      if (s.sfx) sfx(s.sfx); else if (P.i > 0) sfx('whoosh');
      P.duck(!!s.say);
    }
    function frame() {
      if (!P.playing) return;
      var s = P.scenes[P.i], t = (now() - sc0) / 1000;
      if (t >= s.len) { next(); s = P.scenes[P.i]; if (!P.playing) return; t = 0; }
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      try { DRAW[s.k](s, t, t / s.len); } catch (e) { if (window.console) console.warn('[tape]', e); }
      if (s.say) captions(s.say, t, s.say0);
      fade(t, s.len);
      raf = requestAnimationFrame(frame);
    }
    P.seek = function (i) { P.i = i - 1; next(); };

    /* ---------------- drawing */
    function fade(t, len) { var a = t < 0.25 ? 1 - t / 0.25 : t > len - 0.2 ? (t - (len - 0.2)) / 0.2 : 0; if (a > 0) { ctx.fillStyle = 'rgba(0,0,0,' + clamp(a, 0, 1).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); } }
    function font(px, w, f) { ctx.font = (w || '') + ' ' + px + 'px ' + (f || 'Arial, Helvetica, sans-serif'); }
    function text(t, x, y, px, col, o) {
      o = o || {}; font(px, o.w || 'bold', o.f); ctx.textAlign = o.al || 'center'; ctx.textBaseline = o.bl || 'middle';
      if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = o.sc || '#000'; ctx.strokeText(t, x, y); }
      ctx.fillStyle = col || '#fff'; ctx.fillText(t, x, y);
    }
    function wrap(t, maxW, px, w) { font(px, w || 'bold'); var words = String(t).split(' '), lines = [], cur = ''; words.forEach(function (wd) { var tr = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tr).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = tr; }); if (cur) lines.push(cur); return lines; }
    function grain(k) { ctx.fillStyle = 'rgba(255,255,255,' + (0.035 * k).toFixed(3) + ')'; for (var i = 0; i < 140; i++) ctx.fillRect(Math.random() * W, Math.random() * H, 2, 1); }
    function vignette(k) { var g = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,' + (0.7 * k).toFixed(3) + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    /* a clip: the camera's frames, scaled up soft, with the camera's writing over it. zoom toward (fx, fy) */
    function clip(ci, t, o) {
      o = o || {}; var c = clips[ci], fr = clipImgs[ci];
      if (!c || !fr || !fr.length) { noClip(t); return null; }
      var rate = (o.slow ? 0.45 : 1) * FPS, n = fr.length, k = Math.floor(t * rate);
      var fi = o.freeze != null && t >= o.freeze ? Math.min(n - 1, Math.floor(o.freeze * rate)) : o.loop === false ? Math.min(n - 1, k) : k % n;
      var im = fr[fi] || fr[0]; if (!im) { noClip(t); return null; }
      var ar = c.aspect || 16 / 9, z = o.zoom || 1, fx = o.fx == null ? 0.5 : o.fx, fy = o.fy == null ? 0.5 : o.fy;
      var dw, dh, dx, dy;
      ctx.save();
      if (ar < 1.25) {
        /* a tall screen's camera: the picture in the middle, a blurred copy of itself filling the sides */
        try { ctx.filter = 'blur(18px) brightness(0.5)'; } catch (e) {}
        ctx.drawImage(im, 0, 0, W, H); try { ctx.filter = 'none'; } catch (e) {}
        dh = H; dw = H * ar; dx = (W - dw) / 2; dy = 0;
      } else { dw = W; dh = W / ar; if (dh < H) { dh = H; dw = H * ar; } dx = (W - dw) / 2; dy = (H - dh) / 2; }
      var px = dx + fx * dw, py = dy + fy * dh;
      ctx.translate(px, py); ctx.scale(z, z); ctx.translate(-px, -py);
      ctx.imageSmoothingEnabled = true; ctx.drawImage(im, dx, dy, dw, dh);
      ctx.restore();
      var map = function (u, v) { var x0 = dx + u * dw, y0 = dy + v * dh; return { x: px + (x0 - px) * z, y: py + (y0 - py) * z }; };
      /* the camera's writing, and its scanlines */
      ctx.fillStyle = 'rgba(0,0,0,0.16)'; for (var yy = 0; yy < H; yy += 4) ctx.fillRect(0, yy, W, 1);
      var d = new Date((c.t0 || Date.now()) + Math.floor(t * (o.slow ? 0.45 : 1)) * 1000), two = function (q) { return (q < 10 ? '0' : '') + q; };
      text('INTERVIEW 2 · CAM 1', 34, 40, 22, 'rgba(235,240,230,0.85)', { al: 'left', f: 'Courier New, monospace' });
      text(two(d.getMonth() + 1) + '-' + two(d.getDate()) + '-' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds()), W - 34, H - 40, 22, 'rgba(235,240,230,0.85)', { al: 'right', f: 'Courier New, monospace' });
      if (Math.floor(t * 1.6) % 2 === 0) { ctx.fillStyle = '#e02a20'; ctx.beginPath(); ctx.arc(W - 120, 40, 8, 0, Math.PI * 2); ctx.fill(); } text('REC', W - 34, 40, 22, 'rgba(235,240,230,0.85)', { al: 'right', f: 'Courier New, monospace' });
      if (o.slow) text('▶▶ 0.5x', 34, H - 40, 22, 'rgba(255,230,120,0.9)', { al: 'left', f: 'Courier New, monospace' });
      grain(1); vignette(0.8);
      return { c: c, map: map };
    }
    function noClip(t) {
      ctx.fillStyle = '#0a0f1e'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,0.06)'; for (var i = 0; i < 400; i++) ctx.fillRect(Math.random() * W, Math.random() * H, 3, 2);
      text('NO SIGNAL', W / 2, H / 2 - 10, 54, '#dfe6f2', { f: 'Courier New, monospace' }); text('CAM 1', W / 2, H / 2 + 40, 24, 'rgba(223,230,242,0.6)', { f: 'Courier New, monospace' });
    }
    function captions(s, t, dur) {
      var words = String(s).split(' '), per = 7, chunks = []; for (var i = 0; i < words.length; i += per) chunks.push(words.slice(i, i + per).join(' '));
      var k = dur ? clamp(t / dur, 0, 0.999) : 0, c = chunks[Math.min(chunks.length - 1, Math.floor(k * chunks.length))]; if (!c || t > (dur || 0) + 0.6) return;
      font(30, 'bold'); var w = ctx.measureText(c).width + 28;
      ctx.fillStyle = 'rgba(8,8,8,0.78)'; ctx.fillRect(W / 2 - w / 2, H - 118, w, 46);
      text(c, W / 2, H - 95, 30, '#fff');
    }
    function circle(m, at, t, t1) {
      if (!m || !at) return;
      var p = m.map(at.x, at.y), k = clamp((t - t1) / 0.5, 0, 1); if (k <= 0) return;
      if (k >= 1 && !circle.boomed) { circle.boomed = true; sfx('boom'); }
      var r = 78 + Math.sin(t * 5) * 2;
      ctx.save(); ctx.strokeStyle = '#ff2525'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8;
      ctx.beginPath(); for (var i = 0; i <= 60 * k; i++) { var a = -Math.PI * 0.6 + i / 60 * Math.PI * 2.15, rr = r * (1 + Math.sin(i * 0.7) * 0.03); var x = p.x + Math.cos(a) * rr * 1.25, y = p.y + Math.sin(a) * rr; if (!i) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
      if (k >= 1) { var ax = p.x + (p.x > W / 2 ? -260 : 260), ay = p.y - 150; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(p.x + (p.x > W / 2 ? -100 : 100), p.y - 70); ctx.stroke(); var an = Math.atan2(p.y - 70 - ay, p.x + (p.x > W / 2 ? -100 : 100) - ax); ctx.beginPath(); ctx.moveTo(p.x + (p.x > W / 2 ? -100 : 100), p.y - 70); ctx.lineTo(p.x + (p.x > W / 2 ? -100 : 100) - Math.cos(an - 0.5) * 30, p.y - 70 - Math.sin(an - 0.5) * 30); ctx.moveTo(p.x + (p.x > W / 2 ? -100 : 100), p.y - 70); ctx.lineTo(p.x + (p.x > W / 2 ? -100 : 100) - Math.cos(an + 0.5) * 30, p.y - 70 - Math.sin(an + 0.5) * 30); ctx.stroke(); }
      ctx.restore();
    }
    /* the card goes wherever the red circle isn't: up top, or lower down when the circle's in the top half */
    function card(label, t, t1, y0) {
      var k = ease((t - t1) / 0.4); if (k <= 0) return;
      y0 = y0 || 116;
      var x = lerp(-700, 56, k), lines = wrap(label, 760, 56, 'bold');
      ctx.fillStyle = 'rgba(0,0,0,0.8)'; ctx.fillRect(x - 16, y0, 800, 60 + lines.length * 62);
      ctx.fillStyle = '#ffd21f'; ctx.fillRect(x - 16, y0, 10, 60 + lines.length * 62);
      text('THIS IS CALLED', x + 8, y0 + 30, 24, '#ffd21f', { al: 'left' });
      lines.forEach(function (l, i) { text(l, x + 8, y0 + 84 + i * 62, 56, '#fff', { al: 'left', stroke: 6 }); });
    }
    var DRAW = {
      cold: function (s, t, k) {
        var fz = s.len - 1.4, m = clip(s.clip, t, { slow: true, freeze: fz, zoom: 1 + 0.18 * ease(k), fx: 0.5, fy: 0.45 });
        if (t >= fz) {
          if (!s.scr) { s.scr = 1; sfx('scratch'); }
          ctx.fillStyle = 'rgba(160,20,10,0.22)'; ctx.fillRect(0, 0, W, H);
          if (!m) { ctx.fillStyle = '#0a0f1e'; ctx.fillRect(0, 0, W, H); }   /* no tape: the title doesn't sit on top of NO SIGNAL */
          text(reel.nick ? '"' + reel.nick + '"' : 'CASE ' + reel.id, W / 2, H / 2 - 30, 82, '#fff', { stroke: 10 });
          text('ARREST #' + (reel.n || 1), W / 2, H / 2 + 46, 34, '#ffd21f', { stroke: 6 });
        }
      },
      warn: function (s, t) {
        ctx.fillStyle = '#050505'; ctx.fillRect(0, 0, W, H);
        text('VIEWER DISCRETION IS ADVISED', W / 2, H / 2 - 70, 52, '#f2f2f2');
        wrap('The following video contains real interrogation footage from Precinct 9, Marlow. Some names have been changed. Most have not. Nobody asked.', 900, 26, '').forEach(function (l, i) { text(l, W / 2, H / 2 + 6 + i * 38, 26, '#bbb', { w: '' }); });
      },
      title: function (s, t, k) {
        ctx.fillStyle = '#0d0d10'; ctx.fillRect(0, 0, W, H);
        var z = 1 + 0.06 * k; ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
        ctx.fillStyle = '#b3121a'; ctx.beginPath(); ctx.arc(W / 2, H / 2 - 110, 70, 0, Math.PI * 2); ctx.fill();
        text(sc.mark || 'TC', W / 2, H / 2 - 108, 58, '#fff');
        text(sc.channel || 'TRUE CRIME', W / 2, H / 2 + 6, 44, '#fff', { f: 'Georgia, serif' });
        ctx.restore();
        var tl = wrap(sc.title || '', 1080, 38, 'bold'); tl.forEach(function (l, i) { text(l, W / 2, H / 2 + 96 + i * 48, 38, 'rgba(255,255,255,' + clamp(k * 3 - 0.6, 0, 1).toFixed(2) + ')'); });
      },
      badge: function (s, t, k) {
        ctx.fillStyle = '#10141c'; ctx.fillRect(0, 0, W, H);
        var cx = 320, cy = H / 2, r = 150;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(t * 0.5) * 0.03);
        ctx.fillStyle = '#c9a646'; ctx.beginPath(); for (var i = 0; i < 14; i++) { var a = i / 14 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.78 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1a2340'; ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, Math.PI * 2); ctx.fill();
        text('MARLOW', 0, -22, 30, '#c9a646'); text('POLICE', 0, 12, 30, '#c9a646'); text('9', 0, 52, 40, '#fff');
        ctx.restore();
        var x = 560;
        text('MARLOW POLICE DEPARTMENT', x, 230, 36, '#fff', { al: 'left' });
        text('PRECINCT 9 · INTERVIEW ROOM 2', x, 286, 30, '#c9c9c9', { al: 'left', w: '' });
        text('CASE ' + reel.id, x, 360, 46, '#ffd21f', { al: 'left' });
        text(new Date(reel.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase(), x, 418, 28, '#c9c9c9', { al: 'left', w: '' });
        text('FOOTAGE OBTAINED VIA PUBLIC RECORDS REQUEST', x, 500, 22, 'rgba(255,255,255,0.5)', { al: 'left', w: '' });
      },
      bg: function (s, t, k) {
        ctx.fillStyle = '#0d1116'; ctx.fillRect(0, 0, W, H);
        /* the map: a city that doesn't exist, the corner it happened on */
        ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(1 + 0.25 * ease(k), 1 + 0.25 * ease(k)); ctx.translate(-W / 2, -H / 2);
        ctx.strokeStyle = 'rgba(120,140,160,0.25)'; ctx.lineWidth = 2;
        for (var gx = -40; gx < W + 80; gx += 92) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx + 40, H); ctx.stroke(); }
        for (var gy = 30; gy < H; gy += 78) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy - 20); ctx.stroke(); }
        ctx.strokeStyle = 'rgba(200,210,220,0.5)'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 360); ctx.lineTo(W, 330); ctx.stroke(); ctx.beginPath(); ctx.moveTo(612, 0); ctx.lineTo(660, H); ctx.stroke();
        text('MARLOW ST', 180, 338, 18, 'rgba(220,230,240,0.6)', { w: '' }); text('5TH ST', 690, 130, 18, 'rgba(220,230,240,0.6)', { w: '', al: 'left' });
        var pu = 1 + Math.sin(t * 5) * 0.2; ctx.fillStyle = 'rgba(230,30,20,0.35)'; ctx.beginPath(); ctx.arc(636, 345, 34 * pu, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#e8261b'; ctx.beginPath(); ctx.arc(636, 345, 12, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        var stats = []; if (reel.kind) stats.push('MARLOW & FIFTH');
        var bgl = sc.background || []; text(stats[0] || '', 70, 80, 40, '#fff', { al: 'left', stroke: 6 });
        if (t > 1.2 && bgl.length) { var l = wrap(bgl[Math.min(bgl.length - 1, Math.floor(k * bgl.length))], 540, 26, 'bold'); l.slice(0, 4).forEach(function (q, i) { text(q, 70, 150 + i * 36, 26, '#ffd21f', { al: 'left', stroke: 5 }); }); }
      },
      player: function (s, t, k) {
        ctx.fillStyle = '#121212'; ctx.fillRect(0, 0, W, H);
        var x = lerp(-420, 120, ease(t / 0.5)), im = s.you ? stills.mug : stills['d' + s.det.key];
        ctx.fillStyle = '#f2efe6'; ctx.fillRect(x - 12, 128, 384, 454);
        if (im) ctx.drawImage(im, x, 140, 360, 380); else { ctx.fillStyle = '#2a2a2e'; ctx.fillRect(x, 140, 360, 380); ctx.fillStyle = '#0d0d0f'; ctx.beginPath(); ctx.arc(x + 180, 290, 74, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(x + 70, 380, 220, 140); text('?', x + 180, 300, 90, '#2a2a2e'); }
        text(s.you ? 'THE SUSPECT' : 'THE DETECTIVE', x + 180, 552, 22, '#222');
        var nm = s.you ? (reel.nick ? '"' + reel.nick + '"' : 'THE SUSPECT') : String(s.det.name || '').toUpperCase(), tx = 600;
        text(nm, tx, 250, 54, '#fff', { al: 'left' });
        text(s.you ? 'ARREST #' + (reel.n || 1) + ' · CASE ' + reel.id : (s.det.fridge ? 'A REFRIGERATOR' : String(s.det.role || '').toUpperCase()) + (s.det.years ? ' · ' + s.det.years + ' YEARS' : ''), tx, 310, 26, '#ffd21f', { al: 'left' });
      },
      beat: function (s, t, k) {
        var at = clips[s.clip] && clips[s.clip].at ? clips[s.clip].at[s.circle] : null, z = at ? 1 + 0.32 * ease((t - 0.6) / 2.4) : 1 + 0.1 * k;
        circle.boomed = s.boomed; var m = clip(s.clip, t + (s.off || 0), { slow: s.slow, zoom: z, fx: at ? at.x : 0.5, fy: at ? at.y : 0.5 });
        if (s.circle !== 'none' && m) { circle(m, at, t, 1.0); s.boomed = circle.boomed; }
        var cp = s.circle !== 'none' && m && at ? m.map(at.x, at.y) : null;
        if (s.card) card(s.card, t, 1.6, cp && cp.y < H * 0.5 && cp.x < 900 ? 372 : 116);
        if (s.first) { var bk = clamp(t / 0.3, 0, 1); ctx.fillStyle = 'rgba(255,214,0,' + (0.92 * bk).toFixed(2) + ')'; ctx.fillRect(W - 548, 70, 520, 40); text('⚠ FOOTAGE NEVER BEFORE SHOWN ON VIEWTUBE', W - 288, 90, 19, '#111'); }
      },
      sponsor: function (s, t, k) {
        var g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2b6fd6'); g.addColorStop(1, '#1b3c8a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        /* the product: a fridge, of course, bobbing, with a starburst */
        var by = Math.sin(t * 3) * 8;
        ctx.save(); ctx.translate(300, 360 + by); ctx.rotate(Math.sin(t * 2) * 0.04);
        ctx.fillStyle = '#fff'; ctx.fillRect(-90, -190, 180, 380); ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 5; ctx.strokeRect(-90, -190, 180, 380);
        ctx.beginPath(); ctx.moveTo(-90, -60); ctx.lineTo(90, -60); ctx.stroke(); ctx.fillStyle = '#777'; ctx.fillRect(60, -170, 10, 80); ctx.fillRect(60, -40, 10, 120);
        ctx.restore();
        ctx.save(); ctx.translate(470, 190); ctx.rotate(t * 0.6); ctx.fillStyle = '#ffd21f'; ctx.beginPath(); for (var i = 0; i < 24; i++) { var a = i / 24 * Math.PI * 2, rr = i % 2 ? 58 : 80; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.restore();
        text('0% OFF', 470, 190, 28, '#b3121a');
        text('THIS VIDEO IS SPONSORED BY', 870, 230, 26, 'rgba(255,255,255,0.8)');
        wrap(s.sp.name, 620, 60, 'bold').forEach(function (l, i) { text(l, 870, 300 + i * 66, 60, '#fff', { stroke: 6, sc: '#0b1f4a' }); });
        if (s.sp.code) { ctx.fillStyle = '#fff'; ctx.fillRect(690, 470, 360, 66); text('CODE: ' + s.sp.code, 870, 503, 30, '#1b3c8a'); }
        text('(skip to 3:40)', W - 40, H - 30, 18, 'rgba(255,255,255,0.5)', { al: 'right', w: '' });
      },
      end: function (s, t, k) { clip(s.clip, t, { slow: true, zoom: 1 + 0.12 * k, loop: false }); ctx.fillStyle = 'rgba(0,0,0,' + (0.35 * k).toFixed(3) + ')'; ctx.fillRect(0, 0, W, H); },
      update: function (s, t, k) {
        ctx.fillStyle = '#050505'; ctx.fillRect(0, 0, W, H);
        var tx = String(s.text || 'UPDATE: none.'), head = /^update:/i.test(tx) ? 'UPDATE' : '', body = tx.replace(/^update:\s*/i, '');
        text(head || 'UPDATE', W / 2, 210, 64, '#e8261b');
        var shown = body.slice(0, Math.floor(clamp(t / 2.2, 0, 1) * body.length));
        wrap(shown, 980, 34, '').forEach(function (l, i) { text(l, W / 2, 310 + i * 48, 34, '#eee', { w: '' }); });
      },
      outro: function (s, t, k) {
        ctx.fillStyle = '#0d0d10'; ctx.fillRect(0, 0, W, H);
        text('THANKS FOR WATCHING', W / 2, 120, 48, '#fff');
        /* the end screen: two videos you'll never watch, and the button */
        [['The Fifth Street Interrogation, Part 2', 230], ['Detective Frigidaire: The Untold Story', 750]].forEach(function (v, i) { ctx.fillStyle = '#26262c'; ctx.fillRect(v[1], 220, 400, 225); ctx.fillStyle = i ? '#3a6aa0' : '#7a2a2a'; ctx.fillRect(v[1], 220, 400, 160); text(i ? '???' : 'PART 2', v[1] + 200, 300, 54, '#fff', { stroke: 6 }); text(v[0], v[1] + 200, 412, 19, '#ddd', { w: '' }); });
        var bx = W / 2, byy = 560, sub = t > 2.2;
        ctx.fillStyle = sub ? '#3a3a3e' : '#cc1a1a'; ctx.fillRect(bx - 130, byy - 32, 260, 64); text(sub ? 'SUBSCRIBED 🔔' : 'SUBSCRIBE', bx, byy, 28, '#fff');
        if (t > 1.2 && t < 2.6) { var cx = lerp(bx + 300, bx + 40, ease((t - 1.2) / 0.8)), cy = lerp(byy + 140, byy + 10, ease((t - 1.2) / 0.8)); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + 34); ctx.lineTo(cx + 9, cy + 26); ctx.lineTo(cx + 16, cy + 40); ctx.lineTo(cx + 22, cy + 37); ctx.lineTo(cx + 15, cy + 23); ctx.lineTo(cx + 26, cy + 23); ctx.closePath(); ctx.fill(); ctx.stroke(); if (t > 2.1 && !s.ck) { s.ck = 1; sfx('click'); setTimeout(function () { sfx('ding'); }, 160); } }
      }
    };
    function drawEnd() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); text('↻ REPLAY', W / 2, H / 2, 40, '#fff'); }
    P.poster = function () {
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
      var ci = coldI; if (ci >= 0 && clipImgs[ci] && clipImgs[ci].length) { var im = clipImgs[ci][Math.floor(clipImgs[ci].length * 0.6)] || clipImgs[ci][0]; if (im) { ctx.globalAlpha = 0.85; ctx.drawImage(im, 0, 0, W, H); ctx.globalAlpha = 1; } } else if (stills.cam) ctx.drawImage(stills.cam, 0, 0, W, H); else if (stills.room) ctx.drawImage(stills.room, 0, 0, W, H);
      vignette(1);
      /* the thumbnail: the big words, red arrow, a face */
      var th = sc.thumb || ['WATCH', 'HIS HANDS'];
      text(th[0] || '', 60, 160, 92, '#fff', { al: 'left', stroke: 14 }); text(th[1] || '', 60, 266, 92, '#ffd21f', { al: 'left', stroke: 14 });
      ctx.strokeStyle = '#ff2525'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(560, 330); ctx.quadraticCurveTo(720, 420, 820, 520); ctx.stroke(); ctx.beginPath(); ctx.moveTo(820, 520); ctx.lineTo(790, 450); ctx.moveTo(820, 520); ctx.lineTo(750, 510); ctx.stroke();
      if (stills.mug) { ctx.save(); ctx.translate(W - 300, 380); ctx.rotate(0.05); ctx.fillStyle = '#fff'; ctx.fillRect(-12, -12, 264, 284); ctx.drawImage(stills.mug, 0, 0, 240, 260); ctx.restore(); }
    };
    return P;
  };

  /* ============================================================ the premiere: a video site, not that one */
  var page = null;
  RL.show = function (reelOrId, o) {
    o = o || {};
    var go = function (reel) { if (!reel) { if (o.onClose) o.onClose(); return; } open(reel, o); };
    if (typeof reelOrId === 'string') RL.get(reelOrId).then(go); else go(reelOrId || RL.last);
  };
  function fmt(n) { return n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? (n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'K' : String(n); }
  function open(reel, o) {
    close();
    try { top.ACH.hit('viewer_discretion'); } catch (e) {}
    var sc = reel.script, seed = 0; for (var i = 0; i < reel.id.length; i++) seed = (seed * 31 + reel.id.charCodeAt(i)) >>> 0;
    var views = 180000 + seed % 2400000, likes = Math.floor(views * 0.043), subs = 410000 + seed % 3100000, watching = 1200 + seed % 9000;
    var el = document.createElement('div'); el.id = 'rl-page'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'the tape');
    el.innerHTML = '<div class="rl-top"><b class="rl-logo"><i>▶</i>ViewTube</b><span class="rl-search">interview room 2 footage</span><button type="button" class="rl-x" aria-label="close">✕</button></div>' +
      '<div class="rl-main"><div class="rl-left"><div class="rl-vid"><canvas width="1280" height="720"></canvas><div class="rl-ov"><button type="button" class="rl-play">▶</button><span class="rl-prem">PREMIERE</span></div></div>' +
      '<h1 class="rl-title">' + esc(sc.title) + '</h1>' +
      '<div class="rl-ch"><span class="rl-av">' + esc(sc.mark || 'TC') + '</span><div><b>' + esc(sc.channel) + ' ✔</b><small>' + fmt(subs) + ' subscribers</small></div><button type="button" class="rl-sub">SUBSCRIBE</button>' +
      '<div class="rl-acts"><button type="button" class="rl-like">👍 ' + fmt(likes) + '</button><button type="button" class="rl-dl">⬇ DOWNLOAD THE TAPE</button></div></div>' +
      '<div class="rl-desc"><b class="rl-vw">' + fmt(watching) + ' waiting · Premiered ' + new Date(reel.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) + '</b><p>' + esc((sc.background || []).join(' ')) + '</p><p class="rl-tags">#truecrime #interrogation #marlow #precinct9 #' + esc(String(reel.id).replace(/[^A-Z0-9]/gi, '')) + '</p><p class="rl-small">' + (reel.ai ? (sc.partial ? 'Narration: the AI, from the night\'s facts, until it ran out of breath; the offline writer finished it.' : 'Narration: the AI, from the night\'s facts.') : 'Narration: the offline writer (the AI wasn\'t on, or didn\'t answer).') + ' Kept in this browser with the last two before it.</p></div></div>' +
      '<div class="rl-chat"><div class="rl-ch-h">Live chat replay <small>' + fmt(watching) + ' watching</small></div><div class="rl-msgs"></div></div></div><p class="rl-note" aria-live="polite"></p>';
    document.body.appendChild(el); page = { el: el, reel: reel, P: null, chatT: 0, recorder: null };
    var cv = el.querySelector('canvas'), P = RL.player(cv, reel, { onEnd: function () { el.classList.remove('playing'); if (page && page.recorder) page.recorder.stop(); } });
    page.P = P;
    P.load().then(function () { if (page && page.P === P && !P.playing) P.poster(); });
    var play = function () { if (window.ensureAudioContext) try { ensureAudioContext(); } catch (e) {} el.classList.add('playing'); el.querySelector('.rl-vw').textContent = fmt(views) + ' views'; P.load().then(function () { P.play(); chat(); }); };
    el.querySelector('.rl-play').onclick = play;
    cv.onclick = function () { if (!P.playing) play(); };
    el.querySelector('.rl-x').onclick = function () { close(); if (o.onClose) o.onClose(); };
    el.querySelector('.rl-sub').onclick = function (e) { var b = e.currentTarget; b.classList.toggle('on'); b.textContent = b.classList.contains('on') ? 'SUBSCRIBED 🔔' : 'SUBSCRIBE'; };
    el.querySelector('.rl-like').onclick = function (e) { var b = e.currentTarget; b.classList.toggle('on'); b.textContent = '👍 ' + fmt(likes + (b.classList.contains('on') ? 1 : 0)); };
    el.querySelector('.rl-dl').onclick = function () { download(); };
    el.addEventListener('keydown', function (e) { if (e.key === 'Escape') { close(); if (o.onClose) o.onClose(); } });
    setTimeout(function () { try { el.querySelector('.rl-play').focus({ preventScroll: true }); } catch (e) {} }, 60);
    reel.views = views;
  }
  var USERS = ['marlowmom62', 'xX_ren_Xx', 'trueCrimeTina', 'detective_dan_fan', 'jcsenjoyer', 'fridgeTruther', 'basementbob', 'paralegal_pat', 'nightshiftnurse', 'gaslineguy', 'precinct9lurker', 'notacop_promise', 'lennyfridgesofficial', 'glick_fan_account', 'opal_starling_stan'];
  function chat() {
    if (!page) return;
    var box = page.el.querySelector('.rl-msgs'), cs = (page.reel.script.comments || []).slice(), extra = ['first', 'HERE BEFORE 1M', 'the narrator\'s voice is so calming', 'not the coffee again', '😭😭', 'who let him have a pen', 'cuffs were NOT on right', 'premiere gang', 'chat is this real', 'his lawyer is NOT helping'], i = 0, recent = [];
    clearInterval(page.chatT);
    page.chatT = setInterval(function () {
      if (!page || !page.P || !page.P.playing) { clearInterval(page && page.chatT); return; }
      var t = cs.length && (i % 2 === 0 || !extra.length) ? cs.shift() : extra.length ? extra.splice(Math.floor(Math.random() * extra.length), 1)[0] : null; i++;
      if (!t) return;
      /* a name that hasn't talked in the last few messages, in its own color every time it does */
      var who = pick(USERS.filter(function (u) { return recent.indexOf(u) < 0; })); recent.push(who); if (recent.length > 5) recent.shift();
      var hue = 0; for (var q = 0; q < who.length; q++) hue = (hue * 31 + who.charCodeAt(q)) % 360;
      var m = document.createElement('p'); m.innerHTML = '<b style="color:hsl(' + hue + ',55%,62%)">' + esc(who) + '</b> ' + esc(t);
      box.appendChild(m); while (box.children.length > 40) box.removeChild(box.firstChild); box.scrollTop = box.scrollHeight;
    }, 2600);
  }
  /* DOWNLOAD THE TAPE: play it again from the top, record the picture and the sound, hand over the file */
  function download() {
    if (!page) return;
    var note = page.el.querySelector('.rl-note'), cv = page.el.querySelector('canvas'), P = page.P;
    if (!window.MediaRecorder || !cv.captureStream) { note.textContent = 'this browser can\'t record the tape (no MediaRecorder). try Chrome or Firefox.'; return; }
    if (page.recorder) return;
    if (window.ensureAudioContext) try { ensureAudioContext(); } catch (e) {}
    P.stop();
    var vs = cv.captureStream(30), as = P.stream(), tracks = vs.getVideoTracks().concat(as ? as.getAudioTracks() : []);
    var types = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'], mt = '';
    for (var i = 0; i < types.length; i++) if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(types[i])) { mt = types[i]; break; }
    var rec; try { rec = new MediaRecorder(new MediaStream(tracks), mt ? { mimeType: mt, videoBitsPerSecond: 3500000 } : undefined); } catch (e) { note.textContent = 'the recorder wouldn\'t start: ' + (e && e.message || e); return; }
    var parts = []; rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
    rec.onstop = function () {
      if (!page) return; page.recorder = null; page.el.classList.remove('recording');
      var ext = /mp4/.test(mt) ? 'mp4' : 'webm', blob = new Blob(parts, { type: mt || 'video/webm' }), url = URL.createObjectURL(blob);
      var a = document.createElement('a'); a.href = url; a.download = 'the-tape-' + page.reel.id + '.' + ext; a.textContent = 'SAVE THE TAPE (' + (blob.size / 1048576).toFixed(1) + ' MB)';
      note.innerHTML = ''; note.appendChild(a); a.click();
    };
    page.recorder = rec; page.el.classList.add('recording', 'playing');
    note.textContent = 'recording the tape. let it play to the end (about ' + Math.round(P.total()) + ' seconds). the file comes after.';
    P.load().then(function () { rec.start(1000); P.play(); chat(); });
  }
  function close() {
    if (!page) return;
    try { if (page.recorder && page.recorder.state !== 'inactive') page.recorder.stop(); } catch (e) {}
    if (page.P) page.P.stop(); clearInterval(page.chatT);
    try { page.el.remove(); } catch (e) {}
    page = null;
  }
  RL.close = close;
  RL.page = function () { return page; };
  RL.open = function () { return !!page; };
})();
