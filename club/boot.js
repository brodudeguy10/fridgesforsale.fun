/* ============================================================
   CLUB FREEZE: the button on the fridge page.
   adds "club freeze" under the rage room button. nothing loads
   until somebody presses it; then the club opens full screen in
   its own frame, the fridge page underneath stops (its physics,
   its canvas, the music), and LEAVE in the booth puts everything
   back. the club keeps its own things in this browser: the records
   you dropped in, what it learned about each one.
============================================================ */
(function () {
  'use strict';
  var here = (document.currentScript && document.currentScript.src) || location.href;
  var CLUB = new URL('index.html?v=1.0.0', here).href;
  var wrap = null, musicWasOn = false, prevActive = false;

  function button() {
    var eco = document.getElementById('economyBox');
    if (!eco || document.getElementById('cfOpenBtn')) return;
    if (!document.getElementById('cf-btncss')) {
      var st = document.createElement('style'); st.id = 'cf-btncss';
      st.textContent =
        '#cfOpenBtn{position:relative;overflow:hidden;background:linear-gradient(180deg,#0e1b2a,#05080e)!important;color:#e9f7ff!important;border:1px solid #8ae6ff!important;cursor:pointer;font-family:Impact,"Arial Narrow",sans-serif;font-weight:normal;padding:5px 4px 7px;line-height:1.15;letter-spacing:3px;text-shadow:0 0 10px rgba(138,230,255,.55)}' +
        '#cfOpenBtn small{display:block;font-family:monospace;font-size:9px;color:#8ae6ff;letter-spacing:.2px;margin-top:2px;text-shadow:none;white-space:nowrap}' +
        '#cfOpenBtn:before{content:"";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(233,247,255,.28),transparent);animation:cfShine 3.8s ease-in-out infinite}' +
        '#cfOpenBtn:after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:repeating-linear-gradient(90deg,#4fd1ff 0 10px,#ff5c8a 10px 20px);opacity:.85}' +
        '#cfOpenBtn:hover{filter:brightness(1.25);border-color:#e9f7ff!important}' +
        '#cfOpenBtn.open{animation:cfPulse 1.1s ease-in-out infinite}' +
        '@keyframes cfShine{0%,55%{left:-60%}100%{left:130%}}' +
        '@keyframes cfPulse{50%{box-shadow:0 0 16px rgba(138,230,255,.75)}}' +
        '#cf-wrap{position:fixed;inset:0;z-index:100072;background:#04060b}#cf-wrap iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}';
      document.head.appendChild(st);
    }
    var b = document.createElement('button'); b.id = 'cfOpenBtn'; b.type = 'button';
    b.onclick = open; label(b);
    place(b, eco);
    setInterval(function () { label(b); }, 60000);
  }
  /* after midnight the doors are open */
  function label(b) {
    var h = new Date().getHours(), late = h < 4;
    b.innerHTML = 'CLUB FREEZE<small>' + (late ? 'DOORS ARE OPEN · GET IN' : 'DOORS AT 12 · DRESS COLD') + '</small>';
    b.classList.toggle('open', late);
  }
  /* under the rage room button, or wherever the last game button is */
  function place(b, eco) {
    var after = document.getElementById('rrOpenBtn') || document.getElementById('trOpenBtn') || document.getElementById('csOpenBtn') || document.getElementById('fpOpenBtn') || document.getElementById('fxOpenBtn');
    if (after && after.parentNode === eco) { if (after.nextSibling !== b) eco.insertBefore(b, after.nextSibling); }
    else if (b.parentNode !== eco) eco.appendChild(b);
  }
  /* same deal as the other full-screen rooms: the fridge page stops while nobody can see it (shared counter) */
  function holdPage(on) {
    var W = window; W.__pageHold = Math.max(0, (W.__pageHold || 0) + (on ? 1 : -1));
    try {
      if (typeof Matter === 'undefined' || typeof render === 'undefined' || typeof matterRunner === 'undefined') return;
      if (on && W.__pageHold === 1) { Matter.Render.stop(render); Matter.Runner.stop(matterRunner); }
      if (!on && W.__pageHold === 0) { Matter.Runner.run(matterRunner, engine); Matter.Render.run(render); }
    } catch (e) {}
  }
  function open() {
    if (wrap) return;
    wrap = document.createElement('div'); wrap.id = 'cf-wrap';
    var f = document.createElement('iframe'); f.src = CLUB; f.allow = 'autoplay; fullscreen; midi'; f.title = 'club freeze';
    wrap.appendChild(f); document.body.appendChild(wrap);
    document.documentElement.classList.add('overlay-open');
    try { prevActive = gameActive; gameActive = true; } catch (e) {}
    holdPage(true);
    try { if (typeof audio !== 'undefined' && audio && !audio.paused) { audio.pause(); musicWasOn = true; } } catch (e) {}
    setTimeout(function () { try { f.focus(); } catch (e) {} }, 300);
  }
  function close() {
    if (!wrap) return;
    wrap.remove(); wrap = null;
    holdPage(false);
    document.documentElement.classList.remove('overlay-open');
    try { if (!prevActive) gameActive = false; } catch (e) {}
    try { if (musicWasOn && typeof audio !== 'undefined' && audio) audio.play().catch(function () {}); } catch (e) {}
    musicWasOn = false;
  }
  window.addEventListener('message', function (e) { if (e.data && e.data.club === 'exit' && wrap && e.source === wrap.querySelector('iframe').contentWindow) close(); });
  window.CLUBFREEZE = { open: open, close: close };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(button, 90); }); else setTimeout(button, 90);
  /* the other buttons arrive late; stay under them */
  setTimeout(function () { var b = document.getElementById('cfOpenBtn'), eco = document.getElementById('economyBox'); if (b && eco) place(b, eco); }, 1900);
})();
