/* ============================================================
   TORTURE ROOM: the paperwork.
   what a night turns into once it's over: the front page of the
   Marlow Crisper the next morning (every ending gets one), the
   judge's sentencing order with every year itemised, the printed
   transcript of the tape (with the hole in it where somebody
   switched the recorder off), and your lawyer's business card,
   with the punch card on the back.
   all of it comes off the printer the way the rage room's check
   does: from the top, a little crooked, then flat.
============================================================ */
(function () {
  'use strict';
  var TR = window.TR = window.TR || {};
  var P = TR.press = {};
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  P.esc = esc;
  function REC() { return TR.rec; }
  function clock(ms) { try { return new Date(ms).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).toUpperCase(); } catch (e) { return ''; } }
  function mins(ms) { var s = Math.max(1, Math.round(ms / 1000)), m = Math.floor(s / 60); s %= 60; return (m ? m + ' MIN ' : '') + s + ' SEC'; }

  /* ---------------- the front page */
  P.front = function (a, r, kind, o) {
    o = o || {};
    var h = REC().headline(a, r, kind, o), M = h.meta;
    var photo = '';
    if (h.photo === 'mug') photo = '<canvas class="mug" data-mug="' + esc(a.id) + '" data-mode="pair" data-scale="1.2" aria-label="booking photographs"></canvas>';
    else if (o.photo) photo = '<img alt="" src="' + o.photo + '">' + (kind === 'escape' ? '<i class="band" aria-hidden="true"></i>' : '');
    else photo = '<canvas class="mug" data-mug="' + esc(a.id) + '" data-mode="front" data-scale="1.2" aria-label="booking photograph"></canvas>';
    var body = h.body.map(function (p, i) { return '<p' + (i ? '' : ' class="lede"') + '>' + esc(p).replace('{DL}', '<b class="dl">MARLOW</b> ') + '</p>'; }).join('');
    var side = h.briefs.map(function (b) { return '<div class="bx ' + (b.k === 'ad' ? 'ad ' + (b.cls || '') : 'brief') + '"><h5>' + esc(b.h) + '</h5><p>' + esc(b.t) + '</p></div>'; }).join('');
    return '<article class="np' + (kind === 'escape' ? ' mourn' : '') + '" aria-label="the front page">' +
      '<header class="np-mast"><div class="ear"><b>LATE CITY FINAL</b><span>' + esc(M.price) + '</span></div><h1 class="np-title"><small>THE MARLOW</small>CRISPER</h1><div class="ear r"><b>' + (kind === 'escape' ? 'GAS ADVISORY' : kind === 'keys' ? 'WANTED' : 'COLD TODAY') + '</b><span>' + (kind === 'escape' || kind === 'keys' ? 'PRECINCT 9' : 'COLDER TONIGHT') + '</span></div></header>' +
      '<div class="np-rule"><span>' + esc(M.date) + '</span><span>VOL. ' + M.vol + ' &middot; NO. ' + M.no + '</span><span>ALL THE NEWS THAT\'S FIT TO CHILL</span></div>' +
      '<div class="np-kick">' + esc(h.kicker) + '</div>' +
      '<h2 class="np-head">' + esc(h.head) + '</h2>' +
      '<p class="np-sub">' + esc(h.sub) + '</p>' +
      '<div class="np-grid"><div class="np-main"><figure class="np-ph ' + h.photo + '">' + photo + '<figcaption>' + esc(h.caption) + '</figcaption></figure>' +
      '<div class="np-body">' + body + '</div></div><aside class="np-side">' + side + '</aside></div>' +
      '<footer class="np-in"><b>INSIDE</b>' + h.inside.map(esc).join(' <i>&middot;</i> ') + '</footer></article>';
  };

  /* ---------------- the sentencing order */
  P.sentence = function (a, r, s, o) {
    o = o || {};
    var nk = REC().nickname(r, REC().indexOf(r, a.id) + 1), nick = nk && nk.name !== 'NEW GUY' ? nk.name : null;
    var rows = s.lines.map(function (l, i) { return '<tr' + (l.dropped ? ' class="dr"' : '') + '><td>' + (i + 1) + '</td><td>' + (l.dropped ? '<s>' + esc(l.charge) + '</s>' : esc(l.charge)) + (l.counts > 1 ? ' <i>(' + l.counts + ' counts, consecutive)</i>' : '') + (l.note ? ' <i>(' + esc(l.note) + ')</i>' : '') + '</td><td>&sect; ' + esc(l.stat) + '</td><td>' + esc(l.each.toUpperCase()) + (l.counts > 1 && !l.life && !l.dropped ? ' &times; ' + l.counts : l.life > 1 ? ' &times; ' + l.life : '') + '</td></tr>'; }).join('');
    var enh = s.enh.map(function (e) { var mo = e.months, t = mo < 0 ? (mo > -1 ? '&minus;1 DAY' : '&minus;' + REC().termText(-mo).toUpperCase()) : '+' + REC().termText(mo).toUpperCase(); return '<tr class="' + (mo < 0 ? 'cr' : '') + '"><td>' + esc(e.what) + (e.note ? ' <i>(' + esc(e.note) + ')</i>' : '') + '</td><td>&sect; ' + esc(e.stat) + '</td><td>' + t + '</td></tr>'; }).join('');
    var counsel = o.lawyer ? 'Barry Glick, Esq. (retained; the court notes he asked for the maximum)' : o.celeste ? 'Celeste Moreau (retained; the court notes, with some feeling, the charges withdrawn on her motion)' : 'none (the defendant did not ask for one)';
    var html = '<article class="so" aria-label="sentencing order">' +
      '<div class="so-hd">SUPERIOR COURT OF THE CITY OF MARLOW<small>CRIMINAL DIVISION &middot; DEPARTMENT ' + s.dept + '</small></div>' +
      '<div class="so-cap"><div class="l">THE PEOPLE OF THE CITY OF MARLOW,<br><i>Plaintiff,</i><br><span class="v">v.</span><br>JOHN DOE (declined to give a name)' + (nick ? ',<br>known at Precinct 9 as &ldquo;' + esc(nick) + '&rdquo;' : '') + ',<br><i>Defendant.</i></div>' +
      '<div class="r">Case No. <b>' + esc(a.id) + '</b><br>Arrest No. ' + (a.n || 1) + '<br><b class="t">JUDGMENT AND SENTENCE</b><br>(Felony)</div></div>' +
      '<figure class="so-mug"><canvas data-mug="' + esc(a.id) + '" data-mode="pair" data-scale="1"></canvas><figcaption>EXHIBIT A &middot; booking photographs, Precinct 9</figcaption></figure>' +
      '<p class="so-p">The defendant having been ' + (o.confessed ? 'heard to confess on tape' : o.celeste ? 'brought before the court on a negotiated disposition' : o.lawyer ? 'entered a plea of guilty through counsel, over his own visible confusion' : a.interview && a.interview.tape && a.interview.tape.offConfess ? 'held to answer on the evidence (a confession was heard by the detectives but never recorded, and the court has disregarded it)' : 'held to answer on the evidence') + ', and counsel for the defense being ' + esc(counsel) + ', IT IS THE JUDGMENT OF THIS COURT that the defendant is guilty of the following, and is sentenced as follows:</p>' +
      '<table class="so-t"><thead><tr><th>#</th><th>OFFENSE</th><th>M.P.C.</th><th>TERM</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      (enh ? '<h4>ENHANCEMENTS AND CREDITS</h4><table class="so-t e"><tbody>' + enh + '</tbody></table>' : '') +
      (s.strikes ? '<div class="so-strikes">THIRD STRIKE (&sect; 667(e)(2)): EVERY TERM ABOVE IS DOUBLED</div>' : '') +
      '<div class="so-tot"><span>TOTAL</span><b>' + esc(s.text.toUpperCase()) + '</b><small>ELIGIBLE FOR PAROLE: ' + esc(String(s.parole).toUpperCase()) + '</small></div>' +
      '<p class="so-rm">&ldquo;' + esc(s.remark) + '&rdquo;</p>' +
      '<div class="so-sig"><div class="seal" aria-hidden="true"><span>SUPERIOR COURT &middot; CITY OF MARLOW &middot;</span></div><div class="ln">' + scribble(s.judgeLast) + '<span>' + esc(s.judge.toUpperCase()) + ', JUDGE OF THE SUPERIOR COURT</span></div></div>' +
      (o.nicky ? nickyCell() : '') +
      '</article>';
    return html;
  };
  /* a signature: a loop for every letter of the name, more or less */
  function scribble(name) {
    var R = REC().rng('sig' + name), d = 'M6 34', x = 6;
    for (var i = 0; i < Math.min(9, String(name).length + 2); i++) { var w = 14 + R() * 12, up = 6 + R() * 20; d += ' c' + (w * 0.3).toFixed(1) + ' ' + (-up).toFixed(1) + ' ' + (w * 0.7).toFixed(1) + ' ' + (-up).toFixed(1) + ' ' + w.toFixed(1) + ' ' + (R() * 6 - 2).toFixed(1); x += w; }
    d += ' l' + (30 + R() * 30).toFixed(0) + ' ' + (-4 - R() * 8).toFixed(0);
    return '<svg viewBox="0 0 ' + (x + 70).toFixed(0) + ' 50" aria-hidden="true"><path d="' + d + '" fill="none" stroke="#1d2a4a" stroke-width="2.2" stroke-linecap="round"/></svg>';
  }
  /* the next cell over: a mini fridge on a milk crate, three cups, an easy game */
  function nickyCell() {
    return '<div class="so-cell" data-nicky><div class="cl-h">THE NEXT CELL OVER</div><div class="cl-in"><div class="nicky" aria-hidden="true"><i class="door"></i><i class="crate"></i><i class="eyes"></i></div>' +
      '<div class="cl-r"><p class="say">psst. hey. new guy. you look like a man who likes a game.</p><div class="cups">' + [0, 1, 2].map(function (i) { return '<button type="button" class="cup" data-i="' + i + '" aria-label="cup ' + (i + 1) + '"><i></i></button>'; }).join('') + '<b class="ball" aria-hidden="true"></b></div>' +
      '<div class="cl-b"><button type="button" data-a="nicky">PLAY (IT\'S EASY)</button></div></div></div></div>';
  }
  /* the game itself: slow on purpose. Nicky's cup game is easy; that's what gets you */
  P.wireNicky = function (root) {
    var box = root.querySelector('[data-nicky]'); if (!box) return;
    var cups = [].slice.call(box.querySelectorAll('.cup')), ball = box.querySelector('.ball'), say = box.querySelector('.say'), btn = box.querySelector('[data-a=nicky]');
    var pos = [0, 1, 2], under = 1, busy = false, wins = 0, plays = 0, palmed = false;
    function place() { cups.forEach(function (c, i) { c.style.left = (pos[i] * 34) + '%'; }); }
    function lift(i, on) { cups[i].classList.toggle('up', !!on); }
    place();
    btn.onclick = function () {
      if (busy) return; busy = true; plays++;
      /* once you've had a couple of goes, the ball doesn't always stay in the game */
      palmed = plays >= 3 && Math.random() < 0.45;
      cups.forEach(function (c) { c.classList.remove('up', 'won', 'lost'); });
      under = Math.floor(Math.random() * 3); ball.style.left = (pos[under] * 34 + 11) + '%'; ball.classList.add('on');
      say.textContent = plays === 1 ? 'watch the ball. that\'s all you gotta do.' : pick(['again? okay. watch close.', 'the ball, buddy. watch the ball.', 'double or nothing. you got nothing. so, nothing.']);
      lift(under, true);
      setTimeout(function () { lift(under, false); setTimeout(function () { ball.classList.remove('on'); shuffle(5); }, 450); }, 1000);
    };
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
    function shuffle(n) {
      if (!n) { busy = false; say.textContent = 'okay. which one?'; cups.forEach(function (c) { c.disabled = false; }); return; }
      var i = Math.floor(Math.random() * 3), j = (i + 1 + Math.floor(Math.random() * 2)) % 3, t = pos[i]; pos[i] = pos[j]; pos[j] = t; place();
      setTimeout(function () { shuffle(n - 1); }, 520);
    }
    cups.forEach(function (c, i) { c.disabled = true; c.onclick = function () {
      if (busy) return; cups.forEach(function (q) { q.disabled = true; });
      if (palmed) { cups.forEach(function (q, k) { lift(k, true); }); c.classList.add('lost'); say.textContent = pick(['huh. empty. all of them. weird. must\'ve rolled off. that\'s forty bucks.', 'where\'d it go? don\'t look at me. look at the cups. forty bucks.', 'the ball is in a better place now. forty bucks, new guy.']); btn.textContent = 'AGAIN'; return; }
      ball.style.left = (pos[under] * 34 + 11) + '%'; ball.classList.add('on'); lift(under, true);
      if (i === under) { wins++; c.classList.add('won'); say.textContent = wins > 2 ? 'okay, you\'re good. you\'re gonna be real popular in here.' : pick(['...huh. okay. beginner\'s luck.', 'hey, look at you. don\'t tell anybody.']); }
      else { lift(i, true); c.classList.add('lost'); say.textContent = pick(['tough break. it was right there. it\'s always right there.', 'commissary\'s on you, new guy.', 'ooh. so close. that\'s forty bucks, by the way.']); }
      btn.textContent = 'AGAIN';
    }; });
  };

  /* ---------------- the transcript, printed. what was said with the tape off isn't on it: just the hole */
  P.transcript = function (a, r, o) {
    o = o || {};
    var t = (a.interview && a.interview.transcript) || [];
    var start = (a.date || Date.now()) + 120000, dets = (a.detectives || []).join(', ');
    var out = [], gap = null, lostN = 0, lost0 = null, lost1 = null, lostOver = false;
    var mark = function (x) { return '[' + x.toUpperCase() + ']'; };
    var flush = function (tEnd) { if (gap) { out.push({ k: 'gap', t0: gap.t0, t1: tEnd, n: gap.n, why: gap.why }); gap = null; } };
    t.forEach(function (l) {
      /* what nobody saw never made it to paper; what the snapped tape took is one line, where it used to be */
      if (l.secret) return;
      if (l.lost) { if (!lostN) { flush(l.t); lost0 = l.t; } lostN++; lost1 = l.t; lostOver = l.lostWhy === 'over'; return; }
      if (lostN) { out.push({ k: 'lost', t0: lost0, t1: lost1, n: lostN, over: lostOver }); lostN = 0; }
      if (l.mark) { flush(l.t); out.push({ k: 'mk', s: mark(l.text) }); return; }
      if (l.off) { if (!gap) gap = { t0: l.t, n: 0, why: l.why || 'off' }; gap.n++; gap.t1 = l.t; return; }
      flush(l.t);
      if (l.kind === 'note') {
        var s = String(l.text);
        if (/recorder off/.test(s)) out.push({ k: 'nt', s: '[RECORDING STOPPED, ' + clock(start + l.t) + ']' });
        else if (/switched back on/.test(s)) out.push({ k: 'nt', s: '[RECORDING RESUMED, ' + clock(start + l.t) + ']' });
        else if (/says nothing/.test(s)) out.push({ k: 'nt', s: '[NO RESPONSE]' });
        else out.push({ k: 'nt', s: mark(s.replace(/\byour\b/g, 'the suspect\'s').replace(/\byou\b/g, 'the suspect')) });
      } else if (String(l.text || '').trim()) out.push({ k: l.kind === 'you' ? 'yo' : 'de', sp: l.kind === 'you' ? 'THE SUSPECT' : String(l.tag || '').toUpperCase(), s: l.text });
    });
    if (lostN) out.push({ k: 'lost', t0: lost0, t1: lost1, n: lostN, over: lostOver });
    if (gap) out.push({ k: 'gap', t0: gap.t0, t1: gap.t1 + 20000, n: gap.n, why: gap.why });
    var keysOut = a.press && a.press.kind === 'keys';
    var WHYOUT = { rights: 'RELEASED (RIGHTS NOT READ)', resign: 'RELEASED (LEAD DETECTIVE RESIGNED)', partners: 'RELEASED (BY ORDER OF THE CAPTAIN)', captain: 'RELEASED (BY ORDER OF THE CAPTAIN)', psychic: 'RELEASED (ON THE ADVICE OF A CONSULTANT)', celeste: 'RELEASED TO COUNSEL', flip: 'RELEASED (DETECTIVE UNAVAILABLE)' };
    var outcome = { walked: a.unfit ? 'TRANSFERRED: MARLOW STATE HOSPITAL' : a.press && WHYOUT[a.press.why] || 'RELEASED', jailed: 'CHARGED', escaped: keysOut ? 'SUSPECT LEFT THE BUILDING (SEE ATTACHED: KEYS)' : 'INTERVIEW ENDED BY AN INCIDENT (SEE ATTACHED: GAS)', pending: 'IN PROGRESS', released: 'RELEASED PENDING' }[a.outcome] || String(a.outcome || '').toUpperCase();
    var WHY = { dark: ' (POWER FAILURE)', flip: ' (TAPE BEING CHANGED)', end: ' (NO TAPE)', broken: ' (RECORDER DAMAGED)', off: '', dead: ' (THE RECORDER WAS NEVER STARTED)' };
    var lines = out.map(function (q) {
      if (q.k === 'gap') return '<li class="gap"><span>' + mins(q.t1 - q.t0) + ' NOT RECORDED' + (WHY[q.why] || '') + '</span></li>';
      if (q.k === 'lost') return '<li class="gap lost"><span>' + mins(Math.max(1000, q.t1 - q.t0)) + (q.over ? ' RECORDED OVER (SIDE A)' : ' LOST: THE TAPE WAS DAMAGED') + '</span></li>';
      if (q.k === 'mk') return '<li class="nt mk">' + esc(q.s) + '</li>';
      if (q.k === 'nt') return '<li class="nt">' + esc(q.s) + '</li>';
      return '<li class="' + q.k + '"><b>' + esc(q.sp) + ':</b> ' + esc(q.s) + '</li>';
    });
    if (a.interview && a.interview.lost) lines = ['<li class="nt">[THIS TRANSCRIPT WAS LOST IN A FLOOD AT THE RECORDS OFFICE. THE RECORDS OFFICE IS ON THE THIRD FLOOR.]</li>'];
    /* the rookie never pressed record, and nobody ever found out: there's nothing to type up */
    if (a.interview && a.interview.tape && a.interview.tape.dead) lines = ['<li class="nt">[NOTHING WAS RECORDED.]</li>', '<li class="nt">[THE CASSETTE IS BLANK ON BOTH SIDES. THE RECORDER WAS NEVER STARTED.]</li>'];
    if (!lines.length) lines = ['<li class="nt">[NOTHING ON THE TAPE.]</li>'];
    /* pages of twenty-two lines, like the real thing */
    var pages = [], PER = 22; for (var i = 0; i < lines.length; i += PER) pages.push(lines.slice(i, i + PER));
    var endT = t.length ? t[t.length - 1].t + 30000 : 60000;
    return '<article class="tp" aria-label="transcript">' + pages.map(function (pg, pi) {
      return '<section class="pg"><div class="tp-pn">PAGE ' + (pi + 1) + ' OF ' + pages.length + '</div>' +
        (pi === 0 ? '<div class="tp-hd">MARLOW POLICE DEPARTMENT &middot; PRECINCT 9<b>TRANSCRIPT OF RECORDED INTERVIEW</b></div>' +
          '<table class="tp-meta"><tr><td>CASE</td><td>' + esc(a.id) + '</td><td>ROOM</td><td>INTERVIEW 2</td></tr><tr><td>DATE</td><td>' + esc(new Date(start).toLocaleDateString('en-US')) + '</td><td>STARTED</td><td>' + clock(start) + '</td></tr><tr><td>PRESENT</td><td colspan="3">' + esc((dets ? dets + ', ' : '') + (a.lawyer ? 'Barry Glick (counsel), ' : '') + (a.celeste ? 'Celeste Moreau (counsel), ' : '') + 'the suspect') + '</td></tr></table>' : '') +
        '<ol class="tp-ln" start="' + (pi * PER + 1) + '">' + pg.join('') + '</ol>' +
        (pi === pages.length - 1 ? '<div class="tp-end">[INTERVIEW TERMINATED, ' + clock(start + endT) + '] &middot; OUTCOME: ' + esc(outcome) + '</div><div class="tp-cert">I certify that the foregoing is a true and correct transcript of the recording, except the parts that were not recorded.<span>R. DELACROIX, RECORDS CLERK, PRECINCT 9</span></div>' : '') +
        '</section>';
    }).join('') + '</article>';
  };

  /* ---------------- the card he slaps on the table */
  P.bizcard = function (calls, kind) {
    /* hers: heavy cream stock, no name, no slogan, a phone number. the back is blank */
    if (kind === 'celeste') return '<div class="bc-wrap"><div class="bc f cel"><div class="ph">555&middot;0142</div></div><div class="bc b cel"><small>(blank. heavy. it feels expensive in a way that makes you nervous.)</small></div></div>';
    calls = Math.max(1, calls | 0);
    var holes = ''; for (var i = 0; i < 10; i++) holes += '<i class="' + (i < (calls % 10 || (calls ? 10 : 0)) ? 'p' : '') + '"></i>';
    return '<div class="bc-wrap"><div class="bc f"><div class="logo" aria-hidden="true">BG</div><b>BARRY GLICK</b><span class="at">ATTORNEY AT LAW</span><q>YOU DID IT? I DON\'T CARE.</q><div class="ph">555-GLICK</div>' +
      '<small>Marlow Strip Mall, Suite 4B (behind the vape place) &middot; payment plans &middot; se habla fridge &middot; notary (expired)</small></div>' +
      '<div class="bc b"><b>FREQUENT FELON CARD</b><div class="holes">' + holes + '</div><span>10th conviction: FREE PLEA*</span><small>*a plea is not a promise. a promise is not a plea. ask about our other plea.</small>' + (calls >= 10 ? '<em>FULL. THE NEXT ONE IS ON BARRY.</em>' : '') + '</div></div>';
  };

  /* the printer's noise: the dot-matrix chatter, the feed, the card flicked onto steel (when the room has sound) */
  P.sound = function (k) {
    try {
      var Y = TR.syn, ac = Y && Y.ctx && Y.ctx(); if (!ac || ac.state !== 'running' || !Y.room) return;
      var o = Y.room(280), t = ac.currentTime + 0.03;
      if (k === 'card') { Y.noise(o, t, 0.06, 'bandpass', 2600, 1800, 1, 0.14, 0.002); return; }
      var n = k === 'feed' ? 28 : 16;
      for (var i = 0; i < n; i++) Y.noise(o, t + i * 0.05, 0.028, 'bandpass', 3000 + (i % 3) * 450, 2400, 2.2, 0.05, 0.001);
      Y.noise(o, t + n * 0.05, 0.45, 'highpass', 1900, 900, 0.7, 0.07, 0.05);
    } catch (e) {}
  };
  /* ---------------- the printer: one sheet at a time over everything, buttons under it */
  var host = null, cur = null;
  P.show = function (html, o) {
    o = o || {};
    if (!host) { host = document.createElement('div'); host.className = 'ppr'; host.setAttribute('role', 'dialog'); document.body.appendChild(host); }
    host.className = 'ppr on' + (o.cls ? ' ' + o.cls : '');
    host.innerHTML = '<div class="ppr-in">' + html + '</div><div class="ppr-bt">' + (o.buttons || [{ label: 'CLOSE' }]).map(function (b, i) { return '<button type="button" data-i="' + i + '" class="' + (b.cls || '') + '">' + esc(b.label) + '</button>'; }).join('') + '</div>';
    host.scrollTop = 0;
    try { if (TR.mug) TR.mug.hydrate(host, o.record); } catch (e) { if (window.console) console.warn('[paper] mugshot', e); }
    P.wireNicky(host);
    var bs = o.buttons || [{ label: 'CLOSE' }];
    host.querySelectorAll('.ppr-bt button').forEach(function (b) { b.onclick = function () { var x = bs[+b.getAttribute('data-i')]; if (x.keep) { if (x.onClick) x.onClick(); return; } P.hide(); if (x.onClick) x.onClick(); }; });
    var first = host.querySelector('.ppr-bt button.go') || host.querySelector('.ppr-bt button');
    setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) {} }, 900);
    if (TR.press.sound) TR.press.sound(o.sound || 'print');
    cur = o;
    return host;
  };
  P.hide = function () { if (host) { host.className = 'ppr'; host.innerHTML = ''; } cur = null; };
  P.open = function () { return !!(host && /\bon\b/.test(host.className)); };
  P.print = function () { if (host) { document.body.classList.add('printing'); setTimeout(function () { try { window.print(); } catch (e) {} document.body.classList.remove('printing'); }, 60); } };
  /* Ctrl+P with a sheet open prints the sheet, not the room behind it */
  window.addEventListener('beforeprint', function () { if (P.open()) document.body.classList.add('printing'); });
  window.addEventListener('afterprint', function () { document.body.classList.remove('printing'); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && P.open() && cur && cur.esc !== false) { var bs = cur.buttons || []; var last = bs[bs.length - 1]; P.hide(); if (last && last.onEsc) last.onEsc(); e.stopPropagation(); } }, true);
})();
