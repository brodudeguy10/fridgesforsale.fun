import {
  S as Pt,
  V as Ot,
  D as es,
  a as Y,
  P as ss,
  N as St,
  b as G0,
  C as Vt,
  c as p0,
  d as ee,
  B as st,
  e as zt,
  T as $e,
  f as qe,
  g as et,
  h as kt,
  m as we,
  i as Xe,
  j as g0,
  R as b0,
  H as Oe,
  L as r0,
  k as os,
  G as Et,
  l as Ve,
  M as $,
  I as Ae,
  n as l0,
  Q as q0,
  o as Ke,
  p as is,
  F as O0,
  q as as,
  r as ns,
  s as rs,
  t as V0,
  W as H0,
  u as ls,
  airMotes as airMotes,
  ghost as ghost,
} from "./chunk-DzztkRuy.js";
const w = 1.2,
  Ct = 16,
  W = 28,
  dt = 7,
  Tt = 0.26,
  hs = 0.52,
  cs = 0.82,
  He = 3.3,
  x0 = 5.6,
  Re = 2.7,
  fs = 0.86,
  us = 1.14,
  We = 2.13,
  ot = 0.92,
  ds = 2.78,
  wt = 0,
  h0 = 1,
  Gt = 2,
  mt = 3,
  bt = 4,
  ge = 1,
  ce = 2,
  ie = 3,
  be = 4,
  me = 5,
  re = 6,
  je = 7,
  Ge = 8,
  W0 = 9,
  c0 = [Re, 2.65, 2.45, 3.05, 2.55, 3.25, 2.75, 2.7, 2.7, 2.9],
  Nt = 0,
  nt = 1,
  j0 = 2,
  Me = 3,
  Mt = 4,
  _t = 5,
  Bt = 6,
  ae = 7,
  Yt = 1,
  w0 = 2,
  Pe = 3,
  tt = (l) => l === h0 || l === Gt,
  U0 = (l) => l >= Me,
  f0 = 3,
  u0 = 3,
  le = 18,
  ye = f0 * W + 12,
  Ht = (l, e, t) => ((l + 1e5) * 2e5 + (e + 1e5)) * 2 + t,
  M0 = (l, e) => (l + 32768) * 65536 + (e + 32768),
  it = (l, e) => Math.floor(l / e),
  lt = (l, e) => ((l % e) + e) % e,
  Q = [2, 6, 10, 14, 18, 22, 26],
  Ze = [9, 22];
class ps {
  seed;
  ov;
  ovE = new Map();
  ovDyn = new Set();
  ovDead = new Set();
  blk = new Map();
  constructor(e) {
    ((this.ov = e), (this.seed = e.seed | 0), this.setOverrides(e));
  }
  setOverrides(e) {
    ((this.ov = e), this.ovE.clear(), this.ovDyn.clear(), this.ovDead.clear());
    for (const [t, s, o, a] of e.edges) this.ovE.set(Ht(t, s, o), a);
    for (const [t, s] of e.dyn || []) this.ovDyn.add(t + "," + s);
    for (const [t, s] of e.dead || []) this.ovDead.add(t + "," + s);
  }
  h(e, t, s) {
    let o = Math.imul(e | 0, 374761393) ^ Math.imul(t | 0, 668265263) ^ Math.imul((s + this.seed) | 0, 1274126177);
    return ((o = Math.imul(o ^ (o >>> 13), 1274126177)), (o ^= o >>> 16), (o = Math.imul(o, 2246822519)), (o ^= o >>> 13), (o >>> 0) / 4294967296);
  }
  noise(e, t, s, o) {
    const a = e / s,
      i = t / s,
      n = Math.floor(a),
      r = Math.floor(i);
    let c = a - n,
      h = i - r;
    ((c = c * c * (3 - 2 * c)), (h = h * h * (3 - 2 * h)));
    const u = this.h(n, r, o),
      d = this.h(n + 1, r, o),
      f = this.h(n, r + 1, o),
      p = this.h(n + 1, r + 1, o);
    return u + (d - u) * c + (f - u) * h + (u - d - f + p) * c * h;
  }
  sector(e, t) {
    return Math.hypot(e, t) < 40 || this.noise(e, t, 30, 900) < 0.45 ? 0 : 1 + Math.floor(this.h(Math.floor(e / 30), Math.floor(t / 30), 901) * 5);
  }
  blockType(e, t) {
    return e === 0 && t === 0
      ? Yt
      : e === 1 && t === 0
        ? Pe
        : (e === -1 && t === 0) || (e === 0 && (t === 1 || t === -1))
          ? Yt
          : (t === f0 && e >= u0 && e <= le) || this.noise(e, t, 3.1, 501) * 0.7 + this.noise(e, t, 1.4, 502) * 0.3 < 0.45
            ? Pe
            : this.noise(e, t, 2.3, 503) > 0.72 && !(Math.abs(e) <= 1 && Math.abs(t) <= 1)
              ? w0
              : Yt;
  }
  block(e, t) {
    const s = M0(e, t);
    let o = this.blk.get(s);
    if (!o && ((o = this.makeBlock(e, t)), this.blk.set(s, o), this.blk.size > 300)) {
      const a = this.blk.keys().next().value;
      this.blk.delete(a);
    }
    return o;
  }
  makeBlock(e, t) {
    const s = this.blockType(e, t),
      o = W * W,
      a = new Uint8Array(o),
      i = new Uint8Array(o),
      n = new Uint16Array(o),
      r = new Map(),
      c = new Set(),
      h = [],
      u = e * W,
      d = t * W;
    let f = 0;
    const p = () => this.h(e * 131 + f, t * 197 + f++ * 7, 600),
      v = { axis: p() < 0.5 ? 0 : 1, per: p() < 0.62 ? 2 : p() < 0.6 ? 1 : 3, neglect: 0, cool: p(), dark: !1 },
      m = p();
    ((v.neglect = m < 0.16 ? 0.74 : m < 0.42 ? 0.44 : m < 0.8 ? 0.28 : 0.14),
      (v.dark = m < 0.16),
      e === 0 && t === 0 && ((v.neglect = 0.24), (v.dark = !1), (v.per = 2)));
    const g = (y, R) => R * W + y,
      M = (y, R, q, G, S, U) => {
        const I = h.length + 1;
        for (let O = R; O < R + G; O++) for (let A = y; A < y + q; A++) ((a[g(A, O)] = bt), (i[g(A, O)] = S), (n[g(A, O)] = I));
        (h.push({ i0: u + y, j0: d + R, w: q, h: G, type: S, door: U, idx: I }), r.set(Ht(U[0], U[1], U[2]), Me));
      };
    if (s === Yt || s === w0) {
      if ((a.fill(s === Yt ? h0 : Gt), s === Yt && p() < 0.32 && !(e === 0 && t === 0))) {
        const y = 1 + Math.floor(p() * 3) * 7,
          R = 1 + Math.floor(p() * 3) * 7,
          q = p() < 0.5 ? 3 : 2,
          G = q === 3 ? 2 : 3,
          S = Math.floor(p() * 4),
          U = S === 0 ? [u + y + 1, d + R, 0] : S === 1 ? [u + y + 1, d + R + G, 0] : S === 2 ? [u + y, d + R + 1, 1] : [u + y + q, d + R + 1, 1];
        M(y, R, q, G, p() < 0.7 ? W0 : re, U);
      }
      if (p() < 0.3 && !(e === 0 && t === 0)) {
        const y = p() < 0.5 ? 0 : 1,
          R = 7 * (1 + Math.floor(p() * 3)),
          q = 7 * Math.floor(p() * 4),
          G = p() < 0.5 ? 7 : 3 + Math.floor(p() * 4);
        for (let S = 0; S < G && q + S < W; S++) c.add(y === 0 ? Ht(u + q + S, d + R, 0) : Ht(u + R, d + q + S, 1));
      }
    } else {
      const y = Q.length,
        R = new Uint8Array(y * y),
        q = new Uint8Array(y * y),
        G = (b, x) => {
          b >= 0 && x >= 0 && b < W && x < W && a[g(b, x)] !== bt && (a[g(b, x)] = mt);
        },
        S = t === f0 && e >= u0 && e <= le,
        U = ye - d,
        I = p() < 0.55 ? 1 : p() < 0.5 ? 2 : 0;
      for (let b = 0; b < I; b++) {
        const x = p(),
          k = x < 0.4 ? ie : x < 0.8 ? me : re;
        let _ = k === ie ? 2 : k === me ? (p() < 0.6 ? 2 : 3) : 1,
          L = k === ie ? 2 : k === me ? 1 : 2;
        if (k !== ie && p() < 0.5) {
          const C = _;
          ((_ = L), (L = C));
        }
        for (let C = 0; C < 12; C++) {
          const D = Math.floor(p() * (y - _)),
            V = Math.floor(p() * (y - L)),
            H = Q[D] + 1,
            B = Q[D + _] - 1,
            K = Q[V] + 1,
            at = Q[V + L] - 1;
          if (S && !(at < U - 1 || K > U + 2)) continue;
          let vt = !0;
          for (let rt = K; rt <= at && vt; rt++)
            for (let gt = H; gt <= B; gt++)
              if (a[g(gt, rt)] !== wt) {
                vt = !1;
                break;
              }
          if (!vt) continue;
          const xt = h.length + 1;
          for (let rt = K; rt <= at; rt++) for (let gt = H; gt <= B; gt++) ((a[g(gt, rt)] = bt), (i[g(gt, rt)] = k), (n[g(gt, rt)] = xt));
          h.push({ i0: u + H, j0: d + K, w: B - H + 1, h: at - K + 1, type: k, door: [0, 0, -1], idx: xt });
          for (let rt = D + 1; rt < D + _; rt++) for (let gt = V + 1; gt < V + L; gt++) q[gt * y + rt] = 1;
          break;
        }
      }
      const O = (b, x, k, _) => {
          const L = Math.min(Q[b], Q[k]),
            C = Math.max(Q[b], Q[k]),
            D = Math.min(Q[x], Q[_]),
            V = Math.max(Q[x], Q[_]);
          for (let H = D; H <= V; H++) for (let B = L; B <= C; B++) if (a[g(B, H)] === bt) return !1;
          return !0;
        },
        A = (b, x, k, _, L) => {
          const C = Math.min(Q[b], Q[k]),
            D = Math.max(Q[b], Q[k]),
            V = Math.min(Q[x], Q[_]),
            H = Math.max(Q[x], Q[_]);
          for (let B = V; B <= H; B++) for (let K = C; K <= D; K++) (G(K, B), L && (V === H ? G(K, B + 1) : G(K + 1, B)));
        },
        E = [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ],
        z = (b, x) => b >= 0 && x >= 0 && b < y && x < y && !q[x * y + b],
        P = (b, x) => {
          const k = [[b, x]];
          for (R[x * y + b] = 1; k.length;) {
            const [_, L] = k[k.length - 1],
              C = E.filter(([K, at]) => {
                const vt = _ + K,
                  xt = L + at;
                return z(vt, xt) && !R[xt * y + vt] && O(_, L, vt, xt);
              });
            if (!C.length) {
              k.pop();
              continue;
            }
            const [D, V] = C[Math.floor(p() * C.length)],
              H = _ + D,
              B = L + V;
            ((R[B * y + H] = 1), A(_, L, H, B, p() < 0.14), k.push([H, B]));
          }
        };
      P(0, Math.floor(p() * y));
      for (let b = 0; b < 3; b++)
        for (let x = 0; x < y; x++)
          for (let k = 0; k < y; k++)
            if (!(!z(k, x) || R[x * y + k]))
              for (const [_, L] of E) {
                const C = k + _,
                  D = x + L;
                if (z(C, D) && R[D * y + C] && O(k, x, C, D)) {
                  (A(k, x, C, D, !1), P(k, x));
                  break;
                }
              }
      for (let b = 0; b < y; b++)
        for (let x = 0; x < y; x++)
          z(x, b) &&
            (z(x + 1, b) && p() < 0.13 && O(x, b, x + 1, b) && A(x, b, x + 1, b, !1), z(x, b + 1) && p() < 0.13 && O(x, b, x, b + 1) && A(x, b, x, b + 1, !1));
      for (const b of Ze)
        for (let x = 0; x <= 2; x++) (G(b, x), G(b + 1, x), G(b, W - 1 - x), G(b + 1, W - 1 - x), G(x, b), G(x, b + 1), G(W - 1 - x, b), G(W - 1 - x, b + 1));
      if (S) {
        for (let b = 0; b < W && !(e === le && b > 24); b++) (G(b, U), G(b, U + 1));
        e === le && (r.set(Ht(u + 25, d + U, 1), Bt), r.set(Ht(u + 25, d + U + 1, 1), Bt));
      }
      const T = (b, x, k, _) => {
        const L = [];
        for (let D = b; D < b + k; D++)
          (x > 0 && a[g(D, x - 1)] === mt && L.push([u + D, d + x, 0, Math.abs(D - b - (k - 1) / 2)]),
            x + _ < W && a[g(D, x + _)] === mt && L.push([u + D, d + x + _, 0, Math.abs(D - b - (k - 1) / 2)]));
        for (let D = x; D < x + _; D++)
          (b > 0 && a[g(b - 1, D)] === mt && L.push([u + b, d + D, 1, Math.abs(D - x - (_ - 1) / 2)]),
            b + k < W && a[g(b + k, D)] === mt && L.push([u + b + k, d + D, 1, Math.abs(D - x - (_ - 1) / 2)]));
        if (!L.length) return null;
        L.sort((D, V) => D[3] - V[3]);
        const C = L[Math.min(L.length - 1, Math.floor(p() * Math.min(2, L.length)))];
        return [C[0], C[1], C[2]];
      };
      for (const b of h) {
        const x = T(b.i0 - u, b.j0 - d, b.w, b.h);
        x && ((b.door = x), r.set(Ht(x[0], x[1], x[2]), Me));
      }
      const F = () => {
          const b = p();
          return b < 0.24 ? ge : b < 0.4 ? ce : b < 0.52 ? be : b < 0.7 ? re : b < 0.88 ? je : Ge;
        },
        N = { [ge]: [3, 3, 3, 4], [ce]: [2, 2, 2, 3], [be]: [3, 3, 3, 3], [re]: [2, 3, 3, 4], [je]: [2, 3, 2, 3], [Ge]: [3, 3, 3, 3] };
      for (let b = 0; b < 18; b++) {
        const x = F(),
          [k, _, L, C] = N[x];
        for (let D = 0; D < 22; D++) {
          let V = k + Math.floor(p() * (_ - k + 1)),
            H = L + Math.floor(p() * (C - L + 1));
          if (p() < 0.5) {
            const xt = V;
            ((V = H), (H = xt));
          }
          const B = Math.floor(p() * (W - V + 1)),
            K = Math.floor(p() * (W - H + 1));
          let at = !0;
          for (let xt = K; xt < K + H && at; xt++)
            for (let rt = B; rt < B + V; rt++)
              if (a[g(rt, xt)] !== wt) {
                at = !1;
                break;
              }
          if (!at) continue;
          const vt = T(B, K, V, H);
          if (vt) {
            M(B, K, V, H, x, vt);
            break;
          }
        }
      }
    }
    return { type: s, cell: a, rt: i, rid: n, door: r, wall: c, rooms: h, zone: v };
  }
  kind(e, t) {
    const s = it(e, W),
      o = it(t, W);
    return this.block(s, o).cell[lt(t, W) * W + lt(e, W)];
  }
  roomType(e, t) {
    const s = it(e, W),
      o = it(t, W);
    return this.block(s, o).rt[lt(t, W) * W + lt(e, W)];
  }
  cid(e, t) {
    const s = it(e, W),
      o = it(t, W),
      a = this.block(s, o),
      i = lt(t, W) * W + lt(e, W);
    return a.cell[i] === bt ? a.rid[i] + (M0(s, o) % 1e5) * 1e3 : -a.cell[i];
  }
  slab(e, t) {
    const s = this.kind(e, t);
    return s === h0 ? He : s === Gt ? x0 : s === mt ? Re : s === bt ? c0[this.roomType(e, t)] : 0;
  }
  blockAt(e, t) {
    return this.block(it(e, W), it(t, W));
  }
  roomsNear(e, t, s, o) {
    const a = [];
    for (let i = it(t, W); i <= it(o, W); i++)
      for (let n = it(e, W); n <= it(s, W); n++)
        for (const r of this.block(n, i).rooms) r.i0 + r.w > e && r.j0 + r.h > t && r.i0 <= s && r.j0 <= o && a.push(r);
    return a;
  }
  edge(e, t, s) {
    const o = Ht(e, t, s);
    if (this.ovE.size) {
      const d = this.ovE.get(o);
      if (d !== void 0) return d;
    }
    const a = s === 0 ? e : e - 1,
      i = s === 0 ? t - 1 : t,
      n = this.kind(a, i),
      r = this.kind(e, t);
    if (n === wt && r === wt) return Nt;
    const c = this.blockAt(a, i),
      h = this.blockAt(e, t);
    let u = h.door.get(o);
    if ((u === void 0 && c !== h && (u = c.door.get(o)), u !== void 0)) return u === Bt || u === ae || (n !== wt && r !== wt) ? u : nt;
    if (n === wt || r === wt) return nt;
    if (tt(n) && tt(r)) {
      if (h.wall.has(o) || (c !== h && c.wall.has(o))) return nt;
      if (c !== h) {
        const d = s === 0 ? e : t,
          f = it(d, W),
          p = s === 0 ? t : e,
          v = lt(d, W);
        if (this.fireWall(f, p, s, c.type !== h.type)) {
          const m = 1 + Math.floor(this.h(f, p * 2 + s, 621) * 8),
            g = 3 + Math.floor(this.h(f, p * 2 + s, 622) * 2),
            M = 15 + Math.floor(this.h(f, p * 2 + s, 623) * 8),
            y = 3 + Math.floor(this.h(f, p * 2 + s, 624) * 3);
          return (v >= m && v < m + g) || (v >= M && v < M + y) ? j0 : nt;
        }
      }
      return Nt;
    }
    if (n === mt && r === mt) return Nt;
    if ((n === mt && tt(r)) || (r === mt && tt(n))) {
      const d = s === 0 ? e : t,
        f = lt(d, W),
        p = Ze.indexOf(f) >= 0 ? f : Ze.indexOf(f - 1) >= 0 ? f - 1 : -1;
      if (p < 0) return nt;
      const v = it(s === 0 ? e : t, W),
        m = s === 0 ? t : e;
      return this.portOpen(v, p, m, s) ? (f === p ? Mt : _t) : nt;
    }
    return n === bt && r === bt && this.cid(a, i) === this.cid(e, t) ? Nt : nt;
  }
  fireWall(e, t, s, o) {
    const a = it(t, W);
    return Math.abs(e) <= 1 && Math.abs(a) <= 1 ? !1 : this.h(e * 7 + s, t, 620) < (o ? 0.55 : 0.2);
  }
  portOpen(e, t, s, o) {
    return o === 1 && s === W && e === 0 ? !0 : this.h(e * 3 + t, s * 5 + o, 610) < 0.76;
  }
  post(e, t) {
    const s = this.kind(e - 1, t - 1),
      o = this.kind(e, t - 1),
      a = this.kind(e - 1, t),
      i = this.kind(e, t);
    if (lt(e, dt) === 0 && lt(t, dt) === 0) {
      const n = (tt(s) ? 1 : 0) + (tt(o) ? 1 : 0) + (tt(a) ? 1 : 0) + (tt(i) ? 1 : 0),
        r = (s === wt ? 1 : 0) + (o === wt ? 1 : 0) + (a === wt ? 1 : 0) + (i === wt ? 1 : 0);
      if (n === 4 || (n >= 2 && n + r === 4)) return s === Gt || o === Gt || a === Gt || i === Gt ? 3 : 2;
    }
    return this.edge(e, t, 0) === nt || this.edge(e - 1, t, 0) === nt || this.edge(e, t, 1) === nt || this.edge(e, t - 1, 1) === nt ? 1 : 0;
  }
  beamX(e, t) {
    return lt(t, dt) === 0 && tt(this.kind(e, t - 1)) && tt(this.kind(e, t)) && this.edge(e, t, 0) === Nt;
  }
  beamZ(e, t) {
    return lt(e, dt) === 0 && tt(this.kind(e - 1, t)) && tt(this.kind(e, t)) && this.edge(e, t, 1) === Nt;
  }
  marked(e, t) {
    return this.block(e, t).type !== Yt ? !1 : (e === 0 && t === 0) || this.h(e, t, 830) < 0.62;
  }
  bayOri(e, t) {
    return this.block(e, t).zone.axis;
  }
  neglectAt(e, t) {
    const s = e / (W * w) - 0.5,
      o = t / (W * w) - 0.5,
      a = Math.floor(s),
      i = Math.floor(o);
    let n = s - a,
      r = o - i;
    ((n = n * n * (3 - 2 * n)), (r = r * r * (3 - 2 * r)));
    const c = (u, d) => {
        const f = this.block(u, d);
        return f.type === Pe ? 0.3 : f.zone.neglect;
      },
      h = this.block(Math.floor(e / (W * w)), Math.floor(t / (W * w)));
    return Math.floor(e / (W * w)) === 0 && Math.floor(t / (W * w)) === 0
      ? h.zone.neglect
      : (c(a, i) * (1 - n) + c(a + 1, i) * n) * (1 - r) + (c(a, i + 1) * (1 - n) + c(a + 1, i + 1) * n) * r;
  }
  fixState(e, t, s) {
    const o = this.h(Math.round(e * 10), Math.round(t * 10), 75),
      a = Math.round(e * 10) + "," + Math.round(t * 10);
    return this.ovDyn.size && this.ovDyn.has(a) ? 2 : (this.ovDead.size && this.ovDead.has(a)) || o < s ? 1 : o < s + 0.006 ? 2 : 0;
  }
  fixKey(e) {
    return [Math.round(e.x * 10), Math.round(e.z * 10)];
  }
  mkFix(e, t, s, o, a, i, n) {
    const r = Math.round(e * 10),
      c = Math.round(s * 10),
      h = this.fixState(e, s, i),
      u = this.h(r, c, 77) < n ? 1 : 0,
      d = this.h(r, c, 79),
      f = (a === 0 || a === 2) && this.h(r, c, 80) < 0.11,
      p =
        a === 1 || a === 3
          ? [1, 0.86, 0.62]
          : f
            ? [1.04, 0.9, 0.86]
            : u
              ? [0.93 - 0.03 * d, 1, 1.04 - 0.08 * d]
              : d > 0.85
                ? [1.04, 0.98, 0.8]
                : [1, 0.985, 0.9 - 0.05 * d],
      v = (a === 1 ? 0.3 : a === 3 ? 0.36 : a === 2 ? 1.5 * (0.7 + 0.35 * this.h(r, c, 76)) : 0.6 + 0.5 * this.h(r, c, 76)) * (f ? 0.38 : 1);
    return {
      i: Math.floor(e / w),
      j: Math.floor(s / w),
      x: e,
      y: t,
      z: s,
      axis: o,
      kind: a,
      state: h,
      power: v,
      tint: p,
      voice: Math.floor(this.h(r, c, 78) * 6),
      id: (r * 73856093) ^ (c * 19349663),
    };
  }
  fixtures(e, t, s, o) {
    const a = [];
    for (let i = it(t, dt) - 1; i <= it(t + o, dt); i++)
      for (let n = it(e, dt) - 1; n <= it(e + s, dt); n++) {
        const r = n * dt + 3,
          c = i * dt + 3,
          h = this.kind(r, c);
        if (!tt(h)) continue;
        const u = this.blockAt(r, c),
          d = u.zone,
          f = h === Gt,
          p = f ? 2 : d.per,
          v = d.axis,
          m = p === 1 ? [3.5] : p === 2 ? [2, 5] : [1.4, 3.5, 5.6];
        for (const g of m) {
          const M = v === 0 ? (n * dt + g) * w : (n * dt + 3.5) * w,
            y = v === 0 ? (i * dt + 3.5) * w : (i * dt + g) * w,
            R = Math.floor(M / w),
            q = Math.floor(y / w);
          R < e ||
            q < t ||
            R >= e + s ||
            q >= t + o ||
            (tt(this.kind(R, q)) && a.push(this.mkFix(M, f ? x0 - 1 : He - 0.07, y, v, f ? 2 : 0, this.neglectAt(M, y), d.cool)));
        }
      }
    for (let i = t; i < t + o; i++)
      for (let n = e; n < e + s; n++)
        if (this.kind(n, i) === mt) {
          const c = lt(n, W),
            h = lt(i, W);
          lt(c, 4) === 2 && lt(h, 4) === 2 && this.h(n, i, 81) < 0.8
            ? a.push(this.mkFix((n + 0.5) * w, Re - 0.12, (i + 0.5) * w, 0, 1, 0.26, 0))
            : i === ye && lt(n, 4) === 0 && this.kind(n, i + 1) === mt && a.push(this.mkFix((n + 0.5) * w, Re - 0.12, (i + 1) * w, 0, 1, 0.2, 0));
        }
    for (const i of this.roomsNear(e, t, e + s - 1, t + o - 1)) {
      const n = (i.i0 + i.w / 2) * w,
        r = (i.j0 + i.h / 2) * w,
        c = c0[i.type],
        h = this.h(i.i0, i.j0, 83) < 0.12,
        u = (d, f, p, v = c - 0.08) => {
          const m = Math.floor(d / w),
            g = Math.floor(f / w);
          m >= e && g >= t && m < e + s && g < t + o && a.push(this.mkFix(d, v, f, i.w >= i.h ? 0 : 1, p, h ? 1 : 0.15, 0.5));
        };
      if (i.type === ge || i.type === ce || i.type === Ge) u(n, r, 3, c - 0.62);
      else if (i.type === ie) (u(n, (i.j0 + i.h * 0.3) * w, 0), u(n, (i.j0 + i.h * 0.7) * w, 0));
      else if (i.type === me) {
        i.w >= i.h ? i.w : i.h;
        for (let d = 0; d < 3; d++) {
          const f = (d + 0.5) / 3;
          u(i.w >= i.h ? (i.i0 + i.w * f) * w : n, i.w >= i.h ? r : (i.j0 + i.h * f) * w, 0);
        }
      } else u(n, r, i.type === be ? 1 : 0);
    }
    return a;
  }
  signs(e, t, s, o) {
    const a = [];
    for (let i = t; i <= t + o; i++)
      for (let n = e; n <= e + s; n++)
        for (let r = 0; r < 2; r++) {
          if (this.edge(n, i, r) !== Mt) continue;
          const c = r === 0 ? n : n - 1,
            h = r === 0 ? i - 1 : i,
            d = tt(this.kind(c, h)) ? -1 : 1,
            f = r === 0 ? this.edge(n + 1, i, 0) === _t : this.edge(n, i + 1, 1) === _t,
            p = r === 0 ? this.edge(n - 1, i, 0) === _t : this.edge(n, i - 1, 1) === _t,
            v = f ? 1 : p ? 0 : 0.5,
            m = r === 0 ? (n + v) * w : n * w + d * (Tt / 2 + 0.07),
            g = r === 0 ? i * w + d * (Tt / 2 + 0.07) : (i + v) * w;
          a.push({ x: m, y: We + 0.32, z: g, nx: r === 0 ? 0 : d, nz: r === 0 ? d : 0, id: (n * 92821) ^ (i * 68917) ^ r });
        }
    return a;
  }
  region(e, t, s, o) {
    const a = s + 1,
      i = new Uint8Array(a * (o + 1)),
      n = new Uint8Array(a * (o + 1)),
      r = new Uint8Array(a * (o + 1)),
      c = new Uint8Array(s * o),
      h = new Uint8Array(s * o),
      u = new Float32Array(s * o),
      d = new Uint8Array(s * (o + 1)),
      f = new Uint8Array(a * o);
    for (let p = 0; p < o; p++)
      for (let v = 0; v < s; v++) {
        const m = p * s + v;
        ((c[m] = this.kind(e + v, t + p)), (h[m] = c[m] === bt ? this.roomType(e + v, t + p) : 0), (u[m] = this.slab(e + v, t + p)));
      }
    for (let p = 0; p <= o; p++)
      for (let v = 0; v <= s; v++) {
        const m = p * a + v;
        (v < s && (i[m] = this.edge(e + v, t + p, 0)), p < o && (n[m] = this.edge(e + v, t + p, 1)));
      }
    for (let p = 0; p <= o; p++) for (let v = 0; v <= s; v++) r[p * a + v] = this.post(e + v, t + p);
    for (let p = 0; p <= o; p++) for (let v = 0; v < s; v++) d[p * s + v] = this.beamX(e + v, t + p) ? 1 : 0;
    for (let p = 0; p < o; p++) for (let v = 0; v <= s; v++) f[p * a + v] = this.beamZ(e + v, t + p) ? 1 : 0;
    return {
      i0: e,
      j0: t,
      w: s,
      h: o,
      ex: i,
      ez: n,
      cell: c,
      rt: h,
      hs: u,
      post: r,
      bx: d,
      bz: f,
      fix: this.fixtures(e, t, s, o),
      signs: this.signs(e, t, s, o),
    };
  }
  landing() {
    return { x: 18.6 * w, z: 10.2 * w, yaw: -Math.PI / 2 - 0.16 };
  }
}
const ke = (l, e, t) => (e < l.i0 || t < l.j0 || e >= l.i0 + l.w || t > l.j0 + l.h ? nt : l.ex[(t - l.j0) * (l.w + 1) + (e - l.i0)]),
  ze = (l, e, t) => (e < l.i0 || t < l.j0 || e > l.i0 + l.w || t >= l.j0 + l.h ? nt : l.ez[(t - l.j0) * (l.w + 1) + (e - l.i0)]),
  Te = (l, e, t) => (e < l.i0 || t < l.j0 || e > l.i0 + l.w || t > l.j0 + l.h ? 0 : l.post[(t - l.j0) * (l.w + 1) + (e - l.i0)]),
  d0 = (l, e, t) => (e < l.i0 || t < l.j0 || e >= l.i0 + l.w || t >= l.j0 + l.h ? 0 : l.hs[(t - l.j0) * l.w + (e - l.i0)]),
  ms = (l, e, t) => (e < l.i0 || t < l.j0 || e >= l.i0 + l.w || t > l.j0 + l.h ? 0 : l.bx[(t - l.j0) * l.w + (e - l.i0)]),
  vs = (l, e, t) => (e < l.i0 || t < l.j0 || e > l.i0 + l.w || t >= l.j0 + l.h ? 0 : l.bz[(t - l.j0) * (l.w + 1) + (e - l.i0)]),
  Le = (l) => (l === 2 ? fs : l === 3 ? us : l === 1 ? Tt : 0),
  B0 = (l) => (l > 4 ? cs : hs);
function te(l, e, t, s, o, a, i, n = !1, r = !1) {
  let c = Math.floor(e / w),
    h = Math.floor(s / w);
  const u = Math.floor(o / w),
    d = Math.floor(i / w),
    f = o - e,
    p = i - s,
    v = a - t,
    m = f > 0 ? 1 : -1,
    g = p > 0 ? 1 : -1;
  let M = f !== 0 ? ((c + (m > 0 ? 1 : 0)) * w - e) / f : 1 / 0,
    y = p !== 0 ? ((h + (g > 0 ? 1 : 0)) * w - s) / p : 1 / 0;
  const R = f !== 0 ? w / Math.abs(f) : 1 / 0,
    q = p !== 0 ? w / Math.abs(p) : 1 / 0;
  let G = 0,
    S = 0,
    U = 0;
  const I = (O, A) => {
    for (let E = 0; E < 2; E++)
      for (let z = 0; z < 2; z++) {
        const P = Te(l, O + E, A + z);
        if (P < 2) continue;
        const T = (O + E) * w,
          F = (A + z) * w,
          N = Le(P) / 2;
        let b = 0,
          x = 1;
        if (Math.abs(f) < 1e-9) {
          if (e < T - N || e > T + N) continue;
        } else {
          let k = (T - N - e) / f,
            _ = (T + N - e) / f;
          if (k > _) {
            const L = k;
            ((k = _), (_ = L));
          }
          ((b = Math.max(b, k)), (x = Math.min(x, _)));
        }
        if (Math.abs(p) < 1e-9) {
          if (s < F - N || s > F + N) continue;
        } else {
          let k = (F - N - s) / p,
            _ = (F + N - s) / p;
          if (k > _) {
            const L = k;
            ((k = _), (_ = L));
          }
          ((b = Math.max(b, k)), (x = Math.min(x, _)));
        }
        if (b < x && x > 0.002 && b < 0.998) return !0;
      }
    return !1;
  };
  for (; S++ < 400;) {
    const O = d0(l, c, h),
      A = Math.min(1, Math.min(M, y));
    if (O <= 0) {
      if (!n) return 1;
      G += 3;
    } else if (Math.max(t + v * U, t + v * A) > O + 0.01) {
      if (!n) return 1;
      G++;
    }
    if (I(c, h)) {
      if (!n) return 1;
      G += 2;
    }
    if (c === u && h === d) break;
    let E,
      z,
      P = 0;
    if (M < y) {
      z = M;
      const F = m > 0 ? c + 1 : c;
      ((E = ze(l, F, h)), (P = vs(l, F, h)), (c += m), (M += R));
    } else {
      z = y;
      const F = g > 0 ? h + 1 : h;
      ((E = ke(l, c, F)), (P = ms(l, c, F)), (h += g), (y += q));
    }
    if (z > 1) break;
    U = z;
    const T = t + v * z;
    if (E === nt || (E === j0 && T > ds) || (U0(E) && (!r || T > We))) {
      if (!n) return 1;
      G++;
    }
    if (P) {
      const F = Math.max(d0(l, c, h), 0.01);
      if (T > F - B0(F) && T < F + 0.01) {
        if (!n) return 1;
        G++;
      }
    }
  }
  return G;
}
const Ue = 24;
function gs() {
  return {
    uL: { value: Array.from({ length: St }, () => new Ot(0, -100, 0, 0)) },
    uLC: { value: Array.from({ length: St }, () => new Y(1, 1, 1)) },
    uTime: { value: 0 },
    uSmooth: { value: null },
    uNoise: { value: null },
    uFog: { value: new Ot(22e-5, 23e-5, 24e-5, 52) },
    uHaze: { value: new Ot(0.01, 0.01, 0.01, 0.01) },
    uMirror: { value: 1 },
    uFlat: { value: 0 },
    uExit: { value: 1 },
    uRefl: { value: null },
    uReflOn: { value: 0 },
    uView: { value: new G0(1, 1) },
    uPud: { value: Array.from({ length: Ue }, () => new Ot(0, 0, 0, 0)) },
    uPudN: { value: 0 },
  };
}
const ue = `
#define NL ${St}
#define NP ${Ue}
#define PI 3.14159265
uniform sampler2D uLm, uLm2; uniform float uMains; uniform vec4 uDyn; uniform float uExit;
uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform float uTime; uniform sampler2D uSmooth, uNoise; uniform vec4 uFog; uniform vec4 uHaze; uniform float uFlat; uniform sampler2D uGlyph;
varying vec3 vP; varying vec3 vN; varying vec2 vLm; varying float vTag;
#define FLAT(rho) if (uFlat > 0.5) { gl_FragColor = vec4(rho * irr() / PI, 1.0); return; }
const vec3 EXITC = vec3(0.18, 1.0, 0.42);
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3 sm(vec2 p){ return texture2D(uSmooth, p).rgb; }
float nz(vec2 p){ return texture2D(uNoise, p).r; }
/* value noise from the hash, for fine grain the textures don't have */
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0)); return mix(mix(a, b, f.x), mix(c, d, f.x), f.y); }
float fbm(vec2 p){ return vn(p) * 0.5 + vn(p * 2.03 + 7.1) * 0.27 + vn(p * 4.1 + 3.3) * 0.15 + vn(p * 8.3 + 1.7) * 0.08; }
vec3 irr(){ vec4 t = texture2D(uLm, vLm), t2 = texture2D(uLm2, vLm); return (max(t.rgb, 0.0) + vec3(1.0, 1.0, 0.95) * dot(max(t2, 0.0), uDyn)) * uMains + max(t.a, 0.0) * EXITC * uExit; }
/* how a fixture throws light toward a point: L = direction from the point to the light. bulbs (negative power) every way alike */
float emis(float Ly, float bulb){ if (bulb > 0.5) return 1.0; float s = sqrt(max(0.0, 1.0 - Ly * Ly)); return Ly > 0.0 ? 0.62 * Ly + 0.38 * s : 0.38 * s * (1.0 + 0.82 * Ly); }
/* the fixtures near the camera: rgb = specular radiance, a = how much the bumped normal changes the diffuse */
vec4 nearLights(vec3 P, vec3 Ng, vec3 N, vec3 V, float rough, float f0, vec3 E){
  float dg = 0.0, dn = 0.0; vec3 sp = vec3(0.0); float nv = max(dot(N, V), 0.02);
  for (int i = 0; i < NL; i++) {
    vec3 Lv = uL[i].xyz - P; if (uL[i].w == 0.0 || dot(Lv, Lv) >= 110.25) continue;   /* too far off: adds nothing */
    float d2 = max(dot(Lv, Lv), 0.04); float d = sqrt(d2); vec3 L = Lv / d;
    float pw = abs(uL[i].w), bulb = uL[i].w < 0.0 ? 1.0 : 0.0;
    float w = pw * emis(L.y, bulb) / d2 * (1.0 - smoothstep(8.0, 10.5, d));
    float a = max(dot(Ng, L), 0.0), b = max(dot(N, L), 0.0); dg += w * a; dn += w * b; if (w * b <= 0.0) continue;
    float al = clamp(rough * rough + (bulb > 0.5 ? 0.05 : 0.36) / d, 0.02, 1.0), al0 = max(rough * rough, 0.02);
    vec3 Hh = normalize(L + V); float nh = max(dot(N, Hh), 0.0);
    float dd = nh * nh * (al * al - 1.0) + 1.0; float D = al * al / (PI * dd * dd) * (al0 * al0) / (al * al) * (al / al0);
    float k = al * 0.5; float G = 1.0 / ((b * (1.0 - k) + k) * (nv * (1.0 - k) + k) * 4.0);
    float F = f0 + (1.0 - f0) * pow(1.0 - max(dot(Hh, V), 0.0), 5.0);
    sp += uLC[i] * (w * 0.36 * b * D * G * F);
  }
  float lum = dot(E, vec3(0.3, 0.6, 0.1)); float expect = dg * 0.36;
  float vis = clamp(lum / max(expect, 1e-4), 0.0, 1.0);
  float bump = clamp((dn + 0.6 * dg + 0.004) / (1.6 * dg + 0.004), 0.55, 1.6);
  return vec4(sp * vis, bump);
}
/* stencilled paint: one character of the glyph atlas (16 x 4 cells; 0-9, A-Z, then an arrow). lp: 0..1 across the character */
float glyph(vec2 lp, float ch){ if (lp.x < 0.0 || lp.y < 0.0 || lp.x > 1.0 || lp.y > 1.0) return 0.0; vec2 cell = vec2(mod(ch, 16.0), floor(ch / 16.0)); return texture2D(uGlyph, (cell + lp) / vec2(16.0, 4.0)).a; }
/* air: dust in the light (haze, the colour of the light round you, thickening with distance), then dark at the edge of what's built */
vec3 fogged(vec3 c){ float d = length(vP - cameraPosition); c = mix(c, uHaze.rgb, 1.0 - exp(-uHaze.w * d)); return mix(c, uFog.rgb, smoothstep(uFog.w * 0.45, uFog.w, d)); }
/* board-formed concrete, shared by walls, pillars, beams and the slab: (u, v) in metres on the surface, seed per surface.
   returns albedo, and writes the normal perturbation (tangent space x, y) and roughness */
vec3 concrete(vec2 uv, float seed, out vec2 nb, out float rough, float wet){
  vec3 s1 = sm(uv * 0.037 + seed * 0.13), s2 = sm(uv * 0.19 + seed * 0.29 + 0.5), s3 = sm(uv * 0.83 + seed * 0.71);
  float g = 0.345 + 0.07 * (s1.r - 0.5) + 0.1 * (s2.g - 0.5) + 0.07 * (s3.b - 0.5);
  /* aggregate and fines: speckle at two scales */
  float sp1 = vn(uv * 61.0 + seed), sp2 = vn(uv * 173.0 + seed * 3.1);
  g += 0.045 * (sp1 - 0.5) + 0.03 * (sp2 - 0.5);
  /* bug holes: small dark air voids */
  float bh = smoothstep(0.80, 0.9, sm(uv * 0.9 + seed * 0.37).b * 0.5 + nz(uv * 0.31 + seed * 0.13) * 0.5) * smoothstep(0.55, 0.75, vn(uv * 29.0 + seed * 5.7 + sm(uv * 2.1).r * 7.0));
  g *= 1.0 - 0.45 * bh;
  vec3 a = vec3(g) * vec3(1.0, 0.993, 0.972) * mix(vec3(1.0), vec3(1.03, 1.0, 0.94), s2.r * 0.6);
  /* the surface itself is smooth off the form: only the pores and a faint orange-peel of the fines break it up */
  float h1 = vn(uv * 19.0 + seed * 1.3), h2 = vn(uv * 19.0 + seed * 1.3 + vec2(0.05, 0.0)), h3 = vn(uv * 19.0 + seed * 1.3 + vec2(0.0, 0.05));
  nb = vec2(h2 - h1, h3 - h1) * 0.55 + vec2(sp2 - 0.5) * 0.04;
  rough = 0.86 - 0.06 * s3.g - 0.35 * wet;
  return a;
}
`,
  bs = `
attribute vec2 lm; attribute float tag; uniform float uMirror; varying vec3 vP; varying vec3 vN; varying vec2 vLm; varying float vTag;
/* uMirror: -1 while the world is drawn upside down for the reflection in the water (level1.ts), so the normals turn over with it */
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normal * vec3(1.0, uMirror, 1.0); vLm = lm; vTag = tag; gl_Position = projectionMatrix * viewMatrix * w; }
`,
  xs =
    ue +
    `
uniform sampler2D uRefl; uniform float uReflOn; uniform vec2 uView; uniform vec4 uPud[NP]; uniform float uPudN;
void main(){
  FLAT(vec3(0.25, 0.25, 0.24))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 V = normalize(cameraPosition - vP); vec3 E = irr(); vec2 p = vP.xz;
  vec2 nb; float rough;
  vec3 s1 = sm(p * 0.021), s2 = sm(p * 0.071 + 0.31), s3 = sm(p * 0.29 + 0.17);
  /* the slab: trowelled smooth, then forty years of wear. a different, slightly greener grey than the walls */
  vec3 alb = concrete(p * 0.8, 3.0, nb, rough, 0.0) * vec3(0.97, 0.985, 0.99) * 0.74;
  alb *= 0.9 + 0.2 * smoothstep(0.2, 0.8, s1.g);
  /* trowel arcs: faint swirls of slightly darker, burnished cement */
  float sw = sin(length(fract(p * 0.55) - 0.5) * 38.0 + s2.r * 9.0); alb *= 1.0 - 0.025 * smoothstep(0.6, 1.0, sw);
  { float nd = length(cameraPosition - vP); if (nd < 7.0) { float fk = 1.0 - smoothstep(3.0, 7.0, nd); vec2 gc = floor(p * 95.0), gf = fract(p * 95.0) - 0.5; float gh = hash12(gc); float ex = smoothstep(0.52, 0.74, s2.r * 0.6 + s3.g * 0.4); float st = step(0.72, gh) * (1.0 - smoothstep(0.16, 0.42, length(gf - (hash22(gc) - 0.5) * 0.3))) * ex * fk; alb = mix(alb, alb * mix(vec3(0.62, 0.60, 0.58), vec3(1.42, 1.36, 1.25), hash12(gc + 3.0)), st * 0.8);
      float c1 = vn(p * 3.1 + 9.0) + 0.4 * vn(p * 9.0), cm = smoothstep(0.55, 0.8, s1.b); alb *= 1.0 - 0.42 * (1.0 - smoothstep(0.0, 0.012, abs(c1 - 0.7))) * cm * fk; } }
  /* sawn control joints every 4.2 m (half a bay), and in corridors every 2.4 m across */
  float jw = 0.0;
  if (vTag < 0.5) { vec2 q = abs(fract(p / 4.2 + 0.5) - 0.5) * 4.2; jw = 1.0 - smoothstep(0.003, 0.009, min(q.x, q.y)); }
  else { vec2 q = abs(fract(p / 2.4 + 0.5) - 0.5) * 2.4; jw = (1.0 - smoothstep(0.003, 0.008, min(q.x, q.y))) * 0.8; }
  alb *= 1.0 - 0.55 * jw;
  /* where water has stood and dried: pale tide marks and dark centres. damp patches that haven't dried */
  float stain = smoothstep(0.62, 0.74, s1.r * 0.7 + s2.b * 0.3);
  float ring = smoothstep(0.58, 0.62, s1.r * 0.7 + s2.b * 0.3) * (1.0 - stain);
  alb = mix(alb, alb * vec3(0.78, 0.78, 0.76), stain * 0.6); alb += ring * 0.025;
  float damp = smoothstep(0.60, 0.76, s2.g * 0.6 + s3.r * 0.4) * (vTag > 0.5 ? 0.35 : 1.0);
  /* scuffs and dirt near the walls and along the walking lines */
  float dirt = smoothstep(0.45, 0.85, s3.b) * 0.12; alb *= 1.0 - dirt;
  /* big soft patches: the slab was poured in sections and has worn in its own way ever since */
  vec3 f1 = sm(p * 0.035 + 0.9), f2 = sm(p * 0.12 + 2.2);
  alb *= 0.72 + 0.42 * smoothstep(0.2, 0.85, f1.b * 0.6 + f2.r * 0.4);
  alb = mix(alb, alb * vec3(1.05, 1.0, 0.9), smoothstep(0.6, 0.85, f2.g) * 0.4);
  if (vTag < 0.5) {
    /* ---- paint, in the blocks that were ever marked: bays straddling the pillar lines, faded, half of it worn off ---- */
    vec2 blk = floor(p / 33.6); float marked = step(0.05, vTag) * step(vTag, 0.25), ori = step(0.15, vTag);
    vec2 bl = p - floor(p / 8.4) * 8.4, q = ori > 0.5 ? bl.yx : bl, bayId = floor(p / 8.4);
    float stall = floor(q.x / 2.8);
    if (marked > 0.5) {
    float wear = smoothstep(0.3, 0.72, sm(p * 0.6 + 2.0).g * 0.6 + vn(p * 9.0) * 0.4) * (0.55 + 0.45 * smoothstep(0.2, 0.7, f1.g));
    vec3 paintC = hash12(blk + 5.1) < 0.6 ? vec3(0.8, 0.79, 0.72) : vec3(0.76, 0.64, 0.2);
    float lx = abs(mod(q.x + 1.4, 2.8) - 1.4);
    float line = (1.0 - smoothstep(0.045, 0.06, lx)) * step(0.55, q.y) * step(q.y, 5.0);
    /* stall numbers at the aisle end, read from the aisle */
    vec2 nq = vec2(q.x - stall * 2.8 - 0.86, 4.62 - q.y); if (ori > 0.5) nq.x = 2.8 - (q.x - stall * 2.8) - 0.86 - 0.24;
    float num = floor(mod((bayId.x * 7.0 + bayId.y * 13.0) * 3.0 + stall, 300.0)) + 100.0;
    float d0 = floor(num / 100.0), d1 = floor(mod(num, 100.0) / 10.0), d2 = mod(num, 10.0);
    float ink = glyph(nq / vec2(0.36, 0.42), d0) + glyph((nq - vec2(0.38, 0.0)) / vec2(0.36, 0.42), d1) + glyph((nq - vec2(0.76, 0.0)) / vec2(0.36, 0.42), d2);
    /* an arrow down the aisle in some bays */
    float arw = 0.0; if (hash12(bayId + 3.3) < 0.28) { float dir = hash12(bayId + 4.4) < 0.5 ? 1.0 : -1.0; vec2 aq = vec2((q.x - 4.2) * dir + 0.75, q.y - 6.4); arw = glyph(aq / vec2(1.5, 0.75), 36.0); }
    alb = mix(alb, paintC * 0.85, clamp(line + ink + arw, 0.0, 1.0) * marked * wear * 0.85);
    }
    /* oil, where something stood leaking for years */
    float oh = hash12(bayId * 1.7 + stall * 0.31 + 0.9);
    if (oh < 0.5) { vec2 oc = vec2((stall + 0.5) * 2.8, 2.7) + (hash22(bayId + stall) - 0.5) * vec2(0.9, 1.3); vec2 od = (q - oc) * vec2(1.0, 0.75);
      float oil = (1.0 - smoothstep(0.12, 0.5 + 0.35 * vn(q * 2.7 + oh * 9.0), length(od))) * (0.45 + 0.55 * oh / 0.5); alb *= 1.0 - 0.5 * oil * (0.6 + 0.4 * vn(q * 11.0)); rough = mix(rough, 0.42, oil * 0.8); }
    /* the aisle, where everything drove: darker, polished */
    float aisle = smoothstep(5.3, 5.9, q.y) * (1.0 - smoothstep(7.9, 8.3, q.y)); alb *= 1.0 - 0.08 * aisle * (0.6 + 0.4 * f2.b); rough = mix(rough, rough - 0.12, aisle);
  }
  /* rubber room: grey vinyl padding on the floor too */
  if (vTag > 3.5) { vec2 g = fract(p / 0.3); float seam = 1.0 - smoothstep(0.0, 0.04, min(min(g.x, 1.0 - g.x), min(g.y, 1.0 - g.y))); alb = vec3(0.52, 0.52, 0.49) * (1.0 - 0.25 * seam) * (0.9 + 0.1 * s3.g); rough = 0.55; nb = vec2(0.0); damp = 0.0; }
  /* ---- standing water: puddles where pipes drip and drains failed ---- */
  float wet = damp * 0.45, depth = 0.0;
  for (int i = 0; i < NP; i++) { if (float(i) >= uPudN) break; vec4 q = uPud[i]; vec2 d = p - q.xy; float r = length(d);
    if (r > q.z * 1.6) continue;
    /* an irregular edge: the slab isn't flat, the water finds the low places */
    float edge = q.z * (0.72 + 0.5 * sm(p * 0.37 + q.w).r + 0.18 * (vn(p * 3.1 + q.w * 7.0) - 0.5));
    float inside = 1.0 - smoothstep(edge - 0.06, edge + 0.02, r);
    float halo = 1.0 - smoothstep(edge, edge + 0.35, r);
    wet = max(wet, max(inside, halo * 0.55)); depth = max(depth, inside * smoothstep(edge, edge * 0.35, r)); }
  /* wet concrete is darker and smooth; standing water is a mirror over it */
  alb *= mix(1.0, 0.62, wet); rough = mix(rough, 0.18, wet); rough = mix(rough, 0.03, depth > 0.0 ? smoothstep(0.0, 0.25, depth) : 0.0);
  vec3 N = normalize(vec3(nb.x * 0.35 * (1.0 - wet), 1.0, nb.y * 0.35 * (1.0 - wet)));
  /* rings from drips on the surface */
  if (depth > 0.0) { float t = uTime; vec2 rp = p * 1.0; float rr = 0.0;
    for (int k = 0; k < 2; k++) { vec2 c = floor(rp * 1.3 + float(k) * 0.5); vec2 h = hash22(c + floor(t * 0.7 + float(k) * 0.37)); float ph = fract(t * 0.7 + float(k) * 0.37); vec2 cc = (c + h) / 1.3; float dd = length(rp - cc); rr += sin(dd * 60.0 - ph * 30.0) * exp(-dd * 9.0) * (1.0 - ph); }
    N = normalize(N + vec3(rr * 0.05, 0.0, rr * 0.04) * depth); }
  vec4 nl = nearLights(vP, vec3(0.0, 1.0, 0.0), N, V, rough, mix(0.04, 0.02, depth), E);
  vec3 c = alb * E * (nl.a / PI) + nl.rgb * mix(0.6, 1.0, wet);
  /* the reflection pass: what's above, mirrored in the floor plane, seen through the water */
  if (uReflOn > 0.5 && wet > 0.05) {
    vec2 sc = gl_FragCoord.xy / uView; sc += N.xz * vec2(0.03, 0.06) * (0.3 + depth);
    /* standing water is a mirror; wet concrete smears it, mostly up and down (the way lights streak on a wet road) */
    float spread = (1.0 - smoothstep(0.0, 0.2, depth)) * 0.045;
    vec3 rc = texture2D(uRefl, sc).rgb * 0.36 + (texture2D(uRefl, sc + vec2(0.0, spread)).rgb + texture2D(uRefl, sc - vec2(0.0, spread)).rgb) * 0.22 + (texture2D(uRefl, sc + vec2(spread * 0.25, spread * 2.0)).rgb + texture2D(uRefl, sc - vec2(spread * 0.25, spread * 2.0)).rgb) * 0.1;
    float nv = max(dot(V, N), 0.0); float F = 0.02 + 0.98 * pow(1.0 - nv, 5.0);
    float k = mix(0.25, 1.0, smoothstep(0.0, 0.3, depth)) * wet;
    c = mix(c, c * 0.55, k * 0.5) + rc * F * k * 1.4;
  }
  gl_FragColor = vec4(fogged(c), 1.0);
}`,
  Ye =
    ue +
    `
uniform float uKind;     /* 0 wall, 1 pillar, 2 beam */
void main(){
  FLAT(vec3(0.34, 0.335, 0.325))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 Ng = normalize(vN); vec3 V = normalize(cameraPosition - vP); vec3 E = irr();
  bool horiz = abs(Ng.y) > 0.5;
  vec3 Tn = horiz ? vec3(1.0, 0.0, 0.0) : vec3(-Ng.z, 0.0, Ng.x);
  float along = horiz ? vP.x : dot(vP, Tn); float up = horiz ? vP.z : vP.y;
  vec2 uv = vec2(along, up);
  float seed = horiz ? 11.0 : floor(dot(vP, abs(Ng)) * 0.83 + 3.0) * 1.37 + Ng.x * 3.1 + Ng.z * 5.3;
  vec2 nb; float rough; vec3 alb = concrete(uv, seed, nb, rough, 0.0);
  /* the forms: 1.2 m x 2.4 m panels, each pour a slightly different grey, a fin of grout at every joint */
  vec2 pan = vec2(along / 1.2, up / 2.4); vec2 pi = floor(pan), pf = fract(pan);
  alb *= 0.93 + 0.12 * hash12(pi + seed * 0.1);
  float jx = min(pf.x, 1.0 - pf.x) * 1.2, jy = min(pf.y, 1.0 - pf.y) * 2.4, jd = min(jx, jy);
  float fin = 1.0 - smoothstep(0.002, 0.008, jd); alb *= 1.0 - 0.18 * fin; nb.x += (pf.x < 0.5 ? 1.0 : -1.0) * fin * 0.3 * step(jx, jy); nb.y += (pf.y < 0.5 ? 1.0 : -1.0) * fin * 0.3 * step(jy, jx);
  /* tie holes: a grid of 600 mm, plugged with grout cones a shade darker */
  if (uKind < 0.5 && !horiz) { vec2 t = fract(vec2(along, up - 0.3) / 0.6) - 0.5; float r = length(t * 0.6);
    float hole = 1.0 - smoothstep(0.011, 0.016, r), rim = smoothstep(0.011, 0.016, r) * (1.0 - smoothstep(0.016, 0.026, r));
    alb *= 1.0 - 0.32 * hole + 0.05 * rim; nb += normalize(t + 1e-4) * rim * 0.4; }
  float topH = floor(vTag / 10.0 + 0.01) / 10.0, fromTop = max(0.0, topH - up), face = mod(floor(vTag + 0.01), 10.0);
  /* ---- the corridors (and the service rooms off them: the same 2.7 m). somebody painted some of them once, a block at a time:
     an enamel dado to 1.2 m under limewash, limewash all over, or bare concrete with a yellow guide stripe. the paint has let go
     in patches, worst near the floor where the damp comes up; the form joints and tie holes show through it ---- */
  bool cor = uKind < 0.5 && !horiz && abs(topH - 2.7) < 0.03;
  if (cor) {
    vec2 blk = floor(vP.xz / 33.6); float hb = hash12(blk + 17.3);
    vec3 s5 = sm(uv * 0.5 + seed * 0.3), s6 = sm(uv * 2.2 + seed * 0.7);
    /* most of the paint holds; it lets go in small patches, and in a ragged band along the floor where the damp comes up */
    float low = 1.0 - smoothstep(0.05, 1.0, up), fm = s5.g * 0.55 + s6.r * 0.3 + vn(uv * 17.0 + seed) * 0.15 + 0.28 * low * low;
    float flake = smoothstep(0.69, 0.71, fm), edge = smoothstep(0.65, 0.69, fm) * (1.0 - flake);
    float conc = clamp(alb.g / 0.345, 0.55, 1.4), pa = 0.0; vec3 pc = alb; float prough = rough;
    if (hb < 0.34) {
      vec3 dado = hash12(blk + 2.1) < 0.5 ? vec3(0.27, 0.36, 0.30) : vec3(0.30, 0.35, 0.42), lime = vec3(0.6, 0.59, 0.54);
      float lo = 1.0 - smoothstep(1.195, 1.2, up), stripe = smoothstep(1.2, 1.203, up) * (1.0 - smoothstep(1.247, 1.25, up));
      pc = mix(mix(lime, dado, lo), vec3(0.10, 0.11, 0.11), stripe); prough = mix(0.9, 0.42, max(lo, stripe)); pa = 1.0;
    } else if (hb < 0.58) { pc = vec3(0.6, 0.59, 0.55); prough = 0.9; pa = 1.0; }
    else if (hb < 0.76) { float g = smoothstep(0.995, 1.0, up) * (1.0 - smoothstep(1.095, 1.1, up)); pc = vec3(0.6, 0.5, 0.13); prough = 0.5;
      /* a guide stripe nobody has repainted: chipped where things have knocked it */
      pa = g * (1.0 - smoothstep(0.6, 0.66, vn(uv * vec2(9.0, 23.0) + seed) * 0.55 + s6.g * 0.45)); }
    /* grime on the paint: big soft patches of it; the bare concrete where it flaked is damp and darker */
    pc *= mix(1.0, conc, 0.35) * (0.84 + 0.2 * sm(uv * 0.11 + seed * 0.2).b) * (0.95 + 0.08 * s5.r);
    alb *= mix(1.0, 0.82, flake * pa);
    alb = mix(alb, pc, pa * (1.0 - flake)); alb *= 1.0 - 0.22 * edge * pa; rough = mix(rough, prough, pa * (1.0 - flake));
    /* trolleys, boots and shoulders: a scuffed band low on the wall and a greasy one at hand height */
    float sb = (1.0 - smoothstep(0.0, 0.07, abs(up - 0.27 - 0.03 * sin(along * 1.7 + seed)))) * smoothstep(0.35, 0.8, vn(vec2(along * 3.0, up * 22.0) + seed));
    float hand = (1.0 - smoothstep(0.0, 0.25, abs(up - 1.15))) * smoothstep(0.55, 0.9, vn(vec2(along * 1.4, up * 3.0) + seed * 2.0)) * 0.5;
    alb *= 1.0 - 0.4 * sb - 0.12 * hand;
  }
  /* ---- age: forty years of damp, dust and cars that were never here ---- */
  vec3 b1 = sm(uv * 0.055 + seed * 0.21), b2 = sm(uv * 0.17 + seed * 0.43 + 0.3);
  /* blotches: pours that cured differently, damp that came and went */
  alb *= 0.7 + 0.46 * smoothstep(0.18, 0.85, b1.g * 0.65 + b2.r * 0.35);
  alb = mix(alb, alb * vec3(1.07, 1.0, 0.86), smoothstep(0.55, 0.85, b2.b) * 0.55);
  alb = mix(alb, alb * vec3(0.9, 0.97, 1.0), smoothstep(0.62, 0.88, b1.b) * 0.35);
  if (!horiz) {
    /* water down the face from the slab: streaks start at the top, each runs its own way down; salt dries pale at their edges */
    /* (fewer, wider-spaced streaks than a pattern would give: a run every metre or so where the slab leaks, most of them short) */
    float cl = smoothstep(0.42, 0.78, sm(vec2(along * 0.06 + seed * 0.31, 0.27)).g);
    if (cl > 0.0) {
    float col = vn(vec2(along * 1.5 + seed * 5.0, 0.5)) * 0.62 + vn(vec2(along * 6.5 + seed, 1.5)) * 0.38;
    float ln = vn(vec2(along * 1.7 + seed * 3.0, 7.0)), len = 0.3 + 2.8 * ln * ln, wig = (vn(vec2(along * 4.0, up * 2.0)) - 0.5) * 0.45;
    float st = smoothstep(0.58, 0.74, col) * cl * (1.0 - smoothstep(len * 0.55, len, fromTop + wig));
    float rim = smoothstep(0.52, 0.58, col) * (1.0 - smoothstep(0.58, 0.64, col)) * cl * (1.0 - smoothstep(len * 0.45, len * 1.1, fromTop + wig));
    alb *= 1.0 - 0.42 * st; alb = mix(alb, vec3(0.6, 0.6, 0.58), rim * 0.32); rough = mix(rough, 0.5, st * 0.6);
    }
    /* rust bleeding from something fixed up there, now and then */
    float rs = step(0.93, hash12(vec2(floor(along * 1.5), seed))); if (rs > 0.0) rs *= (1.0 - smoothstep(0.0, 0.9 + 0.8 * vn(vec2(along * 7.0, 1.0)), fromTop)) * smoothstep(0.35, 0.6, vn(vec2(along * 14.0, up * 1.5)));
    alb = mix(alb, vec3(0.30, 0.17, 0.09), rs * 0.55);
    /* the bottom: splashed, scuffed, a tide line of dirt */
    float tide = 0.2 + 0.16 * vn(vec2(along * 0.9 + seed, 2.0));
    alb *= mix(0.58, 1.0, smoothstep(tide - 0.12, tide + 0.04, up)); alb *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.06, up));
    /* cracks: fine dark lines, here and there */
    float ck = smoothstep(0.68, 0.84, sm(uv * 0.11 + seed * 0.7).r); if (ck > 0.0) { float cn = vn(uv * vec2(1.3, 0.85) + seed * 2.3) + 0.35 * vn(uv * 5.0 + seed);
    alb *= 1.0 - 0.5 * (1.0 - smoothstep(0.0, 0.011, abs(cn - 0.62))) * ck; }
  }
  /* pillars: painted bands, a grid label stencilled on every face, tyre scuffs at bumper height */
  if (uKind > 0.5 && uKind < 1.5) {
    vec2 pid = floor((vP.xz + 0.6) / 8.4), pc = pid * 8.4 + vec2(0.0); vec2 lat = floor((vP.xz + 4.2) / 8.4) * 8.4; float h = hash12(pid * 1.31 + 0.7);
    float marked = step(3.5, face);
    if (h < 0.34) { vec3 band = h < 0.11 ? vec3(0.66, 0.55, 0.12) : h < 0.22 ? vec3(0.13, 0.27, 0.48) : vec3(0.19, 0.41, 0.25);
      float b = smoothstep(1.14, 1.16, up) * (1.0 - smoothstep(1.74, 1.76, up));
      float chip = smoothstep(0.72, 0.76, vn(uv * 34.0 + h * 9.0) * 0.6 + sm(uv * 0.8 + h).r * 0.4) + smoothstep(0.55, 0.62, vn(uv * 9.0 + h * 3.0)) * smoothstep(0.62, 0.8, sm(uv * 0.35 + h * 2.0).g);
      alb = mix(alb, band * (0.9 + 0.1 * vn(uv * 7.0)) * (0.8 + 0.25 * smoothstep(0.2, 0.8, b1.g)), b * (1.0 - chip) * 0.92); rough = mix(rough, 0.55, b * (1.0 - chip)); }
    if (h > 0.84 && up < 0.9) { float sp = step(0.5, fract((along + up) / 0.2)); float chip = smoothstep(0.55, 0.62, vn(uv * 11.0 + 3.0) * 0.6 + sm(uv * 1.3 + 3.0).g * 0.4); alb = mix(alb, sp > 0.5 ? vec3(0.66, 0.55, 0.10) : vec3(0.05), (1.0 - chip) * 0.85); }
    if (marked > 0.5 && !horiz) {
      /* the label: a row letter and a bay number, like any car park's, 40 cm high at eye level and a bit */
      float c0 = dot(lat, Tn.xz), x = -(along - c0), y = up - 1.95;
      float ch0 = 10.0 + mod(floor(lat.y / 8.4) + 40.0, 18.0), ch1 = 1.0 + mod(floor(lat.x / 8.4) + 45.0, 9.0);
      float ink = glyph(vec2((x + 0.27) / 0.26, y / 0.38), ch0) + glyph(vec2((x + 0.0) / 0.26, y / 0.38), ch1);
      float worn = smoothstep(0.35, 0.7, vn(uv * 17.0 + h * 5.0) * 0.5 + sm(uv * 0.9 + h).g * 0.5);
      alb = mix(alb, vec3(0.06), clamp(ink, 0.0, 1.0) * worn * 0.85);
    }
    /* the M.E.G.'s distances to base alpha, sprayed on the odd pillar in lime. they don't agree with each other, and walking toward
       where the arrow points doesn't make the number go down: the halls aren't the size they look */
    if (!horiz && hash12(lat * 0.37 + 5.5) < 0.16) {
      float c0 = dot(lat, Tn.xz), x = -(along - c0), y = up - 1.42; float hn = hash12(lat * 1.9 + 2.2);
      float num = 80.0 + 20.0 * floor(hash12(lat * 0.71 + mod(face, 4.0)) * 22.0), d0 = floor(num / 100.0), d1 = floor(mod(num, 100.0) / 10.0), d2 = mod(num, 10.0);
      vec2 cs = vec2(0.105, 0.15); float ink = 0.0;
      /* top line: ALPHA; second: the arrow, the number, M */
      ink += glyph((vec2(x, y) - vec2(-0.29, 0.17)) / cs, 10.0) + glyph((vec2(x, y) - vec2(-0.18, 0.17)) / cs, 21.0) + glyph((vec2(x, y) - vec2(-0.07, 0.17)) / cs, 25.0) + glyph((vec2(x, y) - vec2(0.04, 0.17)) / cs, 17.0) + glyph((vec2(x, y) - vec2(0.15, 0.17)) / cs, 10.0);
      float ax = hn < 0.5 ? x : -x; ink += glyph((vec2(ax, y) - vec2(-0.3, 0.0)) / vec2(0.15, 0.12), 36.0);
      ink += glyph((vec2(x, y) - vec2(-0.12, 0.0)) / cs, d0) + glyph((vec2(x, y) - vec2(-0.01, 0.0)) / cs, d1) + glyph((vec2(x, y) - vec2(0.1, 0.0)) / cs, d2) + glyph((vec2(x, y) - vec2(0.21, 0.0)) / cs, 22.0);
      float spray = smoothstep(0.25, 0.6, vn(uv * 40.0 + hn * 9.0)) * 0.35 + 0.65;
      alb = mix(alb, vec3(0.5, 0.62, 0.08), clamp(ink, 0.0, 1.0) * spray * 0.9);
    }
    float sc = hash12(pid * 3.7 + 0.2 + mod(face, 4.0) * 0.13);
    if (sc < 0.4 && !horiz) { float yy = 0.32 + 0.35 * hash12(pid + mod(face, 4.0) + 9.1);
      float band = 1.0 - smoothstep(0.0, 0.07 + 0.06 * vn(uv * 3.0), abs(up - yy - 0.06 * sin(along * 3.0 + sc * 20.0)));
      float streak = smoothstep(0.3, 0.75, vn(vec2(along * 6.0, up * 28.0) + sc * 40.0)); alb *= 1.0 - 0.6 * band * streak; }
  }
  vec3 N = normalize(Tn * nb.x * 0.5 + (horiz ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0)) * nb.y * 0.5 + Ng);
  vec4 nl = nearLights(vP, Ng, N, V, rough, 0.035, E);
  vec3 c = alb * E * (nl.a / PI) + nl.rgb * 0.5;
  gl_FragColor = vec4(fogged(c), 1.0);
}`,
  ws =
    ue +
    `
void main(){
  FLAT(vec3(0.38, 0.375, 0.365))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 E = irr(); vec2 p = vP.xz; vec2 nb; float rough;
  vec3 alb = concrete(p, 17.0, nb, rough, 0.0) * 1.1;
  /* plywood form marks: 1.2 x 2.4 m sheets, the grain of the face veneer printed into the concrete */
  vec2 sh = vec2(p.x / 2.4, p.y / 1.2); vec2 si = floor(sh), sf = fract(sh);
  float seam = 1.0 - smoothstep(0.0015, 0.006, min(min(sf.x, 1.0 - sf.x) * 2.4, min(sf.y, 1.0 - sf.y) * 1.2)); alb *= 1.0 - 0.14 * seam;
  float grain = sin(p.y * 31.0 + sm(vec2(p.x * 0.11, p.y * 0.9) + si * 0.3).r * 14.0) * 0.5 + 0.5; alb *= 0.97 + 0.03 * grain;
  alb *= 0.95 + 0.08 * hash12(si);
  /* stains where water has come through */
  vec3 s1 = sm(p * 0.045 + 0.7), s2 = sm(p * 0.21);
  float leak = smoothstep(0.7, 0.82, s1.g * 0.75 + s2.r * 0.25); float rim = smoothstep(0.66, 0.70, s1.g * 0.75 + s2.r * 0.25) * (1.0 - leak);
  alb = mix(alb, alb * vec3(0.7, 0.68, 0.62), leak * 0.7) + rim * vec3(0.04, 0.035, 0.02);
  /* soot and dust: the slab goes dark in big soft patches */
  vec3 c1 = sm(p * 0.03 + 3.3), c2 = sm(p * 0.11 + 1.1);
  alb *= 0.68 + 0.42 * smoothstep(0.25, 0.8, c1.r * 0.6 + c2.g * 0.4);
  /* cracks across the slab, salt leaching white along them, a drip of it here and there */
  float cn = vn(p * vec2(0.7, 0.5) + 4.0) + 0.3 * vn(p * 3.0), cm = smoothstep(0.55, 0.75, c2.b);
  alb = mix(alb, vec3(0.64, 0.63, 0.6), (1.0 - smoothstep(0.0, 0.05, abs(cn - 0.6))) * cm * 0.45); alb *= 1.0 - 0.5 * (1.0 - smoothstep(0.0, 0.01, abs(cn - 0.6))) * cm;
  if (vTag > 0.5) alb *= vec3(0.98, 0.97, 0.95);
  gl_FragColor = vec4(fogged(alb * E / PI), 1.0);
}`,
  Ms =
    ue +
    `
void main(){
  FLAT(vec3(0.55, 0.56, 0.50))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 Ng = normalize(vN); vec3 V = normalize(cameraPosition - vP); vec3 E = irr();
  vec3 Tn = vec3(-Ng.z, 0.0, Ng.x); float along = dot(vP, Tn), up = vP.y; vec2 uv = vec2(along, up);
  /* tag: 1 office (tired beige), 2 infirmary (institutional green below a dado), 3 gallery (off-white) */
  vec3 top = vTag < 1.5 ? vec3(0.62, 0.57, 0.47) : vTag < 2.5 ? vec3(0.66, 0.68, 0.62) : vec3(0.72, 0.71, 0.67);
  vec3 low = vTag < 1.5 ? vec3(0.50, 0.45, 0.36) : vTag < 2.5 ? vec3(0.36, 0.48, 0.40) : vec3(0.70, 0.69, 0.65);
  float dado = step(up, 1.1); vec3 alb = mix(top, low, dado);
  /* the concrete under the paint shows through: form joints and tie holes, painted over */
  vec2 nb; float rough; vec3 cc = concrete(uv, 5.0, nb, rough, 0.0); alb *= 0.86 + 0.3 * (cc.r - 0.4);
  vec3 s1 = sm(uv * 0.12 + 0.3), s2 = sm(uv * 0.6); alb *= 0.92 + 0.12 * s1.g;
  /* peeling, scuffing, damp */
  float peel = smoothstep(0.78, 0.84, s1.r * 0.7 + s2.b * 0.3); alb = mix(alb, cc, peel);
  alb *= mix(0.78, 1.0, smoothstep(0.0, 0.25, up));
  float line = 1.0 - smoothstep(0.002, 0.008, abs(up - 1.1)); alb *= 1.0 - 0.25 * line;
  vec3 N = normalize(Ng + Tn * nb.x * 0.15);
  vec4 nl = nearLights(vP, Ng, N, V, mix(0.42, 0.8, peel), 0.045, E);
  gl_FragColor = vec4(fogged(alb * E * (nl.a / PI) + nl.rgb), 1.0);
}`,
  ys =
    ue +
    `
void main(){
  FLAT(vec3(0.33, 0.20, 0.15))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 Ng = normalize(vN); vec3 V = normalize(cameraPosition - vP); vec3 E = irr();
  vec3 Tn = vec3(-Ng.z, 0.0, Ng.x); float along = dot(vP, Tn), up = vP.y;
  /* running bond, 225 x 75 mm with 10 mm joints */
  float row = floor(up / 0.075); vec2 b = vec2((along + mod(row, 2.0) * 0.1125) / 0.225, up / 0.075); vec2 bi = floor(b), bf = fract(b);
  float mx = min(bf.x, 1.0 - bf.x) * 0.225, my = min(bf.y, 1.0 - bf.y) * 0.075, m = 1.0 - smoothstep(0.003, 0.006, min(mx, my));
  float h = hash12(bi + 0.37); vec3 col = mix(vec3(0.42, 0.21, 0.14), vec3(0.55, 0.30, 0.20), h); col = mix(col, vec3(0.30, 0.17, 0.12), step(0.88, hash12(bi * 1.7)));
  col *= 0.85 + 0.25 * vn(vec2(along, up) * 40.0 + h * 9.0);
  vec3 mortar = vec3(0.47, 0.45, 0.41) * (0.9 + 0.2 * vn(vec2(along, up) * 60.0));
  vec3 alb = mix(col, mortar, m);
  vec3 s1 = sm(vec2(along, up) * 0.2); alb *= 0.82 + 0.25 * s1.g; alb *= mix(0.7, 1.0, smoothstep(0.0, 0.4, up));
  float salt = smoothstep(0.7, 0.85, s1.r) * smoothstep(0.0, 1.2, 1.6 - up); alb = mix(alb, vec3(0.6, 0.58, 0.54), salt * 0.45);
  vec3 N = normalize(Ng + Tn * (bf.x < 0.5 ? 1.0 : -1.0) * m * 0.35 + vec3(0.0, (bf.y < 0.5 ? 1.0 : -1.0) * m * 0.35, 0.0));
  vec4 nl = nearLights(vP, Ng, N, V, 0.85, 0.035, E);
  gl_FragColor = vec4(fogged(alb * E * (nl.a / PI) + nl.rgb * 0.4), 1.0);
}`,
  ks =
    ue +
    `
void main(){
  FLAT(vec3(0.62, 0.61, 0.57))
  { vec3 fq = vP - cameraPosition; if (dot(fq, fq) >= uFog.w * uFog.w) { gl_FragColor = vec4(uFog.rgb, 1.0); return; } }
  vec3 Ng = normalize(vN); vec3 V = normalize(cameraPosition - vP); vec3 E = irr();
  vec3 Tn = vec3(-Ng.z, 0.0, Ng.x); float along = dot(vP, Tn), up = vP.y;
  /* diamond tufting: buttons on a 300 mm diagonal grid, the vinyl pulled into them */
  vec2 q = vec2(along + up, along - up) / 0.42; vec2 qi = floor(q), qf = fract(q) - 0.5;
  float r = length(qf); float dimple = smoothstep(0.42, 0.0, r); float btn = 1.0 - smoothstep(0.03, 0.05, r);
  float pleat = 1.0 - smoothstep(0.0, 0.05, min(abs(qf.x), abs(qf.y)) * (1.0 - r));
  vec3 alb = vec3(0.70, 0.69, 0.64) * (0.92 + 0.08 * hash12(qi)) * (1.0 - 0.12 * pleat) * (1.0 - 0.3 * btn);
  vec3 s1 = sm(vec2(along, up) * 0.3); alb *= 0.85 + 0.2 * s1.g; alb = mix(alb, alb * vec3(0.85, 0.80, 0.68), smoothstep(0.6, 0.9, s1.r) * 0.6);
  vec2 g = qf * dimple * 2.5; vec3 N = normalize(Ng + Tn * (g.x + g.y) * 0.25 + vec3(0.0, (g.x - g.y) * 0.25, 0.0));
  vec4 nl = nearLights(vP, Ng, N, V, 0.45, 0.04, E);
  gl_FragColor = vec4(fogged(alb * E * (nl.a / PI) + nl.rgb * 0.7), 1.0);
}`,
  zs = `
attribute vec4 aFix; attribute vec3 aTint; attribute vec3 aAmb;
varying vec2 vUv; varying vec4 vFix; varying vec3 vTint; varying vec3 vAmb; varying vec3 vP; varying vec3 vL;
void main(){ vUv = uv; vFix = aFix; vTint = aTint; vAmb = aAmb; vL = position; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  Ts = `
uniform float uTime; uniform vec4 uFog; uniform vec4 uHaze; uniform float uMains; uniform vec4 uDyn;
varying vec2 vUv; varying vec4 vFix; varying vec3 vTint; varying vec3 vAmb; varying vec3 vP; varying vec3 vL;
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
void main(){
  /* two tubes behind frosted acrylic: brighter down the middle, darker at the ends where the tubes' electrodes are */
  float ends = smoothstep(0.0, 0.07, 0.6 - abs(vL.x)) * 0.35 + 0.65;
  float mid = 0.85 + 0.15 * exp(-pow(vL.z / 0.04, 2.0));
  float pat = ends * mid * (0.94 + 0.06 * hash12(floor(vUv * 60.0)));
  float slot = vFix.z; float fv = slot < -0.5 ? 1.0 : slot < 0.5 ? uDyn.x : slot < 1.5 ? uDyn.y : slot < 2.5 ? uDyn.z : uDyn.w;
  float on = vFix.x < 0.5 ? 1.0 : vFix.x < 1.5 ? 0.0 : fv;
  vec3 lit = vTint * vFix.y * pat * on * uMains * 0.8;
  vec3 dead = vec3(0.72, 0.72, 0.70) * vAmb / 3.14159 * 0.7 + vec3(0.0002);
  vec3 c = lit + dead * (1.0 - on * uMains * 0.9);
  float d = length(vP - cameraPosition); c = mix(c, uHaze.rgb + c * 0.6, 1.0 - exp(-uHaze.w * d)); c = mix(c, uFog.rgb + lit * 0.6, smoothstep(uFog.w * 0.45, uFog.w, d));
  gl_FragColor = vec4(c, 1.0);
}`,
  Ls = `
attribute vec3 aAmb; varying vec2 vUv; varying vec3 vP; varying vec3 vAmb;
void main(){ vUv = uv; vAmb = aAmb; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  As = `
uniform vec4 uFog; uniform vec4 uHaze; uniform float uExit; uniform float uTime;
varying vec2 vUv; varying vec3 vP; varying vec3 vAmb;
/* the four letters, as strokes in a 5 x 7 cell */
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
float glyph(int k, vec2 p){
  float d = 9.0;
  if (k == 0) { d = min(d, seg(p, vec2(0.0, 0.0), vec2(0.0, 1.0))); d = min(d, seg(p, vec2(0.0, 1.0), vec2(0.8, 1.0))); d = min(d, seg(p, vec2(0.0, 0.5), vec2(0.6, 0.5))); d = min(d, seg(p, vec2(0.0, 0.0), vec2(0.8, 0.0))); }
  else if (k == 1) { d = min(d, seg(p, vec2(0.0, 0.0), vec2(0.8, 1.0))); d = min(d, seg(p, vec2(0.0, 1.0), vec2(0.8, 0.0))); }
  else if (k == 2) { d = min(d, seg(p, vec2(0.4, 0.0), vec2(0.4, 1.0))); d = min(d, seg(p, vec2(0.15, 1.0), vec2(0.65, 1.0))); d = min(d, seg(p, vec2(0.15, 0.0), vec2(0.65, 0.0))); }
  else { d = min(d, seg(p, vec2(0.4, 0.0), vec2(0.4, 1.0))); d = min(d, seg(p, vec2(0.0, 1.0), vec2(0.8, 1.0))); }
  return d;
}
void main(){
  vec2 p = vec2(vUv.x * 1.68, vUv.y); float d = 9.0;
  for (int k = 0; k < 4; k++) { vec2 q = (p - vec2(0.17 + float(k) * 0.35, 0.3)) / vec2(0.2, 0.4); d = min(d, glyph(k, q) * 0.4); }
  float ink = 1.0 - smoothstep(0.022, 0.034, d);
  vec3 face = mix(vec3(0.004, 0.012, 0.006), vec3(0.18, 1.0, 0.42) * 0.85, ink) * uExit;
  /* a little of the room on the plastic */
  face += vAmb * 0.04 * (1.0 - ink);
  float dd = length(vP - cameraPosition); face = mix(face, uHaze.rgb + face * 0.7, 1.0 - exp(-uHaze.w * dd)); face = mix(face, uFog.rgb + face * 0.6, smoothstep(uFog.w * 0.45, uFog.w, dd));
  gl_FragColor = vec4(face, 1.0);
}`,
  Ps = `
#ifdef USE_INSTANCING
attribute vec3 aAmb;
#endif
uniform vec3 uAmb; varying vec3 vP; varying vec3 vN; varying vec3 vAmb; varying float vAo;
void main(){ mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix; vAmb = aAmb;
  #else
  vAmb = uAmb;
  #endif
  vec4 w = m * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(m) * normal);
  #ifdef USE_COLOR
  vAo = color.r;
  #else
  vAo = 1.0;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w; }`,
  Ss = `
#define NL ${St}
#define PI 3.14159265
uniform vec3 uCol; uniform float uRough; uniform float uF0; uniform float uMetal; uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform vec4 uFog; uniform vec4 uHaze; uniform float uMainsG;
varying vec3 vP; varying vec3 vN; varying vec3 vAmb; varying float vAo;
float emis(float Ly, float bulb){ if (bulb > 0.5) return 1.0; float s = sqrt(max(0.0, 1.0 - Ly * Ly)); return Ly > 0.0 ? 0.62 * Ly + 0.38 * s : 0.38 * s * (1.0 + 0.82 * Ly); }
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP); float nv = max(dot(N, V), 0.02);
  vec3 dif = vec3(0.0), sp = vec3(0.0);
  for (int i = 0; i < NL; i++) {
    vec3 Lv = uL[i].xyz - vP; if (uL[i].w == 0.0 || dot(Lv, Lv) >= 110.25) continue;
    float d2 = max(dot(Lv, Lv), 0.04); float d = sqrt(d2); vec3 L = Lv / d; float bulb = uL[i].w < 0.0 ? 1.0 : 0.0;
    float w = abs(uL[i].w) * emis(L.y, bulb) / d2 * 0.36 * (1.0 - smoothstep(8.0, 10.5, d));
    float b = max(dot(N, L), 0.0); if (w * b <= 0.0) continue; dif += uLC[i] * w * b;
    float al = clamp(uRough * uRough + 0.3 / d, 0.02, 1.0); vec3 Hh = normalize(L + V); float nh = max(dot(N, Hh), 0.0);
    float dd = nh * nh * (al * al - 1.0) + 1.0; float D = al * al / (PI * dd * dd) * max(uRough * uRough, 0.02) / al; float k = al * 0.5;
    float G = 1.0 / ((b * (1.0 - k) + k) * (nv * (1.0 - k) + k) * 4.0); float F = uF0 + (1.0 - uF0) * pow(1.0 - max(dot(Hh, V), 0.0), 5.0);
    sp += uLC[i] * (w * b * D * G * F);
  }
  vec3 amb = vAmb * uMainsG;
  float lum = dot(amb, vec3(0.3, 0.6, 0.1)), dl = dot(dif, vec3(0.3, 0.6, 0.1));
  vec3 E = amb * (0.55 + 0.45 * clamp(dl / max(lum, 1e-4), 0.0, 1.6));
  float vis = clamp(lum / max(dl, 1e-4), 0.0, 1.0);
  vec3 c = uCol * (1.0 - uMetal) * E * vAo / PI + sp * vis * mix(vec3(1.0), uCol, uMetal) * vAo + uCol * uMetal * amb * 0.25 * vAo / PI;
  float d = length(vP - cameraPosition); c = mix(c, uHaze.rgb, 1.0 - exp(-uHaze.w * d)); c = mix(c, uFog.rgb, smoothstep(uFog.w * 0.45, uFog.w, d));
  gl_FragColor = vec4(c, 1.0);
}`,
  y0 = `
#ifdef USE_INSTANCING
attribute vec3 aAmb;
#endif
#ifdef TINT
attribute vec3 tint;
#endif
#ifdef GRAIN
attribute vec2 gco;
#endif
#ifdef VAMB
attribute vec3 vamb;
#endif
#ifdef PARTS
attribute vec3 pbr;
#endif
uniform vec3 uAmb; varying vec3 vP; varying vec3 vN; varying vec3 vAmb; varying vec3 vTint; varying vec2 vUv; varying vec2 vG; varying vec3 vPbr;
void main(){ mat4 m = modelMatrix;
  #ifdef USE_INSTANCING
  m = m * instanceMatrix; vAmb = aAmb;
  #else
  vAmb = uAmb;
  #endif
  #ifdef VAMB
  vAmb = vamb;
  #endif
  vec4 w = m * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(m) * normal);
  #if defined(MAP) || defined(TEX)
  vUv = uv;
  #else
  vUv = vec2(0.0);
  #endif
  #ifdef TINT
  vTint = tint;
  #else
  vTint = vec3(1.0);
  #endif
  #ifdef GRAIN
  vG = gco;
  #else
  vG = vec2(0.0);
  #endif
  #ifdef PARTS
  vPbr = pbr;
  #else
  vPbr = vec3(0.5, 0.04, 0.0);
  #endif
  gl_Position = projectionMatrix * viewMatrix * w; }`,
  k0 = `
#define NL ${St}
#define PI 3.14159265
uniform vec3 uCol; uniform float uRough; uniform float uF0; uniform float uMetal; uniform vec4 uL[NL]; uniform vec3 uLC[NL]; uniform vec4 uFog; uniform vec4 uHaze; uniform float uMainsG; uniform sampler2D uMap; uniform float uDim;
#ifdef TEX
uniform sampler2D uTA; uniform sampler2D uTR; uniform sampler2D uTN;
#endif
varying vec3 vP; varying vec3 vN; varying vec3 vAmb; varying vec3 vTint; varying vec2 vUv; varying vec2 vG; varying vec3 vPbr;
float h1(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }
float emis(float Ly, float bulb){ if (bulb > 0.5) return 1.0; float s = sqrt(max(0.0, 1.0 - Ly * Ly)); return Ly > 0.0 ? 0.62 * Ly + 0.38 * s : 0.38 * s * (1.0 + 0.82 * Ly); }
void main(){
  vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
  vec3 alb = uCol * vTint; float rough = uRough, f0 = uF0, metal = uMetal, ao = 1.0;
  #ifdef TEX
  /* a scanned or painted model (Poly Haven): base colour, ARM (occlusion, roughness, metalness), and an OpenGL normal map turned
     into this surface's frame from the screen-space derivatives of its position and uv (no tangents needed). glTF's v runs down
     the image and the map's green points up it, hence the minus */
  alb *= texture2D(uTA, vUv).rgb; vec3 arm = texture2D(uTR, vUv).rgb; ao = arm.r; rough = clamp(arm.g * uRough, 0.05, 1.0); metal = arm.b * uMetal; f0 = mix(uF0, 0.9, metal);
  { vec3 tn = texture2D(uTN, vUv).xyz * 2.0 - 1.0; tn.y = -tn.y;
    vec3 dp1 = dFdx(vP), dp2 = dFdy(vP); vec2 du1 = dFdx(vUv), du2 = dFdy(vUv);
    vec3 dp2p = cross(dp2, N), dp1p = cross(N, dp1); vec3 T = dp2p * du1.x + dp1p * du2.x, B = dp2p * du1.y + dp1p * du2.y;
    float im = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-24)); vec3 Np = T * im * tn.x + B * im * tn.y + N * tn.z;
    if (dot(Np, Np) > 1e-8) N = normalize(Np); }
  #endif
  float nv = max(dot(N, V), 0.02);
  #ifdef PARTS
  /* several parts merged into one draw: each vertex carries its own part's finish (roughness, F0, metalness) */
  rough = vPbr.x; f0 = vPbr.y; metal = vPbr.z;
  #endif
  #ifdef GRAIN
  /* pine: growth rings across the board, stretched along it, wandering; fine fibre; the odd knot */
  /* rings about a centimetre apart, bending round where the log was (cathedral arcs on a flat-sawn face), low contrast; long fibre;
     weathering (grey where the light and the damp got at it); the odd knot */
  float wob = n2(vG * vec2(0.7, 3.0)) * 1.6 + n2(vG * vec2(0.15, 0.9)) * 4.0 + abs(vG.y - 0.02) * 6.0 * n2(vG * vec2(0.3, 0.3) + 4.0);
  float ring = fract(vG.y * 70.0 + wob * 3.0); float late = smoothstep(0.6, 0.95, ring) * (1.0 - smoothstep(0.95, 1.0, ring));
  float fib = n2(vec2(vG.x * 1.2, vG.y * 420.0)) * 0.6 + n2(vec2(vG.x * 9.0, vG.y * 900.0)) * 0.4;
  vec2 kc = floor(vG * vec2(1.6, 9.0)); vec2 ko = vec2(h1(kc), h1(kc + 7.3)); float kd = length((fract(vG * vec2(1.6, 9.0)) - ko) * vec2(1.0, 0.35)); float knot = h1(kc + 3.1) > 0.9 ? 1.0 - smoothstep(0.02, 0.07, kd) : 0.0;
  float weather = smoothstep(0.35, 0.8, n2(vG * vec2(2.0, 14.0) + 11.0));
  alb *= (0.95 + 0.05 * (1.0 - late) - 0.1 * late) * (0.93 + 0.12 * fib) * (1.0 - 0.4 * knot);
  alb = mix(alb, vec3(dot(alb, vec3(0.33))) * vec3(0.95, 0.93, 0.9), 0.35 * weather);
  rough = clamp(rough + 0.12 * (fib - 0.5), 0.3, 1.0);
  #endif
  #ifdef WEAVE
  vec2 wq = vP.xz * 260.0 + vP.y * 190.0; float wv = 0.5 + 0.5 * sin(wq.x) * sin(wq.y); alb *= 0.88 + 0.16 * wv + 0.08 * (n2(vP.xz * 18.0 + vP.y * 11.0) - 0.5);
  #endif
  #ifdef MAP
  vec4 tx = texture2D(uMap, vUv);
  #ifdef DECAL
  if (tx.a < 0.02) discard; alb = tx.rgb;
  #else
  alb = mix(alb, tx.rgb, tx.a);
  #endif
  #endif
  vec3 dif = vec3(0.0), sp = vec3(0.0);
  for (int i = 0; i < NL; i++) {
    vec3 Lv = uL[i].xyz - vP; if (uL[i].w == 0.0 || dot(Lv, Lv) >= 110.25) continue;
    float d2 = max(dot(Lv, Lv), 0.04); float d = sqrt(d2); vec3 L = Lv / d; float bulb = uL[i].w < 0.0 ? 1.0 : 0.0;
    float w = abs(uL[i].w) * emis(L.y, bulb) / d2 * 0.36 * (1.0 - smoothstep(8.0, 10.5, d));
    float b = max(dot(N, L), 0.0); if (w * b <= 0.0) continue; dif += uLC[i] * w * b;
    float al = clamp(rough * rough + 0.3 / d, 0.02, 1.0); vec3 Hh = normalize(L + V); float nh = max(dot(N, Hh), 0.0);
    float dd = nh * nh * (al * al - 1.0) + 1.0; float D = al * al / (PI * dd * dd) * max(rough * rough, 0.02) / al; float k = al * 0.5;
    float G = 1.0 / ((b * (1.0 - k) + k) * (nv * (1.0 - k) + k) * 4.0); float F = f0 + (1.0 - f0) * pow(1.0 - max(dot(Hh, V), 0.0), 5.0);
    sp += uLC[i] * (w * b * D * G * F);
  }
  vec3 amb = vAmb * uMainsG;
  float lum = dot(amb, vec3(0.3, 0.6, 0.1)), dl = dot(dif, vec3(0.3, 0.6, 0.1));
  /* a little more light on what faces up, less underneath: the ambient isn't the same from every side (not for the ceiling hardware, lit from below) */
  #ifdef PARTS
  float up = 1.0;
  #else
  float up = 0.78 + 0.32 * N.y;
  #endif
  vec3 E = amb * up * ao * (0.55 + 0.45 * clamp(dl / max(lum, 1e-4), 0.0, 1.6));
  float vis = clamp(lum / max(dl, 1e-4), 0.0, 1.0);
  vec3 c = (alb * (1.0 - metal) * E / PI + sp * vis * mix(vec3(1.0), alb, metal) + alb * metal * amb * 0.25 / PI) * uDim;
  float dist = length(vP - cameraPosition); c = mix(c, uHaze.rgb, 1.0 - exp(-uHaze.w * dist)); c = mix(c, uFog.rgb, smoothstep(uFog.w * 0.45, uFog.w, dist));
  #ifdef DECAL
  gl_FragColor = vec4(c, tx.a * uDim);
  #else
  gl_FragColor = vec4(c, 1.0);
  #endif
}`,
  he = {
    ...ss,
    galv: { col: [0.56, 0.57, 0.57], rough: 0.45, f0: 0.55, metal: 1 },
    iron: { col: [0.22, 0.19, 0.17], rough: 0.7, f0: 0.3, metal: 0.6 },
    red_paint: { col: [0.42, 0.07, 0.05], rough: 0.55, f0: 0.04, metal: 0 },
    grey_paint: { col: [0.36, 0.37, 0.37], rough: 0.5, f0: 0.04, metal: 0 },
    wood: { col: [0.46, 0.34, 0.22], rough: 0.8, f0: 0.03, metal: 0 },
    lime: { col: [0.62, 0.78, 0.06], rough: 0.85, f0: 0.03, metal: 0 },
    pine: { col: [0.47, 0.38, 0.27], rough: 0.8, f0: 0.03, metal: 0 },
    svc_paint: { col: [1, 1, 1], rough: 0.6, f0: 0.04, metal: 0 },
    svc_metal: { col: [1, 1, 1], rough: 0.42, f0: 0.55, metal: 1 },
    room_metal: { col: [1, 1, 1], rough: 0.45, f0: 0.25, metal: 0.3 },
    plastic_clear: { col: [0.78, 0.76, 0.7], rough: 0.18, f0: 0.05, metal: 0 },
    tin: { col: [0.7, 0.7, 0.68], rough: 0.3, f0: 0.65, metal: 1 },
    paper: { col: [0.8, 0.77, 0.68], rough: 0.9, f0: 0.02, metal: 0 },
    cloth: { col: [0.5, 0.5, 0.5], rough: 0.95, f0: 0.02, metal: 0 },
    rust: { col: [0.3, 0.15, 0.08], rough: 0.9, f0: 0.05, metal: 0.3 },
    glass: { col: [0.1, 0.12, 0.11], rough: 0.05, f0: 0.08, metal: 0 },
    black_plastic: { col: [0.035, 0.035, 0.035], rough: 0.4, f0: 0.045, metal: 0 },
    chrome: { col: [0.75, 0.75, 0.76], rough: 0.12, f0: 0.9, metal: 1 },
    vinyl: { col: [0.1, 0.36, 0.18], rough: 0.5, f0: 0.04, metal: 0 },
    blue_plastic: { col: [0.1, 0.22, 0.52], rough: 0.35, f0: 0.045, metal: 0 },
    foam: { col: [0.62, 0.61, 0.56], rough: 0.95, f0: 0.02, metal: 0 },
    beige: { col: [0.66, 0.62, 0.52], rough: 0.45, f0: 0.04, metal: 0 },
  };
let yt = null;
function _s() {
  yt && (yt.dispose(), (yt = null));
}
function Fs() {
  if (yt) return yt;
  const l = document.createElement("canvas");
  ((l.width = 1024), (l.height = 256));
  const e = l.getContext("2d");
  e.clearRect(0, 0, 1024, 256);
  const t = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  ((e.fillStyle = "#fff"), (e.textAlign = "center"), (e.textBaseline = "middle"));
  for (let a = 0; a < t.length; a++) {
    const i = (a % 16) * 64,
      n = Math.floor(a / 16) * 64,
      r = t[a];
    ((e.font = '900 62px "Arial Black", Impact, "DejaVu Sans", Arial, sans-serif'),
      e.save(),
      e.translate(i + 32, n + 34),
      e.scale(0.82, 1),
      e.fillText(r, 0, 0),
      e.restore(),
      "17ILTJ-".includes(r) || e.clearRect(i + 30, n, 4, 64));
  }
  {
    const i = Math.floor(2.25) * 64;
    (e.beginPath(),
      e.moveTo(258, i + 25),
      e.lineTo(296, i + 25),
      e.lineTo(296, i + 10),
      e.lineTo(318, i + 32),
      e.lineTo(296, i + 54),
      e.lineTo(296, i + 39),
      e.lineTo(258, i + 39),
      e.closePath(),
      e.fill());
  }
  const s = document.createElement("canvas");
  ((s.width = 1024), (s.height = 256));
  const o = s.getContext("2d");
  for (let a = 0; a < 4; a++) o.drawImage(l, 0, a * 64, 1024, 64, 0, (3 - a) * 64, 1024, 64);
  return ((yt = new Vt(s)), (yt.colorSpace = p0), (yt.flipY = !0), (yt.anisotropy = 4), (yt.generateMipmaps = !0), (yt.needsUpdate = !0), yt);
}
class Is {
  constructor(e) {
    this.shared = e;
  }
  shared;
  protos;
  lens;
  signFace;
  uMainsG = { value: 1 };
  props = new Map();
  propsInst = new Map();
  propsX = new Map();
  base(e, t = {}) {
    const s = this.shared;
    return new Pt({
      vertexShader: bs,
      fragmentShader: e,
      uniforms: {
        uGlyph: { value: Fs() },
        uLm: { value: null },
        uLm2: { value: null },
        uMains: { value: 1 },
        uDyn: { value: new Ot(1, 1, 1, 1) },
        uExit: s.uExit,
        uL: s.uL,
        uLC: s.uLC,
        uTime: s.uTime,
        uSmooth: s.uSmooth,
        uNoise: s.uNoise,
        uFog: s.uFog,
        uHaze: s.uHaze,
        uMirror: s.uMirror,
        uFlat: s.uFlat,
        ...t,
      },
    });
  }
  build() {
    const e = this.shared;
    ((this.protos = {
      floor: this.base(xs, { uRefl: e.uRefl, uReflOn: e.uReflOn, uView: e.uView, uPud: e.uPud, uPudN: e.uPudN }),
      ceil: this.base(ws),
      wall: this.base(Ye, { uKind: { value: 0 } }),
      pillar: this.base(Ye, { uKind: { value: 1 } }),
      beam: this.base(Ye, { uKind: { value: 2 } }),
      paint: this.base(Ms),
      brick: this.base(ys),
      rubber: this.base(ks),
    }),
      (this.lens = new Pt({
        side: es,
        vertexShader: zs,
        fragmentShader: Ts,
        uniforms: { uTime: e.uTime, uFog: e.uFog, uHaze: e.uHaze, uMains: { value: 1 }, uDyn: { value: new Ot(1, 1, 1, 1) } },
      })),
      (this.signFace = new Pt({ vertexShader: Ls, fragmentShader: As, uniforms: { uFog: e.uFog, uHaze: e.uHaze, uExit: e.uExit, uTime: e.uTime } })));
  }
  forChunk(e, t) {
    const s = {};
    for (const [o, a] of Object.entries(this.protos)) {
      const i = {};
      for (const [n, r] of Object.entries(a.uniforms))
        i[n] =
          n === "uLm"
            ? { value: e }
            : n === "uLm2"
              ? { value: t }
              : n === "uMains"
                ? { value: 1 }
                : n === "uDyn"
                  ? { value: new Ot(1, 1, 1, 1) }
                  : n === "uKind"
                    ? { value: r.value }
                    : r;
      s[o] = new Pt({ vertexShader: a.vertexShader, fragmentShader: a.fragmentShader, uniforms: i, side: a.side });
    }
    return s;
  }
  prop(e, t, s = !1) {
    const o = t ? this.propsInst : this.props;
    let a = o.get(e + s);
    if (!a) {
      const i = he[e] || he.paint_white,
        n = this.shared;
      ((a = new Pt({
        vertexShader: Ps,
        fragmentShader: Ss,
        vertexColors: s,
        uniforms: {
          uCol: { value: new Y(...i.col) },
          uRough: { value: i.rough },
          uF0: { value: i.f0 },
          uMetal: { value: i.metal },
          uAmb: { value: new Y(0.1, 0.1, 0.1) },
          uL: n.uL,
          uLC: n.uLC,
          uFog: n.uFog,
          uHaze: n.uHaze,
          uMainsG: this.uMainsG,
        },
      })),
        o.set(e + s, a));
    }
    return a;
  }
  propX(e, t = {}) {
    const s =
      e +
      (t.tint ? "t" : "") +
      (t.grain ? "g" : "") +
      (t.weave ? "w" : "") +
      (t.vamb ? "a" : "") +
      (t.decal ? "d" : "") +
      (t.parts ? "p" : "") +
      (t.map ? "m" + t.map.id : "");
    let o = this.propsX.get(s);
    if (!o) {
      const a = he[e] || he.paint_white,
        i = this.shared,
        n = {};
      (t.tint && (n.TINT = ""),
        t.grain && (n.GRAIN = ""),
        t.weave && (n.WEAVE = ""),
        t.map && (n.MAP = ""),
        t.vamb && (n.VAMB = ""),
        t.decal && (n.DECAL = ""),
        t.parts && (n.PARTS = ""),
        (o = new Pt({
          vertexShader: y0,
          fragmentShader: k0,
          defines: n,
          uniforms: {
            uCol: { value: new Y(...a.col) },
            uRough: { value: a.rough },
            uF0: { value: a.f0 },
            uMetal: { value: a.metal },
            uAmb: { value: new Y(0.1, 0.1, 0.1) },
            uMap: { value: t.map || null },
            uDim: { value: 1 },
            uL: i.uL,
            uLC: i.uLC,
            uFog: i.uFog,
            uHaze: i.uHaze,
            uMainsG: this.uMainsG,
          },
        })),
        t.decal && ((o.transparent = !0), (o.depthWrite = !1), (o.polygonOffset = !0), (o.polygonOffsetFactor = -2), (o.polygonOffsetUnits = -4)),
        this.propsX.set(s, o));
    }
    return o;
  }
  propT(e, t, s = {}) {
    const o = "T:" + e + (s.vamb ? ":a" : "");
    let a = this.propsX.get(o);
    if (!a) {
      const i = this.shared,
        n = { TEX: "" };
      (s.vamb && (n.VAMB = ""),
        (a = new Pt({
          vertexShader: y0,
          fragmentShader: k0,
          defines: n,
          uniforms: {
            uCol: { value: new Y(1, 1, 1) },
            uRough: { value: 1 },
            uF0: { value: 0.04 },
            uMetal: { value: 1 },
            uAmb: { value: new Y(0.1, 0.1, 0.1) },
            uMap: { value: null },
            uTA: { value: t.a },
            uTR: { value: t.r },
            uTN: { value: t.n },
            uDim: { value: 1 },
            uL: i.uL,
            uLC: i.uLC,
            uFog: i.uFog,
            uHaze: i.uHaze,
            uMainsG: this.uMainsG,
          },
        })),
        this.propsX.set(o, a));
    }
    return a;
  }
  roomCopy(e, t, s) {
    const o = {};
    for (const [a, i] of Object.entries(e.uniforms))
      o[a] = a === "uAmb" ? { value: new Y(t[0], t[1], t[2]) } : a === "uMainsG" ? s : a === "uDim" ? { value: 1 } : i;
    return new Pt({
      vertexShader: e.vertexShader,
      fragmentShader: e.fragmentShader,
      defines: { ...e.defines },
      uniforms: o,
      side: e.side,
      transparent: e.transparent,
    });
  }
  dispose() {
    for (const e of this.propsX.values()) e.dispose();
    for (const e of Object.values(this.protos)) e.dispose();
    (this.lens.dispose(), this.signFace.dispose());
    for (const e of this.props.values()) e.dispose();
    for (const e of this.propsInst.values()) e.dispose();
  }
}
const Dt = (l) => () => {
    ((l |= 0), (l = (l + 1831565813) | 0));
    let e = Math.imul(l ^ (l >>> 15), 1 | l);
    return ((e = (e + Math.imul(e ^ (e >>> 7), 61 | e)) ^ e), ((e ^ (e >>> 14)) >>> 0) / 4294967296);
  },
  Ns = (l, e = []) => {
    const t = l.index ? l.toNonIndexed() : l;
    for (const s of Object.keys(t.attributes)) ["position", "normal", "uv", ...e].includes(s) || t.deleteAttribute(s);
    return t;
  },
  ne = (l, e) => {
    const t = l.attributes.position.count,
      s = new Float32Array(t * 3);
    for (let o = 0; o < t; o++) s.set(e, o * 3);
    return (l.setAttribute("tint", new et(s, 3)), l);
  };
function Qt(l, e, t, s, o, a, i, n, r = 0) {
  const c = new st(l, e, t).toNonIndexed(),
    h = c.attributes.position,
    u = h.count,
    d = new Float32Array(u * 2),
    f = l >= e && l >= t ? 0 : e >= t ? 1 : 2;
  for (let p = 0; p < u; p++) {
    const v = [h.getX(p), h.getY(p), h.getZ(p)],
      m = v[f],
      g = f === 0 ? v[1] + v[2] * 0.7 : f === 1 ? v[0] + v[2] * 0.7 : v[0] + v[1] * 0.7;
    ((d[p * 2] = m + n * 3.1), (d[p * 2 + 1] = g + n * 0.37));
  }
  return (c.setAttribute("gco", new et(d, 2)), ne(c, i), r && c.rotateY(r), c.translate(s, o, a), c);
}
const ve = (l, e) => {
    const t = we(
      l.map((s) => Ns(s, e)),
      !1,
    );
    return (t.computeBoundingSphere(), t);
  },
  ht = (l, e, t, s) => new kt(l, e, t, s, 1),
  Se = (l, e, t) => new kt(l, l, e, t, 1, !0),
  X = (l, e, t, s, o = 0, a = 0, i = 0) => (o && l.rotateX(o), i && l.rotateZ(i), a && l.rotateY(a), l.translate(e, t, s), l),
  Rt = (l, e, t = 0, s = 1) => {
    const o = l.attributes.uv;
    for (let a = 0; a < o.count; a++) {
      const i = o.getX(a),
        n = (o.getY(a) - t) / (s - t);
      o.setXY(a, e[0] + i * e[2], e[1] + Math.min(1, Math.max(0, n)) * e[3]);
    }
    return l;
  },
  Ft = {};
let It = null;
function Cs() {
  It && (It.dispose(), (It = null));
}
function m0() {
  if (It) return It;
  const l = 1024,
    e = document.createElement("canvas");
  e.width = e.height = l;
  const t = e.getContext("2d");
  ((t.fillStyle = "rgba(0,0,0,0)"), t.clearRect(0, 0, l, l));
  const s = (i, n, r, c, h, u) => {
      (t.save(), t.beginPath(), t.rect(n, r, c, h), t.clip(), t.translate(n, r), u(), t.restore(), (Ft[i] = [n / l, 1 - (r + h) / l, c / l, h / l]));
    },
    o = (i, n, r) => {
      for (let c = 0; c < 260 * r; c++) {
        t.fillStyle = `rgba(${60 + Math.random() * 40},${50 + Math.random() * 30},30,${Math.random() * 0.07})`;
        const h = Math.random() * 9 + 1;
        (t.beginPath(), t.arc(Math.random() * i, Math.random() * n, h, 0, 7), t.fill());
      }
    };
  s("almond", 0, 0, 512, 128, () => {
    ((t.fillStyle = "#ece8dc"),
      t.fillRect(0, 0, 512, 128),
      (t.fillStyle = "#2f4b7a"),
      t.fillRect(0, 8, 512, 6),
      t.fillRect(0, 114, 512, 6),
      (t.font = 'italic 600 40px Georgia, "Times New Roman", serif'),
      (t.textAlign = "center"),
      t.fillText("almond water", 256, 64),
      (t.font = "600 15px Arial, sans-serif"),
      t.fillText("PURIFIED  ·  1 LITRE  ·  KEEP SEALED", 256, 96),
      (t.strokeStyle = "#7a5a36"),
      (t.lineWidth = 3),
      t.beginPath(),
      t.ellipse(70, 64, 14, 24, 0.4, 0, 7),
      t.stroke(),
      t.beginPath(),
      t.ellipse(442, 64, 14, 24, -0.4, 0, 7),
      t.stroke(),
      o(512, 128, 0.6));
  });
  const a = (i, n, r, c, h, u, d) =>
    s(i, n, r, 256, 96, () => {
      ((t.fillStyle = c),
        t.fillRect(0, 0, 256, 96),
        (t.fillStyle = d),
        t.fillRect(0, 34, 256, 30),
        (t.fillStyle = h),
        (t.font = "700 24px Arial, sans-serif"),
        (t.textAlign = "center"),
        t.fillText(u, 128, 57),
        (t.font = "600 11px Arial, sans-serif"),
        t.fillText("NET WT 15 OZ (425 g)", 128, 84),
        (t.globalAlpha = 0.25),
        (t.fillStyle = "#fff"),
        t.fillRect(0, 0, 256, 96),
        (t.globalAlpha = 1),
        o(256, 96, 0.5));
    });
  return (
    a("tin0", 0, 128, "#9b2a1f", "#f1e2c4", "BEANS", "#e8d6a8"),
    a("tin1", 256, 128, "#2a5a2e", "#f2ead0", "PEAS", "#d9d0a2"),
    a("tin2", 512, 128, "#c48a1c", "#3a2410", "PEACHES", "#f3e7c0"),
    s("tin3", 768, 128, 256, 96, () => {
      ((t.fillStyle = "#7e7e78"),
        t.fillRect(0, 0, 256, 96),
        (t.fillStyle = "#5a2a6e"),
        t.beginPath(),
        t.moveTo(0, 0),
        t.lineTo(150, 0),
        t.lineTo(110, 96),
        t.lineTo(0, 96),
        t.fill(),
        (t.fillStyle = "#eee"),
        (t.font = "700 22px Arial"),
        t.fillText("SOU", 30, 57),
        o(256, 96, 0.8));
    }),
    s("aid", 0, 224, 128, 128, () => {
      ((t.fillStyle = "#e9e6dc"),
        t.fillRect(0, 0, 128, 128),
        (t.fillStyle = "#1f7a3e"),
        t.fillRect(24, 24, 80, 80),
        (t.fillStyle = "#fff"),
        t.fillRect(54, 34, 20, 60),
        t.fillRect(34, 54, 60, 20),
        o(128, 128, 0.3));
    }),
    s("book", 128, 224, 128, 192, () => {
      ((t.fillStyle = "#3d4a5c"),
        t.fillRect(0, 0, 128, 192),
        (t.fillStyle = "#d8cfb4"),
        (t.font = "italic 700 17px Georgia, serif"),
        (t.textAlign = "center"),
        t.fillText("THE LONG", 64, 60),
        t.fillText("WAY HOME", 64, 82),
        (t.font = "11px Georgia, serif"),
        t.fillText("a novel", 64, 104),
        (t.strokeStyle = "#d8cfb4"),
        t.strokeRect(10, 10, 108, 172),
        o(128, 192, 0.6));
    }),
    s("vhs", 256, 224, 256, 64, () => {
      ((t.fillStyle = "#efeadb"), t.fillRect(0, 0, 256, 64), (t.strokeStyle = "#9aa8c0"), (t.lineWidth = 1));
      for (let r = 20; r < 64; r += 14) (t.beginPath(), t.moveTo(6, r), t.lineTo(250, r), t.stroke());
      const i = new Date(),
        n = `${i.getMonth() + 1}/${i.getDate()}/${String(i.getFullYear()).slice(2)}`;
      ((t.fillStyle = "#20252f"),
        (t.font = '22px "Comic Sans MS", "Marker Felt", cursive'),
        t.fillText("DO NOT TAPE OVER", 12, 30),
        (t.font = '18px "Comic Sans MS", "Marker Felt", cursive'),
        t.fillText(n + "  SP", 14, 54),
        o(256, 64, 0.3));
    }),
    s("gauze", 512, 224, 192, 96, () => {
      ((t.fillStyle = "#f2efe6"),
        t.fillRect(0, 0, 192, 96),
        (t.fillStyle = "#2b5f9e"),
        t.fillRect(0, 0, 192, 22),
        (t.fillStyle = "#fff"),
        (t.font = "700 14px Arial"),
        t.fillText("STERILE GAUZE PADS", 10, 16),
        (t.fillStyle = "#2b5f9e"),
        (t.font = "12px Arial"),
        t.fillText("4 in x 4 in   25 count", 10, 52),
        o(192, 96, 0.3));
    }),
    s("batt", 704, 224, 128, 48, () => {
      ((t.fillStyle = "#1b1b1b"),
        t.fillRect(0, 0, 128, 48),
        (t.fillStyle = "#c9a227"),
        t.fillRect(0, 0, 40, 48),
        (t.fillStyle = "#ddd"),
        (t.font = "700 12px Arial"),
        t.fillText("ALKALINE  D", 46, 30));
    }),
    (It = new Vt(e)),
    (It.colorSpace = ee),
    (It.anisotropy = 4),
    (It.needsUpdate = !0),
    It
  );
}
const J = { w: 0.82, d: 0.52, h: 0.46, t: 0.016 };
function Es(l) {
  const e = Dt(l),
    { w: t, d: s, h: o, t: a } = J,
    i = [],
    n = [],
    r = () => {
      const p = 0.82 + 0.3 * e(),
        v = e() * 0.08;
      return [p * (1 + v), p, p * (1 - v * 1.5)];
    },
    c = 3,
    h = (o - a) / c;
  for (let p = 0; p < c; p++) {
    const v = a + h * (p + 0.5);
    for (const m of [-1, 1])
      (i.push(Qt(t, h - 0.004, a, 0, v, m * (s / 2 - a / 2), r(), e() * 9)), i.push(Qt(a, h - 0.004, s - 2 * a, m * (t / 2 - a / 2), v, 0, r(), e() * 9)));
  }
  for (let p = 0; p < 4; p++) i.push(Qt(t - 2 * a, a, (s - 2 * a) / 4 - 0.003, 0, a / 2, -s / 2 + a + ((s - 2 * a) * (p + 0.5)) / 4, r(), e() * 9));
  for (const p of [-1, 1])
    for (const v of [-1, 1])
      (i.push(Qt(0.06, o - 0.01, 0.018, p * (t / 2 - 0.045), o / 2, v * (s / 2 + 0.009), r(), e() * 9)),
        i.push(Qt(0.018, o - 0.01, 0.06, p * (t / 2 + 0.009), o / 2, v * (s / 2 - 0.045), r(), e() * 9)));
  for (let p = 0; p < 4; p++) n.push(Qt((t + 0.02) / 4 - 0.004, a, s + 0.02, -t / 2 - 0.01 + ((t + 0.02) * (p + 0.5)) / 4, a / 2, 0, r(), e() * 9));
  for (const p of [-1, 1]) n.push(Qt(0.07, 0.02, s - 2 * a - 0.01, p * (t / 2 - a - 0.06), -0.01, 0, r(), e() * 9));
  const u = [];
  for (const p of [-1, 1])
    for (const v of [-1, 1])
      for (let m = 0; m < c; m++) u.push(X(ht(0.004, 0.004, 0.003, 5), p * (t / 2 - 0.045), a + h * (m + 0.5), v * (s / 2 + 0.019), Math.PI / 2));
  const d = [];
  for (let p = 0; p < 4; p++)
    for (const v of [-1, 1]) d.push(X(ht(0.004, 0.004, 0.003, 5), -t / 2 + ((t + 0.02) * (p + 0.5)) / 4, a + 0.001, v * (s / 2 - 0.03)));
  const f = (p) => {
    const v = p.attributes.position,
      m = p.attributes.tint;
    for (let g = 0; g < v.count; g++) {
      const M = 0.6 + 0.4 * Math.min(1, Math.max(0, v.getY(g) / 0.16));
      m.setXYZ(g, m.getX(g) * M, m.getY(g) * M, m.getZ(g) * M);
    }
    return p;
  };
  for (const p of i) f(p);
  return {
    body: [
      { geo: ve(i, ["tint", "gco"]), mat: "pine", tint: !0, grain: !0 },
      { geo: ve(u, []), mat: "iron" },
    ],
    lid: [
      { geo: ve(n, ["tint", "gco"]), mat: "pine", tint: !0, grain: !0 },
      { geo: ve(d, []), mat: "iron" },
    ],
  };
}
function Ds(l) {
  const e = l();
  return e < 0.22
    ? "water"
    : e < 0.4
      ? "food"
      : e < 0.5
        ? "clothes"
        : e < 0.62
          ? "medical"
          : e < 0.71
            ? "tools"
            : e < 0.79
              ? "sleeping"
              : e < 0.86
                ? "yarn"
                : e < 0.965
                  ? "misc"
                  : "danger";
}
function Rs(l, e) {
  const t = Dt(e * 7 + 3),
    { w: s, d: o, t: a } = J,
    i = s - 2 * a - 0.01,
    n = o - 2 * a - 0.01,
    r = a,
    c = {},
    h = (f, p) => (c[f] || (c[f] = [])).push(p),
    u = (f, p, v) => {
      let m = 0;
      for (let g = 0; g < f; g++) for (let M = 0; M < p; M++) v(-i / 2 + (i * (g + 0.5)) / f, -n / 2 + (n * (M + 0.5)) / p, m++);
    };
  if (l === "water")
    (u(6, 3, (f, p, v) => {
      if (t() < 0.12) return;
      const m = (t() - 0.5) * 0.02,
        g = (t() - 0.5) * 0.02;
      (h("plastic_clear", X(ht(0.038, 0.04, 0.2, 16), f + m, r + 0.1, p + g)),
        h("plastic_clear", X(ht(0.016, 0.038, 0.04, 16), f + m, r + 0.22, p + g)),
        h("lid_blue", X(ht(0.017, 0.017, 0.018, 12), f + m, r + 0.249, p + g)),
        h("label", X(Rt(Se(0.0405, 0.085, 16), Ft.almond), f + m, r + 0.11, p + g, 0, t() * 6.28)));
    }),
      h("plastic_clear", X(ht(0.038, 0.04, 0.2, 16), 0.05, r + 0.3, 0.02, 0, 0.3, Math.PI / 2)),
      h("label", X(Rt(Se(0.0405, 0.085, 16), Ft.almond), 0.05, r + 0.3, 0.02, 0, 0.3, Math.PI / 2)));
  else if (l === "food")
    for (let f = 0; f < 2; f++)
      u(7, 4, (p, v) => {
        if (f === 1 && t() < 0.45) return;
        const m = r + 0.056 + f * 0.113,
          g = ["tin0", "tin1", "tin2", "tin3"][Math.floor(t() * 4)];
        (h("tin", X(ht(0.042, 0.042, 0.11, 16), p, m, v)), t() > 0.1 && h("label", X(Rt(Se(0.0425, 0.08, 16), Ft[g]), p, m, v, 0, t() * 6.28)));
      });
  else if (l === "clothes") {
    const f = [
      [0.32, 0.34, 0.28],
      [0.22, 0.25, 0.33],
      [0.45, 0.43, 0.38],
      [0.5, 0.18, 0.15],
      [0.18, 0.18, 0.18],
      [0.6, 0.58, 0.52],
    ];
    for (let p = 0; p < 3; p++) {
      let v = r;
      const m = -i / 2 + (i * (p + 0.5)) / 3;
      for (let g = 0; g < 4 + Math.floor(t() * 3); g++) {
        const M = 0.035 + t() * 0.03,
          y = new st(i / 3 - 0.02 - t() * 0.02, M, n - 0.04 - t() * 0.04, 2, 1, 2),
          R = y.attributes.position;
        for (let q = 0; q < R.count; q++) R.setY(q, R.getY(q) * (1 - 0.3 * Math.abs(R.getX(q)) * 6));
        (y.computeVertexNormals(),
          h("cloth", ne(X(y, m + (t() - 0.5) * 0.02, v + M / 2, (t() - 0.5) * 0.02, 0, (t() - 0.5) * 0.08), f[Math.floor(t() * f.length)])),
          (v += M));
      }
    }
  } else if (l === "medical") {
    u(5, 2, (m, g) => {
      t() < 0.3 || h("bandage", X(ht(0.035, 0.035, 0.08, 14), m, r + 0.035, g, Math.PI / 2, t() * 3));
    });
    const f = new st(0.2, 0.06, 0.1);
    h("label", X(Rt(f, Ft.gauze), 0.12, r + 0.1, -0.05, 0, 0.2));
    const p = new st(0.24, 0.09, 0.16);
    h("kit", X(p, -0.18, r + 0.12, 0.04, 0, -0.15));
    const v = new zt(0.1, 0.1);
    h("label", X(Rt(v, Ft.aid), -0.18, r + 0.166, 0.04, -Math.PI / 2, -0.15));
  } else if (l === "tools")
    (h("steel", X(new st(0.26, 0.012, 0.025), 0.05, r + 0.01, -0.08, 0, 0.4)),
      h("steel", X(new $e(0.022, 0.008, 6, 12, 4.5), 0.05 + Math.cos(0.4) * 0.14, r + 0.012, -0.08 - Math.sin(0.4) * 0.14, Math.PI / 2, 0.4)),
      h("pine", X(ht(0.014, 0.016, 0.28, 8), -0.15, r + 0.016, 0.05, 0, 1.1, Math.PI / 2)),
      h("steel", X(new st(0.03, 0.03, 0.11), -0.15 + Math.cos(1.1) * 0.14, r + 0.02, 0.05 - Math.sin(1.1) * 0.14, 0, 1.1)),
      h("black_plastic", X(ht(0.022, 0.022, 0.19, 12), 0.18, r + 0.022, 0.1, 0, -0.3, Math.PI / 2)),
      h("chrome", X(ht(0.03, 0.024, 0.04, 12), 0.18 + Math.cos(-0.3) * 0.11, r + 0.03, 0.1 - Math.sin(-0.3) * 0.11, 0, -0.3, Math.PI / 2)),
      h("tape", X(new $e(0.045, 0.02, 8, 18), -0.2, r + 0.02, -0.12, Math.PI / 2)),
      h("red_paint", X(ht(0.012, 0.012, 0.1, 8), 0.02, r + 0.012, 0.15, 0, 2.2, Math.PI / 2)),
      h("steel", X(ht(0.003, 0.003, 0.1, 6), 0.02 + Math.cos(2.2) * 0.1, r + 0.012, 0.15 - Math.sin(2.2) * 0.1, 0, 2.2, Math.PI / 2)));
  else if (l === "sleeping") {
    (h("cloth", ne(X(new st(i - 0.04, 0.06, n - 0.04), 0, r + 0.03, 0), [0.42, 0.36, 0.3])),
      h("cloth", ne(X(ht(0.12, 0.12, i - 0.12, 20), 0, r + 0.06 + 0.12, 0, 0, 0, Math.PI / 2), [0.26, 0.31, 0.2])));
    for (const f of [-1, 1]) h("black_plastic", X(new $e(0.123, 0.008, 4, 24), f * 0.2, r + 0.18, 0, 0, Math.PI / 2));
  } else if (l === "yarn") {
    const f = [
      [0.75, 0.2, 0.18],
      [0.2, 0.4, 0.7],
      [0.85, 0.75, 0.3],
      [0.3, 0.6, 0.35],
      [0.8, 0.8, 0.78],
      [0.55, 0.3, 0.6],
      [0.9, 0.5, 0.2],
    ];
    u(5, 3, (p, v) => {
      if (t() < 0.2) return;
      const m = 0.045 + t() * 0.02;
      h("cloth", ne(X(new Xe(m, 12, 9), p + (t() - 0.5) * 0.04, r + m, v + (t() - 0.5) * 0.04), f[Math.floor(t() * f.length)]));
    });
  } else if (l === "misc") {
    (h("label", X(Rt(new st(0.11, 0.025, 0.18), Ft.book), -0.15, r + 0.013, 0.02, 0, 0.3)),
      h("black_plastic", X(new st(0.187, 0.025, 0.103), 0.12, r + 0.013, -0.06, 0, -0.5)),
      h("label", X(Rt(new zt(0.15, 0.04), Ft.vhs), 0.12, r + 0.0262, -0.06, -Math.PI / 2, -0.5)));
    for (let f = 0; f < 4; f++) h("label", X(Rt(Se(0.0172, 0.06, 10), Ft.batt), 0.02 + f * 0.036, r + 0.017, 0.14, 0, 0, Math.PI / 2));
    for (let f = 0; f < 3; f++) h("paper", X(ht(0.012, 0.012, 0.16, 8), -0.25 + f * 0.03, r + 0.012, -0.14, 0, 0.1, Math.PI / 2));
    h("chrome", X(ht(0.025, 0.025, 0.012, 16), 0.27, r + 0.006, 0.05));
  } else {
    for (let f = 0; f < 26; f++) {
      const p = new qe(),
        v = 0.03 + t() * 0.06,
        m = t() * 6.28,
        g = m + 1.5 + t(),
        M = g + 1.5 + t(),
        y = new Float32Array([Math.cos(m) * v, 0, Math.sin(m) * v, Math.cos(g) * v, 0, Math.sin(g) * v, Math.cos(M) * v, 0, Math.sin(M) * v]);
      (p.setAttribute("position", new et(y, 3)),
        p.setAttribute("uv", new et(new Float32Array(6), 2)),
        p.computeVertexNormals(),
        h("glass", X(p, (t() - 0.5) * i * 0.9, r + 0.004 + t() * 0.02, (t() - 0.5) * n * 0.9, (t() - 0.5) * 0.5, t() * 6, (t() - 0.5) * 0.5)));
    }
    h("rust", X(ht(0.12, 0.12, 0.003, 28), 0.08, r + 0.03, 0.02, 0.15, 0, 0.1));
  }
  const d = [];
  for (const [f, p] of Object.entries(c)) {
    const v = p.some((g) => g.attributes.tint);
    if (v) for (const g of p) g.attributes.tint || ne(g, [1, 1, 1]);
    const m = f === "label" ? "paper" : f === "lid_blue" ? "blue_plastic" : f === "bandage" ? "paper" : f === "kit" ? "beige" : f === "tape" ? "grey_paint" : f;
    d.push({ geo: ve(p, v ? ["tint"] : []), mat: m, tint: v, weave: f === "cloth" || f === "bandage", map: f === "label", grain: !1 });
  }
  return d;
}
const Z = Ct * w,
  _e = new Ke(),
  Fe = new q0(),
  Ie = new Y(),
  z0 = new Y(1, 1, 1),
  T0 = new Y(0, 1, 0),
  L1SOLID = new Set(["wall", "brick", "pillar", "beam"]),
  Gs = ["floor", "ceil", "wall", "brick", "rubber", "paint", "pillar", "beam"];
class qs {
  constructor(e, t, s, o, a) {
    ((this.scene = e), (this.mats = t), (this.models = s), (this.ov = o));
    for (let i = 0; i < a; i++) {
      const n = new Worker(new URL("" + new URL("bake-BhlzaEsy.js", import.meta.url).href, import.meta.url), { type: "module" }),
        r = { w: n, busy: null };
      (this.workers.push(r),
        (n.onmessage = (c) => {
          const h = r.busy;
          ((r.busy = null), this.dead || (this.result(h, c.data), this.pump()));
        }),
        (n.onerror = (c) => {
          (this.errors.push(String(c.message)), (r.busy = null));
        }));
    }
  }
  scene;
  mats;
  models;
  ov;
  map = new Map();
  lit = [];
  R = 3;
  times = [];
  baked = 0;
  errors = [];
  onReady = () => {};
  onDrop = () => {};
  zero = (() => {
    const e = new g0(new Uint16Array(4), 1, 1, b0, Oe);
    return ((e.needsUpdate = !0), e);
  })();
  workers = [];
  queue = [];
  jobId = 1;
  px = 0;
  pz = 0;
  pcx = 1e9;
  pcz = 1e9;
  dead = !1;
  get(e, t) {
    const s = e + "," + t;
    let o = this.map.get(s);
    return (
      o ||
        ((o = {
          cx: e,
          cz: t,
          key: s,
          ready: !1,
          job: 0,
          queued: !1,
          t0: 0,
          group: null,
          lm: null,
          lm2: null,
          mats: null,
          lens: null,
          signMat: null,
          fixtures: [],
          signs: [],
          doors: [],
          ag: null,
          fk: [],
          mains: 1,
          tris: 0,
          small: [],
          svcMats: [],
          leaks: [],
          puddles: [],
          roomAmb: new Map(),
        }),
        this.map.set(s, o),
        this.request(o)),
      o
    );
  }
  vis(e) {
    const t = Math.max(Math.abs(e.cx - this.pcx), Math.abs(e.cz - this.pcz));
    for (const s of e.small) s.visible = t <= (s.userData.far ? 2 : 1);
  }
  bodies = new Map();
  bodyM = null;
  body(e) {
    let t = this.bodies.get(e);
    if (t) return t;
    const s = this.models.parts[e],
      o = s.filter((r) => r.mat === "lens"),
      a = s.filter((r) => r.mat !== "lens");
    if (a.length < 2) return (this.bodies.set(e, s), s);
    const i = a.map((r) => {
        const c = r.geo.index ? r.geo.toNonIndexed() : r.geo.clone();
        for (const p of Object.keys(c.attributes)) p !== "position" && p !== "normal" && c.deleteAttribute(p);
        const h = he[r.mat] || he.paint_white,
          u = c.attributes.position.count,
          d = new Float32Array(u * 3),
          f = new Float32Array(u * 3);
        for (let p = 0; p < u * 3; p += 3) (d.set(h.col, p), f.set([h.rough, h.f0, h.metal], p));
        return (c.setAttribute("tint", new et(d, 3)), c.setAttribute("pbr", new et(f, 3)), c);
      }),
      n = we(i, !1);
    return (n.computeBoundingSphere(), (t = [...o, { geo: n, mat: "_body", color: !1 }]), this.bodies.set(e, t), t);
  }
  bodyMat() {
    return (this.bodyM || (this.bodyM = this.mats.propX("svc_paint", { tint: !0, parts: !0 })), this.bodyM);
  }
  request(e) {
    ((e.job = this.jobId++), e.queued || ((e.queued = !0), this.queue.push(e)));
  }
  invalidate(e, t, s, o) {
    for (const a of this.map.values()) {
      const i = a.cx * Ct - 9,
        n = a.cz * Ct - 9;
      s < i || o < n || e > i + Ct + 18 || t > n + Ct + 18 || this.request(a);
    }
    this.pump();
  }
  update(e, t) {
    ((this.px = e), (this.pz = t));
    const s = Math.floor(e / Z),
      o = Math.floor(t / Z),
      a = this.R;
    if (s !== this.pcx || o !== this.pcz) {
      ((this.pcx = s), (this.pcz = o));
      for (const i of this.map.values()) this.vis(i);
    }
    for (let i = -a; i <= a; i++) for (let n = -a; n <= a; n++) this.get(s + n, o + i);
    for (const i of [...this.map.values()]) Math.max(Math.abs(i.cx - s), Math.abs(i.cz - o)) > a + 1 && this.drop(i);
    this.pump();
  }
  pump() {
    if (!this.queue.length) return;
    const e = (t) => ((t.cx + 0.5) * Z - this.px) ** 2 + ((t.cz + 0.5) * Z - this.pz) ** 2;
    for (const t of this.workers) {
      if (t.busy || !this.queue.length) continue;
      let s = 0,
        o = 1 / 0;
      for (let i = 0; i < this.queue.length; i++) {
        const n = e(this.queue[i]);
        n < o && ((o = n), (s = i));
      }
      const a = this.queue.splice(s, 1)[0];
      ((a.queued = !1), this.map.has(a.key) && ((t.busy = a), (a.t0 = performance.now()), t.w.postMessage({ id: a.job, cx: a.cx, cz: a.cz, ov: this.ov })));
    }
  }
  result(e, t) {
    if (!(!e || this.map.get(e.key) !== e)) {
      if (t.error) {
        (this.errors.push(t.error), console.warn("[level1] bake failed", e.key, t.error));
        return;
      }
      (this.times.push(performance.now() - e.t0),
        this.baked++,
        t.id === e.job && (this.unbuild(e), this.build(e, t), (e.ready = !0), this.relist(), this.onReady(e)));
    }
  }
  tex(e, t, s) {
    const o = new g0(e, t, s, b0, Oe);
    return ((o.minFilter = o.magFilter = r0), (o.wrapS = o.wrapT = os), (o.generateMipmaps = !1), (o.colorSpace = p0), (o.needsUpdate = !0), o);
  }
  build(e, t) {
    const s = this.tex(t.lm, t.lw, t.lh),
      o = t.lm2 ? this.tex(t.lm2, t.lw, t.lh) : null,
      a = this.mats.forChunk(s, o || this.zero),
      i = new Et();
    i.matrixAutoUpdate = !1;
    let n = 0;
    const r = new Ve(new Y((e.cx + 0.5) * Z, He / 2, (e.cz + 0.5) * Z), Z * 0.78);
    for (const v of Gs) {
      const m = t.g[v];
      if (!m || !m.idx.length) continue;
      const g = new qe();
      (g.setAttribute("position", new et(m.pos, 3)),
        g.setAttribute("normal", new et(m.nrm, 3)),
        g.setAttribute("lm", new et(m.uv, 2)),
        g.setAttribute("tag", new et(m.tag, 1)),
        g.setIndex(new et(m.idx, 1)),
        (g.boundingSphere = r.clone()),
        (g.boundingSphere.radius = Z * 0.9));
      const M = new $(g, a[v]);
      ((M.matrixAutoUpdate = !1), i.add(M), L1SOLID.has(v) && ghost(g, i), (n += m.idx.length / 3));
    }
    const c = t.fx.length / 16;
    e.fixtures = [];
    const h = this.mats.lens.clone();
    ((h.uniforms.uTime = this.mats.shared.uTime),
      (h.uniforms.uFog = this.mats.shared.uFog),
      (h.uniforms.uHaze = this.mats.shared.uHaze),
      (h.uniforms.uMains = { value: 1 }),
      (h.uniforms.uDyn = { value: new Ot(1, 1, 1, 1) }));
    const u = [[], [], [], []];
    for (let v = 0; v < c; v++) {
      const m = v * 16,
        g = {
          x: t.fx[m],
          y: t.fx[m + 1],
          z: t.fx[m + 2],
          axis: t.fx[m + 3],
          kind: t.fx[m + 4],
          state: t.fx[m + 5],
          power: t.fx[m + 6],
          tint: [t.fx[m + 7], t.fx[m + 8], t.fx[m + 9]],
          voice: t.fx[m + 10],
          i: Math.floor(t.fx[m] / w),
          j: Math.floor(t.fx[m + 2] / w),
          id: t.fx[m + 15],
        };
      (e.fixtures.push(g), u[g.kind].push(v));
    }
    const d = ["strip", "bulb", "highbay", "hanging"];
    for (let v = 0; v < 4; v++) {
      const m = u[v],
        g = m.length;
      if (!g) continue;
      const M = new Float32Array(g * 4),
        y = new Float32Array(g * 3),
        R = new Float32Array(g * 3);
      m.forEach((q, G) => {
        const S = q * 16;
        (M.set([t.fx[S + 5], t.fx[S + 6], t.fx[S + 14], 0], G * 4),
          y.set([t.fx[S + 7], t.fx[S + 8], t.fx[S + 9]], G * 3),
          R.set([t.fx[S + 11], t.fx[S + 12], t.fx[S + 13]], G * 3));
      });
      for (const q of this.body(d[v])) {
        const G = q.geo.clone();
        (G.setAttribute("aFix", new Ae(M, 4)), G.setAttribute("aTint", new Ae(y, 3)), G.setAttribute("aAmb", new Ae(R, 3)));
        const S = new l0(G, q.mat === "lens" ? h : q.mat === "_body" ? this.bodyMat() : this.mats.prop(q.mat, !0, q.color), g);
        ((S.boundingSphere = r),
          (S.matrixAutoUpdate = !1),
          m.forEach((U, I) => {
            const O = U * 16;
            (Fe.setFromAxisAngle(T0, t.fx[O + 3] === 0 ? 0 : Math.PI / 2),
              Ie.set(t.fx[O], t.fx[O + 1], t.fx[O + 2]),
              _e.compose(Ie, Fe, z0),
              S.setMatrixAt(I, _e));
          }),
          (S.instanceMatrix.needsUpdate = !0),
          i.add(S),
          (n += g * (G.index ? G.index.count / 3 : 0)));
      }
    }
    const f = t.sg.length / 8;
    if (((e.signs = Array.from(t.sg)), f)) {
      const v = new Float32Array(f * 3);
      for (let m = 0; m < f; m++) v.set([t.sg[m * 8 + 5], t.sg[m * 8 + 6], t.sg[m * 8 + 7]], m * 3);
      for (const m of this.models.parts.sign) {
        const g = m.geo.clone();
        g.setAttribute("aAmb", new Ae(v, 3));
        const M = new l0(g, m.mat === "signface" ? this.mats.signFace : this.mats.prop(m.mat, !0, m.color), f);
        ((M.boundingSphere = r), (M.matrixAutoUpdate = !1));
        for (let y = 0; y < f; y++)
          (Fe.setFromAxisAngle(T0, Math.atan2(t.sg[y * 8 + 3], t.sg[y * 8 + 4])),
            Ie.set(t.sg[y * 8], t.sg[y * 8 + 1], t.sg[y * 8 + 2]),
            _e.compose(Ie, Fe, z0),
            M.setMatrixAt(y, _e));
        ((M.instanceMatrix.needsUpdate = !0), i.add(M));
      }
    }
    const p = t.dr.length / 12;
    e.doors = [];
    for (let v = 0; v < p; v++) {
      const m = v * 12;
      e.doors.push({
        key: Math.round(t.dr[m] * 100) + "," + Math.round(t.dr[m + 1] * 100),
        x: t.dr[m],
        z: t.dr[m + 1],
        dir: t.dr[m + 2],
        hall: t.dr[m + 3],
        type: t.dr[m + 4],
        hinge: t.dr[m + 5],
        amb: [t.dr[m + 6], t.dr[m + 7], t.dr[m + 8]],
        amb2: [t.dr[m + 9], t.dr[m + 10], t.dr[m + 11]],
      });
    }
    e.svcMats = [];
    for (const [v, m] of [
      ["svc_paint", t.sv.paint],
      ["svc_metal", t.sv.metal],
    ]) {
      if (!m.idx.length) continue;
      const g = new qe();
      (g.setAttribute("position", new et(m.pos, 3)),
        g.setAttribute("normal", new et(m.nrm, 3)),
        g.setAttribute("tint", new et(m.tint, 3)),
        g.setAttribute("vamb", new et(m.vamb, 3)),
        g.setIndex(new et(m.idx, 1)),
        (g.boundingSphere = new Ve(new Y((e.cx + 0.5) * Z, 2.5, (e.cz + 0.5) * Z), Z * 0.9)));
      const M = this.mats.propX(v, { tint: !0, vamb: !0 }).clone();
      ((M.uniforms.uL = this.mats.shared.uL),
        (M.uniforms.uLC = this.mats.shared.uLC),
        (M.uniforms.uFog = this.mats.shared.uFog),
        (M.uniforms.uHaze = this.mats.shared.uHaze),
        (M.uniforms.uMainsG = { value: 1 }),
        e.svcMats.push(M));
      const y = new $(g, M);
      ((y.matrixAutoUpdate = !1), (y.userData.far = !0), y.layers.enable(2), i.add(y), e.small.push(y), (n += m.idx.length / 3));
    }
    e.leaks = [];
    for (let v = 0; v < t.lk.length; v += 5)
      e.leaks.push({ x: t.lk[v], y: t.lk[v + 1], z: t.lk[v + 2], period: t.lk[v + 3], id: t.lk[v + 4], phase: (t.lk[v + 4] * 0.618) % 1 });
    e.puddles = [];
    for (let v = 0; v < t.pd.length; v += 4) e.puddles.push({ x: t.pd[v], z: t.pd[v + 1], r: t.pd[v + 2], seed: t.pd[v + 3] });
    e.roomAmb = new Map();
    for (let v = 0; v < t.rma.length; v += 5) e.roomAmb.set(t.rma[v] + "," + t.rma[v + 1], [t.rma[v + 2], t.rma[v + 3], t.rma[v + 4]]);
    ((e.fk = Array.from(t.fk)),
      (e.ag = t.ag),
      (e.group = i),
      (e.lm = s),
      (e.lm2 = o),
      (e.mats = a),
      (e.lens = h),
      (e.tris = n),
      this.vis(e),
      this.scene.add(i));
  }
  unbuild(e) {
    if (e.group) {
      (this.onDrop(e), this.scene.remove(e.group));
      for (const t of e.group.children) {
        const s = t;
        (s.geometry.dispose(), s.isInstancedMesh && s.dispose());
      }
      for (const t of Object.values(e.mats)) t.dispose();
      for (const t of e.svcMats) t.dispose();
      ((e.svcMats = []),
        e.lens.dispose(),
        e.lm.dispose(),
        e.lm2 && e.lm2.dispose(),
        (e.lm2 = null),
        (e.group = null),
        (e.mats = null),
        (e.lens = null),
        (e.lm = null),
        (e.small = []));
    }
  }
  drop(e) {
    (this.unbuild(e), this.map.delete(e.key));
    const t = this.queue.indexOf(e);
    (t >= 0 && this.queue.splice(t, 1), (e.queued = !1), e.ready && this.relist(), (e.ready = !1));
  }
  relist() {
    this.lit = [];
    for (const e of this.map.values()) if (e.ready) for (const t of e.fixtures) t.state !== 1 && this.lit.push(t);
  }
  readyAround(e, t, s) {
    const o = Math.floor(e / Z),
      a = Math.floor(t / Z);
    for (let i = -s; i <= s; i++)
      for (let n = -s; n <= s; n++) {
        const r = this.map.get(o + n + "," + (a + i));
        if (!r || !r.ready) return !1;
      }
    return !0;
  }
  viewDist(e, t) {
    const s = Math.floor(e / Z),
      o = Math.floor(t / Z),
      a = this.R + 1;
    let i = 1 / 0;
    for (let n = -a; n <= a; n++)
      for (let r = -a; r <= a; r++) {
        const c = this.map.get(s + r + "," + (o + n));
        if (c && c.ready) continue;
        const h = (s + r) * Z,
          u = (o + n) * Z;
        i = Math.min(i, Math.hypot(Math.max(h - e, 0, e - h - Z), Math.max(u - t, 0, t - u - Z)));
      }
    return i;
  }
  ambientAt(e, t) {
    const s = this.map.get(Math.floor(e / Z) + "," + Math.floor(t / Z));
    if (!s || !s.ag) return [0.05, 0.05, 0.05, 0];
    const o = Ct / 2,
      a = (e - s.cx * Z) / (w * 2) - 0.5,
      i = (t - s.cz * Z) / (w * 2) - 0.5,
      n = Math.max(0, Math.min(o - 1, Math.round(a))),
      r = Math.max(0, Math.min(o - 1, Math.round(i))),
      c = (r * o + n) * 4;
    return [s.ag[c] * s.mains, s.ag[c + 1] * s.mains, s.ag[c + 2] * s.mains, s.ag[c + 3]];
  }
  pending() {
    let e = this.queue.length;
    for (const t of this.workers) t.busy && e++;
    return e;
  }
  dispose() {
    (this.zero.dispose(), (this.dead = !0));
    for (const e of this.workers) e.w.terminate();
    this.workers = [];
    for (const e of [...this.map.values()]) this.drop(e);
    this.queue = [];
  }
}
const ft = (l, e, t, s = 0, o = 0, a = 0) => {
    const i = new st(l, e, t);
    return (i.translate(s, o, a), i);
  },
  Wt = (l, e, t, s, o = 0, a = 0, i = 0, n = 0, r = 0) => {
    const c = new kt(l, e, t, s, 1);
    return (n && c.rotateX(n), r && c.rotateZ(r), c.translate(o, a, i), c);
  },
  L0 = (l, e = 0, t = 0, s = 0, o = 1) => {
    const a = new Xe(l, 14, 10);
    return (a.scale(1, o, 1), a.translate(e, t, s), a);
  },
  Os = (l) => {
    const e = l.index ? l.toNonIndexed() : l;
    for (const t of Object.keys(e.attributes)) t !== "position" && t !== "normal" && t !== "uv" && e.deleteAttribute(t);
    return e;
  },
  Vs = (l) => {
    const e = we(l.map(Os), !1);
    return (e.computeBoundingSphere(), e);
  },
  ut = (l, e) => ({ geo: Vs(e), mat: l, color: !1 });
function Hs() {
  const l = {};
  l.strip = [
    ut("paint_white", [ft(1.24, 0.034, 0.128, 0, 0.053, 0)]),
    ut("lens", [ft(1.19, 0.046, 0.112, 0, 0.013, 0)]),
    ut("steel", [
      ft(0.03, 0.06, 0.12, -0.61, 0.035, 0),
      ft(0.03, 0.06, 0.12, 0.61, 0.035, 0),
      ft(0.012, 0.03, 0.13, -0.42, 0, 0),
      ft(0.012, 0.03, 0.13, 0.42, 0, 0),
    ]),
    ut("dark", [Wt(0.009, 0.009, 0.05, 6, 0.5, 0.09, 0.03)]),
  ];
  const e = [];
  for (const s of [-0.5, 0.5]) for (let o = 0; o < 18; o++) e.push(ft(0.008, 0.042, o % 2 ? 0.016 : 0.004, s, 0.1 + o * 0.05, 0));
  l.highbay = [
    ut("paint_white", [ft(1.26, 0.07, 0.3, 0, 0.055, 0), ft(1.26, 0.02, 0.02, 0, 0, 0.15), ft(1.26, 0.02, 0.02, 0, 0, -0.15)]),
    ut("lens", [ft(1.2, 0.04, 0.26, 0, 0, 0)]),
    ut("steel", e),
  ];
  const t = [Wt(0.075, 0.075, 0.012, 16, 0, 0, 0), Wt(0.06, 0.06, 0.01, 16, 0, -0.07, 0)];
  for (let s = 0; s < 6; s++) {
    const o = (s / 6) * Math.PI * 2,
      a = ft(0.006, 0.17, 0.006, Math.cos(o) * 0.07, 0, Math.sin(o) * 0.07);
    t.push(a);
  }
  return (
    (l.bulb = [
      ut("steel", [Wt(0.075, 0.075, 0.02, 18, 0, 0.11, 0), Wt(0.03, 0.035, 0.05, 12, 0, 0.075, 0)]),
      ut("lens", [L0(0.034, 0, -0.005, 0, 1.25)]),
      ut("dark", t),
    ]),
    (l.hanging = [
      ut("dark", [Wt(0.0035, 0.0035, 0.6, 5, 0, 0.32, 0), Wt(0.016, 0.018, 0.055, 10, 0, 0.045, 0)]),
      ut("paint_white", [Wt(0.04, 0.04, 0.02, 14, 0, 0.61, 0)]),
      ut("lens", [L0(0.032, 0, -0.01, 0, 1.3)]),
    ]),
    (l.sign = [
      ut("plastic_ivory", [ft(0.34, 0.215, 0.06, 0, 0, -0.005), ft(0.08, 0.03, 0.05, 0, 0.12, -0.01)]),
      ut("signface", [ft(0.31, 0.185, 0.004, 0, 0, 0.0265)]),
    ]),
    { parts: l }
  );
}
const j = (l, e) => l + Math.random() * (e - l),
  de = (l) => l[Math.floor(Math.random() * l.length)],
  jt = (l, e, t) => {
    const s = Math.min(1, Math.max(0, (t - l) / (e - l)));
    return s * s * (3 - 2 * s);
  },
  se = (l) => {
    const e = Math.sin(l * 127.1 + 311.7) * 43758.5453;
    return e - Math.floor(e);
  },
  Ne = Ct * w,
  Ws = [
    "tape_streaks",
    "tape_tracking",
    "tape_chroma",
    "tape_level",
    "tape_dropout",
    "tape_flagging",
    "tape_vsync",
    "tape_crease",
    "tape_freeze",
    "tape_skip",
    "audio_dropout",
    "audio_static",
    "audio_muffle",
    "audio_level",
    "focus_hunt",
  ];
class js {
  constructor(e) {
    this.L = e;
    const t = e.host;
    ((this.tape = new is(t)),
      (this.tape.enabled = !1),
      (this.tape.defs = this.tape.defs.filter((a) => Ws.includes(a.name))),
      (this.activity =
        Math.random() < 0.18 ? j(0.15, 0.35) : Math.min(2, Math.max(0.55, Math.exp((Math.random() + Math.random() + Math.random() - 1.5) * 0.75)))),
      (this.next = j(30, 70) / Math.sqrt(this.activity)),
      (this.fl.next = j(80, 260)));
    const s = (a, i, n, r, c, h) => this.defs.push({ name: a, cat: i, tier: n, w: r, cool: c, make: h }),
      o = (a) => (this.tape.force(a) ? this.timed(0.1, () => {}) : null);
    (s("tape_streaks", "tape", 0, 11, 8, () => o("tape_streaks")),
      s("tape_tracking", "tape", 0, 8, 20, () => o("tape_tracking")),
      s("tape_chroma", "tape", 0, 5, 25, () => o("tape_chroma")),
      s("tape_level", "tape", 0, 4, 30, () => o("tape_level")),
      s("tape_dropout", "tape", 1, 5, 30, () => o("tape_dropout")),
      s("tape_flagging", "tape", 1, 3, 40, () => o("tape_flagging")),
      s("tape_vsync", "tape", 1, 3, 45, () => o("tape_vsync")),
      s("tape_crease", "tape", 1, 2, 70, () => o("tape_crease")),
      s("tape_freeze", "tape", 1, 2, 60, () => o("tape_freeze")),
      s("tape_skip", "tape", 2, 1.5, 150, () => o("tape_skip")),
      s("audio_dropout", "audio", 0, 4, 30, () => o("audio_dropout")),
      s("audio_static", "audio", 1, 2, 45, () => o("audio_static")),
      s("audio_muffle", "audio", 0, 3, 40, () => o("audio_muffle")),
      s("audio_level", "audio", 0, 4, 30, () => o("audio_level")),
      s("focus_hunt", "cam", 0, 3, 50, () => o("focus_hunt")),
      s("light_flicker", "light", 0, 9, 25, () => this.lFlicker()),
      s("light_dim", "light", 0, 4, 30, () => this.lDim()),
      s("light_fail", "light", 1, 4, 60, () => this.lFail()),
      s("light_row", "light", 1, 2.5, 120, () => this.lRow()),
      s("light_off", "light", 2, 2, 180, () => this.lOff()),
      s("pipe_bang", "sound", 0, 8, 25, () => this.sPipe()),
      s("far_metal", "sound", 1, 6, 60, () => this.sFarMetal()),
      s("machinery", "sound", 1, 4, 70, () => this.sMach()),
      s("electrical", "sound", 1, 3, 80, () => this.sElec()),
      s("leak_heavier", "sound", 1, 3, 90, () => this.sLeak()),
      s("far_unknown", "sound", 1, 3, 90, () => this.sUnknown()),
      s("quiet", "room", 2, 1.4, 240, () => this.rQuiet()),
      s("room_tone", "room", 1, 2, 120, () => this.rTone()),
      s("crate_behind", "crate", 1, 11, 45, () => this.cBehind()));
  }
  L;
  log = [];
  live = [];
  enabled = !0;
  activity;
  defs = [];
  last = new Map();
  next;
  tape;
  fl = { phase: "idle", t: 0, dark: 0, next: 0, count: 0, off: new Map(), on: new Map(), clunks: [], forced: !1 };
  names() {
    return [...this.defs.map((e) => e.name), "flickering"];
  }
  force(e) {
    if (e === "flickering") return this.fl.phase !== "idle" ? !1 : ((this.fl.forced = !0), this.flStart(), !0);
    const t = this.defs.find((s) => s.name === e);
    return !!t && this.start(t, "forced");
  }
  busy(e) {
    return this.live.some((t) => t.def.cat === e);
  }
  start(e, t) {
    if (this.busy(e.cat)) return !1;
    const s = e.make();
    return s
      ? (this.live.push({ def: e, run: s, t: 0 }),
        this.last.set(e.name, this.L.t),
        this.log.push({ t: +this.L.t.toFixed(2), name: e.name, note: t }),
        this.log.length > 400 && this.log.shift(),
        !0)
      : !1;
  }
  timed(e, t, s) {
    return { step: (o, a) => (t(Math.min(1, a / e), a, o), a < e), end: s };
  }
  update(e) {
    const t = this.L.t;
    this.tape.update(e);
    for (let a = this.live.length - 1; a >= 0; a--) {
      const i = this.live[a];
      i.t += e;
      let n = !1;
      try {
        n = i.run.step(e, i.t);
      } catch (r) {
        console.warn("[level1] event", i.def.name, r);
      }
      if (!n) {
        try {
          i.run.end && i.run.end();
        } catch {}
        this.live.splice(a, 1);
      }
    }
    if ((this.flUpdate(e), !this.enabled || t < this.next || this.fl.phase !== "idle")) return;
    const s = this.defs.filter(
      (a) => !this.busy(a.cat) && t - (this.last.get(a.name) ?? -1e9) > a.cool && !(a.tier >= 2 && this.live.some((i) => i.def.tier >= 2)),
    );
    let o = !1;
    for (let a = 0; a < 5 && s.length && !o; a++) {
      let i = Math.random() * s.reduce((c, h) => c + h.w, 0),
        n = 0;
      for (; n < s.length - 1 && (i -= s[n].w) > 0;) n++;
      const r = s.splice(n, 1)[0];
      o = this.start(r);
    }
    this.next = t + (o ? Math.max(14, (-Math.log(1 - Math.random()) * 58) / this.activity) + (Math.random() < 0.15 ? j(50, 150) : 0) : j(5, 11));
  }
  mainsFor(e) {
    const t = this.fl,
      s = t.t;
    if (t.phase === "idle") return 1;
    if (t.phase === "sag")
      return 0.72 + 0.22 * Math.sin(s * 23 + e.cx * 1.7) * Math.sin(s * 7.3 + e.cz) + 0.06 * (se(Math.floor(s * 9) + e.cx * 7 + e.cz) - 0.5);
    if (t.phase === "drop") {
      const i = t.off.get(e.key) ?? 0.4;
      return s >= i ? 0 : i - s < 0.35 ? (se(Math.floor(s * 14) + e.cx * 3 + e.cz * 5) < 0.5 ? 0.15 : 0.65) : 0.7 + 0.1 * Math.sin(s * 31 + e.cx);
    }
    if (t.phase === "dark") return 0;
    const o = t.on.get(e.key) ?? 0.5,
      a = s - o;
    return a < 0 ? 0 : a < 0.06 ? 0.45 : a < 0.22 ? 0 : a < 0.27 ? 0.7 : a < 0.4 ? 0.05 : a < 0.47 ? 0.9 : a < 0.55 ? 0.6 : 1;
  }
  flStart() {
    const e = this.fl;
    ((e.phase = "sag"), (e.t = 0), e.count++, e.off.clear(), e.on.clear(), (e.clunks = []));
    const t = Math.random();
    ((e.dark = t < 0.4 ? j(8, 22) : t < 0.82 ? j(22, 55) : j(55, 110)),
      this.log.push({ t: +this.L.t.toFixed(2), name: "flickering", note: "dark for " + e.dark.toFixed(0) + " s" }));
    const s = this.L.host.audio;
    if (s.live) {
      const o = this.L.host.view();
      s.shot("l1_sag", o.x + j(-8, 8), 2.8, o.z + j(-8, 8), 1.6, j(0.95, 1.05), 0.6, 4e3);
    }
  }
  flUpdate(e) {
    const t = this.fl,
      s = this.L,
      o = s.host.audio,
      a = s.host.view();
    if (t.phase === "idle") {
      this.enabled && s.t > t.next && this.flStart();
      return;
    }
    if (((t.t += e), t.phase === "sag" && t.t > 0.9 + se(t.count) * 0.8)) {
      ((t.phase = "drop"), (t.t = 0));
      for (const i of s.chunks.map.values()) t.off.set(i.key, Math.random() < 0.7 ? j(0.05, 0.45) : j(0.5, 2.4));
      o.live && (o.shot("l1_clunk", a.x + j(-14, 14), 3, a.z + j(-14, 14), 3, 1, 0.8, 5e3), s.audio1?.mainsCut());
    } else if (t.phase === "drop") {
      if (o.live) {
        for (const [i, n] of t.off)
          if (n <= t.t && n > t.t - e && Math.random() < 0.25) {
            const [r, c] = i.split(",").map(Number);
            o.shot("l1_clunk", (r + 0.5) * Ne, 3, (c + 0.5) * Ne, 1.6, j(0.9, 1.1), 0.9, 2500);
          }
      }
      t.t > 2.6 && ((t.phase = "dark"), (t.t = 0));
    } else if (t.phase === "dark") {
      if (t.t > t.dark) {
        ((t.phase = "restore"), (t.t = 0));
        for (const i of s.chunks.map.values()) t.on.set(i.key, Math.random() < 0.5 ? j(0.1, 1.2) : j(1.2, 4));
        o.live && o.shot("l1_clunk", a.x + j(-12, 12), 3, a.z + j(-12, 12), 2.6, 0.92, 0.8, 5e3);
      }
    } else if (t.phase === "restore") {
      if (o.live) {
        for (const [i, n] of t.on)
          if (n <= t.t && n > t.t - e) {
            const [r, c] = i.split(",").map(Number),
              h = (r + 0.5) * Ne,
              u = (c + 0.5) * Ne;
            (h - a.x) ** 2 + (u - a.z) ** 2 < 900 && o.shot("l1_strike", h + j(-5, 5), 3.1, u + j(-5, 5), 1.4, j(0.9, 1.1), 0.5, 7e3);
          }
      }
      if (t.t > 5) {
        if (((t.phase = "idle"), (t.t = 0), (t.next = s.t + Math.max(120, -Math.log(1 - Math.random()) * 330)), s.audio1?.mainsBack(), s.crates)) {
          const i = Math.random() < 0.75 ? (Math.random() < 0.3 ? 2 : 1) : 0;
          for (let n = 0; n < i; n++) s.crates.spawn("flicker");
        }
        this.next = Math.max(this.next, s.t + j(20, 50));
      }
    }
  }
  fixtures(e, t, s) {
    const o = this.L,
      a = o.host.view(),
      i = a.hfov / 2,
      n = [];
    for (const r of o.chunks.map.values())
      if (r.ready)
        for (const c of r.fixtures) {
          if (c.state !== 0 || o.lightCtl.has(c.id)) continue;
          const h = Math.hypot(c.x - a.x, c.z - a.z);
          if (h < e || h > t) continue;
          const u = Math.abs(((((Math.atan2(-(c.x - a.x), -(c.z - a.z)) - a.yaw) % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
          (s ? u > i * 0.95 : u > 2.2) || te(o.region, a.x, a.y, a.z, c.x, c.y - 0.05, c.z) || n.push(c);
        }
    return n;
  }
  lit(e, t, s, o) {
    const a = this.L;
    for (const c of e) a.lightCtl.set(c.id, 1);
    const i = a.armFixtures(e);
    let n = -1,
      r = 0;
    return {
      step: (c, h) => {
        if (n < 0) {
          if (((r += c), r > 14)) return !1;
          if (!i()) return !0;
          n = h;
        }
        const u = h - n;
        return (s(Math.min(1, u / t), u), u < t);
      },
      end: () => {
        for (const c of e) a.audio1?.mods.delete(c.id);
        if (o) o();
        else {
          for (const c of e) a.lightCtl.delete(c.id);
          a.releaseFixtures(e);
        }
      },
    };
  }
  stutter(e, t, s = 0.12) {
    const o = Math.floor(e * 5),
      a = se(o * 3.77 + t),
      i = se(o * 9.1 + t + 4);
    return a < 0.45 ? s + (0.5 - s) * i : a < 0.62 ? 0.75 : 1;
  }
  lFlicker() {
    const e = de(this.fixtures(4, 22, Math.random() < 0.8));
    if (!e) return null;
    const t = j(0.7, 3.5),
      s = Math.random() * 99,
      o = j(0.05, 0.4);
    return this.lit([e], t + 0.6, (a, i) => {
      const n = i < t ? this.stutter(i, s, o) : 0.8 + 0.2 * Math.min(1, (i - t) / 0.6);
      (this.L.lightCtl.set(e.id, n), this.L.audio1?.mods.set(e.id, { gain: 1.2, rate: 1 + 0.004 * Math.sin(i * 7), buzz: i < t ? 1 : 0.3 }));
    });
  }
  lDim() {
    const e = de(this.fixtures(4, 20, Math.random() < 0.7));
    if (!e) return null;
    const t = j(3, 11),
      s = j(0.35, 0.7),
      o = Math.random() * 9;
    return this.lit([e], t, (a, i) => {
      const n = jt(0, 0.5, i) * (1 - jt(t - 1.2, t, i));
      (this.L.lightCtl.set(e.id, 1 - (1 - s) * n * (0.93 + 0.07 * Math.sin(i * 2.3 + o))),
        this.L.audio1?.mods.set(e.id, { gain: 1 + 0.4 * n, rate: 1 - 0.01 * n, buzz: 0.4 * n }));
    });
  }
  lFail() {
    const e = de(this.fixtures(5, 24, Math.random() < 0.75));
    if (!e) return null;
    const t = j(4, 26),
      s = Math.random() * 99,
      o = j(0.2, 0.9),
      a = j(0.6, 1.8);
    return this.lit([e], o + t + a, (i, n) => {
      const r = n < o ? this.stutter(n, s, 0.2) : n < o + t ? 0 : n < o + t + a ? this.stutter(n, s + 5, 0.05) : 1;
      (this.L.lightCtl.set(e.id, r), this.L.audio1?.mods.set(e.id, { gain: 1, rate: 1, buzz: n > o + t ? 0.9 : 0.4 }));
    });
  }
  lRow() {
    const e = de(this.fixtures(3, 22, !1));
    if (!e) return null;
    const t = this.fixtures(2, 28, !1),
      s = Math.random() < 0.5,
      o = t
        .filter((c) => (s ? Math.abs(c.z - e.z) < 0.6 : Math.abs(c.x - e.x) < 0.6))
        .sort((c, h) => (s ? c.x - h.x : c.z - h.z))
        .slice(0, 4);
    if (o.length < 3) return null;
    Math.random() < 0.5 && o.reverse();
    const a = j(0.12, 0.3),
      i = j(0.35, 0.9),
      n = Math.random() * 99,
      r = j(0.05, 0.4);
    return this.lit(o, a * o.length + i + 0.3, (c, h) => {
      o.forEach((u, d) => {
        const f = h - d * a,
          p = f > 0 && f < i;
        this.L.lightCtl.set(u.id, p ? this.stutter(f, n + d, r) : 1);
      });
    });
  }
  lOff() {
    const e = de(this.fixtures(10, 32, !0));
    if (!e) return null;
    const t = this.L;
    return this.lit(
      [e],
      1.2,
      (s, o) => {
        t.lightCtl.set(e.id, o < 0.25 ? (se(Math.floor(o * 5) + e.id) < 0.5 ? 0.5 : 1) : 0);
      },
      () => {
        (t.lightCtl.set(e.id, 0), t.killFixture(e));
      },
    );
  }
  around(e, t, s = !1) {
    const o = this.L.host.view(),
      a = o.yaw + (s ? Math.PI + j(-1.2, 1.2) : j(-Math.PI, Math.PI)),
      i = j(e, t);
    return [o.x - Math.sin(a) * i, o.z - Math.cos(a) * i];
  }
  sPipe() {
    const [e, t] = this.around(4, 22),
      s = this.L.host.audio;
    return (s.live && s.shot("l1_pipe" + Math.floor(Math.random() * 6), e, 3, t, j(1.6, 3.2), j(0.9, 1.1), 0.9, j(4e3, 9e3), 2, 1), this.timed(3, () => {}));
  }
  sFarMetal() {
    const [e, t] = this.around(40, 90),
      s = this.L.host.audio,
      o = Math.floor(j(2, 6));
    let a = 0,
      i = 0;
    return {
      step: (n) => (
        (i -= n),
        i <= 0 &&
          a < o &&
          (s.live && s.shot("l1_metal" + Math.floor(Math.random() * 5), e + j(-3, 3), 1.5, t + j(-3, 3), j(3, 6), j(0.85, 1.05), 1.4, j(900, 1800), 6, 1),
          a++,
          (i = j(0.4, 2.2))),
        a < o || i > -2
      ),
    };
  }
  sMach() {
    const [e, t] = this.around(25, 60),
      s = this.L.host.audio;
    return (s.live && s.shot("l1_mach" + Math.floor(Math.random() * 4), e, 2, t, j(3, 5), j(0.9, 1.05), 1.2, j(1200, 2500), 5, 1), this.timed(9, () => {}));
  }
  sElec() {
    const [e, t] = this.around(6, 18),
      s = this.L.host.audio;
    return (s.live && s.shot("l1_elec" + Math.floor(Math.random() * 3), e, 2.6, t, j(1.8, 3), j(0.95, 1.05), 0.6, 8e3, 2, 1), this.timed(6, () => {}));
  }
  sLeak() {
    const e = this.L.audio1;
    if (!e) return null;
    const t = j(20, 60);
    return this.timed(
      t,
      (s, o) => {
        e.dripMul = 1 + 2.5 * jt(0, 4, o) * (1 - jt(t - 6, t, o));
      },
      () => {
        e.dripMul = 1;
      },
    );
  }
  sUnknown() {
    const [e, t] = this.around(45, 110),
      s = this.L.host.audio;
    return (s.live && s.shot("l1_far" + Math.floor(Math.random() * 5), e, 1.5, t, j(3.5, 6), j(0.85, 1), 1.6, j(500, 1100), 8, 1), this.timed(8, () => {}));
  }
  rQuiet() {
    const e = this.L.audio1;
    if (!e) return null;
    const t = j(14, 40),
      s = j(0.12, 0.3);
    return this.timed(
      t,
      (o, a) => {
        const i = jt(0, 2.5, a) * (1 - jt(t - 5, t, a));
        ((e.humMul = 1 - (1 - s) * i), (e.bedMul = 1 - (1 - s * 0.6) * i));
      },
      () => {
        ((e.humMul = 1), (e.bedMul = 1));
      },
    );
  }
  rTone() {
    const e = this.L.audio1;
    if (!e) return null;
    const t = j(15, 40),
      s = Math.random() < 0.5 ? 1.8 : 0.45;
    return this.timed(
      t,
      (o, a) => {
        const i = jt(0, 3, a) * (1 - jt(t - 4, t, a));
        e.revMul = 1 + (s - 1) * i;
      },
      () => {
        e.revMul = 1;
      },
    );
  }
  cBehind() {
    const e = this.L.crates;
    return e && (e.spawn("behind") || e.spawn("flicker")) ? this.timed(1, () => {}) : null;
  }
  dispose() {
    for (const e of this.live)
      try {
        e.run.end && e.run.end();
      } catch {}
    ((this.live = []), this.tape.dispose(), (this.fl.phase = "idle"));
  }
}
function Us(l, e) {
  const t = Math.floor(e / w);
  if (t !== ye && t !== ye + 1) return 0;
  const s = u0 * W * w,
    o = (le * W + 25) * w;
  return l < s || l > o + 2 ? 0 : Math.min(1, Math.max(0, (l - s) / (o - s)));
}
const Qe = 12,
  pt = (l, e) => l + Math.random() * (e - l),
  Ut = (l) => Math.pow(10, l / 20),
  Bs = ["l1_ir_hall", "l1_ir_tall", "l1_ir_cor", "l1_ir_room", "l1_ir_soft"];
class A0 {
  constructor(e) {
    ((this.L = e), (this.A = e.host.audio));
  }
  L;
  mods = new Map();
  dripMul = 1;
  humMul = 1;
  bedMul = 1;
  revMul = 1;
  started = !1;
  debug = { voices: 0, room: [0, 0, 0, 0, 0], bed: 0, flow: 0, wet: 0, drips: -1 };
  A;
  voices = [];
  rooms = [];
  revW = [1, 0, 0, 0, 0];
  bedG;
  bedLp;
  corG;
  flowV = null;
  doorV = null;
  wetV = null;
  nStep = 14;
  nScuff = 6;
  nSplash = 6;
  mainsK = 1;
  upd = 0;
  t = 0;
  lastStep = -1;
  lastSplash = -1;
  nextHandle = 4;
  lx = 0;
  lz = 0;
  fwx = 0;
  fwz = -1;
  soft = !1;
  kindHere = 1;
  static async load(e, t) {
    const s = await (await fetch(e + "manifest.json")).json(),
      o = window.OfflineAudioContext || window.webkitOfflineAudioContext,
      a = new o(2, 2, 32e3),
      i = new Map();
    for (const n of Object.values(s))
      i.has(n.file) ||
        i.set(
          n.file,
          fetch(e + n.file)
            .then((r) => {
              if (!r.ok) throw new Error("level1 audio: " + n.file + " " + r.status);
              return r.arrayBuffer();
            })
            .then((r) => a.decodeAudioData(r)),
        );
    await Promise.all(
      Object.entries(s).map(async ([n, r]) => {
        const c = await i.get(r.file);
        if (r.at === void 0) {
          (t.buf.set(n, c), (t.man[n] = r));
          return;
        }
        const h = c.sampleRate,
          u = Math.max(0, Math.floor((r.at - 0.02) * h)),
          d = Math.min(c.length, Math.ceil((r.at + r.len + 0.02) * h)),
          f = a.createBuffer(c.numberOfChannels, d - u, h);
        for (let p = 0; p < c.numberOfChannels; p++) f.getChannelData(p).set(c.getChannelData(p).subarray(u, d));
        (t.buf.set(n, f), (t.man[n] = r));
      }),
    );
  }
  start() {
    const e = this.A;
    if (this.started || !e.live || !e.buf.has("l1_bed")) return;
    this.started = !0;
    const t = e.ctx,
      s = t.currentTime;
    ((this.voices = []), (this.rooms = []), (this.flowV = null), (this.doorV = null), (this.wetV = null));
    const o = (a) => Object.keys(e.man).filter((i) => i.startsWith(a) && /^\d+$/.test(i.slice(a.length))).length;
    ((this.nStep = o("l1_step") || 14), (this.nScuff = o("l1_scuff") || 6), (this.nSplash = o("l1_splash") || 6));
    for (const a of Bs) {
      const i = t.createConvolver();
      ((i.normalize = !1), (i.buffer = e.atRate(e.buf.get(a))));
      const n = t.createGain();
      ((n.gain.value = 0), i.connect(n), n.connect(e.bus), this.rooms.push({ conv: i, g: n, on: !1, idle: 0 }));
    }
    this.revW = [0, 0, 0, 0, 0];
    for (let a = 0; a < Qe; a++) this.voices.push(this.mkVoice(40, 1.2, 1.4));
    ((this.bedG = t.createGain()),
      (this.bedG.gain.value = 0),
      (this.bedLp = t.createBiquadFilter()),
      (this.bedLp.type = "lowpass"),
      (this.bedLp.frequency.value = 6e3),
      (this.bedLp.Q.value = 0.4),
      this.bedG.connect(this.bedLp),
      this.bedLp.connect(e.bus),
      e.loop("l1_bed", this.bedG),
      (this.corG = t.createGain()),
      (this.corG.gain.value = 0),
      this.corG.connect(e.bus),
      e.loop("l1_bed_cor", this.corG),
      this.bedG.gain.setTargetAtTime(Ut(-4), s, 0.8),
      (this.L.host.rig.onStep = (a, i, n) => this.step(a, i, n)));
  }
  mkVoice(e, t, s) {
    const o = this.A.voice(e, t, s);
    return ((o.fix = null), (o.level = 0), (o.rate0 = 1), (o.bz = null), (o.bzG = null), o);
  }
  room(e, t) {
    const s = this.rooms[e];
    if (s.on !== t) {
      s.on = t;
      try {
        t ? this.A.revIn.connect(s.conv) : this.A.revIn.disconnect(s.conv);
      } catch {}
    }
  }
  mainsCut() {
    if (!this.started) return;
    const e = this.A.ctx.currentTime;
    ((this.mainsK = 0),
      this.bedLp.frequency.cancelScheduledValues(e),
      this.bedLp.frequency.setTargetAtTime(420, e, 2.2),
      this.corG.gain.cancelScheduledValues(e),
      this.corG.gain.setTargetAtTime(this.corG.gain.value * 0.2, e, 1.6));
  }
  mainsBack() {
    if (!this.started) return;
    const e = this.A.ctx.currentTime;
    ((this.mainsK = 1), this.bedLp.frequency.cancelScheduledValues(e), this.bedLp.frequency.setTargetAtTime(6e3, e + 0.5, 2.5));
  }
  step(e, t, s) {
    const o = this.A;
    if (!o.live) return;
    let a;
    const i = s ? this.nScuff : this.nStep;
    do a = Math.floor(Math.random() * i);
    while (a === this.lastStep && i > 1);
    this.lastStep = a;
    const n = -this.fwz,
      r = this.fwx,
      c = this.lx + n * e * 0.11 + this.fwx * 0.1,
      h = this.lz + r * e * 0.11 + this.fwz * 0.1,
      u = s ? 0.55 : 0.6 + 0.42 * Math.min(1.6, t / 1.28) * pt(0.85, 1.12);
    this.soft
      ? o.shot((s ? "l1_scuff" : "l1_step") + a, c, 0.02, h, u * 0.42, pt(0.82, 0.9), 0.1, 1600)
      : o.shot((s ? "l1_scuff" : "l1_step") + a, c, 0.02, h, u * 1.15, pt(0.95, 1.05) * (1 + 0.03 * Math.min(1, t / 2.25)), 0.72, 11e3);
    const d = this.L.wetAt(c, h);
    if (((this.debug.wet = d), d > 0.04)) {
      let f;
      do f = Math.floor(Math.random() * this.nSplash);
      while (f === this.lastSplash && this.nSplash > 1);
      ((this.lastSplash = f), o.shot("l1_splash" + f, c, 0.02, h, u * (0.35 + 1.5 * d) * 1.4 * pt(0.85, 1.15), pt(0.9, 1.1), 0.6, 7e3 + 3e3 * d));
    }
    Math.random() < 0.6 &&
      o.shot(
        "cloth" + Math.floor(Math.random() * 8),
        this.lx + n * e * 0.2,
        1.1,
        this.lz + r * e * 0.2,
        pt(0.5, 1) * (0.5 + 0.5 * Math.min(1.5, t / 1.28)),
        pt(0.9, 1.1),
        0.15,
      );
  }
  drip(e, t, s, o) {
    const a = this.A;
    if (!a.live || !this.started) return;
    const i = Math.hypot(e - this.lx, s - this.lz);
    if (i > 26) return;
    const n = this.L.region ? te(this.L.region, this.lx, 1.5, this.lz, e, 0.3, s, !0) : 0;
    a.shot(
      (o ? "l1_drip" : "l1_tick") + Math.floor(Math.random() * (o ? 8 : 4)),
      e,
      0.02,
      s,
      pt(0.45, 0.85) * Math.pow(0.55, n),
      pt(0.9, 1.12),
      Math.min(1.5, 0.45 + 0.05 * i),
      n ? 2400 : 12e3,
    );
  }
  door(e, t, s) {
    this.A.live && this.started && this.A.shot("l1_door_" + e, t, 1.1, s, e === "push" ? 1 : e === "close" ? 1.4 : 1.2, pt(0.95, 1.05), 0.65, 12e3);
  }
  update(e) {
    const t = this.A,
      s = this.L,
      o = s.host;
    if (!t.live || (!this.started && (this.start(), !this.started))) return;
    const a = t.ctx,
      i = a.currentTime,
      n = o.out;
    ((this.t += e), (this.lx = n.px), (this.lz = n.pz));
    const r = Math.hypot(o.fwd.x, o.fwd.z) || 1;
    if (
      ((this.fwx = o.fwd.x / r),
      (this.fwz = o.fwd.z / r),
      t.setListener(n.px, n.py, n.pz, o.fwd.x, o.fwd.y, o.fwd.z, o.up.x, o.up.y, o.up.z),
      (this.upd -= e),
      this.upd > 0)
    ) {
      this.hands(e);
      return;
    }
    this.upd = 0.09;
    const c = n.px,
      h = n.py,
      u = n.pz,
      d = s.region,
      f = s.chunks.lit
        .map((b) => ({ f: b, d: (b.x - c) ** 2 + (b.z - u) ** 2 }))
        .filter((b) => b.d < 900)
        .sort((b, x) => b.d - x.d),
      p = this.mods.size || s.lightCtl.size ? f.filter((b) => (this.mods.has(b.f.id) || s.lightCtl.has(b.f.id)) && b.d < 700).slice(0, 5) : [],
      v = p.length ? [...p, ...f.filter((b) => !p.includes(b))].slice(0, Qe) : f.slice(0, Qe),
      m = new Set(v.map((b) => b.f.id));
    for (const b of this.voices)
      if (b.fix && !m.has(b.fix.id)) {
        b.g.gain.setTargetAtTime(0, i, 0.12);
        const x = b.src;
        ((b.src = null), (b.fix = null), x && x.stop(i + 0.6), this.unbuzz(b, i));
      }
    const g = new Set(this.voices.filter((b) => b.fix).map((b) => b.fix.id));
    for (const b of v) {
      if (g.has(b.f.id)) continue;
      const x = this.voices.find((C) => !C.fix);
      if (!x) break;
      const k = b.f,
        _ = ((k.id >>> 0) % 1e3) / 1e3;
      ((x.fix = k), t.place(x, k.x, k.y + 0.03, k.z));
      const L = k.kind === 1 || k.kind === 3;
      ((x.level = L ? Ut(-12 + 4 * _) : Ut(-5 + 6 * _ + (k.voice === 5 ? 1.5 : 0)) * (0.7 + 0.3 * Math.min(1.5, k.power))),
        (x.rate0 = 1 + (_ - 0.5) * 0.0014),
        (x.src = t.loop(L ? "l1_bulb" : "l1_hum_" + "abcdef"[k.voice % 6], x.g, x.rate0)),
        x.g.gain.setValueAtTime(0, i),
        (x.lp.frequency.value = k.kind === 2 ? 5200 : 12e3));
    }
    let M = 0;
    for (const b of this.voices) {
      if (!b.fix) continue;
      M++;
      const x = b.fix,
        k = d ? te(d, c, h, u, x.x, x.y - 0.06, x.z, !0) : 0,
        _ = s.fl.get(x.id) ?? 1,
        L = s.mainsAt(x.x, x.z),
        C = this.mods.get(x.id),
        D = _ < 0.999 || L < 0.999 || !!C,
        V = L < 0.02 ? 0 : L * (0.3 + 0.7 * _);
      (b.g.gain.setTargetAtTime(b.level * Math.pow(0.5, k) * V * this.humMul * (C ? C.gain : 1), i, D ? 0.012 : 0.18),
        b.src && b.src.playbackRate.setTargetAtTime(b.rate0 * (C ? C.rate : 1) * (0.985 + 0.015 * Math.min(1, L * 1.5)), i, 0.2),
        C && C.buzz > 0.01 && L > 0.02
          ? (b.bz || ((b.bzG = a.createGain()), (b.bzG.gain.value = 0), b.bzG.connect(b.lp), (b.bz = t.loop("hum_bad", b.bzG, pt(0.97, 1.03)))),
            b.bzG.gain.setTargetAtTime(b.level * Math.pow(0.5, k) * C.buzz * (0.25 + 0.75 * _) * L, i, 0.02))
          : b.bz && this.unbuzz(b, i),
        b.lp.frequency.setTargetAtTime(k === 0 ? (x.kind === 2 ? 5200 : 12e3) : Math.max(450, 2400 / k), i, 0.2),
        b.send.gain.setTargetAtTime(0.45 + 0.2 * Math.min(2, k), i, 0.3));
    }
    const y = Math.floor(c / w),
      R = Math.floor(u / w),
      q = s.world.kind(y, R),
      G = q === bt ? s.world.roomType(y, R) : 0;
    ((this.kindHere = q), (this.soft = q === bt && G === be));
    let S = 0;
    for (let b = 0; b < 8; b++) {
      const x = (b / 8) * Math.PI * 2 + 0.2;
      S += s.rayDist(c, u, Math.cos(x), Math.sin(x), 24);
    }
    S /= 8;
    const U = tt(q) ? Math.min(1, Math.max(0, (S - 2.5) / 7)) : 0,
      I =
        q === mt
          ? [0.12, 0, 1, 0, 0]
          : q === bt
            ? this.soft
              ? [0, 0, 0, 0.1, 1]
              : [0, 0, 0.15, 1, 0]
            : q === Gt
              ? [0.25, 1, 0, 0.35 * (1 - U), 0]
              : [1, 0, 0, 0.5 * (1 - U), 0];
    for (let b = 0; b < 5; b++) {
      this.revW[b] += (I[b] - this.revW[b]) * 0.14;
      const x = this.revW[b] * 0.95 * this.revMul,
        k = this.rooms[b];
      (x > 0.004 ? (this.room(b, !0), (k.idle = 0)) : k.on && (k.idle += 0.09) > 5 && this.room(b, !1), k.g.gain.setTargetAtTime(x, i, 0.25));
    }
    const O = q === mt ? 1 : 0,
      A = q === bt ? 1 : 0,
      E = 0.55 + 0.45 * this.mainsK,
      z = Ut(-4) * (tt(q) ? 0.75 + 0.35 * U : O ? 0.32 : 0.26) * this.bedMul * E;
    (this.bedG.gain.setTargetAtTime(z, i, 1.4),
      this.corG.gain.setTargetAtTime(Ut(-3) * (O ? 1 : A ? 0.45 : 0.08) * this.bedMul * (this.mainsK ? 1 : 0.2), i, 1.2),
      (this.debug.voices = M),
      (this.debug.bed = z),
      (this.debug.room = this.revW.map((b) => Math.round(b * 100) / 100)));
    const P = Us(c, u);
    (P > 0.05 || this.flowV) &&
      (!this.flowV &&
        P > 0.05 &&
        ((this.flowV = this.mkVoice(30, 1, 2)), (this.flowV.src = t.loop("l1_flow", this.flowV.g, 1)), (this.flowV.lp.frequency.value = 9e3)),
      this.flowV && (t.place(this.flowV, c, 2.4, u + 0.8), this.flowV.g.gain.setTargetAtTime(P > 0.05 ? Ut(-14 + 14 * P) : 0, i, 1.5), (this.debug.flow = P)));
    let T = null,
      F = 324;
    for (const b of s.nearLeak) {
      const x = (b.x - c) ** 2 + (b.z - u) ** 2;
      x < F && ((F = x), (T = b));
    }
    if (
      (T &&
        !this.wetV &&
        t.buf.has("l1_drips") &&
        ((this.wetV = this.mkVoice(24, 1.15, 1.5)), (this.wetV.src = t.loop("l1_drips", this.wetV.g, 1)), (this.wetV.lp.frequency.value = 9e3)),
      this.wetV)
    )
      if (T) {
        t.place(this.wetV, T.x, 0.4, T.z);
        const b = d ? te(d, c, h, u, T.x, 0.5, T.z, !0) : 0;
        (this.wetV.g.gain.setTargetAtTime(Ut(-1) * Math.pow(0.5, b) * Math.min(1.6, 0.85 + 0.15 * this.dripMul), i, 1.2), (this.debug.drips = Math.sqrt(F)));
      } else {
        this.wetV.g.gain.setTargetAtTime(0, i, 0.6);
        const b = this.wetV.src;
        ((this.wetV.src = null), b && b.stop(i + 3), (this.wetV = null), (this.debug.drips = -1));
      }
    const N = s.lockedDoor;
    if (N) {
      if ((N[0] - c) ** 2 + (N[1] - u) ** 2 < 900) {
        (this.doorV ||
          ((this.doorV = this.mkVoice(40, 1.3, 1.2)), (this.doorV.src = t.loop("l1_flow", this.doorV.g, 0.62)), (this.doorV.lp.frequency.value = 700)),
          t.place(this.doorV, N[0] + 0.6, 1.2, N[1]));
        const x = d ? te(d, c, h, u, N[0] - 0.3, 1.2, N[1], !0) : 0;
        this.doorV.g.gain.setTargetAtTime(Ut(0) * Math.pow(0.6, x), i, 0.8);
      } else if (this.doorV) {
        this.doorV.g.gain.setTargetAtTime(0, i, 0.5);
        const x = this.doorV.src;
        ((this.doorV.src = null), x && x.stop(i + 2), (this.doorV = null));
      }
    }
    this.hands(0.09);
  }
  hands(e) {
    const t = this.L.host,
      s = t.rig,
      o = Math.min(1.5, Math.abs(s.wy) + Math.abs(s.wp)) * 0.5 + Math.min(1, s.speed / 1.3) * 0.5;
    ((this.nextHandle -= e * (1 + 3 * o)),
      this.nextHandle <= 0 && ((this.nextHandle = pt(5, 16)), this.A.handle(pt(0.5, 1))),
      s.idle > 14 &&
        Math.random() < e * 0.05 &&
        this.A.shot("breath" + Math.floor(Math.random() * 3), this.lx - this.fwx * 0.1, 1.55, this.lz - this.fwz * 0.1, 1, pt(0.95, 1.05), 0.08, 6e3));
  }
  unbuzz(e, t) {
    if (!e.bz) return;
    const s = e.bz,
      o = e.bzG;
    ((e.bz = null),
      (e.bzG = null),
      o.gain.setTargetAtTime(0, t, 0.05),
      s.stop(t + 0.4),
      (s.onended = () => {
        try {
          (s.disconnect(), o.disconnect());
        } catch {}
      }));
  }
  dispose() {
    if (!this.started) return;
    const e = this.A;
    if (!e.live) return;
    const t = e.ctx.currentTime;
    for (const s of [...this.voices, ...(this.flowV ? [this.flowV] : []), ...(this.doorV ? [this.doorV] : []), ...(this.wetV ? [this.wetV] : [])]) {
      if ((s.g.gain.setTargetAtTime(0, t, 0.05), s.src))
        try {
          s.src.stop(t + 0.3);
        } catch {}
      this.unbuzz(s, t);
    }
    (this.bedG.gain.setTargetAtTime(0, t, 0.05), this.corG.gain.setTargetAtTime(0, t, 0.05));
    for (let s = 0; s < this.rooms.length; s++) this.rooms[s].g.gain.setTargetAtTime(0, t, 0.1);
    (setTimeout(() => {
      for (let s = 0; s < this.rooms.length; s++) this.room(s, !1);
    }, 600),
      (this.started = !1));
  }
}
const Xs = 4,
  oe = (l, e) => l + Math.random() * (e - l),
  Je = [0.18, 1, 0.42];
class Ks {
  constructor(e) {
    ((this.L = e), (this.lastInteract = e.host.interact));
  }
  L;
  list = [];
  log = [];
  opened = 0;
  n = 0;
  lastInteract;
  fr = new O0();
  pm = new Ke();
  sph = new Ve(new Y(), 0.55);
  onScreen(e, t, s = !0) {
    const o = this.L.host.camera;
    if (
      (this.pm.multiplyMatrices(o.projectionMatrix, o.matrixWorldInverse),
      this.fr.setFromProjectionMatrix(this.pm),
      this.sph.center.set(e, J.h / 2, t),
      !this.fr.intersectsSphere(this.sph))
    )
      return !1;
    if (!s || (this.L.host.out, !this.L.region)) return !0;
    for (const [i, n] of [
      [0, J.h + 0.02],
      [J.w * 0.45, J.h * 0.5],
      [-0.82 * 0.45, J.h * 0.5],
    ])
      if (this.L.sees(e + i * Math.cos(0), n, t)) return !0;
    return !1;
  }
  fits(e, t) {
    const s = this.L,
      o = s.region,
      a = Math.floor(e / w),
      i = Math.floor(t / w);
    if (!o || !tt(s.world.kind(a, i)) || s.wetAt(e, t) > 0.01) return !1;
    const n = e - a * w,
      r = t - i * w,
      c = 0.55;
    if ((n < c && ze(o, a, i) !== Nt) || (n > w - c && ze(o, a + 1, i) !== Nt) || (r < c && ke(o, a, i) !== Nt) || (r > w - c && ke(o, a, i + 1) !== Nt))
      return !1;
    for (let u = -1; u <= 2; u++)
      for (let d = -1; d <= 2; d++) {
        const f = Te(o, a + u, i + d);
        if (f < 2) continue;
        const p = Le(f) / 2 + 0.6;
        if (Math.abs(e - (a + u) * w) < p && Math.abs(t - (i + d) * w) < p) return !1;
      }
    for (const u of this.list) if ((u.x - e) ** 2 + (u.z - t) ** 2 < 2.5 * 2.5) return !1;
    const h = s.host.out;
    return !((h.px - e) ** 2 + (h.pz - t) ** 2 < 2.2 * 2.2);
  }
  spawn(e) {
    const t = this.L,
      s = t.host,
      o = s.out;
    if (!t.region) return !1;
    if (this.list.length >= Xs) {
      const c = this.list.filter((h) => !this.onScreen(h.x, h.z)).sort((h, u) => h.born - u.born)[0];
      if (!c) return !1;
      this.remove(c, "made room");
    }
    const a = Math.hypot(s.fwd.x, s.fwd.z) || 1,
      i = s.fwd.x / a,
      n = s.fwd.z / a,
      r = Math.atan2(-n, -i);
    for (let c = 0; c < 40; c++) {
      const h = e === "behind" ? r + oe(-1, 1) : Math.random() * Math.PI * 2,
        u = e === "behind" ? oe(3.2, 8.5) : oe(5, 18),
        d = o.px + Math.cos(h) * u,
        f = o.pz + Math.sin(h) * u;
      if (!(!this.fits(d, f) || this.onScreen(d, f))) return (this.make(d, f, e), !0);
    }
    return !1;
  }
  make(e, t, s) {
    const o = this.L,
      a = (Math.floor(e * 37) * 73856093) ^ (Math.floor(t * 41) * 19349663) ^ (this.n * 83492791),
      i = Dt(a),
      n = Ds(i),
      r = (Math.round(i() * 4) * Math.PI) / 2 + (i() - 0.5) * 0.5,
      c = { value: o.mainsAt(e, t) },
      h = new Et(),
      u = new Et(),
      d = [],
      f = m0(),
      p = (S, U) => {
        const I = o.mats.propX(S.mat, { tint: S.tint, grain: S.grain, weave: S.weave, map: S.map ? f : null }).clone();
        ((I.uniforms.uL = o.shared.uL),
          (I.uniforms.uLC = o.shared.uLC),
          (I.uniforms.uFog = o.shared.uFog),
          (I.uniforms.uHaze = o.shared.uHaze),
          (I.uniforms.uMainsG = c),
          d.push(I));
        const O = new $(S.geo, I);
        U.add(O);
      },
      v = Es(a);
    for (const S of v.body) p(S, h);
    for (const S of v.lid) p(S, u);
    for (const S of Rs(n, a)) p(S, h);
    (u.position.set(0, J.h, 0), h.add(u));
    const m = new $(this.shadowGeo(), this.shadowMat());
    ((m.position.y = 0.003), (m.renderOrder = 1), h.add(m), h.position.set(e, 0, t), (h.rotation.y = r), o.scene.add(h));
    const g = Math.abs(Math.cos(r)),
      M = Math.abs(Math.sin(r)),
      y = (J.w * g + J.d * M) / 2 + 0.02,
      R = (J.w * M + J.d * g) / 2 + 0.02,
      q = { x0: e - y, x1: e + y, z0: t - R, z1: t + R };
    o.host.rig.extra.push(q);
    const G = {
      id: ++this.n,
      g: h,
      lid: u,
      x: e,
      z: t,
      yaw: r,
      kind: n,
      born: o.t,
      seen: 0,
      unseen: 0,
      seenEver: !1,
      open: 0,
      opening: !1,
      box: q,
      mats: d,
      life: oe(14, 55),
      why: s,
      mu: c,
    };
    (this.list.push(G), this.light(G), this.log.push({ t: o.t, what: `crate ${G.id} (${n}) ${s} at ${e.toFixed(1)},${t.toFixed(1)}` }));
  }
  sg = null;
  sm = null;
  shadowGeo() {
    return (this.sg || ((this.sg = new zt(J.w + 0.34, J.d + 0.34)), this.sg.rotateX(-Math.PI / 2)), this.sg);
  }
  shadowMat() {
    if (!this.sm) {
      const t = document.createElement("canvas");
      t.width = t.height = 64;
      const s = t.getContext("2d"),
        o = s.createImageData(64, 64),
        a = (J.w + 0.34) / 2,
        i = (J.d + 0.34) / 2;
      for (let r = 0; r < 64; r++)
        for (let c = 0; c < 64; c++) {
          const h = Math.abs(((c + 0.5) / 64) * 2 - 1) * a,
            u = Math.abs(((r + 0.5) / 64) * 2 - 1) * i,
            d = Math.max(0, h - J.w / 2),
            f = Math.max(0, u - J.d / 2),
            p = Math.hypot(d, f),
            v = Math.round(255 * (1 - 0.62 * Math.exp((-p * p) / 0.006) * (h < J.w / 2 && u < J.d / 2, 1))),
            m = (r * 64 + c) * 4;
          ((o.data[m] = o.data[m + 1] = o.data[m + 2] = v), (o.data[m + 3] = 255));
        }
      s.putImageData(o, 0, 0);
      const n = new Vt(t);
      ((n.colorSpace = p0),
        (this.sm = new as({
          map: n,
          blending: ns,
          premultipliedAlpha: !0,
          transparent: !0,
          depthWrite: !1,
          polygonOffset: !0,
          polygonOffsetFactor: -2,
          polygonOffsetUnits: -2,
        })));
    }
    return this.sm;
  }
  light(e) {
    const t = this.L.chunks.ambientAt(e.x, e.z);
    for (const s of e.mats) s.uniforms.uAmb.value.set(t[0] + Je[0] * t[3] * 0.6, t[1] + Je[1] * t[3] * 0.6, t[2] + Je[2] * t[3] * 0.6);
  }
  remove(e, t) {
    this.L.scene.remove(e.g);
    for (const o of e.mats) o.dispose();
    e.g.traverse((o) => {
      const a = o;
      a.isMesh && a.geometry !== this.sg && a.geometry.dispose();
    });
    const s = this.L.host.rig.extra.indexOf(e.box);
    (s >= 0 && this.L.host.rig.extra.splice(s, 1),
      this.list.splice(this.list.indexOf(e), 1),
      this.log.push({ t: this.L.t, what: `crate ${e.id} gone (${t})` }));
  }
  update(e) {
    for (const a of this.list) a.mu.value = this.L.mainsAt(a.x, a.z);
    const t = this.L,
      s = t.host,
      o = s.out;
    if (s.interact !== this.lastInteract) {
      this.lastInteract = s.interact;
      const a = Math.hypot(s.fwd.x, s.fwd.z) || 1;
      let i = null,
        n = 9;
      for (const r of this.list) {
        if (r.open > 0 || r.opening) continue;
        const c = r.x - o.px,
          h = r.z - o.pz,
          u = Math.hypot(c, h);
        u > 1.75 || ((c * s.fwd.x + h * s.fwd.z) / (u * a + 1e-6) < 0.55 && u > 0.9) || (u < n && ((n = u), (i = r)));
      }
      i &&
        ((i.opening = !0),
        this.opened++,
        this.log.push({ t: t.t, what: `crate ${i.id} opened: ${i.kind}` }),
        s.audio.live && (s.audio.shot("l1_crate_open", i.x, 0.45, i.z, 1.6, oe(0.95, 1.05), 0.6, 12e3), s.audio.handle(0.8)),
        (s.rig.kickV -= 0.15));
    }
    for (const a of [...this.list]) {
      if (a.opening && a.open < 1) {
        a.open = Math.min(1, a.open + e / 0.9);
        const c = a.open,
          h = c * c * (3 - 2 * c),
          u = Math.sin(Math.min(1, c * 1.6) * Math.PI) * 0.05;
        (a.lid.position.set(0.34 * h, J.h + u + 0.004 * h, 0.05 * h), a.lid.rotation.set(0, 0.24 * h, -0.03 * Math.sin(c * Math.PI)));
      }
      const i = (a.x - o.px) ** 2 + (a.z - o.pz) ** 2,
        n = i < 2025 && this.onScreen(a.x, a.z);
      (n ? ((a.seen += e), (a.unseen = 0), a.seen > 0.4 && (a.seenEver = !0)) : (a.unseen += e),
        Math.floor(t.t * 2) !== Math.floor((t.t - e) * 2) && this.light(a));
      const r = (a.seenEver ? a.life : oe(150, 300)) * (a.open ? 2 : 1);
      !n && a.unseen > r && i > 25 ? this.remove(a, a.seenEver ? "unwatched" : "never seen") : i > 8100 && this.remove(a, "far");
    }
  }
  dispose() {
    for (const e of [...this.list]) this.remove(e, "end");
    (this.sg && this.sg.dispose(), this.sm && (this.sm.map?.dispose(), this.sm.dispose()));
  }
}
const Jt = "#b7d21c",
  $s = "#141414";
function Be(l, e, t, s, o, a = !0) {
  (l.save(),
    l.translate(e, t),
    (l.strokeStyle = o),
    (l.fillStyle = o),
    (l.lineWidth = s * 0.08),
    (l.lineJoin = "round"),
    l.beginPath(),
    l.arc(0, 0, s, 0, Math.PI * 2),
    l.stroke());
  for (const i of [-1, 1]) {
    (l.beginPath(), l.moveTo(i * s * 0.08, -s * 0.08), l.quadraticCurveTo(i * s * 0.32, -s * 0.2, i * s * 0.7, -s * 0.62));
    const n = 5;
    for (let r = 0; r < n; r++) {
      const c = r / n,
        h = (r + 1) / n,
        u = i * s * (0.7 - 0.5 * h),
        d = -s * (0.62 - 0.6 * h);
      (l.lineTo(i * s * (0.7 - 0.5 * c - 0.02), -s * (0.62 - 0.6 * c) + s * 0.17), l.lineTo(u, d + s * 0.04));
    }
    (l.quadraticCurveTo(i * s * 0.16, s * 0.05, i * s * 0.08, s * 0.12), l.closePath(), l.fill());
  }
  (l.beginPath(),
    l.ellipse(0, s * 0.08, s * 0.12, s * 0.25, 0, 0, Math.PI * 2),
    l.fill(),
    l.beginPath(),
    l.arc(0, -s * 0.22, s * 0.1, 0, Math.PI * 2),
    l.fill(),
    l.beginPath(),
    l.moveTo(s * 0.07, -s * 0.26),
    l.quadraticCurveTo(s * 0.23, -s * 0.27, s * 0.2, -s * 0.15),
    l.lineTo(s * 0.08, -s * 0.18),
    l.closePath(),
    l.fill(),
    l.beginPath(),
    l.moveTo(-s * 0.1, s * 0.3),
    l.lineTo(-s * 0.2, s * 0.6),
    l.lineTo(-s * 0.07, s * 0.52),
    l.lineTo(0, s * 0.64),
    l.lineTo(s * 0.07, s * 0.52),
    l.lineTo(s * 0.2, s * 0.6),
    l.lineTo(s * 0.1, s * 0.3),
    l.closePath(),
    l.fill(),
    (l.lineWidth = s * 0.035));
  for (const i of [-1, 1]) (l.beginPath(), l.moveTo(i * s * 0.06, s * 0.3), l.lineTo(i * s * 0.15, s * 0.42), l.stroke());
  (a &&
    ((l.font = `900 ${Math.round(s * 0.32)}px "Arial Black", Impact, "DejaVu Sans", sans-serif`),
    (l.textAlign = "center"),
    (l.textBaseline = "middle"),
    l.fillText("M.E.G.", 0, s * 1.42)),
    l.restore());
}
const X0 = (l, e, t, s, o, a) => {
    for (let i = 0; i < s; i++) {
      const n = a() * e,
        r = a() * t,
        c = 2 + a() * 26,
        h = l.createRadialGradient(n, r, 0, n, r, c);
      (h.addColorStop(0, `rgba(40,32,20,${o * (0.3 + a() * 0.7)})`),
        h.addColorStop(1, "rgba(40,32,20,0)"),
        (l.fillStyle = h),
        l.fillRect(n - c, r - c, c * 2, c * 2));
    }
  },
  Zs = [
    "if you're reading this you came through the floor.",
    "everyone does. breathe. this is level 1, and it is",
    "safer than where you were.",
    "",
    "- the bottles are almond water. drink it, it is safe.",
    "- never drink from the puddles.",
    "- crates turn up and then they are gone. take what",
    "  you need and leave the rest for the next one.",
    "- when the lights start buzzing and go out, get under",
    "  a green EXIT sign and wait for them to come back.",
    "  do not wander around in the dark.",
    "- the corridors behind these doors are quieter.",
    "  follow our arrows to base alpha. tell them D. sent you.",
    "",
    "there are more of us down here than you'd think.",
    "",
    "            M.E.G.  outpost 4",
  ];
function Ys() {
  const t = document.createElement("canvas");
  ((t.width = 768), (t.height = 1e3));
  const s = t.getContext("2d"),
    o = Dt(4417);
  ((s.fillStyle = "#e8e2cf"), s.fillRect(0, 0, 768, 1e3), X0(s, 768, 1e3, 90, 0.05, o), (s.strokeStyle = "rgba(80,110,170,0.35)"), (s.lineWidth = 2));
  for (let r = 120; r < 970; r += 46) (s.beginPath(), s.moveTo(0, r), s.lineTo(768, r), s.stroke());
  ((s.strokeStyle = "rgba(190,70,70,0.35)"), s.beginPath(), s.moveTo(84, 0), s.lineTo(84, 1e3), s.stroke(), (s.fillStyle = "#d8d0b8"));
  for (let r = 0; r < 768; r += 9) s.fillRect(r, 0, 9, 6 + o() * 10);
  const a = s.createLinearGradient(0, 1e3 / 2 - 8, 0, 1e3 / 2 + 8);
  (a.addColorStop(0, "rgba(0,0,0,0)"),
    a.addColorStop(0.5, "rgba(60,50,30,0.18)"),
    a.addColorStop(1, "rgba(0,0,0,0)"),
    (s.fillStyle = a),
    s.fillRect(0, 1e3 / 2 - 8, 768, 16),
    (s.strokeStyle = "rgba(120,100,60,0.22)"),
    (s.lineWidth = 7),
    s.beginPath(),
    s.arc(618, 830, 70, 0, Math.PI * 2),
    s.stroke(),
    (s.fillStyle = "#1b2236"),
    (s.textBaseline = "alphabetic"));
  const i = '"Segoe Print", "Bradley Hand", "Marker Felt", "Comic Sans MS", "Chalkboard SE", cursive';
  (Zs.forEach((r, c) => {
    let h = 100 + (o() - 0.5) * 6;
    const u = 112 + c * 46 + (o() - 0.5) * 3;
    for (const d of r) {
      (s.save(), (s.font = `${27 + Math.round(o() * 2)}px ${i}`), s.translate(h, u + (o() - 0.5) * 2.4), s.rotate((o() - 0.5) * 0.07), s.fillText(d, 0, 0));
      const f = s.measureText(d).width;
      (s.restore(), (h += f * (0.97 + o() * 0.06)));
    }
  }),
    Be(s, 648, 908, 34, "#1b2236", !1));
  const n = new Vt(t);
  return ((n.colorSpace = ee), (n.anisotropy = 8), n);
}
function Qs() {
  const t = document.createElement("canvas");
  ((t.width = 1024), (t.height = 720));
  const s = t.getContext("2d"),
    o = Dt(1907);
  ((s.fillStyle = Jt), s.fillRect(0, 0, 1024, 720), (s.strokeStyle = "rgba(0,0,0,0.05)"), (s.lineWidth = 1));
  for (let i = 0; i < 1024; i += 6) (s.beginPath(), s.moveTo(i, 0), s.lineTo(i, 720), s.stroke());
  for (let i = 0; i < 720; i += 6) (s.beginPath(), s.moveTo(0, i), s.lineTo(1024, i), s.stroke());
  ((s.strokeStyle = "rgba(40,50,0,0.35)"), (s.lineWidth = 10), s.strokeRect(14, 14, 996, 692));
  for (const [i, n] of [
    [30, 30],
    [994, 30],
    [30, 690],
    [994, 690],
    [1024 / 2, 30],
    [1024 / 2, 690],
  ])
    ((s.fillStyle = "#9a9a92"), s.beginPath(), s.arc(i, n, 9, 0, 7), s.fill(), (s.fillStyle = "#2a2a24"), s.beginPath(), s.arc(i, n, 4, 0, 7), s.fill());
  (Be(s, 1024 / 2, 720 / 2 - 40, 190, $s), X0(s, 1024, 720, 260, 0.12, o));
  const a = new Vt(t);
  return ((a.colorSpace = ee), (a.anisotropy = 8), a);
}
function P0(l) {
  const t = l === "wall" ? 512 : 256,
    s = document.createElement("canvas");
  ((s.width = 512), (s.height = t));
  const o = s.getContext("2d"),
    a = Dt(l === "wall" ? 77 : 78);
  (o.clearRect(0, 0, 512, t), (o.filter = "blur(1.6px)"));
  const i = (h) => {
    (o.save(), h(), o.restore());
  };
  (l === "wall"
    ? (i(() => Be(o, 170, 170, 120, Jt)),
      i(() => {
        ((o.fillStyle = Jt), (o.font = '900 74px "Arial Black", Impact, sans-serif'), (o.textAlign = "center"), o.fillText("ALPHA", 256, 420));
      }),
      i(() => {
        ((o.strokeStyle = Jt),
          (o.lineWidth = 26),
          (o.lineCap = "round"),
          o.beginPath(),
          o.moveTo(330, 260),
          o.lineTo(480, 260),
          o.stroke(),
          o.beginPath(),
          o.moveTo(430, 205),
          o.lineTo(488, 260),
          o.lineTo(430, 315),
          o.stroke());
      }))
    : (i(() => {
        ((o.strokeStyle = Jt),
          (o.lineWidth = 24),
          (o.lineCap = "round"),
          o.beginPath(),
          o.moveTo(300, 120),
          o.lineTo(30, 120),
          o.stroke(),
          o.beginPath(),
          o.moveTo(92, 62),
          o.lineTo(26, 120),
          o.lineTo(92, 178),
          o.stroke());
      }),
      i(() => {
        ((o.fillStyle = Jt), (o.font = '900 54px "Arial Black", Impact, sans-serif'), o.fillText("ALPHA", 318, 140));
      }),
      i(() => Be(o, 470, 196, 30, Jt, !1))),
    (o.filter = "none"));
  const n = o.getImageData(0, 0, 512, t),
    r = n.data;
  for (let h = 0; h < 40; h++) {
    const u = Math.floor(a() * 512);
    let d = -1;
    for (let p = t - 1; p >= 0; p--)
      if (r[(p * 512 + u) * 4 + 3] > 200) {
        d = p;
        break;
      }
    if (d < 0) continue;
    const f = 8 + a() * 60;
    for (let p = d; p < Math.min(t, d + f); p++) {
      const v = 1 - (p - d) / f;
      for (let m = -1; m <= 1; m++) {
        const g = (p * 512 + u + m) * 4;
        ((r[g] = 183), (r[g + 1] = 210), (r[g + 2] = 28), (r[g + 3] = Math.max(r[g + 3], 230 * v)));
      }
    }
  }
  for (let h = 0; h < r.length; h += 4) r[h + 3] > 0 && a() < 0.18 && (r[h + 3] *= 0.35 + a() * 0.4);
  o.putImageData(n, 0, 0);
  const c = new Vt(s);
  return ((c.colorSpace = ee), (c.anisotropy = 8), c);
}
class Js {
  constructor(e) {
    ((this.L = e), (this.lastInteract = e.host.interact), this.build());
  }
  L;
  group = new Et();
  spot = { x: 0, z: 0 };
  reading = !1;
  readT = 0;
  reads = 0;
  mats = [];
  tex = [];
  noteMesh;
  held;
  notePos = new Y();
  lastInteract;
  lift = 0;
  boxes = [];
  mu = { value: 1 };
  mat(e, t, s) {
    const o = this.L.mats.propX(e, t).clone();
    return (
      (o.uniforms.uL = this.L.shared.uL),
      (o.uniforms.uLC = this.L.shared.uLC),
      (o.uniforms.uFog = this.L.shared.uFog),
      (o.uniforms.uHaze = this.L.shared.uHaze),
      (o.uniforms.uMainsG = this.mu),
      o.uniforms.uAmb.value.set(s[0], s[1], s[2]),
      t?.decal && ((o.transparent = !0), (o.depthWrite = !1), (o.polygonOffset = !0), (o.polygonOffsetFactor = -2), (o.polygonOffsetUnits = -4)),
      this.mats.push(o),
      o
    );
  }
  build() {
    const e = this.L,
      t = e.world,
      s = W * w,
      o = 10 * w,
      a = s - Tt / 2 - 0.95,
      i = o + 3.5;
    ((this.spot = { x: a, z: i }), tt(t.kind(Math.floor(a / w), Math.floor(i / w))) || console.warn("[level1] the M.E.G. tarp is not on hall floor"));
    const n = e.chunks.ambientAt(a, i),
      r = [n[0] + 4e-4, n[1] + 4e-4, n[2] + 4e-4],
      c = Qs(),
      h = Ys(),
      u = P0("wall"),
      d = P0("arrow");
    this.tex.push(c, h, u, d);
    const f = new zt(1.05, 1.5, 21, 30);
    f.rotateX(-Math.PI / 2);
    const p = f.attributes.position,
      v = Dt(31),
      m = [v() * 6, v() * 6, v() * 6];
    for (let L = 0; L < p.count; L++) {
      const C = p.getX(L),
        D = p.getZ(L);
      let V =
        0.003 +
        0.006 * Math.max(0, Math.sin(C * 9 + m[0]) * Math.sin(D * 6 + m[1])) +
        0.004 * (0.5 + 0.5 * Math.sin((C + D) * 13 + m[2])) +
        0.004 * Math.max(0, Math.sin(D * 22 + C * 4));
      const H = C - 0.38,
        B = -D - 0.58;
      if (H + B > 0) {
        const K = (H + B) / Math.SQRT2;
        V += Math.min(0.05, K * 0.6);
      }
      p.setY(L, V);
    }
    f.computeVertexNormals();
    const g = new $(f, this.mat("cloth", { weave: !0, map: c }, r));
    this.group.add(g);
    const M = m0(),
      y = this.mat("plastic_clear", {}, r),
      R = this.mat("blue_plastic", {}, r),
      q = this.mat("paper", { map: M }, r),
      G = this.mat("tin", {}, r),
      S = this.mat("cloth", { weave: !0 }, [r[0] * 0.7, r[1] * 0.65, r[2] * 0.6]),
      U = this.mat("black_plastic", {}, r),
      I = this.mat("beige", {}, r),
      O = this.mat("vinyl", {}, [r[0] * 0.5, r[1] * 1.4, r[2] * 0.7]),
      A = this.mat("paint_white", {}, r),
      E = (L, C, D, V, H, B = 0, K = 0) => {
        const at = new $(L, C);
        return (at.position.set(D, V, H), at.rotation.set(0, B, K), this.group.add(at), at);
      },
      z = () => {
        const L = new $(new kt(0.038, 0.04, 0.2, 16), y);
        L.position.y = 0.1;
        const C = new $(new kt(0.016, 0.038, 0.04, 16), y);
        C.position.y = 0.22;
        const D = new $(new kt(0.017, 0.017, 0.018, 12), R);
        D.position.y = 0.249;
        const V = new $(Rt(new kt(0.0405, 0.0405, 0.085, 16, 1, !0), Ft.almond), q);
        return ((V.position.y = 0.11), [L, C, D, V]);
      },
      P = (L, C, D = !1, V = 0) => {
        const H = new Et();
        for (const B of z()) H.add(B);
        return (D ? ((H.rotation.z = Math.PI / 2), H.position.set(L, 0.044, C)) : H.position.set(L, 0.006, C), (H.rotation.y = V), this.group.add(H), H);
      };
    (P(0.25, -0.5),
      P(0.33, -0.42),
      P(0.18, -0.38),
      P(0.28, -0.3),
      P(-0.05, 0.05, !0, 0.7),
      E(new kt(0.042, 0.042, 0.11, 16), G, -0.3, 0.06, -0.48),
      E(new kt(0.042, 0.042, 0.11, 16), G, -0.2, 0.06, -0.52, 0, 0));
    for (let L = 0; L < 3; L++) {
      const C = new st(0.42 - L * 0.01, 0.028, 0.36 - L * 0.012, 6, 1, 6),
        D = C.attributes.position;
      for (let V = 0; V < D.count; V++) {
        const H = Math.abs(D.getX(V)) / 0.21,
          B = Math.abs(D.getZ(V)) / 0.18;
        D.setY(V, D.getY(V) * (1 - 0.45 * Math.max(H, B) ** 6));
      }
      (C.computeVertexNormals(), E(C, S, -0.22 + L * 0.006, 0.018 + L * 0.028, 0.42 - L * 0.004, 0.12 + L * 0.03));
    }
    (E(new kt(0.022, 0.022, 0.19, 12), U, 0.05, 0.026, -0.12, 1.1, Math.PI / 2),
      E(new st(0.22, 0.085, 0.15), I, 0.3, 0.05, 0.25, -0.3),
      E(new st(0.08, 0.003, 0.08), O, 0.3, 0.0935, 0.25, -0.3),
      E(new st(0.056, 0.004, 0.018), A, 0.3, 0.0952, 0.25, -0.3),
      E(new st(0.018, 0.004, 0.056), A, 0.3, 0.0952, 0.25, -0.3));
    const T = new zt(0.216, 0.279, 4, 4);
    T.rotateX(-Math.PI / 2);
    const F = T.attributes.position;
    for (let L = 0; L < F.count; L++) F.setY(L, 0.012 + 0.008 * Math.abs(F.getX(L) / 0.108) ** 2);
    (T.computeVertexNormals(),
      (this.noteMesh = E(T, this.mat("paper", { map: h }, [r[0] * 1.1, r[1] * 1.1, r[2] * 1.1]), 0.02, 0, -0.08, 0.35)),
      P(0.1, 0),
      this.notePos.set(a + 0.02, 0.02, i - 0.08));
    const N = e.furniture,
      b = (L, C, D, V) => {
        const H = { x0: a + L - D / 2, x1: a + L + D / 2, z0: i + C - V / 2, z1: i + C + V / 2 };
        (this.boxes.push(H), e.host.rig.extra.push(H));
      };
    if (N && N.has("mcrate")) {
      const L = e.mats.roomCopy(e.mats.propT("mcrate", N.models.get("mcrate").maps), [r[0], r[1], r[2]], this.mu);
      this.mats.push(L);
      const C = N.make("mcrate", L);
      (C.position.set(0.62, 0, 2.15), (C.rotation.y = -Math.PI / 2));
      const D = C.getObjectByName("mcrate.lid");
      (D && (D.rotation.x = -1.95),
        C.traverse((H) => {
          H.userData.shared = !0;
        }));
      for (const [H, B] of [
        [-0.24, 0],
        [-0.15, 0.4],
        [0.2, 0],
      ]) {
        const K = new $(new kt(0.042, 0.042, 0.11, 16), G);
        (K.position.set(H, 0.09, 0.02), (K.rotation.y = B), C.add(K));
      }
      const V = new Et();
      for (const H of z()) V.add(H);
      ((V.rotation.z = Math.PI / 2), V.position.set(0.05, 0.075, -0.06), C.add(V), this.group.add(C), b(0.62, 2.15, 0.56, 0.86));
    }
    if (N && N.has("tote")) {
      const L = e.mats.roomCopy(e.mats.propT("tote", N.models.get("tote").maps), [r[0], r[1], r[2]], this.mu);
      this.mats.push(L);
      const C = N.make("tote", L);
      (C.position.set(0.56, 0, -1.42),
        (C.rotation.y = -Math.PI / 2 + 0.06),
        C.traverse((D) => {
          D.userData.shared = !0;
        }),
        this.group.add(C),
        b(0.56, -1.42, 0.68, 0.94));
    }
    (this.group.position.set(a, 0, i), (this.group.rotation.y = 0), e.scene.add(this.group));
    const x = new zt(0.216, 0.279, 6, 6),
      k = x.attributes.position;
    for (let L = 0; L < k.count; L++) k.setZ(L, -0.012 * (k.getX(L) / 0.108) ** 2 + 0.006 * Math.sin(k.getY(L) * 9));
    (x.computeVertexNormals(),
      (this.held = new $(x, this.mat("paper", { map: h }, r))),
      (this.held.visible = !1),
      (this.held.frustumCulled = !1),
      (this.held.renderOrder = 10),
      e.scene.add(this.held));
    const _ = new $(new zt(1.5, 1.5), this.mat("paint_white", { map: u, decal: !0 }, [n[0] * 0.9, n[1] * 0.9, n[2] * 0.9]));
    (_.position.set(s - Tt / 2 - 0.004, 1.95, i + 0.2), (_.rotation.y = -Math.PI / 2), e.scene.add(_), (this.group.userData.wall = _));
    for (const L of [W + 1, W + 2]) {
      if (t.kind(L, 10) !== 3 || t.edge(L, 11, 0) !== nt) continue;
      const D = (L + 0.5) * w,
        V = 11 * w - Tt / 2 - 0.004,
        H = e.chunks.ambientAt(D, V - 0.6),
        B = new $(new zt(1.2, 0.6), this.mat("paint_white", { map: d, decal: !0 }, [H[0] + 5e-4, H[1] + 5e-4, H[2] + 5e-4]));
      (B.position.set(D, 1.55, V), (B.rotation.y = Math.PI), e.scene.add(B), (this.group.userData.arrows ||= []).push(B));
      break;
    }
  }
  update(e) {
    const t = this.L,
      s = t.host,
      o = s.out,
      a = s.rig;
    this.mu.value = t.mainsAt(this.spot.x, this.spot.z);
    const i = this.notePos.x - o.px,
      n = this.notePos.z - o.pz,
      r = Math.hypot(i, n),
      c = Math.hypot(s.fwd.x, s.fwd.z) || 1,
      h = (i * s.fwd.x + n * s.fwd.z) / (r * c + 1e-6);
    if (
      (s.interact !== this.lastInteract &&
        ((this.lastInteract = s.interact),
        this.reading
          ? this.putDown()
          : (r < 1 || (r < 1.8 && h > 0.45)) &&
            ((this.reading = !0),
            (this.readT = 0),
            this.reads++,
            (this.noteMesh.visible = !1),
            (this.held.visible = !0),
            (this.lift = 0),
            s.audio.live && (s.audio.shot("cloth" + Math.floor(Math.random() * 8), o.px, 1.2, o.pz, 1.2, 1.35, 0.05, 9e3), s.audio.handle(0.6)))),
      this.reading && ((this.readT += e), (r > 2.6 || this.readT > 60) && this.putDown()),
      !this.reading)
    ) {
      a.focusNear = 0;
      return;
    }
    this.lift = Math.min(1, this.lift + e / 0.45);
    const u = this.lift * this.lift * (3 - 2 * this.lift),
      d = s.camera,
      f = s.fwd,
      p = s.up,
      v = new Y().crossVectors(f, p).normalize(),
      m = t.t,
      g = 0.36,
      M = Math.sin(m * 1.3) * 0.004 + a.wy * 0.0015,
      y = Math.sin(m * 1.7 + 1) * 0.003 - (1 - u) * 0.35;
    (this.held.position
      .copy(d.position)
      .addScaledVector(f, g)
      .addScaledVector(v, M)
      .addScaledVector(p, y - 0.01),
      this.held.quaternion.copy(d.quaternion),
      this.held.rotateZ(Math.sin(m * 0.9) * 0.02 + 0.03),
      this.held.rotateX(-0.06 + (1 - u) * 0.9));
    const R = t.chunks.ambientAt(o.px, o.pz);
    (this.held.material.uniforms.uAmb.value.set(R[0] * 1.3 + 6e-4, R[1] * 1.3 + 6e-4, R[2] * 1.25 + 6e-4), (a.focusNear = u > 0.6 ? g : 0));
  }
  putDown() {
    ((this.reading = !1), (this.noteMesh.visible = !0), (this.held.visible = !1), (this.L.host.rig.focusNear = 0));
    const e = this.L.host;
    e.audio.live && e.audio.shot("cloth" + Math.floor(Math.random() * 8), e.out.px, 1, e.out.pz, 0.9, 1.3, 0.05, 9e3);
  }
  dispose() {
    const e = this.L;
    (e.scene.remove(this.group, this.held), this.group.userData.wall && e.scene.remove(this.group.userData.wall));
    for (const t of this.group.userData.arrows || []) e.scene.remove(t);
    (this.group.traverse((t) => {
      const s = t;
      s.isMesh && !s.userData.shared && s.geometry.dispose();
    }),
      this.held.geometry.dispose());
    for (const t of this.mats) t.dispose();
    for (const t of this.tex) t.dispose();
    for (const t of this.boxes) {
      const s = e.host.rig.extra.indexOf(t);
      s >= 0 && e.host.rig.extra.splice(s, 1);
    }
    this.boxes = [];
  }
}
const K0 = {
    desk: [2, 0.917, 0.788],
    laptop: [0.327, 0.243, 0.272],
    chair: [1.009, 1.19, 1.169],
    shelf: [0.593, 0.502, 2.142],
    cart: [1.273, 0.754, 0.967],
    tote: [0.895, 0.626, 0.43],
    box: [0.387, 0.516, 0.341],
    milk: [0.299, 0.413, 0.264],
    scope: [0.215, 0.497, 0.463],
    mcrate: [0.816, 0.539, 0.27],
    walkman: [0.099, 0.04, 0.131],
    cam: [0.17, 0.554, 0.226],
    hose: [0.468, 0.25, 0.558],
    sconce: [0.21, 0.206, 0.383],
    gnome: [0.258, 0.21, 0.6],
    rocker: [0.71, 0.834, 0.995],
    spray: [0.066, 0.064, 0.165],
    cam2: [0.142, 0.394, 0.209],
    bag: [2.172, 0.892, 0.121],
    pad: [1.96, 0.76, 0.05],
    pillow: [0.513, 0.727, 0.187],
  },
  Ce = 0.787,
  to = [0.134, 0.64, 1.147, 1.653],
  $0 = [0.198, 0.9],
  eo = [2, 1.4, 1, 0.6, 0.4, 0.2, 0.1],
  t0 = 0.5,
  so = 0.103,
  e0 = 1.271,
  s0 = 0.097;
class v0 {
  models = new Map();
  textures = [];
  static async load(e, t) {
    const s = await new rs().loadAsync(e),
      o = new v0(),
      a = new Set();
    (s.scene.updateMatrixWorld(!0),
      s.scene.traverse((i) => {
        const n = i;
        if (!n.isMesh) return;
        const r = n.userData.name || (n.parent && n.parent.userData.name) || n.name,
          c = r.split(".")[0],
          h = new Y().setFromMatrixPosition(n.matrixWorld),
          u = n.geometry;
        (u.computeBoundingBox(), u.computeBoundingSphere());
        let d = o.models.get(c);
        (d || ((d = { name: c, parts: [], maps: null, min: new Y(1e9, 1e9, 1e9), max: new Y(-1e9, -1e9, -1e9) }), o.models.set(c, d)),
          d.parts.push({ name: r, geo: u, pivot: h }),
          d.min.min(u.boundingBox.min.clone().add(h)),
          d.max.max(u.boundingBox.max.clone().add(h)));
        const f = n.material;
        if ((a.add(f), !d.maps && f.map && f.normalMap)) {
          const p = f.roughnessMap || f.metalnessMap || f.aoMap;
          for (const v of [f.map, p, f.normalMap]) ((v.anisotropy = t), o.textures.includes(v) || o.textures.push(v));
          d.maps = { a: f.map, r: p, n: f.normalMap };
        }
      }));
    for (const i of a) i.dispose();
    for (const [i, n] of Object.entries(K0)) {
      const r = o.models.get(i);
      if (!r) continue;
      const c = r.max.x - r.min.x,
        h = r.max.z - r.min.z;
      (Math.abs(c - n[0]) > 0.03 || Math.abs(h - n[1]) > 0.06) &&
        console.warn("[level1] the", i, "model is", c.toFixed(3), "x", h.toFixed(3), "m, the plan thinks", n[0], "x", n[1]);
    }
    return o;
  }
  has(e) {
    const t = this.models.get(e);
    return !!t && !!t.maps;
  }
  make(e, t, s = {}) {
    const o = this.models.get(e),
      a = new Et();
    a.name = e;
    for (const i of o.parts) {
      const n = new $(i.geo, s[i.name] || t);
      (n.position.copy(i.pivot), (n.name = i.name), (n.matrixAutoUpdate = !0), a.add(n));
    }
    return a;
  }
  piece(e, t) {
    for (const s of this.models.values())
      for (const o of s.parts)
        if (o.name === e) {
          const a = new $(o.geo, t);
          return ((a.name = e), a);
        }
    throw new Error("[level1] no model part " + e);
  }
  async warm(e, t) {
    for (const s of this.textures) {
      if (t()) return;
      (e.initTexture(s), await new Promise((o) => setTimeout(o, 0)));
    }
  }
  upload(e, t, s) {
    const o = new V0(),
      a = new H0(4, 4, { type: Oe }),
      i = e.getRenderTarget();
    for (const n of this.models.values()) {
      if (!n.maps) continue;
      const r = s(n.name);
      for (const c of n.parts) {
        const h = new $(c.geo, r);
        ((h.frustumCulled = !1), o.add(h));
      }
    }
    (e.setRenderTarget(a), e.render(o, t), e.setRenderTarget(i), a.dispose(), o.clear());
  }
  dispose() {
    for (const e of this.models.values()) for (const t of e.parts) t.geo.dispose();
    for (const e of this.textures) e.dispose();
    (this.models.clear(), (this.textures = []));
  }
}
class S0 {
  parts = [];
  boxes = [];
  pics = [];
  screens = [];
  models = [];
  model(e, t, s, o, a, i = {}) {
    this.models.push({ m: e, x: t, y: s, z: o, ry: a, ...i });
  }
  piece(e, t, s, o, a) {
    this.models.push({ m: e, x: t, y: s, z: o, ry: a, piece: !0 });
  }
  put(e, t, s, o, a, i, n = 0, r = 0, c = 0) {
    const h = e.index ? e.toNonIndexed() : e;
    for (const d of Object.keys(h.attributes)) d !== "position" && d !== "normal" && h.deleteAttribute(d);
    (r && h.rotateX(r), c && h.rotateZ(c), n && h.rotateY(n), h.translate(o, a, i));
    const u = new Float32Array(h.attributes.position.count * 3);
    for (let d = 0; d < u.length; d += 3) u.set(t, d);
    (h.setAttribute("tint", new et(u, 3)), this.parts.push({ g: h, m: s }));
  }
  box(e, t, s, o, a, i, n, r = "paint", c = 0, h = 0, u = 0) {
    this.put(new st(e, t, s), n, r, o, a, i, c, h, u);
  }
  cyl(e, t, s, o, a, i, n, r = "metal", c = 10, h = 0, u = 0, d = 0) {
    this.put(new kt(e, t, s, c, 1), n, r, o, a, i, d, h, u);
  }
  ball(e, t, s, o, a, i = "fabric", n = 1) {
    const r = new Xe(e, 12, 8);
    (r.scale(1, n, 1), this.put(r, a, i, t, s, o));
  }
  solid(e, t, s, o, a = 0) {
    const i = Math.abs(Math.cos(a)),
      n = Math.abs(Math.sin(a)),
      r = (s * i + o * n) / 2,
      c = (s * n + o * i) / 2;
    this.boxes.push({ x0: e - r, x1: e + r, z0: t - c, z1: t + c });
  }
}
const Ee = [0.42, 0.45, 0.4],
  ct = [0.7, 0.7, 0.71],
  De = [0.62, 0.58, 0.48],
  Zt = [0.05, 0.05, 0.05],
  o0 = [0.42, 0.28, 0.17],
  fe = [0.52, 0.4, 0.26];
function oo(l, e, t, s, o) {
  const a = Math.cos(s),
    i = Math.sin(s),
    n = (f, p) => [e + f * a + p * i, t - f * i + p * a],
    r = (f, p, v, m, g, M, y, R = "paint") => {
      const [q, G] = n(f, p);
      l.box(m, g, M, q, v, G, y, R, s);
    };
  (r(0, 0, 0.725, 1.5, 0.035, 0.75, Ee), r(0, -0.34, 0.4, 1.4, 0.6, 0.02, Ee), r(-0.52, 0, 0.36, 0.42, 0.7, 0.7, Ee));
  for (let f = 0; f < 3; f++) (r(-0.52, 0.352, 0.58 - f * 0.21, 0.36, 0.006, 0.004, Zt), r(-0.52, 0.355, 0.62 - f * 0.21, 0.1, 0.02, 0.012, ct, "metal"));
  (r(0.7, 0, 0.36, 0.04, 0.7, 0.7, Ee),
    r(0.2, -0.1, 0.8, 0.44, 0.12, 0.38, De),
    r(0.2, -0.13, 1.03, 0.38, 0.34, 0.36, De),
    r(0.2, -0.2, 1.03, 0.3, 0.26, 0.28, [0.55, 0.51, 0.42]));
  const [c, h] = n(0.2, 0.054);
  (l.screens.push({ x: c, y: 1.035, z: h, ry: s }),
    r(0.15, 0.22, 0.75, 0.46, 0.025, 0.16, De),
    r(0.5, 0.2, 0.75, 0.06, 0.025, 0.1, De),
    r(-0.45, 0.15, 0.748 + 0.012, 0.22, 0.025, 0.3, [0.78, 0.76, 0.7], "paint2"));
  for (let f = 0; f < 3; f++) r(-0.2 + o() * 0.3, 0.05 + o() * 0.2, 0.744 + f * 0.001, 0.21, 0.002, 0.29, [0.8, 0.78, 0.72], "paint2");
  const [u, d] = n(0.9 + o() * 0.4, 0.6 + o() * 0.3);
  (l.box(0.21, 0.002, 0.29, u, 0.002, d, [0.76, 0.74, 0.68], "paint2", s + o() * 2), l.solid(e, t, 1.5, 0.75, s));
}
function io(l, e, t, s) {
  const o = Math.cos(s),
    a = Math.sin(s);
  (l.box(0.46, 0.08, 0.46, e, 0.47, t, [0.12, 0.13, 0.15], "fabric", s),
    l.box(0.42, 0.5, 0.06, e - a * 0.24, 0.8, t - o * 0.24, [0.12, 0.13, 0.15], "fabric", s, -0.12),
    l.cyl(0.025, 0.025, 0.36, e, 0.27, t, Zt));
  for (let i = 0; i < 5; i++) {
    const n = (i / 5) * Math.PI * 2 + s;
    (l.box(0.3, 0.025, 0.04, e + Math.cos(n) * 0.15, 0.07, t - Math.sin(n) * 0.15, Zt, "metal", n),
      l.ball(0.025, e + Math.cos(n) * 0.29, 0.03, t - Math.sin(n) * 0.29, Zt, "metal"));
  }
}
function _0(l, e, t, s) {
  const o = Math.cos(s),
    a = Math.sin(s);
  l.box(0.46, 1.32, 0.62, e, 0.66, t, [0.46, 0.47, 0.45], "paint", s);
  for (let i = 0; i < 4; i++) {
    const n = 0.18 + i * 0.32;
    (l.box(0.4, 0.006, 0.004, e + a * 0.312, n + 0.14, t + o * 0.312, Zt, "paint", s), l.box(0.12, 0.02, 0.02, e + a * 0.32, n, t + o * 0.32, ct, "metal", s));
  }
  l.solid(e, t, 0.5, 0.66, s);
}
function ao(l, e, t, s) {
  const o = Math.cos(s),
    a = Math.sin(s),
    i = (v, m) => [e + v * o + m * a, t - v * a + m * o];
  for (const [v, m] of [
    [-0.95, -0.42],
    [-0.95, 0.42],
    [0.95, -0.42],
    [0.95, 0.42],
  ]) {
    const [g, M] = i(v, m);
    (l.cyl(0.018, 0.018, 0.5, g, 0.3, M, ct), l.ball(0.04, g, 0.04, M, Zt, "metal", 0.8));
  }
  const [n, r] = i(0, 0);
  (l.box(2, 0.05, 0.9, n, 0.55, r, ct, "metal", s), l.box(1.92, 0.14, 0.86, n, 0.64, r, [0.48, 0.56, 0.5], "fabric", s));
  const [c, h] = i(0.1, 0);
  l.box(1.6, 0.02, 0.9, c, 0.72, h, [0.82, 0.82, 0.78], "fabric", s);
  const [u, d] = i(-0.75, 0);
  l.box(0.36, 0.1, 0.6, u, 0.76, d, [0.86, 0.86, 0.83], "fabric", s);
  for (const v of [-1, 1]) {
    for (const M of [-0.42, 0.42]) {
      const [y, R] = i(v, M);
      l.cyl(0.015, 0.015, v < 0 ? 0.55 : 0.4, y, v < 0 ? 0.82 : 0.75, R, ct);
    }
    const [m, g] = i(v, 0);
    (l.cyl(0.015, 0.015, 0.84, m, v < 0 ? 1.09 : 0.94, g, ct, "metal", 8, Math.PI / 2, 0, s),
      l.box(0.02, v < 0 ? 0.42 : 0.28, 0.8, m, v < 0 ? 0.86 : 0.78, g, [0.75, 0.75, 0.72], "paint", s));
  }
  const [f, p] = i(-0.9, 0.62);
  (l.cyl(0.012, 0.012, 1.85, f, 0.95, p, ct),
    l.cyl(0.18, 0.22, 0.03, f, 0.03, p, ct, "metal", 5),
    l.cyl(0.008, 0.008, 0.4, f, 1.86, p, ct, "metal", 6, 0, Math.PI / 2, s),
    l.box(0.1, 0.16, 0.02, f + 0.12 * o, 1.72, p - 0.12 * a, [0.75, 0.78, 0.76], "paint2", s),
    l.solid(e, t, 2.05, 0.95, s));
}
function no(l, e, t, s, o) {
  const a = Math.cos(s),
    i = Math.sin(s),
    n = (d, f) => [e + d * a + f * i, t - d * i + f * a];
  for (const [d, f] of [
    [-0.42, -0.22],
    [-0.42, 0.22],
    [0.42, -0.22],
    [0.42, 0.22],
  ]) {
    const [p, v] = n(d, f);
    l.cyl(0.012, 0.012, 0.86, p, 0.43, v, ct);
  }
  const [r, c] = n(0, 0);
  (l.box(0.92, 0.02, 0.5, r, 0.86, c, ct, "metal", s), l.box(0.88, 0.015, 0.46, r, 0.25, c, ct, "metal", s));
  for (let d = 0; d < 3; d++) {
    const [f, p] = n(-0.3 + d * 0.15, -0.08 + o() * 0.1);
    l.cyl(0.035, 0.035, 0.08, f, 0.905, p, [0.88, 0.87, 0.82], "fabric", 12, Math.PI / 2, 0, s + o());
  }
  const [h, u] = n(0.25, 0.05);
  (l.box(0.22, 0.03, 0.12, h, 0.885, u, ct, "metal", s + 0.3), l.solid(e, t, 0.96, 0.54, s));
}
function i0(l, e, t, s, o, a = !1) {
  const i = Math.cos(s),
    n = Math.sin(s),
    r = (v, m) => [e + v * i + m * n, t - v * n + m * i];
  for (const [v, m] of [
    [-0.28, -0.2],
    [-0.28, 0.2],
    [0.28, -0.2],
    [0.28, 0.2],
  ]) {
    const [g, M] = r(v, m);
    l.cyl(0.013, 0.013, 0.78, g, 0.39, M, ct);
  }
  const [c, h] = r(0, 0);
  if ((l.box(0.62, 0.025, 0.46, c, 0.79, h, ct, "metal", s), l.box(0.58, 0.015, 0.42, c, 0.22, h, ct, "metal", s), a)) {
    l.solid(e, t, 0.66, 0.5, s);
    return;
  }
  const [u, d] = r(-0.12 + o() * 0.08, 0.02);
  l.box(0.24, 0.035, 0.12, u, 0.82, d, ct, "metal", s + 0.4 * o());
  const [f, p] = r(0.16, -0.05);
  (l.box(0.16, 0.07, 0.11, f, 0.84, p, [0.84, 0.83, 0.78], "paint", s - 0.2 + 0.4 * o()), l.solid(e, t, 0.66, 0.5, s));
}
function F0(l, e, t, s, o) {
  const a = Math.cos(s),
    i = Math.sin(s),
    n = (d, f) => [e + d * a + f * i, t - d * i + f * a];
  for (const [d, f] of [
    [-0.19, -0.19],
    [-0.19, 0.19],
    [0.19, -0.19],
    [0.19, 0.19],
  ]) {
    const [p, v] = n(d, f);
    l.box(0.03, 0.45, 0.03, p, 0.225, v, o, "paint", s);
  }
  const [r, c] = n(0, 0);
  l.box(0.42, 0.03, 0.42, r, 0.46, c, o, "paint", s);
  const [h, u] = n(0, -0.2);
  l.box(0.42, 0.4, 0.025, h, 0.7, u, o, "paint", s);
  for (const d of [-0.19, 0.19]) {
    const [f, p] = n(d, -0.2);
    l.box(0.03, 0.45, 0.03, f, 0.7, p, o, "paint", s);
  }
}
function ro(l, e, t, s, o) {
  const a = Math.cos(s),
    i = Math.sin(s),
    n = (r, c) => [e + r * a + c * i, t - r * i + c * a];
  for (const [r, c] of [
    [-0.45, -0.22],
    [-0.45, 0.22],
    [0.45, -0.22],
    [0.45, 0.22],
  ]) {
    const [h, u] = n(r, c);
    l.box(0.035, 1.85, 0.035, h, 0.925, u, [0.32, 0.33, 0.33], "metal", s);
  }
  for (let r = 0; r < 4; r++) {
    const c = 0.15 + r * 0.55,
      [h, u] = n(0, 0);
    l.box(0.94, 0.02, 0.46, h, c, u, [0.34, 0.35, 0.35], "metal", s);
    let d = -0.4;
    for (; d < 0.38;) {
      const f = 0.18 + o() * 0.2;
      if (d + f > 0.44) break;
      if (o() < 0.75) {
        const p = 0.12 + o() * 0.25,
          [v, m] = n(d + f / 2, (o() - 0.5) * 0.08);
        l.box(
          f - 0.01,
          p,
          0.38,
          v,
          c + 0.01 + p / 2,
          m,
          [fe[0] * (0.85 + o() * 0.3), fe[1] * (0.85 + o() * 0.3), fe[2] * (0.85 + o() * 0.3)],
          "fabric",
          s + (o() - 0.5) * 0.1,
        );
      }
      d += f;
    }
  }
  l.solid(e, t, 0.96, 0.5, s);
}
function lo(l, e, t, s, o) {
  const a = Math.cos(s),
    i = Math.sin(s);
  (l.box(0.55, 0.85, 0.16, e, 1.35, t, [0.5, 0.52, 0.5], "paint", s),
    l.box(0.5, 0.78, 0.004, e + i * 0.082, 1.35, t + a * 0.082, [0.44, 0.46, 0.44], "paint", s),
    l.box(0.04, 0.1, 0.03, e + i * 0.09 + a * 0.2, 1.35, t + a * 0.09 - i * 0.2, Zt, "metal", s),
    l.cyl(0.02, 0.02, o - 1.8, e, 1.8 + (o - 1.8) / 2, t, [0.56, 0.57, 0.57]),
    l.cyl(0.02, 0.02, o - 1.8, e + a * 0.18, 1.8 + (o - 1.8) / 2, t - i * 0.18, [0.56, 0.57, 0.57]),
    l.box(0.14, 0.1, 0.003, e + i * 0.085 - a * 0.12, 1.62, t + a * 0.085 + i * 0.12, [0.7, 0.58, 0.08], "paint", s));
}
function ho(l, e, t, s, o) {
  const a = Math.cos(s),
    i = Math.sin(s),
    n = (M, y) => [e + M * a + y * i, t - M * i + y * a],
    [r, c] = n(0, 0);
  (l.box(1.9, 0.01, 0.8, r, 0.005, c, fe, "fabric", s + 0.05), l.box(1.8, 0.07, 0.7, r, 0.045, c, [0.2, 0.28, 0.18], "fabric", s + 0.05));
  const [h, u] = n(-0.8, 0);
  l.cyl(0.08, 0.08, 0.5, h, 0.12, u, [0.25, 0.25, 0.3], "fabric", 10, 0, Math.PI / 2, s + Math.PI / 2);
  const [d, f] = n(0.3, 0.85);
  l.box(0.5, 0.42, 0.4, d, 0.21, f, fe, "fabric", s + 0.2);
  for (let M = 0; M < 3; M++) {
    const [y, R] = n(0.15 + M * 0.12, 0.8 + o() * 0.1);
    l.cyl(0.012, 0.012, 0.06 + o() * 0.08, y, 0.46, R, [0.85, 0.82, 0.72], "paint2", 8);
  }
  for (let M = 0; M < 2; M++) {
    const [y, R] = n(0.45, 0.78 + M * 0.11);
    l.cyl(0.042, 0.042, 0.11, y, 0.475, R, [0.66, 0.66, 0.64], "metal", 12);
  }
  const [p, v] = n(-0.4, 0.9);
  (l.cyl(0.1, 0.1, 0.08, p, 0.04, v, [0.3, 0.3, 0.32], "metal", 12), l.cyl(0.08, 0.06, 0.12, p, 0.14, v, [0.5, 0.5, 0.52], "metal", 12));
  const [m, g] = n(0.9, -0.2);
  l.box(0.32, 0.45, 0.2, m, 0.225, g, [0.24, 0.2, 0.12], "fabric", s - 0.4);
}
const xe = 12;
let qt = null;
function Z0() {
  if (qt) return qt;
  const l = 256,
    e = 192,
    t = document.createElement("canvas");
  ((t.width = l * 4), (t.height = e * 4));
  const s = t.getContext("2d");
  for (let o = 0; o < 16; o++) {
    const a = (o % 4) * l,
      i = Math.floor(o / 4) * e,
      n = Dt(900 + o * 17);
    (s.save(), s.beginPath(), s.rect(a, i, l, e), s.clip(), s.translate(a, i));
    const r = o % 6,
      c = (h, u, d, f, p, v) => {
        ((s.strokeStyle = p),
          (s.lineWidth = f),
          (s.globalAlpha = v),
          s.beginPath(),
          s.moveTo(h, u),
          s.lineTo(h + Math.cos(n() * 6.28) * d, u + Math.sin(n() * 6.28) * d * 0.4),
          s.stroke(),
          (s.globalAlpha = 1));
      };
    if (r === 0) {
      const h = s.createLinearGradient(0, 0, 0, e * 0.6);
      (h.addColorStop(0, `hsl(${200 + n() * 30},30%,${55 + n() * 15}%)`),
        h.addColorStop(1, `hsl(${30 + n() * 20},35%,75%)`),
        (s.fillStyle = h),
        s.fillRect(0, 0, l, e),
        (s.fillStyle = `hsl(${100 + n() * 40},25%,${30 + n() * 10}%)`),
        s.beginPath(),
        s.moveTo(0, e * 0.62));
      for (let u = 0; u <= l; u += 16) s.lineTo(u, e * (0.55 + 0.06 * Math.sin(u * 0.03 + n() * 3)));
      (s.lineTo(l, e), s.lineTo(0, e), s.fill());
      for (let u = 0; u < 300; u++) c(n() * l, e * (0.6 + n() * 0.4), 6, 2, `hsl(${70 + n() * 50},30%,${25 + n() * 25}%)`, 0.5);
    } else if (r === 1) {
      const h = n() * 360;
      ((s.fillStyle = `hsl(${h},35%,22%)`),
        s.fillRect(0, 0, l, e),
        (s.fillStyle = `hsl(${h + 30},45%,40%)`),
        s.fillRect(18, 16, l - 36, e * 0.45),
        (s.fillStyle = `hsl(${h - 40},40%,30%)`),
        s.fillRect(18, e * 0.55, l - 36, e * 0.35));
    } else if (r === 2)
      ((s.fillStyle = "#6d6a5e"),
        s.fillRect(0, 0, l, e),
        (s.fillStyle = "#4a483f"),
        s.beginPath(),
        s.moveTo(0, e),
        s.lineTo(l * 0.45, e * 0.55),
        s.lineTo(l * 0.55, e * 0.55),
        s.lineTo(l, e),
        s.fill(),
        (s.fillStyle = "#8b8878"),
        s.beginPath(),
        s.moveTo(0, 0),
        s.lineTo(l * 0.45, e * 0.45),
        s.lineTo(l * 0.55, e * 0.45),
        s.lineTo(l, 0),
        s.fill(),
        (s.fillStyle = "#e8e4c8"),
        s.fillRect(l * 0.49, e * 0.12, 4, e * 0.28),
        (s.fillStyle = "#2a2822"),
        s.fillRect(l * 0.475, e * 0.45, l * 0.05, e * 0.1));
    else if (r === 3) {
      const h = s.createLinearGradient(0, 0, 0, e);
      (h.addColorStop(0, "#2b3448"),
        h.addColorStop(0.5, "#8a6a58"),
        h.addColorStop(0.52, "#2c3b44"),
        h.addColorStop(1, "#141c22"),
        (s.fillStyle = h),
        s.fillRect(0, 0, l, e));
      for (let u = 0; u < 220; u++) c(n() * l, e * (0.53 + n() * 0.47), 10, 1.5, "rgba(200,180,150,1)", 0.15);
    } else if (r === 4)
      ((s.fillStyle = "#2a241c"),
        s.fillRect(0, 0, l, e),
        (s.fillStyle = "#4a3a28"),
        s.fillRect(0, e * 0.62, l, e),
        (s.fillStyle = "#b8a880"),
        s.beginPath(),
        s.ellipse(l * 0.4, e * 0.48, 26, 40, 0, 0, 7),
        s.fill(),
        (s.fillStyle = "#9a9a40"),
        s.beginPath(),
        s.ellipse(l * 0.62, e * 0.6, 14, 18, 0.3, 0, 7),
        s.fill(),
        s.beginPath(),
        s.ellipse(l * 0.72, e * 0.61, 13, 17, -0.2, 0, 7),
        s.fill());
    else {
      ((s.fillStyle = "#b39a54"), s.fillRect(0, 0, l, e), (s.strokeStyle = "rgba(120,100,40,0.4)"));
      for (let h = 0; h < l; h += 14) (s.beginPath(), s.moveTo(h, 0), s.lineTo(h, e * 0.75), s.stroke());
      ((s.fillStyle = "#8a7a50"), s.fillRect(0, e * 0.75, l, e), (s.fillStyle = "#e8e2b8"), s.fillRect(l * 0.3, 8, l * 0.4, 6));
    }
    for (let h = 0; h < 1400; h++)
      ((s.fillStyle = `rgba(${n() < 0.5 ? 255 : 0},${n() < 0.5 ? 240 : 0},200,${n() * 0.05})`), s.fillRect(n() * l, n() * e, 2, 2));
    ((s.fillStyle = "rgba(160,120,40,0.12)"), s.fillRect(0, 0, l, e), s.restore());
  }
  return ((qt = new Vt(t)), (qt.colorSpace = ee), (qt.anisotropy = 4), qt);
}
const I0 = (l) => [(l % 4) / 4, 1 - (Math.floor(l / 4) + 1) / 4, 1 / 4, 1 / 4];
let Xt = null;
function co() {
  (qt && (qt.dispose(), (qt = null)), Xt && (Xt.dispose(), (Xt = null)), Kt && (Kt.dispose(), (Kt = null)));
}
function Y0() {
  if (Xt) return Xt;
  const l = document.createElement("canvas");
  ((l.width = 256), (l.height = 192));
  const e = l.getContext("2d");
  ((e.fillStyle = "#020604"),
    e.fillRect(0, 0, 256, 192),
    (e.fillStyle = "#39d46a"),
    (e.font = '14px "Courier New", monospace'),
    [
      "C:\\>dir",
      " Volume in drive C has no label",
      " Directory of C:\\",
      "",
      "AQUILA   DAT     4,096",
      "WANDERER LOG    1,212",
      "        2 file(s)",
      "",
      "C:\\>type wanderer.log",
      "day 41. the lights again.",
      "",
      "C:\\>_",
    ].forEach((t, s) => e.fillText(t, 8, 18 + s * 14.5)));
  for (let t = 0; t < 192; t += 2) ((e.fillStyle = "rgba(0,0,0,0.35)"), e.fillRect(0, t, 256, 1));
  return ((Xt = new Vt(l)), (Xt.colorSpace = ee), Xt);
}
let Kt = null;
const Q0 = 4,
  fo = [
    [0.15, 0.07, 0.185, 0.13],
    [0.03, 0.13, 0.065, 0.19],
    [0, 0, 0, 0],
    [0.03, 0.41, 0.065, 0.47],
  ];
function J0() {
  if (Kt) return Kt;
  const l = document.createElement("canvas");
  ((l.width = 512), (l.height = 416));
  const e = l.getContext("2d"),
    t = (o, a) => {
      const i = (o % 2) * 256,
        n = Math.floor(o / 2) * 208;
      (e.save(), e.translate(i, n), e.beginPath(), e.rect(0, 0, 256, 208), e.clip());
      const r = e.createRadialGradient(128, 96, 20, 128, 104, 190);
      (r.addColorStop(0, "#7f9aa0"),
        r.addColorStop(1, "#4e6670"),
        (e.fillStyle = r),
        e.fillRect(0, 0, 256, 208),
        (e.fillStyle = "#16232c"),
        (e.strokeStyle = "#16232c"),
        (e.font = 'bold 13px "Courier New", monospace'),
        a(e),
        e.restore());
    },
    s = (o, a, i = 17) => a.forEach((n, r) => o.fillText(n, 8, i + r * 14.4));
  (t(0, (o) =>
    s(o, [
      "C:\\>dir",
      " Volume in drive C has no label",
      " Directory of C:\\",
      "",
      "AQUILA   DAT     4,096",
      "WANDERER LOG    1,212",
      "        2 file(s)",
      "",
      "C:\\>type wanderer.log",
      "day 41. the lights again.",
      "day 43. the crate was",
      "back. same tins.",
      "C:\\>_",
    ]),
  ),
    t(1, (o) => {
      (o.fillRect(0, 0, 256, 15),
        (o.fillStyle = "#7f9aa0"),
        o.fillText(" LOG.TXT", 4, 12),
        (o.fillStyle = "#16232c"),
        s(
          o,
          [
            "day 52. another office.",
            "same desk. same papers.",
            "this was on when I found",
            "it. they are always on.",
            "",
            "if you came through the",
            "floor as well: the crates",
            "come back. the lights go",
            "out. stay by the green",
            "ones.",
            "_",
          ],
          31,
        ));
    }),
    t(2, (o) => {
      (s(o, ["C:\\>"], 17),
        (o.lineWidth = 2),
        o.strokeRect(26, 60, 204, 84),
        o.fillRect(26, 60, 204, 16),
        (o.fillStyle = "#7f9aa0"),
        o.fillText(" WARNING", 30, 72),
        (o.fillStyle = "#16232c"),
        o.fillText("Battery low (4%).", 38, 98),
        o.fillText("Save your work now.", 38, 116),
        o.fillText("[  OK  ]", 96, 136));
    }),
    t(3, (o) => s(o, ["", "", "", "Non-System disk or", "disk error", "Replace and press any", "key when ready", "_"], 17)),
    (e.globalAlpha = 0.18),
    e.drawImage(l, 3, 0),
    (e.globalAlpha = 1));
  for (let o = 0; o < 512; o += 2) ((e.fillStyle = "rgba(0,0,0,0.09)"), e.fillRect(o, 0, 1, 416));
  return ((Kt = new Vt(l)), (Kt.colorSpace = ee), Kt);
}
const uo = `uniform sampler2D uMap; uniform float uTime; uniform float uOn; uniform vec4 uFog; uniform vec2 uPage; uniform vec4 uCur; varying vec2 vUv; varying vec3 vP;
void main(){ vec2 uv = vec2(vUv.x, 1.0 - vUv.y);   /* glTF's v runs down; the canvas's up */
  vec3 c = texture2D(uMap, uPage + uv * 0.5).rgb; float blink = step(0.5, fract(uTime * 1.25)); if (uv.x > uCur.x && uv.x < uCur.z && uv.y < uCur.w && uv.y > uCur.y) c = mix(c, vec3(0.08, 0.13, 0.16), blink);
  /* a cold backlight, brightest in the middle; viewed from the side an LCD this old goes dark and inverts a little */
  vec3 V = normalize(cameraPosition - vP); float ang = abs(dot(V, normalize(cross(dFdx(vP), dFdy(vP)))));
  c = mix(c * c * 1.4, c, smoothstep(0.25, 0.8, ang)); c = mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))), c, 0.55) * vec3(0.92, 1.0, 0.94);
  c = c * 0.0062 * uOn * (0.97 + 0.03 * sin(uTime * 3.0)) + vec3(0.0001, 0.00015, 0.00015);
  float d = length(vP - cameraPosition); c = mix(c, uFog.rgb, smoothstep(uFog.w * 0.45, uFog.w, d)); gl_FragColor = vec4(c, 1.0); }`,
  N0 =
    "varying vec2 vUv; varying vec3 vP; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
  po = `uniform sampler2D uMap; uniform float uTime; uniform float uOn; uniform vec4 uFog; varying vec2 vUv; varying vec3 vP;
void main(){ vec2 q = vUv - 0.5; vec2 uv = 0.5 + q * (1.0 + 0.08 * dot(q, q));
  vec3 c = texture2D(uMap, uv).rgb; float blink = step(0.5, fract(uTime * 1.6)); if (uv.x > 0.12 && uv.x < 0.19 && uv.y < 0.14 && uv.y > 0.09) c *= blink;
  c = c * 0.022 * uOn * (0.94 + 0.06 * sin(uTime * 60.0 + vUv.y * 300.0)) + vec3(0.0004, 0.0006, 0.0005);
  float d = length(vP - cameraPosition); c = mix(c, uFog.rgb, smoothstep(uFog.w * 0.45, uFog.w, d)); gl_FragColor = vec4(c, 1.0); }`,
  $t = (l, e, t) => (s, o) => [l + s * Math.cos(t) + o * Math.sin(t), e - s * Math.sin(t) + o * Math.cos(t)];
function mo(l, e, t, s, o, a) {
  const [i, n] = e(a * (0.6 + s() * 0.15), 0.08 + s() * 0.12);
  l.box(0.22, 0.025, 0.3, i, o + 0.0125, n, [0.78, 0.76, 0.7], "paint2", t + (s() - 0.5) * 0.3);
  for (let h = 0; h < 3; h++) {
    const [u, d] = e(a * (0.15 + s() * 0.45), (s() - 0.35) * 0.35);
    l.box(0.21, 0.002, 0.29, u, o + 0.001 + h * 0.001, d, [0.8, 0.78, 0.72], "paint2", t + (s() - 0.5) * 0.8);
  }
  const [r, c] = e(a * (1.05 + s() * 0.25), 0.55 + s() * 0.3);
  l.box(0.21, 0.002, 0.29, r, 0.002, c, [0.76, 0.74, 0.68], "paint2", t + s() * 2);
}
function C0(l, e, t, s, o, a, i) {
  (l.model("shelf", e, 0, t, s), l.solid(e, t, 0.62, 0.52, s));
  const n = $t(e, t, s);
  for (const r of to) {
    const c = o();
    if (c > a) continue;
    const [h, u] = n((o() - 0.5) * 0.03, (o() - 0.5) * 0.03);
    if (
      (c < a * 0.62 && i("box")
        ? l.model("box", h, r, u, s + Math.PI / 2 + (o() - 0.5) * 0.08)
        : i("milk") && l.model("milk", h, r, u, s + (o() < 0.5 ? 0 : Math.PI) + (o() - 0.5) * 0.1),
      i("spray") && o() < 0.12)
    ) {
      const [d, f] = n((o() < 0.5 ? -1 : 1) * (0.235 + o() * 0.015), 0.04 + o() * 0.1);
      l.model("spray", d, r, f, o() * 6.28);
    }
  }
}
function E0(l, e, t, s, o) {
  const a = $t(e, t, s),
    i = 1 + (o() < 0.35 ? 1 : 0),
    n = (o() - 0.5) * 0.6;
  for (let r = 0; r < i; r++) {
    const [c, h] = a(n + r * (0.09 + o() * 0.05), (o() - 0.5) * 0.24);
    l.model("spray", c, $0[1], h, o() * 6.28);
  }
}
function vo(l, e, t, s, o, a) {
  const i = (h, u) => {
      let d = h;
      for (; d < u - 0.02;) {
        const f = u - d,
          p = eo.find((v) => v <= f + 0.005) || 0.1;
        (l.piece("kp." + Math.round(p * 100), e, d, t, s), (d += p));
      }
    },
    n = [0.8, 1, 1.1, 1.2][Math.floor(a() * 4)];
  (i(0, n), l.piece("kp.valve", e, n, t, s), i(n + t0, o + 0.06));
  for (const h of [0.42, n + t0 + 0.4, o - 0.3]) h < o - 0.15 && (h < n - 0.06 || h > n + t0 + 0.06) && l.piece("kp.support", e, h, t, s);
  const [r, c] = $t(e, t, s)(0, 0.06);
  l.solid(r, c, 0.32, 0.2, s);
}
function go(l, e, t, s, o, a, i) {
  const n = $t(e, t, s),
    r = a("bag") && a("pad") && a("pillow"),
    [c, h] = n(0, 0);
  if (r) for (const m of ["pad", "bag", "pillow"]) l.model(m, c, 0, h, s + 0.05);
  else {
    (l.box(1.9, 0.01, 0.8, c, 0.005, h, fe, "fabric", s + 0.05), l.box(1.8, 0.07, 0.7, c, 0.045, h, [0.2, 0.28, 0.18], "fabric", s + 0.05));
    const [m, g] = n(-0.8, 0);
    l.cyl(0.08, 0.08, 0.5, m, 0.12, g, [0.25, 0.25, 0.3], "fabric", 10, 0, Math.PI / 2, s + Math.PI / 2);
  }
  const [u, d] = n(0.3, 0.85),
    f = K0.milk[2];
  (l.model("milk", u, f, d, s + 0.2, { rx: Math.PI }), i(u, d, 0.3, 0.41, s + 0.2) && l.solid(u, d, 0.3, 0.41, s + 0.2));
  for (let m = 0; m < 3; m++) {
    const [g, M] = n(0.24 + m * 0.06, 0.8 + o() * 0.08),
      y = 0.06 + o() * 0.08;
    l.cyl(0.012, 0.012, y, g, f + y / 2, M, [0.85, 0.82, 0.72], "paint2", 8);
  }
  for (let m = 0; m < 2; m++) {
    const [g, M] = n(0.38, 0.8 + m * 0.09);
    l.cyl(0.042, 0.042, 0.11, g, f + 0.055, M, [0.66, 0.66, 0.64], "metal", 12);
  }
  const [p, v] = n(-0.4, 0.9);
  if ((l.cyl(0.1, 0.1, 0.08, p, 0.04, v, [0.3, 0.3, 0.32], "metal", 12), l.cyl(0.08, 0.06, 0.12, p, 0.14, v, [0.5, 0.5, 0.52], "metal", 12), a("walkman"))) {
    const [m, g] = n(-0.62, 0.5);
    l.model("walkman", m, 0.0198, g, s + (o() - 0.5) * 1.2, { rx: -Math.PI / 2, tape: !0 });
  }
  if (a("box") && o() < 0.75) {
    const [m, g] = n(r ? 1.42 : 1.25, -0.25),
      M = s + (o() - 0.5) * 0.6;
    i(m, g, 0.4, 0.52, M) && (l.model("box", m, 0, g, M), l.solid(m, g, 0.4, 0.52, M));
  }
  if (a("tote") && o() < 0.5) {
    const [m, g] = n(r ? -1.5 : -1.35, 0.35),
      M = s + Math.PI / 2 + (o() - 0.5) * 0.3;
    i(m, g, 0.92, 0.66, M) && (l.model("tote", m, 0, g, M), l.solid(m, g, 0.92, 0.66, M));
  }
  if (a("mcrate") && o() < 0.4) {
    const [m, g] = n(1.15, 0.95),
      M = s + Math.PI / 2 + (o() - 0.5) * 0.3;
    i(m, g, 0.84, 0.5, M) && (l.model("mcrate", m, 0, g, M, { lid: 1.85 + o() * 0.2 }), l.solid(m, g, 0.84, 0.5, M));
  }
  if (a("rocker") && o() < 0.5)
    for (const [m, g] of [
      [1.15, 1.25],
      [-1.2, 1.3],
      [0.95, 1.55],
      [-0.9, 1.6],
      [1.3, 1],
      [-1.3, 1.05],
      [0.6, 1.7],
      [-0.6, 1.75],
    ]) {
      const [M, y] = n(m, g),
        R = s + Math.PI;
      let q = Math.atan2(c - M, h - y) - R;
      for (; q > Math.PI;) q -= 2 * Math.PI;
      for (; q < -Math.PI;) q += 2 * Math.PI;
      const G = R + Math.max(-0.35, Math.min(0.35, q)) + (o() - 0.5) * 0.2;
      if (i(M, y, 0.74, 0.88, G)) {
        (l.model("rocker", M, 0, y, G), l.solid(M, y, 0.74, 0.88, G));
        break;
      }
    }
}
function bo(l, e, t, s, o) {
  for (const [a, i] of e) {
    const n = Math.atan2(t[0] - a, t[1] - i) + (s() - 0.5) * 0.5;
    if (o(a, i, 0.74, 0.88, n)) return (l.model("rocker", a, 0, i, n), l.solid(a, i, 0.74, 0.88, n), !0);
  }
  return !1;
}
function xo(l, e, t = () => !1, s = {}) {
  const o = Dt((l.i0 * 73856093) ^ (l.j0 * 19349663) ^ 1540483477),
    a = l.i0 * w + Tt / 2,
    i = (l.i0 + l.w) * w - Tt / 2,
    n = l.j0 * w + Tt / 2,
    r = (l.j0 + l.h) * w - Tt / 2,
    c = (a + i) / 2,
    h = (n + r) / 2,
    u = i - a,
    d = r - n,
    f = new S0(),
    [p, v, m] = l.door,
    g = m === 1 ? p * w : (p + 0.5) * w,
    M = m === 0 ? v * w : (v + 0.5) * w,
    y = (z, P, T) => Math.hypot(z - g, P - M) > 1.1 + T,
    R = (z, P, T, F, N) => {
      const b = Math.abs(Math.cos(N)),
        x = Math.abs(Math.sin(N)),
        k = (T * b + F * x) / 2,
        _ = (T * x + F * b) / 2;
      return { x0: z - k, x1: z + k, z0: P - _, z1: P + _ };
    },
    q = m === 1 ? (Math.abs(g - a) < 0.3 ? 1 : -1) : 0,
    G = m === 0 ? (Math.abs(M - n) < 0.3 ? 1 : -1) : 0,
    S = {
      x0: Math.min(g, g + q * 1.25) - (q ? 0 : 0.45),
      x1: Math.max(g, g + q * 1.25) + (q ? 0 : 0.45),
      z0: Math.min(M, M + G * 1.25) - (G ? 0 : 0.45),
      z1: Math.max(M, M + G * 1.25) + (G ? 0 : 0.45),
    },
    U = (z, P, T = 0) => z.x0 < P.x1 - T && z.x1 > P.x0 + T && z.z0 < P.z1 - T && z.z1 > P.z0 + T,
    I = (z, P, T, F, N) => {
      const b = R(z, P, T, F, N);
      return b.x0 < a - 0.005 ||
        b.x1 > i + 0.005 ||
        b.z0 < n - 0.005 ||
        b.z1 > r + 0.005 ||
        U(b, S) ||
        Math.hypot(Math.max(b.x0, Math.min(g, b.x1)) - g, Math.max(b.z0, Math.min(M, b.z1)) - M) < 0.8
        ? !1
        : !f.boxes.some((x) => U(b, x, 0.02));
    },
    O = m === 1 ? (Math.abs(g - a) < 0.3 ? "east" : "west") : Math.abs(M - n) < 0.3 ? "north" : "south",
    A = ["north", "south", "east", "west"].sort((z, P) => (z === O ? -1 : 0) - (P === O ? -1 : 0)),
    E = (z, P, T) =>
      z === "north"
        ? [a + P * u, r - T, Math.PI]
        : z === "south"
          ? [a + P * u, n + T, 0]
          : z === "east"
            ? [i - T, n + P * d, -Math.PI / 2]
            : [a + T, n + P * d, Math.PI / 2];
  if (s.gnome && t("gnome")) {
    const z = c - g,
      P = h - M,
      T = Math.hypot(z, P) || 1,
      F = z / T,
      N = P / T,
      b = [[c, h]];
    for (const x of [1.5, 1.7, 1.35]) b.push([g + F * x, M + N * x]);
    for (const x of [0.7, -0.7]) b.push([c - N * x, h + F * x], [g + F * 1 - N * x, M + N * 1 + F * x]);
    for (const [x, k] of b) {
      const _ = Math.atan2(g - x, M - k);
      if (I(x, k, 0.3, 0.26, _)) {
        (f.model("gnome", x, 0, k, _), f.solid(x, k, 0.3, 0.26, _));
        break;
      }
    }
    return f;
  }
  if (l.type === ge && t("desk")) {
    const [z, P, T] = E(A[0], 0.5, 0.82);
    if ((A[0] === "north" || A[0] === "south" ? u : d) > 2.4 && I(z, P, 2, 0.92, T)) {
      const N = $t(z, P, T),
        b = [0, 0, 0, 0, 0, 0];
      for (let C = 0; C < 2; C++) o() < 0.45 && (b[Math.floor(o() * 6)] = 0.04 + o() * 0.2);
      (f.model("desk", z, 0, P, T, { slide: b }), f.solid(z, P, 2, 0.92, T));
      const x = o() < 0.5 ? -1 : 1,
        [k, _] = N(x * (0.22 + o() * 0.2), 0.1);
      if (
        (t("laptop")
          ? f.model("laptop", k, Ce, _, T - x * (0.08 + o() * 0.25), { page: Math.floor(o() * Q0) })
          : f.screens.push({ x: k, y: Ce + 0.2, z: _, ry: T }),
        mo(f, N, T, o, Ce, -x),
        t("walkman") && o() < 0.3)
      ) {
        const [C, D] = N(-x * (0.15 + o() * 0.2), 0.3);
        f.model("walkman", C, Ce + 0.0198, D, T + o() * 6.28, { rx: -Math.PI / 2, tape: o() < 0.5 });
      }
      const L = o() < 0.5 ? 1 : -1;
      if (t("chair"))
        for (const [C, D, V] of [
          [0.1, 1.08, 0.5],
          [0.5, 1.1, 0.7],
          [-0.5, 1.1, 0.7],
          [0.9, 1, 1.1],
          [-0.9, 1, 1.1],
          [1.18, 1.02, 1.3],
          [-1.18, 1.02, 1.3],
          [0.2, 1.35, 1.6],
        ]) {
          const [H, B] = N(L * C + (o() - 0.5) * 0.1, D);
          if (I(H, B, 0.9, 0.9, 0)) {
            (f.model("chair", H, 0, B, T + Math.PI + L * (C > 0 ? 1 : -1) * o() * V - V * 0.2), f.solid(H, B, 0.9, 0.9));
            break;
          }
        }
    }
    for (const N of [0.12, 0.88]) {
      if (o() > 0.75) continue;
      const b = t("shelf"),
        [x, k, _] = E(A[0], N, b ? 0.27 : 0.34);
      if (!(b ? !I(x, k, 0.62, 0.52, _) : !I(x, k, 0.5, 0.66, _))) {
        b ? C0(f, x, k, _, o, 0.5, t) : _0(f, x, k, _);
        break;
      }
    }
    if (t("box") && o() < 0.5) {
      const [N, b, x] = E(A[2], 0.2 + o() * 0.6, 0.3),
        k = x + (o() - 0.5) * 0.5;
      I(N, b, 0.4, 0.52, k) && (f.model("box", N, 0, b, k), f.solid(N, b, 0.4, 0.52, k));
    }
  } else if (l.type === ge) {
    const [z, P, T] = E(A[0], 0.5, 0.45),
      F = (c + z) / 2,
      N = (h + P) / 2;
    y(F, N, 0.8) && (oo(f, F, N, T, o), io(f, F + Math.sin(T) * 0.65, N + Math.cos(T) * 0.65, T + Math.PI + (o() - 0.5) * 0.8));
    for (const b of [0.12, 0.88]) {
      const [x, k, _] = E(A[0], b, 0.34);
      if (y(x, k, 0.4) && o() < 0.7) {
        _0(f, x, k, _);
        break;
      }
    }
  } else if (l.type === ie) {
    const z = 0.38 + o() * 0.24,
      [P, T, F] = E(A[0], z, 1.1);
    y(P, T, 1) && ao(f, P, T, F + Math.PI / 2);
    const N = A[0] === "north" || A[0] === "south" ? u : d,
      b = z + ((z > 0.5 ? -1 : 1) * 0.86) / N,
      [x, k, _] = E(A[0], b, 0.3);
    b > 0.02 &&
      b < 0.98 &&
      y(x, k, 0.4) &&
      (t("scope") ? (i0(f, x, k, _, o, !0), f.model("scope", x, 0.8025, k, _ + Math.PI / 2 + (o() - 0.5) * 0.3)) : i0(f, x, k, _, o));
    const [L, C, D] = E(A[1], 0.3 + o() * 0.4, 0.4);
    y(L, C, 0.6) && no(f, L, C, D, o);
    const [V, H, B] = E(A[2], 0.25 + o() * 0.5, 0.3);
    y(V, H, 0.5) && i0(f, V, H, B, o);
  } else if (l.type === be) {
    const z = 3 + Math.floor(o() * 3),
      [, , P] = E(A[0], 0.5, 1);
    for (let T = 0; T < z; T++) {
      const F = (T + 0.5) / z,
        [N, b] = E(A[0], 0.15 + 0.7 * F, d > u ? 1.5 : 1.4);
      y(N, b, 0.3) && F0(f, N, b, P + Math.PI + (o() - 0.5) * 0.06, [0.36, 0.3, 0.22]);
    }
  } else if (l.type === me) {
    for (const z of ["north", "south", "east", "west"]) {
      const P = z === "north" || z === "south" ? u : d,
        T = Math.floor(P / 1.6);
      for (let F = 0; F < T; F++) {
        const N = (F + 0.5) / T,
          [b, x, k] = E(z, N, 0.02);
        if (!y(b, x, 0.5)) continue;
        const _ = 0.7 + o() * 0.5;
        if (o() < 0.75) f.pics.push({ x: b, y: 1.45 + (o() - 0.5) * 0.15, z: x, ry: k, rx: 0, w: _, h: _ * 0.75, k: Math.floor(o() * xe) });
        else {
          const [L, C] = E(z, N, 0.18);
          f.pics.push({ x: L, y: _ * 0.37, z: C, ry: k, rx: -0.22, w: _, h: _ * 0.75, k: Math.floor(o() * xe) });
        }
      }
    }
    for (let z = 0; z < 2 + Math.floor(o() * 3); z++) {
      const P = a + 0.6 + o() * (u - 1.2),
        T = n + 0.6 + o() * (d - 1.2);
      y(P, T, 0.6) && f.pics.push({ x: P, y: 0.012, z: T, ry: o() * 6.28, rx: -Math.PI / 2, w: 0.6 + o() * 0.5, h: 0.45 + o() * 0.3, k: Math.floor(o() * xe) });
    }
  } else if (l.type === re && t("shelf")) {
    for (const z of A.slice(0, 2)) {
      const P = z === "north" || z === "south" ? u : d,
        T = Math.min(4, Math.floor((P - 0.4) / 0.62));
      for (let F = 0; F < T; F++) {
        const N = 0.5 + ((F - (T - 1) / 2) * 0.62) / P,
          [b, x, k] = E(z, N, 0.27);
        o() < 0.12 || !I(b, x, 0.62, 0.52, k) || C0(f, b, x, k, o, 0.72, t);
      }
    }
    for (const z of A.slice(2)) {
      if (!t("tote") || o() > 0.6) continue;
      const [P, T, F] = E(z, 0.3 + o() * 0.4, 0.34),
        N = F + (o() - 0.5) * 0.2;
      I(P, T, 0.92, 0.66, N) && (f.model("tote", P, 0, T, N), f.solid(P, T, 0.92, 0.66, N));
    }
    if (t("mcrate") && o() < 0.35) {
      const [z, P, T] = E(A[2], 0.5, 0.3);
      I(z, P, 0.84, 0.5, T) && (f.model("mcrate", z, 0, P, T, { lid: o() < 0.4 ? 1.9 : 0 }), f.solid(z, P, 0.84, 0.5, T));
    }
  } else if (l.type === re)
    for (const z of A.slice(0, 2))
      for (const P of [0.3, 0.7]) {
        const [T, F, N] = E(z, P, 0.25);
        y(T, F, 0.6) && o() < 0.8 && ro(f, T, F, N, o);
      }
  else if (l.type === je && t("kp")) {
    const z = 0.3 + o() * 0.4;
    t: for (const F of [A[1], A[2], A[3]])
      for (const N of [z, 1 - z, 0.5, 0.2, 0.8]) {
        const b = F === "north" || F === "south" ? u : d,
          [x, k, _] = E(F, N, so),
          [L, C] = $t(x, k, _)(0, 0.06);
        if (I(L, C, 0.32, 0.2, _)) {
          vo(f, x, k, _, e, o);
          for (const D of [N > 0.5 ? -1 : 1, N > 0.5 ? 1 : -1]) {
            const V = N + (D * 0.55) / b,
              [H, B, K] = E(F, V, 0),
              [at, vt] = $t(H, B, K)(0, 0.13);
            if (t("hose") && V > 0.1 && V < 0.9 && I(at, vt, 0.48, 0.26, K)) {
              (f.model("hose", H, 1.45, B, K), f.solid(at, vt, 0.48, 0.26, K));
              break;
            }
          }
          break t;
        }
      }
    if (t("cart"))
      t: for (const F of [A[2], A[3], A[1]])
        for (const N of [0.5, 0.3, 0.7]) {
          const [b, x, k] = E(F, N, 0.4),
            _ = k + (o() - 0.5) * 0.15;
          if (I(b, x, 1.3, 0.78, _)) {
            if ((f.model("cart", b, 0, x, _), f.solid(b, x, 1.3, 0.78, _), t("box") && o() < 0.5)) {
              const [L, C] = $t(b, x, k)((o() - 0.5) * 0.4, 0);
              f.model("box", L, $0[0], C, k + Math.PI / 2 + (o() - 0.5) * 0.2);
            }
            t("spray") && o() < 0.75 && E0(f, b, x, _, o);
            break t;
          }
        }
    const [P, T] = E(A[0], 0.7, 0.35);
    y(P, T, 0.3) && (f.cyl(0.17, 0.15, 0.3, P, 0.15, T, [0.7, 0.58, 0.1], "paint", 14), f.cyl(0.012, 0.012, 1.2, P + 0.08, 0.7, T, o0, "paint", 6, 0, 0.25));
  } else if (l.type === je) {
    const [z, P] = E(A[0], 0.25, 0.35);
    y(z, P, 0.4) &&
      (f.cyl(0.26, 0.26, 1.45, z, 0.75, P, [0.78, 0.77, 0.72], "paint", 16),
      f.cyl(0.02, 0.02, e - 1.5, z + 0.1, 1.5 + (e - 1.5) / 2, P, [0.6, 0.42, 0.3], "metal"),
      f.cyl(0.02, 0.02, e - 1.5, z - 0.1, 1.5 + (e - 1.5) / 2, P, [0.6, 0.42, 0.3], "metal"),
      f.solid(z, P, 0.56, 0.56));
    const [T, F] = E(A[0], 0.7, 0.35);
    y(T, F, 0.3) && (f.cyl(0.17, 0.15, 0.3, T, 0.15, F, [0.7, 0.58, 0.1], "paint", 14), f.cyl(0.012, 0.012, 1.2, T + 0.08, 0.7, F, o0, "paint", 6, 0, 0.25));
  } else if (l.type === W0) {
    for (const F of [0.25, 0.55, 0.85]) {
      const [N, b, x] = E(A[0], F, 0.09);
      y(N, b, 0.4) && lo(f, N, b, x, e);
    }
    if (t("cart") && o() < 0.6)
      t: for (const F of [A[2], A[3]])
        for (const N of [0.5, 0.3, 0.7]) {
          const [b, x, k] = E(F, N, 0.4),
            _ = k + (o() - 0.5) * 0.2;
          if (I(b, x, 1.3, 0.78, _)) {
            (f.model("cart", b, 0, x, _), f.solid(b, x, 1.3, 0.78, _), t("spray") && o() < 0.6 && E0(f, b, x, _, o));
            break t;
          }
        }
    const [z, P, T] = E(A[1], 0.5, 0.45);
    if (y(z, P, 0.6)) {
      f.box(0.8, 1.1, 0.6, z, 0.55, P, [0.32, 0.36, 0.33], "paint", T);
      for (let F = 0; F < 6; F++) f.box(0.006, 0.6, 0.62, z + Math.cos(T) * (-0.3 + F * 0.12), 0.6, P - Math.sin(T) * (-0.3 + F * 0.12), Zt, "paint", T);
      f.solid(z, P, 0.84, 0.64, T);
    }
  } else if (l.type === Ge) {
    const [z, P, T] = E(A[0], 0.5, 0.7);
    y(z, P, 1) && (t("milk") ? go(f, z, P, T, o, t, I) : ho(f, z, P, T, o));
  } else if (l.type === ce) {
    if (t("sconce")) {
      const [F, N, b] = E(A[0], 0.5 + (o() - 0.5) * 0.3, 0);
      f.model("sconce", F, 1.9, N, b);
    }
    const [z, P] = E(A[0], 0.3, 0.3);
    if (
      (y(z, P, 0.3) && I(z, P, 0.3, 0.3, 0) && (f.cyl(0.14, 0.12, 0.28, z, 0.14, P, [0.4, 0.4, 0.42], "metal", 12), f.solid(z, P, 0.3, 0.3)),
      !(
        t("rocker") &&
        o() < 0.3 &&
        bo(
          f,
          [E(A[0], 0.5, 0.55), E(A[0], 0.27, 0.5), E(A[0], 0.73, 0.5), [c, h], E(A[2], 0.3, 0.5), E(A[2], 0.7, 0.5), E(A[3], 0.3, 0.5), E(A[3], 0.7, 0.5)].map(
            (F) => [F[0], F[1]],
          ),
          [g, M],
          o,
          I,
        )
      ) && o() < 0.6)
    ) {
      const [F, N, b] = E(A[0], 0.7, 0.5);
      if (y(F, N, 0.4)) {
        const x = new S0();
        F0(x, 0, 0, 0, o0);
        for (const k of x.parts) (k.g.rotateZ(Math.PI / 2), k.g.rotateY(b + o()), k.g.translate(F, 0.22, N), f.parts.push(k));
      }
    }
  }
  return f;
}
const wo = (l) => {
  for (; l > Math.PI;) l -= 2 * Math.PI;
  for (; l < -Math.PI;) l += 2 * Math.PI;
  return l;
};
class D0 {
  constructor(e) {
    this.L = e;
  }
  L;
  built = new Map();
  swaps = 0;
  scr = null;
  stats = { gnomeTurns: 0, rocked: 0, creaks: 0 };
  landGnome = void 0;
  isGnome(e) {
    return (
      this.landGnome === void 0 && (this.landGnome = this.findLandGnome()),
      e.i0 + "," + e.j0 === this.landGnome || (e.type === ce && Dt((e.i0 * 92821) ^ (e.j0 * 68917) ^ 1852796261)() < 0.05)
    );
  }
  findLandGnome() {
    const e = this.L.world,
      t = e.landing(),
      s = Math.floor(t.x / w),
      o = Math.floor(t.z / w);
    let a = null,
      i = 1 / 0,
      n = null,
      r = 1 / 0;
    for (const c of e.roomsNear(s - 45, o - 45, s + 45, o + 45)) {
      if (!e.fixtures(c.i0, c.j0, c.w, c.h).some((d) => d.state !== 1)) continue;
      const h = Math.hypot((c.i0 + c.w / 2) * w - t.x, (c.j0 + c.h / 2) * w - t.z),
        u = c.i0 + "," + c.j0;
      (c.type === ce && h < i && ((i = h), (a = u)), h < r && ((r = h), (n = u)));
    }
    return a || n;
  }
  lcdM = [];
  lcdMat(e = 0) {
    if (!this.lcdM[e]) {
      const t = e % Q0,
        s = fo[t];
      this.lcdM[e] = new Pt({
        vertexShader: N0,
        fragmentShader: uo,
        uniforms: {
          uMap: { value: J0() },
          uTime: this.L.shared.uTime,
          uOn: { value: 1 },
          uFog: this.L.shared.uFog,
          uPage: { value: new G0((t % 2) * 0.5, 0.5 - Math.floor(t / 2) * 0.5) },
          uCur: { value: new Ot(...s) },
        },
      });
    }
    return this.lcdM[e];
  }
  screenMat() {
    return (
      this.scr ||
        (this.scr = new Pt({
          vertexShader: N0,
          fragmentShader: po,
          uniforms: { uMap: { value: Y0() }, uTime: this.L.shared.uTime, uOn: { value: 1 }, uFog: this.L.shared.uFog },
        })),
      this.scr
    );
  }
  build(e) {
    const t = this.L,
      s = e.i0 + "," + e.j0,
      o = c0[e.type],
      a = t.furniture,
      i = xo(e, o, a ? (S) => a.has(S) : void 0, { gnome: !!a && this.isGnome(e) }),
      n = new Et(),
      r = [],
      c = [],
      h = [],
      u = t.chunks.map.get(Math.floor(e.i0 / 16) + "," + Math.floor(e.j0 / 16)),
      d = u ? u.roomAmb.get(s) : void 0,
      f = d || t.chunks.ambientAt((e.i0 + e.w / 2) * w, (e.j0 + e.h / 2) * w),
      p = u ? u.mains : 1,
      v = [f[0] + 3e-4, f[1] + 3e-4, f[2] + 3e-4],
      m = { value: p },
      g = (e.i0 + e.w / 2) * w,
      M = (e.j0 + e.h / 2) * w,
      y = (S, U) => {
        const I = t.mats.propX(S, U).clone();
        return (
          (I.uniforms.uL = t.shared.uL),
          (I.uniforms.uLC = t.shared.uLC),
          (I.uniforms.uFog = t.shared.uFog),
          (I.uniforms.uHaze = t.shared.uHaze),
          (I.uniforms.uMainsG = m),
          I.uniforms.uAmb.value.set(...v),
          r.push(I),
          I
        );
      };
    for (const S of ["paint", "metal", "fabric", "paint2"]) {
      const U = i.parts.filter((O) => O.m === S);
      if (!U.length) continue;
      const I = we(
        U.map((O) => O.g),
        !1,
      );
      I.computeBoundingSphere();
      for (const O of U) O.g.dispose();
      n.add(new $(I, y(S === "metal" ? "room_metal" : S === "fabric" ? "cloth" : "svc_paint", { tint: !0, weave: S === "fabric" })));
    }
    for (const S of i.screens) {
      const U = new $(new zt(0.29, 0.22), this.screenMat());
      (U.position.set(S.x, S.y, S.z), (U.rotation.y = S.ry), n.add(U));
    }
    if (a && i.models.length) {
      const S = new Map(),
        U = (I) => {
          let O = S.get(I);
          return (O || ((O = t.mats.roomCopy(t.mats.propT(I, a.models.get(I).maps), v, m)), S.set(I, O), r.push(O)), O);
        };
      for (const I of i.models) {
        const O = I.piece ? a.piece(I.m, U(I.m.split(".")[0])) : a.make(I.m, U(I.m), I.m === "laptop" ? { "laptop.lcd": this.lcdMat(I.page || 0) } : {});
        if (
          (O.position.set(I.x, I.y, I.z),
          O.rotation.set(I.rx || 0, I.ry, 0, "YXZ"),
          I.slide &&
            I.slide.forEach((A, E) => {
              const z = O.getObjectByName("desk.d" + (E + 1));
              z && A && (z.position.z += A);
            }),
          I.lid)
        ) {
          const A = O.getObjectByName("mcrate.lid");
          A && (A.rotation.x = -I.lid);
        }
        if (I.m === "walkman") {
          const A = O.getObjectByName("walkman.tape");
          A && (I.tape ? A.position.set(0.088, 0, -0.014) : A.removeFromParent());
        }
        if ((I.m === "gnome" && c.push({ o: O, unseen: 0 }), I.m === "rocker")) {
          const A = new Et(),
            E = O.children[0];
          (A.position.set(0, e0, s0), O.add(A), A.add(E), E.position.set(0, -e0, -s0), h.push({ piv: A, x: I.x, z: I.z, t: -1, amp: 0, th: 0, v: 0 }));
        }
        (O.traverse((A) => {
          A.userData.shared = !0;
        }),
          n.add(O));
      }
    }
    const R = [],
      q = i.pics.length ? y("paper", { map: Z0() }) : null,
      G = i.pics.length ? y("svc_paint", { tint: !0 }) : null;
    for (const S of i.pics) {
      const U = new zt(S.w, S.h),
        I = U.attributes.uv,
        O = I0(S.k);
      for (let F = 0; F < I.count; F++) I.setXY(F, O[0] + I.getX(F) * O[2], O[1] + I.getY(F) * O[3]);
      const A = new $(U, q);
      (A.position.set(S.x, S.y, S.z), A.rotation.set(0, S.ry, 0), A.rotateX(S.rx), A.translateZ(0.022), n.add(A));
      const E = [],
        z = 0.045,
        P = S.k % 3 === 0 ? [0.4, 0.31, 0.15] : [0.18, 0.12, 0.08];
      for (const [F, N, b, x] of [
        [S.w + z * 2, z, 0, S.h / 2 + z / 2],
        [S.w + z * 2, z, 0, -S.h / 2 - z / 2],
        [z, S.h, S.w / 2 + z / 2, 0],
        [z, S.h, -S.w / 2 - z / 2, 0],
      ]) {
        const k = new st(F, N, 0.035).toNonIndexed();
        (k.deleteAttribute("uv"), k.translate(b, x, 0.012));
        const _ = new Float32Array(k.attributes.position.count * 3);
        for (let L = 0; L < _.length; L += 3) _.set(P, L);
        (k.setAttribute("tint", new et(_, 3)), E.push(k));
      }
      const T = new $(we(E, !1), G);
      (T.position.copy(A.position), T.quaternion.copy(A.quaternion), T.translateZ(-0.022), n.add(T), R.push({ mesh: A, k: S.k, unseen: 0, seen: !1 }));
    }
    t.scene.add(n);
    for (const S of i.boxes) t.host.rig.extra.push(S);
    this.built.set(s, { key: s, mu: m, cx: g, cz: M, group: n, boxes: i.boxes, mats: r, pics: R, gnomes: c, rocks: h });
  }
  drop(e) {
    (this.L.scene.remove(e.group),
      e.group.traverse((t) => {
        const s = t;
        s.isMesh && !s.userData.shared && s.geometry.dispose();
      }));
    for (const t of e.mats) t.dispose();
    for (const t of e.boxes) {
      const s = this.L.host.rig.extra.indexOf(t);
      s >= 0 && this.L.host.rig.extra.splice(s, 1);
    }
    this.built.delete(e.key);
  }
  update(e) {
    const t = this.L,
      s = t.host.out,
      o = 26;
    for (const a of this.built.values()) a.mu.value = t.mainsAt(a.cx, a.cz);
    if ((this.scr && (this.scr.uniforms.uOn.value = t.mains), t.host.frames % 20 === 3)) {
      const a = Math.floor(s.px / w),
        i = Math.floor(s.pz / w),
        n = new Set();
      let r = null,
        c = 1 / 0;
      for (const h of t.world.roomsNear(a - o, i - o, a + o, i + o)) {
        const u = h.i0 + "," + h.j0;
        if ((n.add(u), this.built.has(u))) continue;
        const d = t.chunks.map.get(Math.floor(h.i0 / 16) + "," + Math.floor(h.j0 / 16));
        if (!d || !d.ready) continue;
        const f = (h.i0 + h.w / 2 - a) ** 2 + (h.j0 + h.h / 2 - i) ** 2;
        f < c && ((c = f), (r = h));
      }
      r && this.build(r);
      for (const h of [...this.built.values()]) n.has(h.key) || this.drop(h);
    }
    for (const a of this.built.values())
      for (const i of a.gnomes) {
        const n = i.o.position;
        if (this.canSee(n.x, 0.32, n.z, 0.42)) {
          i.unseen = 0;
          continue;
        }
        if (((i.unseen += e), i.unseen < 0.3)) continue;
        const r = Math.atan2(s.px - n.x, s.pz - n.z);
        Math.abs(wo(r - i.o.rotation.y)) > 0.03 && ((i.o.rotation.y = r), this.stats.gnomeTurns++);
      }
    for (const a of this.built.values())
      for (const i of a.rocks) {
        if (i.t < 0)
          if (Math.hypot(s.px - i.x, s.pz - i.z) < 6 && !this.canSee(i.x, 0.55, i.z, 0.6))
            ((i.t = 0), (i.amp = 0.1 + Math.random() * 0.05), this.stats.rocked++);
          else continue;
        if (i.t > 30) continue;
        i.t += e;
        const n = i.t > 30 ? 0 : i.amp * Math.exp(-i.t / 5) * Math.cos((i.t * 2 * Math.PI) / 1.55),
          r = n - i.th;
        if (i.v !== 0 && Math.sign(r) !== Math.sign(i.v) && Math.abs(n) > 0.012 && t.host.audio.live) {
          const c = Math.floor(Math.random() * 4);
          (t.host.audio.shot("l1_creak" + c, i.x, 0.45, i.z, Math.min(1, Math.abs(n) / 0.12) * 0.55, 0.92 + Math.random() * 0.16, 0.5, 9e3),
            this.stats.creaks++);
        }
        ((i.th = n), (i.v = r), (i.piv.rotation.x = n), (i.piv.position.z = s0 + e0 * n));
      }
    for (const a of this.built.values())
      for (const i of a.pics) {
        const n = i.mesh.getWorldPosition(new Y());
        t.sees(n.x, n.y + 0.05, n.z) && this.inView(n)
          ? (i.unseen > 25 && i.seen && Math.random() < 0.35, (i.unseen = 0), (i.seen = !0))
          : ((i.unseen += e), i.seen && i.unseen > 12 && Math.random() < e * 0.04 && (this.swap(i), (i.seen = !1)));
      }
  }
  sph = new Ve();
  canSee(e, t, s, o) {
    if (!this.L.seesPast(e, t, s)) return !1;
    const a = this.L.host.camera;
    return (
      this.pm.multiplyMatrices(a.projectionMatrix, a.matrixWorldInverse),
      this.fr.setFromProjectionMatrix(this.pm),
      this.sph.center.set(e, t, s),
      (this.sph.radius = o),
      this.fr.intersectsSphere(this.sph)
    );
  }
  fr = new O0();
  pm = new Ke();
  inView(e) {
    const t = this.L.host.camera;
    return (this.pm.multiplyMatrices(t.projectionMatrix, t.matrixWorldInverse), this.fr.setFromProjectionMatrix(this.pm), this.fr.containsPoint(e));
  }
  swap(e) {
    const t = (e.k + 1 + Math.floor(Math.random() * (xe - 1))) % xe,
      s = I0(t),
      o = e.mesh.geometry.attributes.uv;
    for (let a = 0; a < o.count; a++) {
      const i = a % 2,
        n = 1 - Math.floor(a / 2);
      o.setXY(a, s[0] + i * s[2], s[1] + n * s[3]);
    }
    ((o.needsUpdate = !0), (e.k = t), this.swaps++);
  }
  dispose() {
    for (const e of [...this.built.values()]) this.drop(e);
    this.scr && this.scr.dispose();
    for (const e of this.lcdM) e && e.dispose();
    this.lcdM = [];
  }
}
const Mo = "varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
  yo = `uniform float uOn; uniform vec4 uFog; varying vec3 vP;
void main(){ vec3 c = vec3(1.0, 0.05, 0.02) * (0.004 + 0.55 * uOn); float d = length(vP - cameraPosition); c = mix(c, uFog.rgb, smoothstep(uFog.w * 0.45, uFog.w, d)); gl_FragColor = vec4(c, 1.0); }`;
function ts(l) {
  return new Pt({ vertexShader: Mo, fragmentShader: yo, uniforms: { uOn: { value: 0 }, uFog: l } });
}
const pe = (l, e, t) => {
    let s = Math.imul(l | 0, 374761393) ^ Math.imul(e | 0, 668265263) ^ Math.imul(t | 0, 1274126177);
    return ((s = Math.imul(s ^ (s >>> 13), 1274126177)), (s ^= s >>> 16), (s >>> 0) / 4294967296);
  },
  R0 = (l) => {
    for (; l > Math.PI;) l -= 2 * Math.PI;
    for (; l < -Math.PI;) l += 2 * Math.PI;
    return l;
  },
  ko = (l, e, t) => {
    const s = Math.min(1, Math.max(0, (t - l) / (e - l)));
    return s * s * (3 - 2 * s);
  },
  a0 = { cam: { drop: 0.27, tilt: 0.3, led: [0.045, 0.05, 0.22] }, cam2: { drop: 0.2, tilt: 0.24, led: [0.036, 0.062, 0.184] } };
class zo {
  constructor(e) {
    this.L = e;
  }
  L;
  list = new Map();
  log = [];
  wanted() {
    const e = this.L,
      t = e.region,
      s = e.host.out,
      o = new Map(),
      a = e.furniture.has("cam2");
    for (let i = t.j0; i <= t.j0 + t.h; i++)
      for (let n = t.i0; n <= t.i0 + t.w; n++) {
        const r = Te(t, n, i);
        if (r < 2 || pe(n, i, 7) > 0.072) continue;
        const c = n * w,
          h = i * w;
        if ((c - s.px) ** 2 + (h - s.pz) ** 2 > 900) continue;
        const u = Math.floor(pe(n, i, 8) * 4);
        for (let d = 0; d < 4; d++) {
          const f = (u + d) % 4,
            p = f === 0 ? 1 : f === 1 ? -1 : 0,
            v = f === 2 ? 1 : f === 3 ? -1 : 0,
            m = Le(r) / 2;
          let g = !0;
          for (const R of [1.2, 2.6, 4])
            if (!tt(e.world.kind(Math.floor((c + p * (m + R)) / w), Math.floor((h + v * (m + R)) / w)))) {
              g = !1;
              break;
            }
          if (!g) continue;
          const M = e.ceilAt(c + p * (m + 0.5), h + v * (m + 0.5)),
            y = a && pe(n, i, 11) < 0.5 ? "cam2" : "cam";
          o.set(n + "," + i, {
            m: y,
            x: c + p * m,
            y: Math.min(2.75 + 0.27 - a0[y].drop, M - B0(M) - a0[y].drop),
            z: h + v * m,
            ry: Math.atan2(p, v),
            rest: (pe(n, i, 9) - 0.5) * 1.1,
            phase: pe(n, i, 10) * 50,
          });
          break;
        }
      }
    return o;
  }
  build(e, t) {
    const s = this.L,
      o = s.furniture,
      a = a0[t.m],
      i = o.models.get(t.m),
      n = s.chunks.ambientAt(t.x + Math.sin(t.ry) * 0.8, t.z + Math.cos(t.ry) * 0.8),
      r = { value: s.mainsAt(t.x, t.z) },
      c = s.mats.roomCopy(s.mats.propT(t.m, i.maps), [n[0] + 4e-4, n[1] + 4e-4, n[2] + 4e-4], r),
      h = o.make(t.m, c),
      u = h.getObjectByName(t.m + ".head");
    ((u.rotation.order = "YXZ"), (u.rotation.x = a.tilt), (u.rotation.y = t.rest));
    const d = ts(s.shared.uFog),
      f = new $(new Xe(0.0055, 8, 6), d);
    (f.position.set(...a.led),
      u.add(f),
      h.position.set(t.x, t.y, t.z),
      (h.rotation.y = t.ry),
      h.traverse((p) => {
        p.userData.shared = p !== f;
      }),
      s.scene.add(h),
      this.list.set(e, {
        key: e,
        g: h,
        head: u,
        led: d,
        mat: c,
        mu: r,
        x: t.x,
        y: t.y,
        z: t.z,
        ry: t.ry,
        rest: t.rest,
        phase: t.phase,
        pan: t.rest,
        seen: 0,
        lost: 0,
        tracking: !1,
        servo: -9,
        moving: !1,
      }));
  }
  drop(e) {
    (this.L.scene.remove(e.g),
      e.mat.dispose(),
      e.led.dispose(),
      e.g.traverse((t) => {
        const s = t;
        s.isMesh && !t.userData.shared && s.geometry.dispose();
      }),
      this.list.delete(e.key));
  }
  update(e) {
    const t = this.L,
      s = t.host,
      o = s.out,
      a = s.t;
    if (!(!t.furniture || !t.furniture.has("cam"))) {
      if (s.frames % 20 === 9) {
        const i = this.wanted();
        for (const [n, r] of i) this.list.has(n) || this.build(n, r);
        for (const n of [...this.list.values()]) i.has(n.key) || this.drop(n);
      }
      for (const i of this.list.values()) {
        const n = t.mainsAt(i.x, i.z);
        if (((i.mu.value = n), n < 0.35)) {
          ((i.led.uniforms.uOn.value = 0), (i.tracking = !1), (i.seen = 0));
          continue;
        }
        const r = o.px - i.x,
          c = o.pz - i.z,
          h = Math.hypot(r, c),
          u = R0(Math.atan2(r, c) - i.ry);
        (h < 15 && h > 0.8 && Math.abs(u) < 1.4 && t.sees(i.x + Math.sin(i.ry) * 0.3, i.y, i.z + Math.cos(i.ry) * 0.3)
          ? ((i.seen += e), (i.lost = 0))
          : ((i.lost += e), i.lost > 4 && (i.seen = 0)),
          !i.tracking && i.seen > 0.9 && i.lost === 0 && ((i.tracking = !0), this.log.push({ t: +a.toFixed(2), what: "camera " + i.key + " follows you" })),
          i.tracking && i.lost > 3.5 && ((i.tracking = !1), (i.seen = 0), this.log.push({ t: +a.toFixed(2), what: "camera " + i.key + " lost you" })));
        const f = Math.sin(a * 0.21 + i.phase),
          p = Math.sign(f) * ko(0.15, 0.75, Math.abs(f)),
          v = i.tracking ? Math.max(-1.25, Math.min(1.25, u)) : i.rest + 0.65 * p,
          m = R0(v - i.pan),
          g = i.tracking ? 0.85 : 0.22,
          M = Math.max(-g * e, Math.min(g * e, m * Math.min(1, e * 6)));
        ((i.pan += M), (i.head.rotation.y = i.pan));
        const y = Math.abs(M) > e * 0.3;
        (y &&
          !i.moving &&
          a - i.servo > 2.2 &&
          h < 18 &&
          s.audio.live &&
          ((i.servo = a), s.audio.shot("zoom", i.x, i.y, i.z, i.tracking ? 0.32 : 0.16, i.tracking ? 1.32 : 1.12, 0.3, 5200, 1.2, 1.2)),
          (i.moving = y),
          (i.led.uniforms.uOn.value = i.tracking || (a * 0.5 + i.phase) % 1 < 0.07 ? 1 : 0));
      }
    }
  }
  groups() {
    return [...this.list.values()].map((e) => e.g);
  }
  dispose() {
    for (const e of [...this.list.values()]) this.drop(e);
  }
}
const Lt = Ct * w,
  At = 24,
  n0 = (l, e, t) => Math.max(e, Math.min(t, l));
class Lo {
  constructor(e, t) {
    ((this.host = e),
      (this.seed = t),
      (this.ov = { seed: t ^ 124897, edges: [] }),
      (this.world = new ps(this.ov)),
      (this.shared.uSmooth.value = e.mats.tex.smooth),
      (this.shared.uNoise.value = e.mats.tex.noise),
      (this.mats = new Is(this.shared)),
      this.mats.build(),
      (this.models = Hs()),
      (this.scene.background = new ls(0, 0, 0)),
      (this.scene.matrixWorldAutoUpdate = !0),
      this.buildLeafParts(),
      (this.audio1 = new A0(this)),
      (this.crates = new Ks(this)),
      (this.lockedDoor = [(le * W + 25) * w, (ye + 1) * w]),
      this.buildDrops());
  }
  host;
  seed;
  world;
  ov;
  scene = new V0();
  shared = gs();
  mats;
  models;
  chunks;
  ready = !1;
  active = !1;
  region;
  t = 0;
  metres = 0;
  lightCtl = new Map();
  fl = new Map();
  mains = 1;
  mainsWant = 1;
  dir = null;
  audio1 = null;
  crates = null;
  lockedDoor = null;
  drops = { n: 0, landed: 0 };
  meg = null;
  rooms = null;
  furniture = null;
  cams = null;
  exitEdge = null;
  exitPlaced = !1;
  flSm = new Map();
  sweep = [];
  rci = 1e9;
  rcj = 1e9;
  regionDirty = !0;
  rw = null;
  rwId = 0;
  rwWant = 0;
  regionGen = 0;
  lsel = [];
  lseld = new Float64Array(St);
  leaves = new Map();
  doorSnd = { w: "", t: -9, x: 0, z: 0 };
  leafGeo = {};
  leafMat = {};
  plan = { ray: (e, t, s, o, a) => this.rayDist(e, t, s, o, a), collide: (e) => this.collide(e), ceil: (e, t) => this.ceilAt(e, t) };
  async prepare() {
    const e = Math.max(1, Math.min(3, (navigator.hardwareConcurrency || 4) - 1));
    ((this.chunks = new qs(this.scene, this.mats, this.models, this.ov, e)), (this.chunks.onDrop = (n) => this.dropLeaves(n)));
    const t = this.world.landing();
    this.chunks.update(t.x, t.z);
    const s = this.findExit(),
      o = A0.load(this.host.base + "l1/audio/", this.host.audio).catch((n) => {
        console.warn("[level1] no level 1 sound", n);
      }),
      a = v0
        .load(this.host.base + "l1/models/props1.glb", Math.min(8, this.host.renderer.capabilities.getMaxAnisotropy()))
        .then((n) => {
          this.host.disposed ? n.dispose() : (this.furniture = n);
        })
        .catch((n) => {
          console.warn("[level1] no furniture models, the rooms get the old furniture", n);
        });
    (await new Promise((n, r) => {
      const c = setInterval(() => {
        this.host.disposed
          ? (clearInterval(c), r(new Error("level1: disposed while baking")))
          : this.chunks.readyAround(t.x, t.z, 1) && (clearInterval(c), n());
      }, 60);
    }),
      await o,
      await s,
      await a);
    for (const n of [Z0, Y0, J0, m0]) {
      if (this.host.disposed) break;
      (n(), await new Promise((r) => setTimeout(r, 0)));
    }
    const i = [];
    if (this.furniture) {
      const n = this.furniture;
      await n.warm(this.host.renderer, () => this.host.disposed);
      const r = n.models.get("box");
      if (r && r.maps) {
        const d = new $(r.parts[0].geo, this.mats.roomCopy(this.mats.propT("box", r.maps), [0.1, 0.1, 0.1], { value: 1 }));
        ((d.visible = !1), i.push(d));
      }
      this.rooms || (this.rooms = new D0(this));
      const c = new $(new zt(0.1, 0.1), this.rooms.lcdMat());
      ((c.visible = !1), i.push(c));
      const h = new $(new zt(0.1, 0.1), ts(this.shared.uFog));
      ((h.visible = !1), i.push(h));
      const u = this.doorModel();
      if (u) {
        const d = new $(this.withAmb(u.frame, 1, [0.1, 0.1, 0.1], [0.1, 0.1, 0.1]), u.mat);
        ((d.visible = !1), i.push(d));
      }
    }
    for (const n of i) this.scene.add(n);
    try {
      await this.host.renderer.compileAsync(this.scene, this.host.camera);
    } catch {}
    for (const n of i) {
      this.scene.remove(n);
      const r = n;
      ((r.geometry.type === "PlaneGeometry" || r.geometry.attributes.vamb) && r.geometry.dispose(),
        (!this.rooms || r.material !== this.rooms.lcdMat()) && !("VAMB" in (r.material.defines || {})) && r.material.dispose());
    }
    if (this.furniture && !this.host.disposed) {
      const n = this.furniture;
      try {
        n.upload(this.host.renderer, this.host.camera, (r) => this.mats.propT(r, n.models.get(r).maps));
      } catch {}
    }
    this.ready = !0;
  }
  findExit() {
    return new Promise((e) => {
      let t;
      try {
        t = new Worker(new URL("" + new URL("bake-BhlzaEsy.js", import.meta.url).href, import.meta.url), { type: "module" });
      } catch {
        e();
        return;
      }
      const s = this.world.landing(),
        o = () => {
          try {
            t.terminate();
          } catch {}
          e();
        };
      ((t.onmessage = (a) => {
        const i = a.data.exit;
        if (i) {
          const [n, r, c, h, u] = i;
          ((this.exitEdge = [n, r, c, h, u]),
            this.ov.edges.push([n, r, c, ae]),
            this.world.setOverrides(this.ov),
            this.chunks && ((this.chunks.ov = this.ov), this.chunks.invalidate(n - 9, r - 9, n + 9, r + 9)),
            (this.regionDirty = !0));
        }
        o();
      }),
        (t.onerror = () => o()),
        setTimeout(o, 2e4),
        t.postMessage({ kind: "exit", ov: this.ov, si: Math.floor(s.x / w), sj: Math.floor(s.z / w) }));
    });
  }
  placeExit() {
    const e = this.exitEdge;
    if (!e || this.exitPlaced) return;
    const [t, s, o, a, i] = e,
      n = this.host.door,
      r = o === 0 ? (t + 0.5) * w : t * w,
      c = o === 0 ? s * w : (s + 0.5) * w,
      h = this.chunks.map.get(Math.floor(t / Ct) + "," + Math.floor(s / Ct)),
      u = this.chunks.map.get(Math.floor((r + a * 0.6) / Lt) + "," + Math.floor((c + i * 0.6) / Lt));
    if (!h || !h.ready || !u || !u.ready) return;
    (n.useLights(this.shared), this.scene.add(n.group), n.placeAt(r, c, a, i, o, Tt), (this.exitPlaced = !0));
    const d = this.chunks.ambientAt(r + a * 0.6, c + i * 0.6);
    n.setAmb([d[0] + 5e-4, d[1] + 5e-4, d[2] + 5e-4]);
  }
  enter(e = {}) {
    const t = this.world.landing(),
      s = this.host.rig;
    ((s.x = e.x ?? t.x),
      (s.z = e.z ?? t.z),
      (s.vx = s.vz = 0),
      e.yaw,
      (s.yaw = s.yawT = e.yaw ?? t.yaw),
      (s.wy = 0),
      (s.extra = []),
      (s.plan = this.plan),
      (this.host.camera.far = 100),
      this.host.camera.updateProjectionMatrix(),
      (this.host.post.target = 0.17),
      (this.host.post.awb = 0.6),
      (this.active = !0),
      (this.regionDirty = !0),
      this.refreshRegion(),
      (this.dir = new js(this)),
      this.meg || (this.meg = new Js(this)),
      this.rooms || (this.rooms = new D0(this)),
      this.cams || (this.cams = new zo(this)),
      this.audio1 && this.audio1.start());
  }
  refreshRegion() {
    const e = Math.floor(this.host.rig.x / w),
      t = Math.floor(this.host.rig.z / w);
    ((this.rci = e),
      (this.rcj = t),
      (this.regionDirty = !1),
      this.regionGen++,
      (this.rwWant = 0),
      (this.region = this.world.region(e - At, t - At, 2 * At, 2 * At)));
  }
  requestRegion(e, t) {
    if (!this.rw) {
      try {
        this.rw = new Worker(new URL("" + new URL("bake-BhlzaEsy.js", import.meta.url).href, import.meta.url), { type: "module" });
      } catch {
        this.rw = null;
        return;
      }
      ((this.rw.onmessage = (s) => {
        const o = s.data;
        o.id === this.rwWant &&
          ((this.rwWant = 0),
          !(!o.region || o.gen !== this.regionGen || this.regionDirty) &&
            ((this.region = o.region), (this.rci = o.region.i0 + At), (this.rcj = o.region.j0 + At)));
      }),
        (this.rw.onerror = () => {
          (this.rw && this.rw.terminate(), (this.rw = null), (this.rwWant = 0));
        }));
    }
    ((this.rwWant = ++this.rwId),
      this.rw.postMessage({ kind: "region", id: this.rwWant, gen: this.regionGen, ov: this.ov, i0: e - At, j0: t - At, w: 2 * At, h: 2 * At }));
  }
  ceilAt(e, t) {
    return d0(this.region, Math.floor(e / w), Math.floor(t / w)) || He;
  }
  rayDist(e, t, s, o, a) {
    const i = this.region;
    let n = Math.floor(e / w),
      r = Math.floor(t / w);
    const c = s > 0 ? 1 : -1,
      h = o > 0 ? 1 : -1;
    let u = s !== 0 ? ((n + (c > 0 ? 1 : 0)) * w - e) / s : 1 / 0,
      d = o !== 0 ? ((r + (h > 0 ? 1 : 0)) * w - t) / o : 1 / 0;
    const f = s !== 0 ? w / Math.abs(s) : 1 / 0,
      p = o !== 0 ? w / Math.abs(o) : 1 / 0;
    let v = a;
    const m = (g, M) => {
      for (let y = 0; y < 2; y++)
        for (let R = 0; R < 2; R++) {
          const q = Te(i, g + y, M + R);
          if (q < 2) continue;
          const G = Le(q) / 2,
            S = (g + y) * w,
            U = (M + R) * w;
          let I = 0,
            O = a;
          if (Math.abs(s) < 1e-9) {
            if (Math.abs(e - S) > G) continue;
          } else {
            let A = (S - G - e) / s,
              E = (S + G - e) / s;
            (A > E && ([A, E] = [E, A]), (I = Math.max(I, A)), (O = Math.min(O, E)));
          }
          if (Math.abs(o) < 1e-9) {
            if (Math.abs(t - U) > G) continue;
          } else {
            let A = (U - G - t) / o,
              E = (U + G - t) / o;
            (A > E && ([A, E] = [E, A]), (I = Math.max(I, A)), (O = Math.min(O, E)));
          }
          I < O && I < v && (v = I);
        }
    };
    for (let g = 0; g < 120; g++) {
      m(n, r);
      let M, y;
      if ((u < d ? ((M = u), (y = ze(i, c > 0 ? n + 1 : n, r)), (n += c), (u += f)) : ((M = d), (y = ke(i, n, h > 0 ? r + 1 : r)), (r += h), (d += p)), M > v))
        return v;
      if (y === nt || y === Bt || (U0(y) && !this.doorOpenAt(n, r))) return Math.min(v, M);
    }
    return v;
  }
  doorOpenAt(e, t) {
    return !1;
  }
  collide(e) {
    const t = this.region,
      s = 0.27,
      o = Math.floor(e.x / w),
      a = Math.floor(e.z / w),
      i = [],
      n = Tt / 2 + 0.012,
      r = (w - (ot + 0.1)) / 2;
    for (let c = a - 1; c <= a + 2; c++)
      for (let h = o - 1; h <= o + 2; h++) {
        const u = ke(t, h, c),
          d = ze(t, h, c);
        ((u === nt || u === Bt) && i.push({ x0: h * w, z0: c * w - n, x1: (h + 1) * w, z1: c * w + n }),
          (d === nt || d === Bt) && i.push({ x0: h * w - n, z0: c * w, x1: h * w + n, z1: (c + 1) * w }),
          (u === Me || u === ae) &&
            (i.push({ x0: h * w, z0: c * w - n, x1: h * w + r, z1: c * w + n }),
            i.push({ x0: (h + 1) * w - r, z0: c * w - n, x1: (h + 1) * w, z1: c * w + n })),
          (d === Me || d === ae) &&
            (i.push({ x0: h * w - n, z0: c * w, x1: h * w + n, z1: c * w + r }),
            i.push({ x0: h * w - n, z0: (c + 1) * w - r, x1: h * w + n, z1: (c + 1) * w })),
          u === Mt && i.push({ x0: h * w, z0: c * w - n, x1: (h + 1) * w - (ot + 0.05), z1: c * w + n }),
          u === _t && i.push({ x0: h * w + ot + 0.05, z0: c * w - n, x1: (h + 1) * w, z1: c * w + n }),
          d === Mt && i.push({ x0: h * w - n, z0: c * w, x1: h * w + n, z1: (c + 1) * w - (ot + 0.05) }),
          d === _t && i.push({ x0: h * w - n, z0: c * w + ot + 0.05, x1: h * w + n, z1: (c + 1) * w }));
        const f = Te(t, h, c),
          p = f >= 2 ? Le(f) / 2 + 0.012 : f === 1 ? n : 0;
        p && i.push({ x0: h * w - p, z0: c * w - p, x1: h * w + p, z1: c * w + p });
      }
    for (const c of e.extra) i.push(c);
    for (let c = 0; c < 3; c++)
      for (const h of i) {
        const u = n0(e.x, h.x0, h.x1),
          d = n0(e.z, h.z0, h.z1);
        let f = e.x - u,
          p = e.z - d;
        const v = f * f + p * p;
        if (v >= s * s) continue;
        if (v < 1e-9) {
          const M = e.x - h.x0,
            y = h.x1 - e.x,
            R = e.z - h.z0,
            q = h.z1 - e.z,
            G = Math.min(M, y, R, q);
          G === M ? (e.x = h.x0 - s) : G === y ? (e.x = h.x1 + s) : G === R ? (e.z = h.z0 - s) : (e.z = h.z1 + s);
          continue;
        }
        const m = Math.sqrt(v);
        ((f /= m), (p /= m), (e.x = u + f * s), (e.z = d + p * s));
        const g = e.vx * f + e.vz * p;
        g < 0 && ((e.vx -= g * f), (e.vz -= g * p));
      }
  }
  sees(e, t, s) {
    const o = this.host.out,
      a = e - o.px,
      i = s - o.pz;
    return a * a + i * i > 3600 ? !1 : !te(this.region, o.px, o.py, o.pz, e, t, s);
  }
  seesPast(e, t, s) {
    const o = this.host.out,
      a = e - o.px,
      i = s - o.pz;
    return a * a + i * i > 3600 ? !1 : !te(this.region, o.px, o.py, o.pz, e, t, s, !1, !0);
  }
  buildLeafParts() {
    const e = new st(ot - 0.01, We - 0.035, 0.045);
    e.translate((ot - 0.01) / 2, (We - 0.035) / 2 + 0.01, 0);
    const t = new st(ot * 0.72, 0.045, 0.06);
    t.translate(ot * 0.5, 1, 0.055);
    const s = t.clone();
    s.translate(0, 0, -0.11);
    const o = new st(ot - 0.06, 0.25, 0.05);
    (o.translate(ot / 2, 0.15, 0),
      (this.leafGeo = {
        leaf: e,
        bar: (() => {
          const a = new qe(),
            i = t.toNonIndexed(),
            n = s.toNonIndexed(),
            r = new Float32Array([...i.attributes.position.array, ...n.attributes.position.array]),
            c = new Float32Array([...i.attributes.normal.array, ...n.attributes.normal.array]);
          return (a.setAttribute("position", new et(r, 3)), a.setAttribute("normal", new et(c, 3)), a);
        })(),
        kick: o,
      }),
      (this.leafMat = {
        leaf: this.mats.propX("grey_paint", { vamb: !0 }),
        bar: this.mats.propX("steel", { vamb: !0 }),
        kick: this.mats.propX("steel", { vamb: !0 }),
      }));
  }
  dropLeaves(e) {
    for (const t of e.doors) {
      const s = this.leaves.get(t.key);
      if (s) {
        this.scene.remove(s.mesh);
        for (const a of s.mesh.children) a.geometry.dispose();
        (s.frame && (this.scene.remove(s.frame), s.frame.geometry.dispose()), this.leaves.delete(t.key));
        const o = this.host.rig.extra.indexOf(s.box);
        o >= 0 && this.host.rig.extra.splice(o, 1);
      }
    }
  }
  doorModel() {
    const e = this.furniture;
    if (!e || !e.has("door")) return null;
    const t = e.models.get("door"),
      s = (n) => t.parts.find((r) => r.name === n),
      o = s("door"),
      a = s("door.frame"),
      i = s("door.frame2");
    return !o || !a || !i ? null : { leaf: o.geo, frame: a.geo, frame2: i.geo, mat: this.mats.propT("door", t.maps, { vamb: !0 }) };
  }
  withAmb(e, t, s, o) {
    const a = e.clone(),
      i = a.attributes.normal,
      n = new Float32Array(i.count * 3);
    for (let r = 0; r < i.count; r++) {
      const c = Math.max(0, Math.min(1, 0.5 + 0.5 * i.getZ(r) * t));
      n.set([s[0] * c + o[0] * (1 - c), s[1] * c + o[1] * (1 - c), s[2] * c + o[2] * (1 - c)], r * 3);
    }
    return (a.setAttribute("vamb", new et(n, 3)), a);
  }
  addLeaves(e) {
    for (const t of e.doors) {
      if (this.leaves.has(t.key) || t.type === ae) continue;
      const s = t.dir === 0 ? 1 : 0,
        o = t.dir === 0 ? 0 : 1,
        a = (ot + 0.1) / 2;
      let i, n, r;
      if (t.type === Mt) ((i = t.x + s * (w / 2 - ot)), (n = t.z + o * (w / 2 - ot)), (r = 1));
      else if (t.type === _t) ((i = t.x + s * (-w / 2 + ot)), (n = t.z + o * (-w / 2 + ot)), (r = -1));
      else {
        const g = t.hinge ? 1 : -1;
        ((i = t.x - s * a * g + s * 0.05 * g), (n = t.z - o * a * g + o * 0.05 * g), (r = g));
      }
      const c = new Et();
      c.position.set(i, 0, n);
      const h = t.dir === 0 ? (r > 0 ? 0 : Math.PI) : r > 0 ? -Math.PI / 2 : Math.PI / 2,
        u = Math.sign(Math.sin(h) * (t.dir === 1 ? 1 : 0) + Math.cos(h) * (t.dir === 0 ? 1 : 0)) || 1,
        d = this.doorModel();
      let f = null;
      if (d) {
        const g = new $(this.withAmb(d.leaf, u, t.amb, t.amb2), d.mat);
        if (((g.frustumCulled = !0), c.add(g), t.type !== _t)) {
          const M = t.type === Mt;
          ((f = new $(this.withAmb(M ? d.frame2 : d.frame, 1, t.amb, t.amb2), d.mat)),
            f.position.set(t.x + (M && t.dir === 0 ? w / 2 : 0), 0, t.z + (M && t.dir === 1 ? w / 2 : 0)),
            (f.rotation.y = t.dir === 0 ? 0 : Math.PI / 2),
            (f.frustumCulled = !0),
            this.scene.add(f));
        }
      } else
        for (const [g, M] of Object.entries(this.leafGeo)) {
          if (g === "bar" && t.type !== Mt && t.type !== _t && t.type !== Bt) continue;
          const y = new $(this.withAmb(M, u, t.amb, t.amb2), this.leafMat[g]);
          ((y.frustumCulled = !0), c.add(y));
        }
      const p = t.dir === 0 ? (r > 0 ? -1 : 1) : r > 0 ? 1 : -1;
      ((c.rotation.y = h), this.scene.add(c));
      const v =
        t.dir === 0
          ? { x0: t.x - w / 2, x1: t.x + w / 2, z0: t.z - 0.06, z1: t.z + 0.06 }
          : { x0: t.x - 0.06, x1: t.x + 0.06, z0: t.z - w / 2, z1: t.z + w / 2 };
      (t.type === Mt || t.type === _t) &&
        (t.dir === 0
          ? ((v.x0 = t.type === Mt ? t.x + w / 2 - (ot + 0.05) : t.x - w / 2), (v.x1 = t.type === Mt ? t.x + w / 2 : t.x - w / 2 + ot + 0.05))
          : ((v.z0 = t.type === Mt ? t.z + w / 2 - (ot + 0.05) : t.z - w / 2), (v.z1 = t.type === Mt ? t.z + w / 2 : t.z - w / 2 + ot + 0.05)));
      const m = { d: t, mesh: c, frame: f, angle: 0, vel: 0, target: 0, base: h, c: p, swing: 1, box: v, pushed: 0, locked: t.type === Bt, sndT: -9 };
      (this.host.rig.extra.push(v), this.leaves.set(t.key, m));
    }
  }
  updateDoors(e) {
    const t = this.host.rig;
    for (const s of this.leaves.values()) {
      const o = s.d,
        a = t.x - o.x,
        i = t.z - o.z;
      if (a * a + i * i > 40 && Math.abs(s.angle) < 0.01) continue;
      const r = o.dir === 0 ? 0 : 1,
        c = o.dir === 0 ? 1 : 0,
        h = a * r + i * c,
        u = Math.abs(o.dir === 0 ? a : i),
        d = (t.vx * r + t.vz * c) * -Math.sign(h);
      (!s.locked && Math.abs(h) < 0.75 && u < 1 && (d > 0.15 || Math.abs(s.angle) > 0.3)
        ? ((s.swing === 0 || Math.abs(s.angle) < 0.05) && (s.swing = h > 0 ? -1 : 1), (s.target = 1.5))
        : (Math.abs(h) > 1.4 || u > 1.6) && (s.target = 0),
        s.locked &&
          Math.abs(h) < 0.6 &&
          u < 0.8 &&
          d > 0.3 &&
          this.t - s.pushed > 1.2 &&
          ((s.pushed = this.t), this.audio1 && this.audio1.door("rattle", o.x, o.z)));
      const f = s.angle,
        p = s.target > s.angle ? 10 : 3;
      ((s.vel += ((s.target - s.angle) * p - s.vel * 5) * e), (s.angle = n0(s.angle + s.vel * e, 0, 1.58)));
      const v = (M) => this.doorSnd.w === M && this.t - this.doorSnd.t < 0.5 && Math.hypot(this.doorSnd.x - o.x, this.doorSnd.z - o.z) < 1.6,
        m = (M) => {
          ((s.sndT = this.t), !v(M) && ((this.doorSnd = { w: M, t: this.t, x: o.x, z: o.z }), this.audio1.door(M, o.x, o.z)));
        };
      (this.audio1 && f < 0.04 && s.angle >= 0.04 && s.target > 0 && this.t - s.sndT > 0.6 && m("push"),
        this.audio1 && f > 0.03 && s.angle <= 0.03 && s.vel < 0 && this.t - s.sndT > 0.6 && m("close"),
        (s.mesh.rotation.y = s.base + s.c * s.swing * s.angle));
      const g = t.extra.indexOf(s.box);
      s.angle < 0.9 ? g < 0 && t.extra.push(s.box) : g >= 0 && t.extra.splice(g, 1);
    }
  }
  armFixtures(e) {
    const t = this.ov.dyn || (this.ov.dyn = []);
    let s = 1e9,
      o = 1e9,
      a = -1e9,
      i = -1e9;
    for (const n of e) {
      const r = this.world.fixKey(n);
      (t.some((c) => c[0] === r[0] && c[1] === r[1]) || t.push(r),
        (s = Math.min(s, n.i)),
        (o = Math.min(o, n.j)),
        (a = Math.max(a, n.i)),
        (i = Math.max(i, n.j)));
    }
    return (
      this.world.setOverrides(this.ov),
      (this.chunks.ov = this.ov),
      this.chunks.invalidate(s - 9, o - 9, a + 9, i + 9),
      () => this.chunks.pending() === 0 && e.every((n) => [...this.chunks.map.values()].some((r) => r.ready && r.fk.includes(n.id)))
    );
  }
  releaseFixtures(e) {
    this.sweep.push({ keys: e.map((t) => this.world.fixKey(t)), at: this.t + 6 });
  }
  killFixture(e) {
    const t = this.world.fixKey(e);
    ((this.ov.dead = this.ov.dead || []),
      this.ov.dead.push(t),
      this.ov.dead.length > 60 && this.ov.dead.shift(),
      this.sweep.push({ keys: [t], at: this.t + 6 }));
  }
  doSweep() {
    for (let e = this.sweep.length - 1; e >= 0; e--) {
      const t = this.sweep[e];
      if (this.t < t.at || this.chunks.pending() > 0) continue;
      this.sweep.splice(e, 1);
      const s = this.ov.dyn || [];
      let o = 1e9,
        a = 1e9,
        i = -1e9,
        n = -1e9;
      for (const r of t.keys) {
        const c = s.findIndex((d) => d[0] === r[0] && d[1] === r[1]);
        c >= 0 && s.splice(c, 1);
        const h = Math.floor(r[0] / 10 / w),
          u = Math.floor(r[1] / 10 / w);
        ((o = Math.min(o, h)), (a = Math.min(a, u)), (i = Math.max(i, h)), (n = Math.max(n, u)));
        for (const d of this.chunks.map.values())
          for (const f of d.fixtures) this.world.fixKey(f)[0] === r[0] && this.world.fixKey(f)[1] === r[1] && this.lightCtl.delete(f.id);
      }
      (this.world.setOverrides(this.ov), (this.chunks.ov = this.ov), this.chunks.invalidate(o - 9, a - 9, i + 9, n + 9));
    }
  }
  flick(e, t) {
    const s = (r) => {
        const c = Math.sin(r * 127.1 + 311.7) * 43758.5453;
        return c - Math.floor(c);
      },
      o = (e >>> 0) % 997,
      a = Math.floor(t * 5 + o),
      i = s(a * 7.13 + o),
      n = Math.sin(t * 0.31 + o);
    return n > 0.2 ? (i < 0.07 ? 0.45 : 1) : n > -0.35 ? (i < 0.4 ? 0.3 + 0.4 * s(a * 3.7 + o) : 1) : i < 0.14 ? 0.85 : 0.22;
  }
  mainsAt(e, t) {
    const s = this.chunks.map.get(Math.floor(e / Lt) + "," + Math.floor(t / Lt));
    return s && s.ready ? s.mains : this.mains;
  }
  nearPud = [];
  nearLeak = [];
  leakN = new Map();
  dropMesh;
  dropMat;
  live = [];
  wetAt(e, t) {
    let s = 0;
    const o = Math.floor(e / Lt),
      a = Math.floor(t / Lt);
    for (let i = a - 1; i <= a + 1; i++)
      for (let n = o - 1; n <= o + 1; n++) {
        const r = this.chunks?.map.get(n + "," + i);
        if (!(!r || !r.ready))
          for (const c of r.puddles) {
            const h = Math.hypot(e - c.x, t - c.z);
            if (h > c.r * 1.1) continue;
            const u = Math.min(1, Math.max(0, (c.r * 1.05 - h) / (c.r * 0.3)));
            s = Math.max(s, u * u * (3 - 2 * u));
          }
      }
    return s;
  }
  buildDrops() {
    const e = new st(0.005, 0.045, 0.005);
    ((this.dropMat = this.mats.propX("plastic_clear").clone()),
      (this.dropMat.uniforms.uL = this.shared.uL),
      (this.dropMat.uniforms.uLC = this.shared.uLC),
      (this.dropMat.uniforms.uFog = this.shared.uFog),
      (this.dropMat.uniforms.uHaze = this.shared.uHaze),
      (this.dropMat.uniforms.uMainsG = this.mats.uMainsG),
      this.dropMat.uniforms.uAmb.value.set(0.5, 0.5, 0.5),
      (this.dropMesh = new l0(e, this.dropMat, 24)),
      (this.dropMesh.count = 0),
      (this.dropMesh.frustumCulled = !1),
      this.scene.add(this.dropMesh));
  }
  water(e) {
    const t = this.host.out,
      s = this.shared.uPud.value;
    if (this.host.frames % 6 === 0) {
      const c = [],
        h = [];
      for (const u of this.chunks.map.values())
        if (u.ready) {
          for (const d of u.puddles) (d.x - t.px) ** 2 + (d.z - t.pz) ** 2 < 1156 && c.push(d);
          for (const d of u.leaks) (d.x - t.px) ** 2 + (d.z - t.pz) ** 2 < 576 && h.push(d);
        }
      (c.sort((u, d) => (u.x - t.px) ** 2 + (u.z - t.pz) ** 2 - ((d.x - t.px) ** 2 + (d.z - t.pz) ** 2)), (this.nearPud = c.slice(0, Ue)), (this.nearLeak = h));
      for (let u = 0; u < Ue; u++) {
        const d = this.nearPud[u];
        d ? s[u].set(d.x, d.z, d.r, d.seed) : s[u].set(0, 0, 0, 0);
      }
      this.shared.uPudN.value = this.nearPud.length;
    }
    const o = this.audio1 ? this.audio1.dripMul : 1;
    for (const c of this.nearLeak) {
      const h = Math.floor((this.t * o) / c.period + c.phase),
        u = this.leakN.get(c.id);
      (this.leakN.set(c.id, h),
        u !== void 0 &&
          h !== u &&
          this.live.length < 24 &&
          (this.live.push({ x: c.x, y: c.y, z: c.z, vy: 0, wet: this.wetAt(c.x, c.z) > 0.25 }), this.drops.n++));
    }
    this.leakN.size > 400 && this.leakN.clear();
    const a = new Ke(),
      i = new q0(),
      n = new Y(),
      r = new Y();
    for (let c = this.live.length - 1; c >= 0; c--) {
      const h = this.live[c];
      ((h.vy -= 9.8 * e),
        (h.y += h.vy * e),
        h.y <= 0.004 && (this.audio1 && this.audio1.drip(h.x, 0, h.z, h.wet), this.live.splice(c, 1), this.drops.landed++));
    }
    for (let c = 0; c < this.live.length; c++) {
      const h = this.live[c];
      (n.set(h.x, h.y + 0.02, h.z), r.set(1, 1 + Math.min(4, -h.vy * 0.25), 1), a.compose(n, i, r), this.dropMesh.setMatrixAt(c, a));
    }
    if (((this.dropMesh.count = this.live.length), this.live.length)) {
      this.dropMesh.instanceMatrix.needsUpdate = !0;
      const c = this.chunks.ambientAt(t.px, t.pz);
      this.dropMat.uniforms.uAmb.value.set(c[0] * 1.6 + 0.02, c[1] * 1.6 + 0.02, c[2] * 1.6 + 0.02);
    }
  }
  reflRT = null;
  reflFrames = 0;
  reflect() {
    const e = this.host,
      t = e.out,
      s = this.nearPud[0],
      o = e.quality < 1;
    if (!(!!s && Math.hypot(s.x - t.px, s.z - t.pz) < 15 + s.r && !e.norender)) {
      this.shared.uReflOn.value = 0;
      return;
    }
    if (this.reflRT && e.frames % (o ? 3 : 2) !== 0) {
      this.shared.uReflOn.value = 1;
      return;
    }
    const i = Math.round(e.post.SW / (o ? 3 : 2)),
      n = Math.round(e.post.SH / (o ? 3 : 2));
    (!this.reflRT || this.reflRT.width !== i || this.reflRT.height !== n) &&
      (this.reflRT && this.reflRT.dispose(), (this.reflRT = new H0(i, n, { type: Oe, depthBuffer: !0, minFilter: r0, magFilter: r0, generateMipmaps: !1 })));
    const r = e.renderer,
      c = r.getRenderTarget(),
      h = this.shared.uL.value;
    for (const d of h) d.y = -d.y;
    ((this.shared.uMirror.value = -1), (this.shared.uReflOn.value = 0), (this.shared.uRefl.value = null));
    const u = [];
    for (const d of this.chunks.map.values())
      if (!(!d.group || !d.group.visible)) {
        if (Math.hypot((d.cx + 0.5) * Lt - t.px, (d.cz + 0.5) * Lt - t.pz) > 30 + Lt * 0.7) {
          ((d.group.visible = !1), u.push(d.group));
          continue;
        }
        for (const f of d.svcMats.length ? d.group.children : []) f.userData.far && f.visible && ((f.visible = !1), u.push(f));
      }
    for (const d of [
      this.rooms ? [...this.rooms.built.values()].map((f) => f.group) : [],
      this.crates ? this.crates.list.map((f) => f.g) : [],
      this.meg ? [this.meg.group] : [],
      this.cams ? this.cams.groups() : [],
    ].flat())
      d.visible && ((d.visible = !1), u.push(d));
    ((this.scene.scale.y = -1),
      this.scene.updateMatrixWorld(!0),
      r.setRenderTarget(this.reflRT),
      r.clear(),
      r.render(this.scene, e.camera),
      r.setRenderTarget(c),
      (this.scene.scale.y = 1),
      this.scene.updateMatrixWorld(!0));
    for (const d of u) d.visible = !0;
    for (const d of h) d.y = -d.y;
    ((this.shared.uMirror.value = 1),
      (this.shared.uReflOn.value = 1),
      (this.shared.uRefl.value = this.reflRT.texture),
      this.shared.uView.value.set(e.post.SW, e.post.SH),
      this.reflFrames++);
  }
  frame(e, t = !1) {
    const s = this.host,
      o = s.rig,
      a = s.out;
    this.t += e;
    const i = Math.floor(o.x / w),
      n = Math.floor(o.z / w);
    {
      const m = Math.max(Math.abs(i - this.rci), Math.abs(n - this.rcj));
      this.regionDirty || m > At - 5 ? this.refreshRegion() : m > 8 && !this.rwWant && this.requestRegion(i, n);
    }
    const r = o.x,
      c = o.z;
    (o.update(e, null, a), (this.metres += Math.hypot(o.x - r, o.z - c)), (s.metres += Math.hypot(o.x - r, o.z - c)));
    const h = s.camera;
    (h.position.set(a.px, a.py, a.pz),
      h.rotation.set(a.pitch, a.yaw, a.roll),
      Math.abs(h.fov - a.fov) > 0.001 && ((h.fov = a.fov), h.updateProjectionMatrix()),
      h.updateMatrixWorld(),
      h.getWorldDirection(s.fwd),
      s.up.set(0, 1, 0).applyQuaternion(h.quaternion),
      s.frames % 12 === 1 && this.chunks.update(o.x, o.z));
    for (const m of this.chunks.map.values()) m.ready && m.doors.length && !m.doors.every((g) => g.type === ae || this.leaves.has(g.key)) && this.addLeaves(m);
    const u = Math.max(22, Math.min(56, this.chunks.viewDist(o.x, o.z) - 2)),
      d = this.shared.uFog.value;
    if (((d.w += (u - d.w) * Math.min(1, e * (u < d.w ? 5 : 0.6))), s.frames % 4 === 0)) {
      const m = this.chunks.ambientAt(a.px, a.pz),
        g = this.shared.uHaze.value,
        M = 0.065;
      ((g.x += (m[0] * M + m[3] * 0.18 * M * 0.4 - g.x) * 0.25),
        (g.y += (m[1] * M + m[3] * M * 0.4 - g.y) * 0.25),
        (g.z += (m[2] * M + m[3] * 0.42 * M * 0.4 - g.z) * 0.25));
      /* what you can't see the end of is still full of the same lit air: the openings at the far end of a hall fade into it instead of showing black holes */
      const V = (1 - Math.exp(-g.w * d.w)) * 0.5;
      (d.set(22e-5 + g.x * V, 23e-5 + g.y * V, 24e-5 + g.z * V, d.w), this.scene.background.setRGB(d.x, d.y, d.z));
    }
    (this.dir && !t && this.dir.update(e), t || s.noclip.update(e, 0), this.doSweep(), this.fl.clear());
    for (const m of this.chunks.map.values())
      if (m.ready)
        for (const g of m.fk) {
          if (this.fl.has(g)) continue;
          const M = this.lightCtl.get(g),
            y = M !== void 0 ? M : this.flick(g, this.t),
            R = this.flSm.get(g) ?? y,
            q = R + (y - R) * Math.min(1, e * 22);
          (this.flSm.set(g, q), this.fl.set(g, q));
        }
    if (this.flSm.size > this.fl.size + 16) for (const m of [...this.flSm.keys()]) this.fl.has(m) || this.flSm.delete(m);
    let f = 1;
    for (const m of this.chunks.map.values()) {
      if (!m.ready) continue;
      ((m.mains = this.dir ? this.dir.mainsFor(m) : 1), Math.floor(o.x / Lt) === m.cx && Math.floor(o.z / Lt) === m.cz && (f = m.mains));
      const g = (M) => (M < m.fk.length ? (this.fl.get(m.fk[M]) ?? 1) : 1);
      for (const M of Object.values(m.mats)) ((M.uniforms.uMains.value = m.mains), M.uniforms.uDyn.value.set(g(0), g(1), g(2), g(3)));
      ((m.lens.uniforms.uMains.value = m.mains), m.lens.uniforms.uDyn.value.set(g(0), g(1), g(2), g(3)));
      for (const M of m.svcMats) M.uniforms.uMainsG.value = m.mains;
    }
    ((this.mains = f),
      (this.mats.uMainsG.value = this.mains),
      (s.frames % 5 === 1 || this.lsel.length === 0) && this.pickLights(a.px + s.fwd.x * 2.5, a.pz + s.fwd.z * 2.5));
    const p = this.shared.uL.value,
      v = this.shared.uLC.value;
    for (let m = 0; m < St; m++) {
      const g = this.lsel[m];
      if (g) {
        const M = g.power * (g.kind === 0 ? 0.36 : g.kind === 2 ? 0.55 : 0.32) * this.mainsAt(g.x, g.z) * (this.fl.get(g.id) ?? 1);
        (p[m].set(g.x, g.y, g.z, g.kind === 1 || g.kind === 3 ? -M : M), v[m].set(g.tint[0], g.tint[1], g.tint[2]));
      } else p[m].set(0, -100, 0, 0);
    }
    if (((this.shared.uTime.value = s.t), this.updateDoors(e), this.exitEdge && !this.exitPlaced && s.frames % 15 === 7 && this.placeExit(), this.exitPlaced)) {
      const m = s.door,
        g = m.update(e, o.x, o.z, o.extra);
      if ((g === 1 && !t && s.audio.live && s.audio.doorSound("door_creak", m.x, m.z, 1.3), g === 2 && s.active && (s.leaving = !0), s.frames % 30 === 11)) {
        const M = this.chunks.ambientAt(m.x + m.nx * 0.6, m.z + m.nz * 0.6);
        m.setAmb([M[0] + 5e-4, M[1] + 5e-4, M[2] + 5e-4]);
      }
    }
    (this.water(e),
      this.crates && this.crates.update(e),
      this.meg && this.meg.update(e),
      this.rooms && this.rooms.update(e),
      this.cams && this.cams.update(e),
      this.audio1 && !t && this.audio1.update(e),
      this.reflect(),
      s.norender || ((s.post.airSh = this.shared), (s.post.airK = [0.012, 0.36, 1]), this.motes || (this.motes = airMotes(this.scene, this.shared, 340)), s.post.render(this.scene, h, a.cam)));
  }
  pickLights(e, t) {
    const s = this.lsel,
      o = this.lseld;
    let a = 0;
    s.length = 0;
    for (const i of this.chunks.lit) {
      const n = (i.x - e) ** 2 + (i.z - t) ** 2;
      if (a === St && n >= o[St - 1]) continue;
      let r = a < St ? a++ : St - 1;
      for (; r > 0 && o[r - 1] > n;) ((o[r] = o[r - 1]), (s[r] = s[r - 1]), r--);
      ((o[r] = n), (s[r] = i));
    }
  }
  dispose() {
    (this.rw && (this.rw.terminate(), (this.rw = null)),
      this.reflRT && this.reflRT.dispose(),
      this.meg && this.meg.dispose(),
      this.rooms && this.rooms.dispose(),
      this.cams && this.cams.dispose(),
      this.dir && this.dir.dispose(),
      this.crates && this.crates.dispose(),
      this.audio1 && this.audio1.dispose(),
      this.chunks && this.chunks.dispose(),
      this.mats.dispose());
    for (const e of Object.values(this.leafGeo)) e.dispose();
    (this.scene.clear(), _s(), Cs(), co(), this.furniture && (this.furniture.dispose(), (this.furniture = null)));
  }
  debugInfo() {
    return {
      t: this.t,
      x: this.host.rig.x,
      z: this.host.rig.z,
      chunks: this.chunks.map.size,
      ready: [...this.chunks.map.values()].filter((e) => e.ready).length,
      pending: this.chunks.pending(),
      bake: this.chunks.times.slice(-20),
      errors: this.chunks.errors.slice(),
      lit: this.chunks.lit.length,
      mains: this.mains,
      leaves: this.leaves.size,
      fog: this.shared.uFog.value.w,
      cell: this.world.kind(Math.floor(this.host.rig.x / w), Math.floor(this.host.rig.z / w)),
      hall: tt(this.world.kind(Math.floor(this.host.rig.x / w), Math.floor(this.host.rig.z / w))),
    };
  }
}
export { Lo as Level1 };
