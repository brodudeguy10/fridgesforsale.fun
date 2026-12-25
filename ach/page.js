/* ============================================================
   THE FRIDGE DOOR: the main page's own magnets.
   wired from the outside (wrapping, listening) so the page's code stays exactly as it was.
   loaded last on index.html, after everything it listens to exists.
   ============================================================ */
(function () {
'use strict';
const A = window.ACH; if (!A) return;
const safe = f => { try { return f(); } catch (e) { return undefined; } };

/* ---------- roulette: NOT REN (one bullet, first pull), ALL SIX, ONE CHAMBER SHORT */
const pull = window.playRoulette;
if (typeof pull === 'function') {
  window.playRoulette = function () {
    const before = safe(() => ({ dead: isDead, bullets: parseInt(document.getElementById('bulletCount').value, 10) || 1, first: cylinder.length === 0 || currentChamber >= 6 || currentChamber === 0 })) || {};
    const r = pull.apply(this, arguments);
    safe(() => {
      if (!before.dead && isDead) {
        if (before.bullets === 6) A.hit('all_six');
        if (before.bullets === 1 && before.first) A.hit('not_ren');
      }
      if (survivalStreak >= 5) A.hit('one_chamber_short');
    });
    return r;
  };
}

/* ---------- the cannon: tag what it fires, then watch for it landing on the guy */
const fire = window.fireFridgeCannon;
if (typeof fire === 'function') {
  window.fireFridgeCannon = function () {
    const n = safe(() => spawnedFridges.length) || 0;
    const r = fire.apply(this, arguments);
    safe(() => { if (spawnedFridges.length > n) { const b = spawnedFridges[spawnedFridges.length - 1]; b.plugin = b.plugin || {}; b.plugin.cannon = true; } });
    return r;
  };
  safe(() => Matter.Events.on(engine, 'collisionStart', ev => {
    for (const pr of ev.pairs) {
      const a = pr.bodyA, b = pr.bodyB;
      const shot = x => x && ((x.plugin && x.plugin.cannon) || (x.parent && x.parent.plugin && x.parent.plugin.cannon));
      const guy = x => x && ((x.plugin && x.plugin.guy) || (x.parent && x.parent.plugin && x.parent.plugin.guy));
      if ((shot(a) && guy(b)) || (shot(b) && guy(a))) { A.hit('signature_required'); return; }
    }
  }));
}

/* ---------- the guy: CLOSED CASKET once he's dead and his face or head is past saving */
(function watchGuy(tries) {
  const G = window.__G3;
  if (!G || !G.on || !G.dmg) { if (tries < 40) setTimeout(() => watchGuy(tries + 1), 750); return; }
  const check = g => safe(() => {
    if (!g || g.alive || !g.dm) return;
    let face = 0; for (const R of Object.values(g.dm.regions)) if (R.def && (R.def.iss === 'head' || R.def.iss === 'face')) face = Math.max(face, R.ais || 0);
    if (face >= 5 || G.dmg.iss(g) >= 75) A.hit('closed_casket');
  });
  ['death', 'wound', 'hurt', 'fracture', 'sever', 'obliterate', 'crack'].forEach(n => G.on(n, g => check(g)));
})(0);

/* ---------- the cockroach */
const roach = document.getElementById('cockroachVid');
if (roach) roach.addEventListener('play', () => A.hit('just_a_bug'));

/* ---------- the music player: every song, start to finish */
const au = document.getElementById('audio');
if (au) au.addEventListener('ended', () => safe(() => au.dataset.skipped ? 0 : A.collect('songs', songs[current], songs.length, 'full_album')));

/* ---------- FRDX: FULL SET, AFTER HOURS, BAGHOLDER (wrapping the market's public api, the engine stays as it is) */
(function watchMarket(tries) {
  const M = window.MKT;
  if (!M || !M.place || !M.onSpawn) { if (tries < 40) setTimeout(() => watchMarket(tries + 1), 750); return; }
  const SYMS = ['FRDG', 'RUST', 'MINI', 'CHST', 'SXS', 'RTRO', 'WINE', 'SMRT', 'FRST', 'NEON', 'GOLD', 'VOID', 'VNDR'];
  const spawn = M.onSpawn;
  M.onSpawn = function (sym) { const r = spawn.apply(this, arguments); if (SYMS.indexOf(sym) >= 0) A.collect('variants', sym, SYMS.length, 'full_set'); return r; };
  const place = M.place;
  M.place = function () { const r = place.apply(this, arguments); safe(() => { if (r && r.ok && M.session().name === 'AH') A.hit('after_hours'); }); return r; };
  setInterval(() => safe(() => { const ac = M.account(); (ac && ac.pos || []).forEach(p => { const cost = Math.abs(p.q * p.avg); if (cost > 0 && p.upl / cost <= -0.9) A.hit('bagholder'); }); }), 5000);
})(0);

/* ---------- RELAY: the page leaves for dead air, so the magnet waits for you to come back */
let typed = '';
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target; if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ''))) return;
  if (!/^[a-z]$/i.test(e.key || '')) return;
  typed = (typed + e.key.toLowerCase()).slice(-5);
  if (typed === 'relay') A.later('relay');
}, true);
})();
