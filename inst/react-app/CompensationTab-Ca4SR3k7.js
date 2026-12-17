import { u as Oe, r as T, j as e, D as Js, a as fr, l as gr, s as xr, z as vr, f as br, M as Bo, q as en, b as Ve, c as Yt, i as Vo, d as os, e as Pn, m as nt, g as yr, n as Wo, h as qo, k as jr, o as Go, p as wr, t as Ae, v as Ho, w as ge, x as ei, y as Nr, S as Cr, A as Sr, B as Mr, C as Vi, E as Wi, F as qi, G as Le, H as kr, I as Er, J as Tr, T as Ar, K as Fr, L as Ir, N as Gi, O as $r, P as Rr, Q as Hi, R as Bs, U as Rs, V as Xi, W as Yi, X as Lr, Y as Pr, Z as Or, _ as _r, $ as Dr, a0 as Kr } from "./embed-BYRrHXDg.js";
import { F as Vs, e as Zi, c as zr, h as Ur, a as Qi, f as Vt, s as Br, t as Ls } from "./spilloverEstimate-BZCGOGzw.js";
function yt(n) {
  const t = n.trim().normalize("NFC"), o = t.match(/^([A-Z][a-z]?)(\d{2,3})(?:Di)?(?:$|[_\s(\-])/);
  if (o)
    return { element: o[1], mass: Number(o[2]) };
  const i = t.match(/^(\d{2,3})([A-Z][a-z]?)(?:Di)?(?:$|[_\s(\-])/);
  return i ? { element: i[2], mass: Number(i[1]) } : null;
}
function Ji(n) {
  return n.map((t, o) => ({ channel: t, index: o, isotope: yt(t) })).sort((t, o) => t.isotope && o.isotope ? t.isotope.mass - o.isotope.mass || t.isotope.element.localeCompare(o.isotope.element) || t.index - o.index : t.isotope ? -1 : o.isotope ? 1 : t.index - o.index).map(({ index: t }) => t);
}
function Vr(n) {
  const t = Ji(n.sourceChannels), o = Ji(n.receiverChannels);
  return {
    sourceChannels: t.map((i) => n.sourceChannels[i]),
    receiverChannels: o.map((i) => n.receiverChannels[i]),
    matrix: t.map(
      (i) => o.map((a) => n.matrix[i][a])
    )
  };
}
function et(n, t) {
  if (n === t) return "self";
  const o = yt(n), i = yt(t);
  if (!o || !i) return "other";
  const a = i.mass - o.mass;
  return o.element === i.element ? a === -1 ? "M-1" : a === 1 ? "M+1" : "same-element" : a === -1 ? "M-1" : a === 1 ? "M+1" : a === 16 ? "oxide (+16)" : "other";
}
function Zt(n, t) {
  const o = n.index(t);
  if (o !== void 0) return o;
  const i = n.channels.findIndex((a) => a.pnn === t);
  return i < 0 ? void 0 : i;
}
function Cn(n, t, o) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError("Compensation event count must be a non-negative safe integer.");
  if (!Number.isSafeInteger(t) || t <= 0)
    throw new RangeError("Compensation preview size must be a positive safe integer.");
  if (o && o.length !== n)
    throw new RangeError("Compensation population mask length does not match the sample.");
  const i = o ? o.reduce((p, h) => p + (h ? 1 : 0), 0) : n, a = Math.min(i, t), l = new Uint32Array(a);
  if (a === 0) return l;
  if (!o) {
    if (a === 1) return l;
    for (let p = 0; p < a; p++)
      l[p] = Math.floor(p * (n - 1) / (a - 1));
    return l;
  }
  const c = Array.from({ length: a }, (p, h) => a === 1 ? 0 : Math.floor(h * (i - 1) / (a - 1)));
  let m = 0, u = 0;
  for (let p = 0; p < n && u < a; p++)
    o[p] && (m === c[u] && (l[u++] = p), m++);
  return l;
}
function On(n, t) {
  if (n.length === 0) return 0;
  const o = Math.max(0, Math.min(1, t)) * (n.length - 1), i = Math.floor(o), a = Math.ceil(o);
  return i === a ? n[i] : n[i] + (n[a] - n[i]) * (o - i);
}
function Qt(n) {
  const t = n.filter(Number.isFinite).sort((l, c) => l - c);
  if (t.length === 0) return [-1, 1];
  let o = On(t, 2e-3), i = On(t, 0.998);
  if (!(i > o)) {
    const l = Number.isFinite(o) ? o : 0, c = Math.max(1, Math.abs(l) * 0.05);
    return [l - c, l + c];
  }
  const a = (i - o) * 0.035;
  return o -= a, i += a, [o, i];
}
function rn(n) {
  if (n.length === 0) return Number.NaN;
  const t = [...n].sort((o, i) => o - i);
  return On(t, 0.5);
}
function Jt(n) {
  if (n.length === 0) return Number.NaN;
  const t = rn(n), o = rn(n.map((c) => Math.abs(c - t))) * 1.4826;
  if (Number.isFinite(o) && o > 0) return o;
  const i = n.reduce((c, m) => c + m, 0) / n.length, a = n.reduce((c, m) => c + (m - i) ** 2, 0) / Math.max(1, n.length - 1), l = Math.sqrt(a);
  return Number.isFinite(l) && l > 0 ? l : 1e-12;
}
function Ws(n, t, o = 12) {
  if (n.length !== t.length || n.length < o * 8) return null;
  const i = Array.from({ length: n.length }, (m, u) => u).sort((m, u) => n[m] - n[u]), a = [];
  for (let m = 0; m < o; m++) {
    const u = Math.floor(m * i.length / o), p = Math.floor((m + 1) * i.length / o), h = i.slice(u, p);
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
  const o = Array.from({ length: n.length }, (v, O) => O).filter((v) => Number.isFinite(n[v]) && Number.isFinite(t[v])).sort((v, O) => n[v] - n[O]);
  if (o.length < 120) return { excessMad: null, slopeDeltaMad: null };
  const i = Math.max(96, Math.floor(o.length * 0.8)), a = Math.min(o.length - 24, Math.floor(o.length * 0.9)), l = o.slice(0, i), c = o.slice(a);
  if (l.length < 96 || c.length < 24)
    return { excessMad: null, slopeDeltaMad: null };
  const m = l.map((v) => n[v]), u = l.map((v) => t[v]), p = Ws(m, u, 10);
  if (p === null) return { excessMad: null, slopeDeltaMad: null };
  const h = rn(l.map((v) => t[v] - p * n[v])), w = l.map((v) => t[v] - (h + p * n[v])), C = Math.max(
    Jt(w),
    Jt(u) * 0.05,
    1e-12
  ), f = c.map((v) => t[v] - (h + p * n[v])).sort((v, O) => v - O), M = On(f, 0.75) / C, j = o.slice(Math.floor(o.length * 0.75)), S = j.map((v) => n[v]), k = j.map((v) => t[v]), A = Ws(S, k, 4), P = On(S, 0.9) - On(S, 0.1), g = A === null || !(P > 0) ? null : (A - p) * P / C;
  return {
    excessMad: Number.isFinite(M) ? M : null,
    slopeDeltaMad: Number.isFinite(g) ? g : null
  };
}
function Xo(n, t, o, i, a, l) {
  const c = o.length, m = Wr(o, i), u = Math.min(50, Math.max(12, Math.floor(c * 0.01))), p = (x = 0, z = 0, G = 0) => ({
    status: "insufficient",
    sourceLowEvents: x,
    sourceHighEvents: z,
    destinationNegativeEvents: G,
    normalizedNegativeShift: null,
    residualSlope: null,
    upperTailExcessMad: m.excessMad,
    upperTailSlopeDeltaMad: m.slopeDeltaMad,
    receiverZeroDeltaFraction: c > 0 ? (l - a) / c : 0
  });
  if (c < u * 3) return p();
  const h = [...o].sort((x, z) => x - z), w = On(h, 0.25), C = o.flatMap((x, z) => x <= w ? [z] : []);
  if (C.length < u) return p(C.length);
  const f = C.map((x) => o[x]), M = rn(f), j = Jt(f);
  let S = o.flatMap((x, z) => x >= M + 3 * j ? [z] : []);
  if (S.length < u && (S = Array.from({ length: c }, (x, z) => z).sort((x, z) => o[z] - o[x]).slice(0, u)), S.length < u) return p(C.length, S.length);
  const k = C.map((x) => i[x]), A = rn(k), P = Jt(k), g = A + 5 * P, v = i.flatMap((x, z) => x <= g ? [z] : []), O = new Set(v), _ = C.filter((x) => O.has(x)), R = S.filter((x) => O.has(x));
  if (_.length < u || R.length < u)
    return p(C.length, S.length, v.length);
  const V = (rn(R.map((x) => i[x])) - rn(_.map((x) => i[x]))) / P, H = v.map((x) => n[x]), F = v.map((x) => t[x]);
  return {
    status: "ready",
    sourceLowEvents: C.length,
    sourceHighEvents: S.length,
    destinationNegativeEvents: v.length,
    normalizedNegativeShift: Number.isFinite(V) ? V : null,
    residualSlope: Ws(H, F),
    upperTailExcessMad: m.excessMad,
    upperTailSlopeDeltaMad: m.slopeDeltaMad,
    receiverZeroDeltaFraction: c > 0 ? (l - a) / c : 0
  };
}
function es(n, t, o, i, a, l) {
  let c = 0, m = 0, u = 0;
  for (let p = 0; p < o.length; p++) {
    const h = Math.abs(o[p]) <= 1e-12, w = Math.abs(i[p]) <= 1e-12;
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
function Ps(n, t, o, i = {}) {
  var x;
  if (n.compensatedLayerStatus().state !== "ready")
    return { ready: !1, reason: "Apply compensation to compare Original and Compensated data." };
  const l = Zt(n, t), c = Zt(n, o);
  if (l === void 0 || c === void 0)
    return {
      ready: !1,
      reason: "This matrix pair is not present in the FCS file, so a data biplot cannot be drawn."
    };
  if (n.fcs.nEvents === 0)
    return { ready: !1, reason: "This sample contains no events." };
  const m = ((x = i.fixedEventIndices) == null ? void 0 : x.slice()) ?? Cn(
    n.fcs.nEvents,
    i.maxEvents ?? 15e3,
    i.eventMask
  );
  for (const z of m)
    if (z >= n.fcs.nEvents || i.eventMask && !i.eventMask[z])
      return { ready: !1, reason: "The frozen compensation event selection is no longer valid." };
  const u = n.channels[l].key, p = n.channels[c].key, h = n.originalColumnData(l), w = n.originalColumnData(c), C = n.compensatedColumnData(l), f = n.compensatedColumnData(c), M = [], j = [], S = [], k = [], A = [], P = [], g = [], v = [];
  for (const z of m) {
    const G = n.rawToDisplay(u, h[z]), q = n.rawToDisplay(p, w[z]), Y = n.rawToDisplay(u, C[z]), r = n.rawToDisplay(p, f[z]);
    [G, q, Y, r].every(Number.isFinite) && (M.push(G), j.push(q), S.push(h[z]), k.push(w[z]), A.push(Y), P.push(r), g.push(C[z]), v.push(f[z]));
  }
  const O = Qt([...M, ...A]), _ = Qt([...j, ...P]), R = n.channelTicks(l, [O[0], O[1]]), V = n.channelTicks(c, [_[0], _[1]]), H = es(
    M,
    j,
    S,
    k,
    O,
    _
  ), F = es(
    A,
    P,
    g,
    v,
    O,
    _
  );
  return {
    ready: !0,
    preview: {
      eventCount: M.length,
      totalEvents: i.eventMask ? i.eligibleEventCount ?? i.eventMask.reduce((z, G) => z + (G ? 1 : 0), 0) : n.fcs.nEvents,
      xRange: O,
      yRange: _,
      xTicks: R,
      yTicks: V,
      original: H,
      compensated: F,
      evidence: Xo(
        g,
        v,
        A,
        P,
        H.zeroPile.receiver,
        F.zeroPile.receiver
      )
    }
  };
}
function Os(n, t, o, i, a, l, c = {}) {
  const m = Zt(n, t), u = Zt(n, o);
  if (m === void 0 || u === void 0)
    return {
      ready: !1,
      reason: "This matrix pair is not present in the FCS file, so a data biplot cannot be drawn."
    };
  if (a.length !== i.length || l.length !== i.length)
    return { ready: !1, reason: "The solved compensation preview does not match the frozen event selection." };
  const p = n.channels[m].key, h = n.channels[u].key, w = n.originalColumnData(m), C = n.originalColumnData(u), f = [], M = [], j = [], S = [], k = [], A = [], P = [], g = [];
  for (let F = 0; F < i.length; F++) {
    const x = i[F];
    if (x >= n.fcs.nEvents)
      return { ready: !1, reason: "The frozen compensation event selection is no longer valid." };
    const z = w[x], G = C[x], q = a[F], Y = l[F], r = n.rawToDisplay(p, z), xe = n.rawToDisplay(h, G), J = n.rawToDisplay(p, q), W = n.rawToDisplay(h, Y);
    [z, G, q, Y, r, xe, J, W].every(Number.isFinite) && (f.push(r), M.push(xe), j.push(z), S.push(G), k.push(J), A.push(W), P.push(q), g.push(Y));
  }
  const v = c.xRange ?? Qt([...f, ...k]), O = c.yRange ?? Qt([...M, ...A]), _ = n.channelTicks(m, [v[0], v[1]]), R = n.channelTicks(u, [O[0], O[1]]), V = es(f, M, j, S, v, O), H = es(k, A, P, g, v, O);
  return {
    ready: !0,
    preview: {
      eventCount: f.length,
      totalEvents: c.totalEvents ?? n.fcs.nEvents,
      xRange: v,
      yRange: O,
      xTicks: _,
      yTicks: R,
      original: V,
      compensated: H,
      evidence: Xo(
        P,
        g,
        k,
        A,
        V.zeroPile.receiver,
        H.zeroPile.receiver
      )
    }
  };
}
const eo = 0.5, qr = 0.01, Gr = 1e-4, Hr = 0.05, Xr = 3, Yr = 1, Zr = 5;
function Yo(n, t) {
  const o = n.evidence.normalizedNegativeShift ?? 0, i = n.evidence.residualSlope ?? 0, a = Math.max(0, n.evidence.upperTailExcessMad ?? 0), l = Math.max(0, n.evidence.upperTailSlopeDeltaMad ?? 0), c = Math.abs(n.coefficient), m = Math.max(
    Gr,
    c * Hr
  );
  return {
    negativeShift: Math.max(0, -o),
    negativeSlope: Math.max(0, -i),
    zeroDelta: t === "cytof" ? Math.max(0, n.evidence.receiverZeroDeltaFraction) : 0,
    positiveShift: Math.max(0, o),
    positiveSlope: Math.max(0, i),
    upperTailExcess: a,
    upperTailSlopeDelta: l,
    hasNegativeShift: o <= -eo,
    hasNegativeSlope: i <= -m,
    hasNewZeroPile: t === "cytof" && n.evidence.receiverZeroDeltaFraction >= qr,
    hasPositiveShift: o >= eo,
    hasPositiveSlope: i >= m,
    hasHighTailCurve: a >= Xr && (l >= Yr || a >= Zr)
  };
}
function Qr(n) {
  return Number(n.hasNegativeShift) + Number(n.hasNegativeSlope) + Number(n.hasNewZeroPile) > 1 ? "multiple-overcompensation-signals" : n.hasNewZeroPile ? "new-zero-pile" : n.hasNegativeShift ? "negative-receiver-shift" : "negative-residual-slope";
}
function qs(n, t, o = "biological") {
  const i = Yo(n, t), a = i.hasNegativeShift || i.hasNegativeSlope || i.hasNewZeroPile, l = i.hasPositiveShift || i.hasPositiveSlope, c = i.hasHighTailCurve || o === "control" && l;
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
    reason: Qr(i),
    automaticFollowup: !0
  } : i.hasHighTailCurve ? o === "control" ? {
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
  } : l ? o === "control" ? {
    category: "undercompensation-like",
    label: "Undercompensation-like · control",
    detail: "Positive source-associated residual signal is present. This interpretation is valid only because control-data mode was selected.",
    reason: Number(i.hasPositiveShift) + Number(i.hasPositiveSlope) > 1 ? "multiple-undercompensation-signals" : "positive-residual-control",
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
  const o = t.filter((a) => Number.isFinite(a) && a > 0).sort((a, l) => a - l);
  if (o.length === 0) return 0;
  let i = 0;
  for (const a of o)
    if (a <= n) i++;
    else break;
  return i / o.length;
}
function Jr(n, t, o = "biological") {
  const i = n.map((M) => ({
    ...Yo(M, t),
    coefficient: Math.abs(M.coefficient)
  })), a = (M) => i.map((j) => typeof j[M] == "number" ? j[M] : 0), l = a("negativeShift"), c = a("negativeSlope"), m = a("zeroDelta"), u = a("positiveShift"), p = a("positiveSlope"), h = a("upperTailExcess"), w = a("upperTailSlopeDelta"), C = a("coefficient"), f = n.flatMap((M, j) => {
    const S = qs(M, t, o);
    if (!S.automaticFollowup || S.reason === null) return [];
    const k = i[j], A = 0.22 * Nn(k.negativeShift, l) + 0.13 * Nn(k.negativeSlope, c) + 0.14 * Nn(k.zeroDelta, m) + (o === "control" ? 0.13 * Nn(k.positiveShift, u) : 0) + (o === "control" ? 0.08 * Nn(k.positiveSlope, p) : 0) + 0.12 * Nn(k.upperTailExcess, h) + 0.08 * Nn(k.upperTailSlopeDelta, w) + 0.05 * Nn(k.coefficient, C) + 0.05 * Math.max(0, Math.min(1, M.physicalPrior));
    return [{
      index: j,
      relativePriority: A,
      reason: S.reason,
      category: S.category
    }];
  });
  return Object.freeze(f.sort((M, j) => j.relativePriority - M.relativePriority || M.index - j.index));
}
const vt = 0.25, el = 0.1, Zo = 0.607, nl = 500, tl = 60, sl = 3e3, il = [0.5, 0.75, 0.875, 0.9375, 0.96875, 0.984375, 0.9921875, 0.9995], ol = 4;
function al(n, t) {
  const o = new Float64Array(t.length);
  for (let i = 0; i < t.length; i++) o[i] = n[t[i]];
  return o.sort();
}
function Gs(n, t) {
  if (n.length === 0) return Number.NaN;
  const o = Math.max(0, Math.min(1, t)) * (n.length - 1), i = Math.floor(o), a = Math.ceil(o);
  return n[i] + (n[a] - n[i]) * (o - i);
}
function rl(n) {
  const t = n.length;
  if (t < nl) return { usable: !1, reason: "few-events" };
  const o = new Uint32Array(t);
  for (let u = 0; u < t; u++) o[u] = u;
  o.sort((u, p) => n[u] - n[p]);
  const i = [];
  let a = 0;
  for (const u of il) {
    const p = Math.min(t, Math.round(u * t));
    p > a && i.push([a, p]), a = p;
  }
  for (; i.length > 1 && i[i.length - 1][1] - i[i.length - 1][0] < tl; ) {
    const u = i.pop();
    i[i.length - 1][1] = u[1];
  }
  if (i.length < ol) return { usable: !1, reason: "few-events" };
  const l = [], c = new Float64Array(i.length);
  i.forEach(([u, p], h) => {
    const w = p - u, C = Math.min(w, sl), f = new Uint32Array(C);
    for (let M = 0; M < C; M++)
      f[M] = o[u + (C === w ? M : Math.floor(M * w / C))];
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
  let o = 1.000000000190015, i = n;
  for (const l of t) o += l / ++i;
  const a = n + 5.5;
  return (n + 0.5) * Math.log(a) - a + Math.log(2.5066282746310007 * o / n);
}
function cl(n, t) {
  if (n < 0) return 0;
  if (!(t > 0)) return 1;
  const o = Math.floor(n), i = n - o, a = Math.max(0, Math.floor(t - 12 * Math.sqrt(t) - 12));
  if (o + 1 < a) return 0;
  let l = 0, c = a * Math.log(t) - t - ll(a + 1);
  for (let m = a; m <= o + 1; m++) {
    const u = Math.exp(c);
    l += m <= o ? u : u * i, c += Math.log(t) - Math.log(m + 1);
  }
  return Math.min(1, l);
}
function dl(n, t) {
  const o = Math.max(0, n);
  let i = 0, a = o + 12 * Math.sqrt(o + 1) + 20;
  for (let l = 0; l < 60; l++) {
    const c = (i + a) / 2;
    cl(o, c) > t ? i = c : a = c;
  }
  return (i + a) / 2;
}
function ul(n, t) {
  const o = n.map((l, c) => c).sort((l, c) => n[l] - n[c]), i = t.reduce((l, c) => l + c, 0);
  let a = 0;
  for (const l of o)
    if (a += t[l], a >= i / 2) return n[l];
  return Number.NaN;
}
const hl = 3;
function no(n, t, o) {
  const i = n.groups.length, a = new Float64Array(i), l = new Float64Array(i);
  let c = 0, m = 0;
  for (let u = 0; u < i; u++) {
    const p = n.groups[u], h = p.length, w = n.centres[u], C = new Float64Array(h);
    for (let A = 0; A < h; A++) {
      const P = p[A];
      C[A] = t[P] - o * (n.values[P] - w);
    }
    C.sort(), a[u] = Gs(C, vt);
    const f = vt * (h - 1), M = 1.96 * Math.sqrt(h * vt * (1 - vt)), j = C[Math.max(0, Math.floor(f - M))], S = C[Math.min(h - 1, Math.ceil(f + M))];
    l[u] = Math.max((S - j) / 3.92, 1 / Math.sqrt(h));
    const k = a[u] - Gs(C, el);
    u === 0 && (c = k / Zo), u === i - 1 && (m = k);
  }
  return { floors: a, sigmas: l, referenceSpread: c, topWidth: m };
}
function to(n, { floors: t, sigmas: o }) {
  const i = [], a = [];
  for (let l = 0; l < t.length; l++)
    for (let c = l + 1; c < t.length; c++) {
      const m = n.centres[c] - n.centres[l];
      m > 0 && (i.push((t[c] - t[l]) / m), a.push(m / Math.hypot(o[l], o[c])));
    }
  return ul(i, a);
}
function ml(n, t) {
  const o = n.groups.length;
  let i = no(n, t, 0), a = to(n, i);
  for (let R = 0; R < hl; R++) {
    i = no(n, t, a);
    const V = to(n, i), H = Math.abs(V - a) <= 1e-6 + 1e-3 * Math.abs(a);
    if (a = V, H) break;
  }
  const { floors: l, sigmas: c, referenceSpread: m, topWidth: u } = i;
  let p = 0, h = 0, w = 0;
  for (let R = 0; R < o; R++) {
    const V = 1 / c[R] ** 2;
    p += V, h += V * n.centres[R], w += V * l[R];
  }
  const C = h / p, f = w / p;
  let M = 0, j = 0;
  for (let R = 0; R < o; R++) {
    const V = 1 / c[R] ** 2;
    M += V * (n.centres[R] - C) ** 2, j += V * (n.centres[R] - C) * (l[R] - f);
  }
  const S = M > 0 ? j / M : 0;
  let k = 0;
  for (let R = 0; R < o; R++) {
    const V = l[R] - (f + S * (n.centres[R] - C));
    k += (V / c[R]) ** 2;
  }
  const A = k / Math.max(1, o - 2), P = M > 0 ? Math.sqrt(Math.max(1, A) / M) : Number.POSITIVE_INFINITY, g = Math.max(0, a * n.span), v = dl(g, vt), O = v / n.span + 1.96 * P, _ = Zo * Math.sqrt(m ** 2 + Math.max(1, v));
  return {
    slope: a,
    standardError: P,
    upperBound: O,
    referenceFloor: l[0],
    referenceSpread: m,
    tightness: u / _,
    misfit: A,
    span: n.span,
    groupCount: o,
    points: Array.from(l, (R, V) => ({ source: n.centres[V], floor: R }))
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
  "too-dim": 3
};
function pl(n) {
  var l;
  const t = ((l = n.marker) == null ? void 0 : l.trim()) ?? "";
  if (t === "" || t === n.pnn) return !0;
  const o = yt(n.pnn), i = yt(t);
  return !o || !i || o.element !== i.element || o.mass !== i.mass ? !1 : t.replace(String(i.mass), "").replace(i.element, "").replace(/Di\b/, "").replace(/[\s_()\-]/g, "") === "";
}
function Jo(n, t, o) {
  const i = new Map(t.sourceChannels.map((m, u) => [m, u])), a = new Map(t.receiverChannels.map((m, u) => [m, u])), l = (m, u) => {
    var C;
    const p = i.get(m), h = a.get(u);
    if (p === void 0 || h === void 0) return 0;
    const w = (C = t.matrix[p]) == null ? void 0 : C[h];
    return Number.isFinite(w) ? w : 0;
  }, c = new Set(n.channels.map((m) => m.pnn));
  return {
    data: n,
    settings: o,
    coefficient: l,
    sources: t.sourceChannels.filter((m) => c.has(m)),
    receivers: t.receiverChannels.filter((m) => c.has(m)),
    unlabelled: new Set(n.channels.filter(pl).map((m) => m.pnn)),
    spillIn: /* @__PURE__ */ new Map(),
    own: /* @__PURE__ */ new Map(),
    emitters: t.sourceChannels.filter((m) => c.has(m))
  };
}
function as(n, t) {
  const o = n.own.get(t);
  if (o) return o;
  const i = n.data.values(t);
  if (!i) return null;
  const a = Float64Array.from(i);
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
  const o = n.spillIn.get(t);
  if (o) return o;
  const i = new Float64Array(n.data.eventCount);
  for (const a of n.emitters) {
    if (a === t) continue;
    const l = n.coefficient(a, t);
    if (!(l > 0)) continue;
    const c = as(n, a);
    if (c)
      for (let m = 0; m < i.length; m++) i[m] += l * c[m];
  }
  return n.spillIn.set(t, i), i;
}
function fl(n, t, o, i) {
  const a = Math.max(0, o.slope - 1.96 * o.standardError), l = i.minimumCounts / o.span, c = { floorLower: a, detectionLimit: l, upperBoundReason: null };
  if (n - o.upperBound > i.absoluteMargin && n > o.upperBound * i.ratioMargin && n >= l) return { ...c, verdict: "above-data" };
  if (a - n > i.absoluteMargin && a > n * i.ratioMargin && a - n >= l) {
    const w = t !== "other" && t !== "self" ? o.slope > i.plausibleMaximum ? "above-plausible" : o.tightness > i.tightnessLimit ? "wide-floor" : null : "no-physical-route";
    return w ? { ...c, verdict: "upper-bound-only", upperBoundReason: w } : { ...c, verdict: "below-floor" };
  }
  return (n > 0 ? n < l : l > i.dimLimit) ? { ...c, verdict: "too-dim" } : o.upperBound > i.plausibleMaximum && n <= i.plausibleMaximum ? { ...c, verdict: "upper-bound-only", upperBoundReason: "loose-bound" } : { ...c, verdict: "consistent" };
}
function gl(n, t, o, i) {
  const { data: a, settings: l } = n, c = as(n, t), m = [], u = new Float64Array(a.eventCount);
  for (const p of n.receivers) {
    if (p === t || i && !i(t, p)) continue;
    const h = n.coefficient(t, p), w = et(t, p), C = w !== "other" && w !== "self";
    if (l.pairs === "physical" && !C && !(h > 0)) continue;
    const f = a.values(p);
    if (!f) continue;
    const M = ea(n, p);
    for (let A = 0; A < u.length; A++)
      u[A] = f[A] - M[A] + h * c[A];
    const j = ml(o, u), S = fl(h, w, j, l), k = Math.max(1, j.referenceSpread);
    m.push({
      source: t,
      receiver: p,
      coefficient: h,
      interaction: w,
      receiverUnlabelled: n.unlabelled.has(p),
      floor: j,
      ...S,
      impact: S.verdict === "above-data" ? (h - j.upperBound) * j.span / k : S.verdict === "below-floor" || S.verdict === "upper-bound-only" ? (j.slope - h) * j.span / k : 0
    });
  }
  return m;
}
function xl(n, t) {
  const o = n.flatMap((p) => p.interaction !== "oxide (+16)" || !(p.coefficient > 0) || !p.floor ? [] : p.coefficient < (p.detectionLimit ?? 1 / 0) ? [] : p.floor.tightness > t.tightnessLimit ? [] : p.floor.slope > t.plausibleMaximum ? [] : [{ source: p.source, receiver: p.receiver, ratio: p.floor.slope / p.coefficient }]);
  if (o.length === 0) return null;
  const i = o.map((p) => p.ratio).sort((p, h) => p - h), a = i.length / 2, l = i.length % 2 === 1 ? i[Math.floor(a)] : (i[a - 1] + i[a]) / 2, c = i[0], m = i[i.length - 1], u = c > t.ratioMargin || m < 1 / t.ratioMargin;
  return {
    pairs: o,
    ratio: l,
    lowestRatio: c,
    highestRatio: m,
    shared: o.length >= 2 && u && c > 0 && m / c <= 1.5
  };
}
function vl(n, t, o = {}, i = {}) {
  const a = { ...Qo, ...o }, l = Jo(n, t, a), c = i.only, m = c ? { ...l, sources: l.sources.filter((w) => l.receivers.some((C) => c(w, C))) } : l, u = [], p = [];
  let h = 0;
  return {
    stepCount: m.sources.length,
    step() {
      if (h >= m.sources.length) return !1;
      const w = m.sources[h++], C = rl(as(m, w));
      return C.usable ? u.push(...gl(m, w, C.source, c)) : p.push({ source: w, reason: C.reason }), h < m.sources.length;
    },
    result() {
      return {
        pairs: [...u].sort((C, f) => so[C.verdict] - so[f.verdict] || f.impact - C.impact || f.coefficient - C.coefficient),
        oxide: xl(u, a),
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
function bl(n, t, o, i) {
  const a = Jo(n, t, Qo), l = as(a, o), c = n.values(i);
  if (!l || !c) return null;
  const m = ea(a, i), u = a.coefficient(o, i), p = new Float64Array(n.eventCount);
  for (let h = 0; h < p.length; h++)
    p[h] = c[h] - m[h] + u * l[h];
  return { source: l, receiver: p };
}
const Wt = 300, Xn = 230, Te = { left: 38, right: 8, top: 8, bottom: 30 }, ta = 5, yl = 3500, jl = 1500, io = [0, 10, 100, 1e3, 1e4, 1e5], In = (n) => Math.asinh(n / ta);
function oo(n) {
  return n >= 1e3 ? `${n / 1e3}k` : String(n);
}
function wl({ pair: n, events: t, sourceLabel: o, receiverLabel: i }) {
  const { t: a } = Oe(), l = n.floor, c = T.useMemo(() => {
    var F;
    if (!l) return null;
    const u = t.source.length, p = ((F = l.points[1]) == null ? void 0 : F.source) ?? 0, h = [], w = [];
    for (let x = 0; x < u; x++) (t.source[x] > p ? h : w).push(x);
    const C = (x, z) => x.length <= z ? x : Array.from({ length: z }, (G, q) => x[Math.floor(q * x.length / z)]), f = [...C(w, jl), ...C(h, yl)], M = l.points[l.points.length - 1], j = In(Math.max(20, M.source * 4));
    let S = Math.max(20, M.floor * 4, n.coefficient * M.source * 2);
    const k = f.map((x) => t.receiver[x]).sort((x, z) => x - z);
    S = Math.max(S, k[Math.floor(k.length * 0.98)] ?? 0);
    const A = In(Math.min(0, k[Math.floor(k.length * 5e-3)] ?? 0)), P = In(S), g = Wt - Te.left - Te.right, v = Xn - Te.top - Te.bottom, O = (x) => Te.left + Math.max(0, Math.min(1, In(x) / j)) * g, _ = (x) => Te.top + (1 - Math.max(0, Math.min(1, (In(x) - A) / (P - A)))) * v, R = f.map((x) => `M${O(t.source[x]).toFixed(1)} ${_(t.receiver[x]).toFixed(1)}h0`).join(""), V = l.points[0], H = (x) => {
      let G = "";
      for (let q = 0; q <= 48; q++) {
        const Y = ta * Math.sinh(j * q / 48), r = V.floor + x * (Y - V.source);
        G += `${q === 0 ? "M" : "L"}${O(Y).toFixed(1)} ${_(r).toFixed(1)}`;
      }
      return G;
    };
    return {
      points: R,
      matrixLine: H(n.coefficient),
      boundLine: H(l.upperBound),
      floors: l.points.map((x) => ({ x: O(x.source), y: _(x.floor) })),
      xTicks: io.filter((x) => In(x) <= j).map((x) => ({ tick: x, at: O(x) })),
      yTicks: io.filter((x) => In(x) <= P).map((x) => ({ tick: x, at: _(x) }))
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
          source: o,
          receiver: i,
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
          /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-axis", x: Te.left + (Wt - Te.left - Te.right) / 2, y: Xn - 4, textAnchor: "middle", children: a("{channel} (counts)", { channel: o }) }),
          /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-axis", transform: `translate(9 ${Te.top + (Xn - Te.top - Te.bottom) / 2}) rotate(-90)`, textAnchor: "middle", children: a("{channel} (counts)", { channel: i }) })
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
  const o = Be(t.upperBound), i = Be(n.floorLower);
  switch (n.verdict) {
    case "above-data":
    case "upper-bound-only":
      return { text: "at most {bound}", values: { bound: o } };
    case "below-floor":
      return { text: "{lower} to {bound}", values: { lower: i, bound: o } };
    case "too-dim":
      return { text: "readable from {limit}", values: { limit: Be(n.detectionLimit) } };
    case "consistent":
      return n.coefficient > 0 ? { text: "{lower} to {bound}", values: { lower: i, bound: o } } : { text: "below {bound}", values: { bound: Be(Math.max(t.upperBound, n.detectionLimit)) } };
  }
}
function sa(n) {
  const t = n.floor, o = {
    matrix: Be(n.coefficient),
    floor: t ? Be(t.slope) : "",
    lower: n.floorLower !== null ? Be(n.floorLower) : "",
    bound: t ? Be(t.upperBound) : "",
    limit: n.detectionLimit !== null ? Be(n.detectionLimit) : "",
    route: n.interaction
  };
  switch (n.verdict) {
    case "above-data":
      return {
        tone: "above",
        label: "Matrix above the events",
        detail: "The matrix value ({matrix}) is more than these events allow (at most {bound}).",
        values: o
      };
    case "below-floor":
      return n.coefficient > 0 ? {
        tone: "below",
        label: "Matrix below the floor",
        detail: "The receiver's floor rises with the source by {floor} ({lower} to {bound}); the matrix value is {matrix}.",
        values: o
      } : {
        tone: "below",
        label: "Possible missing coefficient",
        detail: "The receiver's floor rises with the source by {floor} ({lower} to {bound}) on a pair with a physical route ({route}); the matrix holds no value.",
        values: o
      };
    case "upper-bound-only":
      return {
        tone: "bound",
        label: "Upper bound only",
        detail: n.upperBoundReason === "loose-bound" ? "These events only cap the coefficient at {bound}, above any spillover expected between two masses, so they neither support nor contradict the matrix value ({matrix})." : n.upperBoundReason === "no-physical-route" ? "The receiver follows the source, but these masses have no physical route for spillover: read as a marker on the same cells. The events cap the coefficient at {bound}." : n.upperBoundReason === "above-plausible" ? "The receiver rises with the source by {floor}, steeper than spillover: a marker on the same cells. The events cap the coefficient at {bound}; a population without the receiver's marker could read it." : "The receiver's marker is on the source's bright cells, so the events only cap the coefficient at {bound}. A population without the receiver's marker could read it.",
        values: o
      };
    case "consistent":
      return {
        tone: "consistent",
        label: "Consistent",
        detail: n.coefficient <= 0 ? "No spillover is seen in these events; one of {limit} or more would show." : t && n.floorLower !== null && n.coefficient >= n.floorLower && n.coefficient <= t.upperBound ? "The matrix value ({matrix}) lies within what these events support ({lower} to {bound})." : "The matrix value ({matrix}) is outside what these events support ({lower} to {bound}), but by less than the screen's margin.",
        values: o
      };
    case "too-dim":
      return {
        tone: "dim",
        label: "Source too dim",
        detail: n.coefficient > 0 ? "The source is not bright enough in these events to read the matrix value ({matrix}); a coefficient of {limit} or more would show." : "The source is not bright enough in these events to read this pair; only a coefficient of {limit} or more would show.",
        values: o
      };
  }
}
const ao = {
  attention: ["above-data", "below-floor"],
  bound: ["upper-bound-only"],
  consistent: ["consistent"],
  dim: ["too-dim"],
  all: ["above-data", "below-floor", "upper-bound-only", "consistent", "too-dim"]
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
  populationName: o,
  selected: i,
  onSelect: a,
  isStaged: l,
  canStage: c,
  pairInMatrix: m,
  onStage: u,
  onRunAgain: p
}) {
  var g;
  const { t: h } = Oe(), [w, C] = T.useState("attention"), f = n.result, M = T.useMemo(() => {
    const v = { attention: 0, bound: 0, consistent: 0, dim: 0, all: 0 };
    for (const O of (f == null ? void 0 : f.pairs) ?? []) {
      v.all++;
      for (const _ of ["attention", "bound", "consistent", "dim"])
        ao[_].includes(O.verdict) && v[_]++;
    }
    return v;
  }, [f]), j = T.useMemo(
    () => ((f == null ? void 0 : f.pairs) ?? []).filter((v) => ao[w].includes(v.verdict)),
    [w, f]
  ), S = (g = f == null ? void 0 : f.oxide) != null && g.shared ? f.oxide : null, k = T.useMemo(() => !S || !f ? [] : f.pairs.filter((v) => v.interaction === "oxide (+16)" && v.coefficient > 0 && m(v.source, v.receiver)).map((v) => ({ source: v.source, receiver: v.receiver, value: v.coefficient * S.ratio })), [S, f, m]), A = n.status === "running", P = (v) => {
    const O = sa(v), _ = Nl(v), R = na(v), V = (i == null ? void 0 : i.source) === v.source && i.receiver === v.receiver, H = l(v.source, v.receiver), F = `${t(v.source)} → ${t(v.receiver)}`;
    return /* @__PURE__ */ e.jsxs(
      "tr",
      {
        className: `${V ? "is-selected" : ""}${H ? " is-staged" : ""}`,
        "aria-selected": V,
        onClick: () => a(v.source, v.receiver),
        children: [
          /* @__PURE__ */ e.jsx("th", { scope: "row", children: /* @__PURE__ */ e.jsxs("button", { type: "button", className: "gl-comp-screen-pair", onClick: () => a(v.source, v.receiver), children: [
            /* @__PURE__ */ e.jsx("strong", { children: F }),
            /* @__PURE__ */ e.jsxs("small", { children: [
              v.source,
              " → ",
              v.receiver,
              ` · ${v.interaction === "other" ? h("no physical route") : v.interaction}`,
              v.receiverUnlabelled ? ` · ${h("receiver has no antibody")}` : ""
            ] })
          ] }) }),
          /* @__PURE__ */ e.jsxs("td", { className: "is-number", children: [
            Be(v.coefficient),
            H && /* @__PURE__ */ e.jsx("em", { children: h("staged") })
          ] }),
          /* @__PURE__ */ e.jsx("td", { className: "is-number", children: h(_.text, _.values) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: `gl-comp-screen-reading is-${O.tone}`, title: h(O.detail, O.values), children: h(O.label) }) }),
          /* @__PURE__ */ e.jsxs("td", { children: [
            R !== null && !m(v.source, v.receiver) && /* @__PURE__ */ e.jsx("small", { className: "gl-comp-screen-unstageable", children: h("The matrix has no {source} row to stage {value} in.", { source: v.source, value: Be(R) }) }),
            R !== null && m(v.source, v.receiver) && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                disabled: !c,
                "aria-label": h("Stage {value} for {pair}", { value: Be(R), pair: F }),
                onClick: (x) => {
                  x.stopPropagation(), a(v.source, v.receiver), u([{ source: v.source, receiver: v.receiver, value: R }]);
                },
                children: h("Stage {value}", { value: Be(R) })
              }
            )
          ] })
        ]
      },
      `${v.source}>${v.receiver}`
    );
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-attention gl-comp-screen", "aria-labelledby": "comp-screen-heading", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-head", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h3", { id: "comp-screen-heading", children: h("Matrix against the events") }),
        /* @__PURE__ */ e.jsx("p", { children: h("Each pair's matrix value beside the coefficient this file's stored counts support. Spillover puts a floor under the receiver that rises with the source; a marker on the same cells only adds counts above it. A reading is a prompt to look at the pair, and nothing here changes the matrix until you apply it.") })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-actions", children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: A, onClick: p, children: h("Read again") }) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-screen-scope", role: "status", "aria-live": "polite", children: [
      A ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, n.total), value: n.completed }),
        /* @__PURE__ */ e.jsx("span", { children: h("Reading {completed} of {total} source channels…", { completed: n.completed, total: n.total }) })
      ] }) : f ? /* @__PURE__ */ e.jsx("span", { children: h("{pairs} pairs read from {events} events of {population}.", {
        pairs: f.pairs.length.toLocaleString(),
        events: f.eventCount.toLocaleString(),
        population: o ?? h("All Events")
      }) }) : /* @__PURE__ */ e.jsx("span", { children: h("Not read yet.") }),
      o === null && /* @__PURE__ */ e.jsx("small", { children: h("Every event is in scope. Beads, debris and doublets carry signal in many channels at once and can be read as spillover: choose a population of single cells under Review scope.") }),
      f && f.unreadSources.length > 0 && /* @__PURE__ */ e.jsx("small", { children: h("{count} source channels could not be read (too few events, or no range): {channels}", {
        count: f.unreadSources.length,
        channels: f.unreadSources.map(({ source: v }) => t(v)).join(", ")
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
          disabled: !c || k.length === 0,
          onClick: () => u(k),
          children: h("Stage {count} oxide values × {ratio}", { count: k.length, ratio: S.ratio.toFixed(2) })
        }
      )
    ] }),
    f && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-screen-filters", role: "tablist", "aria-label": h("Pairs by reading"), children: Object.keys(ro).map((v) => /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": w === v,
          className: `gl-chip${w === v ? " active" : ""}`,
          onClick: () => C(v),
          children: [
            h(ro[v]),
            " (",
            M[v],
            ")"
          ]
        },
        v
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
  const o = new Map(n.channels.map((a, l) => [a.pnn, l])), i = /* @__PURE__ */ new Map();
  return {
    eventCount: t.length,
    channels: n.channels.map((a) => ({ pnn: a.pnn, marker: a.marker })),
    values(a) {
      const l = i.get(a);
      if (l) return l;
      const c = o.get(a);
      if (c === void 0) return null;
      const m = n.originalColumnData(c), u = new Float64Array(t.length);
      for (let p = 0; p < u.length; p++) u[p] = m[t[p]];
      return i.set(a, u), u;
    }
  };
}
const Ml = 12, lo = { status: "idle", completed: 0, total: 0, result: null, data: null };
function kl(n) {
  const { enabled: t, sample: o, eventIndices: i, matrix: a, revision: l } = n, [c, m] = T.useState(lo), u = T.useRef(null);
  return T.useEffect(() => {
    if (!a) {
      u.current = null, m(lo);
      return;
    }
    if (!t) return;
    const p = [o, i, a, l];
    if (u.current && p.every((S, k) => S === u.current[k])) return;
    let h = !1, w = null;
    const C = Sl(o, i), f = vl(C, a);
    let M = 0;
    m((S) => ({ ...S, status: "running", completed: 0, total: f.stepCount }));
    const j = () => {
      if (h) return;
      const S = performance.now();
      let k = !0;
      for (; k && performance.now() - S < Ml; )
        k = f.step(), M++;
      if (k) {
        m((A) => ({ ...A, status: "running", completed: M, total: f.stepCount })), w = setTimeout(j, 0);
        return;
      }
      u.current = p, m({ status: "done", completed: f.stepCount, total: f.stepCount, result: f.result(), data: C });
    };
    return w = setTimeout(j, 0), () => {
      h = !0, w !== null && clearTimeout(w);
    };
  }, [t, i, a, l, o]), c;
}
const El = Object.freeze({ values: Object.freeze({}), revision: 0 });
function Tl(n, t) {
  if (n === t) return !0;
  const o = Object.keys(n);
  return o.length !== Object.keys(t).length ? !1 : o.every((i) => Object.prototype.hasOwnProperty.call(t, i) && Object.is(n[i], t[i]));
}
function Al(n, t) {
  const o = typeof t == "function" ? t(n.values) : t;
  return {
    values: o,
    revision: Tl(n.values, o) ? n.revision : n.revision + 1
  };
}
function Fl() {
  const [n, t] = T.useState(El), o = T.useCallback((i) => {
    t((a) => Al(a, i));
  }, []);
  return { stagedCoefficients: n.values, stagedRevision: n.revision, setStagedCoefficients: o };
}
function Il(n, t) {
  const o = n.index(t);
  if (o !== void 0) return o;
  const i = n.channels.findIndex((a) => a.pnn === t);
  return i < 0 ? void 0 : i;
}
function Hs(n, t) {
  if (n.length === 0) return 0;
  const o = Math.max(0, Math.min(1, t)) * (n.length - 1), i = Math.floor(o), a = Math.ceil(o);
  return i === a ? n[i] : n[i] + (n[a] - n[i]) * (o - i);
}
function $l(n) {
  const t = n.filter(Number.isFinite).sort((l, c) => l - c);
  if (t.length === 0) return [-1, 1];
  let o = Hs(t, 2e-3), i = Hs(t, 0.998);
  if (!(i > o)) {
    const l = Number.isFinite(o) ? o : 0, c = Math.max(1, Math.abs(l) * 0.05);
    return [l - c, l + c];
  }
  const a = (i - o) * 0.035;
  return o -= a, i += a, [o, i];
}
function Rl(n) {
  if (n.length === 0) return "0:empty";
  let t = 2166136261;
  for (const o of n)
    t ^= o, t = Math.imul(t, 16777619) >>> 0;
  return `${n.length}:${n[0]}:${n[n.length - 1]}:${t.toString(16)}`;
}
function Ll(n, t, o = {}) {
  var m;
  if (n.compensatedLayerStatus().state !== "ready")
    return { ready: !1, reason: "Apply compensation before comparing Uncompensated and Compensated data." };
  const a = ((m = o.fixedEventIndices) == null ? void 0 : m.slice()) ?? Cn(
    n.fcs.nEvents,
    o.maxEvents ?? 2500,
    o.eventMask
  );
  for (const u of a)
    if (u >= n.fcs.nEvents || o.eventMask && !o.eventMask[u])
      return { ready: !1, reason: "The frozen global-inspector event selection is no longer valid." };
  const l = /* @__PURE__ */ new Map();
  for (const u of Array.from(new Set(t))) {
    const p = Il(n, u);
    if (p === void 0) continue;
    const h = n.channels[p], w = n.originalColumnData(p), C = n.compensatedColumnData(p), f = new Float64Array(a.length), M = new Float64Array(a.length), j = new Float64Array(a.length), S = new Float64Array(a.length), k = [];
    for (let g = 0; g < a.length; g++) {
      const v = a[g], O = w[v], _ = C[v], R = n.rawToDisplay(h.key, O), V = n.rawToDisplay(h.key, _);
      f[g] = O, M[g] = _, j[g] = R, S[g] = V, Number.isFinite(R) && k.push(R), Number.isFinite(V) && k.push(V);
    }
    const A = $l(k), P = Object.freeze({
      key: h.key,
      pnn: h.pnn,
      range: A,
      ticks: n.channelTicks(p, [A[0], A[1]]),
      originalRaw: f,
      compensatedRaw: M,
      originalDisplay: j,
      compensatedDisplay: S
    });
    l.set(u, P), l.set(h.key, P), l.set(h.pnn, P);
  }
  const c = o.eventMask ? o.eligibleEventCount ?? o.eventMask.reduce((u, p) => u + (p ? 1 : 0), 0) : n.fcs.nEvents;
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
function co(n, t, o, i, a, l, c) {
  const m = [], u = [];
  let p = 0, h = 0, w = 0;
  for (const C of a) {
    m.push(Math.max(l[0], Math.min(l[1], n[C]))), u.push(Math.max(c[0], Math.min(c[1], t[C])));
    const f = Math.abs(o[C]) <= 1e-12, M = Math.abs(i[C]) <= 1e-12;
    f && p++, M && h++, f && M && w++;
  }
  return {
    x: m,
    y: u,
    zeroPile: Object.freeze({ source: p, receiver: h, corner: w })
  };
}
function ia(n, t, o) {
  const i = n.channels.get(t), a = n.channels.get(o);
  if (!i || !a)
    return { ready: !1, reason: "One or both channels are absent from the frozen global-inspector dataset." };
  const l = [];
  for (let c = 0; c < n.eventIndices.length; c++)
    [
      i.originalDisplay[c],
      a.originalDisplay[c],
      i.compensatedDisplay[c],
      a.compensatedDisplay[c]
    ].every(Number.isFinite) && l.push(c);
  return {
    ready: !0,
    preview: Object.freeze({
      eventCount: l.length,
      totalEvents: n.eligibleEventCount,
      eventSignature: n.eventSignature,
      xRange: i.range,
      yRange: a.range,
      xTicks: i.ticks,
      yTicks: a.ticks,
      original: co(
        i.originalDisplay,
        a.originalDisplay,
        i.originalRaw,
        a.originalRaw,
        l,
        i.range,
        a.range
      ),
      compensated: co(
        i.compensatedDisplay,
        a.compensatedDisplay,
        i.compensatedRaw,
        a.compensatedRaw,
        l,
        i.range,
        a.range
      )
    })
  };
}
function uo(n, t, o, i, a) {
  const l = Math.max(1, Math.min(24, Math.round(a) || 3)), c = 256, m = l, u = c + 2 * m, p = new Float64Array(u * u), h = Math.max(1e-12, t[1] - t[0]), w = Math.max(1e-12, o[1] - o[0]);
  for (let k = 0; k < n.x.length; k++) {
    const A = Math.max(0, Math.min(
      u - 1,
      Math.floor((n.x[k] - t[0]) / h * c) + m
    )), P = Math.max(0, Math.min(
      u - 1,
      Math.floor((n.y[k] - o[0]) / w * c) + m
    ));
    p[P * u + A]++;
  }
  const C = new Float64Array(u * u), f = (l * 2 + 1) ** 2, M = u + 1, j = new Float64Array(M * M);
  for (let k = 0; k < u; k++) {
    let A = 0;
    for (let P = 0; P < u; P++)
      A += p[k * u + P], j[(k + 1) * M + P + 1] = j[k * M + P + 1] + A;
  }
  for (let k = l; k < u - l; k++) {
    const A = k - l, P = k + l + 1;
    for (let g = l; g < u - l; g++) {
      const v = g - l, O = g + l + 1, _ = j[P * M + O] - j[A * M + O] - j[P * M + v] + j[A * M + v];
      C[k * u + g] = _ / f;
    }
  }
  const S = [];
  for (let k = m; k < m + c; k++)
    for (let A = m; A < m + c; A++) {
      const P = C[k * u + A];
      P > 0 && S.push(P);
    }
  return S.sort((k, A) => k - A), S.length === 0 ? 1 : Math.max(1e-12, Hs(S, i));
}
function ni(n, t) {
  const o = Math.max(1, Math.min(10, Number.isFinite(n) ? n : 6)), i = Math.max(1, (Number.isFinite(t) ? t : 220) - 50);
  return Math.max(1, Math.min(24, o * 170 / i));
}
function ti(n, t = 0.95, o = 3, i = Js) {
  const a = Math.max(
    uo(n.original, n.xRange, n.yRange, t, o),
    uo(n.compensated, n.xRange, n.yRange, t, o)
  );
  return fr(a, i);
}
function ns(n, t) {
  const o = t.size / 220, i = Math.sqrt(o), a = Math.max(9, Math.min(12, 11 * i)), l = Math.max(10, Math.min(13, 12 * i));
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
    point_size: Math.max(0.55, Math.min(1.2, 1.15 * o)) * (t.pointSize ?? 1),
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
      title: Math.max(10, Math.min(13, 12 * i)),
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
function Xs(n, t, o, i) {
  const a = aa(n, t);
  return o === "pdf" || i <= 1 ? `${a}.${o}` : `${a}-${o}-pages.zip`;
}
function Yn(n, t, o, i, a = {}) {
  const l = document.createElementNS(Rn, "text");
  return l.setAttribute("x", String(o)), l.setAttribute("y", String(i)), l.setAttribute("font-family", "Arial, Helvetica, sans-serif"), l.setAttribute("font-size", String(a.size ?? 10)), l.setAttribute("font-weight", String(a.weight ?? 400)), l.setAttribute("fill", a.fill ?? "#253247"), a.anchor && l.setAttribute("text-anchor", a.anchor), l.textContent = t, n.appendChild(l), l;
}
function mo(n, t) {
  return n.length <= t ? n : `${n.slice(0, Math.max(1, t - 1))}…`;
}
function po(n, t, o, i, a, l, c, m, u, p, h, w) {
  const C = document.createElement("div");
  ns(C, {
    title: i === "original" ? "Original" : "Compensated",
    panel: o[i],
    preview: o,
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
  const f = C.querySelector("canvas"), M = C.querySelector("svg");
  if (!f || !M) throw new Error("GateLab could not render a compensation export panel.");
  const j = document.createElementNS(Rn, "g");
  j.setAttribute("transform", `translate(${a},${l})`);
  const S = document.createElementNS(Rn, "image");
  S.setAttribute("x", "0"), S.setAttribute("y", "0"), S.setAttribute("width", String(c)), S.setAttribute("height", String(c)), S.setAttribute("href", f.toDataURL("image/png")), j.appendChild(S), j.appendChild(M.cloneNode(!0)), n.appendChild(j);
}
function fo(n, t, o, i) {
  const a = document.createElementNS(Rn, "svg");
  a.setAttribute("xmlns", Rn), a.setAttribute("width", String(Ln)), a.setAttribute("height", String(jt)), a.setAttribute("viewBox", `0 0 ${Ln} ${jt}`);
  const l = document.createElementNS(Rn, "rect");
  l.setAttribute("width", "100%"), l.setAttribute("height", "100%"), l.setAttribute("fill", "#ffffff"), a.appendChild(l), Yn(a, "GateLab compensation comparison", 28, 23, { size: 15, weight: 700 }), Yn(
    a,
    mo(`${t.sampleName} · ${t.populationName} · ${t.profileName} · ${t.filterLabel}`, 150),
    28,
    41,
    { size: 9, fill: "#5f6d80" }
  ), Yn(a, `Page ${o + 1} of ${i}`, Ln - 28, 23, {
    size: 9,
    fill: "#5f6d80",
    anchor: "end"
  });
  const c = 28, m = 18, u = 53, p = 771, h = (Ln - c * 2 - m) / 2, w = (p - u) / 3, C = 204, f = 12, M = C * 2 + f;
  return n.forEach((j, S) => {
    const k = j.buildPreview(), A = ni(t.densitySmoothing, C), P = ti(
      k,
      0.95,
      A,
      t.densityColorPower
    ), g = S % 2, v = Math.floor(S / 2), O = c + g * (h + m), _ = u + v * w, R = O + (h - M) / 2, V = _ + 25, H = j.relationship && j.relationship !== "other" ? ` · ${j.relationship}` : "";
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
    ), po(a, j, k, "original", R, V, C, A, P, t.densityColorPower, t.pointAlpha, t.pointSize ?? 1), po(a, j, k, "compensated", R + C + f, V, C, A, P, t.densityColorPower, t.pointAlpha, t.pointSize ?? 1), v < 2) {
      const F = document.createElementNS(Rn, "line");
      F.setAttribute("x1", String(O)), F.setAttribute("x2", String(O + h)), F.setAttribute("y1", String(_ + w - 3)), F.setAttribute("y2", String(_ + w - 3)), F.setAttribute("stroke", "#e6eaf0"), F.setAttribute("stroke-width", "1"), a.appendChild(F);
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
async function xo(n, t = 300) {
  const o = URL.createObjectURL(new Blob([n], { type: "image/svg+xml" }));
  try {
    const i = await new Promise((m, u) => {
      const p = new Image();
      p.onload = () => m(p), p.onerror = () => u(new Error("GateLab could not rasterize the compensation export page.")), p.src = o;
    }), a = Math.max(1, t / 96), l = document.createElement("canvas");
    l.width = Math.round(Ln * a), l.height = Math.round(jt * a);
    const c = l.getContext("2d");
    if (!c) throw new Error("Canvas export is unavailable in this browser.");
    return c.fillStyle = "#ffffff", c.fillRect(0, 0, l.width, l.height), c.scale(a, a), c.drawImage(i, 0, 0, Ln, jt), await new Promise((m, u) => {
      l.toBlob((p) => p ? m(p) : u(new Error("GateLab could not encode the PNG export.")), "image/png");
    });
  } finally {
    URL.revokeObjectURL(o);
  }
}
function vo(n, t) {
  const o = URL.createObjectURL(n), i = document.createElement("a");
  i.href = o, i.download = t, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(o), 1e3);
}
function Pl(n, t, o, i) {
  const a = Math.max(2, String(o).length);
  return `${n}-page-${String(t + 1).padStart(a, "0")}.${i}`;
}
async function Ol(n, t, o, i) {
  const a = oa(n.length);
  if (a === 0) throw new Error("No compensation pairs are available to export.");
  const l = aa(t.sampleName, t.populationName);
  if (o === "pdf") {
    const { jsPDF: p } = await import("./jspdf.es.min-DJ7KljV-.js").then((f) => f.j), h = new p({ orientation: "landscape", unit: "pt", format: "a4", compress: !0 }), w = h.internal.pageSize.getWidth(), C = h.internal.pageSize.getHeight();
    for (let f = 0; f < a; f++) {
      f > 0 && h.addPage("a4", "landscape");
      const M = n.slice(
        f * bt,
        (f + 1) * bt
      ), j = go(fo(M, t, f, a)), S = await xo(j), k = await new Promise((A, P) => {
        const g = new FileReader();
        g.onload = () => A(String(g.result)), g.onerror = () => P(g.error ?? new Error("GateLab could not read an export page.")), g.readAsDataURL(S);
      });
      h.addImage(k, "PNG", 0, 0, w, C, void 0, "FAST"), i == null || i({ completedPages: f + 1, totalPages: a }), await new Promise((A) => setTimeout(A, 0));
    }
    h.save(Xs(t.sampleName, t.populationName, o, a));
    return;
  }
  const c = {};
  let m = null;
  for (let p = 0; p < a; p++) {
    const h = n.slice(
      p * bt,
      (p + 1) * bt
    ), w = go(fo(h, t, p, a)), C = Pl(l, p, a, o);
    if (o === "svg") {
      const f = xr(w);
      c[C] = f, a === 1 && (m = new Blob([f], { type: "image/svg+xml" }));
    } else {
      const f = await xo(w), M = new Uint8Array(await f.arrayBuffer());
      c[C] = M, a === 1 && (m = f);
    }
    i == null || i({ completedPages: p + 1, totalPages: a }), await new Promise((f) => setTimeout(f, 0));
  }
  const u = Xs(
    t.sampleName,
    t.populationName,
    o,
    a
  );
  vo(a === 1 && m ? m : new Blob([vr(c, { level: 6 })], { type: "application/zip" }), u);
}
const _l = [
  { format: "pdf", title: "PDF", detail: "One multipage A4 landscape document." },
  { format: "png", title: "PNG", detail: "300 DPI numbered pages; multiple pages download as a ZIP." },
  { format: "svg", title: "SVG", detail: "Vector text and axes with embedded high-resolution density layers; multiple pages download as a ZIP." }
];
function Dl({
  sampleName: n,
  populationName: t,
  filterLabel: o,
  pairCount: i,
  onExport: a,
  onClose: l
}) {
  const { t: c } = Oe(), [m, u] = T.useState("pdf"), [p, h] = T.useState(null), [w, C] = T.useState(null), f = oa(i), M = p !== null && p.completedPages < p.totalPages, j = Xs(n, t, m, f), S = async () => {
    C(null), h({ completedPages: 0, totalPages: f });
    try {
      await a(m, h), l();
    } catch (k) {
      h(null), C(k instanceof Error ? k.message : String(k));
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-backdrop", children: [
    /* @__PURE__ */ e.jsx(Bo, { onClose: M ? null : l }),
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
            _l.map((k) => /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "compensation-comparison-export-format",
                  value: k.format,
                  checked: m === k.format,
                  disabled: M,
                  onChange: () => u(k.format)
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { children: [
                /* @__PURE__ */ e.jsx("strong", { children: k.title }),
                /* @__PURE__ */ e.jsx("small", { children: c(k.detail) })
              ] })
            ] }, k.format))
          ] }),
          /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-export-summary gl-comp-comparison-export-summary", children: [
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("File") }),
              /* @__PURE__ */ e.jsx("dd", { title: j, children: j })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Scope") }),
              /* @__PURE__ */ e.jsx("dd", { children: c(i === 1 ? "{count} filtered pair · both assays" : "{count} filtered pairs · both assays", { count: i.toLocaleString() }) })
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
              /* @__PURE__ */ e.jsx("dd", { title: o, children: o })
            ] })
          ] }),
          p && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-comparison-export-progress", role: "status", "aria-live": "polite", children: [
            /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, p.totalPages), value: p.completedPages }),
            /* @__PURE__ */ e.jsx("span", { children: c("Rendering page {current} of {total}", { current: Math.min(p.completedPages + 1, p.totalPages), total: p.totalPages }) })
          ] }),
          w && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "alert", children: c(w) }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: M, onClick: l, children: c("Cancel") }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", disabled: M || f === 0, onClick: () => void S(), children: M ? c("Rendering…") : c("Download {format}", { format: m.toUpperCase() }) })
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
  const o = n.map((i, a) => {
    if (typeof i != "string" || i.trim().length === 0)
      throw new Error(`The ${t} channel at position ${a + 1} is blank or invalid.`);
    return i.trim().normalize("NFC");
  });
  if (new Set(o).size !== o.length)
    throw new Error(`The ${t} channel axis contains duplicate identities.`);
  return o;
}
function Kl(n) {
  const t = yo(n.sourceChannels, "source"), o = yo(n.receiverChannels, "receiver");
  if (!Array.isArray(n.matrix) || n.matrix.length !== t.length)
    throw new Error("The spill matrix row count does not match its source channel axis.");
  const i = [
    ["channel", ...o].map(bo).join(",")
  ];
  return n.matrix.forEach((a, l) => {
    if (!Array.isArray(a) || a.length !== o.length)
      throw new Error(
        `Spill matrix row ${l + 1} does not match the receiver channel axis.`
      );
    const c = a.map((m, u) => {
      if (typeof m != "number" || !Number.isFinite(m))
        throw new Error(
          `Spill coefficient ${t[l]} → ${o[u]} is not finite.`
        );
      return Object.is(m, -0) ? "0" : String(m);
    });
    i.push([bo(t[l]), ...c].join(","));
  }), `${i.join(`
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
  installedMatrix: o,
  workingMatrix: i = null,
  pendingEditCount: a = 0,
  onClose: l
}) {
  const { t: c } = Oe(), [m, u] = T.useState("installed"), [p, h] = T.useState(null), w = m === "working" && i ? i : o, C = zl(n, m), f = T.useMemo(
    () => Ul(C),
    [C]
  ), M = () => {
    h(null);
    try {
      const S = Kl(w), k = URL.createObjectURL(new Blob([S], { type: "text/csv;charset=utf-8" })), A = document.createElement("a");
      A.href = k, A.download = C, document.body.appendChild(A), A.click(), A.remove(), setTimeout(() => URL.revokeObjectURL(k), 1e3);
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
          i && a > 0 && /* @__PURE__ */ e.jsxs("fieldset", { className: "gl-comp-export-versions", children: [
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
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", onClick: M, children: c("Download CSV") })
          ] })
        ]
      }
    )
  ] });
}
const fn = 64, jo = 20, Bl = 5e-3, Vl = 0.5, Wl = 3, wo = 3;
function la(n, t) {
  const o = en(n, 0.05) - en(n, 5e-3);
  return Math.max(t > 0 ? t / 2e3 : 0, Number.isFinite(o) ? o : 0, 1e-6);
}
function gt(n, t) {
  let o = 0, i = n.length;
  for (; o < i; ) {
    const a = o + i >>> 1;
    n[a] < t ? o = a + 1 : i = a;
  }
  return o;
}
function ca(n, t, o) {
  const i = Ve(n, o);
  if (i.length < 2 * jo) return null;
  const a = la(i, t), l = i.map((q) => Math.asinh(q / a)), c = en(l, 1e-3), m = en(l, 0.999);
  if (!(m > c)) return null;
  const u = new Float64Array(fn), p = (m - c) / fn;
  for (let q = 0; q < l.length; q++)
    u[Math.min(fn - 1, Math.max(0, Math.floor((l[q] - c) / p)))]++;
  const h = u.map((q, Y) => (u[Math.max(0, Y - 1)] + u[Y] + u[Math.min(fn - 1, Y + 1)]) / 3), w = new Float64Array(fn), C = new Float64Array(fn);
  for (let q = 1; q < fn; q++) w[q] = Math.max(w[q - 1], h[q - 1]);
  for (let q = fn - 2; q >= 0; q--) C[q] = Math.max(C[q + 1], h[q + 1]);
  let f = -1 / 0, M = 0, j = 0;
  for (let q = 1; q < fn - 1; q++) {
    const Y = Math.min(w[q], C[q]) - h[q];
    Y > f + 1e-9 ? (f = Y, M = q, j = q) : Math.abs(Y - f) <= 1e-9 && q === j + 1 && (j = q);
  }
  const S = M + j >> 1, k = c + (S + 0.5) * p, A = gt(l, k), P = Math.min(w[S], C[S]), g = P > 0 ? h[S] / P : 1, v = Yt(l.slice(0, A)), O = Yt(l.slice(A)), _ = Math.hypot(v.rsd, O.rsd), R = A === 0 || A === l.length ? 0 : _ > 0 ? Math.SQRT2 * (O.median - v.median) / _ : 1 / 0, V = Math.max(jo, Bl * l.length), H = A >= V && l.length - A >= V && g <= Vl && R >= Wl, F = (q) => Math.sinh(q) * a, x = F(k);
  let z = H ? Math.min(x, F(v.median + wo * v.rsd)) : x, G = H ? Math.max(x, F(O.median - wo * O.rsd)) : x;
  return gt(i, z) < A / 2 && (z = x), i.length - gt(i, G) < (i.length - A) / 2 && (G = x), {
    bimodal: H,
    cut: x,
    negativeUpper: z,
    positiveLower: G,
    negativeCount: gt(i, z),
    positiveCount: i.length - gt(i, G),
    separation: R,
    valleyRatio: g,
    cofactor: a,
    negativeSpread: v.rsd,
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
  let o;
  for (const i of n) {
    const a = (t.get(i) ?? 0) + 1;
    t.set(i, a), (o === void 0 || a > (t.get(o) ?? 0)) && (o = i);
  }
  return o;
}
function Hl(n, t, o) {
  const i = [...n, ...t], a = [...t, ...n], l = [], c = [], m = (h) => h.filter((w) => w != null);
  for (const h of o) {
    let w = !1;
    for (const C of ["voltage", "gain"]) {
      const f = (j) => {
        var S;
        return (S = j.channels.find((k) => k.pnn === h)) == null ? void 0 : S[C];
      }, M = Zn(m(a.map(f))) ?? Zn(m(i.map(f)));
      if (M !== void 0) {
        w = !0;
        for (const j of i) {
          const S = f(j);
          S != null && S !== M && l.push({ code: "setting-differs", setting: C, fileId: j.id, channel: h, value: S, expected: M });
        }
      }
    }
    w || c.push(h);
  }
  c.length > 0 && l.push({ code: "settings-not-recorded", channels: c });
  const u = Zn(m(a.map((h) => h.cytometer))) ?? Zn(m(i.map((h) => h.cytometer))), p = Zn(m(a.map((h) => h.acquired))) ?? Zn(m(i.map((h) => h.acquired)));
  for (const h of i)
    u !== void 0 && h.cytometer && h.cytometer !== u && l.push({ code: "cytometer-differs", fileId: h.id, cytometer: h.cytometer, expected: u }), p !== void 0 && h.acquired && h.acquired !== p && l.push({ code: "date-differs", fileId: h.id, acquired: h.acquired, expected: p });
  return l;
}
function ua(n, t, o, i) {
  const a = t.map((c) => n.values(c));
  if (a.some((c) => c === null)) return null;
  const l = t.map(() => new Float64Array(i.length));
  for (let c = 0; c < i.length; c++) {
    const m = i[c];
    for (let u = 0; u < t.length; u++) {
      let p = 0;
      for (let h = 0; h < t.length; h++) p += a[h][m] * o[h][u];
      l[u][c] = p;
    }
  }
  return l;
}
function Xl(n, t, o, i, a) {
  const l = Vo(i.map((u) => [...u]));
  if (!l) return [];
  const c = ua(a, t, l, os(a.eventCount, da));
  if (!c) return [];
  const m = [];
  for (const u of o) {
    const p = t.indexOf(u.channel), h = n.find((P) => P.id === u.positive.fileId), w = n.find((P) => P.id === u.negative.fileId), C = h == null ? void 0 : h.values(u.channel), f = w == null ? void 0 : w.values(u.channel);
    if (p < 0 || !C || !f) continue;
    const M = Ve(C, Pn(u.positive, C)), j = Ve(f, Pn(u.negative, f)), S = en(M, 0.99) - nt(j), k = en(c[p].slice().sort(), 0.99);
    if (!(S > 0) || !Number.isFinite(k)) continue;
    const A = k / S;
    m.push({ channel: u.channel, controlTop: S, sampleTop: k, ratio: A, exceeds: A > 1 });
  }
  return m;
}
function Yl(n, t, o, i) {
  const a = o.indexOf(t), l = Vo(i.map((u) => [...u]));
  if (a < 0 || !l) return [];
  const c = ua(n, o, l, os(n.eventCount, da));
  if (!c) return [];
  const m = [];
  return o.forEach((u, p) => {
    var g;
    if (p === a) return;
    const h = ((g = n.channels.find((v) => v.pnn === u)) == null ? void 0 : g.range) ?? 0, w = ca(c[p], h);
    if (!(w != null && w.bimodal)) return;
    const C = Pn({ fileId: n.id, upper: w.negativeUpper }, c[p]), f = Pn({ fileId: n.id, lower: w.positiveLower }, c[p]);
    if (C.length < No || f.length < No) return;
    const M = nt(Ve(c[p], f)) - nt(Ve(c[p], C));
    if (!(M > 0)) return;
    const j = Yt(Ve(c[a], f)), S = Yt(Ve(c[a], C)), k = j.median - S.median, A = 1.2533 * Math.hypot(j.rsd / Math.sqrt(f.length), S.rsd / Math.sqrt(C.length)) / M, P = k / M;
    m.push({
      source: u,
      receiver: t,
      residual: P,
      shift: k,
      uncertainty: A,
      brightCount: f.length,
      dimCount: C.length,
      flagged: Math.abs(P) >= Gl && Math.abs(P) >= 3 * A
    });
  }), m.sort((u, p) => Math.abs(p.residual) - Math.abs(u.residual));
}
const Zl = 2e4, xt = 2, Qn = 10, Ql = 0.5, Jl = 3, ec = 0.05, nc = 0.1, tc = 3, Co = 20;
function sc(n, t) {
  const o = os(n.eventCount, Zl), i = [0.05, 0.25, 0.5, 0.99].map(() => new Float64Array(t.length));
  t.forEach((u, p) => {
    const h = Ve(n.values(u.pnn) ?? [], o);
    [0.05, 0.25, 0.5, 0.99].forEach((w, C) => {
      i[C][p] = en(h, w);
    });
  });
  const [a, l, c, m] = i;
  return { events: o, p05: a, p25: l, p50: c, p99: m };
}
function qt(n, t) {
  const o = n.filter(Number.isFinite).sort((i, a) => i - a);
  return o.length === 0 ? NaN : t ? o[0] : en(o, 0.5);
}
function ic(n) {
  var H;
  const t = yr(n), o = t.map((F) => F.pnn), i = n.map((F) => sc(F, t)), a = n.map((F) => Wo(F)), l = /* @__PURE__ */ new Map();
  for (const F of n)
    for (const x of F.channels)
      x.marker && !l.has(x.pnn) && l.set(x.pnn, x.marker);
  const c = t.map((F) => ({ ...F, marker: F.marker ?? l.get(F.pnn) ?? null })), m = n.map((F, x) => a[x] ? { channel: null, candidates: [] } : qo(F, c)), u = n.map((F, x) => x).filter((F) => a[F]), p = n.length < 3, h = o.map((F, x) => u.length > 0 ? qt(u.map((z) => i[z].p50[x]), !1) : qt(i.map((z) => z.p25[x]), p)), w = o.map((F, x) => u.length > 0 ? qt(u.map((z) => i[z].p99[x]), !1) : h[x] + tc * qt(i.map((z) => z.p25[x] - z.p05[x]), p)), C = o.map((F, x) => Math.max(w[x], 2 * (w[x] - h[x]), 1e-9)), f = (F, x) => i[F].p99[x] - w[x], M = (F, x) => f(F, x) / C[x], j = n.map((F, x) => {
    let z = -1;
    for (let G = 0; G < o.length; G++)
      Number.isFinite(f(x, G)) && (z < 0 || f(x, G) > f(x, z)) && (z = G);
    return z;
  }), S = (F, x) => M(F, x) > xt && f(F, x) >= Ql * f(F, j[F]), k = (F, x) => {
    const z = n[F], G = z.values(o[x]);
    if (!G) return [];
    const { events: q } = i[F], Y = [], r = [];
    for (const J of q)
      (G[J] - h[x] > xt * C[x] ? Y : r).push(J);
    const xe = [];
    for (let J = 0; J < o.length; J++) {
      if (J === x || M(F, J) < Qn) continue;
      const W = z.values(o[J]);
      if (!W) continue;
      const U = (te) => W[te] - w[J] >= Qn * C[J];
      if (r.filter(U).length >= Math.max(Co, ec * q.length)) {
        xe.push(o[J]);
        continue;
      }
      const B = Y.map((te) => (W[te] - h[J]) / (G[te] - h[x])), X = Math.max(en(Float64Array.from(B).sort(), 0.25), 0);
      Y.filter((te, ae) => U(te) && B[ae] > Jl * X).length >= Math.max(Co, nc * Y.length) && xe.push(o[J]);
    }
    return xe;
  }, A = n.map(() => null), P = /* @__PURE__ */ new Map(), g = (F, x, z, G = []) => ({ role: F, channel: x, matchedBy: z, duplicate: !1, independentChannels: [], notes: G });
  n.forEach((F, x) => {
    if (a[x]) {
      A[x] = g("unstained", -1, "name");
      return;
    }
    if (jr(n[x])) {
      const Y = m[x].channel === null ? -1 : o.indexOf(m[x].channel);
      A[x] = g("fmo", Y, "name", m[x].candidates.length > 1 ? ["name-fits-several-channels"] : []);
      return;
    }
    if (o.length < 2 || j[x] < 0) return;
    const z = m[x].channel === null ? -1 : o.indexOf(m[x].channel), G = z >= 0 && M(x, z) >= Qn ? z : j[x];
    if (M(x, G) < Qn) return;
    const q = k(x, G);
    q.length > 0 && (A[x] = { ...g("mixed", G, null), independentChannels: q });
  });
  const v = n.map((F, x) => ({ f: x, j: m[x].channel === null ? -1 : o.indexOf(m[x].channel) })).filter(({ f: F, j: x }) => A[F] === null && x >= 0).sort((F, x) => Number(S(x.f, x.j)) - Number(S(F.f, F.j)) || f(x.f, x.j) - f(F.f, F.j));
  for (const { f: F, j: x } of v) {
    const z = S(F, x), G = z ? [] : [M(F, x) > xt ? "name-and-signal-disagree" : "named-channel-has-no-signal"];
    A[F] = g("single-stain", x, z ? "name-and-signal" : "name", G), P.has(x) ? A[F].duplicate = !0 : P.set(x, F);
  }
  const O = /* @__PURE__ */ new Map();
  n.forEach((F, x) => {
    if (A[x] !== null) return;
    const z = o.map((Y, r) => r).filter((Y) => S(x, Y) && M(x, Y) >= Qn && !P.has(Y)), G = m[x].candidates.map((Y) => o.indexOf(Y)).filter((Y) => z.includes(Y)), q = (G.length > 0 ? G : z).sort((Y, r) => f(x, r) - f(x, Y));
    q.length > 0 && O.set(x, { channels: q, tied: G.length > 0 });
  });
  const _ = /* @__PURE__ */ new Map(), R = (F, x) => {
    var z;
    for (const G of ((z = O.get(F)) == null ? void 0 : z.channels) ?? []) {
      if (x.has(G)) continue;
      x.add(G);
      const q = _.get(G);
      if (q === void 0 || R(q, x))
        return _.set(G, F), !0;
    }
    return !1;
  };
  [...O.keys()].sort((F, x) => f(x, j[x]) - f(F, j[F])).forEach((F) => R(F, /* @__PURE__ */ new Set()));
  for (const [F, x] of _)
    A[x] = g("single-stain", F, (H = O.get(x)) != null && H.tied ? "name-and-signal" : "signal"), P.set(F, x);
  n.forEach((F, x) => {
    var q;
    if (A[x] !== null) return;
    const z = m[x].candidates.length > 1 ? ["name-fits-several-channels"] : [], G = j[x];
    if (G < 0 || M(x, G) <= xt)
      A[x] = g("unstained", -1, "signal", z);
    else if (M(x, G) >= Qn) {
      const Y = P.get(G);
      Y !== void 0 && ((q = A[Y]) == null ? void 0 : q.matchedBy) !== "signal" && m[x].candidates.length === 0 ? A[x] = g("mixed", G, null) : (A[x] = { ...g("single-stain", G, "signal", z), duplicate: Y !== void 0 }, Y === void 0 && P.set(G, x));
    } else
      A[x] = g("unknown", -1, null, [...z, "weak-signal"]);
  });
  const V = n.map((F, x) => {
    const z = A[x], G = j[x];
    return {
      fileId: F.id,
      role: z.role,
      channel: z.channel >= 0 ? o[z.channel] : null,
      matchedBy: z.matchedBy,
      duplicate: z.duplicate,
      particle: Go(F),
      brightest: G >= 0 && M(x, G) > xt ? { channel: o[G], fold: M(x, G) } : null,
      fold: z.channel >= 0 ? M(x, z.channel) : null,
      independentChannels: z.independentChannels,
      notes: z.notes
    };
  });
  return {
    channels: t,
    controls: V,
    channelsWithoutControl: o.filter((F, x) => !P.has(x))
  };
}
const oc = 0.25, So = 1.5, ac = 2e4;
function Mo(n) {
  var a, l;
  const t = (a = n.scatter) == null ? void 0 : a.forward, o = (l = n.scatter) == null ? void 0 : l.side;
  if (!t || !o) return null;
  const i = os(n.eventCount, ac);
  return [nt(Ve(t, i)), nt(Ve(o, i))];
}
function Ys(n, t) {
  const o = Mo(n), i = Mo(t);
  return !o || !i ? !1 : o.some((a, l) => {
    const c = i[l];
    return !(a > 0) || !(c > 0) ? !1 : a / c > So || c / a > So;
  });
}
function rc(n, t) {
  if (t.length === 0) return null;
  const o = [...t].sort((i, a) => a.eventCount - i.eventCount);
  return o.find((i) => !Ys(n, i)) ?? o[0];
}
function lc(n, t, o, i, a = {}) {
  var R, V, H;
  const l = n.find((F) => F.id === t), c = l == null ? void 0 : l.values(o);
  if (!l || !c) throw new Error(`No file "${t}" with channel "${o}".`);
  const m = ((R = a.populations) == null ? void 0 : R[l.id]) ?? null, u = { fileId: l.id, mask: m }, p = ((V = l.channels.find((F) => F.pnn === o)) == null ? void 0 : V.range) ?? 0, h = ca(c, p, m ? Pn(u, c) : null), w = a.negative ?? "auto", C = rc(l, i), f = Go(l), M = a.kind === "beads" || a.kind === "cells" ? a.kind : f ?? (h != null && h.bimodal && h.positiveSpread < oc ? "beads" : "cells"), j = a.kind === "beads" || a.kind === "cells" ? "chosen" : f ? "name" : "peaks", S = { channel: o, fileId: l.id, kind: M, kindFrom: j, split: h }, k = (C == null ? void 0 : C.values(o)) ?? null, A = C && k ? { fileId: C.id, mask: ((H = a.populations) == null ? void 0 : H[C.id]) ?? null } : null, P = A && k ? ql(Ve(k, Pn(A, k))) : null, g = C !== null && A !== null && !Ys(l, C);
  let v = h != null && h.bimodal ? "own-peak" : "no-own-peak";
  if (h != null && h.bimodal && w === "auto" && g && P !== null) {
    const F = Ve(c, Pn({ ...u, upper: h.cut }, c));
    nt(F) > P ? v = "own-peak-not-negative" : h.negativeCount < Vs && (v = "own-peak-small");
  }
  if (w !== "unstained" && (h != null && h.bimodal) && v === "own-peak")
    return {
      ...S,
      negativeSource: "internal",
      negativeFileId: l.id,
      negativeReason: w === "internal" ? "chosen" : "own-peak",
      spec: {
        channel: o,
        positive: { ...u, lower: h.positiveLower },
        negative: { ...u, upper: h.negativeUpper }
      },
      problem: null,
      scatterDiffers: !1
    };
  const O = { ...S, negativeSource: null, negativeFileId: null, negativeReason: null, spec: null, scatterDiffers: !1 };
  if (w === "internal" || w === "auto" && M === "beads" && !g)
    return { ...O, problem: "no-negative-population" };
  if (!C || !A || P === null) return { ...O, problem: "no-unstained-control" };
  const _ = (h == null ? void 0 : h.bimodal) && v !== "own-peak-not-negative";
  return {
    ...S,
    negativeSource: "unstained",
    negativeFileId: C.id,
    negativeReason: w === "unstained" ? "chosen" : v === "own-peak" ? "no-own-peak" : v,
    spec: { channel: o, positive: { ...u, lower: _ ? h.positiveLower : P }, negative: A },
    problem: null,
    scatterDiffers: Ys(l, C)
  };
}
const _s = (n) => n.channels.map((t) => t.pnn).sort().join("");
function cc(n, t = {}) {
  const o = n.filter((p) => {
    var h;
    return ((h = t[p.id]) == null ? void 0 : h.role) !== "ignored";
  }), i = /* @__PURE__ */ new Map();
  for (const p of o) {
    const h = _s(p);
    i.set(h, [...i.get(h) ?? [], p]);
  }
  let a = [], l = -1;
  for (const p of i.values()) {
    const h = p.filter((w) => Wo(w) || qo(w, p[0].channels).channel !== null).length;
    (h > l || h === l && p.length > a.length) && (a = p, l = h);
  }
  const c = a.length > 0 ? a[0].channels.map((p) => p.pnn) : [], m = a.length > 0 ? _s(a[0]) : "";
  a = o.filter((p) => _s(p) === m || c.length > 0 && c.every((h) => p.channels.some((w) => w.pnn === h)));
  const u = new Set(a.map((p) => p.id));
  return {
    files: a,
    otherChannels: o.filter((p) => !u.has(p.id)).map((p) => p.id),
    detection: ic(a)
  };
}
function ko(n) {
  var t;
  return ((t = n.embedded) == null ? void 0 : t.matrix.some((o, i) => o.some((a, l) => i !== l && a !== 0))) ?? !1;
}
function dc(n, t = {}) {
  const { files: o, detection: i } = n, a = o.map((g, v) => {
    const O = i.controls[v], _ = t[g.id] ?? {}, R = _.role ?? O.role, V = _.channel !== void 0 ? _.channel : O.channel;
    return { file: g, detected: O, choice: _, role: R, channel: V, chosen: _.role !== void 0 || _.channel !== void 0 };
  }), l = /* @__PURE__ */ new Map();
  for (const g of i.channels) {
    const v = a.filter((O) => O.role === "single-stain" && O.channel === g.pnn).sort((O, _) => Number(_.chosen) - Number(O.chosen) || Number(O.detected.duplicate) - Number(_.detected.duplicate) || (_.detected.fold ?? 0) - (O.detected.fold ?? 0));
    v.length > 0 && l.set(g.pnn, v[0].file.id);
  }
  const c = a.filter((g) => g.role === "unstained").map((g) => g.file), m = /* @__PURE__ */ new Map();
  for (const g of a) {
    if (g.role !== "single-stain" || g.channel === null || l.get(g.channel) !== g.file.id) continue;
    const v = lc(o, g.file.id, g.channel, c, {
      kind: g.choice.kind,
      negative: g.choice.negative
    }), { negativeLower: O, negativeUpper: _, positiveLower: R, positiveUpper: V } = g.choice, H = (x) => Object.fromEntries(Object.entries(x).filter(([, z]) => z !== void 0));
    let F = v.spec;
    F ? F = {
      channel: F.channel,
      positive: { ...F.positive, ...H({ lower: R, upper: V }) },
      // The boundaries are on this file's events: they do not apply to an unstained control's.
      negative: v.negativeSource !== "internal" ? F.negative : { ...F.negative, ...H({ lower: O, upper: _ }) }
    } : _ !== void 0 && R !== void 0 && g.choice.negative !== "unstained" && (F = {
      channel: g.channel,
      positive: { fileId: g.file.id, lower: R, ...H({ upper: V }) },
      negative: { fileId: g.file.id, upper: _, ...H({ lower: O }) }
    }), m.set(g.file.id, {
      planned: v,
      spec: F,
      moved: [O, _, R, V].some((x) => x !== void 0)
    });
  }
  const u = (g) => {
    var v;
    return ((v = m.get(l.get(g) ?? "")) == null ? void 0 : v.spec) ?? null;
  }, p = i.channels.map((g) => g.pnn).filter((g) => u(g) !== null), h = Zi(o, p, p.map((g) => u(g))), w = new Map(h.rows.map((g) => [g.channel, g])), C = p.filter((g) => {
    var v;
    return ((v = w.get(g)) == null ? void 0 : v.calculated) != null;
  }), f = C.map((g) => u(g)), M = C.length < 2 ? null : C.length === p.length ? h : Zi(o, C, f);
  M == null || M.rows.forEach((g) => w.set(g.channel, g));
  const j = a.map((g) => {
    const v = m.get(g.file.id) ?? null, O = v !== null, _ = (v == null ? void 0 : v.spec) ?? null, R = _ !== null && _.negative.fileId === g.file.id && _.negative.upper !== void 0;
    return {
      file: g.file,
      detected: g.detected,
      role: g.role,
      channel: g.channel,
      chosen: g.chosen,
      duplicate: g.role === "single-stain" && g.channel !== null && !O,
      planned: (v == null ? void 0 : v.planned) ?? null,
      spec: _,
      negativeLower: R ? _.negative.lower ?? null : null,
      negativeUpper: R ? _.negative.upper : null,
      positiveLower: (_ == null ? void 0 : _.positive.lower) ?? null,
      positiveUpper: (_ == null ? void 0 : _.positive.upper) ?? null,
      boundariesMoved: (v == null ? void 0 : v.moved) ?? !1,
      row: O && g.channel !== null ? w.get(g.channel) ?? null : null
    };
  }), S = j.filter((g) => g.role === "mixed").map((g) => g.file), k = new Set(f.flatMap((g) => [g.positive.fileId, g.negative.fileId])), A = o.filter((g) => k.has(g.id)), P = S.find(ko) ?? o.find(ko) ?? null;
  return {
    channels: i.channels,
    files: j,
    otherChannels: n.otherChannels,
    matrixChannels: C,
    estimate: M,
    channelsWithoutControl: i.channels.map((g) => g.pnn).filter((g) => !C.includes(g)),
    reference: M && (P != null && P.embedded) ? { fileId: P.id, differences: zr(M, P.embedded) } : null,
    settings: M ? Hl(A, S, C) : [],
    brightness: M ? S.map((g) => ({
      fileId: g.id,
      findings: Xl(o, C, f, M.matrix, g)
    })) : [],
    fmo: M ? j.filter((g) => g.role === "fmo" && g.channel !== null && C.includes(g.channel)).map((g) => ({
      fileId: g.file.id,
      omitted: g.channel,
      residuals: Yl(g.file, g.channel, C, M.matrix)
    })) : []
  };
}
function uc(n) {
  const t = new Map(n.files.map((i) => [i.file.id, i])), o = (i) => ({
    ...i.lower !== void 0 && Number.isFinite(i.lower) ? { lower: i.lower } : {},
    ...i.upper !== void 0 && Number.isFinite(i.upper) ? { upper: i.upper } : {}
  });
  return n.matrixChannels.map((i) => {
    const a = n.files.find((m) => {
      var u, p;
      return ((u = m.spec) == null ? void 0 : u.channel) === i && ((p = m.row) == null ? void 0 : p.channel) === i;
    }), l = a.spec, c = t.get(l.negative.fileId).file;
    return {
      channel: i,
      row: "control",
      events: { fileName: a.file.fileName, count: a.row.positiveCount, ...o(l.positive) },
      negative: { fileName: c.fileName, count: a.row.negativeCount, ...o(l.negative) }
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
  for (let o = 2; ; o++) if (!t.has(`${n} ${o}`)) return `${n} ${o}`;
}
function pc(n, t) {
  switch (n.code) {
    case "few-positive-events":
      return t("Only {count} positive events (fewer than {limit}).", { count: n.count, limit: Vs });
    case "few-negative-events":
      return t("Only {count} negative events (fewer than {limit}).", { count: n.count, limit: Vs });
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
    case "saturated":
      return t("Its positive events are at the top of the range: the detector was saturated, and no row can be calculated. Record the control dimmer, or at the voltage of a dimmer sample.");
    default:
      return t("The positive events are not above the negative events: no row.");
  }
}
function fc(n, t, o, i) {
  var l, c, m, u, p, h, w, C;
  if (o) return [i("Its channels are not the controls': not used.")];
  if (!n) return [];
  const a = [];
  if (n.duplicate && n.channel !== null) {
    const f = t.files.find((M) => M.planned !== null && M.channel === n.channel);
    a.push(i("Not used: {file} is the control for {channel}.", { file: (f == null ? void 0 : f.file.fileName) ?? "", channel: n.channel }));
  }
  n.role === "single-stain" && n.channel === null && a.push(i("Choose its channel.")), ((l = n.planned) == null ? void 0 : l.problem) === "no-negative-population" && a.push(i("No negative peak was found. Bead controls carry their own negative beads: mark the two populations by hand, or choose Cells to use the unstained control.")), ((c = n.planned) == null ? void 0 : c.problem) === "no-unstained-control" && a.push(i("No negative population, and no unstained control to take one from.")), ((m = n.planned) == null ? void 0 : m.negativeReason) === "own-peak-not-negative" ? a.push(i("Its lower peak is above the unstained control's events, so it is not a negative population: the unstained control is used.")) : ((u = n.planned) == null ? void 0 : u.negativeReason) === "own-peak-small" && a.push(i("It has only {count} negative events of its own: the unstained control is used.", { count: ((p = n.planned.split) == null ? void 0 : p.negativeCount) ?? 0 })), (h = n.planned) != null && h.scatterDiffers && a.push(i("The unstained control is of other particles (its scatter differs)."));
  for (const f of ((w = n.row) == null ? void 0 : w.warnings) ?? []) a.push(pc(f, i));
  if (n.role === "single-stain" || n.role === "fmo") {
    for (const f of n.detected.notes)
      f === "named-channel-has-no-signal" ? a.push(i("Named for a channel that holds no signal.")) : f === "name-and-signal-disagree" ? a.push(i("Named for this channel, but brightest in {channel}.", { channel: ((C = n.detected.brightest) == null ? void 0 : C.channel) ?? "?" })) : f === "name-fits-several-channels" && a.push(i("Its name fits several channels."));
    n.chosen && n.role === "single-stain" && n.channel !== null && n.detected.brightest && n.detected.brightest.channel !== n.channel && a.push(i("Brightest in {channel}.", { channel: n.detected.brightest.channel }));
  }
  return n.detected.notes.includes("weak-signal") && n.role === "unknown" && a.push(i("A little signal, not enough for a control.")), n.boundariesMoved && a.push(i("Boundaries set by hand.")), a;
}
function gc(n, t) {
  return n.chosen ? t("Chosen") : n.detected.matchedBy === "name-and-signal" ? t("Name and signal") : n.detected.matchedBy === "name" ? t("Name") : n.detected.matchedBy === "signal" ? t("Signal") : "";
}
function xc(n, t, o) {
  var l;
  const i = [];
  n.channelsWithoutControl.length > 0 && i.push(n.brightness.length > 0 || n.fmo.length > 0 ? o("No usable control for {channels}: left out of the matrix. A sample stained in one of them is not compensated for it, and the findings below may come from it.", { channels: n.channelsWithoutControl.join(", ") }) : o("No usable control for {channels}: left out of the matrix.", { channels: n.channelsWithoutControl.join(", ") }));
  for (const c of n.settings)
    c.code === "setting-differs" ? i.push(c.setting === "voltage" ? o("{file}: {channel} was run at {value} V, the others at {expected} V. Spillover changes with voltage.", {
      file: t(c.fileId),
      channel: c.channel,
      value: c.value,
      expected: c.expected
    }) : o("{file}: {channel} was run at gain {value}, the others at {expected}.", {
      file: t(c.fileId),
      channel: c.channel,
      value: c.value,
      expected: c.expected
    })) : c.code === "settings-not-recorded" ? i.push(o("No file records a voltage or a gain for {channels}: the settings were not compared.", { channels: c.channels.join(", ") })) : c.code === "cytometer-differs" ? i.push(o("{file} was run on {cytometer}, the others on {expected}.", {
      file: t(c.fileId),
      cytometer: c.cytometer,
      expected: c.expected
    })) : i.push(o("{file} was acquired on {date}, the others on {expected}.", {
      file: t(c.fileId),
      date: c.acquired,
      expected: c.expected
    }));
  const a = /* @__PURE__ */ new Map();
  for (const { fileId: c, findings: m } of n.brightness)
    for (const u of m)
      u.exceeds && u.ratio > (((l = a.get(u.channel)) == null ? void 0 : l.ratio) ?? 0) && a.set(u.channel, { fileId: c, ratio: u.ratio });
  for (const [c, { fileId: m, ratio: u }] of a)
    i.push(o("{channel}: {file} is {ratio} times as bright as the control reaches, so the spillover of its brightest events is extrapolated.", {
      channel: c,
      file: t(m),
      ratio: ge(u, 3)
    }));
  for (const { fileId: c, omitted: m, residuals: u } of n.fmo) {
    const p = u.filter((h) => h.flagged);
    p.length === 0 && i.push(o("{file}: nothing is left in {channel} after compensation ({count} stained channels checked).", {
      file: t(c),
      channel: m,
      count: u.length
    }));
    for (const h of p)
      i.push(h.residual > 0 ? o("{file}: {value} of {source} is left in {receiver} after compensation. The coefficient looks too small.", {
        file: t(c),
        value: Ae(h.residual),
        source: h.source,
        receiver: h.receiver
      }) : o("{file}: {receiver} is pulled {value} of {source} below its level after compensation. The coefficient looks too large.", {
        file: t(c),
        value: Ae(-h.residual),
        source: h.source,
        receiver: h.receiver
      }));
  }
  if (n.reference && n.reference.differences.length > 0) {
    const c = n.reference.differences[0], m = n.reference.differences.filter((u) => Math.abs(u.difference) > Math.max(Eo, hc * (u.uncertainty ?? 0))).length;
    i.push(o("Against the matrix embedded in {file}: the largest difference is {source} into {receiver}, {calculated} calculated against {reference}. {count} of {total} coefficients differ by more than {threshold} and more than five standard errors.", {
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
  return i;
}
const Zs = {
  negativeLower: void 0,
  negativeUpper: void 0,
  positiveLower: void 0,
  positiveUpper: void 0
}, vc = {
  negativeLower: "Lower boundary of the negative events",
  negativeUpper: "Upper boundary of the negative events",
  positiveLower: "Lower boundary of the positive events",
  positiveUpper: "Upper boundary of the positive events"
};
function bc({ entry: n, files: t, onBoundaries: o, onReset: i }) {
  var U, I;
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
  const { scale: f, counts: M, otherCounts: j, sorted: S } = p, k = { width: le.width - le.left - le.right, height: le.height - le.top - le.bottom }, A = (B) => le.left + (Ls(B, f.cofactor) - f.lo) / (f.hi - f.lo) * k.width, P = (B) => Math.max(le.left, Math.min(le.left + k.width, B)), g = (B) => {
    const X = C.current.getBoundingClientRect(), de = (B - X.left) / X.width * le.width, te = (P(de) - le.left) / k.width;
    return Vt(f.lo + te * (f.hi - f.lo), f.cofactor);
  }, v = (B, X) => {
    const de = Math.max(1, ...B), te = k.width / B.length, ae = le.top + k.height;
    let ie = X ? `M${le.left},${ae}` : "";
    return B.forEach((L, ne) => {
      const Fe = ae - L / de * k.height, ve = le.left + ne * te;
      ie += `${ie === "" ? "M" : "L"}${ve.toFixed(1)},${Fe.toFixed(1)}L${(ve + te).toFixed(1)},${Fe.toFixed(1)}`;
    }), X ? `${ie}L${le.left + k.width},${ae}Z` : ie;
  }, O = { lo: Vt(f.lo, f.cofactor), hi: Vt(f.hi, f.cofactor) }, _ = (B) => (h == null ? void 0 : h.which) === B ? h.value : n[B], R = _("negativeUpper"), V = _("positiveLower"), H = R === null ? null : _("negativeLower") ?? O.lo, F = V === null ? null : _("positiveUpper") ?? O.hi, x = (B, X) => {
    const [de, te] = B === "negativeLower" ? [O.lo, R ?? O.hi] : B === "negativeUpper" ? [H ?? O.lo, V ?? O.hi] : B === "positiveLower" ? [R ?? O.lo, F ?? O.hi] : [V ?? O.lo, O.hi];
    return Math.max(de, Math.min(te, X));
  }, z = (B, X) => {
    if (w(null), X === (n[B] ?? (B === "negativeLower" ? O.lo : B === "positiveUpper" ? O.hi : null))) return;
    const de = (f.hi - f.lo) / Gt / 2, te = Ls(X, f.cofactor), ae = B === "negativeLower" && te <= f.lo + de || B === "positiveUpper" && te >= f.hi - de;
    o({ [B]: ae ? void 0 : X });
  }, G = (B, X) => {
    const de = B.startsWith("negative") ? "negative" : "positive", te = B.endsWith("Lower") ? "lower" : "upper", ae = P(A(X)), ie = (L) => {
      const ne = Ls(X, f.cofactor) + L * (f.hi - f.lo) / Gt;
      z(B, x(B, Vt(ne, f.cofactor)));
    };
    return /* @__PURE__ */ e.jsxs(
      "g",
      {
        className: `gl-comp-controls-handle is-${de} is-${te}`,
        role: "slider",
        tabIndex: 0,
        "aria-label": a(vc[B]),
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
          (h == null ? void 0 : h.which) === B && w({ which: B, value: x(B, g(L.clientX)) });
        },
        onPointerUp: (L) => {
          var ne, Fe;
          (h == null ? void 0 : h.which) === B && ((Fe = (ne = L.currentTarget).releasePointerCapture) == null || Fe.call(ne, L.pointerId), z(B, h.value));
        },
        onPointerCancel: () => w(null),
        children: [
          /* @__PURE__ */ e.jsx("rect", { x: ae - 7, y: le.top, width: 14, height: k.height, fill: "transparent" }),
          /* @__PURE__ */ e.jsx("line", { x1: ae, x2: ae, y1: le.top, y2: le.top + k.height }),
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
  }, Y = _("negativeLower"), r = _("positiveUpper"), xe = V === null ? 0 : (r === null ? S.length : q(r)) - q(V), J = R === null ? ((U = n.row) == null ? void 0 : U.negativeCount) ?? 0 : q(R) - (Y === null ? 0 : q(Y)), W = () => {
    o({ ...Zs, negativeUpper: S[Math.floor(S.length * 0.1)], positiveLower: S[Math.floor(S.length * 0.5)] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-histogram", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-histogram-head", children: [
      /* @__PURE__ */ e.jsx("strong", { children: a("{file}: events in {channel}", { file: n.file.fileName, channel: l }) }),
      n.boundariesMoved && /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: i, children: a("Reset boundaries") }),
      n.spec === null && ((I = n.planned) == null ? void 0 : I.problem) === "no-negative-population" && /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn gl-comp-controls-by-hand", onClick: W, children: a("Mark by hand") })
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
          R !== null && H !== null && /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-controls-negative",
              x: P(A(H)),
              y: le.top,
              width: Math.max(0, P(A(R)) - P(A(H))),
              height: k.height
            }
          ),
          V !== null && F !== null && /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-controls-positive",
              x: P(A(V)),
              y: le.top,
              width: Math.max(0, P(A(F)) - P(A(V))),
              height: k.height
            }
          ),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-controls-own", d: v(M, !0) }),
          j && /* @__PURE__ */ e.jsx("path", { className: "gl-comp-controls-other", d: v(j, !1) }),
          /* @__PURE__ */ e.jsx("line", { className: "gl-comp-controls-axis", x1: le.left, x2: le.left + k.width, y1: le.top + k.height, y2: le.top + k.height }),
          Br(f).map((B) => {
            const X = le.left + B.at * k.width;
            return /* @__PURE__ */ e.jsxs("g", { className: "gl-comp-controls-tick", children: [
              /* @__PURE__ */ e.jsx("line", { x1: X, x2: X, y1: le.top + k.height, y2: le.top + k.height + 4 }),
              /* @__PURE__ */ e.jsx("text", { x: X, y: le.height - 6, textAnchor: "middle", children: B.label })
            ] }, B.label);
          }),
          H !== null && G("negativeLower", H),
          R !== null && G("negativeUpper", R),
          F !== null && G("positiveUpper", F),
          V !== null && G("positiveLower", V)
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs("p", { className: "gl-comp-controls-counts", children: [
      V !== null && /* @__PURE__ */ e.jsx("span", { className: "is-positive", children: r === null ? a("Positive: {count} events at or above {value}", { count: xe.toLocaleString("en-US"), value: $n(V) }) : a("Positive: {count} events from {lower} to {upper}", { count: xe.toLocaleString("en-US"), lower: $n(V), upper: $n(r) }) }),
      R !== null ? /* @__PURE__ */ e.jsx("span", { className: "is-negative", children: Y === null ? a("Negative: {count} events below {value}", { count: J.toLocaleString("en-US"), value: $n(R) }) : a("Negative: {count} events from {lower} to {upper}", { count: J.toLocaleString("en-US"), lower: $n(Y), upper: $n(R) }) }) : m ? /* @__PURE__ */ e.jsx("span", { className: "is-negative", children: a("Negative: all {count} events of {file} (dashed line)", { count: J.toLocaleString("en-US"), file: m.fileName }) }) : null
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: a("Each set of events has a lower and an upper boundary: drag one, or select it and use the arrow keys. Events outside both sets are not used.") })
  ] });
}
function yc({ workspaceFiles: n, takenNames: t, onAdd: o, onClose: i }) {
  const { t: a } = Oe(), [l] = T.useState(() => n.filter(({ sample: W }) => W.instrument === "flow")), [c, m] = T.useState([]), [u, p] = T.useState({}), [h, w] = T.useState(null), [C, f] = T.useState(() => mc("Calculated matrix", t)), [M, j] = T.useState(null), [S, k] = T.useState(!1), [A, P] = T.useState(!1), g = T.useRef(null), v = T.useMemo(
    () => [...l, ...c].map(({ id: W, name: U, sample: I }) => wr(I, W, U)),
    [l, c]
  ), O = v.filter((W) => {
    var U;
    return ((U = u[W.id]) == null ? void 0 : U.role) === "ignored";
  }).map((W) => W.id).join(""), _ = T.useMemo(() => cc(v, u), [v, O]), R = T.useMemo(() => dc(_, u), [_, u]), V = T.useMemo(() => new Map(R.files.map((W) => [W.file.id, W])), [R]), H = (W) => {
    var U;
    return ((U = v.find((I) => I.id === W)) == null ? void 0 : U.fileName) ?? W;
  }, F = (h !== null ? V.get(h) : void 0) ?? R.files.find((W) => W.planned !== null) ?? null, x = T.useMemo(() => xc(R, H, a), [R, a]), z = (W, U) => {
    j(null), p((I) => ({ ...I, [W]: { ...I[W], ...U } }));
  }, G = async (W) => {
    k(!0), j(null);
    try {
      const U = [];
      for (const I of W)
        try {
          const B = new Cr(Sr(await I.arrayBuffer()));
          if (B.instrument !== "flow") throw new Error(a("not a flow cytometry file"));
          U.push({ id: `added-${Date.now()}-${U.length}-${I.name}`, name: I.name, sample: B });
        } catch (B) {
          j(a("{file} could not be read: {reason}", { file: I.name, reason: B instanceof Error ? B.message : String(B) }));
        }
      m((I) => [...I, ...U.filter((B) => ![...l, ...I].some((X) => X.name === B.name))]);
    } finally {
      k(!1);
    }
  }, q = (W) => {
    const U = Array.from(W.currentTarget.files ?? []);
    W.currentTarget.value = "", U.length > 0 && G(U);
  }, Y = () => void ei(g.current, { "application/vnd.isac.fcs": [".fcs"] }, "Compensation controls", !0).then((W) => {
    W && W.length > 0 && G(W);
  }), r = async () => {
    if (R.estimate) {
      P(!0), j(null);
      try {
        const W = await Nr(
          R.matrixChannels,
          R.estimate.matrix,
          uc(R),
          C.trim().normalize("NFC").slice(0, 200) || "Calculated matrix"
        );
        i(o(W));
      } catch (W) {
        j(W instanceof Error ? W.message : String(W));
      } finally {
        P(!1);
      }
    }
  }, xe = R.estimate ? Math.max(0, ...R.estimate.matrix.flatMap((W, U) => W.filter((I, B) => U !== B).map(Math.abs))) : 0, J = Object.keys(u).length > 0;
  return /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (W) => {
    W.key === "Escape" && i();
  }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-controls", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-controls-title", children: [
    /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-controls-title", children: a("Calculate a matrix from single-stained controls") }),
    /* @__PURE__ */ e.jsx("p", { className: "gl-comp-controls-intro", children: a("Each file is read for what it is: a single-stained control and its channel, an unstained control, an FMO control or a stained sample. Correct anything read wrongly. The matrix is added to the list of matrices and compensates no file until you use it.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-bar", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: S, onClick: Y, children: a(S ? "Reading…" : "Add FCS files…") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: !J, onClick: () => {
        p({}), j(null);
      }, children: a("Reset to what was read") }),
      /* @__PURE__ */ e.jsx("span", { className: "gl-hint", children: a("{files} files · {controls} controls used · {channels} channels in the matrix", {
        files: v.length,
        controls: R.files.filter((W) => W.planned !== null).length,
        channels: R.matrixChannels.length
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
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-controls-files", children: v.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: a("No flow files yet. Add the control files, and a stained sample of the same experiment if you have one.") }) : /* @__PURE__ */ e.jsxs("table", { className: "gl-comp-controls-table", children: [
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
        /* @__PURE__ */ e.jsx("tbody", { children: v.map((W) => {
          const U = V.get(W.id) ?? null, I = u[W.id] ?? {}, B = I.role === "ignored" ? "ignored" : (U == null ? void 0 : U.role) ?? "ignored", X = _.otherChannels.includes(W.id), de = fc(U, R, X, a), te = B === "single-stain" || B === "fmo", ae = (F == null ? void 0 : F.file.id) === W.id;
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
                      R.channels.map((ie) => /* @__PURE__ */ e.jsx("option", { value: ie.pnn, children: ie.pnn }, ie.pnn))
                    ]
                  }
                ) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: U && B !== "ignored" ? gc(U, a) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: U != null && U.planned ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": a("Particles of {file}", { file: W.fileName }),
                    value: I.kind ?? "auto",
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
                    value: I.negative ?? "auto",
                    onChange: (ie) => z(W.id, { negative: ie.currentTarget.value }),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "auto", children: I.negative !== void 0 && I.negative !== "auto" ? a("Automatic") : U.spec === null ? a("Automatic: none found") : U.spec.negative.fileId === W.id ? a("Automatic: its own") : a("Automatic: unstained") }),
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
        F != null && F.planned && F.channel !== null ? /* @__PURE__ */ e.jsx(
          bc,
          {
            entry: F,
            files: _.files,
            onBoundaries: (W) => z(F.file.id, W),
            onReset: () => z(F.file.id, Zs)
          }
        ) : /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: a("Select a single-stained control to see its events and the boundaries of its negative and positive events.") }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-report", children: [
          /* @__PURE__ */ e.jsx("h4", { children: a("Findings") }),
          x.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: R.estimate ? a("Nothing to report.") : a("At least two channels need a control.") }) : /* @__PURE__ */ e.jsx("ul", { children: x.map((W) => /* @__PURE__ */ e.jsx("li", { children: W }, W)) })
        ] })
      ] })
    ] }),
    R.estimate && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-matrix", children: [
      /* @__PURE__ */ e.jsx("h4", { children: a("Calculated matrix · {count} channels", { count: R.matrixChannels.length }) }),
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-controls-matrix-scroll", children: /* @__PURE__ */ e.jsxs("table", { "aria-label": a("Calculated spillover matrix"), children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { title: a("Rows are the fluorochrome, columns the channel it spills into."), children: a("From \\ into") }),
          R.matrixChannels.map((W) => /* @__PURE__ */ e.jsx("th", { children: W.replace(/-A$/i, "") }, W))
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: R.estimate.matrix.map((W, U) => /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: R.matrixChannels[U].replace(/-A$/i, "") }),
          W.map((I, B) => /* @__PURE__ */ e.jsx(
            "td",
            {
              style: Ho(I, xe, U === B),
              title: `${R.matrixChannels[U]} → ${R.matrixChannels[B]}: ${Ae(I, !1, 4)}` + (U !== B && R.estimate.rows[U].uncertainty ? ` ± ${Ae(R.estimate.rows[U].uncertainty[B], !1, 2)}` : ""),
              children: U === B ? "100%" : I === 0 ? "·" : `${(100 * I).toFixed(2)}%`
            },
            R.matrixChannels[B]
          ))
        ] }, R.matrixChannels[U])) })
      ] }) })
    ] }),
    M && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: M }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions gl-comp-controls-actions", children: [
      /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-controls-name", children: [
        /* @__PURE__ */ e.jsx("span", { children: a("Name") }),
        /* @__PURE__ */ e.jsx("input", { value: C, maxLength: 200, onChange: (W) => f(W.currentTarget.value) })
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", onClick: () => i(), children: a("Close") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", disabled: !R.estimate || A, onClick: () => void r(), children: a("Add to matrices") })
    ] })
  ] }) });
}
function jc(n, t) {
  return n.type === "embedded" ? t("Embedded · {file}", { file: n.fileName }) : n.type === "external" ? t("From {file}", { file: n.label }) : n.type === "imported" ? t("Imported · {file}", { file: n.fileName }) : n.type === "edited" ? t("Edited from {name}", { name: n.from }) : n.type === "empty" ? t("Empty") : n.type === "calculated" ? t("Calculated · {count} controls", { count: n.controls }) : t("Preset · {name}", { name: n.presetId });
}
function ha({ row: n }) {
  const { t } = Oe();
  if (n.number === null) return null;
  const o = `M${n.number}`;
  return /* @__PURE__ */ e.jsxs(
    "span",
    {
      className: "gl-comp-lib-tag" + (n.primary ? " is-primary" : ""),
      title: n.primary ? t("{tag}, the primary matrix: the one in use when the data came in", { tag: o }) : o,
      children: [
        /* @__PURE__ */ e.jsx(Mr, { size: 12 }),
        o
      ]
    }
  );
}
function ts(n) {
  return n.number === null ? n.name : `M${n.number} ${n.name}`;
}
function wc({
  rows: n,
  fileCount: t,
  unsavedEmbeddedFiles: o = [],
  busy: i,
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
  controls: M
}) {
  const { t: j } = Oe(), S = T.useRef(null), [k, A] = T.useState(null), [P, g] = T.useState(null), [v, O] = T.useState(null), [_, R] = T.useState(null), [V, H] = T.useState(null), [F, x] = T.useState({}), [z, G] = T.useState(null), [q, Y] = T.useState(!1), [r, xe] = T.useState(null), J = async (L) => {
    xe(null);
    try {
      xe({ text: await C(L), error: !1 });
    } catch (ne) {
      xe({ text: ne instanceof Error ? ne.message : String(ne), error: !0 });
    }
  }, W = (L) => {
    var Fe;
    const ne = (Fe = L.currentTarget.files) == null ? void 0 : Fe[0];
    L.currentTarget.value = "", ne && J(ne);
  }, U = () => void ei(S.current, { "text/csv": [".csv", ".tsv", ".txt"] }, "Spillover matrix").then((L) => {
    L != null && L[0] && J(L[0]);
  }), I = () => {
    if (!k) return;
    const L = n.find(({ id: ne }) => ne === k.id);
    A(null), L && k.draft.trim() !== L.name && c(L, k.draft);
  }, B = async (L) => {
    xe(null);
    try {
      await m(L);
    } catch (ne) {
      xe({ text: ne instanceof Error ? ne.message : String(ne), error: !0 });
    }
  }, X = (L) => ({
    ...L,
    name: j("{name}, version {version}", { name: L.name, version: L.version })
  }), de = (L) => [
    {
      label: j("Use this version…"),
      className: "gl-comp-version-use",
      disabled: i || !l || L.active && L.filesUsing === t,
      title: l ? L.active && L.filesUsing === t ? j("Every file is already compensated with this version.") : j("Compensate every file with this version. The other versions stay as they are.") : j("The matrix of a hosted SCE is chosen in R."),
      onClick: () => g(X(L))
    },
    {
      label: j("Duplicate and edit…"),
      className: "gl-comp-version-edit",
      disabled: i || !u,
      title: j(u ? "Copy this version as a new matrix, use the copy for every file and edit its coefficients beside the plots. This version stays as it is." : "The matrix of a hosted SCE is chosen in R."),
      onClick: () => O({ row: X(L), copy: qi(X(L).name, new Set(n.map(({ name: ne }) => ne))) })
    },
    { label: j("Duplicate"), className: "gl-comp-version-duplicate", disabled: i, onClick: () => void B(X(L)) },
    { label: j("Export CSV…"), className: "gl-comp-version-export", onClick: () => G(X(L)) },
    ...w && L.canDelete ? [{ label: j("Delete…"), className: "gl-comp-version-delete", danger: !0, disabled: i, onClick: () => H(L) }] : []
  ], te = (L) => {
    var ye;
    const ne = new Date(((ye = L.profile) == null ? void 0 : ye.createdAt) ?? ""), Fe = Number.isNaN(ne.getTime()) ? "" : ` · ${ne.toLocaleString()}`, ve = L.parentVersion === null ? j("Baseline") : L.revisionReason === "reset-to-baseline" ? j("Reset to the baseline from version {version}", { version: L.parentVersion }) : j("Edited from version {version}", { version: L.parentVersion }), Sn = L.filesUsing > 0 && !(L.active && L.filesUsing === t) ? ` · ${j("{used} of {files} files", { used: L.filesUsing, files: t })}` : "";
    return `${ve}${Fe}${Sn}`;
  }, ae = (L) => [
    {
      label: j("Use for the workspace…"),
      className: "gl-comp-lib-use",
      disabled: i || !l || L.unusable !== null || L.active && L.filesUsing === t,
      title: l ? L.unusable !== null ? j("GateLab cannot store this matrix, so only its own file uses it: {reason}", { reason: L.unusable }) : L.active && L.filesUsing === t ? j("Every file is already compensated with this matrix.") : void 0 : j("The matrix of a hosted SCE is chosen in R."),
      onClick: () => g(L)
    },
    ...L.canRename ? [{
      label: j("Rename…"),
      className: "gl-comp-lib-rename",
      disabled: i,
      onClick: () => A({ id: L.id, draft: L.name })
    }] : [],
    {
      label: j("Duplicate and edit…"),
      className: "gl-comp-lib-edit",
      disabled: i || !u || L.unusable !== null,
      title: u ? L.unusable !== null ? j("GateLab cannot store this matrix, so only its own file uses it: {reason}", { reason: L.unusable }) : j("Copy this matrix, use the copy for every file and edit its coefficients beside the plots. This matrix stays as it is.") : j("The matrix of a hosted SCE is chosen in R."),
      onClick: () => O({ row: L, copy: qi(L.name, new Set(n.map(({ name: ne }) => ne))) })
    },
    { label: j("Duplicate"), className: "gl-comp-lib-duplicate", disabled: i || L.unusable !== null, onClick: () => void B(L) },
    { label: j("Export CSV…"), className: "gl-comp-lib-export", onClick: () => G(L) },
    ...L.canDelete ? [{ label: j("Delete…"), className: "gl-comp-lib-delete", danger: !0, disabled: i, onClick: () => R(L) }] : []
  ], ie = n.find(({ active: L }) => L) ?? null;
  return /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-matrices", "aria-labelledby": "comp-matrices-heading", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrices-head", children: [
      /* @__PURE__ */ e.jsx("h3", { id: "comp-matrices-heading", children: j("Matrices") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: i, onClick: f ?? U, children: j("Import CSV/TSV…") }),
      M && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-mini-btn gl-comp-lib-calculate",
          disabled: i,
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
        (k == null ? void 0 : k.id) === L.id ? /* @__PURE__ */ e.jsx(
          "input",
          {
            className: "gl-comp-lib-name-input",
            "aria-label": j("Name of {name}", { name: L.name }),
            value: k.draft,
            autoFocus: !0,
            maxLength: 200,
            onChange: (ne) => A({ id: L.id, draft: ne.currentTarget.value }),
            onBlur: I,
            onKeyDown: (ne) => {
              ne.key === "Enter" ? (ne.preventDefault(), I()) : ne.key === "Escape" && (ne.preventDefault(), ne.stopPropagation(), A(null));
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
        const ne = F[L.id] ?? L.active, Fe = `comp-versions-${L.id.replace(/[^A-Za-z0-9_-]/g, "_")}`;
        return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-comp-lib-versions-toggle",
              "aria-expanded": ne,
              "aria-controls": Fe,
              onClick: () => x((ve) => ({ ...ve, [L.id]: !ne })),
              children: j("{count} versions", { count: L.versions.length })
            }
          ),
          ne && /* @__PURE__ */ e.jsx("ol", { id: Fe, className: "gl-comp-lib-versions", "aria-label": j("Versions of {name}", { name: L.name }), children: [...L.versions].reverse().map((ve) => {
            var Sn;
            return /* @__PURE__ */ e.jsxs(
              "li",
              {
                className: "gl-comp-lib-version" + (ve.active ? " is-active" : ""),
                "data-profile-id": (Sn = ve.profile) == null ? void 0 : Sn.profileId,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-lib-text", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-version-name", children: j("Version {version}", { version: ve.version }) }),
                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-meta", children: te(ve) })
                  ] }),
                  ve.active && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-active", children: j("Active") }),
                  /* @__PURE__ */ e.jsx(
                    Vi,
                    {
                      label: j("{name}: version actions", { name: X(ve).name }),
                      items: de(ve),
                      icon: /* @__PURE__ */ e.jsx(Wi, { size: 16 }),
                      className: "gl-comp-lib-menu"
                    }
                  )
                ]
              },
              ve.id
            );
          }) })
        ] });
      })()
    ] }, L.id)) }),
    o.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-hint gl-comp-lib-unsaved", children: j("The workspace cannot be saved while files use their own embedded matrix beside stored matrices: {files}. Use a matrix for the workspace, set those files to Original, or delete the stored matrices no file uses.", {
      files: o.join(", ")
    }) }),
    r && /* @__PURE__ */ e.jsx("div", { className: r.error ? "gl-comp-error" : "gl-comp-status", role: r.error ? "alert" : "status", children: r.text }),
    v && u && /* @__PURE__ */ e.jsx(
      Ao,
      {
        row: v.row,
        copy: v.copy,
        plan: a(v.row),
        revertible: o.length === 0,
        busy: i,
        onUse: async (L) => {
          await u(L, v.copy), xe(null), p == null || p(v.copy);
        },
        onClose: () => O(null)
      }
    ),
    P && l && /* @__PURE__ */ e.jsx(
      Ao,
      {
        row: P,
        plan: a(P),
        revertible: o.length === 0,
        busy: i,
        onUse: async (L) => {
          await l(L), xe(null);
        },
        onClose: () => g(null)
      }
    ),
    _ && /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (L) => {
      L.key === "Escape" && R(null);
    }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-matrix-delete-title", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-matrix-delete-title", children: j("Delete {name}?", { name: ts(_) }) }),
      /* @__PURE__ */ e.jsx("p", { children: j("It leaves the workspace's list of matrices. No file is compensated with it.") }),
      /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", autoFocus: !0, onClick: () => R(null), children: j("Cancel") }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "gl-btn gl-btn-danger",
            onClick: () => {
              h(_), R(null);
            },
            children: j("Delete")
          }
        )
      ] })
    ] }) }),
    V && w && /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (L) => {
      L.key === "Escape" && H(null);
    }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-version-delete-title", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-version-delete-title", children: j("Delete {name}?", { name: ts(X(V)) }) }),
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
    q && M && /* @__PURE__ */ e.jsx(
      yc,
      {
        workspaceFiles: M.files,
        takenNames: new Set(n.map(({ name: L }) => L)),
        onAdd: M.onAdd,
        onClose: (L) => {
          Y(!1), L !== void 0 && xe({ text: L, error: !1 });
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
  plan: o,
  revertible: i,
  busy: a,
  onUse: l,
  onClose: c
}) {
  const { t: m } = Oe(), [u, p] = T.useState(!1), [h, w] = T.useState(!1), [C, f] = T.useState(null), M = o.uncovered.length > 0, j = async () => {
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
    /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-matrix-switch-title", children: t === void 0 ? m("Use {name} for the workspace", { name: ts(n) }) : m("Duplicate and edit {name}", { name: ts(n) }) }),
    t === void 0 ? /* @__PURE__ */ e.jsx("p", { children: m("Every file in the workspace ({count}) is compensated with {name}.", { count: o.fileCount, name: n.name }) }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-copy", children: m("GateLab stores a copy, {copy}, and compensates every file in the workspace ({count}) with it, so the plots show each coefficient you change. {name} stays in the list as it is; use it again to go back.", {
        copy: t,
        count: o.fileCount,
        name: n.name
      }) }),
      /* @__PURE__ */ e.jsx("p", { children: m("Edited coefficients change no file until you choose Apply revised matrix, which asks again.") })
    ] }),
    /* @__PURE__ */ e.jsx("p", { children: o.gateCount > 0 ? m("Membership is recomputed for {gates} gates and {populations} populations drawn on channels this matrix compensates.", {
      gates: o.gateCount,
      populations: o.populationCount
    }) : m("No gate is drawn on a channel this matrix compensates.") }),
    o.leavingEmbedded.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-leaving", children: m("Leaving their own embedded matrix: {files}.", { files: o.leavingEmbedded.join(", ") }) }),
    !i && !M && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-irreversible", children: m("The workspace as it stands cannot be saved, so Revert workspace cannot return to it afterwards; it returns to the last state that was saved or checkpointed.") }),
    M && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-error gl-comp-lib-uncovered", role: "alert", children: [
      /* @__PURE__ */ e.jsx("p", { children: m("These files cannot be compensated with this matrix, so it cannot be used for the workspace:") }),
      /* @__PURE__ */ e.jsx("ul", { children: o.uncovered.map((S) => /* @__PURE__ */ e.jsx("li", { children: S.wrongInstrument ? m("{file}: not a file of this instrument kind", { file: S.name }) : S.missingChannels.length > 0 ? m("{file}: lacks {channels}", { file: S.name, channels: S.missingChannels.join(", ") }) : m("{file}: {reason}", { file: S.name, reason: S.message ?? "" }) }, S.name)) }),
      /* @__PURE__ */ e.jsx("p", { children: m("Remove these files from the workspace, or choose a matrix that covers their channels.") })
    ] }),
    !M && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement", children: [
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
          disabled: M || !u || h || a,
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
  scrubStep: o,
  className: i = "",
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
  ...M
}) {
  const { t: j } = Oe(), S = T.useRef(null), [k, A] = T.useState(!1), P = (g) => {
    var v, O, _;
    ((v = S.current) == null ? void 0 : v.pointerId) === g.pointerId && (S.current = null, A(!1), (_ = (O = g.currentTarget).hasPointerCapture) != null && _.call(O, g.pointerId) && g.currentTarget.releasePointerCapture(g.pointerId));
  };
  return /* @__PURE__ */ e.jsx(
    "input",
    {
      ...M,
      type: "number",
      className: `gl-scrubbable-number${k ? " is-scrubbing" : ""}${i ? ` ${i}` : ""}`,
      value: n,
      disabled: a,
      min: l,
      max: c,
      step: m,
      title: u ?? j("Type a value, use the arrows, or drag vertically to adjust"),
      onChange: (g) => t(g.currentTarget.value),
      onPointerDown: (g) => {
        var H, F;
        if (p == null || p(g), g.defaultPrevented || a || g.button !== 0) return;
        const v = g.currentTarget.getBoundingClientRect();
        if (g.clientX >= v.right - 18) return;
        const O = Number(n), _ = (o ?? Number(m)) || 0.1;
        if (!Number.isFinite(O) || !(_ > 0)) return;
        const R = String(_), V = R.includes("e-") ? Number(R.split("e-")[1]) : R.includes(".") ? R.split(".")[1].length : 0;
        S.current = {
          pointerId: g.pointerId,
          startY: g.clientY,
          startValue: O,
          step: _,
          decimals: V,
          lastSteps: 0
        }, (F = (H = g.currentTarget).setPointerCapture) == null || F.call(H, g.pointerId);
      },
      onPointerMove: (g) => {
        h == null || h(g);
        const v = S.current;
        if (!v || v.pointerId !== g.pointerId) return;
        const O = v.startY - g.clientY;
        if (Math.abs(O) < 3) return;
        const _ = O > 0 ? Math.floor(O / 4) : Math.ceil(O / 4);
        if (_ === v.lastSteps) return;
        let R = v.startValue + _ * v.step;
        const V = l === void 0 ? Number.NEGATIVE_INFINITY : Number(l), H = c === void 0 ? Number.POSITIVE_INFINITY : Number(c);
        Number.isFinite(V) && (R = Math.max(V, R)), Number.isFinite(H) && (R = Math.min(H, R)), S.current = { ...v, lastSteps: _ }, A(!0), t(R.toFixed(Math.min(10, v.decimals))), g.preventDefault();
      },
      onPointerUp: (g) => {
        w == null || w(g), P(g);
      },
      onPointerCancel: (g) => {
        C == null || C(g), P(g);
      },
      onLostPointerCapture: (g) => {
        var v;
        f == null || f(g), ((v = S.current) == null ? void 0 : v.pointerId) === g.pointerId && (S.current = null, A(!1));
      }
    }
  );
}
const si = T.createContext(Js), ii = T.createContext(0.85), oi = T.createContext(1), Fo = "", Ht = [];
let Ds = !1;
function Nc(n) {
  const t = { cancelled: !1, run: n };
  Ht.push(t);
  const o = () => {
    if (Ds) return;
    Ds = !0;
    const i = () => {
      Ds = !1;
      let l = Ht.shift();
      for (; l != null && l.cancelled; ) l = Ht.shift();
      l == null || l.run(), Ht.length > 0 && o();
    }, a = window;
    typeof a.requestIdleCallback == "function" ? a.requestIdleCallback(i, { timeout: 50 }) : typeof requestAnimationFrame == "function" ? requestAnimationFrame(i) : setTimeout(i, 0);
  };
  return o(), () => {
    t.cancelled = !0;
  };
}
function ss({
  title: n,
  panel: t,
  preview: o,
  sourceLabel: i,
  receiverLabel: a,
  minimumSize: l = 210,
  maximumSize: c = 420,
  densityColorCeiling: m,
  densitySmoothing: u,
  showZeroPile: p = !0
}) {
  const { t: h } = Oe(), w = T.useContext(si), C = T.useContext(ii), f = T.useContext(oi), M = T.useRef(null);
  T.useEffect(() => {
    const k = M.current;
    if (!k) return;
    let A = null, P = 0;
    const g = () => {
      var H;
      A = null;
      const _ = ((H = k.parentElement) == null ? void 0 : H.clientWidth) ?? 230, R = Math.max(l, Math.min(c, Math.floor(_)));
      if (R === P && k.childElementCount > 0) return;
      P = R;
      const V = ni(u, R);
      ns(k, {
        title: n,
        panel: t,
        preview: o,
        sourceLabel: i,
        receiverLabel: a,
        size: R,
        densityColorCeiling: m ?? ti(
          o,
          0.95,
          V,
          w
        ),
        densitySmoothingRadius: V,
        densityColorPower: w,
        pointAlpha: C,
        pointSize: f
      });
    }, v = () => {
      A !== null && cancelAnimationFrame(A), A = requestAnimationFrame(g);
    };
    v();
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(v);
    return O == null || O.observe(k.parentElement ?? k), () => {
      O == null || O.disconnect(), A !== null && cancelAnimationFrame(A);
    };
  }, [m, w, u, c, l, t, C, f, o, a, i, n]);
  const j = (k) => o.eventCount > 0 ? `${(k / o.eventCount * 100).toFixed(1)}%` : "0.0%", S = t.zeroPile.source > 0 || t.zeroPile.receiver > 0 || t.zeroPile.corner > 0;
  return /* @__PURE__ */ e.jsxs("figure", { className: "gl-comp-biplot", "aria-label": h("{title} density biplot; {source} on x, {receiver} on y", {
    title: n,
    source: i,
    receiver: a
  }), children: [
    /* @__PURE__ */ e.jsx("div", { ref: M, className: "gl-comp-biplot-surface" }),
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
  sourceLabel: o,
  receiverLabel: i,
  minimumSize: a,
  maximumSize: l,
  densityColorCeiling: c,
  densitySmoothing: m
}) {
  const { t: u } = Oe(), p = T.useContext(si), h = T.useContext(ii), w = T.useContext(oi), C = T.useRef(null);
  return T.useEffect(() => {
    const f = C.current;
    if (!f) return;
    let M = null, j = 0;
    const S = () => {
      var F;
      M = null;
      const P = ((F = f.parentElement) == null ? void 0 : F.clientWidth) ?? a, g = Math.max(a, Math.min(l, Math.floor(P)));
      if (g === j && f.dataset.cacheReady === "true") return;
      j = g, f.dataset.cacheReady = "false";
      const v = ni(m, g), O = c ?? ti(
        t,
        0.95,
        v,
        p
      );
      ns(f, {
        title: n,
        panel: t.original,
        preview: t,
        sourceLabel: o,
        receiverLabel: i,
        size: g,
        densityColorCeiling: O,
        densitySmoothingRadius: v,
        densityColorPower: p,
        pointAlpha: h,
        pointSize: w,
        canvasScale: 2
      });
      const _ = f.querySelector("canvas"), R = f.querySelector("svg"), V = document.createElement("div");
      ns(V, {
        title: n,
        panel: t.compensated,
        preview: t,
        sourceLabel: o,
        receiverLabel: i,
        size: g,
        densityColorCeiling: O,
        densitySmoothingRadius: v,
        densityColorPower: p,
        pointAlpha: h,
        pointSize: w,
        canvasScale: 2
      });
      const H = V.querySelector("canvas");
      !_ || !H || !R || (_.classList.add("gl-comp-cached-canvas", "is-original"), _.dataset.assayLayer = "original", H.classList.add("gl-comp-cached-canvas", "is-compensated"), H.dataset.assayLayer = "compensated", f.insertBefore(H, R), f.dataset.cacheReady = "true");
    }, k = () => {
      M == null || M(), M = Nc(S);
    };
    k();
    const A = typeof ResizeObserver > "u" ? null : new ResizeObserver(k);
    return A == null || A.observe(f.parentElement ?? f), () => {
      A == null || A.disconnect(), M == null || M();
    };
  }, [c, p, m, l, a, h, w, t, i, o, n]), /* @__PURE__ */ e.jsx(
    "figure",
    {
      className: "gl-comp-biplot",
      "aria-label": u("Cached uncompensated and compensated density biplot; {source} on x, {receiver} on y", {
        source: o,
        receiver: i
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
  receiverLabel: o,
  kind: i,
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
        ss,
        {
          title: m("Original"),
          panel: n.original,
          preview: n,
          sourceLabel: t,
          receiverLabel: o,
          densitySmoothing: a,
          showZeroPile: !l
        }
      ),
      /* @__PURE__ */ e.jsx(
        ss,
        {
          title: c,
          panel: n.compensated,
          preview: n,
          sourceLabel: t,
          receiverLabel: o,
          densitySmoothing: a,
          showZeroPile: !l
        }
      )
    ] }),
    !l && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-diagnostic-note", children: i === "cytof" ? /* @__PURE__ */ e.jsx(e.Fragment, { children: m("Receiver events at exact zero: {original}% → {compensated}% ({delta} percentage points). A rise can be consistent with NNLS over-subtraction, while a residual source-associated rise can be consistent with under-compensation. Neither is a verdict without a suitable negative/control population.", {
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
  receiverChannels: o,
  selectedSourceIndex: i,
  selectedReceiverIndex: a,
  stagedCoefficients: l,
  maximumAbsoluteOffDiagonal: c,
  onSelect: m
}) {
  const { t: u } = Oe(), p = 6, h = 74, w = 44, C = 10, f = o.length * p, M = t.length * p, j = h + f + h, S = w + M + C, k = T.useMemo(() => {
    const P = [];
    for (let g = 0; g < n.matrix.length; g++)
      for (let v = 0; v < n.matrix[g].length; v++) {
        const O = n.sourceAxisKeys[g], _ = n.receiverAxisKeys[v], R = `${O}${Fo}${_}`, V = l[R] ?? n.matrix[g][v], H = O === _;
        if (!H && (!Number.isFinite(V) || V === 0)) continue;
        const F = c > 0 && Number.isFinite(V) ? Math.min(1, Math.abs(V) / c) : 0, x = F > 0 ? 0.12 + 0.82 * Math.sqrt(F) : 0;
        P.push({
          sourceIndex: g,
          receiverIndex: v,
          pairKey: R,
          value: V,
          diagonal: H,
          fill: H ? "#cfd4db" : Number.isFinite(V) ? V < 0 ? `rgba(47,128,237,${x})` : `rgba(211,47,47,${x})` : "#ae3e3e"
        });
      }
    return P;
  }, [n, c, l]), A = (P) => {
    const g = P.currentTarget.getBoundingClientRect();
    if (!(g.width > 0) || !(g.height > 0)) return;
    const v = (P.clientX - g.left) * j / g.width, O = (P.clientY - g.top) * S / g.height, _ = Math.floor((v - h) / p), R = Math.floor((O - w) / p);
    R < 0 || R >= t.length || _ < 0 || _ >= o.length || n.sourceAxisKeys[R] === n.receiverAxisKeys[_] || m(`${n.sourceAxisKeys[R]}${Fo}${n.receiverAxisKeys[_]}`);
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
          receivers: o.length
        }),
        onPointerDown: A,
        children: [
          /* @__PURE__ */ e.jsx("rect", { x: h, y: w, width: f, height: M, fill: "#f8fafc", stroke: "#aeb8c6", strokeWidth: "0.7" }),
          o.map((P, g) => /* @__PURE__ */ e.jsx(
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
              className: g === i ? "is-selected" : void 0,
              children: P.pnn
            },
            P.key
          )),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: h,
              y: w + i * p,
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
              height: M,
              fill: "rgba(47,128,237,0.08)",
              pointerEvents: "none"
            }
          ),
          k.map((P) => /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: h + P.receiverIndex * p,
              y: w + P.sourceIndex * p,
              width: p,
              height: p,
              fill: P.fill,
              pointerEvents: "none",
              children: /* @__PURE__ */ e.jsx("title", { children: P.diagonal ? u("{channel} · self", { channel: t[P.sourceIndex].combined }) : `${t[P.sourceIndex].combined} → ${o[P.receiverIndex].combined} · ${Ae(P.value)}` })
            },
            P.pairKey
          )),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: h + a * p,
              y: w + i * p,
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
  plotSize: o,
  densitySmoothing: i,
  flagged: a,
  selected: l,
  onSelect: c,
  onFlag: m
}) {
  const { t: u } = Oe(), p = T.useRef(null), [h, w] = T.useState(() => typeof IntersectionObserver > "u");
  T.useEffect(() => {
    const M = p.current;
    if (!M || typeof IntersectionObserver > "u") {
      w(!0);
      return;
    }
    const j = new IntersectionObserver(
      (S) => w(S.some((k) => k.isIntersecting)),
      { rootMargin: "450px 0px" }
    );
    return j.observe(M), () => j.disconnect();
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
      style: { width: o, height: o },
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
              onChange: (M) => m(M.currentTarget.checked)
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
            children: /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-plot", style: { width: o, height: o }, children: f ? /* @__PURE__ */ e.jsx(
              Cc,
              {
                title: "",
                preview: f,
                sourceLabel: t.source.label,
                receiverLabel: t.receiver.label,
                minimumSize: o,
                maximumSize: o,
                densitySmoothing: i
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
  children: o
}) {
  const { t: i } = Oe(), [a, l] = Le(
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
              "aria-label": i("Showing {shown} data; click to show {other} data", {
                shown: i(a === "original" ? "uncompensated" : "compensated"),
                other: i(a === "original" ? "compensated" : "uncompensated")
              }),
              title: i("Toggle every plot between uncompensated and compensated data without changing its frame"),
              onClick: () => l((c) => c === "original" ? "compensated" : "original"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "gl-comp-layer-toggle-track", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("i", {}) }),
                /* @__PURE__ */ e.jsx("span", { children: i(a === "original" ? "Uncompensated" : "Compensated") })
              ]
            }
          )
        ] }),
        o
      ]
    }
  );
}
const Ec = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', Ks = 58 * Math.PI / 180, $o = 54, Ro = {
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
function zs({ label: n, text: t }) {
  return /* @__PURE__ */ e.jsx("span", { className: "gl-hint-icon gl-comp-pane-hint", role: "img", "aria-label": n, title: t, children: "?" });
}
function $c(n) {
  if (!n) return ["its channels do not map to the file"];
  if (n.ok) return ["not a valid spillover matrix"];
  const t = new Set(n.errors.map(({ code: i }) => i)), o = [];
  return t.has("negative-coefficient") && o.push("negative coefficients"), t.has("non-unit-diagonal") && o.push("diagonal not 1"), o.length > 0 ? o : ["not a valid spillover matrix"];
}
const Rc = [
  { id: "evidence", label: "Evidence" },
  { id: "review", label: "Review queue" }
], _e = "", Lc = 6e4, Lo = 2500, Po = 400, Pc = 2500, Oo = 15e3, _o = [2500, 5e3, 15e3, 5e4], Oc = 24, Do = 4, Ko = 624, _c = Object.freeze({});
function Dc(n) {
  if (!Number.isFinite(n)) return String(n);
  const t = n * 100;
  if (t === 0) return "0.0";
  const o = Math.abs(t), i = o >= 1 ? 1 : o >= 0.1 ? 2 : 3;
  return t.toFixed(i);
}
function Us(n) {
  return n.replace(/(?: · (?:edited|revised))+$/u, "");
}
function is(n, t) {
  const o = n.index(t), i = o === void 0 ? void 0 : n.channels[o], a = (i == null ? void 0 : i.pnn) ?? t, l = n.labelForKey(t), c = ((i == null ? void 0 : i.label) ?? "").trim() || ((i == null ? void 0 : i.marker) ?? "").trim(), m = c && c !== a ? `${c} (${a})` : a;
  return { key: t, pnn: a, label: l, combined: m };
}
function Kc(n, t) {
  const o = n.channels.find((i) => i.pnn === t);
  return ((o == null ? void 0 : o.label) ?? "").trim() || ((o == null ? void 0 : o.marker) ?? "").trim();
}
function Xt(n, t) {
  const o = n.channels.find((i) => i.pnn === t);
  return is(n, (o == null ? void 0 : o.key) ?? t);
}
function zc(n, t) {
  return n === "cytof-spillover" && t === "nnls" ? "CyTOF NNLS" : "Flow linear inverse";
}
function Uc(n) {
  return n.replaceAll("-", " ");
}
function Qs(n) {
  if (n.length === 0) return 0;
  n.sort((o, i) => o - i);
  const t = Math.floor(n.length / 2);
  return n.length % 2 === 0 ? (n[t - 1] + n[t]) / 2 : n[t];
}
function Bc(n) {
  return Object.fromEntries(n.scientific.solverSettings.map(({ key: t, value: o }) => [t, o]));
}
function Vc(n, t) {
  const o = Object.freeze({ ...n.scientific.matrix, matrix: t }), i = Bc(n);
  return n.scientific.kind === "flow-spillover" ? {
    kind: "flow-spillover",
    method: "matrix-inverse",
    solverVersion: n.scientific.solverVersion,
    solverSettings: {
      singularTolerance: Number(i.singularTolerance),
      conditionWarningThreshold: Number(i.conditionWarningThreshold)
    },
    matrix: o
  } : {
    kind: "cytof-spillover",
    method: "nnls",
    solverVersion: n.scientific.solverVersion,
    solverSettings: {
      tolerance: Number(i.tolerance),
      kktTolerance: Number(i.kktTolerance),
      maxIterations: Number(i.maxIterations),
      adaptationVersion: String(i.adaptationVersion)
    },
    matrix: o,
    includedChannels: n.scientific.includedChannels
  };
}
function zo(n, t, o, i) {
  const a = n.scientific.matrix.sourceChannels.indexOf(t), l = n.scientific.matrix.receiverChannels.indexOf(o);
  if (a < 0 || l < 0)
    throw new Error("The selected coefficient is absent from the installed profile axes.");
  return Object.freeze(n.scientific.matrix.matrix.map(
    (c, m) => Object.freeze(c.map((u, p) => m === a && p === l ? i : u))
  ));
}
function Wc(n, t, o) {
  var c;
  if (!n) return null;
  const i = n.scientific.matrix.sourceChannels.indexOf(t), a = n.scientific.matrix.receiverChannels.indexOf(o);
  if (i < 0 || a < 0) return null;
  const l = (c = n.scientific.matrix.matrix[i]) == null ? void 0 : c[a];
  return Number.isFinite(l) ? l : null;
}
function Uo(n, t, o) {
  const i = Math.max(Math.abs(n), Math.abs(t), 1e-3);
  return Object.freeze(o === "cytof" ? { lower: 0, upper: Math.max(n + i, i * 2) } : { lower: n - i, upper: n + i });
}
function qc(n, t) {
  const o = (t - n) / 3;
  return Object.freeze([n, n + o, n + 2 * o, t]);
}
function Gc(n, t) {
  return n.length === t.length && n.every((o, i) => {
    var a;
    return o.length === ((a = t[i]) == null ? void 0 : a.length) && o.every((l, c) => l === t[i][c]);
  });
}
function Hc(n, t) {
  if (n.compensatedLayerStatus().state !== "ready" || t.length === 0 || n.fcs.nEvents === 0) return null;
  const i = t.flatMap((w) => {
    const C = n.channels.findIndex((f) => f.pnn === w);
    return C < 0 ? [] : [C];
  });
  if (i.length === 0) return null;
  const a = Math.min(2048, n.fcs.nEvents), l = [];
  let c = 0, m = 0, u = 0, p = "", h = -1;
  for (const w of i) {
    const C = n.originalColumnData(w), f = n.compensatedColumnData(w), M = [];
    for (let S = 0; S < a; S++) {
      const k = a === 1 ? 0 : Math.floor(S * (n.fcs.nEvents - 1) / (a - 1)), A = C[k], P = f[k], g = Math.abs(P - A);
      M.push(g), l.push(g), g > Math.max(1e-6, Math.abs(A) * 1e-6) && c++, A < 0 && P === 0 && u++, m = Math.max(m, g);
    }
    const j = Qs(M);
    j > h && (h = j, p = is(n, n.channels[w].key).combined);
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
  }, o = Bs(
    t.input,
    "cytof-spillover"
  );
  return o.ok ? {
    draft: {
      fileName: n.name,
      source: "host",
      parsed: t,
      matrix: o.value,
      validationWarnings: o.warnings
    },
    error: null
  } : {
    draft: null,
    error: `The SCE spillover matrix is invalid. ${o.errors.map(({ message: i }) => i).join(" ")}`
  };
}
function Zc({
  sample: n,
  sampleName: t = "sample.fcs",
  hostedCompensationMatrix: o = null,
  compensationOn: i,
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
  applyTargetCount: M = 1,
  applyTargetEventCount: j,
  applyWorkerCount: S,
  applyWorkerLimit: k,
  onApplyWorkerCountChange: A,
  installedBaselineProfile: P = null,
  reviewPopulations: g = [],
  reviewPopulationMasks: v = _c,
  onPreviewCompensationCandidate: O,
  onSolveCompensationSweep: _,
  onCancelCompensationSweep: R,
  onSuspendBackgroundWork: V,
  visible: H = !0,
  stateKey: F,
  densityColorPower: x = Js,
  channelLabelMode: z = "marker",
  onDensityColorPowerChange: G = () => {
  },
  matrices: q,
  onApplyRevision: Y
}) {
  var Ui, Bi;
  const { t: r } = Oe(), xe = kr("compensation"), J = n.compensatedLayerStatus(), W = J.state === "missing" ? null : J.metadata, U = (W == null ? void 0 : W.runtimeIdentity) === "profile" ? W : null, I = (f == null ? void 0 : f.profileId) === (U == null ? void 0 : U.profileId) ? f : null, B = !U && n.instrument === "flow" ? n.spillover : null, X = (o == null ? void 0 : o.kind) === "flow-spillover" ? o : null, de = T.useMemo(
    () => Yc(o),
    [o]
  ), [te, ae] = Le(
    `compensation.${F}.selectedPair`,
    null
  ), [ie, L] = T.useState(null), [ne, Fe] = Le(
    `compensation.${F}.openDrawers`,
    { evidence: !1, review: !1 }
  ), [ve, Sn] = Le(
    "compensation.inspectorWidth",
    Ko
  ), [ye, _n] = Le(
    `compensation.${F}.workspaceView`,
    "matrix"
  ), [nn, wt] = Le(
    `compensation.${F}.globalPairFilter`,
    "relevant"
  ), [ma, pa] = Le(
    `compensation.${F}.globalLayout`,
    null
  ), [fa, ga] = Le(
    "compensation.globalPlotSize.v5",
    160
  ), [xa, va] = Le(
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
  ), [rs, Ca] = Le(
    "compensation.pairPreviewEventLimit.v1",
    Oo
  ), [tt, ri] = T.useState(""), [st, ls] = T.useState(!1), [cs, li] = T.useState(null), [Dn, ds] = Le(
    `compensation.${F}.reviewPopulation`,
    "all"
  ), [Nt, Sa] = Le(
    `compensation.${F}.flaggedPairs`,
    []
  ), [ln, Ma] = Le(
    `compensation.${F}.evidenceMode`,
    "biological"
  ), [ka, Ea] = Le(
    `compensation.${F}.sweepBounds`,
    {}
  ), [us, hs] = Le(
    `compensation.${F}.sweepWorkers`,
    2
  ), [Xe, ci] = T.useState(""), [We, ms] = T.useState(""), [Ta, ps] = T.useState(0), [Aa, Fa] = T.useState(0), { stagedCoefficients: me, stagedRevision: di, setStagedCoefficients: Ct } = Fl(), [Ia, Kn] = T.useState({}), [cn, Mn] = T.useState({ state: "idle" }), [$a, gn] = T.useState({}), [Ra, kn] = T.useState({}), [ze, zn] = T.useState(null), [La, it] = T.useState(null), [Ie, Un] = T.useState(null), [ui, De] = T.useState(null), [St, fs] = T.useState(""), [Pa, hi] = T.useState(!1), [Oa, mi] = T.useState(!1), Ye = T.useRef(0), Bn = T.useRef(0), [pi, ue] = T.useState(null), [gs, xs] = T.useState(!1), [fi, $e] = T.useState(!1), [he, Mt] = T.useState(
    () => de.draft
  ), [ot, xn] = T.useState(
    () => {
      var b;
      const s = ((b = de.draft) == null ? void 0 : b.matrix.receiverChannels) ?? [], d = /* @__PURE__ */ new Map();
      for (const N of n.channels) {
        const E = N.pnn.trim().normalize("NFC");
        d.set(E, (d.get(E) ?? 0) + 1);
      }
      return new Set(s.filter((N) => d.get(N) === 1));
    }
  ), [gi, vn] = T.useState(
    () => de.error
  ), [qe, dn] = T.useState(!1), [kt, xi] = T.useState(!1), [Et, vi] = T.useState(
    () => {
      var s;
      return ((s = u[0]) == null ? void 0 : s.id) ?? "";
    }
  ), [vs, Tt] = T.useState(!1), [At, Ke] = T.useState(null), [_a, tn] = T.useState(!1), [Da, un] = T.useState(null), Ze = T.useRef(!1), bi = T.useRef(null), yi = T.useRef(null), En = T.useRef(null), [Ft, Ka] = T.useState(null), [bs, ji] = T.useState(null), [ys, wi] = T.useState("fit");
  T.useEffect(() => {
    if (!Ft || typeof ResizeObserver > "u") {
      ji(null);
      return;
    }
    const s = () => {
      const { width: b, height: N } = Ft.getBoundingClientRect();
      ji((E) => {
        if (b <= 0 || N <= 0) return null;
        const $ = { width: Math.round(b), height: Math.round(N) };
        return E && E.width === $.width && E.height === $.height ? E : $;
      });
    };
    s();
    const d = new ResizeObserver(s);
    return d.observe(Ft), () => d.disconnect();
  }, [Ft]);
  const se = _a || C !== null, bn = Math.max(0, Math.floor(M)), za = Math.max(
    0,
    Math.floor(j ?? n.fcs.nEvents)
  ), yn = u.find(
    ({ id: s }) => s === Et
  ) ?? u[0] ?? null;
  T.useEffect(() => {
    var s;
    Et && u.some(({ id: d }) => d === Et) || (vi(((s = u[0]) == null ? void 0 : s.id) ?? ""), Tt(!1));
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
  const js = T.useMemo(
    () => n.channels.map(({ pnn: s, columnIndex: d }) => ({ pnn: s, columnIndex: d })),
    [n]
  ), Re = T.useMemo(() => {
    if (!B) return null;
    const s = B.channels.map((E) => {
      const $ = n.index(E);
      return $ === void 0 ? null : n.channels[$].pnn;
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
  }, [n, B]), ce = Dn === "all" ? null : g.find(({ id: s }) => s === Dn) ?? null, Ce = ce ? v[ce.id] ?? null : null, Se = Ce ? (ce == null ? void 0 : ce.eventCount) ?? 0 : n.fcs.nEvents, It = rs === "all" ? "all" : _o.includes(Number(rs)) ? Number(rs) : Oo, at = T.useMemo(
    () => Cn(
      n.fcs.nEvents,
      It === "all" ? Math.max(1, n.fcs.nEvents) : It,
      Ce
    ),
    [It, Se, Ce, n]
  ), rt = T.useMemo(
    () => Cn(n.fcs.nEvents, 2048, Ce),
    [Ce, n]
  ), ws = T.useMemo(
    () => Cn(
      n.fcs.nEvents,
      Pc,
      Ce
    ),
    [Ce, n]
  );
  T.useEffect(() => {
    Dn !== "all" && !g.some(({ id: s }) => s === Dn) && ds("all");
  }, [Dn, g, ds]), T.useEffect(() => {
    Ye.current++, R == null || R(), gn({}), kn({}), zn(null), Un(null), De(null);
  }, [Dn, Ce, R]);
  const Me = T.useMemo(() => he ? Tr({
    kind: "cytof-spillover",
    matrix: he.matrix,
    sampleChannels: js,
    includedChannels: Array.from(ot)
  }) : null, [he, ot, js, z]), y = T.useMemo(() => {
    var d;
    if (B) {
      const b = n.spilloverOrigin, N = b.kind === "external" ? b : null;
      return {
        sourceAxisKeys: B.channels,
        receiverAxisKeys: B.channels,
        sourceChannels: B.channels.map((E) => is(n, E)),
        receiverChannels: B.channels.map((E) => is(n, E)),
        matrix: B.matrix,
        kind: "flow",
        title: X ? "SCE spillover matrix" : N ? `Compensation matrix from ${N.label}` : "Embedded compensation matrix",
        subtitle: "Source rows ↓ · Receiver columns → · values are spillover percentages",
        coefficientNote: N ? "This FCS carries no spillover matrix of its own; these coefficients came from the imported FlowJo workspace and are applied unchanged." + (N.droppedChannels.length ? ` ${N.droppedChannels.length} of its parameter(s) are not in this file (${N.droppedChannels.join(", ")}) and were left out, which changes the result for the channels they spill into.` : "") : "Applying the embedded matrix leaves its coefficients unchanged." + (b.kind === "fcs" && ((d = b.droppedChannels) != null && d.length) ? ` ${b.droppedChannels.length} of its parameter(s) are not among this file's channels (${b.droppedChannels.join(", ")}) and were left out, which changes the result for the channels they spill into.` : "")
      };
    }
    if (!I || !U) return null;
    const s = I.scientific.kind === "cytof-spillover" ? Vr(I.scientific.matrix) : I.scientific.matrix;
    return s.matrix.length !== s.sourceChannels.length || s.matrix.some((b) => !b || b.length !== s.receiverChannels.length) ? null : {
      sourceAxisKeys: s.sourceChannels,
      receiverAxisKeys: s.receiverChannels,
      sourceChannels: s.sourceChannels.map((b) => Xt(n, b)),
      receiverChannels: s.receiverChannels.map((b) => Xt(n, b)),
      matrix: s.matrix,
      kind: I.scientific.kind === "cytof-spillover" ? "cytof" : "flow",
      title: I.scientific.kind === "cytof-spillover" ? "Uploaded spill matrix" : "Applied compensation matrix",
      subtitle: I.scientific.kind === "cytof-spillover" ? r("{sources} source rows ↓ · {receivers} receiver columns → · isotope-mass order", {
        sources: s.sourceChannels.length,
        receivers: s.receiverChannels.length
      }) : "Source rows ↓ · Receiver columns → · exact installed coefficients",
      coefficientNote: I.scientific.kind === "cytof-spillover" ? "This is the exact uploaded matrix. The NNLS solve uses its selected, matched channels; original measurements remain stored separately." : "This is the exact installed matrix. Original measurements remain stored separately."
    };
  }, [X, U, I, n, B, r, z]), Pe = ma ?? (y && y.sourceAxisKeys.length <= Ac ? "matrix" : "compact"), je = (y == null ? void 0 : y.sourceChannels) ?? [], ke = (y == null ? void 0 : y.receiverChannels) ?? [];
  T.useEffect(() => {
    hs((s) => Math.max(1, Math.min(Do, Math.round(s) || 1)));
  }, [hs]);
  const $t = ie ?? te, Ns = T.useMemo(() => {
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
      fs("");
      return;
    }
    const s = me[K.pairKey];
    fs(ge((s ?? K.value) * 100, 6));
  }, [K == null ? void 0 : K.pairKey, K == null ? void 0 : K.value, me]);
  const Ue = T.useMemo(() => K ? Ps(
    n,
    K.source.key,
    K.receiver.key,
    {
      eventMask: Ce,
      fixedEventIndices: at,
      eligibleEventCount: Se
    }
  ) : null, [i, J.state, at, Se, Ce, n, K]), Ge = T.useMemo(() => {
    if (!y || y.kind === "cytof" || J.state !== "ready")
      return { candidateCount: 0, screenedCount: 0, evaluableCount: 0, items: [] };
    const s = [];
    for (let E = 0; E < y.matrix.length; E++)
      for (let $ = 0; $ < y.matrix[E].length; $++) {
        const D = y.sourceAxisKeys[E], Z = y.receiverAxisKeys[$];
        if (D === Z) continue;
        const Q = y.matrix[E][$];
        if (!Number.isFinite(Q)) continue;
        const ee = null;
        Q === 0 && ln === "biological" || s.push({
          sourceIndex: E,
          receiverIndex: $,
          pairKey: `${D}${_e}${Z}`,
          source: je[E],
          receiver: ke[$],
          coefficient: Q,
          interaction: ee,
          physicalPrior: 0
        });
      }
    s.sort((E, $) => $.physicalPrior - E.physicalPrior || Math.abs($.coefficient) - Math.abs(E.coefficient));
    const d = s.slice(0, 240), b = d.flatMap((E) => {
      const $ = Ps(
        n,
        E.source.key,
        E.receiver.key,
        {
          eventMask: Ce,
          fixedEventIndices: rt,
          eligibleEventCount: Se
        }
      );
      return $.ready ? [{ ...E, evidence: $.preview.evidence }] : [];
    }), N = Jr(
      b.map(({ coefficient: E, physicalPrior: $, evidence: D }) => ({ coefficient: E, physicalPrior: $, evidence: D })),
      y.kind,
      ln
    ).map(({ index: E, relativePriority: $ }) => ({ ...b[E], relativePriority: $ }));
    return {
      candidateCount: s.length,
      screenedCount: d.length,
      evaluableCount: b.length,
      items: N.slice(0, 8)
    };
  }, [Ta, ln, J.state, y, ke, rt, Se, Ce, n, je]), Ee = T.useMemo(() => new Set(
    I ? I.scientific.kind === "flow-spillover" ? I.scientific.matrix.receiverChannels : I.scientific.includedChannels : []
  ), [I]), pe = T.useMemo(() => y ? Ll(
    n,
    Array.from(/* @__PURE__ */ new Set([
      ...y.sourceAxisKeys,
      ...y.receiverAxisKeys
    ])),
    {
      eventMask: Ce,
      fixedEventIndices: ws,
      eligibleEventCount: Se
    }
  ) : null, [
    i,
    ws,
    J.state,
    y,
    Se,
    Ce,
    n
  ]);
  T.useEffect(() => {
    if (!y || Ee.size === 0) return;
    const s = Ee.has(Xe) ? Xe : y.sourceAxisKeys.find((b) => Ee.has(b)) ?? "", d = Ee.has(We) && We !== s ? We : y.receiverAxisKeys.find((b) => b !== s && Ee.has(b)) ?? "";
    s !== Xe && ci(s), d !== We && ms(d);
  }, [Ee, We, Xe, y]);
  const Vn = T.useMemo(() => new Set(Nt), [Nt]), Cs = T.useMemo(() => {
    var b;
    if (!y) return [];
    const s = [], d = Ee.size > 0;
    for (let N = 0; N < y.sourceAxisKeys.length; N++) {
      const E = y.sourceAxisKeys[N];
      if (!(d && !Ee.has(E)))
        for (let $ = 0; $ < y.receiverAxisKeys.length; $++) {
          const D = y.receiverAxisKeys[$];
          if (E === D || d && !Ee.has(D)) continue;
          const Z = (b = y.matrix[N]) == null ? void 0 : b[$];
          if (!Number.isFinite(Z)) continue;
          const Q = je[N], ee = ke[$];
          if (!Q || !ee || pe != null && pe.ready && (!pe.dataset.channels.has(Q.key) || !pe.dataset.channels.has(ee.key))) continue;
          const re = y.kind === "cytof" ? et(E, D) : null, fe = re !== null && re !== "self" && re !== "other";
          s.push({
            sourceIndex: N,
            receiverIndex: $,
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
    return Cs.filter((d) => {
      const b = Math.abs(d.coefficient) > 1e-12, N = d.physicalPrior > 0;
      return nn === "all" || nn === "relevant" && (b || N) || nn === "nonzero" && b || nn === "physical" && N || nn === "flagged" && Vn.has(d.pairKey) ? s ? `${d.source.combined} ${d.receiver.combined}`.toLocaleLowerCase().includes(s) : !0 : !1;
    });
  }, [Vn, Cs, nn, tt]);
  T.useEffect(() => {
    var d;
    if (!cs || ye !== "global") return;
    const s = [...((d = En.current) == null ? void 0 : d.querySelectorAll(".gl-comp-global-tile")) ?? []].find((b) => b.dataset.pairKey === cs);
    s && (s.scrollIntoView({ block: "center", inline: "center" }), li(null));
  }, [st, Pe, cs, He, ye]);
  const Ss = T.useMemo(() => {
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
    () => Pe === "compact" ? He : Pe === "matrix" ? [...He].sort((s, d) => s.sourceIndex - d.sourceIndex || s.receiverIndex - d.receiverIndex) : Ss.flatMap((s) => s.pairs),
    [Ss, Pe, He]
  ), Ci = `${r(Fc[nn])}${tt.trim() ? r(" · search “{query}”", { query: tt.trim() }) : ""}`, lt = Math.max(120, Math.min(220, Math.round(fa) || 120)), Si = T.useRef(null), [Mi, ki] = T.useState(0);
  T.useEffect(() => {
    const s = Si.current;
    if (!s || Pe !== "matrix" || typeof ResizeObserver > "u") return;
    const d = new ResizeObserver(() => ki(s.clientWidth));
    return d.observe(s), ki(s.clientWidth), () => d.disconnect();
  }, [Pe, ye, pe == null ? void 0 : pe.ready]);
  const Ei = (y == null ? void 0 : y.receiverChannels.length) ?? 0, Ms = Ei > 0 && Mi > 0 ? Math.max(120, Math.min(lt, Math.floor((Mi - 92 - 12) / Ei))) : lt, jn = Math.max(1, Math.min(10, Math.round(xa) || 6)), Rt = Math.max(0.1, Math.min(1, Number(ba) || 0.85)), Lt = Math.max(0.3, Math.min(3, Number(ja) || 1)), be = T.useMemo(() => !I || !y || J.state !== "ready" ? [] : Nt.flatMap((s) => {
    const [d, b] = s.split(_e), N = y.sourceAxisKeys.indexOf(d), E = y.receiverAxisKeys.indexOf(b);
    if (N < 0 || E < 0 || d === b || !Ee.has(d) || !Ee.has(b)) return [];
    const $ = Ps(
      n,
      je[N].key,
      ke[E].key,
      {
        eventMask: Ce,
        fixedEventIndices: rt,
        eligibleEventCount: Se
      }
    );
    if (!$.ready) return [];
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
      evidence: $.preview.evidence,
      relativePriority: (D == null ? void 0 : D.relativePriority) ?? 0
    }];
  }), [Nt, Ee, J.state, y, I, ke, Ge.items, rt, Se, Ce, n, je]), sn = be, Ti = T.useMemo(() => {
    if (!I) return 0.01;
    const s = [];
    for (let d = 0; d < I.scientific.matrix.matrix.length; d++) {
      const b = I.scientific.matrix.sourceChannels[d];
      for (let N = 0; N < I.scientific.matrix.matrix[d].length; N++) {
        if (b === I.scientific.matrix.receiverChannels[N]) continue;
        const E = Math.abs(I.scientific.matrix.matrix[d][N]);
        Number.isFinite(E) && E > 1e-12 && s.push(E);
      }
    }
    return s.length > 0 ? Qs(s) : 0.01;
  }, [I]), ks = (s, d) => {
    const b = ka[s];
    if (b) return b;
    const N = Uo(d, Ti, (y == null ? void 0 : y.kind) ?? "flow");
    return {
      lowerPercent: ge(N.lower * 100, 5),
      upperPercent: ge(N.upper * 100, 5)
    };
  }, ct = (s, d) => {
    const b = ks(s, d), N = Number(b.lowerPercent) / 100, E = Number(b.upperPercent) / 100;
    return !Number.isFinite(N) || !Number.isFinite(E) ? { lower: N, upper: E, error: "Enter finite lower and upper sweep bounds." } : (y == null ? void 0 : y.kind) === "cytof" && N < 0 ? { lower: N, upper: E, error: "CyTOF NNLS sweep bounds cannot be negative." } : E > N ? { lower: N, upper: E, error: null } : { lower: N, upper: E, error: "The upper sweep bound must be greater than the lower bound." };
  }, Pt = (s, d, b, N) => {
    Ea((E) => ({
      ...E,
      [s]: {
        ...E[s] ?? (() => {
          const $ = Uo(d, Ti, (y == null ? void 0 : y.kind) ?? "flow");
          return {
            lowerPercent: ge($.lower * 100, 5),
            upperPercent: ge($.upper * 100, 5)
          };
        })(),
        [b]: N
      }
    })), gn((E) => {
      if (!(s in E)) return E;
      const $ = { ...E };
      return delete $[s], $;
    }), kn((E) => {
      if (!(s in E)) return E;
      const $ = { ...E };
      return delete $[s], $;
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
  }, Es = sn.reduce((s, d) => s + (ct(d.pairKey, d.coefficient).error ? 1 : 0), 0), hn = T.useMemo(() => {
    if (!I) return null;
    const s = I.scientific.matrix.matrix.map((d) => Array.from(d));
    for (const [d, b] of Object.entries(me)) {
      const [N, E] = d.split(_e), $ = I.scientific.matrix.sourceChannels.indexOf(N), D = I.scientific.matrix.receiverChannels.indexOf(E);
      $ >= 0 && D >= 0 && (s[$][D] = b);
    }
    return Object.freeze(s.map((d) => Object.freeze(d)));
  }, [I, di]), Va = T.useMemo(
    () => Cn(n.fcs.nEvents, Lc, Ce),
    [Ce, n]
  ), Ts = T.useMemo(() => {
    if (!I || I.scientific.kind !== "cytof-spillover" || !hn) return null;
    const { sourceChannels: s, receiverChannels: d } = I.scientific.matrix, b = I.scientific.includedChannels, N = b.map((E, $) => {
      const D = s.indexOf(E);
      return Object.freeze(b.map((Z, Q) => {
        if ($ === Q) return 1;
        const ee = d.indexOf(Z);
        return D < 0 || ee < 0 ? 0 : hn[D][ee];
      }));
    });
    return { sourceChannels: b, receiverChannels: b, matrix: Object.freeze(N) };
  }, [I, hn]), Tn = kl({
    enabled: H && ye === "screen",
    sample: n,
    eventIndices: Va,
    matrix: Ts,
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
    if (!H || s === 0 || !I || I.scientific.kind !== "flow-spillover" || J.state !== "ready" || !hn || !K || !O) {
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
    Mn(($) => ({
      state: "updating",
      pairKey: N,
      ...($.state === "ready" || $.state === "updating") && $.pairKey === N && $.preview ? { preview: $.preview } : {}
    }));
    const E = window.setTimeout(() => {
      O(
        I,
        d,
        hn
      ).then(($) => {
        if (Bn.current !== b) return;
        const D = $.sourceChannels.indexOf(K.source.pnn), Z = $.sourceChannels.indexOf(K.receiver.pnn);
        if (D < 0 || Z < 0)
          throw new Error(r("The preview result did not contain the selected flow channels."));
        const Q = Os(
          n,
          K.source.pnn,
          K.receiver.pnn,
          d,
          $.candidateColumns[D],
          $.candidateColumns[Z],
          { totalEvents: Se }
        );
        if (!Q.ready) throw new Error(Q.reason);
        Mn({
          state: "ready",
          pairKey: N,
          preview: Q.preview
        });
      }).catch(($) => {
        if (Bn.current !== b) return;
        const D = $ instanceof Error ? $.message : String($);
        /cancel|supersed|stale/i.test(D) || Mn({ state: "error", pairKey: N, message: D });
      });
    }, 90);
    return () => window.clearTimeout(E);
  }, [
    J.state,
    O,
    I,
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
  }, [y, ke, je]), As = T.useMemo(() => {
    if (!y) return [];
    const s = [];
    for (let d = 0; d < y.matrix.length; d++)
      for (let b = 0; b < y.matrix[d].length; b++) {
        const N = y.matrix[d][b], E = y.sourceAxisKeys[d] === y.receiverAxisKeys[b], $ = `${je[d].combined} → ${ke[b].combined}`;
        Number.isFinite(N) ? E && Math.abs(N - 1) > 1e-8 ? s.push(`${je[d].combined}: diagonal is ${Ae(N)}, not 100%`) : !E && N < 0 ? s.push(`${$}: negative coefficient (${Ae(N)})`) : !E && N > 1 && s.push(`${$}: coefficient above 100%`) : s.push(`${$}: non-finite coefficient (${String(N)})`);
      }
    return s;
  }, [y, ke, je]), Ii = T.useMemo(
    () => (y == null ? void 0 : y.matrix.some((s) => s.some((d) => !Number.isFinite(d)))) ?? !1,
    [y]
  ), Qe = T.useMemo(
    () => U && J.state === "ready" ? Hc(n, U.includedPnns) : null,
    [J.state, U, n]
  ), _t = T.useMemo(() => {
    const s = [...As];
    return J.state === "stale" && s.push(...J.reasons.map((d) => `Profile unavailable: ${Uc(d)}`)), s;
  }, [J, As]), $i = U ? (I == null ? void 0 : I.name) ?? "Installed compensation profile" : B ? X ? "SCE spillover matrix" : "Embedded FCS matrix" : "No compatible matrix", qa = U ? zc(U.kind, U.method) : B ? "Flow linear inverse" : "Not configured", Dt = r(qa), Fs = (U == null ? void 0 : U.includedPnns.length) ?? (B == null ? void 0 : B.channels.length) ?? 0, Kt = (I == null ? void 0 : I.name) ?? (U == null ? void 0 : U.profileId) ?? $i, Ri = Us(Kt), Ga = Ri !== Kt || (I == null ? void 0 : I.recordType) === "revision" ? `${Ri} · ${r("revised")}` : Kt, Ha = B !== null && !Ii || U !== null && J.state === "ready", Li = T.useMemo(() => {
    if (!y) return 0;
    let s = 0;
    for (let d = 0; d < y.matrix.length; d++)
      for (let b = 0; b < y.matrix[d].length; b++) {
        if (y.sourceAxisKeys[d] === y.receiverAxisKeys[b]) continue;
        const N = y.matrix[d][b];
        Number.isFinite(N) && (s = Math.max(s, Math.abs(N)));
      }
    return s;
  }, [y]), ut = !!((I == null ? void 0 : I.scientific.kind) === "flow-spillover" && J.state === "ready" && y && Math.max(y.sourceAxisKeys.length, y.receiverAxisKeys.length) <= Oc), Wn = T.useMemo(() => {
    const d = [...je, ...ke].map((Q) => Q.combined), b = typeof document > "u" ? null : document.createElement("canvas").getContext("2d");
    b && (b.font = `11px ${Ec}`);
    const N = (Q) => b ? b.measureText(Q).width : Q.length * 11 * 0.55, E = d.reduce((Q, ee) => Math.max(Q, N(ee)), 0), $ = Math.min(320, Math.max(94, Math.ceil(E) + 12)), D = Math.min(260, Math.max(82, Math.ceil(E) + 6)), Z = Math.max(88, Math.ceil(D * Math.sin(Ks) + 12));
    return { rowLabelWidth: $, columnLabelWidth: D, columnLabelHeight: Z };
  }, [ut, ke, je]), ht = ut ? Ro.inline : Ro.view, Xa = y ? (() => {
    const s = Math.max(1, y.sourceAxisKeys.length), d = Math.max(1, y.receiverAxisKeys.length), b = Math.max(s, d), { least: N, budgeted: E, most: $, budget: D } = ht;
    if (!bs) return Math.max(N, Math.min(E, Math.floor(D / b)));
    const Z = (bs.width - $o - Wn.rowLabelWidth - Wn.columnLabelWidth * Math.cos(Ks)) / d, Q = (bs.height - $o - Wn.columnLabelHeight) / s;
    return Math.max(N, Math.min($, Math.floor(Math.min(Z, Q))));
  })() : 13, on = y && ys !== "fit" ? Math.max(ht.least, Math.min(ht.largest, Math.round(ys))) : Xa, Ya = on >= Tc, mt = T.useMemo(() => ({
    ...Wn,
    // The last column's label leans past the matrix's right edge by its horizontal extent.
    overhang: Math.max(0, Math.ceil(Wn.columnLabelWidth * Math.cos(Ks) - on / 2))
  }), [Wn, on]);
  T.useEffect(() => {
    Ct({}), Kn({}), Mn({ state: "idle" }), Bn.current++;
  }, [I == null ? void 0 : I.profileId]), T.useEffect(() => {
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
    const b = ($) => {
      var Z;
      const D = (Z = En.current) == null ? void 0 : Z.getBoundingClientRect();
      D && Sn(Pi(D.right - $.clientX));
    }, N = () => {
      var $;
      window.removeEventListener("pointermove", b), window.removeEventListener("pointerup", N), window.removeEventListener("pointercancel", N), ($ = d.releasePointerCapture) == null || $.call(d, s.pointerId);
    };
    window.addEventListener("pointermove", b), window.addEventListener("pointerup", N), window.addEventListener("pointercancel", N);
  }, Ja = (s) => {
    let d = null;
    s.key === "ArrowLeft" ? d = ve + 40 : s.key === "ArrowRight" ? d = ve - 40 : s.key === "Home" && (d = Ko), d !== null && (s.preventDefault(), Sn(Pi(d)));
  }, er = async (s) => {
    var b;
    const d = (b = s.currentTarget.files) == null ? void 0 : b[0];
    s.currentTarget.value = "", d && await Oi(d);
  }, Is = () => void ei(bi.current, { "text/csv": [".csv", ".tsv", ".txt"] }, "CyTOF spillover matrix").then((s) => {
    s != null && s[0] && Oi(s[0]);
  }), Oi = async (s) => {
    vn(null), ue(null), $e(!1), Ke(null), dn(!1);
    try {
      const d = _r(await s.text()), b = Bs(
        d.input,
        "cytof-spillover"
      );
      if (!b.ok)
        throw new Error(b.errors.map(({ message: $ }) => $).join(" "));
      const N = /* @__PURE__ */ new Map();
      for (const { pnn: $ } of js) {
        const D = $.trim().normalize("NFC");
        N.set(D, (N.get(D) ?? 0) + 1);
      }
      const E = b.value.receiverChannels.filter(
        ($) => N.get($) === 1
      );
      Mt({
        fileName: s.name,
        source: "file",
        parsed: d,
        matrix: b.value,
        validationWarnings: b.warnings
      }), xn(new Set(E));
    } catch (d) {
      Mt(null), xn(/* @__PURE__ */ new Set()), vn(d instanceof Error ? d.message : String(d));
    }
  }, nr = (s, d) => {
    xn((b) => {
      const N = new Set(b);
      return d ? N.add(s) : N.delete(s), N;
    });
  }, _i = async () => {
    var b, N;
    if (!he)
      throw new Error(r("Choose a CyTOF spillover matrix first."));
    const s = ((N = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : N.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, d = he.fileName.replace(/\.(?:csv|tsv|txt)$/i, "") || "CyTOF compensation";
    return Rs(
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
        vn(
          r("Confirm that existing gate memberships will be recomputed in compensated coordinates before applying.")
        );
        return;
      }
      vn(null), ue(null), Ke(null), Ze.current = !0, tn(!0), un(he.fileName);
      try {
        const s = await _i();
        await a(s, Ke), ue(r("Applied {name} to {channels} channels across {files} checked FCS files. Original measurements remain available.", {
          name: s.name,
          channels: ot.size,
          files: bn
        })), Mt(null), xn(/* @__PURE__ */ new Set()), dn(!1), Ke(null);
      } catch (s) {
        const d = s instanceof Error ? s.message : String(s);
        /cancel/i.test(d) ? ue(r("CyTOF compensation was cancelled; the previous assay was left unchanged.")) : vn(d);
      } finally {
        Ze.current = !1, tn(!1), un(null);
      }
    }
  }, sr = async () => {
    if (!(Ze.current || se || !he || !(Me != null && Me.canApply) || !yn || !p || !vs)) {
      if (w && !qe) {
        vn(
          r("Confirm that existing gate memberships will be recomputed in compensated coordinates before adopting the assay.")
        );
        return;
      }
      vn(null), ue(null), Ke(null), Ze.current = !0, tn(!0), un(yn.label);
      try {
        const s = await _i();
        await p(
          s,
          yn,
          Ke
        ), ue(r("Using existing SCE assay {assay} with {matrix}. No assay values were recomputed.", {
          assay: yn.label,
          matrix: s.name
        })), Mt(null), xn(/* @__PURE__ */ new Set()), dn(!1), Tt(!1), Ke(null);
      } catch (s) {
        vn(s instanceof Error ? s.message : String(s));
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
    const s = n.channels.map(($, D) => ({ pnn: $.pnn, index: D })).filter(({ index: $ }) => n.isFluorChannel($) && !n.isImagingFeatureChannel($)).map(({ pnn: $ }) => $);
    if (s.length < 2) {
      $e(!0), ue(r("An empty matrix needs at least two fluorescence channels."));
      return;
    }
    const d = Bs({
      sourceChannels: s,
      receiverChannels: s,
      matrix: s.map(($, D) => s.map((Z, Q) => D === Q ? 1 : 0))
    }, "flow-spillover");
    if (!d.ok) {
      $e(!0), ue(d.errors.map(({ message: $ }) => $).join(" "));
      return;
    }
    const b = `${t.replace(/\.fcs$/i, "") || "Flow"} manual matrix`;
    ue(null), $e(!1), Ke(null), Ze.current = !0, tn(!0), un(b);
    try {
      const $ = ((E = (N = globalThis.crypto) == null ? void 0 : N.randomUUID) == null ? void 0 : E.call(N)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, D = await Rs(
        {
          kind: "flow-spillover",
          method: "matrix-inverse",
          solverVersion: Yi,
          solverSettings: Xi,
          matrix: d.value
        },
        {
          profileId: `flow-manual-${$}`,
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
    } catch ($) {
      $e(!0), ue($ instanceof Error ? $.message : String($));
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
      xi(!0);
      try {
        await m(), $e(!1), ue(r("No file is compensated: the original assay is active and every file reads its stored values. The matrix stays in the Matrices list."));
      } catch (s) {
        $e(!0), ue(s instanceof Error ? s.message : String(s));
      } finally {
        xi(!1);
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
      const E = ((N = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : N.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, $ = await Rs(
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
      await a($, Ke), dn(!1);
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
    var E, $;
    const b = je[s], N = ke[d];
    !y || !b || !N || y.sourceAxisKeys[s] === y.receiverAxisKeys[d] || (ae(`${y.sourceAxisKeys[s]}${_e}${y.receiverAxisKeys[d]}`), ($ = (E = yi.current) == null ? void 0 : E.querySelector(
      `button[data-source-index="${s}"][data-receiver-index="${d}"]`
    )) == null || $.focus());
  }, rr = (s, d, b) => {
    if (!y) return;
    const N = y.sourceAxisKeys.length, E = y.receiverAxisKeys.length;
    let $ = d, D = b;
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
        $ = Q(d, -1);
        break;
      case "ArrowDown":
        $ = Q(d, 1);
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
    s.preventDefault(), Di($, D);
  }, An = (s, d) => {
    if (!I || !Number.isFinite(d)) return;
    const [b, N] = s.split(_e), E = I.scientific.matrix.sourceChannels.indexOf(b), $ = I.scientific.matrix.receiverChannels.indexOf(N);
    if (E < 0 || $ < 0) return;
    if (I.scientific.kind === "cytof-spillover" && d < 0) {
      $e(!0), ue(r("CyTOF NNLS spill coefficients cannot be negative."));
      return;
    }
    const D = I.scientific.matrix.matrix[E][$];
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
    const $ = E.sourceChannels.indexOf(s.source.pnn), D = E.sourceChannels.indexOf(s.receiver.pnn);
    if ($ < 0 || D < 0) return null;
    const Z = Os(
      n,
      s.source.pnn,
      s.receiver.pnn,
      N,
      E.currentColumns[$],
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
      const Je = Os(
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
    if (!I || !y || !_ || se || Ie || ze) return;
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
      const $ = await _(
        I,
        b,
        E.map((Z) => zo(
          I,
          y.sourceAxisKeys[s.sourceIndex],
          y.receiverAxisKeys[s.receiverIndex],
          Z
        )),
        void 0,
        1
      );
      if (Ye.current !== N) return;
      const D = Ki(s, E, $, b);
      if (!D) throw new Error(r("The fast bounds preview could not be built for this pair."));
      kn((Z) => ({ ...Z, [s.pairKey]: D }));
    } catch ($) {
      if (Ye.current !== N) return;
      const D = $ instanceof Error ? $.message : String($);
      De(/cancel/i.test(D) ? r("Fast bounds preview cancelled.") : D);
    } finally {
      Ye.current === N && zn(null);
    }
  }, cr = async () => {
    var N;
    if (!I || !_ || sn.length === 0 || se || Ie !== null || ze !== null) return;
    if (Es > 0) {
      De(r("Fix the sweep bounds for {count} flagged pairs before running.", { count: Es }));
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
      const $ = ct(E.pairKey, E.coefficient);
      return qc($.lower, $.upper).map((D) => ({
        pair: E,
        value: D,
        matrix: zo(
          I,
          y.sourceAxisKeys[E.sourceIndex],
          y.receiverAxisKeys[E.receiverIndex],
          D
        )
      }));
    });
    De(null), gn({}), Un({ completed: 0, total: b.length });
    try {
      const E = await _(
        I,
        s,
        b.map(({ matrix: D }) => D),
        (D, Z) => {
          Ye.current === d && Un({ completed: D, total: Z });
        },
        us
      );
      if (Ye.current !== d) return;
      if (E.length !== b.length)
        throw new Error(r("The compensation worker returned an incomplete coefficient sweep."));
      const $ = {};
      for (const D of sn) {
        const Z = b.flatMap((ee, re) => ee.pair.pairKey === D.pairKey ? [re] : []), Q = Ki(
          D,
          Z.map((ee) => b[ee].value),
          Z.map((ee) => E[ee]),
          s
        );
        Q && ($[D.pairKey] = Q);
      }
      gn($), it(((N = sn[0]) == null ? void 0 : N.pairKey) ?? null);
    } catch (E) {
      if (Ye.current !== d) return;
      const $ = E instanceof Error ? E.message : String(E);
      De(/cancel/i.test($) ? r("Exact coefficient sweep cancelled.") : $);
    } finally {
      Ye.current === d && Un(null);
    }
  }, dr = () => {
    const d = (I == null ? void 0 : I.scientific.kind) === "flow-spillover" && !!Y ? (q == null ? void 0 : q.rows.find(({ active: N, profile: E }) => N && E !== null)) ?? null : null, b = d && q ? q.planSwitch(d) : null;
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
            checked: gs,
            disabled: se,
            onChange: (N) => xs(N.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ e.jsx("span", { children: r("I agree that gate membership may change.") })
      ] })
    ] });
  }, ur = () => {
    Ye.current++, R == null || R(), Un(null), zn(null), De(r("Exact coefficient sweep cancelled."));
  }, hr = async () => {
    var b, N;
    if (!I || !hn || !a || Object.keys(me).length === 0 || !gs) return;
    const s = I.scientific.kind === "flow-spillover" && Y ? Y : a, d = `${Us(I.name)} · edited`;
    ue(null), $e(!1), tn(!0), un(d), Ke(null);
    try {
      const $ = {
        profileId: `comp-edit-${((N = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : N.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
        name: d,
        createdAt: /* @__PURE__ */ new Date(),
        note: `Edited ${Object.keys(me).length} compensation coefficient${Object.keys(me).length === 1 ? "" : "s"} in GateLab.`
      }, D = (P == null ? void 0 : P.recordType) === "baseline" && Gc(hn, P.scientific.matrix.matrix) ? await Pr(I, P, $) : await Or(
        I,
        Vc(I, hn),
        $
      );
      await s(D, Ke), xs(!1), Ct({}), Kn({}), gn({}), kn({}), zn(null), De(null), ps((Z) => Z + 1), be.length > 0 && (_n("attention"), ae(be[0].pairKey), it(be[0].pairKey)), ue(r("Applied revised matrix for {name}. Original measurements and the complete compensation revision history remain available.{flagged}", {
        name: Us(D.name),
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
      "aria-valuenow": ve,
      tabIndex: 0,
      title: r("Drag to resize the coefficient inspector; use Left/Right arrow keys for fine control"),
      onPointerDown: Qa,
      onKeyDown: Ja,
      children: /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true" })
    }
  ), mr = (s) => {
    L(null), ae(s), ls(!0), Cs.some((d) => d.pairKey === s) && (He.some((d) => d.pairKey === s) || (wt("all"), ri("")), li(s));
  }, Ut = (s, d = !1) => {
    var we;
    const b = K ? Vn.has(K.pairKey) : !1, N = K ? be.find(({ pairKey: oe }) => oe === K.pairKey) ?? null : null, E = K ? ks(K.pairKey, K.value) : null, $ = K ? ct(K.pairKey, K.value) : null, D = K ? Ra[K.pairKey] : null, Z = K ? y.sourceAxisKeys[K.sourceIndex] : "", Q = K ? y.receiverAxisKeys[K.receiverIndex] : "", ee = K != null && K.interaction && K.interaction !== "self" && K.interaction !== "other" ? 1 : 0, re = K && y.kind === "cytof" ? ((we = Tn.result) == null ? void 0 : we.pairs.find((oe) => oe.source === Z && oe.receiver === Q)) ?? null : null, fe = re ? sa(re) : null, mn = re ? na(re) : null, Je = re && Tn.data && Ts && ye === "screen" ? bl(Tn.data, Ts, Z, Q) : null, an = K && (Ue != null && Ue.ready) && y.kind !== "cytof" ? qs({
      coefficient: K.value,
      physicalPrior: ee,
      evidence: Ue.preview.evidence
    }, y.kind, ln) : null, pn = K ? Wc(P, Z, Q) : null, Fn = (K == null ? void 0 : K.value) ?? null, qn = K ? me[K.pairKey] : void 0, Gn = !!(K && (I == null ? void 0 : I.scientific.kind) === "flow-spillover" && O && Object.keys(me).length > 0), pt = cn.state !== "idle" && cn.state !== "error" && cn.pairKey === (K == null ? void 0 : K.pairKey) ? cn.preview : null, Hn = pt ?? (Ue != null && Ue.ready ? Ue.preview : null), wn = [];
    pn !== null && Fn !== null && ((I == null ? void 0 : I.recordType) === "revision" || pn !== Fn) && wn.push({ label: r("Baseline"), value: pn }), Fn !== null && wn.push({ label: r("Installed"), value: Fn }), qn !== void 0 && wn.push({ label: r("Staged"), value: qn });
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
              disabled: !I || se,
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
              disabled: !I || !Ee.has(y.sourceAxisKeys[K.sourceIndex]) || !Ee.has(y.receiverAxisKeys[K.receiverIndex]),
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
        I && te === K.pairKey && !ie && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-coefficient-editor", children: [
          /* @__PURE__ */ e.jsxs("label", { children: [
            /* @__PURE__ */ e.jsx("span", { children: r("Coefficient (%)") }),
            /* @__PURE__ */ e.jsx(
              Jn,
              {
                step: "0.1",
                value: St,
                disabled: se,
                onValueChange: (oe) => {
                  fs(oe), I.scientific.kind === "flow-spillover" && oe.trim() !== "" && Number.isFinite(Number(oe)) && An(K.pairKey, Number(oe) / 100);
                }
              }
            )
          ] }),
          I.scientific.kind === "flow-spillover" ? /* @__PURE__ */ e.jsx("small", { className: "gl-comp-live-edit-hint", children: r("Type, use arrows, or drag ↕ · previews immediately") }) : /* @__PURE__ */ e.jsx(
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
        b && N && E && $ && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-bounds-tool", children: [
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
                disabled: se || Ie !== null || ze !== null || $.error !== null,
                onClick: () => void lr(N),
                children: r(ze === K.pairKey ? "Previewing…" : "Preview endpoints")
              }
            )
          ] }),
          $.error ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-bounds-error", children: r($.error) }) : /* @__PURE__ */ e.jsx("small", { children: r("Fast preview: exact solver on {preview} frozen events. Screening only; the four-option sweep uses up to {sweep} events.", {
            preview: Math.min(Se, Po).toLocaleString(),
            sweep: Math.min(Se, Lo).toLocaleString()
          }) }),
          D && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-bounds-preview", children: D.values.map((oe) => /* @__PURE__ */ e.jsx("div", { className: oe.isCurrent ? "is-current" : void 0, children: /* @__PURE__ */ e.jsx(
            ss,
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
  }, $s = (s, d, b = lt) => /* @__PURE__ */ e.jsx(
    Mc,
    {
      dataset: d,
      pair: s,
      plotSize: b,
      densitySmoothing: jn,
      flagged: Vn.has(s.pairKey),
      selected: te === s.pairKey,
      onSelect: () => {
        L(null), ae(s.pairKey), ls(!0);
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
      profileName: (I == null ? void 0 : I.name) ?? r(y.title),
      populationName: (ce == null ? void 0 : ce.name) ?? r("All Events"),
      filterLabel: Ci,
      densitySmoothing: jn,
      densityColorPower: x,
      pointAlpha: Rt,
      pointSize: Lt
    }, s, d);
  };
  return H ? /* @__PURE__ */ e.jsx(si.Provider, { value: x, children: /* @__PURE__ */ e.jsx(ii.Provider, { value: Rt, children: /* @__PURE__ */ e.jsx(oi.Provider, { value: Lt, children: /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "gl-tab-panel gl-tab-fill gl-compensation-tab gl-plotting-workspace gl-comp-workspace",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: `gl-plotting-head gl-comp-head gl-comp-overview${ye === "global" ? " is-global-scan" : ""}`, children: [
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-overview-title", children: [
            /* @__PURE__ */ e.jsxs("h2", { className: "gl-tab-title", children: [
              r("Compensation"),
              /* @__PURE__ */ e.jsx(Ar, { intro: xe })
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
                count: Fs,
                status: r(J.state === "ready" ? "Ready" : "Unavailable"),
                assay: r(i ? "Compensated assay active" : "Original assay active")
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
                  count: Fs,
                  status: J.state === "ready" ? r("Ready") : r("Unavailable")
                }) }),
                /* @__PURE__ */ e.jsx("em", { children: r(i ? "Comp active" : "Original active") })
              ]
            }
          ) : /* @__PURE__ */ e.jsx(
            "span",
            {
              className: "gl-comp-summary",
              "aria-label": r("Compensation summary"),
              "data-active-layer": i ? "compensated" : "original",
              children: r("{source} · {assay} · {count} channels", {
                source: r($i),
                assay: r(i ? "Compensated assay active" : "Original assay active"),
                count: Fs
              })
            }
          ),
          U && n.instrument === "cytof" && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn gl-comp-header-replace",
              disabled: se,
              onClick: Is,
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
          Ha && /* @__PURE__ */ e.jsx(Fr, { intro: xe, className: "gl-comp-global-layer-note", children: r("Assay selection in the top bar applies to every tab.") })
        ] }),
        /* @__PURE__ */ e.jsxs("aside", { className: `gl-plotting-inspector gl-comp-inspector-left section-${ai}`, "aria-label": r("Compensation controls"), children: [
          /* @__PURE__ */ e.jsx("nav", { className: "gl-presentation-tabs", "aria-label": r("Compensation settings"), children: Ic.map(({ id: s, label: d }) => /* @__PURE__ */ e.jsx("button", { type: "button", "aria-pressed": ai === s, onClick: () => Na(s), children: r(d) }, s)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pane-section gl-comp-pane-matrices", children: [
            q && /* @__PURE__ */ e.jsx(
              wc,
              {
                ...q,
                ...n.instrument === "cytof" ? { chooseImport: Is } : {},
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
                    zs,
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
                    zs,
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
                    (I == null ? void 0 : I.scientific.kind) === "cytof-spillover" ? ` · ${r("{files} checked FCS files", { files: bn })}` : ""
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
                      disabled: se || !gs || Ie !== null || ze !== null || !a || (I == null ? void 0 : I.scientific.kind) === "cytof-spillover" && bn === 0,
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
                /* @__PURE__ */ e.jsx(zs, { label: r("About the review scope"), text: r("The population and the events the biplots, the attention ranking and the sweeps are drawn from. Membership is frozen from the current assay; Apply always uses every event.") })
              ] }),
              /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-review-population", children: [
                /* @__PURE__ */ e.jsx("span", { children: r("Review population") }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": r("Compensation review population"),
                    value: (ce == null ? void 0 : ce.id) ?? "all",
                    disabled: Ie !== null || ze !== null,
                    onChange: (s) => ds(s.currentTarget.value),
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
            S !== void 0 && k !== void 0 && A && /* @__PURE__ */ e.jsxs("section", { children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Apply") }),
              S !== void 0 && k !== void 0 && A && /* @__PURE__ */ e.jsxs(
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
                        onChange: (s) => A(Number(s.currentTarget.value)),
                        children: Array.from({ length: k }, (s, d) => d + 1).map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("small", { children: [
                      "/ ",
                      k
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
                      onChange: (s) => va(Number(s.currentTarget.value))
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
                value: x,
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
                  onClick: Is,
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
                      onClick: () => xn(new Set(Me.matchedChannels)),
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
                      onClick: () => xn(new Set(Me.matchedChannels.filter((s) => Rr(Kc(n, s), s)))),
                      children: r("Named only")
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: se,
                      onClick: () => xn(/* @__PURE__ */ new Set()),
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
                            vi(s.currentTarget.value), Tt(!1);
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
                          checked: vs,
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
                        disabled: se || !yn || !vs || bn === 0 || !Me.canApply || w && !qe,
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
              style: { gridTemplateColumns: Ns ? `minmax(440px, 1fr) 8px ${ve}px` : "minmax(0, 1fr)" },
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
                            "aria-pressed": ys === "fit",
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
                                      const E = y.sourceAxisKeys[d], $ = y.receiverAxisKeys[N], D = `${E}${_e}${$}`, Z = me[D], Q = Z ?? b, ee = E === $, re = (K == null ? void 0 : K.sourceIndex) === d && K.receiverIndex === N, fe = (K == null ? void 0 : K.sourceIndex) === d, mn = (K == null ? void 0 : K.receiverIndex) === N, Je = je[d], an = ke[N], pn = y.kind === "cytof" ? et(E, $) : null, Fn = Ho(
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
                                        $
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
                                        $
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
                Ns && zt(),
                Ns && Ut(() => {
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
                gridTemplateColumns: st ? `minmax(440px, 1fr) 8px ${ve}px` : "minmax(0, 1fr)"
              },
              children: [
                /* @__PURE__ */ e.jsx(
                  kc,
                  {
                    stateKey: F,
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
                            shown: ws.length.toLocaleString(),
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
                        children: He.map((s) => $s(s, pe.dataset))
                      }
                    ) : Pe === "matrix" && y ? /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        ref: Si,
                        className: "gl-comp-global-matrix",
                        "data-event-signature": pe.dataset.eventSignature,
                        "data-tile-size": Ms,
                        role: "grid",
                        "aria-label": r("Compensation pairs arranged as the matrix"),
                        style: { gridTemplateColumns: `92px repeat(${y.receiverChannels.length}, ${Ms}px)` },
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
                              if (E) return $s(E, pe.dataset, Ms);
                              const $ = y.sourceAxisKeys[d] === y.receiverAxisKeys[N];
                              return /* @__PURE__ */ e.jsx(
                                "div",
                                {
                                  className: `gl-comp-global-matrix-blank${$ ? " is-diagonal" : ""}`,
                                  title: $ ? r("{channel} into itself", { channel: s.label }) : r("{source} into {receiver}: not shown under the current filter", { source: s.label, receiver: b.label }),
                                  children: $ ? /* @__PURE__ */ e.jsx("span", { children: s.label }) : null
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
                        children: Ss.map((s) => /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-global-group", children: [
                          /* @__PURE__ */ e.jsxs("header", { children: [
                            /* @__PURE__ */ e.jsx("span", { children: r(Pe === "source" ? "Source channel" : "Receiver") }),
                            /* @__PURE__ */ e.jsx("strong", { title: s.channel.combined, children: s.channel.label }),
                            /* @__PURE__ */ e.jsx("small", { children: s.channel.pnn }),
                            /* @__PURE__ */ e.jsx("em", { children: r("{count} pairs", { count: s.pairs.length }) })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-group-plots", children: s.pairs.map((d) => $s(d, pe.dataset)) })
                        ] }, s.channel.key))
                      }
                    ) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r(pe.reason) }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r("No matrix is available for the global inspector.") })
                  }
                ),
                st && zt(),
                st && Ut(() => ls(!1), !0)
              ]
            }
          ) : y && ye === "screen" && y.kind === "cytof" ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: "gl-comp-common-path",
              style: { gridTemplateColumns: `minmax(440px, 1fr) 8px ${ve}px` },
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
                    canStage: !!I && !se,
                    pairInMatrix: (s, d) => !!I && I.scientific.matrix.sourceChannels.includes(s) && I.scientific.matrix.receiverChannels.includes(d),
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
              style: { gridTemplateColumns: `minmax(440px, 1fr) 8px ${ve}px` },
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
                            value: us,
                            disabled: Ie !== null || ze !== null,
                            onChange: (s) => hs(Number(s.currentTarget.value)),
                            children: Array.from({ length: Do }, (s, d) => d + 1).map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
                          }
                        )
                      ] }),
                      Ie ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", onClick: ur, children: r("Cancel sweep") }) : /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-btn",
                          disabled: !I || !_ || sn.length === 0 || Es > 0 || se || ze !== null,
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
                            Ma(s.currentTarget.value), ps((d) => d + 1), gn({}), kn({}), De(null);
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
                          ps((s) => s + 1), gn({}), kn({}), De(null), $e(!1), ue(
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
                      workers: us
                    }) })
                  ] }),
                  ui && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "status", children: r(ui) }),
                  I ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
                              ci(s), We === s && ms(y.receiverAxisKeys.find((d) => d !== s && Ee.has(d)) ?? "");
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
                            onChange: ms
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
                          const b = $a[s.pairKey], N = La === s.pairKey, E = ct(s.pairKey, s.coefficient), $ = ks(s.pairKey, s.coefficient);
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
                                  /* @__PURE__ */ e.jsx(Jn, { step: "0.1", value: $.lowerPercent, disabled: se || Ie !== null || ze !== null, onValueChange: (D) => Pt(s.pairKey, s.coefficient, "lowerPercent", D) })
                                ] }),
                                /* @__PURE__ */ e.jsx("span", { children: r("to") }),
                                /* @__PURE__ */ e.jsxs("label", { children: [
                                  r("Upper (%)"),
                                  /* @__PURE__ */ e.jsx(Jn, { step: "0.1", value: $.upperPercent, disabled: se || Ie !== null || ze !== null, onValueChange: (D) => Pt(s.pairKey, s.coefficient, "upperPercent", D) })
                                ] }),
                                E.error && /* @__PURE__ */ e.jsx("small", { children: r(E.error) })
                              ] }),
                              b ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-sweep-values", children: b.values.map((D) => /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  className: `gl-comp-sweep-value${D.isCurrent ? " is-current" : ""}${me[s.pairKey] === D.value ? " is-staged" : ""}`,
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      ss,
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
              U ? I ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-evidence-grid", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Profile ID") }),
                    /* @__PURE__ */ e.jsx("dd", { children: I.profileId })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Created") }),
                    /* @__PURE__ */ e.jsx("dd", { children: new Date(I.createdAt).toLocaleString() })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Matrix source") }),
                    /* @__PURE__ */ e.jsx("dd", { children: Xc(I, r) })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Orientation") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("Source rows → receiver columns") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Imported dimensions") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("{sources} sources × {receivers} receivers", {
                      sources: I.scientific.matrix.sourceChannels.length,
                      receivers: I.scientific.matrix.receiverChannels.length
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
                    /* @__PURE__ */ e.jsxs("dd", { title: I.matrixHash, children: [
                      I.matrixHash.slice(0, 19),
                      "…"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Profile hash") }),
                    /* @__PURE__ */ e.jsxs("dd", { title: I.profileHash, children: [
                      I.profileHash.slice(0, 19),
                      "…"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Provenance") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r(((Ui = I.provenance) == null ? void 0 : Ui.sourceDescription) ?? "No additional source note supplied") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Estimation") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r(((Bi = I.provenance) == null ? void 0 : Bi.estimationMethod) ?? "Imported coefficients preserved exactly") })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-method-card", "aria-label": r("Installed compensation method"), children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Pipeline") }),
                    /* @__PURE__ */ e.jsx("strong", { children: r(I.scientific.kind === "cytof-spillover" ? "Original counts → NNLS → Compensated counts → arcsinh display" : "Original values → linear matrix inverse → Compensated values → display transform") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Solver") }),
                    /* @__PURE__ */ e.jsx("strong", { children: I.scientific.solverVersion }),
                    /* @__PURE__ */ e.jsx("small", { children: I.scientific.solverSettings.map(({ key: s, value: d }) => `${s}=${String(d)}`).join(" · ") })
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
                warnings: As.length || r("no")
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
              profileLabel: (I == null ? void 0 : I.name) ?? (X ? "SCE_spillover" : "embedded_FCS"),
              installedLabel: r(
                I ? "Installed matrix" : X ? "SCE spillover matrix" : "Embedded FCS matrix"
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
  const o = n.visible !== !1, i = t.visible !== !1;
  return o || i ? !1 : n.sample === t.sample && n.stateKey === t.stateKey;
}
const nd = T.memo(Zc, Qc);
export {
  nd as CompensationTab
};
