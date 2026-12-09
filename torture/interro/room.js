/* ============================================================
   INTERROGATION ROOM 2: the room.
   cinder block painted twice, the bottom half a darker green
   the city bought by the drum, the top half the colour of old
   teeth. a one-way mirror in a steel frame on the left with the
   observation room dark behind it, a steel door on the right
   with a slit of wired glass, a clock that runs, a camera in the
   corner with its red light on, the rights on a placard, a vent,
   a drop ceiling with one tile gone brown. a caged tube light on
   two chains over the table, real enough to swing when somebody
   hits the table hard. same concrete-grey world as the torture
   room, same grain, same light, a different building.
   stage 4a: the building fights back too. the power goes (a
   storm, the wiring City Hall never fixed, coffee in the wrong
   place) and the red emergency light over the door is all there
   is until the generator catches. the intercom by the door is the
   captain. the strobe under it is the fire alarm. and when you're
   on the floor there's more floor: the part under your chair.
============================================================ */
(function () {
  'use strict';
  var G = window.__G3, M = Matter, R = window.TR_ROOM, RES = window.TR_RES;
  var W = R.W, H = R.H, SIDE = R.side, TOP = R.top, FRONT = R.front, BACK = H - R.seam;
  var VX0 = -SIDE, VY0 = -TOP, VW = W + SIDE * 2, VH = H + TOP + FRONT;
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var room = TR.room = { VX0: VX0, VY0: VY0, VW: VW, VH: VH, BACK: BACK };

  var SX = (W / 2 + SIDE) / (W / 2), SY = (H + FRONT + TOP) / BACK, CY = -TOP / (1 - SY);
  function toFront(x, y) { return { x: W / 2 + (x - W / 2) * SX, y: CY + (y - CY) * SY }; }
  room.toFront = toFront;

  /* ---------------- where things are */
  var MIR = room.mirror = { x0: 30, x1: 224, y0: 60, y1: 168 };
  var DOOR = room.door = { x0: 448, x1: 534, top: 54, open: 0, target: 0, swing: 0, hold: 0 };
  DOOR.cx = (DOOR.x0 + DOOR.x1) / 2;
  var CLOCK = room.clock = { x: 372, y: 38, r: 12 };
  var CAM = room.cam = { x: 14, y: 8, on: true };
  var PLAC = { x0: 296, x1: 354, y0: 92, y1: 142 };
  var SIGN = { x0: 465, x1: 517, y0: 34, y1: 46 };
  var EMER = room.emer = { x: 491, y: 22 };
  var ICOM = room.icom = { x: 408, y: 72 };
  var FIRE = room.fire = { x: 408, y: 112 };
  /* below the bottom of the frame: the floor under your chair, for when you end up on it */
  var EXT = room.EXT = 190;
  room.power = true;

  /* ---------------- value noise and a seeded random, for the paint and the block */
  var seed = 2209;
  function srand() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  var NS = 64, grid = new Float32Array(NS * NS); for (var gi = 0; gi < grid.length; gi++) grid[gi] = srand();
  function vnoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, a = (xi % NS + NS) % NS, b = (yi % NS + NS) % NS, a1 = (a + 1) % NS, b1 = (b + 1) % NS;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var top = grid[b * NS + a] * (1 - u) + grid[b * NS + a1] * u, bot = grid[b1 * NS + a] * (1 - u) + grid[b1 * NS + a1] * u;
    return top * (1 - v) + bot * v;
  }
  function fbm(x, y) { return vnoise(x, y) * 0.5 + vnoise(x * 2.1, y * 2.1) * 0.27 + vnoise(x * 4.3, y * 4.3) * 0.15 + vnoise(x * 8.7, y * 8.7) * 0.08; }
  function quad(x, pts, fill) { x.beginPath(); x.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) x.lineTo(pts[i], pts[i + 1]); x.closePath(); x.fillStyle = fill; x.fill(); }
  function grain(x, c, k) { x.setTransform(1, 0, 0, 1, 0, 0); var img = x.getImageData(0, 0, c.width, c.height), d = img.data; for (var i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; var n = (srand() - 0.5) * k; d[i] = clamp(d[i] + n, 0, 255); d[i + 1] = clamp(d[i + 1] + n, 0, 255); d[i + 2] = clamp(d[i + 2] + n * 0.9, 0, 255); } x.putImageData(img, 0, 0); }

  /* ---------------- the room, baked */
  room.cv = document.createElement('canvas');
  room.cv.width = Math.ceil(VW * RES); room.cv.height = Math.ceil(VH * RES);
  var DADO = 168;              /* where the dark paint stops and the light starts */
  function bake() {
    var c = room.cv, x = c.getContext('2d');
    x.setTransform(RES, 0, 0, RES, SIDE * RES, TOP * RES);
    var fl = toFront(0, BACK), fr = toFront(W, BACK), cl = toFront(0, 0), cr = toFront(W, 0), i, k;
    quad(x, [0, 0, W, 0, W, DADO, 0, DADO], '#827f6c');                                       /* upper wall */
    quad(x, [0, DADO, W, DADO, W, BACK, 0, BACK], '#4c5a4c');                                 /* the dado */
    quad(x, [0, BACK, W, BACK, fr.x, H + FRONT, fl.x, H + FRONT], '#5e5d58');                 /* floor */
    quad(x, [cl.x, VY0, cr.x, VY0, W, 0, 0, 0], '#7d7b72');                                   /* ceiling */
    quad(x, [cl.x, VY0, 0, 0, 0, BACK, fl.x, H + FRONT], '#7f7c6a');                          /* left wall */
    quad(x, [cr.x, VY0, W, 0, W, BACK, fr.x, H + FRONT], '#7b7866');                          /* right wall */
    /* the block: 16 by 8 inch courses in running bond, the mortar sunk a little, the light on the lower lip */
    x.save(); x.beginPath(); x.rect(0, 0, W, BACK); x.clip();
    var bw = 44, bh = 22;
    for (var row = 0, by = BACK; by > -bh; row++, by -= bh) {
      var off = row % 2 ? bw / 2 : 0;
      for (var bx = -off; bx < W; bx += bw) {
        /* each block a shade of its own, the paint thicker in some than others */
        var sh = (srand() - 0.5) * 0.07;
        x.fillStyle = sh > 0 ? 'rgba(255,255,240,' + sh.toFixed(3) + ')' : 'rgba(0,0,0,' + (-sh).toFixed(3) + ')'; x.fillRect(bx + 1, by - bh + 1, bw - 2, bh - 2);
        /* the block's own pits under the paint */
        for (k = 0; k < 7; k++) { x.fillStyle = 'rgba(0,0,0,' + (0.05 + srand() * 0.08).toFixed(3) + ')'; x.fillRect(bx + 2 + srand() * (bw - 4), by - bh + 2 + srand() * (bh - 4), 0.6 + srand() * 1.1, 0.6 + srand() * 0.8); }
      }
      x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(0, by - 0.9, W, 1.3);
      x.fillStyle = 'rgba(255,255,240,0.07)'; x.fillRect(0, by + 0.4, W, 0.7);
      for (bx = -off; bx < W; bx += bw) { x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(bx - 0.6, by - bh, 1.2, bh); x.fillStyle = 'rgba(255,255,240,0.05)'; x.fillRect(bx + 0.6, by - bh, 0.6, bh); }
    }
    /* the paint's own surface: a slow cloud of thicker and thinner, roller marks running up and down */
    for (var py = 0; py < BACK; py += 2) for (var px = 0; px < W; px += 2) {
      var n = fbm(px / 46, py / 46), d = (n - 0.5) * 26; if (Math.abs(d) < 2.4) continue;
      x.fillStyle = d > 0 ? 'rgba(255,255,240,' + (d / 330).toFixed(3) + ')' : 'rgba(0,0,0,' + (-d / 260).toFixed(3) + ')'; x.fillRect(px, py, 2, 2);
    }
    for (i = 0; i < 40; i++) { var rx = srand() * W; x.fillStyle = 'rgba(255,255,240,0.025)'; x.fillRect(rx, 0, 10 + srand() * 14, BACK); }
    /* the stripe between the two paints, and the drips where somebody went too heavy with the dark */
    x.fillStyle = '#3b4a3c'; x.fillRect(0, DADO - 1.2, W, 2.6); x.fillStyle = 'rgba(255,255,240,0.08)'; x.fillRect(0, DADO + 1.4, W, 0.6);
    for (i = 0; i < 18; i++) { var dx = srand() * W, dl = 2 + srand() * 7; x.fillStyle = 'rgba(59,74,60,0.9)'; x.beginPath(); x.moveTo(dx - 0.7, DADO); x.lineTo(dx - 0.3, DADO - dl); x.arc(dx, DADO - dl, 0.6, Math.PI, 0); x.lineTo(dx + 0.7, DADO); x.fill(); }
    /* chair-back scuffs along the dado, a dent somebody's head made, black heel marks along the bottom */
    for (i = 0; i < 26; i++) { x.strokeStyle = 'rgba(20,18,16,' + (0.12 + srand() * 0.2).toFixed(3) + ')'; x.lineWidth = 0.5 + srand() * 1.2; var sx2 = srand() * W, sy2 = DADO + 20 + srand() * 60; x.beginPath(); x.moveTo(sx2, sy2); x.lineTo(sx2 + 4 + srand() * 18, sy2 + (srand() - 0.5) * 3); x.stroke(); }
    for (i = 0; i < 34; i++) { x.fillStyle = 'rgba(12,12,12,' + (0.15 + srand() * 0.3).toFixed(3) + ')'; x.fillRect(srand() * W, BACK - 3 - srand() * 16, 2 + srand() * 9, 0.6 + srand() * 1.4); }
    var hx = 262, hy = 146, hg = x.createRadialGradient(hx, hy, 0, hx, hy, 7); hg.addColorStop(0, 'rgba(0,0,0,0.3)'); hg.addColorStop(0.6, 'rgba(0,0,0,0.12)'); hg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = hg; x.beginPath(); x.arc(hx, hy, 7, 0, Math.PI * 2); x.fill();
    x.strokeStyle = 'rgba(0,0,0,0.4)'; x.lineWidth = 0.4; for (i = 0; i < 6; i++) { var a = i * 1.05 + srand(); x.beginPath(); x.moveTo(hx, hy); x.lineTo(hx + Math.cos(a) * (4 + srand() * 6), hy + Math.sin(a) * (4 + srand() * 6)); x.stroke(); }
    /* water from the ceiling: one long stain down from the brown tile */
    var wg = x.createLinearGradient(0, 0, 0, 120); wg.addColorStop(0, 'rgba(80,60,30,0.24)'); wg.addColorStop(1, 'rgba(80,60,30,0)');
    x.fillStyle = wg; x.beginPath(); x.moveTo(238, 0); x.quadraticCurveTo(246, 60, 244, 118); x.quadraticCurveTo(252, 60, 262, 0); x.closePath(); x.fill();
    x.restore();

    /* the one-way mirror: a heavy steel frame, the glass dark (the room behind it is darker than this one) */
    x.fillStyle = '#232726'; x.fillRect(MIR.x0 - 5, MIR.y0 - 5, MIR.x1 - MIR.x0 + 10, MIR.y1 - MIR.y0 + 10);
    x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(MIR.x0 - 5, MIR.y0 - 5, MIR.x1 - MIR.x0 + 10, 0.8);
    x.fillStyle = 'rgba(0,0,0,0.5)'; x.fillRect(MIR.x0 - 5, MIR.y1 + 4.2, MIR.x1 - MIR.x0 + 10, 0.8);
    for (i = 0; i < 6; i++) { var sx3 = MIR.x0 - 2.5 + (i % 3) * ((MIR.x1 - MIR.x0 + 5) / 2), sy3 = i < 3 ? MIR.y0 - 2.5 : MIR.y1 + 2.5; x.fillStyle = '#3c403e'; x.beginPath(); x.arc(sx3, sy3, 1.1, 0, Math.PI * 2); x.fill(); }
    var mg = x.createLinearGradient(MIR.x0, MIR.y0, MIR.x1, MIR.y1); mg.addColorStop(0, '#20282a'); mg.addColorStop(0.45, '#121719'); mg.addColorStop(1, '#0b0e0f');
    x.fillStyle = mg; x.fillRect(MIR.x0, MIR.y0, MIR.x1 - MIR.x0, MIR.y1 - MIR.y0);
    /* the room, back in the glass, dim: the far wall's stripe, the table's edge */
    x.fillStyle = 'rgba(140,140,120,0.06)'; x.fillRect(MIR.x0, MIR.y0 + (MIR.y1 - MIR.y0) * 0.7, MIR.x1 - MIR.x0, 1.6);
    x.fillStyle = 'rgba(160,170,170,0.05)'; x.fillRect(MIR.x0, MIR.y1 - 14, MIR.x1 - MIR.x0, 14);
    /* prints and smears on the glass, where people have leaned on it */
    for (i = 0; i < 9; i++) { var fx0 = MIR.x0 + 8 + srand() * (MIR.x1 - MIR.x0 - 16), fy0 = MIR.y0 + 30 + srand() * 60; x.fillStyle = 'rgba(200,210,205,0.035)'; x.beginPath(); x.ellipse(fx0, fy0, 2.4 + srand() * 2, 3.2 + srand() * 2, srand(), 0, Math.PI * 2); x.fill(); }
    x.strokeStyle = 'rgba(200,215,215,0.05)'; x.lineWidth = 6; x.beginPath(); x.moveTo(MIR.x0 + 30, MIR.y1); x.lineTo(MIR.x0 + 92, MIR.y0); x.stroke(); x.lineWidth = 2.5; x.beginPath(); x.moveTo(MIR.x0 + 50, MIR.y1); x.lineTo(MIR.x0 + 112, MIR.y0); x.stroke();

    /* the door frame: steel, recessed, the paint chipped back to primer at the latch */
    x.fillStyle = '#1b1e1d'; x.fillRect(DOOR.x0 - 6, DOOR.top - 6, DOOR.x1 - DOOR.x0 + 12, BACK - DOOR.top + 6);
    x.fillStyle = '#2c302f'; x.fillRect(DOOR.x0 - 6, DOOR.top - 6, 3, BACK - DOOR.top + 6); x.fillRect(DOOR.x1 + 3, DOOR.top - 6, 3, BACK - DOOR.top + 6); x.fillRect(DOOR.x0 - 6, DOOR.top - 6, DOOR.x1 - DOOR.x0 + 12, 3);
    x.fillStyle = 'rgba(120,60,40,0.55)'; x.fillRect(DOOR.x1 + 3, DOOR.top + 118, 3, 14);
    /* the sign by the door, and the rights on a placard, read so many times the corners curl */
    x.fillStyle = '#1f2321'; x.fillRect(SIGN.x0, SIGN.y0, SIGN.x1 - SIGN.x0, SIGN.y1 - SIGN.y0);
    x.fillStyle = '#d9d4c4'; x.font = 'bold 6px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('INTERVIEW 2', (SIGN.x0 + SIGN.x1) / 2, (SIGN.y0 + SIGN.y1) / 2 + 0.3);
    x.fillStyle = '#d8d2bd'; x.fillRect(PLAC.x0, PLAC.y0, PLAC.x1 - PLAC.x0, PLAC.y1 - PLAC.y0);
    x.fillStyle = 'rgba(120,100,60,0.25)'; x.fillRect(PLAC.x0, PLAC.y0, PLAC.x1 - PLAC.x0, PLAC.y1 - PLAC.y0);
    x.fillStyle = '#26231d'; x.font = 'bold 3.3px Arial, sans-serif'; x.fillText('YOUR RIGHTS', (PLAC.x0 + PLAC.x1) / 2, PLAC.y0 + 5);
    x.font = '2.2px Arial, sans-serif'; x.textAlign = 'left';
    var rights = ['You have the right to remain silent.', 'Anything you say can and will be used', 'against you in a court of law.', 'You have the right to an attorney.', 'If you cannot afford an attorney,', 'one will be appointed for you.', 'Do you understand these rights', 'as they have been read to you?'];
    for (i = 0; i < rights.length; i++) x.fillText(rights[i], PLAC.x0 + 3, PLAC.y0 + 11 + i * 3.9);
    x.fillStyle = 'rgba(40,30,20,0.35)'; x.beginPath(); x.moveTo(PLAC.x1, PLAC.y1); x.lineTo(PLAC.x1 - 5, PLAC.y1); x.lineTo(PLAC.x1, PLAC.y1 - 5); x.fill();
    x.fillStyle = '#9a958a'; x.fillRect(PLAC.x0 + 1, PLAC.y0 + 1, 1.2, 1.2); x.fillRect(PLAC.x1 - 2.2, PLAC.y0 + 1, 1.2, 1.2);
    /* the clock's case and face (the hands are drawn live) */
    x.fillStyle = '#1a1b1b'; x.beginPath(); x.arc(CLOCK.x, CLOCK.y, CLOCK.r + 2, 0, Math.PI * 2); x.fill();
    x.fillStyle = '#e6e2d6'; x.beginPath(); x.arc(CLOCK.x, CLOCK.y, CLOCK.r, 0, Math.PI * 2); x.fill();
    x.strokeStyle = '#2a2a28'; x.lineWidth = 0.4; for (i = 0; i < 60; i++) { var ca = i / 60 * Math.PI * 2, l0 = i % 5 ? CLOCK.r - 1.2 : CLOCK.r - 2.6; x.lineWidth = i % 5 ? 0.25 : 0.6; x.beginPath(); x.moveTo(CLOCK.x + Math.sin(ca) * l0, CLOCK.y - Math.cos(ca) * l0); x.lineTo(CLOCK.x + Math.sin(ca) * (CLOCK.r - 0.4), CLOCK.y - Math.cos(ca) * (CLOCK.r - 0.4)); x.stroke(); }
    x.fillStyle = '#3a3936'; x.font = 'bold 1.9px Arial, sans-serif'; x.textAlign = 'center'; x.fillText('CITY OF MARLOW', CLOCK.x, CLOCK.y + 4.5);
    /* the camera in the corner: a box on an arm, looking down at the table */
    x.fillStyle = '#1d1e1e'; x.fillRect(CAM.x - 3, CAM.y - 6, 3, 7); x.save(); x.translate(CAM.x, CAM.y); x.rotate(0.45);
    x.fillStyle = '#2a2b2b'; x.fillRect(-2, -3, 15, 6.5); x.fillStyle = '#101111'; x.fillRect(12, -2.4, 3, 5.4); x.fillStyle = 'rgba(160,190,210,0.35)'; x.beginPath(); x.arc(14.6, 0.3, 1.5, 0, Math.PI * 2); x.fill(); x.restore();
    /* the vent up high, grey with dust, a streak of it on the wall under each slat */
    x.fillStyle = '#5b5a52'; x.fillRect(96, 10, 36, 14); x.fillStyle = '#26261f'; for (i = 0; i < 5; i++) x.fillRect(98, 12 + i * 2.4, 32, 1.2);
    x.fillStyle = 'rgba(40,36,28,0.12)'; x.fillRect(98, 24, 32, 10);
    /* the intercom: a beige box with a grille, PUSH TO TALK worn off the button years ago */
    x.fillStyle = '#b9b39c'; x.fillRect(ICOM.x - 8, ICOM.y - 9, 16, 18); x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(ICOM.x - 8, ICOM.y + 8, 16, 1);
    x.fillStyle = '#3a372e'; for (i = 0; i < 6; i++) x.fillRect(ICOM.x - 6, ICOM.y - 7 + i * 1.8, 12, 0.8);
    x.fillStyle = '#7a7466'; x.fillRect(ICOM.x - 3, ICOM.y + 4, 6, 2.6); x.fillStyle = '#2a2822'; x.font = 'bold 1.4px Arial'; x.textAlign = 'center'; x.fillText('PUSH', ICOM.x, ICOM.y + 5.8);
    /* the fire alarm: red box, FIRE in white, the clear strobe lens on top */
    x.fillStyle = '#a3241c'; x.fillRect(FIRE.x - 7, FIRE.y - 8, 14, 16); x.fillStyle = 'rgba(0,0,0,0.3)'; x.fillRect(FIRE.x - 7, FIRE.y + 7, 14, 1);
    x.fillStyle = '#f2e8e0'; x.font = 'bold 3.4px Arial'; x.fillText('FIRE', FIRE.x, FIRE.y + 5);
    x.fillStyle = '#d9dcd8'; x.fillRect(FIRE.x - 5, FIRE.y - 6.5, 10, 4.5);
    /* the emergency light over the door: a grey box, a red lens, a test button nobody has pressed */
    x.fillStyle = '#5d5d56'; x.fillRect(EMER.x - 9, EMER.y - 4, 18, 8); x.fillStyle = '#3a1210'; x.beginPath(); x.ellipse(EMER.x, EMER.y + 4, 5, 2.4, 0, 0, Math.PI); x.fill();
    x.fillStyle = '#2c2c28'; x.fillRect(EMER.x + 6, EMER.y - 2, 2, 2);
    /* the floor: vinyl tile, grey and an off-white that gave up, in a checker going away from you */
    x.save(); x.beginPath(); x.moveTo(0, BACK); x.lineTo(W, BACK); x.lineTo(fr.x, H + FRONT); x.lineTo(fl.x, H + FRONT); x.closePath(); x.clip();
    var rows = [BACK, BACK + 9, BACK + 20, BACK + 33, H + FRONT];
    for (var r = 0; r < rows.length - 1; r++) {
      var ya = rows[r], yb = rows[r + 1], ka = (ya - BACK) / (H + FRONT - BACK), kb = (yb - BACK) / (H + FRONT - BACK);
      for (var col = -2, cw = W / 14; col < 16; col++) {
        var xa = col * cw, xb = (col + 1) * cw;
        var p0 = { x: W / 2 + (xa - W / 2) * (1 + (SX - 1) * ka), y: ya }, p1 = { x: W / 2 + (xb - W / 2) * (1 + (SX - 1) * ka), y: ya }, p2 = { x: W / 2 + (xb - W / 2) * (1 + (SX - 1) * kb), y: yb }, p3 = { x: W / 2 + (xa - W / 2) * (1 + (SX - 1) * kb), y: yb };
        quad(x, [p0.x, p0.y, p1.x, p1.y, p2.x, p2.y, p3.x, p3.y], (col + r) % 2 ? '#6a685f' : '#52524c');
      }
    }
    for (py = BACK; py < H + FRONT; py += 1.5) for (px = fl.x; px < fr.x; px += 3) { n = fbm(px / 26, py / 9); d = (n - 0.5) * 24; if (Math.abs(d) < 2.5) continue; x.fillStyle = d > 0 ? 'rgba(255,255,240,' + (d / 320).toFixed(3) + ')' : 'rgba(0,0,0,' + (-d / 200).toFixed(3) + ')'; x.fillRect(px, py, 3, 1.5); }
    x.restore();
    /* the trash can in the corner, cups in it */
    x.fillStyle = '#2b2d2c'; x.beginPath(); x.moveTo(4, 262); x.lineTo(30, 262); x.lineTo(28, 300); x.lineTo(6, 300); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.05)'; x.fillRect(4, 262, 26, 1.4); x.fillStyle = '#e8e3d6'; x.fillRect(9, 257, 6, 6); x.fillStyle = '#d9d2c2'; x.save(); x.translate(21, 259); x.rotate(-0.5); x.fillRect(-3, -3, 6, 6); x.restore();
    /* corners */
    x.strokeStyle = 'rgba(0,0,0,0.45)'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, BACK); x.lineTo(0, BACK); x.closePath(); x.stroke();
    x.beginPath(); x.moveTo(0, 0); x.lineTo(cl.x, VY0); x.moveTo(W, 0); x.lineTo(cr.x, VY0); x.moveTo(0, BACK); x.lineTo(fl.x, H + FRONT); x.moveTo(W, BACK); x.lineTo(fr.x, H + FRONT); x.stroke();
    /* the side walls and the ceiling: the same block at a slant, and a drop ceiling's grid */
    [[cl.x, VY0, 0, 0, 0, BACK, fl.x, H + FRONT], [cr.x, VY0, W, 0, W, BACK, fr.x, H + FRONT]].forEach(function (pts, wi) {
      x.save(); x.beginPath(); x.moveTo(pts[0], pts[1]); for (var q = 2; q < 8; q += 2) x.lineTo(pts[q], pts[q + 1]); x.closePath(); x.clip();
      for (var yy = DADO; yy < BACK; yy += 22) { x.strokeStyle = 'rgba(0,0,0,0.14)'; x.lineWidth = 0.6; x.beginPath(); var a0 = wi ? W : 0, f0 = toFront(a0, yy); x.moveTo(a0, yy); x.lineTo(f0.x, f0.y); x.stroke(); }
      for (yy = 0; yy < DADO; yy += 22) { x.strokeStyle = 'rgba(0,0,0,0.1)'; x.lineWidth = 0.6; x.beginPath(); a0 = wi ? W : 0; f0 = toFront(a0, yy); x.moveTo(a0, yy); x.lineTo(f0.x, f0.y); x.stroke(); }
      var dl0 = toFront(wi ? W : 0, DADO); x.fillStyle = 'rgba(40,58,44,0.7)'; x.beginPath(); x.moveTo(wi ? W : 0, DADO); x.lineTo(dl0.x, dl0.y); x.lineTo(wi ? fr.x : fl.x, H + FRONT); x.lineTo(wi ? W : 0, BACK); x.closePath(); x.fill();
      x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(-40, -40, W + 80, H + 80);
      x.restore();
    });
    x.save(); x.beginPath(); x.moveTo(cl.x, VY0); x.lineTo(cr.x, VY0); x.lineTo(W, 0); x.lineTo(0, 0); x.closePath(); x.clip();
    x.strokeStyle = 'rgba(40,40,36,0.5)'; x.lineWidth = 0.7;
    for (var gx = 0; gx <= W; gx += W / 8) { var gt = toFront(gx, 0); x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx + (gt.x - gx) * 1.6, VY0 - 4); x.stroke(); }
    for (var gy = 0; gy > VY0; gy -= 7) { x.beginPath(); x.moveTo(-40, gy); x.lineTo(W + 40, gy); x.stroke(); }
    x.fillStyle = 'rgba(110,80,30,0.35)'; x.fillRect(W / 8 * 3 + 1, -7 + 0.5, W / 8 - 2, 6.5);
    x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(-40, VY0, W + 80, TOP);
    x.restore();
    grain(x, c, 13);
  }
  bake();

  /* ---------------- the fixture: a tube in a wire cage, on two chains */
  var lamp = room.lamp = { w: 104, h: 8, chainL: 22, state: 'ok', lvl: 1, flickT: 0, nextFlick: 11 + Math.random() * 18, body: null, cons: [] };
  lamp.body = M.Bodies.rectangle(W / 2, lamp.chainL + 4, lamp.w, lamp.h, { frictionAir: 0.02, density: 0.0028, label: 'lamp', collisionFilter: { category: 0x0001, mask: 0 } });
  [-1, 1].forEach(function (s) {
    var c = M.Constraint.create({ pointA: { x: W / 2 + s * 42, y: 0 }, bodyB: lamp.body, pointB: { x: s * 42, y: -lamp.h / 2 }, length: lamp.chainL, stiffness: 0.9, damping: 0.04, render: { visible: false } });
    lamp.cons.push(c);
  });
  M.World.add(engine.world, [lamp.body].concat(lamp.cons));
  room.lampPos = function () { var b = lamp.body; return { x: b.position.x, y: b.position.y + 3 }; };
  /* a hit on the table goes up through the floor and the chains: it swings, and the tube stutters */
  room.jolt = function (k) {
    var b = lamp.body; M.Body.setVelocity(b, { x: b.velocity.x + rnd(-1, 1) * 1.4 * k, y: b.velocity.y - 0.6 * k }); M.Body.setAngularVelocity(b, b.angularVelocity + rnd(-0.02, 0.02) * k);
    lamp.flickT = Math.max(lamp.flickT, 0.15 + 0.35 * k);
  };
  room.flicker = function (s) { lamp.flickT = Math.max(lamp.flickT, s || 0.6); };

  /* ---------------- the people behind the glass: dark until their light comes on (a knock, now and then) */
  var watch = room.watch = { k: 0, want: 0, who: [], t: 0 };
  room.watchers = function (on, who) { watch.want = on ? 1 : 0; if (who) watch.who = who; };
  /* the door */
  room.openDoor = function (hold) { DOOR.target = 1; DOOR.hold = hold || 0; if (TR.sfx) TR.sfx.play('latch', { x: DOOR.cx, gain: 0.5, rate: 0.9 }); };
  room.closeDoor = function () { if (DOOR.target === 0) return; DOOR.target = 0; DOOR.slamDue = true; };

  /* ---------------- dust in the light */
  var motes = []; for (var i = 0; i < 40; i++) motes.push({ x: rnd(W * 0.25, W * 0.75), y: rnd(20, H), vx: rnd(-0.05, 0.05), vy: rnd(-0.03, 0.04), s: rnd(0.3, 0.8), ph: rnd(0, 6) });
  var sparks = [];
  room.sparkAt = function (x, y, n) { for (var i = 0; i < (n || 8); i++) sparks.push({ x: x, y: y, vx: rnd(-2.2, 2.2), vy: rnd(-2.6, 0.6), life: rnd(8, 26) }); };

  room.tick = function (dt) {
    var h = Math.min(dt, 0.05);
    if (lamp.state === 'dead') { lamp.lvl = 0; }
    else if (lamp.state === 'ok') {
      lamp.nextFlick -= h * (room.storm ? 2.4 : 1);
      if (lamp.nextFlick <= 0) { lamp.flickT = rnd(0.2, 0.9); lamp.nextFlick = 12 + Math.random() * 26; }
      if (lamp.flickT > 0) { lamp.flickT -= h; lamp.lvl = Math.random() < 0.5 ? rnd(0.3, 0.75) : 1; if (Math.random() < 0.18 && TR.sfx) TR.sfx.tick(); if (lamp.flickT <= 0) lamp.lvl = 1; }
      else lamp.lvl += (1 - lamp.lvl) * Math.min(1, h * 8);
    }
    /* the door: swung open fast, shut with a bang */
    var d = DOOR, was = d.open;
    d.open += (d.target - d.open) * Math.min(1, h * (d.target > d.open ? 5 : 4));
    if (d.target === 0 && d.open < 0.02 && d.slamDue) { d.open = 0; d.slamDue = false; if (TR.sfx) TR.sfx.play('step_metal', { x: d.cx, gain: 0.5, rate: 0.6 }); if (TR.syn) { var Y = TR.syn, ac = Y.ctx(); if (ac) { var o = Y.room(d.cx); Y.noise(o, ac.currentTime, 0.18, 'lowpass', 600, 140, 0.8, 0.5, 0.002); Y.tone(o, ac.currentTime, 0.3, 'sine', 80, 50, 0.3, 0.002); } } if (TR.cam) TR.cam.kick(1.2); }
    if (d.hold > 0) { d.hold -= h; if (d.hold <= 0) room.closeDoor(); }
    watch.k += (watch.want - watch.k) * Math.min(1, h * (watch.want ? 6 : 1.4));
    for (var i = 0; i < motes.length; i++) { var m = motes[i]; m.ph += h; m.x += m.vx + Math.sin(m.ph * 0.7) * 0.02; m.y += m.vy + Math.cos(m.ph * 0.5) * 0.015; if (m.x < W * 0.15) m.x = W * 0.85; if (m.x > W * 0.85) m.x = W * 0.15; if (m.y < 10) m.y = H - 10; if (m.y > H) m.y = 12; }
    for (i = sparks.length - 1; i >= 0; i--) { var s = sparks[i]; s.vy += 0.22; s.x += s.vx; s.y += s.vy; if (s.y > H - 0.5) { s.y = H - 0.5; s.vy *= -0.35; } if (--s.life <= 0) sparks.splice(i, 1); }
    /* the strobe: a white flash every half second, as long as the alarm goes */
    if (strobe.on) { strobe.t -= h; if (strobe.t <= 0) { strobe.t = 0.62; room.flash(FIRE.x, FIRE.y - 4, 0.75, '235,240,255', 560); } }
    if (icom.t > 0) icom.t -= h;
    emer.k += ((room.power ? 0 : 1) - emer.k) * Math.min(1, h * (room.power ? 3 : 1.6));
  };
  /* ---------------- the power: out (the tube dies, the red light over the door comes on, the hall goes dark with it),
     and back (the generator catches, the tube stutters and holds) */
  var emer = { k: 0 }, strobe = { on: false, t: 0 }, icom = { t: 0 };
  room.powerCut = function () {
    if (!room.power) return;
    room.power = false; lamp.state = 'dead'; lamp.lvl = 0; room.cam.on = false;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var o = Y.room(W / 2), t = ac.currentTime + 0.01; Y.noise(o, t, 0.08, 'highpass', 3000, 2000, 0.7, 0.25, 0.001); Y.tone(o, t, 0.6, 'sawtooth', 120, 40, 0.06, 0.002); Y.noise(o, t + 0.05, 0.9, 'lowpass', 300, 60, 0.6, 0.1, 0.01); }
    room.sparkAt(lamp.body.position.x + rnd(-30, 30), lamp.body.position.y + 4, 10);
  };
  room.powerOn = function () {
    if (room.power) return;
    room.power = true; lamp.state = lamp.shot ? 'dead' : 'ok'; lamp.flickT = 1.4; lamp.lvl = lamp.shot ? 0 : 0.2;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var b = Y.bus('wall'), t = ac.currentTime + 0.02; Y.tone(b, t, 2.2, 'sawtooth', 38, 60, 0.18, 0.4); Y.noise(b, t, 2, 'lowpass', 180, 260, 0.5, 0.2, 0.5); for (var i = 0; i < 5; i++) Y.noise(Y.room(W / 2), t + 1.1 + i * rnd(0.05, 0.16), 0.03, 'highpass', 3000, 3000, 0.8, 0.12, 0.001); }
  };
  room.strobe = function (on) { strobe.on = !!on; strobe.t = 0; };
  room.strobing = function () { return strobe.on; };
  /* the captain's voice comes out of the box by the door: its little light is on while he talks */
  room.intercom = function (secs) { icom.t = Math.max(icom.t, secs || 2); };
  /* thunder, through a metre of concrete; the tube stutters with it */
  room.thunder = function (k) {
    k = k == null ? 1 : k;
    var Y = TR.syn, ac = Y && Y.ctx(); if (ac) { var b = Y.bus('wall'), t = ac.currentTime + rnd(0.2, 1.2); Y.noise(b, t, 3.2 * k, 'lowpass', 160, 50, 0.4, 0.5 * k, 0.25); Y.noise(b, t + 0.1, 1.4 * k, 'lowpass', 320, 90, 0.5, 0.22 * k, 0.03); }
    if (k > 0.6 && lamp.state === 'ok') lamp.flickT = Math.max(lamp.flickT, 0.4 * k);
  };
  /* ---------------- the floor under your chair: more of the same vinyl, going away from you, for when you're down on it.
     the tiles carry on from the bake's (same width at the seam) and widen the way the table does */
  room.drawFloorExt = function (ctx) {
    var y0 = H + FRONT, T0 = TR.table, rows = [y0], dy = 13;
    while (rows[rows.length - 1] < y0 + EXT) { rows.push(rows[rows.length - 1] + dy); dy *= 1.2; }
    var vOf = function (y) { return (y - 302.96) / 169.42; }, du = 42.56 / T0.hw(vOf(y0));
    ctx.save(); ctx.beginPath(); ctx.rect(VX0, y0 - 0.5, VW, EXT + 1); ctx.clip();
    ctx.fillStyle = '#4c4c46'; ctx.fillRect(VX0, y0 - 0.5, VW, EXT + 1);
    for (var r = 0; r < rows.length - 1; r++) {
      var ya = rows[r], yb = rows[r + 1], ha = T0.hw(vOf(ya)), hb = T0.hw(vOf(yb));
      for (var n = -12; n < 12; n++) {
        var xa0 = W / 2 + n * du * ha, xa1 = W / 2 + (n + 1) * du * ha, xb0 = W / 2 + n * du * hb, xb1 = W / 2 + (n + 1) * du * hb;
        if (Math.max(xa1, xb1) < VX0 || Math.min(xa0, xb0) > VX0 + VW) continue;
        quad(ctx, [xa0, ya, xa1, ya, xb1, yb, xb0, yb], (n + 7 + r + 4) % 2 ? '#6a685f' : '#52524c');
      }
      ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(VX0, ya, VW, 0.6);
    }
    /* what's down here: scuffs, a dried coffee ring, a lost button, a flattened Glick flyer */
    ctx.fillStyle = 'rgba(14,14,14,0.3)'; for (var i = 0; i < floorBits.length; i++) { var fb = floorBits[i]; ctx.fillRect(fb[0], y0 + fb[1] * EXT, fb[2], 0.8); }
    ctx.strokeStyle = 'rgba(70,46,24,0.35)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(W / 2 - 120, y0 + 60, 11, 4, 0.1, 0.4, 5.6); ctx.stroke();
    ctx.fillStyle = '#2a2a3a'; ctx.beginPath(); ctx.arc(W / 2 + 152, y0 + 96, 2, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(W / 2 + 151.4, y0 + 95.2, 0.6, 0.6); ctx.fillRect(W / 2 + 152.4, y0 + 96.2, 0.6, 0.6);
    ctx.save(); ctx.translate(W / 2 - 200, y0 + 120); ctx.rotate(-0.3); ctx.scale(1, 0.45); ctx.fillStyle = '#d9cfee'; ctx.fillRect(-16, -11, 32, 22); ctx.fillStyle = '#3d1f5c'; ctx.font = 'bold 6px Impact, Arial'; ctx.textAlign = 'center'; ctx.fillText('BARRY GLICK', 0, -2); ctx.fillStyle = '#b2161c'; ctx.font = 'italic 3.4px Georgia'; ctx.fillText('YOU DID IT? I DON\'T CARE.', 0, 4); ctx.fillStyle = 'rgba(90,70,40,0.35)'; ctx.beginPath(); ctx.ellipse(6, 2, 12, 8, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    var g = ctx.createLinearGradient(0, y0, 0, y0 + EXT); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = g; ctx.fillRect(VX0, y0, VW, EXT);
    ctx.restore();
  };
  var floorBits = []; for (var fbi = 0; fbi < 40; fbi++) floorBits.push([VX0 + srand() * VW, srand(), 3 + srand() * 14]);

  /* ---------------- drawing the back: the baked room, then what moves on the wall */
  room.drawBack = function (ctx) {
    ctx.drawImage(room.cv, VX0, VY0, VW, VH);
    mirror(ctx);
    door(ctx);
    clock(ctx);
    /* the camera's light: on while the tape runs */
    if (CAM.shot) camShot(ctx);
    else if (CAM.on) { var on = (Date.now() % 1600) < 1150; ctx.fillStyle = on ? 'rgba(255,40,30,0.95)' : 'rgba(110,20,16,0.8)'; ctx.beginPath(); ctx.arc(CAM.x + 3.4, CAM.y + 3.6, 0.9, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.fillStyle = 'rgba(40,14,12,0.9)'; ctx.beginPath(); ctx.arc(CAM.x + 3.4, CAM.y + 3.6, 0.9, 0, Math.PI * 2); ctx.fill(); }
    /* the emergency light's lens, lit when the power's gone */
    if (emer.k > 0.02) { ctx.fillStyle = 'rgba(255,' + Math.round(40 + 30 * emer.k) + ',30,' + (0.9 * emer.k).toFixed(3) + ')'; ctx.beginPath(); ctx.ellipse(EMER.x, EMER.y + 4, 5, 2.4, 0, 0, Math.PI); ctx.fill(); }
    /* the intercom's light while somebody talks through it; the strobe's lens */
    ctx.fillStyle = icom.t > 0 ? (Date.now() % 400 < 260 ? '#ffb02a' : '#7a4a10') : '#2a2416'; ctx.beginPath(); ctx.arc(ICOM.x + 5.5, ICOM.y - 7.8, 0.7, 0, Math.PI * 2); ctx.fill();
    if (strobe.on && strobe.t > 0.5) { ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.fillRect(FIRE.x - 5, FIRE.y - 6.5, 10, 4.5); }
  };
  /* stage 4c: the camera, shot off its arm: a scorch on the wall where it was, the box hanging by its cable, a spark
     now and then */
  function camShot(ctx) {
    var t = Date.now() / 1000;
    var g = ctx.createRadialGradient(CAM.x + 6, CAM.y + 1, 1, CAM.x + 6, CAM.y + 1, 15); g.addColorStop(0, 'rgba(8,8,8,0.95)'); g.addColorStop(0.6, 'rgba(20,18,16,0.75)'); g.addColorStop(1, 'rgba(20,18,16,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(CAM.x + 6, CAM.y + 1, 15, 0, Math.PI * 2); ctx.fill();
    var sw = Math.sin(t * 1.3) * 0.08;
    ctx.strokeStyle = '#111'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(CAM.x - 1, CAM.y - 2); ctx.quadraticCurveTo(CAM.x + 2, CAM.y + 9, CAM.x + 1 + sw * 30, CAM.y + 16); ctx.stroke();
    ctx.save(); ctx.translate(CAM.x + 1 + sw * 30, CAM.y + 16); ctx.rotate(1.35 + sw);
    ctx.fillStyle = '#2a2b2b'; ctx.fillRect(-2, -3, 13, 6); ctx.fillStyle = '#101111'; ctx.fillRect(10, -2.4, 3, 5); ctx.strokeStyle = 'rgba(200,220,230,0.5)'; ctx.lineWidth = 0.3; ctx.beginPath(); ctx.moveTo(11, -2); ctx.lineTo(13, 2); ctx.moveTo(13, -2); ctx.lineTo(11, 1); ctx.stroke();
    ctx.restore();
    if (Math.random() < 0.012) room.sparkAt(CAM.x + 1, CAM.y + 4, 3);
  }
  /* the people behind the glass, drawn (by the knock's light, or through the hole a round made) */
  function figures(ctx, who, k) {
    for (var i = 0; i < who.length; i++) {
      var w = who[i], wx = MIR.x0 + w.x * (MIR.x1 - MIR.x0);
      ctx.fillStyle = 'rgba(6,6,6,' + (0.75 * k).toFixed(3) + ')';
      if (w.kind === 'fridge') {
        ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(wx - 15, MIR.y0 + 22, 30, 100, 6); else ctx.rect(wx - 15, MIR.y0 + 22, 30, 100); ctx.fill();
        ctx.fillRect(wx - 22, MIR.y0 + 46, 44, 80);
        var cg = 0.6 + 0.4 * Math.sin(Date.now() / 300); ctx.fillStyle = 'rgba(255,' + Math.round(90 + 60 * cg) + ',30,' + (0.9 * k).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(wx + 9, MIR.y0 + 52, 1.3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(180,140,90,' + (0.25 * k * cg).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(wx + 9, MIR.y0 + 52, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(30,40,30,' + (0.5 * k).toFixed(3) + ')'; ctx.fillRect(wx - 9, MIR.y0 + 34, 18, 5);
      } else {
        var hy = MIR.y0 + (w.h || 28) + (w.duck ? 30 : 0);
        ctx.beginPath(); ctx.arc(wx, hy, 11, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(wx - 30, MIR.y1 + 2); ctx.quadraticCurveTo(wx - 28, hy + 18, wx - 8, hy + 14); ctx.lineTo(wx + 8, hy + 14); ctx.quadraticCurveTo(wx + 28, hy + 18, wx + 30, MIR.y1 + 2); ctx.closePath(); ctx.fill();
        if (w.glint) { ctx.fillStyle = 'rgba(220,220,200,' + (0.3 * k).toFixed(3) + ')'; ctx.fillRect(wx - 6, hy - 1, 4, 1.2); ctx.fillRect(wx + 2, hy - 1, 4, 1.2); }
        if (w.lit) { ctx.fillStyle = 'rgba(190,150,110,' + (0.35 * k).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(wx + 3, hy - 1, 6, 0, Math.PI * 2); ctx.fill(); }
      }
    }
  }
  /* the glass, after a round goes through it: a hole you can see the observation room through, cracks out to the frame */
  function broken(ctx) {
    var B = MIR.broken; if (!B) return;
    if (!B.poly) { var r0 = 2209 + Math.round(B.x * 7 + B.y * 13), rr = function () { r0 = (r0 * 1664525 + 1013904223) >>> 0; return r0 / 4294967296; }; B.poly = []; for (var i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2, d = (B.big ? 70 : 26) + rr() * (B.big ? 60 : 30); B.poly.push([B.x + Math.cos(a) * d * 1.2, B.y + Math.sin(a) * d * 0.9]); } B.cracks = []; for (i = 0; i < 14; i++) { var a2 = rr() * Math.PI * 2, L = 60 + rr() * 140, pts = [[B.x, B.y]], cx = B.x, cy = B.y; for (var j = 0; j < 5; j++) { cx += Math.cos(a2 + (rr() - 0.5) * 0.7) * L / 5; cy += Math.sin(a2 + (rr() - 0.5) * 0.7) * L / 5; pts.push([cx, cy]); } B.cracks.push(pts); } }
    ctx.save(); ctx.beginPath(); B.poly.forEach(function (p, i) { if (!i) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.closePath(); ctx.clip();
    var og = ctx.createRadialGradient(MIR.x0 + 60, MIR.y1 - 10, 4, MIR.x0 + 60, MIR.y1 - 10, 170); og.addColorStop(0, 'rgba(120,108,80,0.95)'); og.addColorStop(1, 'rgba(22,20,16,1)');
    ctx.fillStyle = og; ctx.fillRect(MIR.x0, MIR.y0, MIR.x1 - MIR.x0, MIR.y1 - MIR.y0);
    ctx.fillStyle = '#2a241a'; ctx.fillRect(MIR.x0, MIR.y1 - 24, MIR.x1 - MIR.x0, 24);
    figures(ctx, (B.who || []).map(function (w) { return Object.assign({ lit: true, duck: Date.now() - B.t > 1200 }, w); }), 1);
    ctx.restore();
    ctx.strokeStyle = 'rgba(225,235,238,0.55)'; ctx.lineWidth = 0.5;
    B.cracks.forEach(function (c) { ctx.beginPath(); c.forEach(function (p, i) { if (!i) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.stroke(); });
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 0.8; ctx.beginPath(); B.poly.forEach(function (p, i) { if (!i) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); }); ctx.closePath(); ctx.stroke();
  }
  function mirror(ctx) {
    var p = room.lampPos(), lv = lamp.state === 'ok' ? lamp.lvl : 0.2;
    ctx.save(); ctx.beginPath(); ctx.rect(MIR.x0, MIR.y0, MIR.x1 - MIR.x0, MIR.y1 - MIR.y0); ctx.clip();
    /* the observation room, when its own light is on: a desk lamp, people standing at the glass */
    if (watch.k > 0.01) {
      var k = watch.k;
      var og = ctx.createRadialGradient(MIR.x0 + 60, MIR.y1 - 10, 4, MIR.x0 + 60, MIR.y1 - 10, 160); og.addColorStop(0, 'rgba(120,110,80,' + (0.5 * k).toFixed(3) + ')'); og.addColorStop(1, 'rgba(30,30,24,' + (0.25 * k).toFixed(3) + ')');
      ctx.fillStyle = og; ctx.fillRect(MIR.x0, MIR.y0, MIR.x1 - MIR.x0, MIR.y1 - MIR.y0);
      figures(ctx, watch.who, k);
    }
    /* the tube's reflection, a long smear near the top of the glass, and the room's light on the glass */
    var rx = clamp(p.x, MIR.x0 - 60, MIR.x1 + 60);
    var rg = ctx.createLinearGradient(0, MIR.y0, 0, MIR.y0 + 24); rg.addColorStop(0, 'rgba(220,235,230,' + (0.16 * lv).toFixed(3) + ')'); rg.addColorStop(1, 'rgba(220,235,230,0)');
    ctx.fillStyle = rg; ctx.fillRect(rx - 120, MIR.y0, 160, 24);
    ctx.fillStyle = 'rgba(255,255,255,' + (0.05 * lv).toFixed(3) + ')'; ctx.fillRect(MIR.x0, MIR.y0 + 4, MIR.x1 - MIR.x0, 0.8);
    broken(ctx);
    ctx.restore();
  }
  function door(ctx) {
    var d = DOOR, w = d.x1 - d.x0, hgt = BACK - d.top, o = d.open;
    if (o > 0.01) {
      /* the hall: a strip of hard light, a far wall, a bulletin board, the floor going off to the left */
      var dark = !room.power, hg = ctx.createLinearGradient(d.x0, 0, d.x1, 0); hg.addColorStop(0, dark ? '#3a1612' : '#d8d6c8'); hg.addColorStop(1, dark ? '#200a08' : '#a8a698');
      ctx.fillStyle = hg; ctx.fillRect(d.x0, d.top, w, hgt);
      ctx.fillStyle = '#8f8c7d'; ctx.fillRect(d.x0, d.top + hgt * 0.62, w, hgt * 0.38);
      ctx.fillStyle = '#6c6a5f'; ctx.fillRect(d.x0, BACK - 18, w, 18);
      ctx.fillStyle = '#7b5b3a'; ctx.fillRect(d.x0 + 14, d.top + 46, 34, 24); ctx.fillStyle = '#e8e2cf'; for (var i = 0; i < 5; i++) ctx.fillRect(d.x0 + 16 + (i % 3) * 10, d.top + 48 + Math.floor(i / 3) * 11, 8, 9);
      ctx.fillStyle = 'rgba(255,255,240,0.6)'; ctx.fillRect(d.x0, d.top + 2, w, 2.4);
      if (room.hallFig) room.hallFig(ctx, d);
    }
    /* the door itself, swinging away into the hall: narrower as it goes, darker */
    var pw = w * (1 - o * 0.86);
    if (pw > 0.5) {
      var dg = ctx.createLinearGradient(d.x0, 0, d.x0 + pw, 0); dg.addColorStop(0, '#4a4f4c'); dg.addColorStop(0.5, '#535855'); dg.addColorStop(1, '#434745');
      ctx.fillStyle = dg; ctx.fillRect(d.x0, d.top, pw, hgt);
      if (o > 0.01) { ctx.fillStyle = 'rgba(0,0,0,' + (0.5 * o).toFixed(3) + ')'; ctx.fillRect(d.x0, d.top, pw, hgt); }
      ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 0.8; ctx.strokeRect(d.x0 + 0.4, d.top + 0.4, pw - 0.8, hgt - 0.8);
      var k = pw / w;
      /* the window: wired glass, the hall's light through it */
      var wx0 = d.x0 + (58 / 86) * w * k, ww = 12 * k;
      if (ww > 0.6) {
        ctx.fillStyle = o > 0.01 ? '#2b2e2b' : room.power ? '#c9c8b8' : '#2a100e'; ctx.fillRect(wx0, d.top + 22, ww, 76);
        ctx.strokeStyle = 'rgba(40,40,40,0.45)'; ctx.lineWidth = 0.3; ctx.beginPath(); for (var yy = d.top + 24; yy < d.top + 98; yy += 3.2) { ctx.moveTo(wx0, yy); ctx.lineTo(wx0 + ww, yy + 1.6); ctx.moveTo(wx0 + ww, yy); ctx.lineTo(wx0, yy + 1.6); } ctx.stroke();
        ctx.strokeStyle = '#1c1e1d'; ctx.lineWidth = 1; ctx.strokeRect(wx0, d.top + 22, ww, 76);
        if (room.windowFig && o < 0.02) room.windowFig(ctx, wx0, d.top + 22, ww, 76);
      }
      /* the handle, the kick plate, the closer at the top */
      ctx.fillStyle = '#1f2120'; ctx.fillRect(d.x0 + pw - 13 * k, d.top + 128, 10 * k, 3); ctx.fillRect(d.x0 + pw - 8 * k, d.top + 124, 3 * k, 11);
      ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(d.x0 + 2, BACK - 24, pw - 4, 22);
      ctx.fillStyle = '#262827'; ctx.fillRect(d.x0 + 4, d.top + 2, 22 * k, 4);
    }
  }
  function clock(ctx) {
    var now = room.clockShot ? new Date(room.clockShot) : new Date(), s = now.getSeconds(), m = now.getMinutes() + s / 60, h = (now.getHours() % 12) + m / 60, C = CLOCK;
    var hand = function (a, l, w, col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(C.x - Math.sin(a) * l * 0.18, C.y + Math.cos(a) * l * 0.18); ctx.lineTo(C.x + Math.sin(a) * l, C.y - Math.cos(a) * l); ctx.stroke(); };
    hand(h / 12 * Math.PI * 2, C.r * 0.52, 1.1, '#151515'); hand(m / 60 * Math.PI * 2, C.r * 0.8, 0.7, '#151515'); hand(s / 60 * Math.PI * 2, C.r * 0.86, 0.3, '#b3261e');
    ctx.fillStyle = '#151515'; ctx.beginPath(); ctx.arc(C.x, C.y, 0.8, 0, Math.PI * 2); ctx.fill();
    /* the glass over it */
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.ellipse(C.x - 4, C.y - 5, 6, 2.5, -0.5, 0, Math.PI * 2); ctx.fill();
    /* stage 4c: where the round went in. it stopped at that minute and it'll stay stopped */
    if (room.clockShot) { var hx = C.x + 3.5, hy = C.y - 2.5; ctx.fillStyle = '#0a0a0a'; ctx.beginPath(); ctx.arc(hx, hy, 1.4, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = 'rgba(240,240,235,0.6)'; ctx.lineWidth = 0.25; for (var i = 0; i < 7; i++) { var a = i * 0.9 + 0.3; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(a) * C.r * 0.9, hy + Math.sin(a) * C.r * 0.9); ctx.stroke(); } }
  }
  /* the fixture, its chains and its cage, over the table */
  room.drawFixture = function (ctx) {
    var b = lamp.body, p = b.position;
    ctx.strokeStyle = '#6a6c69'; ctx.lineWidth = 0.6; ctx.setLineDash([1.4, 0.8]);
    for (var k = 0; k < lamp.cons.length; k++) { var c = lamp.cons[k]; ctx.beginPath(); ctx.moveTo(c.pointA.x, c.pointA.y); ctx.lineTo(p.x + c.pointB.x, p.y + c.pointB.y); ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(b.angle);
    ctx.fillStyle = '#2a2c2b'; ctx.fillRect(-lamp.w / 2, -lamp.h / 2, lamp.w, lamp.h * 0.55);
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(-lamp.w / 2, -lamp.h / 2, lamp.w, 0.8);
    var lv = lamp.lvl; ctx.fillStyle = 'rgb(' + Math.round(120 + 130 * lv) + ',' + Math.round(130 + 125 * lv) + ',' + Math.round(122 + 120 * lv) + ')';
    /* stage 4c: shot out: two stubs of tube left in the clips, the rest on the table */
    if (lamp.shot) { ctx.fillStyle = '#6d726e'; ctx.fillRect(-lamp.w / 2 + 3, lamp.h * 0.12, 14, 2); ctx.fillRect(lamp.w / 2 - 20, lamp.h * 0.12, 17, 2); ctx.fillStyle = 'rgba(220,230,230,0.4)'; ctx.beginPath(); ctx.moveTo(-lamp.w / 2 + 17, lamp.h * 0.12); ctx.lineTo(-lamp.w / 2 + 21, lamp.h * 0.12 + 1); ctx.lineTo(-lamp.w / 2 + 17, lamp.h * 0.12 + 2); ctx.fill(); }
    else ctx.fillRect(-lamp.w / 2 + 3, lamp.h * 0.12, lamp.w - 6, 2);
    /* the cage: wire hoops over the tube */
    ctx.strokeStyle = 'rgba(60,62,60,0.95)'; ctx.lineWidth = 0.55;
    for (var i = -lamp.w / 2 + 4; i <= lamp.w / 2 - 4; i += 8) { ctx.beginPath(); ctx.moveTo(i, lamp.h * 0.05); ctx.quadraticCurveTo(i, lamp.h * 0.75, i + 1, lamp.h * 0.75); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-lamp.w / 2 + 3, lamp.h * 0.74); ctx.lineTo(lamp.w / 2 - 3, lamp.h * 0.74); ctx.stroke();
    ctx.restore();
  };
  /* the light pass: everything multiplied by the falloff from the tube (cached), the glow round it, dust in the
     cone, the hall's light through the door when it's open, flashes and sparks */
  room.flashes = [];
  room.flash = function (x, y, k, col, rad) { room.flashes.push({ x: x, y: y, k: k, t: 0, col: col || '255,200,140', rad: rad || 260 }); };
  var LM = document.createElement('canvas'), LMS = 0.5; LM.width = Math.ceil(VW * LMS); LM.height = Math.ceil((VH + EXT) * LMS);
  var lmx = LM.getContext('2d'), lmKey = '';
  function lightMap(p, lv, dk) {
    var ek = Math.round(emer.k * 12), key = Math.round(p.x * 2) + ',' + Math.round(p.y * 2) + ',' + Math.round(lv * 100) + ',' + Math.round(dk * 20) + ',' + ek + (lamp.shot ? ',s' : '');
    if (key === lmKey) return; lmKey = key;
    var amb = 0.08 + dk * 0.1 + (lamp.shot && room.power ? 0.035 : 0);
    lmx.setTransform(LMS, 0, 0, LMS, -VX0 * LMS, -VY0 * LMS);
    if (ek > 0) {
      /* the dark: the room gone to almost nothing, and red from over the door */
      var eK = ek / 12;
      lmx.fillStyle = 'rgb(' + Math.round(lerpN(30, 16, eK)) + ',' + Math.round(lerpN(30, 6, eK)) + ',' + Math.round(lerpN(28, 6, eK)) + ')'; lmx.fillRect(VX0, VY0, VW, VH + EXT);
      var eg = lmx.createRadialGradient(EMER.x, EMER.y + 30, 4, EMER.x - 40, EMER.y + 120, 520);
      eg.addColorStop(0, 'rgba(255,90,70,' + eK.toFixed(3) + ')'); eg.addColorStop(0.25, 'rgba(190,40,30,' + (0.85 * eK).toFixed(3) + ')'); eg.addColorStop(0.6, 'rgba(90,18,14,' + (0.7 * eK).toFixed(3) + ')'); eg.addColorStop(1, 'rgba(30,8,8,' + (0.5 * eK).toFixed(3) + ')');
      lmx.fillStyle = eg; lmx.fillRect(VX0, VY0, VW, VH + EXT);
      if (lv > 0.02) { var gr0 = lmx.createRadialGradient(p.x, p.y + 40, 6, p.x, p.y + 110, 470); gr0.addColorStop(0, 'rgba(255,255,248,' + (lv * 0.9).toFixed(3) + ')'); gr0.addColorStop(1, 'rgba(255,255,248,0)'); lmx.globalCompositeOperation = 'lighter'; lmx.fillStyle = gr0; lmx.fillRect(VX0, VY0, VW, VH + EXT); lmx.globalCompositeOperation = 'source-over'; }
      var vg0 = lmx.createRadialGradient(W / 2, H * 0.5, Math.min(VW, VH) * 0.3, W / 2, H * 0.5, VW * 0.72); vg0.addColorStop(0, 'rgba(0,0,0,0)'); vg0.addColorStop(1, 'rgba(0,0,0,0.7)'); lmx.fillStyle = vg0; lmx.fillRect(VX0, VY0, VW, VH + EXT);
      return;
    }
    var gr = lmx.createRadialGradient(p.x, p.y + 40, 6, p.x, p.y + 110, 470);
    var st = [[0, 1.05], [0.16, 0.92], [0.34, 0.64], [0.55, 0.38], [0.78, 0.22], [1, 0.12]];
    for (var i = 0; i < st.length; i++) { var b = amb + (st[i][1] - amb) * lv; gr.addColorStop(st[i][0], 'rgb(' + Math.round(255 * Math.min(1, b) * 0.97) + ',' + Math.round(255 * Math.min(1, b)) + ',' + Math.round(255 * Math.min(1, b) * 0.93) + ')'); }
    lmx.fillStyle = gr; lmx.fillRect(VX0, VY0, VW, VH + EXT);
    /* stage 4c: the light shot out: all there is, is the hall's, through the little window in the door */
    if (lamp.shot && room.power) { var wg = lmx.createRadialGradient(DOOR.x0 + 64, DOOR.top + 70, 4, DOOR.x0 + 30, DOOR.top + 140, 260); wg.addColorStop(0, 'rgba(255,252,236,0.55)'); wg.addColorStop(1, 'rgba(255,252,236,0)'); lmx.globalCompositeOperation = 'lighter'; lmx.fillStyle = wg; lmx.fillRect(VX0, VY0, VW, VH + EXT); lmx.globalCompositeOperation = 'source-over'; }
    /* the hall, lit, through the open door */
    if (dk > 0.02) { var dg = lmx.createRadialGradient(DOOR.cx, BACK, 10, DOOR.cx, BACK - 40, 220); dg.addColorStop(0, 'rgba(255,255,240,' + (0.7 * dk).toFixed(3) + ')'); dg.addColorStop(1, 'rgba(255,255,240,0)'); lmx.globalCompositeOperation = 'lighter'; lmx.fillStyle = dg; lmx.fillRect(VX0, VY0, VW, VH); lmx.globalCompositeOperation = 'source-over'; }
    var vg = lmx.createRadialGradient(W / 2, H * 0.5, Math.min(VW, VH) * 0.32, W / 2, H * 0.5, VW * 0.7); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)');
    lmx.fillStyle = vg; lmx.fillRect(VX0, VY0, VW, VH + EXT);
  }
  function lerpN(a, b, k) { return a + (b - a) * k; }
  room.drawLight = function (ctx, q) {
    var p = room.lampPos(), lv = lamp.lvl, i;
    lightMap(p, lv, DOOR.open);
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(LM, VX0, VY0, LM.width / LMS, LM.height / LMS);
    ctx.globalCompositeOperation = 'screen';
    /* the red lens glows in the dark */
    if (emer.k > 0.05) { var eg2 = ctx.createRadialGradient(EMER.x, EMER.y + 4, 1, EMER.x, EMER.y + 4, 40); eg2.addColorStop(0, 'rgba(255,70,50,' + (0.5 * emer.k).toFixed(3) + ')'); eg2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = eg2; ctx.fillRect(EMER.x - 42, EMER.y - 38, 84, 84); }
    if (lv > 0.05) {
      var bl = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 70); bl.addColorStop(0, 'rgba(220,240,230,' + (0.2 * lv).toFixed(3) + ')'); bl.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = bl; ctx.fillRect(p.x - 80, p.y - 80, 160, 160);
      if (q > 0) {
        var cg = ctx.createLinearGradient(0, p.y, 0, H); cg.addColorStop(0, 'rgba(200,220,210,' + (0.05 * lv).toFixed(3) + ')'); cg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = cg; ctx.beginPath(); ctx.moveTo(p.x - 50, p.y + 2); ctx.lineTo(p.x + 50, p.y + 2); ctx.lineTo(p.x + 150, H); ctx.lineTo(p.x - 150, H); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(220,230,220,' + (0.3 * lv).toFixed(3) + ')'; for (i = 0; i < motes.length; i++) { var m = motes[i], dd = Math.abs(m.x - p.x) - (m.y - p.y) * 0.85; if (dd > 50) continue; ctx.fillRect(m.x, m.y, m.s, m.s); }
      }
    }
    ctx.globalCompositeOperation = 'lighter';
    for (i = room.flashes.length - 1; i >= 0; i--) { var f = room.flashes[i]; f.t++; var a = f.k * Math.max(0, 1 - f.t / 5); if (a <= 0) { room.flashes.splice(i, 1); continue; } var fr = f.rad, fg = ctx.createRadialGradient(f.x, f.y, 1, f.x, f.y, fr); fg.addColorStop(0, 'rgba(' + f.col + ',' + (0.5 * a).toFixed(3) + ')'); fg.addColorStop(0.25, 'rgba(' + f.col + ',' + (0.14 * a).toFixed(3) + ')'); fg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = fg; ctx.fillRect(Math.max(VX0, f.x - fr), Math.max(VY0, f.y - fr), Math.min(VW, fr * 2), Math.min(VH, fr * 2)); }
    for (i = 0; i < sparks.length; i++) { var s = sparks[i]; ctx.fillStyle = 'rgba(255,' + Math.round(170 + Math.random() * 70) + ',90,' + Math.min(1, s.life / 12).toFixed(2) + ')'; ctx.fillRect(s.x - 0.6, s.y - 0.6, 1.2, 1.2); }
    ctx.restore();
  };
  G.lightAt = function (x, y) {
    if (!room.power) { var ex = EMER.x - x, ey = EMER.y - y, ed = Math.hypot(ex, ey) || 1; return { x: ex / ed, y: ey / ed, k: clamp(0.5 - ed / 1400, 0.15, 0.5) }; }
    var p = room.lampPos(), dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1, lv = lamp.lvl;
    return { x: dx / d, y: dy / d, k: clamp((1.35 - d / 330) * lv, 0.15, 1.3) };
  };
})();
