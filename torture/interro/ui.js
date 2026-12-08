/* ============================================================
   INTERROGATION ROOM 2: what's on the glass in front of you.
   a line at the bottom to type in (Enter says it; Enter on
   nothing says nothing), their words coming up over it a few
   letters at a time as they say them, the transcript, the case
   file, a photograph held up close when you click one on the
   table, the card at the end, and the small print: what you type
   goes to a free AI model whose provider keeps logs, so don't
   type anything personal.
   stage 4a: the little menus that open beside whatever your hands
   can reach, the photo close-up with what you can do to it, a
   chip for what's in your fist, the key ring and the pen on the
   cuffs, a sheet of paper (the file, a note from under the table),
   and the bullpen's buttons.
============================================================ */
(function () {
  'use strict';
  var U = TR.iui = {};
  var root = document.getElementById('ir-ui');
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  U.esc = esc;
  root.innerHTML =
    '<div id="ir-top"><div class="l"><b>INTERVIEW ROOM 2</b><span class="cs"></span></div><div class="r">' +
      '<button type="button" data-a="file" title="the case file (F)">FILE</button><button type="button" data-a="trans" title="what\'s been said (T)">TRANSCRIPT</button><button type="button" data-a="exit" title="leave the torture room. you stay in custody: it picks up here next time">EXIT</button></div></div>' +
    '<div id="ir-lines" aria-live="polite"></div>' +
    '<form id="ir-say" autocomplete="off"><input id="ir-in" type="text" maxlength="400" placeholder="say something. or don\'t." aria-label="what you say" enterkeyhint="send"><button type="submit" class="go">SAY</button><button type="button" class="sil" data-a="silent" title="say nothing">…</button></form>' +
    '<div id="ir-small"></div>' +
    '<div id="ir-trans" class="pan" role="dialog" aria-label="transcript"><div class="ph"><b>TRANSCRIPT</b><button type="button" data-a="close">CLOSE</button></div><div class="pb"></div></div>' +
    '<div id="ir-file" class="pan" role="dialog" aria-label="case file"><div class="ph"><b>CASE FILE</b><button type="button" data-a="close">CLOSE</button></div><div class="pb"></div></div>' +
    '<div id="ir-photo" role="dialog" aria-label="photograph"><div class="pol"><img alt=""><p></p></div><small>click anywhere to put it down</small></div>' +
    '<div id="ir-card" role="dialog"></div>' +
    '<div id="ir-run"><button type="button">RUN</button><small>the door is open. nobody is looking at you.</small></div>' +
    '<div id="ir-toast"></div>' +
    '<div id="ir-menu" role="menu"></div>' +
    '<button type="button" id="ir-chip" aria-label="what\'s in your hands"></button>' +
    '<div id="ir-sheet" role="dialog"><div class="sh-in"></div><button type="button" class="sh-bt">PUT IT BACK</button></div>' +
    '<div id="ir-mg" role="dialog"><div class="mg-in"></div><button type="button" class="mg-x">STOP</button></div>' +
    '<div id="ir-bp"><div class="bp-q"></div><div class="bp-row"><button type="button" class="bp-walk">HOLD TO WALK</button><button type="button" class="bp-run">RUN</button></div><small>head down. walk like you work here. (hold the arrow keys or space; shift runs)</small></div>' +
    '<div id="ir-white"></div>';
  var Q = function (s) { return root.querySelector(s); };
  var linesEl = Q('#ir-lines'), form = Q('#ir-say'), input = Q('#ir-in'), small = Q('#ir-small');
  U.input = input;

  /* ---------------- the small print */
  U.smallPrint = function (live) {
    small.innerHTML = live ? 'the detectives are played live by an AI (nvidia nemotron, free tier, through openrouter). what you type is sent to it and the provider keeps logs. <b>don\'t type anything personal.</b>'
      : 'no AI hooked up yet: these detectives run on a script. (the AI version goes live once the worker address is in ai-config.js.) don\'t type anything personal anyway.';
  };

  /* ---------------- their lines: a name over the words, the words coming up as they say them */
  var cur = null;
  U.line = function (o) {
    /* o: { tag, text, dur, kind: 'det'|'you'|'note', col, off } */
    var row = el('div', 'ln ' + (o.kind || 'det') + (o.off ? ' off' : ''));
    if (o.kind === 'note') row.innerHTML = '<i>' + esc(o.text) + '</i>';
    else row.innerHTML = '<b' + (o.col ? ' style="color:' + o.col + '"' : '') + '>' + esc(o.tag) + (o.off ? ' <em>' + ({ dark: 'IN THE DARK', flip: 'TAPE\'S OUT', end: 'NO TAPE', broken: 'NO TAPE', dead: 'NOT RECORDING' }[o.why] || 'OFF TAPE') + '</em>' : '') + '</b><span></span>';
    linesEl.appendChild(row);
    while (linesEl.children.length > 3) linesEl.removeChild(linesEl.firstChild);
    if (o.kind === 'note') setTimeout(function () { row.classList.add('gone'); setTimeout(function () { if (row.parentNode) row.remove(); }, 600); }, 4200);
    var kids = linesEl.children; for (var i = 0; i < kids.length - 1; i++) kids[i].classList.add('old');
    if (o.kind === 'note') return { done: true, el: row };
    var sp = row.querySelector('span'), text = String(o.text), t0 = performance.now(), dur = Math.max(0.25, o.dur || text.length * 0.045) * 1000;
    var L = { el: row, done: false, cut: false };
    if (o.kind === 'you') { sp.textContent = '"' + text + '"'; L.done = true; return L; }
    function step() {
      if (L.cut) return;
      var k = Math.min(1, (performance.now() - t0) / dur), n = Math.round(text.length * k);
      sp.textContent = text.slice(0, n);
      if (k < 1) requestAnimationFrame(step); else L.done = true;
    }
    step();
    L.cutAt = function (n) { L.cut = true; sp.textContent = text.slice(0, n) + '-'; L.done = true; };
    L.shown = function () { return sp.textContent.length; };
    cur = L;
    return L;
  };
  U.clearLines = function () { linesEl.innerHTML = ''; };
  U.thinking = function (on) { var t = linesEl.querySelector('.think'); if (on && !t) { t = el('div', 'ln think', '<span>· · ·</span>'); linesEl.appendChild(t); } else if (!on && t) t.remove(); };

  /* ---------------- the line you type */
  var onSay = null, busy = false;
  U.onSay = function (fn) { onSay = fn; };
  U.busy = function (b, why) { busy = !!b; form.classList.toggle('busy', busy); input.placeholder = busy ? (why || 'they\'re talking...') : 'say something. or don\'t.'; Q('.go').disabled = busy; Q('.sil').disabled = busy; };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) { form.classList.remove('nope'); void form.offsetWidth; form.classList.add('nope'); return; }
    var v = input.value.replace(/\s+/g, ' ').trim(); input.value = '';
    if (onSay) onSay(v);
  });
  Q('.sil').addEventListener('click', function () { if (!busy && onSay) onSay(''); });
  U.focus = function () { if (window.matchMedia && matchMedia('(pointer: coarse)').matches) return; try { input.focus({ preventScroll: true }); } catch (e) {} };
  U.lock = function (on) { input.disabled = !!on; form.classList.toggle('gone', !!on); };

  /* ---------------- the header */
  U.header = function (S) { Q('#ir-top .cs').textContent = ' · CASE ' + S.case.id + ' · ARREST #' + S.case.n + (S.resumed ? ' · STILL IN CUSTODY' : ''); };

  /* ---------------- panels */
  var openPan = null;
  function show(id) { hideAll(); var p = Q(id); p.classList.add('on'); openPan = p; }
  function hideAll() { root.querySelectorAll('.pan.on').forEach(function (p) { p.classList.remove('on'); }); openPan = null; }
  U.anyOpen = function () { return !!openPan || Q('#ir-photo').classList.contains('on') || menuEl.classList.contains('on') || sheetEl.classList.contains('on') || mgEl.classList.contains('on'); };
  U.closeAll = function () { hideAll(); Q('#ir-photo').classList.remove('on'); U.closeMenu(); sheetEl.classList.remove('on'); };
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-a]'); if (!b) return;
    var a = b.getAttribute('data-a');
    if (a === 'close') hideAll();
    if (a === 'trans') { if (openPan && openPan.id === 'ir-trans') hideAll(); else { U.renderTranscript(); show('#ir-trans'); } }
    if (a === 'file') { if (openPan && openPan.id === 'ir-file') hideAll(); else { U.renderFile(); show('#ir-file'); } }
    if (a === 'exit' && U.onExit) U.onExit();
  });
  var S = null; U.bind = function (s) { S = s; };
  function mmss(ms) { var s = Math.max(0, Math.round(ms / 1000)), m = Math.floor(s / 60); s %= 60; return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  U.renderTranscript = function () {
    if (!S) return;
    var b = Q('#ir-trans .pb'), h = [];
    h.push('<div class="th">INTERVIEW TRANSCRIPT · CASE ' + esc(S.case.id) + ' · PRECINCT 9<br>PRESENT: ' + Object.keys(S.keys).map(function (k) { return esc(TR.dets.name(S.keys[k])); }).join(', ') + ', THE SUSPECT</div>');
    if (!S.log.length) h.push('<p class="nt">nothing on the tape yet.</p>');
    var WHY = { dark: ' (IN THE DARK)', flip: ' (TAPE BEING FLIPPED)', end: ' (NO TAPE LEFT)', broken: ' (NO TAPE)', off: ' (OFF TAPE)', dead: ' (NEVER RECORDED)' };
    S.log.forEach(function (l) {
      var t = '<span class="tm">' + mmss(l.t) + '</span>';
      if (l.kind === 'note') h.push('<p class="nt' + (l.mark ? ' mk' : '') + (l.secret ? ' sc' : '') + (l.lost ? ' lost' : '') + '">' + t + '[' + esc(l.mark ? String(l.text).toUpperCase() : l.text) + (l.secret ? ', nobody saw' : '') + ']</p>');
      else h.push('<p class="' + (l.kind === 'you' ? 'yo' : 'de') + (l.off ? ' off' : '') + (l.lost ? ' lost' : '') + '">' + t + '<b>' + esc(l.tag) + (l.off ? WHY[l.why] || ' (OFF TAPE)' : l.lost ? (l.lostWhy === 'over' ? ' (RECORDED OVER)' : ' (LOST WITH THE TAPE)') : '') + ':</b> ' + esc(l.text) + '</p>');
    });
    b.innerHTML = h.join('');
    b.scrollTop = b.scrollHeight;
  };
  U.renderFile = function () {
    if (!S) return;
    var e = S.case, b = Q('#ir-file .pb'), h = [];
    h.push('<div class="th">CASE ' + esc(e.id) + ' · ARREST #' + e.n + ' · ' + esc(new Date(e.date).toLocaleString()) + '</div>');
    h.push('<h4>CHARGES</h4><ul>' + (S.charges.length ? S.charges : e.charges).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul>');
    var vs = e.victims || [];
    h.push('<h4>VICTIMS</h4><ul>' + (vs.length ? vs.map(function (v) { return '<li>' + esc(v.name) + ': ' + (v.dusty ? 'dead before you started' : v.dead ? 'dead' + (v.cause ? ', ' + esc(v.cause) : '') : v.hurt ? 'alive, hurt' : 'alive') + (v.tools && v.tools.length ? ' <i>(' + esc(v.tools.slice(0, 4).join(', ')) + ')</i>' : '') + '</li>'; }).join('') : '<li>none found</li>') + '</ul>');
    if ((e.copsKilled || []).length || (e.copsHurt || []).length) h.push('<h4>THE RAID TEAM</h4><ul>' + (e.copsKilled || []).map(function (c) { return '<li class="k">' + esc(c.name) + ', killed</li>'; }).join('') + (e.copsHurt || []).map(function (c) { return '<li>' + esc(c.name) + ', hurt</li>'; }).join('') + '</ul>');
    var shown = S.photos.filter(function (p) { return p.shown; });
    h.push('<h4>PHOTOGRAPHS</h4>' + (shown.length ? '<div class="thumbs">' + shown.map(function (p) { return '<button type="button" class="tb" data-ph="' + esc(p.id) + '"><img src="' + p.url + '" alt=""><span>' + esc(p.short) + '</span></button>'; }).join('') + '</div>' : '') + (S.photos.length > shown.length ? '<p class="nt">' + (S.photos.length - shown.length) + ' more, face down in the folder.</p>' : !S.photos.length ? '<p class="nt">none.</p>' : ''));
    h.push('<h4>WHAT YOU\'VE CLAIMED</h4>' + (S.claims.length ? '<ul>' + S.claims.map(function (c) { return '<li>"' + esc(c) + '"</li>'; }).join('') + '</ul>' : '<p class="nt">nothing yet.</p>'));
    var inj = e.injuries || [];
    h.push('<h4>WHAT THEY DID TO YOU</h4><ul>' + (inj.length ? inj.slice(0, 8).map(function (i) { return '<li>' + esc(i.what) + ', ' + esc(i.where) + (i.by ? ' <i>(' + esc(i.by) + ')</i>' : '') + '</li>'; }).join('') : '<li>not a scratch</li>') + '</ul>');
    /* stage 4b: the polygraph's chart, and whatever Dr. Halloway left on the table */
    var extra = [];
    if (TR.poly && TR.poly.fileHTML) { var pg = TR.poly.fileHTML(); if (pg) extra.push(pg); }
    if (S.malinger) extra.push('<p class="pn">PSYCHIATRIC NOTE (DR. I. HALLOWAY): <b>"malingering."</b> underlined twice.</p>');
    if (S.psych && S.psych.verdict === 'flip' && S.psych.took) extra.push('<p class="pn">PSYCHIATRIC NOTE (DR. I. HALLOWAY): "the suspect is fine. I am taking the detective." signed, and underlined.</p>');
    if (extra.length) h.push('<h4>TONIGHT\'S PAPERWORK</h4>' + extra.join(''));
    h.push('<h4>RAP SHEET</h4><p>' + esc(S.rapText) + '</p>');
    b.innerHTML = h.join('');
    b.querySelectorAll('[data-ph]').forEach(function (t) { t.onclick = function () { var ph = S.photos.find(function (p) { return p.id === t.getAttribute('data-ph'); }); if (ph) U.photo(ph); }; });
  };
  /* ---------------- a photograph, held up close */
  var phEl = Q('#ir-photo');
  phEl.insertAdjacentHTML('beforeend', '<div class="acts"></div>');
  var phActs = phEl.querySelector('.acts');
  U.photo = function (ph, items, ob) {
    phEl.querySelector('img').src = ph.url; phEl.querySelector('p').textContent = ph.caption || ph.short || '';
    phEl.classList.toggle('torn', !!(ob && ob.torn)); phEl.classList.toggle('soak', !!(ob && ob.soak));
    phActs.innerHTML = ''; phEl.querySelector('small').textContent = items && items.length ? 'it\'s within reach. or click anywhere to put it down' : 'click anywhere to put it down';
    (items || []).forEach(function (it) { var b = el('button', it.cls || '', esc(it.label)); b.type = 'button'; b.onclick = function (e) { e.stopPropagation(); phEl.classList.remove('on'); it.act(); }; phActs.appendChild(b); });
    phEl.classList.add('on'); if (U.onPhoto) U.onPhoto(ph);
  };
  phEl.addEventListener('click', function () { phEl.classList.remove('on'); });

  /* ---------------- the card at the end */
  var card = Q('#ir-card');
  U.card = function (o) {
    card.className = 'on ' + (o.kind || '');
    card.innerHTML = '<div class="box"><div class="stamp">' + esc(o.stamp) + '</div><h2>' + esc(o.title) + '</h2>' + (o.quote ? '<p class="q">"' + esc(o.quote) + '"<span>' + esc(o.by || '') + '</span></p>' : '') + (o.body || '') + '<div class="bt"><button type="button">' + esc(o.button || 'BACK TO THE ROOM') + '</button></div></div>';
    var bt = card.querySelector('button'); bt.onclick = function () { bt.disabled = true; if (o.onDone) o.onDone(); };
    setTimeout(function () { try { bt.focus({ preventScroll: true }); } catch (e) {} }, 400);
  };
  U.hideCard = function () { card.className = ''; };
  /* ---------------- the way out, when there is one */
  var runEl = Q('#ir-run');
  U.run = function (on, fn) { runEl.classList.toggle('on', !!on); if (on) { var b = runEl.querySelector('button'); b.onclick = fn; setTimeout(function () { try { b.focus({ preventScroll: true }); } catch (e) {} }, 100); } };
  /* ---------------- a word in the corner */
  var toastEl = Q('#ir-toast'), toastT = 0;
  U.toast = function (t, ms) { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('on'); }, ms || Math.max(2400, String(t).length * 55)); };
  /* ---------------- a menu beside what you clicked: what you could do with it */
  var menuEl = Q('#ir-menu');
  U.menu = function (o) {
    var h = '<div class="mh">' + esc(o.title || '') + '</div>' + (o.sub ? '<div class="ms">' + esc(o.sub) + '</div>' : '');
    menuEl.innerHTML = h;
    (o.items || []).forEach(function (it) {
      var b = el('button', (it.cls || '') + (it.disabled ? ' dis' : ''), esc(it.label) + (it.hint ? '<i>' + esc(it.hint) + '</i>' : '')); b.type = 'button'; b.setAttribute('role', 'menuitem');
      b.onclick = function (e) { e.stopPropagation(); if (it.disabled) return; U.closeMenu(); it.act(); };
      menuEl.appendChild(b);
    });
    if (!(o.items || []).length) menuEl.insertAdjacentHTML('beforeend', '<div class="ms">nothing to do with it.</div>');
    menuEl.classList.add('on');
    var w = menuEl.offsetWidth, hh = menuEl.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    var x = clampN((o.x || vw / 2) + 12, 6, vw - w - 6), y = clampN((o.y || vh / 2) - hh / 2, 40, vh - hh - 96);
    menuEl.style.left = x + 'px'; menuEl.style.top = y + 'px';
    setTimeout(function () { var f = menuEl.querySelector('button:not(.dis)'); if (f && !(window.matchMedia && matchMedia('(pointer: coarse)').matches)) try { f.focus({ preventScroll: true }); } catch (e) {} }, 30);
  };
  U.closeMenu = function () { menuEl.classList.remove('on'); menuEl.innerHTML = ''; };
  function clampN(x, a, b) { return x < a ? a : x > b ? b : x; }
  document.addEventListener('pointerdown', function (e) { if (menuEl.classList.contains('on') && !menuEl.contains(e.target)) U.closeMenu(); }, true);
  /* ---------------- the chip: what's in your fist. it pulses when there's a moment to use it */
  var chipEl = Q('#ir-chip');
  U.chip = function (text, hot) { chipEl.textContent = text || ''; chipEl.classList.toggle('on', !!text); chipEl.classList.toggle('hot', !!(text && hot)); };
  chipEl.onclick = function () { if (TR.reach && TR.table) { var a = TR.table.handsAt(), sp = TR.cam.toScreen(a.x, a.y); TR.reach.hands(sp.x, sp.y - 30); } };
  /* ---------------- a sheet of paper over everything: the file, a note from under the table */
  var sheetEl = Q('#ir-sheet');
  U.sheet = function (html, o) { o = o || {}; sheetEl.className = 'on ' + (o.cls || ''); sheetEl.querySelector('.sh-in').innerHTML = html; sheetEl.querySelector('.sh-bt').textContent = o.button || 'PUT IT BACK'; if (TR.press && TR.press.sound) TR.press.sound('card'); };
  sheetEl.querySelector('.sh-bt').onclick = function () { sheetEl.classList.remove('on'); };
  /* ---------------- the cuffs: the key ring, the pen */
  var mgEl = Q('#ir-mg'), mgClose = null;
  U.minigame = function (html, o) { o = o || {}; mgEl.querySelector('.mg-in').innerHTML = html; mgEl.classList.add('on'); mgClose = o.onClose || null; return mgEl.querySelector('.mg-in'); };
  U.closeMinigame = function () { if (!mgEl.classList.contains('on')) return; mgEl.classList.remove('on'); mgEl.querySelector('.mg-in').innerHTML = ''; var f = mgClose; mgClose = null; if (f) f(); };
  mgEl.querySelector('.mg-x').onclick = function () { U.closeMinigame(); };
  /* ---------------- the bullpen: hold to walk, or run */
  var bpEl = Q('#ir-bp'), bpO = null, walkKeys = 0;
  U.bullpen = function (on, o) { bpO = on ? o : null; bpEl.classList.toggle('on', !!on); U.bullpenChoice(null); if (!on) walkKeys = 0; };
  U.bullpenChoice = function (labels) {
    var q = bpEl.querySelector('.bp-q'); q.innerHTML = '';
    if (!labels) { q.classList.remove('on'); return; }
    var keys = ['nod', 'say', 'ignore'];
    labels.forEach(function (l, i) { var b = el('button', '', esc(l)); b.type = 'button'; b.onclick = function () { if (bpO && bpO.onChoice) bpO.onChoice(keys[i]); }; q.appendChild(b); });
    q.classList.add('on');
  };
  var bw = bpEl.querySelector('.bp-walk');
  ['pointerdown'].forEach(function (ev) { bw.addEventListener(ev, function (e) { e.preventDefault(); if (bpO) bpO.onWalk(true); bw.classList.add('dn'); }); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { bw.addEventListener(ev, function () { if (bpO && !walkKeys) bpO.onWalk(false); bw.classList.remove('dn'); }); });
  bpEl.querySelector('.bp-run').onclick = function () { if (bpO) bpO.onRun(); };
  window.addEventListener('keydown', function (e) { if (!bpO) return; if (/^(ArrowRight|ArrowUp|d|w| )$/i.test(e.key)) { walkKeys = 1; bpO.onWalk(true); e.preventDefault(); } if (e.key === 'Shift' || e.key === 'r' || e.key === 'R') bpO.onRun(); if (e.key === '1') bpO.onChoice('nod'); if (e.key === '2') bpO.onChoice('say'); if (e.key === '3') bpO.onChoice('ignore'); });
  window.addEventListener('keyup', function (e) { if (!bpO) return; if (/^(ArrowRight|ArrowUp|d|w| )$/i.test(e.key)) { walkKeys = 0; bpO.onWalk(false); } });
  /* ---------------- white: coming in from the flash, and going out */
  var white = Q('#ir-white');
  U.white = function (on, ms) { white.style.transitionDuration = (ms || 900) + 'ms'; white.classList.toggle('on', !!on); };
  U.white(true, 1);
  /* the room's own keys: T for the transcript, F for the file, Esc to put things down */
  window.addEventListener('keydown', function (e) {
    var typing = document.activeElement === input && input.value.length > 0;
    if (e.key === 'Escape') { if (mgEl.classList.contains('on')) { U.closeMinigame(); e.preventDefault(); return; } if (U.anyOpen()) { U.closeAll(); e.preventDefault(); } return; }
    if (bpO) return;
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.activeElement === input && input.value.length === 0 && (e.key === 't' || e.key === 'f')) return;
    if (e.key === 't' || e.key === 'T') { root.querySelector('[data-a=trans]').click(); }
    if (e.key === 'f' || e.key === 'F') { root.querySelector('[data-a=file]').click(); }
  });
})();
