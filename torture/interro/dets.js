/* ============================================================
   INTERROGATION ROOM 2: the detectives.
   each one is built from parts, the way a person is: a name and
   an age, the years on the job, where they came up, what's wrong
   at home, a role in the room (bad cop, good cop, burned-out, by
   the book, dirty, the one with the true-crime podcast), a
   temper, a voice and how much it swears, the tactics they reach
   for, a tell they don't know they have, and what they think of
   you before you've said a word. all of it goes to whoever is
   playing them.

   they're the same men as everybody else in this place: the same
   body and muscles and balance. what's different is the suit (or
   the rolled sleeves and the shoulder holster), the tie, the
   hair, the moustache, the glasses, what's in their hands, and
   what the scene tells them to do: lean on the table, slam it,
   pace, stare you down, read the file at you, sip their coffee,
   reach over and switch the tape off.

   the ones you meet are remembered. arrested again, you might get
   the same one, and he'll remember you.

   stage 4a: more for their hands. they slide things over to you
   and pull them back (keep-away with the coffee), come round the
   table to get right beside you (with their keys swinging off the
   belt, a foot from your hands), flip the tape when a side runs
   out, read you your rights off a card, and, when the temper
   redlines, try to flip the table. it's bolted down. the first
   time.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, M = Matter, B = M.Body, R = window.TR_ROOM, room = TR.room, T = TR.table, BR = G.brain, BODY = G.body;
  var clamp = G.clamp, rnd = G.rnd, S = G.S, pick = G.pick;
  var W = R.W, H = R.H, BACK = H - R.seam;
  var D = TR.dets = { list: [], byKey: {} };
  function pickN(a, n) { var c = a.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(Math.floor(Math.random() * c.length), 1)[0]); return o; }
  function chance(p) { return Math.random() < p; }

  /* ---------------- who they are */
  var FIRST_M = ['Frank', 'Ray', 'Lou', 'Walt', 'Gene', 'Marty', 'Dale', 'Hector', 'Victor', 'Sal', 'Benny', 'Curtis', 'Stan', 'Nolan', 'Earl', 'Roy', 'Dom', 'Elias', 'Gus', 'Teddy', 'Mitch', 'Abe', 'Leon', 'Cyrus', 'Wade', 'Ike', 'Boyd', 'Desmond'];
  var FIRST_F = ['Donna', 'Rita', 'Joan', 'Vera', 'Linda', 'Marisol', 'Carla', 'Ruth', 'Angela', 'Dee', 'Imelda', 'Theresa', 'Nadine', 'Gloria', 'Pam', 'Yvonne', 'Lorraine'];
  var LAST = ['Kowalczyk', 'Brannigan', 'Delacroix', 'Mancuso', 'Pruett', 'Okonkwo', 'Szymanski', 'Halvorsen', 'Fontaine', 'Barrera', 'Dunphy', 'Kessler', 'Marchetti', 'Tolliver', 'Oduya', 'Grabowski', 'Lindgren', 'Castellanos', 'Raskin', 'Whitcomb', 'Boudreaux', 'Novacek', 'Gallo', 'Ferreira', 'Huxley', 'Albright', 'Mbeki', 'Ostrowski', 'Quintero', 'Vukovich', 'Yablonski', 'McGarrity', 'Sorensen', 'Petrosyan'];
  var SKINS = [[24, 34, 72], [26, 38, 64], [22, 40, 56], [20, 36, 46], [18, 32, 36], [25, 30, 68], [28, 42, 60], [22, 30, 30], [26, 26, 74]];
  /* the roles: what they're for in the room. "want" is what a real detective in that seat is after */
  var ROLES = {
    bad: { label: 'bad cop', desc: 'the one who leans on people: loud, physical, impatient, threatening, quick to slam the table and get in the suspect\'s face', want: 'a confession, tonight, scared out of him if it has to be', swear: [2, 3], temper: [7, 10], moods: ['annoyed', 'angry'], acts: ['slam', 'lean', 'pace', 'point', 'stare'] },
    good: { label: 'good cop', desc: 'soft voice, offers coffee, acts like the suspect\'s only friend in the building, says they want to help, never raises their voice (until it suddenly matters)', want: 'for him to trust them enough to tell what happened, in his own words, on tape', swear: [0, 1], temper: [1, 4], moods: ['sympathetic', 'calm'], acts: ['give_coffee', 'coffee', 'file', 'stare'] },
    burned: { label: 'burned-out', desc: 'twenty years too many: tired, dry, darkly funny, has seen worse than this one, nothing surprises them, wants to go home', want: 'to close this the easy way and go home: a confession, a name, anything they can type up', swear: [1, 2], temper: [3, 6], moods: ['tired', 'bored'], acts: ['coffee', 'file', 'stare', 'pace'] },
    book: { label: 'by-the-book', desc: 'procedure and precise wording: reads him his rights, makes sure the tape is running, cold, methodical, never bluffs on the record', want: 'an airtight case that holds up in court: facts, times, a statement that matches the evidence', swear: [0, 0], temper: [2, 5], moods: ['calm', 'annoyed'], acts: ['file', 'stare', 'point'] },
    dirty: { label: 'dirty', desc: 'on the take: more interested in what is in it for them than in justice; offers "arrangements" off the record; dangerous when the recorder is off', want: 'something they can use: money, a name they can sell, a favour, or a quick confession that keeps people away from the things they are into', swear: [1, 3], temper: [4, 8], moods: ['smug', 'calm'], acts: ['recorder_off', 'lean', 'stare', 'coffee'] },
    truecrime: { label: 'true-crime obsessive', desc: 'runs a true-crime podcast nobody listens to; fascinated by the suspect, wants every detail, the method, the why; a little too excited, keeps saying this would make a great episode', want: 'the whole story, every detail, the why of it; and a confession, ideally a quotable one', swear: [0, 2], temper: [2, 6], moods: ['amused', 'calm'], acts: ['file', 'lean', 'point', 'pace'] },
    /* stage 4b: the ones who don't come every night */
    rookie: { label: 'rookie (first day as a detective)', desc: 'day one: reads every question off a stack of index cards, believes most of what he is told until his partner corrects him, tries to sound tough and it does not land, apologises by reflex', want: 'to not screw up his first interview in front of his partner; a confession would make his whole year', swear: [0, 1], temper: [2, 5], moods: ['nervous', 'calm'], acts: ['cards', 'file', 'stare', 'point'] },
    psychic: { label: 'psychic consultant', desc: 'not a detective at all: a psychic the department hired by mistake (the form said PSYCHIATRIST); she has visions right there in the room, dramatic and vague, reads auras, talks to the room\'s "energy"; the captain swears she has never been wrong', want: 'to see the truth in a vision and be believed; if the suspect plays along with her visions, she comes to believe he is innocent and says so', swear: [0, 0], temper: [1, 3], moods: ['calm', 'amused'], acts: ['vision', 'stare'] },
    legend: { label: 'the legend (retired)', desc: 'retired, pulled back for this one case: the detective who arrested Ren. slow, quiet, unhurried, never raises his voice, stares; has seen everything twice; respects silence and nerve, despises begging, bluster and babble', want: 'to know, for himself, whether this is his guy. if the suspect shows real nerve, he can decide he is not, and walk him', swear: [1, 2], temper: [2, 5], moods: ['calm', 'tired'], acts: ['stare', 'file', 'coffee'] },
    fridge: { label: 'a refrigerator in a trench coat', desc: 'a refrigerator, in a trench coat and a fedora, with a detective\'s badge clipped to the coat. it hums. it never speaks: it slides notes across the table. nobody in the building has ever acknowledged that it is a refrigerator', want: 'nobody knows. it hums', swear: [0, 0], temper: [0, 1], moods: ['calm'], acts: ['note'] },
    /* stage 4c: only on a night a cop died, and only one of them is in the room for the reason he says */
    vigilante: { label: 'the quiet one', desc: 'quiet, polite, almost gentle; asks very little about the case; offers cigarettes; watches the suspect the whole time', want: 'to sit across the table from this man tonight', swear: [0, 1], temper: [2, 4], moods: ['calm', 'tired'], acts: ['stare', 'coffee', 'sit_back'] }
  };
  D.ROLES = ROLES;
  /* the six that work this room most nights (the rest are rare, and some of them are one of a kind) */
  D.BASIC = ['bad', 'good', 'burned', 'book', 'dirty', 'truecrime'];
  D.SPECIAL = { rookie: 1, psychic: 1, legend: 1, fridge: 1, vigilante: 1 };
  var ORIGIN = ['came up through narcotics', 'spent nine years in vice', 'transferred in from Port Kelvin PD after a car chase that ended in the river', 'was military police before this', 'is a third-generation cop (his father worked this same room)', 'taught high school chemistry before the academy', 'was a public defender before he switched sides', 'worked the Palace Club robbery and never closed it', 'did two years undercover at the Fridge Palace and still dreams about the slot machines', 'started in traffic and talks about it like it was a war', 'got here from the bomb squad and does not explain why', 'was a paramedic first, so the bodies do not bother him', 'came over from Internal Affairs and nobody has forgiven him'];
  var HOME = ['divorced twice', 'has a teenage daughter who stopped calling', 'quit smoking three days ago and is not handling it', 'is training for a half marathon and brings it up constantly', 'lives with his mother', 'just had a baby and has not slept in a month', 'owes money to people at the Palace Club', 'has a bad knee from a foot chase in 2009', 'collects vinyl and has opinions', 'is up for promotion and needs this one', 'is nineteen days from retirement and counting', 'is in couples therapy and uses the techniques on suspects', 'keeps a goldfish on his desk named Miranda', 'lost forty dollars to Three Cup Nicky last week and is still angry about it'];
  var CAREER = ['closed the Marlow Street strangler case', 'has the best confession rate in the precinct', 'was on desk duty last year for "an incident"', 'got shot once in 2011 and brings it up', 'testified in a corruption trial and nobody trusts him since', 'has a wall of commendations and no friends', 'lost a big case on a technicality and hates lawyers', 'got a confession out of a mime once (it took eleven hours)', 'once arrested Ren and let him go, and regrets it', 'is the only one in the building who has never lost money to Three Cup Nicky'];
  var VOICE = ['clipped and flat, short sentences', 'folksy, full of sayings from his grandmother', 'fast and sarcastic, talks over people', 'quiet and slow, every word a threat', 'formal and precise, almost polite', 'loud and theatrical, plays to the mirror', 'warm and fatherly, calls you "son" or "kid"', 'dry deadpan, never laughs at his own jokes', 'nervous energy, jumps between topics', 'gravelly, two packs a day for thirty years'];
  var TACTICS = ['minimization (it was an accident, anybody would have)', 'maximization (you are looking at life, the death penalty)', 'the false evidence ploy (we have your prints, a witness, video)', 'the friendly coffee and the soft voice', 'long silences until you fill them', 'pressure about your family', 'bluffing about a witness', 'telling you the other guy already talked', 'appeals to your conscience', 'intimidation, getting in your face', 'flattery (you are smarter than the others)', 'theme development (give you a story to agree to)', '"help me help you"', 'catching you in small lies and building on them', 'fake sympathy for whatever you were going through', 'acting bored, like the case is already closed'];
  var TELLS = [
    { t: 'taps his pen on the folder when he is bluffing', vis: 'pen' },
    { t: 'cleans his glasses when he is about to lie', vis: 'glasses' },
    { t: 'cracks his knuckles right before he loses his temper', vis: 'knuckles' },
    { t: 'says "look" before every bluff', vis: null },
    { t: 'rubs his wedding ring when he is unsure of himself', vis: 'ring' },
    { t: 'hums a little when he thinks he has got you', vis: 'hum' },
    { t: 'chews an unlit cigarette when he is nervous', vis: 'cig' },
    { t: 'checks his watch when he is bored or bluffing about time', vis: 'watch' },
    { t: 'touches his badge when he lies', vis: 'badge' }
  ];
  var TEMPER = ['ice cold', 'patient', 'patient', 'even', 'even', 'short', 'short', 'hot', 'volcanic', 'volcanic', 'volcanic'];
  var SWEAR = ['never swears', 'rarely swears (a "hell" or "damn" at most)', 'swears often', 'swears constantly, creatively'];

  /* ---------------- what they look like */
  var HAIRC = ['#1c140e', '#2a1d14', '#3b2a1c', '#59412b', '#7a5a3a', '#8e8a84', '#c7c3bb', '#a0522d', '#14100c'];
  var SHIRT = ['#dcdad2', '#d3d6d8', '#a9bccd', '#9fa7a0', '#cdbf9e', '#e2ddd0', '#b8b1a3'];
  var JACKET = ['#3a3f45', '#4b3e33', '#2b3340', '#5e584b', '#3b3b38', '#53473c', '#2f3a33'];
  var PANTS = ['#2a2c30', '#3a3530', '#24262b', '#3d3b36', '#2e302c'];
  var TIE = ['#6b1d1d', '#1f3359', '#2e4a2e', '#5a4a1a', '#3c1f4a', '#7a3a1a', '#2a2a2a', '#8a6a1a'];
  function lookFor(role, female, age) {
    var w = { hair: { col: pick(HAIRC), gray: clamp((age - 38) / 22, 0, 1) * rnd(0.5, 1), style: null }, facial: null, glasses: null };
    w.hair.style = female ? pick(['bun', 'pony', 'long', 'crop', 'bun']) : pick(['buzz', 'slick', 'crop', 'comb', 'bald', 'curly', 'flat', 'crop']);
    if (!female && age > 50 && chance(0.3)) w.hair.style = pick(['bald', 'comb']);
    if (!female) w.facial = chance(role === 'bad' ? 0.6 : 0.4) ? pick(['stache', 'stache', 'walrus', 'goatee', 'stubble', 'beard', 'stubble']) : null;
    if (role === 'burned' && !female) w.facial = w.facial || 'stubble';
    w.glasses = chance(role === 'book' || role === 'truecrime' ? 0.6 : age > 48 ? 0.35 : 0.15) ? pick(['wire', 'thick']) : null;
    w.shirt = pick(SHIRT); w.pants = pick(PANTS);
    var jacket = role === 'bad' ? chance(0.25) : role === 'book' ? true : role === 'dirty' ? chance(0.8) : role === 'truecrime' ? chance(0.3) : chance(0.6);
    w.jacket = jacket ? pick(JACKET) : null;
    w.rolled = !jacket && chance(role === 'bad' ? 0.85 : 0.5);
    w.holster = !jacket;
    w.tie = role === 'truecrime' && chance(0.5) ? null : { col: pick(TIE), pat: pick(['plain', 'plain', 'stripe', 'dots']), loose: role === 'book' ? 0 : role === 'burned' || role === 'bad' ? rnd(0.5, 1) : rnd(0, 0.6) };
    if (role === 'dirty') { w.tie = { col: pick(['#8a6a1a', '#7a1a4a', '#1a6a6a']), pat: 'dots', loose: 0.2 }; w.pinky = true; w.watch = 'gold'; }
    if (role === 'truecrime') { w.vest = chance(0.6) ? pick(['#6a5a3a', '#4a5a6a', '#6a3a3a']) : null; w.lanyard = chance(0.5); }
    w.suspenders = !jacket && chance(0.2);
    w.watch = w.watch || pick(['steel', 'steel', 'black', 'gold']);
    w.ring = chance(0.5);
    w.badge = jacket ? 'belt' : chance(0.4) ? 'neck' : 'belt';
    w.tattoo = role === 'bad' && w.rolled && chance(0.4) ? pick(['anchor', 'MOM', 'dagger']) : null;
    /* the rookie: a jacket a size too big, a clip-on tie, the badge on a chain round his neck (still shiny), a lanyard
       that says DAY ONE in somebody's handwriting */
    if (role === 'rookie') {
      w.hair.gray = 0; w.hair.style = female ? pick(['pony', 'bun', 'crop']) : pick(['crop', 'buzz', 'curly', 'flat', 'crop']);
      w.facial = !female && chance(0.3) ? 'pencil' : null; w.glasses = chance(0.25) ? 'thick' : null;
      w.jacket = pick(JACKET); w.big = true; w.rolled = false; w.holster = false; w.suspenders = false; w.vest = null;
      w.tie = { col: pick(TIE), pat: 'plain', loose: 0, clip: true }; w.badge = 'neck'; w.shiny = true; w.lanyard = 'DAY ONE'; w.watch = 'black'; w.ring = false;
    }
    /* the psychic: a shawl, hoops, a crystal on a chain, bangles that clink, a scarf over her hair, a CONSULTANT
       lanyard and no badge at all */
    if (role === 'psychic') {
      w.hair = { col: pick(['#59412b', '#7a5a3a', '#2a1d14', '#a0522d']), gray: 0.45, style: 'long' }; w.facial = null; w.glasses = null;
      w.jacket = null; w.rolled = false; w.holster = false; w.suspenders = false; w.vest = null; w.tie = null; w.tattoo = null;
      w.shirt = pick(['#7a3a6a', '#3a5a7a', '#8a5a2a', '#4a6a4a']); w.shawl = pick(['#5a2a5a', '#2a4a6a', '#8a4a1a', '#3a5a3a']);
      w.hoops = true; w.pendant = true; w.bangles = true; w.headscarf = pick(['#c94a2a', '#5a2a8a', '#2a7a7a']); w.badge = null; w.lanyard = 'CONSULTANT'; w.watch = null; w.ring = true;
    }
    /* the legend: white hair, a walrus moustache gone yellow at the edges, reading glasses down his nose, the beige
       trench coat he wore the night he brought Ren in, a fedora he won't take off indoors */
    if (role === 'legend') {
      w.hair = { col: '#d8d4cc', gray: 1, style: pick(['comb', 'slick']) }; w.facial = 'walrus'; w.glasses = null; w.readers = true;
      w.jacket = '#9a8a66'; w.trench = true; w.rolled = false; w.holster = false; w.suspenders = false; w.vest = null;
      w.tie = { col: '#5a1a1a', pat: 'stripe', loose: 0.35 }; w.fedora = '#4a4038'; w.badge = 'neck'; w.watch = 'gold'; w.ring = true;
    }
    if (role === 'fridge') { w.fridge = true; w.badge = 'coat'; w.tie = null; w.jacket = null; }
    return w;
  }

  /* ---------------- the stored ones, who might come back */
  var SKEY = 'ffs_torture_detectives';
  D.load = function () { try { var o = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (o && o.list) return o; } catch (e) {} return { v: 1, list: [] }; };
  D.save = function (o) { try { while (o.list.length > 14) o.list.shift(); localStorage.setItem(SKEY, JSON.stringify(o)); } catch (e) {} };

  /* make a detective: a profile (everything the scene is told) and a look */
  D.make = function (role, o) {
    o = o || {};
    var female = o.female != null ? o.female : chance(0.3), years = o.years || Math.round(rnd(4, 31)), age = o.age || Math.min(64, 22 + years + Math.round(rnd(0, 9)));
    var last; var taken = (o.avoid || []).map(function (p) { return p.last; }); var i = 0;
    do { last = pick(LAST); } while (taken.indexOf(last) >= 0 && i++ < 30);
    var R0 = ROLES[role];
    var p = {
      id: 'D' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36),
      first: pick(female ? FIRST_F : FIRST_M), last: last, female: female, age: age, years: years,
      rank: years > 20 && chance(0.4) ? 'Detective Sergeant' : 'Detective',
      role: role, temper: Math.round(rnd(R0.temper[0], R0.temper[1])),
      swear: Math.round(rnd(R0.swear[0], R0.swear[1])),
      voice: pick(VOICE), tactics: pickN(TACTICS, 3), tell: pick(TELLS),
      backstory: [ORIGIN, HOME, CAREER].map(function (list) { var used = [].concat.apply([], (o.avoid || []).map(function (q) { return q.backstory || []; })); var free = list.filter(function (x) { return used.indexOf(x) < 0; }); return pick(free.length ? free : list); }),
      look: null, skin: pick(SKINS).slice(), pitch: female ? rnd(168, 205) : rnd(90, 132), met: []
    };
    if (role === 'bad') p.voice = pick(['loud and theatrical, plays to the mirror', 'quiet and slow, every word a threat', 'clipped and flat, short sentences', 'gravelly, two packs a day for thirty years']);
    if (role === 'good') p.voice = pick(['warm and fatherly, calls you "son" or "kid"', 'folksy, full of sayings from his grandmother', 'formal and precise, almost polite']);
    if (role === 'burned') p.voice = pick(['dry deadpan, never laughs at his own jokes', 'gravelly, two packs a day for thirty years', 'clipped and flat, short sentences']);
    if (female) { p.voice = p.voice.replace(/\bhis\b/g, 'her').replace(/"son" or "kid"/, '"honey" or "kid"'); p.backstory = p.backstory.map(function (s) { return s.replace(/\bhis\b/g, 'her').replace(/\bhe\b/g, 'she').replace(/\bhim\b/g, 'her'); }); p.tell = { t: p.tell.t.replace(/\bhis\b/g, 'her').replace(/\bhimself\b/g, 'herself').replace(/\bhe\b/g, 'she'), vis: p.tell.vis }; }
    special(p, role, female);
    p.look = lookFor(role, p.female, p.age);
    if (p.tell.vis === 'glasses' && !p.look.glasses) p.look.glasses = 'wire';
    if (p.tell.vis === 'ring') p.look.ring = true;
    if (p.tell.vis === 'cig') p.look.cig = true;
    return p;
  };
  /* stage 4b: who the rare ones are. three of them are one of a kind (the same legend, the same psychic, the same
     refrigerator every time, kept with the rest of the ones you've met); the rookie is somebody new every time */
  var ROOKIE_ORIGIN = ['made detective yesterday after four years in a patrol car', 'came top of his class at the academy and mentions it', 'was a mall cop before the academy and does not mention it', 'grew up watching cop shows and it shows', 'transferred up from the evidence room, where he was very good at labels'];
  var ROOKIE_HOME = ['still lives with his parents, who are very proud', 'has a mother who made him a packed lunch for his first day', 'bought this suit on Saturday and the tag is still on the sleeve', 'practiced his questions in the mirror all weekend', 'has a girlfriend who thinks this is like television'];
  function special(p, role, female) {
    if (role === 'rookie') {
      p.years = 0; p.age = Math.round(rnd(23, 27)); p.rank = 'Detective'; p.rookie = true;
      p.voice = pick(['nervous energy, jumps between topics', 'formal and precise, almost polite', 'tries to sound gravelly and keeps forgetting to']) + ', reading off his index cards';
      p.backstory = [pick(ROOKIE_ORIGIN), pick(ROOKIE_HOME), 'today is his first day as a detective'];
      p.tactics = ['whatever is on the next index card', 'repeating what his partner just said, louder', 'believing him, then being corrected'];
      p.tell = { t: 'shuffles to the next index card when he is lost', vis: 'cards' };
      p.tagName = 'DET. ' + p.last.toUpperCase() + ' (DAY ONE)';
      if (female) { p.voice = p.voice.replace(/\bhis\b/g, 'her'); p.backstory = p.backstory.map(function (s) { return s.replace(/\bhis\b/g, 'her').replace(/\bhe\b/g, 'she').replace(/\bhim\b/g, 'her'); }); p.tell.t = p.tell.t.replace(/\bhe\b/g, 'she'); }
    }
    if (role === 'psychic') {
      p.id = 'PSYCHIC'; p.fixed = true; p.female = true; p.first = 'Opal'; p.last = 'Starling'; p.age = 58; p.years = 3; p.rank = 'Consultant'; p.noKeys = true;
      p.voice = 'breathy and certain, long pauses, talks about energy and auras, calls everyone "dear"'; p.pitch = 186;
      p.backstory = ['was hired by the department in 2023 when somebody ticked the wrong box on a form (it said PSYCHIATRIST)', 'reads tarot at the Palace Club on weekends, by the cloakroom', 'the captain swears she found the Kessler girl from a dream, and believes every word she says'];
      p.tactics = ['visions', 'reading his aura out loud', 'holding his hand across the table (he is cuffed, so she holds the cuffs)'];
      p.tell = { t: 'touches her crystal right before a vision comes', vis: 'pendant' };
      p.dispName = 'Ms. Starling'; p.tagName = 'MS. STARLING (PSYCHIC)';
    }
    if (role === 'legend') {
      p.id = 'LEGEND'; p.fixed = true; p.female = false; p.first = 'Dutch'; p.last = 'Halvorsen'; p.age = 71; p.years = 41; p.rank = 'Detective Sergeant (ret.)';
      p.voice = 'gravelly and slow, never in a hurry, says "son" a lot, leaves long silences on purpose'; p.pitch = 92;
      p.backstory = ['arrested Ren himself, and sat across this same table from him for nine hours', 'carved the 38 into this table with his car key the night Ren walked out of this room', 'retired two years ago; the captain pulled him back for this one case and he came in his old coat'];
      p.tactics = ['long silences until you fill them', 'one quiet question, asked again and again', 'watching your hands, not your face'];
      p.tell = { t: 'taps the carved 38 on the table when he has made up his mind', vis: 'tap' };
      p.dispName = 'Det. (Ret.) Halvorsen'; p.tagName = 'DET. (RET.) HALVORSEN';
    }
    if (role === 'fridge') {
      p.id = 'FRIDGE'; p.fixed = true; p.female = false; p.first = 'Frigidaire'; p.last = 'Frigidaire'; p.age = 12; p.years = 9; p.rank = 'Detective'; p.fridge = true; p.noKeys = true;
      p.voice = 'does not speak. hums. slides notes'; p.pitch = 58; p.swear = 0; p.temper = 0;
      p.backstory = ['came in through the loading dock one night in 2017 and nobody asked', 'has the best clearance rate in the building, and nobody knows how', 'is kept at 37 degrees'];
      p.tactics = ['the notes', 'the hum', 'waiting'];
      p.tell = { t: 'hums a little louder when it knows something', vis: 'hum' };
      p.dispName = 'Det. Frigidaire'; p.tagName = 'DET. FRIGIDAIRE';
    }
  }
  D.pronoun = function (p) { return p.fridge ? { he: 'it', him: 'it', his: 'its' } : p.female ? { he: 'she', him: 'her', his: 'her' } : { he: 'he', him: 'him', his: 'his' }; };
  D.name = function (p) { return p.dispName ? p.dispName : p.lawyer ? p.first + ' ' + p.last : (p.rank === 'Detective Sergeant' ? 'Det. Sgt. ' : 'Det. ') + p.last; };
  D.tag = function (p) { return p.tagName ? p.tagName : p.lawyer ? 'MR. ' + p.last.toUpperCase() + ' (YOUR LAWYER)' : (p.rank === 'Detective Sergeant' ? 'DET. SGT. ' : 'DET. ') + p.last.toUpperCase(); };

  /* the lineup: one alone (45%), a pair (35%: usually good and bad), or one and then a second when it's called for (20%).
     a detective you've met before comes back sometimes */
  /* stage 4b: now and then somebody else. a refrigerator in a trench coat (very rare, always alone), the legend (pulled
     back for one case, with a partner), a rookie on his first day (with the partner who has to correct him), the
     psychic (with whoever drew the short straw, or sent in partway through). force: { fridge, legend, rookie, psychic } */
  var FIXED = { legend: 'LEGEND', psychic: 'PSYCHIC', fridge: 'FRIDGE' };
  D.lineup = function (caseInfo, force) {
    force = force || {};
    var r = Math.random(), kind = r < 0.45 ? 'solo' : r < 0.8 ? 'pair' : 'tag';
    /* the console can say how many, too: solo, pair or tag */
    var fk = force.solo ? 'solo' : force.pair ? 'pair' : force.tag ? 'tag' : null; if (fk) kind = fk;
    var roles = D.BASIC;
    var heavy = caseInfo && caseInfo.severity > 60;
    var store = D.load(), alive = function (id) { var q = store.list.filter(function (x) { return x.id === id; })[0]; return !q || !q.retired; };
    var spec = ['fridge', 'legend', 'rookie', 'psychic'].filter(function (k) { return force[k]; })[0] || null;
    if (!spec) { var r0 = Math.random(); spec = r0 < 0.015 ? 'fridge' : r0 < 0.065 ? 'legend' : r0 < 0.145 ? 'rookie' : r0 < 0.195 ? 'psychic' : null; }
    /* the refrigerator only ever works alone, and has no nerves to lose: on a night set up from the console, the dice
       don't get to send it (only the word fridge does) */
    if (spec === 'fridge' && !force.fridge && Object.keys(force).length) spec = null;
    /* the one-of-a-kind ones stay gone once they're gone */
    if (spec && FIXED[spec] && !alive(FIXED[spec]) && !force[spec]) spec = null;
    var a, b;
    if (spec === 'fridge') { kind = 'solo'; a = 'fridge'; b = null; }
    else if (spec && fk === 'solo') { a = spec; b = null; }
    else if (spec === 'legend') { kind = fk || (chance(0.8) ? 'pair' : 'tag'); a = pick(roles.filter(function (x) { return x !== 'dirty'; })); b = 'legend'; }
    else if (spec === 'rookie') { kind = fk || (chance(0.8) ? 'pair' : 'tag'); if (kind === 'pair') { a = pick(['book', 'burned', 'bad', 'good']); b = 'rookie'; } else { a = 'rookie'; b = pick(['book', 'burned', 'bad']); } }
    else if (spec === 'psychic') { kind = fk || (chance(0.6) ? 'pair' : 'tag'); a = pick(['book', 'burned', 'bad', 'good', 'truecrime']); b = 'psychic'; }
    else if (kind === 'pair') { if (chance(0.6)) { a = 'bad'; b = 'good'; } else { a = pick(roles); b = pick(roles.filter(function (x) { return x !== a; })); } }
    else { a = heavy && chance(0.35) ? 'bad' : pick(roles); b = kind === 'tag' ? pick(roles.filter(function (x) { return x !== a; })) : null; }
    /* stage 4c: and now and then one who knew the last man, the one who died in here */
    var back = store.list.filter(function (p) { return (p.met && p.met.length || p.metDead && p.metDead.length && chance(0.35)) && !p.retired && !p.fixed && p.role !== 'rookie' && !D.SPECIAL[p.role]; });
    var out = [], used = [];
    [a, b].forEach(function (role, i) {
      if (!role) return;
      var p = null;
      if (FIXED[role]) {
        p = store.list.filter(function (q) { return q.id === FIXED[role]; })[0];
        if (p) { p = JSON.parse(JSON.stringify(p)); p.returning = !!(p.met && p.met.length); delete p.retired; } else p = D.make(role, { avoid: out });
      } else {
        var ret = back.filter(function (q) { return used.indexOf(q.id) < 0; });
        if (role !== 'rookie' && ret.length && chance(i === 0 ? (spec ? 0.2 : 0.32) : 0.22) && !(spec && D.SPECIAL[role])) { p = pick(ret); p.returning = true; }
        else p = D.make(role, { avoid: out });
      }
      used.push(p.id); out.push(p);
    });
    return { kind: kind, dets: out, spec: spec };
  };

  /* ---------------- in the room: a body, dressed */
  var MOODS = {
    calm: { hard: 0.15, lid: 0.06, smile: 0, smirk: 0, lift: 0, flush: 0 },
    amused: { hard: -0.1, lid: 0.12, smile: 0.7, smirk: 0.2, lift: 0, flush: 0 },
    smug: { hard: 0.25, lid: 0.18, smile: 0.25, smirk: 0.9, lift: 1, flush: 0 },
    annoyed: { hard: 0.55, lid: 0.12, smile: -0.35, smirk: 0, lift: 0, flush: 0.1 },
    angry: { hard: 0.9, lid: 0.06, smile: -0.65, smirk: 0, lift: 0, flush: 0.4 },
    furious: { hard: 1, lid: -0.05, smile: -0.9, smirk: 0, lift: 0, flush: 0.9 },
    disgusted: { hard: 0.6, lid: 0.2, smile: -0.75, smirk: -0.3, lift: -0.9, flush: 0 },
    tired: { hard: -0.05, lid: 0.34, smile: -0.15, smirk: 0, lift: 0, flush: 0 },
    sympathetic: { hard: -0.45, lid: 0.08, smile: 0.3, smirk: 0, lift: 0, flush: 0 },
    nervous: { hard: -0.65, lid: -0.06, smile: -0.25, smirk: 0, lift: 0, flush: 0.05 },
    bored: { hard: 0, lid: 0.3, smile: -0.1, smirk: 0, lift: 0.4, flush: 0 },
    shocked: { hard: -0.9, lid: -0.16, smile: 0, smirk: 0, lift: 0, flush: 0 }
  };
  D.MOODS = Object.keys(MOODS);
  var POSTS = { solo: [280], pair: [222, 342] };
  D.spawn = function (p, key, x, o) {
    o = o || {};
    var L = p.look;
    var cloth = { chest: 'shirt', abdomen: 'shirt', pelvis: 'pants', uarm: 'shirt', larm: L.rolled ? null : 'shirt', hand: null, uleg: 'pants', lleg: 'pants', foot: 'boot' };
    var look = { style: 'dummy', skin: p.skin.slice(), cloth: cloth, shirt: L.shirt, pants: L.pants, boots: '#17120e', hat: false, noName: true, stripe: false };
    var g = G.spawn({ x: x, name: D.name(p), look: look, force: true, dusty: false });
    if (!g) return null;
    G.wake(g);
    for (var i = 0; i < g.list.length; i++) { var f = g.list[i].body.collisionFilter; f.mask = f.mask & ~G.CAT.GUY; }
    g.pitch = p.female ? rnd(1.18, 1.3) : rnd(0.86, 1.04);
    var d = {
      key: key, p: p, g: g, post: x, home: x, state: o.enter ? 'entering' : 'here', mood: ROLES[p.role] ? ROLES[p.role].moods[0] : 'calm',
      pose: 'rest', poseT: 0, poseW: 0, act: null, actT: 0, held: null, talkUntil: 0, said: 0, enterT: 0, leaveT: 0,
      over: 0, lookAt: 'you', idle: null, idleT: rnd(1, 3), face: Object.assign({}, MOODS.calm), slamAt: 0, flail: 0
    };
    g.det = d; d.arms = armsPose;
    g.face = d.face; g.lookAt = 'you';
    if (o.enter) { g.alpha = 0; d.enterT = 0; g.xf = doorXf(d); }
    D.list.push(d); D.byKey[key] = d;
    return d;
  };
  D.posts = POSTS;
  D.here = function () { return D.list.filter(function (d) { return d.g && !d.g.cleared && d.g.alive && (d.state === 'here' || d.state === 'entering'); }); };
  D.alive = function () { return D.list.filter(function (d) { return d.g && !d.g.cleared && d.g.alive; }); };
  D.get = function (key) { var d = D.byKey[key]; return d && d.g && !d.g.cleared ? d : null; };
  D.clear = function () { for (var i = 0; i < D.list.length; i++) { var g = D.list[i].g; if (g && !g.cleared) BODY.destroy(g); } D.list.length = 0; D.byKey = {}; };

  /* through the door: drawn a step further back while they're in the doorway, coming out of the hall's light */
  function doorXf(d) {
    return function (ctx) {
      var k = d.state === 'entering' ? 1 - clamp(d.enterT / 0.9, 0, 1) : d.state === 'leaving' ? clamp(d.leaveT / 0.9, 0, 1) : 0;
      if (k <= 0) return;
      var fx = room.door.cx, fy = H;
      ctx.translate(fx, fy - 16 * k); ctx.scale(1 - 0.08 * k, 1 - 0.08 * k); ctx.translate(-fx, -fy);
    };
  }
  D.leave = function (d) { if (!d || d.state !== 'here') return; d.state = 'walkout'; d.post = room.door.cx; d.lookAt = { x: room.door.cx, y: 140 }; };
  D.enter = function (p, key) {
    var d = D.spawn(p, key, room.door.cx, { enter: true });
    if (!d) return null;
    room.openDoor(1.6);
    /* the people who aren't detectives (the tech, the doctor, the lawyers) don't move anybody over, and don't get moved */
    var others = p.civ || p.lawyer ? [] : D.here().filter(function (q) { return q !== d && !q.p.civ && !q.p.lawyer; });
    d.post = others.length ? (others[0].post > 280 ? POSTS.pair[0] : POSTS.pair[1]) : POSTS.solo[0];
    if (others.length) { var o = others[0]; o.post = d.post === POSTS.pair[0] ? POSTS.pair[1] : POSTS.pair[0]; }
    return d;
  };

  /* ---------------- the hands: where they go, pose by pose. targets in the room; the brain's own reach does the rest */
  function shoulder(g, L2) { var sh = g.jointById['shoulder' + L2]; return sh ? BODY.pivot(sh) : g.parts.chest.body.position; }
  function poseTargets(d) {
    var g = d.g, ch = g.parts.chest, hd = g.parts.head, pv = g.parts.pelvis; if (!ch.attached || ch.gone) return null;
    var c = ch.body.position, hp = hd.attached && !hd.gone ? hd.body.position : { x: c.x, y: c.y - 30 }, pp = pv.body.position;
    var x = c.x, t = G.t, k = 0, o = {};
    var tab = function (du, v) { var q = T.uv(x + du, T.yF); return T.pt(clamp(q.u, -0.95, 0.95), v); };
    switch (d.pose) {
      case 'cross': o.L = { x: x + 9 * S, y: c.y + 5 * S, bend: true }; o.R = { x: x - 9 * S, y: c.y + 7 * S, bend: true }; break;
      case 'hips': o.L = { x: pp.x + 12 * S, y: pp.y - 3 * S, bend: true }; o.R = { x: pp.x - 12 * S, y: pp.y - 3 * S, bend: true }; break;
      case 'table': var a = tab(-13 * S, 0.035), b = tab(13 * S, 0.035); o.R = { x: a.x, y: a.y - 1, bend: true, on: true }; o.L = { x: b.x, y: b.y - 1, bend: true, on: true }; break;
      case 'lean': a = tab(-17 * S, 0.11); b = tab(17 * S, 0.11); o.R = { x: a.x, y: a.y - 1, bend: true, on: true }; o.L = { x: b.x, y: b.y - 1, bend: true, on: true }; break;
      case 'slam':
        /* up, and down on the steel */
        k = d.poseT; var up = k < 0.45, dn = tab(0, 0.09);
        if (up) { o.R = { x: x - 7 * S, y: hp.y - 9 * S, bend: true, hard: true }; o.L = { x: x + 7 * S, y: hp.y - 8 * S, bend: true, hard: true }; }
        else { o.R = { x: dn.x - 7 * S, y: dn.y, bend: true, on: true, hard: true }; o.L = { x: dn.x + 7 * S, y: dn.y, bend: true, on: true, hard: true }; }
        break;
      case 'point': o.R = { x: x - 2 * S, y: c.y + 6 * S, bend: false, point: true }; o.L = { x: pp.x + 12 * S, y: pp.y - 3 * S, bend: true }; break;
      case 'file': o.L = { x: x + 7 * S, y: c.y + 10 * S, bend: true }; o.R = { x: x - 7 * S, y: c.y + 10 * S, bend: true }; break;
      case 'mug': var sip = d.sip > 0 ? Math.sin(Math.min(1, d.sip) * Math.PI) : 0; o.R = { x: x - 6 * S + sip * 3 * S, y: c.y + 12 * S - sip * (c.y + 12 * S - hp.y - 4 * S), bend: true }; o.L = d.held2 ? { x: x + 9 * S, y: c.y + 5 * S, bend: true } : null; break;
      case 'watch': o.L = { x: x + 1 * S, y: c.y + 4 * S, bend: true }; o.R = null; break;
      case 'temples': o.L = { x: hp.x + 7 * S, y: hp.y + 1 * S, bend: true }; o.R = { x: hp.x - 7 * S, y: hp.y + 1 * S, bend: true }; break;
      case 'knuckles': o.L = { x: x + 2 * S, y: c.y + 9 * S, bend: true }; o.R = { x: x - 2 * S, y: c.y + 9 * S, bend: true }; break;
      case 'reach': var rt = d.reach || tab(0, 0.06); o.R = { x: rt.x, y: rt.y, bend: true, on: true }; o.L = { x: pp.x + 12 * S, y: pp.y - 3 * S, bend: true }; break;
      case 'knock': var kk = Math.max(0, Math.sin(G.t * 16)) * 3 * S; o.R = { x: room.mirror.x1 - 18, y: c.y - 8 * S - kk, bend: true }; break;
      case 'pen': var pt = tab(-6 * S, 0.03); o.R = { x: pt.x, y: pt.y - 2 - Math.max(0, Math.sin(G.t * 11)) * 2.5, bend: true, on: true }; o.L = { x: pp.x + 12 * S, y: pp.y - 3 * S, bend: true }; break;
      case 'glasses': o.R = { x: hp.x - 4 * S, y: hp.y + 2 * S + Math.sin(G.t * 9) * 1, bend: true }; o.L = { x: hp.x + 4 * S, y: hp.y + 2 * S, bend: true }; break;
      case 'ring': o.L = { x: x + 3 * S, y: c.y + 12 * S, bend: true }; o.R = { x: x - 1 * S + Math.sin(G.t * 7) * 1.2, y: c.y + 12 * S, bend: true }; break;
      case 'badge': o.R = { x: pp.x + 7 * S, y: pp.y - 6 * S, bend: true }; break;
      case 'flail': o.L = { x: x + 22 * S, y: hp.y - 10 * S, bend: false }; o.R = { x: x - 22 * S, y: hp.y - 8 * S, bend: false }; break;
      /* under the far edge, both hands, heaving: shaking with it */
      case 'heave': var hv = Math.sin(G.t * 31) * 1.2 * (d.poseT < 1.4 ? 1 : 0); a = tab(-12 * S, 0.02); b = tab(12 * S, 0.02); o.R = { x: a.x, y: a.y + 5 + hv, bend: true, on: true, hard: true }; o.L = { x: b.x, y: b.y + 5 - hv, bend: true, on: true, hard: true }; break;
      /* after: a hand pressed into the small of his back */
      case 'back': o.L = { x: pp.x + 3 * S, y: pp.y - 1 * S, bend: true }; o.R = { x: pp.x - 3 * S, y: pp.y - 1 * S, bend: true }; break;
      /* come round, bent over you: both hands on your end of the table, his face in yours */
      case 'loom': a = tab(-10 * S, 0.3); b = tab(10 * S, 0.3); o.R = { x: a.x, y: a.y, bend: true, on: true }; o.L = { x: b.x, y: b.y, bend: true, on: true }; break;
      /* reading off a card held up in front of him */
      case 'card': o.L = { x: x + 5 * S, y: c.y + 6 * S, bend: true }; o.R = { x: x - 4 * S, y: c.y + 7 * S, bend: true }; break;
      /* a hand to the crystal on her chest */
      case 'pendant': o.R = { x: x - 1 * S, y: c.y - 2 * S, bend: true }; o.L = { x: x + 8 * S, y: c.y + 9 * S, bend: true }; break;
      /* stage 4c: hands up, open, where you can see them; and a gun out, two hands on it, pointed at you */
      case 'hands': var tr = Math.sin(G.t * 23) * 0.4 * S; o.L = { x: x + 15 * S + tr, y: hp.y - 3 * S, bend: true }; o.R = { x: x - 15 * S - tr, y: hp.y - 3 * S, bend: true }; break;
      case 'aim': o.R = { x: x - 1 * S, y: c.y + 2 * S, bend: false }; o.L = { x: x + 3 * S, y: c.y + 4 * S, bend: true }; break;
      default: return null;
    }
    return o;
  }
  /* the brain asks, every step: are his arms yours? */
  function armsPose(g, h, strength) {
    var d = g.det; if (!d || !BR.api) return false;
    if (d.pose === 'rest' && d.poseW <= 0.02) { d.over = Math.max(0, d.over - h * 4); return false; }
    var tg = poseTargets(d); if (!tg) return false;
    var api = BR.api, br = g.br, s = br.s, on = 0;
    var w = clamp(d.poseW, 0, 1);
    ['L', 'R'].forEach(function (L2) {
      var q = tg[L2]; if (!q) return;
      var cap = L2 === 'L' ? s.cap.armL : s.cap.armR;
      var r = api.reach(g, 'uarm' + L2, 'larm' + L2, q.x, q.y, q.bend !== false);
      if (!r) return;
      var k = clamp((q.hard ? 1.5 : 1.05) * strength * Math.max(0.3, cap), 0, 1.6);
      api.blendTo(br, r.j1.id, r.r1, k * w, q.hard ? 1 : 0.6); api.blendTo(br, r.j2.id, r.r2, k * w, q.hard ? 1 : 0.6);
      api.blendTo(br, 'wrist' + L2, 0, 0.5 * strength, 0.5);
      if (q.on) on++;
    });
    d.over += ((on ? 1 : 0) - d.over) * Math.min(1, h * 10);
    return true;
  }
  D.setPose = function (d, pose) { if (d.pose !== pose) { d.pose = pose; d.poseT = 0; } };

  /* ---------------- the moods, on their faces */
  D.mood = function (d, m) { if (MOODS[m]) d.mood = m; };
  function faceTick(d, h) {
    var tg = MOODS[d.mood] || MOODS.calm, f = d.face, k = Math.min(1, h * 3);
    for (var key in tg) f[key] = (f[key] || 0) + (tg[key] - (f[key] || 0)) * k;
    /* anger brings the blood up; a slam brings it up all at once */
    if (G.t - d.slamAt < 1.6) f.flush = Math.max(f.flush, 0.7);
  }

  /* ---------------- talking: the syllables out loud (the words on screen are the UI's), the mouth going with them */
  D.say = function (d, text, o) {
    o = o || {};
    var g = d.g; if (!g || g.cleared || !g.alive) return 0;
    if (d.p.fridge) return fridgeHum(d, text);
    var hd = g.parts.head; if (hd.gone || !hd.attached) return 0;
    var Y = TR.syn, loud = o.shout || d.mood === 'furious' || d.mood === 'angry' && /!/.test(text);
    var live = Y && Y.ok() && Y.ctx().state === 'running';
    var dur = live ? Y.babble(Y.room(hd.body.position.x), text, { pitch: d.p.pitch, shout: !!loud, gain: (loud ? 0.36 : 0.26) * (o.gain || 1) * (TR.vol ? TR.vol.voice / 0.85 : 1) }) : 0;
    if (!dur) dur = Math.max(0.8, text.length * 0.055);
    g.talkEnd = G.t + dur; d.talkUntil = G.t + dur;
    return dur;
  };

  /* the refrigerator, "talking": its compressor swells and bends, a rattle, a click when it's done. as long as a line
     would take, roughly, so the note it slides has time to land */
  function fridgeHum(d, text) {
    var dur = clamp(String(text || '').length * 0.035 + 0.8, 0.9, 3.2);
    d.talkUntil = G.t + dur; d.humUp = G.t;
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac || ac.state !== 'running') return dur;
    var o = Y.room(BODY.com(d.g).x), t = ac.currentTime + 0.02, f = 58 + rnd(-3, 3);
    Y.tone(o, t, dur, 'sawtooth', f, f * rnd(0.92, 1.12), 0.028, 0.18);
    Y.tone(o, t + 0.05, dur * 0.9, 'triangle', f * 2, f * 2 * rnd(0.95, 1.08), 0.016, 0.22);
    for (var i = 0; i < 3; i++) Y.noise(o, t + rnd(0.1, dur), 0.05, 'bandpass', rnd(300, 600), 200, 2, 0.04, 0.004);
    Y.noise(o, t + dur, 0.03, 'highpass', 1800, 1800, 0.8, 0.12, 0.001);
    return dur;
  }

  /* ---------------- what they do (the scene says it, or they do it while they think) */
  var AT_TABLE = { slam: 1, lean: 1, table: 1, photo: 1, give_coffee: 1, recorder_off: 1, recorder_on: 1, pen: 1, slide_near: 1, pull_away: 1, flip_table: 1, flip_tape: 1, quit: 1, tap: 1 };
  /* once the table's over, what they meant to do on it turns into what they can do without it */
  var NO_TABLE = { slam: 'point', lean: 'loom', table: 'cross', give_coffee: 'point', pen: 'none', flip_table: 'point' };
  D.span = function (d) { var n = D.here().length; return n > 1 ? (d.home < 280 ? [196, 266] : [294, 364]) : [196, 364]; };
  D.act = function (d, what, o) {
    o = o || {};
    if (!d || !d.g || d.g.cleared || !d.g.alive) return 0;
    if (d.p.fridge) return fridgeAct(d, what, o);
    if (T.flip.st !== 'up' && NO_TABLE[what]) what = NO_TABLE[what];
    /* something done at the table, from away from it: he walks over first */
    if (AT_TABLE[what] && !o.now) {
      var sp = D.span(d), cx = BODY.com(d.g).x, to = clamp(d.post, sp[0], sp[1]);
      if (Math.abs(cx - to) > 16) { d.post = to; d.queue = what; d.queueO = o; d.queueT = G.t; d.lookAt = 'you'; return Math.min(3, Math.abs(cx - to) / 62) + 0.5; }
    }
    d.queue = null;
    /* stage 4c: frozen (a gun's out): nobody does anything but keep their hands where they are */
    if (d.frozen && what !== 'draw') { D.setPose(d, d.frozen); d.lookAt = 'you'; return 0.2; }
    d.act = what; d.actT = 0; d.idle = null;
    var P = T.props, s;
    switch (what) {
      case 'hands_up': D.setPose(d, 'hands'); d.lookAt = 'you'; return 0.3;
      case 'draw': if (TR.gun && TR.gun.draw) TR.gun.draw(d); return 0.5;
      case 'slam': D.setPose(d, 'slam'); d.poseW = 1; d.slammed = false; d.slamUp = false; d.lookAt = 'you'; return 0.55;
      case 'lean': D.setPose(d, 'lean'); d.lookAt = 'you'; return 0.3;
      case 'pace': var span = D.span(d); span = [span[0] - 30, span[1] + 30]; var np = d.post + (chance(0.5) ? 1 : -1) * rnd(40, 90); if (np < span[0] || np > span[1]) np = d.post - (np - d.post); d.post = clamp(np, span[0], span[1]); D.setPose(d, chance(0.5) ? 'hips' : 'rest'); d.paceBack = G.t + rnd(3, 5); return 0;
      case 'stare': D.setPose(d, 'cross'); d.lookAt = 'you'; return 0.6;
      case 'coffee': if (!P.mug.held && (!P.mug.by || P.mug.by === d)) { P.mug.held = d; P.mug.by = d; d.held = 'mug'; } D.setPose(d, 'mug'); d.sip = 0; d.sipDue = G.t + 0.5; return 0.2;
      case 'give_coffee': D.setPose(d, 'reach'); d.reach = T.pt(clamp(T.uv(d.g.parts.chest.body.position.x, T.yF).u, -0.6, 0.6), 0.08); d.giveDue = G.t + 0.6; return 0.3;
      case 'recorder_off': case 'recorder_on': D.setPose(d, 'reach'); s = T.at('rec'); d.reach = { x: s.x + 2, y: s.y - 5 }; d.recDue = G.t + 0.9; d.recTo = what === 'recorder_on'; return 0.6;
      case 'knock': d.post = room.mirror.x1 - 24; D.setPose(d, 'rest'); d.knockDue = true; d.lookAt = { x: room.mirror.x1 - 30, y: 110 }; return 0;
      case 'file': if (!P.file.held) { P.file.held = d; d.held = 'file'; } D.setPose(d, 'file'); d.lookAt = { x: d.g.parts.chest.body.position.x, y: d.g.parts.chest.body.position.y + 40 }; if (TR.syn) page(d); return 0.3;
      case 'point': D.setPose(d, 'point'); d.lookAt = 'you'; return 0.2;
      case 'photo': D.setPose(d, 'reach'); d.reach = T.pt(clamp(T.uv(d.g.parts.chest.body.position.x, T.yF).u, -0.7, 0.7), 0.07); return 0.35;
      case 'tell': return tell(d);
      case 'sit_back': d.post = d.home; D.setPose(d, chance(0.5) ? 'cross' : 'hips'); return 0;
      case 'table': D.setPose(d, 'table'); return 0.2;
      case 'slide_near': case 'pull_away': return slidePull(d, what === 'slide_near', o.what);
      case 'flip_table': D.setPose(d, 'heave'); d.lookAt = 'you'; return 0.4;
      case 'loom': return loom(d);
      case 'flip_tape': D.setPose(d, 'reach'); s = T.at('rec'); d.reach = { x: s.x + 2, y: s.y - 5 }; return 0.7;
      case 'rights': D.setPose(d, 'card'); d.held = 'card'; d.lookAt = { x: d.g.parts.chest.body.position.x, y: d.g.parts.chest.body.position.y + 40 }; setTimeout(function () { if (d.held === 'card') { d.held = null; if (d.pose === 'card') D.setPose(d, 'cross'); d.lookAt = 'you'; } }, 5200); return 0.3;
      case 'back': D.setPose(d, 'back'); d.lookAt = 'you'; return 0.2;
      /* stage 4b */
      case 'vision': return vision(d);
      case 'cards': D.setPose(d, 'card'); d.held = 'cards'; d.lookAt = { x: d.g.parts.chest.body.position.x, y: d.g.parts.chest.body.position.y + 40 }; if (TR.syn) page(d); setTimeout(function () { if (d.held === 'cards') { d.held = null; if (d.pose === 'card') D.setPose(d, 'cross'); d.lookAt = 'you'; } }, 3600); return 0.3;
      case 'quit': return quit(d);
      case 'tap': D.setPose(d, 'pen'); if (d.held === 'pen') d.held = null; d.tapT = G.t; return 0.2;
      case 'polygraph': case 'psych': D.setPose(d, 'point'); d.lookAt = 'you'; return 0.2;
      case 'note': D.setPose(d, 'reach'); d.reach = T.pt(clamp(T.uv(d.g.parts.chest.body.position.x, T.yF).u, -0.6, 0.6), 0.1); setTimeout(function () { if (d.pose === 'reach') D.setPose(d, 'cross'); }, 900); return 0.4;
      default: D.setPose(d, 'rest'); return 0;
    }
  };
  /* a vision: hands to her temples, eyes up, the bulb over the table stutters, a note like a rubbed glass. the glow
     round her is only for you */
  function vision(d) {
    D.setPose(d, 'temples'); d.visionT = G.t; d.lookAt = { x: d.g.parts.head.body.position.x + rnd(-20, 20), y: 30 };
    if (room.flicker) room.flicker(0.9);
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o2 = Y.room(d.g.parts.head.body.position.x), t = ac.currentTime + 0.1; [523.25, 784, 1046.5, 1568].forEach(function (f, i) { Y.tone(o2, t + i * 0.08, 2.6 - i * 0.3, 'sine', f, f * 1.003, 0.03 - i * 0.005, 0.2); }); }
    setTimeout(function () { if (d.pose === 'temples') { D.setPose(d, 'cross'); d.lookAt = 'you'; } }, 3300);
    return 0.9;
  }
  /* done: the badge comes off the belt (or over his head), goes down on the table, and he goes. where it lands is
     people.js's business (it's in your reach) */
  function quit(d) {
    d.quitting = true; D.setPose(d, d.p.look.badge === 'neck' ? 'glasses' : 'badge'); d.lookAt = { x: T.cx, y: T.yN };
    setTimeout(function () {
      if (!d.g || d.g.cleared) return;
      var to = D.onQuitSpot ? D.onQuitSpot(d) : T.pt(0, 0.6);
      D.setPose(d, 'reach'); d.reach = { x: to.x, y: to.y - 2 };
      setTimeout(function () { d.p.look.badge = null; d.p.look.shiny = false; if (D.onQuitBadge) D.onQuitBadge(d); if (d.pose === 'reach') D.setPose(d, 'rest'); d.lookAt = 'you'; }, 600);
    }, 750);
    return 1.5;
  }
  /* the refrigerator doesn't have hands. it rocks, it slides a little, it hums */
  function fridgeAct(d, what, o) {
    d.act = what; d.actT = 0; d.idle = null; d.queue = null;
    if (what === 'slam' || what === 'flip_table' || what === 'lean' || what === 'loom') { d.rockT = G.t; setTimeout(function () { if (T.flip.st === 'up') T.slam(T.cx + rnd(-30, 30), T.yF + 4, 0.45); if (TR.syn) slamSound(T.cx); }, 260); return 0.5; }
    if (what === 'pace') { var sp = D.span(d); d.post = clamp(d.post + (chance(0.5) ? 1 : -1) * rnd(20, 40), sp[0], sp[1]); d.paceBack = G.t + rnd(3, 5); return 0; }
    if (what === 'note') { d.noteT = G.t; return 0.6; }
    return 0;
  }
  /* the thing he means, by name: the coffee, the file, a photo (one in your reach when he's taking it back, one
     out of it when he's giving), the recorder */
  D.prop = function (what, near) {
    var w = String(what || '').toLowerCase(), P = T.props;
    if (/coffee|cup|drink|water/.test(w)) return P.cup;
    if (/file|folder|case|report/.test(w)) return P.file;
    if (/rec|tape|mic/.test(w)) return P.rec;
    if (/mug/.test(w)) return P.mug;
    if (/pen/.test(w)) return P.pen.here ? P.pen : null;
    if (/photo|picture|polaroid|evidence/.test(w)) { var ps = T.photos.filter(function (q) { return !q.gone && !q.f && (near ? !T.inReach(q) : T.inReach(q)); }); return ps[ps.length - 1] || null; }
    return null;
  };
  function slidePull(d, near, what) {
    var o = D.prop(what || 'coffee', near) || (near ? D.prop('coffee', true) : null); if (!o || o.gone) { D.setPose(d, 'point'); return 0.2; }
    var P = T.props, cx = d.g.parts.chest.body.position.x;
    if (o === P.file && P.file.held === d) { P.file.held = null; d.held = null; var hp0 = T.uv(cx, T.yF); o.u = clamp(hp0.u, -0.7, 0.7); o.v = 0.12; }
    if (o === P.mug && P.mug.held === d) { P.mug.held = null; d.held = null; }
    D.setPose(d, 'reach'); var at = T.P(o.u, o.v, o.h || 0); d.reach = { x: at.x, y: at.y - 4 };
    d.lookAt = 'you';
    setTimeout(function () {
      if (o.gone) return;
      if (T.flip.st !== 'up') {
        /* there's no table: he toes it over to you across the floor, or picks it up off the floor and keeps it */
        var c = T.handsUV();
        if (near) { o.floor = false; o.h = Math.max(o.h || T.FLOOR, T.FLOOR); T.fly(o, (c.u + (Math.random() - 0.5) * 0.4 - o.u) * 1.2, (c.v - 0.05 - o.v) * 1.2, 0.5, 0, { land: T.LAND[o === P.cup ? 'cup' : ''] }); }
        else { o.floor = false; T.fly(o, (T.uv(cx, T.yF).u - o.u) * 1.1, -0.9, 1.1, 2, {}); }
      } else {
        var to = near ? T.nearSpot(o) : T.farSpot(cx);
        T.moveTo(o, to.u, to.v, 0.5);
      }
      setTimeout(function () { if (d.pose === 'reach') D.setPose(d, 'cross'); }, 520);
    }, 520);
    return 0.6;
  }
  /* round the table and bent right over you, a foot away: the keys on his belt swing into view for a second or two */
  function loom(d) {
    if (d.noLoom) { D.setPose(d, 'lean'); d.lookAt = 'you'; return 0.3; }
    var side = d.home < T.cx ? -1 : 1;
    d.post = clamp(T.cx + side * 128, 120, 440); d.loomT = G.t; d.looming = true;
    D.setPose(d, 'loom'); d.lookAt = 'you';
    setTimeout(function () { if (D.onLoom) D.onLoom(d, side); }, 900);
    setTimeout(function () { d.looming = false; if (d.pose === 'loom') D.setPose(d, 'cross'); d.post = d.home; }, 3600);
    return 0.9;
  }
  /* the tell, if it's one you can see */
  function tell(d) {
    var v = d.p.tell && d.p.tell.vis;
    if (v === 'pen') { D.setPose(d, 'pen'); d.held = 'pen'; }
    else if (v === 'glasses') { D.setPose(d, 'glasses'); }
    else if (v === 'knuckles') { D.setPose(d, 'knuckles'); crack(d); }
    else if (v === 'ring') D.setPose(d, 'ring');
    else if (v === 'watch') D.setPose(d, 'watch');
    else if (v === 'badge') D.setPose(d, 'badge');
    else if (v === 'cig') d.cigT = G.t + 4;
    else if (v === 'hum') { if (d.p.fridge) d.humUp = G.t; else hum(d); }
    else if (v === 'cards') D.act(d, 'cards', { now: true });
    else if (v === 'pendant') D.setPose(d, 'pendant');
    else if (v === 'tap') { D.setPose(d, 'pen'); d.tapT = G.t; }
    d.tellT = G.t;
    return 0.2;
  }
  function crack(d) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(d.g.parts.chest.body.position.x), t = ac.currentTime + 0.25; for (var i = 0; i < 5; i++) Y.noise(o, t + i * rnd(0.07, 0.16), 0.012, 'highpass', 2600, 2600, 0.8, 0.16); }
  function page(d) { var Y = TR.syn, ac = Y.ctx(); if (!ac) return; var o = Y.room(d.g.parts.chest.body.position.x); Y.noise(o, ac.currentTime + 0.35, 0.18, 'bandpass', 3200, 1800, 0.8, 0.05, 0.03); }
  function hum(d) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(d.g.parts.chest.body.position.x), t = ac.currentTime + 0.05, f = d.p.pitch * 1.3, notes = [0, 3, 5, 3, 7, 5]; for (var i = 0; i < notes.length; i++) Y.tone(o, t + i * 0.26, 0.24, 'triangle', f * Math.pow(2, notes[i] / 12), f * Math.pow(2, notes[i] / 12), 0.035, 0.03); }
  /* waiting for the next line: something a person does while he thinks (the scene's time, filled) */
  D.think = function (d) {
    if (!d || !d.g || d.g.cleared || !d.g.alive || d.state !== 'here') return;
    if (d.frozen) { D.setPose(d, d.frozen); d.lookAt = 'you'; d.idle = null; return; }
    var r = d.p.role, opts = ['stare', 'file', 'coffee', 'watch', 'mirror', 'partner'];
    if (r === 'bad') opts = ['stare', 'knuckles', 'pace', 'table', 'stare'];
    if (r === 'good') opts = ['coffee', 'file', 'stare', 'partner'];
    if (r === 'burned') opts = ['coffee', 'temples', 'watch', 'file', 'stare'];
    if (r === 'book') opts = ['file', 'file', 'watch', 'stare'];
    if (r === 'dirty') opts = ['stare', 'mirror', 'coffee', 'watch'];
    if (r === 'truecrime') opts = ['file', 'file', 'stare', 'partner'];
    /* the lawyer doesn't touch the evidence or the coffee: he checks his watch, he looks at himself in the glass */
    if (r === 'lawyer') opts = ['watch', 'mirror', 'stare', 'partner'];
    /* stage 4b: the rookie checks his cards, the psychic looks at something over your head, the legend taps the 38
       and waits, the refrigerator hums. the people who aren't detectives have their own business */
    if (r === 'rookie') opts = ['cards', 'cards', 'file', 'partner', 'watch', 'stare'];
    if (r === 'psychic') opts = ['temples', 'aura', 'aura', 'stare', 'mirror'];
    if (r === 'legend') opts = ['stare', 'stare', 'coffee', 'tap', 'watch'];
    if (r === 'tech') opts = ['watch', 'stare', 'gum', 'gum'];
    if (r === 'psych' || r === 'celeste') opts = ['pad', 'stare', 'watch'];
    if (r === 'fridge') { d.idle = 'hum'; d.idleT = 0; return; }
    if (d.hurtBack) opts = opts.concat(['back', 'back']);
    var pickd = pick(opts);
    if (pickd === 'partner' && D.here().length < 2) pickd = 'stare';
    if (T.flip.st !== 'up' && pickd === 'table') pickd = 'stare';
    d.idle = pickd; d.idleT = 0;
    switch (pickd) {
      case 'file': D.act(d, 'file'); break;
      case 'coffee': D.act(d, 'coffee'); break;
      case 'watch': D.setPose(d, 'watch'); d.lookAt = { x: d.g.parts.chest.body.position.x + 6, y: d.g.parts.chest.body.position.y + 30 }; break;
      case 'temples': D.setPose(d, 'temples'); d.lookAt = 'you'; break;
      case 'knuckles': D.setPose(d, 'knuckles'); crack(d); break;
      case 'pace': D.act(d, 'pace'); break;
      case 'table': D.setPose(d, 'table'); break;
      case 'mirror': D.setPose(d, 'cross'); d.lookAt = { x: room.mirror.x0 + 80, y: 110 }; break;
      case 'partner': var o2 = D.here().filter(function (q) { return q !== d; })[0]; if (o2) d.lookAt = o2.g.parts.head.body.position; D.setPose(d, 'cross'); break;
      case 'back': D.setPose(d, 'back'); d.lookAt = 'you'; break;
      case 'cards': D.act(d, 'cards', { now: true }); break;
      case 'aura': D.setPose(d, 'cross'); d.lookAt = { x: T.cx + rnd(-30, 30), y: T.yN - 150 }; break;
      case 'tap': D.setPose(d, T.flip.st === 'up' ? 'pen' : 'cross'); d.tapT = G.t; break;
      case 'gum': d.bubbleT = G.t; D.setPose(d, 'cross'); break;
      case 'pad': D.setPose(d, 'file'); d.held = 'pad'; d.lookAt = { x: d.g.parts.chest.body.position.x, y: d.g.parts.chest.body.position.y + 40 }; break;
      default: D.setPose(d, 'cross'); d.lookAt = 'you';
    }
    d.idle = pickd;
  };
  /* back to listening: things put down, eyes on you */
  D.settle = function (d) {
    if (!d || !d.g || d.g.cleared) return;
    if (d.frozen) { D.setPose(d, d.frozen); d.lookAt = 'you'; d.idle = null; return; }
    var P = T.props;
    if (d.held === 'file') { P.file.held = null; d.held = null; }
    if (d.held === 'pen' || d.held === 'cards') d.held = null;
    if (d.p.fridge) { d.lookAt = 'you'; d.idle = null; return; }
    if (d.held === 'mug' && !(d.sip > 0 && d.sip < 1)) { P.mug.held = null; d.held = null; }
    d.lookAt = 'you'; d.idle = null;
    if (d.pose !== 'lean' && d.pose !== 'table' && d.pose !== 'loom') D.setPose(d, pick(T.flip.st === 'up' ? ['cross', 'rest', 'table', 'hips'] : ['cross', 'rest', 'hips']));
  };

  /* ---------------- every frame, each of them */
  D.tick = function (dt) {
    for (var i = D.list.length - 1; i >= 0; i--) {
      var d = D.list[i], g = d.g;
      if (!g || g.cleared) { D.list.splice(i, 1); continue; }
      try { one(d, dt); } catch (e) { G.err('det', e); }
    }
  };
  function one(d, dt) {
    var g = d.g, br = g.br; if (!br || !br.s) return;
    faceTick(d, dt);
    g.lookAt = d.lookAt;
    if (!g.alive) { d.state = d.state === 'gone' ? 'gone' : 'dead'; d.pose = 'rest'; d.poseW = 0; d.over = d.slumped ? 1 : 0; g.face = null; return; }
    d.poseT += dt;
    d.poseW += ((d.pose === 'rest' ? 0 : 1) - d.poseW) * Math.min(1, dt * (d.pose === 'slam' ? 12 : 4));
    /* the door: in, out */
    if (d.state === 'entering') { d.enterT += dt; g.alpha = clamp(d.enterT / 0.6, 0, 1); if (d.enterT >= 0.9) { d.state = 'here'; g.alpha = 1; } }
    if (d.state === 'walkout') {
      /* on his way out: a loom, a pace or a knock he was in the middle of doesn't get to send him back to his spot */
      d.post = room.door.cx; d.queue = null; d.paceBack = 0; d.knockDue = false;
      var ex = BODY.com(g).x - room.door.cx;
      if (Math.abs(ex) < 10 * S) { d.state = 'leaving'; d.leaveT = 0; room.openDoor(1.4); g.xf = doorXf(d); }
    }
    if (d.state === 'leaving') { d.leaveT += dt; g.alpha = clamp(1 - (d.leaveT - 0.3) / 0.6, 0, 1); if (d.leaveT >= 0.95) { d.state = 'gone'; BODY.destroy(g); delete D.byKey[d.key]; return; } }
    /* the refrigerator has a body to walk with, the same as anyone; nobody sees it. what you see is drawn over it */
    if (d.p.fridge) { d.fa = d.state === 'entering' || d.state === 'leaving' ? (g.alpha == null ? 1 : g.alpha) : 1; g.alpha = 0; d.over = 0; }
    /* walking to his spot */
    var com = br.s.com, standing = br.mode === 'stand' && (!g.dm || g.dm.cons > 0.45);
    br.walkTo = null;
    if (standing) drive(g, com.x - d.post, com.vx, dt);
    if (d.queue && (Math.abs(com.x - d.post) < 12 || G.t - d.queueT > 4)) { var qa = d.queue, qo = Object.assign({}, d.queueO || {}, { now: true }); d.queue = null; d.queueO = null; D.act(d, qa, qo); }
    if (d.paceBack && G.t > d.paceBack) { d.paceBack = 0; d.post = d.home; }
    /* the slam: when the fists come down, the table takes it */
    if (d.pose === 'slam') {
      /* both fists up over his head, fast, then driven down onto the steel */
      if (!d.slamUp) { d.slamUp = true; ['L', 'R'].forEach(function (L2) { var p = g.parts['larm' + L2], hnd = g.parts['hand' + L2]; [p, hnd].forEach(function (q) { if (q && q.attached && !q.gone) B.setVelocity(q.body, { x: q.body.velocity.x, y: -9 }); }); }); }
      if (!d.slammed && d.poseT > 0.45) {
        ['L', 'R'].forEach(function (L2) { var p = g.parts['larm' + L2], hnd = g.parts['hand' + L2]; [p, hnd].forEach(function (q) { if (q && q.attached && !q.gone) B.setVelocity(q.body, { x: q.body.velocity.x * 0.5, y: Math.max(q.body.velocity.y, 11) }); }); });
      }
      if (!d.slammed && d.poseT > 0.55) { d.slammed = true; d.slamAt = G.t; var hp = g.parts.handR.attached && !g.parts.handR.gone ? g.parts.handR.body.position : com; T.slam(clamp(hp.x, T.cx - T.hwF + 10, T.cx + T.hwF - 10), T.yF + 6, 1.15); if (TR.sfx) slamSound(hp.x); if (TR.cam) TR.cam.kick(5); }
      if (d.poseT > 1.45) D.setPose(d, 'table');
    }
    /* the coffee: a sip, then back on the table */
    if (d.pose === 'mug' && d.sipDue && G.t > d.sipDue) { d.sip = Math.min(1.4, (d.sip || 0) + dt * 0.9); if (d.sip >= 1.4) { d.sipDue = 0; d.sip = 0; if (G.t - d.actT > 0) { T.props.mug.held = null; d.held = null; D.setPose(d, 'cross'); } } }
    if (d.giveDue && G.t > d.giveDue) { d.giveDue = 0; var cup = T.props.cup; cup.spilt = false; cup.fresh = 0.01; cup.u = -0.12 + rnd(-0.1, 0.1); cup.v = 0.62; if (TR.syn) { var Y = TR.syn, ac = Y.ctx(); if (ac) Y.noise(Y.room(T.cx), ac.currentTime, 0.3, 'bandpass', 1400, 600, 0.8, 0.08, 0.04); } setTimeout(function () { if (d.pose === 'reach') D.setPose(d, 'cross'); }, 500); }
    if (d.recDue && G.t > d.recDue) { d.recDue = 0; T.recorder(d.recTo); click(T.at('rec').x); setTimeout(function () { if (d.pose === 'reach') D.setPose(d, 'cross'); }, 400); }
    if (d.knockDue && Math.abs(com.x - d.post) < 12 * S) { d.knockDue = false; D.setPose(d, 'knock'); d.knockT = G.t; knockGlass(room.mirror.x1 - 20); }
    if (d.pose === 'knock' && G.t - (d.knockT || 0) > 1.1) { D.setPose(d, 'cross'); d.post = d.home; d.lookAt = 'you'; }
    if (d.act === 'point' && d.poseT > 1.6) { D.setPose(d, 'cross'); d.act = null; }
    if (d.pose === 'pen' && d.poseT > 2.4) { D.setPose(d, 'table'); d.held = null; }
    /* the legend's tap on the 38: three, and a pause, and three */
    if (d.pose === 'pen' && d.tapT && G.t - d.tapT < 2.4 && TR.syn && Math.floor((G.t - d.tapT) * 6) !== d.tapN) { d.tapN = Math.floor((G.t - d.tapT) * 6); if (d.tapN % 4 !== 3) { var Y0 = TR.syn, ac0 = Y0.ctx(); if (ac0) Y0.noise(Y0.room(T.cx), ac0.currentTime, 0.02, 'bandpass', 1300, 900, 2, 0.05, 0.001); } }
    if ((d.pose === 'glasses' || d.pose === 'ring' || d.pose === 'badge' || d.pose === 'watch' || d.pose === 'temples' || d.pose === 'knuckles' || d.pose === 'pendant') && d.poseT > 2.2 && !d.quitting && !(d.visionT && G.t - d.visionT < 3.2)) D.setPose(d, 'cross');
    if (d.pose === 'heave' && d.poseT > 1.7) { D.setPose(d, d.hurtBack ? 'back' : 'cross'); }
    if (d.pose === 'back' && d.poseT > 2.6) D.setPose(d, 'cross');
  }
  function drive(g, e, vx, dt) {
    var top = Math.abs(e) > 60 ? 1.05 : 0.75;
    var n = Math.min(4, dt * 60), vt = clamp(-e * 0.03, -top, top), a = clamp((vt - vx) * 0.2, -0.06, 0.06) * n;
    if (Math.abs(e) < 3 * S && Math.abs(vx) < 0.05) return;
    if (Math.abs(a) < 1e-4) return;
    for (var i = 0; i < g.list.length; i++) { var p = g.list[i]; if (!p.attached || p.gone || p.removed) continue; var v = p.body.velocity; B.setVelocity(p.body, { x: v.x + a, y: v.y }); }
  }
  function slamSound(x) {
    var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(x), t = ac.currentTime + 0.004;
    /* a fist on a steel table: the hit, the table ringing under it, the room after */
    Y.noise(o, t, 0.12, 'lowpass', 1800, 300, 0.7, 0.9, 0.001); Y.tone(o, t, 0.5, 'sine', 120, 70, 0.4, 0.001);
    Y.tone(o, t, 1.4, 'triangle', 612, 600, 0.05, 0.002); Y.tone(o, t, 1.1, 'triangle', 1387, 1380, 0.025, 0.002); Y.tone(o, t, 0.9, 'sine', 2210, 2200, 0.012, 0.002);
    if (TR.sfx && TR.sfx.play) TR.sfx.play('step_metal', { x: x, gain: 0.5, rate: 0.55 });
  }
  function click(x) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(x), t = ac.currentTime; Y.noise(o, t, 0.02, 'highpass', 2000, 2000, 0.8, 0.3, 0.001); Y.tone(o, t + 0.01, 0.05, 'square', 900, 700, 0.03, 0.001); }
  function knockGlass(x) { var Y = TR.syn, ac = Y && Y.ctx(); if (!ac) return; var o = Y.room(x), t = ac.currentTime + 0.05; for (var i = 0; i < 3; i++) { var ti = t + i * 0.22; Y.noise(o, ti, 0.05, 'bandpass', 1800, 1200, 1.4, 0.35, 0.001); Y.tone(o, ti, 0.14, 'sine', 420, 380, 0.12, 0.001); } }
  D.knockGlass = knockGlass;
  D.slamSound = slamSound;

  /* ---------------- the clothes, part by part, in the part's own frame */
  function rr(ctx, x, y, w, h, r, col) { ctx.fillStyle = col; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); ctx.fill(); }
  function shade(hex, k) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g2 = (n >> 8) & 255, b = n & 255; var f = function (c) { return Math.round(clamp(c * (1 + k), 0, 255)); }; return 'rgb(' + f(r) + ',' + f(g2) + ',' + f(b) + ')'; }
  function tieAt(ctx, L, w, h, part) {
    var t = L.tie; if (!t) return;
    var lo = t.loose || 0;
    ctx.save();
    if (part === 'chest') {
      var ky = -h * 0.46 + lo * h * 0.14, kx = lo * w * 0.04;
      /* the open collar when it's loose: a V of throat */
      if (lo > 0.4) { ctx.fillStyle = 'rgba(0,0,0,0)'; }
      ctx.fillStyle = t.col; ctx.beginPath(); ctx.moveTo(kx - w * 0.055, ky); ctx.lineTo(kx + w * 0.055, ky); ctx.lineTo(kx + w * 0.04, ky + h * 0.08); ctx.lineTo(kx - w * 0.04, ky + h * 0.08); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(kx - w * 0.04, ky + h * 0.08); ctx.lineTo(kx + w * 0.04, ky + h * 0.08); ctx.lineTo(kx * 0.4 + w * 0.085, h * 0.52); ctx.lineTo(kx * 0.4 - w * 0.085, h * 0.52); ctx.closePath(); ctx.fill();
      pattern(ctx, t, kx, ky, w, h);
      ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(kx - w * 0.055, ky + h * 0.07, w * 0.11, h * 0.02);
    } else {
      ctx.fillStyle = t.col; ctx.beginPath(); ctx.moveTo(-w * 0.085, -h * 0.52); ctx.lineTo(w * 0.085, -h * 0.52); ctx.lineTo(w * 0.07, h * 0.05); ctx.lineTo(0, h * 0.18); ctx.lineTo(-w * 0.07, h * 0.05); ctx.closePath(); ctx.fill();
      pattern(ctx, t, 0, -h * 0.5, w, h);
    }
    ctx.restore();
  }
  function pattern(ctx, t, x, y, w, h) {
    ctx.save(); ctx.clip();
    if (t.pat === 'stripe') { ctx.strokeStyle = 'rgba(255,240,200,0.35)'; ctx.lineWidth = 0.6; for (var i = -6; i < 12; i++) { ctx.beginPath(); ctx.moveTo(x - w * 0.2, y + i * 2.2); ctx.lineTo(x + w * 0.2, y + i * 2.2 + 3); ctx.stroke(); } }
    else if (t.pat === 'dots') { ctx.fillStyle = 'rgba(255,240,200,0.4)'; for (var j = 0; j < 30; j++) ctx.fillRect(x - w * 0.1 + (j % 4) * w * 0.05, y + Math.floor(j / 4) * 2.2, 0.6, 0.6); }
    ctx.restore();
  }
  function badge(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#c9a646'; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s * 0.8, -s * 0.6); ctx.lineTo(s * 0.7, s * 0.4); ctx.lineTo(0, s); ctx.lineTo(-s * 0.7, s * 0.4); ctx.lineTo(-s * 0.8, -s * 0.6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a6e22'; ctx.beginPath(); ctx.arc(0, -s * 0.05, s * 0.32, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,230,0.55)'; ctx.fillRect(-s * 0.45, -s * 0.7, s * 0.3, s * 0.2);
    ctx.restore();
  }
  G.gear = function (ctx, g, p) {
    var d = g.det; if (!d) return;
    var L = d.p.look, dd = p.def, kind = p.kind;
    if (kind === 'head') { head(ctx, g, p, dd.r * S, d); return; }
    var w = (dd.wh ? dd.wh[0] : 8) * S, h = (dd.wh ? dd.wh[1] : 8) * S, J = L.jacket;
    if (kind === 'chest') {
      /* the collar: two points of the shirt either side of the knot */
      ctx.fillStyle = shade(L.shirt, 0.08);
      [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * w * 0.02, -h * 0.5); ctx.lineTo(sd * w * 0.17, -h * 0.5); ctx.lineTo(sd * w * 0.09, -h * 0.36); ctx.closePath(); ctx.fill(); });
      if (L.vest) { ctx.fillStyle = L.vest; ctx.beginPath(); ctx.moveTo(-w * 0.44, -h * 0.42); ctx.lineTo(-w * 0.12, -h * 0.42); ctx.lineTo(0, h * 0.1); ctx.lineTo(w * 0.12, -h * 0.42); ctx.lineTo(w * 0.44, -h * 0.42); ctx.lineTo(w * 0.46, h * 0.55); ctx.lineTo(-w * 0.46, h * 0.55); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 0.4; for (var v = -3; v < 8; v++) { ctx.beginPath(); ctx.moveTo(-w * 0.45, v * h * 0.09); ctx.lineTo(w * 0.45, v * h * 0.09); ctx.stroke(); } }
      tieAt(ctx, L, w, h, 'chest');
      if (L.suspenders) { ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-w * 0.32, -h * 0.5, w * 0.07, h); ctx.fillRect(w * 0.25, -h * 0.5, w * 0.07, h); }
      if (J) {
        /* the jacket: open down the front, lapels to the button */
        ctx.fillStyle = J;
        [-1, 1].forEach(function (sd) {
          ctx.beginPath(); ctx.moveTo(sd * w * 0.52, -h * 0.5); ctx.lineTo(sd * w * 0.16, -h * 0.5); ctx.lineTo(sd * w * 0.1, -h * 0.2); ctx.lineTo(sd * w * 0.06, h * 0.52); ctx.lineTo(sd * w * 0.52, h * 0.52); ctx.closePath(); ctx.fill();
          ctx.fillStyle = shade(J, 0.12); ctx.beginPath(); ctx.moveTo(sd * w * 0.16, -h * 0.5); ctx.lineTo(sd * w * 0.3, -h * 0.5); ctx.lineTo(sd * w * 0.2, -h * 0.05); ctx.lineTo(sd * w * 0.1, -h * 0.2); ctx.closePath(); ctx.fill(); ctx.fillStyle = J;
        });
        ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(-w * 0.1, -h * 0.2); ctx.lineTo(-w * 0.06, h * 0.52); ctx.moveTo(w * 0.1, -h * 0.2); ctx.lineTo(w * 0.06, h * 0.52); ctx.stroke();
        ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(-w * 0.42, h * 0.1, w * 0.18, 0.8);
        if (L.pinky) { ctx.fillStyle = '#e8e2c8'; ctx.beginPath(); ctx.moveTo(-w * 0.36, -h * 0.2); ctx.lineTo(-w * 0.26, -h * 0.2); ctx.lineTo(-w * 0.31, -h * 0.1); ctx.closePath(); ctx.fill(); }
        /* Dr. Halloway's tweed: a fleck here and there, the same ones every frame */
        if (L.tweed) { for (var tw = 0; tw < 22; tw++) { var tsd = tw % 2 ? 1 : -1, tx = tsd * w * (0.14 + ((tw * 37) % 36) / 100), ty = -h * 0.46 + (((tw * 53) % 97) / 100) * h * 0.96; ctx.fillStyle = tw % 3 ? shade(J, 0.22) : shade(J, -0.25); ctx.fillRect(tx, ty, 0.55, 0.55); } }
      } else {
        /* no jacket: a pocket with pens in it, and (most of them) the shoulder holster */
        ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-w * 0.38, -h * 0.22, w * 0.2, h * 0.16);
        ctx.fillStyle = '#1a1a1a'; ctx.fillRect(-w * 0.34, -h * 0.28, 0.8, h * 0.1); ctx.fillStyle = '#2a4a8a'; ctx.fillRect(-w * 0.28, -h * 0.27, 0.8, h * 0.09);
        if (L.holster) {
          ctx.strokeStyle = '#3b2716'; ctx.lineWidth = 1.5 * S * 0.6;
          ctx.beginPath(); ctx.moveTo(-w * 0.42, -h * 0.5); ctx.quadraticCurveTo(-w * 0.1, h * 0.1, w * 0.38, h * 0.3); ctx.moveTo(w * 0.42, -h * 0.5); ctx.lineTo(w * 0.4, h * 0.2); ctx.stroke();
          rr(ctx, w * 0.3, h * 0.0, w * 0.2, h * 0.36, 1.2, '#2b1c10'); ctx.fillStyle = '#111'; ctx.fillRect(w * 0.33, h * 0.02, w * 0.12, h * 0.1);
        }
      }
      /* the lawyer's: a gold chain on the open collar, a pocket square that matches nothing */
      if (L.chain) { ctx.strokeStyle = '#d9b040'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-w * 0.13, -h * 0.5); ctx.quadraticCurveTo(0, -h * 0.28, w * 0.13, -h * 0.5); ctx.stroke(); ctx.fillStyle = '#f3d35a'; ctx.beginPath(); ctx.arc(0, -h * 0.33, 0.9, 0, Math.PI * 2); ctx.fill(); }
      if (L.square && J) { ctx.fillStyle = '#f0c030'; ctx.beginPath(); ctx.moveTo(w * 0.24, -h * 0.2); ctx.lineTo(w * 0.31, -h * 0.28); ctx.lineTo(w * 0.36, -h * 0.2); ctx.closePath(); ctx.fill(); }
      /* coffee, thrown: down the front of him, still dripping */
      if (L.stain) { ctx.fillStyle = 'rgba(70,40,16,0.72)'; ctx.beginPath(); ctx.ellipse(-w * 0.1, -h * 0.1, w * 0.26, h * 0.2, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(w * 0.14, h * 0.18, w * 0.12, h * 0.28, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(-w * 0.02, h * 0.1, w * 0.05, h * 0.38); }
      if (L.badge === 'neck') { ctx.strokeStyle = '#9a9a92'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(-w * 0.12, -h * 0.5); ctx.lineTo(0, h * 0.05); ctx.lineTo(w * 0.12, -h * 0.5); ctx.stroke(); badge(ctx, 0, h * 0.12, 2.8 * S * 0.7); }
      if (L.lanyard) { ctx.strokeStyle = L.lanyard === 'CONSULTANT' ? '#8a2a6a' : '#2a4a8a'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-w * 0.14, -h * 0.5); ctx.lineTo(-w * 0.02, h * 0.3); ctx.lineTo(w * 0.14, -h * 0.5); ctx.stroke(); ctx.fillStyle = '#f0ede4'; ctx.fillRect(-w * 0.12, h * 0.28, w * 0.2, h * 0.2); ctx.fillStyle = '#3a3a3a'; ctx.fillRect(-w * 0.1, h * 0.31, w * 0.07, h * 0.08);
        if (typeof L.lanyard === 'string') { ctx.fillStyle = L.lanyard === 'CONSULTANT' ? '#8a2a6a' : '#b2161c'; ctx.font = 'bold ' + (w * 0.045).toFixed(2) + 'px Arial'; ctx.textAlign = 'center'; ctx.fillText(L.lanyard, -w * 0.02, h * 0.45); } }
      /* stage 4b: the rookie's clip-on (the clip shows), the shine on a badge nobody's scuffed yet */
      if (L.tie && L.tie.clip) { ctx.fillStyle = '#c9ccd0'; ctx.fillRect(-w * 0.07, -h * 0.47, w * 0.14, h * 0.025); }
      if (L.shiny && L.badge === 'neck' && Math.sin(G.t * 1.7) > 0.93) { ctx.fillStyle = 'rgba(255,255,240,0.9)'; ctx.fillRect(-w * 0.03, h * 0.08, w * 0.05, w * 0.05); }
      /* the psychic's shawl over her shoulders, fringed, and the crystal on its chain */
      if (L.shawl) {
        ctx.fillStyle = L.shawl;
        [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * w * 0.08, -h * 0.52); ctx.quadraticCurveTo(sd * w * 0.58, -h * 0.56, sd * w * 0.6, -h * 0.1); ctx.lineTo(sd * w * 0.5, h * 0.3); ctx.quadraticCurveTo(sd * w * 0.32, h * 0.05, sd * w * 0.2, -h * 0.3); ctx.closePath(); ctx.fill(); });
        ctx.strokeStyle = shade(L.shawl, 0.3); ctx.lineWidth = 0.35; for (var fr = 0; fr < 6; fr++) [-1, 1].forEach(function (sd) { var fx = sd * w * (0.5 + fr * 0.012), fy = h * (0.22 + fr * 0.016); ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - sd * 0.4, fy + h * 0.08); ctx.stroke(); });
      }
      if (L.pendant) { ctx.strokeStyle = '#c9a646'; ctx.lineWidth = 0.35; ctx.beginPath(); ctx.moveTo(-w * 0.12, -h * 0.5); ctx.quadraticCurveTo(0, -h * 0.1, w * 0.12, -h * 0.5); ctx.stroke(); var py = -h * 0.12, glow = d.visionT && G.t - d.visionT < 3.2 ? 0.9 : 0.35 + 0.15 * Math.sin(G.t * 2); ctx.fillStyle = 'rgba(150,230,255,' + glow.toFixed(2) + ')'; ctx.beginPath(); ctx.moveTo(0, py - 1.6); ctx.lineTo(1, py); ctx.lineTo(0, py + 2.2); ctx.lineTo(-1, py); ctx.closePath(); ctx.fill(); }
      /* the legend's trench coat: wide lapels over the jacket shape, the epaulettes */
      if (L.trench && J) { ctx.fillStyle = shade(J, -0.12); [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * w * 0.16, -h * 0.5); ctx.lineTo(sd * w * 0.42, -h * 0.46); ctx.lineTo(sd * w * 0.26, h * 0.12); ctx.lineTo(sd * w * 0.1, -h * 0.2); ctx.closePath(); ctx.fill(); ctx.fillRect(sd * w * 0.36 - w * 0.08, -h * 0.5, w * 0.16, h * 0.05); }); ctx.fillStyle = '#3a2a14'; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.arc(sd * w * 0.12, h * 0.28, 0.6, 0, Math.PI * 2); ctx.fill(); }); }
      /* the rookie's jacket a size too big: the shoulders stick out past his own */
      if (L.big && J) { ctx.fillStyle = J; [-1, 1].forEach(function (sd) { ctx.fillRect(sd > 0 ? w * 0.48 : -w * 0.6, -h * 0.5, w * 0.12, h * 0.3); }); }
      /* the polygraph tech's headphones, round her neck; Ms. Moreau's pearls */
      if (L.headphones) { ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(0, -h * 0.62, w * 0.26, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.fillStyle = '#2a2a2a'; [-1, 1].forEach(function (sd) { rr(ctx, sd * w * 0.26 - w * 0.07, -h * 0.52, w * 0.14, h * 0.13, 1, '#2a2a2a'); }); ctx.fillStyle = '#c3161c'; ctx.fillRect(w * 0.21, -h * 0.48, w * 0.1, h * 0.03); }
      if (L.pearls) { ctx.fillStyle = '#f2eee2'; for (var pr = 0; pr < 9; pr++) { var pa = Math.PI * (0.15 + pr * 0.0875); ctx.beginPath(); ctx.arc(Math.cos(pa) * w * 0.16, -h * 0.6 + Math.sin(pa) * h * 0.16, 0.55, 0, Math.PI * 2); ctx.fill(); } }
      return;
    }
    if (kind === 'uleg' && L.trench && L.jacket) {
      /* the coat's tails, to the knee */
      ctx.fillStyle = L.jacket; ctx.fillRect(-w * 0.62, -h * 0.55, w * 1.24, h * 0.95); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-w * 0.62, h * 0.32, w * 1.24, h * 0.08);
      return;
    }
    if (kind === 'abdomen') {
      if (L.vest) { ctx.fillStyle = L.vest; ctx.fillRect(-w * 0.46, -h * 0.5, w * 0.92, h * 0.78); }
      tieAt(ctx, L, w, h, 'abdomen');
      if (L.suspenders) { ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-w * 0.3, -h * 0.5, w * 0.07, h); ctx.fillRect(w * 0.23, -h * 0.5, w * 0.07, h); }
      if (J) {
        ctx.fillStyle = J; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * w * 0.04, -h * 0.5); ctx.lineTo(sd * w * 0.55, -h * 0.5); ctx.lineTo(sd * w * 0.56, h * 0.58); ctx.lineTo(sd * w * 0.02, h * 0.58); ctx.closePath(); ctx.fill(); });
        ctx.fillStyle = '#1a1a1a'; ctx.beginPath(); ctx.arc(w * 0.06, -h * 0.1, 0.9, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(w * 0.03, -h * 0.5); ctx.lineTo(w * 0.03, h * 0.58); ctx.stroke();
      }
      /* the trench, belted at the waist over everything, the end of the belt hanging */
      if (L.trench && J) { ctx.fillStyle = shade(J, -0.2); ctx.fillRect(-w * 0.58, h * 0.1, w * 1.16, h * 0.16); ctx.fillStyle = '#5a4a2a'; ctx.fillRect(-w * 0.05, h * 0.08, w * 0.12, h * 0.2); ctx.fillStyle = shade(J, -0.2); ctx.save(); ctx.translate(w * 0.1, h * 0.26); ctx.rotate(0.3); ctx.fillRect(0, 0, w * 0.06, h * 0.4); ctx.restore(); }
      return;
    }
    if (kind === 'pelvis') {
      ctx.fillStyle = '#1e140c'; ctx.fillRect(-w * 0.55, -h * 0.5, w * 1.1, 2.2 * S * 0.7);
      ctx.fillStyle = '#b9bcc0'; ctx.fillRect(-1.1 * S * 0.7, -h * 0.5 + 0.2, 2.2 * S * 0.7, 1.8 * S * 0.7);
      if (L.badge === 'belt') badge(ctx, w * 0.28, -h * 0.5 + 2 * S, 2.6 * S * 0.7);
      if (!L.holster) { rr(ctx, -w * 0.6, -h * 0.48, 3.4 * S * 0.7, 7 * S * 0.7, 1, '#1a120b'); ctx.fillStyle = '#0f0f10'; ctx.fillRect(-w * 0.58, -h * 0.5, 2.6 * S * 0.7, 2.4 * S * 0.7); }
      /* his keys, on a ring off the belt loop (gone, once you've got them) */
      if (!d.p.lawyer && !d.p.keysGone) { var kx = w * 0.46, ky = -h * 0.3, kr = 1.2 * S * 0.7; ctx.strokeStyle = '#9da2a4'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.arc(kx, ky, kr, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#b9bec0'; ctx.fillRect(kx - 0.3, ky + kr * 0.6, 0.6, kr * 2.4); ctx.fillStyle = '#c9a646'; ctx.fillRect(kx + 0.4, ky + kr * 0.6, 0.6, kr * 2); }
      if (J) { ctx.fillStyle = J; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * w * 0.04, -h * 0.5); ctx.lineTo(sd * w * 0.58, -h * 0.5); ctx.lineTo(sd * w * 0.6, -h * 0.12); ctx.lineTo(sd * w * 0.08, -h * 0.18); ctx.closePath(); ctx.fill(); }); }
      return;
    }
    if (kind === 'uarm') {
      /* stage 4c: a black band round his left sleeve. nobody asks */
      if (L.armband && p.side === 'L') { ctx.fillStyle = '#0b0b0c'; ctx.fillRect(-w * 0.58, -h * 0.05, w * 1.16, h * 0.24); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(-w * 0.58, -h * 0.05, w * 1.16, h * 0.03); }
      if (J) { rr(ctx, -w * 0.56, -h * 0.55, w * 1.12, h * 1.1, w * 0.4, J); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(-w * 0.1, -h * 0.5, w * 0.12, h); }
      else if (L.rolled) { ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(-w * 0.4, h * 0.1); ctx.lineTo(w * 0.4, h * 0.2); ctx.stroke(); }
      return;
    }
    if (kind === 'larm') {
      if (J) { rr(ctx, -w * 0.56, -h * 0.55, w * 1.12, h * 0.98, w * 0.4, J); ctx.fillStyle = shade(L.shirt, 0.05); ctx.fillRect(-w * 0.48, h * 0.38, w * 0.96, h * 0.1); }
      else if (L.rolled) {
        /* the sleeve rolled to the elbow, the forearm bare under it; a tattoo on some of them */
        rr(ctx, -w * 0.58, -h * 0.55, w * 1.16, h * 0.2, 1.5, shade(L.shirt, -0.06)); ctx.fillStyle = 'rgba(0,0,0,0.14)'; ctx.fillRect(-w * 0.58, -h * 0.4, w * 1.16, 0.7);
        if (L.tattoo && p.side > 0) { ctx.fillStyle = 'rgba(30,50,80,0.55)'; ctx.strokeStyle = 'rgba(30,50,80,0.55)'; ctx.lineWidth = 0.5; if (L.tattoo === 'MOM') { ctx.font = 'bold ' + (2.2 * S * 0.6).toFixed(1) + 'px Arial'; ctx.textAlign = 'center'; ctx.fillText('MOM', 0, h * 0.05); ctx.beginPath(); ctx.arc(-1.3, -h * 0.06, 1, 0, Math.PI * 2); ctx.arc(1.3, -h * 0.06, 1, 0, Math.PI * 2); ctx.fill(); } else if (L.tattoo === 'anchor') { ctx.beginPath(); ctx.moveTo(0, -h * 0.12); ctx.lineTo(0, h * 0.15); ctx.moveTo(-2, h * 0.08); ctx.quadraticCurveTo(0, h * 0.2, 2, h * 0.08); ctx.moveTo(-1.5, -h * 0.06); ctx.lineTo(1.5, -h * 0.06); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(0, -h * 0.15); ctx.lineTo(0.8, h * 0.12); ctx.lineTo(0, h * 0.18); ctx.lineTo(-0.8, h * 0.12); ctx.closePath(); ctx.fill(); } }
      }
      /* the watch on the left wrist */
      if (p.side > 0 && L.watch) { ctx.fillStyle = L.watch === 'gold' ? '#c9a646' : L.watch === 'black' ? '#151515' : '#9da2a5'; ctx.fillRect(-w * 0.52, h * 0.32, w * 1.04, h * 0.1); ctx.fillStyle = '#e8e4da'; ctx.beginPath(); ctx.arc(0, h * 0.37, w * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = L.watch === 'gold' ? '#c9a646' : '#6a6e70'; ctx.lineWidth = 0.4; ctx.stroke(); }
      /* her bangles: three on each wrist, and you hear them */
      if (L.bangles) { ['#c9a646', '#b0b4b8', '#c97a3a'].forEach(function (bc, bi) { ctx.fillStyle = bc; ctx.fillRect(-w * 0.55, h * (0.28 + bi * 0.06), w * 1.1, h * 0.035); }); }
      return;
    }
    if (kind === 'hand') {
      /* a pale band where a wedding ring used to be (the exes, both of them) */
      if (L.tan && p.side > 0) { ctx.fillStyle = 'rgba(255,236,214,0.55)'; ctx.fillRect(-w * 0.2, h * 0.1, w * 0.18, h * 0.1); return; }
      if (L.ring && p.side > 0) { ctx.fillStyle = '#c9a646'; ctx.fillRect(-w * 0.2, h * 0.1, w * 0.18, h * 0.1); }
      if (L.pinky && p.side < 0) { ctx.fillStyle = '#c9a646'; ctx.fillRect(w * 0.2, h * 0.12, w * 0.16, h * 0.12); ctx.fillStyle = '#7a1a1a'; ctx.fillRect(w * 0.24, h * 0.13, w * 0.08, h * 0.06); }
      return;
    }
  };
  /* the head: hair, the moustache, glasses, the cigarette he isn't smoking */
  function head(ctx, g, p, r, d) {
    var L = d.p.look, hr = L.hair, col = hr.col, grayc = '#a19c94';
    var mix = function (k) { return k > 0.66 ? grayc : k > 0.33 ? shade(col, 0.35) : col; };
    var top = mix(hr.gray * 0.8), sides = mix(Math.min(1, hr.gray * 1.3));
    ctx.save();
    var st = hr.style;
    if (st !== 'bald') {
      ctx.fillStyle = top;
      ctx.beginPath();
      if (st === 'buzz') { ctx.arc(0, 0, r * 1.01, Math.PI * 1.08, Math.PI * 1.92); ctx.quadraticCurveTo(0, -r * 0.62, -r * 0.94, -r * 0.36); }
      else if (st === 'slick') { ctx.moveTo(-r * 1.04, -r * 0.2); ctx.quadraticCurveTo(-r * 1.1, -r * 1.12, 0, -r * 1.13); ctx.quadraticCurveTo(r * 1.1, -r * 1.12, r * 1.04, -r * 0.2); ctx.quadraticCurveTo(r * 0.7, -r * 0.62, 0, -r * 0.66); ctx.quadraticCurveTo(-r * 0.7, -r * 0.62, -r * 1.04, -r * 0.2); }
      else if (st === 'flat') { ctx.moveTo(-r * 1.02, -r * 0.3); ctx.lineTo(-r * 0.92, -r * 1.12); ctx.lineTo(r * 0.92, -r * 1.12); ctx.lineTo(r * 1.02, -r * 0.3); ctx.quadraticCurveTo(0, -r * 0.62, -r * 1.02, -r * 0.3); }
      else if (st === 'curly') { ctx.moveTo(-r * 1.02, -r * 0.24); ctx.quadraticCurveTo(-r * 1.08, -r * 1.12, 0, -r * 1.14); ctx.quadraticCurveTo(r * 1.08, -r * 1.12, r * 1.02, -r * 0.24); ctx.quadraticCurveTo(r * 0.7, -r * 0.58, 0, -r * 0.6); ctx.quadraticCurveTo(-r * 0.7, -r * 0.58, -r * 1.02, -r * 0.24); }
      else if (st === 'comb') { ctx.moveTo(-r * 1.0, -r * 0.2); ctx.quadraticCurveTo(-r * 1.04, -r * 0.6, -r * 0.8, -r * 0.7); ctx.lineTo(-r * 0.8, -r * 0.2); ctx.closePath(); ctx.moveTo(r * 1.0, -r * 0.2); ctx.quadraticCurveTo(r * 1.04, -r * 0.6, r * 0.8, -r * 0.7); ctx.lineTo(r * 0.8, -r * 0.2); ctx.closePath(); }
      else { /* crop, bun, pony, long */ ctx.moveTo(-r * 1.04, -r * 0.1); ctx.quadraticCurveTo(-r * 1.1, -r * 1.12, 0, -r * 1.12); ctx.quadraticCurveTo(r * 1.1, -r * 1.12, r * 1.04, -r * 0.1); ctx.quadraticCurveTo(r * 0.85, -r * 0.5, r * 0.3, -r * 0.6); ctx.quadraticCurveTo(-r * 0.4, -r * 0.7, -r * 1.04, -r * 0.1); }
      ctx.fill();
      if (st === 'curly') { for (var i = 0; i <= 10; i++) { var a = Math.PI * (1.0 + i * 0.1), cr = r * (0.17 + (i % 3) * 0.03); ctx.beginPath(); ctx.arc(Math.cos(a) * r * 1.0, Math.sin(a) * r * 1.0 - (i > 0 && i < 10 ? r * 0.04 : 0), cr, 0, Math.PI * 2); ctx.fill(); } ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 0.4; for (i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-r * 0.6 + (i % 5) * r * 0.3, -r * (0.8 + Math.floor(i / 5) * 0.18), r * 0.1, 0, Math.PI * 1.4); ctx.stroke(); } }
      if (st === 'comb') { ctx.strokeStyle = top; ctx.lineWidth = 0.5; for (i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-r * 0.8, -r * (0.66 + i * 0.05)); ctx.quadraticCurveTo(0, -r * (1.02 - i * 0.02), r * 0.7, -r * (0.72 + i * 0.04)); ctx.stroke(); } }
      if (st === 'slick') { ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.98); ctx.quadraticCurveTo(0, -r * 1.06, r * 0.5, -r * 0.95); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(-r * 0.4, -r * 0.68); ctx.lineTo(-r * 0.5, -r * 1.08); ctx.stroke(); }
      if (st === 'bun') { ctx.beginPath(); ctx.arc(0, -r * 1.22, r * 0.34, 0, Math.PI * 2); ctx.fill(); }
      if (st === 'pony') { ctx.beginPath(); ctx.moveTo(r * 0.7, -r * 0.8); ctx.quadraticCurveTo(r * 1.5, -r * 0.2, r * 1.1, r * 1.1); ctx.quadraticCurveTo(r * 1.0, r * 0.2, r * 0.6, -r * 0.6); ctx.fill(); }
      if (st === 'long') { ctx.fillRect(-r * 1.12, -r * 0.4, r * 0.24, r * 1.5); ctx.fillRect(r * 0.88, -r * 0.4, r * 0.24, r * 1.5); }
      /* the sides, greyer, over the ears' tops */
      ctx.fillStyle = sides; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * r * 1.02, -r * 0.42); ctx.quadraticCurveTo(sd * r * 1.08, -r * 0.1, sd * r * 0.95, r * 0.1); ctx.lineTo(sd * r * 0.86, -r * 0.3); ctx.closePath(); ctx.fill(); });
    } else {
      ctx.fillStyle = sides; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * r * 1.02, -r * 0.46); ctx.quadraticCurveTo(sd * r * 1.08, -r * 0.1, sd * r * 0.94, r * 0.12); ctx.lineTo(sd * r * 0.84, -r * 0.34); ctx.closePath(); ctx.fill(); });
      ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.beginPath(); ctx.ellipse(-r * 0.3, -r * 0.78, r * 0.32, r * 0.12, -0.3, 0, Math.PI * 2); ctx.fill();
    }
    /* the face hair */
    var fc = mix(hr.gray), f = L.facial;
    if (f === 'stubble' || f === 'beard' || f === 'goatee') {
      ctx.fillStyle = f === 'stubble' ? 'rgba(40,30,24,0.22)' : fc;
      ctx.globalAlpha = f === 'beard' ? 0.92 : f === 'goatee' ? 0.95 : 1;
      ctx.beginPath();
      if (f === 'goatee') { ctx.ellipse(0, r * 0.72, r * 0.2, r * 0.18, 0, 0, Math.PI * 2); }
      else { ctx.moveTo(-r * 0.92, r * 0.05); ctx.quadraticCurveTo(-r * 0.8, r * 0.95, 0, r * 1.02); ctx.quadraticCurveTo(r * 0.8, r * 0.95, r * 0.92, r * 0.05); ctx.lineTo(r * 0.62, r * 0.12); ctx.quadraticCurveTo(r * 0.5, r * 0.62, r * 0.18, r * 0.62); ctx.lineTo(-r * 0.18, r * 0.62); ctx.quadraticCurveTo(-r * 0.5, r * 0.62, -r * 0.62, r * 0.12); ctx.closePath(); }
      ctx.fill(); ctx.globalAlpha = 1;
      if (f === 'stubble') { ctx.fillStyle = 'rgba(30,22,18,0.25)'; var R0 = G.srand(d.p.last.length * 3.1); for (i = 0; i < 40; i++) ctx.fillRect((R0() - 0.5) * r * 1.4, r * (0.25 + R0() * 0.7), 0.3, 0.3); }
    }
    if (f === 'stache' || f === 'walrus' || f === 'goatee' || f === 'beard') {
      var big = f === 'walrus' ? 1.3 : 1;
      ctx.fillStyle = fc; ctx.beginPath(); ctx.moveTo(-r * 0.3 * big, r * 0.43 + (big - 1) * r * 0.1); ctx.quadraticCurveTo(-r * 0.2, r * 0.3, 0, r * 0.34); ctx.quadraticCurveTo(r * 0.2, r * 0.3, r * 0.3 * big, r * 0.43 + (big - 1) * r * 0.1); ctx.quadraticCurveTo(r * 0.15, r * 0.4, 0, r * 0.4); ctx.quadraticCurveTo(-r * 0.15, r * 0.4, -r * 0.3 * big, r * 0.43 + (big - 1) * r * 0.1); ctx.fill();
    }
    /* glasses: wire rims or heavy black ones */
    if (L.glasses) {
      var thick = L.glasses === 'thick';
      ctx.strokeStyle = thick ? '#141414' : '#8d8a80'; ctx.lineWidth = thick ? 0.9 : 0.45;
      for (var e = -1; e <= 1; e += 2) { if (thick) { ctx.strokeRect(e * r * 0.36 - r * 0.21, -r * 0.24, r * 0.42, r * 0.25); } else { ctx.beginPath(); ctx.ellipse(e * r * 0.36, -r * 0.12, r * 0.21, r * 0.14, 0, 0, Math.PI * 2); ctx.stroke(); } }
      ctx.beginPath(); ctx.moveTo(-r * 0.15, -r * 0.14); ctx.quadraticCurveTo(0, -r * 0.2, r * 0.15, -r * 0.14); ctx.moveTo(-r * 0.57, -r * 0.14); ctx.lineTo(-r * 0.95, -r * 0.1); ctx.moveTo(r * 0.57, -r * 0.14); ctx.lineTo(r * 0.95, -r * 0.1); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-r * 0.48, -r * 0.2, r * 0.08, r * 0.03); ctx.fillRect(r * 0.24, -r * 0.2, r * 0.08, r * 0.03);
    }
    /* sunglasses pushed up on the combover, indoors, at night */
    if (L.shades) { ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.ellipse(-r * 0.32, -r * 0.82, r * 0.24, r * 0.12, -0.1, 0, Math.PI * 2); ctx.ellipse(r * 0.32, -r * 0.82, r * 0.24, r * 0.12, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#c9a646'; ctx.lineWidth = 0.4; ctx.beginPath(); ctx.moveTo(-r * 0.08, -r * 0.84); ctx.lineTo(r * 0.08, -r * 0.84); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-r * 0.42, -r * 0.88, r * 0.1, r * 0.03); }
    if (L.cig && (G.t < (d.cigT || 0) || d.p.tell.vis === 'cig' && d.mood === 'nervous')) { ctx.fillStyle = '#ece8dc'; ctx.save(); ctx.translate(r * 0.16, r * 0.5); ctx.rotate(0.18); ctx.fillRect(0, -0.5, r * 0.42, 1); ctx.fillStyle = '#c98a3c'; ctx.fillRect(0, -0.5, r * 0.1, 1); ctx.restore(); }
    /* stage 4b. the rookie's moustache (an attempt) */
    if (f === 'pencil') { ctx.strokeStyle = fc; ctx.globalAlpha = 0.7; ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(-r * 0.24, r * 0.38); ctx.quadraticCurveTo(0, r * 0.3, r * 0.24, r * 0.38); ctx.stroke(); ctx.globalAlpha = 1; }
    /* the psychic's scarf over her hair, knotted at the side, and her hoops */
    if (L.headscarf) { ctx.fillStyle = L.headscarf; ctx.beginPath(); ctx.moveTo(-r * 1.1, -r * 0.2); ctx.quadraticCurveTo(-r * 1.16, -r * 1.2, 0, -r * 1.2); ctx.quadraticCurveTo(r * 1.16, -r * 1.2, r * 1.1, -r * 0.2); ctx.quadraticCurveTo(0, -r * 0.62, -r * 1.1, -r * 0.2); ctx.fill(); ctx.fillStyle = shade(L.headscarf, -0.25); ctx.beginPath(); ctx.ellipse(r * 1.08, -r * 0.35, r * 0.2, r * 0.14, 0.6, 0, Math.PI * 2); ctx.fill(); ctx.fillRect(r * 1.0, -r * 0.3, r * 0.12, r * 0.6); ctx.fillStyle = 'rgba(255,230,150,0.5)'; for (var dot = 0; dot < 7; dot++) ctx.fillRect(-r * 0.8 + dot * r * 0.27, -r * (0.92 - (dot % 2) * 0.12), 0.6, 0.6); }
    if (L.hoops) { ctx.strokeStyle = '#d9b040'; ctx.lineWidth = 0.55; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.arc(sd * r * 1.0, r * 0.3, r * 0.17, 0, Math.PI * 2); ctx.stroke(); }); }
    if (L.pearlEar) { ctx.fillStyle = '#f2eee2'; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.arc(sd * r * 0.98, r * 0.12, 0.7, 0, Math.PI * 2); ctx.fill(); }); }
    /* the legend's reading glasses, halfway down his nose, on a chain */
    if (L.readers) { ctx.strokeStyle = '#b9a87a'; ctx.lineWidth = 0.45; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(sd * r * 0.16, r * 0.02); ctx.lineTo(sd * r * 0.54, r * 0.02); ctx.quadraticCurveTo(sd * r * 0.5, r * 0.18, sd * r * 0.35, r * 0.18); ctx.quadraticCurveTo(sd * r * 0.2, r * 0.18, sd * r * 0.16, r * 0.02); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(-r * 0.54, r * 0.02); ctx.quadraticCurveTo(-r * 0.9, r * 0.7, -r * 0.6, r * 1.3); ctx.moveTo(r * 0.54, r * 0.02); ctx.quadraticCurveTo(r * 0.9, r * 0.7, r * 0.6, r * 1.3); ctx.stroke(); }
    /* the polygraph tech blows a bubble now and then */
    if (d.bubbleT && G.t - d.bubbleT < 1.6) { var bk = G.t - d.bubbleT, bsz = bk < 1.2 ? r * 0.35 * bk / 1.2 : 0; if (bsz > 0.4) { ctx.fillStyle = 'rgba(255,140,190,0.9)'; ctx.beginPath(); ctx.arc(r * 0.05, r * 0.55, bsz, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-bsz * 0.3, r * 0.55 - bsz * 0.5, bsz * 0.25, bsz * 0.2); } else if (bk >= 1.2 && TR.syn && !d.popped) { d.popped = true; var Y1 = TR.syn, ac1 = Y1.ctx(); if (ac1) Y1.noise(Y1.room(BODY.com(g).x), ac1.currentTime, 0.03, 'highpass', 1200, 1200, 1, 0.06, 0.001); } if (bk < 0.2) d.popped = false; }
    /* the fedora goes on last, and stays on indoors */
    if (L.fedora) { ctx.fillStyle = L.fedora; ctx.beginPath(); ctx.ellipse(0, -r * 0.82, r * 1.45, r * 0.24, 0, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(-r * 0.86, -r * 0.84); ctx.quadraticCurveTo(-r * 0.92, -r * 1.62, -r * 0.3, -r * 1.58); ctx.quadraticCurveTo(0, -r * 1.42, r * 0.3, -r * 1.58); ctx.quadraticCurveTo(r * 0.92, -r * 1.62, r * 0.86, -r * 0.84); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1a1410'; ctx.fillRect(-r * 0.88, -r * 1.06, r * 1.76, r * 0.18); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(-r * 0.7, -r * 1.5, r * 0.3, r * 0.4); }
    ctx.restore();
  }
  /* what's in their hands, over everything of theirs */
  G.gearOver = function (ctx, g) { var d = g.det; if (!d || g.cleared) return; held(ctx, d); };
  function held(ctx, d) {
    var g = d.g, hr = g.parts.handR, hl = g.parts.handL;
    var a = hr && hr.attached && !hr.gone ? hr.body.position : null, b = hl && hl.attached && !hl.gone ? hl.body.position : null;
    if (d.held === 'mug' && a) T.mug(ctx, a.x, a.y + 5, 0.95, 1);
    if (d.held === 'file' && a && b) {
      /* the file, open, held up in front of him, the photo clipped inside the cover */
      var cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2 - 2, w = Math.max(20, Math.abs(a.x - b.x) + 14);
      ctx.fillStyle = '#d4c49a'; ctx.fillRect(cx - w / 2 - 2, cy - 15, w / 2, 19); ctx.fillStyle = '#c9b98f'; ctx.fillRect(cx, cy - 15, w / 2 + 2, 19);
      ctx.fillStyle = '#efece3'; ctx.fillRect(cx - w / 2, cy - 13.5, w / 2 - 1.5, 16); ctx.fillRect(cx + 1, cy - 13.5, w / 2 - 1, 16);
      ctx.fillStyle = 'rgba(30,30,30,0.5)'; for (var i = 0; i < 6; i++) { ctx.fillRect(cx - w / 2 + 2, cy - 11 + i * 2.3, w / 2 - 6 - (i % 2) * 3, 0.5); ctx.fillRect(cx + 3, cy - 11 + i * 2.3, w / 2 - 6 - (i % 3), 0.5); }
      ctx.fillStyle = '#2a2622'; ctx.fillRect(cx + 3, cy - 12.5, 6, 6);
    }
    /* his briefcase: tan vinyl, brass clasps, a sticker from the Palace */
    if (d.held === 'case' && a) { var bx = a.x - 7, by = a.y + 2; ctx.fillStyle = '#8a6a3a'; ctx.fillRect(bx, by, 14, 10); ctx.fillStyle = '#6e5228'; ctx.fillRect(bx, by, 14, 1.4); ctx.strokeStyle = '#3a2a14'; ctx.lineWidth = 0.6; ctx.strokeRect(bx, by, 14, 10); ctx.fillStyle = '#d9b040'; ctx.fillRect(bx + 2.5, by + 1.6, 2, 1.2); ctx.fillRect(bx + 9.5, by + 1.6, 2, 1.2); ctx.fillStyle = '#c3161c'; ctx.beginPath(); ctx.arc(bx + 10, by + 6.5, 1.6, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#3a2a14'; ctx.beginPath(); ctx.moveTo(a.x - 2, by); ctx.quadraticCurveTo(a.x, by - 3, a.x + 2, by); ctx.stroke(); }
    if (d.held === 'pen' && a) { ctx.strokeStyle = '#1c2a4a'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x - 1, a.y + 1); ctx.lineTo(a.x + 2, a.y + 9); ctx.stroke(); }
    /* the rights, on a card worn soft at the corners */
    if (d.held === 'card' && a && b) { var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - 1; ctx.fillStyle = '#eee9da'; ctx.fillRect(mx - 5, my - 7, 10, 7); ctx.fillStyle = 'rgba(30,30,30,0.55)'; for (var ci = 0; ci < 4; ci++) ctx.fillRect(mx - 4, my - 6 + ci * 1.5, 8 - (ci % 2) * 2, 0.4); }
    if (d.pose === 'point' && a && d.poseW > 0.6) { ctx.fillStyle = G.flesh ? G.flesh.skinCol(g) : '#c8a080'; ctx.strokeStyle = 'rgba(14,8,6,0.62)'; ctx.lineWidth = 0.6; ctx.beginPath(); ctx.ellipse(a.x, a.y + 4.5, 1.5, 3.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    /* stage 4b. the rookie's index cards: a little stack, the top one with his question on it, numbered */
    if (d.held === 'cards' && a && b) { var kx = (a.x + b.x) / 2, ky = (a.y + b.y) / 2 - 2; ctx.fillStyle = '#d8d4c6'; ctx.fillRect(kx - 6.5, ky - 7.5, 12, 8); ctx.fillStyle = '#fbfaf4'; ctx.fillRect(kx - 6, ky - 8, 12, 8); ctx.fillStyle = 'rgba(200,40,40,0.7)'; ctx.fillRect(kx - 6, ky - 6.5, 12, 0.35); ctx.fillStyle = 'rgba(60,90,170,0.45)'; for (var li = 0; li < 4; li++) ctx.fillRect(kx - 6, ky - 5 + li * 1.3, 12, 0.25); ctx.fillStyle = '#1c2a4a'; ctx.font = '2.2px Arial'; ctx.fillText('#' + (1 + ((d.cardN = (d.cardN || 0)) % 14)), kx - 5.5, ky - 6.9); }
    /* a yellow legal pad (the psychiatrist writes; Ms. Moreau never looks down at hers) */
    if (d.held === 'pad' && b) { var px = b.x - 6, py = b.y - 4; ctx.fillStyle = '#e9d86a'; ctx.fillRect(px, py, 11, 14); ctx.fillStyle = '#7a1a1a'; ctx.fillRect(px, py, 11, 1.6); ctx.fillStyle = 'rgba(60,90,170,0.5)'; for (var pl = 0; pl < 7; pl++) ctx.fillRect(px + 0.5, py + 3 + pl * 1.5, 10, 0.25); ctx.fillStyle = 'rgba(30,30,30,0.55)'; for (pl = 0; pl < 4; pl++) ctx.fillRect(px + 1, py + 3.4 + pl * 1.5, 4 + (pl * 7 % 5), 0.35); if (a) { ctx.strokeStyle = '#1a1a1a'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(a.x + 1.5, a.y + 6); ctx.stroke(); } }
    /* her briefcase: black leather, one gold clasp, heavy with files that are all real */
    /* stage 4c: a gun, held on you: the muzzle's the dark hole in the middle of it */
    if (d.held === 'gun' && a) { var rv = d.p.vig; ctx.save(); ctx.translate(a.x, a.y - 2.5); ctx.fillStyle = '#141416'; if (rv) { ctx.beginPath(); ctx.arc(0, -1.2, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#2a2b2f'; for (var ch = 0; ch < 5; ch++) { var chA = ch / 5 * Math.PI * 2; ctx.beginPath(); ctx.arc(Math.cos(chA) * 2.1, -1.2 + Math.sin(chA) * 2.1, 0.55, 0, Math.PI * 2); ctx.fill(); } } else { ctx.fillRect(-2.6, -3.6, 5.2, 4.8); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(-2.6, -3.6, 5.2, 0.5); } ctx.fillStyle = '#020202'; ctx.beginPath(); ctx.arc(0, -1.2, 0.95, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#0c0c0e'; ctx.fillRect(-1.2, 0.6, 2.4, 3); ctx.restore(); }
    if (d.held === 'case2' && a) { var cx2 = a.x - 7.5, cy2 = a.y + 2; ctx.fillStyle = '#121214'; ctx.fillRect(cx2, cy2, 15, 10.5); ctx.fillStyle = '#26262a'; ctx.fillRect(cx2, cy2, 15, 1.2); ctx.fillStyle = '#d9b040'; ctx.fillRect(cx2 + 6.2, cy2 + 1.8, 2.6, 1.4); ctx.strokeStyle = '#121214'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(a.x - 2.2, cy2); ctx.quadraticCurveTo(a.x, cy2 - 3, a.x + 2.2, cy2); ctx.stroke(); }
    /* a tarot card held up between two fingers */
    if (d.held === 'tarot' && a) { ctx.save(); ctx.translate(a.x, a.y - 6); ctx.rotate(-0.12); ctx.fillStyle = '#f2e6c8'; ctx.fillRect(-3.5, -6, 7, 11); ctx.strokeStyle = '#7a4a1a'; ctx.lineWidth = 0.4; ctx.strokeRect(-3, -5.5, 6, 10); ctx.fillStyle = '#5a2a5a'; ctx.beginPath(); ctx.arc(0, -1.5, 1.6, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    /* the chart, torn off the machine: a long strip, the three lines on it */
    if (d.held === 'chart' && a && b) { var hx = Math.min(a.x, b.x) - 4, hw = Math.max(16, Math.abs(a.x - b.x) + 8), hy = Math.min(a.y, b.y) - 8; ctx.fillStyle = '#f4f0e2'; ctx.fillRect(hx, hy, hw, 9); ctx.strokeStyle = 'rgba(200,60,60,0.25)'; ctx.lineWidth = 0.2; for (var gx = 0; gx < hw; gx += 2) { ctx.beginPath(); ctx.moveTo(hx + gx, hy); ctx.lineTo(hx + gx, hy + 9); ctx.stroke(); } ['#1a2a8a', '#8a1a1a', '#1a6a2a'].forEach(function (lc, li2) { ctx.strokeStyle = lc; ctx.lineWidth = 0.35; ctx.beginPath(); for (var xx = 0; xx <= hw; xx += 1) { var yy = hy + 1.8 + li2 * 2.8 + Math.sin(xx * (0.7 + li2 * 0.4) + li2) * 0.7 * (xx % 9 < 2 ? 2 : 1); if (xx) ctx.lineTo(hx + xx, yy); else ctx.moveTo(hx + xx, yy); } ctx.stroke(); }); }
    /* while a vision lasts: a glow round her head that the camera can't see */
    if (d.visionT && G.t - d.visionT < 3.2) { var hd2 = g.parts.head; if (hd2 && hd2.attached && !hd2.gone) { var vp = hd2.body.position, vk = G.t - d.visionT, va = Math.min(1, vk * 2) * Math.min(1, (3.2 - vk) * 1.5); var gr = ctx.createRadialGradient(vp.x, vp.y, 2, vp.x, vp.y, 26); gr.addColorStop(0, 'rgba(190,150,255,' + (0.32 * va).toFixed(3) + ')'); gr.addColorStop(1, 'rgba(190,150,255,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(vp.x, vp.y, 26, 0, Math.PI * 2); ctx.fill(); } }
  }

  /* ---------------- the refrigerator. a body walks it in (nobody sees the body); this is what you see: an almond
     fridge, freezer on top, chrome handles, a beige trench coat over its shoulders, belted, a fedora, a badge on the
     lapel, three magnets that spell DET. it rocks when it means it; it shivers a little when it hums */
  D.drawFridges = function (ctx) {
    for (var i = 0; i < D.list.length; i++) {
      var d = D.list[i]; if (!d.p.fridge || !d.g || d.g.cleared) continue;
      var a = d.fa == null ? 1 : d.fa; if (a <= 0.01) continue;
      ctx.save(); if (d.g.xf) d.g.xf(ctx); ctx.globalAlpha = a;
      try { fridge(ctx, d); } catch (e) { G.err('fridge', e); }
      ctx.restore();
    }
  };
  function fridge(ctx, d) {
    var c = BODY.com(d.g), hum = d.talkUntil > G.t ? 0.5 : d.humUp && G.t - d.humUp < 2 ? 0.25 : 0;
    var rock = d.rockT && G.t - d.rockT < 0.9 ? Math.sin((G.t - d.rockT) * 14) * (0.9 - (G.t - d.rockT)) * 0.12 : 0;
    var x = c.x + (hum ? Math.sin(G.t * 70) * hum * 0.5 : 0), base = H + 4, top = 102, w = 54, hgt = base - top;
    ctx.translate(x, base); ctx.rotate(rock); ctx.translate(-x, -base);
    var L0 = x - w / 2;
    /* the box */
    var gr = ctx.createLinearGradient(L0, 0, L0 + w, 0); gr.addColorStop(0, '#d9d3c2'); gr.addColorStop(0.45, '#ece7da'); gr.addColorStop(1, '#c8c1ae');
    rr(ctx, L0, top, w, hgt, 5, gr);
    ctx.strokeStyle = 'rgba(40,34,24,0.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L0 + 5, top); ctx.lineTo(L0 + w - 5, top); ctx.quadraticCurveTo(L0 + w, top, L0 + w, top + 5); ctx.lineTo(L0 + w, base); ctx.moveTo(L0, base); ctx.lineTo(L0, top + 5); ctx.quadraticCurveTo(L0, top, L0 + 5, top); ctx.stroke();
    /* the seam between the freezer and the rest, and the door crack when it rocks (there's a light on in there) */
    var seam = top + hgt * 0.3; ctx.fillStyle = 'rgba(40,34,24,0.5)'; ctx.fillRect(L0 + 1, seam, w - 2, 1.2);
    var open = d.burstT ? Math.min(1, (G.t - d.burstT) * 3) : Math.abs(rock) > 0.04 ? 0.15 : 0;
    if (open > 0) { ctx.fillStyle = 'rgba(255,250,220,' + (0.5 + open * 0.4).toFixed(2) + ')'; ctx.fillRect(L0 + w - 2 - open * (w - 6), seam + 2, open * (w - 6), base - seam - 6); if (d.burstT) { ctx.fillStyle = '#f4f4f0'; ctx.fillRect(x - 13, seam + 14, 9, 16); ctx.fillStyle = '#3a6ab0'; ctx.fillRect(x - 13, seam + 18, 9, 4); ctx.fillStyle = '#fff6d8'; ctx.beginPath(); ctx.ellipse(x + 3, seam + 28, 3, 4, 0, 0, Math.PI * 2); ctx.fill(); } }
    /* handles: on the front, where a coat can't hide them */
    var hx = x + 8;
    ctx.fillStyle = '#b9bcc0'; ctx.fillRect(hx, top + 10, 2.2, hgt * 0.16); if (!d.burstT) ctx.fillRect(hx, seam + 10, 2.2, hgt * 0.3); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(hx + 0.4, top + 11, 0.6, hgt * 0.15); if (!d.burstT) ctx.fillRect(hx + 0.4, seam + 11, 0.6, hgt * 0.29);
    /* the magnets: D, E, T, and a drawing of a fridge somebody's kid did (on the door: gone with it when it blows open) */
    if (!d.burstT) {
      [['D', '#c3161c'], ['E', '#1a5ab0'], ['T', '#e0a020']].forEach(function (m, k) { ctx.fillStyle = m[1]; ctx.font = 'bold 6px Arial'; ctx.fillText(m[0], x - 12 + k * 6, seam + 22 + (k % 2) * 2); });
      var kx = x - 11, ky = seam + 30;
      ctx.fillStyle = '#fbfaf4'; ctx.fillRect(kx, ky, 10, 12); ctx.strokeStyle = '#3a3a8a'; ctx.lineWidth = 0.5; ctx.strokeRect(kx + 2, ky + 2, 5, 8); ctx.beginPath(); ctx.moveTo(kx + 2, ky + 4.5); ctx.lineTo(kx + 7, ky + 4.5); ctx.stroke(); ctx.fillStyle = '#c3161c'; ctx.beginPath(); ctx.arc(kx + 5, ky + 0.5, 1, 0, Math.PI * 2); ctx.fill();
    }
    /* the coat over its shoulders like a cape: hanging down both sides, open in front so the doors show. belted at the
       sides, the lapels turned back */
    var CO = '#9a8a66', CD = '#7e6f50';
    ctx.fillStyle = CO; [-1, 1].forEach(function (sd) { var ex = sd < 0 ? L0 - 3 : L0 + w + 3, inx = x + sd * 15; ctx.beginPath(); ctx.moveTo(x + sd * 12, top - 1); ctx.lineTo(ex - sd * 4, top - 1); ctx.quadraticCurveTo(ex, top, ex, top + 8); ctx.lineTo(ex + sd * 2, base - 18); ctx.lineTo(inx + sd * 4, base - 22); ctx.lineTo(inx, top + hgt * 0.42); ctx.closePath(); ctx.fill(); });
    ctx.fillStyle = CD; [-1, 1].forEach(function (sd) { ctx.beginPath(); ctx.moveTo(x + sd * 12, top - 1); ctx.lineTo(x + sd * 22, top + 3); ctx.lineTo(x + sd * 18, top + 32); ctx.lineTo(x + sd * 14, top + 18); ctx.closePath(); ctx.fill(); });
    var by = top + hgt * 0.5; ctx.fillStyle = CD; ctx.fillRect(L0 - 3, by, 15, 4.5); ctx.fillRect(L0 + w - 12, by, 15, 4.5); ctx.fillStyle = '#5a4a2a'; ctx.fillRect(L0 + w - 13, by - 0.5, 4, 5.5); ctx.fillStyle = CD; ctx.save(); ctx.translate(L0 + w - 7, by + 4); ctx.rotate(0.25); ctx.fillRect(0, 0, 2.5, 13); ctx.restore();
    ctx.fillStyle = CO; [-1, 1].forEach(function (sd) { ctx.fillRect(sd < 0 ? L0 - 5 : L0 + w - 1, top + 2, 6, 3); });
    /* the badge on the lapel (unless somebody's taken it) */
    if (d.p.look.badge) { ctx.fillStyle = '#d9b040'; var bx = x - 18, bdy = top + 16; ctx.beginPath(); ctx.moveTo(bx, bdy - 3.5); ctx.lineTo(bx + 3, bdy - 2); ctx.lineTo(bx + 2.6, bdy + 2); ctx.lineTo(bx, bdy + 4); ctx.lineTo(bx - 2.6, bdy + 2); ctx.lineTo(bx - 3, bdy - 2); ctx.closePath(); ctx.fill(); if (Math.sin(G.t * 1.3) > 0.95) { ctx.fillStyle = 'rgba(255,255,240,0.9)'; ctx.fillRect(bx - 1, bdy - 1.5, 1.5, 1.5); } }
    /* the fedora */
    ctx.fillStyle = '#4a4038'; ctx.beginPath(); ctx.ellipse(x - 2, top - 1, 24, 4.2, -0.04, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 17, top - 2); ctx.quadraticCurveTo(x - 18, top - 19, x - 7, top - 18); ctx.quadraticCurveTo(x - 2, top - 15, x + 3, top - 18); ctx.quadraticCurveTo(x + 14, top - 19, x + 13, top - 2); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#1a1410'; ctx.fillRect(x - 17, top - 7, 30, 3.2);
    /* when it "speaks", the little green light on the front comes on */
    ctx.fillStyle = hum ? 'rgba(90,255,120,0.9)' : 'rgba(40,90,50,0.6)'; ctx.beginPath(); ctx.arc(x - 6, top + 8, 1.1, 0, Math.PI * 2); ctx.fill();
  }
  /* their hands again, over the table, when they're on it */
  D.drawOver = function (ctx) {
    for (var i = 0; i < D.list.length; i++) {
      var d = D.list[i], g = d.g; if (!g || g.cleared || d.over < 0.5 || !G.rend || !G.rend.drawForearm || d.p.fridge) continue;
      ctx.save(); if (g.xf) g.xf(ctx);
      try { G.rend.drawForearm(ctx, g, 'L'); G.rend.drawForearm(ctx, g, 'R'); held(ctx, d); } catch (e) { G.err('det.over', e); }
      ctx.restore();
    }
  };

  /* ---------------- their heads, when whatever is running them stops (the exploding-head ending) */
  D.burst = function (d) {
    if (!d || !d.g || d.g.cleared || !d.g.alive) return false;
    /* the refrigerator doesn't have a head. its door blows open, the light inside goes out, the milk goes over */
    if (d.p.fridge) {
      if (d.burstT) return false;
      d.burstT = G.t; d.mood = 'shocked'; var fc = BODY.com(d.g);
      room.flash(fc.x, 160, 0.7, '255,250,220', 260); if (TR.cam) TR.cam.kick(6);
      var Yb = TR.syn, acb = Yb && Yb.ctx(); if (acb) { var ob = Yb.room(fc.x); Yb.noise(ob, acb.currentTime, 0.4, 'lowpass', 900, 200, 1, 0.22, 0.01); Yb.tone(ob, acb.currentTime + 0.05, 1.4, 'sawtooth', 58, 22, 0.05, 0.3); }
      var qb = T.uv(fc.x, T.yF); for (var mi = 0; mi < 14; mi++) T.blood.push({ u: clamp(qb.u + rnd(-0.3, 0.3), -0.95, 0.95), v: rnd(0, 0.4), r: rnd(0.8, 3), a: 0.8, milk: true });
      return true;
    }
    var g = d.g, hd = g.parts.head; if (hd.gone || !hd.attached) return false;
    var hp = hd.body.position;
    d.mood = 'shocked';
    /* the gore code's own way a skull comes apart (a slug's worth, from inside, going up) */
    var dir = { x: rnd(-0.35, 0.35), y: -1 };
    try { G.dmg.shot(g, hd, { lx: 0, ly: -1, wx: hp.x, wy: hp.y, dir: dir, size: 2.4, energy: 3400, exit: true, src: 'his own head', srcKind: 'bullet', what: 'head burst from the inside', painK: 3, bleedK: 2, boneK: 3, powder: false }); } catch (e) { G.err('burst', e); }
    /* and if that somehow left it on, it comes off anyway */
    if (!hd.gone && G.dmg && G.dmg.gibPart) { try { G.dmg.gibPart(g, hd, dir, null); } catch (e) { G.err('burst2', e); } }
    room.flash(hp.x, hp.y, 0.9, '255,60,40', 220);
    if (TR.cam) TR.cam.kick(9);
    var q = T.uv(hp.x, T.yF);
    /* what comes down on the table, a beat after: spatter first, then it keeps coming from where his head was */
    for (var i = 0; i < 30; i++) (function (k) { setTimeout(function () { T.blood.push({ u: clamp(q.u + rnd(-0.55, 0.55), -0.98, 0.98), v: rnd(0, 0.75) * (k < 20 ? 1 : 0.3), r: rnd(0.4, k < 20 ? 2.6 : 4.2), a: rnd(0.5, 0.95) }); }, 120 + k * (k < 20 ? 25 : 160)); })(i);
    setTimeout(function () { slump(d); }, 90);
    return true;
  };
  /* and what's left of him goes forward over the table: his chest on the edge of it, his arms out across it */
  function slump(d) {
    var g = d.g; if (!g || g.cleared) return;
    var ch = g.parts.chest; if (!ch || ch.gone || !ch.attached) return;
    var cx = clamp(ch.body.position.x, T.cx - T.hwF + 20, T.cx + T.hwF - 20), pins = [];
    var pin = function (part, lx, ly, wx, wy, k) {
      if (!part || part.gone || !part.attached) return;
      var c = M.Constraint.create({ pointA: { x: wx, y: wy }, bodyB: part.body, pointB: { x: lx, y: ly }, length: 0, stiffness: k, damping: 0.12, render: { visible: false } });
      M.World.add(engine.world, c); pins.push(c);
    };
    pin(ch, 0, -ch.def.wh[1] * S * 0.35, cx, T.yF - 8, 0.06);
    var a = T.pt(T.uv(cx - 30, T.yF).u, 0.1), b = T.pt(T.uv(cx + 30, T.yF).u, 0.1);
    pin(g.parts.handR, 0, 0, a.x, a.y, 0.03); pin(g.parts.handL, 0, 0, b.x, b.y, 0.03);
    d.pins = pins; d.slumped = true;
  }
  var clear0 = D.clear;
  D.clear = function () { for (var i = 0; i < D.list.length; i++) { var d = D.list[i]; if (d.pins) d.pins.forEach(function (c) { try { M.World.remove(engine.world, c); } catch (e) {} }); } clear0(); };
})();
