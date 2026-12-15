/* ============================================================
   TORTURE ROOM: the record.
   everything that follows you from one arrest to the next, kept in
   one place both rooms read: your face (the same face every time,
   a little worse each time), the name the precinct has for you,
   what a judge gives you for a night's work, and what the paper
   says about it in the morning. nothing in here is random twice:
   the same arrest always gets the same sentence and the same
   front page, so the rap sheet can show them again a month later.
============================================================ */
(function () {
  'use strict';
  var TR = window.TR = window.TR || {};
  var REC = TR.rec = {};
  var RKEY = 'ffs_torture_rapsheet', PKEY = 'ffs_torture_press';

  /* ---------------- dice that remember: the same seed, the same rolls */
  function hash(s) { s = String(s); var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = hash(seed) || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function pick(R, a) { return a[Math.floor(R() * a.length)]; }
  REC.rng = rng; REC.hash = hash; REC.pick = pick;
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function list(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  var NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  function num(n) { return n < NUM.length ? NUM[n] : String(n); }
  function nth(n) { var s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
  var NTH = ['zeroth', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
  function nthW(n) { return n < NTH.length ? NTH[n] : nth(n); }
  function times(n) { return n === 1 ? 'once' : n === 2 ? 'twice' : num(n) + ' times'; }
  REC.num = num; REC.nth = nth; REC.times = times;

  /* ---------------- the sheet itself */
  REC.load = function () { try { var r = JSON.parse(localStorage.getItem(RKEY) || 'null'); if (r && r.arrests) return r; } catch (e) {} return { v: 1, arrests: [], escapes: 0, walks: 0, wanted: null }; };
  /* old transcripts go first when the browser's storage fills up: the newest twelve keep theirs */
  function trim(r, keep) { var n = r.arrests.length; r.arrests.forEach(function (a, i) { if (i < n - keep && a.interview && a.interview.transcript) { a.interview.transcript = null; a.interview.lost = true; } }); }
  REC.save = function (r) {
    trim(r, 12);
    /* the fridge door: what the file says about you */
    var A = null; try { A = top.ACH; } catch (e) {}
    if (A && r && r.arrests) {
      try { if (r.arrests.length >= 5) A.hit('frequent_flyer'); } catch (e) {}
      try { if (r.arrests.some(function (a) { return a.sentence && (a.sentence.totalMonths || 0) >= 12000; })) A.hit('consecutive'); } catch (e) {}
      try { if (r.arrests.length && REC.aka(r).length) A.hit('aka'); } catch (e) {}
    }
    try { localStorage.setItem(RKEY, JSON.stringify(r)); return true; }
    catch (e) { trim(r, 3); try { localStorage.setItem(RKEY, JSON.stringify(r)); return true; } catch (e2) { return false; } }
  };
  REC.find = function (r, id) { return r.arrests.filter(function (a) { return a.id === id; })[0] || null; };
  REC.indexOf = function (r, id) { for (var i = 0; i < r.arrests.length; i++) if (r.arrests[i].id === id) return i; return -1; };

  /* ---------------- you: the face in the photo. made once, the first time anybody needs it, kept for good */
  var SKINS = [[24, 34, 72], [26, 38, 64], [22, 40, 56], [20, 36, 46], [18, 32, 36], [25, 30, 68], [28, 42, 60], [22, 30, 30], [26, 26, 74]];
  var HAIRC = ['#1c140e', '#2a1d14', '#3b2a1c', '#59412b', '#7a5a3a', '#a0522d', '#b89060', '#14100c', '#8e8a84'];
  var EYES = ['#4a3122', '#3a2a1a', '#5a6a3a', '#3e5f7a', '#6a7a80', '#5c4630'];
  var SLEEVES = ['#2a2b2e', '#3b3f45', '#4a3a2a', '#24323f', '#3a3a30', '#5a2a2a', '#2f3a2f'];
  REC.you = function (r, noSave) {
    if (r.you && r.you.v === 1) return r.you;
    var R = rng('you' + Date.now() + Math.random());
    var y = {
      v: 1, seed: Math.floor(R() * 1e9), skin: pick(R, SKINS).slice(),
      hair: pick(R, ['messy', 'messy', 'buzz', 'mullet', 'long', 'slick', 'shaggy', 'curly', 'bald', 'crop']), hairCol: pick(R, HAIRC),
      facial: pick(R, [null, null, 'stubble', 'stubble', 'goatee', 'stache', 'beard', 'chinstrap']),
      eye: pick(R, EYES), brow: 0.6 + R() * 0.8, nose: R(), jaw: R(), ears: R(), lips: R(), face: R(),
      mole: R() < 0.25 ? { x: R() * 1.2 - 0.6, y: R() * 0.5 + 0.1 } : null,
      height: 66 + Math.floor(R() * 10), age: 23 + Math.floor(R() * 22),
      sleeve: pick(R, SLEEVES), shirt: pick(R, ['tee', 'tee', 'hoodie', 'flannel', 'tank', 'work'])
    };
    r.you = y; if (!noSave) REC.save(r);
    return y;
  };
  /* stage 4c: the file, closed. the man died in Interview 2; the next one they book is somebody else: a new face, no
     priors, nobody's nickname. the old one goes in a drawer, and the detectives who knew him only know a face that
     looks a bit like this one */
  REC.closeFile = function (r) {
    if (!r || !r.dead) return false;
    var st = REC.stats(r), nk = REC.nickname(r);
    (r.closed = r.closed || []).push({ you: r.you || null, nick: nk && nk.name !== 'NEW GUY' ? nk.name : '', aka: REC.aka(r), dead: r.dead, closedAt: Date.now(),
      arrests: r.arrests.map(function (a) { return { id: a.id, n: a.n, date: a.date, outcome: a.outcome, kind: a.press && a.press.kind || '', why: a.press && a.press.why || '', charges: (a.charges || []).slice(0, 3), sentence: a.sentence ? a.sentence.short || a.sentence.text || '' : '', dead: (a.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length, cops: (a.copsKilled || []).length }; }),
      stats: { arrests: st.arrests, bodies: st.bodies, cops: st.cops, walked: st.walked, escaped: st.escaped, jailed: st.jailed, months: st.months, lifes: st.lifes } });
    if (r.closed.length > 6) r.closed.splice(0, r.closed.length - 6);
    r.arrests = []; r.you = null; r.escapes = 0; r.walks = 0; r.custody = 0; r.wanted = null; r.lawyer = null; r.celeste = null; r.dead = null;
    try {
      var dk = 'ffs_torture_detectives', ds = JSON.parse(localStorage.getItem(dk) || 'null');
      if (ds && ds.list) { ds.list.forEach(function (p) { if (p.met && p.met.length) { p.metDead = (p.metDead || []).concat([{ how: 'a suspect he questioned ' + times(p.met.length) + ' died in Interview 2', n: p.met.length, at: Date.now() }]).slice(-3); p.met = []; } }); localStorage.setItem(dk, JSON.stringify(ds)); }
    } catch (e) {}
    return true;
  };
  /* the colour of you, for anything that draws your hands */
  REC.skinCss = function (y, dl) { var s = y.skin; return 'hsl(' + s[0] + ',' + s[1] + '%,' + Math.max(6, s[2] - (dl || 0)) + '%)'; };

  /* ---------------- what the sheet adds up to (up to arrest number "upto", for how it read back then) */
  REC.stats = function (r, upto) {
    var as = r.arrests.slice(0, upto == null ? r.arrests.length : upto);
    var o = { arrests: as.length, jailed: 0, walked: 0, escaped: 0, keys: 0, gas: 0, hostage: 0, died: 0, gunned: 0, released: 0, pending: 0, ran: 0, bodies: 0, victims: 0, cops: 0, copsHurt: 0, dusty: 0, lawyer: 0, hat: 0, lifes: 0, months: 0, tools: {}, chainsaw: 0, shots: 0, maxTier: 0, unfit: 0, celeste: 0, celWalk: 0, quits: 0 };
    as.forEach(function (a) {
      if (a.outcome === 'jailed') o.jailed++; else if (a.outcome === 'walked') o.walked++; else if (a.outcome === 'escaped') { o.escaped++; if (a.press && a.press.kind === 'keys') o.keys++; else if (a.press && a.press.kind === 'hostage') o.hostage++; else o.gas++; } else if (a.outcome === 'pending') o.pending++; else if (a.outcome === 'died') o.died++; else o.released++;
      if (a.interview && a.interview.gun && a.interview.gun.out) o.gunned++;
      (a.victims || []).forEach(function (v) { o.victims++; if (v.dusty) o.dusty++; else if (v.dead) o.bodies++; (v.tools || []).forEach(function (t) { o.tools[t] = (o.tools[t] || 0) + 1; }); });
      o.cops += (a.copsKilled || []).length; o.copsHurt += (a.copsHurt || []).length;
      if (a.lawyer) o.lawyer++; if (a.hat) o.hat++; if (a.fled) o.ran++;
      /* stage 4b */
      if (a.unfit) o.unfit++; if (a.celeste) { o.celeste++; if (a.celeste.outcome === 'walk') o.celWalk++; } if (a.interview && a.interview.quits) o.quits += a.interview.quits.length;
      if (a.sentence) { o.months += a.sentence.totalMonths || 0; o.lifes += a.sentence.life || 0; }
      o.chainsaw += a.chainsaw || 0; o.shots += a.shots || 0; o.maxTier = Math.max(o.maxTier, a.maxTier || a.tier || 0);
    });
    if (upto == null) o.ran = Math.max(o.ran, r.escapes || 0);
    return o;
  };
  /* what you use most, as the precinct sees it */
  var SIG = [
    [/chainsaw/, 'the chainsaw', ['SAWDUST', 'THE LUMBERJACK', 'TIMBER'], 'CHAINSAW KILLER'],
    [/nail gun/, 'the nail gun', ['NAILS', 'THE CARPENTER'], 'NAIL GUN MANIAC'],
    [/staple gun/, 'the staple gun', ['THE STAPLER', 'OFFICE SUPPLY'], 'STAPLE GUN KILLER'],
    [/razor/, 'a razor', ['THE BARBER', 'SWEENEY'], 'RAZOR KILLER'],
    [/scalpel/, 'a scalpel', ['DOC', 'THE SURGEON'], 'SCALPEL KILLER'],
    [/knife/, 'a knife', ['THE CARVER', 'SLICE'], 'KNIFE KILLER'],
    [/gunshot|pellet|dropped gun/, 'a gun', ['TRIGGER', 'BUCKSHOT'], 'BASEMENT GUNMAN'],
    [/spike/, 'spikes', ['THE IMPALER', 'SPIKE'], 'SPIKE KILLER'],
    [/rope|chain/, 'rope and chain', ['KNOTS', 'THE RIGGER'], 'BASEMENT STRANGLER'],
    [/light fixture/, 'the light fixture', ['LAMPSHADE'], 'LAMP KILLER'],
    [/bare hands|crushing|thrown into the walls|police shield|blast/, 'his hands', ['MITTS', 'BULLDOZER'], 'BARE-HANDED KILLER']
  ];
  function signature(tools) {
    var best = null, bn = 0;
    for (var t in tools) { if (/his eyes|dragging/.test(t)) continue; if (tools[t] > bn) { bn = tools[t]; best = t; } }
    if (!best) return null;
    for (var i = 0; i < SIG.length; i++) if (SIG[i][0].test(best)) return { key: SIG[i][1], tool: SIG[i][1], names: SIG[i][2], killer: SIG[i][3] };
    return null;
  }
  REC.signature = function (a) { var t = {}; (a.victims || []).forEach(function (v) { (v.tools || []).forEach(function (x) { t[x] = (t[x] || 0) + 1; }); }); return signature(t); };

  /* ---------------- the name they have for you down at the precinct. it changes as the sheet grows */
  REC.nickname = function (r, upto) {
    var s = REC.stats(r, upto), y = r.you || { seed: 7 };
    if (!s.arrests) return null;
    if (s.gas >= 2) return { name: 'GAS LEAK', why: s.gas + ' interview rooms with nobody left alive in them' };
    if (s.keys >= 2) return { name: 'THE LOCKSMITH', why: 'walked out of Precinct 9 ' + s.keys + ' times without being let out' };
    /* stage 4c */
    if (s.hostage >= 1) return { name: 'THE HOSTAGE TAKER', why: 'walked a detective out the front door of Precinct 9' + (s.hostage > 1 ? ', ' + s.hostage + ' times' : '') };
    if (s.gunned >= 2) return { name: 'TRIGGER', why: 'pulled a gun in Interview 2 ' + s.gunned + ' times' };
    if (s.unfit >= 2) return { name: 'THE PATIENT', why: 'deemed unfit ' + s.unfit + ' times. Marlow State keeps his bed made' };
    if (s.celWalk >= 2) return { name: 'MOREAU\'S FAVORITE', why: 'Celeste Moreau has walked him out ' + s.celWalk + ' times' };
    if (s.quits >= 2) return { name: 'THE CAREER ENDER', why: s.quits + ' detectives quit in the middle of his interviews' };
    if (s.walked >= 3) return { name: 'THE NEXT REN', why: 'walked out ' + s.walked + ' times. nobody gets that lucky' };
    if (s.cops >= 3) return { name: 'COP KILLER', why: s.cops + ' officers' };
    if (s.lawyer >= 2) return { name: 'BARRY\'S BEST CUSTOMER', why: 'keeps hiring the same lawyer' };
    if (s.arrests >= 10) return { name: 'SEASON TICKET', why: s.arrests + ' arrests' };
    if (s.dusty >= 3) return { name: 'THE UNDERTAKER', why: 'keeps working on the ones who are already dead' };
    if (s.hat >= 2) return { name: 'COWBOY', why: 'the hat' };
    if (s.arrests === 1) return { name: 'NEW GUY', why: 'one arrest. give it time' };
    var sig = signature(s.tools);
    if (!sig) return { name: 'MARLOW AND FIFTH', why: 'the address' };
    return { name: pick(rng('nick' + y.seed + sig.key), sig.names), why: 'mostly ' + sig.tool };
  };
  /* every name they've had for you, in order */
  REC.aka = function (r) { var out = []; for (var i = 1; i <= r.arrests.length; i++) { var n = REC.nickname(r, i); if (n && out.indexOf(n.name) < 0) out.push(n.name); } return out; };

  /* ---------------- sentencing. each charge has its term (counts run back to back), then what gets added on and
     what comes off, then three strikes, all with numbers out of a penal code that doesn't exist */
  var CHG = [
    [/attempted murder/i, { y: 12, stat: '664/187' }],
    [/murder\b.*\b(officer|cop|police|peace|deputy|sergeant|trooper)/i, { life: 1, stat: '190.2(a)(7)' }],
    [/murder/i, { y: 25, toLife: 1, stat: '187(a)' }],
    [/manslaughter/i, { y: 11, stat: '192(a)' }],
    [/(assault|battery|shooting|shot)\b.*\b(officer|cop|police|peace|deputy|sergeant|trooper)/i, { y: 5, stat: '245(c)' }],
    [/kidnapping and torture/i, { y: 18, stat: '206/207' }],
    /* stage 4c */
    [/hostage/i, { y: 9, stat: '210.5' }],
    [/disarm/i, { y: 2, stat: '148(b)' }],
    [/kidnap/i, { y: 11, stat: '207(a)' }],
    [/torture/i, { y: 10, stat: '206' }],
    [/unlawful imprisonment|false imprisonment/i, { y: 3, stat: '236' }],
    [/mayhem/i, { y: 8, stat: '205' }],
    [/abuse of a corpse|desecrat|corpse/i, { y: 2, stat: '7052' }],
    [/discharg/i, { y: 1, stat: '246.3' }],
    [/resisting/i, { y: 1, stat: '148(a)(1)' }],
    [/failure to comply/i, { m: 6, stat: '2800.1' }],
    [/flee|fleeing|escape/i, { y: 2, stat: '2800.2' }],
    [/threat/i, { y: 3, stat: '422' }],
    [/disturbing the peace/i, { d: 30, stat: '415' }],
    [/aggravated assault|assault with a deadly|assault/i, { y: 4, stat: '245(a)' }],
    [/battery/i, { y: 2, stat: '243' }],
    [/brib/i, { y: 4, stat: '67' }],
    [/obstruct/i, { y: 1, stat: '148' }],
    [/weapon|firearm|gun/i, { y: 3, stat: '25850' }],
    [/conspiracy/i, { y: 5, stat: '182' }],
    [/arson|fire/i, { y: 6, stat: '451' }],
    [/drug|narcotic/i, { y: 3, stat: '11351' }],
    [/theft|robbery|burglary/i, { y: 4, stat: '211' }],
    [/trespass/i, { m: 6, stat: '602' }],
    [/animal/i, { y: 1, stat: '597' }],
    [/perjury|lying/i, { y: 2, stat: '118' }],
    [/tamper|destruction of evidence/i, { y: 3, stat: '135' }],
    [/destruction of (city )?property|vandal/i, { m: 8, stat: '594' }]
  ];
  var JUDGES = ['Margaret Ostrowski', 'Harold Pembrook', 'Delphine Achterberg', 'Raymond Kuczynski', 'Winifred Oyelaran', 'Clarence Duval', 'Beatrice Hollingsworth', 'Augustin Ferro', 'Lorna Szabo', 'Ignatius Thorne'];
  function termText(mo) {
    mo = Math.round(mo);
    if (mo <= 0) return 'none';
    if (mo < 1) return '30 days';
    var y = Math.floor(mo / 12), m = mo % 12;
    return (y ? y + ' year' + (y > 1 ? 's' : '') : '') + (y && m ? ', ' : '') + (m ? m + ' month' + (m > 1 ? 's' : '') : '');
  }
  REC.termText = termText;
  REC.sentence = function (a, r, o) {
    o = o || {};
    var R = rng('sentence' + a.id), idx = REC.indexOf(r, a.id), prior = r.arrests.slice(0, idx < 0 ? r.arrests.length : idx);
    var lines = [], enh = [], months = 0, life = 0, toLife = 0;
    var charges = (a.charges && a.charges.length ? a.charges : ['Disturbing the peace']).slice(0, 14);
    charges.forEach(function (c) {
      var m = /,?\s*(\d+)\s+counts?\b/i.exec(c), counts = m ? +m[1] : 1, name = c.replace(/,?\s*\d+\s+counts?\b/i, '').trim();
      var rule = null; for (var i = 0; i < CHG.length; i++) if (CHG[i][0].test(name)) { rule = CHG[i][1]; break; }
      var L = { charge: name, counts: counts, stat: rule ? rule.stat : (300 + Math.floor(R() * 600)) + '(' + 'abcd'.charAt(Math.floor(R() * 4)) + ')' };
      if (rule && rule.life) { L.life = counts; L.each = 'life without parole'; life += counts; }
      else {
        var mo = rule ? (rule.y || 0) * 12 + (rule.m || 0) + (rule.d ? rule.d / 30 : 0) : 24 + Math.floor(R() * 36);
        L.months = mo * counts; L.each = rule && rule.d ? rule.d + ' days' : termText(mo) + (rule && rule.toLife ? ' to life' : '');
        if (!rule) L.note = 'the court looked it up';
        if (rule && rule.toLife) { toLife += counts; L.toLife = true; }
        months += L.months;
      }
      lines.push(L);
    });
    var vs = a.victims || [], found = a.found || [], cops = (a.copsKilled || []).length;
    var add = function (what, mo, stat, note) { enh.push({ what: what, months: mo, stat: stat, note: note || '' }); months += mo; };
    if ((a.chainsaw || 0) > 0 || found.some(function (f) { return /chainsaw/.test(f); })) add('the chainsaw', 6, '12022.3(c)', 'use of a power tool in the commission');
    if (found.some(function (f) { return /nail gun/.test(f); })) add('the nail gun', 3, '12022.3(d)', 'pneumatic fasteners');
    if (found.some(function (f) { return /staple gun/.test(f); })) add('the staple gun', 1, '12022.3(e)', 'office equipment. the court found this funny');
    if ((a.shots || 0) > 0) add('a firearm, discharged', 36, '12022.53(c)', a.shots + ' rounds by the department\'s count');
    if (cops) add('peace officer victim' + (cops > 1 ? 's' : ''), 60 * cops, '190.2(a)(7)', 'the department would like it noted');
    if (vs.some(function (v) { return !v.dusty && (v.headGone || v.partsOff > 1); })) add('the condition of the remains', 24, '190.2(a)(18)', 'see the photographs');
    if (a.hat) add('the hat', 18, '12022.9', 'headwear in the commission');
    var priorJail = prior.filter(function (p) { return p.outcome === 'jailed'; }).length, priorEsc = prior.filter(function (p) { return p.outcome === 'escaped'; }).length, priorKeys = prior.filter(function (p) { return p.outcome === 'escaped' && p.press && p.press.kind === 'keys'; }).length;
    if (priorJail) add('prior convictions (' + priorJail + ')', 24 * priorJail, '667.5(b)', 'habitual offender');
    if (priorEsc) add('escape from custody (' + priorEsc + ')', 48 * priorEsc, '4532(b)', priorKeys === priorEsc ? (priorKeys > 1 ? 'the keys, every time' : 'the keys') : priorKeys ? 'the gas leaks, and the keys' : priorEsc > 1 ? 'the gas leaks' : 'the gas leak');
    /* what happened to the tape, the rights and the evidence, in the defense's favour */
    var iv = a.interview || {}, tp = iv.tape || {};
    if (tp.offConfess) add('the confession', -12, '1101', 'heard, but never on the tape');
    if (tp.snapped) add('the recording', -8, '1102', 'the tape snapped; most of it is gone');
    if (iv.rights && iv.rights.late) add('his rights', -6, '1103', 'read late, after he asked');
    if (iv.wrecked >= 3) add('the evidence', -4, '1104', 'some of it did not survive the interview');
    if (o.lawyer) add('at the request of defense counsel', 120, '1170(b)', 'nobody objected');
    /* stage 4b: Ms. Moreau. the charges they couldn't make stick go, and years come off the rest */
    if (o.celeste) {
      var drop = Math.min(o.celeste.drop || 1, Math.max(0, lines.filter(function (L) { return !L.life; }).length - 1));
      lines.map(function (L, i) { return [L.months || 0, i, L.life]; }).filter(function (x) { return !x[2]; }).sort(function (p1, p2) { return p1[0] - p2[0]; }).slice(0, drop).forEach(function (x) { var L = lines[x[1]]; months -= L.months || 0; L.months = 0; L.dropped = true; L.note = 'withdrawn on defense motion'; L.each = 'withdrawn'; });
      add('defense motions (Ms. Moreau)', -(o.celeste.off || 24), '1385(a)', drop + ' charge' + (drop === 1 ? '' : 's') + ' withdrawn; the court was not happy about any of it');
    }
    if (a.surrendered) add('came quietly', -3, '2933', 'credit');
    add('time served', -1 / 30, '2900.5', 'one night in Interview 2');
    var strikes = priorJail >= 2;
    if (strikes) months *= 2;
    var total = Math.max(0, months);
    var Y = Math.floor(total / 12), M = Math.round(total % 12); if (M === 12) { Y++; M = 0; }
    var text, short;
    if (life) { text = (life > 1 ? life + ' consecutive life terms' : 'life without the possibility of parole') + (Y ? ', plus ' + termText(Y * 12 + M) : ''); short = life > 1 ? life + ' LIFE TERMS' : 'LIFE'; }
    else if (total < 1) { text = '30 days, suspended'; short = '30 DAYS'; }
    else { text = termText(Y * 12 + M) + (toLife ? ' to life' : ''); short = Y ? Y + (Y === 1 ? ' YEAR' : ' YEARS') : M + ' MONTHS'; }
    var when = new Date(a.date || Date.now());
    var parole = life ? 'never' : String(when.getFullYear() + Math.max(1, Math.round((Y + M / 12) * (toLife ? 0.85 : 0.5))));
    var judge = pick(R, JUDGES), dept = 1 + Math.floor(R() * 14);
    var remark;
    if (o.lawyer) remark = pick(R, ['Mr. Glick, sit down.', 'Mr. Glick, I am going to need you to stop talking.', 'Counsel will refrain from asking for more time on his own client\'s behalf. Again.']);
    else if (o.celeste) remark = pick(R, ['Ms. Moreau, I will see you next week. I always do.', 'Counsel has made her point. Several of them. Sit down, Ms. Moreau.', 'The People are advised to read their own file before Ms. Moreau does.']);
    else if (cops) remark = pick(R, ['There is no sentence long enough. This one will have to do.', 'Every officer in this courtroom is standing. Look at them.']);
    else if (a.hat) remark = 'Take off the hat.';
    else if (priorJail >= 2) remark = pick(R, ['I know your face. I have seen it in this room ' + num(priorJail) + ' times. That is ' + num(priorJail) + ' too many.', 'I am told this is three strikes. In my courtroom, it is also the last pitch.']);
    else if (!vs.some(function (v) { return v.dead && !v.dusty; })) remark = pick(R, ['Don\'t come back.', 'Whatever this was, it ends here.']);
    else remark = pick(R, ['I have read the file. I would like to stop reading the file.', 'Bailiff, take him down.', 'May God have mercy. The State of Marlow won\'t.', 'The court has seen worse. Not much worse.']);
    return { lines: lines, enh: enh, totalMonths: Math.round(total), years: Y, months: M, life: life, toLife: toLife, text: text, short: short, parole: parole, judge: 'Hon. ' + judge, judgeLast: judge.split(' ').pop(), dept: dept, remark: remark, strikes: strikes, priorJail: priorJail, termText: termText };
  };
  /* what Ms. Moreau got taken off, from what's on the record (the same sums celeste.js does on the night) */
  REC.celDeal = function (a) { var c = a && a.celeste; if (!c || c.outcome !== 'deal') return null; var n = c.score || 0; return { drop: Math.min(2, Math.max(1, Math.floor(n / 2))), off: Math.max(12, n * 18 + 12), holes: c.holes || 0 }; };
  /* what goes on the arrest itself (small) */
  REC.sentenceBrief = function (s) { return { totalMonths: s.totalMonths, years: s.years, months: s.months, life: s.life, toLife: s.toLife, text: s.text, short: s.short, parole: s.parole, judge: s.judge }; };

  /* ---------------- the transcript: who said what, worth quoting */
  function lines(a, kind) { var t = a.interview && a.interview.transcript || []; return t.filter(function (l) { return l.kind === kind && !l.off && l.text && l.text.length > 3; }); }
  REC.quoteOf = function (a, R) {
    var ds = lines(a, 'det').filter(function (l) { return l.text.length >= 18 && l.text.length <= 150 && !/FRIGIDAIRE|POLYGRAPH|CAPT/.test(l.tag || ''); });
    if (!ds.length) return null;
    var hot = ds.filter(function (l) { return /!|\?|never|again|look|sick|monster|years|life|walk|book/i.test(l.text); });
    var l = (hot.length ? pick(R, hot) : ds[ds.length - 1]);
    return { text: l.text, by: tagName(l.tag) };
  };
  REC.youQuote = function (a, R) {
    var ys = lines(a, 'you').filter(function (l) { return l.text.length >= 3 && l.text.length <= 160; });
    if (!ys.length) return null;
    return { text: ys[ys.length - 1].text };
  };
  function tagName(t) {
    t = String(t || '');
    if (/HALVORSEN/.test(t)) return 'retired detective Dutch Halvorsen'; if (/STARLING/.test(t)) return 'psychic consultant Opal Starling'; if (/MOREAU/.test(t)) return 'defense attorney Celeste Moreau'; if (/HALLOWAY/.test(t)) return 'department psychiatrist Dr. Ingrid Halloway'; if (/POLYGRAPH/.test(t)) return 'the polygraph examiner';
    t = t.replace(/\s*\(DAY ONE\)$/, '');
    if (/^DET\. SGT\. /.test(t)) return 'Det. Sgt. ' + cap(t.slice(10).toLowerCase()); if (/^DET\. /.test(t)) return 'Det. ' + cap(t.slice(5).toLowerCase()); if (/GLICK/.test(t)) return 'defense attorney Barry Glick'; return cap(t.toLowerCase());
  }
  REC.tagName = tagName;
  function titleName(s) { return String(s).split(' ').map(function (w) { return cap(w.toLowerCase()); }).join(' '); }

  /* ---------------- the front page. one per ending: walk, jail, the lawyer, or the heads */
  var HOW = { surrendered: 'came out with his hands up', tased: 'was brought down with a Taser', beanbagged: 'was dropped with a beanbag round', tackled: 'was tackled and cuffed on the concrete', gassed: 'was gassed out', shot: 'was shot and taken into custody' };
  function deadOf(a) { return (a.victims || []).filter(function (v) { return v.dead && !v.dusty; }); }
  function paperDate(a) { var d = new Date((a.date || Date.now()) + 864e5); return d; }
  function roman(n) { var m = [[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], o = ''; m.forEach(function (p) { while (n >= p[0]) { o += p[1]; n -= p[0]; } }); return o; }
  REC.paperMeta = function (a) {
    var d = paperDate(a), start = new Date(d.getFullYear(), 0, 0), doy = Math.floor((d - start) / 864e5);
    var date = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase();
    return { date: date, vol: roman(d.getFullYear() - 1914), no: doy, price: (35 + Math.max(0, d.getFullYear() - 2026) * 5) + '\u00a2' };
  };
  REC.headline = function (a, r, kind, o) {
    o = o || {};
    var R = rng('paper' + a.id + kind), s = o.sentence, idx = REC.indexOf(r, a.id), n = idx >= 0 ? idx + 1 : r.arrests.length;
    var nk = REC.nickname(r, n), nick = nk && nk.name !== 'NEW GUY' ? nk.name : null, st = REC.stats(r, n);
    var dead = deadOf(a), N = dead.length, vs = a.victims || [], cops = a.copsKilled || [], sig = REC.signature(a);
    var dets = (a.detectives || []).slice(0, 2), det0 = dets[0] || 'Det. Kowalczyk', detLast = det0.split(' ').pop();
    var q = REC.quoteOf(a, R), yq = REC.youQuote(a, R);
    var killer = cops.length ? 'COP KILLER' : sig && N ? sig.killer : N ? 'BASEMENT KILLER' : 'BASEMENT CREEP';
    var head, sub, kicker, body = [], caption = '', photo = kind === 'escape' ? 'detective' : kind === 'walk' ? 'room' : 'mug';
    var pz = a.press || {}, iv = a.interview || {};
    var where = 'a basement at Marlow and Fifth';
    var loud = (a.loudest || []).slice(0, 3);
    var heard = loud.length ? list(loud.map(function (x) { return x.replace(/^the (chainsaw|nail gun|staple gun)/, 'a $1').replace(/^(nail gun|staple gun|suppressed shot)/, 'a $1').replace(/^gunshot$/, 'gunshots'); })) : 'something they could not describe';
    var victimsTxt = N ? num(N) + ' ' + (N === 1 ? 'man' : 'men') + ' dead' + (vs.length > N ? ' and ' + num(vs.length - N) + ' more hurt' : '') : vs.length ? num(vs.length) + ' ' + (vs.length === 1 ? 'man' : 'men') + ' hurt and tied up' : 'nobody, which made the raid look bad';
    var toolTxt = sig ? sig.tool : 'his bare hands';
    var ago = num(n);
    if (kind === 'escape') {
      var two = (o.heads || 1) > 1, law = !!o.lawyer;
      kicker = pick(R, ['GAS LEAK?', 'TRAGEDY IN INTERVIEW 2', 'PRECINCT 9 MOURNS']);
      head = two ? (law ? 'TWO DETECTIVES AND A LAWYER DIE IN FREAK INTERROGATION INCIDENT' : 'TWO DETECTIVES DIE IN FREAK INTERROGATION INCIDENT') : law ? 'DETECTIVE AND LAWYER DIE IN FREAK INTERROGATION INCIDENT' : 'DETECTIVE DIES IN FREAK INTERROGATION INCIDENT';
      sub = pick(R, ['Department blames a gas leak; suspect walked out the back and is still at large', '"It was a gas leak," spokesman says, three times; suspect at large', 'Officials cite "a gas leak"; the man being questioned is gone']);
      body.push('{DL}' + cap(two ? 'two veteran detectives' : 'a veteran detective') + ' died ' + (law ? 'along with a local defense attorney ' : '') + 'in what the department is calling "a gas leak" in Interview Room 2 at Precinct 9 late last night. The man they were questioning, arrested hours earlier in ' + where + ', walked out the back of the building during the confusion and has not been seen since.');
      body.push(det0 + ', ' + (o.years ? o.years + ' years' : 'two decades') + ' on the force, was mid-sentence, according to ' + (iv.tape && iv.tape.snapped ? 'the corner camera (the tape recorder had already been broken)' : 'the tape recorder that kept running') + '. ' + (two ? (dets[1] || 'His partner') + ' died seconds later. ' : '') + 'A department spokesman would only say the building\'s gas lines "are being looked at" and asked that nobody look at the ceiling of Interview 2.');
      body.push('The suspect had been arrested in connection with ' + victimsTxt + (cops.length ? ', including ' + list(cops.map(function (c) { return c.name; })) : '') + '. ' + (nick ? 'Officers know him as "' + titleName(nick) + '." ' : '') + 'Anyone who sees him is asked to call the precinct and not, the spokesman stressed, to talk to him.');
      caption = det0 + (o.years ? ', ' + o.years + ' years on the force' : '') + '. File photo.';
      /* stage 4b: the detective in question was Det. Frigidaire, whose door blew open. nobody at the precinct has ever
         said what Det. Frigidaire is, and the paper isn't going to start */
      if (/Frigidaire/.test(det0)) {
        kicker = 'APPLIANCE INCIDENT';
        head = 'DETECTIVE "FINE" AFTER FREAK INTERROGATION INCIDENT; SUSPECT AT LARGE';
        sub = 'Det. Frigidaire is "back down to thirty-seven degrees," a spokesman says. The man he was questioning walked out the back';
        body = ['{DL}A Precinct 9 detective is "shaken, but fine" after what the department is calling "an appliance incident" in Interview Room 2 late last night. The man he was questioning, arrested hours earlier in ' + where + ', walked out the back of the building during the confusion and has not been seen since.', 'Det. Frigidaire, who has never once spoken to the press, declined to comment. A spokesman said the detective is "back down to thirty-seven degrees" and would not say what the milk was doing on the floor of Interview 2.', body[2]];
        caption = 'Det. Frigidaire. File photo.';
      }
    } else if (kind === 'keys') {
      var how = pz.how || 'keys', fire = pz.mode === 'fire', loser = (a.detectives || []).filter(function (d) { return pz.lost ? d === pz.lost : true; })[0] || det0;
      kicker = pick(R, ['ESCAPE', 'AT LARGE', 'RED FACES AT PRECINCT 9']);
      head = how === 'keys' ? (fire ? 'SUSPECT WALKS OUT WITH DETECTIVE\'S KEYS DURING FIRE ALARM' : 'SUSPECT WALKS OUT OF PRECINCT 9 WITH DETECTIVE\'S KEYS') : how === 'pen' ? 'SUSPECT PICKS CUFFS WITH A BALLPOINT PEN, WALKS OUT' : 'SUSPECT WALKS OUT OF PRECINCT 9. "WHERE DID HE GET A KEY?"';
      if (pz.badge) head = 'SUSPECT WALKS OUT OF PRECINCT 9 WEARING A DETECTIVE\'S BADGE';
      else if (pz.door === 'code') head = 'SUSPECT KNEW THE DOOR CODE. NOBODY KNOWS HOW';
      sub = pick(R, ['Department says it is "reviewing procedures"; suspect still at large', 'Man questioned over basement horror strolls past the front desk', '"He just walked out," desk sergeant says. "He nodded at me."']);
      body.push('{DL}The man arrested in ' + where + ' walked out of Precinct 9 in the middle of his own interrogation last night, ' + (how === 'keys' ? 'using a set of keys he took off a detective\'s belt' : how === 'pen' ? 'after picking his handcuffs with a ballpoint pen a detective left on the table' : 'with a handcuff key nobody can account for') + (fire ? ', during a fire alarm that emptied the building' : '') + '. He crossed the bullpen, passed the front desk and left by the main exit. Nobody stopped him.');
      body.push('Officers had arrested him in connection with ' + victimsTxt + (cops.length ? ', including ' + list(cops.map(function (c) { return c.name; })) : '') + '. ' + (how === 'keys' ? 'The detective whose keys were taken "will be spoken to," a spokesman said, and is "on desk duty pending a review of his belt."' : 'A spokesman said the department "is looking at its pens."') + (nick ? ' Officers know the suspect as "' + titleName(nick) + '."' : ''));
      if (pz.badge) body.push('He was wearing the badge of ' + pz.badge + ', who had resigned in the middle of the interview and left it on the table. "Night, detective," the desk sergeant told him. The badge has not been recovered.');
      if (pz.door === 'code') body.push('He let himself out through a door that needs a four-digit code. The department is changing every code in the building and "would like to know who told him."');
      body.push('Anyone who sees him is asked to call the precinct. The front desk would like it known that he nodded at them on his way out, "like he worked here."');
      caption = 'Booking photo, Precinct 9. Case ' + a.id + '. Wanted.'; photo = 'mug';
    } else if (kind === 'walk') {
      kicker = pick(R, ['FREE MAN', 'NOT ENOUGH', 'HE WALKS']);
      var detNames = dets.length ? list(dets) : 'detectives';
      head = st.walked >= 3 ? 'IS HE THE NEXT REN?' : pick(R, ['SUSPECT RELEASED, DETECTIVES FUMING', 'BASEMENT SUSPECT WALKS', '"HE\'LL BE BACK," SAYS DET. ' + detLast.toUpperCase(), 'NOT ENOUGH TO HOLD HIM']);
      sub = pick(R, [detNames + ' could not hold the man found in ' + where + ' with ' + victimsTxt, 'Man arrested in ' + where + ' is back on the street by morning', 'Department: "We are watching the building."']);
      body.push('{DL}The man arrested in ' + where + ' was released early this morning after an overnight interrogation at Precinct 9 ended without charges. Police had been called by neighbors who reported ' + heard + '.');
      body.push('Officers found ' + victimsTxt + '. The suspect ' + (HOW[a.how] || 'was taken into custody') + (a.resisted ? ' after a struggle' : '') + '. By dawn he was walking home. ' + (q ? '"' + q.text + '" ' + q.by + ' was heard to say at one point, according to the transcript.' : 'Detectives declined to comment.'));
      body.push((yq ? 'Asked for comment, the suspect said: "' + yq.text + '"' : 'The suspect did not comment.') + ' A patrol car will stay on the street "for a while," a department spokesman said, adding that "anything loud" would be taken personally.');
      if (pz.why === 'rights') { kicker = 'TECHNICALITY'; head = pick(R, ['NOBODY READ HIM HIS RIGHTS', 'BASEMENT SUSPECT WALKS ON A TECHNICALITY', '"YOU HAVE THE RIGHT TO..." NOBODY SAID IT']); sub = 'Captain cuts suspect loose after detectives forget the one thing they had to say'; body.splice(1, 0, 'According to the department, nobody read the suspect his rights before questioning him, and the suspect pointed this out himself. The captain, listening on the intercom, ended the interview minutes later. "I am not losing this in front of a judge," he was heard to say.'); }
      if (pz.why === 'captain') { kicker = 'NO COMMENT'; head = 'CAPTAIN ORDERS SUSPECT RELEASED, WON\'T SAY WHY'; sub = '"Cut him loose," the captain said over the intercom; nobody in the room knows why either'; }
      /* stage 4b */
      var qn = iv.quits && iv.quits[0] ? iv.quits[0].name : det0;
      if (pz.why === 'resign') { kicker = 'I QUIT'; head = 'DETECTIVE RESIGNS MID-INTERROGATION'; sub = qn + ' put the badge on the table and walked out; with no lead detective, the captain let the suspect go' + (pz.badge ? '. The badge is missing' : ''); body.splice(1, 0, 'According to the department, ' + qn + ' said "I\'m done," set the badge down on the interview table and left the building. The captain, listening on the intercom, released the suspect minutes later. "We\'ve got no lead detective and no case," he was heard to say.'); }
      if (pz.why === 'partners') { kicker = 'HOUSE DIVIDED'; head = 'CAPTAIN PULLS FEUDING DETECTIVES; SUSPECT WALKS'; sub = 'A personal matter between partners "got loud, and got on tape," a source says'; body.splice(1, 0, 'The interview ended when two detectives began arguing with each other in front of the suspect. The captain ordered both out of the room and the suspect released. The department has scheduled a mandatory workshop on partnering.'); }
      if (pz.why === 'psychic') { kicker = 'THE SPIRITS SAY NO'; head = 'PSYCHIC CLEARS SUSPECT; CAPTAIN "BELIEVES HER"'; sub = 'Consultant Opal Starling says she "saw where he was." The captain says she has never been wrong'; body.splice(1, 0, 'The department\'s psychic consultant, hired in 2023 when a form was filled out incorrectly, told detectives she had seen the suspect\'s innocence "in a vision." The captain ordered him released. "She found the Kessler girl," he said. Detectives present declined to comment, loudly.'); }
      if (pz.why === 'legend') { kicker = 'NOT MY GUY'; head = '"NOT MY GUY," SAYS THE MAN WHO ARRESTED REN'; sub = 'Retired detective Dutch Halvorsen, pulled back for one case, tapped the table and let the suspect go'; body.splice(1, 0, 'Halvorsen, who retired two years ago after 41 years on the job and who arrested the man the city still calls Ren, was brought back for the interview. He said little. Near the end he tapped the table twice and said, according to the transcript, "You\'re not my guy, son." Nobody argued.'); }
      if (pz.why === 'rookie') { kicker = 'FIRST DAY'; head = 'ROOKIE LETS SUSPECT WALK ON HIS FIRST DAY'; sub = 'The new detective "believed him," a source says. His training officer has asked for a transfer'; }
      if (pz.why === 'celeste') { kicker = 'MOREAU'; head = pick(R, ['MOREAU WALKS ANOTHER ONE OUT OF PRECINCT 9', '"MY CLIENT IS DONE TALKING"']); sub = 'Defense attorney Celeste Moreau read the detectives\' night back to them, one hole at a time; they let her client go'; body.splice(1, 0, 'Moreau arrived twenty minutes after she was called, laid a card with nothing on it but a phone number on the table, and told the detectives her client was done talking. Then, according to a source, she listed everything they had done wrong. It took a while. The suspect left with her.'); }
      if (pz.why === 'flip') { kicker = 'ON LEAVE'; head = 'PSYCHIATRIST LEAVES WITH THE DETECTIVE; SUSPECT WALKS'; sub = 'Dr. Ingrid Halloway came to examine the suspect and decided the detective needed help more'; }
      /* stage 4c: the quiet one, caught with a gun on him in the dark */
      if (pz.why === 'vigilante') { var vgn = iv.vig && iv.vig.name || 'a detective'; kicker = 'SCANDAL AT PRECINCT 9'; head = 'DETECTIVE ARRESTED IN INTERROGATION ROOM SHOOTING'; sub = vgn + ', whose brother died in the raid, was found with an unregistered gun on the suspect in the dark. The suspect walked'; body.splice(0, 2, '{DL}A Precinct 9 detective was arrested overnight after he was found, during a power failure, holding an unregistered revolver on the man he was supposed to be questioning. ' + vgn + '\'s brother' + (iv.vig && iv.vig.brother ? ', ' + iv.vig.brother + ',' : '') + ' was killed in the raid that led to the arrest.', 'The case against the suspect, arrested in ' + where + ' in connection with ' + victimsTxt + ', collapsed within the hour. "There is no version of this I can take to a judge," the captain was heard to say. The suspect was released.'); }
      if (st.walked >= 3) body.push('It is the ' + nthW(st.walked) + ' time he has walked out of the building. Some at the precinct have started calling him "the next Ren," after the local legend who survived 38 pulls of the trigger in a row. Nobody there means it kindly.');
      caption = 'Interview Room 2, after. ' + (dets.length ? list(dets) + ' declined to be photographed.' : '');
    } else if (kind === 'died') {
      /* stage 4c: the man didn't leave the room */
      var dd = a.died || {}, byWho = dd.by || 'officers';
      kicker = pick(R, ['IN CUSTODY', 'DEATH AT PRECINCT 9', 'CASE CLOSED']);
      head = dd.how === 'vigilante' ? 'SUSPECT SHOT DEAD IN INTERVIEW ROOM; DETECTIVE SAYS SUSPECT "GRABBED FOR HIS GUN"' : dd.how === 'riot' ? 'RIOT TEAM ENDS INTERVIEW ROOM STANDOFF; SUSPECT DEAD' : dd.how === 'det' ? 'DETECTIVE SHOOTS ARMED SUSPECT IN INTERVIEW 2' : pick(R, ['SUSPECT DIES IN PRECINCT 9 CUSTODY', 'ARMED SUSPECT KILLED IN INTERVIEW ROOM STANDOFF', 'SWAT ENDS STANDOFF AT PRECINCT 9']);
      sub = (nick ? 'The man officers called "' + titleName(nick) + '"' : 'The man arrested in ' + where) + ' died in Interview Room 2; the department says ' + (dd.how === 'vigilante' ? 'he grabbed for a detective\'s weapon' : 'he was armed') + '. The case is closed';
      body.push('{DL}The man arrested in ' + where + ' died in Interview Room 2 at Precinct 9 late last night, ' + (dd.how === 'vigilante' ? 'shot by ' + byWho + ', who told investigators the suspect "grabbed for his gun" in the dark.' : 'shot by ' + byWho + ' after what the department describes as "an armed standoff."') + ' He had been in custody for ' + num(Math.max(1, (iv.turns || 10))) + ' exchanges.');
      body.push('Officers had arrested him in connection with ' + victimsTxt + (cops.length ? ', including ' + list(cops.map(function (c) { return c.name; })) : '') + '. ' + (iv.gun && iv.gun.from ? 'How he came to be armed inside a police station is "under review." ' : '') + 'The department has opened an investigation into the shooting, as it is required to, and has already said what it expects it to find.');
      body.push('The case against him was closed this morning, by death of the suspect. ' + (n > 1 ? 'It was his ' + nthW(n) + ' arrest. ' : '') + 'The corner camera in Interview 2 recorded all of it. The footage has not been released.');
      caption = 'Booking photo, Precinct 9. Case ' + a.id + '. Deceased.'; photo = 'mug';
    } else if (kind === 'hostage') {
      var hn = pz.lost || (iv.voss && iv.voss.name) || 'a detective';
      kicker = pick(R, ['HOSTAGE', 'AT LARGE', 'PRECINCT 9 HUMILIATED']);
      head = pick(R, ['SUSPECT WALKS OUT OF PRECINCT 9 WITH A DETECTIVE AT GUNPOINT', 'HOSTAGE WALK: SUSPECT TAKES DETECTIVE OUT THE FRONT DOOR', '"LET HIM WALK," NEGOTIATOR SAYS; HE DOES']);
      sub = 'County negotiator Lt. Mara Voss talked him into letting ' + hn + ' go at the curb. He has not been seen since';
      body.push('{DL}The man arrested in ' + where + ' walked out of the front door of Precinct 9 last night with ' + hn + ' in front of him and a gun at the detective\'s ear, through a bullpen full of officers who had been told not to move.');
      body.push('Lt. Mara Voss of the county crisis team negotiated through the door of Interview Room 2 for ' + num(Math.max(2, (iv.voss && iv.voss.beat) || 3)) + ' exchanges. At the curb, he shoved the detective at her and ran. ' + hn + ' was unhurt. "I\'d like to not talk about it," he said.');
      body.push('Officers had arrested him in connection with ' + victimsTxt + '. ' + (iv.gun && iv.gun.from === 'briefcase' ? 'The gun came out of his own lawyer\'s briefcase. Barry Glick says it is "licensed. Mostly." ' : iv.gun && iv.gun.from === 'holster' ? 'The gun was a detective\'s own service weapon. ' : '') + 'Anyone who sees him is asked to call the precinct, and not to let him explain.');
      caption = 'Booking photo, Precinct 9. Case ' + a.id + '. Armed. Wanted.'; photo = 'mug';
    } else if (kind === 'unfit') {
      kicker = 'MARLOW STATE';
      head = pick(R, ['SUSPECT DEEMED UNFIT', 'BASEMENT SUSPECT "NOT FIT," SAYS PSYCHIATRIST', 'TO THE HOSPITAL, NOT A CELL']);
      sub = 'Department psychiatrist sends the man arrested in ' + where + ' to Marlow State Hospital instead of a cell';
      body.push('{DL}The man arrested in ' + where + ' will not stand trial, for now. Late last night the department\'s consulting psychiatrist, Dr. Ingrid Halloway, examined him in Interview Room 2 and found him unfit to be questioned. He was transferred to Marlow State Hospital before dawn.');
      body.push('Police had been called by neighbors who reported ' + heard + ', and found ' + victimsTxt + '. ' + (q ? '"' + q.text + '" ' + q.by + ' was heard to say during the interview.' : 'Detectives declined to comment.'));
      body.push('"He isn\'t performing," Dr. Halloway said. "That\'s the problem." Detectives, who waited outside for the length of the examination, described the result as "a walk with an asterisk."');
      caption = 'Booking photo, Precinct 9. Case ' + a.id + '. Transferred.'; photo = 'mug';
    } else {
      var lawyer = kind === 'lawyer', celD = kind === 'celeste', sh = s ? s.short : 'LIFE';
      kicker = lawyer ? pick(R, ['DEFENSE RESTS', 'GLICK STRIKES AGAIN', 'COURTROOM CHAOS']) : celD ? 'MOREAU' : cops.length ? 'COP KILLER CAGED' : pick(R, ['SENTENCED', 'HORROR ON FIFTH', 'GUILTY']);
      if (lawyer) head = pick(R, ['LAWYER TALKS CLIENT INTO ' + sh, 'DEFENSE ASKS FOR MAXIMUM, GETS IT', '"WORST DEFENSE I\'VE EVER SEEN," SAYS JUDGE']);
      else if (celD) head = pick(R, ['MOREAU CUTS A DEAL', 'MOREAU GETS CHARGES DROPPED; ' + sh + ' INSTEAD', 'DETECTIVES "SICK" OVER MOREAU DEAL']);
      else if (o.confessed) head = '"I DID IT," SAYS MAN WHO DID IT';
      else if (nick && R() < 0.5) head = '"' + nick + '" GETS ' + sh;
      else head = pick(R, [killer + ' GETS ' + sh, N ? num(N).toUpperCase() + ' DEAD, ONE BASEMENT, ' + sh : killer + ' BOOKED', killer + ' BOOKED']);
      sub = (N ? cap(num(N)) + ' dead in ' + where : 'Arrest in ' + where) + (cops.length ? (cops.length === 1 ? ' and an officer' : ' and ' + num(cops.length) + ' officers') + ' killed in the raid' : '') + '; ' + (s ? (lawyer ? 'his own lawyer asked for more' : 'judge hands down ' + s.text) : 'held without bail');
      body.push('{DL}' + (nick ? 'The man officers at Precinct 9 call "' + titleName(nick) + '"' : 'A man arrested in ' + where) + ' was ' + (s ? 'sentenced to ' + s.text : 'charged') + ' yesterday' + (lawyer ? ', after his own attorney stood up and asked the court for more time' : '') + '. Police had been called to the building by neighbors who reported ' + heard + '.');
      body.push('Officers found ' + victimsTxt + (sig ? ', and ' + toolTxt + (/^the /.test(toolTxt) ? ' still in the room' : '') : '') + '. ' + (cops.length ? cap(list(cops.map(function (c) { return c.name; }))) + (cops.length > 1 ? ' were' : ' was') + ' killed in the raid. ' : '') + 'The suspect ' + (HOW[a.how] || 'was taken into custody') + '.');
      /* stage 4c: the gun, in the interview room */
      if (pz.why === 'gun') {
        kicker = 'ARMED IN INTERVIEW 2';
        head = pz.how === 'breach' ? 'SWAT STORMS INTERVIEW ROOM, TAKES ARMED SUSPECT ALIVE' : pz.how === 'riot' ? 'RIOT TEAM COMES THROUGH THE ONE-WAY MIRROR' : pz.how === 'empty' ? 'SUSPECT PULLS GUN IN INTERVIEW ROOM. IT HAD ONE BULLET' : pz.how === 'down' ? 'SUSPECT PULLS GUN IN INTERVIEW ROOM, THEN PUTS IT DOWN' : 'DETECTIVES TACKLE ARMED SUSPECT IN INTERVIEW 2';
        body.splice(1, 0, iv.gun && iv.gun.from === 'ren' ? 'The weapon, an old revolver, had been taped under the interview table for years. Detectives say it belonged to the man the city calls Ren. It had one round in it.' : iv.gun && iv.gun.from === 'holster' ? 'The weapon was a detective\'s own service pistol, taken off his belt during the interview. The detective has been reassigned to a desk without a chair.' : iv.gun && iv.gun.from === 'briefcase' ? 'The weapon came out of his own attorney\'s briefcase. Barry Glick says the pistol is "licensed. Mostly," and has asked for it back.' : 'How a suspect came to be armed inside a police station is "under review."');
      }
      if (celD) body.push('Defense attorney Celeste Moreau, retained during the interrogation, had charges withdrawn and years taken off the rest. "My client was done talking," she said outside the courthouse, and then she was done talking too.');
      else if (lawyer) body.push('"' + pick(R, ['My client is innocent, and also he would like to plead guilty,', 'We\'re very happy with the outcome,', 'I\'ve had worse days. Not many. This one\'s up there,', 'Tell the judge thank you for the extra time. My client means that,']) + '" said defense attorney Barry Glick, whose ad on the bus bench outside the Palace Club reads YOU DID IT? I DON\'T CARE. Mr. Glick did not respond to questions about his billing.');
      else body.push(q ? '"' + q.text + '" said ' + q.by + ', who questioned him overnight.' + (yq ? ' Asked if he had anything to say, the suspect offered: "' + yq.text + '"' : '') : 'Detectives declined to comment beyond the charges.');
      if (s) body.push(s.judge + ' ' + pick(R, ['called the case', 'described the evidence as', 'told the courtroom it was']) + ' "' + pick(R, ['the worst thing I have read this year', 'a lot', 'exhausting', 'frankly, a mess', 'more than I needed to see']) + '." ' + (s.strikes ? 'It is his third conviction, and the three-strikes law doubled every year of it. ' : '') + (s.parole === 'never' ? 'He will not be eligible for parole.' : 'He will be eligible for parole in ' + s.parole + '.'));
      if (n > 1) body.push('It is his ' + nthW(n) + ' arrest' + (st.walked ? '; he has walked out of Precinct 9 ' + times(st.walked) + ' before' : '') + (st.escaped ? ' and left ' + num(st.escaped) + ' interview room' + (st.escaped > 1 ? 's' : '') + ' with nobody alive in ' + (st.escaped > 1 ? 'them' : 'it') : '') + '.');
      caption = 'Booking photo, Precinct 9. Case ' + a.id + '.';
    }
    /* the model's own headline, when it wrote one with the verdict (not for the heads: it never got to) */
    if (o.aiHead && kind !== 'escape' && kind !== 'unfit' && kind !== 'celeste' && !/^(resign|partners|psychic|legend|rookie|celeste|flip)$/.test(pz.why || '') && !pz.badge && pz.door !== 'code') { kicker = kicker || 'EXCLUSIVE'; head = String(o.aiHead).toUpperCase(); }
    var briefs = pickBriefs(R, a, r, kind);
    return { kind: kind, kicker: kicker, head: head, sub: sub, body: body, caption: caption, photo: photo, briefs: briefs, meta: REC.paperMeta(a), nick: nick, inside: pickInside(R) };
  };
  /* the rest of the page: ads, short items, the corrections, things nobody reads */
  function pickBriefs(R, a, r, kind) {
    var ren = Math.floor((Date.now() - new Date(2026, 5, 1).getTime()) / 864e5);
    var pool = [
      { k: 'ad', h: 'BARRY GLICK', t: 'ATTORNEY AT LAW. You did it? I don\'t care. Payment plans. Notary (expired). 555-GLICK.', cls: 'glick' },
      { k: 'ad', h: 'FRIDGE PALACE', t: 'Double-or-nothing tonight on the big wheel. Gus is pouring. Clement says hi.', cls: 'palace' },
      { k: 'brief', h: 'REN WATCH', t: 'Day ' + Math.max(1, ren) + ' since the 38 pulls. Still no explanation. Still no 39th.' },
      { k: 'brief', h: 'LOST AND FOUND', t: 'Lost: $40, behind the Palace Club restrooms, to a mini fridge on a milk crate. If found: it is still gone.' },
      { k: 'brief', h: 'CORRECTION', t: 'Yesterday\'s edition misspelled "Kowalczyk." Twice. We regret the error and the second error.' },
      { k: 'brief', h: 'WEATHER', t: 'Cold. Colder in the basements. Do not go in the basements.' },
      { k: 'brief', h: 'CITY HALL', t: 'Council votes again on fixing the gas lines at Precinct 9. Motion tabled.' },
      { k: 'ad', h: 'FRIDGES FOR SALE', t: 'Gently used. Some were never plugged in. Ask for Lenny.', cls: 'fridge' },
      { k: 'brief', h: 'POLICE BLOTTER', t: 'A mini fridge was observed running a cup game outside the Palace Club. Officers lost $60 investigating.' },
      { k: 'brief', h: 'MOREAU GETS ANOTHER ONE OFF', t: 'Defense attorney Celeste Moreau walked another client out of Precinct 9 this week. Detectives would not say her name on the record. One of them crossed himself.' }
    ];
    if (kind === 'escape') pool.push({ k: 'brief', h: 'PUBLIC NOTICE', t: 'Precinct 9 asks residents to report the smell of gas. Also anyone running.' });
    if (kind === 'keys') pool.push({ k: 'brief', h: 'PUBLIC NOTICE', t: 'Precinct 9 reminds officers that keys go in a pocket. A zipped one.' });
    var iv = a.interview || {}, mine = [];
    if (iv.flipped) mine.push({ k: 'brief', h: 'FURNITURE', t: 'A table in Interview 2 was "relocated" overnight. The department is reviewing the footage. All of it. Twice.' });
    else if (iv.flipTry) mine.push({ k: 'brief', h: 'ON THE MEND', t: 'A Precinct 9 detective is recovering from a back injury sustained "lifting something that turned out to be bolted down."' });
    if (iv.power) mine.push({ k: 'brief', h: 'BLACKOUT', t: 'Power failed at Precinct 9 again last night. City Hall says the wiring is "on the list." The list is on fire.' });
    if (iv.tape && iv.tape.snapped) mine.push({ k: 'brief', h: 'MISSING TAPE', t: 'An interview recording from Precinct 9 has been "damaged beyond use." The DA used a word we cannot print.' });
    if (iv.caught) mine.push({ k: 'brief', h: 'BLOTTER', t: 'A man in custody at Precinct 9 was "assisted back into his chair" after an attempt to leave. He has a black eye. Nobody knows how.' });
    /* stage 4b */
    var pz2 = a.press || {}, m4a = mine.length;
    if (iv.tape && (iv.tape.dead || iv.tape.deadFound != null)) mine.push({ k: 'brief', h: 'TRAINING NOTE', t: 'Precinct 9 reminds new detectives that the red button is RECORD. The other red button is also not RECORD.' });
    if (iv.tape && iv.tape.over) mine.push({ k: 'brief', h: 'TAPE', t: 'An interview at Precinct 9 was "recorded over by mistake." The mistake has been reassigned to patrol.' });
    if (iv.poly && iv.poly.result === 'ndi') mine.push({ k: 'brief', h: 'THE MACHINE SAYS NO', t: 'A Precinct 9 polygraph found "no deception" in a suspect one detective swore was lying. The detective has asked for a second machine.' });
    else if (iv.poly && iv.poly.voided === 'coffee') mine.push({ k: 'brief', h: 'EQUIPMENT', t: 'A forty-thousand-dollar polygraph at Precinct 9 was destroyed by a cup of coffee. The coffee is fine.' });
    if (iv.malinger) mine.push({ k: 'brief', h: 'NICE TRY', t: 'The department psychiatrist examined a suspect at Precinct 9 and wrote one word on her pad: "malingering." She underlined it twice.' });
    if (iv.psych && iv.psych.verdict === 'flip') mine.push({ k: 'brief', h: 'ON LEAVE', t: 'A Precinct 9 detective has begun "a short leave" at the suggestion of the department psychiatrist. He was not consulted.' });
    if (iv.hist && (iv.hist.done === 'storm' || iv.hist.done === 'pulled')) mine.push({ k: 'brief', h: 'HR', t: 'Precinct 9 has scheduled a workshop on "partnering." Attendance is mandatory. So are the snacks.' });
    if (pz2.badge && kind !== 'keys') mine.push({ k: 'brief', h: 'LOST', t: 'One detective\'s badge, gold, Precinct 9. Last seen leaving the building in somebody\'s sleeve.' });
    if (pz2.door === 'code') mine.push({ k: 'brief', h: 'NEW CODES', t: 'Every door code at Precinct 9 has been changed. Officers are asked to stop leaving the new ones on notes.' });
    /* the one who quit, a while later */
    var idx2 = REC.indexOf(r, a.id), quitters = [];
    r.arrests.slice(0, idx2 < 0 ? r.arrests.length : idx2).forEach(function (p) { ((p.interview && p.interview.quits) || []).forEach(function (q) { quitters.push(q.name); }); });
    if (quitters.length && R() < 0.6) mine.push({ k: 'brief', h: 'SECOND ACT', t: 'Former Precinct 9 detective ' + quitters[quitters.length - 1].replace(/^Det\.( Sgt\.)? /, '') + ', who resigned in the middle of an interrogation, now works the door at the Palace Club. "I\'m happier," he says. He is not.' });
    /* you hear of her before you need her */
    if (!(r.celeste && r.celeste.count) && R() < 0.4) mine.push({ k: 'brief', h: 'MOREAU GETS ANOTHER ONE OFF', t: 'Defense attorney Celeste Moreau walked another client out of Precinct 9 this week. "Get me Celeste," he reportedly said. Detectives would not say her name on the record.' });
    /* the new ones take turns (shuffled the same way every time for this arrest), after last round's; a busy night gets
       three of the four slots */
    var tail = mine.splice(m4a); for (var si = tail.length - 1; si > 0; si--) { var sj = Math.floor(R() * (si + 1)), tmp = tail[si]; tail[si] = tail[sj]; tail[sj] = tmp; } mine = mine.concat(tail);
    var out = mine.slice(0, mine.length > 3 ? 3 : 2), used = {}; out.forEach(function (b) { used[b.h] = 1; });
    while (out.length < 4) { var b = pick(R, pool); if (used[b.h]) continue; used[b.h] = 1; out.push(b); }
    return out;
  }
  function pickInside(R) {
    var t = ['Detective\'s true-crime podcast reaches 11 listeners, B3', 'Fridge Palace slot machine pays out, nobody believes it, C1', 'Three Cup Nicky: "The ball was always under the cup," D2', 'Marlow\'s basements, an investigation: part one of nine, A9', 'Lenny\'s Fridges: still for sale, E4', 'Gas lines: a history, B7'];
    var out = []; while (out.length < 2) { var x = pick(R, t); if (out.indexOf(x) < 0) out.push(x); }
    return out;
  }

  /* ---------------- the paper's photographs, kept with the arrest (a small JPEG each, the last twelve) */
  REC.press = function (id) { try { var o = JSON.parse(localStorage.getItem(PKEY) || 'null'); if (o && o.list) { var e = o.list.filter(function (x) { return x.id === id; })[0]; return e || null; } } catch (e2) {} return null; };
  REC.pressPut = function (id, data) {
    var o; try { o = JSON.parse(localStorage.getItem(PKEY) || 'null'); } catch (e) { o = null; }
    if (!o || !o.list) o = { v: 1, list: [] };
    o.list = o.list.filter(function (x) { return x.id !== id; }); o.list.push(Object.assign({ id: id }, data));
    while (o.list.length > 12) o.list.shift();
    for (var k = 0; k < 4; k++) { try { localStorage.setItem(PKEY, JSON.stringify(o)); return true; } catch (e) { if (o.list.length > 1) o.list.shift(); else return false; } }
    return false;
  };

  /* stage 4ba: add to an arrest's entry without losing what's already there (the room photo and the camera's still) */
  REC.pressAdd = function (id, data) { var cur = REC.press(id) || {}; var o = {}; for (var k in cur) if (k !== 'id') o[k] = cur[k]; for (var j in data) o[j] = data[j]; return REC.pressPut(id, o); };

  /* ---------------- the negotiator's bullhorn, reading your record out to the street */
  REC.hornLines = function (r) {
    var s = REC.stats(r), nk = REC.nickname(r);
    if (!s.arrests) return null;
    var out = ['We have your file right here. This is arrest number ' + (s.arrests + 1) + '.'];
    var bits = [];
    if (s.jailed) bits.push(cap(num(s.jailed)) + ' conviction' + (s.jailed > 1 ? 's' : ''));
    if (s.walked) bits.push('You walked out ' + times(s.walked));
    if (s.gas) bits.push(cap(num(s.gas)) + ' interview room' + (s.gas > 1 ? 's' : '') + ' with nobody left alive in ' + (s.gas > 1 ? 'them' : 'it'));
    if (s.keys) bits.push('You walked out of our building with our keys ' + times(s.keys));
    if (s.cops) bits.push(cap(num(s.cops)) + ' of ours');
    if (bits.length) out.push(bits.join('. ') + '.');
    if (nk && nk.name !== 'NEW GUY') out.push('They call you ' + titleName(nk.name) + ' at the precinct. Come out, ' + titleName(nk.name.replace(/^THE /, '')) + '.');
    return out;
  };
})();
