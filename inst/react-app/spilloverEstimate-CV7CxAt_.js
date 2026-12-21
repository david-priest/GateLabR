import { b as C, q as _, a9 as U, e as A, m as R, c as V } from "./embed-BbPcCyX7.js";
const T = (o, n) => Math.asinh(o / n), H = (o, n) => Math.sinh(o) * n;
function J(o, n) {
  let t = 1 / 0, e = -1 / 0;
  for (const r of o) {
    if (!r) continue;
    const h = C(r);
    h.length !== 0 && (t = Math.min(t, T(_(h, 1e-3), n)), e = Math.max(e, T(_(h, 0.999), n)));
  }
  if (!(e > t)) return null;
  const i = (e - t) / 20;
  return { cofactor: n, lo: t - i, hi: e + i };
}
function K(o, n, t, e) {
  const i = new Uint32Array(t), r = (n.hi - n.lo) / t, h = e ? e.length : o.length;
  for (let c = 0; c < h; c++) {
    const l = o[e ? e[c] : c];
    if (!Number.isFinite(l)) continue;
    const f = Math.floor((T(l, n.cofactor) - n.lo) / r);
    i[Math.max(0, Math.min(t - 1, f))]++;
  }
  return i;
}
const B = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
function L(o) {
  const n = [], t = (e, i) => {
    const r = (T(e, o.cofactor) - o.lo) / (o.hi - o.lo);
    r >= 0 && r <= 1 && n.push({ value: e, at: r, label: i });
  };
  t(0, "0");
  for (let e = 1; e <= 9; e++) {
    const i = 10 ** e;
    if (i < 3 * o.cofactor) continue;
    const r = `10${String(e).split("").map((h) => B[Number(h)]).join("")}`;
    t(i, r), t(-i, `-${r}`);
  }
  return n.sort((e, i) => e.at - i.at);
}
const I = 200, S = 5, O = 0.99, z = 0.01;
function q(o, n) {
  const t = o.find((e) => e.id === n);
  if (!t) throw new Error(`Compensation control file "${n}" is not among the files given.`);
  return t;
}
function x(o, n) {
  const t = o.values(n);
  if (!t) throw new Error(`File "${o.fileName}" has no channel "${n}".`);
  return t;
}
const D = (o, n) => ({
  channel: o,
  source: n,
  positiveFileId: null,
  negativeFileId: null,
  positiveCount: 0,
  negativeCount: 0,
  positiveMedian: NaN,
  negativeMedian: NaN,
  calculated: null,
  uncertainty: null,
  warnings: []
});
function Q(o, n, t, e) {
  const i = /* @__PURE__ */ new Map();
  for (const a of t) {
    if (!n.includes(a.channel)) throw new Error(`"${a.channel}" is not a channel of the matrix.`);
    if (i.has(a.channel)) throw new Error(`Two controls were given for "${a.channel}".`);
    i.set(a.channel, a);
  }
  const r = new Map([].map((a, p) => [a, p])), h = (a) => (r.get(n[a]), null), c = [], l = [];
  n.forEach((a, p) => {
    const N = i.get(a), g = N ? G(o, n, p, N) : null;
    if (g != null && g.calculated) {
      c.push(g.calculated.map((m, d) => d === p ? 1 : Number.isFinite(m) ? Math.max(0, m) : 0)), l.push(g);
      return;
    }
    const v = h(p);
    c.push(v ?? n.map((m, d) => d === p ? 1 : 0)), l.push({ ...g ?? D(a, "none"), source: v ? "fallback" : "none" });
  });
  let f = null;
  try {
    f = U(c);
  } catch {
    f = null;
  }
  return { channels: [...n], matrix: c, rows: l, diagnostics: f };
}
function G(o, n, t, e) {
  var $;
  const i = q(o, e.positive.fileId), r = q(o, e.negative.fileId), h = x(i, e.channel), c = A(e.positive, h), l = A(e.negative, x(r, e.channel)), f = {
    channel: e.channel,
    source: "control",
    positiveFileId: i.id,
    negativeFileId: r.id,
    positiveCount: c.length,
    negativeCount: l.length
  }, a = [];
  if (c.length < I && a.push({ code: "few-positive-events", count: c.length }), l.length < I && a.push({ code: "few-negative-events", count: l.length }), c.length < S || l.length < S)
    return { ...f, positiveMedian: NaN, negativeMedian: NaN, calculated: null, uncertainty: null, warnings: a };
  const p = (s) => 1.2533 * V(s).rsd / Math.sqrt(s.length), N = [], g = /* @__PURE__ */ new Set(), v = n.map((s, u) => {
    const w = C(x(i, s), c), M = C(x(r, s), l);
    return u !== t && (w.length < S || M.length < S) ? (g.add(u), a.push({ code: "receiver-not-measured", receiver: s, positive: w.length, negative: M.length }), N.push(NaN), NaN) : (u !== t && (w.length < I || M.length < I) && (w.length < c.length || M.length < l.length) && a.push({ code: "few-receiver-events", receiver: s, positive: w.length, negative: M.length }), N.push(Math.hypot(p(w), p(M))), R(w) - R(M));
  }), m = C(h, c), d = R(m), E = d - v[t];
  if (!(v[t] > 0))
    return { ...f, positiveMedian: d, negativeMedian: E, calculated: null, uncertainty: null, warnings: [...a, { code: "no-signal" }] };
  const F = (($ = i.channels.find((s) => s.pnn === e.channel)) == null ? void 0 : $.range) ?? 0;
  if (F > 0 && d >= O * F)
    return { ...f, positiveMedian: d, negativeMedian: E, calculated: null, uncertainty: null, warnings: [...a, { code: "saturated" }] };
  if (F > 0) {
    let s = 0;
    for (let w = m.length - 1; w >= 0 && m[w] >= O * F; w--) s++;
    const u = s / m.length;
    u > z && a.push({ code: "positive-at-top-of-range", fraction: u });
  }
  const y = v.map((s, u) => u === t ? 1 : g.has(u) ? NaN : s / v[t]), P = y.map((s, u) => u === t ? 0 : g.has(u) ? NaN : Math.hypot(N[u], s * N[t]) / v[t]);
  let b = -1, k = 0;
  return y.forEach((s, u) => {
    u !== t && (s > 1 && a.push({ code: "coefficient-above-one", receiver: n[u], value: s }), s < 0 && (k++, (b < 0 || s < y[b]) && (b = u)));
  }), k > 0 && a.push({ code: "negative-set-to-zero", count: k, receiver: n[b], lowest: y[b] }), { ...f, positiveMedian: d, negativeMedian: E, calculated: y, uncertainty: P, warnings: a };
}
function X(o, n) {
  const t = new Map(n.channels.map((i, r) => [i, r])), e = [];
  return o.channels.forEach((i, r) => {
    const h = t.get(i);
    h !== void 0 && o.channels.forEach((c, l) => {
      var N, g, v, m, d, E;
      const f = t.get(c);
      if (r === l || f === void 0 || !Number.isFinite(((v = (g = (N = o.rows) == null ? void 0 : N[r]) == null ? void 0 : g.calculated) == null ? void 0 : v[l]) ?? 0)) return;
      const a = o.matrix[r][l], p = n.matrix[h][f];
      e.push({
        source: i,
        receiver: c,
        calculated: a,
        reference: p,
        difference: a - p,
        uncertainty: ((E = (d = (m = o.rows) == null ? void 0 : m[r]) == null ? void 0 : d.uncertainty) == null ? void 0 : E[l]) ?? null
      });
    });
  }), e.sort((i, r) => Math.abs(r.difference) - Math.abs(i.difference));
}
export {
  I as F,
  K as a,
  X as c,
  Q as e,
  H as f,
  J as h,
  L as s,
  T as t
};
