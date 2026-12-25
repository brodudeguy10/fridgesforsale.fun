const ko = [2.7, 2.65, 2.45, 3.05, 2.55, 3.25, 2.75, 2.7, 2.7, 2.9],
  n0 = 0,
  mt = 1,
  a0 = 2,
  g0 = 3,
  I0 = 4,
  _0 = 5,
  R0 = 6,
  ro = 7,
  o0 = 1,
  O0 = 2,
  D0 = 3,
  pt = (n) => n === 1 || n === 2,
  q0 = (n) => n >= g0,
  P0 = 3,
  y0 = 3,
  k0 = 18,
  c0 = P0 * 28 + 12,
  l0 = (n, s, r) => ((n + 1e5) * 2e5 + (s + 1e5)) * 2 + r,
  Ko = (n, s) => (n + 32768) * 65536 + (s + 32768),
  Ht = (n, s) => Math.floor(n / s),
  Dt = (n, s) => ((n % s) + s) % s,
  wt = [2, 6, 10, 14, 18, 22, 26],
  so = [9, 22];
class ho {
  seed;
  ov;
  ovE = new Map();
  ovDyn = new Set();
  ovDead = new Set();
  blk = new Map();
  constructor(s) {
    ((this.ov = s), (this.seed = s.seed | 0), this.setOverrides(s));
  }
  setOverrides(s) {
    ((this.ov = s), this.ovE.clear(), this.ovDyn.clear(), this.ovDead.clear());
    for (const [r, f, _, u] of s.edges) this.ovE.set(l0(r, f, _), u);
    for (const [r, f] of s.dyn || []) this.ovDyn.add(r + "," + f);
    for (const [r, f] of s.dead || []) this.ovDead.add(r + "," + f);
  }
  h(s, r, f) {
    let _ = Math.imul(s | 0, 374761393) ^ Math.imul(r | 0, 668265263) ^ Math.imul((f + this.seed) | 0, 1274126177);
    return ((_ = Math.imul(_ ^ (_ >>> 13), 1274126177)), (_ ^= _ >>> 16), (_ = Math.imul(_, 2246822519)), (_ ^= _ >>> 13), (_ >>> 0) / 4294967296);
  }
  noise(s, r, f, _) {
    const u = s / f,
      p = r / f,
      b = Math.floor(u),
      R = Math.floor(p);
    let A = u - b,
      $ = p - R;
    ((A = A * A * (3 - 2 * A)), ($ = $ * $ * (3 - 2 * $)));
    const G = this.h(b, R, _),
      D = this.h(b + 1, R, _),
      B = this.h(b, R + 1, _),
      o = this.h(b + 1, R + 1, _);
    return G + (D - G) * A + (B - G) * $ + (G - D - B + o) * A * $;
  }
  sector(s, r) {
    return Math.hypot(s, r) < 40 || this.noise(s, r, 30, 900) < 0.45 ? 0 : 1 + Math.floor(this.h(Math.floor(s / 30), Math.floor(r / 30), 901) * 5);
  }
  blockType(s, r) {
    return s === 0 && r === 0
      ? o0
      : s === 1 && r === 0
        ? D0
        : (s === -1 && r === 0) || (s === 0 && (r === 1 || r === -1))
          ? o0
          : (r === P0 && s >= y0 && s <= k0) || this.noise(s, r, 3.1, 501) * 0.7 + this.noise(s, r, 1.4, 502) * 0.3 < 0.45
            ? D0
            : this.noise(s, r, 2.3, 503) > 0.72 && !(Math.abs(s) <= 1 && Math.abs(r) <= 1)
              ? O0
              : o0;
  }
  block(s, r) {
    const f = Ko(s, r);
    let _ = this.blk.get(f);
    if (!_ && ((_ = this.makeBlock(s, r)), this.blk.set(f, _), this.blk.size > 300)) {
      const u = this.blk.keys().next().value;
      this.blk.delete(u);
    }
    return _;
  }
  makeBlock(s, r) {
    const f = this.blockType(s, r),
      _ = 784,
      u = new Uint8Array(_),
      p = new Uint8Array(_),
      b = new Uint16Array(_),
      R = new Map(),
      A = new Set(),
      $ = [],
      G = s * 28,
      D = r * 28;
    let B = 0;
    const o = () => this.h(s * 131 + B, r * 197 + B++ * 7, 600),
      C = { axis: o() < 0.5 ? 0 : 1, per: o() < 0.62 ? 2 : o() < 0.6 ? 1 : 3, neglect: 0, cool: o(), dark: !1 },
      m = o();
    ((C.neglect = m < 0.16 ? 0.74 : m < 0.42 ? 0.44 : m < 0.8 ? 0.28 : 0.14),
      (C.dark = m < 0.16),
      s === 0 && r === 0 && ((C.neglect = 0.24), (C.dark = !1), (C.per = 2)));
    const U = (I, Y) => Y * 28 + I,
      tt = (I, Y, Z, j, ut, i) => {
        const c = $.length + 1;
        for (let E = Y; E < Y + j; E++) for (let l = I; l < I + Z; l++) ((u[U(l, E)] = 4), (p[U(l, E)] = ut), (b[U(l, E)] = c));
        ($.push({ i0: G + I, j0: D + Y, w: Z, h: j, type: ut, door: i, idx: c }), R.set(l0(i[0], i[1], i[2]), g0));
      };
    if (f === o0 || f === O0) {
      if ((u.fill(f === o0 ? 1 : 2), f === o0 && o() < 0.32 && !(s === 0 && r === 0))) {
        const I = 1 + Math.floor(o() * 3) * 7,
          Y = 1 + Math.floor(o() * 3) * 7,
          Z = o() < 0.5 ? 3 : 2,
          j = Z === 3 ? 2 : 3,
          ut = Math.floor(o() * 4),
          i = ut === 0 ? [G + I + 1, D + Y, 0] : ut === 1 ? [G + I + 1, D + Y + j, 0] : ut === 2 ? [G + I, D + Y + 1, 1] : [G + I + Z, D + Y + 1, 1];
        tt(I, Y, Z, j, o() < 0.7 ? 9 : 6, i);
      }
      if (o() < 0.3 && !(s === 0 && r === 0)) {
        const I = o() < 0.5 ? 0 : 1,
          Y = 7 * (1 + Math.floor(o() * 3)),
          Z = 7 * Math.floor(o() * 4),
          j = o() < 0.5 ? 7 : 3 + Math.floor(o() * 4);
        for (let ut = 0; ut < j && Z + ut < 28; ut++) A.add(I === 0 ? l0(G + Z + ut, D + Y, 0) : l0(G + Y, D + Z + ut, 1));
      }
    } else {
      const I = wt.length,
        Y = new Uint8Array(I * I),
        Z = new Uint8Array(I * I),
        j = (M, h) => {
          M >= 0 && h >= 0 && M < 28 && h < 28 && u[U(M, h)] !== 4 && (u[U(M, h)] = 3);
        },
        ut = r === P0 && s >= y0 && s <= k0,
        i = c0 - D,
        c = o() < 0.55 ? 1 : o() < 0.5 ? 2 : 0;
      for (let M = 0; M < c; M++) {
        const h = o(),
          L = h < 0.4 ? 3 : h < 0.8 ? 5 : 6;
        let O = L === 3 ? 2 : L === 5 ? (o() < 0.6 ? 2 : 3) : 1,
          g = L === 3 ? 2 : L === 5 ? 1 : 2;
        if (L !== 3 && o() < 0.5) {
          const H = O;
          ((O = g), (g = H));
        }
        for (let H = 0; H < 12; H++) {
          const K = Math.floor(o() * (I - O)),
            v = Math.floor(o() * (I - g)),
            ot = wt[K] + 1,
            F = wt[K + O] - 1,
            X = wt[v] + 1,
            N = wt[v + g] - 1;
          if (ut && !(N < i - 1 || X > i + 2)) continue;
          let ct = !0;
          for (let rt = X; rt <= N && ct; rt++)
            for (let lt = ot; lt <= F; lt++)
              if (u[U(lt, rt)] !== 0) {
                ct = !1;
                break;
              }
          if (!ct) continue;
          const dt = $.length + 1;
          for (let rt = X; rt <= N; rt++) for (let lt = ot; lt <= F; lt++) ((u[U(lt, rt)] = 4), (p[U(lt, rt)] = L), (b[U(lt, rt)] = dt));
          $.push({ i0: G + ot, j0: D + X, w: F - ot + 1, h: N - X + 1, type: L, door: [0, 0, -1], idx: dt });
          for (let rt = K + 1; rt < K + O; rt++) for (let lt = v + 1; lt < v + g; lt++) Z[lt * I + rt] = 1;
          break;
        }
      }
      const E = (M, h, L, O) => {
          const g = Math.min(wt[M], wt[L]),
            H = Math.max(wt[M], wt[L]),
            K = Math.min(wt[h], wt[O]),
            v = Math.max(wt[h], wt[O]);
          for (let ot = K; ot <= v; ot++) for (let F = g; F <= H; F++) if (u[U(F, ot)] === 4) return !1;
          return !0;
        },
        l = (M, h, L, O, g) => {
          const H = Math.min(wt[M], wt[L]),
            K = Math.max(wt[M], wt[L]),
            v = Math.min(wt[h], wt[O]),
            ot = Math.max(wt[h], wt[O]);
          for (let F = v; F <= ot; F++) for (let X = H; X <= K; X++) (j(X, F), g && (v === ot ? j(X, F + 1) : j(X + 1, F)));
        },
        P = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ],
        w = (M, h) => M >= 0 && h >= 0 && M < I && h < I && !Z[h * I + M],
        y = (M, h) => {
          const L = [[M, h]];
          for (Y[h * I + M] = 1; L.length;) {
            const [O, g] = L[L.length - 1],
              H = P.filter(([X, N]) => {
                const ct = O + X,
                  dt = g + N;
                return w(ct, dt) && !Y[dt * I + ct] && E(O, g, ct, dt);
              });
            if (!H.length) {
              L.pop();
              continue;
            }
            const [K, v] = H[Math.floor(o() * H.length)],
              ot = O + K,
              F = g + v;
            ((Y[F * I + ot] = 1), l(O, g, ot, F, o() < 0.14), L.push([ot, F]));
          }
        };
      y(0, Math.floor(o() * I));
      for (let M = 0; M < 3; M++)
        for (let h = 0; h < I; h++)
          for (let L = 0; L < I; L++)
            if (!(!w(L, h) || Y[h * I + L]))
              for (const [O, g] of P) {
                const H = L + O,
                  K = h + g;
                if (w(H, K) && Y[K * I + H] && E(L, h, H, K)) {
                  (l(L, h, H, K, !1), y(L, h));
                  break;
                }
              }
      for (let M = 0; M < I; M++)
        for (let h = 0; h < I; h++)
          w(h, M) &&
            (w(h + 1, M) && o() < 0.13 && E(h, M, h + 1, M) && l(h, M, h + 1, M, !1), w(h, M + 1) && o() < 0.13 && E(h, M, h, M + 1) && l(h, M, h, M + 1, !1));
      for (const M of so)
        for (let h = 0; h <= 2; h++) (j(M, h), j(M + 1, h), j(M, 27 - h), j(M + 1, 27 - h), j(h, M), j(h, M + 1), j(27 - h, M), j(27 - h, M + 1));
      if (ut) {
        for (let M = 0; M < 28 && !(s === k0 && M > 24); M++) (j(M, i), j(M, i + 1));
        s === k0 && (R.set(l0(G + 25, D + i, 1), R0), R.set(l0(G + 25, D + i + 1, 1), R0));
      }
      const S = (M, h, L, O) => {
        const g = [];
        for (let K = M; K < M + L; K++)
          (h > 0 && u[U(K, h - 1)] === 3 && g.push([G + K, D + h, 0, Math.abs(K - M - (L - 1) / 2)]),
            h + O < 28 && u[U(K, h + O)] === 3 && g.push([G + K, D + h + O, 0, Math.abs(K - M - (L - 1) / 2)]));
        for (let K = h; K < h + O; K++)
          (M > 0 && u[U(M - 1, K)] === 3 && g.push([G + M, D + K, 1, Math.abs(K - h - (O - 1) / 2)]),
            M + L < 28 && u[U(M + L, K)] === 3 && g.push([G + M + L, D + K, 1, Math.abs(K - h - (O - 1) / 2)]));
        if (!g.length) return null;
        g.sort((K, v) => K[3] - v[3]);
        const H = g[Math.min(g.length - 1, Math.floor(o() * Math.min(2, g.length)))];
        return [H[0], H[1], H[2]];
      };
      for (const M of $) {
        const h = S(M.i0 - G, M.j0 - D, M.w, M.h);
        h && ((M.door = h), R.set(l0(h[0], h[1], h[2]), g0));
      }
      const W = () => {
          const M = o();
          return M < 0.24 ? 1 : M < 0.4 ? 2 : M < 0.52 ? 4 : M < 0.7 ? 6 : M < 0.88 ? 7 : 8;
        },
        T = { 1: [3, 3, 3, 4], 2: [2, 2, 2, 3], 4: [3, 3, 3, 3], 6: [2, 3, 3, 4], 7: [2, 3, 2, 3], 8: [3, 3, 3, 3] };
      for (let M = 0; M < 18; M++) {
        const h = W(),
          [L, O, g, H] = T[h];
        for (let K = 0; K < 22; K++) {
          let v = L + Math.floor(o() * (O - L + 1)),
            ot = g + Math.floor(o() * (H - g + 1));
          if (o() < 0.5) {
            const dt = v;
            ((v = ot), (ot = dt));
          }
          const F = Math.floor(o() * (28 - v + 1)),
            X = Math.floor(o() * (28 - ot + 1));
          let N = !0;
          for (let dt = X; dt < X + ot && N; dt++)
            for (let rt = F; rt < F + v; rt++)
              if (u[U(rt, dt)] !== 0) {
                N = !1;
                break;
              }
          if (!N) continue;
          const ct = S(F, X, v, ot);
          if (ct) {
            tt(F, X, v, ot, h, ct);
            break;
          }
        }
      }
    }
    return { type: f, cell: u, rt: p, rid: b, door: R, wall: A, rooms: $, zone: C };
  }
  kind(s, r) {
    const f = Ht(s, 28),
      _ = Ht(r, 28);
    return this.block(f, _).cell[Dt(r, 28) * 28 + Dt(s, 28)];
  }
  roomType(s, r) {
    const f = Ht(s, 28),
      _ = Ht(r, 28);
    return this.block(f, _).rt[Dt(r, 28) * 28 + Dt(s, 28)];
  }
  cid(s, r) {
    const f = Ht(s, 28),
      _ = Ht(r, 28),
      u = this.block(f, _),
      p = Dt(r, 28) * 28 + Dt(s, 28);
    return u.cell[p] === 4 ? u.rid[p] + (Ko(f, _) % 1e5) * 1e3 : -u.cell[p];
  }
  slab(s, r) {
    const f = this.kind(s, r);
    return f === 1 ? 3.3 : f === 2 ? 5.6 : f === 3 ? 2.7 : f === 4 ? ko[this.roomType(s, r)] : 0;
  }
  blockAt(s, r) {
    return this.block(Ht(s, 28), Ht(r, 28));
  }
  roomsNear(s, r, f, _) {
    const u = [];
    for (let p = Ht(r, 28); p <= Ht(_, 28); p++)
      for (let b = Ht(s, 28); b <= Ht(f, 28); b++)
        for (const R of this.block(b, p).rooms) R.i0 + R.w > s && R.j0 + R.h > r && R.i0 <= f && R.j0 <= _ && u.push(R);
    return u;
  }
  edge(s, r, f) {
    const _ = l0(s, r, f);
    if (this.ovE.size) {
      const D = this.ovE.get(_);
      if (D !== void 0) return D;
    }
    const u = f === 0 ? s : s - 1,
      p = f === 0 ? r - 1 : r,
      b = this.kind(u, p),
      R = this.kind(s, r);
    if (b === 0 && R === 0) return n0;
    const A = this.blockAt(u, p),
      $ = this.blockAt(s, r);
    let G = $.door.get(_);
    if ((G === void 0 && A !== $ && (G = A.door.get(_)), G !== void 0)) return G === R0 || G === ro || (b !== 0 && R !== 0) ? G : mt;
    if (b === 0 || R === 0) return mt;
    if (pt(b) && pt(R)) {
      if ($.wall.has(_) || (A !== $ && A.wall.has(_))) return mt;
      if (A !== $) {
        const D = f === 0 ? s : r,
          B = Ht(D, 28),
          o = f === 0 ? r : s,
          C = Dt(D, 28);
        if (this.fireWall(B, o, f, A.type !== $.type)) {
          const m = 1 + Math.floor(this.h(B, o * 2 + f, 621) * 8),
            U = 3 + Math.floor(this.h(B, o * 2 + f, 622) * 2),
            tt = 15 + Math.floor(this.h(B, o * 2 + f, 623) * 8),
            I = 3 + Math.floor(this.h(B, o * 2 + f, 624) * 3);
          return (C >= m && C < m + U) || (C >= tt && C < tt + I) ? a0 : mt;
        }
      }
      return n0;
    }
    if (b === 3 && R === 3) return n0;
    if ((b === 3 && pt(R)) || (R === 3 && pt(b))) {
      const D = f === 0 ? s : r,
        B = Dt(D, 28),
        o = so.indexOf(B) >= 0 ? B : so.indexOf(B - 1) >= 0 ? B - 1 : -1;
      if (o < 0) return mt;
      const C = Ht(f === 0 ? s : r, 28),
        m = f === 0 ? r : s;
      return this.portOpen(C, o, m, f) ? (B === o ? I0 : _0) : mt;
    }
    return b === 4 && R === 4 && this.cid(u, p) === this.cid(s, r) ? n0 : mt;
  }
  fireWall(s, r, f, _) {
    const u = Ht(r, 28);
    return Math.abs(s) <= 1 && Math.abs(u) <= 1 ? !1 : this.h(s * 7 + f, r, 620) < (_ ? 0.55 : 0.2);
  }
  portOpen(s, r, f, _) {
    return _ === 1 && f === 28 && s === 0 ? !0 : this.h(s * 3 + r, f * 5 + _, 610) < 0.76;
  }
  post(s, r) {
    const f = this.kind(s - 1, r - 1),
      _ = this.kind(s, r - 1),
      u = this.kind(s - 1, r),
      p = this.kind(s, r);
    if (Dt(s, 7) === 0 && Dt(r, 7) === 0) {
      const b = (pt(f) ? 1 : 0) + (pt(_) ? 1 : 0) + (pt(u) ? 1 : 0) + (pt(p) ? 1 : 0),
        R = (f === 0 ? 1 : 0) + (_ === 0 ? 1 : 0) + (u === 0 ? 1 : 0) + (p === 0 ? 1 : 0);
      if (b === 4 || (b >= 2 && b + R === 4)) return f === 2 || _ === 2 || u === 2 || p === 2 ? 3 : 2;
    }
    return this.edge(s, r, 0) === mt || this.edge(s - 1, r, 0) === mt || this.edge(s, r, 1) === mt || this.edge(s, r - 1, 1) === mt ? 1 : 0;
  }
  beamX(s, r) {
    return Dt(r, 7) === 0 && pt(this.kind(s, r - 1)) && pt(this.kind(s, r)) && this.edge(s, r, 0) === n0;
  }
  beamZ(s, r) {
    return Dt(s, 7) === 0 && pt(this.kind(s - 1, r)) && pt(this.kind(s, r)) && this.edge(s, r, 1) === n0;
  }
  marked(s, r) {
    return this.block(s, r).type !== o0 ? !1 : (s === 0 && r === 0) || this.h(s, r, 830) < 0.62;
  }
  bayOri(s, r) {
    return this.block(s, r).zone.axis;
  }
  neglectAt(s, r) {
    const f = s / 33.6 - 0.5,
      _ = r / (28 * 1.2) - 0.5,
      u = Math.floor(f),
      p = Math.floor(_);
    let b = f - u,
      R = _ - p;
    ((b = b * b * (3 - 2 * b)), (R = R * R * (3 - 2 * R)));
    const A = (G, D) => {
        const B = this.block(G, D);
        return B.type === D0 ? 0.3 : B.zone.neglect;
      },
      $ = this.block(Math.floor(s / (28 * 1.2)), Math.floor(r / (28 * 1.2)));
    return Math.floor(s / (28 * 1.2)) === 0 && Math.floor(r / (28 * 1.2)) === 0
      ? $.zone.neglect
      : (A(u, p) * (1 - b) + A(u + 1, p) * b) * (1 - R) + (A(u, p + 1) * (1 - b) + A(u + 1, p + 1) * b) * R;
  }
  fixState(s, r, f) {
    const _ = this.h(Math.round(s * 10), Math.round(r * 10), 75),
      u = Math.round(s * 10) + "," + Math.round(r * 10);
    return this.ovDyn.size && this.ovDyn.has(u) ? 2 : (this.ovDead.size && this.ovDead.has(u)) || _ < f ? 1 : _ < f + 0.006 ? 2 : 0;
  }
  fixKey(s) {
    return [Math.round(s.x * 10), Math.round(s.z * 10)];
  }
  mkFix(s, r, f, _, u, p, b) {
    const R = Math.round(s * 10),
      A = Math.round(f * 10),
      $ = this.fixState(s, f, p),
      G = this.h(R, A, 77) < b ? 1 : 0,
      D = this.h(R, A, 79),
      B = (u === 0 || u === 2) && this.h(R, A, 80) < 0.11,
      o =
        u === 1 || u === 3
          ? [1, 0.86, 0.62]
          : B
            ? [1.04, 0.9, 0.86]
            : G
              ? [0.93 - 0.03 * D, 1, 1.04 - 0.08 * D]
              : D > 0.85
                ? [1.04, 0.98, 0.8]
                : [1, 0.985, 0.9 - 0.05 * D],
      C = (u === 1 ? 0.3 : u === 3 ? 0.36 : u === 2 ? 1.5 * (0.7 + 0.35 * this.h(R, A, 76)) : 0.6 + 0.5 * this.h(R, A, 76)) * (B ? 0.38 : 1);
    return {
      i: Math.floor(s / 1.2),
      j: Math.floor(f / 1.2),
      x: s,
      y: r,
      z: f,
      axis: _,
      kind: u,
      state: $,
      power: C,
      tint: o,
      voice: Math.floor(this.h(R, A, 78) * 6),
      id: (R * 73856093) ^ (A * 19349663),
    };
  }
  fixtures(s, r, f, _) {
    const u = [];
    for (let p = Ht(r, 7) - 1; p <= Ht(r + _, 7); p++)
      for (let b = Ht(s, 7) - 1; b <= Ht(s + f, 7); b++) {
        const R = b * 7 + 3,
          A = p * 7 + 3,
          $ = this.kind(R, A);
        if (!pt($)) continue;
        const G = this.blockAt(R, A),
          D = G.zone,
          B = $ === 2,
          o = B ? 2 : D.per,
          C = D.axis,
          m = o === 1 ? [3.5] : o === 2 ? [2, 5] : [1.4, 3.5, 5.6];
        for (const U of m) {
          const tt = C === 0 ? (b * 7 + U) * 1.2 : (b * 7 + 3.5) * 1.2,
            I = C === 0 ? (p * 7 + 3.5) * 1.2 : (p * 7 + U) * 1.2,
            Y = Math.floor(tt / 1.2),
            Z = Math.floor(I / 1.2);
          Y < s ||
            Z < r ||
            Y >= s + f ||
            Z >= r + _ ||
            (pt(this.kind(Y, Z)) && u.push(this.mkFix(tt, B ? 5.6 - 1 : 3.3 - 0.07, I, C, B ? 2 : 0, this.neglectAt(tt, I), D.cool)));
        }
      }
    for (let p = r; p < r + _; p++)
      for (let b = s; b < s + f; b++)
        if (this.kind(b, p) === 3) {
          const A = Dt(b, 28),
            $ = Dt(p, 28);
          Dt(A, 4) === 2 && Dt($, 4) === 2 && this.h(b, p, 81) < 0.8
            ? u.push(this.mkFix((b + 0.5) * 1.2, 2.7 - 0.12, (p + 0.5) * 1.2, 0, 1, 0.26, 0))
            : p === c0 && Dt(b, 4) === 0 && this.kind(b, p + 1) === 3 && u.push(this.mkFix((b + 0.5) * 1.2, 2.7 - 0.12, (p + 1) * 1.2, 0, 1, 0.2, 0));
        }
    for (const p of this.roomsNear(s, r, s + f - 1, r + _ - 1)) {
      const b = (p.i0 + p.w / 2) * 1.2,
        R = (p.j0 + p.h / 2) * 1.2,
        A = ko[p.type],
        $ = this.h(p.i0, p.j0, 83) < 0.12,
        G = (D, B, o, C = A - 0.08) => {
          const m = Math.floor(D / 1.2),
            U = Math.floor(B / 1.2);
          m >= s && U >= r && m < s + f && U < r + _ && u.push(this.mkFix(D, C, B, p.w >= p.h ? 0 : 1, o, $ ? 1 : 0.15, 0.5));
        };
      if (p.type === 1 || p.type === 2 || p.type === 8) G(b, R, 3, A - 0.62);
      else if (p.type === 3) (G(b, (p.j0 + p.h * 0.3) * 1.2, 0), G(b, (p.j0 + p.h * 0.7) * 1.2, 0));
      else if (p.type === 5) {
        p.w >= p.h ? p.w : p.h;
        for (let D = 0; D < 3; D++) {
          const B = (D + 0.5) / 3;
          G(p.w >= p.h ? (p.i0 + p.w * B) * 1.2 : b, p.w >= p.h ? R : (p.j0 + p.h * B) * 1.2, 0);
        }
      } else G(b, R, p.type === 4 ? 1 : 0);
    }
    return u;
  }
  signs(s, r, f, _) {
    const u = [];
    for (let p = r; p <= r + _; p++)
      for (let b = s; b <= s + f; b++)
        for (let R = 0; R < 2; R++) {
          if (this.edge(b, p, R) !== I0) continue;
          const A = R === 0 ? b : b - 1,
            $ = R === 0 ? p - 1 : p,
            D = pt(this.kind(A, $)) ? -1 : 1,
            B = R === 0 ? this.edge(b + 1, p, 0) === _0 : this.edge(b, p + 1, 1) === _0,
            o = R === 0 ? this.edge(b - 1, p, 0) === _0 : this.edge(b, p - 1, 1) === _0,
            C = B ? 1 : o ? 0 : 0.5,
            m = R === 0 ? (b + C) * 1.2 : b * 1.2 + D * (0.26 / 2 + 0.07),
            U = R === 0 ? p * 1.2 + D * (0.26 / 2 + 0.07) : (p + C) * 1.2;
          u.push({ x: m, y: 2.13 + 0.32, z: U, nx: R === 0 ? 0 : D, nz: R === 0 ? D : 0, id: (b * 92821) ^ (p * 68917) ^ R });
        }
    return u;
  }
  region(s, r, f, _) {
    const u = f + 1,
      p = new Uint8Array(u * (_ + 1)),
      b = new Uint8Array(u * (_ + 1)),
      R = new Uint8Array(u * (_ + 1)),
      A = new Uint8Array(f * _),
      $ = new Uint8Array(f * _),
      G = new Float32Array(f * _),
      D = new Uint8Array(f * (_ + 1)),
      B = new Uint8Array(u * _);
    for (let o = 0; o < _; o++)
      for (let C = 0; C < f; C++) {
        const m = o * f + C;
        ((A[m] = this.kind(s + C, r + o)), ($[m] = A[m] === 4 ? this.roomType(s + C, r + o) : 0), (G[m] = this.slab(s + C, r + o)));
      }
    for (let o = 0; o <= _; o++)
      for (let C = 0; C <= f; C++) {
        const m = o * u + C;
        (C < f && (p[m] = this.edge(s + C, r + o, 0)), o < _ && (b[m] = this.edge(s + C, r + o, 1)));
      }
    for (let o = 0; o <= _; o++) for (let C = 0; C <= f; C++) R[o * u + C] = this.post(s + C, r + o);
    for (let o = 0; o <= _; o++) for (let C = 0; C < f; C++) D[o * f + C] = this.beamX(s + C, r + o) ? 1 : 0;
    for (let o = 0; o < _; o++) for (let C = 0; C <= f; C++) B[o * u + C] = this.beamZ(s + C, r + o) ? 1 : 0;
    return {
      i0: s,
      j0: r,
      w: f,
      h: _,
      ex: p,
      ez: b,
      cell: A,
      rt: $,
      hs: G,
      post: R,
      bx: D,
      bz: B,
      fix: this.fixtures(s, r, f, _),
      signs: this.signs(s, r, f, _),
    };
  }
  landing() {
    return { x: 18.6 * 1.2, z: 10.2 * 1.2, yaw: -Math.PI / 2 - 0.16 };
  }
}
const yo = (n, s, r) => (s < n.i0 || r < n.j0 || s >= n.i0 + n.w || r > n.j0 + n.h ? mt : n.ex[(r - n.j0) * (n.w + 1) + (s - n.i0)]),
  Ho = (n, s, r) => (s < n.i0 || r < n.j0 || s > n.i0 + n.w || r >= n.j0 + n.h ? mt : n.ez[(r - n.j0) * (n.w + 1) + (s - n.i0)]),
  C0 = (n, s, r) => (s < n.i0 || r < n.j0 || s > n.i0 + n.w || r > n.j0 + n.h ? 0 : n.post[(r - n.j0) * (n.w + 1) + (s - n.i0)]),
  Zo = (n, s, r) => (s < n.i0 || r < n.j0 || s >= n.i0 + n.w || r >= n.j0 + n.h ? 0 : n.cell[(r - n.j0) * n.w + (s - n.i0)]),
  io = (n, s, r) => (s < n.i0 || r < n.j0 || s >= n.i0 + n.w || r >= n.j0 + n.h ? 0 : n.hs[(r - n.j0) * n.w + (s - n.i0)]),
  Io = (n, s, r) => (s < n.i0 || r < n.j0 || s >= n.i0 + n.w || r > n.j0 + n.h ? 0 : n.bx[(r - n.j0) * n.w + (s - n.i0)]),
  Po = (n, s, r) => (s < n.i0 || r < n.j0 || s > n.i0 + n.w || r >= n.j0 + n.h ? 0 : n.bz[(r - n.j0) * (n.w + 1) + (s - n.i0)]),
  x0 = (n) => (n === 2 ? 0.86 : n === 3 ? 1.14 : n === 1 ? 0.26 : 0),
  G0 = (n) => (n > 4 ? 0.82 : 0.52);
function N0(n, s, r, f, _, u, p, b = !1, R = !1) {
  let A = Math.floor(s / 1.2),
    $ = Math.floor(f / 1.2);
  const G = Math.floor(_ / 1.2),
    D = Math.floor(p / 1.2),
    B = _ - s,
    o = p - f,
    C = u - r,
    m = B > 0 ? 1 : -1,
    U = o > 0 ? 1 : -1;
  let tt = B !== 0 ? ((A + (m > 0 ? 1 : 0)) * 1.2 - s) / B : 1 / 0,
    I = o !== 0 ? (($ + (U > 0 ? 1 : 0)) * 1.2 - f) / o : 1 / 0;
  const Y = B !== 0 ? 1.2 / Math.abs(B) : 1 / 0,
    Z = o !== 0 ? 1.2 / Math.abs(o) : 1 / 0;
  let j = 0,
    ut = 0,
    i = 0;
  const c = (E, l) => {
    for (let P = 0; P < 2; P++)
      for (let w = 0; w < 2; w++) {
        const y = C0(n, E + P, l + w);
        if (y < 2) continue;
        const S = (E + P) * 1.2,
          W = (l + w) * 1.2,
          T = x0(y) / 2;
        let M = 0,
          h = 1;
        if (Math.abs(B) < 1e-9) {
          if (s < S - T || s > S + T) continue;
        } else {
          let L = (S - T - s) / B,
            O = (S + T - s) / B;
          if (L > O) {
            const g = L;
            ((L = O), (O = g));
          }
          ((M = Math.max(M, L)), (h = Math.min(h, O)));
        }
        if (Math.abs(o) < 1e-9) {
          if (f < W - T || f > W + T) continue;
        } else {
          let L = (W - T - f) / o,
            O = (W + T - f) / o;
          if (L > O) {
            const g = L;
            ((L = O), (O = g));
          }
          ((M = Math.max(M, L)), (h = Math.min(h, O)));
        }
        if (M < h && h > 0.002 && M < 0.998) return !0;
      }
    return !1;
  };
  for (; ut++ < 400;) {
    const E = io(n, A, $),
      l = Math.min(1, Math.min(tt, I));
    if (E <= 0) {
      if (!b) return 1;
      j += 3;
    } else if (Math.max(r + C * i, r + C * l) > E + 0.01) {
      if (!b) return 1;
      j++;
    }
    if (c(A, $)) {
      if (!b) return 1;
      j += 2;
    }
    if (A === G && $ === D) break;
    let P,
      w,
      y = 0;
    if (tt < I) {
      w = tt;
      const W = m > 0 ? A + 1 : A;
      ((P = Ho(n, W, $)), (y = Po(n, W, $)), (A += m), (tt += Y));
    } else {
      w = I;
      const W = U > 0 ? $ + 1 : $;
      ((P = yo(n, A, W)), (y = Io(n, A, W)), ($ += U), (I += Z));
    }
    if (w > 1) break;
    i = w;
    const S = r + C * w;
    if (P === mt || (P === a0 && S > 2.78) || (q0(P) && (!R || S > 2.13))) {
      if (!b) return 1;
      j++;
    }
    if (y) {
      const W = Math.max(io(n, A, $), 0.01);
      if (S > W - G0(W) && S < W + 0.01) {
        if (!b) return 1;
        j++;
      }
    }
  }
  return j;
}
const bo = 0,
  Oo = 1,
  To = 2,
  Qt = 3,
  H0 = 4,
  K0 = 5,
  $t = 6,
  co = 0,
  Eo = 1,
  Fo = 2,
  d0 = 3,
  z0 = 4,
  vo = 5,
  Do = 6,
  No = 7,
  Uo = 8,
  ao = 9,
  b0 = 10,
  fo = 11,
  So = 12,
  Vo = 13,
  _t = (n, s) => Math.floor(n / s),
  Zt = (n, s) => ((n % s) + s) % s,
  go = (n) => (n === O0 ? 5.6 : 3.3),
  Yo = 0.057,
  $o = 0.084,
  u0 = 0.021,
  eo = 0.005,
  Yt = 0.0115,
  r0 = 0.057;
function Qo(n, s, r, f, _) {
  const u = { pipes: [], fits: [], leaks: [], puddles: [] },
    p = s * 1.2,
    b = r * 1.2,
    R = (s + f) * 1.2,
    A = (r + _) * 1.2,
    $ = (i, c) => i >= p && i < R && c >= b && c < A,
    G = n.landing(),
    D = (i, c, E) => (i - G.x) ** 2 + (c - G.z) ** 2 < E * E,
    B = (i, c, E, l, P, w, y, S, W) => {
      if (i === l && E === w) {
        $(i, E) && u.pipes.push({ x0: i, y0: c, z0: E, x1: l, y1: P, z1: w, r: y, kind: S, paint: W });
        return;
      }
      let T = 0,
        M = 1;
      const h = l - i,
        L = w - E,
        O = (g, H, K, v) => {
          if (Math.abs(H) < 1e-9) return g >= K && g < v;
          let ot = (K - g) / H,
            F = (v - g) / H;
          return (ot > F && ([ot, F] = [F, ot]), (T = Math.max(T, ot)), (M = Math.min(M, F)), T < M);
        };
      !O(i, h, p, R) ||
        !O(E, L, b, A) ||
        u.pipes.push({ x0: i + h * T, y0: c + (P - c) * T, z0: E + L * T, x1: i + h * M, y1: c + (P - c) * M, z1: E + L * M, r: y, kind: S, paint: W });
    },
    o = (i, c, E, l, P, w, y, S, W) => {
      $(i, E) && u.fits.push({ x: i, y: c, z: E, kind: l, axis: P, r: w, s: y, paint: S, id: W });
    },
    C = (i, c, E, l, P) => {
      $(i, E) && !D(i, E, 2.2) && u.leaks.push({ x: i, y: c, z: E, period: l, id: P });
    },
    m = (i, c, E, l) => {
      $(i, c) && !D(i, c, 2.6 + E) && u.puddles.push({ x: i, z: c, r: E, seed: l });
    },
    U = (i, c, E, l, P) => {
      let w = E;
      if (i(w)) for (let S = 0; S < 400 && i(w - 1) && c(w - 1) === c(w); S++) w--;
      let y = NaN;
      for (let S = w; S <= l + 400; S++) {
        const W = i(S);
        if ((W && isNaN(y) && (y = S), (W && !(i(S + 1) && c(S + 1) === c(S)) && (P(y, S), (y = NaN), S >= l)) || (!W && S >= l))) return;
      }
    },
    tt = _t(s, 28) - 1,
    I = _t(s + f, 28) + 1,
    Y = _t(r, 28) - 1,
    Z = _t(r + _, 28) + 1;
  for (const i of [0, 1]) {
    const c = i === 0 ? _t(r, 7) - 1 : _t(s, 7) - 1,
      E = i === 0 ? _t(r + _, 7) + 1 : _t(s + f, 7) + 1;
    for (let l = c; l <= E; l++) {
      if (n.h(l, i, 701) >= 0.5) continue;
      const P = l * 7,
        w = (L) => (i === 0 ? [L, P] : [P, L]),
        y = (L) => {
          const [O, g] = w(L),
            H = n.blockAt(O, g);
          if ((H.type !== o0 && H.type !== O0) || H.zone.axis !== (i === 0 ? 1 : 0)) return !1;
          const K = n.kind(O, g);
          return pt(K) || K === 4;
        },
        S = (L) => {
          const [O, g] = w(L);
          return go(n.blockAt(O, g).type);
        },
        W = (l * 7 + 0.9) * 1.2,
        T = i === 0 ? s : r,
        M = (i === 0 ? s + f : r + _) - 1,
        h = n.h(l, i, 702) < 0.68 ? 0 : 1;
      U(y, S, T, M, (L, O) => {
        const g = S(L),
          H = g > 4,
          K = H ? $o : Yo,
          v = g - G0(g) - 0.13 - K,
          ot = !(pt(n.kind(...w(L - 1))) || n.kind(...w(L - 1)) === 4),
          F = !(pt(n.kind(...w(O + 1))) || n.kind(...w(O + 1)) === 4),
          X = L * 1.2 + (ot ? 0.26 / 2 + 0.1 : 0.45),
          N = (O + 1) * 1.2 - (F ? 0.26 / 2 + 0.1 : 0.45),
          ct = (et, Mt) => (i === 0 ? [et, Mt, W] : [W, Mt, et]),
          [dt, , rt] = ct(X, v),
          [lt, , Lt] = ct(N, v);
        B(dt, v, rt, lt, v, Lt, K, bo, h);
        for (const [et, Mt] of [
          [dt, rt],
          [lt, Lt],
        ]) {
          const xt = n.slab(Math.floor(et / 1.2), Math.floor(Mt / 1.2)) || g;
          (B(et, v, Mt, et, xt + 0.02, Mt, K, bo, h), o(et, v, Mt, d0, 1, K * 1.22, 0, h, Math.round(et * 7 + Mt * 13)));
        }
        for (let et = L; et <= O; et++) {
          const Mt = (et + 0.5) * 1.2,
            [xt, , kt] = ct(Mt, v),
            Bt = (et * 92837) ^ (l * 6151) ^ i;
          if (et < O) {
            const [Ot, Kt] = w(et + 1);
            if ((i === 0 ? n.edge(Ot, Kt, 1) : n.edge(Ot, Kt, 0)) === mt) {
              const Nt = (et + 1) * 1.2;
              for (const Xt of [-1, 1]) {
                const [It, , zt] = ct(Nt + Xt * 0.14200000000000002, v);
                o(It, v, zt, z0, i === 0 ? 0 : 2, K * 1.6, 0.02, 1, Bt + Xt);
              }
            }
          }
          if ((Zt(et, 3) === 1 && Zt(et, 7) !== 0 && Zt(et, 7) !== 6 && B(xt, v + K, kt, xt, n.slab(...w(et)) || g, kt, eo, H0, 1), Zt(et, 5) === 2)) {
            o(xt, v, kt, co, i === 0 ? 0 : 2, K * 1.34, 0.07, h, Bt);
            const Ot = n.h(et, l * 2 + i, 711);
            if (Ot < 0.11) {
              const Kt = 0.8 + 5 * n.h(et, l * 2 + i, 712) ** 2;
              (C(xt, v - K * 1.36, kt, Kt, Bt),
                m(
                  xt + (i === 1 ? (n.h(et, l, 714) - 0.5) * 0.3 : 0),
                  kt + (i === 0 ? (n.h(et, l, 714) - 0.5) * 0.3 : 0),
                  0.55 + 0.9 * n.h(et, l * 2 + i, 713),
                  Ot * 977,
                ));
            }
          }
        }
        /* a cable tray keeping the main company down one lane in two: two rails, rungs, whatever was pulled through it, and a trapeze every couple of metres */
        if (n.h(l, i, 781) < 0.5) {
          const o_ = W + 1.15,
            y_ = v + 0.03,
            q_ = (t, h, off) => (i === 0 ? [t, h, o_ + off] : [o_ + off, h, t]);
          for (let t = L; t <= O; t++) {
            const [ci, cj] = i === 0 ? [t, Math.floor(o_ / 1.2)] : [Math.floor(o_ / 1.2), t];
            if (!pt(n.kind(ci, cj))) continue;
            const t0 = Math.max(t * 1.2, X),
              t1 = Math.min((t + 1) * 1.2, N);
            if (t1 - t0 < 0.05) continue;
            const R_ = (a, b, h, off, r_, paint, kind) => {
              const p0 = q_(a, h, off),
                p1 = q_(b, h, off);
              B(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], r_, kind, paint);
            };
            (R_(t0, t1, y_, -0.15, 0.022, 1, H0), R_(t0, t1, y_, 0.15, 0.022, 1, H0));
            R_(t0, t1, y_ + 0.012, -0.085, 0.021, 2, $t);
            R_(t0, t1, y_ + 0.009, -0.035, 0.016, 2, $t);
            n.h(l, i, 782) < 0.7 && R_(t0, t1, y_ + 0.017, 0.02, 0.026, n.h(l, i, 783) < 0.5 ? 2 : 9, $t);
            n.h(l, i, 784) < 0.6 && R_(t0, t1, y_ + 0.006, 0.075, 0.011, 8, $t);
            for (const f of [0.25, 0.75]) {
              const a = q_(t0 + (t1 - t0) * f, y_ - 0.014, -0.15),
                b = q_(t0 + (t1 - t0) * f, y_ - 0.014, 0.15);
              B(a[0], a[1], a[2], b[0], b[1], b[2], 0.009, H0, 1);
            }
            if (Zt(t, 2) === 0) {
              const m_ = (t0 + t1) / 2,
                a = q_(m_, y_ - 0.035, -0.21),
                b = q_(m_, y_ - 0.035, 0.21);
              B(a[0], a[1], a[2], b[0], b[1], b[2], 0.02, H0, 1);
              for (const s_ of [-0.19, 0.19]) {
                const e_ = q_(m_, y_ - 0.05, s_);
                B(e_[0], e_[1], e_[2], e_[0], n.slab(ci, cj) || g, e_[2], eo, H0, 1);
              }
            }
          }
        }
        const at = g - (H ? 0.3 : 0.2) - u0;
        for (let et = _t(L, 7); et <= _t(O, 7); et++)
          for (const Mt of [1, 5]) {
            const xt = et * 7 + Mt;
            if (xt < L || xt > O || n.h(et, l * 2 + Mt, 703) >= 0.8) continue;
            const kt = (xt + 0.5) * 1.2,
              Bt = l * 7,
              Ot = Bt * 1.2 + 0.42 / 2 + 0.14;
            let Kt = (Bt + 7) * 1.2 - 0.42 / 2 - 0.14;
            for (let Rt = Bt + 1; Rt < Bt + 7; Rt++) {
              const gt = i === 0 ? xt : Rt,
                Ut = i === 0 ? Rt : xt,
                t0 = i === 0 ? n.edge(gt, Ut, 0) : n.edge(gt, Ut, 1);
              if (!pt(n.kind(gt, Ut)) || t0 !== n0) {
                Kt = Rt * 1.2 - 0.26 / 2 - 0.12;
                break;
              }
            }
            if (Kt - Ot < 2) continue;
            const Et = (Rt, gt) => (i === 0 ? [kt, gt, Rt] : [Rt, gt, kt]),
              [Nt, , Xt] = Et(Ot, at),
              [It, , zt] = Et(Kt, at);
            B(Nt, at, Xt, It, at, zt, u0, Oo, h);
            const [f0, , s0] = Et(W, at);
            (B(f0, v + K, s0, f0, at, s0, u0, Oo, h),
              o(f0, v, s0, Fo, 1, K * 1.3, 0, h, Math.round(f0 * 31 + s0 * 17)),
              o(Nt, at, Xt, ao, i === 0 ? 2 : 0, u0 * 1.3, 0.03, h, 1),
              o(It, at, zt, ao, i === 0 ? 2 : 0, u0 * 1.3, 0.03, h, 2));
            for (const Rt of [0.3, 0.65]) {
              const [gt, , Ut] = Et(Ot + (Kt - Ot) * Rt, at);
              B(gt, at + u0, Ut, gt, g, Ut, eo, H0, 1);
            }
            for (const Rt of [0.18, 0.5, 0.82]) {
              const gt = Ot + (Kt - Ot) * Rt;
              if (Math.abs(gt - W) < 0.4) continue;
              const [Ut, , t0] = Et(gt, at),
                Jt = Math.round(Ut * 101) ^ Math.round(t0 * 211);
              (o(Ut, at - u0, t0, Eo, 1, 0.03, 0, h, Jt),
                n.h(Jt, 7, 715) < 0.025 && (C(Ut, at - u0 - 0.06, t0, 1.5 + 4.5 * n.h(Jt, 8, 715), Jt), m(Ut, t0, 0.4 + 0.6 * n.h(Jt, 9, 715), Jt % 997)));
            }
          }
      });
    }
  }
  for (let i = Y; i <= Z; i++)
    for (let c = tt; c <= I; c++) {
      const E = n.blockAt(c * 28, i * 28);
      if (E.type !== o0 && E.type !== O0) continue;
      const l = E.zone.axis,
        P = go(E.type),
        w = P - 0.022,
        y = P - G0(P) - 0.02;
      for (let S = 0; S < 28 / 7; S++) {
        const W = (l === 0 ? i : c) * 4 + S;
        if (n.h(W, l, 727) >= 0.85) continue;
        const T = (l === 0 ? i * 28 + S * 7 : c * 28 + S * 7) + 3.5,
          M = T * 1.2 + 0.17,
          h = l === 0 ? c * 28 : i * 28,
          L = (g) => {
            const H = l === 0 ? g : Math.floor(M / 1.2),
              K = l === 0 ? Math.floor(M / 1.2) : g;
            return g >= h && g < h + 28 && pt(n.kind(H, K));
          };
        let O = NaN;
        for (let g = h; g <= h + 28; g++) {
          const H = g < h + 28 && L(g);
          if (
            (H && isNaN(O) && (O = g),
            (!H || (g > O && !isNaN(O) && (l === 0 ? n.edge(g, Math.floor(M / 1.2), 1) : n.edge(Math.floor(M / 1.2), g, 0)) === mt)) && !isNaN(O))
          ) {
            const K = g - 1,
              v = (at, et) => (l === 0 ? [at, et, M] : [M, et, at]),
              ot = (at) => {
                const et = l === 0 ? at : Math.floor(M / 1.2),
                  Mt = l === 0 ? Math.floor(M / 1.2) : at,
                  xt = l === 0 ? n.kind(at - 1, Mt) : n.kind(et, at - 1),
                  kt = l === 0 ? n.edge(at, Mt, 1) : n.edge(et, at, 0);
                return !pt(xt) || kt === mt;
              },
              F = ot(O),
              X = ot(K + 1);
            let N = O * 1.2 + (F ? 0.26 / 2 : 0.35);
            const ct = (K + 1) * 1.2 - (X ? 0.26 / 2 : 0.35);
            for (let at = O + 1; at <= K; at++) {
              if (Zt(at, 7) !== 0) continue;
              const et = at * 1.2,
                Mt = et - 0.42 / 2 - 0.016,
                xt = et + 0.42 / 2 + 0.016,
                [kt, , Bt] = v(N, w),
                [Ot, , Kt] = v(Mt, w),
                [Et, , Nt] = v(xt, w);
              (B(kt, w, Bt, Ot, w, Kt, Yt, $t, 1),
                B(Ot, w, Kt, Ot, y, Kt, Yt, $t, 1),
                B(Ot, y, Kt, Et, y, Nt, Yt, $t, 1),
                B(Et, y, Nt, Et, w, Nt, Yt, $t, 1),
                (N = xt));
            }
            const [dt, , rt] = v(N, w),
              [lt, , Lt] = v(ct, w);
            ct > N && B(dt, w, rt, lt, w, Lt, Yt, $t, 1);
            for (const [at, et, Mt] of [
              [F, O * 1.2, 1],
              [X, (K + 1) * 1.2, -1],
            ])
              if (at) {
                const [xt, , kt] = v(et + Mt * 0.19, w - 0.035);
                o(xt, w - 0.035, kt, fo, l === 0 ? 0 : 2, 0.06, 0.1, 1, W * 3 + O);
              } else {
                const [xt, , kt] = v(et + Mt * 0.35, w);
                B(xt, w, kt, xt, P + 0.01, kt, Yt, $t, 1);
              }
            O = H ? g : NaN;
          }
        }
      }
    }
  for (const i of n.fixtures(s - 1, r - 1, f + 2, _ + 2)) {
    if (i.kind !== 0 || !pt(n.kind(i.i, i.j))) continue;
    const c = n.blockAt(i.i, i.j);
    if (c.type !== o0 && c.type !== O0) continue;
    const E = c.zone.axis,
      l = Math.floor(E === 0 ? i.j / 7 : i.i / 7);
    if (n.h(l, E, 727) >= 0.85) continue;
    const P = 3.3 - 0.022,
      w = E === 0 ? i.x - 0.5 : i.x,
      y = E === 0 ? i.z : i.z - 0.5;
    E === 0 ? B(w, P, i.z + 0.17, w, P, i.z + 0.05, Yt * 0.8, $t, 1) : B(i.x + 0.17, P, y, i.x + 0.05, P, y, Yt * 0.8, $t, 1);
  }
  for (let i = _t(r, 7) - 1; i <= _t(r + _, 7) + 1; i++)
    for (let c = _t(s, 7) - 1; c <= _t(s + f, 7) + 1; c++) {
      const E = c * 7 + 3,
        l = i * 7 + 3,
        P = n.kind(E, l);
      if (!pt(P)) continue;
      const w = P === 2 ? 5.6 : 3.3,
        y = (c * 7919) ^ (i * 104729);
      if (n.h(c, i, 715) < 0.22) {
        const M = (c * 7 + 0.9 + 5.2 * n.h(c, i, 716)) * 1.2,
          h = (i * 7 + 0.9 + 5.2 * n.h(c, i, 717)) * 1.2;
        pt(n.kind(Math.floor(M / 1.2), Math.floor(h / 1.2))) && m(M, h, 0.35 + 1.9 * n.h(c, i, 718) ** 1.6, y % 991);
      }
      if (n.h(c, i, 720) < 0.09) {
        const M = (c * 7 + 2 + 3 * n.h(c, i, 721)) * 1.2,
          h = (i * 7 + 2 + 3 * n.h(c, i, 722)) * 1.2;
        pt(n.kind(Math.floor(M / 1.2), Math.floor(h / 1.2))) &&
          (o(M, 0.004, h, No, 0, 0.16, 0, 2, y), n.h(c, i, 723) < 0.45 && m(M, h, 0.5 + 0.8 * n.h(c, i, 724), (y + 3) % 991));
      }
      const S = c * 7,
        W = i * 7,
        T = n.post(S, W);
      if (T >= 2 && n.h(c, i, 725) < 0.07) {
        const M = Math.floor(n.h(c, i, 726) * 4),
          h = M === 0 ? 1 : M === 1 ? -1 : 0,
          L = M === 2 ? 1 : M === 3 ? -1 : 0,
          O = x0(T) / 2,
          g = (n.h(c, i, 727) < 0.5 ? -1 : 1) * Math.min(O - 0.03, 0.42 / 2 + r0 + 0.05 + 0.06 * n.h(c, i, 728)),
          H = S * 1.2 + h * (O + 0.07 + r0) + (L ? g : 0),
          K = W * 1.2 + L * (O + 0.07 + r0) + (h ? g : 0);
        if (pt(n.kind(Math.floor(H / 1.2), Math.floor(K / 1.2)))) {
          const v = n.slab(Math.floor(H / 1.2), Math.floor(K / 1.2)) || w;
          B(H, 0, K, H, v + 0.02, K, r0, To, 2);
          for (let ot = 0.9; ot < v - 0.4; ot += 1.25) o(H, ot, K, b0, 1, r0 * 1.25, 0.04, 2, y + Math.round(ot * 10));
          (o(H, 0.01, K, z0, 1, r0 * 1.5, 0.02, 2, y + 1),
            o(H, v - 0.02, K, z0, 1, r0 * 1.5, 0.02, 2, y + 2),
            n.h(c, i, 729) < 0.45 && m(H + h * 0.4, K + L * 0.4, 0.4 + 0.5 * n.h(c, i, 730), (y + 5) % 991),
            n.h(c, i, 731) < 0.3 && C(H + h * (r0 + 0.01), v - 0.3, K + L * (r0 + 0.01), 1.2 + 3 * n.h(c, i, 732), y + 9));
        }
      }
    }
  for (let i = r; i < r + _; i++)
    for (let c = s; c < s + f; c++) {
      const E = n.kind(c, i);
      if (pt(E) && n.h(c, i, 740) < 0.0035) {
        const l = (c + 0.3 + 0.4 * n.h(c, i, 741)) * 1.2,
          P = (i + 0.3 + 0.4 * n.h(c, i, 742)) * 1.2,
          w = E === 2 ? 5.6 : 3.3;
        (o(l, w, P, Uo, 1, 0.006, 0.03 + 0.11 * n.h(c, i, 743), 1, c * 31 + i),
          C(l, w - 0.04 - 0.1 * n.h(c, i, 743), P, 2 + 7 * n.h(c, i, 744), c * 7 + i * 13),
          n.h(c, i, 745) < 0.75 && m(l, P, 0.28 + 0.45 * n.h(c, i, 746), (c * 3 + i) % 991));
      }
      E === 3 &&
        n.h(c, i, 747) < 0.012 &&
        m((c + 0.35 + 0.3 * n.h(c, i, 748)) * 1.2, (i + 0.35 + 0.3 * n.h(c, i, 749)) * 1.2, 0.22 + 0.33 * n.h(c, i, 750), (c + i * 5) % 991);
    }
  for (let i = _t(r, 7) - 1; i <= _t(r + _, 7) + 1; i++)
    for (let c = _t(s, 7) - 1; c <= _t(s + f, 7) + 1; c++) {
      const E = c * 7 + 3,
        l = i * 7 + 3,
        P = _t(E, 28),
        w = _t(l, 28);
      if (n.kind(E, l) !== 1 || !n.marked(P, w)) continue;
      const y = n.bayOri(P, w),
        S = c * 7 * 1.2,
        W = i * 7 * 1.2;
      for (let T = 0; T < 3; T++) {
        const M = n.h(c * 3 + T, i, 832);
        if (M < 0.14) continue;
        const h = (T + 0.5) * 2.8 + (n.h(c * 3 + T, i, 833) - 0.5) * 0.12,
          L = 0.95 + (M > 0.95 ? 0.4 : 0),
          O = y === 0 ? S + h : S + L,
          g = y === 0 ? W + L : W + h;
        pt(n.kind(Math.floor(O / 1.2), Math.floor(g / 1.2))) &&
          o(O, 0.055, g, So, y === 0 ? 0 : 2, 0.9, M > 0.95 ? 0.25 : (n.h(c, i * 3 + T, 834) - 0.5) * 0.05, 9, c * 31 + i * 17 + T);
      }
    }
  for (let i = _t(r, 7) - 1; i <= _t(r + _, 7) + 1; i++)
    for (let c = _t(s, 7) - 1; c <= _t(s + f, 7) + 1; c++) {
      const E = c * 7,
        l = i * 7;
      if (n.post(E, l) < 2 || n.h(c, i, 840) > 0.07) continue;
      const P = 1 + Math.floor(n.h(c, i, 841) * 3),
        w = n.h(c, i, 842) < 0.5 ? -1 : 1,
        y = n.h(c, i, 843) < 0.5 ? -1 : 1;
      for (let S = 0; S < P; S++) {
        const W = E * 1.2 + w * (0.75 + 0.45 * S + 0.1 * n.h(c + S, i, 844)),
          T = l * 1.2 + y * (0.7 + 0.3 * n.h(c, i + S, 845));
        pt(n.kind(Math.floor(W / 1.2), Math.floor(T / 1.2))) &&
          o(W, 0, T, Vo, n.h(c + S, i, 846) < 0.12 ? 1 : 0, 0.12, n.h(c, i + S, 847) * 6.28, 11, c * 7 + i * 3 + S);
      }
    }
  const j = y0 * 28 * 1.2,
    ut = (k0 * 28 + 25) * 1.2;
  for (let i = r; i < r + _; i++)
    for (let c = s; c < s + f; c++)
      if (!(n.kind(c, i) !== 3 || ((i === c0 || i === c0 + 1) && _t(i, 28) === P0 && _t(c, 28) >= y0 && _t(c, 28) <= k0)))
        for (const l of [0, 1])
          for (const P of [1, -1]) {
            const w = (F, X) => {
              const N = l === 0 ? n.edge(F, P > 0 ? X + 1 : X, 0) : n.edge(P > 0 ? F + 1 : F, X, 1);
              return N === mt || q0(N);
            };
            if (!w(c, i)) continue;
            const y = l === 0 ? i : c,
              S = n.h(y, l, 765) < 0.5 ? 1 : -1,
              W = P === S,
              T = (F, X) => n.h(_t(l === 0 ? F : X, 28), y * 2 + l, W ? 760 : 763) < (W ? 0.72 : 0.5);
            if (!T(c, i)) continue;
            const M = (F, X, N, ct) =>
                n.kind(F, X) !== 3 || (l === 0 ? n.edge(Math.max(F, N), X, 1) : n.edge(F, Math.max(X, ct), 0)) !== n0 ? !1 : w(F, X) && T(F, X),
              h = l === 0 ? [c - 1, i] : [c, i - 1],
              L = l === 0 ? [c + 1, i] : [c, i + 1],
              O = l === 0 ? c * 1.2 : i * 1.2,
              g = O + 1.2,
              H = M(h[0], h[1], c, i),
              K = M(L[0], L[1], c, i),
              v = l === 0 ? (P > 0 ? (i + 1) * 1.2 - 0.26 / 2 : i * 1.2 + 0.26 / 2) : P > 0 ? (c + 1) * 1.2 - 0.26 / 2 : c * 1.2 + 0.26 / 2,
              ot = (F, X, N) => (l === 0 ? [F, X, N] : [N, X, F]);
            if (W) {
              const F = n.h(y, l, 761) < 0.5 ? 0.017 : 0.03,
                X = 2.7 - 0.1 - F,
                N = n.h(y, l, 762) < 0.6 ? 1 : 3,
                ct = v - P * (0.05 + F),
                dt = H ? O : O + 0.25,
                rt = K ? g : g - 0.25,
                [lt, , Lt] = ot(dt, X, ct),
                [at, , et] = ot(rt, X, ct);
              if (
                (B(lt, X, Lt, at, X, et, F, Qt, N),
                H || (B(lt, X, Lt, lt, 2.7 + 0.02, Lt, F, Qt, N), o(lt, X, Lt, d0, 1, F * 1.25, 0, N, c * 3 + i)),
                K || (B(at, X, et, at, 2.7 + 0.02, et, F, Qt, N), o(at, X, et, d0, 1, F * 1.25, 0, N, c * 5 + i)),
                Zt(l === 0 ? c : i, 2) === 0)
              ) {
                const [Mt, , xt] = ot(O + 0.6, X, ct);
                o(Mt, X, xt, b0, l === 0 ? 0 : 2, F * 1.4, 0.03, 1, c * 11 + i);
              }
              if (n.h(y, l, 764) < 0.45) {
                const Mt = n.h(y, l, 766) < 0.5 ? 0.013 : 0.021,
                  xt = X - F - 0.055 - Mt,
                  kt = n.h(y, l, 767) < 0.5 ? 2 : 3,
                  Bt = v - P * (0.05 + Mt),
                  Ot = H ? O : O + 0.4,
                  Kt = K ? g : g - 0.4,
                  [Et, , Nt] = ot(Ot, xt, Bt),
                  [Xt, , It] = ot(Kt, xt, Bt);
                if (
                  (B(Et, xt, Nt, Xt, xt, It, Mt, Qt, kt),
                  H || (B(Et, xt, Nt, Et, 2.7 + 0.02, Nt, Mt, Qt, kt), o(Et, xt, Nt, d0, 1, Mt * 1.25, 0, kt, c * 7 + i)),
                  K || (B(Xt, xt, It, Xt, 2.7 + 0.02, It, Mt, Qt, kt), o(Xt, xt, It, d0, 1, Mt * 1.25, 0, kt, c * 9 + i)),
                  Zt(l === 0 ? c : i, 2) === 0)
                ) {
                  const [zt, , f0] = ot(O + 0.6, xt, Bt);
                  o(zt, xt, f0, b0, l === 0 ? 0 : 2, Mt * 1.4, 0.03, 1, c * 17 + i);
                }
              }
            } else {
              const F = 2.4000000000000004,
                X = v - P * (0.022 + Yt),
                N = H ? O : O + 0.3,
                ct = K ? g : g - 0.3,
                [dt, , rt] = ot(N, F, X),
                [lt, , Lt] = ot(ct, F, X);
              if (
                (B(dt, F, rt, lt, F, Lt, Yt, $t, 1),
                H || B(dt, F, rt, dt, 2.7 + 0.01, rt, Yt, $t, 1),
                K || B(lt, F, Lt, lt, 2.7 + 0.01, Lt, Yt, $t, 1),
                Zt(l === 0 ? c : i, 3) === 1)
              ) {
                const [at, , et] = ot(O + 0.6, F, v - P * 0.026);
                o(at, F, et, fo, l === 0 ? 2 : 0, 0.06, 0.1, 1, c * 19 + i * 7);
              }
            }
          }
  for (let i = Math.max(r, c0); i <= Math.min(r + _ - 1, c0 + 1); i++)
    for (let c = s; c < s + f; c++) {
      const E = k0 * 28 + 24;
      if (i !== c0 + 1 || n.kind(c, i) !== 3 || _t(i, 28) !== P0 || _t(c, 28) < y0 || c > E) continue;
      const l = c * 1.2,
        P = l + 1.2,
        w = Math.min(1, Math.max(0, (l + 1.2 / 2 - j) / (ut - j))),
        y = (c0 + 2) * 1.2 - 0.26 / 2,
        S = c0 * 1.2 + 0.26 / 2,
        W = 7;
      for (let T = 0; T < W; T++) {
        const M = T === 0 ? -1 : 0.06 + 0.13 * T + 0.05 * (n.h(T, 1, 770) - 0.5);
        if (w < M) continue;
        const h = T >= 5,
          L = h ? 0.09 + 0.05 * (T - 5) : 0.022 + 0.012 * T,
          O = h ? 0 : T % 3,
          g = h ? 0 : Math.floor(T / 3),
          H = h ? 2.7 - 0.32 - (T - 5) * 0.34 : 2.7 - 0.09 - L - O * 0.13,
          K = h ? S + 0.07 + L : y - 0.06 - L - g * 0.16,
          v = h ? 4 : T % 2 ? 1 : 3,
          ot = Math.floor((j + M * (ut - j)) / 1.2),
          F = T > 0 && c === ot,
          X = F ? l + 1.2 / 2 : l,
          N = c === E && (h || H - L < 2.13 + 0.1),
          ct = l + 0.22 + (h ? 0.4 * (T - 5) : 0.2),
          dt = (rt) => !N || rt < ct - 0.12;
        if (c === E)
          if (N) (B(X, H, K, ct, H, K, L, h ? K0 : Qt, v), B(ct, H, K, ct, 2.7 + 0.02, K, L, h ? K0 : Qt, v), o(ct, H, K, d0, 1, L * 1.22, 0, v, T + 60));
          else {
            const rt = P - 0.13;
            (B(X, H, K, rt - 0.004, H, K, L, h ? K0 : Qt, v), o(rt - 0.02, H, K, z0, 0, L * 1.45, 0.03, h ? 9 : 1, T + 70));
          }
        else B(X, H, K, P, H, K, L, h ? K0 : Qt, v);
        (F && (B(X, H, K, X, 2.7 + 0.02, K, L, h ? K0 : Qt, v), o(X, H, K, d0, 1, L * 1.22, 0, v, T)),
          Zt(c, 2) === T % 2 && dt(l + 1.2 / 2) && o(l + 1.2 / 2, H, K, h ? co : b0, 0, L * (h ? 1.28 : 1.4), h ? 0.12 : 0.03, v, c * 13 + T),
          !h &&
            Zt(c * 7 + T * 3, 5) === 0 &&
            n.h(c, T, 771) < 0.15 + 0.7 * w &&
            dt(l + 0.3 + 0.6 * n.h(c, T, 772)) &&
            o(l + 0.3 + 0.6 * n.h(c, T, 772), H, K - L - 0.02, vo, 3, 0.05 + 0.03 * n.h(c, T, 773), 0.06, 1, c * 17 + T),
          h &&
            Zt(c, 6) === T - 5 &&
            n.h(c, T, 774) < 0.6 &&
            dt(l + 1.2 / 2) &&
            o(l + 1.2 / 2, H, K + L + 0.05, Do, 2, 0.12 + 0.06 * (T - 5), 0.12, 0, c * 19 + T),
          h &&
            n.h(c, T, 775) < 0.05 + 0.05 * w &&
            dt(l + 1.2 * n.h(c, T, 776)) &&
            (C(l + 1.2 * n.h(c, T, 776), H - L - 0.01, K, 0.6 + 2.5 * n.h(c, T, 777), c * 23 + T),
            m(l + 1.2 * n.h(c, T, 776), K + 0.2, 0.25 + 0.3 * n.h(c, T, 778), (c + T) % 991)));
      }
      Zt(c, 2) === 0 && B(l + 0.1, 2.7 - 0.09, y - 0.05, l + 0.1, 2.7, y - 0.05, eo * 2, H0, 1);
    }
  return u;
}
const jo = [
    [0.42, 0.075, 0.055],
    [0.56, 0.57, 0.57],
    [0.075, 0.072, 0.07],
    [0.36, 0.37, 0.37],
    [0.27, 0.33, 0.29],
    [0.72, 0.55, 0.25],
    [0.78, 0.78, 0.79],
    [0.86, 0.84, 0.79],
    [0.5, 0.08, 0.06],
    [0.36, 0.35, 0.33],
    [0.62, 0.5, 0.1],
    [0.72, 0.2, 0.05],
  ],
  Wo = new Set([1, 5, 6]);
class mo {
  pos = [];
  nrm = [];
  tint = [];
  vamb = [];
  idx = [];
  v(s, r, f, _, u, p, b, R) {
    return (this.pos.push(s, r, f), this.nrm.push(_, u, p), this.tint.push(b[0], b[1], b[2]), this.vamb.push(R[0], R[1], R[2]), this.pos.length / 3 - 1);
  }
  out() {
    return {
      pos: new Float32Array(this.pos),
      nrm: new Float32Array(this.nrm),
      tint: new Float32Array(this.tint),
      vamb: new Float32Array(this.vamb),
      idx: new Uint32Array(this.idx),
    };
  }
}
function Ao(n, s, r) {
  const f = Math.hypot(n, s, r) || 1;
  ((n /= f), (s /= f), (r /= f));
  let _ = 0,
    u = 1,
    p = 0;
  Math.abs(s) > 0.9 && ((_ = 1), (u = 0));
  let b = u * r - p * s,
    R = p * n - _ * r,
    A = _ * s - u * n;
  const $ = Math.hypot(b, R, A);
  return (
    (b /= $),
    (R /= $),
    (A /= $),
    [
      [b, R, A],
      [s * A - r * R, r * b - n * A, n * R - s * b],
    ]
  );
}
function t1(n, s, r, f) {
  const _ = new mo(),
    u = new mo();
  let p = 0;
  const b = (o) => (Wo.has(o) ? u : _),
    R = (o, C) => {
      const m = jo[o],
        U = 0.86 + 0.24 * r(C),
        tt = (r(C + 7) - 0.5) * 0.06;
      return [m[0] * U * (1 + tt), m[1] * U, m[2] * U * (1 - tt)];
    },
    A = (o, C, m, U, tt, I, Y, Z, j, ut, i, c = !1, E = Y) => {
      const l = b(j),
        P = Math.hypot(U - o, tt - C, I - m);
      if (P < 1e-4) return;
      const [w, y] = Ao(U - o, tt - C, I - m),
        S = R(j, ut),
        W = Math.max(1, Math.ceil(P / i)),
        T = l.pos.length / 3;
      for (let M = 0; M <= W; M++) {
        const h = M / W,
          L = o + (U - o) * h,
          O = C + (tt - C) * h,
          g = m + (I - m) * h,
          H = Y + (E - Y) * h,
          K = Math.abs(tt - C) < P * 0.5;
        p++;
        let v, ot;
        if (K) {
          const F = Math.min(O + H + 0.02, f(L, g) - 0.025);
          ((v = s(L, F, g, 0, 1, 0)), (ot = s(L, O - H - 0.02, g, 0, -1, 0)));
        } else ((v = s(L + 0.15, O, g, 1, 0, 0)), (ot = s(L - 0.15, O, g, -1, 0, 0)));
        for (let F = 0; F < Z; F++) {
          const X = (F / Z) * Math.PI * 2,
            N = Math.cos(X),
            ct = Math.sin(X),
            dt = w[0] * N + y[0] * ct,
            rt = w[1] * N + y[1] * ct,
            lt = w[2] * N + y[2] * ct,
            Lt = K ? 0.5 + 0.5 * rt : 0.5 + 0.5 * dt,
            at = 1 - Lt;
          l.v(L + dt * H, O + rt * H, g + lt * H, dt, rt, lt, S, [v[0] * Lt + ot[0] * at, v[1] * Lt + ot[1] * at, v[2] * Lt + ot[2] * at]);
        }
      }
      for (let M = 0; M < W; M++)
        for (let h = 0; h < Z; h++) {
          const L = T + M * Z + h,
            O = T + M * Z + ((h + 1) % Z),
            g = L + Z,
            H = O + Z;
          l.idx.push(L, g, O, O, g, H);
        }
      if (c) {
        const M = 1 / P,
          h = (U - o) * M,
          L = (tt - C) * M,
          O = (I - m) * M;
        for (const [g, H, K, v, ot] of [
          [o, C, m, -1, Y],
          [U, tt, I, 1, E],
        ]) {
          const F = s(g, H - 0.05, K, 0, -1, 0),
            X = s(g, Math.min(H + 0.05, f(g, K) - 0.025), K, 0, 1, 0),
            N = [(F[0] + X[0]) / 2, (F[1] + X[1]) / 2, (F[2] + X[2]) / 2],
            ct = l.v(g, H, K, h * v, L * v, O * v, S, N),
            dt = [];
          for (let rt = 0; rt < Z; rt++) {
            const lt = (rt / Z) * Math.PI * 2,
              Lt = Math.cos(lt),
              at = Math.sin(lt);
            dt.push(l.v(g + (w[0] * Lt + y[0] * at) * ot, H + (w[1] * Lt + y[1] * at) * ot, K + (w[2] * Lt + y[2] * at) * ot, h * v, L * v, O * v, S, N));
          }
          for (let rt = 0; rt < Z; rt++) v > 0 ? l.idx.push(ct, dt[rt], dt[(rt + 1) % Z]) : l.idx.push(ct, dt[(rt + 1) % Z], dt[rt]);
        }
      }
    },
    $ = (o, C, m, U, tt, I) => {
      const Y = b(tt),
        Z = R(tt, I),
        j = s(o, C - U - 0.02, m, 0, -1, 0),
        ut = s(o, Math.min(C + U + 0.02, f(o, m) - 0.025), m, 0, 1, 0),
        i = Y.pos.length / 3,
        c = 14,
        E = 8;
      for (let l = 0; l <= E; l++) {
        const P = (l / E) * Math.PI,
          w = Math.cos(P),
          y = Math.sin(P);
        for (let S = 0; S < c; S++) {
          const W = (S / c) * Math.PI * 2,
            T = Math.cos(W) * y,
            M = Math.sin(W) * y,
            h = 0.5 + 0.5 * w;
          Y.v(o + T * U, C + w * U, m + M * U, T, w, M, Z, [ut[0] * h + j[0] * (1 - h), ut[1] * h + j[1] * (1 - h), ut[2] * h + j[2] * (1 - h)]);
        }
      }
      for (let l = 0; l < E; l++)
        for (let P = 0; P < c; P++) {
          const w = i + l * c + P,
            y = i + l * c + ((P + 1) % c);
          Y.idx.push(w, y, w + c, y, y + c, w + c);
        }
    },
    G = (o, C, m, U, tt, I, Y, Z) => {
      const j = b(Y),
        ut = R(Y, Z),
        i = s(o, C - tt / 2 - 0.02, m, 0, -1, 0),
        c = C < 0.5 ? s(o, C + tt / 2 + 0.02, m, 0, 1, 0) : i,
        E = [
          [
            [1, 0, 0],
            [0, 1, 0],
            [0, 0, 1],
          ],
          [
            [-1, 0, 0],
            [0, 1, 0],
            [0, 0, -1],
          ],
          [
            [0, 1, 0],
            [0, 0, 1],
            [1, 0, 0],
          ],
          [
            [0, -1, 0],
            [0, 0, -1],
            [1, 0, 0],
          ],
          [
            [0, 0, 1],
            [1, 0, 0],
            [0, 1, 0],
          ],
          [
            [0, 0, -1],
            [-1, 0, 0],
            [0, 1, 0],
          ],
        ];
      for (const [l, P, w] of E) {
        const y = 0.5 + 0.5 * l[1],
          S = [c[0] * y + i[0] * (1 - y), c[1] * y + i[1] * (1 - y), c[2] * y + i[2] * (1 - y)],
          W = o + (l[0] * U) / 2,
          T = C + (l[1] * tt) / 2,
          M = m + (l[2] * I) / 2,
          h = Math.abs(P[0] * U + P[1] * tt + P[2] * I) / 2,
          L = Math.abs(w[0] * U + w[1] * tt + w[2] * I) / 2,
          O = [];
        for (const [g, H] of [
          [-1, -1],
          [1, -1],
          [1, 1],
          [-1, 1],
        ])
          O.push(j.v(W + P[0] * h * g + w[0] * L * H, T + P[1] * h * g + w[1] * L * H, M + P[2] * h * g + w[2] * L * H, l[0], l[1], l[2], ut, S));
        j.idx.push(O[0], O[1], O[2], O[0], O[2], O[3]);
      }
    };
  for (const o of n.pipes) {
    const C = Math.round(o.x0 * 13 + o.z0 * 7 + o.y0 * 3),
      m = o.kind === H0 ? 4 : o.kind === $t ? 9 : o.kind === K0 ? 24 : o.r > 0.05 ? 20 : 12;
    A(o.x0, o.y0, o.z0, o.x1, o.y1, o.z1, o.r, m, o.paint, C, o.kind === H0 ? 9 : o.kind === To ? 1 : 1.25);
  }
  const D = (o, C) =>
      o.axis === 0
        ? [o.x - C / 2, o.y, o.z, o.x + C / 2, o.y, o.z]
        : o.axis === 1
          ? [o.x, o.y - C / 2, o.z, o.x, o.y + C / 2, o.z]
          : [o.x, o.y, o.z - C / 2, o.x, o.y, o.z + C / 2],
    B = (o) => (o === 0 ? [1, 0, 0] : o === 1 ? [-1, 0, 0] : o === 2 ? [0, 0, 1] : [0, 0, -1]);
  for (const o of n.fits)
    switch (o.kind) {
      case co: {
        const [C, m, U, tt, I, Y] = D(o, o.s);
        (A(C, m, U, tt, I, Y, o.r, 20, o.paint, o.id, 9, !0),
          G(
            o.x + (o.axis === 2 ? o.r * 1.05 : 0),
            o.y,
            o.z + (o.axis === 0 ? o.r * 1.05 : 0),
            o.axis === 0 ? 0.03 : 0.02,
            0.02,
            o.axis === 2 ? 0.03 : 0.02,
            1,
            o.id + 1,
          ));
        break;
      }
      case z0:
      case ao:
      case b0: {
        const [C, m, U, tt, I, Y] = D(o, o.s);
        A(C, m, U, tt, I, Y, o.r, 20, o.kind === b0 ? 1 : o.paint, o.id, 9, !0);
        break;
      }
      case d0:
      case Fo:
        $(o.x, o.y, o.z, o.r, o.paint, o.id);
        break;
      case Eo: {
        (A(o.x, o.y, o.z, o.x, o.y - 0.028, o.z, 0.011, 6, 5, o.id, 9, !0), A(o.x, o.y - 0.028, o.z, o.x, o.y - 0.04, o.z, 0.0085, 6, 5, o.id, 9, !0));
        for (const C of [-1, 1]) G(o.x + C * 0.009, o.y - 0.05, o.z, 0.003, 0.022, 0.006, 5, o.id + C);
        A(o.x, o.y - 0.06, o.z, o.x, o.y - 0.063, o.z, 0.016, 10, 6, o.id, 9, !0);
        break;
      }
      case vo: {
        const [C, , m] = B(o.axis),
          U = o.x + C * 0.07,
          tt = o.z + m * 0.07,
          I = o.y + 0.06;
        (A(o.x, o.y, o.z, o.x, I, o.z, 0.007, 6, 5, o.id, 9, !0),
          A(o.x, I, o.z, U - C * o.r * 0.3, I, tt - m * o.r * 0.3, 0.007, 6, 5, o.id, 9),
          A(U - C * 0.02, I, tt - m * 0.02, U + C * 0.012, I, tt + m * 0.012, o.r, 16, 2, o.id, 9, !0),
          A(U + C * 0.012, I, tt + m * 0.012, U + C * 0.014, I, tt + m * 0.014, o.r * 0.86, 16, 7, o.id, 9, !0));
        const Y = -0.8 + 1.9 * ((o.id * 0.618) % 1);
        G(
          U + C * 0.016 + m * Math.cos(Y) * o.r * 0.3,
          I + Math.sin(Y) * o.r * 0.3,
          tt + m * 0.016 + C * Math.cos(Y) * o.r * 0.3,
          C ? 0.003 : Math.abs(Math.cos(Y)) * o.r * 0.6 + 0.003,
          Math.abs(Math.sin(Y)) * o.r * 0.6 + 0.003,
          m ? 0.003 : Math.abs(Math.cos(Y)) * o.r * 0.6 + 0.003,
          2,
          o.id + 3,
        );
        break;
      }
      case Do: {
        const [C, , m] = B(o.axis),
          U = o.x + C * 0.12,
          tt = o.z + m * 0.12;
        (A(o.x, o.y, o.z, U, o.y, tt, 0.03, 10, 4, o.id, 9, !0), A(U, o.y, tt, U + C * 0.08, o.y, tt + m * 0.08, 0.008, 6, 1, o.id, 9));
        const I = U + C * 0.07,
          Y = tt + m * 0.07,
          [Z, j] = Ao(C, 0, m),
          ut = 14;
        for (let i = 0; i < ut; i++) {
          const c = (i / ut) * Math.PI * 2,
            E = ((i + 1) / ut) * Math.PI * 2;
          A(
            I + (Z[0] * Math.cos(c) + j[0] * Math.sin(c)) * o.r,
            o.y + (Z[1] * Math.cos(c) + j[1] * Math.sin(c)) * o.r,
            Y + (Z[2] * Math.cos(c) + j[2] * Math.sin(c)) * o.r,
            I + (Z[0] * Math.cos(E) + j[0] * Math.sin(E)) * o.r,
            o.y + (Z[1] * Math.cos(E) + j[1] * Math.sin(E)) * o.r,
            Y + (Z[2] * Math.cos(E) + j[2] * Math.sin(E)) * o.r,
            0.011,
            6,
            8,
            o.id,
            9,
          );
        }
        for (let i = 0; i < 3; i++) {
          const c = (i / 3) * Math.PI * 2 + 0.3;
          A(
            I,
            o.y,
            Y,
            I + (Z[0] * Math.cos(c) + j[0] * Math.sin(c)) * o.r,
            o.y + (Z[1] * Math.cos(c) + j[1] * Math.sin(c)) * o.r,
            Y + (Z[2] * Math.cos(c) + j[2] * Math.sin(c)) * o.r,
            0.006,
            5,
            8,
            o.id,
            9,
          );
        }
        break;
      }
      case No: {
        G(o.x, o.y, o.z, o.r * 2, 0.008, o.r * 2, 2, o.id);
        for (let C = -2; C <= 2; C++) G(o.x + C * o.r * 0.36, o.y + 0.005, o.z, 0.012, 0.004, o.r * 1.8, 2, o.id + C);
        break;
      }
      case Uo:
        A(o.x, o.y, o.z, o.x, o.y - o.s, o.z, o.r, 5, 7, o.id, 9, !0, o.r * 0.45);
        break;
      case fo:
        G(o.x, o.y, o.z, o.axis === 0 ? 0.05 : 0.11, 0.11, o.axis === 0 ? 0.11 : 0.05, 1, o.id);
        break;
      case So: {
        const C = o.r,
          m = o.s,
          U = Math.cos(m),
          tt = Math.sin(m),
          I = o.axis === 0,
          Y = (Z) => (I ? [o.x + Z * U, o.z + Z * tt] : [o.x + Z * tt, o.z + Z * U]);
        for (let Z = -3; Z <= 2; Z++) {
          const [j, ut] = Y(((Z + 0.5) * C) / 3),
            i = C / 3 - 0.004;
          G(j, 0.055, ut, I ? i : 0.16, 0.11, I ? 0.16 : i, (Z === -3 || Z === 2) && o.id % 3 !== 0 ? 10 : 9, o.id + Z);
        }
        break;
      }
      case Vo: {
        if (o.axis === 1) {
          const C = Math.cos(o.s),
            m = Math.sin(o.s);
          (A(o.x - C * 0.2, 0.08, o.z - m * 0.2, o.x + C * 0.22, 0.03, o.z + m * 0.22, 0.1, 10, 11, o.id, 9, !0, 0.022),
            G(o.x - C * 0.24, 0.12, o.z - m * 0.24, 0.04, 0.3, 0.3, 2, o.id));
        } else
          (G(o.x, 0.012, o.z, 0.3, 0.024, 0.3, 2, o.id),
            A(o.x, 0.024, o.z, o.x, 0.2, o.z, 0.11, 12, 11, o.id, 9, !1, 0.075),
            A(o.x, 0.2, o.z, o.x, 0.29, o.z, 0.075, 12, 7, o.id, 9, !1, 0.055),
            A(o.x, 0.29, o.z, o.x, 0.46, o.z, 0.055, 12, 11, o.id, 9, !0, 0.016));
        break;
      }
    }
  return { paint: _.out(), metal: u.out(), rings: p };
}
const U0 = 8,
  i0 = 10.5,
  wo = 6,
  S0 = 4.4,
  o1 = [0.25, 0.25, 0.24],
  n1 = [0.38, 0.375, 0.365],
  Gt = [0.34, 0.335, 0.325],
  s1 = [0.33, 0.2, 0.15],
  zo = [0.62, 0.61, 0.57],
  e1 = [0.55, 0.56, 0.5],
  qo = new Float32Array(1),
  r1 = new Uint32Array(qo.buffer),
  jt = new Uint16Array(512),
  Wt = new Uint8Array(512);
for (let n = 0; n < 256; n++) {
  const s = n - 127;
  s < -27
    ? ((jt[n] = 0), (jt[n | 256] = 32768), (Wt[n] = Wt[n | 256] = 24))
    : s < -14
      ? ((jt[n] = 1024 >> (-s - 14)), (jt[n | 256] = (1024 >> (-s - 14)) | 32768), (Wt[n] = Wt[n | 256] = -s - 1))
      : s <= 15
        ? ((jt[n] = (s + 15) << 10), (jt[n | 256] = ((s + 15) << 10) | 32768), (Wt[n] = Wt[n | 256] = 13))
        : s < 128
          ? ((jt[n] = 31744), (jt[n | 256] = 64512), (Wt[n] = Wt[n | 256] = 24))
          : ((jt[n] = 31744), (jt[n | 256] = 64512), (Wt[n] = Wt[n | 256] = 13));
}
const Ro = (n) => {
    qo[0] = n;
    const s = r1[0],
      r = (s >> 23) & 511;
    return jt[r] + ((s & 8388607) >> Wt[r]);
  },
  L0 = (n, s, r) => {
    const f = Math.min(1, Math.max(0, (r - n) / (s - n)));
    return f * f * (3 - 2 * f);
  };
class M0 {
  pos = [];
  nrm = [];
  uv = [];
  tag = [];
  idx = [];
  quad(s, r, f, _ = 0) {
    const u = this.pos.length / 3;
    for (let p = 0; p < 4; p++) (this.pos.push(s[p][0], s[p][1], s[p][2]), this.nrm.push(r[0], r[1], r[2]), this.uv.push(f[p][0], f[p][1]), this.tag.push(_));
    this.idx.push(u, u + 1, u + 2, u, u + 2, u + 3);
  }
  out() {
    return {
      pos: new Float32Array(this.pos),
      nrm: new Float32Array(this.nrm),
      uv: new Float32Array(this.uv),
      tag: new Float32Array(this.tag),
      idx: new Uint32Array(this.idx),
    };
  }
}
function i1(n) {
  const s = performance.now(),
    r = new ho(n.ov),
    f = n.cx * 16,
    _ = n.cz * 16,
    u = r.region(f - U0, _ - U0, 16 + 2 * U0, 16 + 2 * U0),
    p = (t, e) => yo(u, t, e),
    b = (t, e) => Ho(u, t, e),
    R = (t, e) => Zo(u, t, e),
    A = (t, e) => io(u, t, e),
    $ = (t) => t === mt || t === a0 || q0(t),
    G = (t, e) => {
      const a = C0(u, t, e);
      return a >= 2 ? x0(a) : a === 1 ? 0.26 : 0;
    },
    D = u.fix.filter((t) => t.state !== 1),
    B = u.w,
    o = u.h,
    C = new Array(B * o),
    m = Math.ceil(i0 / 1.2);
  for (const t of D) {
    const e = t.i - u.i0,
      a = t.j - u.j0;
    for (let d = Math.max(0, a - m); d <= Math.min(o - 1, a + m); d++)
      for (let x = Math.max(0, e - m); x <= Math.min(B - 1, e + m); x++) (C[d * B + x] || (C[d * B + x] = [])).push(t);
  }
  const U = f * 1.2 - i0,
    tt = _ * 1.2 - i0,
    I = (f + 16) * 1.2 + i0,
    Y = (_ + 16) * 1.2 + i0,
    Z = (t) => (Math.floor(t.i / 16) === n.cx && Math.floor(t.j / 16) === n.cz ? 1 : 0),
    j = D.filter((t) => t.state === 2 && t.x > U && t.x < I && t.z > tt && t.z < Y)
      .sort((t, e) => Z(e) - Z(t))
      .slice(0, 4),
    ut = new Map();
  j.forEach((t, e) => ut.set(t.id, e));
  const i = u.signs,
    c = (t) => (t < 0 ? 0.62 * -t + 0.38 * Math.sqrt(Math.max(0, 1 - t * t)) : 0.38 * Math.sqrt(Math.max(0, 1 - t * t)) * (1 - 0.82 * t)),
    E = (t) => (t < 0 ? Math.pow(-t, 1.3) * 0.9 + 0.1 : 0.06 * (1 - t)),
    l = [0, 0, 0, 0],
    P = [0, 0, 0, 0],
    w = (t, e, a, d, x, z, k) => {
      let V = 0,
        Q = 0,
        q = 0;
      P[0] = P[1] = P[2] = P[3] = 0;
      const Ct = Math.floor(t / 1.2) - u.i0,
        ft = Math.floor(a / 1.2) - u.j0,
        st = Ct >= 0 && ft >= 0 && Ct < B && ft < o ? C[ft * B + Ct] : void 0;
      if (st)
        for (let nt = 0; nt < st.length; nt++) {
          const J = st[nt],
            ht = J.x - t,
            bt = J.z - a,
            At = ht * ht + bt * bt;
          if (At > i0 * i0) continue;
          const Pt = 1 - L0(i0 * 0.78, i0, Math.sqrt(At)),
            Tt = J.kind === 0 || J.kind === 2,
            yt = Tt ? (k > 0 && At < 30 ? 5 : 2) : 1;
          let Ft = 0;
          for (let vt = 0; vt < yt; vt++) {
            const qt = yt === 1 ? 0 : (vt / (yt - 1) - 0.5) * 1.1,
              St = J.x + (J.axis === 0 ? qt : 0),
              Vt = J.z + (J.axis === 1 ? qt : 0),
              e0 = J.y,
              w0 = St - t,
              h0 = e0 - e,
              oo = Vt - a,
              po = Math.max(0.03, w0 * w0 + h0 * h0 + oo * oo),
              no = Math.sqrt(po),
              Bo = (d * w0 + x * h0 + z * oo) / no;
            if (Bo <= 0) continue;
            const Lo = J.kind === 0 ? c(-h0 / no) : J.kind === 2 ? E(-h0 / no) : 1;
            Lo <= 0 || N0(u, t, e, a, St, e0 - (h0 > 0 ? 0.04 : -0.04), Vt) || (Ft += (Bo * Lo) / po / yt);
          }
          ((Ft *= J.power * Pt * (J.kind === 0 ? 0.36 : J.kind === 2 ? 0.55 : 0.32)),
            J.state === 2 && ut.has(J.id) ? (P[ut.get(J.id)] += Ft) : ((V += Ft * J.tint[0]), (Q += Ft * J.tint[1]), (q += Ft * J.tint[2])));
        }
      let it = 0;
      for (const nt of i) {
        const J = nt.x - t,
          ht = nt.y - e,
          bt = nt.z - a,
          At = Math.max(0.05, J * J + ht * ht + bt * bt);
        if (At > 36) continue;
        const Pt = Math.sqrt(At),
          Tt = (d * J + x * ht + z * bt) / Pt,
          yt = -(nt.nx * J + nt.nz * bt) / Pt;
        Tt <= 0 || yt <= 0 || N0(u, t, e, a, nt.x + nt.nx * 0.05, nt.y, nt.z + nt.nz * 0.05) || (it += ((0.0045 * Tt * yt) / At) * (1 - L0(4, 6, Pt)));
      }
      ((l[0] = V), (l[1] = Q), (l[2] = q), (l[3] = it));
    },
    y = [],
    S = new Int32Array(B * o).fill(-1),
    W = new Int32Array(B * o).fill(-1),
    T = (t, e, a, d, x, z, k, V) => (y.push({ x: t, y: e, z: a, nx: d, ny: x, nz: z, a: k, rho: V, e: [0, 0, 0], b: [0, 0, 0], ind: [0, 0, 0] }), y.length - 1),
    M = (t, e) => (t === 4 ? (e === 2 ? s1 : e === 4 ? zo : e === 1 || e === 3 || e === 5 ? e1 : Gt) : Gt),
    h = (t, e) => {
      const a = t - u.i0,
        d = e - u.j0;
      return a < 0 || d < 0 || a >= B || d >= o ? 0 : u.rt[d * B + a];
    };
  for (let t = 0; t < o; t++)
    for (let e = 0; e < B; e++) {
      const a = u.i0 + e,
        d = u.j0 + t,
        x = R(a, d);
      if (x === 0) continue;
      const z = (a + 0.5) * 1.2,
        k = (d + 0.5) * 1.2,
        V = A(a, d);
      ((S[t * B + e] = T(z, 0.02, k, 0, 1, 0, 1.2 * 1.2, x === 4 && u.rt[t * B + e] === 4 ? zo : o1)),
        (W[t * B + e] = T(z, V - 0.02, k, 0, -1, 0, 1.2 * 1.2, n1)));
    }
  const L = new Map(),
    O = (t, e, a, d) => ((t - u.i0) * 512 + (e - u.j0)) * 4 + a * 2 + d;
  for (let t = 0; t <= o; t++)
    for (let e = 0; e <= B; e++)
      for (let a = 0; a < 2; a++) {
        const d = u.i0 + e,
          x = u.j0 + t;
        if ((a === 0 && e >= B) || (a === 1 && t >= o)) continue;
        const z = a === 0 ? p(d, x) : b(d, x);
        if ($(z))
          for (let k = 0; k < 2; k++) {
            const V = a === 0 || k ? d : d - 1,
              Q = a === 0 ? (k ? x : x - 1) : x,
              q = R(V, Q);
            if (q === 0) continue;
            const Ct = k ? 1 : -1,
              ft = 0.26 / 2 + 0.02,
              st = A(V, Q),
              it = st > 4 ? 3 : 2,
              nt = [],
              J = a === 0 ? (d + 0.5) * 1.2 : d * 1.2 + Ct * ft,
              ht = a === 0 ? x * 1.2 + Ct * ft : (x + 0.5) * 1.2;
            for (let bt = 0; bt < it; bt++) nt.push(T(J, (st * (bt + 0.5)) / it, ht, a === 0 ? 0 : Ct, 0, a === 0 ? Ct : 0, (1.2 * st) / it, M(q, h(V, Q))));
            L.set(O(d, x, a, k), nt);
          }
      }
  for (let t = 0; t <= o; t++)
    for (let e = 0; e <= B; e++) {
      const a = C0(u, u.i0 + e, u.j0 + t);
      if (a < 2) continue;
      const d = (u.i0 + e) * 1.2,
        x = (u.j0 + t) * 1.2,
        z = x0(a) / 2 + 0.02,
        k = A(u.i0 + e, u.j0 + t) || A(u.i0 + e - 1, u.j0 + t - 1) || 3.3;
      for (const [V, Q] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ])
        for (let q = 0; q < 2; q++) T(d + V * z, (k * (q + 0.5)) / 2, x + Q * z, V, 0, Q, (x0(a) * k) / 2, Gt);
    }
  for (const t of y) (w(t.x, t.y, t.z, t.nx, t.ny, t.nz, 0), (t.e[0] = l[0]), (t.e[1] = l[1]), (t.e[2] = l[2]));
  const g = 7.2,
    H = g * g,
    K = [],
    v = [],
    ot = new Int32Array(y.length + 1),
    F = new Array(B * o);
  y.forEach((t, e) => {
    const a = Math.min(B - 1, Math.max(0, Math.floor(t.x / 1.2) - u.i0)),
      d = Math.min(o - 1, Math.max(0, Math.floor(t.z / 1.2) - u.j0));
    (F[d * B + a] || (F[d * B + a] = [])).push(e);
  });
  const X = Math.ceil(g / 1.2);
  for (let t = 0; t < y.length; t++) {
    ot[t] = K.length;
    const e = y[t],
      a = Math.min(B - 1, Math.max(0, Math.floor(e.x / 1.2) - u.i0)),
      d = Math.min(o - 1, Math.max(0, Math.floor(e.z / 1.2) - u.j0));
    for (let x = Math.max(0, d - X); x <= Math.min(o - 1, d + X); x++)
      for (let z = Math.max(0, a - X); z <= Math.min(B - 1, a + X); z++) {
        const k = F[x * B + z];
        if (k)
          for (let V = 0; V < k.length; V++) {
            const Q = k[V];
            if (Q === t) continue;
            const q = y[Q],
              Ct = q.x - e.x,
              ft = q.y - e.y,
              st = q.z - e.z,
              it = Ct * Ct + ft * ft + st * st;
            if (it > H) continue;
            const nt = Math.sqrt(it),
              J = (e.nx * Ct + e.ny * ft + e.nz * st) / nt,
              ht = -(q.nx * Ct + q.ny * ft + q.nz * st) / nt;
            J <= 0.02 ||
              ht <= 0.02 ||
              N0(u, e.x + e.nx * 0.03, e.y + e.ny * 0.03, e.z + e.nz * 0.03, q.x + q.nx * 0.03, q.y + q.ny * 0.03, q.z + q.nz * 0.03) ||
              (K.push(Q), v.push(((q.a * J * ht) / (Math.PI * it + q.a)) * (1 - L0(g * 0.75, g, nt))));
          }
      }
  }
  ot[y.length] = K.length;
  for (const t of y) ((t.b[0] = t.rho[0] * t.e[0]), (t.b[1] = t.rho[1] * t.e[1]), (t.b[2] = t.rho[2] * t.e[2]));
  for (let t = 0; t < 4; t++) {
    for (let e = 0; e < y.length; e++) {
      let a = 0,
        d = 0,
        x = 0;
      for (let k = ot[e]; k < ot[e + 1]; k++) {
        const V = y[K[k]],
          Q = v[k];
        ((a += Q * V.b[0]), (d += Q * V.b[1]), (x += Q * V.b[2]));
      }
      const z = y[e];
      ((z.ind[0] = a), (z.ind[1] = d), (z.ind[2] = x));
    }
    for (const e of y) ((e.b[0] = e.rho[0] * (e.e[0] + e.ind[0])), (e.b[1] = e.rho[1] * (e.e[1] + e.ind[1])), (e.b[2] = e.rho[2] * (e.e[2] + e.ind[2])));
  }
  const N = [0, 0, 0],
    ct = (t, e, a) => {
      const d = e / 1.2 - u.i0 - 0.5,
        x = a / 1.2 - u.j0 - 0.5,
        z = Math.max(0, Math.min(B - 2, Math.floor(d))),
        k = Math.max(0, Math.min(o - 2, Math.floor(x))),
        V = Math.min(1, Math.max(0, d - z)),
        Q = Math.min(1, Math.max(0, x - k)),
        q = Math.floor(e / 1.2),
        Ct = Math.floor(a / 1.2);
      let ft = 0,
        st = 0,
        it = 0,
        nt = 0;
      for (let J = 0; J < 2; J++)
        for (let ht = 0; ht < 2; ht++) {
          const bt = t[(k + J) * B + z + ht];
          if (bt < 0) continue;
          const At = u.i0 + z + ht,
            Pt = u.j0 + k + J;
          let Tt = (ht ? V : 1 - V) * (J ? Q : 1 - Q) + 1e-4;
          (At !== q || Pt !== Ct) && N0(u, e, 1.2, a, (At + 0.5) * 1.2, 1.2, (Pt + 0.5) * 1.2) && (Tt *= 0.02);
          const yt = y[bt];
          ((ft += Tt * yt.ind[0]), (st += Tt * yt.ind[1]), (it += Tt * yt.ind[2]), (nt += Tt));
        }
      if (nt <= 0) {
        N[0] = N[1] = N[2] = 0;
        return;
      }
      ((N[0] = ft / nt), (N[1] = st / nt), (N[2] = it / nt));
    },
    dt = (t, e) => {
      const a = Math.floor(t / 1.2),
        d = Math.floor(e / 1.2),
        x = t - a * 1.2,
        z = e - d * 1.2;
      let k = 9;
      ($(b(a, d)) && (k = Math.min(k, x - 0.26 / 2)),
        $(b(a + 1, d)) && (k = Math.min(k, 1.2 - x - 0.26 / 2)),
        $(p(a, d)) && (k = Math.min(k, z - 0.26 / 2)),
        $(p(a, d + 1)) && (k = Math.min(k, 1.2 - z - 0.26 / 2)));
      for (let V = 0; V < 2; V++)
        for (let Q = 0; Q < 2; Q++) {
          const q = G(a + V, d + Q);
          q && (k = Math.min(k, Math.hypot(Math.max(0, Math.abs(x - V * 1.2) - q / 2), Math.max(0, Math.abs(z - Q * 1.2) - q / 2))));
        }
      return 0.55 + 0.45 * L0(-0.02, 0.6, k);
    },
    rt = { floor: new M0(), ceil: new M0(), wall: new M0(), brick: new M0(), rubber: new M0(), paint: new M0(), pillar: new M0(), beam: new M0() },
    lt = [],
    Lt = {};
  for (const t of Object.keys(rt)) Lt[t] = [];
  const at = f * 1.2,
    et = _ * 1.2,
    Mt = 16 * wo + 2,
    xt = (t, e) => (t === 4 ? (e === 2 ? "brick" : e === 4 ? "rubber" : e === 1 || e === 3 || e === 5 ? "paint" : "wall") : "wall"),
    kt = (t) => (t === 1 ? 1 : t === 3 ? 2 : t === 5 ? 3 : 0),
    Bt = (t, e, a, d, x, z, k, V, Q, q, Ct, ft = 0) => {
      if (z < 0.004 || V - k < 0.004) return;
      (t === "wall" || t === "pillar" || t === "beam") && (ft += 10 * Math.round(V * 10));
      const st = Math.max(2, Math.round(z * S0) + 1),
        it = Math.max(2, Math.round((V - k) * S0) + 1),
        nt = { x: 0, y: 0, w: st, h: it, o: [e, k, a], u: [d * z, 0, x * z], v: [0, V - k, 0], n: [Q, 0, q], rho: Ct };
      lt.push(nt);
      const J = e + d * z,
        ht = a + x * z,
        bt = x * Q - d * q < 0,
        At = bt
          ? [
              [e, k, a],
              [J, k, ht],
              [J, V, ht],
              [e, V, a],
            ]
          : [
              [J, k, ht],
              [e, k, a],
              [e, V, a],
              [J, V, ht],
            ],
        Pt = bt
          ? [
              [0, 0],
              [1, 0],
              [1, 1],
              [0, 1],
            ]
          : [
              [1, 0],
              [0, 0],
              [0, 1],
              [1, 1],
            ];
      Lt[t].push({ isl: nt, p: At, n: [Q, 0, q], uv: Pt, tag: ft });
    },
    Ot = (t, e, a, d, x, z, k, V, Q = 0) => {
      if (d - e < 0.004 || x - a < 0.004) return;
      const q = Math.max(2, Math.round((d - e) * S0) + 1),
        Ct = Math.max(2, Math.round((x - a) * S0) + 1),
        ft = { x: 0, y: 0, w: q, h: Ct, o: [e, z, a], u: [d - e, 0, 0], v: [0, 0, x - a], n: [0, -1, 0], rho: V };
      lt.push(ft);
      const st = [
          [e, z, a],
          [d, z, a],
          [d, z, x],
          [e, z, x],
        ],
        it = [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ];
      Lt[t].push({ isl: ft, p: st, n: [0, -1, 0], uv: it, tag: Q });
    },
    Kt = [],
    Et = (t, e, a, d, x) => {
      const z = a === 0 || d ? t : t - 1,
        k = a === 0 ? (d ? e : e - 1) : e,
        V = R(z, k);
      if (V === 0) return;
      const Q = h(z, k),
        q = A(z, k),
        Ct = xt(V, Q),
        ft = M(V, Q),
        st = kt(Q),
        it = G(t, e) / 2,
        nt = (a === 0 ? G(t + 1, e) : G(t, e + 1)) / 2,
        J = d ? 1 : -1,
        ht = a === 0 ? t * 1.2 : t * 1.2 + (J * 0.26) / 2,
        bt = a === 0 ? e * 1.2 + (J * 0.26) / 2 : e * 1.2,
        At = a === 0 ? 1 : 0,
        Pt = a === 0 ? 0 : 1,
        Tt = a === 0 ? 0 : J,
        yt = a === 0 ? J : 0,
        Ft = (Vt, e0, w0, h0) => {
          e0 - Vt > 0.004 && Bt(Ct, ht + At * Vt, bt + Pt * Vt, At, Pt, e0 - Vt, w0, h0, Tt, yt, ft, st);
        };
      if (x === mt) {
        Ft(it, 1.2 - nt, 0, q);
        return;
      }
      let vt = 0,
        qt = 1.2,
        St = 2.13;
      (x === a0
        ? ((St = 2.78), (vt = it), (qt = 1.2 - nt))
        : x === g0 || x === R0 || x === ro
          ? ((vt = (1.2 - 1.02) / 2), (qt = 1.2 - vt))
          : x === I0
            ? ((vt = 1.2 - (0.92 + 0.05)), (qt = 1.2))
            : x === _0 && ((vt = 0), (qt = 0.92 + 0.05)),
        Ft(it, vt, 0, q),
        Ft(qt, 1.2 - nt, 0, q),
        Ft(Math.max(it, vt), Math.min(1.2 - nt, qt), St, q));
    },
    Nt = (t, e, a, d) => {
      let x = 0,
        z = 1.2,
        k = 2.13,
        V = !0,
        Q = !0;
      if (d === a0) {
        k = 2.78;
        const st = G(t, e) / 2,
          it = (a === 0 ? G(t + 1, e) : G(t, e + 1)) / 2;
        ((x = st),
          (z = 1.2 - it),
          (V = st === 0 && (a === 0 ? p(t - 1, e) : b(t, e - 1)) !== a0),
          (Q = it === 0 && (a === 0 ? p(t + 1, e) : b(t, e + 1)) !== a0));
      } else
        d === g0 || d === R0 || d === ro
          ? ((x = (1.2 - 1.02) / 2), (z = 1.2 - x))
          : d === I0
            ? ((x = 1.2 - (0.92 + 0.05)), (z = 1.2), (Q = !1))
            : d === _0 && ((x = 0), (z = 0.92 + 0.05), (V = !1));
      const q = 0.26 / 2,
        Ct = R(a === 0 ? t : t - 1, a === 0 ? e - 1 : e);
      Ct === 0 && R(t, e);
      const ft = Gt;
      a === 0
        ? (V && Bt("wall", t * 1.2 + x, e * 1.2 - q, 0, 1, 0.26, 0, k, 1, 0, ft),
          Q && Bt("wall", t * 1.2 + z, e * 1.2 - q, 0, 1, 0.26, 0, k, -1, 0, ft),
          Ot("wall", t * 1.2 + x, e * 1.2 - q, t * 1.2 + z, e * 1.2 + q, k, !1, ft))
        : (V && Bt("wall", t * 1.2 - q, e * 1.2 + x, 1, 0, 0.26, 0, k, 0, 1, ft),
          Q && Bt("wall", t * 1.2 - q, e * 1.2 + z, 1, 0, 0.26, 0, k, 0, -1, ft),
          Ot("wall", t * 1.2 - q, e * 1.2 + x, t * 1.2 + q, e * 1.2 + z, k, !1, ft));
    };
  for (let t = _; t < _ + 16; t++)
    for (let e = f; e < f + 16; e++) {
      for (let a = 0; a < 2; a++) {
        const d = a === 0 ? p(e, t) : b(e, t);
        if ($(d)) {
          if ((Et(e, t, a, 0, d), Et(e, t, a, 1, d), d !== mt && Nt(e, t, a, d), q0(d))) {
            const x = R(a === 0 ? e : e - 1, a === 0 ? t - 1 : t);
            Kt.push(a === 0 ? (e + 0.5) * 1.2 : e * 1.2, a === 0 ? t * 1.2 : (t + 0.5) * 1.2, a, pt(x) ? -1 : 1, d, r.h(e, t, 140 + a) < 0.5 ? 0 : 1);
          }
        } else if (d === n0) {
          const x = a === 0 ? e : e - 1,
            z = a === 0 ? t - 1 : t,
            k = A(x, z),
            V = A(e, t);
          if (k > 0 && V > 0 && Math.abs(k - V) > 0.05) {
            const Q = Math.min(k, V),
              q = Math.max(k, V),
              Ct = k > V ? -1 : 1;
            a === 0 ? Bt("wall", e * 1.2, t * 1.2, 1, 0, 1.2, Q, q, 0, Ct, Gt) : Bt("wall", e * 1.2, t * 1.2, 0, 1, 1.2, Q, q, Ct, 0, Gt);
          }
        }
      }
      {
        const a = C0(u, e, t);
        if (!a) continue;
        const d = x0(a),
          x = e * 1.2,
          z = t * 1.2,
          k = d / 2;
        let V = 0;
        for (const [st, it] of [
          [e - 1, t - 1],
          [e, t - 1],
          [e - 1, t],
          [e, t],
        ])
          V = Math.max(V, A(st, it));
        const Q = [p(e, t), p(e - 1, t), b(e, t), b(e, t - 1)],
          q =
            a >= 2 &&
            [
              [e - 1, t - 1],
              [e, t - 1],
              [e - 1, t],
              [e, t],
            ].some(([st, it]) => r.marked(Math.floor(st / 28), Math.floor(it / 28))),
          Ct = [
            [x + k, z - k, 0, 1, 1, 0],
            [x - k, z - k, 0, 1, -1, 0],
            [x - k, z + k, 1, 0, 0, 1],
            [x - k, z - k, 1, 0, 0, -1],
          ],
          ft = [
            [e, t - 1, e, t],
            [e - 1, t - 1, e - 1, t],
            [e - 1, t, e, t],
            [e - 1, t - 1, e, t - 1],
          ];
        for (let st = 0; st < 4; st++) {
          const [it, nt, J, ht, bt, At] = Ct[st],
            [Pt, Tt, yt, Ft] = ft[st],
            vt = a >= 2 ? V : Math.max(A(Pt, Tt), A(yt, Ft));
          if (a >= 2) Bt("pillar", it, nt, J, ht, d, 0, vt, bt, At, Gt, st + (q ? 4 : 0));
          else if ($(Q[st])) Q[st] === a0 && Bt("wall", it, nt, J, ht, d, 0, 2.78, bt, At, Gt);
          else if (vt > 0) {
            const qt = R(Pt, Tt),
              St = qt === 0,
              Vt = St ? R(yt, Ft) : qt,
              e0 = St ? h(yt, Ft) : h(Pt, Tt);
            Bt(xt(Vt, e0), it, nt, J, ht, d, 0, vt, bt, At, M(Vt, e0), kt(e0));
          }
        }
      }
    }
  const Xt = (t, e, a) => {
    let d = NaN;
    for (let x = t; x <= t + 16; x++) {
      const z = x < t + 16 && (a === 0 ? Io(u, x, e) : Po(u, e, x)) === 1;
      if ((z && isNaN(d) && (d = x), !z && !isNaN(d))) {
        const k = a === 0 ? C0(u, d, e) : C0(u, e, d),
          V = a === 0 ? C0(u, x, e) : C0(u, e, x),
          Q = d * 1.2 + (k >= 2 ? x0(k) / 2 : 0),
          q = x * 1.2 - (V >= 2 ? x0(V) / 2 : 0),
          Ct = a === 0 ? d : e,
          ft = a === 0 ? e : d,
          st = Math.max(A(Ct, ft), A(a === 0 ? Ct : Ct - 1, a === 0 ? ft - 1 : ft)),
          it = G0(st),
          nt = st - it,
          J = 0.42 / 2,
          ht = e * 1.2;
        (a === 0
          ? (Ot("beam", Q, ht - J, q, ht + J, nt, !1, Gt, 0),
            Bt("beam", Q, ht - J, 1, 0, q - Q, nt, st, 0, -1, Gt, 1),
            Bt("beam", Q, ht + J, 1, 0, q - Q, nt, st, 0, 1, Gt, 1))
          : (Ot("beam", ht - J, Q, ht + J, q, nt, !1, Gt, 0),
            Bt("beam", ht - J, Q, 0, 1, q - Q, nt, st, -1, 0, Gt, 1),
            Bt("beam", ht + J, Q, 0, 1, q - Q, nt, st, 1, 0, Gt, 1)),
          (d = NaN));
      }
    }
  };
  for (let t = _; t < _ + 16; t++) ((t % 7) + 7) % 7 === 0 && Xt(f, t, 0);
  for (let t = f; t < f + 16; t++) ((t % 7) + 7) % 7 === 0 && Xt(_, t, 1);
  const It = 512;
  let zt = 256;
  const f0 = lt.map((t, e) => e).sort((t, e) => lt[e].h - lt[t].h || lt[e].w - lt[t].w),
    s0 = (t) => {
      let e = 2 * Mt + 4,
        a = 0,
        d = 0,
        x = 0;
      for (const z of f0) {
        const k = lt[z];
        if (
          (e + k.w > It && ((a += d + 1), (e = x === 0 ? 2 * Mt + 4 : 0), (d = 0)),
          x === 0 && a + k.h > Mt && ((x = 1), (e = 0), (a = Mt + 1), (d = 0)),
          a + k.h > t)
        )
          return !1;
        ((k.x = e), (k.y = a), (e += k.w + 1), (d = Math.max(d, k.h)));
      }
      return !0;
    };
  s0(zt) || ((zt = 512), s0(zt) || ((zt = 1024), s0(zt) || ((zt = 2048), s0(zt))));
  const Rt = new Float32Array(It * zt * 4),
    gt = j.length ? new Float32Array(It * zt * 4) : null,
    Ut = (t, e) => {
      if (!gt) return;
      const a = (e * It + t) * 4;
      ((gt[a] = P[0]), (gt[a + 1] = P[1]), (gt[a + 2] = P[2]), (gt[a + 3] = P[3]));
    },
    t0 = (t, e, a, d, x, z) => {
      const k = (e * It + t) * 4;
      ((Rt[k] = a), (Rt[k + 1] = d), (Rt[k + 2] = x), (Rt[k + 3] = z));
    },
    Jt = 1.2 / wo;
  for (let t = 0; t < Mt; t++)
    for (let e = 0; e < Mt; e++) {
      const a = at + (e - 0.5) * Jt,
        d = et + (t - 0.5) * Jt,
        x = Math.floor(a / 1.2),
        z = Math.floor(d / 1.2);
      if (R(x, z) === 0) continue;
      const k = dt(a, d);
      w(a, 0.01, d, 0, 1, 0, 1);
      const V = l[0],
        Q = l[1],
        q = l[2],
        Ct = l[3];
      (Ut(e, t), ct(S, a, d), t0(e, t, V + N[0] * k, Q + N[1] * k, q + N[2] * k, Ct));
      const ft = A(x, z);
      w(a, ft - 0.012, d, 0, -1, 0, 1);
      const st = l[0],
        it = l[1],
        nt = l[2],
        J = l[3];
      (Ut(Mt + 2 + e, t), ct(W, a, d));
      const ht = 0.5 + (0.5 * (k - 0.55)) / 0.45;
      t0(Mt + 2 + e, t, st + N[0] * ht, it + N[1] * ht, nt + N[2] * ht, J);
    }
  const T0 = (t, e) => [(1 + (t - at) / Jt) / It, (1 + (e - et) / Jt) / zt],
    E0 = (t, e) => [(Mt + 2 + 1 + (t - at) / Jt) / It, (1 + (e - et) / Jt) / zt];
  for (let t = _; t < _ + 16; t++) {
    let e = 0,
      a = !1,
      d = 0,
      x = 0;
    for (let z = f; z <= f + 16; z++) {
      const k = z < f + 16 ? R(z, t) : 0,
        V = k !== 0 ? A(z, t) : 0,
        Q = Math.floor(z / 28),
        q = Math.floor(t / 28),
        Ct = k === 4 ? h(z, t) : k === 1 && r.marked(Q, q) ? 10 + r.bayOri(Q, q) : 0,
        ft = k * 100 + Ct;
      if (a && (ft !== x || Math.abs(V - d) > 0.01)) {
        const st = e * 1.2,
          it = z * 1.2,
          nt = t * 1.2,
          J = (t + 1) * 1.2,
          ht =
            Math.floor(x / 100) === 4 && x % 100 === 4
              ? 4
              : Math.floor(x / 100) === 3
                ? 1
                : Math.floor(x / 100) === 4
                  ? 2
                  : Math.floor(x / 100) === 2
                    ? 0.3
                    : x % 100 >= 10
                      ? 0.1 + 0.1 * ((x % 100) - 10)
                      : 0;
        (rt.floor.quad(
          [
            [st, 0, J],
            [it, 0, J],
            [it, 0, nt],
            [st, 0, nt],
          ],
          [0, 1, 0],
          [T0(st, J), T0(it, J), T0(it, nt), T0(st, nt)],
          ht,
        ),
          rt.ceil.quad(
            [
              [st, d, nt],
              [it, d, nt],
              [it, d, J],
              [st, d, J],
            ],
            [0, -1, 0],
            [E0(st, nt), E0(it, nt), E0(it, J), E0(st, J)],
            Math.floor(x / 100) === 3 || Math.floor(x / 100) === 4 ? 1 : 0,
          ),
          (a = !1));
      }
      k !== 0 && !a && ((e = z), (a = !0), (d = V), (x = ft));
    }
  }
  let lo = 1;
  {
    let t = 0,
      e = 0,
      a = 0;
    for (const [, d] of L) {
      if (a++ % 5) continue;
      const x = y[d[0]];
      ct(S, x.x + x.nx * 0.3, x.z + x.nz * 0.3);
      const z = N[1];
      (ct(W, x.x + x.nx * 0.3, x.z + x.nz * 0.3), (t += x.ind[1]), (e += (z + N[1]) * 0.5));
    }
    e > 1e-6 && (lo = Math.min(2.5, Math.max(0.4, t / e)));
  }
  for (const t of lt) {
    const e = t.n[1] === 0,
      a = Math.hypot(t.u[0], t.u[2]);
    for (let d = 0; d < t.h; d++)
      for (let x = 0; x < t.w; x++) {
        const z = x / (t.w - 1),
          k = d / (t.h - 1),
          V = 0.01 + z * 0.98,
          Q = 0.004 + k * 0.992,
          q = t.o[0] + t.u[0] * V + t.v[0] * Q + t.n[0] * 0.012,
          Ct = t.o[1] + t.u[1] * V + t.v[1] * Q + t.n[1] * 0.012,
          ft = t.o[2] + t.u[2] * V + t.v[2] * Q + t.n[2] * 0.012;
        w(q, Ct, ft, t.n[0], t.n[1], t.n[2], 1);
        let st = l[0],
          it = l[1],
          nt = l[2];
        const J = l[3];
        if ((Ut(t.x + x, t.y + d), e)) {
          const ht = A(Math.floor((q + t.n[0] * 0.2) / 1.2), Math.floor((ft + t.n[2] * 0.2) / 1.2)) || 3,
            bt = (0.6 + 0.4 * L0(0, 0.4, Ct)) * (0.72 + 0.28 * L0(0, 0.35, ht - Ct)),
            At = Math.min(z, 1 - z) * a,
            Pt = t.w > 3 ? 0.82 + 0.18 * L0(0, 0.3, At) : 1,
            Tt = q + t.n[0] * 0.35,
            yt = ft + t.n[2] * 0.35;
          ct(S, Tt, yt);
          const Ft = N[0],
            vt = N[1],
            qt = N[2];
          ct(W, Tt, yt);
          const St = Math.min(1, Math.max(0, Ct / ht)),
            Vt = lo * bt * Pt;
          ((st += Vt * (Ft * (1 - St) + N[0] * St)), (it += Vt * (vt * (1 - St) + N[1] * St)), (nt += Vt * (qt * (1 - St) + N[2] * St)));
        } else
          t.n[1] < 0
            ? (ct(W, q, ft),
              (st += 0.9 * N[0]),
              (it += 0.9 * N[1]),
              (nt += 0.9 * N[2]),
              ct(S, q, ft),
              (st += 0.35 * N[0]),
              (it += 0.35 * N[1]),
              (nt += 0.35 * N[2]))
            : (ct(S, q, ft), (st += 0.6 * N[0]), (it += 0.6 * N[1]), (nt += 0.6 * N[2]));
        t0(t.x + x, t.y + d, st, it, nt, J);
      }
  }
  for (const [t, e] of Object.entries(Lt))
    for (const a of e) {
      const d = a.isl,
        x = a.uv.map((z) => [(d.x + 0.5 + z[0] * (d.w - 1)) / It, (d.y + 0.5 + z[1] * (d.h - 1)) / zt]);
      rt[t].quad(a.p, a.n, x, a.tag);
    }
  const uo = u.fix.filter((t) => t.i >= f && t.j >= _ && t.i < f + 16 && t.j < _ + 16),
    p0 = (t, e, a, d, x, z) => {
      w(t, e, a, d, x, z, 0);
      const k = [l[0], l[1], l[2]];
      return (ct(x < 0 ? W : S, t + d * 0.3, a + z * 0.3), [k[0] + N[0] * 0.8, k[1] + N[1] * 0.8, k[2] + N[2] * 0.8]);
    },
    X0 = new Float32Array(uo.length * 16);
  uo.forEach((t, e) => {
    (ct(W, t.x, t.z),
      X0.set(
        [t.x, t.y, t.z, t.axis, t.kind, t.state, t.power, t.tint[0], t.tint[1], t.tint[2], t.voice, N[0], N[1], N[2], ut.has(t.id) ? ut.get(t.id) : -1, t.id],
        e * 16,
      ));
  });
  const Mo = i.filter(
      (t) =>
        Math.floor(t.x / 1.2) >= f - 1 &&
        Math.floor(t.z / 1.2) >= _ - 1 &&
        Math.floor(t.x / 1.2) < f + 16 + 1 &&
        Math.floor(t.z / 1.2) < _ + 16 + 1 &&
        Math.floor((t.x - t.nx * 0.2) / 1.2 / 16) === n.cx &&
        Math.floor((t.z - t.nz * 0.2) / 1.2 / 16) === n.cz,
    ),
    J0 = new Float32Array(Mo.length * 8);
  Mo.forEach((t, e) => {
    const a = p0(t.x + t.nx * 0.2, t.y, t.z + t.nz * 0.2, t.nx, 0, t.nz);
    J0.set([t.x, t.y, t.z, t.nx, t.nz, a[0], a[1], a[2]], e * 8);
  });
  const Co = Kt.length / 6,
    Z0 = new Float32Array(Co * 12);
  for (let t = 0; t < Co; t++) {
    const e = Kt[t * 6],
      a = Kt[t * 6 + 1],
      d = Kt[t * 6 + 2],
      x = d === 1 ? 1 : 0,
      z = d === 0 ? 1 : 0,
      k = p0(e + x * 0.3, 1, a + z * 0.3, x, 0, z),
      V = p0(e - x * 0.3, 1, a - z * 0.3, -x, 0, -z);
    (k[1] > V[1], Z0.set([e, a, d, Kt[t * 6 + 3], Kt[t * 6 + 4], Kt[t * 6 + 5], k[0], k[1], k[2], V[0], V[1], V[2]], t * 12));
  }
  const xo = r.roomsNear(f, _, f + 16 - 1, _ + 16 - 1).filter((t) => t.i0 >= f && t.j0 >= _ && t.i0 < f + 16 && t.j0 < _ + 16),
    Y0 = new Float32Array(xo.length * 5);
  xo.forEach((t, e) => {
    const a = (t.i0 + t.w / 2) * 1.2,
      d = (t.j0 + t.h / 2) * 1.2,
      x = p0(a, 0.9, d, 0, 1, 0),
      z = p0(a + 0.2, 1, d, 1, 0, 0);
    Y0.set([t.i0, t.j0, (x[0] + z[0]) / 2, (x[1] + z[1]) / 2, (x[2] + z[2]) / 2], e * 5);
  });
  const m0 = 16 / 2,
    $0 = new Float32Array(m0 * m0 * 4);
  for (let t = 0; t < m0; t++)
    for (let e = 0; e < m0; e++) {
      const a = at + (e + 0.5) * 1.2 * 2,
        d = et + (t + 0.5) * 1.2 * 2;
      if (R(Math.floor(a / 1.2), Math.floor(d / 1.2)) === 0) continue;
      const x = p0(a, 0.9, d, 0, 1, 0);
      (w(a, 0.9, d, 0, 1, 0, 0), $0.set([x[0], x[1], x[2], l[3]], (t * m0 + e) * 4));
    }
  const Go = performance.now(),
    B0 = Qo(r, f, _, 16, 16),
    F0 = t1(
      B0,
      (t, e, a, d, x, z) => p0(t, e, a, d, x, z),
      (t) => r.h(t | 0, 5, 790),
      (t, e) => A(Math.floor(t / 1.2), Math.floor(e / 1.2)) || 3.3,
    ),
    Q0 = new Float32Array(B0.leaks.length * 5);
  B0.leaks.forEach((t, e) => Q0.set([t.x, t.y, t.z, t.period, t.id % 1e5], e * 5));
  const j0 = new Float32Array(B0.puddles.length * 4);
  B0.puddles.forEach((t, e) => j0.set([t.x, t.z, t.r, t.seed], e * 4));
  const Xo = performance.now() - Go,
    W0 = new Uint16Array(Rt.length);
  for (let t = 0; t < Rt.length; t++) W0[t] = Ro(Rt[t]);
  let A0 = null;
  if (gt) {
    A0 = new Uint16Array(gt.length);
    for (let t = 0; t < gt.length; t++) A0[t] = Ro(gt[t]);
  }
  const _o = new Float64Array(j.map((t) => t.id)),
    to = {};
  for (const [t, e] of Object.entries(rt)) to[t] = e.out();
  const Jo = {
      id: n.id,
      cx: n.cx,
      cz: n.cz,
      lm: W0,
      lm2: A0,
      lw: It,
      lh: zt,
      g: to,
      fx: X0,
      sg: J0,
      dr: Z0,
      ag: $0,
      fk: _o,
      sv: F0,
      lk: Q0,
      pd: j0,
      rma: Y0,
      stats: {
        patches: y.length,
        ff: K.length,
        islands: lt.length,
        lit: D.length,
        pipes: B0.pipes.length,
        fits: B0.fits.length,
        rings: F0.rings,
        msSvc: Math.round(Xo),
        ms: Math.round(performance.now() - s),
      },
    },
    v0 = [W0.buffer, X0.buffer, J0.buffer, Z0.buffer, $0.buffer, _o.buffer, Q0.buffer, j0.buffer, Y0.buffer];
  A0 && v0.push(A0.buffer);
  for (const t of [F0.paint, F0.metal]) v0.push(t.pos.buffer, t.nrm.buffer, t.tint.buffer, t.vamb.buffer, t.idx.buffer);
  for (const t of Object.values(to)) v0.push(t.pos.buffer, t.nrm.buffer, t.uv.buffer, t.tag.buffer, t.idx.buffer);
  self.postMessage(Jo, v0);
}
function c1(n) {
  const s = new ho(n.ov),
    r = 110,
    f = 2 * r + 1,
    _ = n.si - r,
    u = n.sj - r,
    p = new Int16Array(f * f).fill(-1),
    b = new Int32Array(f * f);
  let R = 0,
    A = 0;
  ((p[r * f + r] = 0), (b[A++] = r * f + r));
  const $ = (D) => D === n0 || D === g0 || D === I0 || D === _0 || D === a0;
  for (; R < A;) {
    const D = b[R++],
      B = D % f,
      o = (D - B) / f,
      C = _ + B,
      m = u + o,
      U = p[D] + 1,
      tt = (I, Y, Z) => {
        if (I < 0 || Y < 0 || I >= f || Y >= f || !$(Z)) return;
        const j = Y * f + I;
        p[j] >= 0 || s.kind(_ + I, u + Y) === 0 || ((p[j] = U), (b[A++] = j));
      };
    (tt(B + 1, o, s.edge(C + 1, m, 1)), tt(B - 1, o, s.edge(C, m, 1)), tt(B, o + 1, s.edge(C, m + 1, 0)), tt(B, o - 1, s.edge(C, m, 0)));
  }
  const G = [];
  for (let D = 2; D < f - 2; D++)
    for (let B = 2; B < f - 2; B++) {
      const o = p[D * f + B];
      if (o < 55 || o > 100) continue;
      const C = _ + B,
        m = u + D;
      if (!(s.kind(C, m) !== 3 || Math.abs(m - (84 + 12.5)) < 2))
        for (const [U, tt, I, Y, Z, j, ut] of [
          [C, m, 0, C, m - 1, 0, 1],
          [C, m + 1, 0, C, m + 1, 0, -1],
          [C, m, 1, C - 1, m, 1, 0],
          [C + 1, m, 1, C + 1, m, -1, 0],
        ])
          s.edge(U, tt, I) === mt && s.kind(Y, Z) === 0 && s.kind(Y + (Y - C), Z + (Z - m)) !== 4 && G.push([U, tt, I, j, ut, o]);
    }
  return G.length ? G[Math.floor(s.h(G.length, 3, 850) * G.length)] : null;
}
let V0 = null;
function a1(n) {
  const s = JSON.stringify(n.ov);
  return ((!V0 || V0.key !== s) && (V0 = { key: s, W: new ho(n.ov) }), V0.W.region(n.i0, n.j0, n.w, n.h));
}
self.onmessage = (n) => {
  if (n.data && n.data.kind === "region") {
    try {
      const s = a1(n.data);
      self.postMessage({ region: s, id: n.data.id, gen: n.data.gen }, [
        s.ex.buffer,
        s.ez.buffer,
        s.cell.buffer,
        s.rt.buffer,
        s.hs.buffer,
        s.post.buffer,
        s.bx.buffer,
        s.bz.buffer,
      ]);
    } catch {
      self.postMessage({ region: null, id: n.data.id, gen: n.data.gen });
    }
    return;
  }
  if (n.data && n.data.kind === "exit") {
    let s = null;
    try {
      s = c1(n.data);
    } catch {
      s = null;
    }
    self.postMessage({ exit: s });
    return;
  }
  try {
    i1(n.data);
  } catch (s) {
    self.postMessage({ id: n.data.id, cx: n.data.cx, cz: n.data.cz, error: String(s.stack || s) });
  }
};
