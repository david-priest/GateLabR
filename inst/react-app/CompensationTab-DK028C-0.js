import { u as Oe, r as A, j as e, D as Qs, a as mr, l as pr, s as fr, z as gr, f as xr, M as zo, q as en, b as Ve, c as Xt, i as Uo, d as is, e as Pn, m as et, g as vr, n as Bo, h as Vo, k as br, o as Wo, p as yr, t as Ae, v as qo, w as xe, x as Js, y as jr, S as wr, A as Nr, B as Cr, C as Ui, E as Bi, F as Vi, G as Le, H as Sr, I as Mr, J as kr, T as Er, K as Tr, L as Ar, N as Wi, O as Fr, P as Ir, Q as qi, R as Us, U as $s, V as Gi, W as Hi, X as $r, Y as Rr, Z as Lr, _ as Pr, $ as Or, a0 as _r } from "./embed-JVbVHVpD.js";
import { F as Bs, e as Xi, c as Dr, h as Kr, a as Yi, f as Bt, s as zr, t as Rs } from "./spilloverEstimate-DcWS-Gub.js";
function bt(n) {
  const t = n.trim().normalize("NFC"), a = t.match(/^([A-Z][a-z]?)(\d{2,3})(?:Di)?(?:$|[_\s(\-])/);
  if (a)
    return { element: a[1], mass: Number(a[2]) };
  const i = t.match(/^(\d{2,3})([A-Z][a-z]?)(?:Di)?(?:$|[_\s(\-])/);
  return i ? { element: i[2], mass: Number(i[1]) } : null;
}
function Zi(n) {
  return n.map((t, a) => ({ channel: t, index: a, isotope: bt(t) })).sort((t, a) => t.isotope && a.isotope ? t.isotope.mass - a.isotope.mass || t.isotope.element.localeCompare(a.isotope.element) || t.index - a.index : t.isotope ? -1 : a.isotope ? 1 : t.index - a.index).map(({ index: t }) => t);
}
function Ur(n) {
  const t = Zi(n.sourceChannels), a = Zi(n.receiverChannels);
  return {
    sourceChannels: t.map((i) => n.sourceChannels[i]),
    receiverChannels: a.map((i) => n.receiverChannels[i]),
    matrix: t.map(
      (i) => a.map((o) => n.matrix[i][o])
    )
  };
}
function Jn(n, t) {
  if (n === t) return "self";
  const a = bt(n), i = bt(t);
  if (!a || !i) return "other";
  const o = i.mass - a.mass;
  return a.element === i.element ? o === -1 ? "M-1" : o === 1 ? "M+1" : "same-element" : o === -1 ? "M-1" : o === 1 ? "M+1" : o === 16 ? "oxide (+16)" : "other";
}
function Yt(n, t) {
  const a = n.index(t);
  if (a !== void 0) return a;
  const i = n.channels.findIndex((o) => o.pnn === t);
  return i < 0 ? void 0 : i;
}
function Sn(n, t, a) {
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError("Compensation event count must be a non-negative safe integer.");
  if (!Number.isSafeInteger(t) || t <= 0)
    throw new RangeError("Compensation preview size must be a positive safe integer.");
  if (a && a.length !== n)
    throw new RangeError("Compensation population mask length does not match the sample.");
  const i = a ? a.reduce((p, d) => p + (d ? 1 : 0), 0) : n, o = Math.min(i, t), l = new Uint32Array(o);
  if (o === 0) return l;
  if (!a) {
    if (o === 1) return l;
    for (let p = 0; p < o; p++)
      l[p] = Math.floor(p * (n - 1) / (o - 1));
    return l;
  }
  const c = Array.from({ length: o }, (p, d) => o === 1 ? 0 : Math.floor(d * (i - 1) / (o - 1)));
  let h = 0, m = 0;
  for (let p = 0; p < n && m < o; p++)
    a[p] && (h === c[m] && (l[m++] = p), h++);
  return l;
}
function On(n, t) {
  if (n.length === 0) return 0;
  const a = Math.max(0, Math.min(1, t)) * (n.length - 1), i = Math.floor(a), o = Math.ceil(a);
  return i === o ? n[i] : n[i] + (n[o] - n[i]) * (a - i);
}
function Zt(n) {
  const t = n.filter(Number.isFinite).sort((l, c) => l - c);
  if (t.length === 0) return [-1, 1];
  let a = On(t, 2e-3), i = On(t, 0.998);
  if (!(i > a)) {
    const l = Number.isFinite(a) ? a : 0, c = Math.max(1, Math.abs(l) * 0.05);
    return [l - c, l + c];
  }
  const o = (i - a) * 0.035;
  return a -= o, i += o, [a, i];
}
function rn(n) {
  if (n.length === 0) return Number.NaN;
  const t = [...n].sort((a, i) => a - i);
  return On(t, 0.5);
}
function Qt(n) {
  if (n.length === 0) return Number.NaN;
  const t = rn(n), a = rn(n.map((c) => Math.abs(c - t))) * 1.4826;
  if (Number.isFinite(a) && a > 0) return a;
  const i = n.reduce((c, h) => c + h, 0) / n.length, o = n.reduce((c, h) => c + (h - i) ** 2, 0) / Math.max(1, n.length - 1), l = Math.sqrt(o);
  return Number.isFinite(l) && l > 0 ? l : 1e-12;
}
function Vs(n, t, a = 12) {
  if (n.length !== t.length || n.length < a * 8) return null;
  const i = Array.from({ length: n.length }, (h, m) => m).sort((h, m) => n[h] - n[m]), o = [];
  for (let h = 0; h < a; h++) {
    const m = Math.floor(h * i.length / a), p = Math.floor((h + 1) * i.length / a), d = i.slice(m, p);
    if (d.length < 8) continue;
    const S = rn(d.map((f) => n[f])), N = rn(d.map((f) => t[f]));
    Number.isFinite(S) && Number.isFinite(N) && o.push({ x: S, y: N });
  }
  const l = [];
  for (let h = 0; h < o.length; h++)
    for (let m = h + 1; m < o.length; m++) {
      const p = o[m].x - o[h].x;
      if (p === 0) continue;
      const d = (o[m].y - o[h].y) / p;
      Number.isFinite(d) && l.push(d);
    }
  const c = rn(l);
  return Number.isFinite(c) ? c : null;
}
function Br(n, t) {
  if (n.length !== t.length || n.length < 120)
    return { excessMad: null, slopeDeltaMad: null };
  const a = Array.from({ length: n.length }, (v, O) => O).filter((v) => Number.isFinite(n[v]) && Number.isFinite(t[v])).sort((v, O) => n[v] - n[O]);
  if (a.length < 120) return { excessMad: null, slopeDeltaMad: null };
  const i = Math.max(96, Math.floor(a.length * 0.8)), o = Math.min(a.length - 24, Math.floor(a.length * 0.9)), l = a.slice(0, i), c = a.slice(o);
  if (l.length < 96 || c.length < 24)
    return { excessMad: null, slopeDeltaMad: null };
  const h = l.map((v) => n[v]), m = l.map((v) => t[v]), p = Vs(h, m, 10);
  if (p === null) return { excessMad: null, slopeDeltaMad: null };
  const d = rn(l.map((v) => t[v] - p * n[v])), S = l.map((v) => t[v] - (d + p * n[v])), N = Math.max(
    Qt(S),
    Qt(m) * 0.05,
    1e-12
  ), f = c.map((v) => t[v] - (d + p * n[v])).sort((v, O) => v - O), k = On(f, 0.75) / N, y = a.slice(Math.floor(a.length * 0.75)), M = y.map((v) => n[v]), E = y.map((v) => t[v]), F = Vs(M, E, 4), P = On(M, 0.9) - On(M, 0.1), g = F === null || !(P > 0) ? null : (F - p) * P / N;
  return {
    excessMad: Number.isFinite(k) ? k : null,
    slopeDeltaMad: Number.isFinite(g) ? g : null
  };
}
function Go(n, t, a, i, o, l) {
  const c = a.length, h = Br(a, i), m = Math.min(50, Math.max(12, Math.floor(c * 0.01))), p = (x = 0, U = 0, W = 0) => ({
    status: "insufficient",
    sourceLowEvents: x,
    sourceHighEvents: U,
    destinationNegativeEvents: W,
    normalizedNegativeShift: null,
    residualSlope: null,
    upperTailExcessMad: h.excessMad,
    upperTailSlopeDeltaMad: h.slopeDeltaMad,
    receiverZeroDeltaFraction: c > 0 ? (l - o) / c : 0
  });
  if (c < m * 3) return p();
  const d = [...a].sort((x, U) => x - U), S = On(d, 0.25), N = a.flatMap((x, U) => x <= S ? [U] : []);
  if (N.length < m) return p(N.length);
  const f = N.map((x) => a[x]), k = rn(f), y = Qt(f);
  let M = a.flatMap((x, U) => x >= k + 3 * y ? [U] : []);
  if (M.length < m && (M = Array.from({ length: c }, (x, U) => U).sort((x, U) => a[U] - a[x]).slice(0, m)), M.length < m) return p(N.length, M.length);
  const E = N.map((x) => i[x]), F = rn(E), P = Qt(E), g = F + 5 * P, v = i.flatMap((x, U) => x <= g ? [U] : []), O = new Set(v), D = N.filter((x) => O.has(x)), $ = M.filter((x) => O.has(x));
  if (D.length < m || $.length < m)
    return p(N.length, M.length, v.length);
  const B = (rn($.map((x) => i[x])) - rn(D.map((x) => i[x]))) / P, q = v.map((x) => n[x]), R = v.map((x) => t[x]);
  return {
    status: "ready",
    sourceLowEvents: N.length,
    sourceHighEvents: M.length,
    destinationNegativeEvents: v.length,
    normalizedNegativeShift: Number.isFinite(B) ? B : null,
    residualSlope: Vs(q, R),
    upperTailExcessMad: h.excessMad,
    upperTailSlopeDeltaMad: h.slopeDeltaMad,
    receiverZeroDeltaFraction: c > 0 ? (l - o) / c : 0
  };
}
function Jt(n, t, a, i, o, l) {
  let c = 0, h = 0, m = 0;
  for (let p = 0; p < a.length; p++) {
    const d = Math.abs(a[p]) <= 1e-12, S = Math.abs(i[p]) <= 1e-12;
    d && c++, S && h++, d && S && m++;
  }
  return {
    x: n.map((p) => Math.max(o[0], Math.min(o[1], p))),
    y: t.map((p) => Math.max(l[0], Math.min(l[1], p))),
    zeroPile: Object.freeze({
      source: c,
      receiver: h,
      corner: m
    })
  };
}
function Ls(n, t, a, i = {}) {
  var x;
  if (n.compensatedLayerStatus().state !== "ready")
    return { ready: !1, reason: "Apply compensation to compare Original and Compensated data." };
  const l = Yt(n, t), c = Yt(n, a);
  if (l === void 0 || c === void 0)
    return {
      ready: !1,
      reason: "This matrix pair is not present in the FCS file, so a data biplot cannot be drawn."
    };
  if (n.fcs.nEvents === 0)
    return { ready: !1, reason: "This sample contains no events." };
  const h = ((x = i.fixedEventIndices) == null ? void 0 : x.slice()) ?? Sn(
    n.fcs.nEvents,
    i.maxEvents ?? 15e3,
    i.eventMask
  );
  for (const U of h)
    if (U >= n.fcs.nEvents || i.eventMask && !i.eventMask[U])
      return { ready: !1, reason: "The frozen compensation event selection is no longer valid." };
  const m = n.channels[l].key, p = n.channels[c].key, d = n.originalColumnData(l), S = n.originalColumnData(c), N = n.compensatedColumnData(l), f = n.compensatedColumnData(c), k = [], y = [], M = [], E = [], F = [], P = [], g = [], v = [];
  for (const U of h) {
    const W = n.rawToDisplay(m, d[U]), G = n.rawToDisplay(p, S[U]), r = n.rawToDisplay(m, N[U]), le = n.rawToDisplay(p, f[U]);
    [W, G, r, le].every(Number.isFinite) && (k.push(W), y.push(G), M.push(d[U]), E.push(S[U]), F.push(r), P.push(le), g.push(N[U]), v.push(f[U]));
  }
  const O = Zt([...k, ...F]), D = Zt([...y, ...P]), $ = n.channelTicks(l, [O[0], O[1]]), B = n.channelTicks(c, [D[0], D[1]]), q = Jt(
    k,
    y,
    M,
    E,
    O,
    D
  ), R = Jt(
    F,
    P,
    g,
    v,
    O,
    D
  );
  return {
    ready: !0,
    preview: {
      eventCount: k.length,
      totalEvents: i.eventMask ? i.eligibleEventCount ?? i.eventMask.reduce((U, W) => U + (W ? 1 : 0), 0) : n.fcs.nEvents,
      xRange: O,
      yRange: D,
      xTicks: $,
      yTicks: B,
      original: q,
      compensated: R,
      evidence: Go(
        g,
        v,
        F,
        P,
        q.zeroPile.receiver,
        R.zeroPile.receiver
      )
    }
  };
}
function Ps(n, t, a, i, o, l, c = {}) {
  const h = Yt(n, t), m = Yt(n, a);
  if (h === void 0 || m === void 0)
    return {
      ready: !1,
      reason: "This matrix pair is not present in the FCS file, so a data biplot cannot be drawn."
    };
  if (o.length !== i.length || l.length !== i.length)
    return { ready: !1, reason: "The solved compensation preview does not match the frozen event selection." };
  const p = n.channels[h].key, d = n.channels[m].key, S = n.originalColumnData(h), N = n.originalColumnData(m), f = [], k = [], y = [], M = [], E = [], F = [], P = [], g = [];
  for (let R = 0; R < i.length; R++) {
    const x = i[R];
    if (x >= n.fcs.nEvents)
      return { ready: !1, reason: "The frozen compensation event selection is no longer valid." };
    const U = S[x], W = N[x], G = o[R], r = l[R], le = n.rawToDisplay(p, U), ee = n.rawToDisplay(d, W), ce = n.rawToDisplay(p, G), _ = n.rawToDisplay(d, r);
    [U, W, G, r, le, ee, ce, _].every(Number.isFinite) && (f.push(le), k.push(ee), y.push(U), M.push(W), E.push(ce), F.push(_), P.push(G), g.push(r));
  }
  const v = c.xRange ?? Zt([...f, ...E]), O = c.yRange ?? Zt([...k, ...F]), D = n.channelTicks(h, [v[0], v[1]]), $ = n.channelTicks(m, [O[0], O[1]]), B = Jt(f, k, y, M, v, O), q = Jt(E, F, P, g, v, O);
  return {
    ready: !0,
    preview: {
      eventCount: f.length,
      totalEvents: c.totalEvents ?? n.fcs.nEvents,
      xRange: v,
      yRange: O,
      xTicks: D,
      yTicks: $,
      original: B,
      compensated: q,
      evidence: Go(
        P,
        g,
        E,
        F,
        B.zeroPile.receiver,
        q.zeroPile.receiver
      )
    }
  };
}
const Qi = 0.5, Vr = 0.01, Wr = 1e-4, qr = 0.05, Gr = 3, Hr = 1, Xr = 5;
function Ho(n, t) {
  const a = n.evidence.normalizedNegativeShift ?? 0, i = n.evidence.residualSlope ?? 0, o = Math.max(0, n.evidence.upperTailExcessMad ?? 0), l = Math.max(0, n.evidence.upperTailSlopeDeltaMad ?? 0), c = Math.abs(n.coefficient), h = Math.max(
    Wr,
    c * qr
  );
  return {
    negativeShift: Math.max(0, -a),
    negativeSlope: Math.max(0, -i),
    zeroDelta: t === "cytof" ? Math.max(0, n.evidence.receiverZeroDeltaFraction) : 0,
    positiveShift: Math.max(0, a),
    positiveSlope: Math.max(0, i),
    upperTailExcess: o,
    upperTailSlopeDelta: l,
    hasNegativeShift: a <= -Qi,
    hasNegativeSlope: i <= -h,
    hasNewZeroPile: t === "cytof" && n.evidence.receiverZeroDeltaFraction >= Vr,
    hasPositiveShift: a >= Qi,
    hasPositiveSlope: i >= h,
    hasHighTailCurve: o >= Gr && (l >= Hr || o >= Xr)
  };
}
function Yr(n) {
  return Number(n.hasNegativeShift) + Number(n.hasNegativeSlope) + Number(n.hasNewZeroPile) > 1 ? "multiple-overcompensation-signals" : n.hasNewZeroPile ? "new-zero-pile" : n.hasNegativeShift ? "negative-receiver-shift" : "negative-residual-slope";
}
function Ws(n, t, a = "biological") {
  const i = Ho(n, t), o = i.hasNegativeShift || i.hasNegativeSlope || i.hasNewZeroPile, l = i.hasPositiveShift || i.hasPositiveSlope, c = i.hasHighTailCurve || a === "control" && l;
  return o && c ? {
    category: "mixed-evidence",
    label: "Mixed evidence · inspect",
    detail: "Positive and negative residual signals disagree. Inspect the matched plots and use a suitable control before changing the coefficient.",
    reason: "mixed-residual-signals",
    automaticFollowup: !0
  } : o ? {
    category: "overcompensation-like",
    label: "Overcompensation-like",
    detail: "A negative receiver shift, negative residual slope, or new NNLS zero pile is present. This is a review prompt, not an automatic coefficient verdict.",
    reason: Yr(i),
    automaticFollowup: !0
  } : i.hasHighTailCurve ? a === "control" ? {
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
  } : l ? a === "control" ? {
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
function Cn(n, t) {
  if (!Number.isFinite(n) || n <= 0) return 0;
  const a = t.filter((o) => Number.isFinite(o) && o > 0).sort((o, l) => o - l);
  if (a.length === 0) return 0;
  let i = 0;
  for (const o of a)
    if (o <= n) i++;
    else break;
  return i / a.length;
}
function Zr(n, t, a = "biological") {
  const i = n.map((k) => ({
    ...Ho(k, t),
    coefficient: Math.abs(k.coefficient)
  })), o = (k) => i.map((y) => typeof y[k] == "number" ? y[k] : 0), l = o("negativeShift"), c = o("negativeSlope"), h = o("zeroDelta"), m = o("positiveShift"), p = o("positiveSlope"), d = o("upperTailExcess"), S = o("upperTailSlopeDelta"), N = o("coefficient"), f = n.flatMap((k, y) => {
    const M = Ws(k, t, a);
    if (!M.automaticFollowup || M.reason === null) return [];
    const E = i[y], F = 0.22 * Cn(E.negativeShift, l) + 0.13 * Cn(E.negativeSlope, c) + 0.14 * Cn(E.zeroDelta, h) + (a === "control" ? 0.13 * Cn(E.positiveShift, m) : 0) + (a === "control" ? 0.08 * Cn(E.positiveSlope, p) : 0) + 0.12 * Cn(E.upperTailExcess, d) + 0.08 * Cn(E.upperTailSlopeDelta, S) + 0.05 * Cn(E.coefficient, N) + 0.05 * Math.max(0, Math.min(1, k.physicalPrior));
    return [{
      index: y,
      relativePriority: F,
      reason: M.reason,
      category: M.category
    }];
  });
  return Object.freeze(f.sort((k, y) => y.relativePriority - k.relativePriority || k.index - y.index));
}
const xt = 0.25, Qr = 0.1, Xo = 0.607, Jr = 500, el = 60, nl = 3e3, tl = [0.5, 0.75, 0.875, 0.9375, 0.96875, 0.984375, 0.9921875, 0.9995], sl = 4;
function il(n, t) {
  const a = new Float64Array(t.length);
  for (let i = 0; i < t.length; i++) a[i] = n[t[i]];
  return a.sort();
}
function qs(n, t) {
  if (n.length === 0) return Number.NaN;
  const a = Math.max(0, Math.min(1, t)) * (n.length - 1), i = Math.floor(a), o = Math.ceil(a);
  return n[i] + (n[o] - n[i]) * (a - i);
}
function ol(n) {
  const t = n.length;
  if (t < Jr) return { usable: !1, reason: "few-events" };
  const a = new Uint32Array(t);
  for (let m = 0; m < t; m++) a[m] = m;
  a.sort((m, p) => n[m] - n[p]);
  const i = [];
  let o = 0;
  for (const m of tl) {
    const p = Math.min(t, Math.round(m * t));
    p > o && i.push([o, p]), o = p;
  }
  for (; i.length > 1 && i[i.length - 1][1] - i[i.length - 1][0] < el; ) {
    const m = i.pop();
    i[i.length - 1][1] = m[1];
  }
  if (i.length < sl) return { usable: !1, reason: "few-events" };
  const l = [], c = new Float64Array(i.length);
  i.forEach(([m, p], d) => {
    const S = p - m, N = Math.min(S, nl), f = new Uint32Array(N);
    for (let k = 0; k < N; k++)
      f[k] = a[m + (N === S ? k : Math.floor(k * S / N))];
    l.push(f), c[d] = qs(il(n, f), 0.5);
  });
  const h = c[c.length - 1] - c[0];
  return h > 0 ? { usable: !0, source: { values: n, groups: l, centres: c, span: h } } : { usable: !1, reason: "no-range" };
}
function al(n) {
  const t = [
    76.18009172947146,
    -86.50532032941678,
    24.01409824083091,
    -1.231739572450155,
    0.001208650973866179,
    -5395239384953e-18
  ];
  let a = 1.000000000190015, i = n;
  for (const l of t) a += l / ++i;
  const o = n + 5.5;
  return (n + 0.5) * Math.log(o) - o + Math.log(2.5066282746310007 * a / n);
}
function rl(n, t) {
  if (n < 0) return 0;
  if (!(t > 0)) return 1;
  const a = Math.floor(n), i = n - a, o = Math.max(0, Math.floor(t - 12 * Math.sqrt(t) - 12));
  if (a + 1 < o) return 0;
  let l = 0, c = o * Math.log(t) - t - al(o + 1);
  for (let h = o; h <= a + 1; h++) {
    const m = Math.exp(c);
    l += h <= a ? m : m * i, c += Math.log(t) - Math.log(h + 1);
  }
  return Math.min(1, l);
}
function ll(n, t) {
  const a = Math.max(0, n);
  let i = 0, o = a + 12 * Math.sqrt(a + 1) + 20;
  for (let l = 0; l < 60; l++) {
    const c = (i + o) / 2;
    rl(a, c) > t ? i = c : o = c;
  }
  return (i + o) / 2;
}
function cl(n, t) {
  const a = n.map((l, c) => c).sort((l, c) => n[l] - n[c]), i = t.reduce((l, c) => l + c, 0);
  let o = 0;
  for (const l of a)
    if (o += t[l], o >= i / 2) return n[l];
  return Number.NaN;
}
const dl = 3;
function Ji(n, t, a) {
  const i = n.groups.length, o = new Float64Array(i), l = new Float64Array(i);
  let c = 0, h = 0;
  for (let m = 0; m < i; m++) {
    const p = n.groups[m], d = p.length, S = n.centres[m], N = new Float64Array(d);
    for (let F = 0; F < d; F++) {
      const P = p[F];
      N[F] = t[P] - a * (n.values[P] - S);
    }
    N.sort(), o[m] = qs(N, xt);
    const f = xt * (d - 1), k = 1.96 * Math.sqrt(d * xt * (1 - xt)), y = N[Math.max(0, Math.floor(f - k))], M = N[Math.min(d - 1, Math.ceil(f + k))];
    l[m] = Math.max((M - y) / 3.92, 1 / Math.sqrt(d));
    const E = o[m] - qs(N, Qr);
    m === 0 && (c = E / Xo), m === i - 1 && (h = E);
  }
  return { floors: o, sigmas: l, referenceSpread: c, topWidth: h };
}
function eo(n, { floors: t, sigmas: a }) {
  const i = [], o = [];
  for (let l = 0; l < t.length; l++)
    for (let c = l + 1; c < t.length; c++) {
      const h = n.centres[c] - n.centres[l];
      h > 0 && (i.push((t[c] - t[l]) / h), o.push(h / Math.hypot(a[l], a[c])));
    }
  return cl(i, o);
}
function ul(n, t) {
  const a = n.groups.length;
  let i = Ji(n, t, 0), o = eo(n, i);
  for (let $ = 0; $ < dl; $++) {
    i = Ji(n, t, o);
    const B = eo(n, i), q = Math.abs(B - o) <= 1e-6 + 1e-3 * Math.abs(o);
    if (o = B, q) break;
  }
  const { floors: l, sigmas: c, referenceSpread: h, topWidth: m } = i;
  let p = 0, d = 0, S = 0;
  for (let $ = 0; $ < a; $++) {
    const B = 1 / c[$] ** 2;
    p += B, d += B * n.centres[$], S += B * l[$];
  }
  const N = d / p, f = S / p;
  let k = 0, y = 0;
  for (let $ = 0; $ < a; $++) {
    const B = 1 / c[$] ** 2;
    k += B * (n.centres[$] - N) ** 2, y += B * (n.centres[$] - N) * (l[$] - f);
  }
  const M = k > 0 ? y / k : 0;
  let E = 0;
  for (let $ = 0; $ < a; $++) {
    const B = l[$] - (f + M * (n.centres[$] - N));
    E += (B / c[$]) ** 2;
  }
  const F = E / Math.max(1, a - 2), P = k > 0 ? Math.sqrt(Math.max(1, F) / k) : Number.POSITIVE_INFINITY, g = Math.max(0, o * n.span), v = ll(g, xt), O = v / n.span + 1.96 * P, D = Xo * Math.sqrt(h ** 2 + Math.max(1, v));
  return {
    slope: o,
    standardError: P,
    upperBound: O,
    referenceFloor: l[0],
    referenceSpread: h,
    tightness: m / D,
    misfit: F,
    span: n.span,
    groupCount: a,
    points: Array.from(l, ($, B) => ({ source: n.centres[B], floor: $ }))
  };
}
const Yo = Object.freeze({
  minimumCounts: 10,
  ratioMargin: 1.5,
  absoluteMargin: 2e-3,
  tightnessLimit: 3,
  plausibleMaximum: 0.1,
  dimLimit: 0.01,
  pairs: "physical"
}), no = {
  "above-data": 0,
  "below-floor": 0,
  "upper-bound-only": 1,
  consistent: 2,
  "too-dim": 3
};
function hl(n) {
  var l;
  const t = ((l = n.marker) == null ? void 0 : l.trim()) ?? "";
  if (t === "" || t === n.pnn) return !0;
  const a = bt(n.pnn), i = bt(t);
  return !a || !i || a.element !== i.element || a.mass !== i.mass ? !1 : t.replace(String(i.mass), "").replace(i.element, "").replace(/Di\b/, "").replace(/[\s_()\-]/g, "") === "";
}
function Zo(n, t, a) {
  const i = new Map(t.sourceChannels.map((h, m) => [h, m])), o = new Map(t.receiverChannels.map((h, m) => [h, m])), l = (h, m) => {
    var N;
    const p = i.get(h), d = o.get(m);
    if (p === void 0 || d === void 0) return 0;
    const S = (N = t.matrix[p]) == null ? void 0 : N[d];
    return Number.isFinite(S) ? S : 0;
  }, c = new Set(n.channels.map((h) => h.pnn));
  return {
    data: n,
    settings: a,
    coefficient: l,
    sources: t.sourceChannels.filter((h) => c.has(h)),
    receivers: t.receiverChannels.filter((h) => c.has(h)),
    unlabelled: new Set(n.channels.filter(hl).map((h) => h.pnn)),
    spillIn: /* @__PURE__ */ new Map(),
    own: /* @__PURE__ */ new Map(),
    emitters: t.sourceChannels.filter((h) => c.has(h))
  };
}
function os(n, t) {
  const a = n.own.get(t);
  if (a) return a;
  const i = n.data.values(t);
  if (!i) return null;
  const o = Float64Array.from(i);
  for (const l of n.emitters) {
    if (l === t) continue;
    const c = n.coefficient(l, t);
    if (!(c > 0)) continue;
    const h = n.data.values(l);
    if (h)
      for (let m = 0; m < o.length; m++) o[m] -= c * h[m];
  }
  return n.own.set(t, o), o;
}
function Qo(n, t) {
  const a = n.spillIn.get(t);
  if (a) return a;
  const i = new Float64Array(n.data.eventCount);
  for (const o of n.emitters) {
    if (o === t) continue;
    const l = n.coefficient(o, t);
    if (!(l > 0)) continue;
    const c = os(n, o);
    if (c)
      for (let h = 0; h < i.length; h++) i[h] += l * c[h];
  }
  return n.spillIn.set(t, i), i;
}
function ml(n, t, a, i) {
  const o = Math.max(0, a.slope - 1.96 * a.standardError), l = i.minimumCounts / a.span, c = { floorLower: o, detectionLimit: l, upperBoundReason: null };
  if (n - a.upperBound > i.absoluteMargin && n > a.upperBound * i.ratioMargin && n >= l) return { ...c, verdict: "above-data" };
  if (o - n > i.absoluteMargin && o > n * i.ratioMargin && o - n >= l) {
    const S = t !== "other" && t !== "self" ? a.slope > i.plausibleMaximum ? "above-plausible" : a.tightness > i.tightnessLimit ? "wide-floor" : null : "no-physical-route";
    return S ? { ...c, verdict: "upper-bound-only", upperBoundReason: S } : { ...c, verdict: "below-floor" };
  }
  return (n > 0 ? n < l : l > i.dimLimit) ? { ...c, verdict: "too-dim" } : a.upperBound > i.plausibleMaximum && n <= i.plausibleMaximum ? { ...c, verdict: "upper-bound-only", upperBoundReason: "loose-bound" } : { ...c, verdict: "consistent" };
}
function pl(n, t, a, i) {
  const { data: o, settings: l } = n, c = os(n, t), h = [], m = new Float64Array(o.eventCount);
  for (const p of n.receivers) {
    if (p === t || i && !i(t, p)) continue;
    const d = n.coefficient(t, p), S = Jn(t, p), N = S !== "other" && S !== "self";
    if (l.pairs === "physical" && !N && !(d > 0)) continue;
    const f = o.values(p);
    if (!f) continue;
    const k = Qo(n, p);
    for (let F = 0; F < m.length; F++)
      m[F] = f[F] - k[F] + d * c[F];
    const y = ul(a, m), M = ml(d, S, y, l), E = Math.max(1, y.referenceSpread);
    h.push({
      source: t,
      receiver: p,
      coefficient: d,
      interaction: S,
      receiverUnlabelled: n.unlabelled.has(p),
      floor: y,
      ...M,
      impact: M.verdict === "above-data" ? (d - y.upperBound) * y.span / E : M.verdict === "below-floor" || M.verdict === "upper-bound-only" ? (y.slope - d) * y.span / E : 0
    });
  }
  return h;
}
function fl(n, t) {
  const a = n.flatMap((p) => p.interaction !== "oxide (+16)" || !(p.coefficient > 0) || !p.floor ? [] : p.coefficient < (p.detectionLimit ?? 1 / 0) ? [] : p.floor.tightness > t.tightnessLimit ? [] : p.floor.slope > t.plausibleMaximum ? [] : [{ source: p.source, receiver: p.receiver, ratio: p.floor.slope / p.coefficient }]);
  if (a.length === 0) return null;
  const i = a.map((p) => p.ratio).sort((p, d) => p - d), o = i.length / 2, l = i.length % 2 === 1 ? i[Math.floor(o)] : (i[o - 1] + i[o]) / 2, c = i[0], h = i[i.length - 1], m = c > t.ratioMargin || h < 1 / t.ratioMargin;
  return {
    pairs: a,
    ratio: l,
    lowestRatio: c,
    highestRatio: h,
    shared: a.length >= 2 && m && c > 0 && h / c <= 1.5
  };
}
function gl(n, t, a = {}, i = {}) {
  const o = { ...Yo, ...a }, l = Zo(n, t, o), c = i.only, h = c ? { ...l, sources: l.sources.filter((S) => l.receivers.some((N) => c(S, N))) } : l, m = [], p = [];
  let d = 0;
  return {
    stepCount: h.sources.length,
    step() {
      if (d >= h.sources.length) return !1;
      const S = h.sources[d++], N = ol(os(h, S));
      return N.usable ? m.push(...pl(h, S, N.source, c)) : p.push({ source: S, reason: N.reason }), d < h.sources.length;
    },
    result() {
      return {
        pairs: [...m].sort((N, f) => no[N.verdict] - no[f.verdict] || f.impact - N.impact || f.coefficient - N.coefficient),
        oxide: fl(m, o),
        eventCount: n.eventCount,
        unreadSources: p,
        settings: o
      };
    }
  };
}
function Jo(n) {
  return n.floor ? n.verdict === "above-data" ? n.floor.upperBound : n.verdict === "below-floor" ? Math.max(0, n.floor.slope) : null : null;
}
function xl(n, t, a, i) {
  const o = Zo(n, t, Yo), l = os(o, a), c = n.values(i);
  if (!l || !c) return null;
  const h = Qo(o, i), m = o.coefficient(a, i), p = new Float64Array(n.eventCount);
  for (let d = 0; d < p.length; d++)
    p[d] = c[d] - h[d] + m * l[d];
  return { source: l, receiver: p };
}
const Vt = 300, Hn = 230, Te = { left: 38, right: 8, top: 8, bottom: 30 }, ea = 5, vl = 3500, bl = 1500, to = [0, 10, 100, 1e3, 1e4, 1e5], In = (n) => Math.asinh(n / ea);
function so(n) {
  return n >= 1e3 ? `${n / 1e3}k` : String(n);
}
function yl({ pair: n, events: t, sourceLabel: a, receiverLabel: i }) {
  const { t: o } = Oe(), l = n.floor, c = A.useMemo(() => {
    var R;
    if (!l) return null;
    const m = t.source.length, p = ((R = l.points[1]) == null ? void 0 : R.source) ?? 0, d = [], S = [];
    for (let x = 0; x < m; x++) (t.source[x] > p ? d : S).push(x);
    const N = (x, U) => x.length <= U ? x : Array.from({ length: U }, (W, G) => x[Math.floor(G * x.length / U)]), f = [...N(S, bl), ...N(d, vl)], k = l.points[l.points.length - 1], y = In(Math.max(20, k.source * 4));
    let M = Math.max(20, k.floor * 4, n.coefficient * k.source * 2);
    const E = f.map((x) => t.receiver[x]).sort((x, U) => x - U);
    M = Math.max(M, E[Math.floor(E.length * 0.98)] ?? 0);
    const F = In(Math.min(0, E[Math.floor(E.length * 5e-3)] ?? 0)), P = In(M), g = Vt - Te.left - Te.right, v = Hn - Te.top - Te.bottom, O = (x) => Te.left + Math.max(0, Math.min(1, In(x) / y)) * g, D = (x) => Te.top + (1 - Math.max(0, Math.min(1, (In(x) - F) / (P - F)))) * v, $ = f.map((x) => `M${O(t.source[x]).toFixed(1)} ${D(t.receiver[x]).toFixed(1)}h0`).join(""), B = l.points[0], q = (x) => {
      let W = "";
      for (let G = 0; G <= 48; G++) {
        const r = ea * Math.sinh(y * G / 48), le = B.floor + x * (r - B.source);
        W += `${G === 0 ? "M" : "L"}${O(r).toFixed(1)} ${D(le).toFixed(1)}`;
      }
      return W;
    };
    return {
      points: $,
      matrixLine: q(n.coefficient),
      boundLine: q(l.upperBound),
      floors: l.points.map((x) => ({ x: O(x.source), y: D(x.floor) })),
      xTicks: to.filter((x) => In(x) <= y).map((x) => ({ tick: x, at: O(x) })),
      yTicks: to.filter((x) => In(x) <= P).map((x) => ({ tick: x, at: D(x) }))
    };
  }, [t, l, n.coefficient]);
  if (!l || !c) return null;
  const h = (m) => `${(m * 100).toFixed(2)}%`;
  return /* @__PURE__ */ e.jsxs("figure", { className: "gl-comp-floor-plot", children: [
    /* @__PURE__ */ e.jsxs(
      "svg",
      {
        viewBox: `0 0 ${Vt} ${Hn}`,
        role: "img",
        "aria-label": o("Receiver floor against source signal for {source} to {receiver}: matrix {matrix}, events allow at most {bound}", {
          source: a,
          receiver: i,
          matrix: h(n.coefficient),
          bound: h(l.upperBound)
        }),
        children: [
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-floor-frame",
              x: Te.left,
              y: Te.top,
              width: Vt - Te.left - Te.right,
              height: Hn - Te.top - Te.bottom
            }
          ),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-floor-events", d: c.points }),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-floor-bound", d: c.boundLine }),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-floor-matrix", d: c.matrixLine }),
          c.floors.map((m, p) => /* @__PURE__ */ e.jsx("circle", { className: "gl-comp-floor-point", cx: m.x, cy: m.y, r: 3 }, p)),
          c.xTicks.map(({ tick: m, at: p }) => /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-tick", x: p, y: Hn - Te.bottom + 11, textAnchor: "middle", children: so(m) }, `x${m}`)),
          c.yTicks.map(({ tick: m, at: p }) => /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-tick", x: Te.left - 4, y: p + 3, textAnchor: "end", children: so(m) }, `y${m}`)),
          /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-axis", x: Te.left + (Vt - Te.left - Te.right) / 2, y: Hn - 4, textAnchor: "middle", children: o("{channel} (counts)", { channel: a }) }),
          /* @__PURE__ */ e.jsx("text", { className: "gl-comp-floor-axis", transform: `translate(9 ${Te.top + (Hn - Te.top - Te.bottom) / 2}) rotate(-90)`, textAnchor: "middle", children: o("{channel} (counts)", { channel: i }) })
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs("figcaption", { children: [
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("i", { className: "is-point", "aria-hidden": "true" }),
        o("Receiver floor per group of events")
      ] }),
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("i", { className: "is-matrix", "aria-hidden": "true" }),
        o("Matrix {value}", { value: h(n.coefficient) })
      ] }),
      /* @__PURE__ */ e.jsxs("span", { children: [
        /* @__PURE__ */ e.jsx("i", { className: "is-bound", "aria-hidden": "true" }),
        o("Most the events allow {value}", { value: h(l.upperBound) })
      ] })
    ] })
  ] });
}
function Be(n) {
  const t = n * 100;
  return `${t.toFixed(Math.abs(t) >= 10 ? 1 : 2)}%`;
}
function jl(n) {
  const t = n.floor;
  if (!t || n.floorLower === null || n.detectionLimit === null) return { text: "not read", values: {} };
  const a = Be(t.upperBound), i = Be(n.floorLower);
  switch (n.verdict) {
    case "above-data":
    case "upper-bound-only":
      return { text: "at most {bound}", values: { bound: a } };
    case "below-floor":
      return { text: "{lower} to {bound}", values: { lower: i, bound: a } };
    case "too-dim":
      return { text: "readable from {limit}", values: { limit: Be(n.detectionLimit) } };
    case "consistent":
      return n.coefficient > 0 ? { text: "{lower} to {bound}", values: { lower: i, bound: a } } : { text: "below {bound}", values: { bound: Be(Math.max(t.upperBound, n.detectionLimit)) } };
  }
}
function na(n) {
  const t = n.floor, a = {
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
        values: a
      };
    case "below-floor":
      return n.coefficient > 0 ? {
        tone: "below",
        label: "Matrix below the floor",
        detail: "The receiver's floor rises with the source by {floor} ({lower} to {bound}); the matrix value is {matrix}.",
        values: a
      } : {
        tone: "below",
        label: "Possible missing coefficient",
        detail: "The receiver's floor rises with the source by {floor} ({lower} to {bound}) on a pair with a physical route ({route}); the matrix holds no value.",
        values: a
      };
    case "upper-bound-only":
      return {
        tone: "bound",
        label: "Upper bound only",
        detail: n.upperBoundReason === "loose-bound" ? "These events only cap the coefficient at {bound}, above any spillover expected between two masses, so they neither support nor contradict the matrix value ({matrix})." : n.upperBoundReason === "no-physical-route" ? "The receiver follows the source, but these masses have no physical route for spillover: read as a marker on the same cells. The events cap the coefficient at {bound}." : n.upperBoundReason === "above-plausible" ? "The receiver rises with the source by {floor}, steeper than spillover: a marker on the same cells. The events cap the coefficient at {bound}; a population without the receiver's marker could read it." : "The receiver's marker is on the source's bright cells, so the events only cap the coefficient at {bound}. A population without the receiver's marker could read it.",
        values: a
      };
    case "consistent":
      return {
        tone: "consistent",
        label: "Consistent",
        detail: n.coefficient <= 0 ? "No spillover is seen in these events; one of {limit} or more would show." : t && n.floorLower !== null && n.coefficient >= n.floorLower && n.coefficient <= t.upperBound ? "The matrix value ({matrix}) lies within what these events support ({lower} to {bound})." : "The matrix value ({matrix}) is outside what these events support ({lower} to {bound}), but by less than the screen's margin.",
        values: a
      };
    case "too-dim":
      return {
        tone: "dim",
        label: "Source too dim",
        detail: n.coefficient > 0 ? "The source is not bright enough in these events to read the matrix value ({matrix}); a coefficient of {limit} or more would show." : "The source is not bright enough in these events to read this pair; only a coefficient of {limit} or more would show.",
        values: a
      };
  }
}
const io = {
  attention: ["above-data", "below-floor"],
  bound: ["upper-bound-only"],
  consistent: ["consistent"],
  dim: ["too-dim"],
  all: ["above-data", "below-floor", "upper-bound-only", "consistent", "too-dim"]
}, oo = {
  attention: "Needs a look",
  bound: "Upper bound only",
  consistent: "Consistent",
  dim: "Too dim",
  all: "All pairs"
};
function wl({
  state: n,
  channelLabel: t,
  populationName: a,
  selected: i,
  onSelect: o,
  isStaged: l,
  canStage: c,
  pairInMatrix: h,
  onStage: m,
  onRunAgain: p
}) {
  var g;
  const { t: d } = Oe(), [S, N] = A.useState("attention"), f = n.result, k = A.useMemo(() => {
    const v = { attention: 0, bound: 0, consistent: 0, dim: 0, all: 0 };
    for (const O of (f == null ? void 0 : f.pairs) ?? []) {
      v.all++;
      for (const D of ["attention", "bound", "consistent", "dim"])
        io[D].includes(O.verdict) && v[D]++;
    }
    return v;
  }, [f]), y = A.useMemo(
    () => ((f == null ? void 0 : f.pairs) ?? []).filter((v) => io[S].includes(v.verdict)),
    [S, f]
  ), M = (g = f == null ? void 0 : f.oxide) != null && g.shared ? f.oxide : null, E = A.useMemo(() => !M || !f ? [] : f.pairs.filter((v) => v.interaction === "oxide (+16)" && v.coefficient > 0 && h(v.source, v.receiver)).map((v) => ({ source: v.source, receiver: v.receiver, value: v.coefficient * M.ratio })), [M, f, h]), F = n.status === "running", P = (v) => {
    const O = na(v), D = jl(v), $ = Jo(v), B = (i == null ? void 0 : i.source) === v.source && i.receiver === v.receiver, q = l(v.source, v.receiver), R = `${t(v.source)} → ${t(v.receiver)}`;
    return /* @__PURE__ */ e.jsxs(
      "tr",
      {
        className: `${B ? "is-selected" : ""}${q ? " is-staged" : ""}`,
        "aria-selected": B,
        onClick: () => o(v.source, v.receiver),
        children: [
          /* @__PURE__ */ e.jsx("th", { scope: "row", children: /* @__PURE__ */ e.jsxs("button", { type: "button", className: "gl-comp-screen-pair", onClick: () => o(v.source, v.receiver), children: [
            /* @__PURE__ */ e.jsx("strong", { children: R }),
            /* @__PURE__ */ e.jsxs("small", { children: [
              v.source,
              " → ",
              v.receiver,
              ` · ${v.interaction === "other" ? d("no physical route") : v.interaction}`,
              v.receiverUnlabelled ? ` · ${d("receiver has no antibody")}` : ""
            ] })
          ] }) }),
          /* @__PURE__ */ e.jsxs("td", { className: "is-number", children: [
            Be(v.coefficient),
            q && /* @__PURE__ */ e.jsx("em", { children: d("staged") })
          ] }),
          /* @__PURE__ */ e.jsx("td", { className: "is-number", children: d(D.text, D.values) }),
          /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx("span", { className: `gl-comp-screen-reading is-${O.tone}`, title: d(O.detail, O.values), children: d(O.label) }) }),
          /* @__PURE__ */ e.jsxs("td", { children: [
            $ !== null && !h(v.source, v.receiver) && /* @__PURE__ */ e.jsx("small", { className: "gl-comp-screen-unstageable", children: d("The matrix has no {source} row to stage {value} in.", { source: v.source, value: Be($) }) }),
            $ !== null && h(v.source, v.receiver) && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                disabled: !c,
                "aria-label": d("Stage {value} for {pair}", { value: Be($), pair: R }),
                onClick: (x) => {
                  x.stopPropagation(), o(v.source, v.receiver), m([{ source: v.source, receiver: v.receiver, value: $ }]);
                },
                children: d("Stage {value}", { value: Be($) })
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
        /* @__PURE__ */ e.jsx("h3", { id: "comp-screen-heading", children: d("Matrix against the events") }),
        /* @__PURE__ */ e.jsx("p", { children: d("Each pair's matrix value beside the coefficient this file's stored counts support. Spillover puts a floor under the receiver that rises with the source; a marker on the same cells only adds counts above it. A reading is a prompt to look at the pair, and nothing here changes the matrix until you apply it.") })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-actions", children: /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: F, onClick: p, children: d("Read again") }) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-screen-scope", role: "status", "aria-live": "polite", children: [
      F ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, n.total), value: n.completed }),
        /* @__PURE__ */ e.jsx("span", { children: d("Reading {completed} of {total} source channels…", { completed: n.completed, total: n.total }) })
      ] }) : f ? /* @__PURE__ */ e.jsx("span", { children: d("{pairs} pairs read from {events} events of {population}.", {
        pairs: f.pairs.length.toLocaleString(),
        events: f.eventCount.toLocaleString(),
        population: a ?? d("All Events")
      }) }) : /* @__PURE__ */ e.jsx("span", { children: d("Not read yet.") }),
      a === null && /* @__PURE__ */ e.jsx("small", { children: d("Every event is in scope. Beads, debris and doublets carry signal in many channels at once and can be read as spillover: choose a population of single cells under Review scope.") }),
      f && f.unreadSources.length > 0 && /* @__PURE__ */ e.jsx("small", { children: d("{count} source channels could not be read (too few events, or no range): {channels}", {
        count: f.unreadSources.length,
        channels: f.unreadSources.map(({ source: v }) => t(v)).join(", ")
      }) })
    ] }),
    M && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-screen-oxide", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("strong", { children: d("Oxide (+16) pairs share a factor of {ratio}", { ratio: M.ratio.toFixed(2) }) }),
        /* @__PURE__ */ e.jsx("span", { children: d("Across {count} oxide pairs these events support {low} to {high} times the matrix value. Oxide formation follows the run's plasma conditions, so a matrix from another run can be off by one factor in every oxide pair.", {
          count: M.pairs.length,
          low: M.lowestRatio.toFixed(2),
          high: M.highestRatio.toFixed(2)
        }) })
      ] }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-mini-btn",
          disabled: !c || E.length === 0,
          onClick: () => m(E),
          children: d("Stage {count} oxide values × {ratio}", { count: E.length, ratio: M.ratio.toFixed(2) })
        }
      )
    ] }),
    f && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-screen-filters", role: "tablist", "aria-label": d("Pairs by reading"), children: Object.keys(oo).map((v) => /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          role: "tab",
          "aria-selected": S === v,
          className: `gl-chip${S === v ? " active" : ""}`,
          onClick: () => N(v),
          children: [
            d(oo[v]),
            " (",
            k[v],
            ")"
          ]
        },
        v
      )) }),
      y.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-empty", children: d(S === "attention" ? "No pair's matrix value disagrees with these events." : "No pair has this reading.") }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-screen-table-wrap", children: /* @__PURE__ */ e.jsxs("table", { className: "gl-comp-screen-table", children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { scope: "col", children: d("Source → receiver") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", className: "is-number", children: d("Matrix") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", className: "is-number", children: d("Events support") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", children: d("Reading") }),
          /* @__PURE__ */ e.jsx("th", { scope: "col", children: /* @__PURE__ */ e.jsx("span", { className: "gl-sr-only", children: d("Stage") }) })
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: y.map(P) })
      ] }) })
    ] })
  ] });
}
function Nl(n, t) {
  const a = new Map(n.channels.map((o, l) => [o.pnn, l])), i = /* @__PURE__ */ new Map();
  return {
    eventCount: t.length,
    channels: n.channels.map((o) => ({ pnn: o.pnn, marker: o.marker })),
    values(o) {
      const l = i.get(o);
      if (l) return l;
      const c = a.get(o);
      if (c === void 0) return null;
      const h = n.originalColumnData(c), m = new Float64Array(t.length);
      for (let p = 0; p < m.length; p++) m[p] = h[t[p]];
      return i.set(o, m), m;
    }
  };
}
const Cl = 12, ao = { status: "idle", completed: 0, total: 0, result: null, data: null };
function Sl(n) {
  const { enabled: t, sample: a, eventIndices: i, matrix: o, revision: l } = n, [c, h] = A.useState(ao), m = A.useRef(null);
  return A.useEffect(() => {
    if (!o) {
      m.current = null, h(ao);
      return;
    }
    if (!t) return;
    const p = [a, i, o, l];
    if (m.current && p.every((M, E) => M === m.current[E])) return;
    let d = !1, S = null;
    const N = Nl(a, i), f = gl(N, o);
    let k = 0;
    h((M) => ({ ...M, status: "running", completed: 0, total: f.stepCount }));
    const y = () => {
      if (d) return;
      const M = performance.now();
      let E = !0;
      for (; E && performance.now() - M < Cl; )
        E = f.step(), k++;
      if (E) {
        h((F) => ({ ...F, status: "running", completed: k, total: f.stepCount })), S = setTimeout(y, 0);
        return;
      }
      m.current = p, h({ status: "done", completed: f.stepCount, total: f.stepCount, result: f.result(), data: N });
    };
    return S = setTimeout(y, 0), () => {
      d = !0, S !== null && clearTimeout(S);
    };
  }, [t, i, o, l, a]), c;
}
function Ml(n, t) {
  const a = n.index(t);
  if (a !== void 0) return a;
  const i = n.channels.findIndex((o) => o.pnn === t);
  return i < 0 ? void 0 : i;
}
function Gs(n, t) {
  if (n.length === 0) return 0;
  const a = Math.max(0, Math.min(1, t)) * (n.length - 1), i = Math.floor(a), o = Math.ceil(a);
  return i === o ? n[i] : n[i] + (n[o] - n[i]) * (a - i);
}
function kl(n) {
  const t = n.filter(Number.isFinite).sort((l, c) => l - c);
  if (t.length === 0) return [-1, 1];
  let a = Gs(t, 2e-3), i = Gs(t, 0.998);
  if (!(i > a)) {
    const l = Number.isFinite(a) ? a : 0, c = Math.max(1, Math.abs(l) * 0.05);
    return [l - c, l + c];
  }
  const o = (i - a) * 0.035;
  return a -= o, i += o, [a, i];
}
function El(n) {
  if (n.length === 0) return "0:empty";
  let t = 2166136261;
  for (const a of n)
    t ^= a, t = Math.imul(t, 16777619) >>> 0;
  return `${n.length}:${n[0]}:${n[n.length - 1]}:${t.toString(16)}`;
}
function Tl(n, t, a = {}) {
  var h;
  if (n.compensatedLayerStatus().state !== "ready")
    return { ready: !1, reason: "Apply compensation before comparing Uncompensated and Compensated data." };
  const o = ((h = a.fixedEventIndices) == null ? void 0 : h.slice()) ?? Sn(
    n.fcs.nEvents,
    a.maxEvents ?? 2500,
    a.eventMask
  );
  for (const m of o)
    if (m >= n.fcs.nEvents || a.eventMask && !a.eventMask[m])
      return { ready: !1, reason: "The frozen global-inspector event selection is no longer valid." };
  const l = /* @__PURE__ */ new Map();
  for (const m of Array.from(new Set(t))) {
    const p = Ml(n, m);
    if (p === void 0) continue;
    const d = n.channels[p], S = n.originalColumnData(p), N = n.compensatedColumnData(p), f = new Float64Array(o.length), k = new Float64Array(o.length), y = new Float64Array(o.length), M = new Float64Array(o.length), E = [];
    for (let g = 0; g < o.length; g++) {
      const v = o[g], O = S[v], D = N[v], $ = n.rawToDisplay(d.key, O), B = n.rawToDisplay(d.key, D);
      f[g] = O, k[g] = D, y[g] = $, M[g] = B, Number.isFinite($) && E.push($), Number.isFinite(B) && E.push(B);
    }
    const F = kl(E), P = Object.freeze({
      key: d.key,
      pnn: d.pnn,
      range: F,
      ticks: n.channelTicks(p, [F[0], F[1]]),
      originalRaw: f,
      compensatedRaw: k,
      originalDisplay: y,
      compensatedDisplay: M
    });
    l.set(m, P), l.set(d.key, P), l.set(d.pnn, P);
  }
  const c = a.eventMask ? a.eligibleEventCount ?? a.eventMask.reduce((m, p) => m + (p ? 1 : 0), 0) : n.fcs.nEvents;
  return {
    ready: !0,
    dataset: Object.freeze({
      eventIndices: o,
      eventSignature: El(o),
      eligibleEventCount: c,
      channels: l
    })
  };
}
function ro(n, t, a, i, o, l, c) {
  const h = [], m = [];
  let p = 0, d = 0, S = 0;
  for (const N of o) {
    h.push(Math.max(l[0], Math.min(l[1], n[N]))), m.push(Math.max(c[0], Math.min(c[1], t[N])));
    const f = Math.abs(a[N]) <= 1e-12, k = Math.abs(i[N]) <= 1e-12;
    f && p++, k && d++, f && k && S++;
  }
  return {
    x: h,
    y: m,
    zeroPile: Object.freeze({ source: p, receiver: d, corner: S })
  };
}
function ta(n, t, a) {
  const i = n.channels.get(t), o = n.channels.get(a);
  if (!i || !o)
    return { ready: !1, reason: "One or both channels are absent from the frozen global-inspector dataset." };
  const l = [];
  for (let c = 0; c < n.eventIndices.length; c++)
    [
      i.originalDisplay[c],
      o.originalDisplay[c],
      i.compensatedDisplay[c],
      o.compensatedDisplay[c]
    ].every(Number.isFinite) && l.push(c);
  return {
    ready: !0,
    preview: Object.freeze({
      eventCount: l.length,
      totalEvents: n.eligibleEventCount,
      eventSignature: n.eventSignature,
      xRange: i.range,
      yRange: o.range,
      xTicks: i.ticks,
      yTicks: o.ticks,
      original: ro(
        i.originalDisplay,
        o.originalDisplay,
        i.originalRaw,
        o.originalRaw,
        l,
        i.range,
        o.range
      ),
      compensated: ro(
        i.compensatedDisplay,
        o.compensatedDisplay,
        i.compensatedRaw,
        o.compensatedRaw,
        l,
        i.range,
        o.range
      )
    })
  };
}
function lo(n, t, a, i, o) {
  const l = Math.max(1, Math.min(24, Math.round(o) || 3)), c = 256, h = l, m = c + 2 * h, p = new Float64Array(m * m), d = Math.max(1e-12, t[1] - t[0]), S = Math.max(1e-12, a[1] - a[0]);
  for (let E = 0; E < n.x.length; E++) {
    const F = Math.max(0, Math.min(
      m - 1,
      Math.floor((n.x[E] - t[0]) / d * c) + h
    )), P = Math.max(0, Math.min(
      m - 1,
      Math.floor((n.y[E] - a[0]) / S * c) + h
    ));
    p[P * m + F]++;
  }
  const N = new Float64Array(m * m), f = (l * 2 + 1) ** 2, k = m + 1, y = new Float64Array(k * k);
  for (let E = 0; E < m; E++) {
    let F = 0;
    for (let P = 0; P < m; P++)
      F += p[E * m + P], y[(E + 1) * k + P + 1] = y[E * k + P + 1] + F;
  }
  for (let E = l; E < m - l; E++) {
    const F = E - l, P = E + l + 1;
    for (let g = l; g < m - l; g++) {
      const v = g - l, O = g + l + 1, D = y[P * k + O] - y[F * k + O] - y[P * k + v] + y[F * k + v];
      N[E * m + g] = D / f;
    }
  }
  const M = [];
  for (let E = h; E < h + c; E++)
    for (let F = h; F < h + c; F++) {
      const P = N[E * m + F];
      P > 0 && M.push(P);
    }
  return M.sort((E, F) => E - F), M.length === 0 ? 1 : Math.max(1e-12, Gs(M, i));
}
function ei(n, t) {
  const a = Math.max(1, Math.min(10, Number.isFinite(n) ? n : 6)), i = Math.max(1, (Number.isFinite(t) ? t : 220) - 50);
  return Math.max(1, Math.min(24, a * 170 / i));
}
function ni(n, t = 0.95, a = 3, i = Qs) {
  const o = Math.max(
    lo(n.original, n.xRange, n.yRange, t, a),
    lo(n.compensated, n.xRange, n.yRange, t, a)
  );
  return mr(o, i);
}
function es(n, t) {
  const a = t.size / 220, i = Math.sqrt(a), o = Math.max(9, Math.min(12, 11 * i)), l = Math.max(10, Math.min(13, 12 * i));
  pr().renderMiniPlot(n, {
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
    point_size: Math.max(0.55, Math.min(1.2, 1.15 * a)) * (t.pointSize ?? 1),
    point_alpha: t.pointAlpha,
    density_clip_quantile: 0.95,
    density_color_power: t.densityColorPower,
    density_color_ceiling: t.densityColorCeiling,
    density_smoothing: t.densitySmoothingRadius,
    axis_tick_size: 6,
    axis_outer_tick_size: 0,
    plot_margins: { top: 22, right: 8 },
    font_sizes: {
      tick: o,
      axis_label: l,
      title: Math.max(10, Math.min(13, 12 * i)),
      gate_label: o
    }
  });
}
const Rn = "http://www.w3.org/2000/svg", vt = 6, Ln = 1123, yt = 794;
function sa(n) {
  return Math.ceil(Math.max(0, Math.floor(n)) / vt);
}
function co(n) {
  return n.trim().replace(/[^a-z0-9._-]+/gi, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "sample";
}
function ia(n, t) {
  return `gatelab-compensation-${co(n.replace(/\.[^.]+$/, ""))}-${co(t)}`;
}
function Hs(n, t, a, i) {
  const o = ia(n, t);
  return a === "pdf" || i <= 1 ? `${o}.${a}` : `${o}-${a}-pages.zip`;
}
function Xn(n, t, a, i, o = {}) {
  const l = document.createElementNS(Rn, "text");
  return l.setAttribute("x", String(a)), l.setAttribute("y", String(i)), l.setAttribute("font-family", "Arial, Helvetica, sans-serif"), l.setAttribute("font-size", String(o.size ?? 10)), l.setAttribute("font-weight", String(o.weight ?? 400)), l.setAttribute("fill", o.fill ?? "#253247"), o.anchor && l.setAttribute("text-anchor", o.anchor), l.textContent = t, n.appendChild(l), l;
}
function uo(n, t) {
  return n.length <= t ? n : `${n.slice(0, Math.max(1, t - 1))}…`;
}
function ho(n, t, a, i, o, l, c, h, m, p, d, S) {
  const N = document.createElement("div");
  es(N, {
    title: i === "original" ? "Original" : "Compensated",
    panel: a[i],
    preview: a,
    sourceLabel: t.sourceLabel,
    receiverLabel: t.receiverLabel,
    size: c,
    densityColorCeiling: m,
    densitySmoothingRadius: h,
    densityColorPower: p,
    pointAlpha: d,
    pointSize: S,
    canvasScale: 300 / 96
  });
  const f = N.querySelector("canvas"), k = N.querySelector("svg");
  if (!f || !k) throw new Error("GateLab could not render a compensation export panel.");
  const y = document.createElementNS(Rn, "g");
  y.setAttribute("transform", `translate(${o},${l})`);
  const M = document.createElementNS(Rn, "image");
  M.setAttribute("x", "0"), M.setAttribute("y", "0"), M.setAttribute("width", String(c)), M.setAttribute("height", String(c)), M.setAttribute("href", f.toDataURL("image/png")), y.appendChild(M), y.appendChild(k.cloneNode(!0)), n.appendChild(y);
}
function mo(n, t, a, i) {
  const o = document.createElementNS(Rn, "svg");
  o.setAttribute("xmlns", Rn), o.setAttribute("width", String(Ln)), o.setAttribute("height", String(yt)), o.setAttribute("viewBox", `0 0 ${Ln} ${yt}`);
  const l = document.createElementNS(Rn, "rect");
  l.setAttribute("width", "100%"), l.setAttribute("height", "100%"), l.setAttribute("fill", "#ffffff"), o.appendChild(l), Xn(o, "GateLab compensation comparison", 28, 23, { size: 15, weight: 700 }), Xn(
    o,
    uo(`${t.sampleName} · ${t.populationName} · ${t.profileName} · ${t.filterLabel}`, 150),
    28,
    41,
    { size: 9, fill: "#5f6d80" }
  ), Xn(o, `Page ${a + 1} of ${i}`, Ln - 28, 23, {
    size: 9,
    fill: "#5f6d80",
    anchor: "end"
  });
  const c = 28, h = 18, m = 53, p = 771, d = (Ln - c * 2 - h) / 2, S = (p - m) / 3, N = 204, f = 12, k = N * 2 + f;
  return n.forEach((y, M) => {
    const E = y.buildPreview(), F = ei(t.densitySmoothing, N), P = ni(
      E,
      0.95,
      F,
      t.densityColorPower
    ), g = M % 2, v = Math.floor(M / 2), O = c + g * (d + h), D = m + v * S, $ = O + (d - k) / 2, B = D + 25, q = y.relationship && y.relationship !== "other" ? ` · ${y.relationship}` : "";
    if (Xn(
      o,
      uo(`${y.sourceLabel} → ${y.receiverLabel}`, 58),
      O + 5,
      D + 14,
      { size: 10.5, weight: 700 }
    ), Xn(
      o,
      `matrix ${(y.coefficient * 100).toFixed(1)}%${q}`,
      O + d - 5,
      D + 14,
      { size: 8.5, fill: "#5f6d80", anchor: "end" }
    ), ho(o, y, E, "original", $, B, N, F, P, t.densityColorPower, t.pointAlpha, t.pointSize ?? 1), ho(o, y, E, "compensated", $ + N + f, B, N, F, P, t.densityColorPower, t.pointAlpha, t.pointSize ?? 1), v < 2) {
      const R = document.createElementNS(Rn, "line");
      R.setAttribute("x1", String(O)), R.setAttribute("x2", String(O + d)), R.setAttribute("y1", String(D + S - 3)), R.setAttribute("y2", String(D + S - 3)), R.setAttribute("stroke", "#e6eaf0"), R.setAttribute("stroke-width", "1"), o.appendChild(R);
    }
  }), Xn(
    o,
    "Paired panels use the same frozen events, axes, transform, density scale, and off-scale edge piling.",
    28,
    786,
    { size: 8, fill: "#718096" }
  ), o;
}
function po(n) {
  return xr(n, { widthPx: Ln, heightPx: yt }), `<?xml version="1.0" encoding="UTF-8"?>
${new XMLSerializer().serializeToString(n)}`;
}
async function fo(n, t = 300) {
  const a = URL.createObjectURL(new Blob([n], { type: "image/svg+xml" }));
  try {
    const i = await new Promise((h, m) => {
      const p = new Image();
      p.onload = () => h(p), p.onerror = () => m(new Error("GateLab could not rasterize the compensation export page.")), p.src = a;
    }), o = Math.max(1, t / 96), l = document.createElement("canvas");
    l.width = Math.round(Ln * o), l.height = Math.round(yt * o);
    const c = l.getContext("2d");
    if (!c) throw new Error("Canvas export is unavailable in this browser.");
    return c.fillStyle = "#ffffff", c.fillRect(0, 0, l.width, l.height), c.scale(o, o), c.drawImage(i, 0, 0, Ln, yt), await new Promise((h, m) => {
      l.toBlob((p) => p ? h(p) : m(new Error("GateLab could not encode the PNG export.")), "image/png");
    });
  } finally {
    URL.revokeObjectURL(a);
  }
}
function go(n, t) {
  const a = URL.createObjectURL(n), i = document.createElement("a");
  i.href = a, i.download = t, document.body.appendChild(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(a), 1e3);
}
function Al(n, t, a, i) {
  const o = Math.max(2, String(a).length);
  return `${n}-page-${String(t + 1).padStart(o, "0")}.${i}`;
}
async function Fl(n, t, a, i) {
  const o = sa(n.length);
  if (o === 0) throw new Error("No compensation pairs are available to export.");
  const l = ia(t.sampleName, t.populationName);
  if (a === "pdf") {
    const { jsPDF: p } = await import("./jspdf.es.min-CiGngnuY.js").then((f) => f.j), d = new p({ orientation: "landscape", unit: "pt", format: "a4", compress: !0 }), S = d.internal.pageSize.getWidth(), N = d.internal.pageSize.getHeight();
    for (let f = 0; f < o; f++) {
      f > 0 && d.addPage("a4", "landscape");
      const k = n.slice(
        f * vt,
        (f + 1) * vt
      ), y = po(mo(k, t, f, o)), M = await fo(y), E = await new Promise((F, P) => {
        const g = new FileReader();
        g.onload = () => F(String(g.result)), g.onerror = () => P(g.error ?? new Error("GateLab could not read an export page.")), g.readAsDataURL(M);
      });
      d.addImage(E, "PNG", 0, 0, S, N, void 0, "FAST"), i == null || i({ completedPages: f + 1, totalPages: o }), await new Promise((F) => setTimeout(F, 0));
    }
    d.save(Hs(t.sampleName, t.populationName, a, o));
    return;
  }
  const c = {};
  let h = null;
  for (let p = 0; p < o; p++) {
    const d = n.slice(
      p * vt,
      (p + 1) * vt
    ), S = po(mo(d, t, p, o)), N = Al(l, p, o, a);
    if (a === "svg") {
      const f = fr(S);
      c[N] = f, o === 1 && (h = new Blob([f], { type: "image/svg+xml" }));
    } else {
      const f = await fo(S), k = new Uint8Array(await f.arrayBuffer());
      c[N] = k, o === 1 && (h = f);
    }
    i == null || i({ completedPages: p + 1, totalPages: o }), await new Promise((f) => setTimeout(f, 0));
  }
  const m = Hs(
    t.sampleName,
    t.populationName,
    a,
    o
  );
  go(o === 1 && h ? h : new Blob([gr(c, { level: 6 })], { type: "application/zip" }), m);
}
const Il = [
  { format: "pdf", title: "PDF", detail: "One multipage A4 landscape document." },
  { format: "png", title: "PNG", detail: "300 DPI numbered pages; multiple pages download as a ZIP." },
  { format: "svg", title: "SVG", detail: "Vector text and axes with embedded high-resolution density layers; multiple pages download as a ZIP." }
];
function $l({
  sampleName: n,
  populationName: t,
  filterLabel: a,
  pairCount: i,
  onExport: o,
  onClose: l
}) {
  const { t: c } = Oe(), [h, m] = A.useState("pdf"), [p, d] = A.useState(null), [S, N] = A.useState(null), f = sa(i), k = p !== null && p.completedPages < p.totalPages, y = Hs(n, t, h, f), M = async () => {
    N(null), d({ completedPages: 0, totalPages: f });
    try {
      await o(h, d), l();
    } catch (E) {
      d(null), N(E instanceof Error ? E.message : String(E));
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-backdrop", children: [
    /* @__PURE__ */ e.jsx(zo, { onClose: k ? null : l }),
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
            Il.map((E) => /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "compensation-comparison-export-format",
                  value: E.format,
                  checked: h === E.format,
                  disabled: k,
                  onChange: () => m(E.format)
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { children: [
                /* @__PURE__ */ e.jsx("strong", { children: E.title }),
                /* @__PURE__ */ e.jsx("small", { children: c(E.detail) })
              ] })
            ] }, E.format))
          ] }),
          /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-export-summary gl-comp-comparison-export-summary", children: [
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("File") }),
              /* @__PURE__ */ e.jsx("dd", { title: y, children: y })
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
              /* @__PURE__ */ e.jsx("dd", { title: a, children: a })
            ] })
          ] }),
          p && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-comparison-export-progress", role: "status", "aria-live": "polite", children: [
            /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, p.totalPages), value: p.completedPages }),
            /* @__PURE__ */ e.jsx("span", { children: c("Rendering page {current} of {total}", { current: Math.min(p.completedPages + 1, p.totalPages), total: p.totalPages }) })
          ] }),
          S && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "alert", children: c(S) }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: k, onClick: l, children: c("Cancel") }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", disabled: k || f === 0, onClick: () => void M(), children: k ? c("Rendering…") : c("Download {format}", { format: h.toUpperCase() }) })
          ] })
        ]
      }
    )
  ] });
}
function xo(n) {
  return `"${n.replaceAll('"', '""')}"`;
}
function vo(n, t) {
  if (!Array.isArray(n) || n.length === 0)
    throw new Error(`The ${t} channel axis is empty.`);
  const a = n.map((i, o) => {
    if (typeof i != "string" || i.trim().length === 0)
      throw new Error(`The ${t} channel at position ${o + 1} is blank or invalid.`);
    return i.trim().normalize("NFC");
  });
  if (new Set(a).size !== a.length)
    throw new Error(`The ${t} channel axis contains duplicate identities.`);
  return a;
}
function Rl(n) {
  const t = vo(n.sourceChannels, "source"), a = vo(n.receiverChannels, "receiver");
  if (!Array.isArray(n.matrix) || n.matrix.length !== t.length)
    throw new Error("The spill matrix row count does not match its source channel axis.");
  const i = [
    ["channel", ...a].map(xo).join(",")
  ];
  return n.matrix.forEach((o, l) => {
    if (!Array.isArray(o) || o.length !== a.length)
      throw new Error(
        `Spill matrix row ${l + 1} does not match the receiver channel axis.`
      );
    const c = o.map((h, m) => {
      if (typeof h != "number" || !Number.isFinite(h))
        throw new Error(
          `Spill coefficient ${t[l]} → ${a[m]} is not finite.`
        );
      return Object.is(h, -0) ? "0" : String(h);
    });
    i.push([xo(t[l]), ...c].join(","));
  }), `${i.join(`
`)}
`;
}
function Ll(n, t = "installed") {
  return `${n.replace(/\.(?:csv|tsv|txt)$/i, "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9._-]+/g, "_").replace(/_+/g, "_").replace(/^[._-]+|[._-]+$/g, "").slice(0, 90) || "gatelab"}${t === "working" ? "_working" : ""}_spill_matrix.csv`;
}
function Pl(n) {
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
function oa({
  profileLabel: n,
  installedLabel: t,
  installedMatrix: a,
  workingMatrix: i = null,
  pendingEditCount: o = 0,
  onClose: l
}) {
  const { t: c } = Oe(), [h, m] = A.useState("installed"), [p, d] = A.useState(null), S = h === "working" && i ? i : a, N = Ll(n, h), f = A.useMemo(
    () => Pl(N),
    [N]
  ), k = () => {
    d(null);
    try {
      const M = Rl(S), E = URL.createObjectURL(new Blob([M], { type: "text/csv;charset=utf-8" })), F = document.createElement("a");
      F.href = E, F.download = N, document.body.appendChild(F), F.click(), F.remove(), setTimeout(() => URL.revokeObjectURL(E), 1e3);
    } catch (M) {
      d(M instanceof Error ? M.message : String(M));
    }
  }, y = async () => {
    var M;
    if (!((M = navigator.clipboard) != null && M.writeText)) {
      d("Clipboard access is unavailable; select the R code below and copy it manually.");
      return;
    }
    try {
      await navigator.clipboard.writeText(f), d("R import code copied.");
    } catch {
      d("Clipboard access was denied; select the R code below and copy it manually.");
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-backdrop", children: [
    /* @__PURE__ */ e.jsx(zo, { onClose: l }),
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
          i && o > 0 && /* @__PURE__ */ e.jsxs("fieldset", { className: "gl-comp-export-versions", children: [
            /* @__PURE__ */ e.jsx("legend", { children: c("Matrix version") }),
            /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "radio",
                  name: "compensation-export-version",
                  value: "installed",
                  checked: h === "installed",
                  onChange: () => m("installed")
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
                  checked: h === "working",
                  onChange: () => m("working")
                }
              ),
              /* @__PURE__ */ e.jsxs("span", { children: [
                /* @__PURE__ */ e.jsx("strong", { children: c("Working draft") }),
                /* @__PURE__ */ e.jsx("small", { children: c("{count} pending edits; not yet applied", { count: o }) })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-export-summary", children: [
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("File") }),
              /* @__PURE__ */ e.jsx("dd", { children: N })
            ] }),
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { children: c("Dimensions") }),
              /* @__PURE__ */ e.jsx("dd", { children: c("{sources} sources × {receivers} receivers", { sources: S.sourceChannels.length, receivers: S.receiverChannels.length }) })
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
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => void y(), children: c("Copy R code") })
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
const gn = 64, bo = 20, Ol = 5e-3, _l = 0.5, Dl = 3, yo = 3;
function aa(n, t) {
  const a = en(n, 0.05) - en(n, 5e-3);
  return Math.max(t > 0 ? t / 2e3 : 0, Number.isFinite(a) ? a : 0, 1e-6);
}
function ft(n, t) {
  let a = 0, i = n.length;
  for (; a < i; ) {
    const o = a + i >>> 1;
    n[o] < t ? a = o + 1 : i = o;
  }
  return a;
}
function ra(n, t, a) {
  const i = Ve(n, a);
  if (i.length < 2 * bo) return null;
  const o = aa(i, t), l = i.map((G) => Math.asinh(G / o)), c = en(l, 1e-3), h = en(l, 0.999);
  if (!(h > c)) return null;
  const m = new Float64Array(gn), p = (h - c) / gn;
  for (let G = 0; G < l.length; G++)
    m[Math.min(gn - 1, Math.max(0, Math.floor((l[G] - c) / p)))]++;
  const d = m.map((G, r) => (m[Math.max(0, r - 1)] + m[r] + m[Math.min(gn - 1, r + 1)]) / 3), S = new Float64Array(gn), N = new Float64Array(gn);
  for (let G = 1; G < gn; G++) S[G] = Math.max(S[G - 1], d[G - 1]);
  for (let G = gn - 2; G >= 0; G--) N[G] = Math.max(N[G + 1], d[G + 1]);
  let f = -1 / 0, k = 0, y = 0;
  for (let G = 1; G < gn - 1; G++) {
    const r = Math.min(S[G], N[G]) - d[G];
    r > f + 1e-9 ? (f = r, k = G, y = G) : Math.abs(r - f) <= 1e-9 && G === y + 1 && (y = G);
  }
  const M = k + y >> 1, E = c + (M + 0.5) * p, F = ft(l, E), P = Math.min(S[M], N[M]), g = P > 0 ? d[M] / P : 1, v = Xt(l.slice(0, F)), O = Xt(l.slice(F)), D = Math.hypot(v.rsd, O.rsd), $ = F === 0 || F === l.length ? 0 : D > 0 ? Math.SQRT2 * (O.median - v.median) / D : 1 / 0, B = Math.max(bo, Ol * l.length), q = F >= B && l.length - F >= B && g <= _l && $ >= Dl, R = (G) => Math.sinh(G) * o, x = R(E);
  let U = q ? Math.min(x, R(v.median + yo * v.rsd)) : x, W = q ? Math.max(x, R(O.median - yo * O.rsd)) : x;
  return ft(i, U) < F / 2 && (U = x), i.length - ft(i, W) < (i.length - F) / 2 && (W = x), {
    bimodal: q,
    cut: x,
    negativeUpper: U,
    positiveLower: W,
    negativeCount: ft(i, U),
    positiveCount: i.length - ft(i, W),
    separation: $,
    valleyRatio: g,
    cofactor: o,
    negativeSpread: v.rsd,
    positiveSpread: O.rsd
  };
}
function Kl(n) {
  const t = en(n, 0.99);
  return t + 2 * (t - en(n, 0.5));
}
const la = 5e4, zl = 0.01, jo = 50;
function Yn(n) {
  const t = /* @__PURE__ */ new Map();
  let a;
  for (const i of n) {
    const o = (t.get(i) ?? 0) + 1;
    t.set(i, o), (a === void 0 || o > (t.get(a) ?? 0)) && (a = i);
  }
  return a;
}
function Ul(n, t, a) {
  const i = [...n, ...t], o = [...t, ...n], l = [], c = [], h = (d) => d.filter((S) => S != null);
  for (const d of a) {
    let S = !1;
    for (const N of ["voltage", "gain"]) {
      const f = (y) => {
        var M;
        return (M = y.channels.find((E) => E.pnn === d)) == null ? void 0 : M[N];
      }, k = Yn(h(o.map(f))) ?? Yn(h(i.map(f)));
      if (k !== void 0) {
        S = !0;
        for (const y of i) {
          const M = f(y);
          M != null && M !== k && l.push({ code: "setting-differs", setting: N, fileId: y.id, channel: d, value: M, expected: k });
        }
      }
    }
    S || c.push(d);
  }
  c.length > 0 && l.push({ code: "settings-not-recorded", channels: c });
  const m = Yn(h(o.map((d) => d.cytometer))) ?? Yn(h(i.map((d) => d.cytometer))), p = Yn(h(o.map((d) => d.acquired))) ?? Yn(h(i.map((d) => d.acquired)));
  for (const d of i)
    m !== void 0 && d.cytometer && d.cytometer !== m && l.push({ code: "cytometer-differs", fileId: d.id, cytometer: d.cytometer, expected: m }), p !== void 0 && d.acquired && d.acquired !== p && l.push({ code: "date-differs", fileId: d.id, acquired: d.acquired, expected: p });
  return l;
}
function ca(n, t, a, i) {
  const o = t.map((c) => n.values(c));
  if (o.some((c) => c === null)) return null;
  const l = t.map(() => new Float64Array(i.length));
  for (let c = 0; c < i.length; c++) {
    const h = i[c];
    for (let m = 0; m < t.length; m++) {
      let p = 0;
      for (let d = 0; d < t.length; d++) p += o[d][h] * a[d][m];
      l[m][c] = p;
    }
  }
  return l;
}
function Bl(n, t, a, i, o) {
  const l = Uo(i.map((m) => [...m]));
  if (!l) return [];
  const c = ca(o, t, l, is(o.eventCount, la));
  if (!c) return [];
  const h = [];
  for (const m of a) {
    const p = t.indexOf(m.channel), d = n.find((P) => P.id === m.positive.fileId), S = n.find((P) => P.id === m.negative.fileId), N = d == null ? void 0 : d.values(m.channel), f = S == null ? void 0 : S.values(m.channel);
    if (p < 0 || !N || !f) continue;
    const k = Ve(N, Pn(m.positive, N)), y = Ve(f, Pn(m.negative, f)), M = en(k, 0.99) - et(y), E = en(c[p].slice().sort(), 0.99);
    if (!(M > 0) || !Number.isFinite(E)) continue;
    const F = E / M;
    h.push({ channel: m.channel, controlTop: M, sampleTop: E, ratio: F, exceeds: F > 1 });
  }
  return h;
}
function Vl(n, t, a, i) {
  const o = a.indexOf(t), l = Uo(i.map((m) => [...m]));
  if (o < 0 || !l) return [];
  const c = ca(n, a, l, is(n.eventCount, la));
  if (!c) return [];
  const h = [];
  return a.forEach((m, p) => {
    var g;
    if (p === o) return;
    const d = ((g = n.channels.find((v) => v.pnn === m)) == null ? void 0 : g.range) ?? 0, S = ra(c[p], d);
    if (!(S != null && S.bimodal)) return;
    const N = Pn({ fileId: n.id, upper: S.negativeUpper }, c[p]), f = Pn({ fileId: n.id, lower: S.positiveLower }, c[p]);
    if (N.length < jo || f.length < jo) return;
    const k = et(Ve(c[p], f)) - et(Ve(c[p], N));
    if (!(k > 0)) return;
    const y = Xt(Ve(c[o], f)), M = Xt(Ve(c[o], N)), E = y.median - M.median, F = 1.2533 * Math.hypot(y.rsd / Math.sqrt(f.length), M.rsd / Math.sqrt(N.length)) / k, P = E / k;
    h.push({
      source: m,
      receiver: t,
      residual: P,
      shift: E,
      uncertainty: F,
      brightCount: f.length,
      dimCount: N.length,
      flagged: Math.abs(P) >= zl && Math.abs(P) >= 3 * F
    });
  }), h.sort((m, p) => Math.abs(p.residual) - Math.abs(m.residual));
}
const Wl = 2e4, gt = 2, Zn = 10, ql = 0.5, Gl = 3, Hl = 0.05, Xl = 0.1, Yl = 3, wo = 20;
function Zl(n, t) {
  const a = is(n.eventCount, Wl), i = [0.05, 0.25, 0.5, 0.99].map(() => new Float64Array(t.length));
  t.forEach((m, p) => {
    const d = Ve(n.values(m.pnn) ?? [], a);
    [0.05, 0.25, 0.5, 0.99].forEach((S, N) => {
      i[N][p] = en(d, S);
    });
  });
  const [o, l, c, h] = i;
  return { events: a, p05: o, p25: l, p50: c, p99: h };
}
function Wt(n, t) {
  const a = n.filter(Number.isFinite).sort((i, o) => i - o);
  return a.length === 0 ? NaN : t ? a[0] : en(a, 0.5);
}
function Ql(n) {
  var q;
  const t = vr(n), a = t.map((R) => R.pnn), i = n.map((R) => Zl(R, t)), o = n.map((R) => Bo(R)), l = /* @__PURE__ */ new Map();
  for (const R of n)
    for (const x of R.channels)
      x.marker && !l.has(x.pnn) && l.set(x.pnn, x.marker);
  const c = t.map((R) => ({ ...R, marker: R.marker ?? l.get(R.pnn) ?? null })), h = n.map((R, x) => o[x] ? { channel: null, candidates: [] } : Vo(R, c)), m = n.map((R, x) => x).filter((R) => o[R]), p = n.length < 3, d = a.map((R, x) => m.length > 0 ? Wt(m.map((U) => i[U].p50[x]), !1) : Wt(i.map((U) => U.p25[x]), p)), S = a.map((R, x) => m.length > 0 ? Wt(m.map((U) => i[U].p99[x]), !1) : d[x] + Yl * Wt(i.map((U) => U.p25[x] - U.p05[x]), p)), N = a.map((R, x) => Math.max(S[x], 2 * (S[x] - d[x]), 1e-9)), f = (R, x) => i[R].p99[x] - S[x], k = (R, x) => f(R, x) / N[x], y = n.map((R, x) => {
    let U = -1;
    for (let W = 0; W < a.length; W++)
      Number.isFinite(f(x, W)) && (U < 0 || f(x, W) > f(x, U)) && (U = W);
    return U;
  }), M = (R, x) => k(R, x) > gt && f(R, x) >= ql * f(R, y[R]), E = (R, x) => {
    const U = n[R], W = U.values(a[x]);
    if (!W) return [];
    const { events: G } = i[R], r = [], le = [];
    for (const ce of G)
      (W[ce] - d[x] > gt * N[x] ? r : le).push(ce);
    const ee = [];
    for (let ce = 0; ce < a.length; ce++) {
      if (ce === x || k(R, ce) < Zn) continue;
      const _ = U.values(a[ce]);
      if (!_) continue;
      const C = (ne) => _[ne] - S[ce] >= Zn * N[ce];
      if (le.filter(C).length >= Math.max(wo, Hl * G.length)) {
        ee.push(a[ce]);
        continue;
      }
      const V = r.map((ne) => (_[ne] - d[ce]) / (W[ne] - d[x])), Q = Math.max(en(Float64Array.from(V).sort(), 0.25), 0);
      r.filter((ne, ve) => C(ne) && V[ve] > Gl * Q).length >= Math.max(wo, Xl * r.length) && ee.push(a[ce]);
    }
    return ee;
  }, F = n.map(() => null), P = /* @__PURE__ */ new Map(), g = (R, x, U, W = []) => ({ role: R, channel: x, matchedBy: U, duplicate: !1, independentChannels: [], notes: W });
  n.forEach((R, x) => {
    if (o[x]) {
      F[x] = g("unstained", -1, "name");
      return;
    }
    if (br(n[x])) {
      const r = h[x].channel === null ? -1 : a.indexOf(h[x].channel);
      F[x] = g("fmo", r, "name", h[x].candidates.length > 1 ? ["name-fits-several-channels"] : []);
      return;
    }
    if (a.length < 2 || y[x] < 0) return;
    const U = h[x].channel === null ? -1 : a.indexOf(h[x].channel), W = U >= 0 && k(x, U) >= Zn ? U : y[x];
    if (k(x, W) < Zn) return;
    const G = E(x, W);
    G.length > 0 && (F[x] = { ...g("mixed", W, null), independentChannels: G });
  });
  const v = n.map((R, x) => ({ f: x, j: h[x].channel === null ? -1 : a.indexOf(h[x].channel) })).filter(({ f: R, j: x }) => F[R] === null && x >= 0).sort((R, x) => Number(M(x.f, x.j)) - Number(M(R.f, R.j)) || f(x.f, x.j) - f(R.f, R.j));
  for (const { f: R, j: x } of v) {
    const U = M(R, x), W = U ? [] : [k(R, x) > gt ? "name-and-signal-disagree" : "named-channel-has-no-signal"];
    F[R] = g("single-stain", x, U ? "name-and-signal" : "name", W), P.has(x) ? F[R].duplicate = !0 : P.set(x, R);
  }
  const O = /* @__PURE__ */ new Map();
  n.forEach((R, x) => {
    if (F[x] !== null) return;
    const U = a.map((r, le) => le).filter((r) => M(x, r) && k(x, r) >= Zn && !P.has(r)), W = h[x].candidates.map((r) => a.indexOf(r)).filter((r) => U.includes(r)), G = (W.length > 0 ? W : U).sort((r, le) => f(x, le) - f(x, r));
    G.length > 0 && O.set(x, { channels: G, tied: W.length > 0 });
  });
  const D = /* @__PURE__ */ new Map(), $ = (R, x) => {
    var U;
    for (const W of ((U = O.get(R)) == null ? void 0 : U.channels) ?? []) {
      if (x.has(W)) continue;
      x.add(W);
      const G = D.get(W);
      if (G === void 0 || $(G, x))
        return D.set(W, R), !0;
    }
    return !1;
  };
  [...O.keys()].sort((R, x) => f(x, y[x]) - f(R, y[R])).forEach((R) => $(R, /* @__PURE__ */ new Set()));
  for (const [R, x] of D)
    F[x] = g("single-stain", R, (q = O.get(x)) != null && q.tied ? "name-and-signal" : "signal"), P.set(R, x);
  n.forEach((R, x) => {
    var G;
    if (F[x] !== null) return;
    const U = h[x].candidates.length > 1 ? ["name-fits-several-channels"] : [], W = y[x];
    if (W < 0 || k(x, W) <= gt)
      F[x] = g("unstained", -1, "signal", U);
    else if (k(x, W) >= Zn) {
      const r = P.get(W);
      r !== void 0 && ((G = F[r]) == null ? void 0 : G.matchedBy) !== "signal" && h[x].candidates.length === 0 ? F[x] = g("mixed", W, null) : (F[x] = { ...g("single-stain", W, "signal", U), duplicate: r !== void 0 }, r === void 0 && P.set(W, x));
    } else
      F[x] = g("unknown", -1, null, [...U, "weak-signal"]);
  });
  const B = n.map((R, x) => {
    const U = F[x], W = y[x];
    return {
      fileId: R.id,
      role: U.role,
      channel: U.channel >= 0 ? a[U.channel] : null,
      matchedBy: U.matchedBy,
      duplicate: U.duplicate,
      particle: Wo(R),
      brightest: W >= 0 && k(x, W) > gt ? { channel: a[W], fold: k(x, W) } : null,
      fold: U.channel >= 0 ? k(x, U.channel) : null,
      independentChannels: U.independentChannels,
      notes: U.notes
    };
  });
  return {
    channels: t,
    controls: B,
    channelsWithoutControl: a.filter((R, x) => !P.has(x))
  };
}
const Jl = 0.25, No = 1.5, ec = 2e4;
function Co(n) {
  var o, l;
  const t = (o = n.scatter) == null ? void 0 : o.forward, a = (l = n.scatter) == null ? void 0 : l.side;
  if (!t || !a) return null;
  const i = is(n.eventCount, ec);
  return [et(Ve(t, i)), et(Ve(a, i))];
}
function Xs(n, t) {
  const a = Co(n), i = Co(t);
  return !a || !i ? !1 : a.some((o, l) => {
    const c = i[l];
    return !(o > 0) || !(c > 0) ? !1 : o / c > No || c / o > No;
  });
}
function nc(n, t) {
  if (t.length === 0) return null;
  const a = [...t].sort((i, o) => o.eventCount - i.eventCount);
  return a.find((i) => !Xs(n, i)) ?? a[0];
}
function tc(n, t, a, i, o = {}) {
  var $, B, q;
  const l = n.find((R) => R.id === t), c = l == null ? void 0 : l.values(a);
  if (!l || !c) throw new Error(`No file "${t}" with channel "${a}".`);
  const h = (($ = o.populations) == null ? void 0 : $[l.id]) ?? null, m = { fileId: l.id, mask: h }, p = ((B = l.channels.find((R) => R.pnn === a)) == null ? void 0 : B.range) ?? 0, d = ra(c, p, h ? Pn(m, c) : null), S = o.negative ?? "auto", N = nc(l, i), f = Wo(l), k = o.kind === "beads" || o.kind === "cells" ? o.kind : f ?? (d != null && d.bimodal && d.positiveSpread < Jl ? "beads" : "cells"), y = o.kind === "beads" || o.kind === "cells" ? "chosen" : f ? "name" : "peaks", M = { channel: a, fileId: l.id, kind: k, kindFrom: y, split: d }, E = (N == null ? void 0 : N.values(a)) ?? null, F = N && E ? { fileId: N.id, mask: ((q = o.populations) == null ? void 0 : q[N.id]) ?? null } : null, P = F && E ? Kl(Ve(E, Pn(F, E))) : null, g = N !== null && F !== null && !Xs(l, N);
  let v = d != null && d.bimodal ? "own-peak" : "no-own-peak";
  if (d != null && d.bimodal && S === "auto" && g && P !== null) {
    const R = Ve(c, Pn({ ...m, upper: d.cut }, c));
    et(R) > P ? v = "own-peak-not-negative" : d.negativeCount < Bs && (v = "own-peak-small");
  }
  if (S !== "unstained" && (d != null && d.bimodal) && v === "own-peak")
    return {
      ...M,
      negativeSource: "internal",
      negativeFileId: l.id,
      negativeReason: S === "internal" ? "chosen" : "own-peak",
      spec: {
        channel: a,
        positive: { ...m, lower: d.positiveLower },
        negative: { ...m, upper: d.negativeUpper }
      },
      problem: null,
      scatterDiffers: !1
    };
  const O = { ...M, negativeSource: null, negativeFileId: null, negativeReason: null, spec: null, scatterDiffers: !1 };
  if (S === "internal" || S === "auto" && k === "beads" && !g)
    return { ...O, problem: "no-negative-population" };
  if (!N || !F || P === null) return { ...O, problem: "no-unstained-control" };
  const D = (d == null ? void 0 : d.bimodal) && v !== "own-peak-not-negative";
  return {
    ...M,
    negativeSource: "unstained",
    negativeFileId: N.id,
    negativeReason: S === "unstained" ? "chosen" : v === "own-peak" ? "no-own-peak" : v,
    spec: { channel: a, positive: { ...m, lower: D ? d.positiveLower : P }, negative: F },
    problem: null,
    scatterDiffers: Xs(l, N)
  };
}
const Os = (n) => n.channels.map((t) => t.pnn).sort().join("");
function sc(n, t = {}) {
  const a = n.filter((p) => {
    var d;
    return ((d = t[p.id]) == null ? void 0 : d.role) !== "ignored";
  }), i = /* @__PURE__ */ new Map();
  for (const p of a) {
    const d = Os(p);
    i.set(d, [...i.get(d) ?? [], p]);
  }
  let o = [], l = -1;
  for (const p of i.values()) {
    const d = p.filter((S) => Bo(S) || Vo(S, p[0].channels).channel !== null).length;
    (d > l || d === l && p.length > o.length) && (o = p, l = d);
  }
  const c = o.length > 0 ? o[0].channels.map((p) => p.pnn) : [], h = o.length > 0 ? Os(o[0]) : "";
  o = a.filter((p) => Os(p) === h || c.length > 0 && c.every((d) => p.channels.some((S) => S.pnn === d)));
  const m = new Set(o.map((p) => p.id));
  return {
    files: o,
    otherChannels: a.filter((p) => !m.has(p.id)).map((p) => p.id),
    detection: Ql(o)
  };
}
function So(n) {
  var t;
  return ((t = n.embedded) == null ? void 0 : t.matrix.some((a, i) => a.some((o, l) => i !== l && o !== 0))) ?? !1;
}
function ic(n, t = {}) {
  const { files: a, detection: i } = n, o = a.map((g, v) => {
    const O = i.controls[v], D = t[g.id] ?? {}, $ = D.role ?? O.role, B = D.channel !== void 0 ? D.channel : O.channel;
    return { file: g, detected: O, choice: D, role: $, channel: B, chosen: D.role !== void 0 || D.channel !== void 0 };
  }), l = /* @__PURE__ */ new Map();
  for (const g of i.channels) {
    const v = o.filter((O) => O.role === "single-stain" && O.channel === g.pnn).sort((O, D) => Number(D.chosen) - Number(O.chosen) || Number(O.detected.duplicate) - Number(D.detected.duplicate) || (D.detected.fold ?? 0) - (O.detected.fold ?? 0));
    v.length > 0 && l.set(g.pnn, v[0].file.id);
  }
  const c = o.filter((g) => g.role === "unstained").map((g) => g.file), h = /* @__PURE__ */ new Map();
  for (const g of o) {
    if (g.role !== "single-stain" || g.channel === null || l.get(g.channel) !== g.file.id) continue;
    const v = tc(a, g.file.id, g.channel, c, {
      kind: g.choice.kind,
      negative: g.choice.negative
    }), { negativeLower: O, negativeUpper: D, positiveLower: $, positiveUpper: B } = g.choice, q = (x) => Object.fromEntries(Object.entries(x).filter(([, U]) => U !== void 0));
    let R = v.spec;
    R ? R = {
      channel: R.channel,
      positive: { ...R.positive, ...q({ lower: $, upper: B }) },
      // The boundaries are on this file's events: they do not apply to an unstained control's.
      negative: v.negativeSource !== "internal" ? R.negative : { ...R.negative, ...q({ lower: O, upper: D }) }
    } : D !== void 0 && $ !== void 0 && g.choice.negative !== "unstained" && (R = {
      channel: g.channel,
      positive: { fileId: g.file.id, lower: $, ...q({ upper: B }) },
      negative: { fileId: g.file.id, upper: D, ...q({ lower: O }) }
    }), h.set(g.file.id, {
      planned: v,
      spec: R,
      moved: [O, D, $, B].some((x) => x !== void 0)
    });
  }
  const m = (g) => {
    var v;
    return ((v = h.get(l.get(g) ?? "")) == null ? void 0 : v.spec) ?? null;
  }, p = i.channels.map((g) => g.pnn).filter((g) => m(g) !== null), d = Xi(a, p, p.map((g) => m(g))), S = new Map(d.rows.map((g) => [g.channel, g])), N = p.filter((g) => {
    var v;
    return ((v = S.get(g)) == null ? void 0 : v.calculated) != null;
  }), f = N.map((g) => m(g)), k = N.length < 2 ? null : N.length === p.length ? d : Xi(a, N, f);
  k == null || k.rows.forEach((g) => S.set(g.channel, g));
  const y = o.map((g) => {
    const v = h.get(g.file.id) ?? null, O = v !== null, D = (v == null ? void 0 : v.spec) ?? null, $ = D !== null && D.negative.fileId === g.file.id && D.negative.upper !== void 0;
    return {
      file: g.file,
      detected: g.detected,
      role: g.role,
      channel: g.channel,
      chosen: g.chosen,
      duplicate: g.role === "single-stain" && g.channel !== null && !O,
      planned: (v == null ? void 0 : v.planned) ?? null,
      spec: D,
      negativeLower: $ ? D.negative.lower ?? null : null,
      negativeUpper: $ ? D.negative.upper : null,
      positiveLower: (D == null ? void 0 : D.positive.lower) ?? null,
      positiveUpper: (D == null ? void 0 : D.positive.upper) ?? null,
      boundariesMoved: (v == null ? void 0 : v.moved) ?? !1,
      row: O && g.channel !== null ? S.get(g.channel) ?? null : null
    };
  }), M = y.filter((g) => g.role === "mixed").map((g) => g.file), E = new Set(f.flatMap((g) => [g.positive.fileId, g.negative.fileId])), F = a.filter((g) => E.has(g.id)), P = M.find(So) ?? a.find(So) ?? null;
  return {
    channels: i.channels,
    files: y,
    otherChannels: n.otherChannels,
    matrixChannels: N,
    estimate: k,
    channelsWithoutControl: i.channels.map((g) => g.pnn).filter((g) => !N.includes(g)),
    reference: k && (P != null && P.embedded) ? { fileId: P.id, differences: Dr(k, P.embedded) } : null,
    settings: k ? Ul(F, M, N) : [],
    brightness: k ? M.map((g) => ({
      fileId: g.id,
      findings: Bl(a, N, f, k.matrix, g)
    })) : [],
    fmo: k ? y.filter((g) => g.role === "fmo" && g.channel !== null && N.includes(g.channel)).map((g) => ({
      fileId: g.file.id,
      omitted: g.channel,
      residuals: Vl(g.file, g.channel, N, k.matrix)
    })) : []
  };
}
function oc(n) {
  const t = new Map(n.files.map((i) => [i.file.id, i])), a = (i) => ({
    ...i.lower !== void 0 && Number.isFinite(i.lower) ? { lower: i.lower } : {},
    ...i.upper !== void 0 && Number.isFinite(i.upper) ? { upper: i.upper } : {}
  });
  return n.matrixChannels.map((i) => {
    const o = n.files.find((h) => {
      var m, p;
      return ((m = h.spec) == null ? void 0 : m.channel) === i && ((p = h.row) == null ? void 0 : p.channel) === i;
    }), l = o.spec, c = t.get(l.negative.fileId).file;
    return {
      channel: i,
      row: "control",
      events: { fileName: o.file.fileName, count: o.row.positiveCount, ...a(l.positive) },
      negative: { fileName: c.fileName, count: o.row.negativeCount, ...a(l.negative) }
    };
  });
}
const Mo = 5e-3, ac = 5, qt = 160, re = { width: 620, height: 190, left: 10, right: 10, top: 10, bottom: 24 }, ko = {
  "single-stain": "Single-stained control",
  unstained: "Unstained control",
  fmo: "FMO control",
  mixed: "Stained sample",
  unknown: "Not recognised",
  ignored: "Not used"
}, $n = (n) => Math.abs(n) >= 1e3 ? Math.round(n).toLocaleString("en-US") : xe(n, 3);
function rc(n, t) {
  if (!t.has(n)) return n;
  for (let a = 2; ; a++) if (!t.has(`${n} ${a}`)) return `${n} ${a}`;
}
function lc(n, t) {
  switch (n.code) {
    case "few-positive-events":
      return t("Only {count} positive events (fewer than {limit}).", { count: n.count, limit: Bs });
    case "few-negative-events":
      return t("Only {count} negative events (fewer than {limit}).", { count: n.count, limit: Bs });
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
function cc(n, t, a, i) {
  var l, c, h, m, p, d, S, N;
  if (a) return [i("Its channels are not the controls': not used.")];
  if (!n) return [];
  const o = [];
  if (n.duplicate && n.channel !== null) {
    const f = t.files.find((k) => k.planned !== null && k.channel === n.channel);
    o.push(i("Not used: {file} is the control for {channel}.", { file: (f == null ? void 0 : f.file.fileName) ?? "", channel: n.channel }));
  }
  n.role === "single-stain" && n.channel === null && o.push(i("Choose its channel.")), ((l = n.planned) == null ? void 0 : l.problem) === "no-negative-population" && o.push(i("No negative peak was found. Bead controls carry their own negative beads: mark the two populations by hand, or choose Cells to use the unstained control.")), ((c = n.planned) == null ? void 0 : c.problem) === "no-unstained-control" && o.push(i("No negative population, and no unstained control to take one from.")), ((h = n.planned) == null ? void 0 : h.negativeReason) === "own-peak-not-negative" ? o.push(i("Its lower peak is above the unstained control's events, so it is not a negative population: the unstained control is used.")) : ((m = n.planned) == null ? void 0 : m.negativeReason) === "own-peak-small" && o.push(i("It has only {count} negative events of its own: the unstained control is used.", { count: ((p = n.planned.split) == null ? void 0 : p.negativeCount) ?? 0 })), (d = n.planned) != null && d.scatterDiffers && o.push(i("The unstained control is of other particles (its scatter differs)."));
  for (const f of ((S = n.row) == null ? void 0 : S.warnings) ?? []) o.push(lc(f, i));
  if (n.role === "single-stain" || n.role === "fmo") {
    for (const f of n.detected.notes)
      f === "named-channel-has-no-signal" ? o.push(i("Named for a channel that holds no signal.")) : f === "name-and-signal-disagree" ? o.push(i("Named for this channel, but brightest in {channel}.", { channel: ((N = n.detected.brightest) == null ? void 0 : N.channel) ?? "?" })) : f === "name-fits-several-channels" && o.push(i("Its name fits several channels."));
    n.chosen && n.role === "single-stain" && n.channel !== null && n.detected.brightest && n.detected.brightest.channel !== n.channel && o.push(i("Brightest in {channel}.", { channel: n.detected.brightest.channel }));
  }
  return n.detected.notes.includes("weak-signal") && n.role === "unknown" && o.push(i("A little signal, not enough for a control.")), n.boundariesMoved && o.push(i("Boundaries set by hand.")), o;
}
function dc(n, t) {
  return n.chosen ? t("Chosen") : n.detected.matchedBy === "name-and-signal" ? t("Name and signal") : n.detected.matchedBy === "name" ? t("Name") : n.detected.matchedBy === "signal" ? t("Signal") : "";
}
function uc(n, t, a) {
  var l;
  const i = [];
  n.channelsWithoutControl.length > 0 && i.push(n.brightness.length > 0 || n.fmo.length > 0 ? a("No usable control for {channels}: left out of the matrix. A sample stained in one of them is not compensated for it, and the findings below may come from it.", { channels: n.channelsWithoutControl.join(", ") }) : a("No usable control for {channels}: left out of the matrix.", { channels: n.channelsWithoutControl.join(", ") }));
  for (const c of n.settings)
    c.code === "setting-differs" ? i.push(c.setting === "voltage" ? a("{file}: {channel} was run at {value} V, the others at {expected} V. Spillover changes with voltage.", {
      file: t(c.fileId),
      channel: c.channel,
      value: c.value,
      expected: c.expected
    }) : a("{file}: {channel} was run at gain {value}, the others at {expected}.", {
      file: t(c.fileId),
      channel: c.channel,
      value: c.value,
      expected: c.expected
    })) : c.code === "settings-not-recorded" ? i.push(a("No file records a voltage or a gain for {channels}: the settings were not compared.", { channels: c.channels.join(", ") })) : c.code === "cytometer-differs" ? i.push(a("{file} was run on {cytometer}, the others on {expected}.", {
      file: t(c.fileId),
      cytometer: c.cytometer,
      expected: c.expected
    })) : i.push(a("{file} was acquired on {date}, the others on {expected}.", {
      file: t(c.fileId),
      date: c.acquired,
      expected: c.expected
    }));
  const o = /* @__PURE__ */ new Map();
  for (const { fileId: c, findings: h } of n.brightness)
    for (const m of h)
      m.exceeds && m.ratio > (((l = o.get(m.channel)) == null ? void 0 : l.ratio) ?? 0) && o.set(m.channel, { fileId: c, ratio: m.ratio });
  for (const [c, { fileId: h, ratio: m }] of o)
    i.push(a("{channel}: {file} is {ratio} times as bright as the control reaches, so the spillover of its brightest events is extrapolated.", {
      channel: c,
      file: t(h),
      ratio: xe(m, 3)
    }));
  for (const { fileId: c, omitted: h, residuals: m } of n.fmo) {
    const p = m.filter((d) => d.flagged);
    p.length === 0 && i.push(a("{file}: nothing is left in {channel} after compensation ({count} stained channels checked).", {
      file: t(c),
      channel: h,
      count: m.length
    }));
    for (const d of p)
      i.push(d.residual > 0 ? a("{file}: {value} of {source} is left in {receiver} after compensation. The coefficient looks too small.", {
        file: t(c),
        value: Ae(d.residual),
        source: d.source,
        receiver: d.receiver
      }) : a("{file}: {receiver} is pulled {value} of {source} below its level after compensation. The coefficient looks too large.", {
        file: t(c),
        value: Ae(-d.residual),
        source: d.source,
        receiver: d.receiver
      }));
  }
  if (n.reference && n.reference.differences.length > 0) {
    const c = n.reference.differences[0], h = n.reference.differences.filter((m) => Math.abs(m.difference) > Math.max(Mo, ac * (m.uncertainty ?? 0))).length;
    i.push(a("Against the matrix embedded in {file}: the largest difference is {source} into {receiver}, {calculated} calculated against {reference}. {count} of {total} coefficients differ by more than {threshold} and more than five standard errors.", {
      file: t(n.reference.fileId),
      source: c.source,
      receiver: c.receiver,
      calculated: c.uncertainty !== null ? `${Ae(c.calculated)} ± ${Ae(c.uncertainty, !1, 2)}` : Ae(c.calculated),
      reference: Ae(c.reference),
      count: h,
      total: n.reference.differences.length,
      threshold: Ae(Mo)
    }));
  }
  return i;
}
const Ys = {
  negativeLower: void 0,
  negativeUpper: void 0,
  positiveLower: void 0,
  positiveUpper: void 0
}, hc = {
  negativeLower: "Lower boundary of the negative events",
  negativeUpper: "Upper boundary of the negative events",
  positiveLower: "Lower boundary of the positive events",
  positiveUpper: "Upper boundary of the positive events"
};
function mc({ entry: n, files: t, onBoundaries: a, onReset: i }) {
  var C, H;
  const { t: o } = Oe(), l = n.channel, c = n.file.values(l), h = n.spec && n.spec.negative.fileId !== n.file.id ? t.find((V) => V.id === n.spec.negative.fileId) ?? null : null, m = (h == null ? void 0 : h.values(l)) ?? null, p = A.useMemo(() => {
    var ne, ve, Z;
    if (!c) return null;
    const V = ((ne = n.file.channels.find((L) => L.pnn === l)) == null ? void 0 : ne.range) ?? 0, Q = ((Z = (ve = n.planned) == null ? void 0 : ve.split) == null ? void 0 : Z.cofactor) ?? aa(Ve(c), V), ie = Kr([c, m], Q);
    return ie ? {
      scale: ie,
      counts: Yi(c, ie, qt),
      otherCounts: m ? Yi(m, ie, qt) : null,
      sorted: Ve(c)
    } : null;
  }, [c, m, l, n.file, n.planned]), [d, S] = A.useState(null), N = A.useRef(null);
  if (A.useEffect(() => S(null), [n.file.id, l]), !c || !p) return /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: o("This file has no events to draw in {channel}.", { channel: l }) });
  const { scale: f, counts: k, otherCounts: y, sorted: M } = p, E = { width: re.width - re.left - re.right, height: re.height - re.top - re.bottom }, F = (V) => re.left + (Rs(V, f.cofactor) - f.lo) / (f.hi - f.lo) * E.width, P = (V) => Math.max(re.left, Math.min(re.left + E.width, V)), g = (V) => {
    const Q = N.current.getBoundingClientRect(), ie = (V - Q.left) / Q.width * re.width, ne = (P(ie) - re.left) / E.width;
    return Bt(f.lo + ne * (f.hi - f.lo), f.cofactor);
  }, v = (V, Q) => {
    const ie = Math.max(1, ...V), ne = E.width / V.length, ve = re.top + E.height;
    let Z = Q ? `M${re.left},${ve}` : "";
    return V.forEach((L, se) => {
      const ge = ve - L / ie * E.height, Fe = re.left + se * ne;
      Z += `${Z === "" ? "M" : "L"}${Fe.toFixed(1)},${ge.toFixed(1)}L${(Fe + ne).toFixed(1)},${ge.toFixed(1)}`;
    }), Q ? `${Z}L${re.left + E.width},${ve}Z` : Z;
  }, O = { lo: Bt(f.lo, f.cofactor), hi: Bt(f.hi, f.cofactor) }, D = (V) => (d == null ? void 0 : d.which) === V ? d.value : n[V], $ = D("negativeUpper"), B = D("positiveLower"), q = $ === null ? null : D("negativeLower") ?? O.lo, R = B === null ? null : D("positiveUpper") ?? O.hi, x = (V, Q) => {
    const [ie, ne] = V === "negativeLower" ? [O.lo, $ ?? O.hi] : V === "negativeUpper" ? [q ?? O.lo, B ?? O.hi] : V === "positiveLower" ? [$ ?? O.lo, R ?? O.hi] : [B ?? O.lo, O.hi];
    return Math.max(ie, Math.min(ne, Q));
  }, U = (V, Q) => {
    if (S(null), Q === (n[V] ?? (V === "negativeLower" ? O.lo : V === "positiveUpper" ? O.hi : null))) return;
    const ie = (f.hi - f.lo) / qt / 2, ne = Rs(Q, f.cofactor), ve = V === "negativeLower" && ne <= f.lo + ie || V === "positiveUpper" && ne >= f.hi - ie;
    a({ [V]: ve ? void 0 : Q });
  }, W = (V, Q) => {
    const ie = V.startsWith("negative") ? "negative" : "positive", ne = V.endsWith("Lower") ? "lower" : "upper", ve = P(F(Q)), Z = (L) => {
      const se = Rs(Q, f.cofactor) + L * (f.hi - f.lo) / qt;
      U(V, x(V, Bt(se, f.cofactor)));
    };
    return /* @__PURE__ */ e.jsxs(
      "g",
      {
        className: `gl-comp-controls-handle is-${ie} is-${ne}`,
        role: "slider",
        tabIndex: 0,
        "aria-label": o(hc[V]),
        "aria-valuenow": Math.round(Q),
        "aria-valuetext": $n(Q),
        onKeyDown: (L) => {
          L.key === "ArrowLeft" || L.key === "ArrowDown" ? (L.preventDefault(), Z(L.shiftKey ? -5 : -1)) : (L.key === "ArrowRight" || L.key === "ArrowUp") && (L.preventDefault(), Z(L.shiftKey ? 5 : 1));
        },
        onPointerDown: (L) => {
          var se, ge;
          L.preventDefault(), (ge = (se = L.currentTarget).setPointerCapture) == null || ge.call(se, L.pointerId), S({ which: V, value: Q });
        },
        onPointerMove: (L) => {
          (d == null ? void 0 : d.which) === V && S({ which: V, value: x(V, g(L.clientX)) });
        },
        onPointerUp: (L) => {
          var se, ge;
          (d == null ? void 0 : d.which) === V && ((ge = (se = L.currentTarget).releasePointerCapture) == null || ge.call(se, L.pointerId), U(V, d.value));
        },
        onPointerCancel: () => S(null),
        children: [
          /* @__PURE__ */ e.jsx("rect", { x: ve - 7, y: re.top, width: 14, height: E.height, fill: "transparent" }),
          /* @__PURE__ */ e.jsx("line", { x1: ve, x2: ve, y1: re.top, y2: re.top + E.height }),
          /* @__PURE__ */ e.jsx("path", { d: `M${ve - 5},${re.top}h10l-5,7z` })
        ]
      }
    );
  }, G = (V) => {
    let Q = 0, ie = M.length;
    for (; Q < ie; ) {
      const ne = Q + ie >>> 1;
      M[ne] < V ? Q = ne + 1 : ie = ne;
    }
    return Q;
  }, r = D("negativeLower"), le = D("positiveUpper"), ee = B === null ? 0 : (le === null ? M.length : G(le)) - G(B), ce = $ === null ? ((C = n.row) == null ? void 0 : C.negativeCount) ?? 0 : G($) - (r === null ? 0 : G(r)), _ = () => {
    a({ ...Ys, negativeUpper: M[Math.floor(M.length * 0.1)], positiveLower: M[Math.floor(M.length * 0.5)] });
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-histogram", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-histogram-head", children: [
      /* @__PURE__ */ e.jsx("strong", { children: o("{file}: events in {channel}", { file: n.file.fileName, channel: l }) }),
      n.boundariesMoved && /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: i, children: o("Reset boundaries") }),
      n.spec === null && ((H = n.planned) == null ? void 0 : H.problem) === "no-negative-population" && /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn gl-comp-controls-by-hand", onClick: _, children: o("Mark by hand") })
    ] }),
    /* @__PURE__ */ e.jsxs(
      "svg",
      {
        ref: N,
        className: "gl-comp-controls-plot",
        viewBox: `0 0 ${re.width} ${re.height}`,
        role: "group",
        "aria-label": o("Histogram of {file} in {channel}", { file: n.file.fileName, channel: l }),
        children: [
          $ !== null && q !== null && /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-controls-negative",
              x: P(F(q)),
              y: re.top,
              width: Math.max(0, P(F($)) - P(F(q))),
              height: E.height
            }
          ),
          B !== null && R !== null && /* @__PURE__ */ e.jsx(
            "rect",
            {
              className: "gl-comp-controls-positive",
              x: P(F(B)),
              y: re.top,
              width: Math.max(0, P(F(R)) - P(F(B))),
              height: E.height
            }
          ),
          /* @__PURE__ */ e.jsx("path", { className: "gl-comp-controls-own", d: v(k, !0) }),
          y && /* @__PURE__ */ e.jsx("path", { className: "gl-comp-controls-other", d: v(y, !1) }),
          /* @__PURE__ */ e.jsx("line", { className: "gl-comp-controls-axis", x1: re.left, x2: re.left + E.width, y1: re.top + E.height, y2: re.top + E.height }),
          zr(f).map((V) => {
            const Q = re.left + V.at * E.width;
            return /* @__PURE__ */ e.jsxs("g", { className: "gl-comp-controls-tick", children: [
              /* @__PURE__ */ e.jsx("line", { x1: Q, x2: Q, y1: re.top + E.height, y2: re.top + E.height + 4 }),
              /* @__PURE__ */ e.jsx("text", { x: Q, y: re.height - 6, textAnchor: "middle", children: V.label })
            ] }, V.label);
          }),
          q !== null && W("negativeLower", q),
          $ !== null && W("negativeUpper", $),
          R !== null && W("positiveUpper", R),
          B !== null && W("positiveLower", B)
        ]
      }
    ),
    /* @__PURE__ */ e.jsxs("p", { className: "gl-comp-controls-counts", children: [
      B !== null && /* @__PURE__ */ e.jsx("span", { className: "is-positive", children: le === null ? o("Positive: {count} events at or above {value}", { count: ee.toLocaleString("en-US"), value: $n(B) }) : o("Positive: {count} events from {lower} to {upper}", { count: ee.toLocaleString("en-US"), lower: $n(B), upper: $n(le) }) }),
      $ !== null ? /* @__PURE__ */ e.jsx("span", { className: "is-negative", children: r === null ? o("Negative: {count} events below {value}", { count: ce.toLocaleString("en-US"), value: $n($) }) : o("Negative: {count} events from {lower} to {upper}", { count: ce.toLocaleString("en-US"), lower: $n(r), upper: $n($) }) }) : h ? /* @__PURE__ */ e.jsx("span", { className: "is-negative", children: o("Negative: all {count} events of {file} (dashed line)", { count: ce.toLocaleString("en-US"), file: h.fileName }) }) : null
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: o("Each set of events has a lower and an upper boundary: drag one, or select it and use the arrow keys. Events outside both sets are not used.") })
  ] });
}
function pc({ workspaceFiles: n, takenNames: t, onAdd: a, onClose: i }) {
  const { t: o } = Oe(), [l] = A.useState(() => n.filter(({ sample: _ }) => _.instrument === "flow")), [c, h] = A.useState([]), [m, p] = A.useState({}), [d, S] = A.useState(null), [N, f] = A.useState(() => rc("Calculated matrix", t)), [k, y] = A.useState(null), [M, E] = A.useState(!1), [F, P] = A.useState(!1), g = A.useRef(null), v = A.useMemo(
    () => [...l, ...c].map(({ id: _, name: C, sample: H }) => yr(H, _, C)),
    [l, c]
  ), O = v.filter((_) => {
    var C;
    return ((C = m[_.id]) == null ? void 0 : C.role) === "ignored";
  }).map((_) => _.id).join(""), D = A.useMemo(() => sc(v, m), [v, O]), $ = A.useMemo(() => ic(D, m), [D, m]), B = A.useMemo(() => new Map($.files.map((_) => [_.file.id, _])), [$]), q = (_) => {
    var C;
    return ((C = v.find((H) => H.id === _)) == null ? void 0 : C.fileName) ?? _;
  }, R = (d !== null ? B.get(d) : void 0) ?? $.files.find((_) => _.planned !== null) ?? null, x = A.useMemo(() => uc($, q, o), [$, o]), U = (_, C) => {
    y(null), p((H) => ({ ...H, [_]: { ...H[_], ...C } }));
  }, W = async (_) => {
    E(!0), y(null);
    try {
      const C = [];
      for (const H of _)
        try {
          const V = new wr(Nr(await H.arrayBuffer()));
          if (V.instrument !== "flow") throw new Error(o("not a flow cytometry file"));
          C.push({ id: `added-${Date.now()}-${C.length}-${H.name}`, name: H.name, sample: V });
        } catch (V) {
          y(o("{file} could not be read: {reason}", { file: H.name, reason: V instanceof Error ? V.message : String(V) }));
        }
      h((H) => [...H, ...C.filter((V) => ![...l, ...H].some((Q) => Q.name === V.name))]);
    } finally {
      E(!1);
    }
  }, G = (_) => {
    const C = Array.from(_.currentTarget.files ?? []);
    _.currentTarget.value = "", C.length > 0 && W(C);
  }, r = () => void Js(g.current, { "application/vnd.isac.fcs": [".fcs"] }, "Compensation controls", !0).then((_) => {
    _ && _.length > 0 && W(_);
  }), le = async () => {
    if ($.estimate) {
      P(!0), y(null);
      try {
        const _ = await jr(
          $.matrixChannels,
          $.estimate.matrix,
          oc($),
          N.trim().normalize("NFC").slice(0, 200) || "Calculated matrix"
        );
        i(a(_));
      } catch (_) {
        y(_ instanceof Error ? _.message : String(_));
      } finally {
        P(!1);
      }
    }
  }, ee = $.estimate ? Math.max(0, ...$.estimate.matrix.flatMap((_, C) => _.filter((H, V) => C !== V).map(Math.abs))) : 0, ce = Object.keys(m).length > 0;
  return /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (_) => {
    _.key === "Escape" && i();
  }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-controls", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-controls-title", children: [
    /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-controls-title", children: o("Calculate a matrix from single-stained controls") }),
    /* @__PURE__ */ e.jsx("p", { className: "gl-comp-controls-intro", children: o("Each file is read for what it is: a single-stained control and its channel, an unstained control, an FMO control or a stained sample. Correct anything read wrongly. The matrix is added to the list of matrices and compensates no file until you use it.") }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-bar", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: M, onClick: r, children: o(M ? "Reading…" : "Add FCS files…") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: !ce, onClick: () => {
        p({}), y(null);
      }, children: o("Reset to what was read") }),
      /* @__PURE__ */ e.jsx("span", { className: "gl-hint", children: o("{files} files · {controls} controls used · {channels} channels in the matrix", {
        files: v.length,
        controls: $.files.filter((_) => _.planned !== null).length,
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
          "aria-label": o("Add compensation control files"),
          onChange: G
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-body", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-controls-files", children: v.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: o("No flow files yet. Add the control files, and a stained sample of the same experiment if you have one.") }) : /* @__PURE__ */ e.jsxs("table", { className: "gl-comp-controls-table", children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: o("File") }),
          /* @__PURE__ */ e.jsx("th", { children: o("Read as") }),
          /* @__PURE__ */ e.jsx("th", { children: o("Channel") }),
          /* @__PURE__ */ e.jsx("th", { children: o("By") }),
          /* @__PURE__ */ e.jsx("th", { children: o("Particles") }),
          /* @__PURE__ */ e.jsx("th", { children: o("Negative events") }),
          /* @__PURE__ */ e.jsx("th", { children: o("Events used") }),
          /* @__PURE__ */ e.jsx("th", { children: o("Notes") })
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: v.map((_) => {
          const C = B.get(_.id) ?? null, H = m[_.id] ?? {}, V = H.role === "ignored" ? "ignored" : (C == null ? void 0 : C.role) ?? "ignored", Q = D.otherChannels.includes(_.id), ie = cc(C, $, Q, o), ne = V === "single-stain" || V === "fmo", ve = (R == null ? void 0 : R.file.id) === _.id;
          return /* @__PURE__ */ e.jsxs(
            "tr",
            {
              "data-file-id": _.id,
              className: (ve ? "is-selected" : "") + (C != null && C.planned ? " is-control" : "") + (V === "ignored" || Q ? " is-unused" : ""),
              onClick: () => (C == null ? void 0 : C.planned) && S(_.id),
              children: [
                /* @__PURE__ */ e.jsx("td", { className: "gl-comp-controls-file", title: _.fileName, children: _.fileName }),
                /* @__PURE__ */ e.jsx("td", { children: /* @__PURE__ */ e.jsx(
                  "select",
                  {
                    "aria-label": o("What {file} is", { file: _.fileName }),
                    value: V,
                    disabled: Q,
                    onChange: (Z) => U(_.id, { role: Z.currentTarget.value }),
                    children: Object.keys(ko).filter((Z) => Z !== "unknown" || V === "unknown").map((Z) => /* @__PURE__ */ e.jsx("option", { value: Z, children: o(ko[Z]) }, Z))
                  }
                ) }),
                /* @__PURE__ */ e.jsx("td", { children: ne && C ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": o("Channel of {file}", { file: _.fileName }),
                    value: C.channel ?? "",
                    onChange: (Z) => U(_.id, { channel: Z.currentTarget.value || null, ...Ys }),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "", children: "—" }),
                      $.channels.map((Z) => /* @__PURE__ */ e.jsx("option", { value: Z.pnn, children: Z.pnn }, Z.pnn))
                    ]
                  }
                ) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: C && V !== "ignored" ? dc(C, o) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: C != null && C.planned ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": o("Particles of {file}", { file: _.fileName }),
                    value: H.kind ?? "auto",
                    onChange: (Z) => U(_.id, { kind: Z.currentTarget.value }),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "auto", children: C.planned.kindFrom === "chosen" ? o("Automatic") : C.planned.kind === "beads" ? o("Automatic: beads") : o("Automatic: cells") }),
                      /* @__PURE__ */ e.jsx("option", { value: "beads", children: o("Beads") }),
                      /* @__PURE__ */ e.jsx("option", { value: "cells", children: o("Stained cells") })
                    ]
                  }
                ) : "" }),
                /* @__PURE__ */ e.jsx("td", { children: C != null && C.planned ? /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": o("Negative events of {file}", { file: _.fileName }),
                    value: H.negative ?? "auto",
                    onChange: (Z) => U(_.id, { negative: Z.currentTarget.value }),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "auto", children: H.negative !== void 0 && H.negative !== "auto" ? o("Automatic") : C.spec === null ? o("Automatic: none found") : C.spec.negative.fileId === _.id ? o("Automatic: its own") : o("Automatic: unstained") }),
                      /* @__PURE__ */ e.jsx("option", { value: "internal", children: o("Its own negative peak") }),
                      /* @__PURE__ */ e.jsx("option", { value: "unstained", children: o("The unstained control") })
                    ]
                  }
                ) : "" }),
                /* @__PURE__ */ e.jsx("td", { className: "gl-comp-controls-events", children: C != null && C.row ? o("{positive} pos · {negative} neg", {
                  positive: C.row.positiveCount.toLocaleString("en-US"),
                  negative: C.row.negativeCount.toLocaleString("en-US")
                }) : C && V !== "ignored" ? _.eventCount.toLocaleString("en-US") : "" }),
                /* @__PURE__ */ e.jsx("td", { className: "gl-comp-controls-notes", children: ie.map((Z) => /* @__PURE__ */ e.jsx("div", { children: Z }, Z)) })
              ]
            },
            _.id
          );
        }) })
      ] }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-side", children: [
        R != null && R.planned && R.channel !== null ? /* @__PURE__ */ e.jsx(
          mc,
          {
            entry: R,
            files: D.files,
            onBoundaries: (_) => U(R.file.id, _),
            onReset: () => U(R.file.id, Ys)
          }
        ) : /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: o("Select a single-stained control to see its events and the boundaries of its negative and positive events.") }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-report", children: [
          /* @__PURE__ */ e.jsx("h4", { children: o("Findings") }),
          x.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: $.estimate ? o("Nothing to report.") : o("At least two channels need a control.") }) : /* @__PURE__ */ e.jsx("ul", { children: x.map((_) => /* @__PURE__ */ e.jsx("li", { children: _ }, _)) })
        ] })
      ] })
    ] }),
    $.estimate && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-controls-matrix", children: [
      /* @__PURE__ */ e.jsx("h4", { children: o("Calculated matrix · {count} channels", { count: $.matrixChannels.length }) }),
      /* @__PURE__ */ e.jsx("div", { className: "gl-comp-controls-matrix-scroll", children: /* @__PURE__ */ e.jsxs("table", { "aria-label": o("Calculated spillover matrix"), children: [
        /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { title: o("Rows are the fluorochrome, columns the channel it spills into."), children: o("From \\ into") }),
          $.matrixChannels.map((_) => /* @__PURE__ */ e.jsx("th", { children: _.replace(/-A$/i, "") }, _))
        ] }) }),
        /* @__PURE__ */ e.jsx("tbody", { children: $.estimate.matrix.map((_, C) => /* @__PURE__ */ e.jsxs("tr", { children: [
          /* @__PURE__ */ e.jsx("th", { children: $.matrixChannels[C].replace(/-A$/i, "") }),
          _.map((H, V) => /* @__PURE__ */ e.jsx(
            "td",
            {
              style: qo(H, ee, C === V),
              title: `${$.matrixChannels[C]} → ${$.matrixChannels[V]}: ${Ae(H, !1, 4)}` + (C !== V && $.estimate.rows[C].uncertainty ? ` ± ${Ae($.estimate.rows[C].uncertainty[V], !1, 2)}` : ""),
              children: C === V ? "100%" : H === 0 ? "·" : `${(100 * H).toFixed(2)}%`
            },
            $.matrixChannels[V]
          ))
        ] }, $.matrixChannels[C])) })
      ] }) })
    ] }),
    k && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: k }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions gl-comp-controls-actions", children: [
      /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-controls-name", children: [
        /* @__PURE__ */ e.jsx("span", { children: o("Name") }),
        /* @__PURE__ */ e.jsx("input", { value: N, maxLength: 200, onChange: (_) => f(_.currentTarget.value) })
      ] }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", onClick: () => i(), children: o("Close") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn", disabled: !$.estimate || F, onClick: () => void le(), children: o("Add to matrices") })
    ] })
  ] }) });
}
function fc(n, t) {
  return n.type === "embedded" ? t("Embedded · {file}", { file: n.fileName }) : n.type === "external" ? t("From {file}", { file: n.label }) : n.type === "imported" ? t("Imported · {file}", { file: n.fileName }) : n.type === "edited" ? t("Edited from {name}", { name: n.from }) : n.type === "empty" ? t("Empty") : n.type === "calculated" ? t("Calculated · {count} controls", { count: n.controls }) : t("Preset · {name}", { name: n.presetId });
}
function da({ row: n }) {
  const { t } = Oe();
  if (n.number === null) return null;
  const a = `M${n.number}`;
  return /* @__PURE__ */ e.jsxs(
    "span",
    {
      className: "gl-comp-lib-tag" + (n.primary ? " is-primary" : ""),
      title: n.primary ? t("{tag}, the primary matrix: the one in use when the data came in", { tag: a }) : a,
      children: [
        /* @__PURE__ */ e.jsx(Cr, { size: 12 }),
        a
      ]
    }
  );
}
function ns(n) {
  return n.number === null ? n.name : `M${n.number} ${n.name}`;
}
function gc({
  rows: n,
  fileCount: t,
  unsavedEmbeddedFiles: a = [],
  busy: i,
  planSwitch: o,
  onUse: l,
  onRename: c,
  onDuplicate: h,
  onDuplicateAndEdit: m,
  onEditStarted: p,
  onDelete: d,
  onDeleteVersion: S,
  onImport: N,
  chooseImport: f,
  controls: k
}) {
  const { t: y } = Oe(), M = A.useRef(null), [E, F] = A.useState(null), [P, g] = A.useState(null), [v, O] = A.useState(null), [D, $] = A.useState(null), [B, q] = A.useState(null), [R, x] = A.useState({}), [U, W] = A.useState(null), [G, r] = A.useState(!1), [le, ee] = A.useState(null), ce = async (L) => {
    ee(null);
    try {
      ee({ text: await N(L), error: !1 });
    } catch (se) {
      ee({ text: se instanceof Error ? se.message : String(se), error: !0 });
    }
  }, _ = (L) => {
    var ge;
    const se = (ge = L.currentTarget.files) == null ? void 0 : ge[0];
    L.currentTarget.value = "", se && ce(se);
  }, C = () => void Js(M.current, { "text/csv": [".csv", ".tsv", ".txt"] }, "Spillover matrix").then((L) => {
    L != null && L[0] && ce(L[0]);
  }), H = () => {
    if (!E) return;
    const L = n.find(({ id: se }) => se === E.id);
    F(null), L && E.draft.trim() !== L.name && c(L, E.draft);
  }, V = async (L) => {
    ee(null);
    try {
      await h(L);
    } catch (se) {
      ee({ text: se instanceof Error ? se.message : String(se), error: !0 });
    }
  }, Q = (L) => ({
    ...L,
    name: y("{name}, version {version}", { name: L.name, version: L.version })
  }), ie = (L) => [
    {
      label: y("Use this version…"),
      className: "gl-comp-version-use",
      disabled: i || !l || L.active && L.filesUsing === t,
      title: l ? L.active && L.filesUsing === t ? y("Every file is already compensated with this version.") : y("Compensate every file with this version. The other versions stay as they are.") : y("The matrix of a hosted SCE is chosen in R."),
      onClick: () => g(Q(L))
    },
    {
      label: y("Duplicate and edit…"),
      className: "gl-comp-version-edit",
      disabled: i || !m,
      title: y(m ? "Copy this version as a new matrix, use the copy for every file and edit its coefficients beside the plots. This version stays as it is." : "The matrix of a hosted SCE is chosen in R."),
      onClick: () => O({ row: Q(L), copy: Vi(Q(L).name, new Set(n.map(({ name: se }) => se))) })
    },
    { label: y("Duplicate"), className: "gl-comp-version-duplicate", disabled: i, onClick: () => void V(Q(L)) },
    { label: y("Export CSV…"), className: "gl-comp-version-export", onClick: () => W(Q(L)) },
    ...S && L.canDelete ? [{ label: y("Delete…"), className: "gl-comp-version-delete", danger: !0, disabled: i, onClick: () => q(L) }] : []
  ], ne = (L) => {
    var ln;
    const se = new Date(((ln = L.profile) == null ? void 0 : ln.createdAt) ?? ""), ge = Number.isNaN(se.getTime()) ? "" : ` · ${se.toLocaleString()}`, Fe = L.parentVersion === null ? y("Baseline") : L.revisionReason === "reset-to-baseline" ? y("Reset to the baseline from version {version}", { version: L.parentVersion }) : y("Edited from version {version}", { version: L.parentVersion }), be = L.filesUsing > 0 && !(L.active && L.filesUsing === t) ? ` · ${y("{used} of {files} files", { used: L.filesUsing, files: t })}` : "";
    return `${Fe}${ge}${be}`;
  }, ve = (L) => [
    {
      label: y("Use for the workspace…"),
      className: "gl-comp-lib-use",
      disabled: i || !l || L.unusable !== null || L.active && L.filesUsing === t,
      title: l ? L.unusable !== null ? y("GateLab cannot store this matrix, so only its own file uses it: {reason}", { reason: L.unusable }) : L.active && L.filesUsing === t ? y("Every file is already compensated with this matrix.") : void 0 : y("The matrix of a hosted SCE is chosen in R."),
      onClick: () => g(L)
    },
    ...L.canRename ? [{
      label: y("Rename…"),
      className: "gl-comp-lib-rename",
      disabled: i,
      onClick: () => F({ id: L.id, draft: L.name })
    }] : [],
    {
      label: y("Duplicate and edit…"),
      className: "gl-comp-lib-edit",
      disabled: i || !m || L.unusable !== null,
      title: m ? L.unusable !== null ? y("GateLab cannot store this matrix, so only its own file uses it: {reason}", { reason: L.unusable }) : y("Copy this matrix, use the copy for every file and edit its coefficients beside the plots. This matrix stays as it is.") : y("The matrix of a hosted SCE is chosen in R."),
      onClick: () => O({ row: L, copy: Vi(L.name, new Set(n.map(({ name: se }) => se))) })
    },
    { label: y("Duplicate"), className: "gl-comp-lib-duplicate", disabled: i || L.unusable !== null, onClick: () => void V(L) },
    { label: y("Export CSV…"), className: "gl-comp-lib-export", onClick: () => W(L) },
    ...L.canDelete ? [{ label: y("Delete…"), className: "gl-comp-lib-delete", danger: !0, disabled: i, onClick: () => $(L) }] : []
  ], Z = n.find(({ active: L }) => L) ?? null;
  return /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-matrices", "aria-labelledby": "comp-matrices-heading", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrices-head", children: [
      /* @__PURE__ */ e.jsx("h3", { id: "comp-matrices-heading", children: y("Matrices") }),
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", disabled: i, onClick: f ?? C, children: y("Import CSV/TSV…") }),
      k && /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-mini-btn gl-comp-lib-calculate",
          disabled: i,
          title: y("Calculate a spillover matrix from single-stained control files. It is added to this list and compensates no file until you use it."),
          onClick: () => r(!0),
          children: y("Calculate from controls…")
        }
      ),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-mini-btn gl-comp-lib-export-active",
          disabled: !Z,
          title: Z ? y("Download {name}, the matrix in use, as a CSV table that Import CSV/TSV… reads back.", { name: Z.name }) : y("No matrix is in use."),
          onClick: () => Z && W(Z),
          children: y("Export CSV…")
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(
      "input",
      {
        ref: M,
        type: "file",
        accept: ".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain",
        className: "gl-sr-only",
        "aria-label": y("Import a spillover matrix"),
        onChange: _
      }
    ),
    n.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: y("No matrix yet: the files carry none, and none has been imported.") }) : /* @__PURE__ */ e.jsx("ul", { className: "gl-comp-lib-list", "aria-label": y("Matrices"), children: n.map((L) => /* @__PURE__ */ e.jsxs("li", { className: "gl-comp-lib-row" + (L.active ? " is-active" : ""), "data-matrix-id": L.id, children: [
      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-lib-text", children: [
        (E == null ? void 0 : E.id) === L.id ? /* @__PURE__ */ e.jsx(
          "input",
          {
            className: "gl-comp-lib-name-input",
            "aria-label": y("Name of {name}", { name: L.name }),
            value: E.draft,
            autoFocus: !0,
            maxLength: 200,
            onChange: (se) => F({ id: L.id, draft: se.currentTarget.value }),
            onBlur: H,
            onKeyDown: (se) => {
              se.key === "Enter" ? (se.preventDefault(), H()) : se.key === "Escape" && (se.preventDefault(), se.stopPropagation(), F(null));
            }
          }
        ) : /* @__PURE__ */ e.jsxs("span", { className: "gl-comp-lib-title", children: [
          /* @__PURE__ */ e.jsx(da, { row: L }),
          /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-name", title: L.name, children: L.name })
        ] }),
        /* @__PURE__ */ e.jsxs("span", { className: "gl-comp-lib-meta", children: [
          L.primary ? `${y("Primary")} · ` : "",
          fc(L.source, y),
          " · ",
          y("{count} channels", { count: L.channelCount }),
          L.active && L.filesUsing !== t ? ` · ${y("{used} of {files} files", { used: L.filesUsing, files: t })}` : ""
        ] }),
        L.unusable !== null && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-unusable", title: L.unusable, children: y("Only its own file can use it") })
      ] }),
      L.active && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-active", children: y("Active") }),
      /* @__PURE__ */ e.jsx(
        Ui,
        {
          label: y("{name}: matrix actions", { name: L.name }),
          items: ve(L),
          icon: /* @__PURE__ */ e.jsx(Bi, { size: 16 }),
          className: "gl-comp-lib-menu"
        }
      ),
      L.versions.length > 1 && (() => {
        const se = R[L.id] ?? L.active, ge = `comp-versions-${L.id.replace(/[^A-Za-z0-9_-]/g, "_")}`;
        return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-comp-lib-versions-toggle",
              "aria-expanded": se,
              "aria-controls": ge,
              onClick: () => x((Fe) => ({ ...Fe, [L.id]: !se })),
              children: y("{count} versions", { count: L.versions.length })
            }
          ),
          se && /* @__PURE__ */ e.jsx("ol", { id: ge, className: "gl-comp-lib-versions", "aria-label": y("Versions of {name}", { name: L.name }), children: [...L.versions].reverse().map((Fe) => {
            var be;
            return /* @__PURE__ */ e.jsxs(
              "li",
              {
                className: "gl-comp-lib-version" + (Fe.active ? " is-active" : ""),
                "data-profile-id": (be = Fe.profile) == null ? void 0 : be.profileId,
                children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-lib-text", children: [
                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-version-name", children: y("Version {version}", { version: Fe.version }) }),
                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-meta", children: ne(Fe) })
                  ] }),
                  Fe.active && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-lib-active", children: y("Active") }),
                  /* @__PURE__ */ e.jsx(
                    Ui,
                    {
                      label: y("{name}: version actions", { name: Q(Fe).name }),
                      items: ie(Fe),
                      icon: /* @__PURE__ */ e.jsx(Bi, { size: 16 }),
                      className: "gl-comp-lib-menu"
                    }
                  )
                ]
              },
              Fe.id
            );
          }) })
        ] });
      })()
    ] }, L.id)) }),
    a.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-hint gl-comp-lib-unsaved", children: y("The workspace cannot be saved while files use their own embedded matrix beside stored matrices: {files}. Use a matrix for the workspace, set those files to Original, or delete the stored matrices no file uses.", {
      files: a.join(", ")
    }) }),
    le && /* @__PURE__ */ e.jsx("div", { className: le.error ? "gl-comp-error" : "gl-comp-status", role: le.error ? "alert" : "status", children: le.text }),
    v && m && /* @__PURE__ */ e.jsx(
      Eo,
      {
        row: v.row,
        copy: v.copy,
        plan: o(v.row),
        revertible: a.length === 0,
        busy: i,
        onUse: async (L) => {
          await m(L, v.copy), ee(null), p == null || p(v.copy);
        },
        onClose: () => O(null)
      }
    ),
    P && l && /* @__PURE__ */ e.jsx(
      Eo,
      {
        row: P,
        plan: o(P),
        revertible: a.length === 0,
        busy: i,
        onUse: async (L) => {
          await l(L), ee(null);
        },
        onClose: () => g(null)
      }
    ),
    D && /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (L) => {
      L.key === "Escape" && $(null);
    }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-matrix-delete-title", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-matrix-delete-title", children: y("Delete {name}?", { name: ns(D) }) }),
      /* @__PURE__ */ e.jsx("p", { children: y("It leaves the workspace's list of matrices. No file is compensated with it.") }),
      /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", autoFocus: !0, onClick: () => $(null), children: y("Cancel") }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "gl-btn gl-btn-danger",
            onClick: () => {
              d(D), $(null);
            },
            children: y("Delete")
          }
        )
      ] })
    ] }) }),
    B && S && /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (L) => {
      L.key === "Escape" && q(null);
    }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-version-delete-title", children: [
      /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-version-delete-title", children: y("Delete {name}?", { name: ns(Q(B)) }) }),
      /* @__PURE__ */ e.jsx("p", { children: y("It leaves the list of versions. No file is compensated with it, and no other version was edited from it.") }),
      /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", autoFocus: !0, onClick: () => q(null), children: y("Cancel") }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "gl-btn gl-btn-danger",
            onClick: () => {
              S(B), q(null);
            },
            children: y("Delete")
          }
        )
      ] })
    ] }) }),
    G && k && /* @__PURE__ */ e.jsx(
      pc,
      {
        workspaceFiles: k.files,
        takenNames: new Set(n.map(({ name: L }) => L)),
        onAdd: k.onAdd,
        onClose: (L) => {
          r(!1), L !== void 0 && ee({ text: L, error: !1 });
        }
      }
    ),
    U && /* @__PURE__ */ e.jsx(
      oa,
      {
        profileLabel: U.name,
        installedLabel: U.name,
        installedMatrix: U.exportMatrix,
        onClose: () => W(null)
      }
    )
  ] });
}
function Eo({
  row: n,
  copy: t,
  plan: a,
  revertible: i,
  busy: o,
  onUse: l,
  onClose: c
}) {
  const { t: h } = Oe(), [m, p] = A.useState(!1), [d, S] = A.useState(!1), [N, f] = A.useState(null), k = a.uncovered.length > 0, y = async () => {
    S(!0), f(null);
    try {
      await l(n), c();
    } catch (M) {
      f(M instanceof Error ? M.message : String(M));
    } finally {
      S(!1);
    }
  };
  return /* @__PURE__ */ e.jsx("div", { className: "gl-modal-backdrop", onKeyDown: (M) => {
    M.key === "Escape" && !d && c();
  }, children: /* @__PURE__ */ e.jsxs("div", { className: "gl-modal gl-comp-lib-dialog gl-comp-lib-switch", role: "dialog", "aria-modal": "true", "aria-labelledby": "comp-matrix-switch-title", children: [
    /* @__PURE__ */ e.jsx("div", { className: "gl-modal-title", id: "comp-matrix-switch-title", children: t === void 0 ? h("Use {name} for the workspace", { name: ns(n) }) : h("Duplicate and edit {name}", { name: ns(n) }) }),
    t === void 0 ? /* @__PURE__ */ e.jsx("p", { children: h("Every file in the workspace ({count}) is compensated with {name}.", { count: a.fileCount, name: n.name }) }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-copy", children: h("GateLab stores a copy, {copy}, and compensates every file in the workspace ({count}) with it, so the plots show each coefficient you change. {name} stays in the list as it is; use it again to go back.", {
        copy: t,
        count: a.fileCount,
        name: n.name
      }) }),
      /* @__PURE__ */ e.jsx("p", { children: h("Edited coefficients change no file until you choose Apply revised matrix, which asks again.") })
    ] }),
    /* @__PURE__ */ e.jsx("p", { children: a.gateCount > 0 ? h("Membership is recomputed for {gates} gates and {populations} populations drawn on channels this matrix compensates.", {
      gates: a.gateCount,
      populations: a.populationCount
    }) : h("No gate is drawn on a channel this matrix compensates.") }),
    a.leavingEmbedded.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-leaving", children: h("Leaving their own embedded matrix: {files}.", { files: a.leavingEmbedded.join(", ") }) }),
    !i && !k && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-lib-irreversible", children: h("The workspace as it stands cannot be saved, so Revert workspace cannot return to it afterwards; it returns to the last state that was saved or checkpointed.") }),
    k && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-error gl-comp-lib-uncovered", role: "alert", children: [
      /* @__PURE__ */ e.jsx("p", { children: h("These files cannot be compensated with this matrix, so it cannot be used for the workspace:") }),
      /* @__PURE__ */ e.jsx("ul", { children: a.uncovered.map((M) => /* @__PURE__ */ e.jsx("li", { children: M.wrongInstrument ? h("{file}: not a file of this instrument kind", { file: M.name }) : M.missingChannels.length > 0 ? h("{file}: lacks {channels}", { file: M.name, channels: M.missingChannels.join(", ") }) : h("{file}: {reason}", { file: M.name, reason: M.message ?? "" }) }, M.name)) }),
      /* @__PURE__ */ e.jsx("p", { children: h("Remove these files from the workspace, or choose a matrix that covers their channels.") })
    ] }),
    !k && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement", children: [
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "checkbox",
          checked: m,
          disabled: d,
          onChange: (M) => p(M.currentTarget.checked)
        }
      ),
      /* @__PURE__ */ e.jsx("span", { children: h("I agree that gate membership may change.") })
    ] }),
    N && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: N }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-modal-actions", children: [
      /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", disabled: d, onClick: c, children: h("Cancel") }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "gl-btn",
          disabled: k || !m || d || o,
          onClick: () => void y(),
          children: h(d ? "Compensating…" : t === void 0 ? "Use for the workspace" : "Make the copy and edit")
        }
      )
    ] })
  ] }) });
}
function Qn({
  value: n,
  onValueChange: t,
  scrubStep: a,
  className: i = "",
  disabled: o,
  min: l,
  max: c,
  step: h,
  title: m,
  onPointerDown: p,
  onPointerMove: d,
  onPointerUp: S,
  onPointerCancel: N,
  onLostPointerCapture: f,
  ...k
}) {
  const { t: y } = Oe(), M = A.useRef(null), [E, F] = A.useState(!1), P = (g) => {
    var v, O, D;
    ((v = M.current) == null ? void 0 : v.pointerId) === g.pointerId && (M.current = null, F(!1), (D = (O = g.currentTarget).hasPointerCapture) != null && D.call(O, g.pointerId) && g.currentTarget.releasePointerCapture(g.pointerId));
  };
  return /* @__PURE__ */ e.jsx(
    "input",
    {
      ...k,
      type: "number",
      className: `gl-scrubbable-number${E ? " is-scrubbing" : ""}${i ? ` ${i}` : ""}`,
      value: n,
      disabled: o,
      min: l,
      max: c,
      step: h,
      title: m ?? y("Type a value, use the arrows, or drag vertically to adjust"),
      onChange: (g) => t(g.currentTarget.value),
      onPointerDown: (g) => {
        var q, R;
        if (p == null || p(g), g.defaultPrevented || o || g.button !== 0) return;
        const v = g.currentTarget.getBoundingClientRect();
        if (g.clientX >= v.right - 18) return;
        const O = Number(n), D = (a ?? Number(h)) || 0.1;
        if (!Number.isFinite(O) || !(D > 0)) return;
        const $ = String(D), B = $.includes("e-") ? Number($.split("e-")[1]) : $.includes(".") ? $.split(".")[1].length : 0;
        M.current = {
          pointerId: g.pointerId,
          startY: g.clientY,
          startValue: O,
          step: D,
          decimals: B,
          lastSteps: 0
        }, (R = (q = g.currentTarget).setPointerCapture) == null || R.call(q, g.pointerId);
      },
      onPointerMove: (g) => {
        d == null || d(g);
        const v = M.current;
        if (!v || v.pointerId !== g.pointerId) return;
        const O = v.startY - g.clientY;
        if (Math.abs(O) < 3) return;
        const D = O > 0 ? Math.floor(O / 4) : Math.ceil(O / 4);
        if (D === v.lastSteps) return;
        let $ = v.startValue + D * v.step;
        const B = l === void 0 ? Number.NEGATIVE_INFINITY : Number(l), q = c === void 0 ? Number.POSITIVE_INFINITY : Number(c);
        Number.isFinite(B) && ($ = Math.max(B, $)), Number.isFinite(q) && ($ = Math.min(q, $)), M.current = { ...v, lastSteps: D }, F(!0), t($.toFixed(Math.min(10, v.decimals))), g.preventDefault();
      },
      onPointerUp: (g) => {
        S == null || S(g), P(g);
      },
      onPointerCancel: (g) => {
        N == null || N(g), P(g);
      },
      onLostPointerCapture: (g) => {
        var v;
        f == null || f(g), ((v = M.current) == null ? void 0 : v.pointerId) === g.pointerId && (M.current = null, F(!1));
      }
    }
  );
}
const ti = A.createContext(Qs), si = A.createContext(0.85), ii = A.createContext(1), To = "", Gt = [];
let _s = !1;
function xc(n) {
  const t = { cancelled: !1, run: n };
  Gt.push(t);
  const a = () => {
    if (_s) return;
    _s = !0;
    const i = () => {
      _s = !1;
      let l = Gt.shift();
      for (; l != null && l.cancelled; ) l = Gt.shift();
      l == null || l.run(), Gt.length > 0 && a();
    }, o = window;
    typeof o.requestIdleCallback == "function" ? o.requestIdleCallback(i, { timeout: 50 }) : typeof requestAnimationFrame == "function" ? requestAnimationFrame(i) : setTimeout(i, 0);
  };
  return a(), () => {
    t.cancelled = !0;
  };
}
function ts({
  title: n,
  panel: t,
  preview: a,
  sourceLabel: i,
  receiverLabel: o,
  minimumSize: l = 210,
  maximumSize: c = 420,
  densityColorCeiling: h,
  densitySmoothing: m,
  showZeroPile: p = !0
}) {
  const { t: d } = Oe(), S = A.useContext(ti), N = A.useContext(si), f = A.useContext(ii), k = A.useRef(null);
  A.useEffect(() => {
    const E = k.current;
    if (!E) return;
    let F = null, P = 0;
    const g = () => {
      var q;
      F = null;
      const D = ((q = E.parentElement) == null ? void 0 : q.clientWidth) ?? 230, $ = Math.max(l, Math.min(c, Math.floor(D)));
      if ($ === P && E.childElementCount > 0) return;
      P = $;
      const B = ei(m, $);
      es(E, {
        title: n,
        panel: t,
        preview: a,
        sourceLabel: i,
        receiverLabel: o,
        size: $,
        densityColorCeiling: h ?? ni(
          a,
          0.95,
          B,
          S
        ),
        densitySmoothingRadius: B,
        densityColorPower: S,
        pointAlpha: N,
        pointSize: f
      });
    }, v = () => {
      F !== null && cancelAnimationFrame(F), F = requestAnimationFrame(g);
    };
    v();
    const O = typeof ResizeObserver > "u" ? null : new ResizeObserver(v);
    return O == null || O.observe(E.parentElement ?? E), () => {
      O == null || O.disconnect(), F !== null && cancelAnimationFrame(F);
    };
  }, [h, S, m, c, l, t, N, f, a, o, i, n]);
  const y = (E) => a.eventCount > 0 ? `${(E / a.eventCount * 100).toFixed(1)}%` : "0.0%", M = t.zeroPile.source > 0 || t.zeroPile.receiver > 0 || t.zeroPile.corner > 0;
  return /* @__PURE__ */ e.jsxs("figure", { className: "gl-comp-biplot", "aria-label": d("{title} density biplot; {source} on x, {receiver} on y", {
    title: n,
    source: i,
    receiver: o
  }), children: [
    /* @__PURE__ */ e.jsx("div", { ref: k, className: "gl-comp-biplot-surface" }),
    p && M && /* @__PURE__ */ e.jsx("figcaption", { className: "gl-comp-zero-pile", children: d("Exact zero · source {source} · receiver {receiver} · both {both}", {
      source: y(t.zeroPile.source),
      receiver: y(t.zeroPile.receiver),
      both: y(t.zeroPile.corner)
    }) })
  ] });
}
function vc({
  title: n,
  preview: t,
  sourceLabel: a,
  receiverLabel: i,
  minimumSize: o,
  maximumSize: l,
  densityColorCeiling: c,
  densitySmoothing: h
}) {
  const { t: m } = Oe(), p = A.useContext(ti), d = A.useContext(si), S = A.useContext(ii), N = A.useRef(null);
  return A.useEffect(() => {
    const f = N.current;
    if (!f) return;
    let k = null, y = 0;
    const M = () => {
      var R;
      k = null;
      const P = ((R = f.parentElement) == null ? void 0 : R.clientWidth) ?? o, g = Math.max(o, Math.min(l, Math.floor(P)));
      if (g === y && f.dataset.cacheReady === "true") return;
      y = g, f.dataset.cacheReady = "false";
      const v = ei(h, g), O = c ?? ni(
        t,
        0.95,
        v,
        p
      );
      es(f, {
        title: n,
        panel: t.original,
        preview: t,
        sourceLabel: a,
        receiverLabel: i,
        size: g,
        densityColorCeiling: O,
        densitySmoothingRadius: v,
        densityColorPower: p,
        pointAlpha: d,
        pointSize: S,
        canvasScale: 2
      });
      const D = f.querySelector("canvas"), $ = f.querySelector("svg"), B = document.createElement("div");
      es(B, {
        title: n,
        panel: t.compensated,
        preview: t,
        sourceLabel: a,
        receiverLabel: i,
        size: g,
        densityColorCeiling: O,
        densitySmoothingRadius: v,
        densityColorPower: p,
        pointAlpha: d,
        pointSize: S,
        canvasScale: 2
      });
      const q = B.querySelector("canvas");
      !D || !q || !$ || (D.classList.add("gl-comp-cached-canvas", "is-original"), D.dataset.assayLayer = "original", q.classList.add("gl-comp-cached-canvas", "is-compensated"), q.dataset.assayLayer = "compensated", f.insertBefore(q, $), f.dataset.cacheReady = "true");
    }, E = () => {
      k == null || k(), k = xc(M);
    };
    E();
    const F = typeof ResizeObserver > "u" ? null : new ResizeObserver(E);
    return F == null || F.observe(f.parentElement ?? f), () => {
      F == null || F.disconnect(), k == null || k();
    };
  }, [c, p, h, l, o, d, S, t, i, a, n]), /* @__PURE__ */ e.jsx(
    "figure",
    {
      className: "gl-comp-biplot",
      "aria-label": m("Cached uncompensated and compensated density biplot; {source} on x, {receiver} on y", {
        source: a,
        receiver: i
      }),
      children: /* @__PURE__ */ e.jsx(
        "div",
        {
          ref: N,
          className: "gl-comp-biplot-surface gl-comp-cached-biplot",
          "data-cache-mode": "dual-canvas"
        }
      )
    }
  );
}
function Ao({
  preview: n,
  sourceLabel: t,
  receiverLabel: a,
  kind: i,
  densitySmoothing: o,
  compact: l = !1,
  compensatedTitle: c = "Compensated"
}) {
  const { t: h } = Oe(), m = n.eventCount > 0 ? n.original.zeroPile.receiver / n.eventCount * 100 : 0, p = n.eventCount > 0 ? n.compensated.zeroPile.receiver / n.eventCount * 100 : 0, d = p - m;
  return /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-biplot-comparison${l ? " is-compact" : ""}`, children: [
    !l && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-biplot-note", children: h("Same {events} events{sampled} · locked axes · off-scale events piled at edges · colour clipped at the 95th percentile of occupied density bins", {
      events: n.eventCount.toLocaleString(),
      sampled: n.totalEvents > n.eventCount ? h(" sampled from {total}", { total: n.totalEvents.toLocaleString() }) : ""
    }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-biplot-panels", children: [
      /* @__PURE__ */ e.jsx(
        ts,
        {
          title: h("Original"),
          panel: n.original,
          preview: n,
          sourceLabel: t,
          receiverLabel: a,
          densitySmoothing: o,
          showZeroPile: !l
        }
      ),
      /* @__PURE__ */ e.jsx(
        ts,
        {
          title: c,
          panel: n.compensated,
          preview: n,
          sourceLabel: t,
          receiverLabel: a,
          densitySmoothing: o,
          showZeroPile: !l
        }
      )
    ] }),
    !l && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-diagnostic-note", children: i === "cytof" ? /* @__PURE__ */ e.jsx(e.Fragment, { children: h("Receiver events at exact zero: {original}% → {compensated}% ({delta} percentage points). A rise can be consistent with NNLS over-subtraction, while a residual source-associated rise can be consistent with under-compensation. Neither is a verdict without a suitable negative/control population.", {
      original: m.toFixed(1),
      compensated: p.toFixed(1),
      delta: `${d >= 0 ? "+" : ""}${d.toFixed(1)}`
    }) }) : /* @__PURE__ */ e.jsx(e.Fragment, { children: h("Residual tilt can be consistent with under- or over-compensation, but spreading error and biological co-expression can produce similar shapes. Use the matched Original/{comparison} view as review evidence, not an automatic coefficient call.", {
      comparison: c
    }) }) }),
    !l && (n.evidence.status === "ready" ? /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-pair-evidence", "aria-label": h("Conservative residual evidence"), children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: h("Receiver-negative shift") }),
        /* @__PURE__ */ e.jsx("dd", { children: h("{value} MAD", { value: xe(n.evidence.normalizedNegativeShift ?? 0, 3) }) })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: h("Robust residual slope") }),
        /* @__PURE__ */ e.jsx("dd", { children: xe(n.evidence.residualSlope ?? 0, 4) })
      ] }),
      n.evidence.upperTailExcessMad !== null && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: h("Upper-tail departure") }),
        /* @__PURE__ */ e.jsx("dd", { children: h("{value} MAD", { value: xe(n.evidence.upperTailExcessMad, 3) }) })
      ] }),
      n.evidence.upperTailSlopeDeltaMad !== null && /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: h("Tail slope change") }),
        /* @__PURE__ */ e.jsx("dd", { children: h("{value} MAD", { value: xe(n.evidence.upperTailSlopeDeltaMad, 3) }) })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("dt", { children: h("Evidence groups") }),
        /* @__PURE__ */ e.jsx("dd", { children: h("{high} source-high · {low} source-low", {
          high: n.evidence.sourceHighEvents.toLocaleString(),
          low: n.evidence.sourceLowEvents.toLocaleString()
        }) })
      ] })
    ] }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-evidence-insufficient", children: h("Residual screening needs distinct source-low/source-high groups and enough receiver-negative events; this pair remains available for visual review.") }))
  ] });
}
function bc({
  matrixView: n,
  sourceChannels: t,
  receiverChannels: a,
  selectedSourceIndex: i,
  selectedReceiverIndex: o,
  stagedCoefficients: l,
  maximumAbsoluteOffDiagonal: c,
  onSelect: h
}) {
  const { t: m } = Oe(), p = 6, d = 74, S = 44, N = 10, f = a.length * p, k = t.length * p, y = d + f + d, M = S + k + N, E = A.useMemo(() => {
    const P = [];
    for (let g = 0; g < n.matrix.length; g++)
      for (let v = 0; v < n.matrix[g].length; v++) {
        const O = n.sourceAxisKeys[g], D = n.receiverAxisKeys[v], $ = `${O}${To}${D}`, B = l[$] ?? n.matrix[g][v], q = O === D;
        if (!q && (!Number.isFinite(B) || B === 0)) continue;
        const R = c > 0 && Number.isFinite(B) ? Math.min(1, Math.abs(B) / c) : 0, x = R > 0 ? 0.12 + 0.82 * Math.sqrt(R) : 0;
        P.push({
          sourceIndex: g,
          receiverIndex: v,
          pairKey: $,
          value: B,
          diagonal: q,
          fill: q ? "#cfd4db" : Number.isFinite(B) ? B < 0 ? `rgba(47,128,237,${x})` : `rgba(211,47,47,${x})` : "#ae3e3e"
        });
      }
    return P;
  }, [n, c, l]), F = (P) => {
    const g = P.currentTarget.getBoundingClientRect();
    if (!(g.width > 0) || !(g.height > 0)) return;
    const v = (P.clientX - g.left) * y / g.width, O = (P.clientY - g.top) * M / g.height, D = Math.floor((v - d) / p), $ = Math.floor((O - S) / p);
    $ < 0 || $ >= t.length || D < 0 || D >= a.length || n.sourceAxisKeys[$] === n.receiverAxisKeys[D] || h(`${n.sourceAxisKeys[$]}${To}${n.receiverAxisKeys[D]}`);
  };
  return /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-mini-matrix", "aria-labelledby": "comp-mini-matrix-heading", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-mini-matrix-head", children: [
      /* @__PURE__ */ e.jsx("strong", { id: "comp-mini-matrix-heading", children: m("Matrix map") }),
      /* @__PURE__ */ e.jsx("span", { children: m("Source ↓ · receiver → · click a cell") })
    ] }),
    /* @__PURE__ */ e.jsxs(
      "svg",
      {
        width: y,
        height: M,
        viewBox: `0 0 ${y} ${M}`,
        role: "img",
        "aria-label": m("Mini compensation matrix with {sources} source rows and {receivers} receiver columns", {
          sources: t.length,
          receivers: a.length
        }),
        onPointerDown: F,
        children: [
          /* @__PURE__ */ e.jsx("rect", { x: d, y: S, width: f, height: k, fill: "#f8fafc", stroke: "#aeb8c6", strokeWidth: "0.7" }),
          a.map((P, g) => /* @__PURE__ */ e.jsx(
            "text",
            {
              x: d + (g + 0.55) * p,
              y: S - 3,
              transform: `rotate(-58 ${d + (g + 0.55) * p} ${S - 3})`,
              textAnchor: "start",
              className: g === o ? "is-selected" : void 0,
              children: P.pnn
            },
            P.key
          )),
          t.map((P, g) => /* @__PURE__ */ e.jsx(
            "text",
            {
              x: d - 3,
              y: S + (g + 0.72) * p,
              textAnchor: "end",
              className: g === i ? "is-selected" : void 0,
              children: P.pnn
            },
            P.key
          )),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: d,
              y: S + i * p,
              width: f,
              height: p,
              fill: "rgba(47,128,237,0.08)",
              pointerEvents: "none"
            }
          ),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: d + o * p,
              y: S,
              width: p,
              height: k,
              fill: "rgba(47,128,237,0.08)",
              pointerEvents: "none"
            }
          ),
          E.map((P) => /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: d + P.receiverIndex * p,
              y: S + P.sourceIndex * p,
              width: p,
              height: p,
              fill: P.fill,
              pointerEvents: "none",
              children: /* @__PURE__ */ e.jsx("title", { children: P.diagonal ? m("{channel} · self", { channel: t[P.sourceIndex].combined }) : `${t[P.sourceIndex].combined} → ${a[P.receiverIndex].combined} · ${Ae(P.value)}` })
            },
            P.pairKey
          )),
          /* @__PURE__ */ e.jsx(
            "rect",
            {
              x: d + o * p,
              y: S + i * p,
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
function yc({
  dataset: n,
  pair: t,
  plotSize: a,
  densitySmoothing: i,
  flagged: o,
  selected: l,
  onSelect: c,
  onFlag: h
}) {
  const { t: m } = Oe(), p = A.useRef(null), [d, S] = A.useState(() => typeof IntersectionObserver > "u");
  A.useEffect(() => {
    const k = p.current;
    if (!k || typeof IntersectionObserver > "u") {
      S(!0);
      return;
    }
    const y = new IntersectionObserver(
      (M) => S(M.some((E) => E.isIntersecting)),
      { rootMargin: "450px 0px" }
    );
    return y.observe(k), () => y.disconnect();
  }, []);
  const N = A.useMemo(
    () => d ? ta(n, t.source.key, t.receiver.key) : null,
    [n, t.receiver.key, t.source.key, d]
  ), f = N != null && N.ready ? N.preview : null;
  return /* @__PURE__ */ e.jsxs(
    "article",
    {
      ref: p,
      className: `gl-comp-global-tile${l ? " is-selected" : ""}${o ? " is-flagged" : ""}`,
      "data-pair-key": t.pairKey,
      "data-event-signature": f == null ? void 0 : f.eventSignature,
      "data-x-range": f ? `${f.xRange[0]},${f.xRange[1]}` : void 0,
      "data-y-range": f ? `${f.yRange[0]},${f.yRange[1]}` : void 0,
      style: { width: a, height: a },
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-tile-head", children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              onClick: c,
              title: `${t.source.combined} → ${t.receiver.combined}`,
              "aria-label": m("Open details for {source} to {receiver}", {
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
          /* @__PURE__ */ e.jsx("label", { title: m("Keep this pair in Flagged"), children: /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              checked: o,
              "aria-label": m("Flag global inspector pair {source} to {receiver} for follow-up", {
                source: t.source.label,
                receiver: t.receiver.label
              }),
              onChange: (k) => h(k.currentTarget.checked)
            }
          ) })
        ] }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "gl-comp-global-plot-button",
            onClick: c,
            title: m("{source} → {receiver} · {interaction}matrix {coefficient}%", {
              source: t.source.combined,
              receiver: t.receiver.combined,
              interaction: t.interaction && t.interaction !== "other" ? `${t.interaction} · ` : "",
              coefficient: (t.coefficient * 100).toFixed(1)
            }),
            "aria-label": m("Open details for {source} to {receiver}; matrix coefficient {coefficient}%", {
              source: t.source.label,
              receiver: t.receiver.label,
              coefficient: (t.coefficient * 100).toFixed(1)
            }),
            children: /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-plot", style: { width: a, height: a }, children: f ? /* @__PURE__ */ e.jsx(
              vc,
              {
                title: "",
                preview: f,
                sourceLabel: t.source.label,
                receiverLabel: t.receiver.label,
                minimumSize: a,
                maximumSize: a,
                densitySmoothing: i
              }
            ) : N && !N.ready ? /* @__PURE__ */ e.jsx("span", { children: N.reason }) : /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true" }) })
          }
        )
      ]
    }
  );
}
function jc({
  stateKey: n,
  header: t,
  children: a
}) {
  const { t: i } = Oe(), [o, l] = Le(
    `compensation.${n}.globalInspectorLayer`,
    "compensated"
  );
  return /* @__PURE__ */ e.jsxs(
    "section",
    {
      className: "gl-comp-global-inspector",
      "aria-labelledby": "comp-global-inspector-heading",
      "data-inspector-layer": o,
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-head", children: [
          t,
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "gl-comp-layer-toggle",
              "aria-pressed": o === "compensated",
              "aria-label": i("Showing {shown} data; click to show {other} data", {
                shown: i(o === "original" ? "uncompensated" : "compensated"),
                other: i(o === "original" ? "compensated" : "uncompensated")
              }),
              title: i("Toggle every plot between uncompensated and compensated data without changing its frame"),
              onClick: () => l((c) => c === "original" ? "compensated" : "original"),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "gl-comp-layer-toggle-track", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx("i", {}) }),
                /* @__PURE__ */ e.jsx("span", { children: i(o === "original" ? "Uncompensated" : "Compensated") })
              ]
            }
          )
        ] }),
        a
      ]
    }
  );
}
const wc = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', Ds = 58 * Math.PI / 180, Fo = 54, Io = {
  view: { least: 12, budgeted: 38, most: 44, largest: 72, budget: 760 },
  inline: { least: 42, budgeted: 54, most: 64, largest: 96, budget: 960 }
}, Nc = 30, Cc = 16, Sc = {
  relevant: "Matrix-linked / relevant",
  nonzero: "Non-zero coefficients",
  physical: "Physical CyTOF relationships",
  flagged: "Flagged for follow-up",
  all: "All included pairs"
}, Mc = [
  { id: "matrices", label: "Matrices" },
  { id: "review", label: "Review" },
  { id: "display", label: "Display" }
];
function Ks({ label: n, text: t }) {
  return /* @__PURE__ */ e.jsx("span", { className: "gl-hint-icon gl-comp-pane-hint", role: "img", "aria-label": n, title: t, children: "?" });
}
function kc(n) {
  if (!n) return ["its channels do not map to the file"];
  if (n.ok) return ["not a valid spillover matrix"];
  const t = new Set(n.errors.map(({ code: i }) => i)), a = [];
  return t.has("negative-coefficient") && a.push("negative coefficients"), t.has("non-unit-diagonal") && a.push("diagonal not 1"), a.length > 0 ? a : ["not a valid spillover matrix"];
}
const Ec = [
  { id: "evidence", label: "Evidence" },
  { id: "review", label: "Review queue" }
], _e = "", Tc = 6e4, $o = 2500, Ro = 400, Ac = 2500, Lo = 15e3, Po = [2500, 5e3, 15e3, 5e4], Fc = 24, Oo = 4, _o = 624, Ic = Object.freeze({});
function $c(n) {
  if (!Number.isFinite(n)) return String(n);
  const t = n * 100;
  if (t === 0) return "0.0";
  const a = Math.abs(t), i = a >= 1 ? 1 : a >= 0.1 ? 2 : 3;
  return t.toFixed(i);
}
function zs(n) {
  return n.replace(/(?: · (?:edited|revised))+$/u, "");
}
function ss(n, t) {
  const a = n.index(t), i = a === void 0 ? void 0 : n.channels[a], o = (i == null ? void 0 : i.pnn) ?? t, l = n.labelForKey(t), c = ((i == null ? void 0 : i.label) ?? "").trim() || ((i == null ? void 0 : i.marker) ?? "").trim(), h = c && c !== o ? `${c} (${o})` : o;
  return { key: t, pnn: o, label: l, combined: h };
}
function Rc(n, t) {
  const a = n.channels.find((i) => i.pnn === t);
  return ((a == null ? void 0 : a.label) ?? "").trim() || ((a == null ? void 0 : a.marker) ?? "").trim();
}
function Ht(n, t) {
  const a = n.channels.find((i) => i.pnn === t);
  return ss(n, (a == null ? void 0 : a.key) ?? t);
}
function Lc(n, t) {
  return n === "cytof-spillover" && t === "nnls" ? "CyTOF NNLS" : "Flow linear inverse";
}
function Pc(n) {
  return n.replaceAll("-", " ");
}
function Zs(n) {
  if (n.length === 0) return 0;
  n.sort((a, i) => a - i);
  const t = Math.floor(n.length / 2);
  return n.length % 2 === 0 ? (n[t - 1] + n[t]) / 2 : n[t];
}
function Oc(n) {
  return Object.fromEntries(n.scientific.solverSettings.map(({ key: t, value: a }) => [t, a]));
}
function _c(n, t) {
  const a = Object.freeze({ ...n.scientific.matrix, matrix: t }), i = Oc(n);
  return n.scientific.kind === "flow-spillover" ? {
    kind: "flow-spillover",
    method: "matrix-inverse",
    solverVersion: n.scientific.solverVersion,
    solverSettings: {
      singularTolerance: Number(i.singularTolerance),
      conditionWarningThreshold: Number(i.conditionWarningThreshold)
    },
    matrix: a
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
    matrix: a,
    includedChannels: n.scientific.includedChannels
  };
}
function Do(n, t, a, i) {
  const o = n.scientific.matrix.sourceChannels.indexOf(t), l = n.scientific.matrix.receiverChannels.indexOf(a);
  if (o < 0 || l < 0)
    throw new Error("The selected coefficient is absent from the installed profile axes.");
  return Object.freeze(n.scientific.matrix.matrix.map(
    (c, h) => Object.freeze(c.map((m, p) => h === o && p === l ? i : m))
  ));
}
function Dc(n, t, a) {
  var c;
  if (!n) return null;
  const i = n.scientific.matrix.sourceChannels.indexOf(t), o = n.scientific.matrix.receiverChannels.indexOf(a);
  if (i < 0 || o < 0) return null;
  const l = (c = n.scientific.matrix.matrix[i]) == null ? void 0 : c[o];
  return Number.isFinite(l) ? l : null;
}
function Ko(n, t, a) {
  const i = Math.max(Math.abs(n), Math.abs(t), 1e-3);
  return Object.freeze(a === "cytof" ? { lower: 0, upper: Math.max(n + i, i * 2) } : { lower: n - i, upper: n + i });
}
function Kc(n, t) {
  const a = (t - n) / 3;
  return Object.freeze([n, n + a, n + 2 * a, t]);
}
function zc(n, t) {
  return n.length === t.length && n.every((a, i) => {
    var o;
    return a.length === ((o = t[i]) == null ? void 0 : o.length) && a.every((l, c) => l === t[i][c]);
  });
}
function Uc(n, t) {
  if (n.compensatedLayerStatus().state !== "ready" || t.length === 0 || n.fcs.nEvents === 0) return null;
  const i = t.flatMap((S) => {
    const N = n.channels.findIndex((f) => f.pnn === S);
    return N < 0 ? [] : [N];
  });
  if (i.length === 0) return null;
  const o = Math.min(2048, n.fcs.nEvents), l = [];
  let c = 0, h = 0, m = 0, p = "", d = -1;
  for (const S of i) {
    const N = n.originalColumnData(S), f = n.compensatedColumnData(S), k = [];
    for (let M = 0; M < o; M++) {
      const E = o === 1 ? 0 : Math.floor(M * (n.fcs.nEvents - 1) / (o - 1)), F = N[E], P = f[E], g = Math.abs(P - F);
      k.push(g), l.push(g), g > Math.max(1e-6, Math.abs(F) * 1e-6) && c++, F < 0 && P === 0 && m++, h = Math.max(h, g);
    }
    const y = Zs(k);
    y > d && (d = y, p = ss(n, n.channels[S].key).combined);
  }
  return {
    previewEvents: o,
    comparedValues: l.length,
    changedValues: c,
    medianAbsoluteDelta: Zs(l),
    maxAbsoluteDelta: h,
    zeroedNegativeValues: m,
    mostChangedChannel: p,
    mostChangedChannelMedianDelta: Math.max(0, d)
  };
}
function Bc(n, t) {
  return n.origin.type === "uploaded" ? n.origin.fileName : n.origin.type === "embedded-fcs" ? `${n.origin.fileName} · ${t("embedded FCS")}` : n.origin.type === "manual" ? t("set by hand, from an empty matrix") : n.origin.type === "calculated" ? t("calculated from single-stained controls") : `${n.origin.presetId} · ${t("bundled preset")} ${n.origin.presetVersion}`;
}
function Vc(n) {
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
  }, a = Us(
    t.input,
    "cytof-spillover"
  );
  return a.ok ? {
    draft: {
      fileName: n.name,
      source: "host",
      parsed: t,
      matrix: a.value,
      validationWarnings: a.warnings
    },
    error: null
  } : {
    draft: null,
    error: `The SCE spillover matrix is invalid. ${a.errors.map(({ message: i }) => i).join(" ")}`
  };
}
function Wc({
  sample: n,
  sampleName: t = "sample.fcs",
  hostedCompensationMatrix: a = null,
  compensationOn: i,
  onApplyProfile: o,
  otherEmbeddedLayerFiles: l = [],
  onRemoveProfile: c,
  existingHostAssays: h = [],
  onAdoptExistingAssay: m,
  onCancelApply: p,
  hasExistingGates: d = !1,
  applyStatus: S = null,
  installedProfile: N = null,
  applyTargetCount: f = 1,
  applyTargetEventCount: k,
  applyWorkerCount: y,
  applyWorkerLimit: M,
  onApplyWorkerCountChange: E,
  installedBaselineProfile: F = null,
  reviewPopulations: P = [],
  reviewPopulationMasks: g = Ic,
  onPreviewCompensationCandidate: v,
  onSolveCompensationSweep: O,
  onCancelCompensationSweep: D,
  onSuspendBackgroundWork: $,
  visible: B = !0,
  stateKey: q,
  densityColorPower: R = Qs,
  channelLabelMode: x = "marker",
  onDensityColorPowerChange: U = () => {
  },
  matrices: W,
  onApplyRevision: G
}) {
  var Ki, zi;
  const { t: r } = Oe(), le = Sr("compensation"), ee = n.compensatedLayerStatus(), ce = ee.state === "missing" ? null : ee.metadata, _ = (ce == null ? void 0 : ce.runtimeIdentity) === "profile" ? ce : null, C = (N == null ? void 0 : N.profileId) === (_ == null ? void 0 : _.profileId) ? N : null, H = !_ && n.instrument === "flow" ? n.spillover : null, V = (a == null ? void 0 : a.kind) === "flow-spillover" ? a : null, Q = A.useMemo(
    () => Vc(a),
    [a]
  ), [ie, ne] = Le(
    `compensation.${q}.selectedPair`,
    null
  ), [ve, Z] = A.useState(null), [L, se] = Le(
    `compensation.${q}.openDrawers`,
    { evidence: !1, review: !1 }
  ), [ge, Fe] = Le(
    "compensation.inspectorWidth",
    _o
  ), [be, ln] = Le(
    `compensation.${q}.workspaceView`,
    "matrix"
  ), [nn, jt] = Le(
    `compensation.${q}.globalPairFilter`,
    "relevant"
  ), [ua, ha] = Le(
    `compensation.${q}.globalLayout`,
    null
  ), [ma, pa] = Le(
    "compensation.globalPlotSize.v5",
    160
  ), [fa, ga] = Le(
    "compensation.densitySmoothing.v3",
    6
  ), [xa, va] = Le(
    "compensation.pointAlpha.v1",
    0.85
  ), [ba, ya] = Le(
    "compensation.pointSize.v1",
    1
  ), [oi, ja] = Le(
    "compensation.paneSection.v1",
    "matrices"
  ), [as, wa] = Le(
    "compensation.pairPreviewEventLimit.v1",
    Lo
  ), [nt, ai] = A.useState(""), [tt, rs] = A.useState(!1), [ls, ri] = A.useState(null), [_n, cs] = Le(
    `compensation.${q}.reviewPopulation`,
    "all"
  ), [wt, Na] = Le(
    `compensation.${q}.flaggedPairs`,
    []
  ), [cn, Ca] = Le(
    `compensation.${q}.evidenceMode`,
    "biological"
  ), [Sa, Ma] = Le(
    `compensation.${q}.sweepBounds`,
    {}
  ), [ds, us] = Le(
    `compensation.${q}.sweepWorkers`,
    2
  ), [Xe, li] = A.useState(""), [We, hs] = A.useState(""), [ka, ms] = A.useState(0), [Ea, Ta] = A.useState(0), [ue, Nt] = A.useState({}), [Aa, Dn] = A.useState({}), [dn, Mn] = A.useState({ state: "idle" }), [Fa, xn] = A.useState({}), [Ia, kn] = A.useState({}), [ze, Kn] = A.useState(null), [$a, st] = A.useState(null), [Ie, zn] = A.useState(null), [ci, De] = A.useState(null), [Ct, ps] = A.useState(""), [Ra, di] = A.useState(!1), [La, ui] = A.useState(!1), Ye = A.useRef(0), Un = A.useRef(0), [hi, he] = A.useState(null), [fs, gs] = A.useState(!1), [mi, $e] = A.useState(!1), [me, St] = A.useState(
    () => Q.draft
  ), [it, vn] = A.useState(
    () => {
      var b;
      const s = ((b = Q.draft) == null ? void 0 : b.matrix.receiverChannels) ?? [], u = /* @__PURE__ */ new Map();
      for (const w of n.channels) {
        const T = w.pnn.trim().normalize("NFC");
        u.set(T, (u.get(T) ?? 0) + 1);
      }
      return new Set(s.filter((w) => u.get(w) === 1));
    }
  ), [pi, bn] = A.useState(
    () => Q.error
  ), [qe, un] = A.useState(!1), [Mt, fi] = A.useState(!1), [kt, gi] = A.useState(
    () => {
      var s;
      return ((s = h[0]) == null ? void 0 : s.id) ?? "";
    }
  ), [xs, Et] = A.useState(!1), [Tt, Ke] = A.useState(null), [Pa, tn] = A.useState(!1), [Oa, hn] = A.useState(null), Ze = A.useRef(!1), xi = A.useRef(null), vi = A.useRef(null), En = A.useRef(null), [At, _a] = A.useState(null), [vs, bi] = A.useState(null), [bs, yi] = A.useState("fit");
  A.useEffect(() => {
    if (!At || typeof ResizeObserver > "u") {
      bi(null);
      return;
    }
    const s = () => {
      const { width: b, height: w } = At.getBoundingClientRect();
      bi((T) => {
        if (b <= 0 || w <= 0) return null;
        const I = { width: Math.round(b), height: Math.round(w) };
        return T && T.width === I.width && T.height === I.height ? T : I;
      });
    };
    s();
    const u = new ResizeObserver(s);
    return u.observe(At), () => u.disconnect();
  }, [At]);
  const te = Pa || S !== null, yn = Math.max(0, Math.floor(f)), Da = Math.max(
    0,
    Math.floor(k ?? n.fcs.nEvents)
  ), jn = h.find(
    ({ id: s }) => s === kt
  ) ?? h[0] ?? null;
  A.useEffect(() => {
    var s;
    kt && h.some(({ id: u }) => u === kt) || (gi(((s = h[0]) == null ? void 0 : s.id) ?? ""), Et(!1));
  }, [h, kt]);
  const Ne = S ?? (Tt ? {
    phase: "applying",
    profileName: Oa ?? (me == null ? void 0 : me.fileName) ?? "Compensation",
    fraction: Tt.fraction,
    processedEvents: Tt.processedEvents,
    totalEvents: Tt.totalEvents
  } : null);
  A.useEffect(() => {
    B || (Un.current++, Ye.current++, Mn({ state: "idle" }), zn(null), Kn(null), $ == null || $());
  }, [$, B]);
  const ys = A.useMemo(
    () => n.channels.map(({ pnn: s, columnIndex: u }) => ({ pnn: s, columnIndex: u })),
    [n]
  ), Re = A.useMemo(() => {
    if (!H) return null;
    const s = H.channels.map((T) => {
      const I = n.index(T);
      return I === void 0 ? null : n.channels[I].pnn;
    });
    if (s.some((T) => T === null))
      return {
        validation: null,
        error: "The embedded matrix could not be mapped back to exact FCS channel identities.",
        keyword: void 0,
        roundedCoefficients: 0
      };
    const { validation: u, roundedCoefficients: b } = Mr({
      sourceChannels: s,
      receiverChannels: s,
      matrix: H.matrix
    }), w = ["$SPILLOVER", "$SPILL", "SPILL"].find((T) => typeof n.fcs.keywords[T] == "string");
    return {
      validation: u,
      error: u.ok ? null : `The embedded compensation matrix cannot be applied or edited. ${u.errors.map(({ message: T }) => T).join(" ")}`,
      keyword: w,
      roundedCoefficients: b
    };
  }, [n, H]), de = _n === "all" ? null : P.find(({ id: s }) => s === _n) ?? null, Ce = de ? g[de.id] ?? null : null, Se = Ce ? (de == null ? void 0 : de.eventCount) ?? 0 : n.fcs.nEvents, Ft = as === "all" ? "all" : Po.includes(Number(as)) ? Number(as) : Lo, ot = A.useMemo(
    () => Sn(
      n.fcs.nEvents,
      Ft === "all" ? Math.max(1, n.fcs.nEvents) : Ft,
      Ce
    ),
    [Ft, Se, Ce, n]
  ), at = A.useMemo(
    () => Sn(n.fcs.nEvents, 2048, Ce),
    [Ce, n]
  ), js = A.useMemo(
    () => Sn(
      n.fcs.nEvents,
      Ac,
      Ce
    ),
    [Ce, n]
  );
  A.useEffect(() => {
    _n !== "all" && !P.some(({ id: s }) => s === _n) && cs("all");
  }, [_n, P, cs]), A.useEffect(() => {
    Ye.current++, D == null || D(), xn({}), kn({}), Kn(null), zn(null), De(null);
  }, [_n, Ce, D]);
  const Me = A.useMemo(() => me ? kr({
    kind: "cytof-spillover",
    matrix: me.matrix,
    sampleChannels: ys,
    includedChannels: Array.from(it)
  }) : null, [me, it, ys, x]), j = A.useMemo(() => {
    var u;
    if (H) {
      const b = n.spilloverOrigin, w = b.kind === "external" ? b : null;
      return {
        sourceAxisKeys: H.channels,
        receiverAxisKeys: H.channels,
        sourceChannels: H.channels.map((T) => ss(n, T)),
        receiverChannels: H.channels.map((T) => ss(n, T)),
        matrix: H.matrix,
        kind: "flow",
        title: V ? "SCE spillover matrix" : w ? `Compensation matrix from ${w.label}` : "Embedded compensation matrix",
        subtitle: "Source rows ↓ · Receiver columns → · values are spillover percentages",
        coefficientNote: w ? "This FCS carries no spillover matrix of its own; these coefficients came from the imported FlowJo workspace and are applied unchanged." + (w.droppedChannels.length ? ` ${w.droppedChannels.length} of its parameter(s) are not in this file (${w.droppedChannels.join(", ")}) and were left out, which changes the result for the channels they spill into.` : "") : "Applying the embedded matrix leaves its coefficients unchanged." + (b.kind === "fcs" && ((u = b.droppedChannels) != null && u.length) ? ` ${b.droppedChannels.length} of its parameter(s) are not among this file's channels (${b.droppedChannels.join(", ")}) and were left out, which changes the result for the channels they spill into.` : "")
      };
    }
    if (!C || !_) return null;
    const s = C.scientific.kind === "cytof-spillover" ? Ur(C.scientific.matrix) : C.scientific.matrix;
    return s.matrix.length !== s.sourceChannels.length || s.matrix.some((b) => !b || b.length !== s.receiverChannels.length) ? null : {
      sourceAxisKeys: s.sourceChannels,
      receiverAxisKeys: s.receiverChannels,
      sourceChannels: s.sourceChannels.map((b) => Ht(n, b)),
      receiverChannels: s.receiverChannels.map((b) => Ht(n, b)),
      matrix: s.matrix,
      kind: C.scientific.kind === "cytof-spillover" ? "cytof" : "flow",
      title: C.scientific.kind === "cytof-spillover" ? "Uploaded spill matrix" : "Applied compensation matrix",
      subtitle: C.scientific.kind === "cytof-spillover" ? r("{sources} source rows ↓ · {receivers} receiver columns → · isotope-mass order", {
        sources: s.sourceChannels.length,
        receivers: s.receiverChannels.length
      }) : "Source rows ↓ · Receiver columns → · exact installed coefficients",
      coefficientNote: C.scientific.kind === "cytof-spillover" ? "This is the exact uploaded matrix. The NNLS solve uses its selected, matched channels; original measurements remain stored separately." : "This is the exact installed matrix. Original measurements remain stored separately."
    };
  }, [V, _, C, n, H, r, x]), Pe = ua ?? (j && j.sourceAxisKeys.length <= Cc ? "matrix" : "compact"), je = (j == null ? void 0 : j.sourceChannels) ?? [], ke = (j == null ? void 0 : j.receiverChannels) ?? [];
  A.useEffect(() => {
    us((s) => Math.max(1, Math.min(Oo, Math.round(s) || 1)));
  }, [us]);
  const It = ve ?? ie, ws = A.useMemo(() => {
    if (!j || !ie) return !1;
    const [s, u] = ie.split(_e);
    return s !== u && j.sourceAxisKeys.includes(s) && j.receiverAxisKeys.includes(u);
  }, [j, ie]), z = A.useMemo(() => {
    if (!j || !It) return null;
    const [s, u] = It.split(_e), b = j.sourceAxisKeys.indexOf(s), w = j.receiverAxisKeys.indexOf(u);
    return b < 0 || w < 0 || j.sourceAxisKeys[b] === j.receiverAxisKeys[w] ? null : {
      pairKey: It,
      sourceIndex: b,
      receiverIndex: w,
      source: je[b],
      receiver: ke[w],
      value: j.matrix[b][w],
      interaction: j.kind === "cytof" ? Jn(
        j.sourceAxisKeys[b],
        j.receiverAxisKeys[w]
      ) : null
    };
  }, [It, j, ke, je]);
  A.useEffect(() => {
    if (!z) {
      ps("");
      return;
    }
    const s = ue[z.pairKey];
    ps(xe((s ?? z.value) * 100, 6));
  }, [z == null ? void 0 : z.pairKey, z == null ? void 0 : z.value, ue]);
  const Ue = A.useMemo(() => z ? Ls(
    n,
    z.source.key,
    z.receiver.key,
    {
      eventMask: Ce,
      fixedEventIndices: ot,
      eligibleEventCount: Se
    }
  ) : null, [i, ee.state, ot, Se, Ce, n, z]), Ge = A.useMemo(() => {
    if (!j || j.kind === "cytof" || ee.state !== "ready")
      return { candidateCount: 0, screenedCount: 0, evaluableCount: 0, items: [] };
    const s = [];
    for (let T = 0; T < j.matrix.length; T++)
      for (let I = 0; I < j.matrix[T].length; I++) {
        const K = j.sourceAxisKeys[T], X = j.receiverAxisKeys[I];
        if (K === X) continue;
        const Y = j.matrix[T][I];
        if (!Number.isFinite(Y)) continue;
        const J = null;
        Y === 0 && cn === "biological" || s.push({
          sourceIndex: T,
          receiverIndex: I,
          pairKey: `${K}${_e}${X}`,
          source: je[T],
          receiver: ke[I],
          coefficient: Y,
          interaction: J,
          physicalPrior: 0
        });
      }
    s.sort((T, I) => I.physicalPrior - T.physicalPrior || Math.abs(I.coefficient) - Math.abs(T.coefficient));
    const u = s.slice(0, 240), b = u.flatMap((T) => {
      const I = Ls(
        n,
        T.source.key,
        T.receiver.key,
        {
          eventMask: Ce,
          fixedEventIndices: at,
          eligibleEventCount: Se
        }
      );
      return I.ready ? [{ ...T, evidence: I.preview.evidence }] : [];
    }), w = Zr(
      b.map(({ coefficient: T, physicalPrior: I, evidence: K }) => ({ coefficient: T, physicalPrior: I, evidence: K })),
      j.kind,
      cn
    ).map(({ index: T, relativePriority: I }) => ({ ...b[T], relativePriority: I }));
    return {
      candidateCount: s.length,
      screenedCount: u.length,
      evaluableCount: b.length,
      items: w.slice(0, 8)
    };
  }, [ka, cn, ee.state, j, ke, at, Se, Ce, n, je]), Ee = A.useMemo(() => new Set(
    C ? C.scientific.kind === "flow-spillover" ? C.scientific.matrix.receiverChannels : C.scientific.includedChannels : []
  ), [C]), pe = A.useMemo(() => j ? Tl(
    n,
    Array.from(/* @__PURE__ */ new Set([
      ...j.sourceAxisKeys,
      ...j.receiverAxisKeys
    ])),
    {
      eventMask: Ce,
      fixedEventIndices: js,
      eligibleEventCount: Se
    }
  ) : null, [
    i,
    js,
    ee.state,
    j,
    Se,
    Ce,
    n
  ]);
  A.useEffect(() => {
    if (!j || Ee.size === 0) return;
    const s = Ee.has(Xe) ? Xe : j.sourceAxisKeys.find((b) => Ee.has(b)) ?? "", u = Ee.has(We) && We !== s ? We : j.receiverAxisKeys.find((b) => b !== s && Ee.has(b)) ?? "";
    s !== Xe && li(s), u !== We && hs(u);
  }, [Ee, We, Xe, j]);
  const Bn = A.useMemo(() => new Set(wt), [wt]), Ns = A.useMemo(() => {
    var b;
    if (!j) return [];
    const s = [], u = Ee.size > 0;
    for (let w = 0; w < j.sourceAxisKeys.length; w++) {
      const T = j.sourceAxisKeys[w];
      if (!(u && !Ee.has(T)))
        for (let I = 0; I < j.receiverAxisKeys.length; I++) {
          const K = j.receiverAxisKeys[I];
          if (T === K || u && !Ee.has(K)) continue;
          const X = (b = j.matrix[w]) == null ? void 0 : b[I];
          if (!Number.isFinite(X)) continue;
          const Y = je[w], J = ke[I];
          if (!Y || !J || pe != null && pe.ready && (!pe.dataset.channels.has(Y.key) || !pe.dataset.channels.has(J.key))) continue;
          const ae = j.kind === "cytof" ? Jn(T, K) : null, fe = ae !== null && ae !== "self" && ae !== "other";
          s.push({
            sourceIndex: w,
            receiverIndex: I,
            pairKey: `${T}${_e}${K}`,
            source: Y,
            receiver: J,
            coefficient: X,
            interaction: ae,
            physicalPrior: fe ? 1 : 0
          });
        }
    }
    return s;
  }, [pe, Ee, j, ke, je]), He = A.useMemo(() => {
    const s = nt.trim().toLocaleLowerCase();
    return Ns.filter((u) => {
      const b = Math.abs(u.coefficient) > 1e-12, w = u.physicalPrior > 0;
      return nn === "all" || nn === "relevant" && (b || w) || nn === "nonzero" && b || nn === "physical" && w || nn === "flagged" && Bn.has(u.pairKey) ? s ? `${u.source.combined} ${u.receiver.combined}`.toLocaleLowerCase().includes(s) : !0 : !1;
    });
  }, [Bn, Ns, nn, nt]);
  A.useEffect(() => {
    var u;
    if (!ls || be !== "global") return;
    const s = [...((u = En.current) == null ? void 0 : u.querySelectorAll(".gl-comp-global-tile")) ?? []].find((b) => b.dataset.pairKey === ls);
    s && (s.scrollIntoView({ block: "center", inline: "center" }), ri(null));
  }, [tt, Pe, ls, He, be]);
  const Cs = A.useMemo(() => {
    if (Pe === "compact" || Pe === "matrix") return [];
    const s = /* @__PURE__ */ new Map();
    for (const u of He) {
      const b = Pe === "source" ? u.source : u.receiver, w = s.get(b.key);
      w ? w.pairs.push(u) : s.set(b.key, { channel: b, pairs: [u] });
    }
    return [...s.values()];
  }, [Pe, He]), Ka = A.useMemo(() => {
    const s = /* @__PURE__ */ new Map();
    if (Pe !== "matrix") return s;
    for (const u of He) s.set(`${u.sourceIndex}:${u.receiverIndex}`, u);
    return s;
  }, [Pe, He]), ji = A.useMemo(
    () => Pe === "compact" ? He : Pe === "matrix" ? [...He].sort((s, u) => s.sourceIndex - u.sourceIndex || s.receiverIndex - u.receiverIndex) : Cs.flatMap((s) => s.pairs),
    [Cs, Pe, He]
  ), wi = `${r(Sc[nn])}${nt.trim() ? r(" · search “{query}”", { query: nt.trim() }) : ""}`, rt = Math.max(120, Math.min(220, Math.round(ma) || 120)), Ni = A.useRef(null), [Ci, Si] = A.useState(0);
  A.useEffect(() => {
    const s = Ni.current;
    if (!s || Pe !== "matrix" || typeof ResizeObserver > "u") return;
    const u = new ResizeObserver(() => Si(s.clientWidth));
    return u.observe(s), Si(s.clientWidth), () => u.disconnect();
  }, [Pe, be, pe == null ? void 0 : pe.ready]);
  const Mi = (j == null ? void 0 : j.receiverChannels.length) ?? 0, Ss = Mi > 0 && Ci > 0 ? Math.max(120, Math.min(rt, Math.floor((Ci - 92 - 12) / Mi))) : rt, wn = Math.max(1, Math.min(10, Math.round(fa) || 6)), $t = Math.max(0.1, Math.min(1, Number(xa) || 0.85)), Rt = Math.max(0.3, Math.min(3, Number(ba) || 1)), ye = A.useMemo(() => !C || !j || ee.state !== "ready" ? [] : wt.flatMap((s) => {
    const [u, b] = s.split(_e), w = j.sourceAxisKeys.indexOf(u), T = j.receiverAxisKeys.indexOf(b);
    if (w < 0 || T < 0 || u === b || !Ee.has(u) || !Ee.has(b)) return [];
    const I = Ls(
      n,
      je[w].key,
      ke[T].key,
      {
        eventMask: Ce,
        fixedEventIndices: at,
        eligibleEventCount: Se
      }
    );
    if (!I.ready) return [];
    const K = Ge.items.find((X) => X.pairKey === s);
    return [{
      sourceIndex: w,
      receiverIndex: T,
      pairKey: s,
      source: je[w],
      receiver: ke[T],
      coefficient: j.matrix[w][T],
      interaction: j.kind === "cytof" ? Jn(u, b) : null,
      physicalPrior: j.kind === "cytof" && Jn(u, b) !== "other" ? 1 : 0,
      evidence: I.preview.evidence,
      relativePriority: (K == null ? void 0 : K.relativePriority) ?? 0
    }];
  }), [wt, Ee, ee.state, j, C, ke, Ge.items, at, Se, Ce, n, je]), sn = ye, ki = A.useMemo(() => {
    if (!C) return 0.01;
    const s = [];
    for (let u = 0; u < C.scientific.matrix.matrix.length; u++) {
      const b = C.scientific.matrix.sourceChannels[u];
      for (let w = 0; w < C.scientific.matrix.matrix[u].length; w++) {
        if (b === C.scientific.matrix.receiverChannels[w]) continue;
        const T = Math.abs(C.scientific.matrix.matrix[u][w]);
        Number.isFinite(T) && T > 1e-12 && s.push(T);
      }
    }
    return s.length > 0 ? Zs(s) : 0.01;
  }, [C]), Ms = (s, u) => {
    const b = Sa[s];
    if (b) return b;
    const w = Ko(u, ki, (j == null ? void 0 : j.kind) ?? "flow");
    return {
      lowerPercent: xe(w.lower * 100, 5),
      upperPercent: xe(w.upper * 100, 5)
    };
  }, lt = (s, u) => {
    const b = Ms(s, u), w = Number(b.lowerPercent) / 100, T = Number(b.upperPercent) / 100;
    return !Number.isFinite(w) || !Number.isFinite(T) ? { lower: w, upper: T, error: "Enter finite lower and upper sweep bounds." } : (j == null ? void 0 : j.kind) === "cytof" && w < 0 ? { lower: w, upper: T, error: "CyTOF NNLS sweep bounds cannot be negative." } : T > w ? { lower: w, upper: T, error: null } : { lower: w, upper: T, error: "The upper sweep bound must be greater than the lower bound." };
  }, Lt = (s, u, b, w) => {
    Ma((T) => ({
      ...T,
      [s]: {
        ...T[s] ?? (() => {
          const I = Ko(u, ki, (j == null ? void 0 : j.kind) ?? "flow");
          return {
            lowerPercent: xe(I.lower * 100, 5),
            upperPercent: xe(I.upper * 100, 5)
          };
        })(),
        [b]: w
      }
    })), xn((T) => {
      if (!(s in T)) return T;
      const I = { ...T };
      return delete I[s], I;
    }), kn((T) => {
      if (!(s in T)) return T;
      const I = { ...T };
      return delete I[s], I;
    });
  }, ct = (s, u) => {
    Na((b) => u ? b.includes(s) ? b : [...b, s] : b.filter((w) => w !== s)), u ? (ne(s), st(s)) : (xn((b) => {
      if (!(s in b)) return b;
      const w = { ...b };
      return delete w[s], w;
    }), kn((b) => {
      if (!(s in b)) return b;
      const w = { ...b };
      return delete w[s], w;
    }));
  }, za = () => {
    if (!j || !Xe || !We || Xe === We) return;
    if (!Ee.has(Xe) || !Ee.has(We)) {
      De("Both channels must be included in the installed compensation solve.");
      return;
    }
    const s = `${Xe}${_e}${We}`;
    ct(s, !0), De(null);
  }, ks = sn.reduce((s, u) => s + (lt(u.pairKey, u.coefficient).error ? 1 : 0), 0), mn = A.useMemo(() => {
    if (!C) return null;
    const s = C.scientific.matrix.matrix.map((u) => Array.from(u));
    for (const [u, b] of Object.entries(ue)) {
      const [w, T] = u.split(_e), I = C.scientific.matrix.sourceChannels.indexOf(w), K = C.scientific.matrix.receiverChannels.indexOf(T);
      I >= 0 && K >= 0 && (s[I][K] = b);
    }
    return Object.freeze(s.map((u) => Object.freeze(u)));
  }, [C, ue]), Ua = A.useMemo(
    () => Sn(n.fcs.nEvents, Tc, Ce),
    [Ce, n]
  ), Es = A.useMemo(() => {
    if (!C || C.scientific.kind !== "cytof-spillover" || !mn) return null;
    const { sourceChannels: s, receiverChannels: u } = C.scientific.matrix, b = C.scientific.includedChannels, w = b.map((T, I) => {
      const K = s.indexOf(T);
      return Object.freeze(b.map((X, Y) => {
        if (I === Y) return 1;
        const J = u.indexOf(X);
        return K < 0 || J < 0 ? 0 : mn[K][J];
      }));
    });
    return { sourceChannels: b, receiverChannels: b, matrix: Object.freeze(w) };
  }, [C, mn]), Tn = Sl({
    enabled: B && be === "screen",
    sample: n,
    eventIndices: Ua,
    matrix: Es,
    revision: Ea
  }), Ei = A.useMemo(
    () => {
      var s;
      return ((s = Tn.result) == null ? void 0 : s.pairs.filter(({ verdict: u }) => u === "above-data" || u === "below-floor").length) ?? 0;
    },
    [Tn.result]
  );
  A.useEffect(() => {
    const s = Object.keys(ue).length;
    if (!B || s === 0 || !C || C.scientific.kind !== "flow-spillover" || ee.state !== "ready" || !mn || !z || !v) {
      Un.current++, Mn({ state: "idle" });
      return;
    }
    const u = ot;
    if (u.length === 0) {
      Mn({
        state: "error",
        pairKey: z.pairKey,
        message: r("The selected review population contains no events.")
      });
      return;
    }
    const b = ++Un.current, w = z.pairKey;
    Mn((I) => ({
      state: "updating",
      pairKey: w,
      ...(I.state === "ready" || I.state === "updating") && I.pairKey === w && I.preview ? { preview: I.preview } : {}
    }));
    const T = window.setTimeout(() => {
      v(
        C,
        u,
        mn
      ).then((I) => {
        if (Un.current !== b) return;
        const K = I.sourceChannels.indexOf(z.source.pnn), X = I.sourceChannels.indexOf(z.receiver.pnn);
        if (K < 0 || X < 0)
          throw new Error(r("The preview result did not contain the selected flow channels."));
        const Y = Ps(
          n,
          z.source.pnn,
          z.receiver.pnn,
          u,
          I.candidateColumns[K],
          I.candidateColumns[X],
          { totalEvents: Se }
        );
        if (!Y.ready) throw new Error(Y.reason);
        Mn({
          state: "ready",
          pairKey: w,
          preview: Y.preview
        });
      }).catch((I) => {
        if (Un.current !== b) return;
        const K = I instanceof Error ? I.message : String(I);
        /cancel|supersed|stale/i.test(K) || Mn({ state: "error", pairKey: w, message: K });
      });
    }, 90);
    return () => window.clearTimeout(T);
  }, [
    ee.state,
    v,
    C,
    ot,
    Se,
    n,
    n.dataRevision,
    n.displayTransformContextKey,
    n.layerRevision,
    z,
    ue,
    r,
    B,
    mn
  ]);
  const Pt = A.useMemo(() => {
    if (!j) return null;
    const s = (u) => {
      if (!H) return u;
      const b = n.index(u);
      return b === void 0 ? u : n.channels[b].pnn;
    };
    return {
      sourceChannels: j.sourceAxisKeys.map(s),
      receiverChannels: j.receiverAxisKeys.map(s)
    };
  }, [j, H, n]), Ba = A.useMemo(() => !j || !Pt || Object.keys(ue).length === 0 ? null : {
    ...Pt,
    matrix: j.matrix.map(
      (s, u) => s.map((b, w) => {
        const T = `${j.sourceAxisKeys[u]}${_e}${j.receiverAxisKeys[w]}`;
        return ue[T] ?? b;
      })
    )
  }, [j, Pt, ue]), Ti = A.useMemo(() => {
    if (!j) return [];
    const s = [];
    for (let u = 0; u < j.matrix.length; u++)
      for (let b = 0; b < j.matrix[u].length; b++) {
        const w = j.matrix[u][b];
        j.sourceAxisKeys[u] === j.receiverAxisKeys[b] || !Number.isFinite(w) || w <= 1 || s.push(`${je[u].combined} → ${ke[b].combined}`);
      }
    return s;
  }, [j, ke, je]), Ts = A.useMemo(() => {
    if (!j) return [];
    const s = [];
    for (let u = 0; u < j.matrix.length; u++)
      for (let b = 0; b < j.matrix[u].length; b++) {
        const w = j.matrix[u][b], T = j.sourceAxisKeys[u] === j.receiverAxisKeys[b], I = `${je[u].combined} → ${ke[b].combined}`;
        Number.isFinite(w) ? T && Math.abs(w - 1) > 1e-8 ? s.push(`${je[u].combined}: diagonal is ${Ae(w)}, not 100%`) : !T && w < 0 ? s.push(`${I}: negative coefficient (${Ae(w)})`) : !T && w > 1 && s.push(`${I}: coefficient above 100%`) : s.push(`${I}: non-finite coefficient (${String(w)})`);
      }
    return s;
  }, [j, ke, je]), Ai = A.useMemo(
    () => (j == null ? void 0 : j.matrix.some((s) => s.some((u) => !Number.isFinite(u)))) ?? !1,
    [j]
  ), Qe = A.useMemo(
    () => _ && ee.state === "ready" ? Uc(n, _.includedPnns) : null,
    [ee.state, _, n]
  ), Ot = A.useMemo(() => {
    const s = [...Ts];
    return ee.state === "stale" && s.push(...ee.reasons.map((u) => `Profile unavailable: ${Pc(u)}`)), s;
  }, [ee, Ts]), Fi = _ ? (C == null ? void 0 : C.name) ?? "Installed compensation profile" : H ? V ? "SCE spillover matrix" : "Embedded FCS matrix" : "No compatible matrix", Va = _ ? Lc(_.kind, _.method) : H ? "Flow linear inverse" : "Not configured", _t = r(Va), As = (_ == null ? void 0 : _.includedPnns.length) ?? (H == null ? void 0 : H.channels.length) ?? 0, Dt = (C == null ? void 0 : C.name) ?? (_ == null ? void 0 : _.profileId) ?? Fi, Ii = zs(Dt), Wa = Ii !== Dt || (C == null ? void 0 : C.recordType) === "revision" ? `${Ii} · ${r("revised")}` : Dt, qa = H !== null && !Ai || _ !== null && ee.state === "ready", $i = A.useMemo(() => {
    if (!j) return 0;
    let s = 0;
    for (let u = 0; u < j.matrix.length; u++)
      for (let b = 0; b < j.matrix[u].length; b++) {
        if (j.sourceAxisKeys[u] === j.receiverAxisKeys[b]) continue;
        const w = j.matrix[u][b];
        Number.isFinite(w) && (s = Math.max(s, Math.abs(w)));
      }
    return s;
  }, [j]), dt = !!((C == null ? void 0 : C.scientific.kind) === "flow-spillover" && ee.state === "ready" && j && Math.max(j.sourceAxisKeys.length, j.receiverAxisKeys.length) <= Fc), Vn = A.useMemo(() => {
    const u = [...je, ...ke].map((Y) => Y.combined), b = typeof document > "u" ? null : document.createElement("canvas").getContext("2d");
    b && (b.font = `11px ${wc}`);
    const w = (Y) => b ? b.measureText(Y).width : Y.length * 11 * 0.55, T = u.reduce((Y, J) => Math.max(Y, w(J)), 0), I = Math.min(320, Math.max(94, Math.ceil(T) + 12)), K = Math.min(260, Math.max(82, Math.ceil(T) + 6)), X = Math.max(88, Math.ceil(K * Math.sin(Ds) + 12));
    return { rowLabelWidth: I, columnLabelWidth: K, columnLabelHeight: X };
  }, [dt, ke, je]), ut = dt ? Io.inline : Io.view, Ga = j ? (() => {
    const s = Math.max(1, j.sourceAxisKeys.length), u = Math.max(1, j.receiverAxisKeys.length), b = Math.max(s, u), { least: w, budgeted: T, most: I, budget: K } = ut;
    if (!vs) return Math.max(w, Math.min(T, Math.floor(K / b)));
    const X = (vs.width - Fo - Vn.rowLabelWidth - Vn.columnLabelWidth * Math.cos(Ds)) / u, Y = (vs.height - Fo - Vn.columnLabelHeight) / s;
    return Math.max(w, Math.min(I, Math.floor(Math.min(X, Y))));
  })() : 13, on = j && bs !== "fit" ? Math.max(ut.least, Math.min(ut.largest, Math.round(bs))) : Ga, Ha = on >= Nc, ht = A.useMemo(() => ({
    ...Vn,
    // The last column's label leans past the matrix's right edge by its horizontal extent.
    overhang: Math.max(0, Math.ceil(Vn.columnLabelWidth * Math.cos(Ds) - on / 2))
  }), [Vn, on]);
  A.useEffect(() => {
    Nt({}), Dn({}), Mn({ state: "idle" }), Un.current++;
  }, [C == null ? void 0 : C.profileId]), A.useEffect(() => {
    (j == null ? void 0 : j.kind) === "flow" && nn === "physical" && jt("relevant");
  }, [nn, j == null ? void 0 : j.kind, jt]);
  const Xa = (s) => {
    se((u) => ({ ...u, [s]: !u[s] }));
  }, Ri = (s) => {
    var w;
    const u = ((w = En.current) == null ? void 0 : w.getBoundingClientRect().width) ?? 1100, b = Math.max(360, Math.min(900, u - 440 - 8));
    return Math.max(360, Math.min(b, Math.round(s)));
  }, Ya = (s) => {
    var T;
    if (s.button !== 0) return;
    s.preventDefault();
    const u = s.currentTarget;
    (T = u.setPointerCapture) == null || T.call(u, s.pointerId);
    const b = (I) => {
      var X;
      const K = (X = En.current) == null ? void 0 : X.getBoundingClientRect();
      K && Fe(Ri(K.right - I.clientX));
    }, w = () => {
      var I;
      window.removeEventListener("pointermove", b), window.removeEventListener("pointerup", w), window.removeEventListener("pointercancel", w), (I = u.releasePointerCapture) == null || I.call(u, s.pointerId);
    };
    window.addEventListener("pointermove", b), window.addEventListener("pointerup", w), window.addEventListener("pointercancel", w);
  }, Za = (s) => {
    let u = null;
    s.key === "ArrowLeft" ? u = ge + 40 : s.key === "ArrowRight" ? u = ge - 40 : s.key === "Home" && (u = _o), u !== null && (s.preventDefault(), Fe(Ri(u)));
  }, Qa = async (s) => {
    var b;
    const u = (b = s.currentTarget.files) == null ? void 0 : b[0];
    s.currentTarget.value = "", u && await Li(u);
  }, Fs = () => void Js(xi.current, { "text/csv": [".csv", ".tsv", ".txt"] }, "CyTOF spillover matrix").then((s) => {
    s != null && s[0] && Li(s[0]);
  }), Li = async (s) => {
    bn(null), he(null), $e(!1), Ke(null), un(!1);
    try {
      const u = Pr(await s.text()), b = Us(
        u.input,
        "cytof-spillover"
      );
      if (!b.ok)
        throw new Error(b.errors.map(({ message: I }) => I).join(" "));
      const w = /* @__PURE__ */ new Map();
      for (const { pnn: I } of ys) {
        const K = I.trim().normalize("NFC");
        w.set(K, (w.get(K) ?? 0) + 1);
      }
      const T = b.value.receiverChannels.filter(
        (I) => w.get(I) === 1
      );
      St({
        fileName: s.name,
        source: "file",
        parsed: u,
        matrix: b.value,
        validationWarnings: b.warnings
      }), vn(new Set(T));
    } catch (u) {
      St(null), vn(/* @__PURE__ */ new Set()), bn(u instanceof Error ? u.message : String(u));
    }
  }, Ja = (s, u) => {
    vn((b) => {
      const w = new Set(b);
      return u ? w.add(s) : w.delete(s), w;
    });
  }, Pi = async () => {
    var b, w;
    if (!me)
      throw new Error(r("Choose a CyTOF spillover matrix first."));
    const s = ((w = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : w.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, u = me.fileName.replace(/\.(?:csv|tsv|txt)$/i, "") || "CyTOF compensation";
    return $s(
      {
        kind: "cytof-spillover",
        method: "nnls",
        solverVersion: Or,
        solverSettings: _r,
        matrix: me.matrix,
        includedChannels: Array.from(it)
      },
      {
        profileId: `cytof-${s}`,
        name: u,
        createdAt: /* @__PURE__ */ new Date(),
        origin: {
          type: "uploaded",
          fileName: me.fileName,
          format: me.parsed.format.delimiter,
          sourceColumnHeader: me.parsed.format.sourceColumnHeader
        },
        provenance: {
          sourceDescription: me.source === "host" ? "CyTOF spillover matrix from metadata(sce)$spillover_matrix" : "User-uploaded CyTOF spillover matrix",
          estimationMethod: "Imported; coefficients preserved exactly"
        }
      }
    );
  }, er = async () => {
    if (!(Ze.current || te || !me || !(Me != null && Me.canApply) || !o)) {
      if (d && !qe) {
        bn(
          r("Confirm that existing gate memberships will be recomputed in compensated coordinates before applying.")
        );
        return;
      }
      bn(null), he(null), Ke(null), Ze.current = !0, tn(!0), hn(me.fileName);
      try {
        const s = await Pi();
        await o(s, Ke), he(r("Applied {name} to {channels} channels across {files} checked FCS files. Original measurements remain available.", {
          name: s.name,
          channels: it.size,
          files: yn
        })), St(null), vn(/* @__PURE__ */ new Set()), un(!1), Ke(null);
      } catch (s) {
        const u = s instanceof Error ? s.message : String(s);
        /cancel/i.test(u) ? he(r("CyTOF compensation was cancelled; the previous assay was left unchanged.")) : bn(u);
      } finally {
        Ze.current = !1, tn(!1), hn(null);
      }
    }
  }, nr = async () => {
    if (!(Ze.current || te || !me || !(Me != null && Me.canApply) || !jn || !m || !xs)) {
      if (d && !qe) {
        bn(
          r("Confirm that existing gate memberships will be recomputed in compensated coordinates before adopting the assay.")
        );
        return;
      }
      bn(null), he(null), Ke(null), Ze.current = !0, tn(!0), hn(jn.label);
      try {
        const s = await Pi();
        await m(
          s,
          jn,
          Ke
        ), he(r("Using existing SCE assay {assay} with {matrix}. No assay values were recomputed.", {
          assay: jn.label,
          matrix: s.name
        })), St(null), vn(/* @__PURE__ */ new Set()), un(!1), Et(!1), Ke(null);
      } catch (s) {
        bn(s instanceof Error ? s.message : String(s));
      } finally {
        Ze.current = !1, tn(!1), hn(null);
      }
    }
  }, tr = async () => {
    var w, T;
    if (Ze.current || te || !o) return;
    if (d && !qe) {
      $e(!0), he(
        r("Confirm that existing gate memberships will be recomputed in compensated coordinates before starting a matrix.")
      );
      return;
    }
    const s = n.channels.map((I, K) => ({ pnn: I.pnn, index: K })).filter(({ index: I }) => n.isFluorChannel(I) && !n.isImagingFeatureChannel(I)).map(({ pnn: I }) => I);
    if (s.length < 2) {
      $e(!0), he(r("An empty matrix needs at least two fluorescence channels."));
      return;
    }
    const u = Us({
      sourceChannels: s,
      receiverChannels: s,
      matrix: s.map((I, K) => s.map((X, Y) => K === Y ? 1 : 0))
    }, "flow-spillover");
    if (!u.ok) {
      $e(!0), he(u.errors.map(({ message: I }) => I).join(" "));
      return;
    }
    const b = `${t.replace(/\.fcs$/i, "") || "Flow"} manual matrix`;
    he(null), $e(!1), Ke(null), Ze.current = !0, tn(!0), hn(b);
    try {
      const I = ((T = (w = globalThis.crypto) == null ? void 0 : w.randomUUID) == null ? void 0 : T.call(w)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, K = await $s(
        {
          kind: "flow-spillover",
          method: "matrix-inverse",
          solverVersion: Hi,
          solverSettings: Gi,
          matrix: u.value
        },
        {
          profileId: `flow-manual-${I}`,
          name: b,
          createdAt: /* @__PURE__ */ new Date(),
          origin: { type: "manual", startedAs: "identity" },
          provenance: {
            sourceDescription: "Identity matrix over the file's fluorescence channels, to be set by hand in GateLab",
            estimationMethod: "Manual"
          }
        }
      );
      await o(K, Ke), un(!1), he(r("Manual matrix editing is ready: every spillover starts at zero. Select a pair and set its coefficient."));
    } catch (I) {
      $e(!0), he(I instanceof Error ? I.message : String(I));
    } finally {
      Ze.current = !1, tn(!1);
    }
  }, sr = async () => {
    if (!(!c || te || Mt)) {
      if (d && !qe) {
        $e(!0), he(
          r("Confirm that existing gate memberships will be recomputed in original coordinates before removing the matrix.")
        );
        return;
      }
      fi(!0);
      try {
        await c(), $e(!1), he(r("No file is compensated: the original assay is active and every file reads its stored values. The matrix stays in the Matrices list."));
      } catch (s) {
        $e(!0), he(s instanceof Error ? s.message : String(s));
      } finally {
        fi(!1);
      }
    }
  }, ir = async () => {
    var u, b, w;
    if (Ze.current || te || !H || !((u = Re == null ? void 0 : Re.validation) != null && u.ok) || !o) return;
    if (d && !qe) {
      $e(!0), he(
        r("Confirm that existing gate memberships will be recomputed in compensated coordinates before enabling matrix editing.")
      );
      return;
    }
    const s = (V == null ? void 0 : V.name) || `${t.replace(/\.fcs$/i, "") || "Flow"} spillover`;
    he(null), $e(!1), Ke(null), Ze.current = !0, tn(!0), hn(s);
    try {
      const T = ((w = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : w.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`, I = await $s(
        {
          kind: "flow-spillover",
          method: "matrix-inverse",
          solverVersion: Hi,
          solverSettings: Gi,
          matrix: Re.validation.value
        },
        {
          profileId: `flow-${T}`,
          name: s,
          createdAt: /* @__PURE__ */ new Date(),
          origin: {
            ...V ? {
              type: "uploaded",
              fileName: V.name,
              format: "csv",
              sourceColumnHeader: "source"
            } : {
              type: "embedded-fcs",
              fileName: t,
              ...Re.keyword ? { keyword: Re.keyword } : {}
            }
          },
          provenance: {
            sourceDescription: V ? "Flow spillover matrix from metadata(sce)$spillover_matrix" : "Spillover matrix embedded in the source FCS file",
            estimationMethod: $r(
              V ? "Imported from SCE metadata" : "Imported from FCS",
              Re.roundedCoefficients
            )
          }
        }
      );
      await o(I, Ke), un(!1);
      const K = r(V ? "Flow matrix editing is ready. The exact hosted matrix is retained as the baseline, and Original measurements remain available." : "Flow matrix editing is ready. The exact embedded matrix is retained as the baseline, and Original measurements remain available.");
      he(Re.roundedCoefficients > 0 ? r("Flow matrix editing is ready. {count} coefficients within 0.001% of 0 or 100% were set to exactly 0 or 100% to store the matrix; all others are as the file carries them. Original measurements remain available.", {
        count: Re.roundedCoefficients
      }) : K);
    } catch (T) {
      $e(!0), he(T instanceof Error ? T.message : String(T));
    } finally {
      Ze.current = !1, tn(!1), hn(null), Ke(null);
    }
  }, Oi = (s, u) => {
    var T, I;
    const b = je[s], w = ke[u];
    !j || !b || !w || j.sourceAxisKeys[s] === j.receiverAxisKeys[u] || (ne(`${j.sourceAxisKeys[s]}${_e}${j.receiverAxisKeys[u]}`), (I = (T = vi.current) == null ? void 0 : T.querySelector(
      `button[data-source-index="${s}"][data-receiver-index="${u}"]`
    )) == null || I.focus());
  }, or = (s, u, b) => {
    if (!j) return;
    const w = j.sourceAxisKeys.length, T = j.receiverAxisKeys.length;
    let I = u, K = b;
    const X = (J, ae) => {
      let fe = J + ae;
      for (; fe >= 0 && fe < T; ) {
        if (j.sourceAxisKeys[u] !== j.receiverAxisKeys[fe]) return fe;
        fe += ae;
      }
      return J;
    }, Y = (J, ae) => {
      let fe = J + ae;
      for (; fe >= 0 && fe < w; ) {
        if (j.sourceAxisKeys[fe] !== j.receiverAxisKeys[b]) return fe;
        fe += ae;
      }
      return J;
    };
    switch (s.key) {
      case "ArrowLeft":
        K = X(b, -1);
        break;
      case "ArrowRight":
        K = X(b, 1);
        break;
      case "ArrowUp":
        I = Y(u, -1);
        break;
      case "ArrowDown":
        I = Y(u, 1);
        break;
      case "Home": {
        K = j.sourceAxisKeys[u] === j.receiverAxisKeys[0] ? 1 : 0;
        break;
      }
      case "End": {
        const J = T - 1;
        K = j.sourceAxisKeys[u] === j.receiverAxisKeys[J] ? J - 1 : J;
        break;
      }
      default:
        return;
    }
    s.preventDefault(), Oi(I, K);
  }, An = (s, u) => {
    if (!C || !Number.isFinite(u)) return;
    const [b, w] = s.split(_e), T = C.scientific.matrix.sourceChannels.indexOf(b), I = C.scientific.matrix.receiverChannels.indexOf(w);
    if (T < 0 || I < 0) return;
    if (C.scientific.kind === "cytof-spillover" && u < 0) {
      $e(!0), he(r("CyTOF NNLS spill coefficients cannot be negative."));
      return;
    }
    const K = C.scientific.matrix.matrix[T][I];
    Nt((X) => {
      const Y = { ...X };
      return u === K ? delete Y[s] : Y[s] = u, Y;
    }), $e(!1), he(r("Staged {source} → {receiver} at {value}%. Apply the revised matrix to recompute the assay.", {
      source: b,
      receiver: w,
      value: (u * 100).toFixed(2)
    }));
  }, _i = (s, u, b, w) => {
    const T = b[0];
    if (!T) return null;
    const I = T.sourceChannels.indexOf(s.source.pnn), K = T.sourceChannels.indexOf(s.receiver.pnn);
    if (I < 0 || K < 0) return null;
    const X = Ps(
      n,
      s.source.pnn,
      s.receiver.pnn,
      w,
      T.currentColumns[I],
      T.currentColumns[K],
      { totalEvents: Se }
    );
    if (!X.ready) return null;
    const Y = [{
      value: s.coefficient,
      isCurrent: !0,
      preview: X.preview
    }];
    return b.forEach((J, ae) => {
      const fe = J.sourceChannels.indexOf(s.source.pnn), pn = J.sourceChannels.indexOf(s.receiver.pnn);
      if (fe < 0 || pn < 0) return;
      const Je = Ps(
        n,
        s.source.pnn,
        s.receiver.pnn,
        w,
        J.candidateColumns[fe],
        J.candidateColumns[pn],
        {
          totalEvents: Se,
          xRange: X.preview.xRange,
          yRange: X.preview.yRange
        }
      );
      Je.ready && Y.push({
        value: u[ae],
        isCurrent: !1,
        preview: Je.preview
      });
    }), Y.sort((J, ae) => J.value - ae.value || Number(ae.isCurrent) - Number(J.isCurrent)), { pairKey: s.pairKey, values: Object.freeze(Y) };
  }, ar = async (s) => {
    if (!C || !j || !O || te || Ie || ze) return;
    const u = lt(s.pairKey, s.coefficient);
    if (u.error) {
      De(u.error);
      return;
    }
    const b = Sn(
      n.fcs.nEvents,
      Ro,
      Ce
    );
    if (b.length === 0) {
      De(r("The selected review population contains no events."));
      return;
    }
    const w = ++Ye.current, T = [u.lower, u.upper];
    Kn(s.pairKey), De(null);
    try {
      const I = await O(
        C,
        b,
        T.map((X) => Do(
          C,
          j.sourceAxisKeys[s.sourceIndex],
          j.receiverAxisKeys[s.receiverIndex],
          X
        )),
        void 0,
        1
      );
      if (Ye.current !== w) return;
      const K = _i(s, T, I, b);
      if (!K) throw new Error(r("The fast bounds preview could not be built for this pair."));
      kn((X) => ({ ...X, [s.pairKey]: K }));
    } catch (I) {
      if (Ye.current !== w) return;
      const K = I instanceof Error ? I.message : String(I);
      De(/cancel/i.test(K) ? r("Fast bounds preview cancelled.") : K);
    } finally {
      Ye.current === w && Kn(null);
    }
  }, rr = async () => {
    var w;
    if (!C || !O || sn.length === 0 || te || Ie !== null || ze !== null) return;
    if (ks > 0) {
      De(r("Fix the sweep bounds for {count} flagged pairs before running.", { count: ks }));
      return;
    }
    const s = Sn(
      n.fcs.nEvents,
      $o,
      Ce
    );
    if (s.length === 0) {
      De(r("The selected review population contains no events."));
      return;
    }
    const u = ++Ye.current, b = sn.flatMap((T) => {
      const I = lt(T.pairKey, T.coefficient);
      return Kc(I.lower, I.upper).map((K) => ({
        pair: T,
        value: K,
        matrix: Do(
          C,
          j.sourceAxisKeys[T.sourceIndex],
          j.receiverAxisKeys[T.receiverIndex],
          K
        )
      }));
    });
    De(null), xn({}), zn({ completed: 0, total: b.length });
    try {
      const T = await O(
        C,
        s,
        b.map(({ matrix: K }) => K),
        (K, X) => {
          Ye.current === u && zn({ completed: K, total: X });
        },
        ds
      );
      if (Ye.current !== u) return;
      if (T.length !== b.length)
        throw new Error(r("The compensation worker returned an incomplete coefficient sweep."));
      const I = {};
      for (const K of sn) {
        const X = b.flatMap((J, ae) => J.pair.pairKey === K.pairKey ? [ae] : []), Y = _i(
          K,
          X.map((J) => b[J].value),
          X.map((J) => T[J]),
          s
        );
        Y && (I[K.pairKey] = Y);
      }
      xn(I), st(((w = sn[0]) == null ? void 0 : w.pairKey) ?? null);
    } catch (T) {
      if (Ye.current !== u) return;
      const I = T instanceof Error ? T.message : String(T);
      De(/cancel/i.test(I) ? r("Exact coefficient sweep cancelled.") : I);
    } finally {
      Ye.current === u && zn(null);
    }
  }, lr = () => {
    const u = (C == null ? void 0 : C.scientific.kind) === "flow-spillover" && !!G ? (W == null ? void 0 : W.rows.find(({ active: w, profile: T }) => w && T !== null)) ?? null : null, b = u && W ? W.planSwitch(u) : null;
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
            checked: fs,
            disabled: te,
            onChange: (w) => gs(w.currentTarget.checked)
          }
        ),
        /* @__PURE__ */ e.jsx("span", { children: r("I agree that gate membership may change.") })
      ] })
    ] });
  }, cr = () => {
    Ye.current++, D == null || D(), zn(null), Kn(null), De(r("Exact coefficient sweep cancelled."));
  }, dr = async () => {
    var b, w;
    if (!C || !mn || !o || Object.keys(ue).length === 0 || !fs) return;
    const s = C.scientific.kind === "flow-spillover" && G ? G : o, u = `${zs(C.name)} · edited`;
    he(null), $e(!1), tn(!0), hn(u), Ke(null);
    try {
      const I = {
        profileId: `comp-edit-${((w = (b = globalThis.crypto) == null ? void 0 : b.randomUUID) == null ? void 0 : w.call(b)) ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`}`,
        name: u,
        createdAt: /* @__PURE__ */ new Date(),
        note: `Edited ${Object.keys(ue).length} compensation coefficient${Object.keys(ue).length === 1 ? "" : "s"} in GateLab.`
      }, K = (F == null ? void 0 : F.recordType) === "baseline" && zc(mn, F.scientific.matrix.matrix) ? await Rr(C, F, I) : await Lr(
        C,
        _c(C, mn),
        I
      );
      await s(K, Ke), gs(!1), Nt({}), Dn({}), xn({}), kn({}), Kn(null), De(null), ms((X) => X + 1), ye.length > 0 && (ln("attention"), ne(ye[0].pairKey), st(ye[0].pairKey)), he(r("Applied revised matrix for {name}. Original measurements and the complete compensation revision history remain available.{flagged}", {
        name: zs(K.name),
        flagged: ye.length > 0 ? r(
          ye.length === 1 ? " Retained {count} flagged pair for post-correction review." : " Retained {count} flagged pairs for post-correction review.",
          { count: ye.length }
        ) : ""
      }));
    } catch (T) {
      $e(!0), he(T instanceof Error ? T.message : String(T));
    } finally {
      tn(!1), hn(null), Ke(null);
    }
  }, Di = (s) => {
    if (ye.length === 0) return;
    const u = ye.findIndex(({ pairKey: T }) => T === ie), b = u < 0 ? s > 0 ? 0 : ye.length - 1 : (u + s + ye.length) % ye.length, w = ye[b];
    Z(null), ne(w.pairKey), st(w.pairKey);
  }, Kt = () => /* @__PURE__ */ e.jsx(
    "div",
    {
      className: "gl-comp-inspector-resize",
      role: "separator",
      "aria-label": r("Resize compensation inspector"),
      "aria-orientation": "vertical",
      "aria-valuemin": 360,
      "aria-valuemax": 900,
      "aria-valuenow": ge,
      tabIndex: 0,
      title: r("Drag to resize the coefficient inspector; use Left/Right arrow keys for fine control"),
      onPointerDown: Ya,
      onKeyDown: Za,
      children: /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true" })
    }
  ), ur = (s) => {
    Z(null), ne(s), rs(!0), Ns.some((u) => u.pairKey === s) && (He.some((u) => u.pairKey === s) || (jt("all"), ai("")), ri(s));
  }, zt = (s, u = !1) => {
    var we;
    const b = z ? Bn.has(z.pairKey) : !1, w = z ? ye.find(({ pairKey: oe }) => oe === z.pairKey) ?? null : null, T = z ? Ms(z.pairKey, z.value) : null, I = z ? lt(z.pairKey, z.value) : null, K = z ? Ia[z.pairKey] : null, X = z ? j.sourceAxisKeys[z.sourceIndex] : "", Y = z ? j.receiverAxisKeys[z.receiverIndex] : "", J = z != null && z.interaction && z.interaction !== "self" && z.interaction !== "other" ? 1 : 0, ae = z && j.kind === "cytof" ? ((we = Tn.result) == null ? void 0 : we.pairs.find((oe) => oe.source === X && oe.receiver === Y)) ?? null : null, fe = ae ? na(ae) : null, pn = ae ? Jo(ae) : null, Je = ae && Tn.data && Es && be === "screen" ? xl(Tn.data, Es, X, Y) : null, an = z && (Ue != null && Ue.ready) && j.kind !== "cytof" ? Ws({
      coefficient: z.value,
      physicalPrior: J,
      evidence: Ue.preview.evidence
    }, j.kind, cn) : null, fn = z ? Dc(F, X, Y) : null, Fn = (z == null ? void 0 : z.value) ?? null, Wn = z ? ue[z.pairKey] : void 0, qn = !!(z && (C == null ? void 0 : C.scientific.kind) === "flow-spillover" && v && Object.keys(ue).length > 0), mt = dn.state !== "idle" && dn.state !== "error" && dn.pairKey === (z == null ? void 0 : z.pairKey) ? dn.preview : null, Gn = mt ?? (Ue != null && Ue.ready ? Ue.preview : null), Nn = [];
    fn !== null && Fn !== null && ((C == null ? void 0 : C.recordType) === "revision" || fn !== Fn) && Nn.push({ label: r("Baseline"), value: fn }), Fn !== null && Nn.push({ label: r("Installed"), value: Fn }), Wn !== void 0 && Nn.push({ label: r("Staged"), value: Wn });
    const Ut = ye.findIndex(({ pairKey: oe }) => oe === ie);
    return /* @__PURE__ */ e.jsxs("section", { className: `gl-comp-inspector${u ? " is-global" : ""}`, "aria-labelledby": "comp-selected-heading", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-panel-head gl-comp-inspector-head", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("h3", { id: "comp-selected-heading", children: r("Selected coefficient") }),
          !u && /* @__PURE__ */ e.jsx("span", { children: r(ve ? "Hover preview · click to pin this pair." : ie ? "Pinned pair · hover another cell to compare." : "Select a matrix cell or follow-up pair.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-inspector-actions", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flag-navigation", "aria-label": r("Flagged compensation pair navigation"), children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                "aria-label": r("Previous flagged compensation pair"),
                disabled: ye.length === 0,
                onClick: () => Di(-1),
                children: "←"
              }
            ),
            /* @__PURE__ */ e.jsx("span", { children: Ut >= 0 ? r("{current} / {total} flagged", { current: Ut + 1, total: ye.length }) : r("{total} flagged", { total: ye.length }) }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                "aria-label": r("Next flagged compensation pair"),
                disabled: ye.length === 0,
                onClick: () => Di(1),
                children: "→"
              }
            )
          ] }),
          s && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn gl-comp-inspector-close",
              "aria-label": r(u ? "Close global compensation pair details" : "Close the coefficient panel"),
              title: r(u ? "Close details and return to the full gallery" : "Close the coefficient panel; selecting a cell opens it again"),
              onClick: s,
              children: "×"
            }
          )
        ] })
      ] }),
      z ? /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-pair-detail${u ? " is-global" : ""}`, children: [
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pair-route", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("span", { children: r("Source channel") }),
            /* @__PURE__ */ e.jsx("strong", { children: z.source.label }),
            /* @__PURE__ */ e.jsx("small", { children: z.source.pnn })
          ] }),
          /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "→" }),
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("span", { children: r("Receiver") }),
            /* @__PURE__ */ e.jsx("strong", { children: z.receiver.label }),
            /* @__PURE__ */ e.jsx("small", { children: z.receiver.pnn })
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
        ae && fe && /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-evidence-badge gl-comp-screen-badge is-${fe.tone}`, children: [
          /* @__PURE__ */ e.jsx("strong", { children: r(fe.label) }),
          /* @__PURE__ */ e.jsxs("span", { children: [
            r(fe.detail, fe.values),
            ae.receiverUnlabelled ? ` ${r("The receiver carries no antibody in this file, so only spillover should put counts in it.")}` : ""
          ] }),
          pn !== null && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn",
              disabled: !C || te,
              onClick: () => An(z.pairKey, pn),
              children: r("Stage {value}", { value: Be(pn) })
            }
          )
        ] }),
        ae && Je && /* @__PURE__ */ e.jsx(
          yl,
          {
            pair: ae,
            events: Je,
            sourceLabel: z.source.label,
            receiverLabel: z.receiver.label
          }
        ),
        /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-followup-toggle", children: [
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "checkbox",
              checked: b,
              disabled: !C || !Ee.has(j.sourceAxisKeys[z.sourceIndex]) || !Ee.has(j.receiverAxisKeys[z.receiverIndex]),
              onChange: (oe) => ct(z.pairKey, oe.currentTarget.checked)
            }
          ),
          /* @__PURE__ */ e.jsx("span", { children: r("Flag for follow-up") }),
          /* @__PURE__ */ e.jsx("small", { children: r("Add this pair to the curated Flagged queue.") })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-coefficient-readout", title: r("Stored fraction: {value}", { value: xe(z.value, 10) }), children: [
          /* @__PURE__ */ e.jsx("span", { children: r(ue[z.pairKey] === void 0 ? "Matrix coefficient" : "Working coefficient") }),
          /* @__PURE__ */ e.jsx("strong", { children: Number.isFinite(ue[z.pairKey] ?? z.value) ? `${((ue[z.pairKey] ?? z.value) * 100).toFixed(1)}%` : String(ue[z.pairKey] ?? z.value) })
        ] }),
        Nn.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-coefficient-history", "aria-label": r("Coefficient history"), children: Nn.map((oe, pt) => /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-coefficient-history-step", children: [
          pt > 0 && /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "→" }),
          /* @__PURE__ */ e.jsxs("div", { title: r("Exact fraction: {value}", { value: xe(oe.value, 10) }), children: [
            /* @__PURE__ */ e.jsx("small", { children: oe.label }),
            /* @__PURE__ */ e.jsxs("strong", { children: [
              (oe.value * 100).toFixed(1),
              "%"
            ] })
          ] })
        ] }, `${oe.label}:${pt}`)) }),
        C && ie === z.pairKey && !ve && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-coefficient-editor", children: [
          /* @__PURE__ */ e.jsxs("label", { children: [
            /* @__PURE__ */ e.jsx("span", { children: r("Coefficient (%)") }),
            /* @__PURE__ */ e.jsx(
              Qn,
              {
                step: "0.1",
                value: Ct,
                disabled: te,
                onValueChange: (oe) => {
                  ps(oe), C.scientific.kind === "flow-spillover" && oe.trim() !== "" && Number.isFinite(Number(oe)) && An(z.pairKey, Number(oe) / 100);
                }
              }
            )
          ] }),
          C.scientific.kind === "flow-spillover" ? /* @__PURE__ */ e.jsx("small", { className: "gl-comp-live-edit-hint", children: r("Type, use arrows, or drag ↕ · previews immediately") }) : /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn",
              disabled: te || !Number.isFinite(Number(Ct)) || Ct.trim() === "",
              onClick: () => An(z.pairKey, Number(Ct) / 100),
              children: r("Stage value")
            }
          ),
          ue[z.pairKey] !== void 0 && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn",
              disabled: te,
              onClick: () => {
                An(z.pairKey, z.value), Dn((oe) => {
                  const pt = { ...oe };
                  return delete pt[z.pairKey], pt;
                });
              },
              children: r("Reset")
            }
          )
        ] }),
        qn && /* @__PURE__ */ e.jsxs("div", { className: `gl-comp-candidate-status${u ? " is-compact" : ""}`, "aria-label": r("Flow compensation coefficient preview"), children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: r("Coefficient preview") }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              r("Original remains fixed; the right panel shows the complete working matrix."),
              u ? r(" The gallery remains installed until Apply.") : ""
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("em", { children: Wn === void 0 ? r("Working matrix") : `${(z.value * 100).toFixed(1)}% → ${(Wn * 100).toFixed(1)}%` }),
          dn.state === "updating" && dn.pairKey === z.pairKey && /* @__PURE__ */ e.jsx("span", { role: "status", children: r("Updating…") }),
          dn.state === "error" && dn.pairKey === z.pairKey && /* @__PURE__ */ e.jsx("span", { className: "is-error", role: "alert", children: r(dn.message) })
        ] }),
        z.interaction && z.interaction !== "other" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-interaction-type", children: [
          r("Physical relationship:"),
          " ",
          /* @__PURE__ */ e.jsx("strong", { children: z.interaction })
        ] }),
        u && (Gn ? /* @__PURE__ */ e.jsx(
          Ao,
          {
            preview: Gn,
            sourceLabel: z.source.label,
            receiverLabel: z.receiver.label,
            kind: j.kind,
            densitySmoothing: wn,
            compact: !0,
            compensatedTitle: r(mt ? "Candidate" : "Compensated")
          }
        ) : Ue && !Ue.ready ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-biplot-unavailable", children: r(Ue.reason) }) : null),
        u && /* @__PURE__ */ e.jsx(
          bc,
          {
            matrixView: j,
            sourceChannels: je,
            receiverChannels: ke,
            selectedSourceIndex: z.sourceIndex,
            selectedReceiverIndex: z.receiverIndex,
            stagedCoefficients: ue,
            maximumAbsoluteOffDiagonal: $i,
            onSelect: ur
          }
        ),
        !u && (Gn ? /* @__PURE__ */ e.jsx(
          Ao,
          {
            preview: Gn,
            sourceLabel: z.source.label,
            receiverLabel: z.receiver.label,
            kind: j.kind,
            densitySmoothing: wn,
            compensatedTitle: r(mt ? "Candidate" : "Compensated")
          }
        ) : Ue && !Ue.ready ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-biplot-unavailable", children: r(Ue.reason) }) : null),
        b && w && T && I && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-bounds-tool", children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("strong", { children: r("Sweep bounds") }),
            /* @__PURE__ */ e.jsx("span", { children: r("Four exact candidates will be interpolated across these endpoints.") })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-bounds-inputs", children: [
            /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx("span", { children: r("Lower (%)") }),
              /* @__PURE__ */ e.jsx(
                Qn,
                {
                  step: "0.1",
                  value: T.lowerPercent,
                  disabled: te || Ie !== null || ze !== null,
                  onValueChange: (oe) => Lt(z.pairKey, z.value, "lowerPercent", oe)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsxs("label", { children: [
              /* @__PURE__ */ e.jsx("span", { children: r("Upper (%)") }),
              /* @__PURE__ */ e.jsx(
                Qn,
                {
                  step: "0.1",
                  value: T.upperPercent,
                  disabled: te || Ie !== null || ze !== null,
                  onValueChange: (oe) => Lt(z.pairKey, z.value, "upperPercent", oe)
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                disabled: te || Ie !== null || ze !== null || I.error !== null,
                onClick: () => void ar(w),
                children: r(ze === z.pairKey ? "Previewing…" : "Preview endpoints")
              }
            )
          ] }),
          I.error ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-bounds-error", children: r(I.error) }) : /* @__PURE__ */ e.jsx("small", { children: r("Fast preview: exact solver on {preview} frozen events. Screening only; the four-option sweep uses up to {sweep} events.", {
            preview: Math.min(Se, Ro).toLocaleString(),
            sweep: Math.min(Se, $o).toLocaleString()
          }) }),
          K && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-bounds-preview", children: K.values.map((oe) => /* @__PURE__ */ e.jsx("div", { className: oe.isCurrent ? "is-current" : void 0, children: /* @__PURE__ */ e.jsx(
            ts,
            {
              title: `${oe.isCurrent ? `${r("Current")} · ` : ""}${(oe.value * 100).toFixed(2)}%`,
              panel: oe.preview.compensated,
              preview: oe.preview,
              sourceLabel: z.source.label,
              receiverLabel: z.receiver.label,
              minimumSize: 145,
              maximumSize: 220,
              densitySmoothing: wn
            }
          ) }, `${z.pairKey}:bounds:${oe.value}:${oe.isCurrent}`)) })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: r(j.coefficientNote) })
      ] }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-inspector-empty", children: r("No coefficient selected.") })
    ] });
  }, Is = (s, u, b = rt) => /* @__PURE__ */ e.jsx(
    yc,
    {
      dataset: u,
      pair: s,
      plotSize: b,
      densitySmoothing: wn,
      flagged: Bn.has(s.pairKey),
      selected: ie === s.pairKey,
      onSelect: () => {
        Z(null), ne(s.pairKey), rs(!0);
      },
      onFlag: (w) => ct(s.pairKey, w)
    },
    s.pairKey
  ), hr = async (s, u) => {
    if (!(pe != null && pe.ready) || !j)
      throw new Error("Apply compensation before exporting the Global inspector comparison.");
    const b = ji.map((w) => ({
      pairKey: w.pairKey,
      sourceLabel: w.source.label,
      receiverLabel: w.receiver.label,
      coefficient: w.coefficient,
      relationship: w.interaction,
      buildPreview: () => {
        const T = ta(
          pe.dataset,
          w.source.key,
          w.receiver.key
        );
        if (!T.ready) throw new Error(T.reason);
        return T.preview;
      }
    }));
    await Fl(b, {
      sampleName: t,
      profileName: (C == null ? void 0 : C.name) ?? r(j.title),
      populationName: (de == null ? void 0 : de.name) ?? r("All Events"),
      filterLabel: wi,
      densitySmoothing: wn,
      densityColorPower: R,
      pointAlpha: $t,
      pointSize: Rt
    }, s, u);
  };
  return B ? /* @__PURE__ */ e.jsx(ti.Provider, { value: R, children: /* @__PURE__ */ e.jsx(si.Provider, { value: $t, children: /* @__PURE__ */ e.jsx(ii.Provider, { value: Rt, children: /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "gl-tab-panel gl-tab-fill gl-compensation-tab gl-plotting-workspace gl-comp-workspace",
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: `gl-plotting-head gl-comp-head gl-comp-overview${be === "global" ? " is-global-scan" : ""}`, children: [
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-overview-title", children: [
            /* @__PURE__ */ e.jsxs("h2", { className: "gl-tab-title", children: [
              r("Compensation"),
              /* @__PURE__ */ e.jsx(Er, { intro: le })
            ] }),
            !_ && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-method", children: _t })
          ] }),
          _ ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              id: "comp-profile-heading",
              className: `gl-comp-profile-pill${ee.state === "ready" ? " is-ready" : " is-stale"}`,
              role: "status",
              title: r("{source} · {method} · {count} solve channels · {status} · {assay}", {
                source: Dt,
                method: _t,
                count: As,
                status: r(ee.state === "ready" ? "Ready" : "Unavailable"),
                assay: r(i ? "Compensated assay active" : "Original assay active")
              }),
              children: [
                /* @__PURE__ */ e.jsx("span", { className: `gl-comp-status-dot${ee.state === "ready" ? " is-ready" : " is-stale"}`, "aria-hidden": "true" }),
                /* @__PURE__ */ e.jsxs("span", { className: "gl-sr-only", children: [
                  r("{kind} compensation installed. Installed compensation profile.", {
                    kind: _.kind === "cytof-spillover" ? "CyTOF" : "Flow"
                  }),
                  " "
                ] }),
                (() => {
                  const s = W == null ? void 0 : W.rows.find(({ profile: u }) => (u == null ? void 0 : u.profileId) === _.profileId);
                  return s ? /* @__PURE__ */ e.jsx(da, { row: s }) : null;
                })(),
                /* @__PURE__ */ e.jsx("strong", { children: Wa }),
                /* @__PURE__ */ e.jsx("span", { children: r("{method} · {count} ch · {status}", {
                  method: _t,
                  count: As,
                  status: ee.state === "ready" ? r("Ready") : r("Unavailable")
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
                source: r(Fi),
                assay: r(i ? "Compensated assay active" : "Original assay active"),
                count: As
              })
            }
          ),
          _ && n.instrument === "cytof" && /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn gl-comp-header-replace",
              disabled: te,
              onClick: Fs,
              children: r("Replace matrix…")
            }
          ),
          _ && c && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-header-remove", children: [
            d && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement is-compact", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "checkbox",
                  checked: qe,
                  disabled: te || Mt,
                  onChange: (s) => un(s.currentTarget.checked)
                }
              ),
              /* @__PURE__ */ e.jsx("span", { children: r("Recompute existing gate memberships in original coordinates.") })
            ] }),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn",
                disabled: te || Mt,
                title: r("Every file returns to the original assay. The matrix and its versions stay in the Matrices list, to be used again or deleted there."),
                onClick: () => void sr(),
                children: r(Mt ? "Removing…" : "Remove the matrix")
              }
            )
          ] }),
          qa && /* @__PURE__ */ e.jsx(Tr, { intro: le, className: "gl-comp-global-layer-note", children: r("Assay selection in the top bar applies to every tab.") })
        ] }),
        /* @__PURE__ */ e.jsxs("aside", { className: `gl-plotting-inspector gl-comp-inspector-left section-${oi}`, "aria-label": r("Compensation controls"), children: [
          /* @__PURE__ */ e.jsx("nav", { className: "gl-presentation-tabs", "aria-label": r("Compensation settings"), children: Mc.map(({ id: s, label: u }) => /* @__PURE__ */ e.jsx("button", { type: "button", "aria-pressed": oi === s, onClick: () => ja(s), children: r(u) }, s)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pane-section gl-comp-pane-matrices", children: [
            W && /* @__PURE__ */ e.jsx(
              gc,
              {
                ...W,
                ...n.instrument === "cytof" ? { chooseImport: Fs } : {},
                onEditStarted: (s) => {
                  ln("matrix"), $e(!1), he(r("Editing {name}: type a percentage in the matrix, or select a pair to see its plots. Apply revised matrix compensates every file with the changes.", { name: s }));
                }
              }
            ),
            n.instrument === "flow" && !_ && /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-pane-matrix", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Edit coefficients") }),
              H && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flow-enable", "aria-labelledby": "comp-flow-enable-heading", children: [
                /* @__PURE__ */ e.jsxs("p", { className: "gl-comp-pane-line", children: [
                  /* @__PURE__ */ e.jsx("span", { id: "comp-flow-enable-heading", children: r(V ? "SCE spillover matrix" : "Embedded FCS matrix") }),
                  /* @__PURE__ */ e.jsx(
                    Ks,
                    {
                      label: r("About editing this matrix"),
                      text: r("Install this exact matrix as the immutable baseline to edit coefficients and preview their effect.")
                    }
                  )
                ] }),
                Re != null && Re.error ? /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pane-problem", children: [
                  /* @__PURE__ */ e.jsx("span", { title: Re.error, children: r("Not editable: {reason}", {
                    reason: kc(Re.validation).map((s) => r(s)).join(", ")
                  }) }),
                  /* @__PURE__ */ e.jsxs("details", { children: [
                    /* @__PURE__ */ e.jsx(Ar, { children: r("Details") }),
                    /* @__PURE__ */ e.jsx("p", { children: Re.error })
                  ] })
                ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                  d && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement is-compact", children: [
                    /* @__PURE__ */ e.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: qe,
                        disabled: te,
                        onChange: (s) => un(s.currentTarget.checked)
                      }
                    ),
                    /* @__PURE__ */ e.jsx("span", { children: r("Recompute existing gate memberships in compensated coordinates.") })
                  ] }),
                  l.length > 0 && /* @__PURE__ */ e.jsx("p", { className: "gl-hint gl-comp-embedded-others", children: r("Enabling also returns {count} other files to Original: {files}. A workspace keeps one kind of compensation, and these draw from their own embedded matrix.", {
                    count: l.length,
                    files: l.join(", ")
                  }) }),
                  te ? /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flow-enable-progress", role: "status", children: [
                    Ne ? r("Preparing editor… {percent}%", { percent: Math.round(Ne.fraction * 100) }) : r("Preparing editor…"),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "gl-btn-ghost",
                        disabled: (Ne == null ? void 0 : Ne.phase) === "cancelling",
                        onClick: p,
                        children: r((Ne == null ? void 0 : Ne.phase) === "cancelling" ? "Cancelling…" : "Cancel")
                      }
                    )
                  ] }) : /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-btn",
                      disabled: !o || d && !qe,
                      onClick: () => void ir(),
                      children: r("Enable matrix editing")
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-flow-enable", "aria-labelledby": "comp-flow-empty-heading", children: [
                /* @__PURE__ */ e.jsxs("p", { className: "gl-comp-pane-line", children: [
                  /* @__PURE__ */ e.jsx("span", { id: "comp-flow-empty-heading", children: r("Empty matrix") }),
                  /* @__PURE__ */ e.jsx(
                    Ks,
                    {
                      label: r("About the empty matrix"),
                      text: r("Start from an identity matrix over the file's fluorescence channels, every spillover at zero, and set the coefficients by hand.")
                    }
                  )
                ] }),
                d && (!H || !!(Re != null && Re.error)) && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement is-compact", children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: qe,
                      disabled: te,
                      onChange: (s) => un(s.currentTarget.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: r("Recompute existing gate memberships in compensated coordinates.") })
                ] }),
                te ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-flow-enable-progress", role: "status", children: r("Preparing editor…") }) : /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gl-btn-ghost",
                    disabled: !o || d && !qe,
                    onClick: () => void tr(),
                    children: r("Start from an empty matrix")
                  }
                )
              ] })
            ] }),
            _ && /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-pane-matrix", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Edit coefficients") }),
              !(j && Object.keys(ue).length > 0) && /* @__PURE__ */ e.jsx("p", { className: "gl-comp-pane-line", children: r("Select a pair in the matrix to change its coefficient.") }),
              j && Object.keys(ue).length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                lr(),
                /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-staged-actions", children: [
                  /* @__PURE__ */ e.jsxs("span", { children: [
                    r("{count} pending edits", { count: Object.keys(ue).length }),
                    (C == null ? void 0 : C.scientific.kind) === "cytof-spillover" ? ` · ${r("{files} checked FCS files", { files: yn })}` : ""
                  ] }),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: te,
                      onClick: () => {
                        Nt({}), Dn({}), gs(!1), he(null);
                      },
                      children: r("Discard")
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-btn",
                      disabled: te || !fs || Ie !== null || ze !== null || !o || (C == null ? void 0 : C.scientific.kind) === "cytof-spillover" && yn === 0,
                      onClick: () => void dr(),
                      children: r("Apply revised matrix")
                    }
                  )
                ] })
              ] })
            ] }),
            n.instrument === "cytof" && !_ && /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: r("Choose a CyTOF spillover matrix in the main panel.") })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-pane-section gl-comp-pane-review", children: [
            /* @__PURE__ */ e.jsxs("section", { children: [
              /* @__PURE__ */ e.jsxs("h3", { children: [
                r("Review scope"),
                /* @__PURE__ */ e.jsx(Ks, { label: r("About the review scope"), text: r("The population and the events the biplots, the attention ranking and the sweeps are drawn from. Membership is frozen from the current assay; Apply always uses every event.") })
              ] }),
              /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-review-population", children: [
                /* @__PURE__ */ e.jsx("span", { children: r("Review population") }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": r("Compensation review population"),
                    value: (de == null ? void 0 : de.id) ?? "all",
                    disabled: Ie !== null || ze !== null,
                    onChange: (s) => cs(s.currentTarget.value),
                    children: [
                      /* @__PURE__ */ e.jsx("option", { value: "all", children: r("All Events") }),
                      P.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.id, children: `${"· ".repeat(s.depth)}${s.name} (${s.eventCount.toLocaleString()})` }, s.id))
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx("small", { title: r("{count} events · applies to biplots, attention ranking, and sweeps; membership frozen from the current assay", {
                  count: Se.toLocaleString()
                }), children: r("{count} events", { count: Se.toLocaleString() }) })
              ] }),
              be !== "global" && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-preview-events", children: [
                /* @__PURE__ */ e.jsx("span", { children: r("Pair preview") }),
                /* @__PURE__ */ e.jsxs(
                  "select",
                  {
                    "aria-label": r("Compensation pair preview event count"),
                    value: String(Ft),
                    disabled: te,
                    onChange: (s) => {
                      const u = s.currentTarget.value;
                      wa(u === "all" ? "all" : Number(u));
                    },
                    children: [
                      Po.map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: r("{count} events", { count: s.toLocaleString() }) }, s)),
                      /* @__PURE__ */ e.jsx("option", { value: "all", children: r("All available") })
                    ]
                  }
                ),
                /* @__PURE__ */ e.jsx("small", { title: r("Controls the frozen event set shown in the selected-pair Original and comparison biplots. Applying compensation still processes every event."), children: r("Showing {shown} of {total}; Apply always uses all events.", {
                  shown: ot.length.toLocaleString(),
                  total: Se.toLocaleString()
                }) })
              ] })
            ] }),
            y !== void 0 && M !== void 0 && E && /* @__PURE__ */ e.jsxs("section", { children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Apply") }),
              y !== void 0 && M !== void 0 && E && /* @__PURE__ */ e.jsxs(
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
                        value: y,
                        disabled: te,
                        onChange: (s) => E(Number(s.currentTarget.value)),
                        children: Array.from({ length: M }, (s, u) => u + 1).map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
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
            (j || _) && /* @__PURE__ */ e.jsxs("section", { children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Tools") }),
              /* @__PURE__ */ e.jsx("div", { className: "gl-comp-drawer-buttons", children: Ec.map(({ id: s, label: u }) => /* @__PURE__ */ e.jsxs(
                "button",
                {
                  type: "button",
                  id: `comp-drawer-${s}-button`,
                  className: "gl-comp-drawer-toggle",
                  "aria-expanded": L[s],
                  "aria-controls": `comp-drawer-${s}`,
                  onClick: () => Xa(s),
                  children: [
                    /* @__PURE__ */ e.jsxs("span", { children: [
                      r(u),
                      s === "review" && Ot.length > 0 ? ` (${Ot.length})` : ""
                    ] }),
                    /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(Wi, { open: L[s], size: 12 }) })
                  ]
                },
                s
              )) })
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "gl-comp-pane-section gl-comp-pane-display", children: j ? /* @__PURE__ */ e.jsxs("section", { children: [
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
                      value: wn,
                      "aria-label": r("Compensation biplot density smoothing"),
                      onChange: (s) => ga(Number(s.currentTarget.value))
                    }
                  ),
                  /* @__PURE__ */ e.jsx("output", { children: wn })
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
                      value: $t,
                      "aria-label": r("Compensation biplot point alpha"),
                      onChange: (s) => va(Number(s.currentTarget.value))
                    }
                  ),
                  /* @__PURE__ */ e.jsx("output", { children: $t.toFixed(2) })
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
                      value: Rt,
                      "aria-label": r("Compensation biplot point size"),
                      onChange: (s) => ya(Number(s.currentTarget.value))
                    }
                  ),
                  /* @__PURE__ */ e.jsxs("output", { children: [
                    Rt.toFixed(1),
                    "×"
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ e.jsx(
              Fr,
              {
                className: "gl-comp-density-colour",
                value: R,
                onChange: U
              }
            )
          ] }) : /* @__PURE__ */ e.jsx("p", { className: "gl-hint", children: r("The biplot settings apply once a matrix is shown.") }) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "gl-prop-body gl-comp-body", children: [
          j && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-workspace-tabs", role: "tablist", "aria-label": r("Compensation workspace"), children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": be === "matrix",
                className: be === "matrix" ? "active" : void 0,
                onClick: () => {
                  Z(null), ln("matrix");
                },
                children: r("Matrix")
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": be === "global",
                className: be === "global" ? "active" : void 0,
                onClick: () => {
                  Z(null), ln("global");
                },
                children: r("Global inspector")
              }
            ),
            j.kind === "cytof" && /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": be === "screen",
                className: be === "screen" ? "active" : void 0,
                onClick: () => {
                  Z(null), ln("screen");
                },
                children: [
                  r("Check"),
                  Tn.result && Ei > 0 ? ` (${Ei})` : ""
                ]
              }
            ),
            /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": be === "attention",
                className: be === "attention" ? "active" : void 0,
                onClick: () => {
                  Z(null), ln("attention");
                },
                children: [
                  r("Flagged"),
                  ye.length > 0 ? ` (${ye.length})` : ""
                ]
              }
            )
          ] }),
          n.instrument === "cytof" && /* @__PURE__ */ e.jsx(
            "input",
            {
              ref: xi,
              type: "file",
              accept: ".csv,.tsv,.txt,text/csv,text/tab-separated-values,text/plain",
              className: "gl-sr-only",
              "aria-label": r("Choose CyTOF spillover matrix"),
              onChange: (s) => void Qa(s)
            }
          ),
          hi && /* @__PURE__ */ e.jsx("div", { className: mi ? "gl-comp-error" : "gl-comp-status", role: mi ? "alert" : "status", children: r(hi) }),
          n.instrument === "cytof" && (!_ || me) && /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-cytof-import", "aria-labelledby": "comp-cytof-import-heading", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-panel-head gl-comp-import-head", children: [
              /* @__PURE__ */ e.jsxs("div", { children: [
                /* @__PURE__ */ e.jsx("h3", { id: "comp-cytof-import-heading", children: r("CyTOF spillover matrix") }),
                /* @__PURE__ */ e.jsx("span", { children: r("Linear counts → non-negative least squares → arcsinh display") })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "gl-comp-import-actions", children: /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  className: me ? "gl-btn-ghost" : "gl-btn",
                  disabled: te,
                  onClick: Fs,
                  children: r(me ? "Choose another matrix…" : "Import matrix…")
                }
              ) })
            ] }),
            pi && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: r(pi) }),
            me && Me && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-import-body", children: [
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-import-summary", children: [
                /* @__PURE__ */ e.jsxs("div", { children: [
                  /* @__PURE__ */ e.jsx("strong", { children: me.fileName }),
                  /* @__PURE__ */ e.jsx("span", { children: r("{sources} sources × {receivers} receivers", {
                    sources: me.matrix.sourceChannels.length,
                    receivers: me.matrix.receiverChannels.length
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
                      disabled: te,
                      onClick: () => vn(new Set(Me.matchedChannels)),
                      children: r("All matched")
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: te,
                      title: r("Include only the matched channels that carry a marker name, leaving out those named by their isotope alone (such as 131Xe or 133Cs) or not named at all"),
                      onClick: () => vn(new Set(Me.matchedChannels.filter((s) => Ir(Rc(n, s), s)))),
                      children: r("Named only")
                    }
                  ),
                  /* @__PURE__ */ e.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      disabled: te,
                      onClick: () => vn(/* @__PURE__ */ new Set()),
                      children: r("None")
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("div", { className: "gl-comp-channel-grid", children: me.matrix.receiverChannels.map((s) => {
                const u = Me.matchedChannels.includes(s);
                return /* @__PURE__ */ e.jsxs("label", { className: u ? "" : "is-unavailable", title: u ? s : r("{channel} is not uniquely present in this FCS file", { channel: s }), children: [
                  /* @__PURE__ */ e.jsx(
                    "input",
                    {
                      type: "checkbox",
                      checked: it.has(s),
                      disabled: !u || te,
                      onChange: (b) => Ja(s, b.currentTarget.checked)
                    }
                  ),
                  /* @__PURE__ */ e.jsx("span", { children: Ht(n, s).combined }),
                  !u && /* @__PURE__ */ e.jsx("small", { children: r("not matched") })
                ] }, s);
              }) }),
              (me.validationWarnings.length > 0 || Me.warnings.length > 0) && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "status", children: /* @__PURE__ */ e.jsx("span", { children: r("{count} review items: {messages}", {
                count: me.validationWarnings.length + Me.warnings.length,
                messages: [
                  ...me.validationWarnings.map(({ message: s }) => s),
                  ...Me.warnings.map(({ message: s }) => s)
                ].map((s) => r(s)).join(" ")
              }) }) }),
              Me.blockers.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: Me.blockers.map(({ message: s }) => r(s)).join(" ") }),
              d && /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-gate-acknowledgement", children: [
                /* @__PURE__ */ e.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: qe,
                    disabled: te,
                    onChange: (s) => un(s.currentTarget.checked)
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { children: r("I understand that existing gates are retained, but their memberships will be recomputed using the compensated coordinates.") })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-apply-row", children: [
                /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-apply-copy", children: [
                  /* @__PURE__ */ e.jsx("span", { children: te ? Ne ? r("{phase}… {percent}% ({processed} / {total} events)", {
                    phase: r(Ne.phase === "cancelling" ? "Cancelling" : Ne.phase === "preparing" ? "Preparing" : "Applying"),
                    percent: Math.round(Ne.fraction * 100),
                    processed: Ne.processedEvents.toLocaleString(),
                    total: Ne.totalEvents.toLocaleString()
                  }) : r("Preparing compensation…") : r("The Original assay is retained and can be restored at any time.") }),
                  /* @__PURE__ */ e.jsx("strong", { className: yn === 0 ? "is-empty" : void 0, children: yn === 0 ? r("No FCS files are checked. Select at least one file in Samples.") : r("Applies atomically to {files} checked FCS files · {events} total events", {
                    files: yn,
                    events: Da.toLocaleString()
                  }) })
                ] }),
                te ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gl-btn-ghost",
                    disabled: (Ne == null ? void 0 : Ne.phase) === "cancelling",
                    onClick: p,
                    children: r((Ne == null ? void 0 : Ne.phase) === "cancelling" ? "Cancelling…" : "Cancel")
                  }
                ) : /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    type: "button",
                    className: "gl-btn",
                    disabled: !o || yn === 0 || !Me.canApply || d && !qe,
                    onClick: () => void er(),
                    children: r("Apply NNLS compensation")
                  }
                )
              ] }),
              h.length > 0 && m && /* @__PURE__ */ e.jsxs(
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
                          value: (jn == null ? void 0 : jn.id) ?? "",
                          disabled: te,
                          onChange: (s) => {
                            gi(s.currentTarget.value), Et(!1);
                          },
                          children: h.map((s) => /* @__PURE__ */ e.jsx("option", { value: s.id, children: s.label === s.id ? s.id : `${s.label} (${s.id})` }, s.id))
                        }
                      )
                    ] }),
                    /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-adopt-confirm", children: [
                      /* @__PURE__ */ e.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: xs,
                          disabled: te,
                          onChange: (s) => Et(s.currentTarget.checked)
                        }
                      ),
                      /* @__PURE__ */ e.jsx("span", { children: r("I confirm this assay was computed from the selected source assay using this exact matrix and channel set.") })
                    ] }),
                    /* @__PURE__ */ e.jsx(
                      "button",
                      {
                        type: "button",
                        className: "gl-btn-ghost",
                        disabled: te || !jn || !xs || yn === 0 || !Me.canApply || d && !qe,
                        onClick: () => void nr(),
                        children: r("Use existing assay — no recomputation")
                      }
                    )
                  ]
                }
              )
            ] })
          ] }),
          Ai && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-error", role: "alert", children: r("The embedded compensation matrix contains non-finite values and cannot be applied.") }),
          Ti.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-warning", role: "status", children: [
            /* @__PURE__ */ e.jsx("span", { children: r("{count} off-diagonal coefficients are above 100%. Review the matrix source before applying it.", {
              count: Ti.length
            }) }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => se((s) => ({ ...s, review: !0 })), children: r("Review details") })
          ] }),
          _ && ee.state === "stale" && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "status", children: r("This profile cannot be applied to the current sample context. Open the review queue for exact reasons.") }),
          j && be === "matrix" ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: "gl-comp-common-path",
              style: { gridTemplateColumns: ws ? `minmax(440px, 1fr) 8px ${ge}px` : "minmax(0, 1fr)" },
              children: [
                /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-matrix-panel", "aria-labelledby": "comp-matrix-heading", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-panel-head gl-comp-matrix-head", children: [
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("h3", { id: "comp-matrix-heading", children: r(j.title) }),
                      /* @__PURE__ */ e.jsx("span", { children: r(j.subtitle) })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrix-head-actions", children: [
                      /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-matrix-size", role: "group", "aria-label": r("Matrix size"), children: [
                        /* @__PURE__ */ e.jsx(
                          "button",
                          {
                            type: "button",
                            className: "gl-mini-btn",
                            "aria-pressed": bs === "fit",
                            title: r("Fit the whole matrix to the panel; where the cells are too small for their values they show colour alone, and each names its value on hover"),
                            onClick: () => yi("fit"),
                            children: r("Fit")
                          }
                        ),
                        /* @__PURE__ */ e.jsx(
                          "input",
                          {
                            type: "range",
                            min: ut.least,
                            max: ut.largest,
                            step: 1,
                            value: on,
                            "aria-label": r("Cell size"),
                            title: r("Cell size: {size} px", { size: on }),
                            onChange: (s) => yi(Number(s.currentTarget.value))
                          }
                        )
                      ] }),
                      dt && /* @__PURE__ */ e.jsx("span", { className: "gl-comp-inline-edit-note", children: r("Edit cells directly (%)") }),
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
                          onClick: () => di(!0),
                          children: r("Export CSV…")
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsx("div", { className: "gl-comp-matrix-scroll", ref: _a, children: /* @__PURE__ */ e.jsxs(
                    "div",
                    {
                      className: `gl-comp-matrix-stage${dt ? " is-flow-inline" : ""}${Ha ? "" : " is-values-hidden"}`,
                      style: {
                        width: 18 + ht.rowLabelWidth + j.receiverAxisKeys.length * on + ht.overhang,
                        "--gl-comp-row-label-w": `${ht.rowLabelWidth}px`,
                        "--gl-comp-col-label-w": `${ht.columnLabelWidth}px`,
                        "--gl-comp-col-label-h": `${ht.columnLabelHeight}px`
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
                                  gridTemplateColumns: `repeat(${j.receiverAxisKeys.length}, ${on}px)`
                                },
                                children: ke.map((s, u) => /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: (z == null ? void 0 : z.receiverIndex) === u ? "is-selected" : void 0,
                                    title: s.combined,
                                    children: /* @__PURE__ */ e.jsx("span", { children: s.combined })
                                  },
                                  j.receiverAxisKeys[u]
                                ))
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                className: "gl-comp-row-labels",
                                "aria-label": r("Source channel labels"),
                                style: {
                                  gridTemplateRows: `repeat(${j.sourceAxisKeys.length}, ${on}px)`
                                },
                                children: je.map((s, u) => /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    className: (z == null ? void 0 : z.sourceIndex) === u ? "is-selected" : void 0,
                                    title: s.combined,
                                    children: s.combined
                                  },
                                  j.sourceAxisKeys[u]
                                ))
                              }
                            ),
                            /* @__PURE__ */ e.jsx(
                              "div",
                              {
                                ref: vi,
                                className: "gl-comp-matrix shows-values",
                                role: "grid",
                                "aria-label": r("Compensation matrix; source rows and receiver columns"),
                                "aria-rowcount": j.sourceAxisKeys.length,
                                "aria-colcount": j.receiverAxisKeys.length,
                                style: {
                                  gridTemplateColumns: `repeat(${j.receiverAxisKeys.length}, ${on}px)`,
                                  gridTemplateRows: `repeat(${j.sourceAxisKeys.length}, ${on}px)`
                                },
                                children: j.matrix.map((s, u) => /* @__PURE__ */ e.jsx(
                                  "div",
                                  {
                                    role: "row",
                                    className: "gl-comp-matrix-row",
                                    "aria-rowindex": u + 1,
                                    children: s.map((b, w) => {
                                      const T = j.sourceAxisKeys[u], I = j.receiverAxisKeys[w], K = `${T}${_e}${I}`, X = ue[K], Y = X ?? b, J = T === I, ae = (z == null ? void 0 : z.sourceIndex) === u && z.receiverIndex === w, fe = (z == null ? void 0 : z.sourceIndex) === u, pn = (z == null ? void 0 : z.receiverIndex) === w, Je = je[u], an = ke[w], fn = j.kind === "cytof" ? Jn(T, I) : null, Fn = qo(
                                        Y,
                                        $i,
                                        J
                                      ), Wn = j.receiverAxisKeys.findIndex((we) => we !== T), qn = ie === K, mt = ie === null && u === 0 && w === Wn, Gn = Number.isFinite(Y) ? Y === 0 ? "" : (Y * 100).toFixed(1) : String(Y), Nn = fn && fn !== "other" && fn !== "self" ? ` · ${fn}` : "", Ut = Aa[K] ?? $c(Y);
                                      return dt && !J ? /* @__PURE__ */ e.jsx(
                                        Qn,
                                        {
                                          role: "gridcell",
                                          className: `gl-comp-cell gl-comp-cell-input${ae ? " selected" : ""}${qn ? " is-pinned" : ""}${X === void 0 ? "" : " is-staged"}${fe ? " is-selected-source" : ""}${pn ? " is-selected-receiver" : ""}`,
                                          min: "0",
                                          step: "0.1",
                                          value: Ut,
                                          disabled: te,
                                          "data-source-index": u,
                                          "data-receiver-index": w,
                                          "aria-colindex": w + 1,
                                          "aria-selected": qn,
                                          "aria-label": r("{source} source to {receiver} receiver coefficient, percent{pending}", {
                                            source: Je.combined,
                                            receiver: an.combined,
                                            pending: X === void 0 ? "" : r(", pending edit")
                                          }),
                                          title: r("{source} → {receiver} · type or drag vertically to edit spillover percentage{pending}", {
                                            source: Je.combined,
                                            receiver: an.combined,
                                            pending: X === void 0 ? "" : r(" · pending edit")
                                          }),
                                          style: Fn,
                                          onFocus: () => ne(K),
                                          onMouseEnter: () => Z(K),
                                          onMouseLeave: () => Z((we) => we === K ? null : we),
                                          onClick: () => ne(K),
                                          onValueChange: (we) => {
                                            ne(K), Dn((oe) => ({ ...oe, [K]: we })), we.trim() !== "" && Number.isFinite(Number(we)) && An(K, Number(we) / 100);
                                          },
                                          onBlur: () => {
                                            Dn((we) => {
                                              if (!(K in we)) return we;
                                              const oe = { ...we };
                                              return delete oe[K], oe;
                                            });
                                          }
                                        },
                                        I
                                      ) : /* @__PURE__ */ e.jsx(
                                        "button",
                                        {
                                          type: "button",
                                          role: "gridcell",
                                          className: `gl-comp-cell${J ? " diagonal" : ""}${ae ? " selected" : ""}${qn ? " is-pinned" : ""}${X === void 0 ? "" : " is-staged"}${fe ? " is-selected-source" : ""}${pn ? " is-selected-receiver" : ""}`,
                                          disabled: J,
                                          tabIndex: J ? -1 : ae || mt ? 0 : -1,
                                          "data-source-index": u,
                                          "data-receiver-index": w,
                                          "data-interaction": fn ?? void 0,
                                          "aria-colindex": w + 1,
                                          "aria-pressed": J ? void 0 : qn,
                                          "aria-label": J ? r("{channel} diagonal: {value}", { channel: Je.combined, value: Ae(Y) }) : r("{source} source to {receiver} receiver: {value}{pending}{interaction}", {
                                            source: Je.combined,
                                            receiver: an.combined,
                                            value: Ae(Y),
                                            pending: X === void 0 ? "" : r(" (pending edit)"),
                                            interaction: Nn
                                          }),
                                          title: J ? `${Je.combined} · self · ${Ae(Y)}` : `${Je.combined} → ${an.combined} · ${Ae(Y)}${X === void 0 ? "" : " · pending edit"}${Nn}`,
                                          style: Fn,
                                          onFocus: () => {
                                            J || ne(K);
                                          },
                                          onMouseEnter: () => {
                                            J || Z(K);
                                          },
                                          onMouseLeave: () => Z((we) => we === K ? null : we),
                                          onClick: () => ne(K),
                                          onKeyDown: (we) => or(we, u, w),
                                          children: /* @__PURE__ */ e.jsx("span", { children: Gn })
                                        },
                                        I
                                      );
                                    })
                                  },
                                  j.sourceAxisKeys[u]
                                ))
                              }
                            )
                          ] })
                        ] })
                      ]
                    }
                  ) })
                ] }),
                ws && Kt(),
                ws && zt(() => {
                  Z(null), ne(null);
                })
              ]
            }
          ) : j && be === "global" ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: `gl-comp-common-path gl-comp-global-path${tt ? " has-details" : ""}`,
              style: {
                gridTemplateColumns: tt ? `minmax(440px, 1fr) 8px ${ge}px` : "minmax(0, 1fr)"
              },
              children: [
                /* @__PURE__ */ e.jsx(
                  jc,
                  {
                    stateKey: q,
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
                          onChange: (s) => jt(s.currentTarget.value),
                          children: [
                            /* @__PURE__ */ e.jsx("option", { value: "relevant", children: r("Matrix-linked / relevant") }),
                            /* @__PURE__ */ e.jsx("option", { value: "nonzero", children: r("Non-zero coefficients") }),
                            j.kind === "cytof" && /* @__PURE__ */ e.jsx("option", { value: "physical", children: r("Physical CyTOF relationships") }),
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
                          onChange: (s) => ha(s.currentTarget.value),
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
                          value: nt,
                          placeholder: r("Find channel…"),
                          "aria-label": r("Search global compensation pairs"),
                          onChange: (s) => ai(s.currentTarget.value)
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
                            value: rt,
                            "aria-label": r("Global compensation plot size"),
                            onChange: (s) => pa(Number(s.currentTarget.value))
                          }
                        ),
                        /* @__PURE__ */ e.jsx("output", { children: r("{size}px", { size: rt }) })
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn gl-comp-global-export",
                          disabled: !(pe != null && pe.ready) || He.length === 0,
                          title: r("Export the currently filtered pairs as locked Original and Compensated comparison pages"),
                          onClick: () => ui(!0),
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
                            shown: js.length.toLocaleString(),
                            total: Se.toLocaleString(),
                            population: (de == null ? void 0 : de.name) ?? r("All Events")
                          })
                        }
                      )
                    ] }),
                    children: pe ? pe.ready ? He.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r("No pairs match the current filter. Choose another filter or clear the channel search.") }) : Pe === "compact" ? /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "gl-comp-global-gallery",
                        "data-event-signature": pe.dataset.eventSignature,
                        children: He.map((s) => Is(s, pe.dataset))
                      }
                    ) : Pe === "matrix" && j ? /* @__PURE__ */ e.jsxs(
                      "div",
                      {
                        ref: Ni,
                        className: "gl-comp-global-matrix",
                        "data-event-signature": pe.dataset.eventSignature,
                        "data-tile-size": Ss,
                        role: "grid",
                        "aria-label": r("Compensation pairs arranged as the matrix"),
                        style: { gridTemplateColumns: `92px repeat(${j.receiverChannels.length}, ${Ss}px)` },
                        children: [
                          /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-matrix-corner", children: [
                            /* @__PURE__ */ e.jsx("span", { children: r("Source ↓") }),
                            /* @__PURE__ */ e.jsx("span", { children: r("Receiver →") })
                          ] }),
                          j.receiverChannels.map((s, u) => /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-matrix-col", title: s.combined, children: [
                            /* @__PURE__ */ e.jsx("strong", { children: s.label }),
                            /* @__PURE__ */ e.jsx("small", { children: s.pnn })
                          ] }, `col-${u}`)),
                          j.sourceChannels.map((s, u) => /* @__PURE__ */ e.jsxs(A.Fragment, { children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-global-matrix-row", title: s.combined, children: [
                              /* @__PURE__ */ e.jsx("strong", { children: s.label }),
                              /* @__PURE__ */ e.jsx("small", { children: s.pnn })
                            ] }),
                            j.receiverChannels.map((b, w) => {
                              const T = Ka.get(`${u}:${w}`);
                              if (T) return Is(T, pe.dataset, Ss);
                              const I = j.sourceAxisKeys[u] === j.receiverAxisKeys[w];
                              return /* @__PURE__ */ e.jsx(
                                "div",
                                {
                                  className: `gl-comp-global-matrix-blank${I ? " is-diagonal" : ""}`,
                                  title: I ? r("{channel} into itself", { channel: s.label }) : r("{source} into {receiver}: not shown under the current filter", { source: s.label, receiver: b.label }),
                                  children: I ? /* @__PURE__ */ e.jsx("span", { children: s.label }) : null
                                },
                                `${u}:${w}`
                              );
                            })
                          ] }, `row-${u}`))
                        ]
                      }
                    ) : /* @__PURE__ */ e.jsx(
                      "div",
                      {
                        className: "gl-comp-global-groups",
                        "data-event-signature": pe.dataset.eventSignature,
                        "data-layout": Pe,
                        children: Cs.map((s) => /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-global-group", children: [
                          /* @__PURE__ */ e.jsxs("header", { children: [
                            /* @__PURE__ */ e.jsx("span", { children: r(Pe === "source" ? "Source channel" : "Receiver") }),
                            /* @__PURE__ */ e.jsx("strong", { title: s.channel.combined, children: s.channel.label }),
                            /* @__PURE__ */ e.jsx("small", { children: s.channel.pnn }),
                            /* @__PURE__ */ e.jsx("em", { children: r("{count} pairs", { count: s.pairs.length }) })
                          ] }),
                          /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-group-plots", children: s.pairs.map((u) => Is(u, pe.dataset)) })
                        ] }, s.channel.key))
                      }
                    ) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r(pe.reason) }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-global-empty", children: r("No matrix is available for the global inspector.") })
                  }
                ),
                tt && Kt(),
                tt && zt(() => rs(!1), !0)
              ]
            }
          ) : j && be === "screen" && j.kind === "cytof" ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: "gl-comp-common-path",
              style: { gridTemplateColumns: `minmax(440px, 1fr) 8px ${ge}px` },
              children: [
                /* @__PURE__ */ e.jsx(
                  wl,
                  {
                    state: Tn,
                    channelLabel: (s) => Ht(n, s).label,
                    populationName: (de == null ? void 0 : de.name) ?? null,
                    selected: ie ? { source: ie.split(_e)[0], receiver: ie.split(_e)[1] } : null,
                    onSelect: (s, u) => {
                      Z(null), ne(`${s}${_e}${u}`);
                    },
                    isStaged: (s, u) => ue[`${s}${_e}${u}`] !== void 0,
                    canStage: !!C && !te,
                    pairInMatrix: (s, u) => !!C && C.scientific.matrix.sourceChannels.includes(s) && C.scientific.matrix.receiverChannels.includes(u),
                    onStage: (s) => {
                      for (const u of s) An(`${u.source}${_e}${u.receiver}`, u.value);
                    },
                    onRunAgain: () => Ta((s) => s + 1)
                  }
                ),
                Kt(),
                zt()
              ]
            }
          ) : j ? /* @__PURE__ */ e.jsxs(
            "div",
            {
              ref: En,
              className: "gl-comp-common-path",
              style: { gridTemplateColumns: `minmax(440px, 1fr) 8px ${ge}px` },
              children: [
                /* @__PURE__ */ e.jsxs("section", { className: "gl-comp-attention gl-comp-attention-panel", "aria-labelledby": "comp-attention-heading", children: [
                  /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-head", children: [
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("h3", { id: "comp-attention-heading", children: r("Flagged pairs") }),
                      /* @__PURE__ */ e.jsx("p", { children: r(j.kind === "cytof" ? "This is your follow-up queue. Every pair is read against the events in Check; flag a pair here to run exact sweeps, which change one coefficient at a time across four user-bounded values using the same frozen events." : "This is your follow-up queue. Suggestions are a population-scoped evidence screen, not a verdict and not automatically included. Exact sweeps change one coefficient at a time across four user-bounded values using the same frozen events.") })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-actions", children: [
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx("span", { children: r("Sweep workers") }),
                        /* @__PURE__ */ e.jsx(
                          "select",
                          {
                            "aria-label": r("Compensation sweep workers"),
                            value: ds,
                            disabled: Ie !== null || ze !== null,
                            onChange: (s) => us(Number(s.currentTarget.value)),
                            children: Array.from({ length: Oo }, (s, u) => u + 1).map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
                          }
                        )
                      ] }),
                      Ie ? /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-btn-ghost", onClick: cr, children: r("Cancel sweep") }) : /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-btn",
                          disabled: !C || !O || sn.length === 0 || ks > 0 || te || ze !== null,
                          onClick: () => void rr(),
                          children: r("Run four-value sweeps ({count})", { count: sn.length })
                        }
                      )
                    ] })
                  ] }),
                  j.kind !== "cytof" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-scope", children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Suggestions computed for {population} from up to {count} frozen events.", {
                      population: (de == null ? void 0 : de.name) ?? r("All Events"),
                      count: Math.min(Se, at.length).toLocaleString()
                    }) }),
                    /* @__PURE__ */ e.jsxs("label", { className: "gl-comp-evidence-mode", children: [
                      /* @__PURE__ */ e.jsx("span", { children: r("Evidence mode") }),
                      /* @__PURE__ */ e.jsxs(
                        "select",
                        {
                          "aria-label": r("Compensation evidence mode"),
                          value: cn,
                          disabled: te || Ie !== null || ze !== null,
                          onChange: (s) => {
                            Ca(s.currentTarget.value), ms((u) => u + 1), xn({}), kn({}), De(null);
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
                        disabled: te || Ie !== null || ze !== null,
                        onClick: () => {
                          ms((s) => s + 1), xn({}), kn({}), De(null), $e(!1), he(
                            r(ye.length === 1 ? "Recomputed compensation suggestions for {population}. {count} flagged pair was retained." : "Recomputed compensation suggestions for {population}. {count} flagged pairs were retained.", {
                              population: (de == null ? void 0 : de.name) ?? r("All Events"),
                              count: ye.length
                            })
                          );
                        },
                        children: r("Recompute suggestions")
                      }
                    ),
                    /* @__PURE__ */ e.jsxs("small", { children: [
                      r(cn === "biological" ? "Broad positive association is excluded because co-expression and cell size can mimic spill. High-tail shapes remain control-sensitive review prompts." : "Positive residual association may enter the shortlist only because you declared suitable control data."),
                      " ",
                      r("Sweep workers are separate from full-Apply workers.")
                    ] })
                  ] }),
                  j.kind === "cytof" && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-scope", children: /* @__PURE__ */ e.jsx("small", { children: r("Sweep workers are separate from full-Apply workers.") }) }),
                  Ie && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-sweep-progress", role: "status", "aria-live": "polite", children: [
                    /* @__PURE__ */ e.jsx("progress", { max: Math.max(1, Ie.total), value: Ie.completed }),
                    /* @__PURE__ */ e.jsx("span", { children: r("{completed} / {total} exact candidate solves · {workers} workers", {
                      completed: Ie.completed,
                      total: Ie.total,
                      workers: ds
                    }) })
                  ] }),
                  ci && /* @__PURE__ */ e.jsx("div", { className: "gl-comp-warning", role: "status", children: r(ci) }),
                  C ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-manual-followup", role: "group", "aria-label": r("Add compensation pair for follow-up"), children: [
                      /* @__PURE__ */ e.jsx("strong", { children: r("Add a pair") }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx("span", { children: r("Source channel") }),
                        /* @__PURE__ */ e.jsx(
                          qi,
                          {
                            label: r("Follow-up source channel"),
                            value: Xe,
                            options: j.sourceAxisKeys.flatMap((s, u) => Ee.has(s) ? [{ value: s, label: je[u].combined }] : []),
                            onChange: (s) => {
                              li(s), We === s && hs(j.receiverAxisKeys.find((u) => u !== s && Ee.has(u)) ?? "");
                            }
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: "→" }),
                      /* @__PURE__ */ e.jsxs("label", { children: [
                        /* @__PURE__ */ e.jsx("span", { children: r("Receiver") }),
                        /* @__PURE__ */ e.jsx(
                          qi,
                          {
                            label: r("Follow-up receiver channel"),
                            value: We,
                            options: j.receiverAxisKeys.flatMap((s, u) => s !== Xe && Ee.has(s) ? [{ value: s, label: ke[u].combined }] : []),
                            onChange: hs
                          }
                        )
                      ] }),
                      /* @__PURE__ */ e.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          disabled: !Xe || !We || Xe === We,
                          onClick: za,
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
                        sn.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-empty", children: r("No pairs are flagged yet. Tick “Flag for follow-up” in the inspector, add a pair above, or accept a suggestion below.") }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-sweep-list", children: sn.map((s, u) => {
                          const b = Fa[s.pairKey], w = $a === s.pairKey, T = lt(s.pairKey, s.coefficient), I = Ms(s.pairKey, s.coefficient);
                          return /* @__PURE__ */ e.jsxs("article", { className: `gl-comp-sweep-pair${ie === s.pairKey ? " is-selected" : ""}`, children: [
                            /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-sweep-pair-head-row", children: [
                              /* @__PURE__ */ e.jsxs(
                                "button",
                                {
                                  type: "button",
                                  className: "gl-comp-sweep-pair-head",
                                  "aria-expanded": w,
                                  onClick: () => {
                                    ne(s.pairKey), st(w ? null : s.pairKey);
                                  },
                                  children: [
                                    /* @__PURE__ */ e.jsx("span", { className: "gl-comp-sweep-rank", children: u + 1 }),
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
                                      shift: xe(s.evidence.normalizedNegativeShift ?? 0, 3),
                                      slope: xe(s.evidence.residualSlope ?? 0, 4)
                                    }) : r("visual review · residual groups insufficient") }),
                                    /* @__PURE__ */ e.jsx("span", { "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(Wi, { open: w, size: 12 }) })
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
                                  onChange: (K) => ct(s.pairKey, K.currentTarget.checked)
                                }
                              ) })
                            ] }),
                            w && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-sweep-pair-body", children: [
                              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-inline-bounds", children: [
                                /* @__PURE__ */ e.jsx("span", { children: r("Four values across") }),
                                /* @__PURE__ */ e.jsxs("label", { children: [
                                  r("Lower (%)"),
                                  /* @__PURE__ */ e.jsx(Qn, { step: "0.1", value: I.lowerPercent, disabled: te || Ie !== null || ze !== null, onValueChange: (K) => Lt(s.pairKey, s.coefficient, "lowerPercent", K) })
                                ] }),
                                /* @__PURE__ */ e.jsx("span", { children: r("to") }),
                                /* @__PURE__ */ e.jsxs("label", { children: [
                                  r("Upper (%)"),
                                  /* @__PURE__ */ e.jsx(Qn, { step: "0.1", value: I.upperPercent, disabled: te || Ie !== null || ze !== null, onValueChange: (K) => Lt(s.pairKey, s.coefficient, "upperPercent", K) })
                                ] }),
                                T.error && /* @__PURE__ */ e.jsx("small", { children: r(T.error) })
                              ] }),
                              b ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-sweep-values", children: b.values.map((K) => /* @__PURE__ */ e.jsxs(
                                "div",
                                {
                                  className: `gl-comp-sweep-value${K.isCurrent ? " is-current" : ""}${ue[s.pairKey] === K.value ? " is-staged" : ""}`,
                                  children: [
                                    /* @__PURE__ */ e.jsx(
                                      ts,
                                      {
                                        title: `${K.isCurrent ? `${r("Current")} · ` : ""}${(K.value * 100).toFixed(2)}%`,
                                        panel: K.preview.compensated,
                                        preview: K.preview,
                                        sourceLabel: s.source.label,
                                        receiverLabel: s.receiver.label,
                                        minimumSize: 150,
                                        maximumSize: 230,
                                        densitySmoothing: wn
                                      }
                                    ),
                                    /* @__PURE__ */ e.jsxs("dl", { children: [
                                      /* @__PURE__ */ e.jsxs("div", { children: [
                                        /* @__PURE__ */ e.jsx("dt", { children: r("Shift") }),
                                        /* @__PURE__ */ e.jsx("dd", { children: r("{value} MAD", { value: xe(K.preview.evidence.normalizedNegativeShift ?? 0, 3) }) })
                                      ] }),
                                      /* @__PURE__ */ e.jsxs("div", { children: [
                                        /* @__PURE__ */ e.jsx("dt", { children: r("Slope") }),
                                        /* @__PURE__ */ e.jsx("dd", { children: xe(K.preview.evidence.residualSlope ?? 0, 4) })
                                      ] }),
                                      j.kind === "cytof" && /* @__PURE__ */ e.jsxs("div", { children: [
                                        /* @__PURE__ */ e.jsx("dt", { children: r("Receiver zero") }),
                                        /* @__PURE__ */ e.jsxs("dd", { children: [
                                          (K.preview.compensated.zeroPile.receiver / Math.max(1, K.preview.eventCount) * 100).toFixed(1),
                                          "%"
                                        ] })
                                      ] })
                                    ] }),
                                    /* @__PURE__ */ e.jsx(
                                      "button",
                                      {
                                        type: "button",
                                        className: "gl-mini-btn",
                                        disabled: te || K.isCurrent,
                                        onClick: () => An(s.pairKey, K.value),
                                        children: r(K.isCurrent ? "Installed" : ue[s.pairKey] === K.value ? "Staged" : "Use this value")
                                      }
                                    )
                                  ]
                                },
                                `${s.pairKey}:${K.value}:${K.isCurrent}`
                              )) }) : /* @__PURE__ */ e.jsx("p", { children: r("Set or fast-preview the endpoints in the inspector, then run the four-value exact sweep. Panels use the same events and locked axes.") })
                            ] })
                          ] }, s.pairKey);
                        }) })
                      ] }),
                      j.kind !== "cytof" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-attention-section gl-comp-suggestions", children: [
                        /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-section-head", children: /* @__PURE__ */ e.jsxs("div", { children: [
                          /* @__PURE__ */ e.jsxs("h4", { children: [
                            r(cn === "biological" ? "Conservative suggestions" : "Control-data suggestions"),
                            " (",
                            Ge.items.length,
                            ")"
                          ] }),
                          /* @__PURE__ */ e.jsx("span", { children: r("{evaluable} evaluable of {screened} screened pairs for {population}. Inspect before flagging.", {
                            evaluable: Ge.evaluableCount.toLocaleString(),
                            screened: Ge.screenedCount.toLocaleString(),
                            population: (de == null ? void 0 : de.name) ?? r("All Events")
                          }) })
                        ] }) }),
                        Ge.items.length === 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-attention-empty", children: r("No pair met the residual-screen evidence requirements. Manual flagging remains available.") }) : /* @__PURE__ */ e.jsx("div", { className: "gl-comp-suggestion-list", children: Ge.items.map((s) => {
                          const u = Ws(s, j.kind, cn);
                          return /* @__PURE__ */ e.jsxs("article", { className: Bn.has(s.pairKey) ? "is-flagged" : void 0, children: [
                            /* @__PURE__ */ e.jsxs(
                              "button",
                              {
                                type: "button",
                                onClick: () => ne(s.pairKey),
                                children: [
                                  /* @__PURE__ */ e.jsxs("strong", { children: [
                                    s.source.label,
                                    " → ",
                                    s.receiver.label
                                  ] }),
                                  /* @__PURE__ */ e.jsx("em", { className: `gl-comp-suggestion-badge is-${u.category}`, children: r(u.label) }),
                                  /* @__PURE__ */ e.jsxs("span", { children: [
                                    s.interaction && s.interaction !== "other" ? `${s.interaction} · ` : "",
                                    r("{coefficient}% · shift {shift} MAD · slope {slope}", {
                                      coefficient: (s.coefficient * 100).toFixed(1),
                                      shift: xe(s.evidence.normalizedNegativeShift ?? 0, 3),
                                      slope: xe(s.evidence.residualSlope ?? 0, 4)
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
                                  checked: Bn.has(s.pairKey),
                                  "aria-label": r("Flag suggested {source} to {receiver} for follow-up", {
                                    source: s.source.label,
                                    receiver: s.receiver.label
                                  }),
                                  onChange: (b) => ct(s.pairKey, b.currentTarget.checked)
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
                Kt(),
                zt()
              ]
            }
          ) : /* @__PURE__ */ e.jsx("div", { className: "gl-tab-placeholder gl-comp-empty", children: /* @__PURE__ */ e.jsx("p", { children: r(_ ? "The compensated assay is installed, but its numerical profile record is unavailable for matrix inspection." : n.instrument === "cytof" ? "No CyTOF compensation profile is installed for this sample." : "This sample has no compatible embedded compensation matrix or imported profile.") }) }),
          (j || _) && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-advanced", role: "group", "aria-label": r("Advanced compensation tools"), children: [
            L.evidence && /* @__PURE__ */ e.jsxs("section", { id: "comp-drawer-evidence", role: "region", "aria-labelledby": "comp-drawer-evidence-button", className: "gl-comp-drawer-region", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Matrix evidence") }),
              _ ? C ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                /* @__PURE__ */ e.jsxs("dl", { className: "gl-comp-evidence-grid", children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Profile ID") }),
                    /* @__PURE__ */ e.jsx("dd", { children: C.profileId })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Created") }),
                    /* @__PURE__ */ e.jsx("dd", { children: new Date(C.createdAt).toLocaleString() })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Matrix source") }),
                    /* @__PURE__ */ e.jsx("dd", { children: Bc(C, r) })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Orientation") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("Source rows → receiver columns") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Imported dimensions") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("{sources} sources × {receivers} receivers", {
                      sources: C.scientific.matrix.sourceChannels.length,
                      receivers: C.scientific.matrix.receiverChannels.length
                    }) })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Applied solve") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r("{count} exact $PnN channels · {status}", {
                      count: _.includedPnns.length,
                      status: ee.state
                    }) })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Matrix hash") }),
                    /* @__PURE__ */ e.jsxs("dd", { title: C.matrixHash, children: [
                      C.matrixHash.slice(0, 19),
                      "…"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Profile hash") }),
                    /* @__PURE__ */ e.jsxs("dd", { title: C.profileHash, children: [
                      C.profileHash.slice(0, 19),
                      "…"
                    ] })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Provenance") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r(((Ki = C.provenance) == null ? void 0 : Ki.sourceDescription) ?? "No additional source note supplied") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("dt", { children: r("Estimation") }),
                    /* @__PURE__ */ e.jsx("dd", { children: r(((zi = C.provenance) == null ? void 0 : zi.estimationMethod) ?? "Imported coefficients preserved exactly") })
                  ] })
                ] }),
                /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-method-card", "aria-label": r("Installed compensation method"), children: [
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Pipeline") }),
                    /* @__PURE__ */ e.jsx("strong", { children: r(C.scientific.kind === "cytof-spillover" ? "Original counts → NNLS → Compensated counts → arcsinh display" : "Original values → linear matrix inverse → Compensated values → display transform") })
                  ] }),
                  /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("span", { children: r("Solver") }),
                    /* @__PURE__ */ e.jsx("strong", { children: C.scientific.solverVersion }),
                    /* @__PURE__ */ e.jsx("small", { children: C.scientific.solverSettings.map(({ key: s, value: u }) => `${s}=${String(u)}`).join(" · ") })
                  ] })
                ] }),
                Qe && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-impact", "aria-label": r("Original versus Compensated preview"), children: [
                  /* @__PURE__ */ e.jsx("div", { className: "gl-comp-impact-head", children: /* @__PURE__ */ e.jsxs("div", { children: [
                    /* @__PURE__ */ e.jsx("h4", { children: r("Original → Compensated impact") }),
                    /* @__PURE__ */ e.jsx("span", { children: r("Deterministic preview of {events} evenly spaced events across {channels} solve channels", {
                      events: Qe.previewEvents.toLocaleString(),
                      channels: _.includedPnns.length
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
                      /* @__PURE__ */ e.jsx("dd", { children: xe(Qe.medianAbsoluteDelta, 5) })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Maximum |Δ|") }),
                      /* @__PURE__ */ e.jsx("dd", { children: xe(Qe.maxAbsoluteDelta, 5) })
                    ] }),
                    /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Largest median shift") }),
                      /* @__PURE__ */ e.jsxs("dd", { title: Qe.mostChangedChannel, children: [
                        Qe.mostChangedChannel,
                        " · ",
                        xe(Qe.mostChangedChannelMedianDelta, 5)
                      ] })
                    ] }),
                    _.kind === "cytof-spillover" && /* @__PURE__ */ e.jsxs("div", { children: [
                      /* @__PURE__ */ e.jsx("dt", { children: r("Negative → zero") }),
                      /* @__PURE__ */ e.jsx("dd", { children: r("{count} preview values", { count: Qe.zeroedNegativeValues.toLocaleString() }) })
                    ] })
                  ] })
                ] })
              ] }) : /* @__PURE__ */ e.jsx("p", { children: r("{profile} · {method} · {count} exact $PnN channel bindings · {status}. The numerical profile record is not available in this live workspace state.", {
                profile: _.profileId,
                method: _t,
                count: _.includedPnns.length,
                status: ee.state
              }) }) : /* @__PURE__ */ e.jsx("p", { children: r("Embedded $SPILLOVER · {channels} matched channels · {warnings} coefficient warnings.", {
                channels: H.channels.length,
                warnings: Ts.length || r("no")
              }) })
            ] }),
            L.review && /* @__PURE__ */ e.jsxs("section", { id: "comp-drawer-review", role: "region", "aria-labelledby": "comp-drawer-review-button", className: "gl-comp-drawer-region", children: [
              /* @__PURE__ */ e.jsx("h3", { children: r("Review queue") }),
              /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-review-section", children: [
                /* @__PURE__ */ e.jsx("h4", { children: r("Matrix integrity") }),
                Ot.length > 0 ? /* @__PURE__ */ e.jsx("ul", { children: Ot.map((s) => /* @__PURE__ */ e.jsx("li", { children: r(s) }, s)) }) : /* @__PURE__ */ e.jsx("p", { children: r("No matrix-level items currently require review.") })
              ] }),
              ee.state === "ready" && j && j.kind !== "cytof" && /* @__PURE__ */ e.jsxs("div", { className: "gl-comp-review-section", children: [
                /* @__PURE__ */ e.jsx("h4", { children: r("Residual-evidence shortlist") }),
                /* @__PURE__ */ e.jsx("p", { children: r("Relative ranking of {screened}{candidateSuffix} non-zero or physically plausible pairs. It combines receiver-negative population shift, robust residual slope, upper-tail departure{zeroSuffix}.{modeNote} A high rank is a prompt to inspect, not proof that a coefficient is wrong.", {
                  screened: Ge.screenedCount.toLocaleString(),
                  candidateSuffix: Ge.candidateCount > Ge.screenedCount ? r(" of {count}", { count: Ge.candidateCount.toLocaleString() }) : "",
                  zeroSuffix: "",
                  modeNote: r(cn === "biological" ? " Broad positive association is excluded because biological co-expression and cell size can mimic spill." : " Positive residual association is enabled because control-data mode is active.")
                }) }),
                Ge.items.length > 0 ? /* @__PURE__ */ e.jsx("div", { className: "gl-comp-review-candidates", children: Ge.items.map((s) => /* @__PURE__ */ e.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => Oi(s.sourceIndex, s.receiverIndex),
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
                          shift: xe(s.evidence.normalizedNegativeShift ?? 0, 3),
                          slope: xe(s.evidence.residualSlope ?? 0, 4)
                        }),
                        j.kind === "cytof" ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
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
          Ra && j && /* @__PURE__ */ e.jsx(
            oa,
            {
              profileLabel: (C == null ? void 0 : C.name) ?? (V ? "SCE_spillover" : "embedded_FCS"),
              installedLabel: r(
                C ? "Installed matrix" : V ? "SCE spillover matrix" : "Embedded FCS matrix"
              ),
              installedMatrix: {
                ...Pt,
                matrix: j.matrix
              },
              workingMatrix: Ba,
              pendingEditCount: Object.keys(ue).length,
              onClose: () => di(!1)
            }
          ),
          La && /* @__PURE__ */ e.jsx(
            $l,
            {
              sampleName: t,
              populationName: (de == null ? void 0 : de.name) ?? r("All Events"),
              filterLabel: wi,
              pairCount: ji.length,
              onExport: hr,
              onClose: () => ui(!1)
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
function qc(n, t) {
  const a = n.visible !== !1, i = t.visible !== !1;
  return a || i ? !1 : n.sample === t.sample && n.stateKey === t.stateKey;
}
const Xc = A.memo(Wc, qc);
export {
  Xc as CompensationTab
};
