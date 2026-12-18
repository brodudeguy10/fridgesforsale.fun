/* ============================================================================
   christmas in the interrogation room: the precinct did the bare minimum.
   a strand of lights taped along the top of the wall with one bulb on its way
   out, tinsel along the one-way mirror, paper snowflakes taped to the glass, a
   HAPPY HOLIDAYS banner, a wreath on the door (gone when the door's open), a
   santa hat on the camera in the corner. everybody in the room gets a santa
   hat, the detectives included. shoot the lamp out and the lights still glow.
   ============================================================================ */
(function () {
  'use strict';
  var X = window.XMAS, G = window.__G3, room = window.TR && TR.room;
  if (!X || !X.on || !G || !room) return;
  var MIR = room.mirror, DOOR = room.door, CAM = room.cam;
  var t0 = performance.now();
  function tm() { return (performance.now() - t0) / 1000; }
  var STRAND = [[36, 13], [150, 10], [262, 12], [372, 9], [440, 12], [548, 10]];
  var FLAKES = [[62, 92, 9, 0.2], [118, 128, 7, 1.1], [176, 86, 8, 2.3], [204, 140, 6, 0.7]];

  /* a paper snowflake, folded and cut, taped to the glass */
  var paper = {};
  function flake(g, x, y, r, a) {
    var key = Math.round(r * 4); var c = paper[key];
    if (!c) {
      c = document.createElement('canvas'); c.width = c.height = Math.ceil(r * 4 + 4); var q = c.getContext('2d'), m = c.width / 2;
      q.translate(m, m); q.fillStyle = '#f2f0e8';
      for (var i = 0; i < 6; i++) { q.save(); q.rotate(i * Math.PI / 3); q.beginPath(); q.moveTo(-r * 0.16, 0); q.lineTo(-r * 0.12, -r * 1.8); q.lineTo(0, -r * 2); q.lineTo(r * 0.12, -r * 1.8); q.lineTo(r * 0.16, 0); q.fill();
        q.beginPath(); q.moveTo(0, -r * 0.9); q.lineTo(-r * 0.55, -r * 1.35); q.lineTo(-r * 0.45, -r * 1.48); q.lineTo(0, -r * 1.15); q.lineTo(r * 0.45, -r * 1.48); q.lineTo(r * 0.55, -r * 1.35); q.closePath(); q.fill(); q.restore(); }
      q.beginPath(); q.arc(0, 0, r * 0.5, 0, Math.PI * 2); q.fill();
      q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(0, 0, r * 0.22, 0, Math.PI * 2); q.fill();
      paper[key] = c;
    }
    g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha = 0.92; g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 2; g.shadowOffsetY = 1; g.drawImage(c, -c.width / 2, -c.height / 2);
    g.shadowColor = 'transparent'; g.fillStyle = 'rgba(230,225,190,.55)'; g.fillRect(-r * 0.35, -r * 2.15, r * 0.7, r * 0.32); g.restore();
  }

  var back = room.drawBack;
  room.drawBack = function (ctx) {
    var r = back.apply(this, arguments);
    try {
      var t = tm();
      ctx.save();
      X.lights(ctx, STRAND, t, { gap: 14, sag: 6, r: 2, seed: 9, wire: 0.7, mode: 'twinkle' });
      /* one bulb near the door that's going */
      X.lights(ctx, [[488, 11], [500, 11]], t, { gap: 6, sag: 0, r: 2, seed: 2, wire: 0.7, mode: 'broken', colors: ['#64d2ff'] });
      X.banner(ctx, MIR.x0 + 18, 24, (MIR.x1 - MIR.x0) - 36, 'HAPPY HOLIDAYS', t, { h: 13, sag: 5, a: '#1f4fa3', b: '#b3141c' });
      X.garland(ctx, MIR.x0 - 2, MIR.y0 - 3, MIR.x1 + 2, MIR.y0 - 3, 9, t, '#c9cfd6');
      for (var i = 0; i < FLAKES.length; i++) { var f = FLAKES[i]; flake(ctx, f[0], f[1], f[2], f[3]); }
      if (!(DOOR.open > 0.05)) X.wreath(ctx, DOOR.cx, 196, 13, t);
      /* a santa hat on the camera */
      if (CAM) { ctx.save(); ctx.translate(CAM.x + 9, CAM.y + 3); ctx.rotate(-0.25); X.santaHat(ctx, 5.5, t); ctx.restore(); }
      ctx.restore();
    } catch (e) {}
    return r;
  };

  var light = room.drawLight;
  room.drawLight = function (ctx) {
    var r = light.apply(this, arguments);
    try {
      var t = tm(); ctx.save(); ctx.globalCompositeOperation = 'lighter';
      X.lights(ctx, STRAND, t, { gap: 14, sag: 6, r: 2, seed: 9, glowOnly: 1, dim: 0.8 });
      X.lights(ctx, [[488, 11], [500, 11]], t, { gap: 6, sag: 0, r: 2, seed: 2, mode: 'broken', colors: ['#64d2ff'], glowOnly: 1, dim: 0.8 });
      ctx.restore();
    } catch (e) {}
    return r;
  };

  X.dressGuys(G);
})();
