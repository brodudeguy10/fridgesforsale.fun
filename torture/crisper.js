/* ============================================================
   TORTURE ROOM: THE CRISPER (stage 4ba, the remaster).
   the newsroom behind the Marlow Crisper. it reads what actually
   happened (the raid, the night in Interview 2, every arrest before
   it) and writes the whole paper from that: the lead story in one
   of four reporters' voices, the street interviews, the letters,
   the captain's column, the obituaries, the classifieds, Madame
   Starling's stars (one of them comes true), the weather, the
   blotter, and the box that counts the days since Precinct 9 lost
   somebody. same arrest, same paper, every time: the dice are
   seeded with the case number, so the rap sheet can hand you the
   same edition a month later, a little yellower.
============================================================ */
(function () {
  'use strict';
  var TR = window.TR = window.TR || {};
  var CR = TR.crisper = {};
  function REC() { return TR.rec; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  CR.esc = esc;
  function rng(seed) { return REC().rng(seed); }
  function pick(R, a) { return a[Math.floor(R() * a.length)]; }
  function chance(R, p) { return R() < p; }
  function shuffle(R, a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function list(a) { a = a.filter(Boolean); return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function num(n) { return REC().num(n); }
  var NTHW = ['zeroth', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
  function nthW(n) { return n < NTHW.length ? NTHW[n] : REC().nth(n); }
  CR.nthW = nthW;
  function title(s) { return String(s || '').toLowerCase().replace(/(^|[\s\-"(])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  /* {slot} filling. a slot with nothing in it leaves the sentence alone: the bank never asks for what the night lacks */
  function fill(t, o) { return String(t).replace(/\{(\w+)\}/g, function (m, k) { return o[k] == null ? m : o[k]; }); }
  function clean(s) { return String(s).replace(/\s+([,.;:!?])/g, '$1').replace(/\s{2,}/g, ' ').replace(/\.\./g, '.').trim(); }
  function store(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var DKEY = 'ffs_torture_detectives', PROPHECY = 'ffs_torture_prophecy';
  var LAWS = 'Precinct 9', ROOM = 'Interview Room 2', CAPT = 'Capt. Halloran';

  /* ---------------- the people of Marlow: names, ages, jobs, where they live */
  var FM = ['Gerald', 'Dennis', 'Ray', 'Walt', 'Carl', 'Lyle', 'Hector', 'Marcus', 'Dwayne', 'Phil', 'Tony', 'Sal', 'Arnie', 'Kevin', 'Luis', 'Rodney', 'Clyde', 'Vince', 'Omar', 'Bud', 'Teddy', 'Floyd', 'Desmond', 'Ike'];
  var FF = ['Darlene', 'Marge', 'Rhonda', 'Bev', 'Loretta', 'Pam', 'Yolanda', 'Gloria', 'Trish', 'Connie', 'Imelda', 'Sherry', 'Dot', 'Nadine', 'Wanda', 'Lucille', 'Tammy', 'Rosa', 'Opal', 'June', 'Bernice', 'Keisha', 'Ruth', 'Gail'];
  var LN = ['Pruett', 'Kowalski', 'Haskins', 'Delgado', 'Szymanski', 'Booker', 'Fennimore', 'Oduya', 'Grabowski', 'McTeer', 'Vasquez', 'Lindqvist', 'Dibble', 'Okafor', 'Tran', 'Mancuso', 'Pettibone', 'Rourke', 'Abernathy', 'Castellano', 'Huang', 'Weems', 'Brandt', 'Nakamura', 'Fogarty', 'Ruiz', 'Plunkett', 'Adeyemi'];
  var JOBS = ['retired crossing guard', 'night-shift baker', 'tow truck driver', 'substitute teacher', 'dental hygienist', 'bowling alley mechanic', 'part-time mall Santa', 'insurance adjuster', 'school bus driver', 'florist', 'meter reader', 'locksmith', 'butcher', 'hot dog vendor', 'wedding DJ', 'notary (current)', 'appliance repairman', 'cab driver', 'hospice nurse', 'karaoke host', 'pawnbroker', 'competitive eater', 'unemployed', 'between jobs', 'retired', 'self-employed (would not say at what)', 'fridge salesman (not Lenny)', 'line cook at the Palace Club'];
  var HOODS = ['Marlow Heights', 'the Flats', 'Old Town', 'Riverside', 'East Marlow', 'Kessler Park', 'Dockside', 'the Ironworks', 'Fifth Street', 'the Palace Strip', 'Marlow and Fourth', 'Little Odessa'];
  function person(R, o) {
    o = o || {};
    var f = o.female != null ? o.female : chance(R, 0.5);
    var p = { female: f, first: pick(R, f ? FF : FM), last: o.last || pick(R, LN), age: o.age || (19 + Math.floor(R() * 62)), job: pick(R, JOBS), hood: pick(R, HOODS) };
    p.name = p.first + ' ' + p.last; return p;
  }
  CR.person = person;

  /* ---------------- what the history between two partners was, for print */
  var HISTP = { exes: 'their divorce (and the dog)', friday: 'one of them retiring on Friday', forty: 'forty dollars lost to Three Cup Nicky', promo: 'the same promotion', ia: 'an old Internal Affairs complaint', saved: 'who saved whose life on Dock Street', training: 'a training officer and the man he trained', student: 'an old teacher and his old student', fraud: 'whether one of them is a fraud' };
  var HOW = { surrendered: 'came out with his hands up', tased: 'was brought down with a Taser', beanbagged: 'was dropped with a beanbag round', tackled: 'was tackled on the concrete', gassed: 'was gassed out of the building', shot: 'was shot and taken into custody' };
  var TOOLX = [[/chainsaw/, 'a chainsaw', 'the chainsaw'], [/nail gun/, 'a nail gun', 'the nail gun'], [/staple gun/, 'a staple gun', 'the staple gun'], [/razor/, 'a straight razor', 'the razor'], [/scalpel/, 'a scalpel', 'the scalpel'], [/knife/, 'a knife', 'the knife'], [/gunshot|pellet|dropped gun|shot/, 'a gun', 'the gun'], [/spike/, 'a floor spike', 'the spikes'], [/rope|chain/, 'rope and chain', 'the rope'], [/light fixture/, 'a light fixture', 'the light fixture'], [/bare hands|crushing|thrown|blast|shield/, 'his bare hands', 'his hands']];
  function toolOf(t) { for (var i = 0; i < TOOLX.length; i++) if (TOOLX[i][0].test(t)) return TOOLX[i]; return null; }

  /* ---------------- the facts: everything the paper may say about one arrest, in one place */
  CR.facts = function (a, r, kind, o) {
    o = o || {}; var R = REC();
    var idx = R.indexOf(r, a.id), n = idx >= 0 ? idx + 1 : r.arrests.length;
    var iv = a.interview || {}, pz = a.press || {}, vs = a.victims || [];
    var dead = vs.filter(function (v) { return v.dead && !v.dusty; }), hurt = vs.filter(function (v) { return !v.dead && v.hurt; });
    var sig = R.signature(a), tools = {}; vs.forEach(function (v) { (v.tools || []).forEach(function (t) { var x = toolOf(t); if (x) tools[x[2]] = (tools[x[2]] || 0) + 1; }); });
    var allSaw = dead.length > 1 && dead.every(function (v) { return (v.tools || []).some(function (t) { return /chainsaw/.test(t); }); });
    var tr = (iv.transcript || []).filter(function (l) { return !l.off && !l.secret && !l.lost && l.text; });
    var detLines = tr.filter(function (l) { return l.kind === 'det' && l.text.length >= 14 && l.text.length <= 170 && !/FRIGIDAIRE|POLYGRAPH/.test(l.tag || ''); });
    var youLines = tr.filter(function (l) { return l.kind === 'you' && l.text.length >= 3 && l.text.length <= 170; });
    var capLines = tr.filter(function (l) { return /CAPT/.test(l.tag || '') && l.text.length > 10; });
    var notes = tr.filter(function (l) { return l.kind === 'note'; }).map(function (l) { return String(l.text); });
    var acts = (iv.acts || []).map(function (e) { return e; });
    var dets = (a.detectives || []).slice();
    var F = {
      a: a, r: r, id: a.id, n: n, kind: kind, why: pz.why || '', how: pz.how || '', mode: pz.mode || '', badge: pz.badge || iv.badge || '', door: pz.door || '',
      date: a.date || Date.now(), where: 'a basement at Marlow and Fifth', corner: 'Marlow and Fifth',
      vs: vs, dead: dead, hurt: hurt, N: dead.length, H: hurt.length, names: dead.map(function (v) { return v.name; }).filter(Boolean),
      sig: sig, tools: tools, allSaw: allSaw, saw: a.chainsaw || 0, shots: a.shots || 0, loud: (a.loudest || []).slice(0, 3),
      cops: a.copsKilled || [], copsHurt: a.copsHurt || [], arrest: a.how || '', resisted: !!a.resisted, hat: !!a.hat,
      injuries: a.injuries || [], dets: dets, det0: dets[0] || 'Det. Kowalczyk', det1: dets[1] || '',
      iv: iv, detLines: detLines, youLines: youLines, capLines: capLines, notes: notes, acts: acts,
      sentence: o.sentence || a.sentence || null, lawyer: !!a.lawyer, celeste: a.celeste || null, unfit: !!a.unfit,
      stats: R.stats(r, n), nick: R.nickname(r, n), prevNick: n > 1 ? R.nickname(r, n - 1) : null,
      prev: idx > 0 ? r.arrests[idx - 1] : null, history: r.arrests.slice(0, n), aiHead: o.aiHead || pz.aiHead || ''
    };
    F.fridge = !!iv.fridge || dets.some(function (d) { return /Frigidaire/.test(d); });
    F.psychic = dets.some(function (d) { return /Starling/.test(d); });
    F.legend = dets.some(function (d) { return /Halvorsen/.test(d); });
    F.rookie = !!iv.rookie;
    F.nickT = F.nick && F.nick.name !== 'NEW GUY' ? title(F.nick.name) : '';
    F.toolA = sig ? (toolOf(sig.tool) || [0, sig.tool])[1] : 'his bare hands';
    F.toolThe = sig ? sig.tool : 'his hands';
    F.victimsTxt = F.N ? num(F.N) + ' ' + (F.N === 1 ? 'man' : 'men') + ' dead' + (F.H ? ' and ' + num(F.H) + ' more hurt' : '') : F.H ? num(F.H) + ' ' + (F.H === 1 ? 'man' : 'men') + ' hurt and tied up' : vs.length ? num(vs.length) + ' ' + (vs.length === 1 ? 'man' : 'men') + ' tied up' : 'nobody, which made the raid look bad';
    F.heard = F.loud.length ? list(F.loud.map(function (x) { return x.replace(/^the (chainsaw|nail gun|staple gun)/, 'a $1').replace(/^(nail gun|staple gun|suppressed shot)/, 'a $1').replace(/^gunshot$/, 'gunshots'); })) : 'something they could not describe';
    F.coffee = acts.filter(function (e) { return /coffee/.test(e.what || ''); });
    F.coffeeAt = (acts.filter(function (e) { return /throws his coffee in/.test(e.what || ''); })[0] || null);
    F.pf = iv.paper || [];
    F.tabloid = F.pf.indexOf('icebox') >= 0 || F.fridge || F.why === 'psychic' || F.why === 'flip' || kind === 'unfit' || !!(iv.hist && (iv.hist.done === 'storm' || iv.hist.done === 'pulled')) || !!(iv.psych && iv.psych.verdict === 'faking');
    F.extra = kind === 'escape' || kind === 'keys' || kind === 'hostage' || kind === 'died';
    F.edition = F.extra ? 'extra' : F.tabloid ? 'tabloid' : 'final';
    F.seed = 'crisper' + a.id + kind;
    return F;
  };

  /* ---------------- the reporters. who gets the story depends on the night */
  var STAFF = {
    walt: { id: 'walt', name: 'Walt Brennan', desk: 'Crime Desk', since: 1991, blurb: 'has covered Precinct 9 since 1991 and has never once been surprised by it' },
    mar: { id: 'mar', name: 'Marguerite Oyelaran-Pike', desk: 'Courts', since: 2004, blurb: 'covers the courts, in full sentences' },
    dee: { id: 'dee', name: 'Dee Kincaid', desk: 'Night Desk', since: 2019, blurb: 'writes the night desk and has never met an exclamation point she did not like' },
    tyler: { id: 'tyler', name: 'Tyler Moss', desk: 'Editorial Intern', since: 2026, blurb: 'is an intern. he is trying' }
  };
  CR.staff = STAFF;
  CR.reporter = function (F) {
    var R = rng(F.seed + 'by'), fp = F.pf || [];
    if (fp.indexOf('intern') >= 0) return STAFF.tyler; if (fp.indexOf('walt') >= 0) return STAFF.walt; if (fp.indexOf('marguerite') >= 0) return STAFF.mar; if (fp.indexOf('dee') >= 0) return STAFF.dee;
    if (F.edition !== 'final') return STAFF.dee;
    if (chance(R, 0.24)) return STAFF.tyler;
    if (F.kind === 'jail' || F.kind === 'lawyer' || F.kind === 'celeste') return chance(R, 0.7) ? STAFF.mar : STAFF.walt;
    return STAFF.walt;
  };

  /* ---------------- the night, as things that happened, weighed. the story tells the heaviest first */
  function moments(F, R) {
    var iv = F.iv, out = [], add = function (k, w, variants) { out.push({ k: k, w: w + R() * 0.8, s: pick(R, variants) }); };
    var tape = iv.tape || {};
    if (iv.confessed) add('confess', 9.5, tape.confessOnTape ? ['He confessed, on tape, at {clock}.', 'At one point he confessed. The tape was running. It is the only part of the night anybody at the precinct wants to talk about.', 'He confessed. On the record, on the tape, in full.'] : ['He confessed, but the tape was not running at the time, a detail his lawyer is expected to bring up early and often.', 'He confessed while the recorder was off. The department would like that one back.']);
    if (iv.flipped) add('flip', 8.6, ['At one point he flipped the interview table, which is bolted to the floor. It is no longer bolted to the floor.', 'He flipped the steel interview table over, bolts and all. Maintenance has been called. Maintenance has asked "how."', 'The interview table, which weighs about four hundred pounds and was bolted down, ended up on its side.']);
    else if (iv.flipTry) add('flipTry', 4.5, ['A detective tried to flip the table, which is bolted down, and is now on light duty for his back.', 'At one point a detective tried to flip the table. It is bolted to the floor. His back is not doing well.']);
    if (F.coffeeAt) { var cd = (F.coffeeAt.what.match(/in (.+?)'s face/) || [0, 'a detective'])[1], seen = F.coffeeAt.seen === 'cam' ? ' The corner camera recorded it.' : ' There is no footage, so there is no charge.'; add('coffee', 7.8, ['He threw his coffee in ' + cd + '\'s face.' + seen, 'At one point he threw a cup of coffee at ' + cd + '.' + seen, cd + ' took a cup of coffee to the face.' + seen]); }
    else if (F.coffee.length) add('coffee2', 4.4, ['He poured his coffee over the evidence.', 'His coffee ended up on the case file. It did not end up there by accident.']);
    if (tape.snapped) add('snap', 6.6, ['The tape recorder hit the floor and the tape snapped, which is why part of the interview exists only in the detectives\' memories.', 'The recorder went off the table and the tape broke.']);
    if (tape.dead) add('dead', 7.4, ['None of it was recorded: the rookie never pressed RECORD.', 'The tape recorder sat on the table all night. Nobody had pressed RECORD. Nobody noticed.']);
    if (tape.over) add('over', 5.6, ['Part of the interview was recorded over, by a detective, by accident, with more of the interview.', 'Side A of the tape was recorded over. The department called it "a mistake." The mistake has been reassigned to patrol.']);
    if (iv.power) add('power', 5.1, ['The power failed ' + (iv.power > 1 ? num(iv.power) + ' times' : '') + ' during the interview' + (iv.storm ? ', in the storm' : '') + '.', 'The lights went out at Precinct 9 ' + (iv.power > 1 ? REC().times(iv.power) : 'once') + ' during the night' + (iv.storm ? ' as the storm came through' : '') + '.']);
    var INTR = { fire: ['A fire alarm emptied the room at one point, leaving him alone in it.', 'At one point the fire alarm went off and everybody filed out of the building, except him.'], phone: ['A detective took a personal call in the middle of the interview, on speaker, in front of him.', 'One of the detectives answered his phone mid-interview. It was personal. Everybody heard.'], icom: ['The captain cut in over the intercom with a question nobody in the room wanted to answer.', 'At one point the intercom crackled and the captain asked, in front of the suspect, whether they had a confession yet.'], lab: ['The lab called with results, on speakerphone, in front of the suspect.', 'Results from the lab came in during the interview, over the speakerphone, which is not how anyone is supposed to do it.'], door: ['The door to the interview room opened at one point on {doorWho}, and then closed again.', 'At one point the door opened and {doorWho} looked in.'] };
    if (iv.intr && INTR[iv.intr]) { var dw = (F.notes.map(function (t) { var m = t.match(/door opens: (.+)$/); return m && m[1]; }).filter(Boolean)[0]) || 'the janitor'; add('intr', 4.8, INTR[iv.intr].map(function (t) { return t.replace('{doorWho}', dw.replace(/[.]$/, '')); })); }
    if (iv.rights && iv.rights.late) add('rights', 5.2, ['Nobody read him his rights until he brought it up himself.', 'His rights were read late, after he pointed out that nobody had read them.']);
    if (iv.caught) { var ci = F.injuries.filter(function (h) { return h.caught; })[0]; add('caught', 7.1, ['He tried to escape and was caught' + (ci ? ': ' + ci.what + ', courtesy of ' + ci.by : '') + '.', 'At one point he tried to leave. ' + (ci ? cap(ci.by) + ' stopped him. He has ' + ci.what + ' now.' : 'He did not get far.')]); }
    var poly = iv.poly;
    if (poly) add('poly', 6.2, poly.result === 'ndi' ? ['A polygraph found no deception, which a detective took personally.', 'They hooked him up to a polygraph. It said he was telling the truth. A detective has asked for a second machine.'] : poly.result === 'di' ? ['A polygraph examiner reported "deception indicated."', 'They hooked him to a polygraph. The needles did not like his answers.'] : poly.voided === 'coffee' ? ['He poured a cup of coffee into a forty-thousand-dollar polygraph, mid-test. The coffee is fine.', 'The polygraph test ended early when he poured his coffee into the machine.'] : poly.voided === 'power' ? ['The power cut killed the polygraph halfway through the test.'] : ['A polygraph was ordered and came back inconclusive.']);
    var ps = iv.psych;
    if (ps && ps.verdict === 'faking') add('psych', 8.4, ['He spent part of the night barking until detectives called the department psychiatrist, Dr. Ingrid Halloway, who examined him and wrote "malingering" in the file.', 'Detectives called in the department psychiatrist after he began acting, in one detective\'s words, "like a lot." Dr. Halloway\'s finding: he was faking it.']);
    if (ps && ps.verdict === 'flip') add('psychflip', 9.0, ['The department psychiatrist, called in to examine the suspect, left with one of the detectives instead.', 'Dr. Halloway came to examine the suspect and decided ' + (ps.took || 'a detective') + ' needed her more.']);
    (iv.quits || []).forEach(function (q) { add('quit', 8.8, [q.name + ' quit in the middle of the interview' + (F.badge ? ' and left his badge on the table' : '') + '.', q.name + ' said "I\'m done," put his badge down and walked out.', 'Partway through, ' + q.name + ' resigned. On the spot. On the tape.']); });
    var hs = iv.hist;
    if (hs && hs.done) { var ht = HISTP[hs.k] || 'something personal'; add('hist', 7.9, hs.done === 'storm' ? ['Two detectives began arguing about ' + ht + ' in front of the suspect. One of them stormed out.', 'The interview stalled when two detectives started fighting about ' + ht + '. One left the room.'] : hs.done === 'pulled' ? ['Two detectives argued about ' + ht + ' until the captain pulled them both out.'] : ['Two detectives argued about ' + ht + ', then made up, in front of him, and came at him harder.']); }
    if (F.badge) add('badge', 8.1, ['He left with ' + F.badge + '\'s badge.', F.badge + '\'s badge left the room up the suspect\'s sleeve.']);
    if (F.door === 'code') add('code', 7.0, ['He knew the four-digit code on the back door. Nobody knows how.']);
    if (F.fridge) add('fridge', 8.9, ['One of the detectives was Det. Frigidaire, who communicates by note and has never been photographed with his door closed.', 'Det. Frigidaire, who questions suspects in writing, worked the case. The department does not discuss Det. Frigidaire.']);
    if (F.rookie) add('rookie', 6.0, ['It was one of the detectives\' first day.', 'One of the detectives was on his first day. He had index cards.']);
    if (F.psychic) add('psychic', 6.4, ['The department\'s psychic consultant, Opal Starling, sat in on the interview.', 'Opal Starling, the psychic the department hired in 2023 by filling out a form wrong, sat in.']);
    if (F.legend) add('legend', 6.8, ['Retired detective Dutch Halvorsen, who arrested Ren, was brought back for the interview.', 'Dutch Halvorsen, 41 years on the job and the man who arrested Ren, came out of retirement for one night.']);
    if (F.lawyer) add('glick', 5.9, ['His attorney, Barry Glick, was present for part of it.', 'Defense attorney Barry Glick, whose ads are on every bus bench in Marlow, was called in.']);
    /* stage 4c */
    var gn = iv.gun;
    if (gn && gn.out) add('gun', 9.6, gn.from === 'ren' ? ['He pulled a revolver out from under the interview table, where it had been taped, by all accounts, for years.', 'At one point he pulled a gun. It had been taped under the table since before most of the detectives were hired.'] : gn.from === 'holster' ? ['He took a detective\'s gun off the detective\'s own belt.', 'At one point he was holding a detective\'s service pistol, which had been on the detective a moment earlier.'] : gn.from === 'briefcase' ? ['He took a pistol out of his own lawyer\'s briefcase.', 'His attorney left a briefcase on the table. There was a gun in it.'] : ['He ended up holding a gun nobody would admit was in the room.', 'There was a gun. Where it came from depends on who you ask.']);
    if (gn && gn.shots && gn.shots.length) add('shots', 8.7, ['Shots were fired inside Interview Room 2' + (gn.shots.indexOf('cam') >= 0 ? ', the first of them into the corner camera' : '') + '.', 'He fired ' + num(gn.shots.length) + (gn.shots.length === 1 ? ' round' : ' rounds') + ' inside a police station. ' + (gn.shots.indexOf('light') >= 0 ? 'One of them took out the light.' : gn.shots.indexOf('mirror') >= 0 ? 'One of them took out the one-way mirror, and the captain\'s view.' : '')]);
    if (iv.voss && iv.voss.outcome) add('hostage', 9.4, ['He took a detective hostage. A county negotiator talked to him through the door.', 'It became a hostage negotiation, through a steel door, with Lt. Mara Voss of the county crisis team on the other side.']);
    if (iv.vig && iv.vig.outcome) add('vig', 9.5, ['In the dark, a detective whose brother died in the raid came around the table with a gun.', 'The lights went out. When they came back, a detective was holding a revolver on the suspect.']);
    if (F.celeste && F.celeste.outcome !== 'none') add('celeste', 9.2, ['Defense attorney Celeste Moreau arrived twenty minutes after she was called and read the detectives their own night back to them.', 'Celeste Moreau arrived, put a card on the table with nothing on it but a phone number, and took over the room.']);
    out.sort(function (x, y) { return y.w - x.w; });
    return out;
  }
  CR.moments = moments;

  /* ---------------- the lead story */
  /* the night's biggest moments, short enough to string together in one opening sentence */
  var SHORT = { confess: 'confessed on tape', flip: 'flipped a table that was bolted to the floor', flipTry: 'watched a detective hurt his back on a bolted-down table', coffee: 'threw a cup of coffee in a detective\'s face', coffee2: 'poured his coffee over the evidence', snap: 'knocked the tape recorder off the table', dead: 'sat through an interview nobody recorded', over: 'had half his interview recorded over', power: 'sat through a blackout', rights: 'pointed out that nobody had read him his rights', caught: 'tried to escape and got a black eye for it', psych: 'barked until they called the department psychiatrist', psychflip: 'watched the department psychiatrist leave with one of the detectives', quit: 'watched a detective quit on the spot', badge: 'walked off with a detective\'s badge', code: 'knew the back door\'s code', fridge: 'was questioned by Det. Frigidaire', rookie: 'met a detective on his first day', psychic: 'had his aura read by the department psychic', legend: 'sat across from the man who arrested Ren', glick: 'hired Barry Glick', celeste: 'called Celeste Moreau', gun: 'pulled a gun in the interview room', shots: 'fired a gun inside a police station', hostage: 'took a detective hostage', vig: 'had a gun pulled on him in the dark by a detective' };
  function shortOf(m, F) {
    var iv = F.iv;
    if (m.k === 'intr') return { fire: 'sat alone in the room through a fire alarm', phone: 'listened to a detective take a personal call', icom: 'heard the captain ask for a confession over the intercom', lab: 'heard his lab results on speakerphone', door: 'got a visit from the janitor' }[iv.intr] || null;
    if (m.k === 'poly') { var p = iv.poly || {}; return p.result === 'ndi' ? 'passed a polygraph' : p.result === 'di' ? 'failed a polygraph' : p.voided === 'coffee' ? 'poured his coffee into a polygraph' : 'took a polygraph'; }
    if (m.k === 'hist') return 'watched two detectives fight about ' + (HISTP[(iv.hist || {}).k] || 'something personal');
    return SHORT[m.k] || null;
  }
  function momentLede(F, R) {
    var ms = moments(F, rng(F.seed + 'mom')).map(function (m) { return shortOf(m, F); }).filter(Boolean).slice(0, 3);
    if (ms.length < 2) return null;
    var s = F.sentence, tail = { walk: 'walked out of ' + LAWS + ' without charges', unfit: 'is going to Marlow State Hospital instead of a cell', keys: 'let himself out of the building', escape: 'walked out the back while two detectives died in what the department calls "a gas leak"', jail: s ? 'got ' + s.text + ' for it' : 'was charged', lawyer: s ? 'let Barry Glick talk him into ' + s.text : 'was charged', celeste: s ? 'got ' + s.text + ', which Celeste Moreau says is a bargain' : 'was charged', hostage: 'walked out the front door with a detective at gunpoint', died: 'never left the room' }[F.kind] || 'was charged';
    var three = ms.length === 3;
    return pick(R, [
      'In one night at ' + LAWS + ', the man arrested in ' + F.where + ' ' + ms[0] + ', ' + ms[1] + (three ? ', ' + ms[2] + ',' : '') + ' and ' + tail + '.',
      'He ' + ms[0] + '. He ' + ms[1] + '.' + (three ? ' He ' + ms[2] + '.' : '') + ' And then, the man arrested in ' + F.where + ' ' + tail + '.',
      'The man arrested in ' + F.where + ' ' + ms[0] + ' and ' + ms[1] + ' last night at ' + LAWS + ', and ' + (F.kind === 'jail' || F.kind === 'lawyer' || F.kind === 'celeste' ? 'yesterday he ' : 'by morning he ') + tail + '.',
      'Last night at ' + LAWS + ', the man arrested in ' + F.where + ' ' + ms[0] + '. He also ' + ms[1] + (three ? ', and he ' + ms[2] : '') + '. In the end, he ' + tail + '.',
      'It was the kind of night at ' + LAWS + ' where a suspect ' + ms[0] + ' and ' + ms[1] + ', and still ' + tail + '.'
    ]);
  }
  function ledeOf(F, by, R) {
    var k = F.kind, o = slots(F);
    if (chance(R, by.id === 'dee' ? 0.4 : 0.55)) { var ml = momentLede(F, R); if (ml) return by.id === 'tyler' && chance(R, 0.4) ? 'So. ' + ml : by.id === 'dee' ? pick(R, ['UNBELIEVABLE! ', 'Sources say it all happened in ONE night. ', 'You will not BELIEVE this. ']) + ml : ml; }
    var L = {
      escape: ['{Dets} died in what the department is calling "a gas leak" in {room} at {pct} late last night. The man they were questioning walked out the back during the confusion.', 'There was a gas leak in {room} last night, according to the department. {Dets} are dead. The suspect is gone.', '"A gas leak," the department said. {Dets} are dead, {room} is sealed, and the man they were questioning is gone.'],
      keys: ['The man arrested in {where} walked out of {pct} in the middle of his own interrogation last night{fire}. He crossed the bullpen, nodded at the front desk and left by the main exit.', 'Nobody stopped him. That is the part {pct} would like to explain, and cannot: the suspect in the Marlow and Fifth case walked out of the building last night{fire}.', '{pct} had a suspect in custody at midnight. By one, it had an empty chair, an open door and a desk sergeant who says he "nodded back."', 'The suspect in the Marlow and Fifth case let himself out of {pct} last night{fire}, and the department would very much like to know how.'],
      walk: ['The man arrested in {where} was released early this morning after an overnight interrogation at {pct} ended without charges.', 'He walked. The man police pulled out of {where} on {raidDay} was back on the street before sunrise.', '{VictimsCap} in a basement, and by dawn the man arrested for it was walking home.', '{pct} had him for one night. It was not enough.', 'Detectives at {pct} spent the night across a table from the man arrested in {where}. At sunrise they let him go.', 'There will be no charges, for now, against the man arrested in {where}, after an interrogation at {pct} that one source described as "a lot."'],
      unfit: ['The man arrested in {where} will not stand trial, for now: the department psychiatrist found him unfit to be questioned and sent him to Marlow State Hospital.', 'The department psychiatrist took one look at the man arrested in {where}, then several more, and sent him to Marlow State Hospital.', 'He will not stand trial, for now. Dr. Ingrid Halloway found the man arrested in {where} unfit to be questioned.'],
      jail: ['{Him} was {sentenced} yesterday for what police found in {where}.', 'A judge {sentenced2} {him2} yesterday, closing the case police opened in {where}.', 'It took the court one afternoon to sentence {him2} to {sentence}.', 'The man the neighbors on Marlow and Fifth heard through the floor will not be back: a judge sentenced him yesterday to {sentence}.', '{VictimsCap}, one basement, one man. Yesterday a judge put a number on it: {sentence}.'],
      lawyer: ['{Him} was {sentenced} yesterday, after his own attorney stood up and asked the court for more time.', 'Barry Glick stood up in court yesterday and asked for more time for his client. He got it: {sentence}.', 'With Barry Glick at the defense table, {him2} never stood a chance: {sentence}, much of it at his own lawyer\'s request.'],
      died: ['The man arrested in {where} died in {room} at {pct} late last night. The case against him closed this morning, by death of the suspect.', 'He never left the room. The man arrested in {where} was shot dead inside {room} at {pct} overnight.', 'One way in, no way out: the suspect in the Marlow and Fifth case died in {pct} custody last night.'],
      hostage: ['The man arrested in {where} walked out of the front door of {pct} last night with a detective in front of him and a gun at the detective\'s ear.', 'Thirty officers watched him go. The suspect in the Marlow and Fifth case took a detective hostage in {room} and walked him out the front of {pct}.'],
      celeste: ['{Him} was {sentenced} yesterday in a deal arranged by defense attorney Celeste Moreau, who had charges withdrawn and years taken off the rest.', 'Celeste Moreau did what Celeste Moreau does: charges withdrawn, years gone, a deal. Her client still got {sentence}.', 'The man arrested in {where} got {sentence} yesterday. It could have been worse. Celeste Moreau made sure it wasn\'t.']
    };
    var t = pick(R, L[k] || L.jail);
    if (by.id === 'dee') t = pick(R, { escape: ['GAS LEAK? That is what {pct} is calling it. {Dets} are DEAD, and the man they were questioning strolled out the back.', 'Two words, Marlow: gas leak. That is all {pct} will say about the night {dets} died and the man across the table from them WALKED.'], keys: ['He just WALKED OUT. The suspect in the Marlow and Fifth horror walked right out of {pct} last night{fire}, past the front desk, and NOBODY stopped him.', 'He nodded at the desk sergeant. The desk sergeant nodded back. And the most wanted man in Marlow strolled out the FRONT DOOR of {pct}.', 'ESCAPED! The Marlow and Fifth suspect let himself out of {pct} last night{fire}, and sources say the precinct is "beside itself."'], walk: ['He is FREE. The man pulled out of the Marlow and Fifth basement is back on the street, and {pct} is not saying why.', 'Sources say the detectives are fuming. The man from the Marlow and Fifth basement is WALKING the streets this morning, and nobody at {pct} wants to talk about it.', 'Lock your doors, Marlow! The basement suspect is OUT, after a night at {pct} that one insider called "a circus."'], unfit: ['TOO CRAZY TO QUESTION? The Marlow and Fifth suspect is headed to Marlow State Hospital after a night in {room} that one source called "a lot."', 'He BARKED. He howled. And now the Marlow and Fifth suspect is headed for a hospital bed instead of a cell!'], jail: ['GOT HIM! The Marlow and Fifth monster is going away for {sentence}!', 'Justice, Marlow! The basement suspect got {sentence} yesterday, and sources say the courtroom APPLAUDED.'] }[k] || [t]);
    return fill(t, o);
  }
  function slots(F) {
    var s = F.sentence, nk = F.nickT;
    var him = nk ? 'The man officers at ' + LAWS + ' call "' + nk + '"' : 'A man arrested in ' + F.where;
    var dets = F.dets.length > 1 ? 'Two veteran detectives' : 'A veteran detective';
    return {
      where: F.where, corner: F.corner, pct: LAWS, room: ROOM, Him: him, him2: nk ? 'the man officers call "' + nk + '"' : 'the man arrested in ' + F.where,
      sentence: s ? s.text : 'a long time', sentenced: s ? 'sentenced to ' + s.text : 'charged', sentenced2: s ? 'handed down ' + s.text + ' to' : 'charged',
      Dets: dets, det: F.det0, det1: F.det1 || 'his partner', fire: F.mode === 'fire' ? ', during a fire alarm that emptied the building' : '',
      VictimsCap: cap(F.victimsTxt), dets: F.dets.length > 1 ? 'two detectives' : 'a detective', raidDay: dayName(F.date - 864e5 * 0), clock: clockOf(F.date + 60 * 60000 * (1 + (REC().hash(F.id) % 3))), victims: F.victimsTxt, tool: F.toolA, toolThe: F.toolThe, nick: nk, N: num(F.N), heard: F.heard
    };
  }
  function dayName(t) { try { return new Date(t).toLocaleDateString('en-US', { weekday: 'long' }); } catch (e) { return 'Tuesday'; } }
  function clockOf(t) { try { return new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toLowerCase(); } catch (e) { return 'two in the morning'; } }
  CR.dayName = dayName;

  /* the raid paragraph: what they found, and how he came out */
  function raidPara(F, R) {
    var bits = [], s = slots(F);
    bits.push(pick(R, ['Police had been called to the building by neighbors who reported ' + F.heard + '.', 'Neighbors called it in after hearing ' + F.heard + '.', 'The call came from a neighbor, who reported ' + F.heard + ' and asked that her name be kept out of the paper.']));
    if (F.N || F.vs.length) bits.push(pick(R, ['Officers found ' + F.victimsTxt + (F.sig && /^the /.test(F.toolThe) ? ', and ' + F.toolThe + ' still in the room' : '') + '.', 'Inside, officers found ' + F.victimsTxt + '.']));
    if (F.allSaw) bits.push(pick(R, ['Every one of the dead had been killed with a chainsaw.', (F.N === 2 ? 'Both were' : 'All ' + num(F.N) + ' were') + ' killed with the same chainsaw. Investigators describe this as "a pattern" and "a lot of gas."']));
    else if (F.saw > 30) bits.push('A chainsaw ran for about ' + Math.round(F.saw / 60 + 0.5) + ' minute' + (F.saw > 90 ? 's' : '') + ', according to the neighbors, who timed it.');
    if (F.cops.length) bits.push(cap(list(F.cops.map(function (c) { return c.name; }))) + (F.cops.length > 1 ? ' were' : ' was') + ' killed in the raid.');
    else if (F.copsHurt.length) bits.push(cap(list(F.copsHurt.slice(0, 2).map(function (c) { return c.name; }))) + (F.copsHurt.length > 1 ? ' were' : ' was') + ' hurt in the raid.');
    bits.push('The suspect ' + (HOW[F.arrest] || 'was taken into custody') + (F.resisted ? ' after a struggle' : '') + (F.hat ? ', wearing a cowboy hat nobody has been able to explain' : '') + '.');
    return bits.join(' ');
  }
  /* a line a detective said, worth printing, and who said it (or who said it without his name on it) */
  function quoteOf(F, R) {
    var ds = F.detLines; if (!ds.length) return null;
    var hot = ds.filter(function (l) { return /!|\?|never|again|look|sick|monster|years|life|walk|book|done|liar|lying|confess|basement/i.test(l.text); });
    var l = pick(R, hot.length ? hot : ds), named = chance(R, 0.55);
    return { text: l.text.replace(/\s+/g, ' '), by: named ? REC().tagName(l.tag) : pick(R, ['a detective who asked not to be named', 'one of the detectives in the room', 'a detective who was there']) };
  }
  function youQuote(F, R) { var ys = F.youLines; if (!ys.length) return null; var l = ys.length > 2 ? pick(R, ys.slice(-4)) : ys[ys.length - 1]; return sentence(l.text); }
  function sentence(t) { t = cap(String(t).replace(/\s+/g, ' ').trim()).replace(/\bi\b/g, 'I').replace(/\bi'(m|ve|ll|d)\b/g, "I'$1").replace(/([.!?]\s+)([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); return /[.!?"')]$/.test(t) ? t : t + '.'; }
  function qc(t) { t = String(t).trim(); return /[.]$/.test(t) ? t.slice(0, -1) + ',' : /[!?]$/.test(t) ? t : t + ','; }
  CR.sentence = sentence;
  CR.quote = quoteOf; CR.youQuote = youQuote;
  /* what happens next */
  function nextPara(F, R) {
    var s = F.sentence;
    if (F.kind === 'escape') return pick(R, ['A department spokesman said the building\'s gas lines "are being looked at" and asked that nobody look at the ceiling of Interview 2. Anyone who sees the suspect is asked to call the precinct and not, the spokesman stressed, to talk to him.', 'The department would only say that the gas lines "are on a list." The suspect is at large. Do not approach him. Do not, a spokesman added, offer him coffee.']);
    if (F.kind === 'keys') return pick(R, ['Anyone who sees him is asked to call the precinct. The front desk would like it known that he nodded at them on his way out, "like he worked here."', 'He is considered dangerous. He is also, according to the desk sergeant, "very polite." Call the precinct. Do not nod back.']);
    if (F.kind === 'walk') return pick(R, ['A patrol car will stay on the street "for a while," a department spokesman said, adding that "anything loud" would be taken personally.', 'Detectives say they are "watching the building." The building says nothing. A patrol car will be parked outside it until somebody needs the car.']);
    if (F.kind === 'unfit') return '"He isn\'t performing," Dr. Halloway said. "That\'s the problem." Detectives who waited outside described the result as "a walk with an asterisk."';
    if (F.kind === 'died') return pick(R, ['The department has opened an investigation into the shooting, as it must, and a spokesman said he "does not expect any surprises." The family, if there is one, could not be reached. Nobody knows his name.', 'The corner camera in Interview 2 recorded everything. The department says the footage "will be reviewed." It has not said by whom.']);
    if (F.kind === 'hostage') return pick(R, ['He is armed. He is, according to Lt. Voss, "a better listener than most." Call the precinct. Do not negotiate with him yourself.', 'The detective he took is back at his desk. "I\'d like to not talk about it," he said, and has not.']);
    if (!s) return 'He is being held without bail.';
    return fill(pick(R, ['{judge} called the case "{called}." {parole}', 'Sentencing him, {judge} said the evidence was "{called}." {parole}']), { judge: s.judge || 'The judge', called: pick(R, ['the worst thing I have read this year', 'a lot', 'exhausting', 'frankly, a mess', 'more than I needed to see', 'genuinely upsetting, and I did twelve years in family court']), parole: s.parole === 'never' ? 'He will not be eligible for parole.' : 'He will be eligible for parole in ' + s.parole + '.' });
  }
  function contextPara(F, R) {
    var st = F.stats, out = [];
    if (F.n > 1) out.push('It is his ' + nthW(F.n) + ' arrest' + (st.walked ? '; he has walked out of ' + LAWS + ' ' + REC().times(st.walked) + (F.kind === 'walk' ? ', counting this one' : '') : '') + (st.escaped ? ', and he has left ' + num(st.escaped) + ' interview room' + (st.escaped > 1 ? 's' : '') + ' early' : '') + '.');
    if (F.nickT) out.push(pick(R, ['Officers know him as "' + F.nickT + '."', 'At the precinct they call him "' + F.nickT + '."']) + (F.prevNick && F.prevNick.name !== F.nick.name && F.prevNick.name !== 'NEW GUY' ? ' Until recently it was "' + title(F.prevNick.name) + '."' : ''));
    if (st.walked >= 3 && F.kind === 'walk') out.push('Some at the precinct have started calling him "the next Ren," after the local legend who survived 38 pulls of the trigger in a row. Nobody there means it kindly.');
    return out.join(' ');
  }
  /* the line each reporter ends on */
  var KICK = {
    walt: ['It was cold last night. It is still cold.', 'The coffee at Precinct 9 is still terrible. Some things hold.', 'Thirty-five years on this beat. This one goes in the drawer with the others.', 'The building was quiet by dawn. It usually is, by then.'],
    mar: ['The court is adjourned. The city is not.', 'The appeal, if there is one, will be filed by noon. There is always an appeal.', 'Court resumes Monday. The basement at Marlow and Fifth remains sealed.'],
    dee: ['STAY INSIDE, MARLOW.', 'We will be watching. YOU should be too.', 'Lock your doors. Lock your FRIDGES.', 'More as it happens. And it WILL happen.'],
    tyler: ['I tried to get a comment from the precinct. They said "who let you in." I don\'t know. The door was open.', 'This is my first front page. Hi Mom.', 'I would like to thank the night editor for letting me do this. He says it was "an accident."']
  };
  /* the intern's mistake: one fact, wrong. tomorrow's paper runs the correction */
  var ERRS = [
    { k: 'tool', when: function (F) { return !!F.sig; }, from: function (F) { return F.toolThe; }, to: function (F, R) { return pick(R, ['a leaf blower', 'a Weedwacker', 'a pressure washer', 'an electric carving knife']); } },
    { k: 'street', when: function () { return true; }, from: function () { return 'Marlow and Fifth'; }, to: function (F, R) { return pick(R, ['Marlow and Sixth', 'Marlowe and Fifth', 'Fifth and Marlow (the other one)']); } },
    { k: 'pct', when: function () { return true; }, from: function () { return 'Precinct 9'; }, to: function (F, R) { return pick(R, ['Precinct 6', 'Precinct 9 3/4', 'the Precinct']); } },
    { k: 'det', when: function (F) { return F.dets.length > 0 && !F.fridge; }, from: function (F) { return F.det0; }, to: function (F) { var p = F.det0.split(' '), l = p.pop(); if (l.length > 3) l = l.slice(0, 1) + l.slice(2, 3) + l.slice(1, 2) + l.slice(3); return p.concat(l).join(' '); } }
  ];
  CR.internError = function (F) {
    if (CR.reporter(F).id !== 'tyler') return null;
    var R = rng(F.seed + 'oops'), opts = ERRS.filter(function (e) { return e.when(F); }), e = pick(R, opts);
    var from = e.from(F), to = e.to(F, R); if (!from || from === to) return null;
    return { k: e.k, from: from, to: to };
  };
  /* the real reporter wrote the intern's story: his mistake goes into it if the words are there to get wrong, and
     only then. the next paper's correction (and the reader's letter) are about what actually ran */
  function aiStory(F, s) {
    var by = STAFF[s.by] || STAFF.walt, paras = s.paras.map(clean), err = by.id === 'tyler' ? CR.internError(F) : null;
    if (err && paras.join(' ').indexOf(err.from) >= 0) paras = paras.map(function (p) { return p.split(err.from).join(err.to); }); else err = null;
    return { by: by, paras: paras, ai: true, pull: '', err: err };
  }
  function prevErr(F) {
    if (!F.prev) return null;
    var e = CR.internError(CR.facts(F.prev, F.r, kindOf(F.prev), {})), s = F.prev.story;
    if (e && s && s.paras && s.paras.length && s.paras.join(' ').indexOf(e.from) < 0) return null;
    return e;
  }
  CR.prevErr = prevErr;
  CR.story = function (F) {
    var R = rng(F.seed + 'story'), by = CR.reporter(F), ms = moments(F, rng(F.seed + 'mom')), paras = [];
    paras.push('{DL}' + ledeOf(F, by, R));
    if (F.kind !== 'escape' || F.vs.length) paras.push(raidPara(F, R));
    /* the night itself: the three or four heaviest things, two to a paragraph */
    var top = ms.slice(0, F.kind === 'jail' || F.kind === 'lawyer' ? 3 : 4);
    for (var i = 0; i < top.length; i += 2) paras.push(top.slice(i, i + 2).map(function (m) { return fill(m.s, slots(F)); }).join(' '));
    var q = quoteOf(F, R), yq = youQuote(F, R);
    if (q || yq) paras.push(clean([q ? pick(R, ['"' + qc(q.text) + '" said ' + q.by + '.', '"' + q.text + '" That was ' + q.by + ', according to the transcript.', cap(q.by) + ' put it this way: "' + q.text + '"']) : '', yq ? pick(R, ['The suspect\'s side of it: "' + yq + '"', 'Asked for comment, the suspect said: "' + yq + '"', '"' + qc(yq) + '" the suspect told detectives at one point.']) : ''].join(' ')));
    var c = contextPara(F, R); if (c) paras.push(c);
    paras.push(nextPara(F, R));
    if (by.id === 'tyler') paras.push(pick(R, ['(I asked the desk sergeant if this kind of thing happens a lot. He just looked at me.)', '(I was not allowed in the building, but I stood very close to it.)']));
    paras.push(pick(R, KICK[by.id]));
    var err = CR.internError(F);
    if (err) paras = paras.map(function (p) { return p.split(err.from).join(err.to); });
    if (by.id === 'dee') paras = paras.map(shout);
    return { by: by, paras: paras.map(clean), err: err, pull: q ? q.text : yq || '' };
  };
  /* the night desk, louder: a few words in capitals, a few exclamation points */
  var LOUD = /\b(dead|gone|walked|walks|escaped|free|chainsaw|blood|fridge|psychic|faking|badge|nobody|never|again|screaming|horror|stormed|quit)\b/gi;
  function shout(p) { var n = 0; return p.replace(LOUD, function (w) { return n++ < 3 ? w.toUpperCase() : w; }); }
  /* ============================================================
     WORD ON THE STREET: one question, about whatever last night was most about, put to whoever was around. a
     stranger or two, family of one of the dead, somebody who knew him, a cop, and very often a dog
  ============================================================ */
  var TOPICS = [
    ['saw', function (F) { return F.allSaw ? 10 : F.sig && /chainsaw/.test(F.sig.tool) ? 8 : F.saw > 60 ? 6 : 0; }],
    ['fridge', function (F) { return F.fridge ? 9.5 : 0; }],
    ['celeste', function (F) { return F.celeste && F.celeste.outcome !== 'none' ? 9 : 0; }],
    ['badge', function (F) { return F.badge ? 8.5 : 0; }],
    ['escape', function (F) { return F.extra ? 8.8 : 0; }],
    ['psychic', function (F) { return F.psychic || F.why === 'psychic' ? 8 : 0; }],
    ['unfit', function (F) { return F.kind === 'unfit' || F.iv.malinger ? 8 : 0; }],
    ['quit', function (F) { return (F.iv.quits || []).length ? 7.5 : 0; }],
    ['cops', function (F) { return F.cops.length ? 9.2 : 0; }],
    ['poly', function (F) { return F.iv.poly ? 6 : 0; }],
    ['tool', function (F) { return F.sig && !/chainsaw/.test(F.sig.tool) ? 6.5 : 0; }],
    ['walk', function (F) { return F.kind === 'walk' ? 6.8 : 0; }],
    ['again', function (F) { return F.n >= 3 ? 5 + Math.min(F.n, 12) * 0.1 : 0; }],
    ['jail', function (F) { return F.sentence && (F.kind === 'jail' || F.kind === 'lawyer' || F.kind === 'celeste') ? 5 : 0; }],
    ['any', function () { return 1; }]
  ];
  var QS = {
    saw: ['What do you think about every murder being with a chainsaw?', 'Chainsaws. Should Marlow be worried?', 'What would you say to a man who brings a chainsaw to everything?'],
    tool: ['What do you make of the {toolBare} thing?', 'Should {toolBare}s be harder to buy?'],
    escape: ['A suspect walked out of Precinct 9 last night. Do you feel safe?', 'Should Precinct 9 change its locks?'],
    badge: ['Would you trust a man wearing a detective\'s badge?', 'How do you know a detective is a detective?'],
    walk: ['He walked. Again. What should happen now?', 'Is Precinct 9 any good at its job?'],
    celeste: ['Is Celeste Moreau too good at her job?', 'If you got arrested tonight, who would you call?'],
    fridge: ['Should refrigerators be allowed to question suspects?', 'Have you ever been interrogated by an appliance?'],
    psychic: ['Do you believe in psychics?', 'Should the police take advice from a psychic?'],
    quit: ['Have you ever wanted to quit in the middle of a shift?', 'A detective quit mid-interview. Would you have?'],
    unfit: ['Crazy, or just bored?', 'Do you think he was faking it?'],
    poly: ['Could you beat a lie detector?', 'Do you trust a machine to tell when someone is lying?'],
    cops: ['What would you like to say to the families of the officers killed at Marlow and Fifth?'],
    again: ['This is his {nth} arrest. What should the city do?', 'Every few weeks it\'s the same man on the front page. Your thoughts?'],
    jail: ['Is {sentence} enough?', '{Sentence}. Fair?'],
    any: ['What do you think about what happened at Marlow and Fifth?', 'How do you feel about your neighborhood this morning?']
  };
  var SAY = {
    citizen: {
      saw: ['{N} people and every one of them with a chainsaw? Where does he even get that much gas? Gas is four dollars.', 'I\'m not saying it\'s right. I\'m saying he\'s consistent.', 'I own a chainsaw. For my hedges. My neighbors won\'t wave at me anymore. Thanks a lot.', 'That\'s a man who found what works and stuck with it. My husband can\'t even pick a cereal.', 'Honestly I thought it was the guy across the street doing his gutters. I almost went over to complain.'],
      tool: ['{Tool}. In this economy.', 'My brother-in-law has {tool}. I\'m calling him right now.', 'I don\'t know what that is. Is that a band?'],
      escape: ['I locked my door twice last night. I don\'t know if that does anything.', 'If he walks past me I\'m going to nod. Everybody says he nods. I\'m nodding back. That\'s just manners.', 'Precinct 9 couldn\'t hold a cup of coffee.', 'I feel exactly as safe as I did yesterday, which is not very.'],
      badge: ['If a guy shows me a badge I do whatever he says. That\'s the whole point of a badge, right?', 'Now I have to check every cop\'s face against the paper? I don\'t have time for that. I have two jobs.'],
      walk: ['Again? He walks more than my dog.', 'The police in this town couldn\'t find a fridge in a kitchen.', 'Good for him, honestly. Nobody ever lets me leave anywhere.'],
      celeste: ['I called her once. Her receptionist laughed at me.', 'If I ever get arrested I\'m calling her. I don\'t care what it costs. What does it cost?', 'She parks in the handicapped spot at the courthouse and nobody has ever said one word to her.'],
      fridge: ['My fridge interrogates me every night at two in the morning. It always wins.', 'Is it the one that runs the cup game outside the Palace Club? Because that one owes me sixty dollars.'],
      psychic: ['My cousin\'s a psychic. She didn\'t see her divorce coming, so.', 'She told me once I\'d come into money. Next day I found four dollars in a coat. So yes. I believe.'],
      quit: ['Every day. Every single day. Good for that guy.', 'I quit a job once by walking into the walk-in freezer and staying there until they stopped asking.'],
      unfit: ['Crazy? I\'ve seen crazy. Crazy was my uncle at Thanksgiving in \'09.', 'He\'s not crazy, he\'s bored. I\'m bored too. Nobody sends me to a hospital.'],
      poly: ['I took one for a job at the mall. It said I was lying about my name. My name is {first}.', 'Beat it? I\'ve never even beaten my own scale.'],
      cops: ['Those officers had families. I hope this city remembers that. I hope this paper spells their names right.', 'My thoughts are with the families. And with whoever has to clean that basement.'],
      again: ['The {nth} time? At this point give him a key.', 'Every time I open this paper it\'s that guy. I\'m switching to the Icebox.'],
      jail: ['{Sentence}? That\'s longer than my marriage. Both of them.', 'Good. Lock him up. Then lock up whoever does the gas lines at Precinct 9.'],
      any: ['I heard it was a fridge thing. Is it always a fridge thing?', 'I don\'t watch the news. I live on Fourth, though, and I heard everything.', 'You\'re the third reporter to ask me. The other two were from the Icebox. They tipped better.']
    },
    family: {
      saw: ['He was scared of loud noises his whole life. His WHOLE life.', 'He hated that chainsaw sound. He moved out of Dockside because of a lumberyard. And then this.'],
      escape: ['The man who killed my {rel} walked out the front door and nodded at people. Nodded.', 'Somebody explain to me how you lose a man in a police station. It\'s their building.'],
      walk: ['He walked. My {rel} doesn\'t get to walk anywhere, ever again.', 'They let him go? I want the detectives\' names. I want their home addresses. Don\'t print that.'],
      jail: ['{Sentence} doesn\'t bring {vFirst} back. But it\'s a start. Can we get it in writing?', 'I hope he gets the top bunk and the top bunk is broken.'],
      celeste: ['Moreau got him a deal. She has never once returned my calls, and I just want to talk.'],
      any: ['My {rel} {vName} never hurt anybody. Well. He hurt some people. But not like that.', '{vFirst} owed me two hundred dollars. I\'d like that on the record.', 'They\'re calling him {vName} in the paper. His name was {vReal}. {vName} was a bowling name.', 'I just want to know if they found his other shoe.', 'Mama always said that basement was bad news.']
    },
    neighbor: { any: ['I called it in. I\'d like that on the record. Twice I called. The first time they put me on hold.', 'I heard {heard}. I called. Then I heard more {heard}. I called again. Then I went to bed.', 'Nobody died, they said. You should\'ve heard it. It sounded like everybody died.'] },
    knew: {
      escape: ['If he shows up here I\'m giving him his deposit back. Whatever he wants.', 'He walked out of a police station? That tracks. He walked out of my bar tab, too.'],
      walk: ['He walked? Okay. Okay. I\'m moving.', 'He\'ll be back in for a haircut Thursday, I guarantee you. Every two weeks, like a clock.'],
      jail: ['{Sentence}. Does that mean his apartment\'s available? Asking for myself.', 'Prison will be good for him. Structure. He never had structure.'],
      fridge: ['He always said he got along better with appliances.'],
      saw: ['He borrowed my chainsaw once. Brought it back clean. Too clean. I should have said something.'],
      any: []
    },
    cop: {
      escape: ['He nodded at me on his way out. I nodded back. I\'m on desk duty now.', 'We\'re reviewing procedures. The procedure was "don\'t let him leave." We\'re reviewing it.'],
      walk: ['We\'ll get him next time. There\'s always a next time with this guy. That\'s not a threat, that\'s scheduling.', 'The DA says we didn\'t have enough. We had a basement full of enough.'],
      fridge: ['Frigidaire is a good detective. Cold. Methodical. Leaks a little.', 'We don\'t talk about Frigidaire. Frigidaire talks about us. In writing.'],
      psychic: ['She found the Kessler girl. I don\'t know how. I don\'t want to know how.'],
      celeste: ['When she walks in, the room\'s temperature drops. And that\'s coming from a guy who works with Frigidaire.'],
      quit: ['He was a good cop. Now he\'s a bouncer. Honestly he seems happier.'],
      cops: ['We lost good people at Marlow and Fifth. That\'s all I\'m going to say. That\'s all anybody\'s going to say.'],
      any: ['We did everything by the book. Then somebody lost the book.', 'No comment. Off the record? No comment.', 'The gas lines are fine. I\'m told to say the gas lines are fine.', 'Thirty years on the job and I\'ve never seen anything like it. That\'s what I say every time. It\'s true every time.']
    },
    hurtcop: { any: ['I\'ve been shot at, tased, and yelled at by my mother. This was worse.', 'I\'m fine. The vest did its job. My dignity didn\'t have a vest.', 'Put in the paper that I\'m fine and that I want the overtime.'] },
    dog: {
      saw: ['[barked twice at the word "chainsaw," then hid behind his owner]'],
      fridge: ['[growled at a passing refrigerator]', '[sat in front of the reporter\'s fridge for an hour after the interview. We do not know what it knows]'],
      any: ['Woof.', '[sniffed the reporter\'s shoes for a full minute, then walked away]', '[would not stop licking the microphone]', 'Arf. [lay down on the reporter\'s notebook]', '[declined to comment, then ate the comment]', '[looked at the reporter for a long time. Said nothing. Knew something.]']
    }
  };
  var SPECIAL = {
    lenny: { who: 'Lenny', desc: 'owner, Lenny\'s Fridges (still for sale)', say: ['Terrible thing. Terrible. You know what isn\'t terrible? Our fridges. Forty percent off this weekend. Some were never plugged in.', 'I sold that man a fridge once. Never plugged it in. Real gentleman.'] },
    glick: { who: 'Barry Glick', desc: 'attorney at law', say: ['If that man had called me he\'d be home right now. Well. He\'d be somewhere. 555-GLICK.', 'Moreau? Overrated. Overpriced. Overwhelmingly successful. I hate it here.', 'No comment. That comment cost you nothing. My next one is three hundred an hour.'] },
    nicky: { who: '"Three Cup" Nicky', desc: 'businessman, outside the Palace Club', say: ['I knew him. Good guy. Lost forty bucks to me. The ball was always under the cup.', 'You want to play? It\'s easy. Watch the ball. That\'s all you gotta do.'] },
    ren: { who: 'Ren', desc: 'local legend', say: ['[spun the cylinder of a revolver, said nothing, and walked away]', 'Thirty-eight. That\'s all I\'ll say about luck.'] },
    fridge: { who: 'A refrigerator', desc: 'outside Lenny\'s Fridges', dog: true, say: ['[hummed]', '[its light came on when we opened it, which we are counting as a yes]'] },
    janitor: { who: 'Ernesto Ruiz', desc: '58, night janitor, Precinct 9', say: ['I opened the door, I saw what I saw, I closed the door. I mop. That\'s the whole job.'] },
    kid: { who: 'Destiny', desc: '9, fourth grade', say: ['I want to be a detective now. Or the guy. Whichever one gets to leave.', 'My mom says I can\'t read the paper. I\'m reading the paper.'] },
    dutch: { who: 'Dutch Halvorsen', desc: 'retired, Precinct 9', say: ['Forty-one years. They all think they\'re the first.', 'You want to know what I think? I think it\'s cold out. Put that in.'] },
    opal: { who: 'Opal Starling', desc: 'psychic consultant, Precinct 9', say: ['I saw this coming. I see everything coming. Except Tuesdays. Tuesdays are a fog.', 'The spirits are tired, dear. They\'ve been working doubles.'] },
    gus: { who: 'Gus', desc: 'bartender, the Palace Club', say: ['He came in, he drank, he tipped, he left. Best customer I ever had. Don\'t print that.', 'Ask Clement. Clement knows everything. Clement won\'t tell you anything.'] }
  };
  var RELS = ['brother', 'sister', 'cousin', 'mother', 'uncle', 'ex-wife', 'bowling partner', 'landlord', 'roommate', 'stepdad'];
  var KNEW = [
    ['his landlord', ['Quiet guy. Always paid rent on time. Kept to himself. Owned a lot of tarps.', 'He asked once if the basement was soundproof. I said no. He said "that\'s fine." I should have said something.']],
    ['his ex-girlfriend', ['We dated for two months. He never let me in the basement. I thought it was a model train thing.', 'He was sweet. He remembered my birthday. He also remembered where everybody\'s car was parked, all the time, which I thought was a hobby.'], 1],
    ['his downstairs neighbor', ['Every night, thump, thump, drag. I thought he was moving furniture. For a year.', 'He borrowed sugar once. Brought back salt. I don\'t know what that means but I think about it.']],
    ['his high school shop teacher', ['C student. Very good with power tools. I should have said something.', 'He made a birdhouse in my class. There was something wrong with it. I couldn\'t tell you what. The birds could.']],
    ['a coworker at the car wash', ['He always tipped. Who tips at a car wash? Psychopaths, apparently.', 'He did the tires. Nobody did the tires like him. Nobody wanted to watch him do them, either.']],
    ['his barber', ['He came in every two weeks and never said a word. I gave him a mullet once by accident and he said thank you.', 'He always wanted it short. "Easier to clean," he said. I thought he meant the hair.']],
    ['his mailman', ['He got a lot of catalogs. Hardware catalogs. Tarp catalogs. I didn\'t know there were tarp catalogs.', 'He signed for every package himself. In person. Every time. Waiting at the door before I knocked.']],
    ['his Little League coach', ['He played catcher. Never flinched once. Not once. Kid took a bat to the mask and asked to stay in.', 'Great arm. Strange kid. Brought his own bat. Nobody else was allowed to touch the bat.']],
    ['his ex-wife', ['Seven years. He was a good husband. He did the dishes. He did them very, very thoroughly.', 'I left him because he chewed too loud. I want everybody to know that I left before any of this.'], 1],
    ['a man who sold him a used van', ['Paid cash. Didn\'t ask about the mileage. Asked a lot about the back. How much fits in the back.', 'He test drove it to a hardware store and back. That was the whole test drive.']]
  ];
  var VREL = { brother: 'brother', sister: 'brother', cousin: 'cousin', mother: 'son', uncle: 'nephew', 'ex-wife': 'ex-husband', 'bowling partner': 'bowling partner', landlord: 'tenant', roommate: 'roommate', stepdad: 'stepson' };
  var DOGB = ['beagle', 'pit mix', 'golden retriever', 'dachshund', 'German shepherd', 'chihuahua', 'basset hound', 'corgi', 'mutt', 'Great Dane', 'poodle (standard)'];
  var DOGN = ['Pickles', 'Meatball', 'Duchess', 'Sergeant', 'Gravy', 'Waffles', 'Tater', 'Bruno', 'Peanut', 'Moose', 'Lady', 'Captain'];
  var REALN = ['Harold Teague', 'Wendell Pruitt', 'Lloyd Abernathy', 'Eugene Mancuso', 'Clarence Weems', 'Roy Fogarty', 'Melvin Dibble', 'Otis Plunkett', 'Leonard Brandt', 'Chester Rourke'];
  function realName(nm) { var R = rng('real' + nm); return /^(Frank|Theodore|Gregory|Mortimer|Bartholomew|Hank|Lenny|Wyatt|Ezekiel|Hollis|Amos|Virgil|Earl)$/.test(nm) ? nm + ' ' + pick(R, LN) : pick(R, REALN); }
  CR.realName = realName;
  CR.street = function (F) {
    var R = rng(F.seed + 'street'), best = null;
    TOPICS.forEach(function (t) { var w = t[1](F); if (w > 0) { w += R() * 2.2; if (!best || w > best.w) best = { k: t[0], w: w }; } });
    var topic = best.k, sl = { N: cap(num(F.N)), nth: nthW(F.n), sentence: F.sentence ? F.sentence.text : 'the sentence', Sentence: F.sentence ? cap(F.sentence.text) : 'The sentence', heard: F.heard, toolBare: F.sig ? String(F.toolThe).replace(/^the |^a /, '') : 'power tool', tool: F.toolA, Tool: cap(F.toolA) };
    var q = fill(pick(R, QS[topic]), sl), people = [];
    var said = function (bank, extra) { var b = SAY[bank], lines = (b[topic] || []).concat(b.any || []); if (b[topic] && chance(R, 0.75)) lines = b[topic]; return fill(pick(R, lines), Object.assign({}, sl, extra || {})); };
    /* a stranger or two */
    var c1 = person(R); people.push({ kind: 'citizen', name: c1.name, desc: c1.age + ', ' + c1.job + ', ' + c1.hood, said: said('citizen', { first: c1.first }), face: { seed: c1.name, female: c1.female, age: c1.age } });
    /* family of one of the dead, or whoever called it in */
    if (F.names.length) {
      var vn = pick(R, F.names), vr = realName(vn), rel = pick(R, RELS), fam = person(R, { last: /brother|sister|cousin|mother|uncle/.test(rel) ? vr.split(' ').pop() : null, female: /sister|mother|ex-wife/.test(rel) ? true : /brother|uncle|stepdad/.test(rel) ? false : null });
      people.push({ kind: 'family', name: fam.name, desc: fam.age + ', ' + rel + ' of ' + (vr.indexOf(vn) === 0 ? vr : vr.replace(' ', ' "' + vn + '" ')), said: said('family', { rel: VREL[rel] || rel, vName: vn, vFirst: vr.split(' ')[0], vReal: vr }), face: { seed: fam.name, female: fam.female, age: fam.age } });
    } else { var nb = person(R, { female: true }); people.push({ kind: 'neighbor', name: nb.name, desc: nb.age + ', neighbor, Marlow and Fifth', said: said('neighbor'), face: { seed: nb.name, female: true, age: nb.age } }); }
    /* somebody who knew him */
    var kr = pick(R, KNEW), KAGE = { 'his high school shop teacher': [58, 20], 'his Little League coach': [55, 22], 'his landlord': [44, 30], 'his mailman': [34, 26], 'his ex-girlfriend': [24, 18], 'his ex-wife': [28, 18] }, ka = KAGE[kr[0]], kn = person(R, { female: kr[2] ? true : /man who/.test(kr[0]) ? false : null, age: ka ? ka[0] + Math.floor(R() * ka[1]) : 0 }), ktop = SAY.knew[topic];
    people.push({ kind: 'knew', name: kn.name, desc: kn.age + ', ' + kr[0], said: fill(ktop && chance(R, 0.45) ? pick(R, ktop) : pick(R, kr[1]), sl), face: { seed: kn.name, female: kn.female, age: kn.age } });
    /* a cop: one of the ones hurt in the raid, if there was one, or one who won't give his name */
    if (F.copsHurt.length && chance(R, 0.6)) { var hc = pick(R, F.copsHurt); people.push({ kind: 'cop', name: hc.name, desc: 'Precinct 9, hurt in the raid', said: said('hurtcop'), face: { seed: hc.name, female: false, age: 38, cap: true } }); }
    else { var cp = person(R, { female: chance(R, 0.3), age: 24 + Math.floor(R() * 36) }); var anon = chance(R, 0.5); people.push({ kind: 'cop', name: anon ? 'An officer' : 'Officer ' + cp.last, desc: anon ? 'Precinct 9, who asked not to be named' : cp.age + ', Precinct 9, ' + pick(R, ['patrol', 'desk', 'evidence room', 'motor pool', 'traffic']), said: said('cop'), face: { seed: cp.name, female: cp.female, age: cp.age, cap: true, anon: anon } }); }
    /* the specials, when the night calls for them, or the dice do */
    var sp = [];
    if (F.fridge) sp.push('fridge'); if (F.legend) sp.push('dutch'); if (F.psychic) sp.push('opal'); if (F.iv.intr === 'door') sp.push('janitor'); if (F.lawyer || (F.r.celeste && F.r.celeste.count)) sp.push('glick');
    ['lenny', 'nicky', 'kid', 'gus', 'ren', 'glick'].forEach(function (k) { if (chance(R, k === 'ren' ? 0.04 : 0.09)) sp.push(k); });
    var dogNight = chance(R, 0.78) || (F.pf || []).indexOf('dog') >= 0;
    if (sp.length && chance(R, 0.7)) { var k = sp[0] === 'fridge' || chance(R, 0.5) ? sp[0] : pick(R, sp), S0 = SPECIAL[k]; people.splice(1 + Math.floor(R() * 3), 0, { kind: 'special', sp: k, name: S0.who, desc: S0.desc, said: fill(pick(R, S0.say), sl), face: { seed: S0.who, female: k === 'opal' || k === 'kid', age: k === 'kid' ? 9 : 58, fridge: k === 'fridge', special: k } }); }
    /* the dog. sometimes it's Biscuit, shared custody */
    var biscuit = F.iv.hist && F.iv.hist.k === 'exes' && F.iv.hist.dog;
    if (dogNight || biscuit) { var dn = biscuit ? F.iv.hist.dog : pick(R, DOGN), dbreed = biscuit ? 'golden retriever, shared custody' : pick(R, DOGB); people.push({ kind: 'dog', name: dn, desc: (2 + Math.floor(R() * 11)) + ', ' + dbreed, said: biscuit ? '[looked from one of its owners to the other, for a long time, and then lay down between them]' : said('dog'), face: { seed: dn, dog: true } }); }
    while (people.length > 5) { var cut = people.map(function (p, i) { return /citizen|knew|cop/.test(p.kind) ? i : -1; }).filter(function (i) { return i > 0; }); people.splice(cut.length ? pick(R, cut) : people.length - 2, 1); }
    return { q: q, topic: topic, people: people };
  };

  /* ============================================================
     OPINION: letters to the editor, and the captain's column (or, on a quiet night, ours)
  ============================================================ */
  function lost(a) { return a && (a.outcome === 'escaped' || a.outcome === 'walked'); }
  CR.letters = function (F) {
    var R = rng(F.seed + 'letters'), st = F.stats, h = F.history, pool = [];
    var gas = h.filter(function (a) { return a.outcome === 'escaped' && !(a.press && a.press.kind === 'keys'); }).length, keys = st.keys, walks = st.walked;
    var hasFridge = h.some(function (a) { return a.interview && a.interview.fridge; }), hasPsy = h.some(function (a) { return (a.detectives || []).some(function (d) { return /Starling/.test(d); }); });
    var p = function () { var x = person(R); return x; };
    var add = function (w, t, sig) { pool.push({ w: w + R() * 3, t: t, sig: sig }); };
    var x;
    if (gas) { x = p(); add(6, 'The Precinct 9 gas lines have now "leaked" ' + REC().times(gas) + '. I work for the gas company. We have never once been called.', x.name + ', ' + x.hood); }
    if (keys) { x = p(); add(6 + keys, 'A suspect has now walked out of Precinct 9 ' + REC().times(keys) + '. My son\'s daycare has better security, and it\'s a daycare. They make you sign a clipboard.', x.name + ', ' + x.hood); }
    if (walks >= 2) { x = p(); add(5 + walks, 'Why does the man on your front page keep getting released? I got held for six hours over a parking ticket in 2019. I would like to know what he has that I don\'t.', 'Concerned, ' + x.hood); }
    if (walks >= 3) { x = p(); add(5, 'Nobody is "the next Ren." Ren is Ren. Stop it.', x.name + ', who was there for pull 38'); }
    if (F.lawyer || h.some(function (a) { return a.lawyer; })) { x = p(); add(4, 'Barry Glick\'s bus bench ad says YOU DID IT? I DON\'T CARE. I sit on that bench every morning. I would like it to care a little.', x.name + ', ' + x.hood); }
    if (hasFridge) { x = p(); add(7, 'Regarding Det. Frigidaire: is he a detective? Is he a fridge? Is anyone going to say? My kids are asking and I have run out of answers.', x.name + ', ' + x.hood); }
    if (hasPsy) { x = p(); add(5, 'If the department is hiring psychics now, I would like to apply. I predicted all of this. I predicted this letter.', x.name + ', ' + x.hood); }
    if (F.sig && /chainsaw/.test(F.sig.tool)) { x = p(); add(6, 'I own the hardware store on Fifth. Chainsaw sales are up three hundred percent this month. I don\'t know how to feel about that. Actually I feel great.', x.name + ', ' + x.last + ' Hardware'); }
    if (F.r.celeste && F.r.celeste.count) { x = p(); add(5, 'I saw Celeste Moreau at the grocery store on Tuesday. She looked at me once. I bought eleven things I did not need.', x.name + ', ' + x.hood); }
    if ((F.iv.quits || []).length || st.quits) { x = p(); add(5, 'Can a detective just quit? In the middle of it? I have worked at the DMV for twenty-two years. Nobody told me you could just quit.', x.name + ', Department of Motor Vehicles'); }
    var pv = prevErr(F);
    if (pv) { x = p(); add(9, 'Your last edition said "' + pv.to + '." I live there. It was not "' + pv.to + '." Who is writing this stuff?', x.name + ', ' + x.hood); }
    x = p(); add(2, 'Marlow and Fifth was loud before any of this. It is a lot louder now. Some of us work mornings.', x.name + ', Marlow and Fourth');
    x = p(); add(2, 'Who is buying all the tarps? I went to buy one tarp. They were out. The man at the counter looked at me like I knew something.', x.name + ', ' + x.hood);
    add(1, 'My son works very hard. Please stop putting him in the paper like this.', 'Mrs. Halloran, Old Town');
    pool.sort(function (a, b) { return b.w - a.w; });
    return pool.slice(0, 3);
  };
  function kindOf(a) { var p = a.press || {}; return p.kind || (a.outcome === 'escaped' ? 'escape' : a.outcome === 'walked' ? (a.unfit ? 'unfit' : 'walk') : a.lawyer ? 'lawyer' : 'jail'); }
  CR.kindOf = kindOf;
  /* the captain writes when his precinct looked bad; the paper writes when it didn't */
  CR.oped = function (F) {
    var R = rng(F.seed + 'oped'), bad = [], st = F.stats;
    if (F.kind === 'escape') bad.push('Yes, there was an incident in Interview 2. The gas lines are being looked at. They have been on the list for some time, and the list is being looked at too.');
    if (F.kind === 'keys') bad.push('Yes, a suspect left the building. He did not "escape." He left. There is a difference, and my lawyers are working out what it is.');
    /* stage 4c */
    if (F.kind === 'died') bad.push('A man died in our custody this week. The shooting is under review. I have reviewed the review, and I am comfortable with it.');
    if (F.kind === 'hostage') bad.push('Yes, a suspect walked one of my detectives out of the front door at gunpoint. Lt. Voss of the county did her job. So, unfortunately, did he.');
    if (F.iv.gun && F.iv.gun.out) bad.push('There will be no more guns in Interview 2. Not under the table, not in briefcases, not on the detectives. We are looking hard at the detectives.');
    if (F.why === 'vigilante') bad.push('A detective of this precinct has been arrested. Grief is a reason. It is not a defense, and it is not a procedure.');
    if (F.badge) bad.push('The badge in question has been reported missing. Every other badge at Precinct 9 has been counted, twice, and one of them was in a vending machine.');
    if (F.door === 'code') bad.push('Every door code in the building has been changed. I would ask officers to stop writing the new ones on their hands.');
    if ((F.iv.quits || []).length) bad.push('One detective chose to resign mid-interview. I respect his decision. I also respect the overtime his decision generated.');
    if (F.fridge) bad.push('I will not be answering questions about Det. Frigidaire. Det. Frigidaire is a valued member of this department. He is cold, he is consistent, and he has never once filed a grievance.');
    if (F.psychic) bad.push('Ms. Starling\'s contract is under review. She informs me that she already knows how the review ends.');
    if (F.why === 'partners') bad.push('The detectives involved have been sent to a workshop. Not the same workshop.');
    if (F.why === 'flip') bad.push('One of my detectives is on leave at the suggestion of the department psychiatrist. I was not consulted. I am told I would have said no.');
    if (F.kind === 'walk' && !F.why) bad.push('The suspect was released because we did not have enough to hold him. We had a lot. It was not enough. That is the system, and I believe in the system, most days.');
    if (st.escaped + st.walked >= 3) bad.push('I have read the letters. I have read the bus benches. I have read the box on page A2 that counts the days. I would ask the Crisper to stop printing the box.');
    if (bad.length) return { kind: 'captain', title: pick(R, ['MY PRECINCT IS FINE', 'A WORD FROM PRECINCT 9', 'WE ARE DOING OUR BEST, AND IT IS FINE']), by: 'Capt. Frank Halloran', role: 'Commander, Precinct 9', paras: ['I have been asked, by this paper and by my mother, to explain what happened at Precinct 9 this week. I am happy to.'].concat(shuffle(R, bad).slice(0, 3)).concat([pick(R, ['Precinct 9 remains open, staffed and secure. Please stop calling the front desk to ask.', 'We will do better. We are already doing better. Please do not check.', 'I want to thank the men and women of Precinct 9, most of whom are still with us.'])]) };
    var jail = F.kind === 'jail' || F.kind === 'lawyer' || F.kind === 'celeste';
    return { kind: 'ours', title: jail ? pick(R, ['JUSTICE, EVENTUALLY', 'A VERDICT, AND A BASEMENT']) : pick(R, ['SOMEBODY SHOULD BE HELD', 'A CITY OF BASEMENTS']), by: 'The Editorial Board', role: 'The Marlow Crisper', paras: jail ? ['The man arrested at Marlow and Fifth will go away for ' + (F.sentence ? F.sentence.text : 'a long time') + '. That is the right outcome. It is not the end of the story.', 'Marlow has a lot of basements. Most of them are fine. This paper would like the city to check on the others, starting with the gas lines at Precinct 9, which we bring up every week, and will bring up next week.', 'We thank the officers who went into that building. We thank the neighbor who called. We do not thank whoever is buying all the tarps.'] : ['Something happened at Marlow and Fifth. Something else happened at Precinct 9. This paper would like someone, anyone, to be accountable for either.', 'We do not ask for much. Locks that lock. Gas lines that hold. Detectives who stay in the room until the end of the interview.', 'We will keep asking.'] };
  };

  /* ---------------- the editorial cartoon, by Holt, who has drawn the same building every week since 1988 */
  var INK = 'stroke="#151412" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
  var TOON = {
    door: '<rect x="40" y="30" width="200" height="120" ' + INK + '/><path d="M40 30 L140 6 L240 30" ' + INK + '/><text x="140" y="46" text-anchor="middle" font-family="Anton,sans-serif" font-size="13" fill="#151412">PRECINCT 9</text><rect x="118" y="80" width="44" height="70" ' + INK + '/><path d="M118 80 L98 90 L98 158 L118 150" fill="#d9d2bf" stroke="#151412" stroke-width="2.2"/><circle cx="190" cy="118" r="5" ' + INK + '/><path d="M190 123 L190 140 M190 140 L184 152 M190 140 L196 152 M190 128 L198 134" ' + INK + '/><circle cx="62" cy="112" r="6" ' + INK + '/><path d="M54 150 L54 124 Q62 118 70 124 L70 150" ' + INK + '/><path d="M58 104 L66 104" ' + INK + '/>',
    gas: '<path d="M30 140 L250 140" ' + INK + '/><path d="M60 140 L60 70 Q60 50 80 50 L200 50 Q220 50 220 70 L220 140" ' + INK + '/><circle cx="140" cy="88" r="26" ' + INK + '/><path d="M140 88 L156 76" ' + INK + '/><text x="140" y="128" text-anchor="middle" font-family="Anton,sans-serif" font-size="12" fill="#151412">LEAKS</text><path d="M90 40 q6 -10 0 -20 M110 36 q6 -10 0 -20 M170 36 q6 -10 0 -20" ' + INK + '/>',
    fridge: '<rect x="110" y="20" width="60" height="120" rx="4" ' + INK + '/><path d="M110 60 L170 60" ' + INK + '/><path d="M98 40 L110 34 L110 140 L96 146 Z M182 40 L170 34 L170 140 L184 146 Z" fill="#d9d2bf" stroke="#151412" stroke-width="2"/><path d="M100 22 Q140 2 180 22 Z" fill="#151412"/><rect x="40" y="110" width="200" height="12" ' + INK + '/><rect x="60" y="96" width="44" height="14" ' + INK + '/><text x="82" y="107" text-anchor="middle" font-family="Anton,sans-serif" font-size="9" fill="#151412">DET.</text>',
    saw: '<rect x="70" y="70" width="90" height="40" rx="8" ' + INK + '/><path d="M160 80 L250 80 Q262 90 250 100 L160 100" ' + INK + '/><path d="M170 80 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" ' + INK + '/><path d="M80 70 Q90 46 120 50" ' + INK + '/><rect x="96" y="124" width="70" height="30" ' + INK + '/><path d="M96 124 L86 112" ' + INK + '/><text x="131" y="144" text-anchor="middle" font-family="Anton,sans-serif" font-size="13" fill="#c3161c">+300%</text>',
    scales: '<path d="M140 24 L140 150 M100 150 L180 150 M60 64 L220 40" ' + INK + '/><path d="M60 64 L40 112 L80 112 Z M220 40 L200 88 L240 88 Z" ' + INK + '/><rect x="49" y="78" width="22" height="34" rx="2" fill="#ece6d4" stroke="#151412" stroke-width="2"/><path d="M49 90 L71 90 M66 81 L66 87 M66 93 L66 104" ' + INK + '/><path d="M208 86 q12 -18 26 -4" ' + INK + '/><text x="221" y="80" text-anchor="middle" font-family="Anton,sans-serif" font-size="10" fill="#151412">$</text><circle cx="140" cy="20" r="5" ' + INK + '/>',
    couch: '<path d="M40 130 L40 100 Q40 86 56 86 L200 86 Q216 86 216 100 L216 130 Z" ' + INK + '/><path d="M40 130 L40 146 M216 130 L216 146" ' + INK + '/><rect x="150" y="18" width="80" height="54" ' + INK + '/><path d="M190 30 q-14 6 -6 16 q-10 8 6 14 q16 -6 6 -14 q8 -10 -6 -16 Z" fill="#151412"/><circle cx="80" cy="74" r="8" ' + INK + '/>',
    card: '<rect x="70" y="40" width="140" height="80" rx="3" ' + INK + ' transform="rotate(-4 140 80)"/><text x="140" y="88" text-anchor="middle" font-family="Crimson Text,serif" font-size="18" letter-spacing="4" fill="#151412" transform="rotate(-4 140 80)">555&#183;0142</text>'
  };
  CR.cartoon = function (F) {
    var R = rng(F.seed + 'toon'), k, cap0;
    if (F.fridge) { k = 'fridge'; cap0 = pick(R, ['"Any questions for the suspect?" "..." "He says he has no further questions."', '"Good cop, bad cop?" "Cold cop."']); }
    else if (F.kind === 'escape') { k = 'gas'; cap0 = pick(R, ['"It\'s a gas leak." Precinct 9, on everything.', 'THE PRECINCT 9 GAS LINES: STILL ON THE LIST']); }
    else if (F.extra) { k = 'door'; cap0 = pick(R, ['"He nodded at me." "Did you nod back?" "It\'s just manners."', 'PRECINCT 9 UNVEILS ITS NEW EXIT POLICY']); }
    else if (F.celeste && F.celeste.outcome !== 'none') { k = 'card'; cap0 = 'Call her. (Don\'t.)'; }
    else if (F.kind === 'unfit' || F.iv.malinger) { k = 'couch'; cap0 = pick(R, ['"And what do you see here?" "A walk."', '"Woof." "Tell me about your mother."']); }
    else if (F.kind === 'walk') { k = 'door'; cap0 = pick(R, ['PRECINCT 9 INSTALLS A REVOLVING DOOR. NOBODY NOTICES THE DIFFERENCE', '"Same time next week?"']); }
    else if (F.sig && /chainsaw/.test(F.sig.tool)) { k = 'saw'; cap0 = pick(R, ['MARLOW HARDWARE REPORTS A STRONG QUARTER', '"Will that be all, sir?"']); }
    else { k = 'scales'; cap0 = pick(R, ['JUSTICE, EVENTUALLY', 'THE SCALES OF JUSTICE, MARLOW EDITION']); }
    return { svg: '<svg class="cr-toon" viewBox="0 0 280 170" role="img" aria-label="editorial cartoon"><rect width="280" height="170" fill="#ece6d4"/>' + TOON[k] + '<text x="270" y="164" text-anchor="end" font-family="Crimson Text,serif" font-style="italic" font-size="10" fill="#151412">Holt</text></svg>', caption: cap0 };
  };

  /* ---------------- personnel notes: the detectives you've met, and how that's going for them */
  function dname(p) { if (!p) return ''; if (p.fridge || p.id === 'FRIDGE') return 'Det. Frigidaire'; if (p.id === 'LEGEND') return 'Dutch Halvorsen'; if (p.id === 'PSYCHIC') return 'Opal Starling'; return (p.rank === 'Detective Sergeant' ? 'Det. Sgt. ' : 'Det. ') + (p.last || p.first || 'Smith'); }
  CR.careers = function (F) {
    var ds = (store(DKEY) || { list: [] }).list || [], R = rng(F.seed + 'careers'), out = [];
    ds.forEach(function (p) {
      var met = (p.met || []).filter(function (m) { return (m.n || 0) <= F.n; }); if (!met.length) return;
      var last = met[met.length - 1], nm = dname(p), cs = last.case || '', line = '';
      if (p.fridge || p.id === 'FRIDGE') line = pick(R, ['37°F. Declined to comment.', 'Still on duty. Still humming. Has asked that the interview room door be kept closed.', 'Defrosting, per department schedule.']);
      else if (p.id === 'LEGEND') line = pick(R, ['Retired again. "For real this time," he says, every time.', 'Back on his porch. Will not discuss the 38.']);
      else if (p.id === 'PSYCHIC') line = 'Now writes for this paper: Madame Starling\'s Stars, page B2. She says she knew we would ask.';
      else if (/I quit/.test(last.outcome || '')) line = pick(R, ['Resigned in the middle of an interview (case ' + cs + '). Now works the door at the Palace Club. "I\'m happier," he says.', 'Resigned mid-interview (case ' + cs + '). Has opened a bait shop. It is not doing well. He is, somehow.', 'Resigned (case ' + cs + '). Has been seen at the Palace Club most nights, and at the bus bench with Barry Glick\'s face on it, once, for a long time.']);
      else if (/doctor took me/.test(last.outcome || '')) line = pick(R, ['On leave, at the suggestion of Dr. Halloway. Sends the squad postcards from a lake.', 'On leave. Doing a thousand-piece puzzle. "It\'s going well," a source says. It is not going well.']);
      else if (/escaped/.test(last.outcome || '') && p.retired === 'head') line = 'Died in the line of duty (case ' + cs + '). See obituaries.';
      else if (/my keys/.test(last.outcome || '')) line = pick(R, ['Demoted after losing his keys (case ' + cs + '). Works the evidence cage. Keeps his keys on a chain now. A short one.', 'Demoted (case ' + cs + '). Asked about his keys, said "which ones." Has one key now.']);
      else if (/out of the building/.test(last.outcome || '')) line = 'Was in the building when the suspect walked out of it (case ' + cs + '). Has been "spoken to." Is still being spoken to.';
      else if (p.role === 'rookie') line = met.length > 1 ? 'Off probation, ' + num(met.length) + ' cases in. Still has the index cards. Has added more cards.' : 'On probation. Has been told where the RECORD button is. Twice. In writing.';
      else if (/charged/.test(last.outcome || '')) line = pick(R, ['Closed case ' + cs + '. Brought in doughnuts. Ate most of the doughnuts.', 'Closed case ' + cs + '. Has been "insufferable about it," a colleague says.']);
      else if (/walked/.test(last.outcome || '')) line = pick(R, ['Still sore about case ' + cs + '. Has asked that the suspect\'s file be moved to the top drawer.', 'Has requested the suspect\'s next case. Has been told there will be one.']);
      else return;
      out.push({ name: nm, line: line, at: last.date || 0 });
    });
    out.sort(function (a, b) { return b.at - a.at; });
    return out.slice(0, 5);
  };

  /* ---------------- obituaries: the night's dead, given the lives they had before the basement */
  var OCC = ['a retired bus mechanic', 'a part-time mall Santa', 'a semi-professional bowler', 'a fridge repairman', 'a former competitive eater', 'a crossing guard for thirty-one years', 'a night watchman at the cannery', 'a wedding DJ', 'an amateur magician (card tricks only)', 'a door-to-door vacuum salesman', 'a gas company meter reader', 'a landscaper', 'a pawnbroker', 'a hot dog vendor', 'an unlicensed chiropractor'];
  var LOVED = ['He loved his boat, which he never once put in the water.', 'He was a devoted fan of a baseball team that does not exist anymore.', 'He collected snow globes, over four hundred of them, and could tell you where every one was from.', 'He grew tomatoes that won second place at the county fair four years running and was never once gracious about it.', 'He could name every fridge Lenny\'s ever sold.', 'He played bass in a wedding band called The Unplugged Fridges.', 'He was banned from three bowling alleys and beloved at a fourth.', 'He made a chili he called "The Basement." His family would like the name retired.', 'He never missed a Sunday dinner, or a chance to tell you how long he waited for a table.'];
  var KIN = ['his sister {f1}', 'his mother {f1}', 'two ex-wives who are not speaking', 'a parakeet named Doug', 'his bowling team (the Strikeouts)', 'three fridges', 'a cousin in Dockside who owes him money', 'a landlord who would like the deposit question resolved', 'his brother {m1}', 'his daughter {f2}', 'his dog {dog}', 'a pen pal in Ohio who does not know yet'];
  function deathOf(v, R) {
    var t = (v.tools || []).join(' ');
    if (/chainsaw/.test(t)) return pick(R, ['after an incident involving power tools', 'suddenly and loudly']);
    if (/nail|staple/.test(t)) return 'after an incident involving construction equipment';
    if (/gunshot|pellet|shot/.test(t)) return 'of gunshot wounds';
    if (/knife|razor|scalpel/.test(t)) return 'after what the coroner called "a lot of very small decisions"';
    if (/rope|chain/.test(t)) return 'after an incident involving rope';
    if (/spike/.test(t)) return 'after a fall';
    return 'suddenly';
  }
  CR.obits = function (F) {
    var R = rng(F.seed + 'obits'), out = [];
    F.dead.slice(0, 5).forEach(function (v) {
      var real = realName(v.name), nick = real.indexOf(v.name) === 0 ? '' : v.name, age = 24 + Math.floor(R() * 58);
      var yr = new Date(F.date).getFullYear(), b = yr - age;
      var kin = shuffle(R, KIN).slice(0, 2).map(function (k) { return fill(k, { f1: pick(R, FF), f2: pick(R, FF), m1: pick(R, FM), dog: pick(R, DOGN) }); });
      out.push({ name: nick ? real.replace(' ', ' "' + nick + '" ') : real, years: b + '–' + yr, text: real + ', ' + age + ', of ' + pick(R, HOODS) + ', died ' + deathOf(v, R) + ' last ' + dayName(F.date) + ' in a basement at Marlow and Fifth. He was ' + pick(R, OCC) + '. ' + pick(R, LOVED) + ' He is survived by ' + list(kin) + '.', svc: v.headGone || /chainsaw/.test((v.tools || []).join(' ')) ? 'Services at Voss & Sons. Closed casket, for reasons the family would rather not discuss.' : 'Viewing at Voss & Sons, Thursday, 6 to 8. ' + pick(R, ['In lieu of flowers, the family asks for donations to the Precinct 9 Gas Line Fund.', 'In lieu of flowers, the family asks that you lock your basement.', 'In lieu of flowers, the family asks for the two hundred dollars back.']) });
    });
    F.cops.slice(0, 3).forEach(function (c) {
      var age = 26 + Math.floor(R() * 30), yrs = Math.max(2, age - 22 - Math.floor(R() * 5));
      out.push({ cop: true, name: c.name, years: (new Date(F.date).getFullYear() - age) + '–' + new Date(F.date).getFullYear(), text: c.name + ', ' + age + ', a ' + yrs + '-year veteran of the Marlow Police Department, was killed in the line of duty during the raid at Marlow and Fifth. ' + pick(R, ['He coached Little League in the Flats and never once let a kid sit out a whole game.', 'He was known at Precinct 9 for the best chili cook-off record in department history and the worst parallel parking.', 'He kept a photo of his dog taped inside his locker and showed it to everyone, every day.']) + ' He is survived by ' + pick(R, ['his wife and two sons', 'his mother and his partner of eleven years', 'a daughter, a dog, and the whole of Precinct 9']) + '.', svc: 'Full honors, St. Brendan\'s, Saturday. The department asks the public to line Fifth Street.' });
    });
    /* stage 4c: his own, at the top, on the night he didn't leave the room; and any detective he took with him */
    if (F.kind === 'died') {
      var dd = F.a.died || {}, ag = F.r.you && F.r.you.age ? F.r.you.age : 30 + Math.floor(R() * 14), yr0 = new Date(F.date).getFullYear();
      out.unshift({ name: 'JOHN DOE' + (F.nickT ? ' ("' + F.nickT.toUpperCase() + '")' : ''), years: (yr0 - ag) + '–' + yr0, text: 'A man whose name Precinct 9 never learned, ' + ag + ', died in Interview Room 2 ' + (dd.how === 'vigilante' ? 'during what a detective describes as "a struggle for his weapon"' : 'when ' + (dd.by || 'officers') + ' ended an armed standoff') + '. He was arrested ' + REC().times(F.n) + ' at Marlow and Fifth' + (F.stats.walked ? ', and walked out of the building ' + REC().times(F.stats.walked) : '') + '. ' + pick(R, ['He was known at the precinct for never once giving his name.', 'He took his coffee black, and usually threw it.', 'Detectives say he was "a lot." They meant it several ways.']) + ' He is survived by a rap sheet, which has been closed.', svc: 'No services are planned. The county will hold him for thirty days. ' + pick(R, ['In lieu of flowers, the department asks that nobody bring a gun into Interview 2 again.', 'In lieu of flowers, Barry Glick asks that you remember his rates.', 'In lieu of flowers, send nothing. Nobody will be there to sign for it.']) });
    }
    (F.iv.gun && F.iv.gun.killedNames || []).forEach(function (d) {
      var yrs = 8 + Math.floor(R() * 24);
      out.push({ cop: true, name: d, years: (new Date(F.date).getFullYear() - yrs - 24) + '–' + new Date(F.date).getFullYear(), text: d + ', ' + yrs + ' years on the force, was shot and killed in the line of duty in Interview Room 2 at Precinct 9, by the man he was questioning. ' + pick(R, ['He kept a spare tie in his desk for court and lent it to anybody who asked.', 'He made the coffee nobody else would make.', 'He was two years from his pension and told everyone, daily.']), svc: 'Full honors, St. Brendan\'s, Saturday. The department asks the public to line Fifth Street.' });
    });
    if (F.kind === 'escape') F.dets.slice(0, 2).forEach(function (d) {
      if (/Frigidaire/.test(d)) return;
      var yrs = 12 + Math.floor(R() * 24);
      out.push({ cop: true, name: d, years: (new Date(F.date).getFullYear() - yrs - 24) + '–' + new Date(F.date).getFullYear(), text: d + ', ' + yrs + ' years on the force, died at work in Interview Room 2, in what the department continues to call "a gas leak." ' + pick(R, ['He was mid-sentence. Colleagues say it was a good sentence.', 'He once closed eleven cases in a week and never let anybody forget it, and nobody will.']), svc: 'Services at St. Brendan\'s. The department asks that nobody bring up the gas lines at the service.' });
    });
    return out;
  };

  CR.getwell = function (F) {
    var R = rng(F.seed + 'gw'), out = [];
    F.hurt.slice(0, 3).forEach(function (v) { var real = realName(v.name), t = (v.tools || []).join(' '); out.push({ name: real.indexOf(v.name) === 0 ? real : real + ' ("' + v.name + '")', t: 'is recovering at Marlow General after ' + (/rope|chain/.test(t) ? 'an incident involving rope' : /nail|staple/.test(t) ? 'an incident involving office supplies' : /chainsaw/.test(t) ? 'an incident involving power tools that he walked away from, mostly' : 'a night he does not want to talk about') + '. Visiting hours 2 to 4. ' + pick(R, ['He asks for magazines, and for nobody to mention basements.', 'He asks for crossword books and a lamp that is not a light fixture.', 'The nurses say he is in good spirits, apart from the screaming.']) }); });
    F.copsHurt.slice(0, 2).forEach(function (c) { out.push({ name: c.name, cop: true, t: pick(R, ['is recovering at home and would like everybody to stop sending the same casserole.', 'is back on light duty and has asked that his chair be "a softer chair."']) }); });
    return out;
  };
  CR.memoriam = function (F) {
    var out = [];
    F.history.slice(0, -1).slice(-4).forEach(function (a) { (a.victims || []).filter(function (v) { return v.dead && !v.dusty; }).slice(0, 2).forEach(function (v) { if (out.length < 5) { var real = realName(v.name); out.push({ name: real.indexOf(v.name) === 0 ? real : real.replace(' ', ' "' + v.name + '" '), when: new Date(a.date || F.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }); } }); });
    return out;
  };

  /* ---------------- the classifieds: some of it is about you */
  CR.classifieds = function (F) {
    var R = rng(F.seed + 'class'), out = [], cel = F.r.celeste || {}, wins = (cel.walks || 0) + (cel.deals || 0);
    var gl = wins >= 3 ? 'PLEASE. I have a family. I have a boat payment. I am begging you. 555-GLICK.' : wins === 2 ? 'Moreau can\'t be everywhere. I can. I am everywhere. That\'s the problem. 555-GLICK.' : wins === 1 ? 'Still licensed! Still here! Still cheaper than some people! 555-GLICK.' : 'You did it? I don\'t care. Payment plans. Notary (expired). 555-GLICK.';
    out.push({ c: 'LEGAL', h: 'BARRY GLICK, ATTORNEY', t: gl, box: 'glick' });
    out.push({ c: 'FOR SALE', h: 'FRIDGES', t: pick(R, ['Gently used. Some were never plugged in. Ask for Lenny.', 'Lenny\'s Fridges. 40% off. One of them hums the national anthem. Ask for Lenny.', 'Mini fridges, chest freezers, side-by-sides. NO trench coats. Ask for Lenny.']), box: 'fridge' });
    (F.iv.quits || []).forEach(function (q) { out.push({ c: 'FOR SALE', h: 'BADGE HOLDER', t: 'Leather, barely used. Also a 2009 Crown Victoria, one owner, "no longer needed." Call ' + q.name.replace(/^Det\.( Sgt\.)? /, '') + ', evenings.' }); });
    if (F.badge) out.push({ c: 'REWARD', h: 'MISSING: DETECTIVE\'S BADGE', t: 'Gold. Precinct 9. Last seen leaving the building in somebody\'s sleeve. No questions asked. Several questions asked.' });
    if (F.kind === 'keys' && F.how === 'keys') out.push({ c: 'LOST', h: 'KEYS', t: 'One ring, eleven keys, a bottle opener and a tiny flashlight. Precinct 9. Sentimental value. Also all of the doors.' });
    if (F.how === 'cuffkey' || F.iv.cuffKey) out.push({ c: 'REWARD', h: 'MISSING: CUFF KEY', t: 'Small. Silver. Was under the interview table at Precinct 9 for a reason nobody can explain.' });
    if (F.iv.poly && F.iv.poly.voided === 'coffee') out.push({ c: 'WANTED', h: 'POLYGRAPH', t: 'Precinct 9 seeks a used polygraph, any condition, must not have had coffee in it.' });
    if ((F.iv.quits || []).length || F.kind === 'escape') out.push({ c: 'HELP WANTED', h: 'DETECTIVE', t: 'Precinct 9. Must be calm. Must stay in the room. Must keep keys in a pocket. Benefits. Gas.' });
    if (F.iv.hist && F.iv.hist.k === 'exes' && F.iv.hist.dog) out.push({ c: 'PERSONALS', h: 'RE: ' + String(F.iv.hist.dog).toUpperCase(), t: 'It\'s your weekend. It was always your weekend. I\'m keeping the leash. You know why.' });
    if (F.unfit) out.push({ c: 'VOLUNTEERS', h: 'MARLOW STATE HOSPITAL', t: 'Seeks volunteers for its arts and crafts program. Patients very motivated. No scissors.' });
    var fill8 = [
      { c: 'GAMES', h: 'GAMES OF SKILL', t: 'Three cups. One ball. Easy money. Outside the Palace Club, most nights. Ask for Nicky. Bring forty.' },
      { c: 'SERVICES', h: 'BASEMENT WATERPROOFING', t: 'And soundproofing. And no questions. Marlow\'s most discreet contractor. Cash only.' },
      { c: 'FOR SALE', h: 'TARPS', t: 'In stock again. Limit two per customer. Please stop asking why.' },
      { c: 'PERSONALS', h: 'SWM SEEKS', t: 'Someone who doesn\'t ask what\'s in the basement. Likes long walks, short questions.' },
      { c: 'LOST', h: 'CAT', t: 'Orange, answers to "Detective." Last seen near Precinct 9. Probably fine. Probably inside.' },
      { c: 'SERVICES', h: 'NOTARY (CURRENT)', t: 'Unlike some people. Strip mall, Suite 4C. Next to Suite 4B. Not affiliated.' },
      { c: 'FOR SALE', h: 'CHAINSAW', t: 'Lightly used. Very clean. Extremely clean. Moving, must sell.' },
      { c: 'HELP WANTED', h: 'RECORDS CLERK', t: 'Precinct 9, third floor. Must be comfortable around water.' },
      { c: 'EVENTS', h: 'GAS LINE TOWN HALL', t: 'Thursday, 7 p.m., City Hall. Motion to fix the gas lines at Precinct 9. Motion expected to be tabled.' },
      { c: 'FOR RENT', h: 'BASEMENT APARTMENT', t: 'Marlow and Fifth. Recently cleaned. Professionally. Twice. Available immediately.' }
    ];
    shuffle(R, fill8).forEach(function (x) { if (out.length < 9) out.push(x); });
    return out;
  };

  /* ---------------- Madame Starling's stars. one of them, at the bottom, is for you, and it isn't a guess */
  var SIGNS = ['ARIES', 'TAURUS', 'GEMINI', 'CANCER', 'LEO', 'VIRGO', 'LIBRA', 'SCORPIO', 'SAGITTARIUS', 'CAPRICORN', 'AQUARIUS', 'PISCES'];
  var STARS = ['A stranger will offer you a game. The ball is not under any of the cups.', 'Lock your basement.', 'Someone at work is thinking about quitting. It is you.', 'Avoid appliances after midnight.', 'A lawyer will hand you a card. Do not call the number. Do not call the other number either.', 'Your lucky number is 38. Do not test it.', 'The spirits say yes. The spirits always say yes. That is why I stopped asking them about money.', 'Wear something warm. Not for any reason. Just wear something warm.', 'You will be asked a question you cannot answer. Say nothing. It worked for the fridge.', 'Good news travels slowly. Bad news is already in your driveway.', 'Someone will read your rights to you. Listen this time.', 'A tall, dark appliance enters your life.', 'Romance is in the air. So is something else. Check the gas.', 'The moon is in your seventh house. I have no idea what that means and neither does the moon.', 'Beware of men who nod.', 'You will find forty dollars. You will lose it immediately, to a mini fridge.', 'Do not sign anything a man named Barry gives you.', 'Your aura is beige today. That is fine. Beige is a choice.', 'A door you thought was locked is not.', 'Call your mother. She is reading this paper too.'];
  var PROPH = {
    fire: ['A loud noise, then an empty room, then an open door. Walk, don\'t run.', 'Bells will ring, and everyone will leave you. Not forever. For about a minute.'],
    phone: ['Someone near you will take a call they should not take in front of you. Listen to every word.', 'A phone will ring in a room where phones should not ring. It will be personal.'],
    icom: ['A voice from the ceiling will ask a question nobody wants to answer.', 'The walls will speak, briefly, and the walls will want a confession.'],
    lab: ['News will come through a speaker, and it will not be good news for you.', 'Science will have something to say about you, out loud, in front of everyone.'],
    door: ['A door will open on someone who should not be there, and close again.', 'A visitor, briefly. They will see you. You will see them. Nobody will mention it.'],
    dark: ['The lights will leave you for a while. Use the dark well.', 'Darkness will come at an inconvenient time. For someone. Make it for them.'],
    storm: ['Rain. Thunder. A long night. The weather is on your side.', 'The sky will be loud. Let it cover for you.']
  };
  CR.prophecy = function (a) {
    var R = rng('prophecy' + a.id), k = pick(R, Object.keys(PROPH));
    return { kind: k, text: pick(R, PROPH[k]), for: (a.n || 1) + 1, from: a.id };
  };
  /* written at the end of the night, read when the next one starts (events.js), and checked by the paper after that */
  CR.saveProphecy = function (a) { try { localStorage.setItem(PROPHECY, JSON.stringify(CR.prophecy(a))); } catch (e) {} };
  CR.stars = function (F) {
    var R = rng(F.seed + 'stars'), lines = shuffle(R, STARS), out = SIGNS.map(function (s, i) { return { sign: s, t: lines[i % lines.length] }; });
    /* tonight's prophecy is for the next night; last edition's was for this one, and the record says if it happened */
    var p = CR.prophecy(F.a), pv = F.iv.prophecy;
    return { signs: out, you: p.text, kind: p.kind, gloat: pv && pv.came && F.prev ? 'Last time, I told the gentleman in Interview 2: "' + CR.prophecy(F.prev).text + '" I am told it happened. I am never told anything I don\'t already know.' : '' };
  };

  /* ---------------- the weather, which was the night's, and the season's */
  CR.weather = function (F) {
    var R = rng(F.seed + 'wx'), d = new Date(F.date + 864e5), m = d.getMonth(), hi, sky;
    if (m === 11 || m <= 1) { hi = 24 + Math.floor(R() * 14); sky = pick(R, ['Snow, then more snow', 'Gray and bitter', 'Flurries', 'Cold. Colder in the basements']); }
    else if (m <= 4) { hi = 46 + Math.floor(R() * 18); sky = pick(R, ['Rain', 'Drizzle, all day, out of spite', 'Overcast']); }
    else if (m <= 7) { hi = 82 + Math.floor(R() * 12); sky = pick(R, ['Hot. The basements smell', 'Humid', 'Thunderstorms by evening']); }
    else { hi = 52 + Math.floor(R() * 16); sky = pick(R, ['Windy', 'Leaves, everywhere', 'Clear and cold']); }
    var today = F.iv.storm ? 'Thunderstorms. Power out at Precinct 9 (again)' : F.iv.power ? sky + '. Power out at Precinct 9 overnight' : sky;
    var days = [1, 2, 3].map(function (i) { var x = new Date(d.getTime() + i * 864e5); return { day: x.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(), hi: hi + Math.floor(R() * 9) - 4, t: pick(R, ['Cloudy', 'Cold', 'Clear', 'Wind', 'Gray', m === 11 || m <= 1 ? 'Snow' : 'Rain']) }; });
    return { today: today, hi: hi, lo: hi - 9 - Math.floor(R() * 6), inside: F.fridge ? 'Inside Interview 2: 37°F (the detective)' : 'Inside Interview 2: ' + (66 + Math.floor(R() * 8)) + '°F, and humid', days: days };
  };

  /* ---------------- the police blotter: your record, the way the precinct writes it down, and the rest of the city */
  CR.blotter = function (F) {
    var R = rng(F.seed + 'blot'), out = [];
    F.history.slice(-5).forEach(function (a) {
      var k = kindOf(a), s = a.sentence, t = new Date(a.date || F.date);
      var heard = (a.loudest || []).slice(0, 2).map(function (x) { return x.replace(/^the /, 'a '); }).join(' and ') || 'noise';
      var out1 = k === 'escape' ? 'Interview ended by "a gas leak." Suspect at large.' : k === 'keys' ? 'Suspect left Precinct 9 mid-interview. At large.' : k === 'unfit' ? 'Transferred to Marlow State Hospital.' : k === 'walk' ? 'Released without charges.' : s ? 'Charged. Sentenced to ' + s.text + '.' : 'Charged.';
      out.push({ when: t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }).toUpperCase() + ', ' + t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }), where: 'MARLOW AND FIFTH', t: 'Man arrested after neighbors report ' + heard + '. ' + out1 + ' Case ' + a.id + '.', you: true });
    });
    var city = ['PALACE CLUB. A mini fridge on a milk crate was observed running a cup game. Officers lost $60 investigating. No arrest.', 'MARLOW AND FOURTH. Noise complaint: a man practicing the bagpipes. No arrest. No sympathy.', '4TH STREET. A refrigerator in a trench coat was reported rolling north at 2:10 a.m. Officers declined to pursue.', 'KESSLER PARK. Man reports his tarps stolen. Officers note the tarps were "very clean."', 'CITY HALL. Gas line motion tabled. No arrest.', 'LENNY\'S FRIDGES. Report of a fridge "making eye contact." Unfounded.', 'DOCKSIDE. Man found asleep in a chest freezer. Says he was "just trying it out." Released.'];
    if (F.hat) city.push('FIFTH STREET. A cowboy hat found in the gutter. Claimed by no one. Held in evidence. Worn, briefly, by the desk sergeant.');
    shuffle(R, city).slice(0, 3).forEach(function (c) { var i = c.indexOf('. '); out.push({ when: '', where: c.slice(0, i), t: c.slice(i + 2) }); });
    return out;
  };

  /* ---------------- the box: days since Precinct 9 lost a suspect, and the record */
  CR.daysSince = function (F) {
    var day = 864e5, pd = F.date + day, losses = F.history.filter(lost).map(function (a) { return a.date || 0; });
    if (!losses.length) return { n: null, rec: null, txt: 'Precinct 9 has never lost this suspect. Yet.' };
    var last = losses[losses.length - 1], n = Math.max(0, Math.floor((pd - day - last) / day)), recd = 0;
    for (var i = 1; i < losses.length; i++) recd = Math.max(recd, Math.floor((losses[i] - losses[i - 1]) / day));
    return { n: lost(F.a) ? 0 : n, rec: Math.max(recd, n), count: losses.length };
  };
  /* the last few front pages, as they ran */
  CR.previously = function (F) {
    var R = REC(), out = [];
    F.history.slice(0, -1).slice(-3).reverse().forEach(function (a) {
      try { var k = kindOf(a), h = R.headline(a, F.r, k, { sentence: a.sentence || null, heads: (a.detectives || []).length || 1, aiHead: a.press && a.press.aiHead }), pf = CR.facts(a, F.r, k, {}), tb = pf.edition === 'tabloid' ? CR.tabloidHead(pf) : null; out.push({ id: a.id, head: tb ? tb + ' (THE ICEBOX)' : h.head, date: new Date((a.date || 0) + 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }); } catch (e) {}
    });
    return out;
  };
  /* the sidebar items that only exist because of something before */
  CR.extraBriefs = function (F) {
    var out = [], pv = prevErr(F);
    if (pv) out.push({ k: 'brief', h: 'CORRECTION', t: 'Our last edition said "' + pv.to + '." It was ' + pv.from + '. The intern has been spoken to. The intern would like it known that he "was close."' });
    var pp = F.iv.prophecy;
    if (pp && pp.came && F.prev) out.push({ k: 'brief', h: 'SHE CALLED IT', t: 'Madame Starling\'s last column told the man in Interview 2 what was coming. It came. She would like a raise. See her stars, B2.' });
    if (F.nick && F.prevNick && F.nick.name !== F.prevNick.name && F.prevNick.name !== 'NEW GUY') out.push({ k: 'brief', h: 'NEW NAME', t: 'Officers at Precinct 9 have stopped calling the Marlow and Fifth suspect "' + title(F.prevNick.name) + '." It is "' + title(F.nick.name) + '" now. Nobody voted.' });
    return out;
  };

  /* ============================================================
     FACES: the little photos next to the street interviews. drawn, not taken: the Crisper's photographer quit
  ============================================================ */
  CR.face = function (f) {
    f = f || {}; var R = rng('face' + (f.seed || 'x')), w = 64, h = 74, o = [];
    o.push('<svg class="cr-face" viewBox="0 0 64 74" aria-hidden="true"><rect width="64" height="74" fill="#d9d2bf"/>');
    for (var i = -74; i < 64; i += 5) o.push('<path d="M' + i + ' 74 L' + (i + 74) + ' 0" stroke="#bdb5a1" stroke-width="1"/>');
    if (f.dog) {
      var ear = pick(R, ['flop', 'point']), tone = pick(R, ['#8a7a66', '#5e5243', '#b4a58c', '#3e3830']);
      o.push('<ellipse cx="32" cy="64" rx="24" ry="14" fill="#6b6255"/>');
      if (ear === 'flop') o.push('<ellipse cx="15" cy="34" rx="7" ry="15" fill="' + tone + '" transform="rotate(14 15 34)"/><ellipse cx="49" cy="34" rx="7" ry="15" fill="' + tone + '" transform="rotate(-14 49 34)"/>');
      else o.push('<path d="M14 30 L18 8 L28 24 Z M50 30 L46 8 L36 24 Z" fill="' + tone + '"/>');
      o.push('<ellipse cx="32" cy="36" rx="16" ry="17" fill="' + tone + '"/><ellipse cx="32" cy="46" rx="9" ry="7" fill="#d8cfbc"/><ellipse cx="32" cy="42" rx="4" ry="3" fill="#1c1a17"/><circle cx="25" cy="31" r="2.2" fill="#1c1a17"/><circle cx="39" cy="31" r="2.2" fill="#1c1a17"/>');
      if (chance(R, 0.4)) o.push('<path d="M30 49 Q32 56 34 49" fill="#a34a4a"/>');
    } else if (f.fridge) {
      o.push('<rect x="17" y="8" width="30" height="62" rx="3" fill="#ecebe4" stroke="#2a2a2a"/><line x1="17" y1="30" x2="47" y2="30" stroke="#2a2a2a"/><rect x="41" y="13" width="2" height="12" fill="#777"/><rect x="41" y="35" width="2" height="18" fill="#777"/><circle cx="23" cy="13" r="1.2" fill="#3a9a5a"/>');
    } else {
      var skin = pick(R, ['#c9b8a0', '#b39c80', '#9a8064', '#7c624a', '#5c4636', '#d8c8b2']), hair = pick(R, ['#2a241e', '#4a3a2a', '#6a5a4a', '#8e8a84', '#b9b2a6', '#1a1714']);
      var age = f.age || 40, kid = age < 14, hs = kid ? 0.82 : 1, cy = kid ? 40 : 36, style = pick(R, f.female ? ['long', 'bob', 'bun', 'curly', 'short'] : ['short', 'bald', 'side', 'curly', 'buzz', 'cap0']);
      o.push('<path d="M10 74 Q12 58 32 56 Q52 58 54 74 Z" fill="' + pick(R, ['#4a4a52', '#5a4a3a', '#2e3440', '#6a5a5a', '#3a4a3a']) + '"/>');
      if (style === 'long' || style === 'curly') o.push('<ellipse cx="32" cy="' + (cy + 4) + '" rx="' + (18 * hs) + '" ry="' + (22 * hs) + '" fill="' + hair + '"/>');
      o.push('<rect x="27" y="' + (cy + 14) + '" width="10" height="8" fill="' + skin + '"/><ellipse cx="32" cy="' + cy + '" rx="' + (13 * hs) + '" ry="' + (16 * hs) + '" fill="' + skin + '"/>');
      var top = cy - 16 * hs;
      if (style === 'short' || style === 'side' || style === 'bob' || style === 'buzz') o.push('<path d="M' + (32 - 13 * hs) + ' ' + (cy - 2) + ' Q' + (32 - 14 * hs) + ' ' + (top - 4) + ' 32 ' + (top - 2) + ' Q' + (32 + 14 * hs) + ' ' + (top - 4) + ' ' + (32 + 13 * hs) + ' ' + (cy - 2) + (style === 'side' ? ' L' + (32 - 4) + ' ' + (top + 5) + ' Z' : ' Q32 ' + (top + 4) + ' ' + (32 - 13 * hs) + ' ' + (cy - 2) + ' Z') + '" fill="' + hair + '" opacity="' + (style === 'buzz' ? 0.55 : 1) + '"/>');
      if (style === 'bob') o.push('<rect x="' + (32 - 14 * hs) + '" y="' + (cy - 4) + '" width="5" height="16" fill="' + hair + '"/><rect x="' + (32 + 14 * hs - 5) + '" y="' + (cy - 4) + '" width="5" height="16" fill="' + hair + '"/>');
      if (style === 'bun') o.push('<circle cx="32" cy="' + (top - 4) + '" r="6" fill="' + hair + '"/><path d="M' + (32 - 13 * hs) + ' ' + (cy - 3) + ' Q32 ' + (top - 3) + ' ' + (32 + 13 * hs) + ' ' + (cy - 3) + '" fill="' + hair + '"/>');
      if (style === 'curly') for (var c = 0; c < 7; c++) o.push('<circle cx="' + (32 - 12 + c * 4) + '" cy="' + (top + (c % 2) * 2) + '" r="4" fill="' + hair + '"/>');
      if (style === 'cap0' || f.cap) o.push('<path d="M' + (32 - 14) + ' ' + (top + 7) + ' Q32 ' + (top - 8) + ' ' + (32 + 14) + ' ' + (top + 7) + ' Z" fill="#1d2433"/><rect x="' + (32 - 15) + '" y="' + (top + 5) + '" width="30" height="4" fill="#141922"/>' + (f.cap ? '<rect x="29" y="' + (top) + '" width="6" height="4" fill="#c9a640"/>' : ''));
      var ey = cy - 1;
      o.push('<circle cx="' + (32 - 5 * hs) + '" cy="' + ey + '" r="1.4" fill="#1c1a17"/><circle cx="' + (32 + 5 * hs) + '" cy="' + ey + '" r="1.4" fill="#1c1a17"/>');
      o.push('<path d="M' + (32 - 8 * hs) + ' ' + (ey - 4) + ' l5 ' + (R() * 1.6 - 0.8).toFixed(1) + ' M' + (32 + 3 * hs) + ' ' + (ey - 4) + ' l5 ' + (R() * 1.6 - 0.8).toFixed(1) + '" stroke="' + hair + '" stroke-width="1.3"/>');
      if (chance(R, 0.28)) o.push('<circle cx="' + (32 - 5 * hs) + '" cy="' + ey + '" r="3.6" fill="none" stroke="#2a2622" stroke-width="1"/><circle cx="' + (32 + 5 * hs) + '" cy="' + ey + '" r="3.6" fill="none" stroke="#2a2622" stroke-width="1"/><line x1="' + (32 - 1.4) + '" y1="' + ey + '" x2="' + (32 + 1.4) + '" y2="' + ey + '" stroke="#2a2622"/>');
      if (!f.female && !kid && chance(R, 0.3)) o.push('<path d="M' + (32 - 5) + ' ' + (cy + 7) + ' Q32 ' + (cy + 5) + ' ' + (32 + 5) + ' ' + (cy + 7) + '" stroke="' + hair + '" stroke-width="2.2" fill="none"/>');
      var mo = pick(R, ['M28 ' + (cy + 9) + ' Q32 ' + (cy + 11) + ' 36 ' + (cy + 9), 'M28 ' + (cy + 10) + ' L36 ' + (cy + 10), 'M28 ' + (cy + 11) + ' Q32 ' + (cy + 8) + ' 36 ' + (cy + 11)]);
      o.push('<path d="' + mo + '" stroke="#3a2a22" stroke-width="1.3" fill="none"/>');
      if (age > 60) o.push('<path d="M' + (32 - 9) + ' ' + (cy + 4) + ' l3 2 M' + (32 + 9) + ' ' + (cy + 4) + ' l-3 2" stroke="#7a6a5a" stroke-width="0.8"/>');
      if (f.anon) o.push('<rect x="14" y="' + (ey - 5) + '" width="36" height="9" fill="#141210"/>');
    }
    o.push('</svg>');
    return o.join('');
  };

  /* ============================================================
     THE EDITION: everything at once, for one arrest. the AI's story (when it wrote one) beats the engine's
  ============================================================ */
  var TAB = {
    fridge: ['COLD CASE! FRIDGE COP GRILLS SUSPECT', 'CHILL OUT!', 'THE FRIDGE KNOWS', 'ICE COLD!'],
    psychic: ['PSYCHIC: "HE\'S INNOCENT." COPS: "WHAT"', 'SPOOKED!', 'SHE SAW IT COMING. NOBODY ELSE DID'],
    flip: ['SHRINK TAKES COP, LEAVES CROOK', 'DOC\'S ORDERS!', 'THE DOCTOR WILL SEE YOU NOW (NOT YOU)'],
    unfit: ['BARKING MAD!', 'WOOF!', 'NUTHOUSE, NOT JAILHOUSE'],
    faking: ['NICE TRY, FIDO', 'FAKE BARK!', 'SHRINK: "HE\'S FAKING"'],
    storm: ['COP COUPLE\'S CUSTODY SPAT BLOWS CASE', 'PARTNERS IN GRIME', 'BAD BREAKUP, WORSE INTERVIEW'],
    pulled: ['CAPTAIN: "BOTH OF YOU, OUT!"', 'COP FIGHT!', 'FORTY BUCKS AND A FREE MAN'],
    any: ['TERROR ON FIFTH!', 'COPS BAFFLED!', 'HORROR IN THE BASEMENT!', 'YOU WON\'T BELIEVE WHAT HAPPENED IN INTERVIEW 2']
  };
  CR.tabloidHead = function (F) {
    var R = rng(F.seed + 'tab'), hs = F.iv.hist || {}, k = F.fridge ? 'fridge' : F.why === 'psychic' ? 'psychic' : F.why === 'flip' ? 'flip' : F.kind === 'unfit' ? 'unfit' : F.iv.psych && F.iv.psych.verdict === 'faking' ? 'faking' : hs.done === 'storm' ? 'storm' : hs.done === 'pulled' ? 'pulled' : null;
    return pick(R, TAB[k || 'any']);
  };
  CR.edition = function (a, r, kind, o) {
    o = o || {};
    var F = CR.facts(a, r, kind, o), st = a.story && a.story.paras && a.story.paras.length ? aiStory(F, a.story) : CR.story(F);
    var street = CR.street(F);
    if (a.story && a.story.street && a.story.street.length) street.people.forEach(function (p, i) { var t = a.story.street[i]; if (t && typeof t === 'string' && t.length > 2) p.said = clean(t); });
    if (!st.pull) { var q = quoteOf(F, rng(F.seed + 'pull')); st.pull = q ? q.text : ''; }
    return { F: F, story: st, street: street, letters: CR.letters(F), oped: CR.oped(F), careers: CR.careers(F), obits: CR.obits(F), getwell: CR.getwell(F), memoriam: CR.memoriam(F), classifieds: CR.classifieds(F), stars: CR.stars(F), weather: CR.weather(F), blotter: CR.blotter(F), days: CR.daysSince(F), previously: CR.previously(F), briefs: CR.extraBriefs(F), tab: F.edition === 'tabloid' ? CR.tabloidHead(F) : null, sunday: new Date(F.date + 864e5).getDay() === 0 };
  };

  /* ---------------- the inside pages, as HTML. A1 is press.js's: it has the masthead and the photo */
  function hd(E, pg, label) { return '<header class="cr-hd"><span>' + (E.F.edition === 'tabloid' ? 'THE ICEBOX' : 'THE MARLOW CRISPER') + '</span><b>' + esc(label) + '</b><span>' + pg + '</span></header>'; }
  function para(p) { return '<p>' + esc(p).replace('{DL}', '<b class="dl">MARLOW</b> ') + '</p>'; }
  CR.pages = function (E, o) {
    o = o || {}; var F = E.F, P = [], s = E.story, cut = Math.min(3, s.paras.length - 1);
    /* A2: the story, continued; the box; the camera; the street */
    var rest = s.paras.slice(cut), d = E.days;
    var box = '<div class="cr-days"><small>DAYS SINCE PRECINCT 9 LOST A SUSPECT</small><b>' + (d.n == null ? '&ndash;' : d.n) + '</b>' + (d.n == null ? '<span>' + esc(d.txt) + '</span>' : '<span>' + (d.n === 0 ? 'Reset this morning.' : 'Record: ' + d.rec + ' day' + (d.rec === 1 ? '' : 's') + '.') + (d.count > 1 ? ' Lost ' + REC().times(d.count) + ' so far.' : '') + '</span>') + '</div>';
    var cam = o.cam ? '<figure class="cr-cam"><img class="cr-ht" alt="" src="' + o.cam + '"><span class="ts">INTERVIEW 2 &middot; CAM 1</span><figcaption>Surveillance still, Interview Room 2, obtained by the Crisper. The department "would like to know how."</figcaption></figure>' : '';
    var prev = E.previously.length ? '<div class="cr-prev"><h5>PREVIOUSLY IN THE CRISPER</h5>' + E.previously.map(function (x) { return '<p><i>' + esc(x.date) + '</i> ' + esc(x.head) + '</p>'; }).join('') + '</div>' : '';
    var ppl = E.street.people.map(function (p) { return '<div class="cr-p ' + p.kind + '">' + CR.face(p.face) + '<div><b>' + esc(p.name) + '</b><small>' + esc(p.desc) + '</small><p>' + esc(p.said) + '</p></div></div>'; }).join('');
    P.push({ id: 'A2', label: 'NEWS', html: '<article class="np np-pg cr-a2" data-pg="A2" aria-label="page A2">' + hd(E, 'A2', 'NEWS') +
      '<div class="cr-cols"><section class="cr-cont"><h3>THE NIGHT AT PRECINCT 9 <small>(continued from A1)</small></h3><p class="cr-by">By ' + esc(s.by.name) + ', ' + esc(s.by.desk) + '</p>' + rest.map(para).join('') + (s.pull ? '<blockquote class="cr-pull">&ldquo;' + esc(s.pull) + '&rdquo;</blockquote>' : '') + '</section>' +
      '<aside class="cr-side">' + box + cam + prev + '</aside></div>' +
      '<section class="cr-street"><h3>WORD ON THE STREET</h3><p class="cr-q">The question: ' + esc(E.street.q) + '</p><div class="cr-ppl">' + ppl + '</div><p class="cr-note">Interviews by ' + esc(STAFF.tyler.name) + '. The dog was not paid.</p></section></article>' });
    /* A3: the opinion page */
    var op = E.oped, lets = E.letters.map(function (l) { return '<div class="cr-let"><p>To the editor:</p><p>' + esc(l.t) + '</p><i>' + esc(l.sig) + '</i></div>'; }).join('');
    var toon = CR.cartoon(F), tn = '<figure class="cr-tn">' + toon.svg + '<figcaption>' + esc(toon.caption) + '</figcaption></figure>';
    var car = E.careers.length ? '<div class="cr-car"><h4>PRECINCT 9 PERSONNEL NOTES</h4>' + E.careers.map(function (c) { return '<p><b>' + esc(c.name) + '.</b> ' + esc(c.line) + '</p>'; }).join('') + '</div>' : '';
    P.push({ id: 'A3', label: 'OPINION', html: '<article class="np np-pg cr-a3" data-pg="A3" aria-label="page A3">' + hd(E, 'A3', 'OPINION') +
      '<div class="cr-cols"><section class="cr-oped ' + op.kind + '"><h4>' + (op.kind === 'captain' ? 'GUEST COLUMN' : 'OUR VIEW') + '</h4><h3>' + esc(op.title) + '</h3><p class="cr-by">By ' + esc(op.by) + ', ' + esc(op.role) + '</p>' + op.paras.map(para).join('') + tn + '</section>' +
      '<aside class="cr-side"><h4>LETTERS</h4>' + lets + car + '</aside></div></article>' });
    /* B1: obituaries */
    var ob = E.obits.length ? E.obits.map(function (x) { return '<div class="cr-ob' + (x.cop ? ' cop' : '') + '"><h5>' + esc(x.name) + (x.cop ? ' <i>&#9733;</i>' : '') + '</h5><small>' + esc(x.years) + '</small><p>' + esc(x.text) + '</p><p class="svc">' + esc(x.svc) + '</p></div>'; }).join('') : '<div class="cr-ob none"><h5>NO OBITUARIES TODAY</h5><p>Nobody died at Marlow and Fifth this time. The Crisper is as surprised as you are.</p><p class="svc">The ficus in the lobby at Precinct 9 is not expected to make it through the week. The family asks for water.</p></div>';
    var gw = E.getwell.length ? '<div class="cr-gw"><h4>GET WELL SOON</h4>' + E.getwell.map(function (g) { return '<p><b>' + esc(g.name) + '</b> ' + esc(g.t) + '</p>'; }).join('') + '</div>' : '';
    var mem = E.memoriam.length ? '<div class="cr-mem"><h4>IN MEMORIAM</h4><p class="sub">Earlier at Marlow and Fifth. Still missed.</p>' + E.memoriam.map(function (m) { return '<p><b>' + esc(m.name) + '</b> <i>' + esc(m.when) + '</i></p>'; }).join('') + '</div>' : '';
    P.push({ id: 'B1', label: 'OBITUARIES', html: '<article class="np np-pg cr-b1" data-pg="B1" aria-label="page B1">' + hd(E, 'B1', 'OBITUARIES') + '<div class="cr-obs">' + ob + '</div>' + (gw || mem ? '<div class="cr-cols b1">' + (gw || '<div></div>') + (mem || '<div></div>') + '</div>' : '') + '</article>' });
    /* B2: the back of the paper */
    var cl = E.classifieds.map(function (c) { return '<div class="cr-cl' + (c.box ? ' ' + c.box : '') + '"><small>' + esc(c.c) + '</small><b>' + esc(c.h) + '</b><p>' + esc(c.t) + '</p></div>'; }).join('');
    var stars = '<div class="cr-stars"><h4>MADAME STARLING\'S STARS</h4>' + (E.stars.gloat ? '<p class="gl">' + esc(E.stars.gloat) + '</p>' : '') + E.stars.signs.map(function (x) { return '<p><b>' + x.sign + '.</b> ' + esc(x.t) + '</p>'; }).join('') + '<p class="you"><b>AND FOR THE GENTLEMAN IN INTERVIEW 2.</b> ' + esc(E.stars.you) + '</p></div>';
    var w = E.weather, wx = '<div class="cr-wx"><h4>MARLOW WEATHER</h4><p class="t"><b>' + w.hi + '&deg;</b> ' + esc(w.today) + '. Low ' + w.lo + '&deg;.</p><div class="d">' + w.days.map(function (x) { return '<span><b>' + x.day + '</b>' + x.hi + '&deg; ' + esc(x.t) + '</span>'; }).join('') + '</div><p class="in">' + esc(w.inside) + '</p></div>';
    var bl = '<div class="cr-blot"><h4>POLICE BLOTTER</h4>' + E.blotter.map(function (b) { return '<p' + (b.you ? ' class="you"' : '') + '>' + (b.when ? '<i>' + esc(b.when) + '</i> ' : '') + '<b>' + esc(b.where) + '.</b> ' + esc(b.t) + '</p>'; }).join('') + '</div>';
    P.push({ id: 'B2', label: 'CLASSIFIEDS', html: '<article class="np np-pg cr-b2" data-pg="B2" aria-label="page B2">' + hd(E, 'B2', 'CLASSIFIEDS') + '<div class="cr-cols b2"><section><h4>CLASSIFIEDS</h4><div class="cr-cls">' + cl + '</div>' + bl + '</section><aside class="cr-side">' + stars + wx + '</aside></div></article>' });
    return P;
  };

  /* ============================================================
     THE REAL REPORTER: when the worker is set up, the AI writes the story (and the street's answers) in the
     reporter's voice, from the facts and the transcript. one request a night, started when the night ends
  ============================================================ */
  var VOICE = { walt: 'dry and short, world-weary, plain facts, ends on a flat one-line kicker', mar: 'measured and formal, long careful sentences, courtroom detail', dee: 'a breathless tabloid voice in normal sentence case, with only three or four single words in CAPITALS in the whole story, a few exclamation points, and "sources say"', tyler: 'an eager intern, a little too casual, one short parenthetical aside about himself' };
  CR.aiOn = function () { var c = window.TR_AI; return !!(c && String(c.url || '').trim()); };
  CR.aiBody = function (E) {
    var F = E.F, by = CR.reporter(F), ms = moments(F, rng(F.seed + 'mom')).slice(0, 6).map(function (m) { return fill(m.s, slots(F)).replace(/(^|\. )He /g, '$1The suspect ').replace(/(^|\. )His /g, '$1The suspect\'s '); });
    var h = null; try { h = REC().headline(F.a, F.r, F.kind, { sentence: F.sentence, heads: F.dets.length || 1, aiHead: F.aiHead }); } catch (e) {}
    var tr = (F.iv.transcript || []).filter(function (l) { return !l.off && !l.secret && !l.lost && (l.kind === 'det' || l.kind === 'you') && l.text; }).slice(-14).map(function (l) { return (l.kind === 'you' ? 'THE SUSPECT' : l.tag) + ': ' + String(l.text).slice(0, 220); });
    var facts = { outcome: F.kind, reason: F.why || '', headline: h ? h.head : '', precinct: 'Precinct 9', room: 'Interview Room 2', captain: 'Capt. Frank Halloran (over the intercom, never in the room)', where: 'a basement at Marlow and Fifth, Marlow', whoCalledIt: 'a neighbor', whatTheNeighborsHeard: F.heard, victims: F.victimsTxt, victimNames: F.names.slice(0, 6), weapon: F.sig ? F.toolThe : 'his hands', allWithChainsaw: F.allSaw, policeKilled: F.cops.map(function (c) { return c.name; }), arrested: HOW[F.arrest] || 'taken into custody', detectives: F.dets, whatHappenedInTheRoom: ms, sentence: F.sentence ? F.sentence.text + (/parole/.test(F.sentence.text) ? '' : F.sentence.parole === 'never' ? ', no parole' : ', parole in ' + F.sentence.parole) : '', nickname: F.nickT, arrestNumber: F.n, transcript: tr };
    var people = E.street.people.map(function (p, i) { return (i + 1) + '. ' + p.name + ' (' + p.desc + ')' + (p.kind === 'dog' ? ' [a dog]' : p.kind === 'special' && p.face && p.face.fridge ? ' [a refrigerator]' : ''); });
    var scene = ['TONIGHT\'S SCENE: the newsroom of the Marlow Crisper, a city newspaper, the morning after the case below. The character you voice is the reporter ' + by.name + ' (' + by.desk + '), who ' + by.blurb + '. Voice: ' + VOICE[by.id] + '.',
      'Write the lead story for tomorrow\'s front page from the FACTS only. You may add color that changes nothing (the weather, the precinct\'s coffee, how people looked), but never add facts about the case: no new people, relatives, partners, lawyers, records, evidence, footage, companies, places, times or numbers, and nothing that contradicts the FACTS. Any quote must be copied from the transcript (you may shorten it). The headline is already written; do not repeat it. 4 or 5 paragraphs, 30 to 70 words each. Dark comedy is welcome; gore is not described.',
      'Then write what each person on the STREET list said when the paper asked them: "' + E.street.q + '". One to three sentences each, in that person\'s own voice, specific to who they are and to the facts. Each answer is only the words they said: no name, no label, no quotation marks. A dog or a refrigerator does not talk: write what it did, in [brackets].',
      'Answer with JSON only: {"story": ["paragraph", "..."], "street": ["answer for person 1", "answer for person 2", "..."]}'].join('\n');
    return { messages: [{ role: 'system', content: scene }, { role: 'user', content: 'FACTS:\n' + JSON.stringify(facts) + '\n\nSTREET:\n' + people.join('\n') }], max_tokens: 1400, temperature: 0.85 };
  };
  CR.aiParse = function (text) {
    var s = String(text || ''), i = s.indexOf('{'), j = s.lastIndexOf('}'); if (i < 0) return null;
    var o = null; if (j > i) { try { o = JSON.parse(s.slice(i, j + 1)); } catch (e) { o = null; } }
    if (!o) o = salvage(s.slice(i));
    if (!o || !Array.isArray(o.story)) return null;
    var paras = o.story.filter(function (p) { return typeof p === 'string' && p.trim().length > 20; }).map(function (p) { return clean(p).slice(0, 900); }).slice(0, 8);
    if (paras.length < 3) return null;
    /* models like to repeat the label ("Lucille Booker (31, unemployed): \"...\"") and the quote marks: just the words */
    var street = Array.isArray(o.street) ? o.street.map(function (t) {
      if (typeof t !== 'string') return '';
      t = t.trim().replace(/^\d+[.)]\s*/, '').replace(/^[A-Z][^:()\[\]]{0,48}\([^)]{0,80}\)(\s*\[[^\]]{0,30}\])?\s*:\s*/, '').trim();
      var m = t.match(/^["\u201c](.*)["\u201d]$/); if (m) t = m[1];
      return clean(t).slice(0, 400);
    }).slice(0, 6) : [];
    return { paras: paras, street: street };
  };
  /* an answer cut off at the token limit: keep every paragraph (and street answer) that finished */
  function salvage(t) {
    var grab = function (key) { var m = t.match(new RegExp('"' + key + '"\\s*:\\s*\\[')); if (!m) return null; var rest = t.slice(m.index + m[0].length), out = [], re = /\s*"((?:[^"\\]|\\.)*)"\s*(,|\])/g, x;
      while ((x = re.exec(rest))) { try { out.push(JSON.parse('"' + x[1] + '"')); } catch (e) { break; } if (x[2] === ']') break; } return out; };
    var st = grab('story'); return st ? { story: st, street: grab('street') || [] } : null;
  }
  CR.salvage = salvage;
  var pending = {};
  /* ask once per arrest; when it answers, it's kept with the arrest, so the rap sheet's copy is the same story */
  CR.aiStart = function (id, kind, o, post) {
    if (pending[id]) return pending[id];
    var R = REC(), r = R.load(), a = R.find(r, id); if (!a || a.story || !CR.aiOn()) return Promise.resolve(a && a.story || null);
    var E = CR.edition(a, r, kind, o), body = CR.aiBody(E), by = CR.reporter(E.F).id;
    var send = post || function (b) {
      var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
      return fetch(String(window.TR_AI.url).trim(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b), signal: ctl ? ctl.signal : undefined, credentials: 'omit', mode: 'cors' }).then(function (res) { clearTimeout(to); return res.json(); }).catch(function () { clearTimeout(to); return null; });
    };
    pending[id] = Promise.resolve(send(body)).then(function (j) {
      var got = j && j.ok && j.text ? CR.aiParse(j.text) : null; if (!got) return null;
      var r2 = R.load(), a2 = R.find(r2, id); if (!a2) return null;
      a2.story = { by: by, paras: got.paras, street: got.street, at: Date.now() }; R.save(r2);
      return a2.story;
    }).catch(function () { return null; });
    return pending[id];
  };
  CR.aiPending = function (id) { return pending[id] || null; };

})();
