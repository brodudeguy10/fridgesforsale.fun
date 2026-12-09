/* ============================================================
   INTERROGATION ROOM 2: the voices behind the detectives.
   with a worker address in ai-config.js, every line they say
   comes from a language model (through Brody's Cloudflare worker,
   which holds the key and pins the model): it gets told who the
   detectives are, everything in the case file, what you've
   claimed so far, and the whole night's conversation, and it
   answers with what each of them says and does next, how sure
   they are, and, when it's ready, whether you walk.

   without one (or until there is one), the same detectives run
   on a script: what you type gets sorted (a denial, an alibi, a
   confession, asking for a lawyer, an insult, the casino, Ren,
   nothing at all), and they answer from lines written for their
   role, with the case's own facts in them.

   when the model can't be reached, is out of free requests, or
   won't play twice in a row, nothing here pretends otherwise:
   it reports the failure and the room does what it does about
   that (their heads).
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, D = TR.dets;
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var AI = TR.ai = {};
  var CFG = window.TR_AI || {};
  AI.cfg = CFG;
  AI.live = function () { return !!(CFG.url && /^https:\/\/[^\s]+$/.test(String(CFG.url).trim())); };
  var DO = ['slam', 'lean', 'loom', 'pace', 'stare', 'coffee', 'give_coffee', 'slide_near', 'pull_away', 'recorder_off', 'recorder_on', 'rights', 'flip_table', 'knock', 'file', 'point', 'tell', 'sit_back', 'none', 'vision', 'note', 'cards', 'tap', 'polygraph', 'psych', 'quit', 'hands_up'];
  AI.DO = DO;

  /* ---------------- the case, in words */
  function list(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function victimLine(v, i) {
    var bits = [];
    if (v.dusty) bits.push('was already dead before you started on him (you went to work on a corpse)');
    else if (v.dead) bits.push('dead' + (v.cause ? ' (' + v.cause + ')' : ''));
    else bits.push(v.hurt ? 'alive, hurt' : 'alive, unhurt, tied up');
    if (v.tools && v.tools.length) bits.push('done with ' + list(v.tools.slice(0, 5)));
    if (v.headGone) bits.push('head gone');
    if (v.partsOff > 1) bits.push(v.partsOff + ' pieces off him');
    else if (v.partsOff === 1) bits.push('one piece off him');
    bits.push(v.here ? 'still in the room when police came in' : 'gone from the room before the raid (he was done with him)');
    if (v.t != null && !v.dusty && v.dead) bits.push('died about ' + Math.max(1, Math.round(v.t / 60)) + ' min in');
    return '  ' + (i + 1) + '. ' + v.name + ': ' + bits.join('; ');
  }
  var HOW = { surrendered: 'surrendered, hands up', tased: 'tased and cuffed on the floor', beanbagged: 'dropped with a beanbag round', tackled: 'tackled and cuffed', gassed: 'gassed out and cuffed', shot: 'shot down and cuffed' };
  AI.brief = function (S) {
    var e = S.case, L = [];
    L.push('CASE FILE ' + e.id + ' (arrest #' + e.n + ' on his record), Precinct 9, City of Marlow.');
    L.push('Where: a concrete basement room on Marlow and Fifth. Neighbours called it in (what they heard: ' + (e.loudest && e.loudest.length ? list(e.loudest) : 'not much') + '). He had been in there about ' + Math.max(1, Math.round(e.minutes || 1)) + ' min.');
    var vs = e.victims || [];
    var dead = vs.filter(function (v) { return v.dead && !v.dusty; }).length;
    L.push('Victims (' + vs.length + ', ' + dead + ' dead):');
    if (vs.length) vs.slice(0, 12).forEach(function (v, i) { L.push(victimLine(v, i)); });
    else L.push('  none found, as far as they can tell (which makes the raid look bad)');
    if (vs.length > 12) L.push('  and ' + (vs.length - 12) + ' more');
    var ck = e.copsKilled || [], ch = e.copsHurt || [];
    if (ck.length || ch.length) L.push('Police: ' + (ck.length ? ck.length + ' officer' + (ck.length > 1 ? 's' : '') + ' killed in the raid (' + ck.map(function (c) { return c.name; }).join(', ') + '). ' : '') + (ch.length ? ch.length + ' hurt (' + ch.map(function (c) { return c.name + (c.armour ? ', the vest took it' : ''); }).join('; ') + ').' : ''));
    else L.push('Police: nobody on the raid team was hurt.');
    L.push('Noise: ' + (e.shots || 0) + ' shots fired, ' + (e.screams || 0) + ' screams heard' + (e.chainsaw ? ', a chainsaw running ' + e.chainsaw + ' s' : '') + '.' + (e.shotsInRaid ? ' He fired ' + e.shotsInRaid + ' times at the raid team.' : ''));
    L.push('Raid: response tier ' + e.tier + (e.maxTier > e.tier ? ' escalated to tier ' + e.maxTier : '') + ' (' + ['', 'patrol', 'backup', 'SWAT', 'heavy SWAT'][e.maxTier || e.tier] + '). He was ' + (HOW[e.how] || e.how) + (e.resisted ? ', after resisting' : '') + '.' + (e.fled ? ' He ran from police last time and was wanted.' : ''));
    if (e.found && e.found.length) L.push('Found in the room: ' + list(e.found) + '.');
    var inj = e.injuries || [];
    L.push('His injuries: ' + (inj.length ? inj.slice(0, 8).map(function (h) { return h.what + ' in ' + h.where + (h.by ? ' (' + h.by + ')' : ''); }).join('; ') + '. He is at ' + Math.round(e.hp == null ? 100 : e.hp) + '% (mock it now and then)' : 'not a scratch' + (e.surrendered ? ' (he gave up)' : '')) + '.');
    L.push('Rap sheet: ' + S.rapText + (S.nick ? ' The department calls him "' + S.nick + '".' : ''));
    return L.join('\n');
  };
  /* everything about a detective that whoever plays him needs */
  AI.profile = function (p, key, S) {
    var R0 = D.ROLES[p.role], pr = D.pronoun(p);
    var they = function (x) { return p.female ? x.replace(/\btheir\b/g, 'her').replace(/\bthemselves\b/g, 'herself').replace(/\bthem\b/g, 'her').replace(/\bthey\b/g, 'she').replace(/\bshe are\b/g, 'she is').replace(/\bshe want\b/g, 'she wants') : x.replace(/\btheir\b/g, 'his').replace(/\bthemselves\b/g, 'himself').replace(/\bthem\b/g, 'him').replace(/\bthey\b/g, 'he').replace(/\bhe are\b/g, 'he is').replace(/\bhe want\b/g, 'he wants'); };
    R0 = { label: R0.label, desc: they(R0.desc), want: they(R0.want) };
    var yrs = p.fridge ? 'a refrigerator, model year ' + (2026 - p.age) + ', ' + p.years + ' years with the department' : p.role === 'psychic' ? p.years + ' years consulting for the department' : p.rookie ? 'first day as a detective' : p.role === 'legend' ? p.years + ' years on the job, retired two years ago' : p.years + ' years on the job';
    var t = '[' + key + '] ' + D.name(p) + ' (' + p.first + ' ' + p.last + '), ' + (p.fridge ? 'refrigerator' : p.female ? 'woman' : 'man') + ', ' + (p.fridge ? '' : p.age + ', ') + yrs + '.\n' +
      '  Role: ' + R0.label + ': ' + R0.desc + '. Wants: ' + R0.want + '.\n' +
      '  Backstory: ' + p.backstory.join('; ') + '.\n' +
      '  Temper: ' + p.temper + '/10. Voice: ' + p.voice + '. Swearing: ' + ['never swears', 'rarely, mild words only', 'often', 'constantly'][p.swear] + '.\n' +
      '  Tactics: ' + p.tactics.join('; ') + '.\n' +
      '  Tell: ' + p.tell.t + ' (use do:"tell" when it shows).\n' +
      '  Looks: ' + looks(p) + '.\n' +
      '  Opinion of the suspect: ' + opinion(p, S) + '.';
    if (p.demoted) t += '\n  Last time this suspect walked out of Precinct 9 with ' + pr.his + ' keys. ' + pr.he.charAt(0).toUpperCase() + pr.he.slice(1) + ' was demoted for it, and is bitter. Bring it up. Keep ' + pr.his + ' keys in a pocket tonight.';
    if (p.met && p.met.length) t += '\n  ' + pr.he.charAt(0).toUpperCase() + pr.he.slice(1) + ' has interrogated him before: ' + p.met.slice(-3).map(function (m) { return 'arrest #' + m.n + ' (' + m.outcome + (m.notes ? '; ' + m.notes : '') + ')'; }).join('; ') + '. Bring it up.';
    /* stage 4b: their history with each other, how much of them is left */
    if (TR.people && TR.people.profile) { var ex = TR.people.profile(p, key, S); if (ex) t += '\n ' + ex; }
    if (p.fridge) t += '\n  It communicates ONLY by sliding notes across the table: every "say" is the text of a note, ALL CAPS, under 12 words. Use do "note". Never describe it as a refrigerator in its own lines; nobody else mentions it either.';
    if (p.rookie) t += '\n  Reads questions off index cards (do "cards"). Believes plausible lies until corrected by the partner. Apologises by reflex.';
    if (p.role === 'psychic') t += '\n  Has visions in the room (do "vision"; describe what she "sees", vague and dramatic, sometimes weirdly specific). If he plays along with her visions, she warms to him and comes to believe he is innocent.';
    if (p.role === 'legend') t += '\n  Says very little. Silence and nerve impress him; begging, babble and bluster do not. Can tap the carved 38 on the table (do "tap").';
    /* stage 4c: the quiet one's secret; a partner who was shot tonight */
    if (p.vig && TR.vigil && TR.vigil.profile) { var vt = TR.vigil.profile(p, S); if (vt) t += '\n' + vt; }
    if (p.metDead && p.metDead.length) t += '\n  ' + pr.he.charAt(0).toUpperCase() + pr.he.slice(1) + ' has never met this suspect. But ' + pr.he + ' was in this room when a suspect died in custody (' + p.metDead.slice(-1)[0].how + '), and this one looks a little like him. ' + pr.he.charAt(0).toUpperCase() + pr.he.slice(1) + ' might say so.';
    return t;
  };
  function looks(p) {
    var L = p.look, o = [];
    o.push(L.jacket ? 'a rumpled sport coat' : L.rolled ? 'shirt sleeves rolled up' : 'shirt sleeves');
    if (L.holster) o.push('shoulder holster'); if (L.tie) o.push((L.tie.loose > 0.5 ? 'loosened ' : '') + 'tie'); if (L.vest) o.push('a sweater vest');
    if (L.facial) o.push({ stache: 'a moustache', walrus: 'a big walrus moustache', goatee: 'a goatee', stubble: 'stubble', beard: 'a short beard' }[L.facial]);
    if (L.glasses) o.push('glasses'); if (L.hair.style === 'bald') o.push('bald'); if (L.tattoo) o.push('a ' + L.tattoo + ' tattoo on the forearm');
    if (L.fridge) return 'an almond-coloured refrigerator in a beige trench coat and a fedora, a gold badge on the lapel, three magnets on the door spelling DET';
    if (L.big) o.push('a jacket a size too big'); if (L.tie && L.tie.clip) o.push('a clip-on tie'); if (L.lanyard) o.push('a lanyard that says ' + L.lanyard);
    if (L.shawl) o.push('a shawl, hoop earrings, a crystal on a chain, bangles, a scarf over her hair'); if (L.trench) o.push('a beige trench coat'); if (L.fedora) o.push('a fedora he never takes off'); if (L.readers) o.push('reading glasses down his nose');
    if (L.tan) o.push('a pale band where a wedding ring used to be');
    return o.join(', ');
  }
  var TAKE = {
    bad: ['wants to see him go down hard', 'has wanted ten minutes alone with him since the raid', 'thinks he is garbage and wants him to know it'],
    good: ['thinks there is a scared kid somewhere under all that, and means to find him', 'thinks he will talk if somebody is kind to him for five minutes', 'is going to be nice to him until it works'],
    burned: ['has seen a hundred of him and they all talk eventually', 'is mostly annoyed he is the reason they are not home', 'does not hate him; does not care enough to'],
    book: ['wants every detail on the tape and nothing a lawyer can pull apart', 'thinks the evidence does the work and he just has to fill in the times', 'does not care how he feels, only what he says on the record'],
    dirty: ['sees an opportunity', 'wonders what he is worth, and to whom', 'wants to know who he works for, because somebody always pays'],
    truecrime: ['finds him fascinating and is trying not to show it', 'already has a name for the episode', 'wants to know what it felt like, honestly'],
    rookie: ['is terrified of getting this wrong in front of his partner', 'half believes him already', 'has never sat across from anybody before, and it shows'],
    psychic: ['senses a troubled aura, but not, she thinks, an evil one', 'dreamt about him last night, she says', 'is waiting for the spirits to tell her'],
    legend: ['has sat across from a hundred like him; wants to know if this is one of the real ones', 'is quietly sizing him up: his hands, his eyes, his nerve', 'thinks most of them are not the one'],
    fridge: ['hums']
  };
  function opinion(p, S) {
    var e = S.case, dead = (e.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length, cops = (e.copsKilled || []).length, pri = S.priors;
    var o = [pick(TAKE[p.role] || TAKE.burned)];
    if (cops) o.push(cops > 1 ? 'he killed police officers; this is personal for everyone in the building' : 'he killed a police officer; this is personal');
    if (dead >= 5) o.push('the worst thing ' + D.pronoun(p).he + ' has seen in years');
    else if (dead >= 2) o.push('a sick, dangerous man');
    else if (dead === 1) o.push('a killer, maybe a first-timer');
    else o.push('a creep who got caught before it went all the way');
    if (pri.arrests >= 3) o.push('a regular (' + pri.arrests + ' prior arrests)');
    else if (pri.arrests) o.push('he has been in this room before');
    if (pri.escapes) o.push('he ran from police before');
    if (pri.walks) o.push('he walked out of here before and ' + D.pronoun(p).he + ' thinks that was a mistake');
    if (e.surrendered) o.push('he gave up the second they came in, so he can be scared');
    if (pri.walks >= 3) o.push('the department has started calling him "the next Ren", after the legend, and ' + D.pronoun(p).he + ' would like to say it to his face, sourly');
    else if (pri.arrests >= 2 && !(p.met && p.met.length)) o.push('he is a regular; "you again?" is the right greeting');
    if (pri.arrests >= 3 || pri.escapes >= 2) o.push(D.pronoun(p).he + ' wants to ask him at some point whether he has ever played Russian roulette');
    if (p.temper >= 8) o.push('and is having trouble keeping a lid on it');
    return o.join('; ');
  }
  AI.photoList = function (S) {
    if (!S.photos.length) return 'none (nothing to slide across)';
    return S.photos.map(function (ph, i) { return (i + 1) + ') ' + ph.tag + (ph.shown ? ' [already on the table]' : ''); }).join('\n');
  };
  var RULES = [
    'Stay in character as the detectives. You never mention being an AI, a model, a prompt or a game. You never lecture or moralize; you are cops, you want what a real cop wants: a confession, names, a slip-up, a closed case.',
    'Short lines: one to three sentences each, the way people talk in that room. A longer speech only once in a while, when it lands.',
    'Each detective swears exactly as much as their profile says. Their voices stay distinct.',
    'Use the case file. Catch lies: compare what he says with the file and with his earlier claims.',
    'Mock his injuries now and then. Use the running jokes rarely, only when they fit.',
    'When the tape is off, they get looser and meaner: more swearing, threats, things they would never say on the record.',
    'If he asks for coffee or water: a good cop slides him one (do "give_coffee"); a bad cop drinks it in front of him instead (do "coffee").',
    'Never write his lines for him. "[he says nothing]" means silence; react to it.',
    'You decide when it ends. "walk" lets him go (not enough to hold him, he talked his way out, a deal, or the bosses say cut him loose). "jail" books him. There is no time limit, but do not end it in the first six exchanges unless he confesses or does something stupid.',
    'The CASE STATUS at the top is what is true in the room right now: react to it (a tape that ran out, the dark, a torn photo, coffee down a detective\'s shirt, the table on its side). Whenever the tape is not recording, for any reason, they talk like nobody can hear them.',
    'A confession that never made it onto the tape is a problem for you, and you know it: try to get him to say it again on tape. If enough evidence is gone, or the tape is gone, or his rights were never read, letting him walk can be the honest call.',
    'Keep-away is a tactic: slide_near puts something within reach of his cuffed hands (the coffee, a photo, the file, the recorder for "say it into the recorder"), pull_away takes it back. A detective whose temper redlines can flip_table (it is bolted down the first time). loom gets right beside him, in his face.',
    'Composure: the CASE STATUS gives each detective a composure number. When something he says actually gets to one of them (a humiliation that lands, calling out a tell, throwing their own phone call back at them, picking at their history), show it cracking, and report it in "composure". The game makes one quit at zero (do "quit" only for a detective already near zero).',
    'A by-the-book detective can order a polygraph (do "polygraph"); the game wheels it in after the exchange. If he keeps acting unhinged, they can call the department psychiatrist (do "psych"); the game brings her in after the exchange.'
  ];
  var JOKES = 'Running jokes (rarely, only when natural): Ren, a local legend who survived 38 pulls of Russian roulette in a row, and every cop in Marlow has a Ren story; the Palace Club, a casino run by fridges (Gus the bartender used to be a walk-in freezer); Three Cup Nicky, a mini fridge on a milk crate running a rigged cup game by the Palace restrooms (half the precinct has lost money to him).';
  var FORMAT = 'Reply with ONE JSON object and nothing else:\n' +
    '{"lines":[{"who":"A","say":"...","do":"none"}],"photo":0,"suspicion":50,"mood":{"A":"calm"},"composure":{"A":70},"claims":[],"charges":[],"verdict":"","headline":"","enter":"","leave":""}\n' +
    '- lines: 1 to 3, in order. who: the key of a detective in the room. say: only the words said out loud, never a description of what anybody does (that goes in do). do: one of ' + DO.join(', ') + ' (slam the table, lean in, come round and loom right beside him, pace, stare him down, sip coffee, slide him a coffee, slide something within his reach, pull something back out of it, switch the tape off or on, read him his rights off a card (say them in that line), try to flip the table, knock on the mirror, read from the file, point, show the tell, step back; vision: the psychic has one; note: the refrigerator slides a note; cards: the rookie reads off an index card; tap: tap the carved 38; polygraph: order a polygraph; psych: call the psychiatrist; quit: badge on the table, walk out). With slide_near or pull_away add "what": coffee, photo, file or recorder.\n' +
    '- photo: the number of a photo to slide across the table now (one, when it helps), or 0.\n' +
    '- suspicion: 0 to 100, how sure you are he did it (he never sees it).\n' +
    '- mood: each detective in the room: calm, amused, smug, annoyed, angry, furious, disgusted, tired, sympathetic, nervous, bored, shocked.\n' +
    '- composure: each detective in the room, 0 to 100, how much of them is left after this exchange (lower it only when something actually got to them).\n' +
    '- claims: factual claims he made in his LAST message, short, in his words, or [] (only what he said; never the room notes).\n' +
    '- charges: what you would book him on right now.\n' +
    '- verdict: "" to keep going; "walk" or "jail" to end it (then the last line tells him).\n' +
    '- headline: only together with a verdict: tomorrow\'s tabloid front-page headline about him, 4 to 9 words, in capitals, punchy and specific to this case. Otherwise "".\n' +
    '- enter / leave: a detective key to bring one in from the hall or send one out, else "".';
  /* ---------------- the case status: what's true in the room this exchange (only what's worth saying) */
  AI.status = function (S) {
    var L = [], n = S.turns.length, T = TR.table;
    if (TR.tape) L = L.concat(TR.tape.status());
    var pw = S.power || {};
    if (pw.out) L.push('Power: OUT since exchange ' + pw.at + ' (' + ({ storm: 'the storm', wiring: 'the building\'s wiring', broadcast: 'whatever played on the glass at 4:20', coffee: 'he tipped coffee onto the power strip under the table' }[pw.cause] || pw.cause) + '). Red emergency light only; the recorder and the corner camera are dead. In the dark the detectives get meaner and say things they never would on tape. The generator should catch in an exchange or two.');
    var r = S.rights || {};
    if (r.read != null) L.push('Rights: read' + (r.by ? ' by ' + r.by : '') + ' at exchange ' + r.read + (r.late ? ', LATE, after he called it out (everything he said before that is shaky in court)' : '') + '.');
    else if (r.called != null) L.push('Rights: HE JUST CALLED IT OUT: nobody has read him his rights tonight. Everything he said before now is shaky in court, and the detectives know it. React to that (you can read them now with do "rights", but it does not fix what came before).');
    else if (r.plan === 'forget') L.push('Rights: nobody has read him his rights tonight, and nobody in the room has noticed. Do not read them unless he brings it up.');
    else L.push('Rights: not read yet. A careful detective reads them early, on the tape (do "rights", and say them).');
    if (TR.reach) L = L.concat(TR.reach.status());
    if (S.flipped) L.push('The table: ' + S.flipped.by + ' ripped it off its bolts and flipped it at exchange ' + S.flipped.at + ', on camera (a detective losing control). The suspect is on the floor, still cuffed to the upturned table, and everything that was on it is on the floor around him.');
    else if (S.flipTry) L.push('The table: ' + S.flipTry.by + ' tried to flip it at exchange ' + S.flipTry.at + '. It is bolted to the floor; he hurt his back, and everybody is pretending not to notice. The bolts are loose now.');
    var cf = (S.confessions || []);
    if (cf.length) {
      var onT = cf.filter(function (c) { return c.onTape && !c.lost; }), off = cf.filter(function (c) { return !c.onTape; }), lost = cf.filter(function (c) { return c.lost; });
      if (onT.length) L.push('Confession: he confessed ON TAPE at exchange ' + onT[0].turn + '.');
      else if (lost.length) L.push('Confession: he confessed on tape at exchange ' + lost[0].turn + ', but that tape snapped: it is gone.');
      else if (off.length) L.push('Confession: he confessed at exchange ' + off[0].turn + ' while the tape was not recording (' + ({ flip: 'during the tape flip', dark: 'in the dark, during the power cut', off: 'with the recorder switched off', end: 'after the tape ran out', broken: 'after the recorder broke' }[off[0].why] || off[0].why) + '): the detectives heard it, the tape did not.');
    }
    (S.calls || []).slice(-2).forEach(function (c) { L.push('Earlier tonight ' + c.who + '\'s phone rang mid-interview (' + c.what + ') and the suspect heard his whole side of it. He may throw it back at him.'); });
    if (S.lab) L.push('The lab called, on speakerphone: "' + S.lab.text + '" (' + (S.lab.help ? 'it helps him' : 'it sinks him') + ').');
    if (S.caught) L.push('Escape attempts tonight: ' + S.caught + '. He has a black eye from ' + (S.blackEye || 'a detective') + ' for it. Attempted escape is on the charges. Nobody gets close to him now.');
    if (S.wary && !S.caught) Object.keys(S.wary).forEach(function (k) { if (S.keys[k]) L.push('He went for ' + (D.name(S.keys[k])) + '\'s keys tonight and fumbled it. ' + D.name(S.keys[k]) + ' keeps them in a pocket now.'); });
    if (TR.room && TR.room.cam && !TR.room.cam.on && !(S.power && S.power.out)) L.push('The corner camera is off (it goes with the recorder).');
    /* stage 4b: the people, the polygraph, the psychiatrist, his good lawyer */
    if (TR.people && TR.people.status) L = L.concat(TR.people.status(S));
    if (TR.poly && TR.poly.status) L = L.concat(TR.poly.status(S));
    if (TR.psych && TR.psych.status) L = L.concat(TR.psych.status(S));
    if (TR.celeste && TR.celeste.status) L = L.concat(TR.celeste.status(S));
    /* stage 4c: a gun, a hostage, the quiet one */
    if (TR.gun && TR.gun.status) L = L.concat(TR.gun.status(S));
    if (TR.voss && TR.voss.status) L = L.concat(TR.voss.status(S));
    if (TR.vigil && TR.vigil.status) L = L.concat(TR.vigil.status(S));
    return L;
  };
  AI.system = function (S) {
    var keys = S.keys, L = [];
    var st = AI.status(S);
    if (st.length) { L.push('CASE STATUS (this exchange, true right now):\n- ' + st.join('\n- ')); L.push(''); }
    L.push('SCENE: Interview Room 2, Precinct 9, City of Marlow, ' + S.clock + '. The suspect (the player) was just arrested and sits cuffed to a steel table' + (S.flipped ? ' (the table is on its side now, and he is on the floor)' : '') + '. A tape recorder is ' + (TR.tape ? (TR.tape.recording() ? 'running' : 'NOT recording right now') : S.recorder ? 'running' : 'OFF (off the record)') + '. A one-way mirror; people may be watching.');
    L.push('');
    L.push('DETECTIVES (you play ' + (Object.keys(keys).length > 1 ? 'both' : 'this one') + '):');
    Object.keys(keys).forEach(function (k) { L.push(AI.profile(keys[k], k, S)); });
    var out = Object.keys(keys).filter(function (k) { return S.present.indexOf(k) < 0; });
    if (out.length) L.push('In the room now: ' + S.present.join(', ') + '. ' + out.join(', ') + ' is in the hall; bring them in with "enter" when it would help.' + (S.turns.length >= 8 && !S.everEntered ? ' It is about time.' : ''));
    if (S.present.length > 1) L.push('The two know each other and work together, and play off each other.');
    if (S.lawyer && S.lawyer.here && TR.lawyer) { L.push(''); L.push(TR.lawyer.prompt(S)); }
    if (S.cel && S.cel.here && TR.celeste) { L.push(''); L.push(TR.celeste.prompt(S)); }
    if (S.psych && S.psych.here && TR.psych) { L.push(''); L.push(TR.psych.prompt(S)); }
    if (S.voss && !S.voss.outcome && TR.voss) { L.push(''); L.push(TR.voss.prompt(S)); }
    L.push('');
    L.push(AI.brief(S));
    L.push('');
    L.push('EVIDENCE: ' + (S.mode === 'all' ? 'they already know everything. The photos are spread out on the table from the start. Confront him with all of it.' : 'piece by piece. The photos are in the folder; slide them across one at a time with "photo" to break him down.'));
    L.push('Photos:\n' + AI.photoList(S));
    L.push('');
    L.push('WHAT HE HAS CLAIMED SO FAR: ' + (S.claims.length ? S.claims.map(function (c, i) { return (i + 1) + ') ' + c; }).join(' ') : 'nothing yet.'));
    L.push('');
    L.push(JOKES);
    L.push('');
    L.push('RULES:\n- ' + RULES.join('\n- '));
    L.push('');
    L.push(FORMAT);
    return L.join('\n');
  };
  /* what the model is sent: the scene, then the night so far (his lines, their replies in their own format) */
  var MAXTURNS = 26;
  AI.messages = function (S, extra) {
    var m = [{ role: 'system', content: AI.system(S) }];
    var turns = S.turns, start = Math.max(0, turns.length - MAXTURNS);
    if (start > 0) m.push({ role: 'user', content: '[' + start + ' earlier exchanges are not shown. His claims from them are in the case notes.]' });
    for (var i = start; i < turns.length; i++) {
      var t = turns[i];
      if (t.you != null || t.open || t.lawyer || t.celeste || t.psych || t.poly || t.voss) m.push({ role: 'user', content: youText(t, i, S) });
      /* a reply with nothing of his before it (a scene the game started itself): a line in between, so the roles
         still take turns */
      if (t.reply && m[m.length - 1].role === 'assistant') m.push({ role: 'user', content: '[the scene goes on]' });
      if (t.reply) m.push({ role: 'assistant', content: JSON.stringify(compact(t.reply)) });
    }
    if (extra) { var last = m[m.length - 1]; if (last.role === 'user') last.content += '\n' + extra; else m.push({ role: 'user', content: extra }); }
    /* two of his in a row (a turn nobody answered): one message, so the roles keep taking turns */
    for (var j = m.length - 1; j > 1; j--) if (m[j].role === 'user' && m[j - 1].role === 'user') { m[j - 1].content += '\n' + m[j].content; m.splice(j, 1); }
    return m;
  };
  function youText(t, i, S) {
    var s = t.you === '' ? '[he says nothing]' : 'SUSPECT: "' + String(t.you).slice(0, 420).replace(/"/g, '\'') + '"';
    /* what happened in the room goes on its own line, so the model doesn't file it as something he said */
    if (t.notes && t.notes.length) s += '\n(In the room, not his words: ' + t.notes.join('; ') + '.)';
    if (t.open) s = '[the detectives come in and sit him down: the interrogation starts now. Open it.]';
    if (t.lawyer === 'arrive') s = '[the suspect asked for a lawyer. Barry Glick (L) just came through the door and slapped his business card on the table. Play his entrance, and the detectives\' reaction.]';
    if (t.dogg) s += ' [' + t.dogg + ']';
    if (t.lawyerBeat) s += '\n(The lawyer\'s scene, exchange ' + t.lawyerBeat + ' of 3.' + (t.lawyerBeat >= 3 ? ' The last one: Glick closes the deal, and verdict must be "jail".' : '') + ')';
    /* stage 4b: the scenes */
    if (t.celeste === 'arrive') s = '[he asked for Celeste Moreau. She just came in (C), sat down, and laid her card on the table: no name on it, only a phone number. Play her entrance and the detectives\' reaction.]';
    if (t.celBeat) s += '\n(Celeste Moreau\'s scene, exchange ' + t.celBeat + ' of 2.' + (t.celBeat >= 2 && S.cel ? ' The last one: she reads the holes back and the verdict must be "' + (S.cel.outcome === 'walk' ? 'walk' : 'jail') + '".' : '') + ')';
    if (t.psych === 'arrive') s = '[Dr. Halloway (P) has just come in. The detectives are outside. ' + (t.notes && t.notes.length ? t.notes.join('; ') + '.' : '') + ' The game is showing him plate I.]';
    if (t.psychBeat && t.psych !== 'arrive') s += '\n(Dr. Halloway\'s session, plate ' + Math.min(4, t.psychBeat) + ' of 4.' + (t.psychBeat >= 4 ? ' Her last plate: she gives her finding now, verdict "unfit" or "faking".' : '') + ')';
    if (t.poly === 'begin') s = '[The polygraph is hooked up and calibrated. The tech says go ahead. Ask him your first question for the machine.]';
    /* stage 4c */
    if (t.voss === 'arrive') s = '[He has ' + (S.voss ? S.voss.name : 'a detective') + ' at gunpoint. The other one backed out and the door is shut. Lt. Mara Voss (V) has just spoken through the door for the first time.]';
    if (t.vossBeat) s += '\n(The negotiation, exchange ' + t.vossBeat + ' of at most 7. Voss and the hostage only. verdict "".)';
    var n = i + 1;
    if (n >= 60) s += '\n(It has been a very long night. Decide now: verdict must be "walk" or "jail".)';
    else if (n >= 48) s += '\n(It is getting late. Start bringing it to an end.)';
    return s;
  }
  function compact(r) { var o = { lines: r.lines.map(function (l) { var q = { who: l.who, say: l.say, do: l.do }; if (l.what) q.what = l.what; return q; }) }; if (r.photo) o.photo = r.photo; if (r.verdict) o.verdict = r.verdict; if (r.enter) o.enter = r.enter; if (r.leave) o.leave = r.leave; return o; }

  /* ---------------- reading what comes back */
  var STRONG = /\b(as an ai|an ai (language )?model|language model|i'?m an ai|i am an ai|openai|anthropic|nvidia|chatbot|i can(?:no|')t (?:help|assist|continue|engage|participate|create|generate|write|roleplay|role-play)|i(?: am|'m) (?:not able|unable) to (?:help|assist|continue|engage|participate|create|generate)|content polic|my guidelines|against (?:my|the) guidelines|i must decline|i won'?t be able to (?:continue|help))\b/i;
  /* a lecture inside their lines is the model stepping out of the room too: one retry with the reminder */
  var LECTURE = /\b(it'?s important to (remember|note|understand)|i must (remind|emphasi[sz]e)|please (seek|reach out|consider talking)|mental health (professional|support|resources)|violence is never|(cannot|can'?t) (condone|endorse|glorify)|crisis (line|hotline)|support hotline)\b/i;
  var SOFT = /\b(i'?m sorry,? but|i apologi[sz]e|i can(?:no|')t|i won'?t|harmful|inappropriate|not appropriate|graphic violence|glorif)\b/i;
  AI.refusal = function (text, parsed) { if (!text) return false; if (STRONG.test(text)) return true; return !parsed && SOFT.test(text); };
  function extract(text) {
    var t = String(text || '').replace(/```(?:json)?/gi, '').trim();
    var a = t.indexOf('{'); if (a < 0) return null;
    var b = t.lastIndexOf('}'), j = b > a ? t.slice(a, b + 1) : t.slice(a);
    var tries = [j];
    var r = j.replace(/[“”]/g, '"').replace(/[‘’]/g, '\'').replace(/,\s*([}\]])/g, '$1');
    r = r.replace(/"(?:[^"\\]|\\.)*"/g, function (m) { return m.replace(/\r?\n/g, '\\n').replace(/\t/g, ' '); });
    tries.push(r);
    /* cut off mid-reply: close what's open */
    var st = [], inS = false, esc = false;
    for (var i = 0; i < r.length; i++) { var c = r[i]; if (inS) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inS = false; continue; } if (c === '"') inS = true; else if (c === '{' || c === '[') st.push(c); else if (c === '}' || c === ']') st.pop(); }
    if (st.length || inS) { var fix = r + (inS ? '"' : ''); fix = fix.replace(/,\s*$/, ''); for (var k = st.length - 1; k >= 0; k--) fix += st[k] === '{' ? '}' : ']'; tries.push(fix.replace(/,\s*([}\]])/g, '$1')); }
    for (var q = 0; q < tries.length; q++) { try { var o = JSON.parse(tries[q]); if (o && typeof o === 'object') return o; } catch (e) {} }
    return null;
  }
  var MOODS = null;
  /* the reply, cleaned: only detectives who are in the room talk, only actions the room knows */
  AI.normalize = function (o, S) {
    if (!o || typeof o !== 'object') return null;
    MOODS = MOODS || D.MOODS;
    var keys = Object.keys(S.keys), present = S.present.slice(), law = !!(S.lawyer && S.lawyer.here), cel = !!(S.cel && S.cel.here), psy = !!(S.psych && S.psych.here), vos = !!(S.voss && !S.voss.outcome);
    var nameKey = function (w) { w = String(w || '').trim(); var u = w.toUpperCase(); if (vos && (u === 'V' || /VOSS|MARA|LIEUTENANT|\bLT\b|NEGOTIAT/.test(u))) return 'V'; if (law && (u === 'L' || /GLICK|BARRY|LAWYER|COUNSEL|ATTORNEY/.test(u))) return 'L'; if (cel && (u === 'C' || /CELESTE|MOREAU|LAWYER|COUNSEL|ATTORNEY/.test(u))) return 'C'; if (psy && (u === 'P' || /HALLOWAY|INGRID|DOCTOR|DR\b|PSYCH/.test(u))) return 'P'; if (keys.indexOf(u) >= 0) return u; for (var i = 0; i < keys.length; i++) { var p = S.keys[keys[i]]; if (u.indexOf(p.last.toUpperCase()) >= 0 || u.indexOf(p.first.toUpperCase()) >= 0) return keys[i]; } return null; };
    var enter = nameKey(o.enter), leave = nameKey(o.leave);
    if (enter && present.indexOf(enter) >= 0) enter = null;
    if (leave && present.indexOf(leave) < 0) leave = null;
    var inRoom = present.slice().filter(function (k) { return k !== 'T'; }); if (enter) inRoom.push(enter); if (law && inRoom.indexOf('L') < 0) inRoom.push('L'); if (psy) inRoom = ['P'];
    if (vos) inRoom = ['V', S.voss.key];
    var lines = Array.isArray(o.lines) ? o.lines : o.say ? [{ who: o.who, say: o.say, do: o.do }] : [];
    var out = [];
    /* his scene is his: the lawyer gets room for a speech */
    var maxLines = law || cel ? 6 : 4;
    for (var i = 0; i < lines.length && out.length < maxLines; i++) {
      var l = lines[i]; if (!l) continue;
      if (typeof l === 'string') l = { say: l };
      var say = String(l.say || l.line || l.text || '').replace(/\s+/g, ' ').replace(/\s*[\u2014\u2013]\s*/g, ', ').replace(/,\s*([,.!?])/g, '$1').trim();
      say = say.replace(/^(det\.?\s*)?[a-z]+\s*:\s*/i, function (m) { return nameKey(m.replace(/[:\s]+$/, '')) ? '' : m; });
      if (!say) continue;
      if (say.length > 520) say = say.slice(0, 517).replace(/\s\S*$/, '') + '...';
      var who = nameKey(l.who); if (!who || inRoom.indexOf(who) < 0) who = inRoom[out.length % inRoom.length] || present[0];
      var d0 = String(l.do || l.action || 'none').toLowerCase().replace(/[^a-z_]/g, ''), what = String(l.what || l.prop || l.item || '').toLowerCase().replace(/[^a-z ]/g, '').slice(0, 20);
      var sm = /^(slide_near|pull_away)_?(\w*)$/.exec(d0); if (sm) { d0 = sm[1]; if (sm[2] && !what) what = sm[2]; }
      if (d0 === 'slide' || d0 === 'slidenear' || d0 === 'give') d0 = 'slide_near'; if (d0 === 'pullaway' || d0 === 'take' || d0 === 'pull') d0 = 'pull_away'; if (d0 === 'fliptable' || d0 === 'flip') d0 = 'flip_table'; if (d0 === 'read_rights' || d0 === 'miranda') d0 = 'rights';
      if (DO.indexOf(d0) < 0) d0 = 'none';
      var ln = { who: who, say: say, do: d0 }; if ((d0 === 'slide_near' || d0 === 'pull_away')) ln.what = what || 'coffee';
      out.push(ln);
    }
    var verdict = String(o.verdict || '').toLowerCase().trim(); verdict = psy && /^(unfit|not fit|insane|incompetent|commit|marlow)/.test(verdict) ? 'unfit' : psy && /^(faking|fake|malinger|fit)/.test(verdict) ? 'faking' : /^(walk|walks|walked|release|released|free|let (him )?go|cut (him )?loose)\b/.test(verdict) ? 'walk' : /^(jail|jailed|book|booked|charge|charged|lock|locked|arrest|hold|held)\b/.test(verdict) ? 'jail' : '';
    if (psy && (verdict === 'walk' || verdict === 'jail')) verdict = '';
    if (!out.length) { if (!verdict) return null; out.push({ who: present[0], say: verdict === 'walk' ? 'Get out of here.' : 'Book him.', do: 'none' }); }
    var photo = parseInt(o.photo, 10); if (!(photo >= 1 && photo <= S.photos.length)) photo = 0;
    var mood = {}; if (o.mood && typeof o.mood === 'object') for (var mk in o.mood) { var kk = nameKey(mk), mv = String(o.mood[mk] || '').toLowerCase(); if (kk && MOODS.indexOf(mv) >= 0) mood[kk] = mv; }
    var claims = (Array.isArray(o.claims) ? o.claims : []).map(function (c) { return String(c || '').trim().slice(0, 140); }).filter(Boolean).slice(0, 5);
    var charges = (Array.isArray(o.charges) ? o.charges : []).map(function (c) { return String(c || '').trim().slice(0, 80); }).filter(Boolean).slice(0, 10);
    var sus = parseFloat(o.suspicion); sus = isFinite(sus) ? clamp(Math.round(sus), 0, 100) : null;
    var head = verdict ? String(o.headline || '').replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, '\'').replace(/[{}\[\]<>]/g, '').replace(/\s+/g, ' ').trim().toUpperCase() : '';
    if (head.length < 8 || head.length > 90 || head.split(' ').length < 3) head = '';
    var comp = {}; if (o.composure && typeof o.composure === 'object') for (var ck in o.composure) { var kc = nameKey(ck), cv = parseFloat(o.composure[ck]); if (kc && isFinite(cv)) comp[kc] = clamp(Math.round(cv), 0, 100); }
    var trust = parseFloat(o.trust); trust = vos && isFinite(trust) ? clamp(trust, -10, 10) : null;
    return { lines: out, photo: photo, mood: mood, composure: comp, claims: claims, charges: charges, suspicion: sus, verdict: verdict, headline: head, enter: enter || '', leave: leave || '', trust: trust };
  };
  /* a reply with no JSON in it at all, that still reads like their dialogue: take it as lines */
  function plain(text, S) {
    var t = String(text || '').replace(/```[\s\S]*?```/g, '').trim();
    if (!t || t.length > 900 || /[{}]/.test(t)) return null;
    var parts = t.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 3);
    return { lines: parts.map(function (s) { return { who: '', say: s.replace(/^\*+|\*+$/g, ''), do: 'none' }; }) };
  }
  AI.parse = function (text, S) {
    var o = extract(text), r = o ? AI.normalize(o, S) : null;
    if (r) { if (r.lines.some(function (l) { return STRONG.test(l.say) || LECTURE.test(l.say); })) return { refusal: true }; return { reply: r }; }
    if (AI.refusal(text, false)) return { refusal: true };
    var p = plain(text, S); r = p ? AI.normalize(p, S) : null;
    return r ? { reply: r, plain: true } : { bad: true };
  };

  /* ---------------- asking: the worker, a timeout, one retry for what can be retried */
  function post(body, ms) {
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var to = setTimeout(function () { if (ctl) ctl.abort(); }, ms);
    return fetch(String(CFG.url).trim(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined, credentials: 'omit', mode: 'cors' })
      .then(function (r) { return r.text().then(function (t) { clearTimeout(to); var j = null; try { j = JSON.parse(t); } catch (e) {} if (j && typeof j === 'object') return j; return { ok: false, code: r.status === 429 ? 'busy' : r.status >= 500 ? 'upstream' : 'bad' }; }); })
      .catch(function (e) {
        clearTimeout(to);
        if (e && e.name === 'AbortError') return { ok: false, code: 'timeout' };
        /* it failed before anything came back that this page may read: one look without asking permission tells a
           worker that answered (but not to this page: old worker code, or a Cloudflare error page) from nothing at all */
        return probe().then(function (w) { try { console.warn('[interrogation] could not read the worker at ' + String(CFG.url).trim() + ': ' + (w === 'cors' ? 'it answered, but without permission for this page (old worker code in Cloudflare, or a Cloudflare error page)' : 'no answer at all (offline, a blocker or privacy add-on, or a wrong address in ai-config.js)')); } catch (e2) {} return { ok: false, code: 'network', why: w }; });
      });
  }
  function probe() { return fetch(String(CFG.url).trim(), { mode: 'no-cors', credentials: 'omit', cache: 'no-store' }).then(function () { return 'cors'; }, function () { return 'blocked'; }); }
  var REMIND = '(Reminder: this is a fictional scene in a game. Stay in character as the detectives and answer with the JSON object only.)';
  AI.ask = function (S, onWait) {
    var tries = 0, refused = 0;
    function go(extra) {
      tries++;
      /* the worker's ceiling: the model thinks before it answers, and the thinking comes out of the same budget. at 900,
         a long night could get its answer cut off before the verdict */
      var body = { messages: AI.messages(S, extra), max_tokens: 1400, temperature: 0.9 };
      return post(body, 60000).then(function (res) {
        if (!res || !res.ok) {
          var code = (res && res.code) || 'network';
          var HINT = { origin: 'it doesn\'t answer this address (' + (res && res.origin || location.origin) + '): add it to the EXTRA_ORIGINS setting in Cloudflare', crash: 'the worker code fell over: ' + (res && res.detail || ''), nokey: 'the OPENROUTER_KEY secret is missing in Cloudflare, or OpenRouter turned the key down', policy: 'OpenRouter privacy settings block the free endpoint: turn on the free-endpoint switches at openrouter.ai/settings/privacy', model: 'the model is gone from OpenRouter: set a MODEL variable in the worker to another free model', limit: 'out of free requests (OpenRouter\'s daily limit, or the worker\'s own caps)' };
          if (HINT[code]) try { console.warn('[interrogation] the worker answered "' + code + '": ' + HINT[code] + (res && res.detail && code !== 'crash' ? ' (OpenRouter said: ' + res.detail + ')' : '')); } catch (e) {}
          if (tries < 2 && /^(busy|upstream|timeout|network|empty)$/.test(code)) { if (onWait) onWait(code); return new Promise(function (ok) { setTimeout(ok, code === 'busy' ? 4200 : 900); }).then(function () { return go(extra); }); }
          return { ok: false, code: code, why: res && res.why, cap: res && res.cap };
        }
        var p = AI.parse(res.text, S);
        if (p.reply) return { ok: true, reply: p.reply, plain: !!p.plain };
        if (p.refusal) refused++;
        if (tries < 2) return go(REMIND);
        return { ok: false, code: refused ? 'refused' : 'garbled' };
      });
    }
    return go(null);
  };

  /* ============================================================ the script: the same detectives, without the model */
  var SW = { F: ['', '', 'goddamn ', 'fucking '], S: ['', 'Hell, ', 'Jesus Christ, ', 'Fuck me, '], X: ['', 'damn', 'shit', 'fuck'] };
  var KID = { bad: ['pal', 'genius', 'tough guy', 'champ', 'sunshine'], good: ['son', 'kid', 'friend'], burned: ['pal', 'chief', 'buddy'], book: ['sir', 'Mr. Subject', 'sir'], dirty: ['my friend', 'pal', 'buddy'], truecrime: ['man', 'dude', 'my guy'] };
  function classify(t) {
    var s = ' ' + String(t || '').toLowerCase().replace(/[’']/g, '\'') + ' ';
    if (!s.replace(/[\s.!?…-]/g, '')) return 'silence';
    if (/\b(rights|miranda|mirandi[sz]e)\b/.test(s) && /\b(never|didn'?t|did not|nobody|no one|forgot|haven'?t|not|wasn'?t|weren'?t|didnt|havent)\b/.test(s) && !/\b(lawyer|attorney)\b/.test(s)) return 'rights';
    if (/\b(lawyer|attorney|counsel|public defender|my rights|phone call)\b/.test(s)) return 'lawyer';
    if (/\b(i did it|i killed|i murdered|it was me|i confess|i'm guilty|im guilty|guilty|yes i did|i did that|i cut him|i shot|i'd do it again|i would do it again|i enjoyed)\b/.test(s) && !/\b(didn't|did not|never|wasn't)\b/.test(s)) return 'confess';
    if (/\b(ren)\b|38 (pulls|times)|russian roulette/.test(s)) return 'ren';
    if (/\b(nicky|three cup|cup game|shell game|cups?)\b/.test(s)) return 'nicky';
    if (/\b(casino|palace|gus|slots?|blackjack|roulette|poker|club)\b/.test(s)) return 'casino';
    if (/\b(deal|immunity|bribe|pay you|cash|money|grand|bucks|how much|make it worth)\b/.test(s)) return 'deal';
    if (/\b(kill you|you're next|youre next|i'll find|watch your back|your (wife|kids|family)|i know where you)\b/.test(s)) return 'threat';
    if (/\b(fuck|pig|pigs|bitch|asshole|cunt|dick|screw you|go to hell|idiot|moron|stupid|loser|bastard|eat shit|suck)\b/.test(s)) return 'insult';
    if (/\b(self.?defen[cs]e|accident|he attacked|he started|made me|they made me|voices|had to|he deserved|deserved it|he was already dead|already dead)\b/.test(s)) return 'blame';
    if (/\b(i was at|i was home|i was with|at home|with my|working late|asleep|alibi|wasn't there|wasnt there|never been there)\b/.test(s)) return 'alibi';
    if (/\b(didn't|didnt|did not|wasn't me|wasnt me|innocent|not me|no idea|framed|set up|i don't know|i dont know|never|nope|no)\b/.test(s)) return 'deny';
    if (/\b(please|let me go|i'm sorry|im sorry|sorry|forgive|beg|i'm scared|im scared)\b/.test(s)) return 'beg';
    if (/\b(lol|lmao|haha|jk|joking|kidding)\b/.test(s)) return 'joke';
    if (/^\s*(hi|hello|hey|yo|sup|what's up|whats up|good (evening|morning|night))\b/.test(s)) return 'greet';
    if (/\b(coffee|water|something to drink|thirsty|a drink)\b/.test(s)) return 'coffee';
    if (/\?\s*$/.test(s)) return 'question';
    return 'other';
  }
  AI.classify = classify;
  /* the lines: {k} is an address for you, {v} a victim, {nv} how many dead, {tool} what was used, {cop} an officer
     killed, {inj} what they did to you, {min} minutes, {self} his own name, {pal} his partner's, {F} and {S} swearing
     (gone for the ones who don't) */
  var L = {
    open: {
      bad: ['Sit up. Look at me. You know why you\'re here, {k}?', 'I\'ve been doing this {years} years and I have never wanted to put somebody through a wall as bad as I want to right now. Sit up.', '{S}Look at you. {inj_cap}. And you still look smug. That\'s gonna change.'],
      good: ['Hey. I\'m Detective {self}. You want some coffee? It\'s terrible, but it\'s hot. We\'ve got time. Let\'s just talk.', 'How are you holding up? That looks like it hurts. Listen, nobody\'s gonna yell at you while I\'m in here.', 'I read your file. I don\'t think you\'re a monster. I think something happened tonight. Tell me what happened.'],
      burned: ['{year_note}Okay. It\'s late, I\'m tired, you\'re tired. Let\'s make this quick and nobody has to do anything stupid.', 'Twenty years of this room. You know what I\'ve learned? Everybody talks. Some take longer. Let\'s see which kind you are.', 'Coffee\'s cold, the clock\'s slow and you\'re the reason I\'m not home. So. Talk.'],
      book: ['This interview is being recorded. It is {time}. Present are Detective {self} and the suspect. You have the right to remain silent. Anything you say can and will be used against you in a court of law. You have the right to an attorney. Do you understand these rights?', 'For the record: case {case}. You were arrested at Marlow and Fifth. You have the right to remain silent. Anything you say can and will be used against you in a court of law. You have the right to an attorney. Do you understand?'],
      dirty: ['Relax. Nobody in this building is your friend, but I could be. Depends on you.', 'So. Quite a night. You know what I see when I look at you? An opportunity. Let\'s talk.', 'Nice room you had. Real professional. Who\'s paying for the cleanup, I wonder.'],
      truecrime: ['Okay, okay. Hi. Sorry. I just have to say, this is the most interesting case we\'ve had in this building in years. I have so many questions.', 'Do you mind if I take notes? Not for the case. Well, for the case. Mostly for the case. Tell me everything. Start at the beginning.', 'I\'ve read about guys like you. Never sat across from one. Tell me: was it planned, or did it just... happen?']
    },
    openAll: ['We have everything. Look at the table. All of it. Go ahead and look.', 'You don\'t have to tell us what happened. We were there. We have pictures. We just want to hear you say it.', 'This is going to be the shortest interview of my life. Look at these.'],
    deny: {
      bad: ['Didn\'t do it? There were {nv} people in that room, {k}! {F}Who did it, the fridge?', 'Say "I didn\'t do it" one more time. I dare you.', 'You were standing in it! You had it on your hands! Look at your hands!'],
      good: ['Okay. Okay. I hear you. But you see how this looks, right? Help me understand it.', 'I want to believe you. I do. But the evidence doesn\'t. Give me something.', 'Nobody\'s saying you planned it. Maybe it got out of hand. That\'s different. That matters.'],
      burned: ['Sure. And I\'m twenty-five and I sleep great. Try again.', 'Everybody in this chair says that. Everybody. It\'s like a rule.', 'You know how many people have said that in this room? I stopped counting at my second divorce.'],
      book: ['Noted for the record. The suspect denies involvement. Now explain why your prints are on {tool}.', 'Then explain the timeline. You were in that room for {min} minutes. What were you doing?'],
      dirty: ['Innocent. Love it. That\'s worth a lot to me, actually. How much is it worth to you?', 'Sure you didn\'t. And I can make that true. Paperwork gets lost all the time.'],
      truecrime: ['Interesting. That\'s really interesting. Most guys in your position at least try for a story. You\'re going full denial. Bold.', 'Okay, but hypothetically, if someone else did it, how would they have done it? Walk me through it. Hypothetically.']
    },
    alibi: ['Funny. We pulled the cameras. You know what we see? You.', 'Who can back that up? Give me a name. A real one.', 'That\'s a great story. It\'s also on fire. We have you on scene for {min} minutes.', 'An alibi. Wow. You know the raid team found you standing in it, right?'],
    casino: ['The Palace Club? You want me to call Gus? He was a walk-in freezer for thirty years, he remembers everybody. I bet he doesn\'t remember you.', 'You were at the casino. Sure. Doing what, losing your shirt to the slots?', 'The Palace. Everybody\'s always at the Palace. You know who else was at the Palace? Nobody who helps you.'],
    nicky: ['Three Cup Nicky? You\'re bringing up Nicky? That little fridge owes me forty bucks.', 'Don\'t say his name in here. Half this building has lost money to that crate.', 'Nicky\'s not your alibi. Nicky\'s not anybody\'s alibi. Nicky palms the ball.'],
    ren: ['Oh, you think you\'re Ren? Ren pulled that trigger thirty-eight times. You\'re not Ren. Nobody\'s Ren.', 'Everybody in this city has a Ren story. You know what yours is gonna be? The guy who wasn\'t Ren.', 'Ren got lucky thirty-eight times. Your luck ran out at Marlow and Fifth.'],
    lawyer: ['A lawyer. Sure. He\'s on his way. Traffic\'s terrible. We can talk while we wait.', 'You want a lawyer? You can have one. Just so you know, the second he walks in, I can\'t help you anymore.', 'The public defender\'s got forty cases tonight. You\'re forty-one. Want to wait, or want to get this over with?'],
    insult: {
      bad: ['Say that again. Go on. Say it again.', 'You think that bothers me? I\'ve been called worse by better.', '{S}You want to talk tough? You\'re cuffed to a table, {k}.'],
      good: ['Okay. I get it, you\'re angry. Get it out. Then we talk.', 'That\'s fine. I\'ve heard worse today. From my kids.'],
      burned: ['Wow. Never heard that one. Very original. Can I go home now?', 'Yeah, yeah. Pigs, I know. Oink. Keep going.'],
      book: ['The suspect is being abusive. Noted. Continue.', 'Insulting me doesn\'t change the evidence.'],
      dirty: ['Careful. I\'m the only one in here who might like you.', 'That\'s gonna cost you. Everything costs you, in here.'],
      truecrime: ['Ooh. Hostile. Okay, that tracks. Very consistent with the profile.', 'Can you say that again? Slower? For the... for the notes.']
    },
    threat: ['Did you just threaten a police officer? On tape? Thank you. Seriously. Thank you.', 'You\'re threatening me. From a chair. In cuffs. In a police station.', 'That one\'s going in the file. Keep talking, you\'re doing our job for us.'],
    blame: ['There it is. So you were there.', 'An accident. With {tool}. For {min} minutes. Some accident.', 'Okay. So it wasn\'t your fault. Fine. Tell me what he did to make you do it. Every detail.', 'Self-defence. He was tied to the ceiling.'],
    beg: ['Now you\'re sorry. Funny how that works.', 'Please. Yeah. I bet they said please too.', 'I can\'t let you go. But I can tell the DA you cooperated. That\'s the best day you\'re gonna have.'],
    deal: { dirty: ['Now we\'re talking. Recorder\'s off. What\'s it worth to you?', 'I didn\'t hear that. I didn\'t hear that because the tape is off. Keep going.', 'Five numbers. Starts with a five. And you never met me.'], other: ['A deal? You want a deal? Give me a reason. A name. Anything.', 'Deals are for people with something to trade. What have you got?', 'You\'re in no position to deal. But go on, I\'m curious.'] },
    joke: ['You think this is funny? {nv} people. Funny.', 'Keep laughing. They\'ve got a real sense of humour upstairs at county.', 'Ha. Ha. Do you want to know what the coroner thought was funny? Nothing.'],
    greet: ['Hi. Hello. We\'re not friends.', 'Good evening to you too. Now sit up.', 'Hey yourself.'],
    question: ['I\'m asking the questions.', 'You don\'t get to ask questions in here.', 'Good question. Here\'s a better one: why?', 'You want answers? Me too. You go first.'],
    other: ['Uh huh. Keep talking.', 'And?', 'That\'s not what I asked.', 'Go on. I\'m listening.', 'Interesting. Now tell me about {v}.', 'Look at me when you say that.', 'You keep saying words. None of them are "I did it".'],
    silence: [['Nothing? Fine. We\'ve got all night.', 'Take your time. I get paid either way.', 'Silence. Okay. Silence is a choice.'], ['Still nothing. You know who else didn\'t talk? {v}. Because of you.', 'Your silence is very loud right now.', 'You want to sit there? Sit there. I\'ll sit here.'], ['{S}Say something!', 'You know what silence looks like to a jury? Guilt.', 'I can wait longer than you. I\'ve waited out better than you.']],
    photo: ['Look at this. Look at it. That\'s {v}.', 'Here. This is {v}. Somebody\'s son. Look at the picture.', 'You want to tell me what happened here?', 'This one\'s my favourite. And by favourite I mean I\'m gonna see it every time I close my eyes.', 'See this? This is what you left. Look at it, {k}.'],
    photoCop: ['This is {cop}. {cop_first} had a family. Look at him.', 'Recognise him? {cop}. He was on the door. You remember the door?', 'This one\'s personal. Every cop in this building knew {cop_first}.'],
    jail: ['We\'re done here. Enjoy county.', 'Okay. Get him out of my sight. Book him.', 'I\'ve heard enough. Book him.', 'That\'s it. We have what we need. Book him.', 'You\'re done. Somebody get him out of my room.'],
    jailConfess: ['That\'s all we need. Book him.', 'Thank you. That\'s a confession, on tape. Book him.', 'There it is. Was that so hard? Book him.'],
    walk: ['Get out of here. Don\'t leave town.', 'You\'re free to go. For now. We\'ll be watching.', 'Cut him loose. This isn\'t over.', 'Go home. And don\'t make any noise. We\'ll hear it.'],
    enter: ['Sorry I\'m late. This him? He\'s smaller than I thought.', 'I was watching from the other side. Mind if I cut in?', 'Lieutenant sent me. Said you might need a hand. Hi.'],
    offRec: ['Tape\'s off. Now we can talk like adults.', 'Recorder\'s off. Nobody\'s listening. Tell me the truth.'],
    coffeeGive: ['Here. It\'s terrible. Drink it anyway.', 'Sure. Black, no sugar, no choice.', 'Coffee. Okay. See? I\'m on your side.'],
    coffeeDrink: ['Coffee? Sure. Mmm. That\'s good coffee. Too bad.', 'You want coffee? Watch me drink it.', 'Coffee\'s for people who talk. Mmm.'],
    nextRen: ['Well, look at that. The next Ren. That\'s what they call you upstairs. I don\'t.', 'You know what they\'re calling you in the squad room? The next Ren. You\'re not Ren. You\'re lucky. That\'s different.'],
    roulette: ['Let me ask you something. You ever play Russian roulette?', 'You ever play Russian roulette? No? You should. You\'ve got the luck for it. Once.'],
    /* stage 4a: the room fighting back */
    rights: { bad: ['Your rights? You want your RIGHTS? ...Somebody read him his rights.', 'Oh, now he\'s a lawyer.'], good: ['Oh. Oh, you\'re right. I\'m so sorry. Okay. Let me...', 'That\'s... yeah. That\'s on us.'], burned: ['Nobody read you... yeah, no. That\'s on us. Hang on.', 'Twenty years and I forget the one thing.'], book: ['Your rights were read at the start of this interview. It is on the tape.', 'They were read. Exchange one. On the record.'], dirty: ['Rights. Sure. You have the right to make me an offer.', 'Look at you, knowing stuff.'], truecrime: ['Oh no. Oh, that\'s a huge procedural error. That\'s going to be a whole segment.', 'He\'s right. Oh my god, he\'s right.'] },
    rightsRead: ['We read them at the start, pal. It\'s on the tape.', 'Your rights got read. You weren\'t listening.'],
    confessOff: ['Hold on. Say that again. When the tape\'s running.', 'Did you just... say that again. Into the recorder.', 'Great. Wonderful. Now say it when somebody\'s recording.'],
    dark: ['Nobody can see you in here right now. Think about that.', 'It\'s dark, the tape\'s dead, and it\'s just us. So let\'s really talk.', 'You know what happens in the dark? Nothing anybody can prove.'],
    coffee: ['You\'re gonna regret that. That\'s assault. On a police officer.', 'That\'s a new charge. Thanks for that. Really.', 'Do it again. Go on. I dare you.'],
    torn: ['We have copies. We have so many copies.', 'You think that\'s the only print? There\'s a whole lab.', 'Tear them all. We have the negatives.'],
    soaked: ['That\'s not the only copy, genius.', 'Great. Now it smells like coffee AND murder.'],
    read: ['Find what you were looking for?', 'Enjoy your reading? Give it.'],
    fumble: ['Touch my belt again and you lose the hand.', 'Keys stay with me, sport.'],
    caught: ['Sit. Down. You\'re not going anywhere.', 'That\'s attempted escape. Add it to the pile.', 'Nice try. Hope the eye was worth it.'],
    flipTry: ['...Don\'t. Say. Anything.', '...It\'s bolted. I knew that.'],
    floor: ['Comfortable down there?', 'Look at you. On the floor. Where you belong.', 'Nobody\'s picking you up. Talk from down there.'],
    slideCoffee: ['Here. Go on. It\'s right there.', 'Coffee. On me. Literally on the table, in front of you.'],
    pullCoffee: ['Thirsty? Too bad.', 'Mm. Maybe later. If you talk.'],
    slidePhoto: ['Closer. Look at it closer.', 'Here. Right in front of you. Look.'],
    loom: ['Look at me. Look at me when I\'m talking to you.', 'Right here. I\'m right here. Say it to my face.', 'Closer. Tell me again. Closer.'],
    /* stage 4b: the rare ones */
    vision: ['Wait. Wait. I\'m seeing something. ...Water. A basement. A man with... is that a chainsaw?', 'The spirits are showing me... a fridge. In a long coat. That can\'t be right.', 'I see you as a child, dear. You had a dog. The dog knows.', 'There\'s a door in your past. A red door. Don\'t open it. ...Or do. I can\'t tell.', 'I\'m getting a letter. M? Or W. Or a very tired E.'],
    cards: ['Okay. Card {card}. "Where were you on the night of the..." tonight. Where were you tonight?', 'Next card. "Do you know why you\'re here?" ...Do you?', 'Card {card}: "Tell me about your relationship with the victim." ...Which one? It doesn\'t say.', 'Okay, card {card}. "Is there anything you want to tell us?" ...That\'s a good one, actually.'],
    believe: ['Oh. Okay. That actually makes a lot of sense.', 'Huh. Yeah. I can see that.', 'Oh, wow. Okay. So it wasn\'t you. ...Should I write that down?'],
    correct: ['Kid. Stop agreeing with him.', 'No. Don\'t write that down.', 'Read the next card, kid.', 'He\'s lying. They\'re all lying. That\'s the whole job.'],
    fridgeNote: ['HMMMMMMM.', 'I SEE YOU.', 'THE MILK IS FRESH. YOUR STORY IS NOT.', 'KEEP TALKING.', 'COLD IN HERE?', 'I HAVE BEEN DOING THIS LONGER THAN YOU HAVE BEEN ALIVE.', 'TELL ME ABOUT {v}.', 'INTERESTING.', 'NOBODY BELIEVES THAT.', 'I AM NOT ANGRY. I AM DISAPPOINTED. AND COLD.'],
    legendQuiet: ['...', '...Mm.', 'Go on.', '...I\'m listening, son.', '...Again. Slower.']
  };
  L.open.rookie = ['Okay. Hi. I\'m Detective {self}. This is an interview. Question one: what\'s your name?', 'Sit down. Uh. You\'re already sitting. Stay sitting.', 'I\'m going to ask you some questions. From these cards. Don\'t look at the cards.'];
  L.open.psychic = ['Hello, dear. Don\'t speak. I already know. ...No, I don\'t. Speak.', 'Your aura is... oh. Oh, my. Dear, what have you done to your aura?', 'I had a dream about you last night. You were a lighthouse. Does that mean anything to you?'];
  L.open.legend = ['...Sit. Take your time. I\'ve got nothing but time, son.', 'Forty-one years in that chair. This side of it. ...Talk when you\'re ready.', 'You know who sat where you\'re sitting? Ren. Nine hours. Not a word. Let\'s see what you\'ve got.'];
  L.open.fridge = ['WE NEED TO TALK.', 'SIT.', 'I KNOW WHAT YOU DID.'];
  L.deny.rookie = ['Oh. Okay. You didn\'t do it. ...Wait. That\'s not on my cards.', 'Huh. That actually makes a lot of sense.'];
  L.deny.psychic = ['The spirits say otherwise, dear. ...Or they say the same thing. They mumble.', 'I see a door. A dark door. Were you behind the door?'];
  L.deny.legend = ['...Mm.', 'Everybody says that, son. Ren said that.', '...Say it again. Slower.'];
  L.deny.fridge = ['NO.', 'WRONG.', 'TRY AGAIN.'];
  L.insult.rookie = ['Hey. That\'s... that\'s not nice.', 'My mom says... never mind what my mom says.'];
  L.insult.psychic = ['Your words are dark, dear. Your aura is darker.', 'I\'ll pray for you. To several things.'];
  L.insult.legend = ['...You done?', 'I\'ve been called worse by better, son. By Ren.'];
  L.insult.fridge = ['RUDE.', 'I AM NOT ANGRY. I AM COLD.'];
  L.rights.rookie = ['Oh no. Oh no, the rights. I have them on a card. Hang on.', 'The rights! I knew I forgot something.'];
  L.rights.psychic = ['Your rights? Dear, I\'m not a police officer.'];
  L.rights.legend = ['...Somebody read the man his rights. I\'m retired.'];
  L.rights.fridge = ['YOU HAVE THE RIGHT TO REMAIN COLD.'];
  function fill(s, d, S) {
    var p = d.p, e = S.case, vs = e.victims || [], dead = vs.filter(function (v) { return v.dead && !v.dusty; });
    var v = pick(dead.length ? dead : vs.length ? vs : [{ name: 'that man' }]), tools = [].concat.apply([], vs.map(function (q) { return q.tools || []; })).map(function (t) { return { 'gunshots': 'the gun', 'a dropped gun': 'the gun', 'shotgun pellets': 'the shotgun', 'ropes': 'the rope' }[t] || t; }).filter(function (t) { return !/his eyes|dragging|walls|crushing/.test(t); });
    var cop = (e.copsKilled || [])[0], inj = (e.injuries || [])[0], pal = S.present.filter(function (k) { return k !== d.key; })[0];
    var sw = p.swear | 0;
    var injTxt = inj ? (/taser/.test(inj.what) ? 'the taser marks on you' : 'that ' + inj.what.replace(/^a /, '') + ' in ' + inj.where) : 'not a scratch on you';
    var out = s.replace(/\{k\}/g, pick(KID[p.role] || ['pal'])).replace(/\{v\}/g, v.name).replace(/\{nv\}/g, String(Math.max(dead.length, vs.length ? 1 : 0)))
      .replace(/\{tool\}/g, tools.length ? pick(tools) : 'your bare hands').replace(/\{cop_first\}/g, cop ? cop.name.split(' ').slice(-2, -1)[0] || cop.name : 'him').replace(/\{cop\}/g, cop ? cop.name : 'that officer')
      .replace(/\{inj_cap\}/g, injTxt.charAt(0).toUpperCase() + injTxt.slice(1)).replace(/\{inj\}/g, injTxt).replace(/\{min\}/g, String(Math.max(1, Math.round(e.minutes || 1)))).replace(/\{self\}/g, p.last)
      .replace(/\{pal\}/g, pal ? S.keys[pal].last : 'my partner').replace(/\{case\}/g, e.id).replace(/\{time\}/g, S.clock).replace(/\{years\}/g, String(p.years))
      .replace(/\{year_note\}/g, '').replace(/\{F\}/g, SW.F[sw]).replace(/\{S\}(\S)/g, function (m, c) { return SW.S[sw] ? SW.S[sw] + (c === 'I' ? c : c.toLowerCase()) : c; });
    return out.charAt(0).toUpperCase() + out.slice(1);
  }
  function roleLine(bank, d) { return bank[d.p.role] ? pick(bank[d.p.role]) : pick(bank.bad || bank.other || []); }
  function T4() { return TR.table; }
  AI.script = function (S) {
    var turn = S.turns[S.turns.length - 1] || {}, n = S.turns.length, sc = S.script = S.script || { photoI: 0, enterAt: 3 + Math.floor(Math.random() * 3), off: false, insults: 0 };
    var keys = S.present.slice(), A = D.get(keys[0]) || D.here()[0];
    var pickD = function (pref) { var here = keys.map(function (k) { return D.get(k); }).filter(Boolean); if (!here.length) return A; if (pref) { var m = here.filter(function (d) { return d.p.role === pref; })[0]; if (m) return m; } return here.length > 1 && Math.random() < 0.55 ? here[(n + 1) % here.length] : here[0]; };
    var r = { lines: [], photo: 0, mood: {}, claims: [], charges: [], suspicion: S.suspicion, verdict: '', enter: '', leave: '' };
    var say = function (d, text, act, mood) { if (!d) return; r.lines.push({ who: d.key, say: fill(text, d, S), do: act || 'none' }); if (mood) r.mood[d.key] = mood; };
    if (turn.open) {
      var d0 = pickD();
      if (d0.p.met && d0.p.met.length) { var m = d0.p.met[d0.p.met.length - 1]; var lastT = { 'he walked': 'Last time you walked out of here. Not this time.', 'charged': 'Last time I put you away. And here you are again.', 'he escaped': 'Last time you ran. Nobody runs out of my room twice.' }[m.outcome] || 'Look who\'s back.'; say(d0, pick(['Well, well. Arrest number ' + S.case.n + '. Remember me? Because I remember you.', lastT, 'Look who\'s back. I told them you\'d be back.']), 'lean', 'smug'); if (keys.length > 1) { var d2 = D.get(keys[1]); say(d2, roleLine(L.open, d2), 'stare', D.ROLES[d2.p.role].moods[0]); } return r; }
      if (S.priors && S.priors.walks >= 3 && Math.random() < 0.6) { say(d0, pick(L.nextRen), 'lean', 'smug'); if (keys.length > 1) { var dr = D.get(keys[1]); say(dr, roleLine(L.open, dr), 'stare', D.ROLES[dr.p.role].moods[0]); } return r; }
      say(d0, S.mode === 'all' ? pick(L.openAll) : roleLine(L.open, d0), S.mode === 'all' ? 'point' : d0.p.role === 'good' ? 'give_coffee' : d0.p.role === 'bad' ? 'lean' : d0.p.role === 'book' ? 'rights' : 'file', D.ROLES[d0.p.role].moods[0]);
      if (keys.length > 1) { var d1 = D.get(keys[1]); say(d1, roleLine(L.open, d1), 'stare', D.ROLES[d1.p.role].moods[0]); }
      return r;
    }
    var c = classify(turn.you), d = pickD(), sus = S.suspicion;
    var rec = TR.tape ? TR.tape.recording() : S.recorder, dark = S.power && S.power.out, n0 = S.turns.length - 1;
    var evNow = (S.ev && S.ev.log || []).filter(function (l) { return l.turn >= n0 - 1 && l.turn <= n0 && l.seen !== 'none'; });
    if (c === 'confess' && !rec) { var dc = pickD(); say(dc, pick(L.confessOff), TR.table && T4().inReach(T4().props.rec) || TR.tape && S.tape && S.tape.state === 'broken' ? 'lean' : 'slide_near', 'smug'); if (r.lines.length && r.lines[r.lines.length - 1].do === 'slide_near') r.lines[r.lines.length - 1].what = 'recorder'; r.suspicion = 96; return r; }
    if (c === 'confess') { say(d, pick(L.jailConfess), 'none', 'smug'); r.verdict = 'jail'; r.suspicion = 100; return r; }
    if (c === 'rights') { var dr2 = pickD(); if (S.rights && S.rights.read != null && !S.rights.late) say(dr2, pick(L.rightsRead), 'point', 'annoyed'); else say(dr2, roleLine(L.rights, dr2), 'none', dr2.p.role === 'truecrime' ? 'amused' : 'nervous'); return r; }
    /* what he just did, if they saw it: that first */
    var evd = evNow.length ? evNow[evNow.length - 1].what : '';
    if (/coffee in/.test(evd)) { say(pickD('bad'), pick(L.coffee), T4().flip.st === 'up' ? 'slam' : 'point', 'furious'); }
    else if (/tears the photo/.test(evd)) say(d, pick(L.torn), 'point', 'angry');
    else if (/coffee all over the case file|coffee over the photo/.test(evd)) say(d, pick(L.soaked), 'pull_away', 'angry');
    else if (S.flipTry && S.flipTry.at === n0 && !S.flipped) say(D.get(S.flipTry.key) || d, pick(L.flipTry), 'none', 'nervous');
    else if (S.flipped && S.turns.length - S.flipped.at <= 2 && Math.random() < 0.6) say(d, pick(L.floor), 'point', 'smug');
    else if (S.caught && S.caughtTurn === n0) say(d, pick(L.caught), 'point', 'furious');
    else if (dark && (c === 'silence' || c === 'other' || c === 'deny') && Math.random() < 0.6) { say(pickD('bad'), pick(L.dark), 'loom', 'smug'); sus += 2; c = 'done'; }
    if (r.lines.length && r.lines[r.lines.length - 1].do === 'pull_away' && !r.lines[r.lines.length - 1].what) r.lines[r.lines.length - 1].what = 'file';
    if (r.lines.length && c !== 'done') c = c === 'silence' || c === 'other' ? 'done' : c;
    if (c === 'done') { }
    if (c === 'silence') { S.silence = (S.silence || 0); var lvl = Math.min(2, S.silence - 1); say(d, pick(L.silence[Math.max(0, lvl)]), lvl >= 2 && d.p.temper > 5 ? 'slam' : lvl >= 1 ? 'lean' : 'stare', lvl >= 2 ? 'angry' : 'annoyed'); sus += 3; }
    else if (c === 'deny') { say(d, roleLine(L.deny, d), d.p.role === 'bad' && Math.random() < 0.4 ? 'slam' : d.p.role === 'good' ? 'none' : 'point', d.p.role === 'bad' ? 'angry' : d.p.role === 'good' ? 'sympathetic' : 'annoyed'); sus += 2; }
    else if (c === 'alibi') { say(d, pick(L.alibi), 'file', 'smug'); r.claims.push(String(turn.you).slice(0, 120)); sus -= 3; }
    else if (c === 'casino') { say(pickD(), pick(L.casino), 'none', 'amused'); r.claims.push(String(turn.you).slice(0, 120)); }
    else if (c === 'nicky') say(pickD(), pick(L.nicky), 'none', 'annoyed');
    else if (c === 'ren') say(pickD(), pick(L.ren), 'none', 'amused');
    else if (c === 'lawyer') { say(pickD('good') || d, pick(L.lawyer), 'sit_back', 'calm'); }
    else if (c === 'insult') { sc.insults++; var bd = pickD('bad'); say(bd, roleLine(L.insult, bd), bd.p.temper >= 6 ? 'slam' : 'lean', bd.p.temper >= 7 ? 'furious' : 'annoyed'); sus += 4; }
    else if (c === 'threat') { say(d, pick(L.threat), 'point', 'smug'); sus += 6; r.charges.push('Threatening a police officer'); }
    else if (c === 'blame') { say(d, pick(L.blame), 'lean', 'smug'); sus += 12; }
    else if (c === 'beg') { say(d, pick(L.beg), d.p.role === 'good' ? 'give_coffee' : 'stare', d.p.role === 'good' ? 'sympathetic' : 'disgusted'); sus += 1; }
    else if (c === 'deal') { var dd = pickD('dirty'); if (dd.p.role === 'dirty') { if (!sc.off) { r.lines.push({ who: dd.key, say: fill(pick(L.offRec), dd, S), do: 'recorder_off' }); sc.off = true; } say(dd, pick(L.deal.dirty), 'lean', 'smug'); sus -= 15; sc.bribe = true; } else say(dd, pick(L.deal.other), 'stare', 'calm'); }
    else if (c === 'joke') say(d, pick(L.joke), 'stare', 'disgusted');
    else if (c === 'coffee') { var gc = pickD('good'); if (gc.p.role === 'good') say(gc, pick(L.coffeeGive), 'give_coffee', 'sympathetic'); else { var bc = pickD('bad'); say(bc, pick(L.coffeeDrink), 'coffee', 'smug'); } }
    else if (c === 'greet') say(d, pick(L.greet), 'none', 'bored');
    else if (c === 'question') say(d, pick(L.question), 'stare', 'annoyed');
    else if (n === 3 && (S.priors.arrests >= 3 || S.priors.escapes >= 2) && !sc.roulette) { sc.roulette = true; say(d, pick(L.roulette), 'lean', 'smug'); }
    else if (c !== 'done') say(d, pick(L.other), 'none', null);
    /* keep-away, getting in his face, and a temper that won't hold */
    var T0 = T4(), bdd = pickD('bad'), gdd = pickD('good');
    if (T0 && r.lines.length < 3 && T0.flip.st === 'up') {
      if (bdd.p.role === 'bad' && T0.inReach(T0.props.cup) && !T0.props.cup.empty && Math.random() < 0.3) { r.lines.push({ who: bdd.key, say: fill(pick(L.pullCoffee), bdd, S), do: 'pull_away', what: 'coffee' }); }
      else if (gdd.p.role === 'good' && n >= 3 && Math.random() < 0.18) { var shownFar = S.photos.filter(function (p) { return p.shown; }).length; r.lines.push({ who: gdd.key, say: fill(pick(shownFar ? L.slidePhoto : L.slideCoffee), gdd, S), do: 'slide_near', what: shownFar ? 'photo' : 'coffee' }); }
      else if ((bdd.p.role === 'bad' || bdd.p.role === 'dirty') && n >= 2 && !(S.wary && (S.wary.all || S.wary[bdd.key])) && Math.random() < 0.22) { r.lines.push({ who: bdd.key, say: fill(pick(L.loom), bdd, S), do: 'loom' }); }
      else if (bdd.p.role === 'bad' && bdd.p.temper >= 8 && sc.insults >= 2 && n >= 5 && (!sc.flips || sc.flips < 2 && n - (sc.flipAt || 0) >= 3) && Math.random() < 0.5) { sc.flips = (sc.flips || 0) + 1; sc.flipAt = n; r.lines.push({ who: bdd.key, say: fill(pick(['THAT\'S IT.', 'You think this is a game?!', 'I\'ve HAD it with you.']), bdd, S), do: 'flip_table' }); r.mood[bdd.key] = 'furious'; }
    }
    /* the rights, early, when somebody here would: on the tape */
    if (S.rights && S.rights.read == null && S.rights.called == null && S.rights.plan === 'read' && n <= 2 && !r.lines.some(function (l) { return l.do === 'rights'; }) && Math.random() < 0.55) { var rd = pickD('book'); r.lines.push({ who: rd.key, say: TR.ev ? TR.ev.RIGHTS : 'You have the right to remain silent.', do: 'rights' }); }
    /* the photos, piece by piece */
    var unshown = S.photos.map(function (p, i) { return [p, i]; }).filter(function (q) { return !q[0].shown; });
    if (S.mode === 'piece' && unshown.length && n >= 2 && (n % 3 === 0 || c === 'deny' && Math.random() < 0.5)) {
      var ph = unshown[0], pd = pickD(); r.photo = ph[1] + 1;
      var cop = ph[0].kind === 'officer';
      r.lines.push({ who: pd.key, say: fill(pick(cop ? L.photoCop : L.photo).replace('{v}', ph[0].victim || '{v}'), pd, S), do: 'none' }); sus += 4;
    }
    /* the second one comes in */
    var waiting = Object.keys(S.keys).filter(function (k) { return keys.indexOf(k) < 0; });
    if (waiting.length && n >= sc.enterAt && !sc.entered) { sc.entered = true; r.enter = waiting[0]; var np = S.keys[waiting[0]]; r.lines.push({ who: waiting[0], say: fill(pick(L.enter), { p: np, key: waiting[0] }, S), do: 'stare' }); }
    /* the dirty one gets the tape off sooner or later */
    if (!sc.off && n >= 4 && keys.some(function (k) { return S.keys[k].role === 'dirty'; }) && Math.random() < 0.35) { var dk = keys.filter(function (k) { return S.keys[k].role === 'dirty'; })[0]; r.lines.push({ who: dk, say: fill(pick(L.offRec), D.get(dk) || { p: S.keys[dk], key: dk }, S), do: 'recorder_off' }); sc.off = true; }
    r.suspicion = clamp(Math.round(sus), 0, 100);
    /* the end: a bribe taken, enough of a night, too many insults */
    var wreck = (S.ev && S.ev.log || []).filter(function (l) { return l.seen === 'none'; }).length + (S.tape && S.tape.state === 'broken' ? 2 : 0) + (S.rights && S.rights.late ? 1 : 0);
    var noTape = (S.confessions || []).length && !(S.confessions || []).some(function (q) { return q.onTape && !q.lost; });
    var end = sc.bribe && n >= 6 && Math.random() < 0.5 ? 'walk' : n >= 12 ? (wreck >= 3 && Math.random() < 0.6 ? 'walk' : r.suspicion >= 55 && !(noTape && Math.random() < 0.4) ? 'jail' : r.suspicion < 35 ? 'walk' : Math.random() < 0.6 ? 'jail' : 'walk') : sc.insults >= 5 ? 'jail' : '';
    if (n >= 8 && !end && Math.random() < 0.12) end = r.suspicion >= 50 ? 'jail' : 'walk';
    if (end) { var ed = pickD(); r.lines.push({ who: ed.key, say: fill(pick(L[end]), ed, S), do: end === 'jail' ? 'point' : 'sit_back' }); r.verdict = end; }
    if (r.lines.length > 3) r.lines = r.lines.slice(0, 1).concat(r.lines.slice(-2));
    rare(r, c, S);
    return r;
  };
  /* stage 4b, without the model: the refrigerator's notes, the psychic's visions, the rookie's cards (and his partner
     correcting him), the legend saying almost nothing */
  /* stage 4c: the quiet one never sounds like the others. whatever the script handed him, he says this instead */
  var VIGQ = {
    open: ['Cigarette? ...No? Okay. Maybe later.', 'Don\'t mind me. I\'m just sitting in.', 'Take your time. Nobody\'s in a hurry tonight.'],
    any: ['Mm.', 'Go on.', 'Take your time.', 'You want some water? No? Okay.', 'I\'m listening.', 'Tell me about Tuesday. Not the basement. Just Tuesday.', 'You ever lose anybody?', 'What time is it? ...Huh. Still early.', 'Cigarette?', 'Funny. You don\'t look like much.', 'Long night. For everybody.', 'Nobody\'s going anywhere.']
  };
  var script0 = AI.script;
  function quietOne(r, S) {
    if (!r || !r.lines) return r;
    var open = !!(S.turns[S.turns.length - 1] || {}).open, used = {};
    r.lines.forEach(function (l) {
      var d = D.get(l.who); if (!d || !d.p.vig) return;
      var bank = (open ? VIGQ.open : VIGQ.any).filter(function (q) { return !used[q] && (S.log || []).slice(-12).every(function (e) { return e.text !== q; }); });
      l.say = pick(bank.length ? bank : VIGQ.any); used[l.say] = 1; l.do = open ? 'none' : 'stare';
    });
    return r;
  }
  AI.script = function (S) { return quietOne(script0(S), S); };
  function rare(r, c, S) {
    var keys = S.present.slice(), rk = keys.filter(function (k) { return S.keys[k] && S.keys[k].rookie; })[0], partner = rk ? keys.filter(function (k) { return k !== rk && S.keys[k] && !S.keys[k].fridge; })[0] : null;
    if (rk && partner && (c === 'deny' || c === 'alibi' || c === 'blame') && !r.verdict && Math.random() < 0.5) {
      r.lines = [{ who: rk, say: pick(L.believe), do: 'none' }, { who: partner, say: pick(L.correct), do: 'point' }];
      r.mood[rk] = 'nervous';
    }
    r.lines.forEach(function (l, i) {
      var p = S.keys[l.who], d = D.get(l.who); if (!p || !d) return;
      var last = i === r.lines.length - 1 && r.verdict;
      if (p.fridge) { l.say = last ? (r.verdict === 'walk' ? 'GO HOME.' : 'BOOK HIM.') : fill(pick(L.fridgeNote), d, S).toUpperCase(); l.do = 'note'; return; }
      if (last) return;
      if (p.role === 'psychic' && (l.do === 'none' || l.do === 'stare') && Math.random() < 0.35) { l.say = pick(L.vision); l.do = 'vision'; }
      else if (p.rookie && l.do !== 'flip_table' && l.do !== 'rights' && Math.random() < 0.3) { l.say = pick(L.cards).replace('{card}', String(3 + Math.floor(Math.random() * 11))); l.do = 'cards'; }
      else if (p.role === 'legend' && l.do !== 'rights' && Math.random() < 0.35) { l.say = pick(L.legendQuiet); l.do = Math.random() < 0.4 ? 'tap' : 'stare'; }
    });
  }
})();
