/* ============================================================
   TORTURE ROOM: the rap sheet.
   in the pause menu: everything the precinct has on you, the way
   records would print it. your face on top (the last time they
   took it), every booking photo in a row so you can watch it get
   worse, the name they have for you now and the ones they used to
   have, every arrest with what they charged and what you got, the
   front page and the transcript for each one, the detectives you
   know by now (and which of them are still alive), your lawyer,
   and a way to make the whole file disappear (a guy in records
   owes you).
============================================================ */
(function () {
  'use strict';
  var RS = TR.rapsheet = {};
  function REC() { return TR.rec; }
  function esc(s) { return TR.press ? TR.press.esc(s) : String(s); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function day(ms) { var d = new Date(ms || Date.now()); return two(d.getMonth() + 1) + '/' + two(d.getDate()) + '/' + two(d.getFullYear() % 100); }
  function when(ms) { try { return day(ms) + ' ' + new Date(ms).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); } catch (e) { return day(ms); } }
  var OUT = { jailed: ['CHARGED', 'j'], walked: ['RELEASED', 'w'], escaped: ['ESCAPED CUSTODY', 'e'], released: ['LET GO', 'w'], pending: ['IN CUSTODY', 'p'], died: ['DECEASED', 'd'] };
  /* walking out with their keys reads differently from the gas leak */
  function outOf(a) {
    if (a.outcome === 'escaped' && a.press && a.press.kind === 'keys') return ['WALKED OUT', 'e'];
    if (a.outcome === 'walked' && a.unfit) return ['UNFIT*', 'w'];
    if (a.outcome === 'walked' && a.press && a.press.why === 'rights') return ['TECHNICALITY', 'w'];
    if (a.outcome === 'walked' && a.press && a.press.why === 'celeste') return ['RELEASED (MOREAU)', 'w'];
    if (a.outcome === 'walked' && a.press && a.press.why === 'resign') return ['RELEASED (HE QUIT)', 'w'];
    /* stage 4c */
    if (a.outcome === 'escaped' && a.press && a.press.kind === 'hostage') return ['WALKED OUT (HOSTAGE)', 'e'];
    if (a.outcome === 'walked' && a.press && a.press.why === 'vigilante') return ['RELEASED (DET. ARRESTED)', 'w'];
    if (a.outcome === 'jailed' && a.press && a.press.why === 'gun') return ['CHARGED (ARMED)', 'j'];
    return OUT[a.outcome] || ['?', 'p'];
  }
  var HOWS = { surrendered: 'SURRENDERED', tased: 'TASED', beanbagged: 'BEANBAGGED', tackled: 'TACKLED', gassed: 'GASSED', shot: 'SHOT DOWN' };
  var TIERS = ['', 'PATROL', 'BACKUP', 'SWAT', 'HEAVY SWAT'];
  var ROLE = { bad: 'bad cop', good: 'good cop', burned: 'burned out', book: 'by the book', dirty: 'dirty', truecrime: 'true crime podcast guy', rookie: 'rookie', psychic: 'psychic (consultant)', legend: 'the legend (retired)', fridge: '(no comment)', vigilante: 'the quiet one' };
  var HAIRN = { '#1c140e': 'BLACK', '#14100c': 'BLACK', '#2a1d14': 'BROWN', '#3b2a1c': 'BROWN', '#59412b': 'BROWN', '#7a5a3a': 'LT BROWN', '#a0522d': 'RED', '#b89060': 'BLOND', '#8e8a84': 'GRAY' };
  var EYEN = { '#4a3122': 'BROWN', '#3a2a1a': 'BROWN', '#5a6a3a': 'GREEN', '#3e5f7a': 'BLUE', '#6a7a80': 'GRAY', '#5c4630': 'HAZEL' };

  /* stage 4c: the men before this one, in a drawer, and the tapes somebody made of them */
  function closed(r) {
    var cs = (r.closed || []).slice().reverse(); if (!cs.length) return '';
    return '<h4>CLOSED FILES</h4><div class="rs-closed">' + cs.map(function (c) {
      var st = c.stats || {}, dd = c.dead || {};
      return '<div class="rs-cf"><div class="h"><b>' + (c.nick ? '&ldquo;' + esc(c.nick) + '&rdquo;' : 'JOHN DOE') + '</b><em>DECEASED ' + day(dd.date || c.closedAt) + '</em></div><div class="b">' + (st.arrests || 0) + ' ARREST' + (st.arrests === 1 ? '' : 'S') + ' &middot; ' + (st.bodies || 0) + ' DEAD &middot; ' + (st.cops || 0) + ' OFFICERS &middot; WALKED ' + (st.walked || 0) + ' &middot; ESCAPED ' + (st.escaped || 0) + '<br><span class="k">DIED</span> ' + esc(dd.how === 'vigilante' ? 'shot in the dark by ' + (dd.by || 'a detective') + ' ("he grabbed for my gun")' : dd.how === 'riot' ? 'the county riot team, through the one-way mirror' : 'Precinct 9 SWAT, through the door') + ', Interview Room 2, case ' + esc(dd.id || '') + '<br><span class="k">FILE</span> ' + (c.arrests || []).map(function (a) { return '#' + a.n + ' ' + esc(String(a.outcome || '').toUpperCase()); }).join(' &middot; ') + '</div></div>';
    }).join('') + '</div>';
  }
  function tapes() { return '<div class="rs-tapes" hidden><h4>THE TAPES</h4><p class="rs-hint">somebody on the internet made videos out of the corner camera\'s footage. the last three are kept here.</p><div class="rs-tl"></div></div>'; }
  function html(r) {
    var R = REC(), as = r.arrests, s = R.stats(r);
    if (!as.length) return '<article class="rs empty"><div class="rs-hd"><div class="seal" aria-hidden="true">MPD</div><div>MARLOW POLICE DEPARTMENT<b>CRIMINAL HISTORY RECORD</b><small>PRECINCT 9 &middot; RECORDS</small></div></div><p class="rs-none">NO RECORD. YET.</p><p class="rs-hint">' + ((r.closed || []).length ? 'This one\'s clean. The last one wasn\'t, and he didn\'t make it out of Interview 2.' : 'The precinct has never heard of you. The neighbours are working on it: make enough noise in here and somebody calls it in.') + '</p>' + tapes() + closed(r) + '</article>';
    var y = R.you(r), nk = R.nickname(r), aka = R.aka(r).filter(function (n) { return !nk || n !== nk.name; });
    var last = as[as.length - 1];
    var life = s.lifes, mo = s.months, yrs = Math.floor(mo / 12);
    var served = life || yrs ? (life ? life + ' LIFE TERM' + (life > 1 ? 'S' : '') + (yrs ? ' + ' : '') : '') + (yrs ? yrs + ' YEARS' : '') : 'NONE';
    var stamp = r.dead ? 'DECEASED' : s.arrests >= 10 ? 'SEASON TICKET' : s.arrests >= 3 ? 'REPEAT OFFENDER' : s.escaped ? 'ESCAPE RISK' : 'ON FILE';
    var h = [];
    h.push('<article class="rs' + (r.dead ? ' dead' : '') + '" aria-label="rap sheet">');
    h.push('<div class="rs-hd"><div class="seal" aria-hidden="true">MPD</div><div>MARLOW POLICE DEPARTMENT<b>CRIMINAL HISTORY RECORD</b><small>PRECINCT 9 &middot; RECORDS &middot; NOT FOR RELEASE</small></div><div class="rs-stamp">' + stamp + '</div></div>');
    h.push('<div class="rs-id"><figure class="rs-face"><canvas data-mug="' + esc(last.id) + '" data-mode="front" data-scale="0.8"></canvas><figcaption>MOST RECENT &middot; ' + day(last.date) + '</figcaption></figure><table class="rs-who">' +
      '<tr><td>NAME</td><td>JOHN DOE (declines to give one)</td></tr>' +
      '<tr><td>KNOWN AS</td><td><b class="nk">&ldquo;' + esc(nk ? nk.name : 'NOBODY') + '&rdquo;</b>' + (nk ? ' <i>(' + esc(nk.why) + ')</i>' : '') + '</td></tr>' +
      (aka.length ? '<tr><td>FORMERLY</td><td>' + aka.map(function (n) { return '&ldquo;' + esc(n) + '&rdquo;'; }).join(', ') + '</td></tr>' : '') +
      '<tr><td>HEIGHT</td><td>' + Math.floor(y.height / 12) + '\'' + (y.height % 12) + '"</td></tr>' +
      '<tr><td>HAIR / EYES</td><td>' + (y.hair === 'bald' ? 'BALD' : HAIRN[y.hairCol] || 'BROWN') + ' / ' + (EYEN[y.eye] || 'BROWN') + '</td></tr>' +
      '<tr><td>FIRST BOOKED</td><td>' + day(as[0].date) + '</td></tr>' +
      '<tr><td>STATUS</td><td>' + (r.dead ? '<b class="red">DECEASED</b> (Interview Room 2, ' + day(r.dead.date) + '). the file closes at the next booking' : r.wanted ? '<b class="red">WANTED</b>' : last.outcome === 'pending' ? 'IN CUSTODY' : 'AT LARGE, SOMEHOW') + '</td></tr></table></div>');
    h.push('<div class="rs-strip" aria-label="booking photos">' + as.map(function (a, i) { var o = outOf(a); return '<figure><canvas data-mug="' + esc(a.id) + '" data-mode="front" data-scale="0.42"></canvas><figcaption>#' + (i + 1) + ' &middot; ' + day(a.date) + '<b class="o ' + o[1] + '">' + o[0] + '</b></figcaption></figure>'; }).join('') + '</div>');
    h.push('<div class="rs-tally">' + [['ARRESTS', s.arrests], ['CONVICTED', s.jailed], ['WALKED', s.walked], ['ESCAPED CUSTODY', s.escaped], ['RAN FROM POLICE', s.ran], ['BODIES', s.bodies], ['OFFICERS KILLED', s.cops]].concat(s.hostage ? [['HOSTAGES', s.hostage]] : []).map(function (q) { return '<span><b>' + q[1] + '</b>' + q[0] + '</span>'; }).join('') + '</div>');
    h.push('<div class="rs-time"><span>TIME SENTENCED</span><b>' + served + '</b><span>TIME SERVED</span><b>0 DAYS</b><i>(records is looking into it)</i></div>');
    h.push('<h4>ARRESTS</h4><div class="rs-list">');
    as.slice().reverse().forEach(function (a) {
      var o = outOf(a), dead = (a.victims || []).filter(function (v) { return v.dead && !v.dusty; }).length, cops = (a.copsKilled || []).length;
      var meta = ['TIER ' + (a.maxTier || a.tier || 1) + ' (' + (TIERS[a.maxTier || a.tier || 1] || '') + ')', HOWS[a.how] || String(a.how || '').toUpperCase(), dead + ' DEAD'];
      if (cops) meta.push(cops + ' OFFICER' + (cops > 1 ? 'S' : ''));
      if (a.hat) meta.push('THE HAT');
      var has = { front: a.outcome !== 'pending' && a.outcome !== 'released', sentence: !!a.sentence, transcript: !!(a.interview && (a.interview.transcript || a.interview.lost)) };
      h.push('<div class="rs-a"><div class="h"><b>#' + a.n + ' &middot; ' + esc(a.id) + '</b><span>' + when(a.date) + '</span><em class="o ' + o[1] + '">' + o[0] + '</em></div>' +
        '<div class="b">' + meta.join(' &middot; ') + '<br><span class="k">CHARGES</span> ' + esc((a.charges || []).slice(0, 6).join('; ') || 'none on file') +
        (a.sentence ? '<br><span class="k">SENTENCE</span> ' + esc(a.sentence.text) + (a.sentence.judge ? ' <i>(' + esc(a.sentence.judge) + ')</i>' : '') : '') +
        (a.lawyer ? '<br><span class="k">COUNSEL</span> Barry Glick, Esq.' : '') + (a.celeste ? '<br><span class="k">COUNSEL</span> Celeste Moreau' + (a.celeste.outcome === 'walk' ? ' (walked)' : ' (deal)') : '') +
        (a.unfit ? '<br><span class="k">NOTE</span> deemed unfit; transferred to Marlow State Hospital (a walk, with an asterisk)' : '') + (a.interview && a.interview.malinger ? '<br><span class="k">NOTE</span> psychiatric note: "malingering"' : '') +
        (a.detectives && a.detectives.length ? '<br><span class="k">QUESTIONED BY</span> ' + esc(a.detectives.join(', ')) : '') +
        (a.interview && a.interview.confessed ? '<br><span class="k">NOTE</span> confessed on tape' : '') + '</div>' +
        '<div class="bt">' + (has.front ? '<button type="button" data-v="front" data-id="' + esc(a.id) + '">FRONT PAGE</button>' : '') + (has.sentence ? '<button type="button" data-v="sentence" data-id="' + esc(a.id) + '">SENTENCE</button>' : '') + (has.transcript ? '<button type="button" data-v="transcript" data-id="' + esc(a.id) + '">TRANSCRIPT</button>' : '') + '</div></div>');
    });
    h.push('</div>');
    h.push(tapes());
    var ds = (TR.dets && TR.dets.load ? TR.dets.load() : loadDets()).list.filter(function (p) { return p.met && p.met.length; });
    if (ds.length) {
      h.push('<h4>KNOWN ASSOCIATES</h4><table class="rs-dets"><thead><tr><th>DETECTIVE</th><th>ROLE</th><th>TIMES</th><th>LAST TIME</th><th>STATUS</th></tr></thead><tbody>' + ds.map(function (p) {
        var m = p.met[p.met.length - 1];
        var nmx = p.dispName || ((p.rank === 'Detective Sergeant' ? 'Det. Sgt. ' : 'Det. ') + p.first + ' ' + p.last);
        return '<tr><td>' + esc(nmx) + '</td><td>' + esc(ROLE[p.role] || p.role) + '</td><td>' + p.met.length + '</td><td>' + esc(m.outcome) + '</td><td>' + (p.retired === 'head' ? '<b class="red">DECEASED (GAS LEAK)</b>' : p.retired === 'shot' ? '<b class="red">DECEASED (YOU)</b>' : p.retired === 'vigilante' ? '<b class="red">ARRESTED</b>' : p.retired === 'resigned' ? '<b class="red">RESIGNED (YOU)</b>' : p.retired === 'halloway' ? '<b class="red">ON LEAVE (DR. HALLOWAY)</b>' : p.demoted ? '<b class="red">DEMOTED (YOUR FAULT)</b>' : p.fridge ? 'ACTIVE (37&deg;F)' : 'ACTIVE') + '</td></tr>';
      }).join('') + '</tbody></table>');
    }
    var cel = r.celeste && r.celeste.count ? r.celeste : null;
    if (r.lawyer && r.lawyer.calls || cel) h.push('<h4>COUNSEL OF RECORD</h4>' + (r.lawyer && r.lawyer.calls ? '<p class="rs-law">Barry Glick, Esq. Retained ' + r.lawyer.calls + ' time' + (r.lawyer.calls > 1 ? 's' : '') + '. Won: 0. <button type="button" data-v="card">HIS CARD</button></p>' : '') + (cel ? '<p class="rs-law">Celeste Moreau. Retained ' + cel.count + ' time' + (cel.count > 1 ? 's' : '') + '. Walked: ' + (cel.walks || 0) + '. Deals: ' + (cel.deals || 0) + '. <button type="button" data-v="card2">HER CARD</button></p>' : ''));
    h.push(closed(r));
    h.push('<div class="rs-foot"><span>This record is kept in your browser, next to the torture room\'s other saves.</span><button type="button" data-v="burn" class="burn">BURN THE FILE</button></div>');
    h.push('</article>');
    return h.join('');
  }
  function loadDets() { try { var o = JSON.parse(localStorage.getItem('ffs_torture_detectives') || 'null'); if (o && o.list) return o; } catch (e) {} return { list: [] }; }

  /* ---------------- open it, and everything you can open from it */
  RS.open = function (o) {
    o = o || {};
    if (!REC() || !TR.press) return;
    var r = REC().load();
    var host = TR.press.show(html(r), { record: r, cls: 'rap', buttons: [{ label: 'PRINT IT', keep: true, onClick: TR.press.print }, { label: 'CLOSE', cls: 'go', onClick: function () { if (o.onClose) o.onClose(); }, onEsc: function () { if (o.onClose) o.onClose(); } }] });
    var burnArm = 0;
    if (TR.reel && TR.reel.list) TR.reel.list().then(function (list) {
      var box = host.querySelector('.rs-tapes'); if (!box || !list.length) return;
      box.hidden = false;
      box.querySelector('.rs-tl').innerHTML = list.map(function (t) { var sc = t.script || {}; return '<div class="rs-tape"><b>' + esc(sc.title || 'untitled') + '</b><small>' + esc(sc.channel || '') + ' &middot; case ' + esc(t.id) + ' &middot; ' + day(t.date) + '</small><button type="button" data-tape="' + esc(t.id) + '">&#9654; PLAY</button></div>'; }).join('');
      box.querySelectorAll('[data-tape]').forEach(function (b) { b.onclick = function () { TR.reel.show(b.getAttribute('data-tape'), {}); }; });
    });
    host.querySelectorAll('[data-v]').forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute('data-v'), a = REC().find(r, b.getAttribute('data-id'));
        var back = [{ label: 'BACK TO THE RAP SHEET', cls: 'go', onClick: function () { RS.open(o); }, onEsc: function () { RS.open(o); } }];
        if (v === 'front' && a) { var k = a.press && a.press.kind || (a.outcome === 'escaped' ? 'escape' : a.outcome === 'walked' ? 'walk' : a.lawyer ? 'lawyer' : 'jail'); var pr = REC().press(a.id) || {}; TR.press.show(TR.press.front(a, r, k, { sentence: a.sentence ? REC().sentence(a, r, { lawyer: !!a.lawyer, celeste: REC().celDeal(a) }) : null, photo: pr.photo, heads: (a.detectives || []).length || 1, lawyer: !!a.lawyer && k === 'escape', confessed: a.interview && a.interview.confessed, aiHead: a.press && a.press.aiHead, cam: pr.cam || null, age: Math.max(0, (Date.now() - (a.date || Date.now())) / 864e5 - 1) }), { record: r, buttons: [{ label: 'PRINT IT', keep: true, onClick: TR.press.print }].concat(back) }); }
        else if (v === 'sentence' && a) TR.press.show(TR.press.sentence(a, r, REC().sentence(a, r, { lawyer: !!a.lawyer, celeste: REC().celDeal(a) }), { lawyer: !!a.lawyer, celeste: !!REC().celDeal(a), confessed: a.interview && a.interview.confessed, nicky: REC().rng('nicky' + a.id)() < 0.3 }), { record: r, buttons: [{ label: 'PRINT IT', keep: true, onClick: TR.press.print }].concat(back) });
        else if (v === 'transcript' && a) TR.press.show(TR.press.transcript(a, r), { record: r, sound: 'feed', buttons: [{ label: 'PRINT IT', keep: true, onClick: TR.press.print }].concat(back) });
        else if (v === 'card') TR.press.show(TR.press.bizcard(r.lawyer ? r.lawyer.calls : 1), { cls: 'card', sound: 'card', buttons: back });
        else if (v === 'card2') TR.press.show(TR.press.bizcard(1, 'celeste'), { cls: 'card', sound: 'card', buttons: back });
        else if (v === 'burn') {
          if (!burnArm) { burnArm = 1; b.textContent = 'SURE? ALL OF IT. AGAIN TO BURN'; b.classList.add('armed'); setTimeout(function () { burnArm = 0; b.textContent = 'BURN THE FILE'; b.classList.remove('armed'); }, 4000); return; }
          var ok = RS.burn(); RS.open(o); if (TR.ui && TR.ui.toast) TR.ui.toast(ok ? 'a guy in records lost your file. you were never here' : 'not while you\'re in custody');
        }
      };
    });
    return host;
  };
  /* the whole file, gone: arrests, the detectives who knew you, the paper's photos, your face. not while you're in custody */
  RS.burn = function () {
    try {
      var c = JSON.parse(localStorage.getItem('ffs_torture_case') || 'null'); if (c) return false;
      ['ffs_torture_rapsheet', 'ffs_torture_detectives', 'ffs_torture_press'].forEach(function (k) { localStorage.removeItem(k); });
      /* stage 4c: and the tapes */
      try { if (window.indexedDB) indexedDB.deleteDatabase('ffs_torture_tape'); } catch (e2) {}
      return true;
    } catch (e) { return false; }
  };
})();
