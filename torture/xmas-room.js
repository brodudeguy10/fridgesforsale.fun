/* ============================================================================
   christmas in the torture room.
   somebody decorated. lights strung between the ceiling hooks, a banner, a
   wreath on the steel door, a sad little tree in the corner with presents under
   it, stockings with the names of whoever's in here, mistletoe swinging from a
   hook. everyone hanging in here gets a santa hat.
   it all sits in the room's gloom like everything else, but the bulbs glow on
   their own: shoot the lamp out and the christmas lights are what's left.
   when the cops kick the door in, the wreath goes with it.
   ============================================================================ */
(function () {
  'use strict';
  var X = window.XMAS, G = window.__G3, room = window.TR && TR.room;
  if (!X || !X.on || !G || !room) return;
  var W = window.TR_ROOM.W, BACK = window.TR_ROOM.H - window.TR_ROOM.seam, DOOR = room.door;
  var t0 = performance.now(), wreathGone = null;
  function tm() { return (performance.now() - t0) / 1000; }
  var STRAND = [[0, 9], [W * 0.2, 5], [W * 0.36, 5], [W * 0.64, 5], [W * 0.8, 5], [W, 9]];
  function names() {
    var out = [];
    try { for (var i = 0; i < G.guys.length && out.length < 3; i++) { var n = G.guys[i].name; if (!n) continue; n = String(n).toUpperCase().replace(/^SUBJECT\s*/, 'SUBJ ').split(' ').slice(0, 2).join(' '); if (out.indexOf(n) < 0) out.push(n); } } catch (e) {}
    while (out.length < 3) out.push(['NAUGHTY', 'SANTA', 'YOU'][out.length]);
    return out;
  }
  function doorGone() { var r = TR.raid; return !!(r && r.door && (r.door.open > 0.04 || r.door.burst || r.hole)); }

  /* on the walls, before the fixtures and the guy */
  var fixtures = room.drawFixtures;
  room.drawFixtures = function (ctx, hot) {
    var t = tm();
    try {
      ctx.save();
      X.lights(ctx, STRAND, t, { gap: 13, sag: 11, r: 2, seed: 2, wire: 0.8 });
      X.banner(ctx, W * 0.31, 46, W * 0.38, 'MERRY CHRISTMAS', t, { h: 15, sag: 7 });
      /* stockings off a bit of tinsel, left of the banner */
      X.garland(ctx, 52, 50, 150, 50, 6, t, '#c9a227');
      var nm = names();
      X.stocking(ctx, 74, 54, 22, '#b3141c', nm[0]); X.stocking(ctx, 101, 56, 22, '#1e7b34', nm[1]); X.stocking(ctx, 128, 54, 22, '#b3141c', nm[2]);
      /* the tree in the corner, a few presents */
      X.tree(ctx, 30, BACK + 2, 74, t, { seed: 5 });
      X.present(ctx, 6, BACK - 12, 16, 13, '#1e7b34', '#e8e8e8'); X.present(ctx, 38, BACK - 9, 13, 10, '#b3141c', '#ffd60a'); X.present(ctx, 52, BACK - 14, 12, 15, '#2b4fa8', '#ffd60a');
      /* the wreath on the door, until the door gets kicked in. then it's on the floor */
      if (!doorGone()) X.wreath(ctx, (DOOR.x0 + DOOR.x1) / 2, DOOR.top + 36, 14, t);
      else { if (!wreathGone) wreathGone = { x: (DOOR.x0 + DOOR.x1) / 2 - 22, a: 1.2 }; ctx.save(); ctx.translate(wreathGone.x, BACK + 6); ctx.scale(1, 0.45); X.wreath(ctx, 0, 0, 14, null); ctx.restore(); }
      /* mistletoe off the third hook, swinging a little */
      ctx.save(); ctx.translate(W * 0.64, 6); ctx.rotate(Math.sin(t * 1.1) * 0.08); X.mistletoe(ctx, 0, 30, 14); ctx.restore();
      ctx.restore();
    } catch (e) {}
    return fixtures.apply(this, arguments);
  };

  /* after the light pass: the bulbs light themselves */
  var light = room.drawLight;
  room.drawLight = function (ctx) {
    var r = light.apply(this, arguments);
    try {
      var t = tm();
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      X.lights(ctx, STRAND, t, { gap: 13, sag: 11, r: 2, seed: 2, glowOnly: 1, dim: 0.9 });
      X.tree(ctx, 30, BACK + 2, 74, t, { seed: 5, glowOnly: 1, dim: 0.9 });
      ctx.restore();
    } catch (e) {}
    return r;
  };

  X.dressGuys(G);
})();
