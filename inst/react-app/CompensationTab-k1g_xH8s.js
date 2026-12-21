import { u as Oe, r as T, j as e, D as Js, a as fr, l as gr, s as vr, z as xr, f as br, M as Bo, q as en, b as Ve, c as Zt, i as Vo, d as as, e as Pn, m as nt, g as yr, n as Wo, h as qo, k as jr, o as Go, p as wr, t as Ae, v as Ho, w as ge, x as ei, y as Nr, S as Cr, A as Sr, B as Mr, C as Vi, E as Wi, F as qi, G as Le, H as kr, I as Er, J as Tr, T as Ar, K as Fr, L as Ir, N as Gi, O as $r, P as Rr, Q as Hi, R as Vs, U as Ls, V as Xi, W as Yi, X as Lr, Y as Pr, Z as Or, _ as _r, $ as Dr, a0 as Kr } from "./embed-DysIplkV.js";
import { F as Yt, e as Zi, c as zr, h as Ur, a as Qi, f as Vt, s as Br, t as Ps } from "./spilloverEstimate-T_uc2RXt.js";
function yt(n) {
  const t = n.trim().normalize("NFC"), i = t.match(/^([A-Z][a-z]?)(\d{2,3})(?:Di)?(?:$|[_\s(\-])/);
  if (i)
    return { element: i[1], mass: Number(i[2]) };
  const o = t.match(/^(\d{2,3})([A-Z][a-z]?)(?:Di)?(?:$|[_\s(\-])/);
  return o ? { element: o[2], mass: Number(o[1]) } : null;
}
function Ji(n) {
  return n.map((t, i) => ({ channel: t, index: i, isotope: yt(t) })).sort((t, i) => t.isotope && i.isotope ? t.isotope.mass - i.isotope.mass || t.isotope.element.localeCompare(i.isotope.element) || t.index - i.index : t.isotope ? -1 : i.isotope ? 1 : t.index - i.index).map(({ index: t }) => t);
}
function Vr(n) {
  const t = Ji(n.sourceChannels), i = Ji(n.receiverChannels);
  return {
    sourceChannels: t.map((o) => n.sourceChannels[o]),
    receiverChannels: i.map((o) => n.receiverChannels[o]),
    matrix: t.map(
      (o) => i.map((a) => n.matrix[o][a])
    )
  };
}
function et(n, t) {
  if (n === t) return "self";
  const i = yt(n), o = yt(t);
  if (!i || !o) return "other";
  const a = o.mass - i.mass;
  return i.element === o.element ? a === -1 ? "M-1" : a === 1 ? "M+1" : "same-element" : a === -1 ? "M-1" : a === 1 ? "M+1" : a === 16 ? "oxide (+16)" : "other";
}
function Qt(n, t) {
  const i = n.index(t);
  if (i !== void 0) return i;
  const o = n.channels.findIndex((a) => a.pnn === t);
  return o < 0 ? void 0 : o;
}
function Cn(n, t, i) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError("Compensation event count must be a non-negative safe integer.");
  if (!Number.isSafeInteger(t) || t <= 0)
    throw new RangeError("Compensation preview size must be a positive safe integer.");
  if (i && i.length !== n)
    throw new RangeError("Compensation population mask length does not match the sample.");
  const o = i ? i.reduce((p, h) => p + (h ? 1 : 0), 0) : n, a = Math.min(o, t), l = new Uint32Array(a);
  if (a === 0) return l;
  if (!i) {
    if (a === 1) return l;
    for (let p = 0; p < a; p++)
      l[p] = Math.floor(p * (n - 1) / (a - 1));
    return l;
  }
  const c = Array.from({ length: a }, (p, h) => a === 1 ? 0 : Math.floor(h * (o - 1) / (a - 1)));
  let m = 0, u = 0;
  for (let p = 0; p < n && u < a; p++)
    i[p] && (m === c[u] && (l[u++] = p), m++);
  return l;
}
function On(n, t) {
  if (n.length === 0) return 0;
  const i = Math.max(0, Math.min(1, t)) * (n.length - 1), o = Math.floor(i), a = Math.ceil(i);
  return o === a ? n[o] : n[o] + (n[a] - n[o]) * (i - o);
}
function Jt(n) {
  const t = n.filter(Number.isFinite).sort((l, c) => l - c);
  if (t.length === 0) return [-1, 1];
  let i = On(t, 2e-3), o = On(t, 0.998);
  if (!(o > i)) {
    const l = Number.isFinite(i) ? i : 0, c = Math.max(1, Math.abs(l) * 0.05);
    return [l - c, l + c];
  }
  const a = (o - i) * 0.035;
  return i -= a, o += a, [i, o];
}
function rn(n) {
  if (n.length === 0) return Number.NaN;
  const t = [...n].sort((i, o) => i - o);
  return On(t, 0.5);
}
function es(n) {
  if (n.length === 0) return Number.NaN;
  const t = rn(n), i = rn(n.map((c) => Math.abs(c - t))) * 1.4826;
  if (Number.isFinite(i) && i > 0) return i;
  const o = n.reduce((c, m) => c + m, 0) / n.length, a = n.reduce((c, m) => c + (m - o) ** 2, 0) / Math.max(1, n.length - 1), l = Math.sqrt(a);
  return Number.isFinite(l) && l > 0 ? l : 1e-12;
}
function Ws(n, t, i = 12) {
  if (n.length !== t.length || n.length < i * 8) return null;
  const o = Array.from({ length: n.length }, (m, u) => u).sort((m, u) => n[m] - n[u]), a = [];
  for (let m = 0; m < i; m++) {
    const u = Math.floor(m * o.length / i), p = Math.floor((m + 1) * o.length / i), h = o.slice(u, p);
    if (h.length < 8) continue;
    const w = rn(h.map((f) => n[f])), C = rn(h.map((f) => t[f]));
    Number.isFinite(w) && Number.isFinite(C) && a.push({ x: w, y: C });
  }
  const l = [];
  for (let m = 0; m < a.length; m++)
    for (let u = m + 1; u < a.length; u++) {
      const p = a[u].x - a[m].x;
      if (p === 0) continue;
      const h = (a[u].y - a[m].y) / p;
      Number.isFinite(h) && l.push(h);
    }
  const c = rn(l);
  return Number.isFinite(c) ? c : null;
}
function Wr(n, t) {
  if (n.length !== t.length || n.length < 120)
    return { excessMad: null, slopeDeltaMad: null };
  const i = Array.from({ length: n.length }, (x, O) => O).filter((x) => Number.isFinite(n[x]) && Number.isFinite(t[x])).sort((x, O) => n[x] - n[O]);
  if (i.length < 120) return { excessMad: null, slopeDeltaMad: null };
  const o = Math.max(96, Math.floor(i.length * 0.8)), a = Math.min(i.length - 24, Math.floor(i.length * 0.9)), l = i.slice(0, o), c = i.slice(a);
  if (l.length < 96 || c.length < 24)
    return { excessMad: null, slopeDeltaMad: null };
  const m = l.map((x) => n[x]), u = l.map((x) => t[x]), p = Ws(m, u, 10);
  if (p === null) return { excessMad: null, slopeDeltaMad: null };
  const h = rn(l.map((x) => t[x] - p * n[x])), w = l.map((x) => t[x] - (h + p * n[x])), C = Math.max(
    es(w),
    es(u) * 0.05,
    1e-12
  ), f = c.map((x) => t[x] - (h + p * n[x])).sort((x, O) => x - O), k = On(f, 0.75) / C, j = i.slice(Math.floor(i.length * 0.75)), S = j.map((x) => n[x]), M = j.map((x) => t[x]), I = Ws(S, M, 4), P = On(S, 0.9) - On(S, 0.1), g = I === null || !(P > 0) ? null : (I - p) * P / C;
  return {
    excessMad: Number.isFinite(k) ? k : null,
    slopeDeltaMad: Number.isFinite(g) ? g : null
  };
}
function Xo(n, t, i, o, a, l) {
  const c = i.length, m = Wr(i, o), u = Math.min(50, Math.max(12, Math.floor(c * 0.01))), p = (v = 0, z = 0, G = 0) => ({
    status: "insufficient",
    sourceLowEvents: v,
    sourceHighEvents: z,
    destinationNegativeEvents: G,
    normalizedNegativeShift: null,
    residualSlope: null,
    upperTailExcessMad: m.excessMad,
    upperTailSlopeDeltaMad: m.slopeDeltaMad,
    receiverZeroDeltaFraction: c > 0 ? (l - a) / c : 0
  });
  if (c < u * 3) return p();
  const h = [...i].sort((v, z) => v - z), w = On(h, 0.25), C = i.flatMap((v, z) => v <= w ? [z] : []);
  if (C.length < u) return p(C.length);
  const f = C.map((v) => i[v]), k = rn(f), j = es(f);
  let S = i.flatMap((v, z) => v >= k + 3 * j ? [z] : []);
  if (S.length < u && (S = Array.from({ length: c }, (v, z) => z).sort((v, z) => i[z] - i[v]).slice(0, u)), S.length < u) return p(C.length, S.length);
  const M = C.map((v) => o[v]), I = rn(M), P = es(M), g = I + 5 * P, x = o.flatMap((v, z) => v <= g ? [z] : []), O = new Set(x), _ = C.filter((v) => O.has(v)), $ = S.filter((v) => O.has(v));
  if (_.length < u || $.length < u)
    return p(C.length, S.length, x.length);
  const V = (rn($.map((v) => o[v])) - rn(_.map((v) => o[v]))) / P, H = x.map((v) => n[v]), A = x.map((v) => t[v]);
  return {
    status: "ready",
    sourceLowEvents: C.length,
    sourceHighEvents: S.length,
    destinationNegativeEvents: x.length,
    normalizedNegativeShift: Number.isFinite(V) ? V : null,
    residualSlope: Ws(H, A),
    upperTailExcessMad: m.excessMad,
    upperTailSlopeDeltaMad: m.slopeDeltaMad,
    receiverZeroDeltaFraction: c > 0 ? (l - a) / c : 0
  };
}
function ns(n, t, i, o, a, l) {
  let c = 0, m = 0, u = 0;
  for (let p = 0; p < i.length; p++) {
    const h = Math.abs(i[p]) <= 1e-12, w = Math.abs(o[p]) <= 1e-12;
    h && c++, w && m++, h && w && u++;
  }
  return {
    x: n.map((p) => Math.max(a[0], Math.min(a[1], p))),
    y: t.map((p) => Math.max(l[0], Math.min(l[1], p))),
    zeroPile: Object.freeze({
      source: c,
      receiver: m,
      corner: u
    })
  };
}
function Os(n, t, i, o = {}) {
  var v;
  if (n.compensatedLayerStatus().state !== "ready")
    return { ready: !1, reason: "Apply compensation to compare Original and Compensated data." };
  const l = Qt(n, t), c = Qt(n, i);
  if (l === void 0 || c === void 0)
    return {
      ready: !1,
      reason: "This matrix pair is not present in the FCS file, so a data biplot cannot be drawn."
    };
  if (n.fcs.nEvents === 0)
    return { ready: !1, reason: "This sample contains no events." };
  const m = ((v = o.fixedEventIndices) == null ? void 0 : v.slice()) ?? Cn(
    n.fcs.nEvents,
    o.maxEvents ?? 15e3,
    o.eventMask
  );
  for (const z of m)
    if (z >= n.fcs.nEvents || o.eventMask && !o.eventMask[z])
      return { ready: !1, reason: "The frozen compensation event selection is no longer valid." };
  const u = n.channels[l].key, p = n.channels[c].key, h = n.originalColumnData(l), w = n.originalColumnData(c), C = n.compensatedColumnData(l), f = n.compensatedColumnData(c), k = [], j = [], S = [], M = [], I = [], P = [], g = [], x = [];
  for (const z of m) {
    const G = n.rawToDisplay(u, h[z]), q = n.rawToDisplay(p, w[z]), Y = n.rawToDisplay(u, C[z]), r = n.rawToDisplay(p, f[z]);
    [G, q, Y, r].every(Number.isFinite) && (k.push(G), j.push(q), S.push(h[z]), M.push(w[z]), I.push(Y), P.push(r), g.push(C[z]), x.push(f[z]));
  }
  const O = Jt([...k, ...I]), _ = Jt([...j, ...P]), $ = n.channelTicks(l, [O[0], O[1]]), V = n.channelTicks(c, [_[0], _[1]]), H = ns(
    k,
    j,
    S,
    M,
    O,
    _
  ), A = ns(
    I,
    P,
    g,
    x,
    O,
    _
  );
  return {
    ready: !0,
    preview: {
      eventCount: k.length,
      totalEvents: o.eventMask ? o.eligibleEventCount ?? o.eventMask.reduce((z, G) => z + (G ? 1 : 0), 0) : n.fcs.nEvents,
      xRange: O,
      yRange: _,
      xTicks: $,
      yTicks: V,
      original: H,
      compensated: A,
      evidence: Xo(
        g,
        x,
        I,
        P,
        H.zeroPile.receiver,
        A.zeroPile.receiver
      )
    }
  };
}
function _s(n, t, i, o, a, l, c = {}) {
  const m = Qt(n, t), u = Qt(n, i);
  if (m === void 0 || u === void 0)
    return {
      ready: !1,
      reason: "This matrix pair is not present in the FCS file, so a data biplot cannot be drawn."
    };
  if (a.length !== o.length || l.length !== o.length)
    return { ready: !1, reason: "The solved compensation preview does not match the frozen event selection." };
  const p = n.channels[m].key, h = n.channels[u].key, w = n.originalColumnData(m), C = n.originalColumnData(u), f = [], k = [], j = [], S = [], M = [], I = [], P = [], g = [];
  for (let A = 0; A < o.length; A++) {
    const v = o[A];
    if (v >= n.fcs.nEvents)
      return { ready: !1, reason: "The frozen compensation event selection is no longer valid." };
    const z = w[v], G = C[v], q = a[A], Y = l[A], r = n.rawToDisplay(p, z), ve = n.rawToDisplay(h, G), J = n.rawToDisplay(p, q), W = n.rawToDisplay(h, Y);
    [z, G, q, Y, r, ve, J, W].every(Number.isFinite) && (f.push(r), k.push(ve), j.push(z), S.push(G), M.push(J), I.push(W), P.push(q), g.push(Y));
  }
  const x = c.xRange ?? Jt([...f, ...M]), O = c.yRange ?? Jt([...k, ...I]), _ = n.channelTicks(m, [x[0], x[1]]), $ = n.channelTicks(u, [O[0], O[1]]), V = ns(f, k, j, S, x, O), H = ns(M, I, P, g, x, O);
  return {
    ready: !0,
    preview: {
      eventCount: f.length,
      totalEvents: c.totalEvents ?? n.fcs.nEvents,
      xRange: x,
      yRange: O,
      xTicks: _,
      yTicks: $,
      original: V,
      compensated: H,
      evidence: Xo(
        P,
        g,
        M,
        I,
        V.zeroPile.receiver,
        H.zeroPile.receiver
      )
    }
  };
}
const eo = 0.5, qr = 0.01, Gr = 1e-4, Hr = 0.05, Xr = 3, Yr = 1, Zr = 5;
function Yo(n, t) {
  const i = n.evidence.normalizedNegativeShift ?? 0, o = n.evidence.residualSlope ?? 0, a = Math.max(0, n.evidence.upperTailExcessMad ?? 0), l = Math.max(0, n.evidence.upperTailSlopeDeltaMad ?? 0), c = Math.abs(n.coefficient), m = Math.max(
    Gr,
    c * Hr
  );
  return {
    negativeShift: Math.max(0, -i),
    negativeSlope: Math.max(0, -o),
    zeroDelta: t === "cytof" ? Math.max(0, n.evidence.receiverZeroDeltaFraction) : 0,
    positiveShift: Math.max(0, i),
    positiveSlope: Math.max(0, o),
    upperTailExcess: a,
    upperTailSlopeDelta: l,
    hasNegativeShift: i <= -eo,
    hasNegativeSlope: o <= -m,
    hasNewZeroPile: t === "cytof" && n.evidence.receiverZeroDeltaFraction >= qr,
    hasPositiveShift: i >= eo,
    hasPositiveSlope: o >= m,
    hasHighTailCurve: a >= Xr && (l >= Yr || a >= Zr)
  };
}
function Qr(n) {
  return Number(n.hasNegativeShift) + Number(n.hasNegativeSlope) + Number(n.hasNewZeroPile) > 1 ? "multiple-overcompensation-signals" : n.hasNewZeroPile ? "new-zero-pile" : n.hasNegativeShift ? "negative-receiver-shift" : "negative-residual-slope";
}
function qs(n, t, i = "biological") {
  const o = Yo(n, t), a = o.hasNegativeShift || o.hasNegativeSlope || o.hasNewZeroPile, l = o.hasPositiveShift || o.hasPositiveSlope, c = o.hasHighTailCurve || i === "control" && l;
  return a && c ? {
    category: "mixed-evidence",
    label: "Mixed evidence · inspect",
    detail: "Positive and negative residual signals disagree. Inspect the matched plots and use a suitable control before changing the coefficient.",
    reason: "mixed-residual-signals",
    automaticFollowup: !0
  } : a ? {
    category: "overcompensation-like",
    label: "Overcompensation-like",
    detail: "A negative receiver shift, negative residual slope, or new NNLS zero pile is present. This is a review prompt, not an automatic coefficient verdict.",
    reason: Qr(o),
    automaticFollowup: !0
  } : o.hasHighTailCurve ? i === "control" ? {
    category: "undercompensation-like",
    label: "Undercompensation-like · control",
    detail: "A source-associated point or curve emerges in the upper tail. In a suitable single-stain/control sample this can support under-compensation review.",
    reason: "high-tail-curve",
    automaticFollowup: !0
  } : {
    category: "high-tail-structure",
    label: "High-tail structure · control required",
    detail: "A source-associated point or curve emerges only at high expression. Spill can look this way, but biological co-expression can too.",
    reason: "high-tail-curve",
    automaticFollowup: n.physicalPrior > 0
  } : l ? i === "control" ? {
    category: "undercompensation-like",
    label: "Undercompensation-like · control",
    detail: "Positive source-associated residual signal is present. This interpretation is valid only because control-data mode was selected.",
    reason: Number(o.hasPositiveShift) + Number(o.hasPositiveSlope) > 1 ? "multiple-undercompensation-signals" : "positive-residual-control",
    automaticFollowup: !0
  } : {
    category: "positive-association-only",
    label: "Positive association only · control required",
    detail: "Positive association alone is not treated as spill in a biological sample; co-expression and cell size can produce the same pattern.",
    reason: null,
    automaticFollowup: !1
  } : n.evidence.status !== "ready" ? {
    category: "insufficient",
    label: "Evidence groups insufficient",
    detail: "The pair remains available for visual review, but the automatic screen could not form robust comparison groups.",
    reason: null,
    automaticFollowup: !1
  } : {
    category: "no-automatic-evidence",
    label: "No automatic evidence",
    detail: "This screen did not find a qualified residual pattern. Visual review and manual follow-up remain available.",
    reason: null,
    automaticFollowup: !1
  };
}
function Nn(n, t) {
  if (!Number.isFinite(n) || n <= 0) return 0;
  const i = t.filter((a) => Number.isFinite(a) && a > 0).sort((a, l) => a - l);
  if (i.length === 0) return 0;
  let o = 0;
  for (const a of i)
    if (a <= n) o++;
    else break;
  return o / i.length;
}
function Jr(n, t, i = "biological") {
  const o = n.map((k) => ({
    ...Yo(k, t),
    coefficient: Math.abs(k.coefficient)
  })), a = (k) => o.map((j) => typeof j[k] == "number" ? j[k] : 0), l = a("negativeShift"), c = a("negativeSlope"), m = a("zeroDelta"), u = a("positiveShift"), p = a("positiveSlope"), h = a("upperTailExcess"), w = a("upperTailSlopeDelta"), C = a("coefficient"), f = n.flatMap((k, j) => {
    const S = qs(k, t, i);
    if (!S.automaticFollowup || S.reason === null) return [];
    const M = o[j], I = 0.22 * Nn(M.negativeShift, l) + 0.13 * Nn(M.negativeSlope, c) + 0.14 * Nn(M.zeroDelta, m) + (i === "control" ? 0.13 * Nn(M.positiveShift, u) : 0) + (i === "control" ? 0.08 * Nn(M.positiveSlope, p) : 0) + 0.12 * Nn(M.upperTailExcess, h) + 0.08 * Nn(M.upperTailSlopeDelta, w) + 0.05 * Nn(M.coefficient, C) + 0.05 * Math.max(0, Math.min(1, k.physicalPrior));
    return [{
      index: j,
      relativePriority: I,
      reason: S.reason,
      category: S.category
    }];
  });
  return Object.freeze(f.sort((k, j) => j.relativePriority - k.relativePriority || k.index - j.index));
}
const xt = 0.25, el = 0.1, Zo = 0.607, nl = 500, tl = 60, sl = 3e3, il = [0.5, 0.75, 0.875, 0.9375, 0.96875, 0.984375, 0.9921875, 0.9995], ol = 4;
function al(n, t) {
  const i = new Float64Array(t.length);
  for (let o = 0; o < t.length; o++) i[o] = n[t[o]];
  return i.sort();
}
function Gs(n, t) {
  if (n.length === 0) return Number.NaN;
  const i = Math.max(0, Math.min(1, t)) * (n.length - 1), o = Math.floor(i), a = Math.ceil(i);
  return n[o] + (n[a] - n[o]) * (i - o);
}
function rl(n) {
  const t = n.length;
  if (t < nl) return { usable: !1, reason: "few-events" };
  const i = new Uint32Array(t);
  for (let u = 0; u < t; u++) i[u] = u;
  i.sort((u, p) => n[u] - n[p]);
  const o = [];
  let a = 0;
  for (const u of il) {
    const p = Math.min(t, Math.round(u * t));
    p > a && o.push([a, p]), a = p;
  }
  for (; o.length > 1 && o[o.length - 1][1] - o[o.length - 1][0] < tl; ) {
    const u = o.pop();
    o[o.length - 1][1] = u[1];
  }
  if (o.length < ol) return { usable: !1, reason: "few-events" };
  const l = [], c = new Float64Array(o.length);
  o.forEach(([u, p], h) => {
    const w = p - u, C = Math.min(w, sl), f = new Uint32Array(C);
    for (let k = 0; k < C; k++)
      f[k] = i[u + (C === w ? k : Math.floor(k * w / C))];
    l.push(f), c[h] = Gs(al(n, f), 0.5);
  });
  const m = c[c.length - 1] - c[0];
  return m > 0 ? { usable: !0, source: { values: n, groups: l, centres: c, span: m } } : { usable: !1, reason: "no-range" };
}
function ll(n) {
  const t = [
    76.18009172947146,
    -86.50532032941678,
    24.01409824083091,
    -1.231739572450155,
    0.001208650973866179,
    -5395239384953e-18
  ];
  let i = 1.000000000190015, o = n;
  for (const l of t) i += l / ++o;
  const a = n + 5.5;
  return (n + 0.5) * Math.log(a) - a + Math.log(2.5066282746310007 * i / n);
}
function cl(n, t) {
  if (n < 0) return 0;
  if (!(t > 0)) return 1;
  const i = Math.floor(n), o = n - i, a = Math.max(0, Math.floor(t - 12 * Math.sqrt(t) - 12));
  if (i + 1 < a) return 0;
  let l = 0, c = a * Math.log(t) - t - ll(a + 1);
  for (let m = a; m <= i + 1; m++) {
    const u = Math.exp(c);
    l += m <= i ? u : u * o, c += Math.log(t) - Math.log(m + 1);
  }
  return Math.min(1, l);
}
function dl(n, t) {
  const i = Math.max(0, n);
  let o = 0, a = i + 12 * Math.sqrt(i + 1) + 20;
  for (let l = 0; l < 60; l++) {
    const c = (o + a) / 2;
    cl(i, c) > t ? o = c : a = c;
  }
  return (o + a) / 2;
}
function ul(n, t) {
  const i = n.map((l, c) => c).sort((l, c) => n[l] - n[c]), o = t.reduce((l, c) => l + c, 0);
  let a = 0;
  for (const l of i)
    if (a += t[l], a >= o / 2) return n[l];
  return Number.NaN;
}
const hl = 3;
function no(n, t, i) {
  const o = n.groups.length, a = new Float64Array(o), l = new Float64Array(o);
  let c = 0, m = 0;
  for (let u = 0; u < o; u++) {
    const p = n.groups[u], h = p.length, w = n.centres[u], C = new Float64Array(h);
    for (let I = 0; I < h; I++) {
      const P = p[I];
      C[I] = t[P] - i * (n.values[P] - w);
    }
    C.sort(), a[u] = Gs(C, xt);
    const f = xt * (h - 1), k = 1.96 * Math.sqrt(h * xt * (1 - xt)), j = C[Math.max(0, Math.floor(f - k))], S = C[Math.min(h - 1, Math.ceil(f + k))];
    l[u] = Math.max((S - j) / 3.92, 1 / Math.sqrt(h));
    const M = a[u] - Gs(C, el);
    u === 0 && (c = M / Zo), u === o - 1 && (m = M);
  }
  return { floors: a, sigmas: l, referenceSpread: c, topWidth: m };
}
function to(n, { floors: t, sigmas: i }) {
  const o = [], a = [];
  for (let l = 0; l < t.length; l++)
    for (let c = l + 1; c < t.length; c++) {
      const m = n.centres[c] - n.centres[l];
      m > 0 && (o.push((t[c] - t[l]) / m), a.push(m / Math.hypot(i[l], i[c])));
    }
  return ul(o, a);
}
function ml(n, t) {
  const i = n.groups.length;
  let o = no(n, t, 0), a = to(n, o);
  for (let $ = 0; $ < hl; $++) {
    o = no(n, t, a);
    const V = to(n, o), H = Math.abs(V - a) <= 1e-6 + 1e-3 * Math.abs(a);
    if (a = V, H) break;
  }
  const { floors: l, sigmas: c, referenceSpread: m, topWidth: u } = o;
  let p = 0, h = 0, w = 0;
  for (let $ = 0; $ < i; $++) {
    const V = 1 / c[$] ** 2;
    p += V, h += V * n.centres[$], w += V * l[$];
  }
  const C = h / p, f = w / p;
  let k = 0, j = 0;
  for (let $ = 0; $ < i; $++) {
    const V = 1 / c[$] ** 2;
    k += V * (n.centres[$] - C) ** 2, j += V * (n.centres[$] - C) * (l[$] - f);
  }
  const S = k > 0 ? j / k : 0;
  let M = 0;
  for (let $ = 0; $ < i; $++) {
    const V = l[$] - (f + S * (n.centres[$] - C));
    M += (V / c[$]) ** 2;
  }
  const I = M / Math.max(1, i - 2), P = k > 0 ? Math.sqrt(Math.max(1, I) / k) : Number.POSITIVE_INFINITY, g = Math.max(0, a * n.span), x = dl(g, xt), O = x / n.span + 1.96 * P, _ = Zo * Math.sqrt(m ** 2 + Math.max(1, x));
  return {
    slope: a,
    standardError: P,
    upperBound: O,
    referenceFloor: l[0],
    referenceSpread: m,
    tightness: u / _,
    misfit: I,
    span: n.span,
    groupCount: i,
    points: Array.from(l, ($, V) => ({ source: n.centres[V], floor: $ }))
  };
}
const Qo = Object.freeze({
  minimumCounts: 10,
  ratioMargin: 1.5,
  absoluteMargin: 2e-3,
  tightnessLimit: 3,
  plausibleMaximum: 0.1,
  dimLimit: 0.01,
  pairs: "physical"
}), so = {
  "above-data": 0,
  "below-floor": 0,
  "upper-bound-only": 1,
  consistent: 2,
  "too-dim": 3,
  unreadable: 0
};
function pl(n) {
  var l;
  const t = ((l = n.marker) == null ? void 0 : l.trim()) ?? "";
  if (t === "" || t === n.pnn) return !0;
  const i = yt(n.pnn), o = yt(t);
  return !i || !o || i.element !== o.element || i.mass !== o.mass ? !1 : t.replace(String(o.mass), "").replace(o.element, "").replace(/Di\b/, "").replace(/[\s_()\-]/g, "") === "";
}
function Jo(n, t, i) {
  const o = new Map(t.sourceChannels.map((m, u) => [m, u])), a = new Map(t.receiverChannels.map((m, u) => [m, u])), l = (m, u) => {
    var C;
    const p = o.get(m), h = a.get(u);
    if (p === void 0 || h === void 0) return 0;
    const w = (C = t.matrix[p]) == null ? void 0 : C[h];
    return Number.isFinite(w) ? w : 0;
  }, c = new Set(n.channels.map((m) => m.pnn));
  return {
    data: n,
    settings: i,
    coefficient: l,
    sources: t.sourceChannels.filter((m) => c.has(m)),
    receivers: t.receiverChannels.filter((m) => c.has(m)),
    unlabelled: new Set(n.channels.filter(pl).map((m) => m.pnn)),
    spillIn: /* @__PURE__ */ new Map(),
    own: /* @__PURE__ */ new Map(),
    emitters: t.sourceChannels.filter((m) => c.has(m))
  };
}
function rs(n, t) {
  const i = n.own.get(t);
  if (i) return i;
  const o = n.data.values(t);
  if (!o) return null;
  const a = Float64Array.from(o);
  for (const l of n.emitters) {
    if (l === t) continue;
    const c = n.coefficient(l, t);
    if (!(c > 0)) continue;
    const m = n.data.values(l);
    if (m)
      for (let u = 0; u < a.length; u++) a[u] -= c * m[u];
  }
  return n.own.set(t, a), a;
}
function ea(n, t) {
  const i = n.spillIn.get(t);
  if (i) return i;
  const o = new Float64Array(n.data.eventCount);
  for (const a of n.emitters) {
    if (a === t) continue;
    const l = n.coefficient(a, t);
    if (!(l > 0)) continue;
    const c = rs(n, a);
    if (c)
      for (let m = 0; m < o.length; m++) o[m] += l * c[m];
  }
  return n.spillIn.set(t, o), o;
}
function fl(n, t, i, o) {
  if (![i.slope, i.standardError, i.upperBound, i.span].every(Number.isFinite))
    return { floorLower: null, detectionLimit: null, upperBoundReason: null, verdict: "unreadable" };
  const a = Math.max(0, i.slope - 1.96 * i.standardError), l = o.minimumCounts / i.span, c = { floorLower: a, detectionLimit: l, upperBoundReason: null };
  if (n - i.upperBound > o.absoluteMargin && n > i.upperBound * o.ratioMargin && n >= l) return { ...c, verdict: "above-data" };
  if (a - n > o.absoluteMargin && a > n * o.ratioMargin && a - n >= l) {
    const w = t !== "other" && t !== "self" ? i.slope > o.plausibleMaximum ? "above-plausible" : i.tightness > o.tightnessLimit ? "wide-floor" : null : "no-physical-route";
    return w ? { ...c, verdict: "upper-bound-only", upperBoundReason: w } : { ...c, verdict: "below-floor" };
  }
  return (n > 0 ? n < l : l > o.dimLimit) ? { ...c, verdict: "too-dim" } : i.upperBound > o.plausibleMaximum && n <= o.plausibleMaximum ? { ...c, verdict: "upper-bound-only", upperBoundReason: "loose-bound" } : { ...c, verdict: "consistent" };
}
function gl(n, t, i, o) {
  const { data: a, settings: l } = n, c = rs(n, t), m = [], u = new Float64Array(a.eventCount);
  for (const p of n.receivers) {
    if (p === t || o && !o(t, p)) continue;
    const h = n.coefficient(t, p), w = et(t, p), C = w !== "other" && w !== "self";
    if (l.pairs === "physical" && !C && !(h > 0)) continue;
    const f = a.values(p);
    if (!f) continue;
    const k = ea(n, p);
    for (let P = 0; P < u.length; P++)
      u[P] = f[P] - k[P] + h * c[P];
    let j = 0;
    for (const P of i.groups) for (const g of P) Number.isFinite(u[g]) || j++;
    if (j > 0) {
      m.push({
        source: t,
        receiver: p,
        coefficient: h,
        interaction: w,
        receiverUnlabelled: n.unlabelled.has(p),
        verdict: "unreadable",
        upperBoundReason: null,
        floor: null,
        floorLower: null,
        detectionLimit: null,
        impact: 0,
        unmeasuredEvents: j
      });
      continue;
    }
    const S = ml(i, u), M = fl(h, w, S, l), I = Math.max(1, S.referenceSpread);
    m.push({
      source: t,
      receiver: p,
      coefficient: h,
      interaction: w,
      receiverUnlabelled: n.unlabelled.has(p),
      floor: S,
      ...M,
      impact: M.verdict === "above-data" ? (h - S.upperBound) * S.span / I : M.verdict === "below-floor" || M.verdict === "upper-bound-only" ? (S.slope - h) * S.span / I : 0
    });
  }
  return m;
}
function vl(n, t) {
  const i = n.flatMap((p) => p.interaction !== "oxide (+16)" || !(p.coefficient > 0) || !p.floor ? [] : p.coefficient < (p.detectionLimit ?? 1 / 0) ? [] : p.floor.tightness > t.tightnessLimit ? [] : p.floor.slope > t.plausibleMaximum ? [] : [{ source: p.source, receiver: p.receiver, ratio: p.floor.slope / p.coefficient }]);
  if (i.length === 0) return null;
  const o = i.map((p) => p.ratio).sort((p, h) => p - h), a = o.length / 2, l = o.length % 2 === 1 ? o[Math.floor(a)] : (o[a - 1] + o[a]) / 2, c = o[0], m = o[o.length - 1], u = c > t.ratioMargin || m < 1 / t.ratioMargin;
  return {
    pairs: i,
    ratio: l,
    lowestRatio: c,
    highestRatio: m,
    shared: i.length >= 2 && u && c > 0 && m / c <= 1.5
  };
}
function xl(n, t, i = {}, o = {}) {
  const a = { ...Qo, ...i }, l = Jo(n, t, a), c = o.only, m = c ? { ...l, sources: l.sources.filter((w) => l.receivers.some((C) => c(w, C))) } : l, u = [], p = [];
  let h = 0;
  return {
    stepCount: m.sources.length,
    step() {
      if (h >= m.sources.length) return !1;
      const w = m.sources[h++], C = rl(rs(m, w));
      return C.usable ? u.push(...gl(m, w, C.source, c)) : p.push({ source: w, reason: C.reason }), h < m.sources.length;
    },
    result() {
      return {
        pairs: [...u].sort((C, f) => so[C.verdict] - so[f.verdict] || f.impact - C.impact || f.coefficient - C.coefficient),
        oxide: vl(u, a),
        eventCount: n.eventCount,
        unreadSources: p,
        settings: a
      };
    }
  };
}
function na(n) {
  return n.floor ? n.verdict === "above-data" ? n.floor.upperBound : n.verdict === "below-floor" ? Math.max(0, n.floor.slope) : null : null;
}
function bl(n, t, i, o) {
  const a = Jo(n, t, Qo), l = rs(a, i), c = n.values(o);
  if (!l || !c) return null;
  const m = ea(a, o), u = a.coefficient(i, o), p = new Float64Array(n.eventCount);
  for (let h = 0; h < p.length; h++)
    p[h] = c[h] - m[h] + u * l[h];
  return { source: l, receiver: p };
}
const Wt = 300, Xn = 230, Te = { left: 38, right: 8, top: 8, bottom: 30 }, ta = 5, yl = 3500, jl = 1500, io = [0, 10, 100, 1e3, 1e4, 1e5], In = (n) => Math.asinh(n / ta);
function oo(n) {
  return n >= 1e3 ? `${n / 1e3}k` : String(n);
}
function wl({ pair: n, events: t, sourceLabel: i, receiverLabel: o }) {
  const { t: a } = Oe(), l = n.floor, c = T.useMemo(() => {
    var A;
    if (!l) return null;
    const u = t.source.length, p = ((A = l.points[1]) == null ? void 0 : A.source) ?? 0, h = [], w = [];
    for (let v = 0; v < u; v++) (t.source[v] > p ? h : w).push(v);
    const C = (v, z) => v.length <= z ? v : Array.from({ length: z }, (G, q) => v[Math.floor(q * v.length / z)]), f = [...C(w, jl), ...C(h, yl)], k = l.points[l.points.length - 1], j = In(Math.max(20, k.source * 4));
    let S = Math.max(20, k.floor * 4, n.coefficient * k.source * 2);
    const M = f.map((v) => t.receiver[v]).sort((v, z) => v - z);
    S = Math.max(S, M[Math.floor(M.length * 0.98)] ?? 0);
    const I = In(Math.min(0, M[Math.floor(M.length * 5e-3)] ?? 0)), P = In(S), g = Wt - Te.left - Te.right, x = Xn - Te.top - Te.bottom, O = (v) => Te.left + Math.max(0, Math.min(1, In(v) / j)) * g, _ = (v) => Te.top + (1 - Math.max(0, Math.min(1, (In(v) - I) / (P - I)))) * x, $ = f.map((v) => `M${O(t.source[v]).toFixed(1)} ${_(t.receiver[v]).toFixed(1)}h0`).join(""), V = l.points[0], H = (v) => {
      let G = "";
      for (let q = 0; q <= 48; q++) {
        const Y = ta * Math.sinh(j * q / 48), r = V.floor + v * (Y - V.source);
        G += `${q === 0 ? "M" : "L"}${O(Y).toFixed(1)} ${_(r).toFixed(1)}`;
      }
      return G;
    };
    return {
      points: $,
      matrixLine: H(n.coefficient),
      boundLine: H(l.upperBound),
      floors: l.points.map((v) => ({ x: O(v.source), y: _(v.floor) })),
      xTicks: io.filter((v) => In(v) <= j).map((v) => ({ tick: v, at: O(v) })),
      yTicks: io.filter((v) => In(v) <= P).map((v) => ({ tick: v, at: _(v) }))
    };
  }, [t, l, n.coefficient]);
  if (!l || !c) return null;
  const m = (u) => `${(u * 100).toFixed(2)}%`;
  return /* @__PURE__ */ e.jsxs("figure", { className: "gl-comp-floor-plot", children: [
    /* @__PURE__ */ e.jsxs(
      "svg",
      {
        viewBox: `0 0 ${Wt} ${Xn}`,
        role: "img",
        "aria-label": a("Receiver floor against source signal for {source} to {receiver}: matrix {matrix}, events allow at most {bound}", {
          source: i,
          receiver: o,
          matrix: m(n.coefficient),
          bound: m(l.upperBound)
        }),
        children: [
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-floor-frame",
              x: Te.left,
              y: Te.top,
              width: Wt - Te.left - Te.right,
              height: Xn - Te.top - Te.bottom
            }
          ),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-floor-events", d: c.points }),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-floor-bound", d: c.boundLine }),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-floor-matrix", d: c.matrixLine }),
          c.floors.map((u, p) => /* @__PURE__ */ e.jsx("circle", { className: "gl-comp-floor-point", cx: u.x, cy: u.y, r: 3 }, p)),
          c.xTicks.map(({ tick: u, at: p }) => /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-tick", x: p, y: Xn - Te.bottom + 11, textAnchor: "middle", children: oo(u) }, `x${u}`)),
          c.yTicks.map(({ tick: u, at: p }) => /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-tick", x: Te.left - 4, y: p + 3, textAnchor: "end", children: oo(u) }, `y${u}`)),
          /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-axis", x: Te.left + (Wt - Te.left - Te.right) / 2, y: Xn - 4, textAnchor: "middle", children: a("{channel} (counts)", { channel: i }) }),
          /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-axis", transform: `translate(9 ${Te.top + (Xn - Te.top - Te.bottom) / 2}) rotate(-90)`, textAnchor: "middle", children: a("{channel} (counts)", { channel: o }) })
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs("figcaption", { children: [
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("i", { className: "is-point", "aria-hidden": "true" }),
        a("Receiver floor per group of events")
      ] }),
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("i", { className: "is-matrix", "aria-hidden": "true" }),
        a("Matrix {value}", { value: m(n.coefficient) })
      ] }),
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("i", { className: "is-bound", "aria-hidden": "true" }),
        a("Most the events allow {value}", { value: m(l.upperBound) })
      ] })
    ] })
  ] });
}
function Be(n) {
  const t = n * 100;
  return `${t.toFixed(Math.abs(t) >= 10 ? 1 : 2)}%`;
}
function Nl(n) {
  const t = n.floor;
  if (!t || n.floorLower === null || n.detectionLimit === null) return { text: "not read", values: {} };
  const i = Be(t.upperBound), o = Be(n.floorLower);
  switch (n.verdict) {
    case "above-data":
    case "upper-bound-only":
      return { text: "at most {bound}", values: { bound: i } };
    case "below-floor":
      return { text: "{lower} to {bound}", values: { lower: o, bound: i } };
    case "too-dim":
      return { text: "readable from {limit}", values: { limit: Be(n.detectionLimit) } };
    case "unreadable":
      return { text: "not read", values: {} };
    case "consistent":
      return n.coefficient > 0 ? { text: "{lower} to {bound}", values: { lower: o, bound: i } } : { text: "below {bound}", values: { bound: Be(Math.max(t.upperBound, n.detectionLimit)) } };
  }
}
function sa(n) {
  const t = n.floor, i = {
    matrix: Be(n.coefficient),
    floor: t ? Be(t.slope) : "",
    lower: n.floorLower !== null ? Be(n.floorLower) : "",
    bound: t ? Be(t.upperBound) : "",
    limit: n.detectionLimit !== null ? Be(n.detectionLimit) : "",
    route: n.interaction,
    events: n.unmeasuredEvents !== void 0 ? n.unmeasuredEvents.toLocaleString("en-US") : ""
  };
  switch (n.verdict) {
    case "above-data":
      return {
        tone: "above",
        label: "Matrix above the events",
        detail: "The matrix value ({matrix}) is more than these events allow (at most {bound}).",
        values: i
      };
    case "below-floor":
      return n.coefficient > 0 ? {
        tone: "below",
        label: "Matrix below the floor",
        detail: "The receiver's floor rises with the source by {floor} ({lower} to {bound}); the matrix value is {matrix}.",
        values: i
      } : {
        tone: "below",
        label: "Possible missing coefficient",
        detail: "The receiver's floor rises with the source by {floor} ({lower} to {bound}) on a pair with a physical route ({route}); the matrix holds no value.",
        values: i
      };
    case "upper-bound-only":
      return {
        tone: "bound",
        label: "Upper bound only",
        detail: n.upperBoundReason === "loose-bound" ? "These events only cap the coefficient at {bound}, above any spillover expected between two masses, so they neither support nor contradict the matrix value ({matrix})." : n.upperBoundReason === "no-physical-route" ? "The receiver follows the source, but these masses have no physical route for spillover: read as a marker on the same cells. The events cap the coefficient at {bound}." : n.upperBoundReason === "above-plausible" ? "The receiver rises with the source by {floor}, steeper than spillover: a marker on the same cells. The events cap the coefficient at {bound}; a population without the receiver's marker could read it." : "The receiver's marker is on the source's bright cells, so the events only cap the coefficient at {bound}. A population without the receiver's marker could read it.",
        values: i
      };
    case "consistent":
      return {
        tone: "consistent",
        label: "Consistent",
        detail: n.coefficient <= 0 ? "No spillover is seen in these events; one of {limit} or more would show." : t && n.floorLower !== null && n.coefficient >= n.floorLower && n.coefficient <= t.upperBound ? "The matrix value ({matrix}) lies within what these events support ({lower} to {bound})." : "The matrix value ({matrix}) is outside what these events support ({lower} to {bound}), but by less than the screen's margin.",
        values: i
      };
    case "unreadable":
      return {
        tone: "above",
        label: "Not read",
        detail: n.unmeasuredEvents !== void 0 ? "The receiver has no value on {events} of the source's events, so this pair is not read and says nothing for the matrix value ({matrix})." : "These events give no fit for this pair, so it is not read and says nothing for the matrix value ({matrix}).",
        values: i
      };
    case "too-dim":
      return {
        tone: "dim",
        label: "Source too dim",
        detail: n.coefficient > 0 ? "The source is not bright enough in these events to read the matrix value ({matrix}); a coefficient of {limit} or more would show." : "The source is not bright enough in these events to read this pair; only a coefficient of {limit} or more would show.",
        values: i
      };
  }
}
const ao = {
  attention: ["above-data", "below-floor", "unreadable"],
  bound: ["upper-bound-only"],
  consistent: ["consistent"],
  dim: ["too-dim"],
  all: ["above-data", "below-floor", "unreadable", "upper-bound-only", "consistent", "too-dim"]
}, ro = {
  attention: "Needs a look",
  bound: "Upper bound only",
  consistent: "Consistent",
  dim: "Too dim",
  all: "All pairs"
};
function Cl({
  state: n,
  channelLabel: t,
  populationName: i,
  selected: o,
  onSelect: a,
  isStaged: l,
  canStage: c,
  pairInMatrix: m,
  onStage: u,
  onRunAgain: p
}) {
  var g;
  const { t: h } = Oe(), [w, C] = T.useState("attention"), f = n.result, k = T.useMemo(() => {
    const x = { attention: 0, bound: 0, consistent: 0, dim: 0, all: 0 };
    for (const O of (f == null ? void 0 : f.pairs) ?? []) {
      x.all++;
      for (const _ of ["attention", "bound", "consistent", "dim"])
        ao[_].includes(O.verdict) && x[_]++;
    }
    return x;
  }, [f]), j = T.useMemo(
    () => ((f == null ? void 0 : f.pairs) ?? []).filter((x) => ao[w].includes(x.verdict)),
    [w, f]
  ), S = (g = f == null ? void 0 : f.oxide) != null && g.shared ? f.oxide : null, M = T.useMemo(() => !S || !f ? [] : f.pairs.filter((x) => x.interaction === "oxide (+16)" && x.coefficient > 0 && m(x.source, x.receiver)).map((x) => ({ source: x.source, receiver: x.receiver, value: x.coefficient * S.ratio })), [S, f, m]), I = n.status === "running", P = (x) => {
    const O = sa(x), _ = Nl(x), $ = na(x), V = (o == null ? void 0 : o.source) === x.source && o.receiver === x.receiver, H = l(x.source, x.receiver), A = `${t(x.source)} → ${t(x.receiver)}`;
    return /* @__PURE__ */ e.jsxs(
      "tr",
      {
        className: `${V ? "is-selected" : ""}${H ? " is-staged" : ""}`,
        "aria-selected": V,
        onClick: () => a(x.source, x.receiver),
        children: [
          /* @__PURE__ */ e.jsx("th", { scope: "row", children: /* @__PURE__ */ e.jsxs("button", { type: "button", className: "gl-comp-screen-pair", onClick: () => a(x.source, x.receiver), children: [
            /* @__PURE__ */ e.jsx("strong", { children: A }),
            /* @__PURE__ */ e.jsxs("small", { children: [
              x.source,
              " → ",
              x.receiver,
              ` · ${x.interaction === "other" ? h("no physical route") : x.interaction}`,
              x.receiverUnlabelled ? ` · ${h("receiver has no antibody")}` : ""
            ] })
          ] }) }),
          /* @__PURE__ */ e.jsxs("td", { className: "is-number", children: [
            Be(x.coefficient),
            H && /* @__PURE__ */ e.jsx("em", { children: h("staged") })
          ] }),
          /* @__PURE__ */ e.jsx("td", { className: "is-number", children: h(_.text, _.values) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: `gl-comp-screen-reading is-${O.tone}`, title: h(O.detail, O.values), children: h(O.label) }) }),
          /* @__PURE__ */ e.jsxs("td", { children: [
            $ !== null && !m(x.source, x.receiver) && /* @__PURE__ */ e.jsx("small", { className: "gl-comp-screen-unstageable", children: h("The matrix has no {source} row to stage {value} in.", { source: x.source, value: Be($) }) }),
            $ !== null && m(x.source, x.receiver) && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                disabled: !c,
                "aria-label": h("Stage {value} for {pair}", { value: Be($), pair: A }),
                onClick: (v) => {
                  v.stopPropagation(), a(x.source, x.receiver), u([{ source: x.source, receiver: x.receiver, value: $ }]);
                },
                children: h("Stage {value}", { value: Be($) })
              }
            )
          ] })
        ]
      },
      `${x.source}>${x.receiver}`
    );
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-attention gl-comp-screen", "aria-labelledby": "comp-screen-heading", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-head", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h3", { id: "comp-screen-heading", children: h("Matrix against the events") }),
        /* @__PURE__ */ e.jsx("p", { children: h("Each pair's matrix value beside the coefficient this file's stored counts support. Spillover puts a floor under the receiver that rises with the source; a marker on the same cells only adds counts above it. A reading is a prompt to look at the pair, and nothing here changes the matrix until you apply it.") })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-actions", children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: I, onClick: p, children: h("Read again") }) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-screen-scope", role: "status", "aria-live": "polite", children: [
      I ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, n.total), value: n.completed }),
        /* @__PURE__ */ e.jsx("span", { children: h("Reading {completed} of {total} source channels…", { completed: n.completed, total: n.total }) })
      ] }) : f ? /* @__PURE__ */ e.jsx("span", { children: h("{pairs} pairs read from {events} events of {population}.", {
        pairs: f.pairs.length.toLocaleString(),
        events: f.eventCount.toLocaleString(),
        population: i ?? h("All Events")
      }) }) : /* @__PURE__ */ e.jsx("span", { children: h("Not read yet.") }),
      i === null && /* @__PURE__ */ e.jsx("small", { children: h("Every event is in scope. Beads, debris and doublets carry signal in many channels at once and can be read as spillover: choose a population of single cells under Review scope.") }),
      f && f.unreadSources.length > 0 && /* @__PURE__ */ e.jsx("small", { children: h("{count} source channels could not be read (too few events, or no range): {channels}", {
        count: f.unreadSources.length,
        channels: f.unreadSources.map(({ source: x }) => t(x)).join(", ")
      }) })
    ] }),
    S && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-screen-oxide", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("strong", { children: h("Oxide (+16) pairs share a factor of {ratio}", { ratio: S.ratio.toFixed(2) }) }),
        /* @__PURE__ */ e.jsx("span", { children: h("Across {count} oxide pairs these events support {low} to {high} times the matrix value. Oxide formation follows the run's plasma conditions, so a matrix from another run can be off by one factor in every oxide pair.", {
          count: S.pairs.length,
          low: S.lowestRatio.toFixed(2),
          high: S.highestRatio.toFixed(2)
        }) })
      ] }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-mini-btn",
          disabled: !c || M.length === 0,
          onClick: () => u(M),
          children: h("Stage {count} oxide values × {ratio}", { count: M.length, ratio: S.ratio.toFixed(2) })
        }
      )
    ] }),
    f && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-screen-filters", role: "tablist", "aria-label": h("Pairs by reading"), children: Object.keys(ro).map((x) => /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": w === x,
          className: `gl-chip${w === x ? " active" : ""}`,
          onClick: () => C(x),
          children: [
            h(ro[x]),
            " (",
            k[x],
            ")"
          ]
        },
        x
      )) }),
      j.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-empty", children: h(w === "attention" ? "No pair's matrix value disagrees with these events." : "No pair has this reading.") }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-screen-table-wrap", children: /* @__PURE__ */ e.jsxs("table", { className: "gl-comp-screen-table", children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { scope: "col", children: h("Source → receiver") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", className: "is-number", children: h("Matrix") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", className: "is-number", children: h("Events support") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", children: h("Reading") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", children: /* @__PURE__ */ e.jsx("span", { className: "gl-sr-only", children: h("Stage") }) })
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: j.map(P) })
      ] }) })
    ] })
  ] });
}
function Sl(n, t) {
  const i = new Map(n.channels.map((a, l) => [a.pnn, l])), o = /* @__PURE__ */ new Map();
  return {
    eventCount: t.length,
    channels: n.channels.map((a) => ({ pnn: a.pnn, marker: a.marker })),
    values(a) {
      const l = o.get(a);
      if (l) return l;
      const c = i.get(a);
      if (c === void 0) return null;
      const m = n.originalColumnData(c), u = new Float64Array(t.length);
      for (let p = 0; p < u.length; p++) u[p] = m[t[p]];
      return o.set(a, u), u;
    }
  };
}
const Ml = 12, lo = { status: "idle", completed: 0, total: 0, result: null, data: null };
function kl(n) {
  const { enabled: t, sample: i, eventIndices: o, matrix: a, revision: l } = n, [c, m] = T.useState(lo), u = T.useRef(null);
  return T.useEffect(() => {
    if (!a) {
      u.current = null, m(lo);
      return;
    }
    if (!t) return;
    const p = [i, o, a, l];
    if (u.current && p.every((S, M) => S === u.current[M])) return;
    let h = !1, w = null;
    const C = Sl(i, o), f = xl(C, a);
    let k = 0;
    m((S) => ({ ...S, status: "running", completed: 0, total: f.stepCount }));
    const j = () => {
      if (h) return;
      const S = performance.now();
      let M = !0;
      for (; M && performance.now() - S < Ml; )
        M = f.step(), k++;
      if (M) {
        m((I) => ({ ...I, status: "running", completed: k, total: f.stepCount })), w = setTimeout(j, 0);
        return;
      }
      u.current = p, m({ status: "done", completed: f.stepCount, total: f.stepCount, result: f.result(), data: C });
    };
    return w = setTimeout(j, 0), () => {
      h = !0, w !== null && clearTimeout(w);
    };
  }, [t, o, a, l, i]), c;
}
const El = Object.freeze({ values: Object.freeze({}), revision: 0 });
function Tl(n, t) {
  if (n === t) return !0;
  const i = Object.keys(n);
  return i.length !== Object.keys(t).length ? !1 : i.every((o) => Object.prototype.hasOwnProperty.call(t, o) && Object.is(n[o], t[o]));
}
function Al(n, t) {
  const i = typeof t == "function" ? t(n.values) : t;
  return {
    values: i,
    revision: Tl(n.values, i) ? n.revision : n.revision + 1
  };
}
function Fl() {
  const [n, t] = T.useState(El), i = T.useCallback((o) => {
    t((a) => Al(a, o));
  }, []);
  return { stagedCoefficients: n.values, stagedRevision: n.revision, setStagedCoefficients: i };
}
function Il(n, t) {
  const i = n.index(t);
  if (i !== void 0) return i;
  const o = n.channels.findIndex((a) => a.pnn === t);
  return o < 0 ? void 0 : o;
}
function Hs(n, t) {
  if (n.length === 0) return 0;
  const i = Math.max(0, Math.min(1, t)) * (n.length - 1), o = Math.floor(i), a = Math.ceil(i);
  return o === a ? n[o] : n[o] + (n[a] - n[o]) * (i - o);
}
function $l(n) {
  const t = n.filter(Number.isFinite).sort((l, c) => l - c);
  if (t.length === 0) return [-1, 1];
  let i = Hs(t, 2e-3), o = Hs(t, 0.998);
  if (!(o > i)) {
    const l = Number.isFinite(i) ? i : 0, c = Math.max(1, Math.abs(l) * 0.05);
    return [l - c, l + c];
  }
  const a = (o - i) * 0.035;
  return i -= a, o += a, [i, o];
}
function Rl(n) {
  if (n.length === 0) return "0:empty";
  let t = 2166136261;
  for (const i of n)
    t ^= i, t = Math.imul(t, 16777619) >>> 0;
  return `${n.length}:${n[0]}:${n[n.length - 1]}:${t.toString(16)}`;
}
function Ll(n, t, i = {}) {
  var m;
  if (n.compensatedLayerStatus().state !== "ready")
    return { ready: !1, reason: "Apply compensation before comparing Uncompensated and Compensated data." };
  const a = ((m = i.fixedEventIndices) == null ? void 0 : m.slice()) ?? Cn(
    n.fcs.nEvents,
    i.maxEvents ?? 2500,
    i.eventMask
  );
  for (const u of a)
    if (u >= n.fcs.nEvents || i.eventMask && !i.eventMask[u])
      return { ready: !1, reason: "The frozen global-inspector event selection is no longer valid." };
  const l = /* @__PURE__ */ new Map();
  for (const u of Array.from(new Set(t))) {
    const p = Il(n, u);
    if (p === void 0) continue;
    const h = n.channels[p], w = n.originalColumnData(p), C = n.compensatedColumnData(p), f = new Float64Array(a.length), k = new Float64Array(a.length), j = new Float64Array(a.length), S = new Float64Array(a.length), M = [];
    for (let g = 0; g < a.length; g++) {
      const x = a[g], O = w[x], _ = C[x], $ = n.rawToDisplay(h.key, O), V = n.rawToDisplay(h.key, _);
      f[g] = O, k[g] = _, j[g] = $, S[g] = V, Number.isFinite($) && M.push($), Number.isFinite(V) && M.push(V);
    }
    const I = $l(M), P = Object.freeze({
      key: h.key,
      pnn: h.pnn,
      range: I,
      ticks: n.channelTicks(p, [I[0], I[1]]),
      originalRaw: f,
      compensatedRaw: k,
      originalDisplay: j,
      compensatedDisplay: S
    });
    l.set(u, P), l.set(h.key, P), l.set(h.pnn, P);
  }
  const c = i.eventMask ? i.eligibleEventCount ?? i.eventMask.reduce((u, p) => u + (p ? 1 : 0), 0) : n.fcs.nEvents;
  return {
    ready: !0,
    dataset: Object.freeze({
      eventIndices: a,
      eventSignature: Rl(a),
      eligibleEventCount: c,
      channels: l
    })
  };
}
function co(n, t, i, o, a, l, c) {
  const m = [], u = [];
  let p = 0, h = 0, w = 0;
  for (const C of a) {
    m.push(Math.max(l[0], Math.min(l[1], n[C]))), u.push(Math.max(c[0], Math.min(c[1], t[C])));
    const f = Math.abs(i[C]) <= 1e-12, k = Math.abs(o[C]) <= 1e-12;
    f && p++, k && h++, f && k && w++;
  }
  return {
    x: m,
    y: u,
    zeroPile: Object.freeze({ source: p, receiver: h, corner: w })
  };
}
function ia(n, t, i) {
  const o = n.channels.get(t), a = n.channels.get(i);
  if (!o || !a)
    return { ready: !1, reason: "One or both channels are absent from the frozen global-inspector dataset." };
  const l = [];
  for (let c = 0; c < n.eventIndices.length; c++)
    [
      o.originalDisplay[c],
      a.originalDisplay[c],
      o.compensatedDisplay[c],
      a.compensatedDisplay[c]
    ].every(Number.isFinite) && l.push(c);
  return {
    ready: !0,
    preview: Object.freeze({
      eventCount: l.length,
      totalEvents: n.eligibleEventCount,
      eventSignature: n.eventSignature,
      xRange: o.range,
      yRange: a.range,
      xTicks: o.ticks,
      yTicks: a.ticks,
      original: co(
        o.originalDisplay,
        a.originalDisplay,
        o.originalRaw,
        a.originalRaw,
        l,
        o.range,
        a.range
      ),
      compensated: co(
        o.compensatedDisplay,
        a.compensatedDisplay,
        o.compensatedRaw,
        a.compensatedRaw,
        l,
        o.range,
        a.range
      )
    })
  };
}
function uo(n, t, i, o, a) {
  const l = Math.max(1, Math.min(24, Math.round(a) || 3)), c = 256, m = l, u = c + 2 * m, p = new Float64Array(u * u), h = Math.max(1e-12, t[1] - t[0]), w = Math.max(1e-12, i[1] - i[0]);
  for (let M = 0; M < n.x.length; M++) {
    const I = Math.max(0, Math.min(
      u - 1,
      Math.floor((n.x[M] - t[0]) / h * c) + m
    )), P = Math.max(0, Math.min(
      u - 1,
      Math.floor((n.y[M] - i[0]) / w * c) + m
    ));
    p[P * u + I]++;
  }
  const C = new Float64Array(u * u), f = (l * 2 + 1) ** 2, k = u + 1, j = new Float64Array(k * k);
  for (let M = 0; M < u; M++) {
    let I = 0;
    for (let P = 0; P < u; P++)
      I += p[M * u + P], j[(M + 1) * k + P + 1] = j[M * k + P + 1] + I;
  }
  for (let M = l; M < u - l; M++) {
    const I = M - l, P = M + l + 1;
    for (let g = l; g < u - l; g++) {
      const x = g - l, O = g + l + 1, _ = j[P * k + O] - j[I * k + O] - j[P * k + x] + j[I * k + x];
      C[M * u + g] = _ / f;
    }
  }
  const S = [];
  for (let M = m; M < m + c; M++)
    for (let I = m; I < m + c; I++) {
      const P = C[M * u + I];
      P > 0 && S.push(P);
    }
  return S.sort((M, I) => M - I), S.length === 0 ? 1 : Math.max(1e-12, Hs(S, o));
}
function ni(n, t) {
  const i = Math.max(1, Math.min(10, Number.isFinite(n) ? n : 6)), o = Math.max(1, (Number.isFinite(t) ? t : 220) - 50);
  return Math.max(1, Math.min(24, i * 170 / o));
}
function ti(n, t = 0.95, i = 3, o = Js) {
  const a = Math.max(
    uo(n.original, n.xRange, n.yRange, t, i),
    uo(n.compensated, n.xRange, n.yRange, t, i)
  );
  return fr(a, o);
}
function ts(n, t) {
  const i = t.size / 220, o = Math.sqrt(i), a = Math.max(9, Math.min(12, 11 * o)), l = Math.max(10, Math.min(13, 12 * o));
  gr().renderMiniPlot(n, {
    plot_size: t.size,
    canvas_scale: t.canvasScale ?? 3,
    display_mode: "pseudocolor",
    x: t.panel.x,
    y: t.panel.y,
    x_range: t.preview.xRange,
    y_range: t.preview.yRange,
    x_is_logicle: !!t.preview.xTicks,
    x_logicle_ticks: t.preview.xTicks ?? null,
    y_is_logicle: !!t.preview.yTicks,
    y_logicle_ticks: t.preview.yTicks ?? null,
    x_label: t.sourceLabel,
    y_label: t.receiverLabel,
    title: t.title,
    point_size: Math.max(0.55, Math.min(1.2, 1.15 * i)) * (t.pointSize ?? 1),
    point_alpha: t.pointAlpha,
    density_clip_quantile: 0.95,
    density_color_power: t.densityColorPower,
    density_color_ceiling: t.densityColorCeiling,
    density_smoothing: t.densitySmoothingRadius,
    axis_tick_size: 6,
    axis_outer_tick_size: 0,
    plot_margins: { top: 22, right: 8 },
    font_sizes: {
      tick: a,
      axis_label: l,
      title: Math.max(10, Math.min(13, 12 * o)),
      gate_label: a
    }
  });
}
const Rn = "http://www.w3.org/2000/svg", bt = 6, Ln = 1123, jt = 794;
function oa(n) {
  return Math.ceil(Math.max(0, Math.floor(n)) / bt);
}
function ho(n) {
  return n.trim().replace(/[^a-z0-9._-]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "sample";
}
function aa(n, t) {
  return `gatelab-compensation-${ho(n.replace(/\.[^.]+$/, ""))}-${ho(t)}`;
}
function Xs(n, t, i, o) {
  const a = aa(n, t);
  return i === "pdf" || o <= 1 ? `${a}.${i}` : `${a}-${i}-pages.zip`;
}
function Yn(n, t, i, o, a = {}) {
  const l = document.createElementNS(Rn, "text");
  return l.setAttribute("x", String(i)), l.setAttribute("y", String(o)), l.setAttribute("font-family", "Arial, Helvetica, sans-serif"), l.setAttribute("font-size", String(a.size ?? 10)), l.setAttribute("font-weight", String(a.weight ?? 400)), l.setAttribute("fill", a.fill ?? "#253247"), a.anchor && l.setAttribute("text-anchor", a.anchor), l.textContent = t, n.appendChild(l), l;
}
function mo(n, t) {
  return n.length <= t ? n : `${n.slice(0, Math.max(1, t - 1))}…`;
}
function po(n, t, i, o, a, l, c, m, u, p, h, w) {
  const C = document.createElement("div");
  ts(C, {
    title: o === "original" ? "Original" : "Compensated",
    panel: i[o],
    preview: i,
    sourceLabel: t.sourceLabel,
    receiverLabel: t.receiverLabel,
    size: c,
    densityColorCeiling: u,
    densitySmoothingRadius: m,
    densityColorPower: p,
    pointAlpha: h,
    pointSize: w,
    canvasScale: 300 / 96
  });
  const f = C.querySelector("canvas"), k = C.querySelector("svg");
  if (!f || !k) throw new Error("GateLab could not render a compensation export panel.");
  const j = document.createElementNS(Rn, "g");
  j.setAttribute("transform", `translate(${a},${l})`);
  const S = document.createElementNS(Rn, "image");
  S.setAttribute("x", "0"), S.setAttribute("y", "0"), S.setAttribute("width", String(c)), S.setAttribute("height", String(c)), S.setAttribute("href", f.toDataURL("image/png")), j.appendChild(S), j.appendChild(k.cloneNode(!0)), n.appendChild(j);
}
function fo(n, t, i, o) {
  const a = document.createElementNS(Rn, "svg");
  a.setAttribute("xmlns", Rn), a.setAttribute("width", String(Ln)), a.setAttribute("height", String(jt)), a.setAttribute("viewBox", `0 0 ${Ln} ${jt}`);
  const l = document.createElementNS(Rn, "rect");
  l.setAttribute("width", "100%"), l.setAttribute("height", "100%"), l.setAttribute("fill", "#ffffff"), a.appendChild(l), Yn(a, "GateLab compensation comparison", 28, 23, { size: 15, weight: 700 }), Yn(
    a,
    mo(`${t.sampleName} · ${t.populationName} · ${t.profileName} · ${t.filterLabel}`, 150),
    28,
    41,
    { size: 9, fill: "#5f6d80" }
  ), Yn(a, `Page ${i + 1} of ${o}`, Ln - 28, 23, {
    size: 9,
    fill: "#5f6d80",
    anchor: "end"
  });
  const c = 28, m = 18, u = 53, p = 771, h = (Ln - c * 2 - m) / 2, w = (p - u) / 3, C = 204, f = 12, k = C * 2 + f;
  return n.forEach((j, S) => {
    const M = j.buildPreview(), I = ni(t.densitySmoothing, C), P = ti(
      M,
      0.95,
      I,
      t.densityColorPower
    ), g = S % 2, x = Math.floor(S / 2), O = c + g * (h + m), _ = u + x * w, $ = O + (h - k) / 2, V = _ + 25, H = j.relationship && j.relationship !== "other" ? ` · ${j.relationship}` : "";
    if (Yn(
      a,
      mo(`${j.sourceLabel} → ${j.receiverLabel}`, 58),
      O + 5,
      _ + 14,
      { size: 10.5, weight: 700 }
    ), Yn(
      a,
      `matrix ${(j.coefficient * 100).toFixed(1)}%${H}`,
      O + h - 5,
      _ + 14,
      { size: 8.5, fill: "#5f6d80", anchor: "end" }
    ), po(a, j, M, "original", $, V, C, I, P, t.densityColorPower, t.pointAlpha, t.pointSize ?? 1), po(a, j, M, "compensated", $ + C + f, V, C, I, P, t.densityColorPower, t.pointAlpha, t.pointSize ?? 1), x < 2) {
      const A = document.createElementNS(Rn, "line");
      A.setAttribute("x1", String(O)), A.setAttribute("x2", String(O + h)), A.setAttribute("y1", String(_ + w - 3)), A.setAttribute("y2", String(_ + w - 3)), A.setAttribute("stroke", "#e6eaf0"), A.setAttribute("stroke-width", "1"), a.appendChild(A);
    }
  }), Yn(
    a,
    "Paired panels use the same frozen events, axes, transform, density scale, and off-scale edge piling.",
    28,
    786,
    { size: 8, fill: "#718096" }
  ), a;
}
function go(n) {
  return br(n, { widthPx: Ln, heightPx: jt }), `<?xml version="1.0" encoding="UTF-8"?>
${new XMLSerializer().serializeToString(n)}`;
}
async function vo(n, t = 300) {
  const i = URL.createObjectURL(new Blob([n], { type: "image/svg+xml" }));
  try {
    const o = await new Promise((m, u) => {
      const p = new Image();
      p.onload = () => m(p), p.onerror = () => u(new Error("GateLab could not rasterize the compensation export page.")), p.src = i;
    }), a = Math.max(1, t / 96), l = document.createElement("canvas");
    l.width = Math.round(Ln * a), l.height = Math.round(jt * a);
    const c = l.getContext("2d");
    if (!c) throw new Error("Canvas export is unavailable in this browser.");
    return c.fillStyle = "#ffffff", c.fillRect(0, 0, l.width, l.height), c.scale(a, a), c.drawImage(o, 0, 0, Ln, jt), await new Promise((m, u) => {
      l.toBlob((p) => p ? m(p) : u(new Error("GateLab could not encode the PNG export.")), "image/png");
    });
  } finally {
    URL.revokeObjectURL(i);
  }
}
function xo(n, t) {
  const i = URL.createObjectURL(n), o = document.createElement("a");
  o.href = i, o.download = t, document.body.appendChild(o), o.click(), o.remove(), setTimeout(() => URL.revokeObjectURL(i), 1e3);
}
function Pl(n, t, i, o) {
  const a = Math.max(2, String(i).length);
  return `${n}-page-${String(t + 1).padStart(a, "0")}.${o}`;
}
async function Ol(n, t, i, o) {
  const a = oa(n.length);
  if (a === 0) throw new Error("No compensation pairs are available to export.");
  const l = aa(t.sampleName, t.populationName);
  if (i === "pdf") {
    const { jsPDF: p } = await import("./jspdf.es.min-Cq-NLzHX.js").then((f) => f.j), h = new p({ orientation: "landscape", unit: "pt", format: "a4", compress: !0 }), w = h.internal.pageSize.getWidth(), C = h.internal.pageSize.getHeight();
    for (let f = 0; f < a; f++) {
      f > 0 && h.addPage("a4", "landscape");
      const k = n.slice(
        f * bt,
        (f + 1) * bt
      ), j = go(fo(k, t, f, a)), S = await vo(j), M = await new Promise((I, P) => {
        const g = new FileReader();
        g.onload = () => I(String(g.result)), g.onerror = () => P(g.error ?? new Error("GateLab could not read an export page.")), g.readAsDataURL(S);
      });
      h.addImage(M, "PNG", 0, 0, w, C, void 0, "FAST"), o == null || o({ completedPages: f + 1, totalPages: a }), await new Promise((I) => setTimeout(I, 0));
    }
    h.save(Xs(t.sampleName, t.populationName, i, a));
    return;
  }
  const c = {};
  let m = null;
  for (let p = 0; p < a; p++) {
    const h = n.slice(
      p * bt,
      (p + 1) * bt
    ), w = go(fo(h, t, p, a)), C = Pl(l, p, a, i);
    if (i === "svg") {
      const f = vr(w);
      c[C] = f, a === 1 && (m = new Blob([f], { type: "image/svg+xml" }));
    } else {
      const f = await vo(w), k = new Uint8Array(await f.arrayBuffer());
      c[C] = k, a === 1 && (m = f);
    }
    o == null || o({ completedPages: p + 1, totalPages: a }), await new Promise((f) => setTimeout(f, 0));
  }
  const u = Xs(
    t.sampleName,
    t.populationName,
    i,
    a
  );
  xo(a === 1 && m ? m : new Blob([xr(c, { level: 6 })], { type: "application/zip" }), u);
}
const _l = [
  { format: "pdf", title: "PDF", detail: "One multipage A4 landscape document." },
  { format: "png", title: "PNG", detail: "300 DPI numbered pages; multiple pages download as a ZIP." },
  { format: "svg", title: "SVG", detail: "Vector text and axes with embedded high-resolution density layers; multiple pages download as a ZIP." }
];
function Dl({
  sampleName: n,
  populationName: t,
  filterLabel: i,
  pairCount: o,
  onExport: a,
  onClose: l
}) {
  const { t: c } = Oe(), [m, u] = T.useState("pdf"), [p, h] = T.useState(null), [w, C] = T.useState(null), f = oa(o), k = p !== null && p.completedPages < p.totalPages, j = Xs(n, t, m, f), S = async () => {
    C(null), h({ completedPages: 0, totalPages: f });
    try {
      await a(m, h), l();
    } catch (M) {
      h(null), C(M instanceof Error ? M.message : String(M));
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-backdrop", children: [
    /* @__PURE__ */ e.jsx(Bo, { onClose: k ? null : l }),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "gl-modal gl-comp-export-modal gl-comp-comparison-export-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "comp-comparison-export-title",
        children: [
          /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-comparison-export-title", children: c("Export compensation comparison") }),
          /* @__PURE__ */ e.jsx("p", { className: "gl-comp-export-intro", children: c("Export the currently filtered channel pairs as clean paired Original and Compensated biplots. Every pair retains the same frozen events, axes, transform, density scale, and edge piling in both panels.") }),
          /* @__PURE__ */ e.jsxs("fieldset", { className: "gl-comp-export-versions gl-comp-comparison-export-formats", children: [
            /* @__PURE__ */ e.jsx("legend", { children: c("Format") }),
            _l.map((M) => /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "compensation-comparison-export-format",
                  value: M.format,
                  checked: m === M.format,
                  disabled: k,
                  onChange: () => u(M.format)
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { children: [
                /* @__PURE__ */ e.jsx("strong", { children: M.title }),
                /* @__PURE__ */ e.jsx("small", { children: c(M.detail) })
              ] })
            ] }, M.format))
          ] }),
          /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-export-summary gl-comp-comparison-export-summary", children: [
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("File") }),
              /* @__PURE__ */ e.jsx("dd", { title: j, children: j })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Scope") }),
              /* @__PURE__ */ e.jsx("dd", { children: c(o === 1 ? "{count} filtered pair · both assays" : "{count} filtered pairs · both assays", { count: o.toLocaleString() }) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Pages") }),
              /* @__PURE__ */ e.jsx("dd", { children: c(f === 1 ? "{count} A4 landscape page · six pairs per page" : "{count} A4 landscape pages · six pairs per page", { count: f.toLocaleString() }) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Population") }),
              /* @__PURE__ */ e.jsx("dd", { title: t, children: t })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Filter") }),
              /* @__PURE__ */ e.jsx("dd", { title: i, children: i })
            ] })
          ] }),
          p && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-comparison-export-progress", role: "status", "aria-live": "polite", children: [
            /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, p.totalPages), value: p.completedPages }),
            /* @__PURE__ */ e.jsx("span", { children: c("Rendering page {current} of {total}", { current: Math.min(p.completedPages + 1, p.totalPages), total: p.totalPages }) })
          ] }),
          w && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "alert", children: c(w) }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: k, onClick: l, children: c("Cancel") }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", disabled: k || f === 0, onClick: () => void S(), children: k ? c("Rendering…") : c("Download {format}", { format: m.toUpperCase() }) })
          ] })
        ]
      }
    )
  ] });
}
function bo(n) {
  return `"${n.replaceAll('"', '""')}"`;
}
function yo(n, t) {
  if (!Array.isArray(n) || n.length === 0)
    throw new Error(`The ${t} channel axis is empty.`);
  const i = n.map((o, a) => {
    if (typeof o != "string" || o.trim().length === 0)
      throw new Error(`The ${t} channel at position ${a + 1} is blank or invalid.`);
    return o.trim().normalize("NFC");
  });
  if (new Set(i).size !== i.length)
    throw new Error(`The ${t} channel axis contains duplicate identities.`);
  return i;
}
function Kl(n) {
  const t = yo(n.sourceChannels, "source"), i = yo(n.receiverChannels, "receiver");
  if (!Array.isArray(n.matrix) || n.matrix.length !== t.length)
    throw new Error("The spill matrix row count does not match its source channel axis.");
  const o = [
    ["channel", ...i].map(bo).join(",")
  ];
  return n.matrix.forEach((a, l) => {
    if (!Array.isArray(a) || a.length !== i.length)
      throw new Error(
        `Spill matrix row ${l + 1} does not match the receiver channel axis.`
      );
    const c = a.map((m, u) => {
      if (typeof m != "number" || !Number.isFinite(m))
        throw new Error(
          `Spill coefficient ${t[l]} → ${i[u]} is not finite.`
        );
      return Object.is(m, -0) ? "0" : String(m);
    });
    o.push([bo(t[l]), ...c].join(","));
  }), `${o.join(`
`)}
`;
}
function zl(n, t = "installed") {
  return `${n.replace(/\.(?:csv|tsv|txt)$/i, "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9._-]+/g, "_").replace(/_+/g, "_").replace(/^[._-]+|[._-]+$/g, "").slice(0, 90) || "gatelab"}${t === "working" ? "_working" : ""}_spill_matrix.csv`;
}
function Ul(n) {
  return [
    "spill <- as.matrix(read.csv(",
    `  "${n.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}",`,
    "  row.names = 1,",
    "  check.names = FALSE,",
    '  fileEncoding = "UTF-8"',
    "))",
    'storage.mode(spill) <- "double"'
  ].join(`
`);
}
function ra({
  profileLabel: n,
  installedLabel: t,
  installedMatrix: i,
  workingMatrix: o = null,
  pendingEditCount: a = 0,
  onClose: l
}) {
  const { t: c } = Oe(), [m, u] = T.useState("installed"), [p, h] = T.useState(null), w = m === "working" && o ? o : i, C = zl(n, m), f = T.useMemo(
    () => Ul(C),
    [C]
  ), k = () => {
    h(null);
    try {
      const S = Kl(w), M = URL.createObjectURL(new Blob([S], { type: "text/csv;charset=utf-8" })), I = document.createElement("a");
      I.href = M, I.download = C, document.body.appendChild(I), I.click(), I.remove(), setTimeout(() => URL.revokeObjectURL(M), 1e3);
    } catch (S) {
      h(S instanceof Error ? S.message : String(S));
    }
  }, j = async () => {
    var S;
    if (!((S = navigator.clipboard) != null && S.writeText)) {
      h("Clipboard access is unavailable; select the R code below and copy it manually.");
      return;
    }
    try {
      await navigator.clipboard.writeText(f), h("R import code copied.");
    } catch {
      h("Clipboard access was denied; select the R code below and copy it manually.");
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-backdrop", children: [
    /* @__PURE__ */ e.jsx(Bo, { onClose: l }),
    /* @__PURE__ */ e.jsxs(
      "div",
      {
        className: "gl-modal gl-comp-export-modal",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "comp-export-title",
        children: [
          /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-export-title", children: c("Export spill matrix") }),
          /* @__PURE__ */ e.jsx("p", { className: "gl-comp-export-intro", children: c("Coefficients are exported as exact fractions, not the rounded percentages shown in the matrix. Source channels are rows and receiver channels are columns. The CSV can be imported by GateLab or base R.") }),
          o && a > 0 && /* @__PURE__ */ e.jsxs("fieldset", { className: "gl-comp-export-versions", children: [
            /* @__PURE__ */ e.jsx("legend", { children: c("Matrix version") }),
            /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "compensation-export-version",
                  value: "installed",
                  checked: m === "installed",
                  onChange: () => u("installed")
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { children: [
                /* @__PURE__ */ e.jsx("strong", { children: t }),
                /* @__PURE__ */ e.jsx("small", { children: c("Current applied scientific record") })
              ] })
            ] }),
            /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "compensation-export-version",
                  value: "working",
                  checked: m === "working",
                  onChange: () => u("working")
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { children: [
                /* @__PURE__ */ e.jsx("strong", { children: c("Working draft") }),
                /* @__PURE__ */ e.jsx("small", { children: c("{count} pending edits; not yet applied", { count: a }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-export-summary", children: [
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("File") }),
              /* @__PURE__ */ e.jsx("dd", { children: C })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Dimensions") }),
              /* @__PURE__ */ e.jsx("dd", { children: c("{sources} sources × {receivers} receivers", { sources: w.sourceChannels.length, receivers: w.receiverChannels.length }) })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Units") }),
              /* @__PURE__ */ e.jsx("dd", { children: c("Fractions (2.9% is written as 0.029)") })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-export-r-head", children: [
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("strong", { children: c("Import in R") }),
              /* @__PURE__ */ e.jsx("span", { children: c("Run after placing the CSV in the R working directory.") })
            ] }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => void j(), children: c("Copy R code") })
          ] }),
          /* @__PURE__ */ e.jsx("pre", { className: "gl-comp-export-code", children: /* @__PURE__ */ e.jsx("code", { children: f }) }),
          p && /* @__PURE__ */ e.jsx("div", { className: p.includes("copied") ? "gl-comp-status" : "gl-comp-warning", role: "status", children: p }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", onClick: l, children: c("Cancel") }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", onClick: k, children: c("Download CSV") })
          ] })
        ]
      }
    )
  ] });
}
const fn = 64, jo = 20, Bl = 5e-3, Vl = 0.5, Wl = 3, wo = 3;
function la(n, t) {
  const i = en(n, 0.05) - en(n, 5e-3);
  return Math.max(t > 0 ? t / 2e3 : 0, Number.isFinite(i) ? i : 0, 1e-6);
}
function gt(n, t) {
  let i = 0, o = n.length;
  for (; i < o; ) {
    const a = i + o >>> 1;
    n[a] < t ? i = a + 1 : o = a;
  }
  return i;
}
function ca(n, t, i) {
  const o = Ve(n, i);
  if (o.length < 2 * jo) return null;
  const a = la(o, t), l = o.map((q) => Math.asinh(q / a)), c = en(l, 1e-3), m = en(l, 0.999);
  if (!(m > c)) return null;
  const u = new Float64Array(fn), p = (m - c) / fn;
  for (let q = 0; q < l.length; q++)
    u[Math.min(fn - 1, Math.max(0, Math.floor((l[q] - c) / p)))]++;
  const h = u.map((q, Y) => (u[Math.max(0, Y - 1)] + u[Y] + u[Math.min(fn - 1, Y + 1)]) / 3), w = new Float64Array(fn), C = new Float64Array(fn);
  for (let q = 1; q < fn; q++) w[q] = Math.max(w[q - 1], h[q - 1]);
  for (let q = fn - 2; q >= 0; q--) C[q] = Math.max(C[q + 1], h[q + 1]);
  let f = -1 / 0, k = 0, j = 0;
  for (let q = 1; q < fn - 1; q++) {
    const Y = Math.min(w[q], C[q]) - h[q];
    Y > f + 1e-9 ? (f = Y, k = q, j = q) : Math.abs(Y - f) <= 1e-9 && q === j + 1 && (j = q);
  }
  const S = k + j >> 1, M = c + (S + 0.5) * p, I = gt(l, M), P = Math.min(w[S], C[S]), g = P > 0 ? h[S] / P : 1, x = Zt(l.slice(0, I)), O = Zt(l.slice(I)), _ = Math.hypot(x.rsd, O.rsd), $ = I === 0 || I === l.length ? 0 : _ > 0 ? Math.SQRT2 * (O.median - x.median) / _ : 1 / 0, V = Math.max(jo, Bl * l.length), H = I >= V && l.length - I >= V && g <= Vl && $ >= Wl, A = (q) => Math.sinh(q) * a, v = A(M);
  let z = H ? Math.min(v, A(x.median + wo * x.rsd)) : v, G = H ? Math.max(v, A(O.median - wo * O.rsd)) : v;
  return gt(o, z) < I / 2 && (z = v), o.length - gt(o, G) < (o.length - I) / 2 && (G = v), {
    bimodal: H,
    cut: v,
    negativeUpper: z,
    positiveLower: G,
    negativeCount: gt(o, z),
    positiveCount: o.length - gt(o, G),
    separation: $,
    valleyRatio: g,
    cofactor: a,
    negativeSpread: x.rsd,
    positiveSpread: O.rsd
  };
}
function ql(n) {
  const t = en(n, 0.99);
  return t + 2 * (t - en(n, 0.5));
}
const da = 5e4, Gl = 0.01, No = 50;
function Zn(n) {
  const t = /* @__PURE__ */ new Map();
  let i;
  for (const o of n) {
    const a = (t.get(o) ?? 0) + 1;
    t.set(o, a), (i === void 0 || a > (t.get(i) ?? 0)) && (i = o);
  }
  return i;
}
function Hl(n, t, i) {
  const o = [...n, ...t], a = [...t, ...n], l = [], c = [], m = (h) => h.filter((w) => w != null);
  for (const h of i) {
    let w = !1;
    for (const C of ["voltage", "gain"]) {
      const f = (j) => {
        var S;
        return (S = j.channels.find((M) => M.pnn === h)) == null ? void 0 : S[C];
      }, k = Zn(m(a.map(f))) ?? Zn(m(o.map(f)));
      if (k !== void 0) {
        w = !0;
        for (const j of o) {
          const S = f(j);
          S != null && S !== k && l.push({ code: "setting-differs", setting: C, fileId: j.id, channel: h, value: S, expected: k });
        }
      }
    }
    w || c.push(h);
  }
  c.length > 0 && l.push({ code: "settings-not-recorded", channels: c });
  const u = Zn(m(a.map((h) => h.cytometer))) ?? Zn(m(o.map((h) => h.cytometer))), p = Zn(m(a.map((h) => h.acquired))) ?? Zn(m(o.map((h) => h.acquired)));
  for (const h of o)
    u !== void 0 && h.cytometer && h.cytometer !== u && l.push({ code: "cytometer-differs", fileId: h.id, cytometer: h.cytometer, expected: u }), p !== void 0 && h.acquired && h.acquired !== p && l.push({ code: "date-differs", fileId: h.id, acquired: h.acquired, expected: p });
  return l;
}
function ua(n, t, i, o) {
  const a = t.map((c) => n.values(c));
  if (a.some((c) => c === null)) return null;
  const l = t.map(() => new Float64Array(o.length));
  for (let c = 0; c < o.length; c++) {
    const m = o[c];
    for (let u = 0; u < t.length; u++) {
      let p = 0;
      for (let h = 0; h < t.length; h++) p += a[h][m] * i[h][u];
      l[u][c] = p;
    }
  }
  return l;
}
function Xl(n, t, i, o, a) {
  const l = Vo(o.map((u) => [...u]));
  if (!l) return [];
  const c = ua(a, t, l, as(a.eventCount, da));
  if (!c) return [];
  const m = [];
  for (const u of i) {
    const p = t.indexOf(u.channel), h = n.find((P) => P.id === u.positive.fileId), w = n.find((P) => P.id === u.negative.fileId), C = h == null ? void 0 : h.values(u.channel), f = w == null ? void 0 : w.values(u.channel);
    if (p < 0 || !C || !f) continue;
    const k = Ve(C, Pn(u.positive, C)), j = Ve(f, Pn(u.negative, f)), S = en(k, 0.99) - nt(j), M = en(c[p].slice().sort(), 0.99);
    if (!(S > 0) || !Number.isFinite(M)) continue;
    const I = M / S;
    m.push({ channel: u.channel, controlTop: S, sampleTop: M, ratio: I, exceeds: I > 1 });
  }
  return m;
}
function Yl(n, t, i, o) {
  const a = i.indexOf(t), l = Vo(o.map((u) => [...u]));
  if (a < 0 || !l) return [];
  const c = ua(n, i, l, as(n.eventCount, da));
  if (!c) return [];
  const m = [];
  return i.forEach((u, p) => {
    var g;
    if (p === a) return;
    const h = ((g = n.channels.find((x) => x.pnn === u)) == null ? void 0 : g.range) ?? 0, w = ca(c[p], h);
    if (!(w != null && w.bimodal)) return;
    const C = Pn({ fileId: n.id, upper: w.negativeUpper }, c[p]), f = Pn({ fileId: n.id, lower: w.positiveLower }, c[p]);
    if (C.length < No || f.length < No) return;
    const k = nt(Ve(c[p], f)) - nt(Ve(c[p], C));
    if (!(k > 0)) return;
    const j = Zt(Ve(c[a], f)), S = Zt(Ve(c[a], C)), M = j.median - S.median, I = 1.2533 * Math.hypot(j.rsd / Math.sqrt(f.length), S.rsd / Math.sqrt(C.length)) / k, P = M / k;
    m.push({
      source: u,
      receiver: t,
      residual: P,
      shift: M,
      uncertainty: I,
      brightCount: f.length,
      dimCount: C.length,
      flagged: Math.abs(P) >= Gl && Math.abs(P) >= 3 * I
    });
  }), m.sort((u, p) => Math.abs(p.residual) - Math.abs(u.residual));
}
const Zl = 2e4, vt = 2, Qn = 10, Ql = 0.5, Jl = 3, ec = 0.05, nc = 0.1, tc = 3, Co = 20;
function sc(n, t) {
  const i = as(n.eventCount, Zl), o = [0.05, 0.25, 0.5, 0.99].map(() => new Float64Array(t.length));
  t.forEach((u, p) => {
    const h = Ve(n.values(u.pnn) ?? [], i);
    [0.05, 0.25, 0.5, 0.99].forEach((w, C) => {
      o[C][p] = en(h, w);
    });
  });
  const [a, l, c, m] = o;
  return { events: i, p05: a, p25: l, p50: c, p99: m };
}
function qt(n, t) {
  const i = n.filter(Number.isFinite).sort((o, a) => o - a);
  return i.length === 0 ? NaN : t ? i[0] : en(i, 0.5);
}
function ic(n) {
  var H;
  const t = yr(n), i = t.map((A) => A.pnn), o = n.map((A) => sc(A, t)), a = n.map((A) => Wo(A)), l = /* @__PURE__ */ new Map();
  for (const A of n)
    for (const v of A.channels)
      v.marker && !l.has(v.pnn) && l.set(v.pnn, v.marker);
  const c = t.map((A) => ({ ...A, marker: A.marker ?? l.get(A.pnn) ?? null })), m = n.map((A, v) => a[v] ? { channel: null, candidates: [] } : qo(A, c)), u = n.map((A, v) => v).filter((A) => a[A]), p = n.length < 3, h = i.map((A, v) => u.length > 0 ? qt(u.map((z) => o[z].p50[v]), !1) : qt(o.map((z) => z.p25[v]), p)), w = i.map((A, v) => u.length > 0 ? qt(u.map((z) => o[z].p99[v]), !1) : h[v] + tc * qt(o.map((z) => z.p25[v] - z.p05[v]), p)), C = i.map((A, v) => Math.max(w[v], 2 * (w[v] - h[v]), 1e-9)), f = (A, v) => o[A].p99[v] - w[v], k = (A, v) => f(A, v) / C[v], j = n.map((A, v) => {
    let z = -1;
    for (let G = 0; G < i.length; G++)
      Number.isFinite(f(v, G)) && (z < 0 || f(v, G) > f(v, z)) && (z = G);
    return z;
  }), S = (A, v) => k(A, v) > vt && f(A, v) >= Ql * f(A, j[A]), M = (A, v) => {
    const z = n[A], G = z.values(i[v]);
    if (!G) return [];
    const { events: q } = o[A], Y = [], r = [];
    for (const J of q)
      (G[J] - h[v] > vt * C[v] ? Y : r).push(J);
    const ve = [];
    for (let J = 0; J < i.length; J++) {
      if (J === v || k(A, J) < Qn) continue;
      const W = z.values(i[J]);
      if (!W) continue;
      const U = (te) => W[te] - w[J] >= Qn * C[J];
      if (r.filter(U).length >= Math.max(Co, ec * q.length)) {
        ve.push(i[J]);
        continue;
      }
      const B = Y.map((te) => (W[te] - h[J]) / (G[te] - h[v])), X = Math.max(en(Float64Array.from(B).sort(), 0.25), 0);
      Y.filter((te, ae) => U(te) && B[ae] > Jl * X).length >= Math.max(Co, nc * Y.length) && ve.push(i[J]);
    }
    return ve;
  }, I = n.map(() => null), P = /* @__PURE__ */ new Map(), g = (A, v, z, G = []) => ({ role: A, channel: v, matchedBy: z, duplicate: !1, independentChannels: [], notes: G });
  n.forEach((A, v) => {
    if (a[v]) {
      I[v] = g("unstained", -1, "name");
      return;
    }
    if (jr(n[v])) {
      const Y = m[v].channel === null ? -1 : i.indexOf(m[v].channel);
      I[v] = g("fmo", Y, "name", m[v].candidates.length > 1 ? ["name-fits-several-channels"] : []);
      return;
    }
    if (i.length < 2 || j[v] < 0) return;
    const z = m[v].channel === null ? -1 : i.indexOf(m[v].channel), G = z >= 0 && k(v, z) >= Qn ? z : j[v];
    if (k(v, G) < Qn) return;
    const q = M(v, G);
    q.length > 0 && (I[v] = { ...g("mixed", G, null), independentChannels: q });
  });
  const x = n.map((A, v) => ({ f: v, j: m[v].channel === null ? -1 : i.indexOf(m[v].channel) })).filter(({ f: A, j: v }) => I[A] === null && v >= 0).sort((A, v) => Number(S(v.f, v.j)) - Number(S(A.f, A.j)) || f(v.f, v.j) - f(A.f, A.j));
  for (const { f: A, j: v } of x) {
    const z = S(A, v), G = z ? [] : [k(A, v) > vt ? "name-and-signal-disagree" : "named-channel-has-no-signal"];
    I[A] = g("single-stain", v, z ? "name-and-signal" : "name", G), P.has(v) ? I[A].duplicate = !0 : P.set(v, A);
  }
  const O = /* @__PURE__ */ new Map();
  n.forEach((A, v) => {
    if (I[v] !== null) return;
    const z = i.map((Y, r) => r).filter((Y) => S(v, Y) && k(v, Y) >= Qn && !P.has(Y)), G = m[v].candidates.map((Y) => i.indexOf(Y)).filter((Y) => z.includes(Y)), q = (G.length > 0 ? G : z).sort((Y, r) => f(v, r) - f(v, Y));
    q.length > 0 && O.set(v, { channels: q, tied: G.length > 0 });
  });
  const _ = /* @__PURE__ */ new Map(), $ = (A, v) => {
    var z;
    for (const G of ((z = O.get(A)) == null ? void 0 : z.channels) ?? []) {
      if (v.has(G)) continue;
      v.add(G);
      const q = _.get(G);
      if (q === void 0 || $(q, v))
        return _.set(G, A), !0;
    }
    return !1;
  };
  [...O.keys()].sort((A, v) => f(v, j[v]) - f(A, j[A])).forEach((A) => $(A, /* @__PURE__ */ new Set()));
  for (const [A, v] of _)
    I[v] = g("single-stain", A, (H = O.get(v)) != null && H.tied ? "name-and-signal" : "signal"), P.set(A, v);
  n.forEach((A, v) => {
    var q;
    if (I[v] !== null) return;
    const z = m[v].candidates.length > 1 ? ["name-fits-several-channels"] : [], G = j[v];
    if (G < 0 || k(v, G) <= vt)
      I[v] = g("unstained", -1, "signal", z);
    else if (k(v, G) >= Qn) {
      const Y = P.get(G);
      Y !== void 0 && ((q = I[Y]) == null ? void 0 : q.matchedBy) !== "signal" && m[v].candidates.length === 0 ? I[v] = g("mixed", G, null) : (I[v] = { ...g("single-stain", G, "signal", z), duplicate: Y !== void 0 }, Y === void 0 && P.set(G, v));
    } else
      I[v] = g("unknown", -1, null, [...z, "weak-signal"]);
  });
  const V = n.map((A, v) => {
    const z = I[v], G = j[v];
    return {
      fileId: A.id,
      role: z.role,
      channel: z.channel >= 0 ? i[z.channel] : null,
      matchedBy: z.matchedBy,
      duplicate: z.duplicate,
      particle: Go(A),
      brightest: G >= 0 && k(v, G) > vt ? { channel: i[G], fold: k(v, G) } : null,
      fold: z.channel >= 0 ? k(v, z.channel) : null,
      independentChannels: z.independentChannels,
      notes: z.notes
    };
  });
  return {
    channels: t,
    controls: V,
    channelsWithoutControl: i.filter((A, v) => !P.has(v))
  };
}
const oc = 0.25, So = 1.5, ac = 2e4;
function Mo(n) {
  var a, l;
  const t = (a = n.scatter) == null ? void 0 : a.forward, i = (l = n.scatter) == null ? void 0 : l.side;
  if (!t || !i) return null;
  const o = as(n.eventCount, ac);
  return [nt(Ve(t, o)), nt(Ve(i, o))];
}
function Ys(n, t) {
  const i = Mo(n), o = Mo(t);
  return !i || !o ? !1 : i.some((a, l) => {
    const c = o[l];
    return !(a > 0) || !(c > 0) ? !1 : a / c > So || c / a > So;
  });
}
function rc(n, t) {
  if (t.length === 0) return null;
  const i = [...t].sort((o, a) => a.eventCount - o.eventCount);
  return i.find((o) => !Ys(n, o)) ?? i[0];
}
function lc(n, t, i, o, a = {}) {
  var $, V, H;
  const l = n.find((A) => A.id === t), c = l == null ? void 0 : l.values(i);
  if (!l || !c) throw new Error(`No file "${t}" with channel "${i}".`);
  const m = (($ = a.populations) == null ? void 0 : $[l.id]) ?? null, u = { fileId: l.id, mask: m }, p = ((V = l.channels.find((A) => A.pnn === i)) == null ? void 0 : V.range) ?? 0, h = ca(c, p, m ? Pn(u, c) : null), w = a.negative ?? "auto", C = rc(l, o), f = Go(l), k = a.kind === "beads" || a.kind === "cells" ? a.kind : f ?? (h != null && h.bimodal && h.positiveSpread < oc ? "beads" : "cells"), j = a.kind === "beads" || a.kind === "cells" ? "chosen" : f ? "name" : "peaks", S = { channel: i, fileId: l.id, kind: k, kindFrom: j, split: h }, M = (C == null ? void 0 : C.values(i)) ?? null, I = C && M ? { fileId: C.id, mask: ((H = a.populations) == null ? void 0 : H[C.id]) ?? null } : null, P = I && M ? ql(Ve(M, Pn(I, M))) : null, g = C !== null && I !== null && !Ys(l, C);
  let x = h != null && h.bimodal ? "own-peak" : "no-own-peak";
  if (h != null && h.bimodal && w === "auto" && g && P !== null) {
    const A = Ve(c, Pn({ ...u, upper: h.cut }, c));
    nt(A) > P ? x = "own-peak-not-negative" : h.negativeCount < Yt && (x = "own-peak-small");
  }
  if (w !== "unstained" && (h != null && h.bimodal) && x === "own-peak")
    return {
      ...S,
      negativeSource: "internal",
      negativeFileId: l.id,
      negativeReason: w === "internal" ? "chosen" : "own-peak",
      spec: {
        channel: i,
        positive: { ...u, lower: h.positiveLower },
        negative: { ...u, upper: h.negativeUpper }
      },
      problem: null,
      scatterDiffers: !1
    };
  const O = { ...S, negativeSource: null, negativeFileId: null, negativeReason: null, spec: null, scatterDiffers: !1 };
  if (w === "internal" || w === "auto" && k === "beads" && !g)
    return { ...O, problem: "no-negative-population" };
  if (!C || !I || P === null) return { ...O, problem: "no-unstained-control" };
  const _ = (h == null ? void 0 : h.bimodal) && x !== "own-peak-not-negative";
  return {
    ...S,
    negativeSource: "unstained",
    negativeFileId: C.id,
    negativeReason: w === "unstained" ? "chosen" : x === "own-peak" ? "no-own-peak" : x,
    spec: { channel: i, positive: { ...u, lower: _ ? h.positiveLower : P }, negative: I },
    problem: null,
    scatterDiffers: Ys(l, C)
  };
}
const Ds = (n) => n.channels.map((t) => t.pnn).sort().join("");
function cc(n, t = {}) {
  const i = n.filter((p) => {
    var h;
    return ((h = t[p.id]) == null ? void 0 : h.role) !== "ignored";
  }), o = /* @__PURE__ */ new Map();
  for (const p of i) {
    const h = Ds(p);
    o.set(h, [...o.get(h) ?? [], p]);
  }
  let a = [], l = -1;
  for (const p of o.values()) {
    const h = p.filter((w) => Wo(w) || qo(w, p[0].channels).channel !== null).length;
    (h > l || h === l && p.length > a.length) && (a = p, l = h);
  }
  const c = a.length > 0 ? a[0].channels.map((p) => p.pnn) : [], m = a.length > 0 ? Ds(a[0]) : "";
  a = i.filter((p) => Ds(p) === m || c.length > 0 && c.every((h) => p.channels.some((w) => w.pnn === h)));
  const u = new Set(a.map((p) => p.id));
  return {
    files: a,
    otherChannels: i.filter((p) => !u.has(p.id)).map((p) => p.id),
    detection: ic(a)
  };
}
function ko(n) {
  var t;
  return ((t = n.embedded) == null ? void 0 : t.matrix.some((i, o) => i.some((a, l) => o !== l && a !== 0))) ?? !1;
}
function dc(n, t = {}) {
  const { files: i, detection: o } = n, a = i.map((g, x) => {
    const O = o.controls[x], _ = t[g.id] ?? {}, $ = _.role ?? O.role, V = _.channel !== void 0 ? _.channel : O.channel;
    return { file: g, detected: O, choice: _, role: $, channel: V, chosen: _.role !== void 0 || _.channel !== void 0 };
  }), l = /* @__PURE__ */ new Map();
  for (const g of o.channels) {
    const x = a.filter((O) => O.role === "single-stain" && O.channel === g.pnn).sort((O, _) => Number(_.chosen) - Number(O.chosen) || Number(O.detected.duplicate) - Number(_.detected.duplicate) || (_.detected.fold ?? 0) - (O.detected.fold ?? 0));
    x.length > 0 && l.set(g.pnn, x[0].file.id);
  }
  const c = a.filter((g) => g.role === "unstained").map((g) => g.file), m = /* @__PURE__ */ new Map();
  for (const g of a) {
    if (g.role !== "single-stain" || g.channel === null || l.get(g.channel) !== g.file.id) continue;
    const x = lc(i, g.file.id, g.channel, c, {
      kind: g.choice.kind,
      negative: g.choice.negative
    }), { negativeLower: O, negativeUpper: _, positiveLower: $, positiveUpper: V } = g.choice, H = (v) => Object.fromEntries(Object.entries(v).filter(([, z]) => z !== void 0));
    let A = x.spec;
    A ? A = {
      channel: A.channel,
      positive: { ...A.positive, ...H({ lower: $, upper: V }) },
      // The boundaries are on this file's events: they do not apply to an unstained control's.
      negative: x.negativeSource !== "internal" ? A.negative : { ...A.negative, ...H({ lower: O, upper: _ }) }
    } : _ !== void 0 && $ !== void 0 && g.choice.negative !== "unstained" && (A = {
      channel: g.channel,
      positive: { fileId: g.file.id, lower: $, ...H({ upper: V }) },
      negative: { fileId: g.file.id, upper: _, ...H({ lower: O }) }
    }), m.set(g.file.id, {
      planned: x,
      spec: A,
      moved: [O, _, $, V].some((v) => v !== void 0)
    });
  }
  const u = (g) => {
    var x;
    return ((x = m.get(l.get(g) ?? "")) == null ? void 0 : x.spec) ?? null;
  }, p = o.channels.map((g) => g.pnn).filter((g) => u(g) !== null), h = Zi(i, p, p.map((g) => u(g))), w = new Map(h.rows.map((g) => [g.channel, g])), C = p.filter((g) => {
    var x;
    return ((x = w.get(g)) == null ? void 0 : x.calculated) != null;
  }), f = C.map((g) => u(g)), k = C.length < 2 ? null : C.length === p.length ? h : Zi(i, C, f);
  k == null || k.rows.forEach((g) => w.set(g.channel, g));
  const j = a.map((g) => {
    const x = m.get(g.file.id) ?? null, O = x !== null, _ = (x == null ? void 0 : x.spec) ?? null, $ = _ !== null && _.negative.fileId === g.file.id && _.negative.upper !== void 0;
    return {
      file: g.file,
      detected: g.detected,
      role: g.role,
      channel: g.channel,
      chosen: g.chosen,
      duplicate: g.role === "single-stain" && g.channel !== null && !O,
      planned: (x == null ? void 0 : x.planned) ?? null,
      spec: _,
      negativeLower: $ ? _.negative.lower ?? null : null,
      negativeUpper: $ ? _.negative.upper : null,
      positiveLower: (_ == null ? void 0 : _.positive.lower) ?? null,
      positiveUpper: (_ == null ? void 0 : _.positive.upper) ?? null,
      boundariesMoved: (x == null ? void 0 : x.moved) ?? !1,
      row: O && g.channel !== null ? w.get(g.channel) ?? null : null
    };
  }), S = j.filter((g) => g.role === "mixed").map((g) => g.file), M = new Set(f.flatMap((g) => [g.positive.fileId, g.negative.fileId])), I = i.filter((g) => M.has(g.id)), P = S.find(ko) ?? i.find(ko) ?? null;
  return {
    channels: o.channels,
    files: j,
    otherChannels: n.otherChannels,
    matrixChannels: C,
    estimate: k,
    channelsWithoutControl: o.channels.map((g) => g.pnn).filter((g) => !C.includes(g)),
    reference: k && (P != null && P.embedded) ? { fileId: P.id, differences: zr(k, P.embedded) } : null,
    settings: k ? Hl(I, S, C) : [],
    brightness: k ? S.map((g) => ({
      fileId: g.id,
      findings: Xl(i, C, f, k.matrix, g)
    })) : [],
    fmo: k ? j.filter((g) => g.role === "fmo" && g.channel !== null && C.includes(g.channel)).map((g) => ({
      fileId: g.file.id,
      omitted: g.channel,
      residuals: Yl(g.file, g.channel, C, k.matrix)
    })) : []
  };
}
function uc(n) {
  const t = new Map(n.files.map((o) => [o.file.id, o])), i = (o) => ({
    ...o.lower !== void 0 && Number.isFinite(o.lower) ? { lower: o.lower } : {},
    ...o.upper !== void 0 && Number.isFinite(o.upper) ? { upper: o.upper } : {}
  });
  return n.matrixChannels.map((o) => {
    const a = n.files.find((m) => {
      var u, p;
      return ((u = m.spec) == null ? void 0 : u.channel) === o && ((p = m.row) == null ? void 0 : p.channel) === o;
    }), l = a.spec, c = t.get(l.negative.fileId).file;
    return {
      channel: o,
      row: "control",
      events: { fileName: a.file.fileName, count: a.row.positiveCount, ...i(l.positive) },
      negative: { fileName: c.fileName, count: a.row.negativeCount, ...i(l.negative) }
    };
  });
}
const Eo = 5e-3, hc = 5, Gt = 160, le = { width: 620, height: 190, left: 10, right: 10, top: 10, bottom: 24 }, To = {
  "single-stain": "Single-stained control",
  unstained: "Unstained control",
  fmo: "FMO control",
  mixed: "Stained sample",
  unknown: "Not recognised",
  ignored: "Not used"
}, $n = (n) => Math.abs(n) >= 1e3 ? Math.round(n).toLocaleString("en-US") : ge(n, 3);
function mc(n, t) {
  if (!t.has(n)) return n;
  for (let i = 2; ; i++) if (!t.has(`${n} ${i}`)) return `${n} ${i}`;
}
function pc(n, t) {
  switch (n.code) {
    case "few-positive-events":
      return t("Only {count} positive events (fewer than {limit}).", { count: n.count, limit: Yt });
    case "few-negative-events":
      return t("Only {count} negative events (fewer than {limit}).", { count: n.count, limit: Yt });
    case "coefficient-above-one":
      return t("Brighter in {receiver} than in its own channel ({value}): check its channel.", {
        receiver: n.receiver,
        value: Ae(n.value)
      });
    case "negative-set-to-zero":
      return t("Coefficients below zero stored as 0: {count} (lowest: {receiver}, {value}).", {
        count: n.count,
        receiver: n.receiver,
        value: Ae(n.lowest)
      });
    case "positive-at-top-of-range":
      return t("{percent} of the positive events are at the top of the range.", { percent: Ae(n.fraction) });
    case "receiver-not-measured":
      return t("{receiver} has a value on only {positive} positive and {negative} negative events: its coefficient is not calculated and is stored as 0.", {
        receiver: n.receiver,
        positive: n.positive,
        negative: n.negative
      });
    case "few-receiver-events":
      return t("{receiver} has a value on only {positive} positive and {negative} negative events (fewer than {limit}).", {
        receiver: n.receiver,
        positive: n.positive,
        negative: n.negative,
        limit: Yt
      });
    case "saturated":
      return t("Its positive events are at the top of the range: the detector was saturated, and no row can be calculated. Record the control dimmer, or at the voltage of a dimmer sample.");
    default:
      return t("The positive events are not above the negative events: no row.");
  }
}
function fc(n, t, i, o) {
  var l, c, m, u, p, h, w, C;
  if (i) return [o("Its channels are not the controls': not used.")];
  if (!n) return [];
  const a = [];
  if (n.duplicate && n.channel !== null) {
    const f = t.files.find((k) => k.planned !== null && k.channel === n.channel);
    a.push(o("Not used: {file} is the control for {channel}.", { file: (f == null ? void 0 : f.file.fileName) ?? "", channel: n.channel }));
  }
  n.role === "single-stain" && n.channel === null && a.push(o("Choose its channel.")), ((l = n.planned) == null ? void 0 : l.problem) === "no-negative-population" && a.push(o("No negative peak was found. Bead controls carry their own negative beads: mark the two populations by hand, or choose Cells to use the unstained control.")), ((c = n.planned) == null ? void 0 : c.problem) === "no-unstained-control" && a.push(o("No negative population, and no unstained control to take one from.")), ((m = n.planned) == null ? void 0 : m.negativeReason) === "own-peak-not-negative" ? a.push(o("Its lower peak is above the unstained control's events, so it is not a negative population: the unstained control is used.")) : ((u = n.planned) == null ? void 0 : u.negativeReason) === "own-peak-small" && a.push(o("It has only {count} negative events of its own: the unstained control is used.", { count: ((p = n.planned.split) == null ? void 0 : p.negativeCount) ?? 0 })), (h = n.planned) != null && h.scatterDiffers && a.push(o("The unstained control is of other particles (its scatter differs)."));
  for (const f of ((w = n.row) == null ? void 0 : w.warnings) ?? []) a.push(pc(f, o));
  if (n.role === "single-stain" || n.role === "fmo") {
    for (const f of n.detected.notes)
      f === "named-channel-has-no-signal" ? a.push(o("Named for a channel that holds no signal.")) : f === "name-and-signal-disagree" ? a.push(o("Named for this channel, but brightest in {channel}.", { channel: ((C = n.detected.brightest) == null ? void 0 : C.channel) ?? "?" })) : f === "name-fits-several-channels" && a.push(o("Its name fits several channels."));
    n.chosen && n.role === "single-stain" && n.channel !== null && n.detected.brightest && n.detected.brightest.channel !== n.channel && a.push(o("Brightest in {channel}.", { channel: n.detected.brightest.channel }));
  }
  return n.detected.notes.includes("weak-signal") && n.role === "unknown" && a.push(o("A little signal, not enough for a control.")), n.boundariesMoved && a.push(o("Boundaries set by hand.")), a;
}
function gc(n, t) {
  return n.chosen ? t("Chosen") : n.detected.matchedBy === "name-and-signal" ? t("Name and signal") : n.detected.matchedBy === "name" ? t("Name") : n.detected.matchedBy === "signal" ? t("Signal") : "";
}
function vc(n, t, i) {
  var l;
  const o = [];
  n.channelsWithoutControl.length > 0 && o.push(n.brightness.length > 0 || n.fmo.length > 0 ? i("No usable control for {channels}: left out of the matrix. A sample stained in one of them is not compensated for it, and the findings below may come from it.", { channels: n.channelsWithoutControl.join(", ") }) : i("No usable control for {channels}: left out of the matrix.", { channels: n.channelsWithoutControl.join(", ") }));
  for (const c of n.settings)
    c.code === "setting-differs" ? o.push(c.setting === "voltage" ? i("{file}: {channel} was run at {value} V, the others at {expected} V. Spillover changes with voltage.", {
      file: t(c.fileId),
      channel: c.channel,
      value: c.value,
      expected: c.expected
    }) : i("{file}: {channel} was run at gain {value}, the others at {expected}.", {
      file: t(c.fileId),
      channel: c.channel,
      value: c.value,
      expected: c.expected
    })) : c.code === "settings-not-recorded" ? o.push(i("No file records a voltage or a gain for {channels}: the settings were not compared.", { channels: c.channels.join(", ") })) : c.code === "cytometer-differs" ? o.push(i("{file} was run on {cytometer}, the others on {expected}.", {
      file: t(c.fileId),
      cytometer: c.cytometer,
      expected: c.expected
    })) : o.push(i("{file} was acquired on {date}, the others on {expected}.", {
      file: t(c.fileId),
      date: c.acquired,
      expected: c.expected
    }));
  const a = /* @__PURE__ */ new Map();
  for (const { fileId: c, findings: m } of n.brightness)
    for (const u of m)
      u.exceeds && u.ratio > (((l = a.get(u.channel)) == null ? void 0 : l.ratio) ?? 0) && a.set(u.channel, { fileId: c, ratio: u.ratio });
  for (const [c, { fileId: m, ratio: u }] of a)
    o.push(i("{channel}: {file} is {ratio} times as bright as the control reaches, so the spillover of its brightest events is extrapolated.", {
      channel: c,
      file: t(m),
      ratio: ge(u, 3)
    }));
  for (const { fileId: c, omitted: m, residuals: u } of n.fmo) {
    const p = u.filter((h) => h.flagged);
    p.length === 0 && o.push(i("{file}: nothing is left in {channel} after compensation ({count} stained channels checked).", {
      file: t(c),
      channel: m,
      count: u.length
    }));
    for (const h of p)
      o.push(h.residual > 0 ? i("{file}: {value} of {source} is left in {receiver} after compensation. The coefficient looks too small.", {
        file: t(c),
        value: Ae(h.residual),
        source: h.source,
        receiver: h.receiver
      }) : i("{file}: {receiver} is pulled {value} of {source} below its level after compensation. The coefficient looks too large.", {
        file: t(c),
        value: Ae(-h.residual),
        source: h.source,
        receiver: h.receiver
      }));
  }
  if (n.reference && n.reference.differences.length > 0) {
    const c = n.reference.differences[0], m = n.reference.differences.filter((u) => Math.abs(u.difference) > Math.max(Eo, hc * (u.uncertainty ?? 0))).length;
    o.push(i("Against the matrix embedded in {file}: the largest difference is {source} into {receiver}, {calculated} calculated against {reference}. {count} of {total} coefficients differ by more than {threshold} and more than five standard errors.", {
      file: t(n.reference.fileId),
      source: c.source,
      receiver: c.receiver,
      calculated: c.uncertainty !== null ? `${Ae(c.calculated)} ± ${Ae(c.uncertainty, !1, 2)}` : Ae(c.calculated),
      reference: Ae(c.reference),
      count: m,
      total: n.reference.differences.length,
      threshold: Ae(Eo)
    }));
  }
  return o;
}
const Zs = {
  negativeLower: void 0,
  negativeUpper: void 0,
  positiveLower: void 0,
  positiveUpper: void 0
}, xc = {
  negativeLower: "Lower boundary of the negative events",
  negativeUpper: "Upper boundary of the negative events",
  positiveLower: "Lower boundary of the positive events",
  positiveUpper: "Upper boundary of the positive events"
};
function bc({ entry: n, files: t, onBoundaries: i, onReset: o }) {
  var U, F;
  const { t: a } = Oe(), l = n.channel, c = n.file.values(l), m = n.spec && n.spec.negative.fileId !== n.file.id ? t.find((B) => B.id === n.spec.negative.fileId) ?? null : null, u = (m == null ? void 0 : m.values(l)) ?? null, p = T.useMemo(() => {
    var te, ae, ie;
    if (!c) return null;
    const B = ((te = n.file.channels.find((L) => L.pnn === l)) == null ? void 0 : te.range) ?? 0, X = ((ie = (ae = n.planned) == null ? void 0 : ae.split) == null ? void 0 : ie.cofactor) ?? la(Ve(c), B), de = Ur([c, u], X);
    return de ? {
      scale: de,
      counts: Qi(c, de, Gt),
      otherCounts: u ? Qi(u, de, Gt) : null,
      sorted: Ve(c)
    } : null;
  }, [c, u, l, n.file, n.planned]), [h, w] = T.useState(null), C = T.useRef(null);
  if (T.useEffect(() => w(null), [n.file.id, l]), !c || !p) return /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: a("This file has no events to draw in {channel}.", { channel: l }) });
  const { scale: f, counts: k, otherCounts: j, sorted: S } = p, M = { width: le.width - le.left - le.right, height: le.height - le.top - le.bottom }, I = (B) => le.left + (Ps(B, f.cofactor) - f.lo) / (f.hi - f.lo) * M.width, P = (B) => Math.max(le.left, Math.min(le.left + M.width, B)), g = (B) => {
    const X = C.current.getBoundingClientRect(), de = (B - X.left) / X.width * le.width, te = (P(de) - le.left) / M.width;
    return Vt(f.lo + te * (f.hi - f.lo), f.cofactor);
  }, x = (B, X) => {
    const de = Math.max(1, ...B), te = M.width / B.length, ae = le.top + M.height;
    let ie = X ? `M${le.left},${ae}` : "";
    return B.forEach((L, ne) => {
      const Fe = ae - L / de * M.height, xe = le.left + ne * te;
      ie += `${ie === "" ? "M" : "L"}${xe.toFixed(1)},${Fe.toFixed(1)}L${(xe + te).toFixed(1)},${Fe.toFixed(1)}`;
    }), X ? `${ie}L${le.left + M.width},${ae}Z` : ie;
  }, O = { lo: Vt(f.lo, f.cofactor), hi: Vt(f.hi, f.cofactor) }, _ = (B) => (h == null ? void 0 : h.which) === B ? h.value : n[B], $ = _("negativeUpper"), V = _("positiveLower"), H = $ === null ? null : _("negativeLower") ?? O.lo, A = V === null ? null : _("positiveUpper") ?? O.hi, v = (B, X) => {
    const [de, te] = B === "negativeLower" ? [O.lo, $ ?? O.hi] : B === "negativeUpper" ? [H ?? O.lo, V ?? O.hi] : B === "positiveLower" ? [$ ?? O.lo, A ?? O.hi] : [V ?? O.lo, O.hi];
    return Math.max(de, Math.min(te, X));
  }, z = (B, X) => {
    if (w(null), X === (n[B] ?? (B === "negativeLower" ? O.lo : B === "positiveUpper" ? O.hi : null))) return;
    const de = (f.hi - f.lo) / Gt / 2, te = Ps(X, f.cofactor), ae = B === "negativeLower" && te <= f.lo + de || B === "positiveUpper" && te >= f.hi - de;
    i({ [B]: ae ? void 0 : X });
  }, G = (B, X) => {
    const de = B.startsWith("negative") ? "negative" : "positive", te = B.endsWith("Lower") ? "lower" : "upper", ae = P(I(X)), ie = (L) => {
      const ne = Ps(X, f.cofactor) + L * (f.hi - f.lo) / Gt;
      z(B, v(B, Vt(ne, f.cofactor)));
    };
    return /* @__PURE__ */ e.jsxs(
      "g",
      {
        className: `gl-comp-controls-handle is-${de} is-${te}`,
        role: "slider",
        tabIndex: 0,
        "aria-label": a(xc[B]),
        "aria-valuenow": Math.round(X),
        "aria-valuetext": $n(X),
        onKeyDown: (L) => {
          L.key === "ArrowLeft" || L.key === "ArrowDown" ? (L.preventDefault(), ie(L.shiftKey ? -5 : -1)) : (L.key === "ArrowRight" || L.key === "ArrowUp") && (L.preventDefault(), ie(L.shiftKey ? 5 : 1));
        },
        onPointerDown: (L) => {
          var ne, Fe;
          L.preventDefault(), (Fe = (ne = L.currentTarget).setPointerCapture) == null || Fe.call(ne, L.pointerId), w({ which: B, value: X });
        },
        onPointerMove: (L) => {
          (h == null ? void 0 : h.which) === B && w({ which: B, value: v(B, g(L.clientX)) });
        },
        onPointerUp: (L) => {
          var ne, Fe;
          (h == null ? void 0 : h.which) === B && ((Fe = (ne = L.currentTarget).releasePointerCapture) == null || Fe.call(ne, L.pointerId), z(B, h.value));
        },
        onPointerCancel: () => w(null),
        children: [
          /* @__PURE__ */ e.jsx("rect", { x: ae - 7, y: le.top, width: 14, height: M.height, fill: "transparent" }),
          /* @__PURE__ */ e.jsx("line", { x1: ae, x2: ae, y1: le.top, y2: le.top + M.height }),
          /* @__PURE__ */ e.jsx("path", { d: `M${ae - 5},${le.top}h10l-5,7z` })
        ]
      }
    );
  }, q = (B) => {
    let X = 0, de = S.length;
    for (; X < de; ) {
      const te = X + de >>> 1;
      S[te] < B ? X = te + 1 : de = te;
    }
    return X;
  }, Y = _("negativeLower"), r = _("positiveUpper"), ve = V === null ? 0 : (r === null ? S.length : q(r)) - q(V), J = $ === null ? ((U = n.row) == null ? void 0 : U.negativeCount) ?? 0 : q($) - (Y === null ? 0 : q(Y)), W = () => {
    i({ ...Zs, negativeUpper: S[Math.floor(S.length * 0.1)], positiveLower: S[Math.floor(S.length * 0.5)] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-histogram", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-histogram-head", children: [
      /* @__PURE__ */ e.jsx("strong", { children: a("{file}: events in {channel}", { file: n.file.fileName, channel: l }) }),
      n.boundariesMoved && /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: o, children: a("Reset boundaries") }),
      n.spec === null && ((F = n.planned) == null ? void 0 : F.problem) === "no-negative-population" && /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn gl-comp-controls-by-hand", onClick: W, children: a("Mark by hand") })
    ] }),
    /* @__PURE__ */ e.jsxs(
      "svg",
      {
        ref: C,
        className: "gl-comp-controls-plot",
        viewBox: `0 0 ${le.width} ${le.height}`,
        role: "group",
        "aria-label": a("Histogram of {file} in {channel}", { file: n.file.fileName, channel: l }),
        children: [
          $ !== null && H !== null && /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-controls-negative",
              x: P(I(H)),
              y: le.top,
              width: Math.max(0, P(I($)) - P(I(H))),
              height: M.height
            }
          ),
          V !== null && A !== null && /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-controls-positive",
              x: P(I(V)),
              y: le.top,
              width: Math.max(0, P(I(A)) - P(I(V))),
              height: M.height
            }
          ),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-controls-own", d: x(k, !0) }),
          j && /* @__PURE__ */ e.jsx("path", { className: "gl-comp-controls-other", d: x(j, !1) }),
          /* @__PURE__ */ e.jsx("line", { className: "gl-comp-controls-axis", x1: le.left, x2: le.left + M.width, y1: le.top + M.height, y2: le.top + M.height }),
          Br(f).map((B) => {
            const X = le.left + B.at * M.width;
            return /* @__PURE__ */ e.jsxs("g", { className: "gl-comp-controls-tick", children: [
              /* @__PURE__ */ e.jsx("line", { x1: X, x2: X, y1: le.top + M.height, y2: le.top + M.height + 4 }),
              /* @__PURE__ */ e.jsx("text", { x: X, y: le.height - 6, textAnchor: "middle", children: B.label })
            ] }, B.label);
          }),
          H !== null && G("negativeLower", H),
          $ !== null && G("negativeUpper", $),
          A !== null && G("positiveUpper", A),
          V !== null && G("positiveLower", V)
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs("p", { className: "gl-comp-controls-counts", children: [
      V !== null && /* @__PURE__ */ e.jsx("span", { className: "is-positive", children: r === null ? a("Positive: {count} events at or above {value}", { count: ve.toLocaleString("en-US"), value: $n(V) }) : a("Positive: {count} events from {lower} to {upper}", { count: ve.toLocaleString("en-US"), lower: $n(V), upper: $n(r) }) }),
      $ !== null ? /* @__PURE__ */ e.jsx("span", { className: "is-negative", children: Y === null ? a("Negative: {count} events below {value}", { count: J.toLocaleString("en-US"), value: $n($) }) : a("Negative: {count} events from {lower} to {upper}", { count: J.toLocaleString("en-US"), lower: $n(Y), upper: $n($) }) }) : m ? /* @__PURE__ */ e.jsx("span", { className: "is-negative", children: a("Negative: all {count} events of {file} (dashed line)", { count: J.toLocaleString("en-US"), file: m.fileName }) }) : null
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: a("Each set of events has a lower and an upper boundary: drag one, or select it and use the arrow keys. Events outside both sets are not used.") })
  ] });
}
function yc({ workspaceFiles: n, takenNames: t, onAdd: i, onClose: o }) {
  const { t: a } = Oe(), [l] = T.useState(() => n.filter(({ sample: W }) => W.instrument === "flow")), [c, m] = T.useState([]), [u, p] = T.useState({}), [h, w] = T.useState(null), [C, f] = T.useState(() => mc("Calculated matrix", t)), [k, j] = T.useState(null), [S, M] = T.useState(!1), [I, P] = T.useState(!1), g = T.useRef(null), x = T.useMemo(
    () => [...l, ...c].map(({ id: W, name: U, sample: F }) => wr(F, W, U)),
    [l, c]
  ), O = x.filter((W) => {
    var U;
    return ((U = u[W.id]) == null ? void 0 : U.role) === "ignored";
  }).map((W) => W.id).join(""), _ = T.useMemo(() => cc(x, u), [x, O]), $ = T.useMemo(() => dc(_, u), [_, u]), V = T.useMemo(() => new Map($.files.map((W) => [W.file.id, W])), [$]), H = (W) => {
    var U;
    return ((U = x.find((F) => F.id === W)) == null ? void 0 : U.fileName) ?? W;
  }, A = (h !== null ? V.get(h) : void 0) ?? $.files.find((W) => W.planned !== null) ?? null, v = T.useMemo(() => vc($, H, a), [$, a]), z = (W, U) => {
    j(null), p((F) => ({ ...F, [W]: { ...F[W], ...U } }));
  }, G = async (W) => {
    M(!0), j(null);
    try {
      const U = [];
      for (const F of W)
        try {
          const B = new Cr(Sr(await F.arrayBuffer()));
          if (B.instrument !== "flow") throw new Error(a("not a flow cytometry file"));
          U.push({ id: `added-${Date.now()}-${U.length}-${F.name}`, name: F.name, sample: B });
        } catch (B) {
          j(a("{file} could not be read: {reason}", { file: F.name, reason: B instanceof Error ? B.message : String(B) }));
        }
      m((F) => [...F, ...U.filter((B) => ![...l, ...F].some((X) => X.name === B.name))]);
    } finally {
      M(!1);
    }
  }, q = (W) => {
    const U = Array.from(W.currentTarget.files ?? []);
    W.currentTarget.value = "", U.length > 0 && G(U);
  }, Y = () => void ei(g.current, { "application/vnd.isac.fcs": [".fcs"] }, "Compensation controls", !0).then((W) => {
    W && W.length > 0 && G(W);
  }), r = async () => {
    if ($.estimate) {
      P(!0), j(null);
      try {
        const W = await Nr(
          $.matrixChannels,
          $.estimate.matrix,
          uc($),
          C.trim().normalize("NFC").slice(0, 200) || "Calculated matrix"
        );
        o(i(W));
      } catch (W) {
        j(W instanceof Error ? W.message : String(W));
      } finally {
        P(!1);
      }
    }
  }, ve = $.estimate ? Math.max(0, ...$.estimate.matrix.flatMap((W, U) => W.filter((F, B) => U !== B).map(Math.abs))) : 0, J = Object.keys(u).length > 0;
  return /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (W) => {
    W.key === "Escape" && o();
  }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-controls", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-controls-title", children: [
    /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-controls-title", children: a("Calculate a matrix from single-stained controls") }),
    /* @__PURE__ */ e.jsx("p", { className: "gl-comp-controls-intro", children: a("Each file is read for what it is: a single-stained control and its channel, an unstained control, an FMO control or a stained sample. Correct anything read wrongly. The matrix is added to the list of matrices and compensates no file until you use it.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-bar", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: S, onClick: Y, children: a(S ? "Reading…" : "Add FCS files…") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: !J, onClick: () => {
        p({}), j(null);
      }, children: a("Reset to what was read") }),
      /* @__PURE__ */ e.jsx("span", { className: "gl-hint", children: a("{files} files · {controls} controls used · {channels} channels in the matrix", {
        files: x.length,
        controls: $.files.filter((W) => W.planned !== null).length,
        channels: $.matrixChannels.length
      }) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          ref: g,
          type: "file",
          accept: ".fcs",
          multiple: !0,
          className: "gl-sr-only",
          "aria-label": a("Add compensation control files"),
          onChange: q
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-body", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-controls-files", children: x.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: a("No flow files yet. Add the control files, and a stained sample of the same experiment if you have one.") }) : /* @__PURE__ */ e.jsxs("table", { className: "gl-comp-controls-table", children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: a("File") }),
          /* @__PURE__ */ e.jsx("th", { children: a("Read as") }),
          /* @__PURE__ */ e.jsx("th", { children: a("Channel") }),
          /* @__PURE__ */ e.jsx("th", { children: a("By") }),
          /* @__PURE__ */ e.jsx("th", { children: a("Particles") }),
          /* @__PURE__ */ e.jsx("th", { children: a("Negative events") }),
          /* @__PURE__ */ e.jsx("th", { children: a("Events used") }),
          /* @__PURE__ */ e.jsx("th", { children: a("Notes") })
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: x.map((W) => {
          const U = V.get(W.id) ?? null, F = u[W.id] ?? {}, B = F.role === "ignored" ? "ignored" : (U == null ? void 0 : U.role) ?? "ignored", X = _.otherChannels.includes(W.id), de = fc(U, $, X, a), te = B === "single-stain" || B === "fmo", ae = (A == null ? void 0 : A.file.id) === W.id;
          return /* @__PURE__ */ e.jsxs(
            "tr",
            {
              "data-file-id": W.id,
              className: (ae ? "is-selected" : "") + (U != null && U.planned ? " is-control" : "") + (B === "ignored" || X ? " is-unused" : ""),
              onClick: () => (U == null ? void 0 : U.planned) && w(W.id),
              children: [
                /* @__PURE__ */ e.jsx("td", { className: "gl-comp-controls-file", title: W.fileName, children: W.fileName }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx(
                  "select",
                  {
                    "aria-label": a("What {file} is", { file: W.fileName }),
                    value: B,
                    disabled: X,
                    onChange: (ie) => z(W.id, { role: ie.currentTarget.value }),
                    children: Object.keys(To).filter((ie) => ie !== "unknown" || B === "unknown").map((ie) => /* @__PURE__ */ e.jsx("option", { value: ie, children: a(To[ie]) }, ie))
                  }
                ) }),
                /* @__PURE__ */ e.jsx("td", { children: te && U ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": a("Channel of {file}", { file: W.fileName }),
                    value: U.channel ?? "",
                    onChange: (ie) => z(W.id, { channel: ie.currentTarget.value || null, ...Zs }),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "", children: "—" }),
                      $.channels.map((ie) => /* @__PURE__ */ e.jsx("option", { value: ie.pnn, children: ie.pnn }, ie.pnn))
                    ]
                  }
                ) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: U && B !== "ignored" ? gc(U, a) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: U != null && U.planned ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": a("Particles of {file}", { file: W.fileName }),
                    value: F.kind ?? "auto",
                    onChange: (ie) => z(W.id, { kind: ie.currentTarget.value }),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "auto", children: U.planned.kindFrom === "chosen" ? a("Automatic") : U.planned.kind === "beads" ? a("Automatic: beads") : a("Automatic: cells") }),
                      /* @__PURE__ */ e.jsx("option", { value: "beads", children: a("Beads") }),
                      /* @__PURE__ */ e.jsx("option", { value: "cells", children: a("Stained cells") })
                    ]
                  }
                ) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: U != null && U.planned ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": a("Negative events of {file}", { file: W.fileName }),
                    value: F.negative ?? "auto",
                    onChange: (ie) => z(W.id, { negative: ie.currentTarget.value }),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "auto", children: F.negative !== void 0 && F.negative !== "auto" ? a("Automatic") : U.spec === null ? a("Automatic: none found") : U.spec.negative.fileId === W.id ? a("Automatic: its own") : a("Automatic: unstained") }),
                      /* @__PURE__ */ e.jsx("option", { value: "internal", children: a("Its own negative peak") }),
                      /* @__PURE__ */ e.jsx("option", { value: "unstained", children: a("The unstained control") })
                    ]
                  }
                ) : "" }),
                /* @__PURE__ */ e.jsx("td", { className: "gl-comp-controls-events", children: U != null && U.row ? a("{positive} pos · {negative} neg", {
                  positive: U.row.positiveCount.toLocaleString("en-US"),
                  negative: U.row.negativeCount.toLocaleString("en-US")
                }) : U && B !== "ignored" ? W.eventCount.toLocaleString("en-US") : "" }),
                /* @__PURE__ */ e.jsx("td", { className: "gl-comp-controls-notes", children: de.map((ie) => /* @__PURE__ */ e.jsx("div", { children: ie }, ie)) })
              ]
            },
            W.id
          );
        }) })
      ] }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-side", children: [
        A != null && A.planned && A.channel !== null ? /* @__PURE__ */ e.jsx(
          bc,
          {
            entry: A,
            files: _.files,
            onBoundaries: (W) => z(A.file.id, W),
            onReset: () => z(A.file.id, Zs)
          }
        ) : /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: a("Select a single-stained control to see its events and the boundaries of its negative and positive events.") }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-report", children: [
          /* @__PURE__ */ e.jsx("h4", { children: a("Findings") }),
          v.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: $.estimate ? a("Nothing to report.") : a("At least two channels need a control.") }) : /* @__PURE__ */ e.jsx("ul", { children: v.map((W) => /* @__PURE__ */ e.jsx("li", { children: W }, W)) })
        ] })
      ] })
    ] }),
    $.estimate && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-matrix", children: [
      /* @__PURE__ */ e.jsx("h4", { children: a("Calculated matrix · {count} channels", { count: $.matrixChannels.length }) }),
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-controls-matrix-scroll", children: /* @__PURE__ */ e.jsxs("table", { "aria-label": a("Calculated spillover matrix"), children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { title: a("Rows are the fluorochrome, columns the channel it spills into."), children: a("From \\ into") }),
          $.matrixChannels.map((W) => /* @__PURE__ */ e.jsx("th", { children: W.replace(/-A$/i, "") }, W))
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: $.estimate.matrix.map((W, U) => /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: $.matrixChannels[U].replace(/-A$/i, "") }),
          W.map((F, B) => /* @__PURE__ */ e.jsx(
            "td",
            {
              style: Ho(F, ve, U === B),
              title: `${$.matrixChannels[U]} → ${$.matrixChannels[B]}: ${Ae(F, !1, 4)}` + (U !== B && $.estimate.rows[U].uncertainty && Number.isFinite($.estimate.rows[U].uncertainty[B]) ? ` ± ${Ae($.estimate.rows[U].uncertainty[B], !1, 2)}` : ""),
              children: U === B ? "100%" : F === 0 ? "·" : `${(100 * F).toFixed(2)}%`
            },
            $.matrixChannels[B]
          ))
        ] }, $.matrixChannels[U])) })
      ] }) })
    ] }),
    k && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: k }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions gl-comp-controls-actions", children: [
      /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-controls-name", children: [
        /* @__PURE__ */ e.jsx("span", { children: a("Name") }),
        /* @__PURE__ */ e.jsx("input", { value: C, maxLength: 200, onChange: (W) => f(W.currentTarget.value) })
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", onClick: () => o(), children: a("Close") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", disabled: !$.estimate || I, onClick: () => void r(), children: a("Add to matrices") })
    ] })
  ] }) });
}
function jc(n, t) {
  return n.type === "embedded" ? t("Embedded · {file}", { file: n.fileName }) : n.type === "external" ? t("From {file}", { file: n.label }) : n.type === "imported" ? t("Imported · {file}", { file: n.fileName }) : n.type === "edited" ? t("Edited from {name}", { name: n.from }) : n.type === "empty" ? t("Empty") : n.type === "calculated" ? t("Calculated · {count} controls", { count: n.controls }) : t("Preset · {name}", { name: n.presetId });
}
function ha({ row: n }) {
  const { t } = Oe();
  if (n.number === null) return null;
  const i = `M${n.number}`;
  return /* @__PURE__ */ e.jsxs(
    "span",
    {
      className: "gl-comp-lib-tag" + (n.primary ? " is-primary" : ""),
      title: n.primary ? t("{tag}, the primary matrix: the one in use when the data came in", { tag: i }) : i,
      children: [
        /* @__PURE__ */ e.jsx(Mr, { size: 12 }),
        i
      ]
    }
  );
}
function ss(n) {
  return n.number === null ? n.name : `M${n.number} ${n.name}`;
}
function wc({
  rows: n,
  fileCount: t,
  unsavedEmbeddedFiles: i = [],
  busy: o,
  planSwitch: a,
  onUse: l,
  onRename: c,
  onDuplicate: m,
  onDuplicateAndEdit: u,
  onEditStarted: p,
  onDelete: h,
  onDeleteVersion: w,
  onImport: C,
  chooseImport: f,
  controls: k
}) {
  const { t: j } = Oe(), S = T.useRef(null), [M, I] = T.useState(null), [P, g] = T.useState(null), [x, O] = T.useState(null), [_, $] = T.useState(null), [V, H] = T.useState(null), [A, v] = T.useState({}), [z, G] = T.useState(null), [q, Y] = T.useState(!1), [r, ve] = T.useState(null), J = async (L) => {
    ve(null);
    try {
      ve({ text: await C(L), error: !1 });
    } catch (ne) {
      ve({ text: ne instanceof Error ? ne.message : String(ne), error: !0 });
    }
  }, W = (L) => {
    var Fe;
    const ne = (Fe = L.currentTarget.files) == null ? void 0 : Fe[0];
    L.currentTarget.value = "", ne && J(ne);
  }, U = () => void ei(S.current, { "text/csv": [".csv", ".tsv", ".txt"] }, "Spillover matrix").then((L) => {
    L != null && L[0] && J(L[0]);
  }), F = () => {
    if (!M) return;
    const L = n.find(({ id: ne }) => ne === M.id);
    I(null), L && M.draft.trim() !== L.name && c(L, M.draft);
  }, B = async (L) => {
    ve(null);
    try {
      await m(L);
    } catch (ne) {
      ve({ text: ne instanceof Error ? ne.message : String(ne), error: !0 });
    }
  }, X = (L) => ({
    ...L,
    name: j("{name}, version {version}", { name: L.name, version: L.version })
  }), de = (L) => [
    {
      label: j("Use this version…"),
      className: "gl-comp-version-use",
      disabled: o || !l || L.active && L.filesUsing === t,
      title: l ? L.active && L.filesUsing === t ? j("Every file is already compensated with this version.") : j("Compensate every file with this version. The other versions stay as they are.") : j("The matrix of a hosted SCE is chosen in R."),
      onClick: () => g(X(L))
    },
    {
      label: j("Duplicate and edit…"),
      className: "gl-comp-version-edit",
      disabled: o || !u,
      title: j(u ? "Copy this version as a new matrix, use the copy for every file and edit its coefficients beside the plots. This version stays as it is." : "The matrix of a hosted SCE is chosen in R."),
      onClick: () => O({ row: X(L), copy: qi(X(L).name, new Set(n.map(({ name: ne }) => ne))) })
    },
    { label: j("Duplicate"), className: "gl-comp-version-duplicate", disabled: o, onClick: () => void B(X(L)) },
    { label: j("Export CSV…"), className: "gl-comp-version-export", onClick: () => G(X(L)) },
    ...w && L.canDelete ? [{ label: j("Delete…"), className: "gl-comp-version-delete", danger: !0, disabled: o, onClick: () => H(L) }] : []
  ], te = (L) => {
    var ye;
    const ne = new Date(((ye = L.profile) == null ? void 0 : ye.createdAt) ?? ""), Fe = Number.isNaN(ne.getTime()) ? "" : ` · ${ne.toLocaleString()}`, xe = L.parentVersion === null ? j("Baseline") : L.revisionReason === "reset-to-baseline" ? j("Reset to the baseline from version {version}", { version: L.parentVersion }) : j("Edited from version {version}", { version: L.parentVersion }), Sn = L.filesUsing > 0 && !(L.active && L.filesUsing === t) ? ` · ${j("{used} of {files} files", { used: L.filesUsing, files: t })}` : "";
    return `${xe}${Fe}${Sn}`;
  }, ae = (L) => [
    {
      label: j("Use for the workspace…"),
      className: "gl-comp-lib-use",
      disabled: o || !l || L.unusable !== null || L.active && L.filesUsing === t,
      title: l ? L.unusable !== null ? j("GateLab cannot store this matrix, so only its own file uses it: {reason}", { reason: L.unusable }) : L.active && L.filesUsing === t ? j("Every file is already compensated with this matrix.") : void 0 : j("The matrix of a hosted SCE is chosen in R."),
      onClick: () => g(L)
    },
    ...L.canRename ? [{
      label: j("Rename…"),
      className: "gl-comp-lib-rename",
      disabled: o,
      onClick: () => I({ id: L.id, draft: L.name })
    }] : [],
    {
      label: j("Duplicate and edit…"),
      className: "gl-comp-lib-edit",
      disabled: o || !u || L.unusable !== null,
      title: u ? L.unusable !== null ? j("GateLab cannot store this matrix, so only its own file uses it: {reason}", { reason: L.unusable }) : j("Copy this matrix, use the copy for every file and edit its coefficients beside the plots. This matrix stays as it is.") : j("The matrix of a hosted SCE is chosen in R."),
      onClick: () => O({ row: L, copy: qi(L.name, new Set(n.map(({ name: ne }) => ne))) })
    },
    { label: j("Duplicate"), className: "gl-comp-lib-duplicate", disabled: o || L.unusable !== null, onClick: () => void B(L) },
    { label: j("Export CSV…"), className: "gl-comp-lib-export", onClick: () => G(L) },
    ...L.canDelete ? [{ label: j("Delete…"), className: "gl-comp-lib-delete", danger: !0, disabled: o, onClick: () => $(L) }] : []
  ], ie = n.find(({ active: L }) => L) ?? null;
  return /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-matrices", "aria-labelledby": "comp-matrices-heading", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrices-head", children: [
      /* @__PURE__ */ e.jsx("h3", { id: "comp-matrices-heading", children: j("Matrices") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: o, onClick: f ?? U, children: j("Import CSV/TSV…") }),
      k && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-mini-btn gl-comp-lib-calculate",
          disabled: o,
          title: j("Calculate a spillover matrix from single-stained control files. It is added to this list and compensates no file until you use it."),
          onClick: () => Y(!0),
          children: j("Calculate from controls…")
        }
      ),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-mini-btn gl-comp-lib-export-active",
          disabled: !ie,
          title: ie ? j("Download {name}, the matrix in use, as a CSV table that Import CSV/TSV… reads back.", { name: ie.name }) : j("No matrix is in use."),
          onClick: () => ie && G(ie),
          children: j("Export CSV…")
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(
      "input",
      {
        ref: S,
        type: "file",
        accept: ".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain",
        className: "gl-sr-only",
        "aria-label": j("Import a spillover matrix"),
        onChange: W
      }
    ),
    n.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: j("No matrix yet: the files carry none, and none has been imported.") }) : /* @__PURE__ */ e.jsx("ul", { className: "gl-comp-lib-list", "aria-label": j("Matrices"), children: n.map((L) => /* @__PURE__ */ e.jsxs("li", { className: "gl-comp-lib-row" + (L.active ? " is-active" : ""), "data-matrix-id": L.id, children: [
      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-lib-text", children: [
        (M == null ? void 0 : M.id) === L.id ? /* @__PURE__ */ e.jsx(
          "input",
          {
            className: "gl-comp-lib-name-input",
            "aria-label": j("Name of {name}", { name: L.name }),
            value: M.draft,
            autoFocus: !0,
            maxLength: 200,
            onChange: (ne) => I({ id: L.id, draft: ne.currentTarget.value }),
            onBlur: F,
            onKeyDown: (ne) => {
              ne.key === "Enter" ? (ne.preventDefault(), F()) : ne.key === "Escape" && (ne.preventDefault(), ne.stopPropagation(), I(null));
            }
          }
        ) : /* @__PURE__ */ e.jsxs("span", { className: "gl-comp-lib-title", children: [
          /* @__PURE__ */ e.jsx(ha, { row: L }),
          /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-name", title: L.name, children: L.name })
        ] }),
        /* @__PURE__ */ e.jsxs("span", { className: "gl-comp-lib-meta", children: [
          L.primary ? `${j("Primary")} · ` : "",
          jc(L.source, j),
          " · ",
          j("{count} channels", { count: L.channelCount }),
          L.active && L.filesUsing !== t ? ` · ${j("{used} of {files} files", { used: L.filesUsing, files: t })}` : ""
        ] }),
        L.unusable !== null && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-unusable", title: L.unusable, children: j("Only its own file can use it") })
      ] }),
      L.active && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-active", children: j("Active") }),
      /* @__PURE__ */ e.jsx(
        Vi,
        {
          label: j("{name}: matrix actions", { name: L.name }),
          items: ae(L),
          icon: /* @__PURE__ */ e.jsx(Wi, { size: 16 }),
          className: "gl-comp-lib-menu"
        }
      ),
      L.versions.length > 1 && (() => {
        const ne = A[L.id] ?? L.active, Fe = `comp-versions-${L.id.replace(/[^A-Za-z0-9_-]/g, "_")}`;
        return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-comp-lib-versions-toggle",
              "aria-expanded": ne,
              "aria-controls": Fe,
              onClick: () => v((xe) => ({ ...xe, [L.id]: !ne })),
              children: j("{count} versions", { count: L.versions.length })
            }
          ),
          ne && /* @__PURE__ */ e.jsx("ol", { id: Fe, className: "gl-comp-lib-versions", "aria-label": j("Versions of {name}", { name: L.name }), children: [...L.versions].reverse().map((xe) => {
            var Sn;
            return /* @__PURE__ */ e.jsxs(
              "li",
              {
                className: "gl-comp-lib-version" + (xe.active ? " is-active" : ""),
                "data-profile-id": (Sn = xe.profile) == null ? void 0 : Sn.profileId,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-lib-text", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-version-name", children: j("Version {version}", { version: xe.version }) }),
                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-meta", children: te(xe) })
                  ] }),
                  xe.active && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-active", children: j("Active") }),
                  /* @__PURE__ */ e.jsx(
                    Vi,
                    {
                      label: j("{name}: version actions", { name: X(xe).name }),
                      items: de(xe),
                      icon: /* @__PURE__ */ e.jsx(Wi, { size: 16 }),
                      className: "gl-comp-lib-menu"
                    }
                  )
                ]
              },
              xe.id
            );
          }) })
        ] });
      })()
    ] }, L.id)) }),
    i.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-hint gl-comp-lib-unsaved", children: j("The workspace cannot be saved while files use their own embedded matrix beside stored matrices: {files}. Use a matrix for the workspace, set those files to Original, or delete the stored matrices no file uses.", {
      files: i.join(", ")
    }) }),
    r && /* @__PURE__ */ e.jsx("div", { className: r.error ? "gl-comp-error" : "gl-comp-status", role: r.error ? "alert" : "status", children: r.text }),
    x && u && /* @__PURE__ */ e.jsx(
      Ao,
      {
        row: x.row,
        copy: x.copy,
        plan: a(x.row),
        revertible: i.length === 0,
        busy: o,
        onUse: async (L) => {
          await u(L, x.copy), ve(null), p == null || p(x.copy);
        },
        onClose: () => O(null)
      }
    ),
    P && l && /* @__PURE__ */ e.jsx(
      Ao,
      {
        row: P,
        plan: a(P),
        revertible: i.length === 0,
        busy: o,
        onUse: async (L) => {
          await l(L), ve(null);
        },
        onClose: () => g(null)
      }
    ),
    _ && /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (L) => {
      L.key === "Escape" && $(null);
    }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-matrix-delete-title", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-matrix-delete-title", children: j("Delete {name}?", { name: ss(_) }) }),
      /* @__PURE__ */ e.jsx("p", { children: j("It leaves the workspace's list of matrices. No file is compensated with it.") }),
      /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", autoFocus: !0, onClick: () => $(null), children: j("Cancel") }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "gl-btn gl-btn-danger",
            onClick: () => {
              h(_), $(null);
            },
            children: j("Delete")
          }
        )
      ] })
    ] }) }),
    V && w && /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (L) => {
      L.key === "Escape" && H(null);
    }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-version-delete-title", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-version-delete-title", children: j("Delete {name}?", { name: ss(X(V)) }) }),
      /* @__PURE__ */ e.jsx("p", { children: j("It leaves the list of versions. No file is compensated with it, and no other version was edited from it.") }),
      /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", autoFocus: !0, onClick: () => H(null), children: j("Cancel") }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "gl-btn gl-btn-danger",
            onClick: () => {
              w(V), H(null);
            },
            children: j("Delete")
          }
        )
      ] })
    ] }) }),
    q && k && /* @__PURE__ */ e.jsx(
      yc,
      {
        workspaceFiles: k.files,
        takenNames: new Set(n.map(({ name: L }) => L)),
        onAdd: k.onAdd,
        onClose: (L) => {
          Y(!1), L !== void 0 && ve({ text: L, error: !1 });
        }
      }
    ),
    z && /* @__PURE__ */ e.jsx(
      ra,
      {
        profileLabel: z.name,
        installedLabel: z.name,
        installedMatrix: z.exportMatrix,
        onClose: () => G(null)
      }
    )
  ] });
}
function Ao({
  row: n,
  copy: t,
  plan: i,
  revertible: o,
  busy: a,
  onUse: l,
  onClose: c
}) {
  const { t: m } = Oe(), [u, p] = T.useState(!1), [h, w] = T.useState(!1), [C, f] = T.useState(null), k = i.uncovered.length > 0, j = async () => {
    w(!0), f(null);
    try {
      await l(n), c();
    } catch (S) {
      f(S instanceof Error ? S.message : String(S));
    } finally {
      w(!1);
    }
  };
  return /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (S) => {
    S.key === "Escape" && !h && c();
  }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog gl-comp-lib-switch", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-matrix-switch-title", children: [
    /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-matrix-switch-title", children: t === void 0 ? m("Use {name} for the workspace", { name: ss(n) }) : m("Duplicate and edit {name}", { name: ss(n) }) }),
    t === void 0 ? /* @__PURE__ */ e.jsx("p", { children: m("Every file in the workspace ({count}) is compensated with {name}.", { count: i.fileCount, name: n.name }) }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-copy", children: m("GateLab stores a copy, {copy}, and compensates every file in the workspace ({count}) with it, so the plots show each coefficient you change. {name} stays in the list as it is; use it again to go back.", {
        copy: t,
        count: i.fileCount,
        name: n.name
      }) }),
      /* @__PURE__ */ e.jsx("p", { children: m("Edited coefficients change no file until you choose Apply revised matrix, which asks again.") })
    ] }),
    /* @__PURE__ */ e.jsx("p", { children: i.gateCount > 0 ? m("Membership is recomputed for {gates} gates and {populations} populations drawn on channels this matrix compensates.", {
      gates: i.gateCount,
      populations: i.populationCount
    }) : m("No gate is drawn on a channel this matrix compensates.") }),
    i.leavingEmbedded.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-leaving", children: m("Leaving their own embedded matrix: {files}.", { files: i.leavingEmbedded.join(", ") }) }),
    !o && !k && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-irreversible", children: m("The workspace as it stands cannot be saved, so Revert workspace cannot return to it afterwards; it returns to the last state that was saved or checkpointed.") }),
    k && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-error gl-comp-lib-uncovered", role: "alert", children: [
      /* @__PURE__ */ e.jsx("p", { children: m("These files cannot be compensated with this matrix, so it cannot be used for the workspace:") }),
      /* @__PURE__ */ e.jsx("ul", { children: i.uncovered.map((S) => /* @__PURE__ */ e.jsx("li", { children: S.wrongInstrument ? m("{file}: not a file of this instrument kind", { file: S.name }) : S.missingChannels.length > 0 ? m("{file}: lacks {channels}", { file: S.name, channels: S.missingChannels.join(", ") }) : m("{file}: {reason}", { file: S.name, reason: S.message ?? "" }) }, S.name)) }),
      /* @__PURE__ */ e.jsx("p", { children: m("Remove these files from the workspace, or choose a matrix that covers their channels.") })
    ] }),
    !k && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement", children: [
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "checkbox",
          checked: u,
          disabled: h,
          onChange: (S) => p(S.currentTarget.checked)
        }
      ),
      /* @__PURE__ */ e.jsx("span", { children: m("I agree that gate membership may change.") })
    ] }),
    C && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: C }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: h, onClick: c, children: m("Cancel") }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-btn",
          disabled: k || !u || h || a,
          onClick: () => void j(),
          children: m(h ? "Compensating…" : t === void 0 ? "Use for the workspace" : "Make the copy and edit")
        }
      )
    ] })
  ] }) });
}
function Jn({
  value: n,
  onValueChange: t,
  scrubStep: i,
  className: o = "",
  disabled: a,
  min: l,
  max: c,
  step: m,
  title: u,
  onPointerDown: p,
  onPointerMove: h,
  onPointerUp: w,
  onPointerCancel: C,
  onLostPointerCapture: f,
  ...k
}) {
  const { t: j } = Oe(), S = T.useRef(null), [M, I] = T.useState(!1), P = (g) => {
    var x, O, _;
    ((x = S.current) == null ? void 0 : x.pointerId) === g.pointerId && (S.current = null, I(!1), (_ = (O = g.currentTarget).hasPointerCapture) != null && _.call(O, g.pointerId) && g.currentTarget.releasePointerCapture(g.pointerId));
  };
  return /* @__PURE__ */ e.jsx(
    "input",
    {
      ...k,
      type: "number",
      className: `gl-scrubbable-number${M ? " is-scrubbing" : ""}${o ? ` ${o}` : ""}`,
      value: n,
      disabled: a,
      min: l,
      max: c,
      step: m,
      title: u ?? j("Type a value, use the arrows, or drag vertically to adjust"),
      onChange: (g) => t(g.currentTarget.value),
      onPointerDown: (g) => {
        var H, A;
        if (p == null || p(g), g.defaultPrevented || a || g.button !== 0) return;
        const x = g.currentTarget.getBoundingClientRect();
        if (g.clientX >= x.right - 18) return;
        const O = Number(n), _ = (i ?? Number(m)) || 0.1;
        if (!Number.isFinite(O) || !(_ > 0)) return;
        const $ = String(_), V = $.includes("e-") ? Number($.split("e-")[1]) : $.includes(".") ? $.split(".")[1].length : 0;
        S.current = {
          pointerId: g.pointerId,
          startY: g.clientY,
          startValue: O,
          step: _,
          decimals: V,
          lastSteps: 0
        }, (A = (H = g.currentTarget).setPointerCapture) == null || A.call(H, g.pointerId);
      },
      onPointerMove: (g) => {
        h == null || h(g);
        const x = S.current;
        if (!x || x.pointerId !== g.pointerId) return;
        const O = x.startY - g.clientY;
        if (Math.abs(O) < 3) return;
        const _ = O > 0 ? Math.floor(O / 4) : Math.ceil(O / 4);
        if (_ === x.lastSteps) return;
        let $ = x.startValue + _ * x.step;
        const V = l === void 0 ? Number.NEGATIVE_INFINITY : Number(l), H = c === void 0 ? Number.POSITIVE_INFINITY : Number(c);
        Number.isFinite(V) && ($ = Math.max(V, $)), Number.isFinite(H) && ($ = Math.min(H, $)), S.current = { ...x, lastSteps: _ }, I(!0), t($.toFixed(Math.min(10, x.decimals))), g.preventDefault();
      },
      onPointerUp: (g) => {
        w == null || w(g), P(g);
      },
      onPointerCancel: (g) => {
        C == null || C(g), P(g);
      },
      onLostPointerCapture: (g) => {
        var x;
        f == null || f(g), ((x = S.current) == null ? void 0 : x.pointerId) === g.pointerId && (S.current = null, I(!1));
      }
    }
  );
}
const si = T.createContext(Js), ii = T.createContext(0.85), oi = T.createContext(1), Fo = "", Ht = [];
let Ks = !1;
function Nc(n) {
  const t = { cancelled: !1, run: n };
  Ht.push(t);
  const i = () => {
    if (Ks) return;
    Ks = !0;
    const o = () => {
      Ks = !1;
      let l = Ht.shift();
      for (; l != null && l.cancelled; ) l = Ht.shift();
      l == null || l.run(), Ht.length > 0 && i();
    }, a = window;
    typeof a.requestIdleCallback == "function" ? a.requestIdleCallback(o, { timeout: 50 }) : typeof requestAnimationFrame == "function" ? requestAnimationFrame(o) : setTimeout(o, 0);
  };
  return i(), () => {
    t.cancelled = !0;
  };
}
function is({
  title: n,
  panel: t,
  preview: i,
  sourceLabel: o,
  receiverLabel: a,
  minimumSize: l = 210,
  maximumSize: c = 420,
  densityColorCeiling: m,
  densitySmoothing: u,
  showZeroPile: p = !0
}) {
  const { t: h } = Oe(), w = T.useContext(si), C = T.useContext(ii), f = T.useContext(oi), k = T.useRef(null);
  T.useEffect(() => {
    const M = k.current;
    if (!M) return;
    let I = null, P = 0;
    const g = () => {
      var H;
      I = null;
      const _ = ((H = M.parentElement) == null ? void 0 : H.clientWidth) ?? 230, $ = Math.max(l, Math.min(c, Math.floor(_)));
      if ($ === P && M.childElementCount > 0) return;
      P = $;
      const V = ni(u, $);
      ts(M, {
        title: n,
        panel: t,
        preview: i,
        sourceLabel: o,
        receiverLabel: a,
        size: $,
        densityColorCeiling: m ?? ti(
          i,
          0.95,
          V,
          w
        ),
        densitySmoothingRadius: V,
        densityColorPower: w,
        pointAlpha: C,
        pointSize: f
      });
    }, x = () => {
      I !== null && cancelAnimationFrame(I), I = requestAnimationFrame(g);
    };
    x();
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(x);
    return O == null || O.observe(M.parentElement ?? M), () => {
      O == null || O.disconnect(), I !== null && cancelAnimationFrame(I);
    };
  }, [m, w, u, c, l, t, C, f, i, a, o, n]);
  const j = (M) => i.eventCount > 0 ? `${(M / i.eventCount * 100).toFixed(1)}%` : "0.0%", S = t.zeroPile.source > 0 || t.zeroPile.receiver > 0 || t.zeroPile.corner > 0;
  return /* @__PURE__ */ e.jsxs("figure", { className: "gl-comp-biplot", "aria-label": h("{title} density biplot; {source} on x, {receiver} on y", {
    title: n,
    source: o,
    receiver: a
  }), children: [
    /* @__PURE__ */ e.jsx("div", { ref: k, className: "gl-comp-biplot-surface" }),
    p && S && /* @__PURE__ */ e.jsx("figcaption", { className: "gl-comp-zero-pile", children: h("Exact zero · source {source} · receiver {receiver} · both {both}", {
      source: j(t.zeroPile.source),
      receiver: j(t.zeroPile.receiver),
      both: j(t.zeroPile.corner)
    }) })
  ] });
}
function Cc({
  title: n,
  preview: t,
  sourceLabel: i,
  receiverLabel: o,
  minimumSize: a,
  maximumSize: l,
  densityColorCeiling: c,
  densitySmoothing: m
}) {
  const { t: u } = Oe(), p = T.useContext(si), h = T.useContext(ii), w = T.useContext(oi), C = T.useRef(null);
  return T.useEffect(() => {
    const f = C.current;
    if (!f) return;
    let k = null, j = 0;
    const S = () => {
      var A;
      k = null;
      const P = ((A = f.parentElement) == null ? void 0 : A.clientWidth) ?? a, g = Math.max(a, Math.min(l, Math.floor(P)));
      if (g === j && f.dataset.cacheReady === "true") return;
      j = g, f.dataset.cacheReady = "false";
      const x = ni(m, g), O = c ?? ti(
        t,
        0.95,
        x,
        p
      );
      ts(f, {
        title: n,
        panel: t.original,
        preview: t,
        sourceLabel: i,
        receiverLabel: o,
        size: g,
        densityColorCeiling: O,
        densitySmoothingRadius: x,
        densityColorPower: p,
        pointAlpha: h,
        pointSize: w,
        canvasScale: 2
      });
      const _ = f.querySelector("canvas"), $ = f.querySelector("svg"), V = document.createElement("div");
      ts(V, {
        title: n,
        panel: t.compensated,
        preview: t,
        sourceLabel: i,
        receiverLabel: o,
        size: g,
        densityColorCeiling: O,
        densitySmoothingRadius: x,
        densityColorPower: p,
        pointAlpha: h,
        pointSize: w,
        canvasScale: 2
      });
      const H = V.querySelector("canvas");
      !_ || !H || !$ || (_.classList.add("gl-comp-cached-canvas", "is-original"), _.dataset.assayLayer = "original", H.classList.add("gl-comp-cached-canvas", "is-compensated"), H.dataset.assayLayer = "compensated", f.insertBefore(H, $), f.dataset.cacheReady = "true");
    }, M = () => {
      k == null || k(), k = Nc(S);
    };
    M();
    const I = typeof ResizeObserver > "u" ? null : new ResizeObserver(M);
    return I == null || I.observe(f.parentElement ?? f), () => {
      I == null || I.disconnect(), k == null || k();
    };
  }, [c, p, m, l, a, h, w, t, o, i, n]), /* @__PURE__ */ e.jsx(
    "figure",
    {
      className: "gl-comp-biplot",
      "aria-label": u("Cached uncompensated and compensated density biplot; {source} on x, {receiver} on y", {
        source: i,
        receiver: o
      }),
      children: /* @__PURE__ */ e.jsx(
        "div",
        {
          ref: C,
          className: "gl-comp-biplot-surface gl-comp-cached-biplot",
          "data-cache-mode": "dual-canvas"
        }
      )
    }
  );
}
function Io({
  preview: n,
  sourceLabel: t,
  receiverLabel: i,
  kind: o,
  densitySmoothing: a,
  compact: l = !1,
  compensatedTitle: c = "Compensated"
}) {
  const { t: m } = Oe(), u = n.eventCount > 0 ? n.original.zeroPile.receiver / n.eventCount * 100 : 0, p = n.eventCount > 0 ? n.compensated.zeroPile.receiver / n.eventCount * 100 : 0, h = p - u;
  return /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-biplot-comparison${l ? " is-compact" : ""}`, children: [
    !l && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-biplot-note", children: m("Same {events} events{sampled} · locked axes · off-scale events piled at edges · colour clipped at the 95th percentile of occupied density bins", {
      events: n.eventCount.toLocaleString(),
      sampled: n.totalEvents > n.eventCount ? m(" sampled from {total}", { total: n.totalEvents.toLocaleString() }) : ""
    }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-biplot-panels", children: [
      /* @__PURE__ */ e.jsx(
        is,
        {
          title: m("Original"),
          panel: n.original,
          preview: n,
          sourceLabel: t,
          receiverLabel: i,
          densitySmoothing: a,
          showZeroPile: !l
        }
      ),
      /* @__PURE__ */ e.jsx(
        is,
        {
          title: c,
          panel: n.compensated,
          preview: n,
          sourceLabel: t,
          receiverLabel: i,
          densitySmoothing: a,
          showZeroPile: !l
        }
      )
    ] }),
    !l && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-diagnostic-note", children: o === "cytof" ? /* @__PURE__ */ e.jsx(e.Fragment, { children: m("Receiver events at exact zero: {original}% → {compensated}% ({delta} percentage points). A rise can be consistent with NNLS over-subtraction, while a residual source-associated rise can be consistent with under-compensation. Neither is a verdict without a suitable negative/control population.", {
      original: u.toFixed(1),
      compensated: p.toFixed(1),
      delta: `${h >= 0 ? "+" : ""}${h.toFixed(1)}`
    }) }) : /* @__PURE__ */ e.jsx(e.Fragment, { children: m("Residual tilt can be consistent with under- or over-compensation, but spreading error and biological co-expression can produce similar shapes. Use the matched Original/{comparison} view as review evidence, not an automatic coefficient call.", {
      comparison: c
    }) }) }),
    !l && (n.evidence.status === "ready" ? /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-pair-evidence", "aria-label": m("Conservative residual evidence"), children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: m("Receiver-negative shift") }),
        /* @__PURE__ */ e.jsx("dd", { children: m("{value} MAD", { value: ge(n.evidence.normalizedNegativeShift ?? 0, 3) }) })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: m("Robust residual slope") }),
        /* @__PURE__ */ e.jsx("dd", { children: ge(n.evidence.residualSlope ?? 0, 4) })
      ] }),
      n.evidence.upperTailExcessMad !== null && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: m("Upper-tail departure") }),
        /* @__PURE__ */ e.jsx("dd", { children: m("{value} MAD", { value: ge(n.evidence.upperTailExcessMad, 3) }) })
      ] }),
      n.evidence.upperTailSlopeDeltaMad !== null && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: m("Tail slope change") }),
        /* @__PURE__ */ e.jsx("dd", { children: m("{value} MAD", { value: ge(n.evidence.upperTailSlopeDeltaMad, 3) }) })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: m("Evidence groups") }),
        /* @__PURE__ */ e.jsx("dd", { children: m("{high} source-high · {low} source-low", {
          high: n.evidence.sourceHighEvents.toLocaleString(),
          low: n.evidence.sourceLowEvents.toLocaleString()
        }) })
      ] })
    ] }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-evidence-insufficient", children: m("Residual screening needs distinct source-low/source-high groups and enough receiver-negative events; this pair remains available for visual review.") }))
  ] });
}
function Sc({
  matrixView: n,
  sourceChannels: t,
  receiverChannels: i,
  selectedSourceIndex: o,
  selectedReceiverIndex: a,
  stagedCoefficients: l,
  maximumAbsoluteOffDiagonal: c,
  onSelect: m
}) {
  const { t: u } = Oe(), p = 6, h = 74, w = 44, C = 10, f = i.length * p, k = t.length * p, j = h + f + h, S = w + k + C, M = T.useMemo(() => {
    const P = [];
    for (let g = 0; g < n.matrix.length; g++)
      for (let x = 0; x < n.matrix[g].length; x++) {
        const O = n.sourceAxisKeys[g], _ = n.receiverAxisKeys[x], $ = `${O}${Fo}${_}`, V = l[$] ?? n.matrix[g][x], H = O === _;
        if (!H && (!Number.isFinite(V) || V === 0)) continue;
        const A = c > 0 && Number.isFinite(V) ? Math.min(1, Math.abs(V) / c) : 0, v = A > 0 ? 0.12 + 0.82 * Math.sqrt(A) : 0;
        P.push({
          sourceIndex: g,
          receiverIndex: x,
          pairKey: $,
          value: V,
          diagonal: H,
          fill: H ? "#cfd4db" : Number.isFinite(V) ? V < 0 ? `rgba(47,128,237,${v})` : `rgba(211,47,47,${v})` : "#ae3e3e"
        });
      }
    return P;
  }, [n, c, l]), I = (P) => {
    const g = P.currentTarget.getBoundingClientRect();
    if (!(g.width > 0) || !(g.height > 0)) return;
    const x = (P.clientX - g.left) * j / g.width, O = (P.clientY - g.top) * S / g.height, _ = Math.floor((x - h) / p), $ = Math.floor((O - w) / p);
    $ < 0 || $ >= t.length || _ < 0 || _ >= i.length || n.sourceAxisKeys[$] === n.receiverAxisKeys[_] || m(`${n.sourceAxisKeys[$]}${Fo}${n.receiverAxisKeys[_]}`);
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-mini-matrix", "aria-labelledby": "comp-mini-matrix-heading", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-mini-matrix-head", children: [
      /* @__PURE__ */ e.jsx("strong", { id: "comp-mini-matrix-heading", children: u("Matrix map") }),
      /* @__PURE__ */ e.jsx("span", { children: u("Source ↓ · receiver → · click a cell") })
    ] }),
    /* @__PURE__ */ e.jsxs(
      "svg",
      {
        width: j,
        height: S,
        viewBox: `0 0 ${j} ${S}`,
        role: "img",
        "aria-label": u("Mini compensation matrix with {sources} source rows and {receivers} receiver columns", {
          sources: t.length,
          receivers: i.length
        }),
        onPointerDown: I,
        children: [
          /* @__PURE__ */ e.jsx("rect", { x: h, y: w, width: f, height: k, fill: "#f8fafc", stroke: "#aeb8c6", strokeWidth: "0.7" }),
          i.map((P, g) => /* @__PURE__ */ e.jsx(
            "text",
            {
              x: h + (g + 0.55) * p,
              y: w - 3,
              transform: `rotate(-58 ${h + (g + 0.55) * p} ${w - 3})`,
              textAnchor: "start",
              className: g === a ? "is-selected" : void 0,
              children: P.pnn
            },
            P.key
          )),
          t.map((P, g) => /* @__PURE__ */ e.jsx(
            "text",
            {
              x: h - 3,
              y: w + (g + 0.72) * p,
              textAnchor: "end",
              className: g === o ? "is-selected" : void 0,
              children: P.pnn
            },
            P.key
          )),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: h,
              y: w + o * p,
              width: f,
              height: p,
              fill: "rgba(47,128,237,0.08)",
              pointerEvents: "none"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: h + a * p,
              y: w,
              width: p,
              height: k,
              fill: "rgba(47,128,237,0.08)",
              pointerEvents: "none"
            }
          ),
          M.map((P) => /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: h + P.receiverIndex * p,
              y: w + P.sourceIndex * p,
              width: p,
              height: p,
              fill: P.fill,
              pointerEvents: "none",
              children: /* @__PURE__ */ e.jsx("title", { children: P.diagonal ? u("{channel} · self", { channel: t[P.sourceIndex].combined }) : `${t[P.sourceIndex].combined} → ${i[P.receiverIndex].combined} · ${Ae(P.value)}` })
            },
            P.pairKey
          )),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: h + a * p,
              y: w + o * p,
              width: p,
              height: p,
              fill: "none",
              stroke: "#2f80ed",
              strokeWidth: "1.4",
              vectorEffect: "non-scaling-stroke",
              pointerEvents: "none"
            }
          )
        ]
      }
    )
  ] });
}
function Mc({
  dataset: n,
  pair: t,
  plotSize: i,
  densitySmoothing: o,
  flagged: a,
  selected: l,
  onSelect: c,
  onFlag: m
}) {
  const { t: u } = Oe(), p = T.useRef(null), [h, w] = T.useState(() => typeof IntersectionObserver > "u");
  T.useEffect(() => {
    const k = p.current;
    if (!k || typeof IntersectionObserver > "u") {
      w(!0);
      return;
    }
    const j = new IntersectionObserver(
      (S) => w(S.some((M) => M.isIntersecting)),
      { rootMargin: "450px 0px" }
    );
    return j.observe(k), () => j.disconnect();
  }, []);
  const C = T.useMemo(
    () => h ? ia(n, t.source.key, t.receiver.key) : null,
    [n, t.receiver.key, t.source.key, h]
  ), f = C != null && C.ready ? C.preview : null;
  return /* @__PURE__ */ e.jsxs(
    "article",
    {
      ref: p,
      className: `gl-comp-global-tile${l ? " is-selected" : ""}${a ? " is-flagged" : ""}`,
      "data-pair-key": t.pairKey,
      "data-event-signature": f == null ? void 0 : f.eventSignature,
      "data-x-range": f ? `${f.xRange[0]},${f.xRange[1]}` : void 0,
      "data-y-range": f ? `${f.yRange[0]},${f.yRange[1]}` : void 0,
      style: { width: i, height: i },
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-tile-head", children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              onClick: c,
              title: `${t.source.combined} → ${t.receiver.combined}`,
              "aria-label": u("Open details for {source} to {receiver}", {
                source: t.source.label,
                receiver: t.receiver.label
              }),
              children: [
                /* @__PURE__ */ e.jsxs("span", { children: [
                  t.source.label,
                  " → ",
                  t.receiver.label
                ] }),
                /* @__PURE__ */ e.jsxs("strong", { children: [
                  (t.coefficient * 100).toFixed(1),
                  "%"
                ] })
              ]
            }
          ),
          /* @__PURE__ */ e.jsx("label", { title: u("Keep this pair in Flagged"), children: /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              checked: a,
              "aria-label": u("Flag global inspector pair {source} to {receiver} for follow-up", {
                source: t.source.label,
                receiver: t.receiver.label
              }),
              onChange: (k) => m(k.currentTarget.checked)
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "gl-comp-global-plot-button",
            onClick: c,
            title: u("{source} → {receiver} · {interaction}matrix {coefficient}%", {
              source: t.source.combined,
              receiver: t.receiver.combined,
              interaction: t.interaction && t.interaction !== "other" ? `${t.interaction} · ` : "",
              coefficient: (t.coefficient * 100).toFixed(1)
            }),
            "aria-label": u("Open details for {source} to {receiver}; matrix coefficient {coefficient}%", {
              source: t.source.label,
              receiver: t.receiver.label,
              coefficient: (t.coefficient * 100).toFixed(1)
            }),
            children: /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-plot", style: { width: i, height: i }, children: f ? /* @__PURE__ */ e.jsx(
              Cc,
              {
                title: "",
                preview: f,
                sourceLabel: t.source.label,
                receiverLabel: t.receiver.label,
                minimumSize: i,
                maximumSize: i,
                densitySmoothing: o
              }
            ) : C && !C.ready ? /* @__PURE__ */ e.jsx("span", { children: C.reason }) : /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true" }) })
          }
        )
      ]
    }
  );
}
function kc({
  stateKey: n,
  header: t,
  children: i
}) {
  const { t: o } = Oe(), [a, l] = Le(
    `compensation.${n}.globalInspectorLayer`,
    "compensated"
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "gl-comp-global-inspector",
      "aria-labelledby": "comp-global-inspector-heading",
      "data-inspector-layer": a,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-head", children: [
          t,
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "gl-comp-layer-toggle",
              "aria-pressed": a === "compensated",
              "aria-label": o("Showing {shown} data; click to show {other} data", {
                shown: o(a === "original" ? "uncompensated" : "compensated"),
                other: o(a === "original" ? "compensated" : "uncompensated")
              }),
              title: o("Toggle every plot between uncompensated and compensated data without changing its frame"),
              onClick: () => l((c) => c === "original" ? "compensated" : "original"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "gl-comp-layer-toggle-track", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("i", {}) }),
                /* @__PURE__ */ e.jsx("span", { children: o(a === "original" ? "Uncompensated" : "Compensated") })
              ]
            }
          )
        ] }),
        i
      ]
    }
  );
}
const Ec = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', zs = 58 * Math.PI / 180, $o = 54, Ro = {
  view: { least: 12, budgeted: 38, most: 44, largest: 72, budget: 760 },
  inline: { least: 42, budgeted: 54, most: 64, largest: 96, budget: 960 }
}, Tc = 30, Ac = 16, Fc = {
  relevant: "Matrix-linked / relevant",
  nonzero: "Non-zero coefficients",
  physical: "Physical CyTOF relationships",
  flagged: "Flagged for follow-up",
  all: "All included pairs"
}, Ic = [
  { id: "matrices", label: "Matrices" },
  { id: "review", label: "Review" },
  { id: "display", label: "Display" }
];
function Us({ label: n, text: t }) {
  return /* @__PURE__ */ e.jsx("span", { className: "gl-hint-icon gl-comp-pane-hint", role: "img", "aria-label": n, title: t, children: "?" });
}
function $c(n) {
  if (!n) return ["its channels do not map to the file"];
  if (n.ok) return ["not a valid spillover matrix"];
  const t = new Set(n.errors.map(({ code: o }) => o)), i = [];
  return t.has("negative-coefficient") && i.push("negative coefficients"), t.has("non-unit-diagonal") && i.push("diagonal not 1"), i.length > 0 ? i : ["not a valid spillover matrix"];
}
const Rc = [
  { id: "evidence", label: "Evidence" },
  { id: "review", label: "Review queue" }
], _e = "", Lc = 6e4, Lo = 2500, Po = 400, Pc = 2500, Oo = 15e3, _o = [2500, 5e3, 15e3, 5e4], Oc = 24, Do = 4, Ko = 624, _c = Object.freeze({});
function Dc(n) {
  if (!Number.isFinite(n)) return String(n);
  const t = n * 100;
  if (t === 0) return "0.0";
  const i = Math.abs(t), o = i >= 1 ? 1 : i >= 0.1 ? 2 : 3;
  return t.toFixed(o);
}
function Bs(n) {
  return n.replace(/(?: · (?:edited|revised))+$/u, "");
}
function os(n, t) {
  const i = n.index(t), o = i === void 0 ? void 0 : n.channels[i], a = (o == null ? void 0 : o.pnn) ?? t, l = n.labelForKey(t), c = ((o == null ? void 0 : o.label) ?? "").trim() || ((o == null ? void 0 : o.marker) ?? "").trim(), m = c && c !== a ? `${c} (${a})` : a;
  return { key: t, pnn: a, label: l, combined: m };
}
function Kc(n, t) {
  const i = n.channels.find((o) => o.pnn === t);
  return ((i == null ? void 0 : i.label) ?? "").trim() || ((i == null ? void 0 : i.marker) ?? "").trim();
}
function Xt(n, t) {
  const i = n.channels.find((o) => o.pnn === t);
  return os(n, (i == null ? void 0 : i.key) ?? t);
}
function zc(n, t) {
  return n === "cytof-spillover" && t === "nnls" ? "CyTOF NNLS" : "Flow linear inverse";
}
function Uc(n) {
  return n.replaceAll("-", " ");
}
function Qs(n) {
  if (n.length === 0) return 0;
  n.sort((i, o) => i - o);
  const t = Math.floor(n.length / 2);
  return n.length % 2 === 0 ? (n[t - 1] + n[t]) / 2 : n[t];
}
function Bc(n) {
  return Object.fromEntries(n.scientific.solverSettings.map(({ key: t, value: i }) => [t, i]));
}
function Vc(n, t) {
  const i = Object.freeze({ ...n.scientific.matrix, matrix: t }), o = Bc(n);
  return n.scientific.kind === "flow-spillover" ? {
    kind: "flow-spillover",
    method: "matrix-inverse",
    solverVersion: n.scientific.solverVersion,
    solverSettings: {
      singularTolerance: Number(o.singularTolerance),
      conditionWarningThreshold: Number(o.conditionWarningThreshold)
    },
    matrix: i
  } : {
    kind: "cytof-spillover",
    method: "nnls",
    solverVersion: n.scientific.solverVersion,
    solverSettings: {
      tolerance: Number(o.tolerance),
      kktTolerance: Number(o.kktTolerance),
      maxIterations: Number(o.maxIterations),
      adaptationVersion: String(o.adaptationVersion)
    },
    matrix: i,
    includedChannels: n.scientific.includedChannels
  };
}
function zo(n, t, i, o) {
  const a = n.scientific.matrix.sourceChannels.indexOf(t), l = n.scientific.matrix.receiverChannels.indexOf(i);
  if (a < 0 || l < 0)
    throw new Error("The selected coefficient is absent from the installed profile axes.");
  return Object.freeze(n.scientific.matrix.matrix.map(
    (c, m) => Object.freeze(c.map((u, p) => m === a && p === l ? o : u))
  ));
}
function Wc(n, t, i) {
  var c;
  if (!n) return null;
  const o = n.scientific.matrix.sourceChannels.indexOf(t), a = n.scientific.matrix.receiverChannels.indexOf(i);
  if (o < 0 || a < 0) return null;
  const l = (c = n.scientific.matrix.matrix[o]) == null ? void 0 : c[a];
  return Number.isFinite(l) ? l : null;
}
function Uo(n, t, i) {
  const o = Math.max(Math.abs(n), Math.abs(t), 1e-3);
  return Object.freeze(i === "cytof" ? { lower: 0, upper: Math.max(n + o, o * 2) } : { lower: n - o, upper: n + o });
}
function qc(n, t) {
  const i = (t - n) / 3;
  return Object.freeze([n, n + i, n + 2 * i, t]);
}
function Gc(n, t) {
  return n.length === t.length && n.every((i, o) => {
    var a;
    return i.length === ((a = t[o]) == null ? void 0 : a.length) && i.every((l, c) => l === t[o][c]);
  });
}
function Hc(n, t) {
  if (n.compensatedLayerStatus().state !== "ready" || t.length === 0 || n.fcs.nEvents === 0) return null;
  const o = t.flatMap((w) => {
    const C = n.channels.findIndex((f) => f.pnn === w);
    return C < 0 ? [] : [C];
  });
  if (o.length === 0) return null;
  const a = Math.min(2048, n.fcs.nEvents), l = [];
  let c = 0, m = 0, u = 0, p = "", h = -1;
  for (const w of o) {
    const C = n.originalColumnData(w), f = n.compensatedColumnData(w), k = [];
    for (let S = 0; S < a; S++) {
      const M = a === 1 ? 0 : Math.floor(S * (n.fcs.nEvents - 1) / (a - 1)), I = C[M], P = f[M], g = Math.abs(P - I);
      k.push(g), l.push(g), g > Math.max(1e-6, Math.abs(I) * 1e-6) && c++, I < 0 && P === 0 && u++, m = Math.max(m, g);
    }
    const j = Qs(k);
    j > h && (h = j, p = os(n, n.channels[w].key).combined);
  }
  return {
    previewEvents: a,
    comparedValues: l.length,
    changedValues: c,
    medianAbsoluteDelta: Qs(l),
    maxAbsoluteDelta: m,
    zeroedNegativeValues: u,
    mostChangedChannel: p,
    mostChangedChannelMedianDelta: Math.max(0, h)
  };
}
function Xc(n, t) {
  return n.origin.type === "uploaded" ? n.origin.fileName : n.origin.type === "embedded-fcs" ? `${n.origin.fileName} · ${t("embedded FCS")}` : n.origin.type === "manual" ? t("set by hand, from an empty matrix") : n.origin.type === "calculated" ? t("calculated from single-stained controls") : `${n.origin.presetId} · ${t("bundled preset")} ${n.origin.presetVersion}`;
}
function Yc(n) {
  if (!n || n.kind !== "cytof-spillover")
    return { draft: null, error: null };
  const t = {
    input: {
      sourceChannels: n.sourceChannels,
      receiverChannels: n.receiverChannels,
      matrix: n.matrix
    },
    format: {
      delimiter: "csv",
      sourceColumnHeader: "source"
    }
  }, i = Vs(
    t.input,
    "cytof-spillover"
  );
  return i.ok ? {
    draft: {
      fileName: n.name,
      source: "host",
      parsed: t,
      matrix: i.value,
      validationWarnings: i.warnings
    },
    error: null
  } : {
    draft: null,
    error: `The SCE spillover matrix is invalid. ${i.errors.map(({ message: o }) => o).join(" ")}`
  };
}
function Zc({
  sample: n,
  sampleName: t = "sample.fcs",
  hostedCompensationMatrix: i = null,
  compensationOn: o,
  onApplyProfile: a,
  hostApplyNotes: l = [],
  otherEmbeddedLayerFiles: c = [],
  onRemoveProfile: m,
  existingHostAssays: u = [],
  onAdoptExistingAssay: p,
  onCancelApply: h,
  hasExistingGates: w = !1,
  applyStatus: C = null,
  installedProfile: f = null,
  applyTargetCount: k = 1,
  applyTargetEventCount: j,
  applyWorkerCount: S,
  applyWorkerLimit: M,
  onApplyWorkerCountChange: I,
  installedBaselineProfile: P = null,
  reviewPopulations: g = [],
  reviewPopulationMasks: x = _c,
  onPreviewCompensationCandidate: O,
  onSolveCompensationSweep: _,
  onCancelCompensationSweep: $,
  onSuspendBackgroundWork: V,
  visible: H = !0,
  stateKey: A,
  densityColorPower: v = Js,
  channelLabelMode: z = "marker",
  onDensityColorPowerChange: G = () => {
  },
  matrices: q,
  onApplyRevision: Y
}) {
  var Ui, Bi;
  const { t: r } = Oe(), ve = kr("compensation"), J = n.compensatedLayerStatus(), W = J.state === "missing" ? null : J.metadata, U = (W == null ? void 0 : W.runtimeIdentity) === "profile" ? W : null, F = (f == null ? void 0 : f.profileId) === (U == null ? void 0 : U.profileId) ? f : null, B = !U && n.instrument === "flow" ? n.spillover : null, X = (i == null ? void 0 : i.kind) === "flow-spillover" ? i : null, de = T.useMemo(
    () => Yc(i),
    [i]
  ), [te, ae] = Le(
    `compensation.${A}.selectedPair`,
    null
  ), [ie, L] = T.useState(null), [ne, Fe] = Le(
    `compensation.${A}.openDrawers`,
    { evidence: !1, review: !1 }
  ), [xe, Sn] = Le(
    "compensation.inspectorWidth",
    Ko
  ), [ye, _n] = Le(
    `compensation.${A}.workspaceView`,
    "matrix"
  ), [nn, wt] = Le(
    `compensation.${A}.globalPairFilter`,
    "relevant"
  ), [ma, pa] = Le(
    `compensation.${A}.globalLayout`,
    null
  ), [fa, ga] = Le(
    "compensation.globalPlotSize.v5",
    160
  ), [va, xa] = Le(
    "compensation.densitySmoothing.v3",
    6
  ), [ba, ya] = Le(
    "compensation.pointAlpha.v1",
    0.85
  ), [ja, wa] = Le(
    "compensation.pointSize.v1",
    1
  ), [ai, Na] = Le(
    "compensation.paneSection.v1",
    "matrices"
  ), [ls, Ca] = Le(
    "compensation.pairPreviewEventLimit.v1",
    Oo
  ), [tt, ri] = T.useState(""), [st, cs] = T.useState(!1), [ds, li] = T.useState(null), [Dn, us] = Le(
    `compensation.${A}.reviewPopulation`,
    "all"
  ), [Nt, Sa] = Le(
    `compensation.${A}.flaggedPairs`,
    []
  ), [ln, Ma] = Le(
    `compensation.${A}.evidenceMode`,
    "biological"
  ), [ka, Ea] = Le(
    `compensation.${A}.sweepBounds`,
    {}
  ), [hs, ms] = Le(
    `compensation.${A}.sweepWorkers`,
    2
  ), [Xe, ci] = T.useState(""), [We, ps] = T.useState(""), [Ta, fs] = T.useState(0), [Aa, Fa] = T.useState(0), { stagedCoefficients: me, stagedRevision: di, setStagedCoefficients: Ct } = Fl(), [Ia, Kn] = T.useState({}), [cn, Mn] = T.useState({ state: "idle" }), [$a, gn] = T.useState({}), [Ra, kn] = T.useState({}), [ze, zn] = T.useState(null), [La, it] = T.useState(null), [Ie, Un] = T.useState(null), [ui, De] = T.useState(null), [St, gs] = T.useState(""), [Pa, hi] = T.useState(!1), [Oa, mi] = T.useState(!1), Ye = T.useRef(0), Bn = T.useRef(0), [pi, ue] = T.useState(null), [vs, xs] = T.useState(!1), [fi, $e] = T.useState(!1), [he, Mt] = T.useState(
    () => de.draft
  ), [ot, vn] = T.useState(
    () => {
      var b;
      const s = ((b = de.draft) == null ? void 0 : b.matrix.receiverChannels) ?? [], d = /* @__PURE__ */ new Map();
      for (const N of n.channels) {
        const E = N.pnn.trim().normalize("NFC");
        d.set(E, (d.get(E) ?? 0) + 1);
      }
      return new Set(s.filter((N) => d.get(N) === 1));
    }
  ), [gi, xn] = T.useState(
    () => de.error
  ), [qe, dn] = T.useState(!1), [kt, vi] = T.useState(!1), [Et, xi] = T.useState(
    () => {
      var s;
      return ((s = u[0]) == null ? void 0 : s.id) ?? "";
    }
  ), [bs, Tt] = T.useState(!1), [At, Ke] = T.useState(null), [_a, tn] = T.useState(!1), [Da, un] = T.useState(null), Ze = T.useRef(!1), bi = T.useRef(null), yi = T.useRef(null), En = T.useRef(null), [Ft, Ka] = T.useState(null), [ys, ji] = T.useState(null), [js, wi] = T.useState("fit");
  T.useEffect(() => {
    if (!Ft || typeof ResizeObserver > "u") {
      ji(null);
      return;
    }
    const s = () => {
      const { width: b, height: N } = Ft.getBoundingClientRect();
      ji((E) => {
        if (b <= 0 || N <= 0) return null;
        const R = { width: Math.round(b), height: Math.round(N) };
        return E && E.width === R.width && E.height === R.height ? E : R;
      });
    };
    s();
    const d = new ResizeObserver(s);
    return d.observe(Ft), () => d.disconnect();
  }, [Ft]);
  const se = _a || C !== null, bn = Math.max(0, Math.floor(k)), za = Math.max(
    0,
    Math.floor(j ?? n.fcs.nEvents)
  ), yn = u.find(
    ({ id: s }) => s === Et
  ) ?? u[0] ?? null;
  T.useEffect(() => {
    var s;
    Et && u.some(({ id: d }) => d === Et) || (xi(((s = u[0]) == null ? void 0 : s.id) ?? ""), Tt(!1));
  }, [u, Et]);
  const Ne = C ?? (At ? {
    phase: "applying",
    profileName: Da ?? (he == null ? void 0 : he.fileName) ?? "Compensation",
    fraction: At.fraction,
    processedEvents: At.processedEvents,
    totalEvents: At.totalEvents
  } : null);
  T.useEffect(() => {
    H || (Bn.current++, Ye.current++, Mn({ state: "idle" }), Un(null), zn(null), V == null || V());
  }, [V, H]);
  const ws = T.useMemo(
    () => n.channels.map(({ pnn: s, columnIndex: d }) => ({ pnn: s, columnIndex: d })),
    [n]
  ), Re = T.useMemo(() => {
    if (!B) return null;
    const s = B.channels.map((E) => {
      const R = n.index(E);
      return R === void 0 ? null : n.channels[R].pnn;
    });
    if (s.some((E) => E === null))
      return {
        validation: null,
        error: "The embedded matrix could not be mapped back to exact FCS channel identities.",
        keyword: void 0,
        roundedCoefficients: 0
      };
    const { validation: d, roundedCoefficients: b } = Er({
      sourceChannels: s,
      receiverChannels: s,
      matrix: B.matrix
    }), N = ["$SPILLOVER", "$SPILL", "SPILL"].find((E) => typeof n.fcs.keywords[E] == "string");
    return {
      validation: d,
      error: d.ok ? null : `The embedded compensation matrix cannot be applied or edited. ${d.errors.map(({ message: E }) => E).join(" ")}`,
      keyword: N,
      roundedCoefficients: b
    };
  }, [n, B]), ce = Dn === "all" ? null : g.find(({ id: s }) => s === Dn) ?? null, Ce = ce ? x[ce.id] ?? null : null, Se = Ce ? (ce == null ? void 0 : ce.eventCount) ?? 0 : n.fcs.nEvents, It = ls === "all" ? "all" : _o.includes(Number(ls)) ? Number(ls) : Oo, at = T.useMemo(
    () => Cn(
      n.fcs.nEvents,
      It === "all" ? Math.max(1, n.fcs.nEvents) : It,
      Ce
    ),
    [It, Se, Ce, n]
  ), rt = T.useMemo(
    () => Cn(n.fcs.nEvents, 2048, Ce),
    [Ce, n]
  ), Ns = T.useMemo(
    () => Cn(
      n.fcs.nEvents,
      Pc,
      Ce
    ),
    [Ce, n]
  );
  T.useEffect(() => {
    Dn !== "all" && !g.some(({ id: s }) => s === Dn) && us("all");
  }, [Dn, g, us]), T.useEffect(() => {
    Ye.current++, $ == null || $(), gn({}), kn({}), zn(null), Un(null), De(null);
  }, [Dn, Ce, $]);
  const Me = T.useMemo(() => he ? Tr({
    kind: "cytof-spillover",
    matrix: he.matrix,
    sampleChannels: ws,
    includedChannels: Array.from(ot)
  }) : null, [he, ot, ws, z]), y = T.useMemo(() => {
    var d;
    if (B) {
      const b = n.spilloverOrigin, N = b.kind === "external" ? b : null;
      return {
        sourceAxisKeys: B.channels,
        receiverAxisKeys: B.channels,
        sourceChannels: B.channels.map((E) => os(n, E)),
        receiverChannels: B.channels.map((E) => os(n, E)),
        matrix: B.matrix,
        kind: "flow",
        title: X ? "SCE spillover matrix" : N ? `Compensation matrix from ${N.label}` : "Embedded compensation matrix",
        subtitle: "Source rows ↓ · Receiver columns → · values are spillover percentages",
        coefficientNote: N ? "This FCS carries no spillover matrix of its own; these coefficients came from the imported FlowJo workspace and are applied unchanged." + (N.droppedChannels.length ? ` ${N.droppedChannels.length} of its parameter(s) are not in this file (${N.droppedChannels.join(", ")}) and were left out, which changes the result for the channels they spill into.` : "") : "Applying the embedded matrix leaves its coefficients unchanged." + (b.kind === "fcs" && ((d = b.droppedChannels) != null && d.length) ? ` ${b.droppedChannels.length} of its parameter(s) are not among this file's channels (${b.droppedChannels.join(", ")}) and were left out, which changes the result for the channels they spill into.` : "")
      };
    }
    if (!F || !U) return null;
    const s = F.scientific.kind === "cytof-spillover" ? Vr(F.scientific.matrix) : F.scientific.matrix;
    return s.matrix.length !== s.sourceChannels.length || s.matrix.some((b) => !b || b.length !== s.receiverChannels.length) ? null : {
      sourceAxisKeys: s.sourceChannels,
      receiverAxisKeys: s.receiverChannels,
      sourceChannels: s.sourceChannels.map((b) => Xt(n, b)),
      receiverChannels: s.receiverChannels.map((b) => Xt(n, b)),
      matrix: s.matrix,
      kind: F.scientific.kind === "cytof-spillover" ? "cytof" : "flow",
      title: F.scientific.kind === "cytof-spillover" ? "Uploaded spill matrix" : "Applied compensation matrix",
      subtitle: F.scientific.kind === "cytof-spillover" ? r("{sources} source rows ↓ · {receivers} receiver columns → · isotope-mass order", {
        sources: s.sourceChannels.length,
        receivers: s.receiverChannels.length
      }) : "Source rows ↓ · Receiver columns → · exact installed coefficients",
      coefficientNote: F.scientific.kind === "cytof-spillover" ? "This is the exact uploaded matrix. The NNLS solve uses its selected, matched channels; original measurements remain stored separately." : "This is the exact installed matrix. Original measurements remain stored separately."
    };
  }, [X, U, F, n, B, r, z]), Pe = ma ?? (y && y.sourceAxisKeys.length <= Ac ? "matrix" : "compact"), je = (y == null ? void 0 : y.sourceChannels) ?? [], ke = (y == null ? void 0 : y.receiverChannels) ?? [];
  T.useEffect(() => {
    ms((s) => Math.max(1, Math.min(Do, Math.round(s) || 1)));
  }, [ms]);
  const $t = ie ?? te, Cs = T.useMemo(() => {
    if (!y || !te) return !1;
    const [s, d] = te.split(_e);
    return s !== d && y.sourceAxisKeys.includes(s) && y.receiverAxisKeys.includes(d);
  }, [y, te]), K = T.useMemo(() => {
    if (!y || !$t) return null;
    const [s, d] = $t.split(_e), b = y.sourceAxisKeys.indexOf(s), N = y.receiverAxisKeys.indexOf(d);
    return b < 0 || N < 0 || y.sourceAxisKeys[b] === y.receiverAxisKeys[N] ? null : {
      pairKey: $t,
      sourceIndex: b,
      receiverIndex: N,
      source: je[b],
      receiver: ke[N],
      value: y.matrix[b][N],
      interaction: y.kind === "cytof" ? et(
        y.sourceAxisKeys[b],
        y.receiverAxisKeys[N]
      ) : null
    };
  }, [$t, y, ke, je]);
  T.useEffect(() => {
    if (!K) {
      gs("");
      return;
    }
    const s = me[K.pairKey];
    gs(ge((s ?? K.value) * 100, 6));
  }, [K == null ? void 0 : K.pairKey, K == null ? void 0 : K.value, me]);
  const Ue = T.useMemo(() => K ? Os(
    n,
    K.source.key,
    K.receiver.key,
    {
      eventMask: Ce,
      fixedEventIndices: at,
      eligibleEventCount: Se
    }
  ) : null, [o, J.state, at, Se, Ce, n, K]), Ge = T.useMemo(() => {
    if (!y || y.kind === "cytof" || J.state !== "ready")
      return { candidateCount: 0, screenedCount: 0, evaluableCount: 0, items: [] };
    const s = [];
    for (let E = 0; E < y.matrix.length; E++)
      for (let R = 0; R < y.matrix[E].length; R++) {
        const D = y.sourceAxisKeys[E], Z = y.receiverAxisKeys[R];
        if (D === Z) continue;
        const Q = y.matrix[E][R];
        if (!Number.isFinite(Q)) continue;
        const ee = null;
        Q === 0 && ln === "biological" || s.push({
          sourceIndex: E,
          receiverIndex: R,
          pairKey: `${D}${_e}${Z}`,
          source: je[E],
          receiver: ke[R],
          coefficient: Q,
          interaction: ee,
          physicalPrior: 0
        });
      }
    s.sort((E, R) => R.physicalPrior - E.physicalPrior || Math.abs(R.coefficient) - Math.abs(E.coefficient));
    const d = s.slice(0, 240), b = d.flatMap((E) => {
      const R = Os(
        n,
        E.source.key,
        E.receiver.key,
        {
          eventMask: Ce,
          fixedEventIndices: rt,
          eligibleEventCount: Se
        }
      );
      return R.ready ? [{ ...E, evidence: R.preview.evidence }] : [];
    }), N = Jr(
      b.map(({ coefficient: E, physicalPrior: R, evidence: D }) => ({ coefficient: E, physicalPrior: R, evidence: D })),
      y.kind,
      ln
    ).map(({ index: E, relativePriority: R }) => ({ ...b[E], relativePriority: R }));
    return {
      candidateCount: s.length,
      screenedCount: d.length,
      evaluableCount: b.length,
      items: N.slice(0, 8)
    };
  }, [Ta, ln, J.state, y, ke, rt, Se, Ce, n, je]), Ee = T.useMemo(() => new Set(
    F ? F.scientific.kind === "flow-spillover" ? F.scientific.matrix.receiverChannels : F.scientific.includedChannels : []
  ), [F]), pe = T.useMemo(() => y ? Ll(
    n,
    Array.from(/* @__PURE__ */ new Set([
      ...y.sourceAxisKeys,
      ...y.receiverAxisKeys
    ])),
    {
      eventMask: Ce,
      fixedEventIndices: Ns,
      eligibleEventCount: Se
    }
  ) : null, [
    o,
    Ns,
    J.state,
    y,
    Se,
    Ce,
    n
  ]);
  T.useEffect(() => {
    if (!y || Ee.size === 0) return;
    const s = Ee.has(Xe) ? Xe : y.sourceAxisKeys.find((b) => Ee.has(b)) ?? "", d = Ee.has(We) && We !== s ? We : y.receiverAxisKeys.find((b) => b !== s && Ee.has(b)) ?? "";
    s !== Xe && ci(s), d !== We && ps(d);
  }, [Ee, We, Xe, y]);
  const Vn = T.useMemo(() => new Set(Nt), [Nt]), Ss = T.useMemo(() => {
    var b;
    if (!y) return [];
    const s = [], d = Ee.size > 0;
    for (let N = 0; N < y.sourceAxisKeys.length; N++) {
      const E = y.sourceAxisKeys[N];
      if (!(d && !Ee.has(E)))
        for (let R = 0; R < y.receiverAxisKeys.length; R++) {
          const D = y.receiverAxisKeys[R];
          if (E === D || d && !Ee.has(D)) continue;
          const Z = (b = y.matrix[N]) == null ? void 0 : b[R];
          if (!Number.isFinite(Z)) continue;
          const Q = je[N], ee = ke[R];
          if (!Q || !ee || pe != null && pe.ready && (!pe.dataset.channels.has(Q.key) || !pe.dataset.channels.has(ee.key))) continue;
          const re = y.kind === "cytof" ? et(E, D) : null, fe = re !== null && re !== "self" && re !== "other";
          s.push({
            sourceIndex: N,
            receiverIndex: R,
            pairKey: `${E}${_e}${D}`,
            source: Q,
            receiver: ee,
            coefficient: Z,
            interaction: re,
            physicalPrior: fe ? 1 : 0
          });
        }
    }
    return s;
  }, [pe, Ee, y, ke, je]), He = T.useMemo(() => {
    const s = tt.trim().toLocaleLowerCase();
    return Ss.filter((d) => {
      const b = Math.abs(d.coefficient) > 1e-12, N = d.physicalPrior > 0;
      return nn === "all" || nn === "relevant" && (b || N) || nn === "nonzero" && b || nn === "physical" && N || nn === "flagged" && Vn.has(d.pairKey) ? s ? `${d.source.combined} ${d.receiver.combined}`.toLocaleLowerCase().includes(s) : !0 : !1;
    });
  }, [Vn, Ss, nn, tt]);
  T.useEffect(() => {
    var d;
    if (!ds || ye !== "global") return;
    const s = [...((d = En.current) == null ? void 0 : d.querySelectorAll(".gl-comp-global-tile")) ?? []].find((b) => b.dataset.pairKey === ds);
    s && (s.scrollIntoView({ block: "center", inline: "center" }), li(null));
  }, [st, Pe, ds, He, ye]);
  const Ms = T.useMemo(() => {
    if (Pe === "compact" || Pe === "matrix") return [];
    const s = /* @__PURE__ */ new Map();
    for (const d of He) {
      const b = Pe === "source" ? d.source : d.receiver, N = s.get(b.key);
      N ? N.pairs.push(d) : s.set(b.key, { channel: b, pairs: [d] });
    }
    return [...s.values()];
  }, [Pe, He]), Ua = T.useMemo(() => {
    const s = /* @__PURE__ */ new Map();
    if (Pe !== "matrix") return s;
    for (const d of He) s.set(`${d.sourceIndex}:${d.receiverIndex}`, d);
    return s;
  }, [Pe, He]), Ni = T.useMemo(
    () => Pe === "compact" ? He : Pe === "matrix" ? [...He].sort((s, d) => s.sourceIndex - d.sourceIndex || s.receiverIndex - d.receiverIndex) : Ms.flatMap((s) => s.pairs),
    [Ms, Pe, He]
  ), Ci = `${r(Fc[nn])}${tt.trim() ? r(" · search “{query}”", { query: tt.trim() }) : ""}`, lt = Math.max(120, Math.min(220, Math.round(fa) || 120)), Si = T.useRef(null), [Mi, ki] = T.useState(0);
  T.useEffect(() => {
    const s = Si.current;
    if (!s || Pe !== "matrix" || typeof ResizeObserver > "u") return;
    const d = new ResizeObserver(() => ki(s.clientWidth));
    return d.observe(s), ki(s.clientWidth), () => d.disconnect();
  }, [Pe, ye, pe == null ? void 0 : pe.ready]);
  const Ei = (y == null ? void 0 : y.receiverChannels.length) ?? 0, ks = Ei > 0 && Mi > 0 ? Math.max(120, Math.min(lt, Math.floor((Mi - 92 - 12) / Ei))) : lt, jn = Math.max(1, Math.min(10, Math.round(va) || 6)), Rt = Math.max(0.1, Math.min(1, Number(ba) || 0.85)), Lt = Math.max(0.3, Math.min(3, Number(ja) || 1)), be = T.useMemo(() => !F || !y || J.state !== "ready" ? [] : Nt.flatMap((s) => {
    const [d, b] = s.split(_e), N = y.sourceAxisKeys.indexOf(d), E = y.receiverAxisKeys.indexOf(b);
    if (N < 0 || E < 0 || d === b || !Ee.has(d) || !Ee.has(b)) return [];
    const R = Os(
      n,
      je[N].key,
      ke[E].key,
      {
        eventMask: Ce,
        fixedEventIndices: rt,
        eligibleEventCount: Se
      }
    );
    if (!R.ready) return [];
    const D = Ge.items.find((Z) => Z.pairKey === s);
    return [{
      sourceIndex: N,
      receiverIndex: E,
      pairKey: s,
      source: je[N],
      receiver: ke[E],
      coefficient: y.matrix[N][E],
      interaction: y.kind === "cytof" ? et(d, b) : null,
      physicalPrior: y.kind === "cytof" && et(d, b) !== "other" ? 1 : 0,
      evidence: R.preview.evidence,
      relativePriority: (D == null ? void 0 : D.relativePriority) ?? 0
    }];
  }), [Nt, Ee, J.state, y, F, ke, Ge.items, rt, Se, Ce, n, je]), sn = be, Ti = T.useMemo(() => {
    if (!F) return 0.01;
    const s = [];
    for (let d = 0; d < F.scientific.matrix.matrix.length; d++) {
      const b = F.scientific.matrix.sourceChannels[d];
      for (let N = 0; N < F.scientific.matrix.matrix[d].length; N++) {
        if (b === F.scientific.matrix.receiverChannels[N]) continue;
        const E = Math.abs(F.scientific.matrix.matrix[d][N]);
        Number.isFinite(E) && E > 1e-12 && s.push(E);
      }
    }
    return s.length > 0 ? Qs(s) : 0.01;
  }, [F]), Es = (s, d) => {
    const b = ka[s];
    if (b) return b;
    const N = Uo(d, Ti, (y == null ? void 0 : y.kind) ?? "flow");
    return {
      lowerPercent: ge(N.lower * 100, 5),
      upperPercent: ge(N.upper * 100, 5)
    };
  }, ct = (s, d) => {
    const b = Es(s, d), N = Number(b.lowerPercent) / 100, E = Number(b.upperPercent) / 100;
    return !Number.isFinite(N) || !Number.isFinite(E) ? { lower: N, upper: E, error: "Enter finite lower and upper sweep bounds." } : (y == null ? void 0 : y.kind) === "cytof" && N < 0 ? { lower: N, upper: E, error: "CyTOF NNLS sweep bounds cannot be negative." } : E > N ? { lower: N, upper: E, error: null } : { lower: N, upper: E, error: "The upper sweep bound must be greater than the lower bound." };
  }, Pt = (s, d, b, N) => {
    Ea((E) => ({
      ...E,
      [s]: {
        ...E[s] ?? (() => {
          const R = Uo(d, Ti, (y == null ? void 0 : y.kind) ?? "flow");
          return {
            lowerPercent: ge(R.lower * 100, 5),
            upperPercent: ge(R.upper * 100, 5)
          };
        })(),
        [b]: N
      }
    })), gn((E) => {
      if (!(s in E)) return E;
      const R = { ...E };
      return delete R[s], R;
    }), kn((E) => {
      if (!(s in E)) return E;
      const R = { ...E };
      return delete R[s], R;
    });
  }, dt = (s, d) => {
    Sa((b) => d ? b.includes(s) ? b : [...b, s] : b.filter((N) => N !== s)), d ? (ae(s), it(s)) : (gn((b) => {
      if (!(s in b)) return b;
      const N = { ...b };
      return delete N[s], N;
    }), kn((b) => {
      if (!(s in b)) return b;
      const N = { ...b };
      return delete N[s], N;
    }));
  }, Ba = () => {
    if (!y || !Xe || !We || Xe === We) return;
    if (!Ee.has(Xe) || !Ee.has(We)) {
      De("Both channels must be included in the installed compensation solve.");
      return;
    }
    const s = `${Xe}${_e}${We}`;
    dt(s, !0), De(null);
  }, Ts = sn.reduce((s, d) => s + (ct(d.pairKey, d.coefficient).error ? 1 : 0), 0), hn = T.useMemo(() => {
    if (!F) return null;
    const s = F.scientific.matrix.matrix.map((d) => Array.from(d));
    for (const [d, b] of Object.entries(me)) {
      const [N, E] = d.split(_e), R = F.scientific.matrix.sourceChannels.indexOf(N), D = F.scientific.matrix.receiverChannels.indexOf(E);
      R >= 0 && D >= 0 && (s[R][D] = b);
    }
    return Object.freeze(s.map((d) => Object.freeze(d)));
  }, [F, di]), Va = T.useMemo(
    () => Cn(n.fcs.nEvents, Lc, Ce),
    [Ce, n]
  ), As = T.useMemo(() => {
    if (!F || F.scientific.kind !== "cytof-spillover" || !hn) return null;
    const { sourceChannels: s, receiverChannels: d } = F.scientific.matrix, b = F.scientific.includedChannels, N = b.map((E, R) => {
      const D = s.indexOf(E);
      return Object.freeze(b.map((Z, Q) => {
        if (R === Q) return 1;
        const ee = d.indexOf(Z);
        return D < 0 || ee < 0 ? 0 : hn[D][ee];
      }));
    });
    return { sourceChannels: b, receiverChannels: b, matrix: Object.freeze(N) };
  }, [F, hn]), Tn = kl({
    enabled: H && ye === "screen",
    sample: n,
    eventIndices: Va,
    matrix: As,
    revision: Aa
  }), Ai = T.useMemo(
    () => {
      var s;
      return ((s = Tn.result) == null ? void 0 : s.pairs.filter(({ verdict: d }) => d === "above-data" || d === "below-floor").length) ?? 0;
    },
    [Tn.result]
  );
  T.useEffect(() => {
    const s = Object.keys(me).length;
    if (!H || s === 0 || !F || F.scientific.kind !== "flow-spillover" || J.state !== "ready" || !hn || !K || !O) {
      Bn.current++, Mn({ state: "idle" });
      return;
    }
    const d = at;
    if (d.length === 0) {
      Mn({
        state: "error",
        pairKey: K.pairKey,
        message: r("The selected review population contains no events.")
      });
      return;
    }
    const b = ++Bn.current, N = K.pairKey;
    Mn((R) => ({
      state: "updating",
      pairKey: N,
      ...(R.state === "ready" || R.state === "updating") && R.pairKey === N && R.preview ? { preview: R.preview } : {}
    }));
    const E = window.setTimeout(() => {
      O(
        F,
        d,
        hn
      ).then((R) => {
        if (Bn.current !== b) return;
        const D = R.sourceChannels.indexOf(K.source.pnn), Z = R.sourceChannels.indexOf(K.receiver.pnn);
        if (D < 0 || Z < 0)
          throw new Error(r("The preview result did not contain the selected flow channels."));
        const Q = _s(
          n,
          K.source.pnn,
          K.receiver.pnn,
          d,
          R.candidateColumns[D],
          R.candidateColumns[Z],
          { totalEvents: Se }
        );
        if (!Q.ready) throw new Error(Q.reason);
        Mn({
          state: "ready",
          pairKey: N,
          preview: Q.preview
        });
      }).catch((R) => {
        if (Bn.current !== b) return;
        const D = R instanceof Error ? R.message : String(R);
        /cancel|supersed|stale/i.test(D) || Mn({ state: "error", pairKey: N, message: D });
      });
    }, 90);
    return () => window.clearTimeout(E);
  }, [
    J.state,
    O,
    F,
    at,
    Se,
    n,
    n.dataRevision,
    n.displayTransformContextKey,
    n.layerRevision,
    K,
    di,
    r,
    H,
    hn
  ]);
  const Ot = T.useMemo(() => {
    if (!y) return null;
    const s = (d) => {
      if (!B) return d;
      const b = n.index(d);
      return b === void 0 ? d : n.channels[b].pnn;
    };
    return {
      sourceChannels: y.sourceAxisKeys.map(s),
      receiverChannels: y.receiverAxisKeys.map(s)
    };
  }, [y, B, n]), Wa = T.useMemo(() => !y || !Ot || Object.keys(me).length === 0 ? null : {
    ...Ot,
    matrix: y.matrix.map(
      (s, d) => s.map((b, N) => {
        const E = `${y.sourceAxisKeys[d]}${_e}${y.receiverAxisKeys[N]}`;
        return me[E] ?? b;
      })
    )
  }, [y, Ot, me]), Fi = T.useMemo(() => {
    if (!y) return [];
    const s = [];
    for (let d = 0; d < y.matrix.length; d++)
      for (let b = 0; b < y.matrix[d].length; b++) {
        const N = y.matrix[d][b];
        y.sourceAxisKeys[d] === y.receiverAxisKeys[b] || !Number.isFinite(N) || N <= 1 || s.push(`${je[d].combined} → ${ke[b].combined}`);
      }
    return s;
  }, [y, ke, je]), Fs = T.useMemo(() => {
    if (!y) return [];
    const s = [];
    for (let d = 0; d < y.matrix.length; d++)
      for (let b = 0; b < y.matrix[d].length; b++) {
        const N = y.matrix[d][b], E = y.sourceAxisKeys[d] === y.receiverAxisKeys[b], R = `${je[d].combined} → ${ke[b].combined}`;
        Number.isFinite(N) ? E && Math.abs(N - 1) > 1e-8 ? s.push(`${je[d].combined}: diagonal is ${Ae(N)}, not 100%`) : !E && N < 0 ? s.push(`${R}: negative coefficient (${Ae(N)})`) : !E && N > 1 && s.push(`${R}: coefficient above 100%`) : s.push(`${R}: non-finite coefficient (${String(N)})`);
      }
    return s;
  }, [y, ke, je]), Ii = T.useMemo(
    () => (y == null ? void 0 : y.matrix.some((s) => s.some((d) => !Number.isFinite(d)))) ?? !1,
    [y]
  ), Qe = T.useMemo(
    () => U && J.state === "ready" ? Hc(n, U.includedPnns) : null,
    [J.state, U, n]
  ), _t = T.useMemo(() => {
    const s = [...Fs];
    return J.state === "stale" && s.push(...J.reasons.map((d) => `Profile unavailable: ${Uc(d)}`)), s;
  }, [J, Fs]), $i = U ? (F == null ? void 0 : F.name) ?? "Installed compensation profile" : B ? X ? "SCE spillover matrix" : "Embedded FCS matrix" : "No compatible matrix", qa = U ? zc(U.kind, U.method) : B ? "Flow linear inverse" : "Not configured", Dt = r(qa), Is = (U == null ? void 0 : U.includedPnns.length) ?? (B == null ? void 0 : B.channels.length) ?? 0, Kt = (F == null ? void 0 : F.name) ?? (U == null ? void 0 : U.profileId) ?? $i, Ri = Bs(Kt), Ga = Ri !== Kt || (F == null ? void 0 : F.recordType) === "revision" ? `${Ri} · ${r("revised")}` : Kt, Ha = B !== null && !Ii || U !== null && J.state === "ready", Li = T.useMemo(() => {
    if (!y) return 0;
    let s = 0;
    for (let d = 0; d < y.matrix.length; d++)
      for (let b = 0; b < y.matrix[d].length; b++) {
        if (y.sourceAxisKeys[d] === y.receiverAxisKeys[b]) continue;
        const N = y.matrix[d][b];
        Number.isFinite(N) && (s = Math.max(s, Math.abs(N)));
      }
    return s;
  }, [y]), ut = !!((F == null ? void 0 : F.scientific.kind) === "flow-spillover" && J.state === "ready" && y && Math.max(y.sourceAxisKeys.length, y.receiverAxisKeys.length) <= Oc), Wn = T.useMemo(() => {
    const d = [...je, ...ke].map((Q) => Q.combined), b = typeof document > "u" ? null : document.createElement("canvas").getContext("2d");
    b && (b.font = `11px ${Ec}`);
    const N = (Q) => b ? b.measureText(Q).width : Q.length * 11 * 0.55, E = d.reduce((Q, ee) => Math.max(Q, N(ee)), 0), R = Math.min(320, Math.max(94, Math.ceil(E) + 12)), D = Math.min(260, Math.max(82, Math.ceil(E) + 6)), Z = Math.max(88, Math.ceil(D * Math.sin(zs) + 12));
    return { rowLabelWidth: R, columnLabelWidth: D, columnLabelHeight: Z };
  }, [ut, ke, je]), ht = ut ? Ro.inline : Ro.view, Xa = y ? (() => {
    const s = Math.max(1, y.sourceAxisKeys.length), d = Math.max(1, y.receiverAxisKeys.length), b = Math.max(s, d), { least: N, budgeted: E, most: R, budget: D } = ht;
    if (!ys) return Math.max(N, Math.min(E, Math.floor(D / b)));
    const Z = (ys.width - $o - Wn.rowLabelWidth - Wn.columnLabelWidth * Math.cos(zs)) / d, Q = (ys.height - $o - Wn.columnLabelHeight) / s;
    return Math.max(N, Math.min(R, Math.floor(Math.min(Z, Q))));
  })() : 13, on = y && js !== "fit" ? Math.max(ht.least, Math.min(ht.largest, Math.round(js))) : Xa, Ya = on >= Tc, mt = T.useMemo(() => ({
    ...Wn,
    // The last column's label leans past the matrix's right edge by its horizontal extent.
    overhang: Math.max(0, Math.ceil(Wn.columnLabelWidth * Math.cos(zs) - on / 2))
  }), [Wn, on]);
  T.useEffect(() => {
    Ct({}), Kn({}), Mn({ state: "idle" }), Bn.current++;
  }, [F == null ? void 0 : F.profileId]), T.useEffect(() => {
    (y == null ? void 0 : y.kind) === "flow" && nn === "physical" && wt("relevant");
  }, [nn, y == null ? void 0 : y.kind, wt]);
  const Za = (s) => {
    Fe((d) => ({ ...d, [s]: !d[s] }));
  }, Pi = (s) => {
    var N;
    const d = ((N = En.current) == null ? void 0 : N.getBoundingClientRect().width) ?? 1100, b = Math.max(360, Math.min(900, d - 440 - 8));
    return Math.max(360, Math.min(b, Math.round(s)));
  }, Qa = (s) => {
    var E;
    if (s.button !== 0) return;
    s.preventDefault();
    const d = s.currentTarget;
    (E = d.setPointerCapture) == null || E.call(d, s.pointerId);
    const b = (R) => {
      var Z;
      const D = (Z = En.current) == null ? void 0 : Z.getBoundingClientRect();
      D && Sn(Pi(D.right - R.clientX));
    }, N = () => {
      var R;
      window.removeEventListener("pointermove", b), window.removeEventListener("pointerup", N), window.removeEventListener("pointercancel", N), (R = d.releasePointerCapture) == null || R.call(d, s.pointerId);
    };
    window.addEventListener("pointermove", b), window.addEventListener("pointerup", N), window.addEventListener("pointercancel", N);
  }, Ja = (s) => {
    let d = null;
    s.key === "ArrowLeft" ? d = xe + 40 : s.key === "ArrowRight" ? d = xe - 40 : s.key === "Home" && (d = Ko), d !== null && (s.preventDefault(), Sn(Pi(d)));
  }, er = async (s) => {
    var b;
    const d = (b = s.currentTarget.files) == null ? void 0 : b[0];
    s.currentTarget.value = "", d && await Oi(d);
  }, $s = () => void ei(bi.current, { "text/csv": [".csv", ".tsv", ".txt"] }, "CyTOF spillover matrix").then((s) => {
    s != null && s[0] && Oi(s[0]);
  }), Oi = async (s) => {
    xn(null), ue(null), $e(!1), Ke(null), dn(!1);
    try {
      const d = _r(await s.text()), b = Vs(
        d.input,
        "cytof-spillover"
      );
      if (!b.ok)
        throw new Error(b.errors.map(({ message: R }) => R).join(" "));
      const N = /* @__PURE__ */ new Map();
      for (const { pnn: R } of ws) {
        const D = R.trim().normalize("NFC");
        N.set(D, (N.get(D) ?? 0) + 1);
      }
      const E = b.value.receiverChannels.filter(
        (R) => N.get(R) === 1
      );
      Mt({
        fileName: s.name,
        source: "file",
        parsed: d,
        matrix: b.value,
        validationWarnings: b.warnings
      }), vn(new Set(E));
    } catch (d) {
      Mt(null), vn(/* @__PURE__ */ new Set()), xn(d instanceof Error ? d.message : String(d));
    }
  }, nr = (s, d) => {
    vn((b) => {
      const N = new Set(b);
      return d ? N.add(s) : N.delete(s), N;
    });
  }, _i = async () => {
    var b, N;
    if (!he)
      throw new Error(r("Choose a CyTOF spillover matrix first."));
    const s = ((N = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : N.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, d = he.fileName.replace(/\.(?:csv|tsv|txt)$/i, "") || "CyTOF compensation";
    return Ls(
      {
        kind: "cytof-spillover",
        method: "nnls",
        solverVersion: Dr,
        solverSettings: Kr,
        matrix: he.matrix,
        includedChannels: Array.from(ot)
      },
      {
        profileId: `cytof-${s}`,
        name: d,
        createdAt: /* @__PURE__ */ new Date(),
        origin: {
          type: "uploaded",
          fileName: he.fileName,
          format: he.parsed.format.delimiter,
          sourceColumnHeader: he.parsed.format.sourceColumnHeader
        },
        provenance: {
          sourceDescription: he.source === "host" ? "CyTOF spillover matrix from metadata(sce)$spillover_matrix" : "User-uploaded CyTOF spillover matrix",
          estimationMethod: "Imported; coefficients preserved exactly"
        }
      }
    );
  }, tr = async () => {
    if (!(Ze.current || se || !he || !(Me != null && Me.canApply) || !a)) {
      if (w && !qe) {
        xn(
          r("Confirm that existing gate memberships will be recomputed in compensated coordinates before applying.")
        );
        return;
      }
      xn(null), ue(null), Ke(null), Ze.current = !0, tn(!0), un(he.fileName);
      try {
        const s = await _i();
        await a(s, Ke), ue(r("Applied {name} to {channels} channels across {files} checked FCS files. Original measurements remain available.", {
          name: s.name,
          channels: ot.size,
          files: bn
        })), Mt(null), vn(/* @__PURE__ */ new Set()), dn(!1), Ke(null);
      } catch (s) {
        const d = s instanceof Error ? s.message : String(s);
        /cancel/i.test(d) ? ue(r("CyTOF compensation was cancelled; the previous assay was left unchanged.")) : xn(d);
      } finally {
        Ze.current = !1, tn(!1), un(null);
      }
    }
  }, sr = async () => {
    if (!(Ze.current || se || !he || !(Me != null && Me.canApply) || !yn || !p || !bs)) {
      if (w && !qe) {
        xn(
          r("Confirm that existing gate memberships will be recomputed in compensated coordinates before adopting the assay.")
        );
        return;
      }
      xn(null), ue(null), Ke(null), Ze.current = !0, tn(!0), un(yn.label);
      try {
        const s = await _i();
        await p(
          s,
          yn,
          Ke
        ), ue(r("Using existing SCE assay {assay} with {matrix}. No assay values were recomputed.", {
          assay: yn.label,
          matrix: s.name
        })), Mt(null), vn(/* @__PURE__ */ new Set()), dn(!1), Tt(!1), Ke(null);
      } catch (s) {
        xn(s instanceof Error ? s.message : String(s));
      } finally {
        Ze.current = !1, tn(!1), un(null);
      }
    }
  }, ir = async () => {
    var N, E;
    if (Ze.current || se || !a) return;
    if (w && !qe) {
      $e(!0), ue(
        r("Confirm that existing gate memberships will be recomputed in compensated coordinates before starting a matrix.")
      );
      return;
    }
    const s = n.channels.map((R, D) => ({ pnn: R.pnn, index: D })).filter(({ index: R }) => n.isFluorChannel(R) && !n.isImagingFeatureChannel(R)).map(({ pnn: R }) => R);
    if (s.length < 2) {
      $e(!0), ue(r("An empty matrix needs at least two fluorescence channels."));
      return;
    }
    const d = Vs({
      sourceChannels: s,
      receiverChannels: s,
      matrix: s.map((R, D) => s.map((Z, Q) => D === Q ? 1 : 0))
    }, "flow-spillover");
    if (!d.ok) {
      $e(!0), ue(d.errors.map(({ message: R }) => R).join(" "));
      return;
    }
    const b = `${t.replace(/\.fcs$/i, "") || "Flow"} manual matrix`;
    ue(null), $e(!1), Ke(null), Ze.current = !0, tn(!0), un(b);
    try {
      const R = ((E = (N = globalThis.crypto) == null ? void 0 : N.randomUUID) == null ? void 0 : E.call(N)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, D = await Ls(
        {
          kind: "flow-spillover",
          method: "matrix-inverse",
          solverVersion: Yi,
          solverSettings: Xi,
          matrix: d.value
        },
        {
          profileId: `flow-manual-${R}`,
          name: b,
          createdAt: /* @__PURE__ */ new Date(),
          origin: { type: "manual", startedAs: "identity" },
          provenance: {
            sourceDescription: "Identity matrix over the file's fluorescence channels, to be set by hand in GateLab",
            estimationMethod: "Manual"
          }
        }
      );
      await a(D, Ke), dn(!1), ue(r("Manual matrix editing is ready: every spillover starts at zero. Select a pair and set its coefficient."));
    } catch (R) {
      $e(!0), ue(R instanceof Error ? R.message : String(R));
    } finally {
      Ze.current = !1, tn(!1);
    }
  }, or = async () => {
    if (!(!m || se || kt)) {
      if (w && !qe) {
        $e(!0), ue(
          r("Confirm that existing gate memberships will be recomputed in original coordinates before removing the matrix.")
        );
        return;
      }
      vi(!0);
      try {
        await m(), $e(!1), ue(r("No file is compensated: the original assay is active and every file reads its stored values. The matrix stays in the Matrices list."));
      } catch (s) {
        $e(!0), ue(s instanceof Error ? s.message : String(s));
      } finally {
        vi(!1);
      }
    }
  }, ar = async () => {
    var d, b, N;
    if (Ze.current || se || !B || !((d = Re == null ? void 0 : Re.validation) != null && d.ok) || !a) return;
    if (w && !qe) {
      $e(!0), ue(
        r("Confirm that existing gate memberships will be recomputed in compensated coordinates before enabling matrix editing.")
      );
      return;
    }
    const s = (X == null ? void 0 : X.name) || `${t.replace(/\.fcs$/i, "") || "Flow"} spillover`;
    ue(null), $e(!1), Ke(null), Ze.current = !0, tn(!0), un(s);
    try {
      const E = ((N = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : N.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, R = await Ls(
        {
          kind: "flow-spillover",
          method: "matrix-inverse",
          solverVersion: Yi,
          solverSettings: Xi,
          matrix: Re.validation.value
        },
        {
          profileId: `flow-${E}`,
          name: s,
          createdAt: /* @__PURE__ */ new Date(),
          origin: {
            ...X ? {
              type: "uploaded",
              fileName: X.name,
              format: "csv",
              sourceColumnHeader: "source"
            } : {
              type: "embedded-fcs",
              fileName: t,
              ...Re.keyword ? { keyword: Re.keyword } : {}
            }
          },
          provenance: {
            sourceDescription: X ? "Flow spillover matrix from metadata(sce)$spillover_matrix" : "Spillover matrix embedded in the source FCS file",
            estimationMethod: Lr(
              X ? "Imported from SCE metadata" : "Imported from FCS",
              Re.roundedCoefficients
            )
          }
        }
      );
      await a(R, Ke), dn(!1);
      const D = r(X ? "Flow matrix editing is ready. The exact hosted matrix is retained as the baseline, and Original measurements remain available." : "Flow matrix editing is ready. The exact embedded matrix is retained as the baseline, and Original measurements remain available.");
      ue(Re.roundedCoefficients > 0 ? r("Flow matrix editing is ready. {count} coefficients within 0.001% of 0 or 100% were set to exactly 0 or 100% to store the matrix; all others are as the file carries them. Original measurements remain available.", {
        count: Re.roundedCoefficients
      }) : D);
    } catch (E) {
      $e(!0), ue(E instanceof Error ? E.message : String(E));
    } finally {
      Ze.current = !1, tn(!1), un(null), Ke(null);
    }
  }, Di = (s, d) => {
    var E, R;
    const b = je[s], N = ke[d];
    !y || !b || !N || y.sourceAxisKeys[s] === y.receiverAxisKeys[d] || (ae(`${y.sourceAxisKeys[s]}${_e}${y.receiverAxisKeys[d]}`), (R = (E = yi.current) == null ? void 0 : E.querySelector(
      `button[data-source-index="${s}"][data-receiver-index="${d}"]`
    )) == null || R.focus());
  }, rr = (s, d, b) => {
    if (!y) return;
    const N = y.sourceAxisKeys.length, E = y.receiverAxisKeys.length;
    let R = d, D = b;
    const Z = (ee, re) => {
      let fe = ee + re;
      for (; fe >= 0 && fe < E; ) {
        if (y.sourceAxisKeys[d] !== y.receiverAxisKeys[fe]) return fe;
        fe += re;
      }
      return ee;
    }, Q = (ee, re) => {
      let fe = ee + re;
      for (; fe >= 0 && fe < N; ) {
        if (y.sourceAxisKeys[fe] !== y.receiverAxisKeys[b]) return fe;
        fe += re;
      }
      return ee;
    };
    switch (s.key) {
      case "ArrowLeft":
        D = Z(b, -1);
        break;
      case "ArrowRight":
        D = Z(b, 1);
        break;
      case "ArrowUp":
        R = Q(d, -1);
        break;
      case "ArrowDown":
        R = Q(d, 1);
        break;
      case "Home": {
        D = y.sourceAxisKeys[d] === y.receiverAxisKeys[0] ? 1 : 0;
        break;
      }
      case "End": {
        const ee = E - 1;
        D = y.sourceAxisKeys[d] === y.receiverAxisKeys[ee] ? ee - 1 : ee;
        break;
      }
      default:
        return;
    }
    s.preventDefault(), Di(R, D);
  }, An = (s, d) => {
    if (!F || !Number.isFinite(d)) return;
    const [b, N] = s.split(_e), E = F.scientific.matrix.sourceChannels.indexOf(b), R = F.scientific.matrix.receiverChannels.indexOf(N);
    if (E < 0 || R < 0) return;
    if (F.scientific.kind === "cytof-spillover" && d < 0) {
      $e(!0), ue(r("CyTOF NNLS spill coefficients cannot be negative."));
      return;
    }
    const D = F.scientific.matrix.matrix[E][R];
    Ct((Z) => {
      const Q = { ...Z };
      return d === D ? delete Q[s] : Q[s] = d, Q;
    }), $e(!1), ue(r("Staged {source} → {receiver} at {value}%. Apply the revised matrix to recompute the assay.", {
      source: b,
      receiver: N,
      value: (d * 100).toFixed(2)
    }));
  }, Ki = (s, d, b, N) => {
    const E = b[0];
    if (!E) return null;
    const R = E.sourceChannels.indexOf(s.source.pnn), D = E.sourceChannels.indexOf(s.receiver.pnn);
    if (R < 0 || D < 0) return null;
    const Z = _s(
      n,
      s.source.pnn,
      s.receiver.pnn,
      N,
      E.currentColumns[R],
      E.currentColumns[D],
      { totalEvents: Se }
    );
    if (!Z.ready) return null;
    const Q = [{
      value: s.coefficient,
      isCurrent: !0,
      preview: Z.preview
    }];
    return b.forEach((ee, re) => {
      const fe = ee.sourceChannels.indexOf(s.source.pnn), mn = ee.sourceChannels.indexOf(s.receiver.pnn);
      if (fe < 0 || mn < 0) return;
      const Je = _s(
        n,
        s.source.pnn,
        s.receiver.pnn,
        N,
        ee.candidateColumns[fe],
        ee.candidateColumns[mn],
        {
          totalEvents: Se,
          xRange: Z.preview.xRange,
          yRange: Z.preview.yRange
        }
      );
      Je.ready && Q.push({
        value: d[re],
        isCurrent: !1,
        preview: Je.preview
      });
    }), Q.sort((ee, re) => ee.value - re.value || Number(re.isCurrent) - Number(ee.isCurrent)), { pairKey: s.pairKey, values: Object.freeze(Q) };
  }, lr = async (s) => {
    if (!F || !y || !_ || se || Ie || ze) return;
    const d = ct(s.pairKey, s.coefficient);
    if (d.error) {
      De(d.error);
      return;
    }
    const b = Cn(
      n.fcs.nEvents,
      Po,
      Ce
    );
    if (b.length === 0) {
      De(r("The selected review population contains no events."));
      return;
    }
    const N = ++Ye.current, E = [d.lower, d.upper];
    zn(s.pairKey), De(null);
    try {
      const R = await _(
        F,
        b,
        E.map((Z) => zo(
          F,
          y.sourceAxisKeys[s.sourceIndex],
          y.receiverAxisKeys[s.receiverIndex],
          Z
        )),
        void 0,
        1
      );
      if (Ye.current !== N) return;
      const D = Ki(s, E, R, b);
      if (!D) throw new Error(r("The fast bounds preview could not be built for this pair."));
      kn((Z) => ({ ...Z, [s.pairKey]: D }));
    } catch (R) {
      if (Ye.current !== N) return;
      const D = R instanceof Error ? R.message : String(R);
      De(/cancel/i.test(D) ? r("Fast bounds preview cancelled.") : D);
    } finally {
      Ye.current === N && zn(null);
    }
  }, cr = async () => {
    var N;
    if (!F || !_ || sn.length === 0 || se || Ie !== null || ze !== null) return;
    if (Ts > 0) {
      De(r("Fix the sweep bounds for {count} flagged pairs before running.", { count: Ts }));
      return;
    }
    const s = Cn(
      n.fcs.nEvents,
      Lo,
      Ce
    );
    if (s.length === 0) {
      De(r("The selected review population contains no events."));
      return;
    }
    const d = ++Ye.current, b = sn.flatMap((E) => {
      const R = ct(E.pairKey, E.coefficient);
      return qc(R.lower, R.upper).map((D) => ({
        pair: E,
        value: D,
        matrix: zo(
          F,
          y.sourceAxisKeys[E.sourceIndex],
          y.receiverAxisKeys[E.receiverIndex],
          D
        )
      }));
    });
    De(null), gn({}), Un({ completed: 0, total: b.length });
    try {
      const E = await _(
        F,
        s,
        b.map(({ matrix: D }) => D),
        (D, Z) => {
          Ye.current === d && Un({ completed: D, total: Z });
        },
        hs
      );
      if (Ye.current !== d) return;
      if (E.length !== b.length)
        throw new Error(r("The compensation worker returned an incomplete coefficient sweep."));
      const R = {};
      for (const D of sn) {
        const Z = b.flatMap((ee, re) => ee.pair.pairKey === D.pairKey ? [re] : []), Q = Ki(
          D,
          Z.map((ee) => b[ee].value),
          Z.map((ee) => E[ee]),
          s
        );
        Q && (R[D.pairKey] = Q);
      }
      gn(R), it(((N = sn[0]) == null ? void 0 : N.pairKey) ?? null);
    } catch (E) {
      if (Ye.current !== d) return;
      const R = E instanceof Error ? E.message : String(E);
      De(/cancel/i.test(R) ? r("Exact coefficient sweep cancelled.") : R);
    } finally {
      Ye.current === d && Un(null);
    }
  }, dr = () => {
    const d = (F == null ? void 0 : F.scientific.kind) === "flow-spillover" && !!Y ? (q == null ? void 0 : q.rows.find(({ active: N, profile: E }) => N && E !== null)) ?? null : null, b = d && q ? q.planSwitch(d) : null;
    return /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-revision-agreement", children: [
      b && /* @__PURE__ */ e.jsxs("p", { children: [
        r("Every file in the workspace ({count}) is compensated with the revised matrix.", { count: b.fileCount }),
        " ",
        b.gateCount > 0 ? r("Membership is recomputed for {gates} gates and {populations} populations drawn on channels this matrix compensates.", {
          gates: b.gateCount,
          populations: b.populationCount
        }) : r("No gate is drawn on a channel this matrix compensates.")
      ] }),
      /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement is-compact", children: [
        /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "checkbox",
            checked: vs,
            disabled: se,
            onChange: (N) => xs(N.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ e.jsx("span", { children: r("I agree that gate membership may change.") })
      ] })
    ] });
  }, ur = () => {
    Ye.current++, $ == null || $(), Un(null), zn(null), De(r("Exact coefficient sweep cancelled."));
  }, hr = async () => {
    var b, N;
    if (!F || !hn || !a || Object.keys(me).length === 0 || !vs) return;
    const s = F.scientific.kind === "flow-spillover" && Y ? Y : a, d = `${Bs(F.name)} · edited`;
    ue(null), $e(!1), tn(!0), un(d), Ke(null);
    try {
      const R = {
        profileId: `comp-edit-${((N = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : N.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
        name: d,
        createdAt: /* @__PURE__ */ new Date(),
        note: `Edited ${Object.keys(me).length} compensation coefficient${Object.keys(me).length === 1 ? "" : "s"} in GateLab.`
      }, D = (P == null ? void 0 : P.recordType) === "baseline" && Gc(hn, P.scientific.matrix.matrix) ? await Pr(F, P, R) : await Or(
        F,
        Vc(F, hn),
        R
      );
      await s(D, Ke), xs(!1), Ct({}), Kn({}), gn({}), kn({}), zn(null), De(null), fs((Z) => Z + 1), be.length > 0 && (_n("attention"), ae(be[0].pairKey), it(be[0].pairKey)), ue(r("Applied revised matrix for {name}. Original measurements and the complete compensation revision history remain available.{flagged}", {
        name: Bs(D.name),
        flagged: be.length > 0 ? r(
          be.length === 1 ? " Retained {count} flagged pair for post-correction review." : " Retained {count} flagged pairs for post-correction review.",
          { count: be.length }
        ) : ""
      }));
    } catch (E) {
      $e(!0), ue(E instanceof Error ? E.message : String(E));
    } finally {
      tn(!1), un(null), Ke(null);
    }
  }, zi = (s) => {
    if (be.length === 0) return;
    const d = be.findIndex(({ pairKey: E }) => E === te), b = d < 0 ? s > 0 ? 0 : be.length - 1 : (d + s + be.length) % be.length, N = be[b];
    L(null), ae(N.pairKey), it(N.pairKey);
  }, zt = () => /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "gl-comp-inspector-resize",
      role: "separator",
      "aria-label": r("Resize compensation inspector"),
      "aria-orientation": "vertical",
      "aria-valuemin": 360,
      "aria-valuemax": 900,
      "aria-valuenow": xe,
      tabIndex: 0,
      title: r("Drag to resize the coefficient inspector; use Left/Right arrow keys for fine control"),
      onPointerDown: Qa,
      onKeyDown: Ja,
      children: /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true" })
    }
  ), mr = (s) => {
    L(null), ae(s), cs(!0), Ss.some((d) => d.pairKey === s) && (He.some((d) => d.pairKey === s) || (wt("all"), ri("")), li(s));
  }, Ut = (s, d = !1) => {
    var we;
    const b = K ? Vn.has(K.pairKey) : !1, N = K ? be.find(({ pairKey: oe }) => oe === K.pairKey) ?? null : null, E = K ? Es(K.pairKey, K.value) : null, R = K ? ct(K.pairKey, K.value) : null, D = K ? Ra[K.pairKey] : null, Z = K ? y.sourceAxisKeys[K.sourceIndex] : "", Q = K ? y.receiverAxisKeys[K.receiverIndex] : "", ee = K != null && K.interaction && K.interaction !== "self" && K.interaction !== "other" ? 1 : 0, re = K && y.kind === "cytof" ? ((we = Tn.result) == null ? void 0 : we.pairs.find((oe) => oe.source === Z && oe.receiver === Q)) ?? null : null, fe = re ? sa(re) : null, mn = re ? na(re) : null, Je = re && Tn.data && As && ye === "screen" ? bl(Tn.data, As, Z, Q) : null, an = K && (Ue != null && Ue.ready) && y.kind !== "cytof" ? qs({
      coefficient: K.value,
      physicalPrior: ee,
      evidence: Ue.preview.evidence
    }, y.kind, ln) : null, pn = K ? Wc(P, Z, Q) : null, Fn = (K == null ? void 0 : K.value) ?? null, qn = K ? me[K.pairKey] : void 0, Gn = !!(K && (F == null ? void 0 : F.scientific.kind) === "flow-spillover" && O && Object.keys(me).length > 0), pt = cn.state !== "idle" && cn.state !== "error" && cn.pairKey === (K == null ? void 0 : K.pairKey) ? cn.preview : null, Hn = pt ?? (Ue != null && Ue.ready ? Ue.preview : null), wn = [];
    pn !== null && Fn !== null && ((F == null ? void 0 : F.recordType) === "revision" || pn !== Fn) && wn.push({ label: r("Baseline"), value: pn }), Fn !== null && wn.push({ label: r("Installed"), value: Fn }), qn !== void 0 && wn.push({ label: r("Staged"), value: qn });
    const Bt = be.findIndex(({ pairKey: oe }) => oe === te);
    return /* @__PURE__ */ e.jsxs("section", { className: `gl-comp-inspector${d ? " is-global" : ""}`, "aria-labelledby": "comp-selected-heading", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-panel-head gl-comp-inspector-head", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("h3", { id: "comp-selected-heading", children: r("Selected coefficient") }),
          !d && /* @__PURE__ */ e.jsx("span", { children: r(ie ? "Hover preview · click to pin this pair." : te ? "Pinned pair · hover another cell to compare." : "Select a matrix cell or follow-up pair.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-inspector-actions", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flag-navigation", "aria-label": r("Flagged compensation pair navigation"), children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                "aria-label": r("Previous flagged compensation pair"),
                disabled: be.length === 0,
                onClick: () => zi(-1),
                children: "←"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { children: Bt >= 0 ? r("{current} / {total} flagged", { current: Bt + 1, total: be.length }) : r("{total} flagged", { total: be.length }) }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                "aria-label": r("Next flagged compensation pair"),
                disabled: be.length === 0,
                onClick: () => zi(1),
                children: "→"
              }
            )
          ] }),
          s && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn gl-comp-inspector-close",
              "aria-label": r(d ? "Close global compensation pair details" : "Close the coefficient panel"),
              title: r(d ? "Close details and return to the full gallery" : "Close the coefficient panel; selecting a cell opens it again"),
              onClick: s,
              children: "×"
            }
          )
        ] })
      ] }),
      K ? /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-pair-detail${d ? " is-global" : ""}`, children: [
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pair-route", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("span", { children: r("Source channel") }),
            /* @__PURE__ */ e.jsx("strong", { children: K.source.label }),
            /* @__PURE__ */ e.jsx("small", { children: K.source.pnn })
          ] }),
          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "→" }),
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("span", { children: r("Receiver") }),
            /* @__PURE__ */ e.jsx("strong", { children: K.receiver.label }),
            /* @__PURE__ */ e.jsx("small", { children: K.receiver.pnn })
          ] })
        ] }),
        an && /* @__PURE__ */ e.jsxs(
          "div",
          {
            className: `gl-comp-evidence-badge is-${an.category}`,
            title: r(an.detail),
            children: [
              /* @__PURE__ */ e.jsx("strong", { children: r(an.label) }),
              /* @__PURE__ */ e.jsx("span", { children: r(an.detail) })
            ]
          }
        ),
        re && fe && /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-evidence-badge gl-comp-screen-badge is-${fe.tone}`, children: [
          /* @__PURE__ */ e.jsx("strong", { children: r(fe.label) }),
          /* @__PURE__ */ e.jsxs("span", { children: [
            r(fe.detail, fe.values),
            re.receiverUnlabelled ? ` ${r("The receiver carries no antibody in this file, so only spillover should put counts in it.")}` : ""
          ] }),
          mn !== null && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn",
              disabled: !F || se,
              onClick: () => An(K.pairKey, mn),
              children: r("Stage {value}", { value: Be(mn) })
            }
          )
        ] }),
        re && Je && /* @__PURE__ */ e.jsx(
          wl,
          {
            pair: re,
            events: Je,
            sourceLabel: K.source.label,
            receiverLabel: K.receiver.label
          }
        ),
        /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-followup-toggle", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              checked: b,
              disabled: !F || !Ee.has(y.sourceAxisKeys[K.sourceIndex]) || !Ee.has(y.receiverAxisKeys[K.receiverIndex]),
              onChange: (oe) => dt(K.pairKey, oe.currentTarget.checked)
            }
          ),
          /* @__PURE__ */ e.jsx("span", { children: r("Flag for follow-up") }),
          /* @__PURE__ */ e.jsx("small", { children: r("Add this pair to the curated Flagged queue.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-coefficient-readout", title: r("Stored fraction: {value}", { value: ge(K.value, 10) }), children: [
          /* @__PURE__ */ e.jsx("span", { children: r(me[K.pairKey] === void 0 ? "Matrix coefficient" : "Working coefficient") }),
          /* @__PURE__ */ e.jsx("strong", { children: Number.isFinite(me[K.pairKey] ?? K.value) ? `${((me[K.pairKey] ?? K.value) * 100).toFixed(1)}%` : String(me[K.pairKey] ?? K.value) })
        ] }),
        wn.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-coefficient-history", "aria-label": r("Coefficient history"), children: wn.map((oe, ft) => /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-coefficient-history-step", children: [
          ft > 0 && /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "→" }),
          /* @__PURE__ */ e.jsxs("div", { title: r("Exact fraction: {value}", { value: ge(oe.value, 10) }), children: [
            /* @__PURE__ */ e.jsx("small", { children: oe.label }),
            /* @__PURE__ */ e.jsxs("strong", { children: [
              (oe.value * 100).toFixed(1),
              "%"
            ] })
          ] })
        ] }, `${oe.label}:${ft}`)) }),
        F && te === K.pairKey && !ie && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-coefficient-editor", children: [
          /* @__PURE__ */ e.jsxs("label", { children: [
            /* @__PURE__ */ e.jsx("span", { children: r("Coefficient (%)") }),
            /* @__PURE__ */ e.jsx(
              Jn,
              {
                step: "0.1",
                value: St,
                disabled: se,
                onValueChange: (oe) => {
                  gs(oe), F.scientific.kind === "flow-spillover" && oe.trim() !== "" && Number.isFinite(Number(oe)) && An(K.pairKey, Number(oe) / 100);
                }
              }
            )
          ] }),
          F.scientific.kind === "flow-spillover" ? /* @__PURE__ */ e.jsx("small", { className: "gl-comp-live-edit-hint", children: r("Type, use arrows, or drag ↕ · previews immediately") }) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn",
              disabled: se || !Number.isFinite(Number(St)) || St.trim() === "",
              onClick: () => An(K.pairKey, Number(St) / 100),
              children: r("Stage value")
            }
          ),
          me[K.pairKey] !== void 0 && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn",
              disabled: se,
              onClick: () => {
                An(K.pairKey, K.value), Kn((oe) => {
                  const ft = { ...oe };
                  return delete ft[K.pairKey], ft;
                });
              },
              children: r("Reset")
            }
          )
        ] }),
        Gn && /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-candidate-status${d ? " is-compact" : ""}`, "aria-label": r("Flow compensation coefficient preview"), children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: r("Coefficient preview") }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              r("Original remains fixed; the right panel shows the complete working matrix."),
              d ? r(" The gallery remains installed until Apply.") : ""
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("em", { children: qn === void 0 ? r("Working matrix") : `${(K.value * 100).toFixed(1)}% → ${(qn * 100).toFixed(1)}%` }),
          cn.state === "updating" && cn.pairKey === K.pairKey && /* @__PURE__ */ e.jsx("span", { role: "status", children: r("Updating…") }),
          cn.state === "error" && cn.pairKey === K.pairKey && /* @__PURE__ */ e.jsx("span", { className: "is-error", role: "alert", children: r(cn.message) })
        ] }),
        K.interaction && K.interaction !== "other" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-interaction-type", children: [
          r("Physical relationship:"),
          " ",
          /* @__PURE__ */ e.jsx("strong", { children: K.interaction })
        ] }),
        d && (Hn ? /* @__PURE__ */ e.jsx(
          Io,
          {
            preview: Hn,
            sourceLabel: K.source.label,
            receiverLabel: K.receiver.label,
            kind: y.kind,
            densitySmoothing: jn,
            compact: !0,
            compensatedTitle: r(pt ? "Candidate" : "Compensated")
          }
        ) : Ue && !Ue.ready ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-biplot-unavailable", children: r(Ue.reason) }) : null),
        d && /* @__PURE__ */ e.jsx(
          Sc,
          {
            matrixView: y,
            sourceChannels: je,
            receiverChannels: ke,
            selectedSourceIndex: K.sourceIndex,
            selectedReceiverIndex: K.receiverIndex,
            stagedCoefficients: me,
            maximumAbsoluteOffDiagonal: Li,
            onSelect: mr
          }
        ),
        !d && (Hn ? /* @__PURE__ */ e.jsx(
          Io,
          {
            preview: Hn,
            sourceLabel: K.source.label,
            receiverLabel: K.receiver.label,
            kind: y.kind,
            densitySmoothing: jn,
            compensatedTitle: r(pt ? "Candidate" : "Compensated")
          }
        ) : Ue && !Ue.ready ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-biplot-unavailable", children: r(Ue.reason) }) : null),
        b && N && E && R && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-bounds-tool", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: r("Sweep bounds") }),
            /* @__PURE__ */ e.jsx("span", { children: r("Four exact candidates will be interpolated across these endpoints.") })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-bounds-inputs", children: [
            /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx("span", { children: r("Lower (%)") }),
              /* @__PURE__ */ e.jsx(
                Jn,
                {
                  step: "0.1",
                  value: E.lowerPercent,
                  disabled: se || Ie !== null || ze !== null,
                  onValueChange: (oe) => Pt(K.pairKey, K.value, "lowerPercent", oe)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx("span", { children: r("Upper (%)") }),
              /* @__PURE__ */ e.jsx(
                Jn,
                {
                  step: "0.1",
                  value: E.upperPercent,
                  disabled: se || Ie !== null || ze !== null,
                  onValueChange: (oe) => Pt(K.pairKey, K.value, "upperPercent", oe)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                disabled: se || Ie !== null || ze !== null || R.error !== null,
                onClick: () => void lr(N),
                children: r(ze === K.pairKey ? "Previewing…" : "Preview endpoints")
              }
            )
          ] }),
          R.error ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-bounds-error", children: r(R.error) }) : /* @__PURE__ */ e.jsx("small", { children: r("Fast preview: exact solver on {preview} frozen events. Screening only; the four-option sweep uses up to {sweep} events.", {
            preview: Math.min(Se, Po).toLocaleString(),
            sweep: Math.min(Se, Lo).toLocaleString()
          }) }),
          D && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-bounds-preview", children: D.values.map((oe) => /* @__PURE__ */ e.jsx("div", { className: oe.isCurrent ? "is-current" : void 0, children: /* @__PURE__ */ e.jsx(
            is,
            {
              title: `${oe.isCurrent ? `${r("Current")} · ` : ""}${(oe.value * 100).toFixed(2)}%`,
              panel: oe.preview.compensated,
              preview: oe.preview,
              sourceLabel: K.source.label,
              receiverLabel: K.receiver.label,
              minimumSize: 145,
              maximumSize: 220,
              densitySmoothing: jn
            }
          ) }, `${K.pairKey}:bounds:${oe.value}:${oe.isCurrent}`)) })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: r(y.coefficientNote) })
      ] }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-inspector-empty", children: r("No coefficient selected.") })
    ] });
  }, Rs = (s, d, b = lt) => /* @__PURE__ */ e.jsx(
    Mc,
    {
      dataset: d,
      pair: s,
      plotSize: b,
      densitySmoothing: jn,
      flagged: Vn.has(s.pairKey),
      selected: te === s.pairKey,
      onSelect: () => {
        L(null), ae(s.pairKey), cs(!0);
      },
      onFlag: (N) => dt(s.pairKey, N)
    },
    s.pairKey
  ), pr = async (s, d) => {
    if (!(pe != null && pe.ready) || !y)
      throw new Error("Apply compensation before exporting the Global inspector comparison.");
    const b = Ni.map((N) => ({
      pairKey: N.pairKey,
      sourceLabel: N.source.label,
      receiverLabel: N.receiver.label,
      coefficient: N.coefficient,
      relationship: N.interaction,
      buildPreview: () => {
        const E = ia(
          pe.dataset,
          N.source.key,
          N.receiver.key
        );
        if (!E.ready) throw new Error(E.reason);
        return E.preview;
      }
    }));
    await Ol(b, {
      sampleName: t,
      profileName: (F == null ? void 0 : F.name) ?? r(y.title),
      populationName: (ce == null ? void 0 : ce.name) ?? r("All Events"),
      filterLabel: Ci,
      densitySmoothing: jn,
      densityColorPower: v,
      pointAlpha: Rt,
      pointSize: Lt
    }, s, d);
  };
  return H ? /* @__PURE__ */ e.jsx(si.Provider, { value: v, children: /* @__PURE__ */ e.jsx(ii.Provider, { value: Rt, children: /* @__PURE__ */ e.jsx(oi.Provider, { value: Lt, children: /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "gl-tab-panel gl-tab-fill gl-compensation-tab gl-plotting-workspace gl-comp-workspace",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: `gl-plotting-head gl-comp-head gl-comp-overview${ye === "global" ? " is-global-scan" : ""}`, children: [
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-overview-title", children: [
            /* @__PURE__ */ e.jsxs("h2", { className: "gl-tab-title", children: [
              r("Compensation"),
              /* @__PURE__ */ e.jsx(Ar, { intro: ve })
            ] }),
            !U && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-method", children: Dt })
          ] }),
          U ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              id: "comp-profile-heading",
              className: `gl-comp-profile-pill${J.state === "ready" ? " is-ready" : " is-stale"}`,
              role: "status",
              title: r("{source} · {method} · {count} solve channels · {status} · {assay}", {
                source: Kt,
                method: Dt,
                count: Is,
                status: r(J.state === "ready" ? "Ready" : "Unavailable"),
                assay: r(o ? "Compensated assay active" : "Original assay active")
              }),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `gl-comp-status-dot${J.state === "ready" ? " is-ready" : " is-stale"}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { className: "gl-sr-only", children: [
                  r("{kind} compensation installed. Installed compensation profile.", {
                    kind: U.kind === "cytof-spillover" ? "CyTOF" : "Flow"
                  }),
                  " "
                ] }),
                (() => {
                  const s = q == null ? void 0 : q.rows.find(({ profile: d }) => (d == null ? void 0 : d.profileId) === U.profileId);
                  return s ? /* @__PURE__ */ e.jsx(ha, { row: s }) : null;
                })(),
                /* @__PURE__ */ e.jsx("strong", { children: Ga }),
                /* @__PURE__ */ e.jsx("span", { children: r("{method} · {count} ch · {status}", {
                  method: Dt,
                  count: Is,
                  status: J.state === "ready" ? r("Ready") : r("Unavailable")
                }) }),
                /* @__PURE__ */ e.jsx("em", { children: r(o ? "Comp active" : "Original active") })
              ]
            }
          ) : /* @__PURE__ */ e.jsx(
            "span",
            {
              className: "gl-comp-summary",
              "aria-label": r("Compensation summary"),
              "data-active-layer": o ? "compensated" : "original",
              children: r("{source} · {assay} · {count} channels", {
                source: r($i),
                assay: r(o ? "Compensated assay active" : "Original assay active"),
                count: Is
              })
            }
          ),
          U && n.instrument === "cytof" && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn gl-comp-header-replace",
              disabled: se,
              onClick: $s,
              children: r("Replace matrix…")
            }
          ),
          U && m && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-header-remove", children: [
            w && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement is-compact", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: qe,
                  disabled: se || kt,
                  onChange: (s) => dn(s.currentTarget.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: r("Recompute existing gate memberships in original coordinates.") })
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                disabled: se || kt,
                title: r("Every file returns to the original assay. The matrix and its versions stay in the Matrices list, to be used again or deleted there."),
                onClick: () => void or(),
                children: r(kt ? "Removing…" : "Remove the matrix")
              }
            )
          ] }),
          Ha && /* @__PURE__ */ e.jsx(Fr, { intro: ve, className: "gl-comp-global-layer-note", children: r("Assay selection in the top bar applies to every tab.") })
        ] }),
        /* @__PURE__ */ e.jsxs("aside", { className: `gl-plotting-inspector gl-comp-inspector-left section-${ai}`, "aria-label": r("Compensation controls"), children: [
          /* @__PURE__ */ e.jsx("nav", { className: "gl-presentation-tabs", "aria-label": r("Compensation settings"), children: Ic.map(({ id: s, label: d }) => /* @__PURE__ */ e.jsx("button", { type: "button", "aria-pressed": ai === s, onClick: () => Na(s), children: r(d) }, s)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pane-section gl-comp-pane-matrices", children: [
            q && /* @__PURE__ */ e.jsx(
              wc,
              {
                ...q,
                ...n.instrument === "cytof" ? { chooseImport: $s } : {},
                onEditStarted: (s) => {
                  _n("matrix"), $e(!1), ue(r("Editing {name}: type a percentage in the matrix, or select a pair to see its plots. Apply revised matrix compensates every file with the changes.", { name: s }));
                }
              }
            ),
            n.instrument === "flow" && !U && /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-pane-matrix", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Edit coefficients") }),
              B && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flow-enable", "aria-labelledby": "comp-flow-enable-heading", children: [
                /* @__PURE__ */ e.jsxs("p", { className: "gl-comp-pane-line", children: [
                  /* @__PURE__ */ e.jsx("span", { id: "comp-flow-enable-heading", children: r(X ? "SCE spillover matrix" : "Embedded FCS matrix") }),
                  /* @__PURE__ */ e.jsx(
                    Us,
                    {
                      label: r("About editing this matrix"),
                      text: r("Install this exact matrix as the immutable baseline to edit coefficients and preview their effect.")
                    }
                  )
                ] }),
                Re != null && Re.error ? /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pane-problem", children: [
                  /* @__PURE__ */ e.jsx("span", { title: Re.error, children: r("Not editable: {reason}", {
                    reason: $c(Re.validation).map((s) => r(s)).join(", ")
                  }) }),
                  /* @__PURE__ */ e.jsxs("details", { children: [
                    /* @__PURE__ */ e.jsx(Ir, { children: r("Details") }),
                    /* @__PURE__ */ e.jsx("p", { children: Re.error })
                  ] })
                ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  w && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement is-compact", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: qe,
                        disabled: se,
                        onChange: (s) => dn(s.currentTarget.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { children: r("Recompute existing gate memberships in compensated coordinates.") })
                  ] }),
                  c.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-hint gl-comp-embedded-others", children: r("Enabling also returns {count} other files to Original: {files}. A workspace keeps one kind of compensation, and these draw from their own embedded matrix.", {
                    count: c.length,
                    files: c.join(", ")
                  }) }),
                  se ? /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flow-enable-progress", role: "status", children: [
                    Ne ? r("Preparing editor… {percent}%", { percent: Math.round(Ne.fraction * 100) }) : r("Preparing editor…"),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "gl-btn-ghost",
                        disabled: (Ne == null ? void 0 : Ne.phase) === "cancelling",
                        onClick: h,
                        children: r((Ne == null ? void 0 : Ne.phase) === "cancelling" ? "Cancelling…" : "Cancel")
                      }
                    )
                  ] }) : /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-btn",
                      disabled: !a || w && !qe,
                      onClick: () => void ar(),
                      children: r("Enable matrix editing")
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flow-enable", "aria-labelledby": "comp-flow-empty-heading", children: [
                /* @__PURE__ */ e.jsxs("p", { className: "gl-comp-pane-line", children: [
                  /* @__PURE__ */ e.jsx("span", { id: "comp-flow-empty-heading", children: r("Empty matrix") }),
                  /* @__PURE__ */ e.jsx(
                    Us,
                    {
                      label: r("About the empty matrix"),
                      text: r("Start from an identity matrix over the file's fluorescence channels, every spillover at zero, and set the coefficients by hand.")
                    }
                  )
                ] }),
                w && (!B || !!(Re != null && Re.error)) && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement is-compact", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: qe,
                      disabled: se,
                      onChange: (s) => dn(s.currentTarget.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: r("Recompute existing gate memberships in compensated coordinates.") })
                ] }),
                se ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-flow-enable-progress", role: "status", children: r("Preparing editor…") }) : /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gl-btn-ghost",
                    disabled: !a || w && !qe,
                    onClick: () => void ir(),
                    children: r("Start from an empty matrix")
                  }
                )
              ] })
            ] }),
            U && /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-pane-matrix", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Edit coefficients") }),
              !(y && Object.keys(me).length > 0) && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-pane-line", children: r("Select a pair in the matrix to change its coefficient.") }),
              y && Object.keys(me).length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                dr(),
                /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-staged-actions", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    r("{count} pending edits", { count: Object.keys(me).length }),
                    (F == null ? void 0 : F.scientific.kind) === "cytof-spillover" ? ` · ${r("{files} checked FCS files", { files: bn })}` : ""
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: se,
                      onClick: () => {
                        Ct({}), Kn({}), xs(!1), ue(null);
                      },
                      children: r("Discard")
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-btn",
                      disabled: se || !vs || Ie !== null || ze !== null || !a || (F == null ? void 0 : F.scientific.kind) === "cytof-spillover" && bn === 0,
                      onClick: () => void hr(),
                      children: r("Apply revised matrix")
                    }
                  )
                ] })
              ] })
            ] }),
            n.instrument === "cytof" && !U && /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: r("Choose a CyTOF spillover matrix in the main panel.") })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pane-section gl-comp-pane-review", children: [
            /* @__PURE__ */ e.jsxs("section", { children: [
              /* @__PURE__ */ e.jsxs("h3", { children: [
                r("Review scope"),
                /* @__PURE__ */ e.jsx(Us, { label: r("About the review scope"), text: r("The population and the events the biplots, the attention ranking and the sweeps are drawn from. Membership is frozen from the current assay; Apply always uses every event.") })
              ] }),
              /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-review-population", children: [
                /* @__PURE__ */ e.jsx("span", { children: r("Review population") }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": r("Compensation review population"),
                    value: (ce == null ? void 0 : ce.id) ?? "all",
                    disabled: Ie !== null || ze !== null,
                    onChange: (s) => us(s.currentTarget.value),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "all", children: r("All Events") }),
                      g.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.id, children: `${"· ".repeat(s.depth)}${s.name} (${s.eventCount.toLocaleString()})` }, s.id))
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx("small", { title: r("{count} events · applies to biplots, attention ranking, and sweeps; membership frozen from the current assay", {
                  count: Se.toLocaleString()
                }), children: r("{count} events", { count: Se.toLocaleString() }) })
              ] }),
              ye !== "global" && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-preview-events", children: [
                /* @__PURE__ */ e.jsx("span", { children: r("Pair preview") }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": r("Compensation pair preview event count"),
                    value: String(It),
                    disabled: se,
                    onChange: (s) => {
                      const d = s.currentTarget.value;
                      Ca(d === "all" ? "all" : Number(d));
                    },
                    children: [
                      _o.map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: r("{count} events", { count: s.toLocaleString() }) }, s)),
                      /* @__PURE__ */ e.jsx("option", { value: "all", children: r("All available") })
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx("small", { title: r("Controls the frozen event set shown in the selected-pair Original and comparison biplots. Applying compensation still processes every event."), children: r("Showing {shown} of {total}; Apply always uses all events.", {
                  shown: at.length.toLocaleString(),
                  total: Se.toLocaleString()
                }) })
              ] })
            ] }),
            S !== void 0 && M !== void 0 && I && /* @__PURE__ */ e.jsxs("section", { children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Apply") }),
              S !== void 0 && M !== void 0 && I && /* @__PURE__ */ e.jsxs(
                "label",
                {
                  className: "gl-comp-worker-control",
                  title: r("Event-parallel Apply workers. The aggregate memory budget stays fixed; more workers are not always faster."),
                  children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Apply workers") }),
                    /* @__PURE__ */ e.jsx(
                      "select",
                      {
                        "aria-label": r("Compensation Apply worker count"),
                        value: S,
                        disabled: se,
                        onChange: (s) => I(Number(s.currentTarget.value)),
                        children: Array.from({ length: M }, (s, d) => d + 1).map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("small", { children: [
                      "/ ",
                      M
                    ] })
                  ]
                }
              )
            ] }),
            (y || U) && /* @__PURE__ */ e.jsxs("section", { children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Tools") }),
              /* @__PURE__ */ e.jsx("div", { className: "gl-comp-drawer-buttons", children: Rc.map(({ id: s, label: d }) => /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  id: `comp-drawer-${s}-button`,
                  className: "gl-comp-drawer-toggle",
                  "aria-expanded": ne[s],
                  "aria-controls": `comp-drawer-${s}`,
                  onClick: () => Za(s),
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      r(d),
                      s === "review" && _t.length > 0 ? ` (${_t.length})` : ""
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(Gi, { open: ne[s], size: 12 }) })
                  ]
                },
                s
              )) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "gl-comp-pane-section gl-comp-pane-display", children: y ? /* @__PURE__ */ e.jsxs("section", { children: [
            /* @__PURE__ */ e.jsx("h3", { children: r("Biplot display") }),
            /* @__PURE__ */ e.jsxs(
              "label",
              {
                className: "gl-comp-density-smoothing",
                title: r("Blur radius for every compensation biplot; both assay layers always use the same setting"),
                children: [
                  /* @__PURE__ */ e.jsx("span", { children: r("Density smooth") }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: "1",
                      max: "10",
                      step: "1",
                      value: jn,
                      "aria-label": r("Compensation biplot density smoothing"),
                      onChange: (s) => xa(Number(s.currentTarget.value))
                    }
                  ),
                  /* @__PURE__ */ e.jsx("output", { children: jn })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "label",
              {
                className: "gl-comp-point-alpha",
                title: r("Point opacity for every compensation biplot"),
                children: [
                  /* @__PURE__ */ e.jsx("span", { children: r("Point alpha") }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: "0.1",
                      max: "1",
                      step: "0.05",
                      value: Rt,
                      "aria-label": r("Compensation biplot point alpha"),
                      onChange: (s) => ya(Number(s.currentTarget.value))
                    }
                  ),
                  /* @__PURE__ */ e.jsx("output", { children: Rt.toFixed(2) })
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "label",
              {
                className: "gl-comp-point-alpha",
                title: r("Point size for every compensation biplot, as a factor on the size each panel's width gives"),
                children: [
                  /* @__PURE__ */ e.jsx("span", { children: r("Point size") }),
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "range",
                      min: "0.3",
                      max: "3",
                      step: "0.1",
                      value: Lt,
                      "aria-label": r("Compensation biplot point size"),
                      onChange: (s) => wa(Number(s.currentTarget.value))
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("output", { children: [
                    Lt.toFixed(1),
                    "×"
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              $r,
              {
                className: "gl-comp-density-colour",
                value: v,
                onChange: G
              }
            )
          ] }) : /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: r("The biplot settings apply once a matrix is shown.") }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-prop-body gl-comp-body", children: [
          y && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-workspace-tabs", role: "tablist", "aria-label": r("Compensation workspace"), children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": ye === "matrix",
                className: ye === "matrix" ? "active" : void 0,
                onClick: () => {
                  L(null), _n("matrix");
                },
                children: r("Matrix")
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": ye === "global",
                className: ye === "global" ? "active" : void 0,
                onClick: () => {
                  L(null), _n("global");
                },
                children: r("Global inspector")
              }
            ),
            y.kind === "cytof" && /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": ye === "screen",
                className: ye === "screen" ? "active" : void 0,
                onClick: () => {
                  L(null), _n("screen");
                },
                children: [
                  r("Check"),
                  Tn.result && Ai > 0 ? ` (${Ai})` : ""
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": ye === "attention",
                className: ye === "attention" ? "active" : void 0,
                onClick: () => {
                  L(null), _n("attention");
                },
                children: [
                  r("Flagged"),
                  be.length > 0 ? ` (${be.length})` : ""
                ]
              }
            )
          ] }),
          n.instrument === "cytof" && /* @__PURE__ */ e.jsx(
            "input",
            {
              ref: bi,
              type: "file",
              accept: ".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain",
              className: "gl-sr-only",
              "aria-label": r("Choose CyTOF spillover matrix"),
              onChange: (s) => void er(s)
            }
          ),
          pi && /* @__PURE__ */ e.jsx("div", { className: fi ? "gl-comp-error" : "gl-comp-status", role: fi ? "alert" : "status", children: r(pi) }),
          l.map((s, d) => /* @__PURE__ */ e.jsx("div", { className: "gl-comp-status gl-comp-host-note", role: "note", children: s }, d)),
          n.instrument === "cytof" && (!U || he) && /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-cytof-import", "aria-labelledby": "comp-cytof-import-heading", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-panel-head gl-comp-import-head", children: [
              /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx("h3", { id: "comp-cytof-import-heading", children: r("CyTOF spillover matrix") }),
                /* @__PURE__ */ e.jsx("span", { children: r("Linear counts → non-negative least squares → arcsinh display") })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "gl-comp-import-actions", children: /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: he ? "gl-btn-ghost" : "gl-btn",
                  disabled: se,
                  onClick: $s,
                  children: r(he ? "Choose another matrix…" : "Import matrix…")
                }
              ) })
            ] }),
            gi && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: r(gi) }),
            he && Me && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-import-body", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-import-summary", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("strong", { children: he.fileName }),
                  /* @__PURE__ */ e.jsx("span", { children: r("{sources} sources × {receivers} receivers", {
                    sources: he.matrix.sourceChannels.length,
                    receivers: he.matrix.receiverChannels.length
                  }) })
                ] }),
                /* @__PURE__ */ e.jsxs("dl", { children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Exact matches") }),
                    /* @__PURE__ */ e.jsx("dd", { children: Me.matchedChannels.length })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Included") }),
                    /* @__PURE__ */ e.jsx("dd", { children: Me.includedChannels.length })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Not in FCS") }),
                    /* @__PURE__ */ e.jsx("dd", { children: Me.matrixOnlyChannels.length })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-channel-head", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("h4", { children: r("Channels included in NNLS") }),
                  /* @__PURE__ */ e.jsx("span", { children: r("Exact, case-sensitive $PnN matching; unchecked channels pass through unchanged.") })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: se,
                      onClick: () => vn(new Set(Me.matchedChannels)),
                      children: r("All matched")
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: se,
                      title: r("Include only the matched channels that carry a marker name, leaving out those named by their isotope alone (such as 131Xe or 133Cs) or not named at all"),
                      onClick: () => vn(new Set(Me.matchedChannels.filter((s) => Rr(Kc(n, s), s)))),
                      children: r("Named only")
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: se,
                      onClick: () => vn(/* @__PURE__ */ new Set()),
                      children: r("None")
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "gl-comp-channel-grid", children: he.matrix.receiverChannels.map((s) => {
                const d = Me.matchedChannels.includes(s);
                return /* @__PURE__ */ e.jsxs("label", { className: d ? "" : "is-unavailable", title: d ? s : r("{channel} is not uniquely present in this FCS file", { channel: s }), children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: ot.has(s),
                      disabled: !d || se,
                      onChange: (b) => nr(s, b.currentTarget.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: Xt(n, s).combined }),
                  !d && /* @__PURE__ */ e.jsx("small", { children: r("not matched") })
                ] }, s);
              }) }),
              (he.validationWarnings.length > 0 || Me.warnings.length > 0) && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "status", children: /* @__PURE__ */ e.jsx("span", { children: r("{count} review items: {messages}", {
                count: he.validationWarnings.length + Me.warnings.length,
                messages: [
                  ...he.validationWarnings.map(({ message: s }) => s),
                  ...Me.warnings.map(({ message: s }) => s)
                ].map((s) => r(s)).join(" ")
              }) }) }),
              Me.blockers.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: Me.blockers.map(({ message: s }) => r(s)).join(" ") }),
              w && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: qe,
                    disabled: se,
                    onChange: (s) => dn(s.currentTarget.checked)
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: r("I understand that existing gates are retained, but their memberships will be recomputed using the compensated coordinates.") })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-apply-row", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-apply-copy", children: [
                  /* @__PURE__ */ e.jsx("span", { children: se ? Ne ? r("{phase}… {percent}% ({processed} / {total} events)", {
                    phase: r(Ne.phase === "cancelling" ? "Cancelling" : Ne.phase === "preparing" ? "Preparing" : "Applying"),
                    percent: Math.round(Ne.fraction * 100),
                    processed: Ne.processedEvents.toLocaleString(),
                    total: Ne.totalEvents.toLocaleString()
                  }) : r("Preparing compensation…") : r("The Original assay is retained and can be restored at any time.") }),
                  /* @__PURE__ */ e.jsx("strong", { className: bn === 0 ? "is-empty" : void 0, children: bn === 0 ? r("No FCS files are checked. Select at least one file in Samples.") : r("Applies atomically to {files} checked FCS files · {events} total events", {
                    files: bn,
                    events: za.toLocaleString()
                  }) })
                ] }),
                se ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gl-btn-ghost",
                    disabled: (Ne == null ? void 0 : Ne.phase) === "cancelling",
                    onClick: h,
                    children: r((Ne == null ? void 0 : Ne.phase) === "cancelling" ? "Cancelling…" : "Cancel")
                  }
                ) : /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gl-btn",
                    disabled: !a || bn === 0 || !Me.canApply || w && !qe,
                    onClick: () => void tr(),
                    children: r("Apply NNLS compensation")
                  }
                )
              ] }),
              u.length > 0 && p && /* @__PURE__ */ e.jsxs(
                "div",
                {
                  className: "gl-comp-adopt-existing",
                  "aria-labelledby": "comp-adopt-existing-heading",
                  children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-adopt-copy", children: [
                      /* @__PURE__ */ e.jsx("strong", { id: "comp-adopt-existing-heading", children: r("Use an existing SCE assay") }),
                      /* @__PURE__ */ e.jsx("span", { children: r("Records this matrix against data already computed in R. GateLabR will not recompute or overwrite the selected assay.") })
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { children: [
                      /* @__PURE__ */ e.jsx("span", { children: r("Existing linear assay") }),
                      /* @__PURE__ */ e.jsx(
                        "select",
                        {
                          value: (yn == null ? void 0 : yn.id) ?? "",
                          disabled: se,
                          onChange: (s) => {
                            xi(s.currentTarget.value), Tt(!1);
                          },
                          children: u.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.id, children: s.label === s.id ? s.id : `${s.label} (${s.id})` }, s.id))
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-adopt-confirm", children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: bs,
                          disabled: se,
                          onChange: (s) => Tt(s.currentTarget.checked)
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { children: r("I confirm this assay was computed from the selected source assay using this exact matrix and channel set.") })
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "gl-btn-ghost",
                        disabled: se || !yn || !bs || bn === 0 || !Me.canApply || w && !qe,
                        onClick: () => void sr(),
                        children: r("Use existing assay — no recomputation")
                      }
                    )
                  ]
                }
              )
            ] })
          ] }),
          Ii && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: r("The embedded compensation matrix contains non-finite values and cannot be applied.") }),
          Fi.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-warning", role: "status", children: [
            /* @__PURE__ */ e.jsx("span", { children: r("{count} off-diagonal coefficients are above 100%. Review the matrix source before applying it.", {
              count: Fi.length
            }) }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Fe((s) => ({ ...s, review: !0 })), children: r("Review details") })
          ] }),
          U && J.state === "stale" && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "status", children: r("This profile cannot be applied to the current sample context. Open the review queue for exact reasons.") }),
          y && ye === "matrix" ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: "gl-comp-common-path",
              style: { gridTemplateColumns: Cs ? `minmax(440px, 1fr) 8px ${xe}px` : "minmax(0, 1fr)" },
              children: [
                /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-matrix-panel", "aria-labelledby": "comp-matrix-heading", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-panel-head gl-comp-matrix-head", children: [
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("h3", { id: "comp-matrix-heading", children: r(y.title) }),
                      /* @__PURE__ */ e.jsx("span", { children: r(y.subtitle) })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrix-head-actions", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrix-size", role: "group", "aria-label": r("Matrix size"), children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "gl-mini-btn",
                            "aria-pressed": js === "fit",
                            title: r("Fit the whole matrix to the panel; where the cells are too small for their values they show colour alone, and each names its value on hover"),
                            onClick: () => wi("fit"),
                            children: r("Fit")
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: ht.least,
                            max: ht.largest,
                            step: 1,
                            value: on,
                            "aria-label": r("Cell size"),
                            title: r("Cell size: {size} px", { size: on }),
                            onChange: (s) => wi(Number(s.currentTarget.value))
                          }
                        )
                      ] }),
                      ut && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-inline-edit-note", children: r("Edit cells directly (%)") }),
                      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrix-legend", "aria-label": r("Matrix colour key"), children: [
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          /* @__PURE__ */ e.jsx("i", { className: "is-diagonal", "aria-hidden": "true" }),
                          r("Diagonal (self)")
                        ] }),
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          /* @__PURE__ */ e.jsx("i", { className: "is-positive", "aria-hidden": "true" }),
                          r("Positive spill")
                        ] }),
                        /* @__PURE__ */ e.jsxs("span", { children: [
                          /* @__PURE__ */ e.jsx("i", { className: "is-negative", "aria-hidden": "true" }),
                          r("Negative")
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          onClick: () => hi(!0),
                          children: r("Export CSV…")
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "gl-comp-matrix-scroll", ref: Ka, children: /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: `gl-comp-matrix-stage${ut ? " is-flow-inline" : ""}${Ya ? "" : " is-values-hidden"}`,
                      style: {
                        width: 18 + mt.rowLabelWidth + y.receiverAxisKeys.length * on + mt.overhang,
                        "--gl-comp-row-label-w": `${mt.rowLabelWidth}px`,
                        "--gl-comp-col-label-w": `${mt.columnLabelWidth}px`,
                        "--gl-comp-col-label-h": `${mt.columnLabelHeight}px`
                      },
                      children: [
                        /* @__PURE__ */ e.jsx("div", { className: "gl-comp-matrix-axis gl-comp-matrix-receiver-axis", children: r("Receiver channels →") }),
                        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrix-body", children: [
                          /* @__PURE__ */ e.jsx("div", { className: "gl-comp-matrix-axis gl-comp-matrix-source-axis", children: r("Source channels ↓") }),
                          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrix-labelled", children: [
                            /* @__PURE__ */ e.jsx("div", { className: "gl-comp-matrix-corner", "aria-hidden": "true", children: "%" }),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "gl-comp-column-labels",
                                "aria-label": r("Receiver channel labels"),
                                style: {
                                  gridTemplateColumns: `repeat(${y.receiverAxisKeys.length}, ${on}px)`
                                },
                                children: ke.map((s, d) => /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: (K == null ? void 0 : K.receiverIndex) === d ? "is-selected" : void 0,
                                    title: s.combined,
                                    children: /* @__PURE__ */ e.jsx("span", { children: s.combined })
                                  },
                                  y.receiverAxisKeys[d]
                                ))
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "gl-comp-row-labels",
                                "aria-label": r("Source channel labels"),
                                style: {
                                  gridTemplateRows: `repeat(${y.sourceAxisKeys.length}, ${on}px)`
                                },
                                children: je.map((s, d) => /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: (K == null ? void 0 : K.sourceIndex) === d ? "is-selected" : void 0,
                                    title: s.combined,
                                    children: s.combined
                                  },
                                  y.sourceAxisKeys[d]
                                ))
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                ref: yi,
                                className: "gl-comp-matrix shows-values",
                                role: "grid",
                                "aria-label": r("Compensation matrix; source rows and receiver columns"),
                                "aria-rowcount": y.sourceAxisKeys.length,
                                "aria-colcount": y.receiverAxisKeys.length,
                                style: {
                                  gridTemplateColumns: `repeat(${y.receiverAxisKeys.length}, ${on}px)`,
                                  gridTemplateRows: `repeat(${y.sourceAxisKeys.length}, ${on}px)`
                                },
                                children: y.matrix.map((s, d) => /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    role: "row",
                                    className: "gl-comp-matrix-row",
                                    "aria-rowindex": d + 1,
                                    children: s.map((b, N) => {
                                      const E = y.sourceAxisKeys[d], R = y.receiverAxisKeys[N], D = `${E}${_e}${R}`, Z = me[D], Q = Z ?? b, ee = E === R, re = (K == null ? void 0 : K.sourceIndex) === d && K.receiverIndex === N, fe = (K == null ? void 0 : K.sourceIndex) === d, mn = (K == null ? void 0 : K.receiverIndex) === N, Je = je[d], an = ke[N], pn = y.kind === "cytof" ? et(E, R) : null, Fn = Ho(
                                        Q,
                                        Li,
                                        ee
                                      ), qn = y.receiverAxisKeys.findIndex((we) => we !== E), Gn = te === D, pt = te === null && d === 0 && N === qn, Hn = Number.isFinite(Q) ? Q === 0 ? "" : (Q * 100).toFixed(1) : String(Q), wn = pn && pn !== "other" && pn !== "self" ? ` · ${pn}` : "", Bt = Ia[D] ?? Dc(Q);
                                      return ut && !ee ? /* @__PURE__ */ e.jsx(
                                        Jn,
                                        {
                                          role: "gridcell",
                                          className: `gl-comp-cell gl-comp-cell-input${re ? " selected" : ""}${Gn ? " is-pinned" : ""}${Z === void 0 ? "" : " is-staged"}${fe ? " is-selected-source" : ""}${mn ? " is-selected-receiver" : ""}`,
                                          min: "0",
                                          step: "0.1",
                                          value: Bt,
                                          disabled: se,
                                          "data-source-index": d,
                                          "data-receiver-index": N,
                                          "aria-colindex": N + 1,
                                          "aria-selected": Gn,
                                          "aria-label": r("{source} source to {receiver} receiver coefficient, percent{pending}", {
                                            source: Je.combined,
                                            receiver: an.combined,
                                            pending: Z === void 0 ? "" : r(", pending edit")
                                          }),
                                          title: r("{source} → {receiver} · type or drag vertically to edit spillover percentage{pending}", {
                                            source: Je.combined,
                                            receiver: an.combined,
                                            pending: Z === void 0 ? "" : r(" · pending edit")
                                          }),
                                          style: Fn,
                                          onFocus: () => ae(D),
                                          onMouseEnter: () => L(D),
                                          onMouseLeave: () => L((we) => we === D ? null : we),
                                          onClick: () => ae(D),
                                          onValueChange: (we) => {
                                            ae(D), Kn((oe) => ({ ...oe, [D]: we })), we.trim() !== "" && Number.isFinite(Number(we)) && An(D, Number(we) / 100);
                                          },
                                          onBlur: () => {
                                            Kn((we) => {
                                              if (!(D in we)) return we;
                                              const oe = { ...we };
                                              return delete oe[D], oe;
                                            });
                                          }
                                        },
                                        R
                                      ) : /* @__PURE__ */ e.jsx(
                                        "button",
                                        {
                                          type: "button",
                                          role: "gridcell",
                                          className: `gl-comp-cell${ee ? " diagonal" : ""}${re ? " selected" : ""}${Gn ? " is-pinned" : ""}${Z === void 0 ? "" : " is-staged"}${fe ? " is-selected-source" : ""}${mn ? " is-selected-receiver" : ""}`,
                                          disabled: ee,
                                          tabIndex: ee ? -1 : re || pt ? 0 : -1,
                                          "data-source-index": d,
                                          "data-receiver-index": N,
                                          "data-interaction": pn ?? void 0,
                                          "aria-colindex": N + 1,
                                          "aria-pressed": ee ? void 0 : Gn,
                                          "aria-label": ee ? r("{channel} diagonal: {value}", { channel: Je.combined, value: Ae(Q) }) : r("{source} source to {receiver} receiver: {value}{pending}{interaction}", {
                                            source: Je.combined,
                                            receiver: an.combined,
                                            value: Ae(Q),
                                            pending: Z === void 0 ? "" : r(" (pending edit)"),
                                            interaction: wn
                                          }),
                                          title: ee ? `${Je.combined} · self · ${Ae(Q)}` : `${Je.combined} → ${an.combined} · ${Ae(Q)}${Z === void 0 ? "" : " · pending edit"}${wn}`,
                                          style: Fn,
                                          onFocus: () => {
                                            ee || ae(D);
                                          },
                                          onMouseEnter: () => {
                                            ee || L(D);
                                          },
                                          onMouseLeave: () => L((we) => we === D ? null : we),
                                          onClick: () => ae(D),
                                          onKeyDown: (we) => rr(we, d, N),
                                          children: /* @__PURE__ */ e.jsx("span", { children: Hn })
                                        },
                                        R
                                      );
                                    })
                                  },
                                  y.sourceAxisKeys[d]
                                ))
                              }
                            )
                          ] })
                        ] })
                      ]
                    }
                  ) })
                ] }),
                Cs && zt(),
                Cs && Ut(() => {
                  L(null), ae(null);
                })
              ]
            }
          ) : y && ye === "global" ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: `gl-comp-common-path gl-comp-global-path${st ? " has-details" : ""}`,
              style: {
                gridTemplateColumns: st ? `minmax(440px, 1fr) 8px ${xe}px` : "minmax(0, 1fr)"
              },
              children: [
                /* @__PURE__ */ e.jsx(
                  kc,
                  {
                    stateKey: A,
                    header: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-head-title", children: [
                        /* @__PURE__ */ e.jsx("h3", { id: "comp-global-inspector-heading", children: r("Global data inspector") }),
                        /* @__PURE__ */ e.jsx(
                          "span",
                          {
                            className: "gl-comp-lock-pill",
                            title: r("The assay flip keeps the same events, axes, transform, density bins, colour scale, and tile geometry."),
                            children: r("View locked")
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          "aria-label": r("Global compensation pair filter"),
                          title: r("Choose which channel pairs appear"),
                          value: nn,
                          onChange: (s) => wt(s.currentTarget.value),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "relevant", children: r("Matrix-linked / relevant") }),
                            /* @__PURE__ */ e.jsx("option", { value: "nonzero", children: r("Non-zero coefficients") }),
                            y.kind === "cytof" && /* @__PURE__ */ e.jsx("option", { value: "physical", children: r("Physical CyTOF relationships") }),
                            /* @__PURE__ */ e.jsx("option", { value: "flagged", children: r("Flagged for follow-up") }),
                            /* @__PURE__ */ e.jsx("option", { value: "all", children: r("All included pairs") })
                          ]
                        }
                      ),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          className: "gl-comp-global-layout",
                          "aria-label": r("Global compensation plot layout"),
                          title: r("Show one compressed gallery or organise channel pairs into labelled rows"),
                          value: Pe,
                          onChange: (s) => pa(s.currentTarget.value),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "matrix", children: r("Matrix: sources down, receivers across") }),
                            /* @__PURE__ */ e.jsx("option", { value: "compact", children: r("Compact gallery") }),
                            /* @__PURE__ */ e.jsx("option", { value: "source", children: r("Rows by source") }),
                            /* @__PURE__ */ e.jsx("option", { value: "receiver", children: r("Rows by receiver") })
                          ]
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          className: "gl-comp-global-search",
                          type: "search",
                          value: tt,
                          placeholder: r("Find channel…"),
                          "aria-label": r("Search global compensation pairs"),
                          onChange: (s) => ri(s.currentTarget.value)
                        }
                      ),
                      /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-global-size", children: [
                        /* @__PURE__ */ e.jsx("span", { className: "gl-sr-only", children: r("Plot size") }),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: "120",
                            max: "220",
                            step: "4",
                            value: lt,
                            "aria-label": r("Global compensation plot size"),
                            onChange: (s) => ga(Number(s.currentTarget.value))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("output", { children: r("{size}px", { size: lt }) })
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn gl-comp-global-export",
                          disabled: !(pe != null && pe.ready) || He.length === 0,
                          title: r("Export the currently filtered pairs as locked Original and Compensated comparison pages"),
                          onClick: () => mi(!0),
                          children: r("Export…")
                        }
                      ),
                      /* @__PURE__ */ e.jsx(
                        "span",
                        {
                          className: "gl-comp-global-count",
                          title: r("The Global gallery uses one fixed representative event set so every pair and both assay layers remain directly comparable."),
                          children: r("{pairs} pairs · {shown} / {total} events · {population}", {
                            pairs: He.length.toLocaleString(),
                            shown: Ns.length.toLocaleString(),
                            total: Se.toLocaleString(),
                            population: (ce == null ? void 0 : ce.name) ?? r("All Events")
                          })
                        }
                      )
                    ] }),
                    children: pe ? pe.ready ? He.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r("No pairs match the current filter. Choose another filter or clear the channel search.") }) : Pe === "compact" ? /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "gl-comp-global-gallery",
                        "data-event-signature": pe.dataset.eventSignature,
                        children: He.map((s) => Rs(s, pe.dataset))
                      }
                    ) : Pe === "matrix" && y ? /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        ref: Si,
                        className: "gl-comp-global-matrix",
                        "data-event-signature": pe.dataset.eventSignature,
                        "data-tile-size": ks,
                        role: "grid",
                        "aria-label": r("Compensation pairs arranged as the matrix"),
                        style: { gridTemplateColumns: `92px repeat(${y.receiverChannels.length}, ${ks}px)` },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-matrix-corner", children: [
                            /* @__PURE__ */ e.jsx("span", { children: r("Source ↓") }),
                            /* @__PURE__ */ e.jsx("span", { children: r("Receiver →") })
                          ] }),
                          y.receiverChannels.map((s, d) => /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-matrix-col", title: s.combined, children: [
                            /* @__PURE__ */ e.jsx("strong", { children: s.label }),
                            /* @__PURE__ */ e.jsx("small", { children: s.pnn })
                          ] }, `col-${d}`)),
                          y.sourceChannels.map((s, d) => /* @__PURE__ */ e.jsxs(T.Fragment, { children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-matrix-row", title: s.combined, children: [
                              /* @__PURE__ */ e.jsx("strong", { children: s.label }),
                              /* @__PURE__ */ e.jsx("small", { children: s.pnn })
                            ] }),
                            y.receiverChannels.map((b, N) => {
                              const E = Ua.get(`${d}:${N}`);
                              if (E) return Rs(E, pe.dataset, ks);
                              const R = y.sourceAxisKeys[d] === y.receiverAxisKeys[N];
                              return /* @__PURE__ */ e.jsx(
                                "div",
                                {
                                  className: `gl-comp-global-matrix-blank${R ? " is-diagonal" : ""}`,
                                  title: R ? r("{channel} into itself", { channel: s.label }) : r("{source} into {receiver}: not shown under the current filter", { source: s.label, receiver: b.label }),
                                  children: R ? /* @__PURE__ */ e.jsx("span", { children: s.label }) : null
                                },
                                `${d}:${N}`
                              );
                            })
                          ] }, `row-${d}`))
                        ]
                      }
                    ) : /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "gl-comp-global-groups",
                        "data-event-signature": pe.dataset.eventSignature,
                        "data-layout": Pe,
                        children: Ms.map((s) => /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-global-group", children: [
                          /* @__PURE__ */ e.jsxs("header", { children: [
                            /* @__PURE__ */ e.jsx("span", { children: r(Pe === "source" ? "Source channel" : "Receiver") }),
                            /* @__PURE__ */ e.jsx("strong", { title: s.channel.combined, children: s.channel.label }),
                            /* @__PURE__ */ e.jsx("small", { children: s.channel.pnn }),
                            /* @__PURE__ */ e.jsx("em", { children: r("{count} pairs", { count: s.pairs.length }) })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-group-plots", children: s.pairs.map((d) => Rs(d, pe.dataset)) })
                        ] }, s.channel.key))
                      }
                    ) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r(pe.reason) }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r("No matrix is available for the global inspector.") })
                  }
                ),
                st && zt(),
                st && Ut(() => cs(!1), !0)
              ]
            }
          ) : y && ye === "screen" && y.kind === "cytof" ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: "gl-comp-common-path",
              style: { gridTemplateColumns: `minmax(440px, 1fr) 8px ${xe}px` },
              children: [
                /* @__PURE__ */ e.jsx(
                  Cl,
                  {
                    state: Tn,
                    channelLabel: (s) => Xt(n, s).label,
                    populationName: (ce == null ? void 0 : ce.name) ?? null,
                    selected: te ? { source: te.split(_e)[0], receiver: te.split(_e)[1] } : null,
                    onSelect: (s, d) => {
                      L(null), ae(`${s}${_e}${d}`);
                    },
                    isStaged: (s, d) => me[`${s}${_e}${d}`] !== void 0,
                    canStage: !!F && !se,
                    pairInMatrix: (s, d) => !!F && F.scientific.matrix.sourceChannels.includes(s) && F.scientific.matrix.receiverChannels.includes(d),
                    onStage: (s) => {
                      for (const d of s) An(`${d.source}${_e}${d.receiver}`, d.value);
                    },
                    onRunAgain: () => Fa((s) => s + 1)
                  }
                ),
                zt(),
                Ut()
              ]
            }
          ) : y ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: "gl-comp-common-path",
              style: { gridTemplateColumns: `minmax(440px, 1fr) 8px ${xe}px` },
              children: [
                /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-attention gl-comp-attention-panel", "aria-labelledby": "comp-attention-heading", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-head", children: [
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("h3", { id: "comp-attention-heading", children: r("Flagged pairs") }),
                      /* @__PURE__ */ e.jsx("p", { children: r(y.kind === "cytof" ? "This is your follow-up queue. Every pair is read against the events in Check; flag a pair here to run exact sweeps, which change one coefficient at a time across four user-bounded values using the same frozen events." : "This is your follow-up queue. Suggestions are a population-scoped evidence screen, not a verdict and not automatically included. Exact sweeps change one coefficient at a time across four user-bounded values using the same frozen events.") })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-actions", children: [
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx("span", { children: r("Sweep workers") }),
                        /* @__PURE__ */ e.jsx(
                          "select",
                          {
                            "aria-label": r("Compensation sweep workers"),
                            value: hs,
                            disabled: Ie !== null || ze !== null,
                            onChange: (s) => ms(Number(s.currentTarget.value)),
                            children: Array.from({ length: Do }, (s, d) => d + 1).map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
                          }
                        )
                      ] }),
                      Ie ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", onClick: ur, children: r("Cancel sweep") }) : /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-btn",
                          disabled: !F || !_ || sn.length === 0 || Ts > 0 || se || ze !== null,
                          onClick: () => void cr(),
                          children: r("Run four-value sweeps ({count})", { count: sn.length })
                        }
                      )
                    ] })
                  ] }),
                  y.kind !== "cytof" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-scope", children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Suggestions computed for {population} from up to {count} frozen events.", {
                      population: (ce == null ? void 0 : ce.name) ?? r("All Events"),
                      count: Math.min(Se, rt.length).toLocaleString()
                    }) }),
                    /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-evidence-mode", children: [
                      /* @__PURE__ */ e.jsx("span", { children: r("Evidence mode") }),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          "aria-label": r("Compensation evidence mode"),
                          value: ln,
                          disabled: se || Ie !== null || ze !== null,
                          onChange: (s) => {
                            Ma(s.currentTarget.value), fs((d) => d + 1), gn({}), kn({}), De(null);
                          },
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "biological", children: r("Biological sample (conservative)") }),
                            /* @__PURE__ */ e.jsx("option", { value: "control", children: r("Single-stain / control") })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "gl-mini-btn",
                        disabled: se || Ie !== null || ze !== null,
                        onClick: () => {
                          fs((s) => s + 1), gn({}), kn({}), De(null), $e(!1), ue(
                            r(be.length === 1 ? "Recomputed compensation suggestions for {population}. {count} flagged pair was retained." : "Recomputed compensation suggestions for {population}. {count} flagged pairs were retained.", {
                              population: (ce == null ? void 0 : ce.name) ?? r("All Events"),
                              count: be.length
                            })
                          );
                        },
                        children: r("Recompute suggestions")
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("small", { children: [
                      r(ln === "biological" ? "Broad positive association is excluded because co-expression and cell size can mimic spill. High-tail shapes remain control-sensitive review prompts." : "Positive residual association may enter the shortlist only because you declared suitable control data."),
                      " ",
                      r("Sweep workers are separate from full-Apply workers.")
                    ] })
                  ] }),
                  y.kind === "cytof" && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-scope", children: /* @__PURE__ */ e.jsx("small", { children: r("Sweep workers are separate from full-Apply workers.") }) }),
                  Ie && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-sweep-progress", role: "status", "aria-live": "polite", children: [
                    /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, Ie.total), value: Ie.completed }),
                    /* @__PURE__ */ e.jsx("span", { children: r("{completed} / {total} exact candidate solves · {workers} workers", {
                      completed: Ie.completed,
                      total: Ie.total,
                      workers: hs
                    }) })
                  ] }),
                  ui && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "status", children: r(ui) }),
                  F ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-manual-followup", role: "group", "aria-label": r("Add compensation pair for follow-up"), children: [
                      /* @__PURE__ */ e.jsx("strong", { children: r("Add a pair") }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx("span", { children: r("Source channel") }),
                        /* @__PURE__ */ e.jsx(
                          Hi,
                          {
                            label: r("Follow-up source channel"),
                            value: Xe,
                            options: y.sourceAxisKeys.flatMap((s, d) => Ee.has(s) ? [{ value: s, label: je[d].combined }] : []),
                            onChange: (s) => {
                              ci(s), We === s && ps(y.receiverAxisKeys.find((d) => d !== s && Ee.has(d)) ?? "");
                            }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "→" }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx("span", { children: r("Receiver") }),
                        /* @__PURE__ */ e.jsx(
                          Hi,
                          {
                            label: r("Follow-up receiver channel"),
                            value: We,
                            options: y.receiverAxisKeys.flatMap((s, d) => s !== Xe && Ee.has(s) ? [{ value: s, label: ke[d].combined }] : []),
                            onChange: ps
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          disabled: !Xe || !We || Xe === We,
                          onClick: Ba,
                          children: r("Flag for follow-up")
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flagged-columns", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-section", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-section-head", children: /* @__PURE__ */ e.jsxs("div", { children: [
                          /* @__PURE__ */ e.jsx("h4", { children: r("Flagged by you ({count})", { count: sn.length }) }),
                          /* @__PURE__ */ e.jsx("span", { children: r("Only these pairs are included when you run sweeps.") })
                        ] }) }),
                        sn.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-empty", children: r("No pairs are flagged yet. Tick “Flag for follow-up” in the inspector, add a pair above, or accept a suggestion below.") }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-sweep-list", children: sn.map((s, d) => {
                          const b = $a[s.pairKey], N = La === s.pairKey, E = ct(s.pairKey, s.coefficient), R = Es(s.pairKey, s.coefficient);
                          return /* @__PURE__ */ e.jsxs("article", { className: `gl-comp-sweep-pair${te === s.pairKey ? " is-selected" : ""}`, children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-sweep-pair-head-row", children: [
                              /* @__PURE__ */ e.jsxs(
                                "button",
                                {
                                  type: "button",
                                  className: "gl-comp-sweep-pair-head",
                                  "aria-expanded": N,
                                  onClick: () => {
                                    ae(s.pairKey), it(N ? null : s.pairKey);
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-sweep-rank", children: d + 1 }),
                                    /* @__PURE__ */ e.jsxs("span", { children: [
                                      /* @__PURE__ */ e.jsxs("strong", { children: [
                                        s.source.label,
                                        " → ",
                                        s.receiver.label
                                      ] }),
                                      /* @__PURE__ */ e.jsxs("small", { children: [
                                        s.interaction && s.interaction !== "other" ? `${s.interaction} · ` : "",
                                        r("installed {value}%", { value: (s.coefficient * 100).toFixed(1) })
                                      ] })
                                    ] }),
                                    /* @__PURE__ */ e.jsx("span", { children: s.evidence.status === "ready" ? r("shift {shift} MAD · slope {slope}", {
                                      shift: ge(s.evidence.normalizedNegativeShift ?? 0, 3),
                                      slope: ge(s.evidence.residualSlope ?? 0, 4)
                                    }) : r("visual review · residual groups insufficient") }),
                                    /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(Gi, { open: N, size: 12 }) })
                                  ]
                                }
                              ),
                              /* @__PURE__ */ e.jsx("label", { className: "gl-comp-followup-list-toggle", title: r("Remove from follow-up queue"), children: /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: !0,
                                  "aria-label": r("Flag {source} to {receiver} for follow-up", {
                                    source: s.source.label,
                                    receiver: s.receiver.label
                                  }),
                                  onChange: (D) => dt(s.pairKey, D.currentTarget.checked)
                                }
                              ) })
                            ] }),
                            N && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-sweep-pair-body", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-inline-bounds", children: [
                                /* @__PURE__ */ e.jsx("span", { children: r("Four values across") }),
                                /* @__PURE__ */ e.jsxs("label", { children: [
                                  r("Lower (%)"),
                                  /* @__PURE__ */ e.jsx(Jn, { step: "0.1", value: R.lowerPercent, disabled: se || Ie !== null || ze !== null, onValueChange: (D) => Pt(s.pairKey, s.coefficient, "lowerPercent", D) })
                                ] }),
                                /* @__PURE__ */ e.jsx("span", { children: r("to") }),
                                /* @__PURE__ */ e.jsxs("label", { children: [
                                  r("Upper (%)"),
                                  /* @__PURE__ */ e.jsx(Jn, { step: "0.1", value: R.upperPercent, disabled: se || Ie !== null || ze !== null, onValueChange: (D) => Pt(s.pairKey, s.coefficient, "upperPercent", D) })
                                ] }),
                                E.error && /* @__PURE__ */ e.jsx("small", { children: r(E.error) })
                              ] }),
                              b ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-sweep-values", children: b.values.map((D) => /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  className: `gl-comp-sweep-value${D.isCurrent ? " is-current" : ""}${me[s.pairKey] === D.value ? " is-staged" : ""}`,
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      is,
                                      {
                                        title: `${D.isCurrent ? `${r("Current")} · ` : ""}${(D.value * 100).toFixed(2)}%`,
                                        panel: D.preview.compensated,
                                        preview: D.preview,
                                        sourceLabel: s.source.label,
                                        receiverLabel: s.receiver.label,
                                        minimumSize: 150,
                                        maximumSize: 230,
                                        densitySmoothing: jn
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("dl", { children: [
                                      /* @__PURE__ */ e.jsxs("div", { children: [
                                        /* @__PURE__ */ e.jsx("dt", { children: r("Shift") }),
                                        /* @__PURE__ */ e.jsx("dd", { children: r("{value} MAD", { value: ge(D.preview.evidence.normalizedNegativeShift ?? 0, 3) }) })
                                      ] }),
                                      /* @__PURE__ */ e.jsxs("div", { children: [
                                        /* @__PURE__ */ e.jsx("dt", { children: r("Slope") }),
                                        /* @__PURE__ */ e.jsx("dd", { children: ge(D.preview.evidence.residualSlope ?? 0, 4) })
                                      ] }),
                                      y.kind === "cytof" && /* @__PURE__ */ e.jsxs("div", { children: [
                                        /* @__PURE__ */ e.jsx("dt", { children: r("Receiver zero") }),
                                        /* @__PURE__ */ e.jsxs("dd", { children: [
                                          (D.preview.compensated.zeroPile.receiver / Math.max(1, D.preview.eventCount) * 100).toFixed(1),
                                          "%"
                                        ] })
                                      ] })
                                    ] }),
                                    /* @__PURE__ */ e.jsx(
                                      "button",
                                      {
                                        type: "button",
                                        className: "gl-mini-btn",
                                        disabled: se || D.isCurrent,
                                        onClick: () => An(s.pairKey, D.value),
                                        children: r(D.isCurrent ? "Installed" : me[s.pairKey] === D.value ? "Staged" : "Use this value")
                                      }
                                    )
                                  ]
                                },
                                `${s.pairKey}:${D.value}:${D.isCurrent}`
                              )) }) : /* @__PURE__ */ e.jsx("p", { children: r("Set or fast-preview the endpoints in the inspector, then run the four-value exact sweep. Panels use the same events and locked axes.") })
                            ] })
                          ] }, s.pairKey);
                        }) })
                      ] }),
                      y.kind !== "cytof" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-section gl-comp-suggestions", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-section-head", children: /* @__PURE__ */ e.jsxs("div", { children: [
                          /* @__PURE__ */ e.jsxs("h4", { children: [
                            r(ln === "biological" ? "Conservative suggestions" : "Control-data suggestions"),
                            " (",
                            Ge.items.length,
                            ")"
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { children: r("{evaluable} evaluable of {screened} screened pairs for {population}. Inspect before flagging.", {
                            evaluable: Ge.evaluableCount.toLocaleString(),
                            screened: Ge.screenedCount.toLocaleString(),
                            population: (ce == null ? void 0 : ce.name) ?? r("All Events")
                          }) })
                        ] }) }),
                        Ge.items.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-empty", children: r("No pair met the residual-screen evidence requirements. Manual flagging remains available.") }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-suggestion-list", children: Ge.items.map((s) => {
                          const d = qs(s, y.kind, ln);
                          return /* @__PURE__ */ e.jsxs("article", { className: Vn.has(s.pairKey) ? "is-flagged" : void 0, children: [
                            /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                onClick: () => ae(s.pairKey),
                                children: [
                                  /* @__PURE__ */ e.jsxs("strong", { children: [
                                    s.source.label,
                                    " → ",
                                    s.receiver.label
                                  ] }),
                                  /* @__PURE__ */ e.jsx("em", { className: `gl-comp-suggestion-badge is-${d.category}`, children: r(d.label) }),
                                  /* @__PURE__ */ e.jsxs("span", { children: [
                                    s.interaction && s.interaction !== "other" ? `${s.interaction} · ` : "",
                                    r("{coefficient}% · shift {shift} MAD · slope {slope}", {
                                      coefficient: (s.coefficient * 100).toFixed(1),
                                      shift: ge(s.evidence.normalizedNegativeShift ?? 0, 3),
                                      slope: ge(s.evidence.residualSlope ?? 0, 4)
                                    })
                                  ] })
                                ]
                              }
                            ),
                            /* @__PURE__ */ e.jsxs("label", { children: [
                              /* @__PURE__ */ e.jsx(
                                "input",
                                {
                                  type: "checkbox",
                                  checked: Vn.has(s.pairKey),
                                  "aria-label": r("Flag suggested {source} to {receiver} for follow-up", {
                                    source: s.source.label,
                                    receiver: s.receiver.label
                                  }),
                                  onChange: (b) => dt(s.pairKey, b.currentTarget.checked)
                                }
                              ),
                              /* @__PURE__ */ e.jsx("span", { children: r("Follow up") })
                            ] })
                          ] }, s.pairKey);
                        }) })
                      ] })
                    ] })
                  ] }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-empty", children: r("Install a profile-derived compensation layer before curating or sweeping pairs. The embedded FCS matrix remains inspectable in the Matrix view.") })
                ] }),
                zt(),
                Ut()
              ]
            }
          ) : /* @__PURE__ */ e.jsx("div", { className: "gl-tab-placeholder gl-comp-empty", children: /* @__PURE__ */ e.jsx("p", { children: r(U ? "The compensated assay is installed, but its numerical profile record is unavailable for matrix inspection." : n.instrument === "cytof" ? "No CyTOF compensation profile is installed for this sample." : "This sample has no compatible embedded compensation matrix or imported profile.") }) }),
          (y || U) && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-advanced", role: "group", "aria-label": r("Advanced compensation tools"), children: [
            ne.evidence && /* @__PURE__ */ e.jsxs("section", { id: "comp-drawer-evidence", role: "region", "aria-labelledby": "comp-drawer-evidence-button", className: "gl-comp-drawer-region", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Matrix evidence") }),
              U ? F ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-evidence-grid", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Profile ID") }),
                    /* @__PURE__ */ e.jsx("dd", { children: F.profileId })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Created") }),
                    /* @__PURE__ */ e.jsx("dd", { children: new Date(F.createdAt).toLocaleString() })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Matrix source") }),
                    /* @__PURE__ */ e.jsx("dd", { children: Xc(F, r) })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Orientation") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("Source rows → receiver columns") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Imported dimensions") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("{sources} sources × {receivers} receivers", {
                      sources: F.scientific.matrix.sourceChannels.length,
                      receivers: F.scientific.matrix.receiverChannels.length
                    }) })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Applied solve") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("{count} exact $PnN channels · {status}", {
                      count: U.includedPnns.length,
                      status: J.state
                    }) })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Matrix hash") }),
                    /* @__PURE__ */ e.jsxs("dd", { title: F.matrixHash, children: [
                      F.matrixHash.slice(0, 19),
                      "…"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Profile hash") }),
                    /* @__PURE__ */ e.jsxs("dd", { title: F.profileHash, children: [
                      F.profileHash.slice(0, 19),
                      "…"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Provenance") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r(((Ui = F.provenance) == null ? void 0 : Ui.sourceDescription) ?? "No additional source note supplied") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Estimation") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r(((Bi = F.provenance) == null ? void 0 : Bi.estimationMethod) ?? "Imported coefficients preserved exactly") })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-method-card", "aria-label": r("Installed compensation method"), children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Pipeline") }),
                    /* @__PURE__ */ e.jsx("strong", { children: r(F.scientific.kind === "cytof-spillover" ? "Original counts → NNLS → Compensated counts → arcsinh display" : "Original values → linear matrix inverse → Compensated values → display transform") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Solver") }),
                    /* @__PURE__ */ e.jsx("strong", { children: F.scientific.solverVersion }),
                    /* @__PURE__ */ e.jsx("small", { children: F.scientific.solverSettings.map(({ key: s, value: d }) => `${s}=${String(d)}`).join(" · ") })
                  ] })
                ] }),
                Qe && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-impact", "aria-label": r("Original versus Compensated preview"), children: [
                  /* @__PURE__ */ e.jsx("div", { className: "gl-comp-impact-head", children: /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("h4", { children: r("Original → Compensated impact") }),
                    /* @__PURE__ */ e.jsx("span", { children: r("Deterministic preview of {events} evenly spaced events across {channels} solve channels", {
                      events: Qe.previewEvents.toLocaleString(),
                      channels: U.includedPnns.length
                    }) })
                  ] }) }),
                  /* @__PURE__ */ e.jsxs("dl", { children: [
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Values changed") }),
                      /* @__PURE__ */ e.jsxs("dd", { children: [
                        Qe.changedValues.toLocaleString(),
                        " / ",
                        Qe.comparedValues.toLocaleString(),
                        " (",
                        Ae(Qe.changedValues / Qe.comparedValues, !1, 4),
                        ")"
                      ] })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Median |Δ|") }),
                      /* @__PURE__ */ e.jsx("dd", { children: ge(Qe.medianAbsoluteDelta, 5) })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Maximum |Δ|") }),
                      /* @__PURE__ */ e.jsx("dd", { children: ge(Qe.maxAbsoluteDelta, 5) })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Largest median shift") }),
                      /* @__PURE__ */ e.jsxs("dd", { title: Qe.mostChangedChannel, children: [
                        Qe.mostChangedChannel,
                        " · ",
                        ge(Qe.mostChangedChannelMedianDelta, 5)
                      ] })
                    ] }),
                    U.kind === "cytof-spillover" && /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Negative → zero") }),
                      /* @__PURE__ */ e.jsx("dd", { children: r("{count} preview values", { count: Qe.zeroedNegativeValues.toLocaleString() }) })
                    ] })
                  ] })
                ] })
              ] }) : /* @__PURE__ */ e.jsx("p", { children: r("{profile} · {method} · {count} exact $PnN channel bindings · {status}. The numerical profile record is not available in this live workspace state.", {
                profile: U.profileId,
                method: Dt,
                count: U.includedPnns.length,
                status: J.state
              }) }) : /* @__PURE__ */ e.jsx("p", { children: r("Embedded $SPILLOVER · {channels} matched channels · {warnings} coefficient warnings.", {
                channels: B.channels.length,
                warnings: Fs.length || r("no")
              }) })
            ] }),
            ne.review && /* @__PURE__ */ e.jsxs("section", { id: "comp-drawer-review", role: "region", "aria-labelledby": "comp-drawer-review-button", className: "gl-comp-drawer-region", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Review queue") }),
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-review-section", children: [
                /* @__PURE__ */ e.jsx("h4", { children: r("Matrix integrity") }),
                _t.length > 0 ? /* @__PURE__ */ e.jsx("ul", { children: _t.map((s) => /* @__PURE__ */ e.jsx("li", { children: r(s) }, s)) }) : /* @__PURE__ */ e.jsx("p", { children: r("No matrix-level items currently require review.") })
              ] }),
              J.state === "ready" && y && y.kind !== "cytof" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-review-section", children: [
                /* @__PURE__ */ e.jsx("h4", { children: r("Residual-evidence shortlist") }),
                /* @__PURE__ */ e.jsx("p", { children: r("Relative ranking of {screened}{candidateSuffix} non-zero or physically plausible pairs. It combines receiver-negative population shift, robust residual slope, upper-tail departure{zeroSuffix}.{modeNote} A high rank is a prompt to inspect, not proof that a coefficient is wrong.", {
                  screened: Ge.screenedCount.toLocaleString(),
                  candidateSuffix: Ge.candidateCount > Ge.screenedCount ? r(" of {count}", { count: Ge.candidateCount.toLocaleString() }) : "",
                  zeroSuffix: "",
                  modeNote: r(ln === "biological" ? " Broad positive association is excluded because biological co-expression and cell size can mimic spill." : " Positive residual association is enabled because control-data mode is active.")
                }) }),
                Ge.items.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-review-candidates", children: Ge.items.map((s) => /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => Di(s.sourceIndex, s.receiverIndex),
                    children: [
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        /* @__PURE__ */ e.jsxs("strong", { children: [
                          s.source.label,
                          " → ",
                          s.receiver.label
                        ] }),
                        /* @__PURE__ */ e.jsxs("small", { children: [
                          s.interaction && s.interaction !== "other" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                            s.interaction,
                            " · "
                          ] }) : null,
                          r("matrix {value}%", { value: (s.coefficient * 100).toFixed(1) })
                        ] })
                      ] }),
                      /* @__PURE__ */ e.jsxs("span", { children: [
                        r("shift {shift} MAD · slope {slope}", {
                          shift: ge(s.evidence.normalizedNegativeShift ?? 0, 3),
                          slope: ge(s.evidence.residualSlope ?? 0, 4)
                        }),
                        y.kind === "cytof" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                          " ",
                          r("· zero Δ {value} pp", { value: `${s.evidence.receiverZeroDeltaFraction >= 0 ? "+" : ""}${(s.evidence.receiverZeroDeltaFraction * 100).toFixed(1)}` })
                        ] }) : null
                      ] })
                    ]
                  },
                  s.pairKey
                )) }) : /* @__PURE__ */ e.jsx("p", { children: r("No pair had enough source-high, source-low, and receiver-negative events for this conservative screen. Visual inspection remains available from the matrix.") })
              ] })
            ] })
          ] }),
          Pa && y && /* @__PURE__ */ e.jsx(
            ra,
            {
              profileLabel: (F == null ? void 0 : F.name) ?? (X ? "SCE_spillover" : "embedded_FCS"),
              installedLabel: r(
                F ? "Installed matrix" : X ? "SCE spillover matrix" : "Embedded FCS matrix"
              ),
              installedMatrix: {
                ...Ot,
                matrix: y.matrix
              },
              workingMatrix: Wa,
              pendingEditCount: Object.keys(me).length,
              onClose: () => hi(!1)
            }
          ),
          Oa && /* @__PURE__ */ e.jsx(
            Dl,
            {
              sampleName: t,
              populationName: (ce == null ? void 0 : ce.name) ?? r("All Events"),
              filterLabel: Ci,
              pairCount: Ni.length,
              onExport: pr,
              onClose: () => mi(!1)
            }
          )
        ] })
      ]
    }
  ) }) }) }) : /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "gl-tab-panel gl-tab-fill gl-compensation-tab",
      style: { display: "none" },
      "aria-hidden": "true",
      "data-compensation-dormant": "true"
    }
  );
}
function Qc(n, t) {
  const i = n.visible !== !1, o = t.visible !== !1;
  return i || o ? !1 : n.sample === t.sample && n.stateKey === t.stateKey;
}
const nd = T.memo(Zc, Qc);
export {
  nd as CompensationTab
};
