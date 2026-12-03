/* ============================================================
   INTERROGATION ROOM 2: your lawyer.
   ask for one and you get the one who's on call: Barry Glick,
   attorney at law, from the billboard by the bus bench outside the
   Palace ("YOU DID IT? I DON'T CARE."). shiny suit, gold chain,
   a combover holding on for dear life, a business card with a
   punch card on the back. he comes through the door already
   talking, slaps the card on the table, argues with things you
   never said, insults both detectives to their faces, objects with
   no judge in the room, and talks you into a conviction. it always
   ends the same way. he remembers you next time, and he's glad to
   see you.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, D = TR.dets;
  var pick = G.pick;
  var LW = TR.lawyer = {};

  /* ---------------- asking for one (and not asking for one) */
  LW.wants = function (t) {
    var s = ' ' + String(t || '').toLowerCase().replace(/[’']/g, '\'') + ' ';
    if (!/\b(lawyer|attorney|counsel|public defender|legal (aid|counsel|representation))\b/.test(s)) return false;
    if (/\b(don'?t|do not|no|never|not|nobody|without|fire|hate)\b[^.?!]{0,14}\b(lawyer|attorney|counsel)\b/.test(s) && !/\bi want\b/.test(s)) return false;
    return true;
  };

  /* ---------------- him */
  var SUITS = ['#5b3a8c', '#8a6d1f', '#2f6f6a', '#7a2a3a'];
  LW.profile = function (calls) {
    var p = {
      id: 'LAWYER', first: 'Barry', last: 'Glick', lawyer: true, role: 'lawyer', female: false, age: 52, years: 24, rank: 'Attorney',
      temper: 3, swear: 2, voice: 'fast and loud, a salesman, calls everyone buddy', tactics: [], tell: { t: 'adjusts the combover when he is losing', vis: null }, backstory: [],
      skin: [24, 52, 60], pitch: 148, met: [], calls: calls || 1
    };
    p.look = {
      hair: { col: '#3a2a1c', gray: 0.35, style: 'comb' }, facial: 'stache', glasses: null, shades: true,
      shirt: pick(['#f2e6c4', '#f0c9d2', '#e8eef2']), pants: '#2a2630', jacket: SUITS[(calls || 1) % SUITS.length],
      rolled: false, holster: false, tie: { col: pick(['#e8c030', '#e05a2a', '#30c0a0']), pat: pick(['dots', 'stripe']), loose: 0.15 },
      pinky: true, watch: 'gold', ring: true, badge: null, chain: true, square: true, suspenders: false, vest: null, tattoo: null
    };
    return p;
  };

  /* ---------------- what the detective says when you ask (and who's on call tonight) */
  var ASKED = {
    bad: ['A lawyer. Sure. You want a lawyer? I\'ll get you a lawyer.', 'Oh, now you want a lawyer. Fine. Your funeral.'],
    good: ['That\'s your right. Okay. I\'ll make the call. ...Oh, no. Glick\'s on call tonight.', 'Okay. Okay, that\'s fine. I\'ll get somebody. I\'m so sorry about who.'],
    burned: ['Lawyer. Great. Glick\'s on tonight. This is gonna be good.', 'Sure. Hope you like bus benches.'],
    book: ['The suspect has asked for counsel. This interview is suspended. The duty attorney tonight is... Mr. Glick. God help us.', 'Noted. Counsel has been requested. We will wait.'],
    dirty: ['Bad move, friend. I was cheap. Glick\'s expensive, and worse.', 'A lawyer. Okay. You just made this a lot less fun for both of us.'],
    truecrime: ['Oh, no. Oh, it\'s Glick night. Can I stay for this? I\'m staying for this.', 'A lawyer? Okay, okay. This is a twist. I love a twist.']
  };
  LW.asked = function (d) { return pick(ASKED[d.p.role] || ASKED.bad); };

  /* ---------------- his lines, without the model. {last} a detective's last name, {tool} what you used, {n} the dead */
  var ENTER = ['Barry Glick, attorney at law. Don\'t get up. You can\'t, I know, I read the file. Well. The folder. The outside of the folder.',
    'Nobody say anything! Especially you. Especially YOU. Okay. Hi. Barry Glick. You did it? I don\'t care. That\'s the slogan. It\'s also the policy.',
    'Sorry I\'m late, I was at a funeral. A former client. Anyway! Who\'s ready to lose?',
    'Gentlemen. And whoever\'s behind the mirror, hi. Barry Glick. You\'ve seen the bench outside the Palace. That\'s me on it. On the ad.'];
  var AGAIN = ['My favorite client! Back again! You know what you get on your next visit? A free consultation. This is the consultation.',
    'Look at you! I told my wife about you. She said don\'t take the call. I took the call.',
    'Hey, it\'s my guy! We\'re building something here, you and me. A rap sheet, mostly.'];
  var CARD = ['Take a card. Take two. Give one to a friend who\'s also in trouble.', 'Here\'s my card. The back\'s a punch card. Ten convictions and the next plea is on Barry.', 'That\'s my card. Embossed. Feel that. That\'s quality.'];
  var TWIST = ['What my client means is, he was in Cleveland.', 'My client just told you he\'s a licensed chainsaw professional. Write that down.', 'My client says he was holding {tool} for a friend. Which friend? A good friend. Next question.',
    'My client tells me they were like that when he got there. He was there to help. He\'s a helper.', 'Let the record show my client said "no comment." He didn\'t, but let it show that.',
    'My client would like it known he has an identical twin. I\'m told the twin is also my client. It\'s complicated.', 'What my client is trying to say is: the fridge did it. Not a specific fridge. Fridges, as a culture.'];
  var QUIET = ['My client is invoking his right to remain silent, which I respect, because it means I get to talk.', 'See that? Silence. That\'s a man who knows his rights. I taught him that. Just now. With my eyes.'];
  var ARGUE = ['Let\'s look at the facts. {n}. Okay. But how many of them pressed charges? Zero. I rest my case.', 'Objection. ...I know there\'s no judge. I\'m objecting in general. To all of this.',
    'Habeas corpus. Habeas corpse-us. Look it up. Don\'t look it up.', 'Did anybody see him do it? Besides the raid team. And the neighbors. And the photos. So, nobody, basically.',
    'This whole case is fruit of the poisonous... the poisonous tree. There\'s a tree. It\'s poisonous. It\'s very bad for you guys.', 'You read him his rights? ALL of them? There\'s a secret one. I\'m not telling you which.',
    'A man\'s basement is his castle. Marlow Penal Code. Section... a big number. And in the castle, the king can do... a lot.'];
  var INSULT = ['Detective {last}, I\'ve seen better police work on the back of a cereal box. The maze. You\'d lose to the maze.', 'With all due respect, Detective {last}, which is none, and I mean that respectfully.',
    'Nice tie, {last}. Does it come with the clip-on badge, or is that extra?', '{last}! I know you. You lost forty bucks to a mini fridge last week. I represent the fridge.',
    'Is that coffee, {last}, or did something die in your mug? Same question about your career.'];
  var CLOSE = ['Okay, here\'s what we\'re gonna do. We plead guilty to everything, and in exchange they say nice things at the funeral. Sign here. Other here. Initial... there\'s a lot of initials.',
    'Good news! I got you life! You know how many people never get one of those? Sign.', 'My client would like to confess to everything in that folder, and a couple things that aren\'t in it yet. We\'ll get you a list.',
    'We\'ll take the maximum. No, we insist. My client is a man of principle, and the principle is I bill by the hour.', 'Buddy. They have photos. Nobody beats photos. Not even me. Especially not me. Sign.'];
  var DETS = ['Keep going, counselor. Please.', 'I\'m writing all of this down.', '...Is he serious?', 'Barry, I swear to God.', 'This is the best night of my career.', 'Don\'t stop. Nobody stop him.'];
  var DONE = ['Thank you, counselor. Book him.', 'You heard your lawyer. Book him.', 'Barry Glick, everybody. Book him.', 'That\'s a plea. On tape. Book him.'];
  function fill(s, S) {
    var e = S.case, vs = e.victims || [], dead = vs.filter(function (v) { return v.dead && !v.dusty; }).length;
    var tools = [].concat.apply([], vs.map(function (v) { return v.tools || []; })).map(holdable).filter(Boolean);
    var here = D.here().filter(function (d) { return !d.p.lawyer; }), det = here[0] || D.alive().filter(function (d) { return !d.p.lawyer; })[0];
    return s.replace(/\{last\}/g, det ? det.p.last : 'Detective').replace(/\{tool\}/g, tools.length ? pick(tools) : 'the thing').replace(/\{n\}/g, dead ? dead + ' bod' + (dead > 1 ? 'ies' : 'y') : 'No bodies');
  }
  LW.fill = fill;
  /* something a man could be holding for a friend */
  function holdable(t) { var m = { 'gunshots': 'the gun', 'a dropped gun': 'the gun', 'shotgun pellets': 'the shotgun', 'spikes': 'the spikes', 'ropes': 'the rope', 'chains': 'the chains' }; if (m[t]) return m[t]; return /^(the|a) /.test(t) && !/walls|blast|crushing|dragging|eyes|hands/.test(t) ? t : null; }
  /* one exchange of his scene, without the model: arrive, argue, close */
  LW.script = function (S, beat, you) {
    var r = { lines: [], photo: 0, mood: {}, claims: [], charges: [], suspicion: S.suspicion, verdict: '', enter: '', leave: '' };
    var dets = D.here().filter(function (d) { return !d.p.lawyer; }), d0 = dets[0], d1 = dets[1] || dets[0];
    var L = function (t, act) { r.lines.push({ who: 'L', say: fill(t, S), do: act || 'none' }); };
    var Dl = function (d, t, act, mood) { if (!d) return; r.lines.push({ who: d.key, say: fill(t, S), do: act || 'none' }); if (mood) r.mood[d.key] = mood; };
    if (beat <= 1) { L((S.lawyer.calls > 1 ? pick(AGAIN) : pick(ENTER)), 'none'); L(pick(CARD), 'point'); Dl(d0, pick(DETS), 'stare', 'amused'); }
    else if (beat === 2) { var said = String(you || '').trim(); L(said ? pick(TWIST) : pick(QUIET), 'point'); L(pick(ARGUE), 'pace'); L(pick(INSULT), 'point'); Dl(d1, pick(DETS), 'sit_back', 'amused'); }
    else { L(pick(CLOSE), 'point'); Dl(d0, pick(DONE), 'point', 'smug'); r.verdict = 'jail'; r.suspicion = 100; }
    if (r.lines.length > 4) r.lines = r.lines.slice(0, 4);
    return r;
  };

  /* ---------------- what the model is told about him */
  LW.prompt = function (S) {
    var c = S.lawyer || {}, beat = c.beat || 0;
    return 'THE LAWYER (key L, he is in the room now): Barry Glick, 52, attorney at law, the duty lawyer on call tonight. His billboard by the bus bench outside the Palace Club says "YOU DID IT? I DON\'T CARE." Office: Marlow Strip Mall, Suite 4B, behind the vape place. Shiny cheap suit, gold chain, a combover, talks fast like a salesman, calls everyone "buddy".' +
      (c.calls > 1 ? ' He has represented this suspect ' + (c.calls - 1) + ' time' + (c.calls > 2 ? 's' : '') + ' before (it went badly every time) and greets him like a favorite customer.' : '') +
      '\nHe is the suspect\'s own lawyer and he is terrible at it: he argues with points his client never made ("my client says he was in Cleveland"), objects with no judge in the room, mangles legal terms, takes the file\'s word for everything, insults both detectives to their faces (their ties, their careers, the money they lost to Three Cup Nicky), and keeps steering his own client toward a guilty plea. This scene is mostly his: in each reply he talks the most, and the detectives react (enjoying it, or barely believing it). Use who "L" for him.' +
      '\nThe scene lasts three exchanges. By the end of the third he talks his own client into a conviction (a guilty plea, a signed confession, or a "deal" worse than nothing), and the verdict is "jail".' + (beat >= 3 ? ' THIS is the third exchange: he closes it now, and verdict must be "jail".' : '');
  };
  LW.TAGCOL = '#d6a8f0';
})();
