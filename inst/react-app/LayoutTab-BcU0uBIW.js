import { u as Rt, j as g, aa as ce, r as B, ab as Hg, ac as Xg, ad as of, L as xa, ae as Vg, af as Kg, ag as Gc, ah as qg, C as os, E as $c, N as Ug, ai as Zg, aj as Jg, ak as Qg, al as tv, am as Wc, an as Yc, ao as Hc, ap as Xc, aq as zn, ar as Ea, as as ir, at as Mi, au as ev, av as ji, aw as Ri, s as sf, z as ss, ax as ls, ay as ia, az as Pi, aA as lf, aB as nv, aC as cf, aD as uf, f as rv, aE as el, aF as av, aG as lr, G as iv, aH as Ii, aI as df, aJ as ff, aK as ee, aL as pf, aM as hf, aN as wr, aO as ov, aP as gf, a5 as sr, aQ as vf, aR as Vc, aS as sv, aT as mf, aU as nl, aV as cs, aW as lv, aX as cv, aY as uv, aZ as xf, a_ as jr, a$ as bf, b0 as Ji, b1 as dv, b2 as _n, b3 as Yn, b4 as Kc, b5 as ba, b6 as fv, b7 as yf, b8 as Ni, b9 as pv, ba as qc, bb as sn, bc as hv, bd as wf, be as Sf, bf as Ma, bg as gv, bh as rl, bi as vv, bj as mv, bk as xv, bl as bv, bm as yv, bn as Cf, bo as Ro, bp as us, bq as ds, br as Uc, bs as wv, bt as Sv, bu as Cv, bv as kv, bw as Ev, bx as Zc, by as Mv, bz as Dv, bA as Tv, bB as _v, bC as jv, bD as Rv, bE as Pv, bF as Iv, bG as Nv, bH as Ov, bI as Av, bJ as kf, bK as Ef, bL as fs, bM as Jc, bN as Qc, bO as tu, bP as Lv, bQ as zv, bR as Bv, bS as Fv, bT as Gv, bU as $v, bV as Wv, bW as Yv, bX as Hv, bY as Xv, bZ as eu, b_ as Vv, b$ as Kv, c0 as qv, c1 as Uv, c2 as Zv, c3 as Jv, c4 as ps, c5 as Po, c6 as Qv, c7 as nu, c8 as ai, c9 as tm, ca as Io, cb as Tn, cc as ru, cd as No, ce as em, Q as au, cf as nm, cg as rm, ch as am, ci as iu, cj as ou, ck as im, cl as ii, cm as om, cn as Oo, co as sm, cp as lm, cq as cm, cr as Mf, cs as um, ct as br, cu as su, cv as dm, cw as fm, cx as pm, cy as lu, cz as hm, cA as gm, cB as vm, cC as cu, cD as Oi, cE as Ao, cF as Df, cG as uu, cH as mm, cI as du, cJ as xm, cK as Tf, cL as bm, cM as ym, cN as wm, cO as Sm, cP as Cm, cQ as km, cR as Em, cS as Mm, cT as fu, cU as pu, cV as hu, cW as Dm, cX as Tm, cY as _m, cZ as gu, c_ as vu, c$ as jm, d0 as _f, d1 as mu, d2 as Rm, d3 as Pm, d4 as Im, d5 as Nm, d6 as Om, d7 as Am, d8 as Lm, d9 as zm, da as Bm, db as Fm, dc as Gm, l as Lo, dd as xu, de as bu, df as yu, dg as $m, dh as wu, di as Su, dj as Wm, dk as Ym } from "./embed-BbPcCyX7.js";
const Kn = ["bold", "italic", "sup", "sub"], Hm = { b: "bold", i: "italic", sup: "sup", sub: "sub" }, Xm = { bold: "b", italic: "i", sup: "sup", sub: "sub" }, Vm = 0.7, Km = 0.2;
function qm(t, e) {
  return Kn.every((n) => !t[n] == !e[n]);
}
function al(t) {
  const e = {};
  for (const n of Kn) t[n] && (e[n] = !0);
  return e.sup && e.sub && delete e.sub, e;
}
function Gr(t) {
  const e = [];
  for (const n of t) {
    if (!n.text) continue;
    const r = e.at(-1);
    r && qm(r, n) ? r.text += n.text : e.push({ ...al(n), text: n.text });
  }
  return e;
}
function jf(t) {
  const e = [], n = { bold: 0, italic: 0, sup: 0, sub: 0 };
  let r = "";
  const a = () => {
    if (!r) return;
    const s = {};
    for (const l of Kn) n[l] > 0 && (s[l] = !0);
    e.push({ ...s, text: r }), r = "";
  }, i = /<(\/?)(b|i|sup|sub)>|&(lt|amp);/g;
  let o = 0;
  for (let s = i.exec(t); s; s = i.exec(t)) {
    if (r += t.slice(o, s.index), o = i.lastIndex, s[3]) {
      r += s[3] === "lt" ? "<" : "&";
      continue;
    }
    const l = Hm[s[2]];
    s[1] && n[l] === 0 || (a(), n[l] += s[1] ? -1 : 1);
  }
  return r += t.slice(o), a(), Gr(e);
}
function Um(t) {
  return t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
function Zm(t) {
  return Gr(t).map((e) => {
    const n = Kn.filter((r) => e[r]).map((r) => Xm[r]);
    return n.map((r) => `<${r}>`).join("") + Um(e.text) + [...n].reverse().map((r) => `</${r}>`).join("");
  }).join("");
}
function Ai(t, e) {
  return e ? jf(t) : t ? [{ text: t }] : [];
}
function Rf(t) {
  return t.map((e) => e.text).join("");
}
function Pf(t) {
  return t.rich ? Rf(jf(t.text)) : t.text;
}
function Jm(t) {
  return t.some((e) => Kn.some((n) => e[n]));
}
function If(t) {
  return Jm(t) ? { text: Zm(t), rich: !0 } : { text: Rf(t), rich: !1 };
}
function Qm(t) {
  return t.flatMap((e) => [...e.text].map((n) => ({ ch: n, marks: al(e) })));
}
function il(t) {
  return Gr(t.map((e) => ({ ...e.marks, text: e.ch })));
}
function hs(t, e, n) {
  const r = Qi(t), a = Math.min(e, n), i = Math.max(e, n), o = a === i ? r.filter((l) => l.at === (a > 0 ? a - 1 : 0)) : r.filter((l) => l.at >= a && l.at < i), s = { bold: !1, italic: !1, sup: !1, sub: !1 };
  if (!o.length) return s;
  for (const l of Kn) s[l] = o.every((c) => c.marks[l] === !0);
  return s;
}
function Qi(t) {
  let e = 0;
  return Qm(t).map((n) => {
    const r = { ...n, at: e };
    return e += n.ch.length, r;
  });
}
function ol(t, e, n) {
  const r = { ...t };
  return n ? (r[e] = !0, e === "sup" && delete r.sub, e === "sub" && delete r.sup) : delete r[e], r;
}
function t0(t, e, n, r) {
  const a = Math.min(e, n), i = Math.max(e, n);
  if (a === i) return Gr(t);
  const o = !hs(t, a, i)[r];
  return il(Qi(t).map((s) => s.at >= a && s.at < i ? { ch: s.ch, marks: ol(s.marks, r, o) } : s));
}
function Cu(t, e) {
  let n = {};
  for (const r of Kn) t[r] && (n[r] = !0);
  for (const r of e) n = ol(n, r, !n[r]);
  return n;
}
function e0(t, e, n, r, a) {
  const i = Math.min(e, n), o = Math.max(e, n), s = Qi(t), l = s.filter((u) => u.at < i), c = s.filter((u) => u.at >= o);
  return il([...l, ...[...r].map((u) => ({ ch: u, marks: al(a) })), ...c]);
}
const n0 = ["bright", "dim", "int", "hi", "lo"];
function r0(t) {
  const e = Qi(t), n = e.map((i) => i.ch).join(""), r = /* @__PURE__ */ new Set(), a = (i) => /[A-Za-z]/.test(i) && /[A-Z0-9]/.test(i);
  for (const i of n.matchAll(/[A-Za-z0-9]+/g)) {
    const o = i[0], l = (i.index ?? 0) + o.length, c = n0.find((d) => o.endsWith(d) && o.length > d.length);
    if (c) {
      const d = o.slice(0, -c.length);
      if (/[A-Z0-9]$/.test(d) && a(d)) for (let f = l - c.length; f < l; f++) r.add(f);
    }
    const u = n[l] === "−" ? "-" : n[l];
    if ((u === "+" || u === "-") && a(o)) {
      const d = n[l + 1];
      (d === void 0 || !/[A-Za-z0-9]/.test(d) || u === "+" && /[A-Z]/.test(d)) && r.add(l);
    }
  }
  return il(e.map((i) => r.has(i.at) ? { ch: i.ch, marks: ol(i.marks, "sup", !0) } : i));
}
const a0 = { B: "bold", STRONG: "bold", I: "italic", EM: "italic", SUP: "sup", SUB: "sub" };
function i0(t, e = document) {
  let n = e.createTextNode(t.text);
  for (const [r, a] of [["sub", "sub"], ["sup", "sup"], ["italic", "i"], ["bold", "b"]]) {
    if (!t[r]) continue;
    const i = e.createElement(a);
    i.appendChild(n), n = i;
  }
  return n;
}
function ku(t, e) {
  var n;
  if (t.replaceChildren(...e.map((r) => i0(r, t.ownerDocument))), (n = e.at(-1)) != null && n.text.endsWith(`
`)) {
    const r = t.ownerDocument.createElement("br");
    r.dataset.tail = "", t.appendChild(r);
  }
}
function Nf(t, e) {
  const n = {};
  for (let r = t; r && r !== e; r = r.parentNode) {
    const a = r.nodeType === 1 ? a0[r.tagName] : void 0;
    a && (n[a] = !0);
  }
  return n;
}
function sl(t) {
  const e = [];
  let n = 0;
  const r = (i) => {
    for (const o of Array.from(i.childNodes))
      if (o.nodeType === 3) {
        const s = o.data.length;
        e.push({ node: o, start: n, length: s }), n += s;
      } else o.nodeName === "BR" ? (e.push({ node: o, start: n, length: 1 }), n += 1) : r(o);
  };
  r(t);
  const a = e.at(-1);
  return a && a.node.nodeName === "BR" && o0(a.node, t) && e.pop(), e;
}
function o0(t, e) {
  for (let n = t; n && n !== e; n = n.parentNode) if (n.nextSibling) return !1;
  return !0;
}
function s0(t) {
  return Gr(sl(t).map((e) => ({ ...Nf(e.node, t), text: e.node.nodeType === 3 ? e.node.data : `
` })));
}
function Eu(t, e, n) {
  const r = sl(t);
  if (e.nodeType === 3) {
    const o = r.find((s) => s.node === e);
    return o ? o.start + Math.min(n, o.length) : 0;
  }
  const a = e.childNodes[n] ?? null;
  let i = 0;
  for (const o of r)
    (a ? (a.compareDocumentPosition(o.node) & Node.DOCUMENT_POSITION_PRECEDING) !== 0 && !a.contains(o.node) : e.contains(o.node) || (e.compareDocumentPosition(o.node) & Node.DOCUMENT_POSITION_PRECEDING) !== 0) && (i += o.length);
  return i;
}
function Mu(t, e) {
  const n = sl(t);
  for (const a of n)
    if (a.node.nodeType === 3) {
      if (e <= a.start + a.length) return { node: a.node, offset: Math.max(0, e - a.start) };
    } else if (e <= a.start) {
      const i = a.node.parentNode;
      return { node: i, offset: Array.prototype.indexOf.call(i.childNodes, a.node) };
    }
  const r = n.at(-1);
  if (r && r.node.nodeType !== 3) {
    const a = r.node.parentNode;
    return { node: a, offset: Array.prototype.indexOf.call(a.childNodes, r.node) + 1 };
  }
  return { node: t, offset: t.childNodes.length };
}
function zo(t) {
  const e = t.ownerDocument.getSelection();
  if (!e || !e.rangeCount) return null;
  const n = e.getRangeAt(0);
  return !t.contains(n.startContainer) || !t.contains(n.endContainer) ? null : { start: Eu(t, n.startContainer, n.startOffset), end: Eu(t, n.endContainer, n.endOffset) };
}
function Du(t, e, n) {
  const r = t.ownerDocument.getSelection();
  if (!r) return;
  const a = Mu(t, e), i = Mu(t, n), o = t.ownerDocument.createRange();
  o.setStart(a.node, a.offset), o.setEnd(i.node, i.offset), r.removeAllRanges(), r.addRange(o);
}
function l0({
  canAdd: t,
  canRemove: e,
  onAdd: n,
  onRemove: r
}) {
  const { t: a } = Rt();
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: n, disabled: !t, title: a("Letter each selected plot, chart or figure at its top left, in reading order; with nothing selected, every one on the sheet. An item that has a letter keeps it."), children: a("Panel letters") }),
    /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: r, disabled: !e, title: a("Remove the panel letters of the selection; with nothing selected, every panel letter on the sheet"), children: a("Remove panel letters") })
  ] });
}
function Of({
  style: t,
  onChange: e
}) {
  const { t: n } = Rt();
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-letter-style", role: "group", "aria-label": n("Panel letters"), children: [
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("Letter size"),
      /* @__PURE__ */ g.jsx(ce, { "aria-label": n("Letter size"), min: 6, max: 72, integer: !0, value: t.fontSize, onCommit: (r) => e({ fontSize: r }) })
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
      /* @__PURE__ */ g.jsx("input", { type: "checkbox", "aria-label": n("Bold"), checked: t.bold, onChange: (r) => e({ bold: r.target.checked }) }),
      n("Bold")
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("Letters"),
      /* @__PURE__ */ g.jsxs("select", { "aria-label": n("Letters"), value: t.case, onChange: (r) => e({ case: r.target.value === "lower" ? "lower" : "upper" }), children: [
        /* @__PURE__ */ g.jsx("option", { value: "upper", children: n("A, B, C") }),
        /* @__PURE__ */ g.jsx("option", { value: "lower", children: n("a, b, c") })
      ] })
    ] })
  ] });
}
function c0({
  style: t,
  onChange: e
}) {
  const { t: n } = Rt();
  return /* @__PURE__ */ g.jsxs("section", { className: "gl-layout-letter-section", children: [
    /* @__PURE__ */ g.jsx("h4", { children: n("Panel letters") }),
    /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: n("How the sheet's panel letters are drawn. A letter sits at the top left of its item and moves with it; letters are given in reading order, rows from the top and left to right within a row, and renumber when items move.") }),
    /* @__PURE__ */ g.jsx(Of, { style: t, onChange: e })
  ] });
}
function u0({
  owner: t,
  style: e,
  onChange: n
}) {
  const { t: r } = Rt();
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx("p", { className: "gl-layout-letter-owner", children: r("Panel letter of {item}", { item: t }) }),
    /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: r("The letter is its item's place in reading order and is not edited as text. Drag it to set where it sits against its item; its size and style are the sheet's.") }),
    /* @__PURE__ */ g.jsx(Of, { style: e, onChange: n })
  ] });
}
function d0({ open: t }) {
  return /* @__PURE__ */ g.jsxs("svg", { width: "14", height: "12", viewBox: "0 0 14 12", "aria-hidden": "true", focusable: "false", children: [
    /* @__PURE__ */ g.jsx("path", { d: "M1 6c1.6-2.8 3.6-4.2 6-4.2s4.4 1.4 6 4.2c-1.6 2.8-3.6 4.2-6 4.2S2.6 8.8 1 6z", fill: "none", stroke: "currentColor", strokeWidth: "1.2" }),
    t ? /* @__PURE__ */ g.jsx("circle", { cx: "7", cy: "6", r: "1.8", fill: "currentColor" }) : /* @__PURE__ */ g.jsx("path", { d: "M2 11 12 1", stroke: "currentColor", strokeWidth: "1.2" })
  ] });
}
function f0({ sheet: t, selectedIds: e, samples: n, open: r, onOpenChange: a, onSelect: i, onChange: o }) {
  const { t: s } = Rt(), l = B.useMemo(() => Hg(n), [n]), c = Xg(t), u = of(t), d = new Set(e), [f, h] = B.useState(() => /* @__PURE__ */ new Set()), [m, v] = B.useState(null), [b, w] = B.useState(null), S = B.useRef(null), C = B.useRef(null), k = e[0];
  B.useEffect(() => {
    var F, Y;
    if (!r || !k) return;
    const z = [...((F = C.current) == null ? void 0 : F.querySelectorAll("[data-object-id]")) ?? []].find((W) => W.dataset.objectId === k);
    (Y = z == null ? void 0 : z.scrollIntoView) == null || Y.call(z, { block: "nearest" });
  }, [r, k]);
  const M = (z, F) => {
    if (F.shiftKey || F.metaKey || F.ctrlKey) {
      const Y = z.every((W) => d.has(W));
      i(Y ? e.filter((W) => !z.includes(W)) : [...e, ...z.filter((W) => !d.has(W))]);
    } else i(z);
  }, E = (z) => M(z, { shiftKey: !0, metaKey: !1, ctrlKey: !1 }), T = (z, F, Y) => {
    F.key === " " ? (F.preventDefault(), E(z)) : F.key === "F2" && Y && (F.preventDefault(), Y());
  }, _ = (z, F, Y) => {
    const V = (F ? c.find((J) => J.kind === "group" && J.group === F).members.map((J) => J.id) : c.map((J) => J.key)).filter((J) => d.has(J) || J.startsWith("group:") && c.find((Z) => Z.key === J).members.every((Z) => d.has(Z.id)));
    S.current = { keys: V.includes(z) ? V : [z], within: F }, Y.dataTransfer.effectAllowed = "move", Y.dataTransfer.setData("text/plain", z);
  }, R = (z, F, Y) => {
    if (!S.current || S.current.within !== F) return;
    Y.preventDefault(), Y.stopPropagation();
    const W = Y.currentTarget.getBoundingClientRect(), V = Y.clientY - W.top > W.height / 2;
    w({ index: V ? z + 1 : z, within: F });
  }, j = (z) => {
    z.preventDefault(), z.stopPropagation();
    const F = S.current, Y = b;
    S.current = null, w(null), !(!F || !Y || F.within !== Y.within) && o((W) => Zg(W, F.keys, Y.index, Y.within));
  }, y = () => {
    S.current = null, w(null);
  }, I = (z, F) => b && b.within === F ? b.index === z ? " is-drop-before" : b.index === z + 1 ? " is-drop-after" : "" : "", P = (z, F, Y = []) => [
    ...Y,
    { label: s("Move up"), title: s("Draw it over the row above"), onClick: () => o((W) => Wc(W, [z], -1, F)) },
    { label: s("Move down"), title: s("Draw it under the row below"), onClick: () => o((W) => Wc(W, [z], 1, F)) }
  ], L = (z, F, Y, W) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(
      "button",
      {
        type: "button",
        className: "gl-layout-object-toggle",
        "aria-pressed": Y,
        "aria-label": Y ? s("Show {name}", { name: F }) : s("Hide {name}", { name: F }),
        title: s(Y ? "Show: draw it on the page and in the export" : "Hide: not drawn, selected on the page or exported"),
        onClick: () => o((V) => Jg(V, z, !Y)),
        children: /* @__PURE__ */ g.jsx(d0, { open: !Y })
      }
    ),
    /* @__PURE__ */ g.jsx(
      "button",
      {
        type: "button",
        className: `gl-layout-object-toggle${W ? "" : " is-off"}`,
        "aria-pressed": W,
        "aria-label": W ? s("Unlock {name}", { name: F }) : s("Lock {name}", { name: F }),
        title: s(W ? "Unlock: it can be moved and resized again" : "Lock: it keeps its place and size"),
        onClick: () => o((V) => tv(V, z, !W)),
        children: /* @__PURE__ */ g.jsx(Qg, {})
      }
    )
  ] }), G = (z, F, Y) => {
    const W = Vg(z, l, s), V = u.has(z.id), J = () => v(z.id);
    return /* @__PURE__ */ g.jsxs(
      "li",
      {
        "data-object-id": z.id,
        className: `gl-layout-object${Y ? " is-member" : ""}${d.has(z.id) ? " is-selected" : ""}${V ? " is-hidden" : ""}${I(F, Y)}`,
        draggable: m !== z.id,
        onDragStart: (Z) => _(z.id, Y, Z),
        onDragOver: (Z) => R(F, Y, Z),
        onDrop: j,
        onDragEnd: y,
        children: [
          /* @__PURE__ */ g.jsx("span", { className: "gl-layout-object-kind", children: Kg(z, s) }),
          m === z.id ? /* @__PURE__ */ g.jsx(
            p0,
            {
              initial: z.name ?? Gc(z, l, s),
              label: s("Name of {name}", { name: W }),
              onCommit: (Z) => {
                v(null), !(!z.name && Z.trim() === Gc(z, l, s)) && Z.trim() !== (z.name ?? "") && o((rt) => qg(rt, z.id, Z));
              },
              onCancel: () => v(null)
            }
          ) : /* @__PURE__ */ g.jsx(
            "button",
            {
              type: "button",
              className: "gl-layout-object-name",
              "aria-pressed": d.has(z.id),
              title: s("Click to select it on the page, Shift-click to add or remove; double-click to rename"),
              onClick: (Z) => M([z.id], Z),
              onDoubleClick: J,
              onKeyDown: (Z) => T([z.id], Z, J),
              onKeyUp: (Z) => {
                Z.key === " " && Z.preventDefault();
              },
              children: W
            }
          ),
          L([z.id], W, V, z.locked === !0),
          /* @__PURE__ */ g.jsx(
            os,
            {
              label: s("Actions for {name}", { name: W }),
              icon: /* @__PURE__ */ g.jsx($c, { size: 12 }),
              className: "gl-layout-object-menu",
              items: P(z.id, Y, [{ label: s("Rename"), onClick: J }])
            }
          )
        ]
      },
      z.id
    );
  }, q = (z, F) => {
    const Y = z.members.map((tt) => tt.id), W = s("Group of {count}", { count: z.members.length }), V = f.has(z.group), J = Y.every((tt) => u.has(tt)), Z = z.members.every((tt) => tt.locked === !0), rt = Y.every((tt) => d.has(tt));
    return /* @__PURE__ */ g.jsxs("li", { className: "gl-layout-object-group", children: [
      /* @__PURE__ */ g.jsxs(
        "div",
        {
          "data-object-id": z.key,
          className: `gl-layout-object${rt ? " is-selected" : ""}${J ? " is-hidden" : ""}${I(F)}`,
          draggable: !0,
          onDragStart: (tt) => _(z.key, void 0, tt),
          onDragOver: (tt) => R(F, void 0, tt),
          onDrop: j,
          onDragEnd: y,
          children: [
            /* @__PURE__ */ g.jsx(
              "button",
              {
                type: "button",
                className: "gl-layout-object-fold",
                "aria-expanded": !V,
                "aria-label": V ? s("Unfold {name}", { name: W }) : s("Fold {name}", { name: W }),
                onClick: () => h((tt) => {
                  const et = new Set(tt);
                  return et.has(z.group) ? et.delete(z.group) : et.add(z.group), et;
                }),
                children: /* @__PURE__ */ g.jsx(Ug, { open: !V, size: 10 })
              }
            ),
            /* @__PURE__ */ g.jsx(
              "button",
              {
                type: "button",
                className: "gl-layout-object-name",
                "aria-pressed": rt,
                title: s("Click to select the group on the page, Shift-click to add or remove it"),
                onClick: (tt) => M(Y, tt),
                onKeyDown: (tt) => T(Y, tt),
                onKeyUp: (tt) => {
                  tt.key === " " && tt.preventDefault();
                },
                children: W
              }
            ),
            L(Y, W, J, Z),
            /* @__PURE__ */ g.jsx(os, { label: s("Actions for {name}", { name: W }), icon: /* @__PURE__ */ g.jsx($c, { size: 12 }), className: "gl-layout-object-menu", items: P(z.key) })
          ]
        }
      ),
      !V && /* @__PURE__ */ g.jsx("ul", { className: "gl-layout-objects-list", "aria-label": W, children: z.members.map((tt, et) => G(tt, et, z.group)) })
    ] }, z.key);
  };
  return /* @__PURE__ */ g.jsxs("details", { className: "gl-layout-objects", open: r, onToggle: (z) => a(z.currentTarget.open), children: [
    /* @__PURE__ */ g.jsx(xa, { children: s("Objects") }),
    c.length ? /* @__PURE__ */ g.jsx("ul", { ref: C, className: "gl-layout-objects-list", "aria-label": s("Objects on the sheet, top of the stack first"), children: c.map((z, F) => z.kind === "item" ? G(z.item, F) : q(z, F)) }) : /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: s("Nothing on the sheet yet.") })
  ] });
}
function p0({ initial: t, label: e, onCommit: n, onCancel: r }) {
  const [a, i] = B.useState(t), o = B.useRef(!1), s = B.useRef(null);
  return B.useEffect(() => {
    var l, c;
    (l = s.current) == null || l.focus(), (c = s.current) == null || c.select();
  }, []), /* @__PURE__ */ g.jsx(
    "input",
    {
      ref: s,
      className: "gl-layout-object-rename",
      "aria-label": e,
      value: a,
      onChange: (l) => i(l.target.value),
      onKeyDown: (l) => {
        l.stopPropagation(), l.key === "Enter" ? (l.preventDefault(), o.current = !0, n(a)) : l.key === "Escape" && (l.preventDefault(), o.current = !0, r());
      },
      onBlur: () => {
        o.current || (o.current = !0, n(a));
      }
    }
  );
}
function ll(t, e) {
  for (var n = t.length, r = 0; r < n; ++r)
    if (e(t[r], r))
      return !0;
  return !1;
}
function Af(t, e) {
  for (var n = t.length, r = 0; r < n; ++r)
    if (e(t[r], r))
      return t[r];
  return null;
}
function Lf(t) {
  var e = t;
  if (typeof e > "u") {
    if (typeof navigator > "u" || !navigator)
      return "";
    e = navigator.userAgent || "";
  }
  return e.toLowerCase();
}
function cl(t, e) {
  try {
    return new RegExp(t, "g").exec(e);
  } catch {
    return null;
  }
}
function h0() {
  if (typeof navigator > "u" || !navigator || !navigator.userAgentData)
    return !1;
  var t = navigator.userAgentData, e = t.brands || t.uaList;
  return !!(e && e.length);
}
function g0(t, e) {
  var n = cl("(" + t + ")((?:\\/|\\s|:)([0-9|\\.|_]+))", e);
  return n ? n[3] : "";
}
function gs(t) {
  return t.replace(/_/g, ".");
}
function na(t, e) {
  var n = null, r = "-1";
  return ll(t, function(a) {
    var i = cl("(" + a.test + ")((?:\\/|\\s|:)([0-9|\\.|_]+))?", e);
    return !i || a.brand ? !1 : (n = a, r = i[3] || "-1", a.versionAlias ? r = a.versionAlias : a.versionTest && (r = g0(a.versionTest.toLowerCase(), e) || r), r = gs(r), !0);
  }), {
    preset: n,
    version: r
  };
}
function oi(t, e) {
  var n = {
    brand: "",
    version: "-1"
  };
  return ll(t, function(r) {
    var a = zf(e, r);
    return a ? (n.brand = r.id, n.version = r.versionAlias || a.version, n.version !== "-1") : !1;
  }), n;
}
function zf(t, e) {
  return Af(t, function(n) {
    var r = n.brand;
    return cl("" + e.test, r.toLowerCase());
  });
}
var Bf = [{
  test: "phantomjs",
  id: "phantomjs"
}, {
  test: "whale",
  id: "whale"
}, {
  test: "edgios|edge|edg",
  id: "edge"
}, {
  test: "msie|trident|windows phone",
  id: "ie",
  versionTest: "iemobile|msie|rv"
}, {
  test: "miuibrowser",
  id: "miui browser"
}, {
  test: "samsungbrowser",
  id: "samsung internet"
}, {
  test: "samsung",
  id: "samsung internet",
  versionTest: "version"
}, {
  test: "chrome|crios",
  id: "chrome"
}, {
  test: "firefox|fxios",
  id: "firefox"
}, {
  test: "android",
  id: "android browser",
  versionTest: "version"
}, {
  test: "safari|iphone|ipad|ipod",
  id: "safari",
  versionTest: "version"
}], Ff = [{
  test: "(?=.*applewebkit/(53[0-7]|5[0-2]|[0-4]))(?=.*\\schrome)",
  id: "chrome",
  versionTest: "chrome"
}, {
  test: "chromium",
  id: "chrome"
}, {
  test: "whale",
  id: "chrome",
  versionAlias: "-1",
  brand: !0
}], vs = [{
  test: "applewebkit",
  id: "webkit",
  versionTest: "applewebkit|safari"
}], Gf = [{
  test: "(?=(iphone|ipad))(?!(.*version))",
  id: "webview"
}, {
  test: "(?=(android|iphone|ipad))(?=.*(naver|daum|; wv))",
  id: "webview"
}, {
  // test webview
  test: "webview",
  id: "webview"
}], $f = [{
  test: "windows phone",
  id: "windows phone"
}, {
  test: "windows 2000",
  id: "window",
  versionAlias: "5.0"
}, {
  test: "windows nt",
  id: "window"
}, {
  test: "win32|windows",
  id: "window"
}, {
  test: "iphone|ipad|ipod",
  id: "ios",
  versionTest: "iphone os|cpu os"
}, {
  test: "macos|macintel|mac os x",
  id: "mac"
}, {
  test: "android|linux armv81",
  id: "android"
}, {
  test: "tizen",
  id: "tizen"
}, {
  test: "webos|web0s",
  id: "webos"
}];
function Wf(t) {
  return !!na(Gf, t).preset;
}
function v0(t) {
  var e = Lf(t), n = !!/mobi/g.exec(e), r = {
    name: "unknown",
    version: "-1",
    majorVersion: -1,
    webview: Wf(e),
    chromium: !1,
    chromiumVersion: "-1",
    webkit: !1,
    webkitVersion: "-1"
  }, a = {
    name: "unknown",
    version: "-1",
    majorVersion: -1
  }, i = na(Bf, e), o = i.preset, s = i.version, l = na($f, e), c = l.preset, u = l.version, d = na(Ff, e);
  if (r.chromium = !!d.preset, r.chromiumVersion = d.version, !r.chromium) {
    var f = na(vs, e);
    r.webkit = !!f.preset, r.webkitVersion = f.version;
  }
  return c && (a.name = c.id, a.version = u, a.majorVersion = parseInt(u, 10)), o && (r.name = o.id, r.version = s, r.webview && a.name === "ios" && r.name !== "safari" && (r.webview = !1)), r.majorVersion = parseInt(r.version, 10), {
    browser: r,
    os: a,
    isMobile: n,
    isHints: !1
  };
}
function m0(t) {
  var e = navigator.userAgentData, n = (e.uaList || e.brands).slice(), r = e.mobile || !1, a = n[0], i = (e.platform || navigator.platform).toLowerCase(), o = {
    name: a.brand,
    version: a.version,
    majorVersion: -1,
    webkit: !1,
    webkitVersion: "-1",
    chromium: !1,
    chromiumVersion: "-1",
    webview: !!oi(Gf, n).brand || Wf(Lf())
  }, s = {
    name: "unknown",
    version: "-1",
    majorVersion: -1
  };
  o.webkit = !o.chromium && ll(vs, function(f) {
    return zf(n, f);
  });
  var l = oi(Ff, n);
  if (o.chromium = !!l.brand, o.chromiumVersion = l.version || "-1", !o.chromium) {
    var c = oi(vs, n);
    o.webkit = !!c.brand, o.webkitVersion = c.version || "-1";
  }
  var u = Af($f, function(f) {
    return new RegExp("" + f.test, "g").exec(i);
  });
  s.name = u ? u.id : "";
  {
    var d = oi(Bf, n);
    o.name = d.brand || o.name, o.version = d.brand && t ? t.uaFullVersion : d.version;
  }
  return o.webkit && (s.name = r ? "ios" : "mac"), s.name === "ios" && o.webview && (o.version = "-1"), s.version = gs(s.version), o.version = gs(o.version), s.majorVersion = parseInt(s.version, 10), o.majorVersion = parseInt(o.version, 10), {
    browser: o,
    os: s,
    isMobile: r,
    isHints: !0
  };
}
function x0(t) {
  return h0() ? m0() : v0(t);
}
function b0(t) {
  for (var e = [], n = 1; n < arguments.length; n++)
    e[n - 1] = arguments[n];
  return e.map(function(r) {
    return r.split(" ").map(function(a) {
      return a ? "" + t + a : "";
    }).join(" ");
  }).join(" ");
}
function y0(t, e) {
  return e.replace(/([^}{]*){/gm, function(n, r) {
    return r.replace(/\.([^{,\s\d.]+)/g, "." + t + "$1") + "{";
  });
}
function Wn(t, e) {
  return function(n) {
    n && (t[e] = n);
  };
}
function Yf(t, e, n) {
  return function(r) {
    r && (t[e][n] = r);
  };
}
function w0(t, e) {
  return function(n) {
    var r = n.prototype;
    t.forEach(function(a) {
      e(r, a);
    });
  };
}
function Hf(t, e) {
  return e === void 0 && (e = {}), function(n, r) {
    t.forEach(function(a) {
      var i = e[a] || a;
      i in n || (n[i] = function() {
        for (var o, s = [], l = 0; l < arguments.length; l++)
          s[l] = arguments[l];
        var c = (o = this[r])[a].apply(o, s);
        return c === this[r] ? this : c;
      });
    });
  };
}
var S0 = "function", C0 = "object", k0 = "string", E0 = "number", ul = "undefined", Xf = typeof window !== ul, M0 = typeof document !== ul && document, D0 = [{
  open: "(",
  close: ")"
}, {
  open: '"',
  close: '"'
}, {
  open: "'",
  close: "'"
}, {
  open: '\\"',
  close: '\\"'
}, {
  open: "\\'",
  close: "\\'"
}], ue = 1e-7, si = {
  cm: function(t) {
    return t * 96 / 2.54;
  },
  mm: function(t) {
    return t * 96 / 254;
  },
  in: function(t) {
    return t * 96;
  },
  pt: function(t) {
    return t * 96 / 72;
  },
  pc: function(t) {
    return t * 96 / 6;
  },
  "%": function(t, e) {
    return t * e / 100;
  },
  vw: function(t, e) {
    return e === void 0 && (e = window.innerWidth), t / 100 * e;
  },
  vh: function(t, e) {
    return e === void 0 && (e = window.innerHeight), t / 100 * e;
  },
  vmax: function(t, e) {
    return e === void 0 && (e = Math.max(window.innerWidth, window.innerHeight)), t / 100 * e;
  },
  vmin: function(t, e) {
    return e === void 0 && (e = Math.min(window.innerWidth, window.innerHeight)), t / 100 * e;
  }
};
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
function T0() {
  for (var t = 0, e = 0, n = arguments.length; e < n; e++) t += arguments[e].length;
  for (var r = Array(t), a = 0, e = 0; e < n; e++) for (var i = arguments[e], o = 0, s = i.length; o < s; o++, a++) r[a] = i[o];
  return r;
}
function Li(t, e, n, r) {
  return (t * r + e * n) / (n + r);
}
function dl(t) {
  return typeof t === ul;
}
function Ae(t) {
  return t && typeof t === C0;
}
function re(t) {
  return Array.isArray(t);
}
function qe(t) {
  return typeof t === k0;
}
function ya(t) {
  return typeof t === E0;
}
function to(t) {
  return typeof t === S0;
}
function _0(t, e) {
  var n = t === "" || t == " ", r = e === "" || e == " ";
  return r && n || t === e;
}
function Vf(t, e, n, r, a) {
  var i = fl(t, e, n);
  return i ? n : j0(t, e, n + 1, r, a);
}
function fl(t, e, n) {
  if (!t.ignore)
    return null;
  var r = e.slice(Math.max(n - 3, 0), n + 3).join("");
  return new RegExp(t.ignore).exec(r);
}
function j0(t, e, n, r, a) {
  for (var i = function(c) {
    var u = e[c].trim();
    if (u === t.close && !fl(t, e, c))
      return {
        value: c
      };
    var d = c, f = Le(a, function(h) {
      var m = h.open;
      return m === u;
    });
    if (f && (d = Vf(f, e, c, r, a)), d === -1)
      return o = c, "break";
    c = d, o = c;
  }, o, s = n; s < r; ++s) {
    var l = i(s);
    if (s = o, typeof l == "object") return l.value;
    if (l === "break") break;
  }
  return -1;
}
function pl(t, e) {
  var n = qe(e) ? {
    separator: e
  } : e, r = n.separator, a = r === void 0 ? "," : r, i = n.isSeparateFirst, o = n.isSeparateOnlyOpenClose, s = n.isSeparateOpenClose, l = s === void 0 ? o : s, c = n.openCloseCharacters, u = c === void 0 ? D0 : c, d = u.map(function(T) {
    var _ = T.open, R = T.close;
    return _ === R ? _ : _ + "|" + R;
  }).join("|"), f = "(\\s*" + a + "\\s*|" + d + "|\\s+)", h = new RegExp(f, "g"), m = t.split(h).filter(function(T) {
    return T && T !== "undefined";
  }), v = m.length, b = [], w = [];
  function S() {
    return w.length ? (b.push(w.join("")), w = [], !0) : !1;
  }
  for (var C = function(T) {
    var _ = m[T].trim(), R = T, j = Le(u, function(P) {
      var L = P.open;
      return L === _;
    }), y = Le(u, function(P) {
      var L = P.close;
      return L === _;
    });
    if (j) {
      if (R = Vf(j, m, T, v, u), R !== -1 && l)
        return S() && i || (b.push(m.slice(T, R + 1).join("")), T = R, i) ? (k = T, "break") : (k = T, "continue");
    } else if (y && !fl(y, m, T)) {
      var I = T0(u);
      return I.splice(u.indexOf(y), 1), {
        value: pl(t, {
          separator: a,
          isSeparateFirst: i,
          isSeparateOnlyOpenClose: o,
          isSeparateOpenClose: l,
          openCloseCharacters: I
        })
      };
    } else if (_0(_, a) && !o)
      return S(), i ? (k = T, "break") : (k = T, "continue");
    R === -1 && (R = v - 1), w.push(m.slice(T, R + 1).join("")), T = R, k = T;
  }, k, M = 0; M < v; ++M) {
    var E = C(M);
    if (M = k, typeof E == "object") return E.value;
    if (E === "break") break;
  }
  return w.length && b.push(w.join("")), b;
}
function Hn(t) {
  return pl(t, "");
}
function or(t) {
  return pl(t, ",");
}
function Kf(t) {
  var e = /([^(]*)\(([\s\S]*)\)([\s\S]*)/g.exec(t);
  return !e || e.length < 4 ? {} : {
    prefix: e[1],
    value: e[2],
    suffix: e[3]
  };
}
function cr(t) {
  var e = /^([^\d|e|\-|\+]*)((?:\d|\.|-|e-|e\+)+)(\S*)$/g.exec(t);
  if (!e)
    return {
      prefix: "",
      unit: "",
      value: NaN
    };
  var n = e[1], r = e[2], a = e[3];
  return {
    prefix: n,
    unit: a,
    value: parseFloat(r)
  };
}
function ms(t) {
  return t.replace(/[\s-_]+([^\s-_])/g, function(e, n) {
    return n.toUpperCase();
  });
}
function R0(t, e) {
  return t.replace(/([a-z])([A-Z])/g, function(n, r, a) {
    return "" + r + e + a.toLowerCase();
  });
}
function wa() {
  return Date.now ? Date.now() : (/* @__PURE__ */ new Date()).getTime();
}
function In(t, e, n) {
  n === void 0 && (n = -1);
  for (var r = t.length, a = 0; a < r; ++a)
    if (e(t[a], a, t))
      return a;
  return n;
}
function Le(t, e, n) {
  var r = In(t, e);
  return r > -1 ? t[r] : n;
}
var qf = /* @__PURE__ */ (function() {
  var t = wa(), e = Xf && (window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || window.msRequestAnimationFrame);
  return e ? e.bind(window) : function(n) {
    var r = wa(), a = setTimeout(function() {
      n(r - t);
    }, 1e3 / 60);
    return a;
  };
})(), P0 = /* @__PURE__ */ (function() {
  var t = Xf && (window.cancelAnimationFrame || window.webkitCancelAnimationFrame || window.mozCancelAnimationFrame || window.msCancelAnimationFrame);
  return t ? t.bind(window) : function(e) {
    clearTimeout(e);
  };
})();
function $r(t) {
  return Object.keys(t);
}
function Ht(t, e) {
  var n = cr(t), r = n.value, a = n.unit;
  if (Ae(e)) {
    var i = e[a];
    if (i) {
      if (to(i))
        return i(r);
      if (si[a])
        return si[a](r, i);
    }
  } else if (a === "%")
    return r * e / 100;
  return si[a] ? si[a](r) : r;
}
function zi(t, e, n) {
  return Math.max(e, Math.min(t, n));
}
function Tu(t, e, n, r) {
  return r === void 0 && (r = t[0] / t[1]), [[_t(e[0], ue), _t(e[0] / r, ue)], [_t(e[1] * r, ue), _t(e[1], ue)]].filter(function(a) {
    return a.every(function(i, o) {
      var s = e[o], l = _t(s, ue);
      return n ? i <= s || i <= l : i >= s || i >= l;
    });
  })[0] || t;
}
function hl(t, e, n, r) {
  if (!r)
    return t.map(function(h, m) {
      return zi(h, e[m], n[m]);
    });
  var a = t[0], i = t[1], o = r === !0 ? a / i : r, s = Tu(t, e, !1, o), l = s[0], c = s[1], u = Tu(t, n, !0, o), d = u[0], f = u[1];
  return a < l || i < c ? (a = l, i = c) : (a > d || i > f) && (a = d, i = f), [a, i];
}
function I0(t) {
  for (var e = t.length, n = 0, r = e - 1; r >= 0; --r)
    n += t[r];
  return n;
}
function xs(t) {
  for (var e = t.length, n = 0, r = e - 1; r >= 0; --r)
    n += t[r];
  return e ? n / e : 0;
}
function ae(t, e) {
  var n = e[0] - t[0], r = e[1] - t[1], a = Math.atan2(r, n);
  return a >= 0 ? a : a + Math.PI * 2;
}
function N0(t) {
  return [0, 1].map(function(e) {
    return xs(t.map(function(n) {
      return n[e];
    }));
  });
}
function _u(t) {
  var e = N0(t), n = ae(e, t[0]), r = ae(e, t[1]);
  return n < r && r - n < Math.PI || n > r && r - n < -Math.PI ? 1 : -1;
}
function xn(t, e) {
  return Math.sqrt(Math.pow((e ? e[0] : 0) - t[0], 2) + Math.pow((e ? e[1] : 0) - t[1], 2));
}
function _t(t, e) {
  if (!e)
    return t;
  var n = 1 / e;
  return Math.round(t / e) / n;
}
function ju(t, e) {
  return t.forEach(function(n, r) {
    t[r] = _t(t[r], e);
  }), t;
}
function O0(t) {
  for (var e = [], n = 0; n < t; ++n)
    e.push(n);
  return e;
}
function A0(t) {
  return t.reduce(function(e, n) {
    return e.concat(n);
  }, []);
}
function de(t, e) {
  return t.classList ? t.classList.contains(e) : !!t.className.match(new RegExp("(\\s|^)" + e + "(\\s|$)"));
}
function gl(t, e) {
  t.classList ? t.classList.add(e) : t.className += " " + e;
}
function Uf(t, e) {
  if (t.classList)
    t.classList.remove(e);
  else {
    var n = new RegExp("(\\s|^)" + e + "(\\s|$)");
    t.className = t.className.replace(n, " ");
  }
}
function le(t, e, n, r) {
  t.addEventListener(e, n, r);
}
function ne(t, e, n, r) {
  t.removeEventListener(e, n, r);
}
function on(t) {
  return (t == null ? void 0 : t.ownerDocument) || M0;
}
function vl(t) {
  return on(t).documentElement;
}
function qn(t) {
  return on(t).body;
}
function Ve(t) {
  var e;
  return ((e = t == null ? void 0 : t.ownerDocument) === null || e === void 0 ? void 0 : e.defaultView) || window;
}
function Zf(t) {
  return t && "postMessage" in t && "blur" in t && "self" in t;
}
function Sa(t) {
  return Ae(t) && t.nodeName && t.nodeType && "ownerDocument" in t;
}
function L0(t, e, n, r, a, i) {
  for (var o = 0; o < a; ++o) {
    var s = n + o * a, l = r + o * a;
    t[s] += t[l] * i, e[s] += e[l] * i;
  }
}
function z0(t, e, n, r, a) {
  for (var i = 0; i < a; ++i) {
    var o = n + i * a, s = r + i * a, l = t[o], c = e[o];
    t[o] = t[s], t[s] = l, e[o] = e[s], e[s] = c;
  }
}
function B0(t, e, n, r, a) {
  for (var i = 0; i < r; ++i) {
    var o = n + i * r;
    t[o] /= a, e[o] /= a;
  }
}
function Jf(t, e, n) {
  for (var r = t.slice(), a = 0; a < n; ++a)
    r[a * n + e - 1] = 0, r[(e - 1) * n + a] = 0;
  return r[(e - 1) * (n + 1)] = 1, r;
}
function cn(t, e) {
  e === void 0 && (e = Math.sqrt(t.length));
  for (var n = t.slice(), r = Ut(e), a = 0; a < e; ++a) {
    var i = e * a + a;
    if (!_t(n[i], ue)) {
      for (var o = a + 1; o < e; ++o)
        if (n[e * a + o]) {
          z0(n, r, a, o, e);
          break;
        }
    }
    if (!_t(n[i], ue))
      return [];
    B0(n, r, a, e, n[i]);
    for (var o = 0; o < e; ++o) {
      var s = o, l = o + a * e, c = n[l];
      !_t(c, ue) || a === o || L0(n, r, s, a, e, -c);
    }
  }
  return r;
}
function F0(t, e) {
  e === void 0 && (e = Math.sqrt(t.length));
  for (var n = [], r = 0; r < e; ++r)
    for (var a = 0; a < e; ++a)
      n[a * e + r] = t[e * r + a];
  return n;
}
function Qf(t, e) {
  e === void 0 && (e = Math.sqrt(t.length));
  for (var n = [], r = t[e * e - 1], a = 0; a < e - 1; ++a)
    n[a] = t[e * (e - 1) + a] / r;
  return n[e - 1] = 0, n;
}
function G0(t, e) {
  for (var n = Ut(e), r = 0; r < e - 1; ++r)
    n[e * (e - 1) + r] = t[r] || 0;
  return n;
}
function ur(t, e) {
  for (var n = t.slice(), r = t.length; r < e - 1; ++r)
    n[r] = 0;
  return n[e - 1] = 1, n;
}
function un(t, e, n) {
  if (e === void 0 && (e = Math.sqrt(t.length)), e === n)
    return t;
  for (var r = Ut(n), a = Math.min(e, n), i = 0; i < a - 1; ++i) {
    for (var o = 0; o < a - 1; ++o)
      r[i * n + o] = t[i * e + o];
    r[(i + 1) * n - 1] = t[(i + 1) * e - 1], r[(n - 1) * n + i] = t[(e - 1) * e + i];
  }
  return r[n * n - 1] = t[e * e - 1], r;
}
function Bi(t) {
  for (var e = [], n = 1; n < arguments.length; n++)
    e[n - 1] = arguments[n];
  var r = Ut(t);
  return e.forEach(function(a) {
    r = Xt(r, a, t);
  }), r;
}
function Xt(t, e, n) {
  n === void 0 && (n = Math.sqrt(t.length));
  var r = [], a = t.length / n, i = e.length / a;
  if (a) {
    if (!i)
      return t;
  } else return e;
  for (var o = 0; o < n; ++o)
    for (var s = 0; s < i; ++s) {
      r[s * n + o] = 0;
      for (var l = 0; l < a; ++l)
        r[s * n + o] += t[l * n + o] * e[s * a + l];
    }
  return r;
}
function Gt(t, e) {
  for (var n = Math.min(t.length, e.length), r = t.slice(), a = 0; a < n; ++a)
    r[a] = r[a] + e[a];
  return r;
}
function bt(t, e) {
  for (var n = Math.min(t.length, e.length), r = t.slice(), a = 0; a < n; ++a)
    r[a] = r[a] - e[a];
  return r;
}
function $0(t, e) {
  return e === void 0 && (e = t.length === 6), e ? [t[0], t[1], 0, t[2], t[3], 0, t[4], t[5], 1] : t;
}
function tp(t, e) {
  return e === void 0 && (e = t.length === 9), e ? [t[0], t[1], t[3], t[4], t[6], t[7]] : t;
}
function Me(t, e, n) {
  n === void 0 && (n = e.length);
  var r = Xt(t, e, n), a = r[n - 1];
  return r.map(function(i) {
    return i / a;
  });
}
function W0(t, e) {
  return Xt(t, [1, 0, 0, 0, 0, Math.cos(e), Math.sin(e), 0, 0, -Math.sin(e), Math.cos(e), 0, 0, 0, 0, 1], 4);
}
function Y0(t, e) {
  return Xt(t, [Math.cos(e), 0, -Math.sin(e), 0, 0, 1, 0, 0, Math.sin(e), 0, Math.cos(e), 0, 0, 0, 0, 1], 4);
}
function H0(t, e) {
  return Xt(t, Ta(e, 4));
}
function li(t, e) {
  var n = e[0], r = n === void 0 ? 1 : n, a = e[1], i = a === void 0 ? 1 : a, o = e[2], s = o === void 0 ? 1 : o;
  return Xt(t, [r, 0, 0, 0, 0, i, 0, 0, 0, 0, s, 0, 0, 0, 0, 1], 4);
}
function Da(t, e) {
  return Me(Ta(e, 3), ur(t, 3));
}
function Bo(t, e) {
  var n = e[0], r = n === void 0 ? 0 : n, a = e[1], i = a === void 0 ? 0 : a, o = e[2], s = o === void 0 ? 0 : o;
  return Xt(t, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, r, i, s, 1], 4);
}
function bs(t, e) {
  return Xt(t, e, 4);
}
function Ta(t, e) {
  var n = Math.cos(t), r = Math.sin(t), a = Ut(e);
  return a[0] = n, a[1] = r, a[e] = -r, a[e + 1] = n, a;
}
function Ut(t) {
  for (var e = t * t, n = [], r = 0; r < e; ++r)
    n[r] = r % (t + 1) ? 0 : 1;
  return n;
}
function ml(t, e) {
  for (var n = Ut(e), r = Math.min(t.length, e - 1), a = 0; a < r; ++a)
    n[(e + 1) * a] = t[a];
  return n;
}
function dr(t, e) {
  for (var n = Ut(e), r = Math.min(t.length, e - 1), a = 0; a < r; ++a)
    n[e * (e - 1) + a] = t[a];
  return n;
}
function xl(t, e, n, r, a, i, o, s) {
  var l = t[0], c = t[1], u = e[0], d = e[1], f = n[0], h = n[1], m = r[0], v = r[1], b = a[0], w = a[1], S = i[0], C = i[1], k = o[0], M = o[1], E = s[0], T = s[1], _ = [l, 0, u, 0, f, 0, m, 0, c, 0, d, 0, h, 0, v, 0, 1, 0, 1, 0, 1, 0, 1, 0, 0, l, 0, u, 0, f, 0, m, 0, c, 0, d, 0, h, 0, v, 0, 1, 0, 1, 0, 1, 0, 1, -b * l, -w * l, -S * u, -C * u, -k * f, -M * f, -E * m, -T * m, -b * c, -w * c, -S * d, -C * d, -k * h, -M * h, -E * v, -T * v], R = cn(_, 8);
  if (!R.length)
    return [];
  var j = Xt(R, [b, w, S, C, k, M, E, T], 8);
  return j[8] = 1, un(F0(j), 3, 4);
}
var oa = function() {
  return oa = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, oa.apply(this, arguments);
};
function bl() {
  return [
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0,
    1
  ];
}
function Pr(t, e) {
  return e === void 0 && (e = 0), Sr(Ir(t, e));
}
function Di(t, e) {
  var n = Me(t, [e[0], e[1] || 0, e[2] || 0, 1], 4), r = n[3] || 1;
  return [
    n[0] / r,
    n[1] / r,
    n[2] / r
  ];
}
function X0(t, e) {
  e === void 0 && (e = document.body);
  for (var n = t, r = bl(); n; ) {
    var a = getComputedStyle(n).transform;
    if (r = bs(Pr(a), r), n === e)
      break;
    n = n.parentElement;
  }
  return r = cn(r, 4), r[12] = 0, r[13] = 0, r[14] = 0, r;
}
function Sr(t) {
  var e = bl();
  return t.forEach(function(n) {
    var r = n.matrixFunction, a = n.functionValue;
    r && (e = r(e, a));
  }), e;
}
function Ir(t, e) {
  e === void 0 && (e = 0);
  var n = re(t) ? t : Hn(t);
  return n.map(function(r) {
    var a = Kf(r), i = a.prefix, o = a.value, s = null, l = i, c = "";
    if (i === "translate" || i === "translateX" || i === "translate3d") {
      var u = Ae(e) ? oa(oa({}, e), { "o%": e["%"] }) : {
        "%": e,
        "o%": e
      }, d = or(o).map(function(P, L) {
        return L === 0 && "x%" in u ? u["%"] = e["x%"] : L === 1 && "y%" in u ? u["%"] = e["y%"] : u["%"] = e["o%"], Ht(P, u);
      }), f = d[0], h = d[1], m = h === void 0 ? 0 : h, v = d[2], b = v === void 0 ? 0 : v;
      s = Bo, c = [f, m, b];
    } else if (i === "translateY") {
      var w = Ae(e) ? oa({ "%": e["y%"] }, e) : {
        "%": e
      }, m = Ht(o, w);
      s = Bo, c = [0, m, 0];
    } else if (i === "translateZ") {
      var b = parseFloat(o);
      s = Bo, c = [0, 0, b];
    } else if (i === "scale" || i === "scale3d") {
      var S = or(o).map(function(P) {
        return parseFloat(P);
      }), C = S[0], k = S[1], M = k === void 0 ? C : k, E = S[2], T = E === void 0 ? 1 : E;
      s = li, c = [C, M, T];
    } else if (i === "scaleX") {
      var C = parseFloat(o);
      s = li, c = [C, 1, 1];
    } else if (i === "scaleY") {
      var M = parseFloat(o);
      s = li, c = [1, M, 1];
    } else if (i === "scaleZ") {
      var T = parseFloat(o);
      s = li, c = [1, 1, T];
    } else if (i === "rotate" || i === "rotateZ" || i === "rotateX" || i === "rotateY") {
      var _ = cr(o), R = _.unit, j = _.value, y = R === "rad" ? j : j * Math.PI / 180;
      i === "rotate" || i === "rotateZ" ? (l = "rotateZ", s = H0) : i === "rotateX" ? s = W0 : i === "rotateY" && (s = Y0), c = y;
    } else if (i === "matrix3d")
      s = bs, c = or(o).map(function(P) {
        return parseFloat(P);
      });
    else if (i === "matrix") {
      var I = or(o).map(function(P) {
        return parseFloat(P);
      });
      s = bs, c = [
        I[0],
        I[1],
        0,
        0,
        I[2],
        I[3],
        0,
        0,
        0,
        0,
        1,
        0,
        I[4],
        I[5],
        0,
        1
      ];
    } else
      l = "";
    return {
      name: i,
      functionName: l,
      value: o,
      matrixFunction: s,
      functionValue: c
    };
  });
}
var V0 = /* @__PURE__ */ (function() {
  function t() {
    this.keys = [], this.values = [];
  }
  var e = t.prototype;
  return e.get = function(n) {
    return this.values[this.keys.indexOf(n)];
  }, e.set = function(n, r) {
    var a = this.keys, i = this.values, o = a.indexOf(n), s = o === -1 ? a.length : o;
    a[s] = n, i[s] = r;
  }, t;
})(), K0 = /* @__PURE__ */ (function() {
  function t() {
    this.object = {};
  }
  var e = t.prototype;
  return e.get = function(n) {
    return this.object[n];
  }, e.set = function(n, r) {
    this.object[n] = r;
  }, t;
})(), q0 = typeof Map == "function", U0 = /* @__PURE__ */ (function() {
  function t() {
  }
  var e = t.prototype;
  return e.connect = function(n, r) {
    this.prev = n, this.next = r, n && (n.next = this), r && (r.prev = this);
  }, e.disconnect = function() {
    var n = this.prev, r = this.next;
    n && (n.next = r), r && (r.prev = n);
  }, e.getIndex = function() {
    for (var n = this, r = -1; n; )
      n = n.prev, ++r;
    return r;
  }, t;
})();
function Z0(t, e) {
  var n = [], r = [];
  return t.forEach(function(a) {
    var i = a[0], o = a[1], s = new U0();
    n[i] = s, r[o] = s;
  }), n.forEach(function(a, i) {
    a.connect(n[i - 1]);
  }), t.filter(function(a, i) {
    return !e[i];
  }).map(function(a, i) {
    var o = a[0], s = a[1];
    if (o === s)
      return [0, 0];
    var l = n[o], c = r[s - 1], u = l.getIndex();
    l.disconnect(), c ? l.connect(c, c.next) : l.connect(void 0, n[0]);
    var d = l.getIndex();
    return [u, d];
  });
}
var J0 = /* @__PURE__ */ (function() {
  function t(n, r, a, i, o, s, l, c) {
    this.prevList = n, this.list = r, this.added = a, this.removed = i, this.changed = o, this.maintained = s, this.changedBeforeAdded = l, this.fixed = c;
  }
  var e = t.prototype;
  return Object.defineProperty(e, "ordered", {
    get: function() {
      return this.cacheOrdered || this.caculateOrdered(), this.cacheOrdered;
    },
    enumerable: !0,
    configurable: !0
  }), Object.defineProperty(e, "pureChanged", {
    get: function() {
      return this.cachePureChanged || this.caculateOrdered(), this.cachePureChanged;
    },
    enumerable: !0,
    configurable: !0
  }), e.caculateOrdered = function() {
    var n = Z0(this.changedBeforeAdded, this.fixed), r = this.changed, a = [];
    this.cacheOrdered = n.filter(function(i, o) {
      var s = i[0], l = i[1], c = r[o], u = c[0], d = c[1];
      if (s !== l)
        return a.push([u, d]), !0;
    }), this.cachePureChanged = a;
  }, t;
})();
function yl(t, e, n) {
  var r = q0 ? Map : n ? K0 : V0, a = n || function(S) {
    return S;
  }, i = [], o = [], s = [], l = t.map(a), c = e.map(a), u = new r(), d = new r(), f = [], h = [], m = {}, v = [], b = 0, w = 0;
  return l.forEach(function(S, C) {
    u.set(S, C);
  }), c.forEach(function(S, C) {
    d.set(S, C);
  }), l.forEach(function(S, C) {
    var k = d.get(S);
    typeof k > "u" ? (++w, o.push(C)) : m[k] = w;
  }), c.forEach(function(S, C) {
    var k = u.get(S);
    typeof k > "u" ? (i.push(C), ++b) : (s.push([k, C]), w = m[C] || 0, f.push([k - w, C - b]), h.push(C === k), k !== C && v.push([k, C]));
  }), o.reverse(), new J0(t, e, i, o, v, s, f, h);
}
var Q0 = /* @__PURE__ */ (function() {
  function t(n, r) {
    n === void 0 && (n = []), this.findKeyCallback = r, this.list = [].slice.call(n);
  }
  var e = t.prototype;
  return e.update = function(n) {
    var r = [].slice.call(n), a = yl(this.list, r, this.findKeyCallback);
    return this.list = r, a;
  }, t;
})();
/*! *****************************************************************************
Copyright (c) Microsoft Corporation. All rights reserved.
Licensed under the Apache License, Version 2.0 (the "License"); you may not use
this file except in compliance with the License. You may obtain a copy of the
License at http://www.apache.org/licenses/LICENSE-2.0

THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
MERCHANTABLITY OR NON-INFRINGEMENT.

See the Apache Version 2.0 License for specific language governing permissions
and limitations under the License.
***************************************************************************** */
var ys = function(t, e) {
  return ys = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var a in r) r.hasOwnProperty(a) && (n[a] = r[a]);
  }, ys(t, e);
};
function tx(t, e) {
  ys(t, e);
  function n() {
    this.constructor = t;
  }
  t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
var ep = typeof Map == "function" ? void 0 : /* @__PURE__ */ (function() {
  var t = 0;
  return function(e) {
    return e.__DIFF_KEY__ || (e.__DIFF_KEY__ = ++t);
  };
})(), np = /* @__PURE__ */ (function(t) {
  tx(e, t);
  function e(n) {
    return n === void 0 && (n = []), t.call(this, n, ep) || this;
  }
  return e;
})(Q0);
function kr(t, e) {
  return yl(t, e, ep);
}
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var ws = function() {
  return ws = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, ws.apply(this, arguments);
};
function ex() {
  for (var t = 0, e = 0, n = arguments.length; e < n; e++) t += arguments[e].length;
  for (var r = Array(t), a = 0, e = 0; e < n; e++) for (var i = arguments[e], o = 0, s = i.length; o < s; o++, a++) r[a] = i[o];
  return r;
}
var _a = /* @__PURE__ */ (function() {
  function t() {
    this._events = {};
  }
  var e = t.prototype;
  return e.on = function(n, r) {
    if (Ae(n))
      for (var a in n)
        this.on(a, n[a]);
    else
      this._addEvent(n, r, {});
    return this;
  }, e.off = function(n, r) {
    if (!n)
      this._events = {};
    else if (Ae(n))
      for (var a in n)
        this.off(a);
    else if (!r)
      this._events[n] = [];
    else {
      var i = this._events[n];
      if (i) {
        var o = In(i, function(s) {
          return s.listener === r;
        });
        o > -1 && i.splice(o, 1);
      }
    }
    return this;
  }, e.once = function(n, r) {
    var a = this;
    return r && this._addEvent(n, r, {
      once: !0
    }), new Promise(function(i) {
      a._addEvent(n, i, {
        once: !0
      });
    });
  }, e.emit = function(n, r) {
    var a = this;
    r === void 0 && (r = {});
    var i = this._events[n];
    if (!n || !i)
      return !0;
    var o = !1;
    return r.eventType = n, r.stop = function() {
      o = !0;
    }, r.currentTarget = this, ex(i).forEach(function(s) {
      s.listener(r), s.once && a.off(n, s.listener);
    }), !o;
  }, e.trigger = function(n, r) {
    return r === void 0 && (r = {}), this.emit(n, r);
  }, e._addEvent = function(n, r, a) {
    var i = this._events;
    i[n] = i[n] || [];
    var o = i[n];
    o.push(ws({
      listener: r
    }, a));
  }, t;
})();
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var Ss = function(t, e) {
  return Ss = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var a in r) r.hasOwnProperty(a) && (n[a] = r[a]);
  }, Ss(t, e);
};
function nx(t, e) {
  Ss(t, e);
  function n() {
    this.constructor = t;
  }
  t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
var Er = function() {
  return Er = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, Er.apply(this, arguments);
};
function rx(t) {
  var e = t.container;
  return e === document.body ? [e.scrollLeft || document.documentElement.scrollLeft, e.scrollTop || document.documentElement.scrollTop] : [e.scrollLeft, e.scrollTop];
}
function Ru(t, e) {
  return t.addEventListener("scroll", e), function() {
    t.removeEventListener("scroll", e);
  };
}
function ci(t) {
  if (t) {
    if (qe(t))
      return document.querySelector(t);
  } else return null;
  if (to(t))
    return t();
  if (t instanceof Element)
    return t;
  if ("current" in t)
    return t.current;
  if ("value" in t)
    return t.value;
}
var rp = /* @__PURE__ */ (function(t) {
  nx(e, t);
  function e() {
    var r = t !== null && t.apply(this, arguments) || this;
    return r._startRect = null, r._startPos = [], r._prevTime = 0, r._timer = 0, r._prevScrollPos = [0, 0], r._isWait = !1, r._flag = !1, r._currentOptions = null, r._lock = !1, r._unregister = null, r._onScroll = function() {
      var a = r._currentOptions;
      r._lock || !a || r.emit("scrollDrag", {
        next: function(i) {
          r.checkScroll({
            container: a.container,
            inputEvent: i
          });
        }
      });
    }, r;
  }
  var n = e.prototype;
  return n.dragStart = function(r, a) {
    var i = ci(a.container);
    if (!i) {
      this._flag = !1;
      return;
    }
    var o = 0, s = 0, l = 0, c = 0;
    if (i === document.body)
      l = window.innerWidth, c = window.innerHeight;
    else {
      var u = i.getBoundingClientRect();
      o = u.top, s = u.left, l = u.width, c = u.height;
    }
    this._flag = !0, this._startPos = [r.clientX, r.clientY], this._startRect = {
      top: o,
      left: s,
      width: l,
      height: c
    }, this._prevScrollPos = this._getScrollPosition([0, 0], a), this._currentOptions = a, this._registerScrollEvent(a);
  }, n.drag = function(r, a) {
    if (clearTimeout(this._timer), !!this._flag) {
      var i = r.clientX, o = r.clientY, s = a.threshold, l = s === void 0 ? 0 : s, c = this, u = c._startRect, d = c._startPos;
      this._currentOptions = a;
      var f = [0, 0];
      return u.top > o - l ? (d[1] > u.top || o < d[1]) && (f[1] = -1) : u.top + u.height < o + l && (d[1] < u.top + u.height || o > d[1]) && (f[1] = 1), u.left > i - l ? (d[0] > u.left || i < d[0]) && (f[0] = -1) : u.left + u.width < i + l && (d[0] < u.left + u.width || i > d[0]) && (f[0] = 1), !f[0] && !f[1] ? !1 : this._continueDrag(Er(Er({}, a), {
        direction: f,
        inputEvent: r,
        isDrag: !0
      }));
    }
  }, n.checkScroll = function(r) {
    var a = this;
    if (this._isWait)
      return !1;
    var i = r.prevScrollPos, o = i === void 0 ? this._prevScrollPos : i, s = r.direction, l = r.throttleTime, c = l === void 0 ? 0 : l, u = r.inputEvent, d = r.isDrag, f = this._getScrollPosition(s || [0, 0], r), h = f[0] - o[0], m = f[1] - o[1], v = s || [h ? Math.abs(h) / h : 0, m ? Math.abs(m) / m : 0];
    return this._prevScrollPos = f, this._lock = !1, !h && !m ? !1 : (this.emit("move", {
      offsetX: v[0] ? h : 0,
      offsetY: v[1] ? m : 0,
      inputEvent: u
    }), c && d && (clearTimeout(this._timer), this._timer = window.setTimeout(function() {
      a._continueDrag(r);
    }, c)), !0);
  }, n.dragEnd = function() {
    this._flag = !1, this._lock = !1, clearTimeout(this._timer), this._unregisterScrollEvent();
  }, n._getScrollPosition = function(r, a) {
    var i = a.container, o = a.getScrollPosition, s = o === void 0 ? rx : o;
    return s({
      container: ci(i),
      direction: r
    });
  }, n._continueDrag = function(r) {
    var a = this, i, o = r.container, s = r.direction, l = r.throttleTime, c = r.useScroll, u = r.isDrag, d = r.inputEvent;
    if (!(!this._flag || u && this._isWait)) {
      var f = wa(), h = Math.max(l + this._prevTime - f, 0);
      if (h > 0)
        return clearTimeout(this._timer), this._timer = window.setTimeout(function() {
          a._continueDrag(r);
        }, h), !1;
      this._prevTime = f;
      var m = this._getScrollPosition(s, r);
      this._prevScrollPos = m, u && (this._isWait = !0), c || (this._lock = !0);
      var v = {
        container: ci(o),
        direction: s,
        inputEvent: d
      };
      return (i = r.requestScroll) === null || i === void 0 || i.call(r, v), this.emit("scroll", v), this._isWait = !1, c || this.checkScroll(Er(Er({}, r), {
        prevScrollPos: m,
        direction: s,
        inputEvent: d
      }));
    }
  }, n._registerScrollEvent = function(r) {
    this._unregisterScrollEvent();
    var a = r.checkScrollEvent;
    if (a) {
      var i = a === !0 ? Ru : a, o = ci(r.container);
      a === !0 && (o === document.body || o === document.documentElement) ? this._unregister = Ru(window, this._onScroll) : this._unregister = i(o, this._onScroll);
    }
  }, n._unregisterScrollEvent = function() {
    var r;
    (r = this._unregister) === null || r === void 0 || r.call(this), this._unregister = null;
  }, e;
})(_a);
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
function ax() {
  for (var t = 0, e = 0, n = arguments.length; e < n; e++) t += arguments[e].length;
  for (var r = Array(t), a = 0, e = 0; e < n; e++) for (var i = arguments[e], o = 0, s = i.length; o < s; o++, a++) r[a] = i[o];
  return r;
}
function Pe(t) {
  return _t(t, ue);
}
function ix(t, e) {
  return t.every(function(n, r) {
    return Pe(n - e[r]) === 0;
  });
}
function ox(t, e) {
  return !Pe(t[0] - e[0]) && !Pe(t[1] - e[1]);
}
function sa(t) {
  return t.length < 3 ? 0 : Math.abs(I0(t.map(function(e, n) {
    var r = t[n + 1] || t[0];
    return e[0] * r[1] - r[0] * e[1];
  }))) / 2;
}
function Cs(t, e) {
  var n = e.width, r = e.height, a = e.left, i = e.top, o = fr(t), s = o.minX, l = o.minY, c = o.maxX, u = o.maxY, d = n / (c - s), f = r / (u - l);
  return t.map(function(h) {
    return [a + (h[0] - s) * d, i + (h[1] - l) * f];
  });
}
function fr(t) {
  var e = t.map(function(r) {
    return r[0];
  }), n = t.map(function(r) {
    return r[1];
  });
  return {
    minX: Math.min.apply(Math, e),
    minY: Math.min.apply(Math, n),
    maxX: Math.max.apply(Math, e),
    maxY: Math.max.apply(Math, n)
  };
}
function Fi(t, e, n) {
  var r = t[0], a = t[1], i = fr(e), o = i.minX, s = i.maxX, l = [[o, a], [s, a]], c = Gi(l[0], l[1]), u = ks(e), d = [];
  if (u.forEach(function(m) {
    var v = Gi(m[0], m[1]), b = m[0];
    if (ix(c, v))
      d.push({
        pos: t,
        line: m,
        type: "line"
      });
    else {
      var w = ap(wl(c, v), [l, m]);
      w.forEach(function(S) {
        m.some(function(C) {
          return ox(C, S);
        }) ? d.push({
          pos: S,
          line: m,
          type: "point"
        }) : Pe(b[1] - a) !== 0 && d.push({
          pos: S,
          line: m,
          type: "intersection"
        });
      });
    }
  }), Le(d, function(m) {
    return m[0] === r;
  }))
    return !0;
  var f = 0, h = {};
  return d.forEach(function(m) {
    var v = m.pos, b = m.type, w = m.line;
    if (!(v[0] > r))
      if (b === "intersection")
        ++f;
      else {
        if (b === "line")
          return;
        if (b === "point") {
          var S = Le(w, function(M) {
            return M[1] !== a;
          }), C = h[v[0]], k = S[1] > a ? 1 : -1;
          C ? C !== k && ++f : h[v[0]] = k;
        }
      }
  }), f % 2 === 1;
}
function Gi(t, e) {
  var n = t[0], r = t[1], a = e[0], i = e[1], o = a - n, s = i - r;
  Math.abs(o) < ue && (o = 0), Math.abs(s) < ue && (s = 0);
  var l = 0, c = 0, u = 0;
  return o ? s ? (l = -s / o, c = 1, u = -l * n - r) : (c = 1, u = -r) : s && (l = -1, u = n), [l, c, u];
}
function wl(t, e) {
  var n = t[0], r = t[1], a = t[2], i = e[0], o = e[1], s = e[2], l = n === 0 && i === 0, c = r === 0 && o === 0, u = [];
  if (l && c)
    return [];
  if (l) {
    var d = -a / r, f = -s / o;
    return d !== f ? [] : [[-1 / 0, d], [1 / 0, d]];
  } else if (c) {
    var h = -a / n, m = -s / i;
    return h !== m ? [] : [[h, -1 / 0], [h, 1 / 0]];
  } else if (n === 0) {
    var v = -a / r, b = -(o * v + s) / i;
    u = [[b, v]];
  } else if (i === 0) {
    var v = -s / o, b = -(r * v + a) / n;
    u = [[b, v]];
  } else if (r === 0) {
    var b = -a / n, v = -(i * b + s) / o;
    u = [[b, v]];
  } else if (o === 0) {
    var b = -s / i, v = -(n * b + a) / r;
    u = [[b, v]];
  } else {
    var b = (r * s - o * a) / (o * n - r * i), v = -(n * b + a) / r;
    u = [[b, v]];
  }
  return u.map(function(w) {
    return [w[0], w[1]];
  });
}
function ap(t, e) {
  var n = e.map(function(d) {
    return [0, 1].map(function(f) {
      return [Math.min(d[0][f], d[1][f]), Math.max(d[0][f], d[1][f])];
    });
  }), r = [];
  if (t.length === 2) {
    var a = t[0], i = a[0], o = a[1];
    if (Pe(i - t[1][0])) {
      if (!Pe(o - t[1][1])) {
        var c = Math.max.apply(Math, n.map(function(d) {
          return d[0][0];
        })), u = Math.min.apply(Math, n.map(function(d) {
          return d[0][1];
        }));
        if (Pe(c - u) > 0)
          return [];
        r = [[c, o], [u, o]];
      }
    } else {
      var s = Math.max.apply(Math, n.map(function(d) {
        return d[1][0];
      })), l = Math.min.apply(Math, n.map(function(d) {
        return d[1][1];
      }));
      if (Pe(s - l) > 0)
        return [];
      r = [[i, s], [i, l]];
    }
  }
  return r.length || (r = t.filter(function(d) {
    var f = d[0], h = d[1];
    return n.every(function(m) {
      return 0 <= Pe(f - m[0][0]) && 0 <= Pe(m[0][1] - f) && 0 <= Pe(h - m[1][0]) && 0 <= Pe(m[1][1] - h);
    });
  })), r.map(function(d) {
    return [Pe(d[0]), Pe(d[1])];
  });
}
function ks(t) {
  return ax(t.slice(1), [t[0]]).map(function(e, n) {
    return [t[n], e];
  });
}
function sx(t, e) {
  var n = t.slice(), r = e.slice();
  _u(n) === -1 && n.reverse(), _u(r) === -1 && r.reverse();
  var a = ks(n), i = ks(r), o = a.map(function(u) {
    return Gi(u[0], u[1]);
  }), s = i.map(function(u) {
    return Gi(u[0], u[1]);
  }), l = [];
  o.forEach(function(u, d) {
    var f = a[d], h = [];
    s.forEach(function(m, v) {
      var b = wl(u, m), w = ap(b, [f, i[v]]);
      h.push.apply(h, w.map(function(S) {
        return {
          index1: d,
          index2: v,
          pos: S,
          type: "intersection"
        };
      }));
    }), h.sort(function(m, v) {
      return xn(f[0], m.pos) - xn(f[0], v.pos);
    }), l.push.apply(l, h), Fi(f[1], r) && l.push({
      index1: d,
      index2: -1,
      pos: f[1],
      type: "inside"
    });
  }), i.forEach(function(u, d) {
    if (Fi(u[1], n)) {
      var f = !1, h = In(l, function(m) {
        var v = m.index2;
        return v === d ? (f = !0, !1) : !!f;
      });
      h === -1 && (f = !1, h = In(l, function(m) {
        var v = m.index1, b = m.index2;
        return v === -1 && b + 1 === d ? (f = !0, !1) : !!f;
      })), h === -1 ? l.push({
        index1: -1,
        index2: d,
        pos: u[1],
        type: "inside"
      }) : l.splice(h, 0, {
        index1: -1,
        index2: d,
        pos: u[1],
        type: "inside"
      });
    }
  });
  var c = {};
  return l.filter(function(u) {
    var d = u.pos, f = d[0] + "x" + d[1];
    return c[f] ? !1 : (c[f] = !0, !0);
  });
}
function Es(t, e) {
  var n = sx(t, e);
  return n.map(function(r) {
    var a = r.pos;
    return a;
  });
}
function lx(t, e) {
  var n = Es(t, e);
  return sa(n);
}
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var Ms = function(t, e) {
  return Ms = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var a in r) r.hasOwnProperty(a) && (n[a] = r[a]);
  }, Ms(t, e);
};
function cx(t, e) {
  Ms(t, e);
  function n() {
    this.constructor = t;
  }
  t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
var oe = function() {
  return oe = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, oe.apply(this, arguments);
};
function ux(t, e) {
  var n = e[0] - t[0], r = e[1] - t[1], a = Math.atan2(r, n);
  return a >= 0 ? a : a + Math.PI * 2;
}
function Fo(t) {
  return ux([
    t[0].clientX,
    t[0].clientY
  ], [
    t[1].clientX,
    t[1].clientY
  ]) / Math.PI * 180;
}
function dx(t) {
  return t.touches && t.touches.length >= 2;
}
function ui(t) {
  return t ? t.touches ? px(t.touches) : [ip(t)] : [];
}
function fx(t) {
  return t && (t.type.indexOf("mouse") > -1 || "button" in t);
}
function Pu(t, e, n) {
  var r = n.length, a = la(t, r), i = a.clientX, o = a.clientY, s = a.originalClientX, l = a.originalClientY, c = la(e, r), u = c.clientX, d = c.clientY, f = la(n, r), h = f.clientX, m = f.clientY, v = i - u, b = o - d, w = i - h, S = o - m;
  return {
    clientX: s,
    clientY: l,
    deltaX: v,
    deltaY: b,
    distX: w,
    distY: S
  };
}
function Go(t) {
  return Math.sqrt(Math.pow(t[0].clientX - t[1].clientX, 2) + Math.pow(t[0].clientY - t[1].clientY, 2));
}
function px(t) {
  for (var e = Math.min(t.length, 2), n = [], r = 0; r < e; ++r)
    n.push(ip(t[r]));
  return n;
}
function ip(t) {
  return {
    clientX: t.clientX,
    clientY: t.clientY
  };
}
function la(t, e) {
  e === void 0 && (e = t.length);
  for (var n = {
    clientX: 0,
    clientY: 0,
    originalClientX: 0,
    originalClientY: 0
  }, r = Math.min(t.length, e), a = 0; a < r; ++a) {
    var i = t[a];
    n.originalClientX += "originalClientX" in i ? i.originalClientX : i.clientX, n.originalClientY += "originalClientY" in i ? i.originalClientY : i.clientY, n.clientX += i.clientX, n.clientY += i.clientY;
  }
  return e ? {
    clientX: n.clientX / e,
    clientY: n.clientY / e,
    originalClientX: n.originalClientX / e,
    originalClientY: n.originalClientY / e
  } : n;
}
var $o = /* @__PURE__ */ (function() {
  function t(e) {
    this.prevClients = [], this.startClients = [], this.movement = 0, this.length = 0, this.startClients = e, this.prevClients = e, this.length = e.length;
  }
  return t.prototype.getAngle = function(e) {
    return e === void 0 && (e = this.prevClients), Fo(e);
  }, t.prototype.getRotation = function(e) {
    return e === void 0 && (e = this.prevClients), Fo(e) - Fo(this.startClients);
  }, t.prototype.getPosition = function(e, n) {
    e === void 0 && (e = this.prevClients);
    var r = Pu(e || this.prevClients, this.prevClients, this.startClients), a = r.deltaX, i = r.deltaY;
    return this.movement += Math.sqrt(a * a + i * i), this.prevClients = e, r;
  }, t.prototype.getPositions = function(e) {
    e === void 0 && (e = this.prevClients);
    for (var n = this.prevClients, r = this.startClients, a = Math.min(this.length, n.length), i = [], o = 0; o < a; ++o)
      i[o] = Pu([e[o]], [n[o]], [r[o]]);
    return i;
  }, t.prototype.getMovement = function(e) {
    var n = this.movement;
    if (!e)
      return n;
    var r = la(e, this.length), a = la(this.prevClients, this.length), i = r.clientX - a.clientX, o = r.clientY - a.clientY;
    return Math.sqrt(i * i + o * o) + n;
  }, t.prototype.getDistance = function(e) {
    return e === void 0 && (e = this.prevClients), Go(e);
  }, t.prototype.getScale = function(e) {
    return e === void 0 && (e = this.prevClients), Go(e) / Go(this.startClients);
  }, t.prototype.move = function(e, n) {
    this.startClients.forEach(function(r) {
      r.clientX -= e, r.clientY -= n;
    }), this.prevClients.forEach(function(r) {
      r.clientX -= e, r.clientY -= n;
    });
  }, t;
})(), Iu = ["textarea", "input"], op = /* @__PURE__ */ (function(t) {
  cx(e, t);
  function e(n, r) {
    r === void 0 && (r = {});
    var a = t.call(this) || this;
    a.options = {}, a.flag = !1, a.pinchFlag = !1, a.data = {}, a.isDrag = !1, a.isPinch = !1, a.clientStores = [], a.targets = [], a.prevTime = 0, a.doubleFlag = !1, a._useMouse = !1, a._useTouch = !1, a._useDrag = !1, a._dragFlag = !1, a._isTrusted = !1, a._isMouseEvent = !1, a._isSecondaryButton = !1, a._preventMouseEvent = !1, a._prevInputEvent = null, a._isDragAPI = !1, a._isIdle = !0, a._preventMouseEventId = 0, a._window = window, a.onDragStart = function(f, h) {
      if (h === void 0 && (h = !0), !(!a.flag && f.cancelable === !1)) {
        var m = f.type.indexOf("drag") >= -1;
        if (!(a.flag && m)) {
          a._isDragAPI = !0;
          var v = a.options, b = v.container, w = v.pinchOutside, S = v.preventWheelClick, C = v.preventRightClick, k = v.preventDefault, M = v.checkInput, E = v.dragFocusedInput, T = v.preventClickEventOnDragStart, _ = v.preventClickEventOnDrag, R = v.preventClickEventByCondition, j = a._useTouch, y = !a.flag;
          if (a._isSecondaryButton = f.which === 3 || f.button === 2, S && (f.which === 2 || f.button === 1) || C && (f.which === 3 || f.button === 2))
            return a.stop(), !1;
          if (y) {
            var I = a._window.document.activeElement, P = f.target;
            if (P) {
              var L = P.tagName.toLowerCase(), G = Iu.indexOf(L) > -1, q = P.isContentEditable;
              if (G || q) {
                if (M || !E && I === P)
                  return !1;
                if (I && (I === P || q && I.isContentEditable && I.contains(P)))
                  if (E)
                    P.blur();
                  else
                    return !1;
              } else if ((k || f.type === "touchstart") && I) {
                var z = I.tagName.toLowerCase();
                (I.isContentEditable || Iu.indexOf(z) > -1) && I.blur();
              }
              (T || _ || R) && le(a._window, "click", a._onClick, !0);
            }
            a.clientStores = [new $o(ui(f))], a._isIdle = !1, a.flag = !0, a.isDrag = !1, a._isTrusted = h, a._dragFlag = !0, a._prevInputEvent = f, a.data = {}, a.doubleFlag = wa() - a.prevTime < 200, a._isMouseEvent = fx(f), !a._isMouseEvent && a._preventMouseEvent && a._allowMouseEvent();
            var F = a._preventMouseEvent || a.emit("dragStart", oe(oe({ data: a.data, datas: a.data, inputEvent: f, isMouseEvent: a._isMouseEvent, isSecondaryButton: a._isSecondaryButton, isTrusted: h, isDouble: a.doubleFlag }, a.getCurrentStore().getPosition()), { preventDefault: function() {
              f.preventDefault();
            }, preventDrag: function() {
              a._dragFlag = !1;
            } }));
            F === !1 && a.stop(), a._isMouseEvent && a.flag && k && f.preventDefault();
          }
          if (!a.flag)
            return !1;
          var Y = 0;
          if (y ? (a._attchDragEvent(), j && w && (Y = setTimeout(function() {
            le(b, "touchstart", a.onDragStart, {
              passive: !1
            });
          }))) : j && w && ne(b, "touchstart", a.onDragStart), a.flag && dx(f)) {
            if (clearTimeout(Y), y && f.touches.length !== f.changedTouches.length)
              return;
            a.pinchFlag || a.onPinchStart(f);
          }
        }
      }
    }, a.onDrag = function(f, h) {
      if (a.flag) {
        var m = a.options.preventDefault;
        !a._isMouseEvent && m && f.preventDefault(), a._prevInputEvent = f;
        var v = ui(f), b = a.moveClients(v, f, !1);
        if (a._dragFlag) {
          if (a.pinchFlag || b.deltaX || b.deltaY) {
            var w = a._preventMouseEvent || a.emit("drag", oe(oe({}, b), { isScroll: !!h, inputEvent: f }));
            if (w === !1) {
              a.stop();
              return;
            }
          }
          a.pinchFlag && a.onPinch(f, v);
        }
        a.getCurrentStore().getPosition(v, !0);
      }
    }, a.onDragEnd = function(f) {
      if (a.flag) {
        var h = a.options, m = h.pinchOutside, v = h.container, b = h.preventClickEventOnDrag, w = h.preventClickEventOnDragStart, S = h.preventClickEventByCondition, C = a.isDrag;
        (b || w || S) && requestAnimationFrame(function() {
          a._allowClickEvent();
        }), !S && !w && b && !C && a._allowClickEvent(), a._useTouch && m && ne(v, "touchstart", a.onDragStart), a.pinchFlag && a.onPinchEnd(f);
        var k = f != null && f.touches ? ui(f) : [], M = k.length;
        M === 0 || !a.options.keepDragging ? a.flag = !1 : a._addStore(new $o(k));
        var E = a._getPosition(), T = wa(), _ = !C && a.doubleFlag;
        a._prevInputEvent = null, a.prevTime = C || _ ? 0 : T, a.flag || (a._dettachDragEvent(), a._preventMouseEvent || a.emit("dragEnd", oe({ data: a.data, datas: a.data, isDouble: _, isDrag: C, isClick: !C, isMouseEvent: a._isMouseEvent, isSecondaryButton: a._isSecondaryButton, inputEvent: f, isTrusted: a._isTrusted }, E)), a.clientStores = [], a._isMouseEvent || (a._preventMouseEvent = !0, clearTimeout(a._preventMouseEventId), a._preventMouseEventId = setTimeout(function() {
          a._preventMouseEvent = !1;
        }, 200)), a._isIdle = !0);
      }
    }, a.onBlur = function() {
      a.onDragEnd();
    }, a._allowClickEvent = function() {
      ne(a._window, "click", a._onClick, !0);
    }, a._onClick = function(f) {
      a._allowClickEvent(), a._allowMouseEvent();
      var h = a.options.preventClickEventByCondition;
      h != null && h(f) || (f.stopPropagation(), f.preventDefault());
    }, a._onContextMenu = function(f) {
      var h = a.options;
      h.preventRightClick ? a.onDragEnd(f) : f.preventDefault();
    }, a._passCallback = function() {
    };
    var i = [].concat(n), o = i[0];
    a._window = Zf(o) ? o : Ve(o), a.options = oe({ checkInput: !1, container: o && !("document" in o) ? Ve(o) : o, preventRightClick: !0, preventWheelClick: !0, preventClickEventOnDragStart: !1, preventClickEventOnDrag: !1, preventClickEventByCondition: null, preventDefault: !0, checkWindowBlur: !1, keepDragging: !1, pinchThreshold: 0, events: ["touch", "mouse"] }, r);
    var s = a.options, l = s.container, c = s.events, u = s.checkWindowBlur;
    if (a._useDrag = c.indexOf("drag") > -1, a._useTouch = c.indexOf("touch") > -1, a._useMouse = c.indexOf("mouse") > -1, a.targets = i, a._useDrag && i.forEach(function(f) {
      le(f, "dragstart", a.onDragStart);
    }), a._useMouse && (i.forEach(function(f) {
      le(f, "mousedown", a.onDragStart), le(f, "mousemove", a._passCallback);
    }), le(l, "contextmenu", a._onContextMenu)), u && le(Ve(), "blur", a.onBlur), a._useTouch) {
      var d = {
        passive: !1
      };
      i.forEach(function(f) {
        le(f, "touchstart", a.onDragStart, d), le(f, "touchmove", a._passCallback, d);
      });
    }
    return a;
  }
  return e.prototype.stop = function() {
    this.isDrag = !1, this.data = {}, this.clientStores = [], this.pinchFlag = !1, this.doubleFlag = !1, this.prevTime = 0, this.flag = !1, this._isIdle = !0, this._allowClickEvent(), this._dettachDragEvent(), this._isDragAPI = !1;
  }, e.prototype.getMovement = function(n) {
    return this.getCurrentStore().getMovement(n) + this.clientStores.slice(1).reduce(function(r, a) {
      return r + a.movement;
    }, 0);
  }, e.prototype.isDragging = function() {
    return this.isDrag;
  }, e.prototype.isIdle = function() {
    return this._isIdle;
  }, e.prototype.isFlag = function() {
    return this.flag;
  }, e.prototype.isPinchFlag = function() {
    return this.pinchFlag;
  }, e.prototype.isDoubleFlag = function() {
    return this.doubleFlag;
  }, e.prototype.isPinching = function() {
    return this.isPinch;
  }, e.prototype.scrollBy = function(n, r, a, i) {
    i === void 0 && (i = !0), this.flag && (this.clientStores[0].move(n, r), i && this.onDrag(a, !0));
  }, e.prototype.move = function(n, r) {
    var a = n[0], i = n[1], o = this.getCurrentStore(), s = o.prevClients;
    return this.moveClients(s.map(function(l) {
      var c = l.clientX, u = l.clientY;
      return {
        clientX: c + a,
        clientY: u + i,
        originalClientX: c,
        originalClientY: u
      };
    }), r, !0);
  }, e.prototype.triggerDragStart = function(n) {
    this.onDragStart(n, !1);
  }, e.prototype.setEventData = function(n) {
    var r = this.data;
    for (var a in n)
      r[a] = n[a];
    return this;
  }, e.prototype.setEventDatas = function(n) {
    return this.setEventData(n);
  }, e.prototype.getCurrentEvent = function(n) {
    return n === void 0 && (n = this._prevInputEvent), oe(oe({ data: this.data, datas: this.data }, this._getPosition()), { movement: this.getMovement(), isDrag: this.isDrag, isPinch: this.isPinch, isScroll: !1, inputEvent: n });
  }, e.prototype.getEventData = function() {
    return this.data;
  }, e.prototype.getEventDatas = function() {
    return this.data;
  }, e.prototype.unset = function() {
    var n = this, r = this.targets, a = this.options.container;
    this.off(), ne(this._window, "blur", this.onBlur), this._useDrag && r.forEach(function(i) {
      ne(i, "dragstart", n.onDragStart);
    }), this._useMouse && (r.forEach(function(i) {
      ne(i, "mousedown", n.onDragStart);
    }), ne(a, "contextmenu", this._onContextMenu)), this._useTouch && (r.forEach(function(i) {
      ne(i, "touchstart", n.onDragStart);
    }), ne(a, "touchstart", this.onDragStart)), this._prevInputEvent = null, this._allowClickEvent(), this._dettachDragEvent();
  }, e.prototype.onPinchStart = function(n) {
    var r = this, a = this.options.pinchThreshold;
    if (!(this.isDrag && this.getMovement() > a)) {
      var i = new $o(ui(n));
      this.pinchFlag = !0, this._addStore(i);
      var o = this.emit("pinchStart", oe(oe({ data: this.data, datas: this.data, angle: i.getAngle(), touches: this.getCurrentStore().getPositions() }, i.getPosition()), { inputEvent: n, isTrusted: this._isTrusted, preventDefault: function() {
        n.preventDefault();
      }, preventDrag: function() {
        r._dragFlag = !1;
      } }));
      o === !1 && (this.pinchFlag = !1);
    }
  }, e.prototype.onPinch = function(n, r) {
    if (!(!this.flag || !this.pinchFlag || r.length < 2)) {
      var a = this.getCurrentStore();
      this.isPinch = !0, this.emit("pinch", oe(oe({ data: this.data, datas: this.data, movement: this.getMovement(r), angle: a.getAngle(r), rotation: a.getRotation(r), touches: a.getPositions(r), scale: a.getScale(r), distance: a.getDistance(r) }, a.getPosition(r)), { inputEvent: n, isTrusted: this._isTrusted }));
    }
  }, e.prototype.onPinchEnd = function(n) {
    if (this.pinchFlag) {
      var r = this.isPinch;
      this.isPinch = !1, this.pinchFlag = !1;
      var a = this.getCurrentStore();
      this.emit("pinchEnd", oe(oe({ data: this.data, datas: this.data, isPinch: r, touches: a.getPositions() }, a.getPosition()), { inputEvent: n }));
    }
  }, e.prototype.getCurrentStore = function() {
    return this.clientStores[0];
  }, e.prototype.moveClients = function(n, r, a) {
    var i = this._getPosition(n, a), o = this.isDrag;
    (i.deltaX || i.deltaY) && (this.isDrag = !0);
    var s = !1;
    return !o && this.isDrag && (s = !0), oe(oe({ data: this.data, datas: this.data }, i), { movement: this.getMovement(n), isDrag: this.isDrag, isPinch: this.isPinch, isScroll: !1, isMouseEvent: this._isMouseEvent, isSecondaryButton: this._isSecondaryButton, inputEvent: r, isTrusted: this._isTrusted, isFirstDrag: s });
  }, e.prototype._addStore = function(n) {
    this.clientStores.splice(0, 0, n);
  }, e.prototype._getPosition = function(n, r) {
    var a = this.getCurrentStore(), i = a.getPosition(n, r), o = this.clientStores.slice(1).reduce(function(c, u) {
      var d = u.getPosition();
      return c.distX += d.distX, c.distY += d.distY, c;
    }, i), s = o.distX, l = o.distY;
    return oe(oe({}, i), { distX: s, distY: l });
  }, e.prototype._attchDragEvent = function() {
    var n = this._window, r = this.options.container, a = {
      passive: !1
    };
    this._isDragAPI && (le(r, "dragover", this.onDrag, a), le(n, "dragend", this.onDragEnd)), this._useMouse && (le(r, "mousemove", this.onDrag), le(n, "mouseup", this.onDragEnd)), this._useTouch && (le(r, "touchmove", this.onDrag, a), le(n, "touchend", this.onDragEnd, a), le(n, "touchcancel", this.onDragEnd, a));
  }, e.prototype._dettachDragEvent = function() {
    var n = this._window, r = this.options.container;
    this._isDragAPI && (ne(r, "dragover", this.onDrag), ne(n, "dragend", this.onDragEnd)), this._useMouse && (ne(r, "mousemove", this.onDrag), ne(n, "mouseup", this.onDragEnd)), this._useTouch && (ne(r, "touchstart", this.onDragStart), ne(r, "touchmove", this.onDrag), ne(n, "touchend", this.onDragEnd), ne(n, "touchcancel", this.onDragEnd));
  }, e.prototype._allowMouseEvent = function() {
    this._preventMouseEvent = !1, clearTimeout(this._preventMouseEventId);
  }, e;
})(_a);
function hx(t) {
  for (var e = 5381, n = t.length; n; )
    e = e * 33 ^ t.charCodeAt(--n);
  return e >>> 0;
}
var gx = hx;
function vx(t) {
  return gx(t).toString(36);
}
function mx(t) {
  if (t && t.getRootNode) {
    var e = t.getRootNode();
    if (e.nodeType === 11)
      return e;
  }
}
function xx(t, e, n) {
  return n.original ? e : e.replace(/([^};{\s}][^};{]*|^\s*){/mg, function(r, a) {
    var i = a.trim();
    return (i ? or(i) : [""]).map(function(o) {
      var s = o.trim();
      return s.indexOf("@") === 0 ? s : s.indexOf(":global") > -1 ? s.replace(/\:global/g, "") : s.indexOf(":host") > -1 ? "".concat(s.replace(/\:host/g, ".".concat(t))) : s ? ".".concat(t, " ").concat(s) : ".".concat(t);
    }).join(", ") + " {";
  });
}
function bx(t, e, n, r, a) {
  var i = on(r), o = i.createElement("style");
  return o.setAttribute("type", "text/css"), o.setAttribute("data-styled-id", t), o.setAttribute("data-styled-count", "1"), n.nonce && o.setAttribute("nonce", n.nonce), o.innerHTML = xx(t, e, n), (a || i.head || i.body).appendChild(o), o;
}
function sp(t) {
  var e = "rCS" + vx(t);
  return {
    className: e,
    inject: function(n, r) {
      r === void 0 && (r = {});
      var a = mx(n), i = (a || n.ownerDocument || document).querySelector('style[data-styled-id="'.concat(e, '"]'));
      if (!i)
        i = bx(e, t, r, n, a);
      else {
        var o = parseFloat(i.getAttribute("data-styled-count")) || 0;
        i.setAttribute("data-styled-count", "".concat(o + 1));
      }
      return {
        destroy: function() {
          var s, l = parseFloat(i.getAttribute("data-styled-count")) || 0;
          l <= 1 ? (i.remove ? i.remove() : (s = i.parentNode) === null || s === void 0 || s.removeChild(i), i = null) : i.setAttribute("data-styled-count", "".concat(l - 1));
        }
      };
    }
  };
}
var Ds = function() {
  return Ds = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, Ds.apply(this, arguments);
};
function yx(t, e) {
  var n = {};
  for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function") for (var a = 0, r = Object.getOwnPropertySymbols(t); a < r.length; a++)
    e.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[a]) && (n[r[a]] = t[r[a]]);
  return n;
}
function lp(t, e) {
  var n = sp(e), r = n.className;
  return B.forwardRef(function(a, i) {
    var o = a.className, s = o === void 0 ? "" : o;
    a.cspNonce;
    var l = yx(a, ["className", "cspNonce"]), c = B.useRef();
    return B.useImperativeHandle(i, function() {
      return c.current;
    }, []), B.useEffect(function() {
      var u = n.inject(c.current, {
        nonce: a.cspNonce
      });
      return function() {
        u.destroy();
      };
    }, []), B.createElement(t, Ds({
      ref: c,
      "data-styled-id": r,
      className: "".concat(s, " ").concat(r)
    }, l));
  });
}
var Ts = function(t, e) {
  return Ts = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (n[a] = r[a]);
  }, Ts(t, e);
};
function ja(t, e) {
  if (typeof e != "function" && e !== null)
    throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
  Ts(t, e);
  function n() {
    this.constructor = t;
  }
  t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
var N = function() {
  return N = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, N.apply(this, arguments);
};
function wx(t, e) {
  var n = {};
  for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, r = Object.getOwnPropertySymbols(t); a < r.length; a++)
      e.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[a]) && (n[r[a]] = t[r[a]]);
  return n;
}
function Sx(t, e, n, r) {
  var a = arguments.length, i = a < 3 ? e : r, o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") i = Reflect.decorate(t, e, n, r);
  else for (var s = t.length - 1; s >= 0; s--) (o = t[s]) && (i = (a < 3 ? o(i) : a > 3 ? o(e, n, i) : o(e, n)) || i);
  return a > 3 && i && Object.defineProperty(e, n, i), i;
}
function Cx(t) {
  var e = typeof Symbol == "function" && Symbol.iterator, n = e && t[e], r = 0;
  if (n) return n.call(t);
  if (t && typeof t.length == "number") return {
    next: function() {
      return t && r >= t.length && (t = void 0), { value: t && t[r++], done: !t };
    }
  };
  throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function A(t, e) {
  var n = typeof Symbol == "function" && t[Symbol.iterator];
  if (!n) return t;
  var r = n.call(t), a, i = [], o;
  try {
    for (; (e === void 0 || e-- > 0) && !(a = r.next()).done; ) i.push(a.value);
  } catch (s) {
    o = { error: s };
  } finally {
    try {
      a && !a.done && (n = r.return) && n.call(r);
    } finally {
      if (o) throw o.error;
    }
  }
  return i;
}
function st(t, e, n) {
  if (arguments.length === 2) for (var r = 0, a = e.length, i; r < a; r++)
    (i || !(r in e)) && (i || (i = Array.prototype.slice.call(e, 0, r)), i[r] = e[r]);
  return t.concat(i || Array.prototype.slice.call(e));
}
function Ra(t, e) {
  return N({ events: [], props: [], name: t }, e);
}
var kx = ["n", "w", "s", "e"], Sl = ["n", "w", "s", "e", "nw", "ne", "sw", "se"];
function Ex(t, e) {
  return 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="'.concat(32 * t, 'px" height="').concat(32 * t, 'px" viewBox="0 0 32 32" ><path d="M 16,5 L 12,10 L 14.5,10 L 14.5,22 L 12,22 L 16,27 L 20,22 L 17.5,22 L 17.5,10 L 20, 10 L 16,5 Z" stroke-linejoin="round" stroke-width="1.2" fill="black" stroke="white" style="transform:rotate(').concat(e, 'deg);transform-origin: 16px 16px"></path></svg>');
}
function Mx(t) {
  var e = Ex(1, t), n = Math.round(t / 45) * 45 % 180, r = "ns-resize";
  return n === 135 ? r = "nwse-resize" : n === 45 ? r = "nesw-resize" : n === 90 && (r = "ew-resize"), "cursor:".concat(r, ";cursor: url('").concat(e, "') 16 16, ").concat(r, ";");
}
var Wr = x0(), cp = Wr.browser.webkit, up = cp && (function() {
  var t = typeof window > "u" ? { userAgent: "" } : window.navigator, e = /applewebkit\/([^\s]+)/g.exec(t.userAgent.toLowerCase());
  return e ? parseFloat(e[1]) < 605 : !1;
})(), dp = Wr.browser.name, fp = parseInt(Wr.browser.version, 10), Dx = dp === "chrome", Tx = Wr.browser.chromium, _x = parseInt(Wr.browser.chromiumVersion, 10) || 0, jx = Dx && fp >= 109 || Tx && _x >= 109, Rx = dp === "firefox", Px = parseInt(Wr.browser.webkitVersion, 10) >= 612 || fp >= 15, Cl = "moveable-", Ix = Sl.map(function(t) {
  var e = "", n = "", r = "center", a = "center", i = "calc(var(--moveable-control-padding, 20) * -1px)";
  return t.indexOf("n") > -1 && (e = "top: ".concat(i, ";"), a = "bottom"), t.indexOf("s") > -1 && (e = "top: 0px;", a = "top"), t.indexOf("w") > -1 && (n = "left: ".concat(i, ";"), r = "right"), t.indexOf("e") > -1 && (n = "left: 0px;", r = "left"), '.around-control[data-direction*="'.concat(t, `"] {
        `).concat(n).concat(e, `
        transform-origin: `).concat(r, " ").concat(a, `;
    }`);
}).join(`
`), Nx = `
{
position: absolute;
width: 1px;
height: 1px;
left: 0;
top: 0;
z-index: 3000;
--moveable-color: #4af;
--zoom: 1;
--zoompx: 1px;
--moveable-line-padding: 0;
--moveable-control-padding: 0;
will-change: transform;
outline: 1px solid transparent;
}
.control-box {
z-index: 0;
}
.line, .control {
position: absolute;
left: 0;
top: 0;
will-change: transform;
}
.control {
width: 14px;
height: 14px;
border-radius: 50%;
border: 2px solid #fff;
box-sizing: border-box;
background: #4af;
background: var(--moveable-color);
margin-top: -7px;
margin-left: -7px;
border: 2px solid #fff;
z-index: 10;
}
.around-control {
position: absolute;
will-change: transform;
width: calc(var(--moveable-control-padding, 20) * 1px);
height: calc(var(--moveable-control-padding, 20) * 1px);
left: calc(var(--moveable-control-padding, 20) * -0.5px);
top: calc(var(--moveable-control-padding, 20) * -0.5px);
box-sizing: border-box;
background: transparent;
z-index: 8;
cursor: alias;
transform-origin: center center;
}
`.concat(Ix, `
.padding {
position: absolute;
top: 0px;
left: 0px;
width: 100px;
height: 100px;
transform-origin: 0 0;
}
.line {
width: 1px;
height: 1px;
background: #4af;
background: var(--moveable-color);
transform-origin: 0px 50%;
}
.line.edge {
z-index: 1;
background: transparent;
}
.line.dashed {
box-sizing: border-box;
background: transparent;
}
.line.dashed.horizontal {
border-top: 1px dashed #4af;
border-top-color: #4af;
border-top-color: var(--moveable-color);
}
.line.dashed.vertical {
border-left: 1px dashed #4af;
border-left-color: #4af;
border-left-color: var(--moveable-color);
}
.line.vertical {
transform: translateX(-50%);
}
.line.horizontal {
transform: translateY(-50%);
}
.line.vertical.bold {
width: 2px;
}
.line.horizontal.bold {
height: 2px;
}

.control.origin {
border-color: #f55;
background: #fff;
width: 12px;
height: 12px;
margin-top: -6px;
margin-left: -6px;
pointer-events: none;
}
`).concat([0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165].map(function(t) {
  return `
.direction[data-rotation="`.concat(t, '"], :global .view-control-rotation').concat(t, ` {
`).concat(Mx(t), `
}
`);
}).join(`
`), `

.line.direction:before {
content: "";
position: absolute;
width: 100%;
height: calc(var(--moveable-line-padding, 0) * 1px);
bottom: 0;
left: 0;
}
.group {
z-index: -1;
}
.area {
position: absolute;
}
.area-pieces {
position: absolute;
top: 0;
left: 0;
display: none;
}
.area.avoid, .area.pass {
pointer-events: none;
}
.area.avoid+.area-pieces {
display: block;
}
.area-piece {
position: absolute;
}

`).concat(up ? `:global svg *:before {
content:"";
transform-origin: inherit;
}` : "", `
`), Ox = [
  [0, 1, 2],
  [1, 0, 3],
  [2, 0, 3],
  [3, 1, 2]
], _s = 1e-4, je = 1e-7, di = 1e-9, js = Math.pow(10, 10), Nu = -js, Ax = {
  n: [0, -1],
  e: [1, 0],
  s: [0, 1],
  w: [-1, 0],
  nw: [-1, -1],
  ne: [1, -1],
  sw: [-1, 1],
  se: [1, 1]
}, kl = {
  n: [0, 1],
  e: [1, 3],
  s: [3, 2],
  w: [2, 0],
  nw: [0],
  ne: [1],
  sw: [2],
  se: [3]
}, pp = {
  n: 0,
  s: 180,
  w: 270,
  e: 90,
  nw: 315,
  ne: 45,
  sw: 225,
  se: 135
}, Lx = [
  "isMoveableElement",
  "updateRect",
  "updateTarget",
  "destroy",
  "dragStart",
  "isInside",
  "hitTest",
  "setState",
  "getRect",
  "request",
  "isDragging",
  "getManager",
  "forceUpdate",
  "waitToChangeTarget",
  "updateSelectors",
  "getTargets",
  "stopDrag",
  "getControlBoxElement",
  "getMoveables",
  "getDragElement"
];
function Pa(t, e, n, r, a, i) {
  var o, s;
  i === void 0 && (i = "draggable");
  var l = (s = (o = e.gestos[i]) === null || o === void 0 ? void 0 : o.move(n, t.inputEvent)) !== null && s !== void 0 ? s : {}, c = l.originalDatas || l.datas, u = c[i] || (c[i] = {});
  return N(N({}, l), { isPinch: !!r, parentEvent: !0, datas: u, originalDatas: t.originalDatas });
}
var Nr = /* @__PURE__ */ (function() {
  function t(e) {
    var n;
    e === void 0 && (e = "draggable"), this.ableName = e, this.prevX = 0, this.prevY = 0, this.startX = 0, this.startY = 0, this.isDrag = !1, this.isFlag = !1, this.datas = {
      draggable: {}
    }, this.datas = (n = {}, n[e] = {}, n);
  }
  return t.prototype.dragStart = function(e, n) {
    this.isDrag = !1, this.isFlag = !1;
    var r = n.originalDatas;
    return this.datas = r, r[this.ableName] || (r[this.ableName] = {}), N(N({}, this.move(e, n.inputEvent)), { type: "dragstart" });
  }, t.prototype.drag = function(e, n) {
    return this.move([
      e[0] - this.prevX,
      e[1] - this.prevY
    ], n);
  }, t.prototype.move = function(e, n) {
    var r, a, i = !1;
    if (!this.isFlag)
      this.prevX = e[0], this.prevY = e[1], this.startX = e[0], this.startY = e[1], r = e[0], a = e[1], this.isFlag = !0;
    else {
      var o = this.isDrag;
      r = this.prevX + e[0], a = this.prevY + e[1], (e[0] || e[1]) && (this.isDrag = !0), !o && this.isDrag && (i = !0);
    }
    return this.prevX = r, this.prevY = a, {
      type: "drag",
      clientX: r,
      clientY: a,
      inputEvent: n,
      isFirstDrag: i,
      isDrag: this.isDrag,
      distX: r - this.startX,
      distY: a - this.startY,
      deltaX: e[0],
      deltaY: e[1],
      datas: this.datas[this.ableName],
      originalDatas: this.datas,
      parentEvent: !0,
      parentGesto: this
    };
  }, t;
})();
function Rr(t, e, n, r) {
  var a = t.length === 16, i = a ? 4 : 3, o = gr(t, n, r, i), s = A(o, 4), l = A(s[0], 2), c = l[0], u = l[1], d = A(s[1], 2), f = d[0], h = d[1], m = A(s[2], 2), v = m[0], b = m[1], w = A(s[3], 2), S = w[0], C = w[1], k = A(te(t, e, i), 2), M = k[0], E = k[1], T = Math.min(c, f, v, S), _ = Math.min(u, h, b, C), R = Math.max(c, f, v, S), j = Math.max(u, h, b, C);
  c = c - T || 0, f = f - T || 0, v = v - T || 0, S = S - T || 0, u = u - _ || 0, h = h - _ || 0, b = b - _ || 0, C = C - _ || 0, M = M - T || 0, E = E - _ || 0;
  var y = t[0], I = t[i + 1], P = Te(y * I);
  return {
    left: T,
    top: _,
    right: R,
    bottom: j,
    origin: [M, E],
    pos1: [c, u],
    pos2: [f, h],
    pos3: [v, b],
    pos4: [S, C],
    direction: P
  };
}
function hp(t, e) {
  var n = e.clientX, r = e.clientY, a = e.datas, i = t.state, o = i.moveableClientRect, s = i.rootMatrix, l = i.is3d, c = i.pos1, u = o.left, d = o.top, f = l ? 4 : 3, h = A(bt(Lr(s, [n - u, r - d], f), c), 2), m = h[0], v = h[1], b = A(yn({ datas: a, distX: m, distY: v }), 2), w = b[0], S = b[1];
  return [w, S];
}
function hr(t, e) {
  var n = e.datas, r = t.state, a = r.allMatrix, i = r.beforeMatrix, o = r.is3d, s = r.left, l = r.top, c = r.origin, u = r.offsetMatrix, d = r.targetMatrix, f = r.transformOrigin, h = o ? 4 : 3;
  n.is3d = o, n.matrix = a, n.targetMatrix = d, n.beforeMatrix = i, n.offsetMatrix = u, n.transformOrigin = f, n.inverseMatrix = cn(a, h), n.inverseBeforeMatrix = cn(i, h), n.absoluteOrigin = ur(Gt([s, l], c), h), n.startDragBeforeDist = Me(n.inverseBeforeMatrix, n.absoluteOrigin, h), n.startDragDist = Me(n.inverseMatrix, n.absoluteOrigin, h);
}
function zx(t) {
  return Rr(t.datas.beforeTransform, [50, 50], 100, 100).direction;
}
function eo(t, e, n) {
  var r = e.datas, a = e.originalDatas.beforeRenderable, i = r.transformIndex, o = a.nextTransforms, s = o.length, l = a.nextTransformAppendedIndexes, c = -1;
  i === -1 ? (n === "translate" ? c = 0 : n === "rotate" && (c = In(o, function(h) {
    return h.match(/scale\(/g);
  })), c === -1 && (c = o.length), r.transformIndex = c) : Le(l, function(h) {
    return h.index === i && h.functionName === n;
  }) ? c = i : c = i + l.filter(function(h) {
    return h.index < i;
  }).length;
  var u = uy(o, t.state, c), d = u.targetFunction, f = n === "rotate" ? "rotateZ" : n;
  r.beforeFunctionTexts = u.beforeFunctionTexts, r.afterFunctionTexts = u.afterFunctionTexts, r.beforeTransform = u.beforeFunctionMatrix, r.beforeTransform2 = u.beforeFunctionMatrix2, r.targetTansform = u.targetFunctionMatrix, r.afterTransform = u.afterFunctionMatrix, r.afterTransform2 = u.afterFunctionMatrix2, r.targetAllTransform = u.allFunctionMatrix, d.functionName === f ? (r.afterFunctionTexts.splice(0, 1), r.isAppendTransform = !1) : s > c && (r.isAppendTransform = !0, a.nextTransformAppendedIndexes = st(st([], A(l), !1), [{
    functionName: n,
    index: c,
    isAppend: !0
  }], !1));
}
function no(t, e, n) {
  return "".concat(t.beforeFunctionTexts.join(" "), " ").concat(t.isAppendTransform ? n : e, " ").concat(t.afterFunctionTexts.join(" "));
}
function Bx(t) {
  var e = t.datas, n = t.distX, r = t.distY, a = A(vp({ datas: e, distX: n, distY: r }), 2), i = a[0], o = a[1], s = gp(e, G0([i, o], 4));
  return Me(s, ur([0, 0, 0], 4), 4);
}
function gp(t, e, n) {
  var r = t.beforeTransform, a = t.afterTransform, i = t.beforeTransform2, o = t.afterTransform2, s = t.targetAllTransform, l = n ? Xt(s, e, 4) : Xt(e, s, 4), c = Xt(cn(n ? i : r, 4), l, 4), u = Xt(c, cn(n ? o : a, 4), 4);
  return u;
}
function vp(t) {
  var e = t.datas, n = t.distX, r = t.distY, a = e.inverseBeforeMatrix, i = e.is3d, o = e.startDragBeforeDist, s = e.absoluteOrigin, l = i ? 4 : 3;
  return bt(Me(a, Gt(s, [n, r]), l), o);
}
function yn(t, e) {
  var n = t.datas, r = t.distX, a = t.distY, i = n.inverseBeforeMatrix, o = n.inverseMatrix, s = n.is3d, l = n.startDragBeforeDist, c = n.startDragDist, u = n.absoluteOrigin, d = s ? 4 : 3;
  return bt(Me(e ? i : o, Gt(u, [r, a]), d), e ? l : c);
}
function Fx(t, e) {
  var n = t.datas, r = t.distX, a = t.distY;
  n.beforeMatrix;
  var i = n.matrix, o = n.is3d;
  n.startDragBeforeDist;
  var s = n.startDragDist, l = n.absoluteOrigin, c = o ? 4 : 3;
  return bt(Me(i, Gt(s, [r, a]), c), l);
}
function Gx(t, e, n, r, a, i) {
  return r === void 0 && (r = e), a === void 0 && (a = n), i === void 0 && (i = [0, 0]), t ? t.map(function(o, s) {
    var l = cr(o), c = l.value, u = l.unit, d = s ? a : r, f = s ? n : e;
    if (o === "%" || isNaN(c)) {
      var h = d ? i[s] / d : 0;
      return f * h;
    } else if (u !== "%")
      return c;
    return f * c / 100;
  }) : i;
}
function mp(t) {
  var e = [];
  return t[1] >= 0 && (t[0] >= 0 && e.push(3), t[0] <= 0 && e.push(2)), t[1] <= 0 && (t[0] >= 0 && e.push(1), t[0] <= 0 && e.push(0)), e;
}
function $x(t, e) {
  return mp(e).map(function(n) {
    return t[n];
  });
}
function Wo(t, e) {
  var n = (e + 1) / 2;
  return [
    Li(t[0][0], t[1][0], n, 1 - n),
    Li(t[0][1], t[1][1], n, 1 - n)
  ];
}
function he(t, e) {
  var n = Wo([t[0], t[1]], e[0]), r = Wo([t[2], t[3]], e[0]);
  return Wo([n, r], e[1]);
}
function Wx(t, e, n, r, a, i) {
  var o = gr(e, n, r, a), s = he(o, i), l = t[0] - s[0], c = t[1] - s[1];
  return [l, c];
}
function Ia(t, e, n, r) {
  return Xt(t, ua(e, r, n), r);
}
function Yx(t, e, n, r) {
  var a = t.transformOrigin, i = t.offsetMatrix, o = t.is3d, s = o ? 4 : 3, l;
  if (qe(n)) {
    var c = e.beforeTransform, u = e.afterTransform;
    r ? l = un(Pr(n), 4, s) : l = un(Xt(Xt(c, Pr([n]), 4), u, 4), 4, s);
  } else
    l = n;
  return Ia(i, l, a, s);
}
function Hx(t, e) {
  var n = t.transformOrigin, r = t.offsetMatrix, a = t.is3d, i = t.targetMatrix, o = t.targetAllTransform, s = a ? 4 : 3;
  return Ia(r, Xt(o || i, ml(e, s), s), n, s);
}
function ro(t, e) {
  var n = Yr(e);
  return {
    setTransform: function(r, a) {
      a === void 0 && (a = -1), n.startTransforms = re(r) ? r : Hn(r), Rs(t, e, a);
    },
    setTransformIndex: function(r) {
      Rs(t, e, r);
    }
  };
}
function ao(t, e, n) {
  var r = Yr(e), a = r.startTransforms;
  Rs(t, e, In(a, function(i) {
    return i.indexOf("".concat(n, "(")) === 0;
  }));
}
function Rs(t, e, n) {
  var r = Yr(e), a = e.datas;
  if (a.transformIndex = n, n !== -1) {
    var i = r.startTransforms[n];
    if (i) {
      var o = t.state, s = Ir([i], {
        "x%": function(l) {
          return l / 100 * o.offsetWidth;
        },
        "y%": function(l) {
          return l / 100 * o.offsetHeight;
        }
      });
      a.startValue = s[0].functionValue;
    }
  }
}
function El(t, e) {
  var n = Yr(t);
  n.nextTransforms = Hn(e);
}
function Yr(t) {
  return t.originalDatas.beforeRenderable;
}
function $i(t) {
  var e = t.originalDatas.beforeRenderable;
  return e.nextTransforms;
}
function fi(t) {
  return ($i(t) || []).join(" ");
}
function pi(t) {
  return Yr(t).nextStyle;
}
function xp(t, e, n, r, a) {
  El(a, e);
  var i = De.drag(t, Pa(a, t.state, n, r)), o = i ? i.transform : e;
  return N(N({ transform: e, drag: i }, _e({
    transform: o
  }, a)), { afterTransform: o });
}
function Ml(t, e, n, r, a, i) {
  var o = Yx(t.state, a, e, i), s = Kx(t, n, r, o);
  return s;
}
function bp(t, e, n, r, a, i, o) {
  var s = Ml(t, e, n, a, i, o), l = t.state, c = l.left, u = l.top, d = t.props.groupable, f = d ? c : 0, h = d ? u : 0, m = bt(r, s);
  return bt(m, [f, h]);
}
function Xx(t, e, n, r, a, i, o) {
  var s = bp(t, e, n, r, a, i, o);
  return s;
}
function Vx(t, e, n) {
  return [
    e ? -1 + t[0] / (e / 2) : 0,
    n ? -1 + t[1] / (n / 2) : 0
  ];
}
function Kx(t, e, n, r) {
  r === void 0 && (r = t.state.allMatrix);
  var a = t.state, i = a.width, o = a.height, s = a.is3d, l = s ? 4 : 3, c = [
    i / 2 * (1 + e[0]) + n[0],
    o / 2 * (1 + e[1]) + n[1]
  ];
  return te(r, c, l);
}
function qx(t, e, n) {
  var r = n.fixedDirection, a = n.fixedPosition, i = n.fixedOffset;
  return bp(t, "rotate(".concat(e, "deg)"), r, a, i, n);
}
function Ux(t, e, n, r, a, i) {
  var o = t.props.groupable, s = t.state, l = s.transformOrigin, c = s.offsetMatrix, u = s.is3d, d = s.width, f = s.height, h = s.left, m = s.top, v = i.fixedDirection, b = i.nextTargetMatrix || s.targetMatrix, w = u ? 4 : 3, S = Gx(a, e, n, d, f, l), C = o ? h : 0, k = o ? m : 0, M = Ia(c, b, S, w), E = Wx(r, M, e, n, w, v);
  return bt(E, [C, k]);
}
function Zx(t, e) {
  return he(Ze(t.state), e);
}
function Jx(t, e) {
  var n = t.targetGesto, r = t.controlGesto, a;
  return n != null && n.isFlag() && (a = n.getEventData()[e]), !a && (r != null && r.isFlag()) && (a = r.getEventData()[e]), a || {};
}
function Qx(t) {
  if (t && t.getRootNode) {
    var e = t.getRootNode();
    if (e.nodeType === 11)
      return e;
  }
}
function tb(t) {
  var e = t("scale"), n = t("rotate"), r = t("translate"), a = [];
  return r && r !== "0px" && r !== "none" && a.push("translate(".concat(r.split(/\s+/).join(","), ")")), n && n !== "1" && n !== "none" && a.push("rotate(".concat(n, ")")), e && e !== "1" && e !== "none" && a.push("scale(".concat(e.split(/\s+/).join(","), ")")), a;
}
function yp(t, e, n) {
  for (var r = t, a = [], i = vl(t) || qn(t), o = !n && t === e || t === i, s = o, l = !1, c = 3, u, d, f, h = !1, m = ka(e, e, !0).offsetParent, v = 1; r && !s; ) {
    s = o;
    var b = Ie(r), w = b("position"), S = Yp(r), C = w === "fixed", k = tb(b), M = $0(Zb(S)), E = void 0, T = !1, _ = !1, R = 0, j = 0, y = 0, I = 0, P = {
      hasTransform: !1,
      fixedContainer: null
    };
    C && (h = !0, P = ny(r), m = P.fixedContainer);
    var L = M.length;
    !l && (L === 16 || k.length) && (l = !0, c = 4, Ls(a), f && (f = un(f, 3, 4))), l && L === 9 && (M = un(M, 3, 4));
    var G = ey(r, t), q = G.tagName, z = G.hasOffset, F = G.isSVG, Y = G.origin, W = G.targetOrigin, V = G.offset, J = A(V, 2), Z = J[0], rt = J[1];
    q === "svg" && !r.ownerSVGElement && f && (a.push({
      type: "target",
      target: r,
      matrix: ry(r, c)
    }), a.push({
      type: "offset",
      target: r,
      matrix: Ut(c)
    }));
    var tt = parseFloat(b("zoom")) || 1;
    if (C)
      E = P.fixedContainer, T = !0;
    else {
      var et = ka(r, e, !1, !0, b), ut = et.offsetZoom;
      if (E = et.offsetParent, T = et.isEnd, _ = et.isStatic, v *= ut, (et.isCustomElement || ut !== 1) && _)
        Z -= E.offsetLeft, rt -= E.offsetTop;
      else if (Rx || jx) {
        var pt = et.parentSlotElement;
        if (pt) {
          for (var wt = E, Ct = 0, it = 0; wt && Qx(wt); )
            Ct += wt.offsetLeft, it += wt.offsetTop, wt = wt.offsetParent;
          Z -= Ct, rt -= it;
        }
      }
    }
    if (cp && !Px && z && !F && _ && (w === "relative" || w === "static") && (Z -= E.offsetLeft, rt -= E.offsetTop, o = o || T), C)
      z && P.hasTransform && (y = E.clientLeft, I = E.clientTop);
    else if (z && m !== E && (R = E.clientLeft, j = E.clientTop), z && E === i) {
      var dt = Hp(r, !1);
      Z += dt[0], rt += dt[1];
    }
    if (a.push({
      type: "target",
      target: r,
      matrix: ua(M, c, Y)
    }), k.length && (a.push({
      type: "offset",
      target: r,
      matrix: Ut(c)
    }), a.push({
      type: "target",
      target: r,
      matrix: ua(Pr(k), c, Y)
    })), z) {
      var Ot = r === t, Q = Ot ? 0 : r.scrollLeft, ot = Ot ? 0 : r.scrollTop;
      a.push({
        type: "offset",
        target: r,
        matrix: dr([
          Z - Q + R - y,
          rt - ot + j - I
        ], c)
      });
    } else
      a.push({
        type: "offset",
        target: r,
        origin: Y
      });
    if (tt !== 1 && a.push({
      type: "zoom",
      target: r,
      matrix: ua(ml([tt, tt], c), c, [0, 0])
    }), f || (f = M), u || (u = Y), d || (d = W), s || C)
      break;
    r = E, o = T, (!n || r === i) && (s = o);
  }
  return f || (f = Ut(c)), u || (u = [0, 0]), d || (d = [0, 0]), {
    zoom: v,
    offsetContainer: m,
    matrixes: a,
    targetMatrix: f,
    transformOrigin: u,
    targetOrigin: d,
    is3d: l,
    hasFixed: h
  };
}
var tr = null, er = null, Mr = null;
function Or(t) {
  t ? (window.Map && (tr = /* @__PURE__ */ new Map(), er = /* @__PURE__ */ new Map()), Mr = []) : (tr = null, Mr = null, er = null);
}
function eb(t) {
  var e = er == null ? void 0 : er.get(t);
  if (e)
    return e;
  var n = da(t, !0);
  return er && er.set(t, n), n;
}
function nb(t, e) {
  if (Mr) {
    var n = Le(Mr, function(a) {
      return a[0][0] == t && a[0][1] == e;
    });
    if (n)
      return n[1];
  }
  var r = yp(t, e, !0);
  return Mr && Mr.push([[t, e], r]), r;
}
function Ie(t) {
  var e = tr == null ? void 0 : tr.get(t);
  if (!e) {
    var n = Ve(t).getComputedStyle(t);
    if (!tr)
      return function(i) {
        return n[i];
      };
    e = {
      style: n,
      cached: {}
    }, tr.set(t, e);
  }
  var r = e.cached, a = e.style;
  return function(i) {
    return i in r || (r[i] = a[i]), r[i];
  };
}
function ln(t, e, n) {
  var r = n.originalDatas;
  r.groupable = r.groupable || {};
  var a = r.groupable;
  a.childDatas = a.childDatas || [];
  var i = a.childDatas;
  return t.moveables.map(function(o, s) {
    return i[s] = i[s] || {}, i[s][e] = i[s][e] || {}, N(N({}, n), { isRequestChild: !0, datas: i[s][e], originalDatas: i[s] });
  });
}
function Yo(t, e, n, r, a, i, o) {
  var s = !!n.match(/Start$/g), l = !!n.match(/End$/g), c = a.isPinch, u = a.datas, d = ln(t, e.name, a), f = t.moveables, h = [], m = d.map(function(v, b) {
    var w = f[b], S = w.state, C = S.gestos, k = v;
    if (s)
      k = new Nr(o).dragStart(r, v), h.push(k);
    else {
      if (C[o] || (C[o] = u.childGestos[b]), !C[o])
        return;
      k = Pa(v, S, r, c, i, o), h.push(k);
    }
    var M = e[n](w, N(N({}, k), { parentFlag: !0 }));
    return l && (C[o] = null), M;
  });
  return s && (u.childGestos = f.map(function(v) {
    return v.state.gestos[o];
  })), {
    eventParams: m,
    childEvents: h
  };
}
function Pn(t, e, n, r, a, i) {
  a === void 0 && (a = function(u, d) {
    return d;
  });
  var o = !!n.match(/End$/g), s = ln(t, e.name, r), l = t.moveables, c = s.map(function(u, d) {
    var f = l[d], h = u;
    h = a(f, u);
    var m = e[n](f, N(N({}, h), { parentFlag: !0 }));
    return o && (f.state.gestos = {}), m;
  });
  return c;
}
function Wi(t, e, n, r) {
  var a = n.fixedDirection, i = n.fixedPosition, o = r.datas.startPositions || Ze(e.state), s = he(o, a), l = A(Me(Ta(-t.rotation / 180 * Math.PI, 3), [s[0] - i[0], s[1] - i[1], 1], 3), 2), c = l[0], u = l[1];
  return r.datas.originalX = c, r.datas.originalY = u, r;
}
function wp(t, e, n, r) {
  var a = t.getState(), i = a.renderPoses, o = a.rotation, s = a.direction, l = pr(t.props, e).zoom, c = ca(o / Math.PI * 180), u = {}, d = t.renderState;
  d.renderDirectionMap || (d.renderDirectionMap = {});
  var f = d.renderDirectionMap;
  n.forEach(function(m) {
    var v = m.dir;
    u[v] = !0;
  });
  var h = Te(s);
  return n.map(function(m) {
    var v = m.data, b = m.classNames, w = m.dir, S = kl[w];
    if (!S || !u[w])
      return null;
    f[w] = !0;
    var C = (_t(c, 15) + h * pp[w] + 720) % 180, k = {};
    return $r(v).forEach(function(M) {
      k["data-".concat(M)] = v[M];
    }), r.createElement("div", N({ className: mt.apply(void 0, st(["control", "direction", w, e], A(b), !1)), "data-rotation": C, "data-direction": w }, k, { key: "direction-".concat(w), style: Vi.apply(void 0, st([o, l], A(S.map(function(M) {
      return i[M];
    })), !1)) }));
  });
}
function Sp(t, e, n, r) {
  var a = pr(t.props, n), i = a.renderDirections, o = i === void 0 ? e : i, s = a.displayAroundControls;
  if (!o)
    return [];
  var l = o === !0 ? Sl : o;
  return st(st([], A(s ? Mp(t, r, n, l) : []), !1), A(wp(t, n, l.map(function(c) {
    return {
      data: {},
      classNames: [],
      dir: c
    };
  }), r)), !1);
}
function Ca(t, e, n, r, a, i) {
  for (var o = [], s = 6; s < arguments.length; s++)
    o[s - 6] = arguments[s];
  var l = ae(n, r), c = e ? _t(l / Math.PI * 180, 15) % 180 : -1;
  return t.createElement("div", { key: "line-".concat(i), className: mt.apply(void 0, st(["line", "direction", e ? "edge" : "", e], A(o), !1)), "data-rotation": c, "data-line-key": i, "data-direction": e, style: aa(n, r, a, l) });
}
function Cp(t, e, n, r, a) {
  var i = n === !0 ? kx : n;
  return i.map(function(o, s) {
    var l = A(kl[o], 2), c = l[0], u = l[1];
    if (u != null)
      return Ca(t, o, r[c], r[u], a, "".concat(e, "Edge").concat(s), e);
  }).filter(Boolean);
}
function kp(t) {
  return function(e, n) {
    var r = pr(e.props, t).edge;
    return r && (r === !0 || r.length) ? st(st([], A(Cp(n, t, r, e.getState().renderPoses, e.props.zoom)), !1), A(rb(e, t, n)), !1) : Ep(e, t, n);
  };
}
function Ep(t, e, n) {
  return Sp(t, Sl, e, n);
}
function rb(t, e, n) {
  return Sp(t, ["nw", "ne", "sw", "se"], e, n);
}
function Mp(t, e, n, r) {
  var a = t.renderState;
  a.renderDirectionMap || (a.renderDirectionMap = {});
  var i = t.getState(), o = i.renderPoses, s = i.rotation, l = i.direction, c = a.renderDirectionMap, u = t.props.zoom, d = Te(l), f = s / Math.PI * 180;
  return (r || $r(c)).map(function(h) {
    var m = kl[h];
    if (!m)
      return null;
    var v = (_t(f, 15) + d * pp[h] + 720) % 180, b = ["around-control"];
    return n && b.push("direction", n), e.createElement("div", { className: mt.apply(void 0, st([], A(b), !1)), "data-rotation": v, "data-direction": h, key: "direction-around-".concat(h), style: Vi.apply(void 0, st([s, u], A(m.map(function(w) {
      return o[w];
    })), !1)) });
  });
}
function Dl(t, e, n) {
  var r = t || {}, a = r.position, i = a === void 0 ? "client" : a, o = r.left, s = o === void 0 ? -1 / 0 : o, l = r.top, c = l === void 0 ? -1 / 0 : l, u = r.right, d = u === void 0 ? 1 / 0 : u, f = r.bottom, h = f === void 0 ? 1 / 0 : f, m = {
    position: i,
    left: s,
    top: c,
    right: d,
    bottom: h
  };
  return {
    vertical: Ou(m, e, !0),
    horizontal: Ou(m, n, !1)
  };
}
function io(t, e) {
  var n = t.state, r = n.containerClientRect, a = r.clientHeight, i = r.clientWidth, o = r.clientLeft, s = r.clientTop, l = n.snapOffset, c = l.left, u = l.top, d = l.right, f = l.bottom, h = e || t.props.bounds || {}, m = h.position || "client", v = m === "css", b = h.left, w = b === void 0 ? -1 / 0 : b, S = h.top, C = S === void 0 ? -1 / 0 : S, k = h.right, M = k === void 0 ? v ? -1 / 0 : 1 / 0 : k, E = h.bottom, T = E === void 0 ? v ? -1 / 0 : 1 / 0 : E;
  return v && (M = i + d - c - M, T = a + f - u - T), {
    left: w + c - o,
    right: M + c - o,
    top: C + u - s,
    bottom: T + u - s
  };
}
function ab(t, e, n) {
  var r = io(t), a = r.left, i = r.top, o = r.right, s = r.bottom, l = A(n, 2), c = l[0], u = l[1], d = A(bt(n, e), 2), f = d[0], h = d[1];
  nt(f) < je && (f = 0), nt(h) < je && (h = 0);
  var m = h > 0, v = f > 0, b = {
    isBound: !1,
    offset: 0,
    pos: 0
  }, w = {
    isBound: !1,
    offset: 0,
    pos: 0
  };
  if (f === 0 && h === 0)
    return {
      vertical: b,
      horizontal: w
    };
  if (f === 0)
    m ? s < u && (w.pos = s, w.offset = u - s) : i > u && (w.pos = i, w.offset = u - i);
  else if (h === 0)
    v ? o < c && (b.pos = o, b.offset = c - o) : a > c && (b.pos = a, b.offset = c - a);
  else {
    var S = h / f, C = n[1] - S * c, k = 0, M = 0, E = !1;
    v && o <= c ? (k = S * o + C, M = o, E = !0) : !v && c <= a && (k = S * a + C, M = a, E = !0), E && (k < i || k > s) && (E = !1), E || (m && s <= u ? (k = s, M = (k - C) / S, E = !0) : !m && u <= i && (k = i, M = (k - C) / S, E = !0)), E && (b.isBound = !0, b.pos = M, b.offset = c - M, w.isBound = !0, w.pos = k, w.offset = u - k);
  }
  return {
    vertical: b,
    horizontal: w
  };
}
function Ou(t, e, n) {
  var r = t[n ? "left" : "top"], a = t[n ? "right" : "bottom"], i = Math.min.apply(Math, st([], A(e), !1)), o = Math.max.apply(Math, st([], A(e), !1)), s = [];
  return r + 1 > i && s.push({
    direction: "start",
    isBound: !0,
    offset: i - r,
    pos: r
  }), a - 1 < o && s.push({
    direction: "end",
    isBound: !0,
    offset: o - a,
    pos: a
  }), s.length || s.push({
    isBound: !1,
    offset: 0,
    pos: 0
  }), s.sort(function(l, c) {
    return nt(c.offset) - nt(l.offset);
  });
}
function Au(t, e, n) {
  var r = n ? t.map(function(a) {
    return Da(a, n);
  }) : t;
  return r.some(function(a) {
    return a[0] < e.left && nt(a[0] - e.left) > 0.1 || a[0] > e.right && nt(a[0] - e.right) > 0.1 || a[1] < e.top && nt(a[1] - e.top) > 0.1 || a[1] > e.bottom && nt(a[1] - e.bottom) > 0.1;
  });
}
function ib(t, e, n) {
  var r = Ue(t), a = Math.sqrt(r * r - e * e) || 0;
  return [a, -a].sort(function(i, o) {
    return nt(i - t[n ? 0 : 1]) - nt(o - t[n ? 0 : 1]);
  }).map(function(i) {
    return ae([0, 0], n ? [i, e] : [e, i]);
  });
}
function ob(t, e, n, r, a) {
  if (!t.props.bounds)
    return [];
  var i = a * Math.PI / 180, o = io(t), s = o.left, l = o.top, c = o.right, u = o.bottom, d = s - r[0], f = c - r[0], h = l - r[1], m = u - r[1], v = {
    left: d,
    top: h,
    right: f,
    bottom: m
  };
  if (!Au(n, v, 0))
    return [];
  var b = [];
  return [
    [d, 0],
    [f, 0],
    [h, 1],
    [m, 1]
  ].forEach(function(w) {
    var S = A(w, 2), C = S[0], k = S[1];
    n.forEach(function(M) {
      var E = ae([0, 0], M);
      b.push.apply(b, st([], A(ib(M, C, k).map(function(T) {
        return i + T - E;
      }).filter(function(T) {
        return !Au(e, v, T);
      }).map(function(T) {
        return _t(T * 180 / Math.PI, je);
      })), !1));
    });
  }), b;
}
var sb = ["left", "right", "center"], lb = ["top", "bottom", "middle"], Lu = {
  left: "start",
  right: "end",
  center: "center",
  top: "start",
  bottom: "end",
  middle: "center"
}, Xn = {
  start: "left",
  end: "right",
  center: "center"
}, Vn = {
  start: "top",
  end: "bottom",
  center: "middle"
};
function Dr() {
  return {
    left: !1,
    top: !1,
    right: !1,
    bottom: !1
  };
}
function Hr(t, e) {
  var n = t.props, r = n.snappable, a = n.bounds, i = n.innerBounds, o = n.verticalGuidelines, s = n.horizontalGuidelines, l = n.snapGridWidth, c = n.snapGridHeight, u = t.state, d = u.guidelines, f = u.enableSnap;
  return !r || !f || e && r !== !0 && r.indexOf(e) < 0 ? !1 : !!(l || c || a || i || d && d.length || o && o.length || s && s.length);
}
function Tl(t) {
  return t === !1 ? {} : t === !0 || !t ? { left: !0, right: !0, top: !0, bottom: !0 } : t;
}
function cb(t, e) {
  var n = Tl(t), r = {};
  for (var a in n)
    a in e && n[a] && (r[a] = e[a]);
  return r;
}
function _l(t, e) {
  var n = cb(t, e), r = lb.filter(function(i) {
    return i in n;
  }), a = sb.filter(function(i) {
    return i in n;
  });
  return {
    horizontalNames: r,
    verticalNames: a,
    horizontal: r.map(function(i) {
      return n[i];
    }),
    vertical: a.map(function(i) {
      return n[i];
    })
  };
}
function ub(t, e, n) {
  var r = te(t, [e.clientLeft, e.clientTop], n);
  return [
    e.left + r[0],
    e.top + r[1]
  ];
}
function db(t) {
  var e = A(t, 2), n = e[0], r = e[1], a = r[0] - n[0], i = r[1] - n[1];
  Math.abs(a) < ue && (a = 0), Math.abs(i) < ue && (i = 0);
  var o = 0, s = 0, l = 0;
  return a ? i ? (o = -i / a, s = 1, l = o * n[0] - n[1]) : (s = 1, l = -n[1]) : (o = -1, l = n[0]), [o, s, l].map(function(c) {
    return _t(c, ue);
  });
}
var Dp = "snapRotationThreshold", Tp = "snapRotationDegrees", _p = "snapHorizontalThreshold", jp = "snapVerticalThreshold";
function oo(t, e, n, r, a, i, o) {
  var s;
  r === void 0 && (r = []), a === void 0 && (a = []);
  var l = t.props, c = ((s = t.state.snapThresholdInfo) === null || s === void 0 ? void 0 : s.multiples) || [1, 1], u = Ju(o, l[_p], 5), d = Ju(i, l[jp], 5);
  return Rp(t.state.guidelines, e, n, r, a, u, d, c);
}
function Rp(t, e, n, r, a, i, o, s) {
  return {
    vertical: Bu(t, "vertical", e, o * s[0], r),
    horizontal: Bu(t, "horizontal", n, i * s[1], a)
  };
}
function fb(t, e, n) {
  var r = A(n, 2), a = r[0], i = r[1], o = A(e, 2), s = o[0], l = o[1], c = A(bt(n, e), 2), u = c[0], d = c[1], f = d > 0, h = u > 0;
  u = Ki(u), d = Ki(d);
  var m = {
    isSnap: !1,
    offset: 0,
    pos: 0
  }, v = {
    isSnap: !1,
    offset: 0,
    pos: 0
  };
  if (u === 0 && d === 0)
    return {
      vertical: m,
      horizontal: v
    };
  var b = oo(t, u ? [a] : [], d ? [i] : [], [], [], void 0, void 0), w = b.vertical, S = b.horizontal;
  w.posInfos.filter(function(q) {
    var z = q.pos;
    return h ? z >= s : z <= s;
  }), S.posInfos.filter(function(q) {
    var z = q.pos;
    return f ? z >= l : z <= l;
  }), w.isSnap = w.posInfos.length > 0, S.isSnap = S.posInfos.length > 0;
  var C = Ps(w), k = C.isSnap, M = C.guideline, E = Ps(S), T = E.isSnap, _ = E.guideline, R = T ? _.pos[1] : 0, j = k ? M.pos[0] : 0;
  if (u === 0)
    T && (v.isSnap = !0, v.pos = _.pos[1], v.offset = i - v.pos);
  else if (d === 0)
    k && (m.isSnap = !0, m.pos = j, m.offset = a - j);
  else {
    var y = d / u, I = n[1] - y * a, P = 0, L = 0, G = !1;
    k ? (L = j, P = y * L + I, G = !0) : T && (P = R, L = (P - I) / y, G = !0), G && (m.isSnap = !0, m.pos = L, m.offset = a - L, v.isSnap = !0, v.pos = P, v.offset = i - P);
  }
  return {
    vertical: m,
    horizontal: v
  };
}
function Fn(t) {
  var e = "";
  return t === -1 || t === "top" || t === "left" ? e = "start" : t === 0 || t === "center" || t === "middle" ? e = "center" : (t === 1 || t === "right" || t === "bottom") && (e = "end"), e;
}
function zu(t, e, n, r) {
  var a = _l(t.props.snapDirections, e), i = oo(t, a.vertical, a.horizontal, a.verticalNames.map(function(l) {
    return Fn(l);
  }), a.horizontalNames.map(function(l) {
    return Fn(l);
  }), n, r), o = Fn(a.horizontalNames[i.horizontal.index]), s = Fn(a.verticalNames[i.vertical.index]);
  return {
    vertical: N(N({}, i.vertical), { direction: s }),
    horizontal: N(N({}, i.horizontal), { direction: o })
  };
}
function Ps(t) {
  var e = t.isSnap;
  if (!e)
    return {
      isSnap: !1,
      offset: 0,
      dist: -1,
      pos: 0,
      guideline: null
    };
  var n = t.posInfos[0], r = n.guidelineInfos[0], a = r.offset, i = r.dist, o = r.guideline;
  return {
    isSnap: e,
    offset: a,
    dist: i,
    pos: n.pos,
    guideline: o
  };
}
function Bu(t, e, n, r, a) {
  var i, o;
  if (a === void 0 && (a = []), !t || !t.length)
    return {
      isSnap: !1,
      index: -1,
      direction: "",
      posInfos: []
    };
  var s = e === "vertical", l = s ? 0 : 1, c = n.map(function(d, f) {
    var h = a[f] || "", m = t.map(function(v) {
      var b = v.pos, w = d - b[l];
      return {
        offset: w,
        dist: nt(w),
        guideline: v,
        direction: h
      };
    }).filter(function(v) {
      var b = v.guideline, w = v.dist, S = b.type;
      return !(S !== e || w > r);
    }).sort(function(v, b) {
      return v.dist - b.dist;
    });
    return {
      pos: d,
      index: f,
      guidelineInfos: m,
      direction: h
    };
  }).filter(function(d) {
    return d.guidelineInfos.length > 0;
  }).sort(function(d, f) {
    return d.guidelineInfos[0].dist - f.guidelineInfos[0].dist;
  }), u = c.length > 0;
  return {
    isSnap: u,
    index: u ? c[0].index : -1,
    direction: (o = (i = c[0]) === null || i === void 0 ? void 0 : i.direction) !== null && o !== void 0 ? o : "",
    posInfos: c
  };
}
function pb(t, e, n, r, a) {
  var i = [];
  n[0] && n[1] ? i = [
    n,
    [-n[0], n[1]],
    [n[0], -n[1]]
  ] : !n[0] && !n[1] ? [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1]
  ].forEach(function(f, h, m) {
    var v = m[h + 1] || m[0];
    i.push(f), i.push([
      (f[0] + v[0]) / 2,
      (f[1] + v[1]) / 2
    ]);
  }) : t.props.keepRatio ? i.push([-1, -1], [-1, 1], [1, -1], [1, 1], n) : (i.push.apply(i, st([], A($x([
    [-1, -1],
    [1, -1],
    [-1, -1],
    [1, 1]
  ], n)), !1)), i.length > 1 && i.push([
    (i[0][0] + i[1][0]) / 2,
    (i[0][1] + i[1][1]) / 2
  ]));
  var o = i.map(function(f) {
    return he(e, f);
  }), s = o.map(function(f) {
    return f[0];
  }), l = o.map(function(f) {
    return f[1];
  }), c = oo(t, s, l, i.map(function(f) {
    return Fn(f[0]);
  }), i.map(function(f) {
    return Fn(f[1]);
  }), r, a), u = Fn(i.map(function(f) {
    return f[0];
  })[c.vertical.index]), d = Fn(i.map(function(f) {
    return f[1];
  })[c.horizontal.index]);
  return {
    vertical: N(N({}, c.vertical), { direction: u }),
    horizontal: N(N({}, c.horizontal), { direction: d })
  };
}
function Pp(t, e) {
  var n = nt(t.offset), r = nt(e.offset);
  return t.isBound && e.isBound ? r - n : t.isBound ? -1 : e.isBound ? 1 : t.isSnap && e.isSnap ? r - n : t.isSnap ? -1 : e.isSnap || n < je ? 1 : r < je ? -1 : n - r;
}
function Yi(t, e) {
  return t.slice().sort(function(n, r) {
    var a = n.sign[e], i = r.sign[e], o = n.offset[e], s = r.offset[e];
    if (a) {
      if (!i)
        return -1;
    } else return 1;
    return Pp({ isBound: n.isBound, isSnap: n.isSnap, offset: o }, { isBound: r.isBound, isSnap: r.isSnap, offset: s });
  })[0];
}
function hb(t, e, n) {
  var r = [];
  if (n)
    nt(e[0]) !== 1 || nt(e[1]) !== 1 ? r.push([e, [-1, -1]], [e, [-1, 1]], [e, [1, -1]], [e, [1, 1]]) : r.push([e, [t[0], -t[1]]], [e, [-t[0], t[1]]]), r.push([e, t]);
  else if (t[0] && t[1] || !t[0] && !t[1]) {
    var a = t[0] ? t : [1, 1];
    [1, -1].forEach(function(o) {
      [1, -1].forEach(function(s) {
        var l = [o * a[0], s * a[1]];
        e[0] === l[0] && e[1] === l[1] || r.push([e, l]);
      });
    });
  } else if (t[0]) {
    var i = nt(e[0]) === 1 ? [1] : [1, -1];
    i.forEach(function(o) {
      r.push([
        [e[0], -1],
        [o * t[0], -1]
      ], [
        [e[0], 0],
        [o * t[0], 0]
      ], [
        [e[0], 1],
        [o * t[0], 1]
      ]);
    });
  } else if (t[1]) {
    var i = nt(e[1]) === 1 ? [1] : [1, -1];
    i.forEach(function(s) {
      r.push([
        [-1, e[1]],
        [-1, s * t[1]]
      ], [
        [0, e[1]],
        [0, s * t[1]]
      ], [
        [1, e[1]],
        [1, s * t[1]]
      ]);
    });
  }
  return r;
}
function Ip(t, e) {
  var n = xs([e[0][0], e[1][0]]), r = xs([e[0][1], e[1][1]]);
  return {
    vertical: n <= t[0],
    horizontal: r <= t[1]
  };
}
function jl(t, e) {
  var n = A(e, 2), r = n[0], a = n[1], i = a[0] - r[0], o = a[1] - r[1];
  nt(i) < je && (i = 0), nt(o) < je && (o = 0);
  var s, l;
  if (!i)
    s = r[0], l = t[0];
  else if (!o)
    s = r[1], l = t[1];
  else {
    var c = o / i;
    s = c * (t[0] - r[0]) + r[1], l = t[1];
  }
  return s - l;
}
function Np(t, e, n, r) {
  return r === void 0 && (r = je), t.every(function(a) {
    var i = jl(a, e), o = i <= 0;
    return o === n || nt(i) <= r;
  });
}
function Fu(t, e, n, r, a) {
  return a === void 0 && (a = 0), r && e - a <= t || !r && t <= n + a ? {
    isBound: !0,
    offset: r ? e - t : n - t
  } : {
    isBound: !1,
    offset: 0
  };
}
function gb(t, e) {
  var n = e.line, r = e.centerSign, a = e.verticalSign, i = e.horizontalSign, o = e.lineConstants, s = t.props.innerBounds;
  if (!s)
    return {
      isAllBound: !1,
      isBound: !1,
      isVerticalBound: !1,
      isHorizontalBound: !1,
      offset: [0, 0]
    };
  var l = s.left, c = s.top, u = s.width, d = s.height, f = [[l, c], [l, c + d]], h = [[l, c], [l + u, c]], m = [[l + u, c], [l + u, c + d]], v = [[l, c + d], [l + u, c + d]];
  if (Np([
    [l, c],
    [l + u, c],
    [l, c + d],
    [l + u, c + d]
  ], n, r))
    return {
      isAllBound: !1,
      isBound: !1,
      isVerticalBound: !1,
      isHorizontalBound: !1,
      offset: [0, 0]
    };
  var b = Gn(n, o, h, a), w = Gn(n, o, v, a), S = Gn(n, o, f, i), C = Gn(n, o, m, i), k = b.isBound && w.isBound, M = b.isBound || w.isBound, E = S.isBound && C.isBound, T = S.isBound || C.isBound, _ = Ar(b.offset, w.offset), R = Ar(S.offset, C.offset), j = [0, 0], y = !1, I = !1;
  return nt(R) < nt(_) ? (j = [_, 0], y = M, I = k) : (j = [0, R], y = T, I = E), {
    isAllBound: I,
    isVerticalBound: M,
    isHorizontalBound: T,
    isBound: y,
    offset: j
  };
}
function Gn(t, e, n, r, a, i) {
  var o = A(e, 2), s = o[0], l = o[1], c = t[0], u = n[0], d = n[1], f = Ki(d[1] - u[1]), h = Ki(d[0] - u[0]), m = l, v = s, b = -s / l;
  if (h) {
    if (!f) {
      if (i && !m)
        return {
          isBound: !1,
          offset: 0
        };
      if (v) {
        var k = (u[1] - c[1]) / b + c[0];
        return Fu(k, u[0], d[0], r, a);
      } else {
        var S = u[1] - c[1], C = nt(S) <= (a || 0);
        return {
          isBound: C,
          offset: C ? S : 0
        };
      }
    }
  } else {
    if (i && !v)
      return {
        isBound: !1,
        offset: 0
      };
    if (m) {
      var w = b * (u[0] - c[0]) + c[1];
      return Fu(w, u[1], d[1], r, a);
    } else {
      var S = u[0] - c[0], C = nt(S) <= (a || 0);
      return {
        isBound: C,
        offset: C ? S : 0
      };
    }
  }
  return {
    isBound: !1,
    offset: 0
  };
}
function Op(t, e, n) {
  return e.map(function(r) {
    var a = gb(t, r), i = a.isBound, o = a.offset, s = a.isVerticalBound, l = a.isHorizontalBound, c = r.multiple, u = yn({
      datas: n,
      distX: o[0],
      distY: o[1]
    }).map(function(d, f) {
      return d * (c[f] ? 2 / c[f] : 0);
    });
    return {
      sign: c,
      isBound: i,
      isVerticalBound: s,
      isHorizontalBound: l,
      isSnap: !1,
      offset: u
    };
  });
}
function vb(t, e, n) {
  var r, a = Rl(t, e, [0, 0], !1).map(function(f) {
    return N(N({}, f), { multiple: f.multiple.map(function(h) {
      return nt(h) * 2;
    }) });
  }), i = Op(t, a, n), o = Yi(i, 0), s = Yi(i, 1), l = 0, c = 0, u = o.isVerticalBound || s.isVerticalBound, d = o.isHorizontalBound || s.isHorizontalBound;
  return (u || d) && (r = A(Fx({
    datas: n,
    distX: -o.offset[0],
    distY: -s.offset[1]
  }), 2), l = r[0], c = r[1]), {
    vertical: {
      isBound: u,
      offset: l
    },
    horizontal: {
      isBound: d,
      offset: c
    }
  };
}
function mb(t, e) {
  var n = [], r = t[0], a = t[1];
  return r && a ? n.push([[0, a * 2], t, [-r, a]], [[r * 2, 0], t, [r, -a]]) : r ? (n.push([[r * 2, 0], [r, 1], [r, -1]]), e && n.push([[0, -1], [r, -1], [-r, -1]], [[0, 1], [r, 1], [-r, 1]])) : a ? (n.push([[0, a * 2], [1, a], [-1, a]]), e && n.push([[-1, 0], [-1, a], [-1, -a]], [[1, 0], [1, a], [1, -a]])) : n.push([[-1, 0], [-1, -1], [-1, 1]], [[1, 0], [1, -1], [1, 1]], [[0, -1], [-1, -1], [1, -1]], [[0, 1], [-1, 1], [1, 1]]), n;
}
function Rl(t, e, n, r) {
  var a = t.state, i = a.allMatrix, o = a.is3d, s = gr(i, 100, 100, o ? 4 : 3), l = he(s, [0, 0]);
  return mb(n, r).map(function(c) {
    var u = A(c, 3), d = u[0], f = u[1], h = u[2], m = [
      he(s, f),
      he(s, h)
    ], v = db(m), b = Ip(l, m), w = b.vertical, S = b.horizontal, C = jl(l, m) <= 0;
    return {
      multiple: d,
      centerSign: C,
      verticalSign: w,
      horizontalSign: S,
      lineConstants: v,
      line: [
        he(e, f),
        he(e, h)
      ]
    };
  });
}
function Gu(t, e, n, r) {
  var a = r ? t.map(function(i) {
    return Da(i, r);
  }) : t;
  return [
    [a[0], a[1]],
    [a[1], a[3]],
    [a[3], a[2]],
    [a[2], a[0]]
  ].some(function(i) {
    var o = jl(n, i) <= 0;
    return !Np(e, i, o);
  });
}
function xb(t) {
  var e = A(t, 2), n = e[0], r = e[1], a = r[0] - n[0], i = r[1] - n[1];
  if (!a)
    return nt(n[0]);
  if (!i)
    return nt(n[1]);
  var o = i / a;
  return nt((-o * n[0] + n[1]) / Math.sqrt(Math.pow(o, 2) + 1));
}
function bb(t) {
  var e = A(t, 2), n = e[0], r = e[1], a = r[0] - n[0], i = r[1] - n[1];
  if (!a)
    return [n[0], 0];
  if (!i)
    return [0, n[1]];
  var o = i / a, s = -o * n[0] + n[1];
  return [
    -s / (o + 1 / o),
    s / (o * o + 1)
  ];
}
function yb(t, e, n, r, a) {
  var i = t.props.innerBounds, o = a * Math.PI / 180;
  if (!i)
    return [];
  var s = i.left, l = i.top, c = i.width, u = i.height, d = s - r[0], f = s + c - r[0], h = l - r[1], m = l + u - r[1], v = [
    [d, h],
    [f, h],
    [d, m],
    [f, m]
  ], b = he(n, [0, 0]);
  if (!Gu(n, v, b, 0))
    return [];
  var w = [], S = v.map(function(C) {
    return [
      Ue(C),
      ae([0, 0], C)
    ];
  });
  return [
    [n[0], n[1]],
    [n[1], n[3]],
    [n[3], n[2]],
    [n[2], n[0]]
  ].forEach(function(C) {
    var k = ae([0, 0], bb(C)), M = xb(C);
    w.push.apply(w, st([], A(S.filter(function(E) {
      var T = A(E, 1), _ = T[0];
      return _ && M <= _;
    }).map(function(E) {
      var T = A(E, 2), _ = T[0], R = T[1], j = Math.acos(_ ? M / _ : 0), y = R + j, I = R - j;
      return [
        o + y - k,
        o + I - k
      ];
    }).reduce(function(E, T) {
      return E.push.apply(E, st([], A(T), !1)), E;
    }, []).filter(function(E) {
      return !Gu(e, v, b, E);
    }).map(function(E) {
      return _t(E * 180 / Math.PI, je);
    })), !1));
  }), w;
}
function wb(t) {
  var e = t.props.innerBounds, n = Dr();
  if (!e)
    return {
      boundMap: n,
      vertical: [],
      horizontal: []
    };
  var r = t.getRect(), a = r.pos1, i = r.pos2, o = r.pos3, s = r.pos4, l = [a, i, o, s], c = he(l, [0, 0]), u = e.left, d = e.top, f = e.width, h = e.height, m = [[u, d], [u, d + h]], v = [[u, d], [u + f, d]], b = [[u + f, d], [u + f, d + h]], w = [[u, d + h], [u + f, d + h]], S = Rl(t, l, [0, 0], !1), C = [], k = [];
  return S.forEach(function(M) {
    var E = M.line, T = M.lineConstants, _ = Ip(c, E), R = _.horizontal, j = _.vertical, y = Gn(E, T, v, j, 1, !0), I = Gn(E, T, w, j, 1, !0), P = Gn(E, T, m, R, 1, !0), L = Gn(E, T, b, R, 1, !0);
    y.isBound && !n.top && (C.push(d), n.top = !0), I.isBound && !n.bottom && (C.push(d + h), n.bottom = !0), P.isBound && !n.left && (k.push(u), n.left = !0), L.isBound && !n.right && (k.push(u + f), n.right = !0);
  }), {
    boundMap: n,
    horizontal: C,
    vertical: k
  };
}
function Sb(t, e, n, r) {
  var a = e[0] - t[0], i = e[1] - t[1];
  if (nt(a) < ue && (a = 0), nt(i) < ue && (i = 0), !a)
    return r ? [0, 0] : [0, n];
  if (!i)
    return r ? [n, 0] : [0, 0];
  var o = i / a, s = t[1] - o * t[0];
  if (r) {
    var l = o * (e[0] + n) + s;
    return [n, l - e[1]];
  } else {
    var c = (e[1] + n - s) / o;
    return [c - e[0], n];
  }
}
function Is(t, e, n, r, a) {
  var i = Sb(t, e, n, r);
  if (!i)
    return {
      isOutside: !1,
      offset: [0, 0]
    };
  var o = xn(t, e), s = xn(i, t), l = xn(i, e), c = s > o || l > o, u = A(yn({
    datas: a,
    distX: i[0],
    distY: i[1]
  }), 2), d = u[0], f = u[1];
  return {
    offset: [d, f],
    isOutside: c
  };
}
function Hi(t, e) {
  return t.isBound ? t.offset : e.isSnap ? Ps(e).offset : 0;
}
function Cb(t, e, n, r, a) {
  var i = A(e, 2), o = i[0], s = i[1], l = A(n, 2), c = l[0], u = l[1], d = A(r, 2), f = d[0], h = d[1], m = A(a, 2), v = m[0], b = m[1], w = -v, S = -b;
  if (t && o && s) {
    w = 0, S = 0;
    var C = [];
    if (c && u ? C.push([0, b], [v, 0]) : c ? C.push([v, 0]) : u ? C.push([0, b]) : f && h ? C.push([0, b], [v, 0]) : f ? C.push([v, 0]) : h && C.push([0, b]), C.length) {
      C.sort(function(T, _) {
        return Ue(bt([o, s], T)) - Ue(bt([o, s], _));
      });
      var k = C[0];
      if (k[0] && nt(o) > ue)
        w = -k[0], S = s * nt(o + w) / nt(o) - s;
      else if (k[1] && nt(s) > ue) {
        var M = s;
        S = -k[1], w = o * nt(s + S) / nt(M) - o;
      }
      if (t && u && c)
        if (nt(w) > ue && nt(w) < nt(v)) {
          var E = nt(v) / nt(w);
          w *= E, S *= E;
        } else if (nt(S) > ue && nt(S) < nt(b)) {
          var E = nt(b) / nt(S);
          w *= E, S *= E;
        } else
          w = Ar(-v, w), S = Ar(-b, S);
    }
  } else
    w = o || c ? -v : 0, S = s || u ? -b : 0;
  return [w, S];
}
function kb(t, e, n, r, a, i) {
  if (!Hr(t, "draggable"))
    return [
      {
        isSnap: !1,
        isBound: !1,
        offset: 0
      },
      {
        isSnap: !1,
        isBound: !1,
        offset: 0
      }
    ];
  var o = Nl(i.absolutePoses, [e, n]), s = Ke(o), l = s.left, c = s.right, u = s.top, d = s.bottom, f = {
    horizontal: o.map(function(L) {
      return L[1];
    }),
    vertical: o.map(function(L) {
      return L[0];
    })
  }, h = Tl(t.props.snapDirections), m = _l(h, {
    left: l,
    right: c,
    top: u,
    bottom: d,
    center: (l + c) / 2,
    middle: (u + d) / 2
  }), v = so(t, a, m, f), b = v.vertical, w = v.horizontal, S = vb(t, o, i), C = S.vertical, k = S.horizontal, M = b.isSnap, E = w.isSnap, T = b.isBound || C.isBound, _ = w.isBound || k.isBound, R = Ar(b.offset, C.offset), j = Ar(w.offset, k.offset), y = A(Cb(r, [e, n], [T, _], [M, E], [R, j]), 2), I = y[0], P = y[1];
  return [
    {
      isBound: T,
      isSnap: M,
      offset: I
    },
    {
      isBound: _,
      isSnap: E,
      offset: P
    }
  ];
}
function so(t, e, n, r) {
  r === void 0 && (r = n);
  var a = Dl(io(t), r.vertical, r.horizontal), i = a.horizontal, o = a.vertical, s = e ? {
    horizontal: { isSnap: !1, index: -1 },
    vertical: { isSnap: !1, index: -1 }
  } : oo(t, n.vertical, n.horizontal, void 0, void 0, void 0, void 0), l = s.horizontal, c = s.vertical, u = Hi(i[0], l), d = Hi(o[0], c), f = nt(u), h = nt(d);
  return {
    horizontal: {
      isBound: i[0].isBound,
      isSnap: l.isSnap,
      snapIndex: l.index,
      offset: u,
      dist: f,
      bounds: i,
      snap: l
    },
    vertical: {
      isBound: o[0].isBound,
      isSnap: c.isSnap,
      snapIndex: c.index,
      offset: d,
      dist: h,
      bounds: o,
      snap: c
    }
  };
}
function $u(t, e, n, r, a, i, o) {
  o === void 0 && (o = [1, 1]);
  var s = Dl(e, n, r), l = s.horizontal, c = s.vertical, u = Rp(t, n, r, [], [], a, i, o), d = u.horizontal, f = u.vertical, h = Hi(l[0], d), m = Hi(c[0], f), v = nt(h), b = nt(m);
  return {
    horizontal: {
      isBound: l[0].isBound,
      isSnap: d.isSnap,
      snapIndex: d.index,
      offset: h,
      dist: v,
      bounds: l,
      snap: d
    },
    vertical: {
      isBound: c[0].isBound,
      isSnap: f.isSnap,
      snapIndex: f.index,
      offset: m,
      dist: b,
      bounds: c,
      snap: f
    }
  };
}
function Eb(t, e, n, r) {
  var a = ae(t, e) / Math.PI * 180, i = n.vertical, o = i.isBound, s = i.isSnap, l = i.dist, c = n.horizontal, u = c.isBound, d = c.isSnap, f = c.dist, h = a % 180, m = h < 3 || h > 177, v = h > 87 && h < 93;
  return f < l && (o || s && !v && (!r || !m)) ? "vertical" : u || d && !m && (!r || !v) ? "horizontal" : "";
}
function Mb(t, e, n, r, a, i) {
  return n.map(function(o) {
    var s = A(o, 2), l = s[0], c = s[1], u = he(e, l), d = he(e, c), f = r ? Db(t, u, d, a) : so(t, a, {
      vertical: [d[0]],
      horizontal: [d[1]]
    }), h = f.horizontal, m = h.offset, v = h.isBound, b = h.isSnap, w = f.vertical, S = w.offset, C = w.isBound, k = w.isSnap, M = bt(c, l);
    if (!S && !m)
      return {
        isBound: C || v,
        isSnap: k || b,
        sign: M,
        offset: [0, 0]
      };
    var E = Eb(u, d, f, r);
    if (!E)
      return {
        sign: M,
        isBound: !1,
        isSnap: !1,
        offset: [0, 0]
      };
    var T = E === "vertical", _ = [0, 0];
    return !r && nt(c[0]) === 1 && nt(c[1]) === 1 && l[0] !== c[0] && l[1] !== c[1] ? _ = yn({
      datas: i,
      distX: -S,
      distY: -m
    }) : _ = Is(u, d, -(T ? S : m), T, i).offset, _ = _.map(function(R, j) {
      return R * (M[j] ? 2 / M[j] : 0);
    }), {
      sign: M,
      isBound: T ? C : v,
      isSnap: T ? k : b,
      offset: _
    };
  });
}
function Wu(t, e) {
  return t.isBound ? t.offset : e.isSnap ? e.offset : 0;
}
function Db(t, e, n, r) {
  var a = ab(t, e, n), i = a.horizontal, o = a.vertical, s = r ? {
    horizontal: { isSnap: !1 },
    vertical: { isSnap: !1 }
  } : fb(t, e, n), l = s.horizontal, c = s.vertical, u = Wu(i, l), d = Wu(o, c), f = nt(u), h = nt(d);
  return {
    horizontal: {
      isBound: i.isBound,
      isSnap: l.isSnap,
      offset: u,
      dist: f
    },
    vertical: {
      isBound: o.isBound,
      isSnap: c.isSnap,
      offset: d,
      dist: h
    }
  };
}
function Tb(t, e, n, r, a) {
  var i = [-n[0], -n[1]], o = t.state, s = o.width, l = o.height, c = t.props.bounds, u = 1 / 0, d = 1 / 0;
  if (c) {
    var f = [
      [n[0], -n[1]],
      [-n[0], n[1]]
    ], h = c.left, m = h === void 0 ? -1 / 0 : h, v = c.top, b = v === void 0 ? -1 / 0 : v, w = c.right, S = w === void 0 ? 1 / 0 : w, C = c.bottom, k = C === void 0 ? 1 / 0 : C;
    f.forEach(function(M) {
      var E = M[0] !== i[0], T = M[1] !== i[1], _ = he(e, M), R = ae(r, _) * 360 / Math.PI;
      if (T) {
        var j = _.slice();
        (nt(R - 360) < 2 || nt(R - 180) < 2) && (j[1] = r[1]);
        var y = Is(r, j, (r[1] < _[1] ? k : b) - _[1], !1, a), I = A(y.offset, 2), P = I[1], L = y.isOutside;
        isNaN(P) || (d = l + (L ? 1 : -1) * nt(P));
      }
      if (E) {
        var j = _.slice();
        (nt(R - 90) < 2 || nt(R - 270) < 2) && (j[0] = r[0]);
        var G = Is(r, j, (r[0] < _[0] ? S : m) - _[0], !0, a), q = A(G.offset, 1), z = q[0], F = G.isOutside;
        isNaN(z) || (u = s + (F ? 1 : -1) * nt(z));
      }
    });
  }
  return {
    maxWidth: u,
    maxHeight: d
  };
}
var De = {
  name: "draggable",
  props: [
    "draggable",
    "throttleDrag",
    "throttleDragRotate",
    "hideThrottleDragRotateLine",
    "startDragRotate",
    "edgeDraggable"
  ],
  events: [
    "dragStart",
    "drag",
    "dragEnd",
    "dragGroupStart",
    "dragGroup",
    "dragGroupEnd"
  ],
  requestStyle: function() {
    return ["left", "top", "right", "bottom"];
  },
  requestChildStyle: function() {
    return ["left", "top", "right", "bottom"];
  },
  render: function(t, e) {
    var n = t.props, r = n.hideThrottleDragRotateLine, a = n.throttleDragRotate, i = n.zoom, o = t.getState(), s = o.dragInfo, l = o.beforeOrigin;
    if (r || !a || !s)
      return [];
    var c = s.dist;
    if (!c[0] && !c[1])
      return [];
    var u = Ue(c), d = ae(c, [0, 0]);
    return [e.createElement("div", { className: mt("line", "horizontal", "dragline", "dashed"), key: "dragRotateGuideline", style: {
      width: "".concat(u, "px"),
      transform: "translate(".concat(l[0], "px, ").concat(l[1], "px) rotate(").concat(d, "rad) scaleY(").concat(i, ")")
    } })];
  },
  dragStart: function(t, e) {
    var n = e.datas, r = e.parentEvent, a = e.parentGesto, i = t.state, o = i.gestos, s = i.style;
    if (o.draggable)
      return !1;
    o.draggable = a || t.targetGesto, n.datas = {}, n.left = parseFloat(s.left || "") || 0, n.top = parseFloat(s.top || "") || 0, n.bottom = parseFloat(s.bottom || "") || 0, n.right = parseFloat(s.right || "") || 0, n.startValue = [0, 0], hr(t, e), ao(t, e, "translate"), Vb(t, n), n.prevDist = [0, 0], n.prevBeforeDist = [0, 0], n.isDrag = !1, n.deltaOffset = [0, 0];
    var l = Nt(t, e, N({ set: function(u) {
      n.startValue = u;
    } }, ro(t, e))), c = r || ft(t, "onDragStart", l);
    return c !== !1 ? (n.isDrag = !0, t.state.dragInfo = {
      startRect: t.getRect(),
      dist: [0, 0]
    }) : (o.draggable = null, n.isPinch = !1), n.isDrag ? l : !1;
  },
  drag: function(t, e) {
    if (e) {
      eo(t, e, "translate");
      var n = e.datas, r = e.parentEvent, a = e.parentFlag, i = e.isPinch, o = e.deltaOffset, s = e.useSnap, l = e.isRequest, c = e.isGroup, u = e.parentThrottleDrag, d = e.distX, f = e.distY, h = n.isDrag, m = n.prevDist, v = n.prevBeforeDist, b = n.startValue;
      if (h) {
        o && (d += o[0], f += o[1]);
        var w = t.props, S = w.parentMoveable, C = c ? 0 : w.throttleDrag || u || 0, k = r ? 0 : w.throttleDragRotate || 0, M = 0, E = !1, T = !1, _ = !1, R = !1;
        if (!r && k > 0 && (d || f)) {
          var j = w.startDragRotate || 0, y = _t(j + ae([0, 0], [d, f]) * 180 / Math.PI, k) - j, I = f * Math.abs(Math.cos((y - 90) / 180 * Math.PI)), P = d * Math.abs(Math.cos(y / 180 * Math.PI)), L = Ue([P, I]);
          M = y * Math.PI / 180, d = L * Math.cos(M), f = L * Math.sin(M);
        }
        if (!i && !r && !a) {
          var G = A(kb(t, d, f, k, !s && l || o, n), 2), q = G[0], z = G[1];
          E = q.isSnap, T = q.isBound, _ = z.isSnap, R = z.isBound;
          var F = q.offset, Y = z.offset;
          d += F, f += Y;
        }
        var W = Gt(vp({ datas: n, distX: d, distY: f }), b), V = Gt(Bx({ datas: n, distX: d, distY: f }), b);
        ju(V, je), ju(W, je), k || (!E && !T && (V[0] = _t(V[0], C), W[0] = _t(W[0], C)), !_ && !R && (V[1] = _t(V[1], C), W[1] = _t(W[1], C)));
        var J = bt(W, b), Z = bt(V, b), rt = bt(Z, m), tt = bt(J, v);
        n.prevDist = Z, n.prevBeforeDist = J, n.passDelta = rt, n.passDist = Z;
        var et = n.left + J[0], ut = n.top + J[1], pt = n.right - J[0], wt = n.bottom - J[1], Ct = no(n, "translate(".concat(V[0], "px, ").concat(V[1], "px)"), "translate(".concat(Z[0], "px, ").concat(Z[1], "px)"));
        if (El(e, Ct), t.state.dragInfo.dist = r ? [0, 0] : Z, !(!r && !S && rt.every(function(ot) {
          return !ot;
        }) && tt.some(function(ot) {
          return !ot;
        }))) {
          var it = t.state, dt = it.width, Ot = it.height, Q = Nt(t, e, N({ transform: Ct, dist: Z, delta: rt, translate: V, beforeDist: J, beforeDelta: tt, beforeTranslate: W, left: et, top: ut, right: pt, bottom: wt, width: dt, height: Ot, isPinch: i }, _e({
            transform: Ct
          }, e)));
          return !r && ft(t, "onDrag", Q), Q;
        }
      }
    }
  },
  dragAfter: function(t, e) {
    var n = e.datas, r = n.deltaOffset;
    return r[0] || r[1] ? (n.deltaOffset = [0, 0], this.drag(t, N(N({}, e), { deltaOffset: r }))) : !1;
  },
  dragEnd: function(t, e) {
    var n = e.parentEvent, r = e.datas;
    if (t.state.dragInfo = null, !!r.isDrag) {
      r.isDrag = !1;
      var a = ze(t, e, {});
      return !n && ft(t, "onDragEnd", a), a;
    }
  },
  dragGroupStart: function(t, e) {
    var n, r, a = e.datas, i = e.clientX, o = e.clientY, s = this.dragStart(t, e);
    if (!s)
      return !1;
    var l = Yo(t, this, "dragStart", [
      i || 0,
      o || 0
    ], e, !1, "draggable"), c = l.childEvents, u = l.eventParams, d = N(N({}, s), { targets: t.props.targets, events: u }), f = ft(t, "onDragGroupStart", d);
    a.isDrag = f !== !1;
    var h = (r = (n = c[0]) === null || n === void 0 ? void 0 : n.datas.startValue) !== null && r !== void 0 ? r : [0, 0];
    return a.throttleOffset = [h[0] % 1, h[1] % 1], a.isDrag ? s : !1;
  },
  dragGroup: function(t, e) {
    var n = e.datas;
    if (n.isDrag) {
      var r = this.drag(t, N(N({}, e), { parentThrottleDrag: t.props.throttleDrag })), a = e.datas.passDelta, i = Yo(t, this, "drag", a, e, !1, "draggable").eventParams;
      if (r) {
        var o = N({ targets: t.props.targets, events: i }, r);
        return ft(t, "onDragGroup", o), o;
      }
    }
  },
  dragGroupEnd: function(t, e) {
    var n = e.isDrag, r = e.datas;
    if (r.isDrag) {
      this.dragEnd(t, e);
      var a = Yo(t, this, "dragEnd", [0, 0], e, !1, "draggable").eventParams;
      return ft(t, "onDragGroupEnd", ze(t, e, {
        targets: t.props.targets,
        events: a
      })), n;
    }
  },
  /**
       * @method Moveable.Draggable#request
       * @param {object} [e] - the draggable's request parameter
       * @param {number} [e.x] - x position
       * @param {number} [e.y] - y position
       * @param {number} [e.deltaX] - X number to move
       * @param {number} [e.deltaY] - Y number to move
       * @return {Moveable.Requester} Moveable Requester
       * @example
  
       * // Instantly Request (requestStart - request - requestEnd)
       * // Use Relative Value
       * moveable.request("draggable", { deltaX: 10, deltaY: 10 }, true);
       * // Use Absolute Value
       * moveable.request("draggable", { x: 200, y: 100 }, true);
       *
       * // requestStart
       * const requester = moveable.request("draggable");
       *
       * // request
       * // Use Relative Value
       * requester.request({ deltaX: 10, deltaY: 10 });
       * requester.request({ deltaX: 10, deltaY: 10 });
       * requester.request({ deltaX: 10, deltaY: 10 });
       * // Use Absolute Value
       * moveable.request("draggable", { x: 200, y: 100 });
       * moveable.request("draggable", { x: 220, y: 100 });
       * moveable.request("draggable", { x: 240, y: 100 });
       *
       * // requestEnd
       * requester.requestEnd();
       */
  request: function(t) {
    var e = {}, n = t.getRect(), r = 0, a = 0, i = !1;
    return {
      isControl: !1,
      requestStart: function(o) {
        return i = o.useSnap, { datas: e, useSnap: i };
      },
      request: function(o) {
        return "x" in o ? r = o.x - n.left : "deltaX" in o && (r += o.deltaX), "y" in o ? a = o.y - n.top : "deltaY" in o && (a += o.deltaY), { datas: e, distX: r, distY: a, useSnap: i };
      },
      requestEnd: function() {
        return { datas: e, isDrag: !0, useSnap: i };
      }
    };
  },
  unset: function(t) {
    t.state.gestos.draggable = null, t.state.dragInfo = null;
  }
};
function Ap(t, e) {
  var n = he(t, e), r = [0, 0];
  return {
    fixedPosition: n,
    fixedDirection: e,
    fixedOffset: r
  };
}
function _b(t, e) {
  var n = t.allMatrix, r = t.is3d, a = t.width, i = t.height, o = r ? 4 : 3, s = [
    a / 2 * (1 + e[0]),
    i / 2 * (1 + e[1])
  ], l = te(n, s, o), c = [0, 0];
  return {
    fixedPosition: l,
    fixedDirection: e,
    fixedOffset: c
  };
}
function Lp(t, e) {
  var n = t.allMatrix, r = t.is3d, a = t.width, i = t.height, o = r ? 4 : 3, s = Vx(e, a, i), l = te(n, e, o), c = [
    a ? 0 : e[0],
    i ? 0 : e[1]
  ];
  return {
    fixedPosition: l,
    fixedDirection: s,
    fixedOffset: c
  };
}
var Yu = Ll("resizable"), Ns = {
  name: "resizable",
  ableGroup: "size",
  canPinch: !0,
  props: [
    "resizable",
    "throttleResize",
    "renderDirections",
    "displayAroundControls",
    "keepRatio",
    "resizeFormat",
    "keepRatioFinally",
    "edge",
    "checkResizableError"
  ],
  events: [
    "resizeStart",
    "beforeResize",
    "resize",
    "resizeEnd",
    "resizeGroupStart",
    "beforeResizeGroup",
    "resizeGroup",
    "resizeGroupEnd"
  ],
  render: kp("resizable"),
  dragControlCondition: Yu,
  viewClassName: Al("resizable"),
  dragControlStart: function(t, e) {
    var n, r = e.inputEvent, a = e.isPinch, i = e.isGroup, o = e.parentDirection, s = e.parentGesto, l = e.datas, c = e.parentFixedDirection, u = e.parentEvent, d = Up(o, a, r, l), f = t.state, h = f.target, m = f.width, v = f.height, b = f.gestos;
    if (!d || !h || b.resizable)
      return !1;
    b.resizable = s || t.controlGesto, !a && hr(t, e), l.datas = {}, l.direction = d, l.startOffsetWidth = m, l.startOffsetHeight = v, l.prevWidth = 0, l.prevHeight = 0, l.minSize = [0, 0], l.startWidth = f.inlineCSSWidth || f.cssWidth, l.startHeight = f.inlineCSSHeight || f.cssHeight, l.maxSize = [1 / 0, 1 / 0], i || (l.minSize = [
      f.minOffsetWidth,
      f.minOffsetHeight
    ], l.maxSize = [
      f.maxOffsetWidth,
      f.maxOffsetHeight
    ]);
    var w = t.props.transformOrigin || "% %";
    l.transformOrigin = qe(w) ? w.split(" ") : w, l.startOffsetMatrix = f.offsetMatrix, l.startTransformOrigin = f.transformOrigin, l.isWidth = (n = e == null ? void 0 : e.parentIsWidth) !== null && n !== void 0 ? n : !d[0] && !d[1] || d[0] || !d[1];
    function S(R) {
      l.ratio = R && isFinite(R) ? R : 0;
    }
    l.startPositions = Ze(t.state);
    function C(R) {
      var j = Ap(l.startPositions, R);
      l.fixedDirection = j.fixedDirection, l.fixedPosition = j.fixedPosition, l.fixedOffset = j.fixedOffset;
    }
    function k(R) {
      var j = Lp(t.state, R);
      l.fixedDirection = j.fixedDirection, l.fixedPosition = j.fixedPosition, l.fixedOffset = j.fixedOffset;
    }
    function M(R) {
      l.minSize = [
        Ht("".concat(R[0]), 0) || 0,
        Ht("".concat(R[1]), 0) || 0
      ];
    }
    function E(R) {
      var j = [
        R[0] || 1 / 0,
        R[1] || 1 / 0
      ];
      (!ya(j[0]) || isFinite(j[0])) && (j[0] = Ht("".concat(j[0]), 0) || 1 / 0), (!ya(j[1]) || isFinite(j[1])) && (j[1] = Ht("".concat(j[1]), 0) || 1 / 0), l.maxSize = j;
    }
    S(m / v), C(c || [-d[0], -d[1]]), l.setFixedDirection = C, l.setFixedPosition = k, l.setMin = M, l.setMax = E;
    var T = Nt(t, e, {
      direction: d,
      startRatio: l.ratio,
      set: function(R) {
        var j = A(R, 2), y = j[0], I = j[1];
        l.startWidth = y, l.startHeight = I;
      },
      setMin: M,
      setMax: E,
      setRatio: S,
      setFixedDirection: C,
      setFixedPosition: k,
      setOrigin: function(R) {
        l.transformOrigin = R;
      },
      dragStart: De.dragStart(t, new Nr().dragStart([0, 0], e))
    }), _ = u || ft(t, "onResizeStart", T);
    return l.startFixedDirection = l.fixedDirection, l.startFixedPosition = l.fixedPosition, _ !== !1 && (l.isResize = !0, t.state.snapRenderInfo = {
      request: e.isRequest,
      direction: d
    }), l.isResize ? T : !1;
  },
  dragControl: function(t, e) {
    var n, r = e.datas, a = e.parentFlag, i = e.isPinch, o = e.parentKeepRatio, s = e.dragClient, l = e.parentDist, c = e.useSnap, u = e.isRequest, d = e.isGroup, f = e.parentEvent, h = e.resolveMatrix, m = r.isResize, v = r.transformOrigin, b = r.startWidth, w = r.startHeight, S = r.prevWidth, C = r.prevHeight, k = r.minSize, M = r.maxSize, E = r.ratio, T = r.startOffsetWidth, _ = r.startOffsetHeight, R = r.isWidth;
    if (!m)
      return;
    if (h) {
      var j = t.state.is3d, y = r.startOffsetMatrix, I = r.startTransformOrigin, P = j ? 4 : 3, L = Pr($i(e)), G = Math.sqrt(L.length);
      P !== G && (L = un(L, G, P));
      var q = Ia(y, L, I, P), z = gr(q, T, _, P);
      r.startPositions = z, r.nextTargetMatrix = L, r.nextAllMatrix = q;
    }
    var F = pr(t.props, "resizable"), Y = F.resizeFormat, W = F.throttleResize, V = W === void 0 ? a ? 0 : 1 : W, J = F.parentMoveable, Z = F.keepRatioFinally, rt = r.direction, tt = rt, et = 0, ut = 0;
    !rt[0] && !rt[1] && (tt = [1, 1]);
    var pt = E && (o ?? F.keepRatio) || !1;
    function wt() {
      var It = r.fixedDirection, Et = nh(tt, pt, r, e);
      et = Et.distWidth, ut = Et.distHeight;
      var vt = tt[0] - It[0] || pt ? Math.max(T + et, je) : T, Vt = tt[1] - It[1] || pt ? Math.max(_ + ut, je) : _;
      return pt && T && _ && (R ? Vt = vt / E : vt = Vt * E), [vt, Vt];
    }
    var Ct = A(wt(), 2), it = Ct[0], dt = Ct[1];
    f || (r.setFixedDirection(r.fixedDirection), ft(t, "onBeforeResize", Nt(t, e, {
      startFixedDirection: r.startFixedDirection,
      startFixedPosition: r.startFixedPosition,
      setFixedDirection: function(It) {
        var Et;
        return r.setFixedDirection(It), Et = A(wt(), 2), it = Et[0], dt = Et[1], [it, dt];
      },
      setFixedPosition: function(It) {
        var Et;
        return r.setFixedPosition(It), Et = A(wt(), 2), it = Et[0], dt = Et[1], [it, dt];
      },
      boundingWidth: it,
      boundingHeight: dt,
      setSize: function(It) {
        var Et;
        Et = A(It, 2), it = Et[0], dt = Et[1];
      }
    }, !0)));
    var Ot = s;
    s || (!a && i ? Ot = Zx(t, [0, 0]) : Ot = r.fixedPosition);
    var Q = [0, 0];
    i || (Q = Hb(t, it, dt, rt, Ot, !c && u, r)), l && (!l[0] && (Q[0] = 0), !l[1] && (Q[1] = 0));
    function ot() {
      var It;
      Y && (It = A(Y([it, dt]), 2), it = It[0], dt = It[1]), it = _t(it, V), dt = _t(dt, V);
    }
    if (pt) {
      tt[0] && tt[1] && Q[0] && Q[1] && (nt(Q[0]) > nt(Q[1]) ? Q[1] = 0 : Q[0] = 0);
      var gt = !Q[0] && !Q[1];
      gt && ot(), tt[0] && !tt[1] || Q[0] && !Q[1] || gt && R ? (it += Q[0], dt = it / E) : (!tt[0] && tt[1] || !Q[0] && Q[1] || gt && !R) && (dt += Q[1], it = dt * E);
    } else
      it += Q[0], dt += Q[1], it = Math.max(0, it), dt = Math.max(0, dt);
    n = A(hl([it, dt], k, M, pt ? E : !1), 2), it = n[0], dt = n[1], ot(), pt && (d || Z) && (R ? dt = it / E : it = dt * E), et = it - T, ut = dt - _;
    var Dt = [et - S, ut - C];
    r.prevWidth = et, r.prevHeight = ut;
    var Tt = Ux(t, it, dt, Ot, v, r);
    if (!(!J && Dt.every(function(It) {
      return !It;
    }) && Tt.every(function(It) {
      return !It;
    }))) {
      var kt = De.drag(t, Pa(e, t.state, Tt, !!i, !1, "draggable")), At = kt.transform, Pt = b + et, ht = w + ut, Lt = Nt(t, e, N({ width: Pt, height: ht, offsetWidth: Math.round(it), offsetHeight: Math.round(dt), startRatio: E, boundingWidth: it, boundingHeight: dt, direction: rt, dist: [et, ut], delta: Dt, isPinch: !!i, drag: kt }, Jp({
        style: {
          width: "".concat(Pt, "px"),
          height: "".concat(ht, "px")
        },
        transform: At
      }, kt, e)));
      return !f && ft(t, "onResize", Lt), Lt;
    }
  },
  dragControlAfter: function(t, e) {
    var n = e.datas, r = n.isResize, a = n.startOffsetWidth, i = n.startOffsetHeight, o = n.prevWidth, s = n.prevHeight;
    if (!(!r || t.props.checkResizableError === !1)) {
      var l = t.state, c = l.width, u = l.height, d = c - (a + o), f = u - (i + s), h = nt(d) > 3, m = nt(f) > 3;
      if (h && (n.startWidth += d, n.startOffsetWidth += d, n.prevWidth += d), m && (n.startHeight += f, n.startOffsetHeight += f, n.prevHeight += f), h || m)
        return this.dragControl(t, e);
    }
  },
  dragControlEnd: function(t, e) {
    var n = e.datas, r = e.parentEvent;
    if (n.isResize) {
      n.isResize = !1;
      var a = ze(t, e, {});
      return !r && ft(t, "onResizeEnd", a), a;
    }
  },
  dragGroupControlCondition: Yu,
  dragGroupControlStart: function(t, e) {
    var n = e.datas, r = this.dragControlStart(t, N(N({}, e), { isGroup: !0 }));
    if (!r)
      return !1;
    var a = ln(t, "resizable", e), i = n.startOffsetWidth, o = n.startOffsetHeight;
    function s() {
      var h = n.minSize;
      a.forEach(function(m) {
        var v = m.datas, b = v.minSize, w = v.startOffsetWidth, S = v.startOffsetHeight, C = i * (w ? b[0] / w : 0), k = o * (S ? b[1] / S : 0);
        h[0] = Math.max(h[0], C), h[1] = Math.max(h[1], k);
      });
    }
    function l() {
      var h = n.maxSize;
      a.forEach(function(m) {
        var v = m.datas, b = v.maxSize, w = v.startOffsetWidth, S = v.startOffsetHeight, C = i * (w ? b[0] / w : 0), k = o * (S ? b[1] / S : 0);
        h[0] = Math.min(h[0], C), h[1] = Math.min(h[1], k);
      });
    }
    var c = Pn(t, this, "dragControlStart", e, function(h, m) {
      return Wi(t, h, n, m);
    });
    s(), l();
    var u = function(h) {
      r.setFixedDirection(h), c.forEach(function(m, v) {
        m.setFixedDirection(h), Wi(t, m.moveable, n, a[v]);
      });
    };
    n.setFixedDirection = u;
    var d = N(N({}, r), { targets: t.props.targets, events: c.map(function(h) {
      return N(N({}, h), { setMin: function(m) {
        h.setMin(m), s();
      }, setMax: function(m) {
        h.setMax(m), l();
      } });
    }), setFixedDirection: u, setMin: function(h) {
      r.setMin(h), s();
    }, setMax: function(h) {
      r.setMax(h), l();
    } }), f = ft(t, "onResizeGroupStart", d);
    return n.isResize = f !== !1, n.isResize ? r : !1;
  },
  dragGroupControl: function(t, e) {
    var n = e.datas;
    if (n.isResize) {
      var r = pr(t.props, "resizable");
      co(t, "onBeforeResize", function(h) {
        ft(t, "onBeforeResizeGroup", Nt(t, e, N(N({}, h), { targets: r.targets }), !0));
      });
      var a = this.dragControl(t, N(N({}, e), { isGroup: !0 }));
      if (a) {
        var i = a.boundingWidth, o = a.boundingHeight, s = a.dist, l = r.keepRatio, c = [
          i / (i - s[0]),
          o / (o - s[1])
        ], u = n.fixedPosition, d = Pn(t, this, "dragControl", e, function(h, m) {
          var v = A(Me(Ta(t.rotation / 180 * Math.PI, 3), [
            m.datas.originalX * c[0],
            m.datas.originalY * c[1],
            1
          ], 3), 2), b = v[0], w = v[1];
          return N(N({}, m), { parentDist: null, parentScale: c, dragClient: Gt(u, [b, w]), parentKeepRatio: l });
        }), f = N({ targets: r.targets, events: d }, a);
        return ft(t, "onResizeGroup", f), f;
      }
    }
  },
  dragGroupControlEnd: function(t, e) {
    var n = e.isDrag, r = e.datas;
    if (r.isResize) {
      this.dragControlEnd(t, e);
      var a = Pn(t, this, "dragControlEnd", e), i = ze(t, e, {
        targets: t.props.targets,
        events: a
      });
      return ft(t, "onResizeGroupEnd", i), n;
    }
  },
  /**
       * @method Moveable.Resizable#request
       * @param {Moveable.Resizable.ResizableRequestParam} e - the Resizable's request parameter
       * @return {Moveable.Requester} Moveable Requester
       * @example
  
       * // Instantly Request (requestStart - request - requestEnd)
       * // Use Relative Value
       * moveable.request("resizable", { deltaWidth: 10, deltaHeight: 10 }, true);
       *
       * // Use Absolute Value
       * moveable.request("resizable", { offsetWidth: 100, offsetHeight: 100 }, true);
       *
       * // requestStart
       * const requester = moveable.request("resizable");
       *
       * // request
       * // Use Relative Value
       * requester.request({ deltaWidth: 10, deltaHeight: 10 });
       * requester.request({ deltaWidth: 10, deltaHeight: 10 });
       * requester.request({ deltaWidth: 10, deltaHeight: 10 });
       *
       * // Use Absolute Value
       * moveable.request("resizable", { offsetWidth: 100, offsetHeight: 100 });
       * moveable.request("resizable", { offsetWidth: 110, offsetHeight: 100 });
       * moveable.request("resizable", { offsetWidth: 120, offsetHeight: 100 });
       *
       * // requestEnd
       * requester.requestEnd();
       */
  request: function(t) {
    var e = {}, n = 0, r = 0, a = !1, i = t.getRect();
    return {
      isControl: !0,
      requestStart: function(o) {
        var s;
        return a = o.useSnap, {
          datas: e,
          parentDirection: o.direction || [1, 1],
          parentIsWidth: (s = o == null ? void 0 : o.horizontal) !== null && s !== void 0 ? s : !0,
          useSnap: a
        };
      },
      request: function(o) {
        return "offsetWidth" in o ? n = o.offsetWidth - i.offsetWidth : "deltaWidth" in o && (n += o.deltaWidth), "offsetHeight" in o ? r = o.offsetHeight - i.offsetHeight : "deltaHeight" in o && (r += o.deltaHeight), {
          datas: e,
          parentDist: [n, r],
          parentKeepRatio: o.keepRatio,
          useSnap: a
        };
      },
      requestEnd: function() {
        return { datas: e, isDrag: !0, useSnap: a };
      }
    };
  },
  unset: function(t) {
    t.state.gestos.resizable = null;
  }
};
function Ho(t, e, n, r, a) {
  var i = t.props.groupable, o = t.state, s = o.is3d ? 4 : 3, l = e.origin, c = te(
    t.state.rootMatrix,
    // TO-DO #710
    bt([l[0], l[1]], i ? [0, 0] : [o.left, o.top]),
    s
  ), u = Gt([a.left, a.top], c);
  e.startAbsoluteOrigin = u, e.prevDeg = ae(u, [n, r]) / Math.PI * 180, e.defaultDeg = e.prevDeg, e.prevSnapDeg = 0, e.loop = 0, e.startDist = xn(u, [n, r]);
}
function Ti(t, e, n) {
  var r = n.defaultDeg, a = n.prevDeg, i = a % 360, o = Math.floor(a / 360);
  i < 0 && (i += 360), i > t && i > 270 && t < 90 ? ++o : i < t && i < 90 && t > 270 && --o;
  var s = e * (o * 360 + t - r);
  return n.prevDeg = r + s, s;
}
function Xo(t, e, n, r) {
  return Ti(ae(r.startAbsoluteOrigin, [t, e]) / Math.PI * 180, n, r);
}
function Vo(t, e, n, r, a, i) {
  var o = t.props.throttleRotate, s = o === void 0 ? 0 : o, l = n.prevSnapDeg, c = 0, u = !1;
  if (i) {
    var d = Yb(t, e, r, a + r);
    u = d.isSnap, c = a + d.dist;
  }
  u || (c = _t(a + r, s));
  var f = c - a;
  return n.prevSnapDeg = f, [f - l, f, c];
}
function zp(t, e, n) {
  var r = A(e, 4), a = r[0], i = r[1], o = r[2], s = r[3];
  if (t === "none")
    return [];
  if (re(t))
    return t.map(function(b) {
      return zp(b, [a, i, o, s], n)[0];
    });
  var l = A((t || "top").split("-"), 2), c = l[0], u = l[1], d = [a, i];
  c === "left" ? d = [o, a] : c === "right" ? d = [i, s] : c === "bottom" && (d = [s, o]);
  var f = [
    (d[0][0] + d[1][0]) / 2,
    (d[0][1] + d[1][1]) / 2
  ], h = Kp(d, n);
  if (u) {
    var m = u === "top" || u === "left", v = c === "bottom" || c === "left";
    f = d[m && !v || !m && v ? 0 : 1];
  }
  return [[f, h]];
}
function Os(t, e) {
  if (e.isRequest)
    return e.requestAble === "rotatable";
  var n = e.inputEvent.target;
  if (de(n, mt("rotation-control")) || t.props.rotateAroundControls && de(n, mt("around-control")) || de(n, mt("control")) && de(n, mt("rotatable")))
    return !0;
  var r = t.props.rotationTarget;
  return r ? zl(r, !0).some(function(a) {
    return a ? n === a || n.contains(a) : !1;
  }) : !1;
}
var jb = `.rotation {
position: absolute;
height: 40px;
width: 1px;
transform-origin: 50% 100%;
height: calc(40px * var(--zoom));
top: auto;
left: 0;
bottom: 100%;
will-change: transform;
}
.rotation .rotation-line {
display: block;
width: 100%;
height: 100%;
transform-origin: 50% 50%;
}
.rotation .rotation-control {
border-color: #4af;
border-color: var(--moveable-color);
background:#fff;
cursor: alias;
}
:global .view-rotation-dragging, .rotatable.direction.control {
cursor: alias;
}
.rotatable.direction.control.move {
cursor: move;
}
`, Rb = {
  name: "rotatable",
  canPinch: !0,
  props: [
    "rotatable",
    "rotationPosition",
    "throttleRotate",
    "renderDirections",
    "rotationTarget",
    "rotateAroundControls",
    "edge",
    "resolveAblesWithRotatable",
    "displayAroundControls"
  ],
  events: [
    "rotateStart",
    "beforeRotate",
    "rotate",
    "rotateEnd",
    "rotateGroupStart",
    "beforeRotateGroup",
    "rotateGroup",
    "rotateGroupEnd"
  ],
  css: [jb],
  viewClassName: function(t) {
    return t.isDragging("rotatable") ? mt("view-rotation-dragging") : "";
  },
  render: function(t, e) {
    var n = pr(t.props, "rotatable"), r = n.rotatable, a = n.rotationPosition, i = n.zoom, o = n.renderDirections, s = n.rotateAroundControls, l = n.resolveAblesWithRotatable, c = t.getState(), u = c.renderPoses, d = c.direction;
    if (!r)
      return null;
    var f = zp(a, u, d), h = [];
    if (f.forEach(function(w, S) {
      var C = A(w, 2), k = C[0], M = C[1];
      h.push(e.createElement(
        "div",
        { key: "rotation".concat(S), className: mt("rotation"), style: {
          // tslint:disable-next-line: max-line-length
          transform: "translate(-50%) translate(".concat(k[0], "px, ").concat(k[1], "px) rotate(").concat(M, "rad)")
        } },
        e.createElement("div", { className: mt("line rotation-line"), style: {
          transform: "scaleX(".concat(i, ")")
        } }),
        e.createElement("div", { className: mt("control rotation-control"), style: {
          transform: "translate(0.5px) scale(".concat(i, ")")
        } })
      ));
    }), o) {
      var m = $r(l || {}), v = {};
      m.forEach(function(w) {
        l[w].forEach(function(S) {
          v[S] = w;
        });
      });
      var b = [];
      re(o) && (b = o.map(function(w) {
        var S = v[w];
        return {
          data: S ? { resolve: S } : {},
          classNames: S ? ["move"] : [],
          dir: w
        };
      })), h.push.apply(h, st([], A(wp(t, "rotatable", b, e)), !1));
    }
    return s && h.push.apply(h, st([], A(Mp(t, e)), !1)), h;
  },
  dragControlCondition: Os,
  dragControlStart: function(t, e) {
    var n, r, a = e.datas, i = e.clientX, o = e.clientY, s = e.parentRotate, l = e.parentFlag, c = e.isPinch, u = e.isRequest, d = t.state, f = d.target, h = d.left, m = d.top, v = d.direction, b = d.beforeDirection, w = d.targetTransform, S = d.moveableClientRect, C = d.offsetMatrix, k = d.targetMatrix, M = d.allMatrix, E = d.width, T = d.height;
    if (!u && !f)
      return !1;
    var _ = t.getRect();
    a.rect = _, a.transform = w, a.left = h, a.top = m;
    var R = function(tt) {
      var et = Lp(t.state, tt);
      a.fixedDirection = et.fixedDirection, a.fixedOffset = et.fixedOffset, a.fixedPosition = et.fixedPosition, V && V.setFixedPosition(tt);
    }, j = function(tt) {
      var et = _b(t.state, tt);
      a.fixedDirection = et.fixedDirection, a.fixedOffset = et.fixedOffset, a.fixedPosition = et.fixedPosition, V && V.setFixedDirection(tt);
    }, y = i, I = o;
    if (u || c || l) {
      var P = s || 0;
      a.beforeInfo = {
        origin: _.beforeOrigin,
        prevDeg: P,
        defaultDeg: P,
        prevSnapDeg: 0,
        startDist: 0
      }, a.afterInfo = N(N({}, a.beforeInfo), { origin: _.origin }), a.absoluteInfo = N(N({}, a.beforeInfo), { origin: _.origin, startValue: P });
    } else {
      var L = (r = e.inputEvent) === null || r === void 0 ? void 0 : r.target;
      if (L) {
        var G = L.getAttribute("data-direction") || "", q = Ax[G];
        if (q) {
          a.isControl = !0, a.isAroundControl = de(L, mt("around-control")), a.controlDirection = q;
          var z = L.getAttribute("data-resolve");
          z && (a.resolveAble = z);
          var F = oy(d.rootMatrix, d.renderPoses, S);
          n = A(he(F, q), 2), y = n[0], I = n[1];
        }
      }
      a.beforeInfo = { origin: _.beforeOrigin }, a.afterInfo = { origin: _.origin }, a.absoluteInfo = {
        origin: _.origin,
        startValue: _.rotation
      };
      var Y = R;
      R = function(tt) {
        var et = d.is3d ? 4 : 3, ut = A(Gt(Qf(k, et), tt), 2), pt = ut[0], wt = ut[1], Ct = Me(C, ur([pt, wt], et)), it = Me(M, ur([tt[0], tt[1]], et));
        Y(tt);
        var dt = d.posDelta;
        a.beforeInfo.origin = bt(Ct, dt), a.afterInfo.origin = bt(it, dt), a.absoluteInfo.origin = bt(it, dt), Ho(t, a.beforeInfo, y, I, S), Ho(t, a.afterInfo, y, I, S), Ho(t, a.absoluteInfo, y, I, S);
      }, j = function(tt) {
        var et = he([
          [0, 0],
          [E, 0],
          [0, T],
          [E, T]
        ], tt);
        R(et);
      };
    }
    a.startClientX = y, a.startClientY = I, a.direction = v, a.beforeDirection = b, a.startValue = 0, a.datas = {}, ao(t, e, "rotate");
    var W = !1, V = !1;
    if (a.isControl && a.resolveAble) {
      var J = a.resolveAble;
      J === "resizable" && (V = Ns.dragControlStart(t, N(N({}, new Nr("resizable").dragStart([0, 0], e)), { parentPosition: a.controlPosition, parentFixedPosition: a.fixedPosition })));
    }
    V || (W = De.dragStart(t, new Nr().dragStart([0, 0], e))), R(sy(t));
    var Z = Nt(t, e, N(N({ set: function(tt) {
      a.startValue = tt * Math.PI / 180;
    }, setFixedDirection: j, setFixedPosition: R }, ro(t, e)), { dragStart: W, resizeStart: V })), rt = ft(t, "onRotateStart", Z);
    return a.isRotate = rt !== !1, d.snapRenderInfo = {
      request: e.isRequest
    }, a.isRotate ? Z : !1;
  },
  dragControl: function(t, e) {
    var n, r, a, i = e.datas, o = e.clientDistX, s = e.clientDistY, l = e.parentRotate, c = e.parentFlag, u = e.isPinch, d = e.groupDelta, f = e.resolveMatrix, h = i.beforeDirection, m = i.beforeInfo, v = i.afterInfo, b = i.absoluteInfo, w = i.isRotate, S = i.startValue, C = i.rect, k = i.startClientX, M = i.startClientY;
    if (w) {
      eo(t, e, "rotate");
      var E = zx(e), T = h * E, _ = t.props.parentMoveable, R = 0, j, y, I = 0, P, L, G = 0, q, z, F = 180 / Math.PI * S, Y = b.startValue, W = !1, V = k + o, J = M + s;
      if (!c && "parentDist" in e) {
        var Z = e.parentDist;
        j = Z, P = Z, q = Z;
      } else u || c ? (j = Ti(l, h, m), P = Ti(l, T, v), q = Ti(l, T, b)) : (j = Xo(V, J, h, m), P = Xo(V, J, T, v), q = Xo(V, J, T, b), W = !0);
      if (y = F + j, L = F + P, z = Y + q, ft(t, "onBeforeRotate", Nt(t, e, {
        beforeRotation: y,
        rotation: L,
        absoluteRotation: z,
        setRotation: function(Ot) {
          P = Ot - F, j = P, q = P;
        }
      }, !0)), n = A(Vo(t, C, m, j, F, W), 3), R = n[0], j = n[1], y = n[2], r = A(Vo(t, C, v, P, F, W), 3), I = r[0], P = r[1], L = r[2], a = A(Vo(t, C, b, q, Y, W), 3), G = a[0], q = a[1], z = a[2], !(!G && !I && !R && !_ && !f)) {
        var rt = no(i, "rotate(".concat(L, "deg)"), "rotate(".concat(P, "deg)"));
        f && (i.fixedPosition = Ml(t, i.targetAllTransform, i.fixedDirection, i.fixedOffset, i));
        var tt = qx(t, P, i), et = bt(Gt(d || [0, 0], tt), i.prevInverseDist || [0, 0]);
        i.prevInverseDist = tt, i.requestValue = null;
        var ut = xp(t, rt, et, u, e), pt = ut, wt = xn([V, J], b.startAbsoluteOrigin) - b.startDist, Ct = void 0;
        if (i.resolveAble === "resizable") {
          var it = Ns.dragControl(t, N(N({}, Pa(e, t.state, [e.deltaX, e.deltaY], !!u, !1, "resizable")), { resolveMatrix: !0, parentDistance: wt }));
          it && (Ct = it, pt = Jp(pt, it, e));
        }
        var dt = Nt(t, e, N(N({ delta: I, dist: P, rotate: L, rotation: L, beforeDist: j, beforeDelta: R, beforeRotate: y, beforeRotation: y, absoluteDist: q, absoluteDelta: G, absoluteRotate: z, absoluteRotation: z, isPinch: !!u, resize: Ct }, ut), pt));
        return ft(t, "onRotate", dt), dt;
      }
    }
  },
  dragControlEnd: function(t, e) {
    var n = e.datas;
    if (n.isRotate) {
      n.isRotate = !1;
      var r = ze(t, e, {});
      return ft(t, "onRotateEnd", r), r;
    }
  },
  dragGroupControlCondition: Os,
  dragGroupControlStart: function(t, e) {
    var n = e.datas, r = t.state, a = r.left, i = r.top, o = r.beforeOrigin, s = this.dragControlStart(t, e);
    if (!s)
      return !1;
    s.set(n.beforeDirection * t.rotation);
    var l = Pn(t, this, "dragControlStart", e, function(d, f) {
      var h = d.state, m = h.left, v = h.top, b = h.beforeOrigin, w = Gt(bt([m, v], [a, i]), bt(b, o));
      return f.datas.startGroupClient = w, f.datas.groupClient = w, N(N({}, f), { parentRotate: 0 });
    }), c = N(N({}, s), { targets: t.props.targets, events: l }), u = ft(t, "onRotateGroupStart", c);
    return n.isRotate = u !== !1, n.isRotate ? s : !1;
  },
  dragGroupControl: function(t, e) {
    var n = e.datas;
    if (n.isRotate) {
      co(t, "onBeforeRotate", function(c) {
        ft(t, "onBeforeRotateGroup", Nt(t, e, N(N({}, c), { targets: t.props.targets }), !0));
      });
      var r = this.dragControl(t, e);
      if (r) {
        var a = n.beforeDirection, i = r.beforeDist, o = i / 180 * Math.PI, s = Pn(t, this, "dragControl", e, function(c, u) {
          var d = u.datas.startGroupClient, f = A(u.datas.groupClient, 2), h = f[0], m = f[1], v = A(Da(d, o * a), 2), b = v[0], w = v[1], S = [b - h, w - m];
          return u.datas.groupClient = [b, w], N(N({}, u), { parentRotate: i, groupDelta: S });
        });
        t.rotation = a * r.beforeRotation;
        var l = N({ targets: t.props.targets, events: s, set: function(c) {
          t.rotation = c;
        }, setGroupRotation: function(c) {
          t.rotation = c;
        } }, r);
        return ft(t, "onRotateGroup", l), l;
      }
    }
  },
  dragGroupControlEnd: function(t, e) {
    var n = e.isDrag, r = e.datas;
    if (r.isRotate) {
      this.dragControlEnd(t, e);
      var a = Pn(t, this, "dragControlEnd", e), i = ze(t, e, {
        targets: t.props.targets,
        events: a
      });
      return ft(t, "onRotateGroupEnd", i), n;
    }
  },
  /**
       * @method Moveable.Rotatable#request
       * @param {object} [e] - the Resizable's request parameter
       * @param {number} [e.deltaRotate=0] -  delta number of rotation
       * @param {number} [e.rotate=0] - absolute number of moveable's rotation
       * @return {Moveable.Requester} Moveable Requester
       * @example
  
       * // Instantly Request (requestStart - request - requestEnd)
       * moveable.request("rotatable", { deltaRotate: 10 }, true);
       *
       * * moveable.request("rotatable", { rotate: 10 }, true);
       *
       * // requestStart
       * const requester = moveable.request("rotatable");
       *
       * // request
       * requester.request({ deltaRotate: 10 });
       * requester.request({ deltaRotate: 10 });
       * requester.request({ deltaRotate: 10 });
       *
       * requester.request({ rotate: 10 });
       * requester.request({ rotate: 20 });
       * requester.request({ rotate: 30 });
       *
       * // requestEnd
       * requester.requestEnd();
       */
  request: function(t) {
    var e = {}, n = 0, r = t.getRotation();
    return {
      isControl: !0,
      requestStart: function() {
        return { datas: e };
      },
      request: function(a) {
        return "deltaRotate" in a ? n += a.deltaRotate : "rotate" in a && (n = a.rotate - r), { datas: e, parentDist: n };
      },
      requestEnd: function() {
        return { datas: e, isDrag: !0 };
      }
    };
  }
};
function Pb(t, e) {
  var n, r = t.direction, a = t.classNames, i = t.size, o = t.pos, s = t.zoom, l = t.key, c = r === "horizontal", u = c ? "Y" : "X";
  return e.createElement("div", {
    key: l,
    className: a.join(" "),
    style: (n = {}, n[c ? "width" : "height"] = "".concat(i), n.transform = "translate(".concat(o[0], ", ").concat(o[1], ") translate").concat(u, "(-50%) scale").concat(u, "(").concat(s, ")"), n)
  });
}
function Pl(t, e) {
  return Pb(N(N({}, t), { classNames: st([
    mt("line", "guideline", t.direction)
  ], A(t.classNames), !1).filter(function(n) {
    return n;
  }), size: t.size || "".concat(t.sizeValue, "px"), pos: t.pos || t.posValue.map(function(n) {
    return "".concat(_t(n, 0.1), "px");
  }) }), e);
}
function Hu(t, e, n, r, a, i, o, s) {
  var l = t.props.zoom;
  return n.map(function(c, u) {
    var d = c.type, f = c.pos, h = [0, 0];
    return h[o] = r, h[o ? 0 : 1] = -a + f, Pl({
      key: "".concat(e, "TargetGuideline").concat(u),
      classNames: [mt("target", "bold", d)],
      posValue: h,
      sizeValue: i,
      zoom: l,
      direction: e
    }, s);
  });
}
function Xu(t, e, n, r, a, i) {
  var o = t.props, s = o.zoom, l = o.isDisplayInnerSnapDigit, c = e === "horizontal" ? Xn : Vn, u = a[c.start], d = a[c.end];
  return n.filter(function(f) {
    var h = f.hide, m = f.elementRect;
    if (h)
      return !1;
    if (l && m) {
      var v = m.rect;
      if (v[c.start] <= u && d <= v[c.end])
        return !1;
    }
    return !0;
  }).map(function(f, h) {
    var m = f.pos, v = f.size, b = f.element, w = f.className, S = [
      -r[0] + m[0],
      -r[1] + m[1]
    ];
    return Pl({
      key: "".concat(e, "-default-guideline-").concat(h),
      classNames: b ? [mt("bold"), w] : [mt("normal"), w],
      direction: e,
      posValue: S,
      sizeValue: v,
      zoom: s
    }, i);
  });
}
function ra(t, e, n, r, a, i, o, s) {
  var l, c = t.props, u = c.snapDigit, d = u === void 0 ? 0 : u, f = c.isDisplaySnapDigit, h = f === void 0 ? !0 : f, m = c.snapDistFormat, v = m === void 0 ? function(M, E) {
    return M;
  } : m, b = c.zoom, w = e === "horizontal" ? "X" : "Y", S = e === "vertical" ? "height" : "width", C = Math.abs(a), k = h ? parseFloat(C.toFixed(d)) : 0;
  return s.createElement(
    "div",
    { key: "".concat(e, "-").concat(n, "-guideline-").concat(r), className: mt("guideline-group", e), style: (l = {
      left: "".concat(i[0], "px"),
      top: "".concat(i[1], "px")
    }, l[S] = "".concat(C, "px"), l) },
    Pl({
      direction: e,
      classNames: [mt(n), o],
      size: "100%",
      posValue: [0, 0],
      sizeValue: C,
      zoom: b
    }, s),
    s.createElement("div", { className: mt("size-value", "gap"), style: {
      transform: "translate".concat(w, "(-50%) scale(").concat(b, ")")
    } }, k > 0 ? v(k, e) : "")
  );
}
function Ib(t, e, n, r) {
  var a = t === "vertical" ? 0 : 1, i = t === "vertical" ? 1 : 0, o = a ? Xn : Vn, s = n[o.start], l = n[o.end];
  return Qp(e, function(c) {
    return c.pos[a];
  }).map(function(c) {
    var u = [], d = [], f = [];
    return c.forEach(function(h) {
      var m, v, b = h.element, w = h.elementRect.rect;
      if (w[o.end] < s)
        u.push(h);
      else if (l < w[o.start])
        d.push(h);
      else if (w[o.start] <= s && l <= w[o.end] && r) {
        var S = h.pos, C = { element: b, rect: N(N({}, w), (m = {}, m[o.end] = w[o.start], m)) }, k = { element: b, rect: N(N({}, w), (v = {}, v[o.start] = w[o.end], v)) }, M = [0, 0], E = [0, 0];
        M[a] = S[a], M[i] = S[i], E[a] = S[a], E[i] = S[i] + h.size, u.push({
          type: t,
          pos: M,
          size: 0,
          elementRect: C,
          direction: "",
          elementDirection: "end"
        }), d.push({
          type: t,
          pos: E,
          size: 0,
          elementRect: k,
          direction: "",
          elementDirection: "start"
        });
      }
    }), u.sort(function(h, m) {
      return m.pos[i] - h.pos[i];
    }), d.sort(function(h, m) {
      return h.pos[i] - m.pos[i];
    }), {
      total: c,
      start: u,
      end: d,
      inner: f
    };
  });
}
function Nb(t, e, n, r, a) {
  var i = t.props.isDisplayInnerSnapDigit, o = [];
  return ["vertical", "horizontal"].forEach(function(s) {
    var l = e.filter(function(b) {
      return b.type === s;
    }), c = s === "vertical" ? 1 : 0, u = c ? 0 : 1, d = Ib(s, l, r, i), f = c ? Vn : Xn, h = c ? Xn : Vn, m = r[f.start], v = r[f.end];
    d.forEach(function(b) {
      var w = b.total, S = b.start, C = b.end, k = b.inner, M = n[u] + w[0].pos[u] - r[h.start], E = r;
      S.forEach(function(T) {
        var _ = T.elementRect.rect, R = E[f.start] - _[f.end];
        if (R > 0) {
          var j = [0, 0];
          j[c] = n[c] + E[f.start] - m - R, j[u] = M, o.push(ra(t, s, "dashed", o.length, R, j, T.className, a));
        }
        E = _;
      }), E = r, C.forEach(function(T) {
        var _ = T.elementRect.rect, R = _[f.start] - E[f.end];
        if (R > 0) {
          var j = [0, 0];
          j[c] = n[c] + E[f.end] - m, j[u] = M, o.push(ra(t, s, "dashed", o.length, R, j, T.className, a));
        }
        E = _;
      }), k.forEach(function(T) {
        var _ = T.elementRect.rect, R = m - _[f.start], j = _[f.end] - v, y = [0, 0], I = [0, 0];
        y[c] = n[c] - R, y[u] = M, I[c] = n[c] + v - m, I[u] = M, o.push(ra(t, s, "dashed", o.length, R, y, T.className, a)), o.push(ra(t, s, "dashed", o.length, j, I, T.className, a));
      });
    });
  }), o;
}
function Ob(t, e, n, r, a) {
  var i = [];
  return ["horizontal", "vertical"].forEach(function(o) {
    var s = e.filter(function(b) {
      return b.type === o;
    }).slice(0, 1), l = o === "vertical" ? 0 : 1, c = l ? 0 : 1, u = l ? Vn : Xn, d = l ? Xn : Vn, f = r[u.start], h = r[u.end], m = r[d.start], v = r[d.end];
    s.forEach(function(b) {
      var w = b.gap, S = b.gapRects, C = Math.max.apply(Math, st([m], A(S.map(function(E) {
        var T = E.rect;
        return T[d.start];
      })), !1)), k = Math.min.apply(Math, st([v], A(S.map(function(E) {
        var T = E.rect;
        return T[d.end];
      })), !1)), M = (C + k) / 2;
      C === k || M === (m + v) / 2 || S.forEach(function(E) {
        var T = E.rect, _ = E.className, R = [n[0], n[1]];
        if (T[u.end] < f)
          R[l] += T[u.end] - f;
        else if (h < T[u.start])
          R[l] += T[u.start] - f - w;
        else
          return;
        R[c] += M - m, i.push(ra(t, l ? "vertical" : "horizontal", "gap", i.length, w, R, _, a));
      });
    });
  }), i;
}
function As(t) {
  var e, n, r = t.state, a = r.containerClientRect, i = r.hasFixed, o = a.overflow, s = a.scrollHeight, l = a.scrollWidth, c = a.clientHeight, u = a.clientWidth, d = a.clientLeft, f = a.clientTop, h = t.props, m = h.snapGap, v = m === void 0 ? !0 : m, b = h.verticalGuidelines, w = h.horizontalGuidelines, S = h.snapThreshold, C = S === void 0 ? 5 : S, k = h.maxSnapElementGuidelineDistance, M = k === void 0 ? 1 / 0 : k, E = h.isDisplayGridGuidelines, T = Ke(Ze(t.state)), _ = T.top, R = T.left, j = T.bottom, y = T.right, I = { top: _, left: R, bottom: j, right: y, center: (R + y) / 2, middle: (_ + j) / 2 }, P = Bb(t), L = st([], A(P), !1), G = ((n = (e = r.snapThresholdInfo) === null || e === void 0 ? void 0 : e.multiples) !== null && n !== void 0 ? n : [1, 1]).map(function(Y) {
    return Y * C;
  });
  v && L.push.apply(L, st([], A(Ab(t, I, G)), !1));
  var q = N({}, r.snapOffset || {
    left: 0,
    top: 0,
    bottom: 0,
    right: 0
  });
  if (L.push.apply(L, st([], A(zb(t, o ? l : u, o ? s : c, d, f, q, E)), !1)), i) {
    var z = a.left, F = a.top;
    q.left += z, q.top += F, q.right += z, q.bottom += F;
  }
  return L.push.apply(L, st([], A(Fp(w || !1, b || !1, o ? l : u, o ? s : c, d, f, q)), !1)), L = L.filter(function(Y) {
    var W = Y.element, V = Y.elementRect, J = Y.type;
    if (!W || !V)
      return !0;
    var Z = V.rect;
    return Bp(I, Z, J, M);
  }), L;
}
function Ab(t, e, n) {
  var r = t.props, a = r.maxSnapElementGuidelineDistance, i = a === void 0 ? 1 / 0 : a, o = r.maxSnapElementGapDistance, s = o === void 0 ? 1 / 0 : o, l = t.state.elementRects, c = [];
  return [
    ["vertical", Xn, Vn],
    ["horizontal", Vn, Xn]
  ].forEach(function(u) {
    var d = A(u, 3), f = d[0], h = d[1], m = d[2], v = e[h.start], b = e[h.end], w = e[h.center], S = e[m.start], C = e[m.end], k = {
      left: n[0],
      top: n[1]
    };
    function M(_) {
      var R = _.rect, j = k[h.start];
      return R[h.end] < v + j ? v - R[h.end] : b - j < R[h.start] ? R[h.start] - b : -1;
    }
    var E = l.filter(function(_) {
      var R = _.rect;
      return R[m.start] > C || R[m.end] < S ? !1 : M(_) > 0;
    }).sort(function(_, R) {
      return M(_) - M(R);
    }), T = [];
    E.forEach(function(_) {
      E.forEach(function(R) {
        if (_ !== R) {
          var j = _.rect, y = R.rect, I = j[m.start], P = j[m.end], L = y[m.start], G = y[m.end];
          I > G || L > P || T.push([_, R]);
        }
      });
    }), T.forEach(function(_) {
      var R = A(_, 2), j = R[0], y = R[1], I = j.rect, P = y.rect, L = I[h.start], G = I[h.end], q = P[h.start], z = P[h.end], F = k[h.start], Y = 0, W = 0, V = !1, J = !1, Z = !1;
      if (G <= v && b <= q) {
        if (J = !0, Y = (q - G - (b - v)) / 2, W = G + Y + (b - v) / 2, nt(W - w) > F)
          return;
      } else if (G < q && z < v + F) {
        if (V = !0, Y = q - G, W = z + Y, nt(W - v) > F)
          return;
      } else if (G < q && b - F < L) {
        if (Z = !0, Y = q - G, W = L - Y, nt(W - b) > F)
          return;
      } else
        return;
      Y && Bp(e, P, f, i) && (Y > s || c.push({
        type: f,
        pos: f === "vertical" ? [W, 0] : [0, W],
        element: y.element,
        size: 0,
        className: y.className,
        isStart: V,
        isCenter: J,
        isEnd: Z,
        gap: Y,
        hide: !0,
        gapRects: [j, y],
        direction: "",
        elementDirection: ""
      }));
    });
  }), c;
}
function Lb(t, e, n, r) {
  var a, i, o = t.props, s = t.state, l = o.snapGridAll, c = o.snapGridWidth, u = c === void 0 ? 0 : c, d = o.snapGridHeight, f = d === void 0 ? 0 : d, h = s.snapRenderInfo, m = h && (((a = h.direction) === null || a === void 0 ? void 0 : a[0]) || ((i = h.direction) === null || i === void 0 ? void 0 : i[1])), v = t.moveables;
  if (l && v && m && (u || f)) {
    if (s.snapThresholdInfo)
      return;
    s.snapThresholdInfo = {
      multiples: [1, 1],
      offset: [0, 0]
    };
    var b = t.getRect(), w = b.children, S = h.direction;
    if (w) {
      var C = S.map(function(M, E) {
        var T = E === 0 ? {
          snapSize: u,
          posName: "left",
          sizeName: "width",
          clientOffset: r.left - e
        } : {
          snapSize: f,
          posName: "top",
          sizeName: "height",
          clientOffset: r.top - n
        }, _ = T.snapSize, R = T.posName, j = T.sizeName, y = T.clientOffset;
        if (!_)
          return {
            dir: M,
            multiple: 1,
            snapSize: _,
            snapOffset: 0
          };
        var I = b[j], P = b[R], L = A0(w.map(function(V) {
          return [
            V[R] - P,
            V[j],
            I - V[j] - V[R] + P
          ];
        })).filter(function(V) {
          return V;
        }).sort(function(V, J) {
          return V - J;
        }), G = L[0], q = L.map(function(V) {
          return _t(V / G, 0.1) * _;
        }), z = 1, F = _t(I / G, 0.1);
        for (z = 1; z <= 10 && !q.every(function(V) {
          return V * z % 1 === 0;
        }); ++z)
          ;
        var Y = (-M + 1) / 2, W = Li(P - y, P - y + I, Y, 1 - Y);
        return {
          multiple: F * z,
          dir: M,
          snapSize: _,
          snapOffset: Math.round(W / _)
        };
      }), k = C.map(function(M) {
        return M.multiple || 1;
      });
      s.snapThresholdInfo.multiples = k, s.snapThresholdInfo.offset = C.map(function(M) {
        return M.snapOffset;
      }), C.forEach(function(M, E) {
        M.snapSize;
      });
    }
  } else
    s.snapThresholdInfo = null;
}
function zb(t, e, n, r, a, i, o) {
  r === void 0 && (r = 0), a === void 0 && (a = 0);
  var s = t.props, l = t.state, c = s.snapGridWidth, u = c === void 0 ? 0 : c, d = s.snapGridHeight, f = d === void 0 ? 0 : d, h = [], m = i.left, v = i.top, b = [0, 0];
  Lb(t, r, a, i);
  var w = l.snapThresholdInfo, S = u, C = f;
  if (w && (u *= w.multiples[0] || 1, f *= w.multiples[1] || 1, b = w.offset), f) {
    for (var k = function(E) {
      h.push({
        type: "horizontal",
        pos: [
          m,
          _t(b[1] * C + E - a + v, 0.1)
        ],
        className: mt("grid-guideline"),
        size: e,
        hide: !o,
        direction: "",
        grid: !0
      });
    }, M = 0; M <= n * 2; M += f)
      k(M);
    for (var M = -f; M >= -n; M -= f)
      k(M);
  }
  if (u) {
    for (var k = function(T) {
      h.push({
        type: "vertical",
        pos: [
          _t(b[0] * S + T - r + m, 0.1),
          v
        ],
        className: mt("grid-guideline"),
        size: n,
        hide: !o,
        direction: "",
        grid: !0
      });
    }, M = 0; M <= e * 2; M += u)
      k(M);
    for (var M = -u; M >= -e; M -= u)
      k(M);
  }
  return h;
}
function Bp(t, e, n, r) {
  return n === "horizontal" ? nt(t.right - e.left) <= r || nt(t.left - e.right) <= r || t.left <= e.right && e.left <= t.right : n === "vertical" ? nt(t.bottom - e.top) <= r || nt(t.top - e.bottom) <= r || t.top <= e.bottom && e.top <= t.bottom : !0;
}
function Bb(t) {
  var e = t.state, n = t.props.elementGuidelines, r = n === void 0 ? [] : n;
  if (!r.length)
    return e.elementRects = [], [];
  var a = (e.elementRects || []).filter(function(f) {
    return !f.refresh;
  }), i = r.map(function(f) {
    return Ae(f) && "element" in f ? N(N({}, f), { element: bn(f.element, !0) }) : {
      element: bn(f, !0)
    };
  }).filter(function(f) {
    return f.element;
  }), o = kr(a.map(function(f) {
    return f.element;
  }), i.map(function(f) {
    return f.element;
  })), s = o.maintained, l = o.added, c = [];
  s.forEach(function(f) {
    var h = A(f, 2), m = h[0], v = h[1];
    c[v] = a[m];
  }), Fb(t, l.map(function(f) {
    return i[f];
  })).map(function(f, h) {
    c[l[h]] = f;
  }), e.elementRects = c;
  var u = Tl(t.props.elementSnapDirections), d = [];
  return c.forEach(function(f) {
    var h = f.element, m = f.top, v = m === void 0 ? u.top : m, b = f.left, w = b === void 0 ? u.left : b, S = f.right, C = S === void 0 ? u.right : S, k = f.bottom, M = k === void 0 ? u.bottom : k, E = f.center, T = E === void 0 ? u.center : E, _ = f.middle, R = _ === void 0 ? u.middle : _, j = f.className, y = f.rect, I = _l({
      top: v,
      right: C,
      left: w,
      bottom: M,
      center: T,
      middle: R
    }, y), P = I.horizontal, L = I.vertical, G = I.horizontalNames, q = I.verticalNames, z = y.top, F = y.left, Y = y.right - F, W = y.bottom - z, V = [Y, W];
    L.forEach(function(J, Z) {
      d.push({
        type: "vertical",
        element: h,
        pos: [
          _t(J, 0.1),
          z
        ],
        size: W,
        sizes: V,
        className: j,
        elementRect: f,
        elementDirection: Lu[q[Z]] || q[Z],
        direction: ""
      });
    }), P.forEach(function(J, Z) {
      d.push({
        type: "horizontal",
        element: h,
        pos: [
          F,
          _t(J, 0.1)
        ],
        size: Y,
        sizes: V,
        className: j,
        elementRect: f,
        elementDirection: Lu[G[Z]] || G[Z],
        direction: ""
      });
    });
  }), d;
}
function Vu(t, e) {
  return t ? t.map(function(n) {
    var r = Ae(n) ? n : { pos: n }, a = r.pos;
    return ya(a) ? r : N(N({}, r), { pos: Ht(a, e) });
  }) : [];
}
function Fp(t, e, n, r, a, i, o) {
  a === void 0 && (a = 0), i === void 0 && (i = 0), o === void 0 && (o = { left: 0, top: 0, right: 0, bottom: 0 });
  var s = [], l = o.left, c = o.top, u = o.bottom, d = o.right, f = n + d - l, h = r + u - c;
  return Vu(t, h).forEach(function(m) {
    s.push({
      type: "horizontal",
      pos: [
        l,
        _t(m.pos - i + c, 0.1)
      ],
      size: f,
      className: m.className,
      direction: ""
    });
  }), Vu(e, f).forEach(function(m) {
    s.push({
      type: "vertical",
      pos: [
        _t(m.pos - a + l, 0.1),
        c
      ],
      size: h,
      className: m.className,
      direction: ""
    });
  }), s;
}
function Fb(t, e) {
  if (!e.length)
    return [];
  var n = t.props.groupable, r = t.state, a = r.containerClientRect, i = r.rootMatrix, o = r.is3d, s = r.offsetDelta, l = o ? 4 : 3, c = A(ub(i, a, l), 2), u = c[0], d = c[1], f = n ? 0 : s[0], h = n ? 0 : s[1];
  return e.map(function(m) {
    var v = m.element.getBoundingClientRect(), b = v.left - u - f, w = v.top - d - h, S = w + v.height, C = b + v.width, k = A(Lr(i, [b, w], l), 2), M = k[0], E = k[1], T = A(Lr(i, [C, S], l), 2), _ = T[0], R = T[1];
    return N(N({}, m), { rect: {
      left: M,
      right: _,
      top: E,
      bottom: R,
      center: (M + _) / 2,
      middle: (E + R) / 2
    } });
  });
}
function hi(t) {
  var e = t.state, n = e.container, r = t.props.snapContainer || n;
  if (e.snapContainer === r && e.guidelines && e.guidelines.length)
    return !1;
  var a = e.containerClientRect, i = {
    left: 0,
    top: 0,
    bottom: 0,
    right: 0
  };
  if (n !== r) {
    var o = bn(r, !0);
    if (o) {
      var s = da(o), l = Qu(e, [
        s.left - a.left,
        s.top - a.top
      ]), c = Qu(e, [
        s.right - a.right,
        s.bottom - a.bottom
      ]);
      i.left = _t(l[0], 1e-5), i.top = _t(l[1], 1e-5), i.right = _t(c[0], 1e-5), i.bottom = _t(c[1], 1e-5);
    }
  }
  return e.snapContainer = r, e.snapOffset = i, e.guidelines = As(t), e.enableSnap = !0, !0;
}
function Gp(t, e, n, r, a, i) {
  var o = gr(t, e, n, i ? 4 : 3), s = he(o, r);
  return Nl(o, bt(a, s));
}
function Ku(t) {
  return t ? t / nt(t) : 0;
}
function Gb(t, e, n, r, a, i) {
  var o = i.fixedDirection, s = hb(n, o, r), l = Rl(t, e, n, r), c = st(st([], A(Mb(t, e, s, r, a, i)), !1), A(Op(t, l, i)), !1), u = Yi(c, 0), d = Yi(c, 1);
  return {
    width: {
      isBound: u.isBound,
      offset: u.offset[0]
    },
    height: {
      isBound: d.isBound,
      offset: d.offset[1]
    }
  };
}
function $b(t, e, n, r, a, i, o, s, l) {
  var c = he(e, o), u = so(t, s, {
    vertical: [c[0]],
    horizontal: [c[1]]
  }), d = u.horizontal.offset, f = u.vertical.offset;
  if (_t(f, _s) || _t(d, _s)) {
    var h = A(yn({
      datas: l,
      distX: -f,
      distY: -d
    }), 2), m = h[0], v = h[1], b = Math.min(a || 1 / 0, n + o[0] * m), w = Math.min(i || 1 / 0, r + o[1] * v);
    return [b - n, w - r];
  }
  return [0, 0];
}
function $p(t, e, n, r, a, i, o, s) {
  for (var l = Ze(t.state), c = t.props.keepRatio, u = 0, d = 0, f = 0; f < 2; ++f) {
    var h = e(u, d), m = Gb(t, h, a, c, o, s), v = m.width, b = m.height, w = v.isBound, S = b.isBound, C = v.offset, k = b.offset;
    if (f === 1 && (w || (C = 0), S || (k = 0)), f === 0 && o && !w && !S)
      return [0, 0];
    if (c) {
      var M = nt(C) * (n ? 1 / n : 1), E = nt(k) * (r ? 1 / r : 1), T = w && S ? M < E : S || !w && M < E;
      T ? C = n * k / r : k = r * C / n;
    }
    u += C, d += k;
  }
  if (!c && a[0] && a[1]) {
    var _ = Tb(t, l, a, i, s), R = _.maxWidth, j = _.maxHeight, y = A($b(t, e(u, d).map(function(L) {
      return L.map(function(G) {
        return _t(G, _s);
      });
    }), n + u, r + d, R, j, a, o, s), 2), C = y[0], k = y[1];
    u += C, d += k;
  }
  return [u, d];
}
function ca(t) {
  return t < 0 && (t = t % 360 + 360), t %= 360, t;
}
function Wb(t, e) {
  e = ca(e);
  var n = Math.floor(t / 360), r = n * 360 + 360 - e, a = n * 360 + e;
  return nt(t - r) < nt(t - a) ? r : a;
}
function Ko(t, e) {
  t = ca(t), e = ca(e);
  var n = ca(t - e);
  return Math.min(n, 360 - n);
}
function Yb(t, e, n, r) {
  var a, i = t.props, o = (a = i[Dp]) !== null && a !== void 0 ? a : 5, s = i[Tp];
  if (Hr(t, "rotatable")) {
    var l = e.pos1, c = e.pos2, u = e.pos3, d = e.pos4, f = e.origin, h = n * Math.PI / 180, m = [l, c, u, d].map(function(k) {
      return bt(k, f);
    }), v = m.map(function(k) {
      return Da(k, h);
    }), b = st(st([], A(ob(t, m, v, f, n)), !1), A(yb(t, m, v, f, n)), !1);
    b.sort(function(k, M) {
      return nt(k - n) - nt(M - n);
    });
    var w = b.length > 0;
    if (w)
      return {
        isSnap: w,
        dist: w ? b[0] : n
      };
  }
  if (s != null && s.length && o) {
    var S = s.slice().sort(function(k, M) {
      return Ko(k, r) - Ko(M, r);
    }), C = S[0];
    if (Ko(C, r) <= o)
      return {
        isSnap: !0,
        dist: n + Wb(r, C) - r
      };
  }
  return {
    isSnap: !1,
    dist: n
  };
}
function Hb(t, e, n, r, a, i, o) {
  if (!Hr(t, "resizable"))
    return [0, 0];
  var s = o.fixedDirection, l = o.nextAllMatrix, c = t.state, u = c.allMatrix, d = c.is3d;
  return $p(t, function(f, h) {
    return Gp(l || u, e + f, n + h, s, a, d);
  }, e, n, r, a, i, o);
}
function Xb(t, e, n, r, a) {
  if (!Hr(t, "scalable"))
    return [0, 0];
  var i = a.startOffsetWidth, o = a.startOffsetHeight, s = a.fixedPosition, l = a.fixedDirection, c = a.is3d, u = $p(t, function(d, f) {
    return Gp(Hx(a, Gt(e, [d / i, f / o])), i, o, l, s, c);
  }, i, o, n, s, r, a);
  return [u[0] / i, u[1] / o];
}
function Vb(t, e) {
  e.absolutePoses = Ze(t.state);
}
function qu(t) {
  var e = [];
  return t.forEach(function(n) {
    n.guidelineInfos.forEach(function(r) {
      var a = r.guideline;
      Le(e, function(i) {
        return i.guideline === a;
      }) || (a.direction = "", e.push({ guideline: a, posInfo: n }));
    });
  }), e.map(function(n) {
    var r = n.guideline, a = n.posInfo;
    return N(N({}, r), { direction: a.direction });
  });
}
function Uu(t, e, n, r, a, i) {
  var o = Dl(io(t, i), e, n), s = o.vertical, l = o.horizontal, c = Dr();
  s.forEach(function(m) {
    m.isBound && (m.direction === "start" && (c.left = !0), m.direction === "end" && (c.right = !0), r.push({
      type: "bounds",
      pos: m.pos
    }));
  }), l.forEach(function(m) {
    m.isBound && (m.direction === "start" && (c.top = !0), m.direction === "end" && (c.bottom = !0), a.push({
      type: "bounds",
      pos: m.pos
    }));
  });
  var u = wb(t), d = u.boundMap, f = u.vertical, h = u.horizontal;
  return f.forEach(function(m) {
    In(r, function(v) {
      var b = v.type, w = v.pos;
      return b === "bounds" && w === m;
    }) >= 0 || r.push({
      type: "bounds",
      pos: m
    });
  }), h.forEach(function(m) {
    In(a, function(v) {
      var b = v.type, w = v.pos;
      return b === "bounds" && w === m;
    }) >= 0 || a.push({
      type: "bounds",
      pos: m
    });
  }), {
    boundMap: c,
    innerBoundMap: d
  };
}
var Kb = Ll("", ["resizable", "scalable"]), qb = {
  name: "snappable",
  dragRelation: "strong",
  props: [
    "snappable",
    "snapContainer",
    "snapDirections",
    "elementSnapDirections",
    "snapGap",
    "snapGridWidth",
    "snapGridHeight",
    "isDisplaySnapDigit",
    "isDisplayInnerSnapDigit",
    "isDisplayGridGuidelines",
    "snapDigit",
    "snapThreshold",
    "snapRenderThreshold",
    "snapGridAll",
    Dp,
    Tp,
    _p,
    jp,
    "horizontalGuidelines",
    "verticalGuidelines",
    "elementGuidelines",
    "bounds",
    "innerBounds",
    "snapDistFormat",
    "maxSnapElementGuidelineDistance",
    "maxSnapElementGapDistance"
  ],
  events: ["snap", "bound"],
  css: [
    `:host {
--bounds-color: #d66;
}
.guideline {
pointer-events: none;
z-index: 2;
}
.guideline.bounds {
background: #d66;
background: var(--bounds-color);
}
.guideline-group {
position: absolute;
top: 0;
left: 0;
}
.guideline-group .size-value {
position: absolute;
color: #f55;
font-size: 12px;
font-size: calc(12px * var(--zoom));
font-weight: bold;
}
.guideline-group.horizontal .size-value {
transform-origin: 50% 100%;
transform: translateX(-50%);
left: 50%;
bottom: 5px;
bottom: calc(2px + 3px * var(--zoom));
}
.guideline-group.vertical .size-value {
transform-origin: 0% 50%;
top: 50%;
transform: translateY(-50%);
left: 5px;
left: calc(2px + 3px * var(--zoom));
}
.guideline.gap {
background: #f55;
}
.size-value.gap {
color: #f55;
}
`
  ],
  render: function(t, e) {
    var n = t.state, r = n.top, a = n.left, i = n.pos1, o = n.pos2, s = n.pos3, l = n.pos4, c = n.snapRenderInfo, u = t.props.snapRenderThreshold, d = u === void 0 ? 1 : u;
    if (!c || !c.render || !Hr(t, ""))
      return _r(t, "boundMap", Dr(), function(rt) {
        return JSON.stringify(rt);
      }), _r(t, "innerBoundMap", Dr(), function(rt) {
        return JSON.stringify(rt);
      }), [];
    n.guidelines = As(t);
    var f = Math.min(i[0], o[0], s[0], l[0]), h = Math.min(i[1], o[1], s[1], l[1]), m = c.externalPoses || [], v = Ze(t.state), b = [], w = [], S = [], C = [], k = [], M = Ke(v), E = M.width, T = M.height, _ = M.top, R = M.left, j = M.bottom, y = M.right, I = { left: R, right: y, top: _, bottom: j, center: (R + y) / 2, middle: (_ + j) / 2 }, P = m.length > 0, L = P ? Ke(m) : {};
    if (!c.request) {
      if (c.direction && k.push(pb(t, v, c.direction, d, d)), c.snap) {
        var G = Ke(v);
        c.center && (G.middle = (G.top + G.bottom) / 2, G.center = (G.left + G.right) / 2), k.push(zu(t, G, d, d));
      }
      P && (c.center && (L.middle = (L.top + L.bottom) / 2, L.center = (L.left + L.right) / 2), k.push(zu(t, L, d, d))), k.forEach(function(rt) {
        var tt = rt.vertical.posInfos, et = rt.horizontal.posInfos;
        b.push.apply(b, st([], A(tt.filter(function(ut) {
          var pt = ut.guidelineInfos;
          return pt.some(function(wt) {
            var Ct = wt.guideline;
            return !Ct.hide;
          });
        }).map(function(ut) {
          return {
            type: "snap",
            pos: ut.pos
          };
        })), !1)), w.push.apply(w, st([], A(et.filter(function(ut) {
          var pt = ut.guidelineInfos;
          return pt.some(function(wt) {
            var Ct = wt.guideline;
            return !Ct.hide;
          });
        }).map(function(ut) {
          return {
            type: "snap",
            pos: ut.pos
          };
        })), !1)), S.push.apply(S, st([], A(qu(tt)), !1)), C.push.apply(C, st([], A(qu(et)), !1));
      });
    }
    var q = Uu(t, [R, y], [_, j], b, w), z = q.boundMap, F = q.innerBoundMap;
    P && Uu(t, [L.left, L.right], [L.top, L.bottom], b, w, c.externalBounds);
    var Y = st(st([], A(S), !1), A(C), !1), W = Y.filter(function(rt) {
      return rt.element && !rt.gapRects;
    }), V = Y.filter(function(rt) {
      return rt.gapRects;
    }).sort(function(rt, tt) {
      return rt.gap - tt.gap;
    });
    ft(t, "onSnap", {
      guidelines: Y.filter(function(rt) {
        var tt = rt.element;
        return !tt;
      }),
      elements: W,
      gaps: V
    }, !0);
    var J = _r(t, "boundMap", z, function(rt) {
      return JSON.stringify(rt);
    }, Dr()), Z = _r(t, "innerBoundMap", F, function(rt) {
      return JSON.stringify(rt);
    }, Dr());
    return (z === J || F === Z) && ft(t, "onBound", {
      bounds: z,
      innerBounds: F
    }, !0), st(st(st(st(st(st([], A(Nb(t, W, [f, h], I, e)), !1), A(Ob(t, V, [f, h], I, e)), !1), A(Xu(t, "horizontal", C, [a, r], I, e)), !1), A(Xu(t, "vertical", S, [a, r], I, e)), !1), A(Hu(t, "horizontal", w, f, r, E, 0, e)), !1), A(Hu(t, "vertical", b, h, a, T, 1, e)), !1);
  },
  dragStart: function(t, e) {
    t.state.snapRenderInfo = {
      request: e.isRequest,
      snap: !0,
      center: !0
    }, hi(t);
  },
  drag: function(t) {
    var e = t.state;
    hi(t) || (e.guidelines = As(t)), e.snapRenderInfo && (e.snapRenderInfo.render = !0);
  },
  pinchStart: function(t) {
    this.unset(t);
  },
  dragEnd: function(t) {
    this.unset(t);
  },
  dragControlCondition: function(t, e) {
    if (Kb(t, e) || Os(t, e))
      return !0;
    if (!e.isRequest && e.inputEvent)
      return de(e.inputEvent.target, mt("snap-control"));
  },
  dragControlStart: function(t) {
    t.state.snapRenderInfo = null, hi(t);
  },
  dragControl: function(t) {
    this.drag(t);
  },
  dragControlEnd: function(t) {
    this.unset(t);
  },
  dragGroupStart: function(t, e) {
    this.dragStart(t, e);
  },
  dragGroup: function(t) {
    this.drag(t);
  },
  dragGroupEnd: function(t) {
    this.unset(t);
  },
  dragGroupControlStart: function(t) {
    t.state.snapRenderInfo = null, hi(t);
  },
  dragGroupControl: function(t) {
    this.drag(t);
  },
  dragGroupControlEnd: function(t) {
    this.unset(t);
  },
  unset: function(t) {
    var e = t.state;
    e.enableSnap = !1, e.guidelines = [], e.snapRenderInfo = null, e.elementRects = [];
  }
};
function Ub(t, e) {
  return [
    t[0] * e[0],
    t[1] * e[1]
  ];
}
function mt() {
  for (var t = [], e = 0; e < arguments.length; e++)
    t[e] = arguments[e];
  return b0.apply(void 0, st([Cl], A(t), !1));
}
function Wp(t) {
  t();
}
function Zb(t) {
  return !t || t === "none" ? [1, 0, 0, 1, 0, 0] : Ae(t) ? t : Pr(t);
}
function ua(t, e, n) {
  return Bi(e, dr(n, e), t, dr(n.map(function(r) {
    return -r;
  }), e));
}
function Jb(t, e, n) {
  if (e === "%") {
    var r = Il(t.ownerSVGElement);
    return r[n ? "width" : "height"] / 100;
  }
  return 1;
}
function Qb(t) {
  var e = ty(Ol(t, ":before"));
  return e.map(function(n, r) {
    var a = cr(n), i = a.value, o = a.unit;
    return i * Jb(t, o, r === 0);
  });
}
function Xi(t) {
  return t ? t.split(" ") : ["0", "0"];
}
function ty(t) {
  return Xi(t.transformOrigin);
}
function Yp(t) {
  var e = Ie(t), n = e("transform");
  if (n && n !== "none")
    return n;
  if ("transform" in t) {
    var r = t.transform, a = r.baseVal;
    if (!a)
      return "";
    var i = a.length;
    if (!i)
      return "";
    for (var o = [], s = function(c) {
      var u = a[c].matrix;
      o.push("matrix(".concat(["a", "b", "c", "d", "e", "f"].map(function(d) {
        return u[d];
      }).join(", "), ")"));
    }, l = 0; l < i; ++l)
      s(l);
    return o.join(" ");
  }
  return "";
}
function ka(t, e, n, r, a) {
  var i, o, s = vl(t) || qn(t), l = !1, c, u;
  if (!t || n)
    c = t;
  else {
    var d = (i = t == null ? void 0 : t.assignedSlot) === null || i === void 0 ? void 0 : i.parentElement, f = t.parentElement;
    d ? (l = !0, u = f, c = d) : c = f;
  }
  for (var h = !1, m = t === e || c === e, v = "relative", b = 1, w = parseFloat(a == null ? void 0 : a("zoom")) || 1, S = a == null ? void 0 : a("position"); c && c !== s; ) {
    e === c && (m = !0);
    var C = Ie(c), k = c.tagName.toLowerCase(), M = Yp(c), E = C("willChange"), T = parseFloat(C("zoom")) || 1;
    if (v = C("position"), r && T !== 1) {
      b = T;
      break;
    }
    if (
      // offsetParent is the parentElement if the target's zoom is not 1 and not absolute.
      !n && r && w !== 1 && S && S !== "absolute" || k === "svg" || k === "foreignobject" || v !== "static" || M && M !== "none" || E === "transform"
    )
      break;
    var _ = (o = t == null ? void 0 : t.assignedSlot) === null || o === void 0 ? void 0 : o.parentNode, R = c.parentNode;
    _ && (l = !0, u = R);
    var j = R;
    if (j && j.nodeType === 11) {
      c = j.host, h = !0, v = Ie(c)("position");
      break;
    }
    c = j, v = "relative";
  }
  return {
    offsetZoom: b,
    hasSlot: l,
    parentSlotElement: u,
    isCustomElement: h,
    isStatic: v === "static",
    isEnd: m || !c || c === s,
    offsetParent: c || s
  };
}
function ey(t, e) {
  var n, r = t.tagName.toLowerCase(), a = t.offsetLeft, i = t.offsetTop, o = Ie(t), s = dl(a), l = !s, c, u;
  return !l && (r !== "svg" || t.ownerSVGElement) ? (c = up ? Qb(t) : Xi(o("transformOrigin")).map(function(d) {
    return parseFloat(d);
  }), u = c.slice(), l = !0, r === "svg" ? (a = 0, i = 0) : (n = A(ay(t, c, t === e && e.tagName.toLowerCase() === "g"), 4), a = n[0], i = n[1], c[0] = n[2], c[1] = n[3])) : (c = Xi(o("transformOrigin")).map(function(d) {
    return parseFloat(d);
  }), u = c.slice()), {
    tagName: r,
    isSVG: s,
    hasOffset: l,
    offset: [a || 0, i || 0],
    origin: c,
    targetOrigin: u
  };
}
function Hp(t, e) {
  var n = Ie(t), r = Ie(qn(t)), a = r("position");
  if (!e && (!a || a === "static"))
    return [0, 0];
  var i = parseInt(r("marginLeft"), 10), o = parseInt(r("marginTop"), 10);
  return n("position") === "absolute" && ((n("top") !== "auto" || n("bottom") !== "auto") && (o = 0), (n("left") !== "auto" || n("right") !== "auto") && (i = 0)), [i, o];
}
function Ls(t) {
  t.forEach(function(e) {
    var n = e.matrix;
    n && (e.matrix = un(n, 3, 4));
  });
}
function ny(t) {
  for (var e = t.parentElement, n = !1, r = qn(t); e; ) {
    var a = Ol(e).transform;
    if (a && a !== "none") {
      n = !0;
      break;
    }
    if (e === r)
      break;
    e = e.parentElement;
  }
  return {
    fixedContainer: e || r,
    hasTransform: n
  };
}
function lo(t, e) {
  return e === void 0 && (e = t.length > 9), "".concat(e ? "matrix3d" : "matrix", "(").concat(tp(t, !e).join(","), ")");
}
function Il(t) {
  var e = t.clientWidth, n = t.clientHeight;
  if (!t)
    return { x: 0, y: 0, width: 0, height: 0, clientWidth: e, clientHeight: n };
  var r = t.viewBox, a = r && r.baseVal || { x: 0, y: 0, width: 0, height: 0 };
  return {
    x: a.x,
    y: a.y,
    width: a.width || e,
    height: a.height || n,
    clientWidth: e,
    clientHeight: n
  };
}
function ry(t, e) {
  var n, r = Il(t), a = r.width, i = r.height, o = r.clientWidth, s = r.clientHeight, l = o / a, c = s / i, u = t.preserveAspectRatio.baseVal, d = u.align, f = u.meetOrSlice, h = [0, 0], m = [l, c], v = [0, 0];
  if (d !== 1) {
    var b = (d - 2) % 3, w = Math.floor((d - 2) / 3);
    h[0] = a * b / 2, h[1] = i * w / 2;
    var S = f === 2 ? Math.max(c, l) : Math.min(l, c);
    m[0] = S, m[1] = S, v[0] = (o - a) / 2 * b, v[1] = (s - i) / 2 * w;
  }
  var C = ml(m, e);
  return n = A(v, 2), C[e * (e - 1)] = n[0], C[e * (e - 1) + 1] = n[1], ua(C, e, h);
}
function ay(t, e, n) {
  var r = t.tagName.toLowerCase();
  if (!t.getBBox || !n && r === "g")
    return [0, 0, 0, 0];
  var a = Ie(t), i = a("transform-box") === "fill-box", o = t.getBBox(), s = Il(t.ownerSVGElement), l = o.x, c = o.y;
  r === "foreignobject" && !l && !c && (l = parseFloat(t.getAttribute("x")) || 0, c = parseFloat(t.getAttribute("y")) || 0);
  var u = l - s.x, d = c - s.y, f = i ? e[0] : e[0] - u, h = i ? e[1] : e[1] - d;
  return [u, d, f, h];
}
function te(t, e, n) {
  return Me(t, ur(e, n), n);
}
function gr(t, e, n, r) {
  return [[0, 0], [e, 0], [0, n], [e, n]].map(function(a) {
    return te(t, a, r);
  });
}
function Ke(t) {
  var e = t.map(function(c) {
    return c[0];
  }), n = t.map(function(c) {
    return c[1];
  }), r = Math.min.apply(Math, st([], A(e), !1)), a = Math.min.apply(Math, st([], A(n), !1)), i = Math.max.apply(Math, st([], A(e), !1)), o = Math.max.apply(Math, st([], A(n), !1)), s = i - r, l = o - a;
  return {
    left: r,
    top: a,
    right: i,
    bottom: o,
    width: s,
    height: l
  };
}
function Zu(t, e, n, r) {
  var a = gr(t, e, n, r);
  return Ke(a);
}
function iy(t, e, n, r, a) {
  var i, o = t.target, s = t.origin, l = e.matrix, c = Vp(o), u = c.offsetWidth, d = c.offsetHeight, f = n.getBoundingClientRect(), h = [0, 0];
  n === qn(n) && (h = Hp(o, !0));
  for (var m = o.getBoundingClientRect(), v = m.left - f.left + n.scrollLeft - (n.clientLeft || 0) + h[0], b = m.top - f.top + n.scrollTop - (n.clientTop || 0) + h[1], w = m.width, S = m.height, C = Bi(r, a, l), k = Zu(C, u, d, r), M = k.left, E = k.top, T = k.width, _ = k.height, R = te(C, s, r), j = bt(R, [M, E]), y = [
    v + j[0] * w / T,
    b + j[1] * S / _
  ], I = [0, 0], P = 0; ++P < 10; ) {
    var L = cn(a, r);
    i = A(bt(te(L, y, r), te(L, R, r)), 2), I[0] = i[0], I[1] = i[1];
    var G = Bi(r, a, dr(I, r), l), q = Zu(G, u, d, r), z = q.left, F = q.top, Y = z - v, W = F - b;
    if (nt(Y) < 2 && nt(W) < 2)
      break;
    y[0] -= Y, y[1] -= W;
  }
  return I.map(function(V) {
    return Math.round(V);
  });
}
function oy(t, e, n) {
  var r = t.length === 16, a = r ? 4 : 3, i = e.map(function(l) {
    return te(t, l, a);
  }), o = n.left, s = n.top;
  return i.map(function(l) {
    return [l[0] + o, l[1] + s];
  });
}
function Ue(t) {
  return Math.sqrt(t[0] * t[0] + t[1] * t[1]);
}
function Xp(t, e) {
  return Ue([
    e[0] - t[0],
    e[1] - t[1]
  ]);
}
function aa(t, e, n, r) {
  n === void 0 && (n = 1), r === void 0 && (r = ae(t, e));
  var a = Xp(t, e);
  return {
    transform: "translateY(-50%) translate(".concat(t[0], "px, ").concat(t[1], "px) rotate(").concat(r, "rad) scaleY(").concat(n, ")"),
    width: "".concat(a, "px")
  };
}
function Vi(t, e) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var a = n.length, i = n.reduce(function(s, l) {
    return s + l[0];
  }, 0) / a, o = n.reduce(function(s, l) {
    return s + l[1];
  }, 0) / a;
  return {
    transform: "translateZ(0px) translate(".concat(i, "px, ").concat(o, "px) rotate(").concat(t, "rad) scale(").concat(e, ")")
  };
}
function pr(t, e) {
  var n = t[e];
  return Ae(n) ? N(N({}, t), n) : t;
}
function Vp(t) {
  var e = t && !dl(t.offsetWidth), n = 0, r = 0, a = 0, i = 0, o = 0, s = 0, l = 0, c = 0, u = 0, d = 0, f = 0, h = 0, m = 1 / 0, v = 1 / 0, b = 1 / 0, w = 1 / 0, S = 0, C = 0, k = !1;
  if (t)
    if (!e && t.ownerSVGElement) {
      var M = t.getBBox();
      k = !0, n = M.width, r = M.height, o = n, s = r, l = n, c = r, a = n, i = r;
    } else {
      var E = Ie(t), T = t.style, _ = E("boxSizing") === "border-box", R = parseFloat(E("borderLeftWidth")) || 0, j = parseFloat(E("borderRightWidth")) || 0, y = parseFloat(E("borderTopWidth")) || 0, I = parseFloat(E("borderBottomWidth")) || 0, P = parseFloat(E("paddingLeft")) || 0, L = parseFloat(E("paddingRight")) || 0, G = parseFloat(E("paddingTop")) || 0, q = parseFloat(E("paddingBottom")) || 0, z = P + L, F = G + q, Y = R + j, W = y + I, V = z + Y, J = F + W, Z = E("position"), rt = 0, tt = 0;
      if ("clientLeft" in t) {
        var et = null;
        if (Z === "absolute") {
          var ut = ka(t, qn(t));
          et = ut.offsetParent;
        } else
          et = t.parentElement;
        if (et) {
          var pt = Ie(et);
          rt = parseFloat(pt("width")), tt = parseFloat(pt("height"));
        }
      }
      u = Math.max(z, Ht(E("minWidth"), rt) || 0), d = Math.max(F, Ht(E("minHeight"), tt) || 0), m = Ht(E("maxWidth"), rt), v = Ht(E("maxHeight"), tt), isNaN(m) && (m = 1 / 0), isNaN(v) && (v = 1 / 0), S = Ht(T.width, 0) || 0, C = Ht(T.height, 0) || 0, o = parseFloat(E("width")) || 0, s = parseFloat(E("height")) || 0, l = nt(o - S) < 1 ? zi(u, S || o, m) : o, c = nt(s - C) < 1 ? zi(d, C || s, v) : s, n = l, r = c, a = l, i = c, _ ? (b = m, w = v, f = u, h = d, l = n - V, c = r - J) : (b = m + V, w = v + J, f = u + V, h = d + J, n = l + V, r = c + J), a = l + z, i = c + F;
    }
  return {
    svg: k,
    offsetWidth: n,
    offsetHeight: r,
    clientWidth: a,
    clientHeight: i,
    contentWidth: l,
    contentHeight: c,
    inlineCSSWidth: S,
    inlineCSSHeight: C,
    cssWidth: o,
    cssHeight: s,
    minWidth: u,
    minHeight: d,
    maxWidth: m,
    maxHeight: v,
    minOffsetWidth: f,
    minOffsetHeight: h,
    maxOffsetWidth: b,
    maxOffsetHeight: w
  };
}
function Kp(t, e) {
  return ae(e > 0 ? t[0] : t[1], e > 0 ? t[1] : t[0]);
}
function gi() {
  return {
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    right: 0,
    bottom: 0,
    clientLeft: 0,
    clientTop: 0,
    clientWidth: 0,
    clientHeight: 0,
    scrollWidth: 0,
    scrollHeight: 0
  };
}
function qp(t, e) {
  var n = t === qn(t) || t === vl(t), r = {
    clientLeft: t.clientLeft,
    clientTop: t.clientTop,
    clientWidth: t.clientWidth,
    clientHeight: t.clientHeight,
    scrollWidth: t.scrollWidth,
    scrollHeight: t.scrollHeight,
    overflow: !1
  };
  return n && (r.clientHeight = Math.max(e.height, r.clientHeight), r.scrollHeight = Math.max(e.height, r.scrollHeight)), r.overflow = Ie(t)("overflow") !== "visible", N(N({}, e), r);
}
function qo(t, e, n, r) {
  var a = t.left, i = t.right, o = t.top, s = t.bottom, l = e.top, c = e.left, u = {
    left: c + a,
    top: l + o,
    right: c + i,
    bottom: l + s,
    width: i - a,
    height: s - o
  };
  return n && r ? qp(n, u) : u;
}
function da(t, e) {
  var n = 0, r = 0, a = 0, i = 0;
  if (t) {
    var o = t.getBoundingClientRect();
    n = o.left, r = o.top, a = o.width, i = o.height;
  }
  var s = {
    left: n,
    top: r,
    width: a,
    height: i,
    right: n + a,
    bottom: r + i
  };
  return t && e ? qp(t, s) : s;
}
function sy(t) {
  var e = t.props, n = e.groupable, r = e.svgOrigin, a = t.getState(), i = a.offsetWidth, o = a.offsetHeight, s = a.svg, l = a.transformOrigin;
  return !n && s && r ? Bl(r, i, o) : l;
}
function Up(t, e, n, r) {
  var a;
  if (t)
    a = t;
  else if (e)
    a = [0, 0];
  else {
    var i = n.target;
    a = Zp(i, r);
  }
  return a;
}
function Zp(t, e) {
  if (t) {
    var n = t.getAttribute("data-rotation") || "", r = t.getAttribute("data-direction");
    if (e.deg = n, !!r) {
      var a = [0, 0];
      return r.indexOf("w") > -1 && (a[0] = -1), r.indexOf("e") > -1 && (a[0] = 1), r.indexOf("n") > -1 && (a[1] = -1), r.indexOf("s") > -1 && (a[1] = 1), a;
    }
  }
}
function Nl(t, e) {
  return [
    Gt(e, t[0]),
    Gt(e, t[1]),
    Gt(e, t[2]),
    Gt(e, t[3])
  ];
}
function Ze(t) {
  var e = t.left, n = t.top, r = t.pos1, a = t.pos2, i = t.pos3, o = t.pos4;
  return Nl([r, a, i, o], [e, n]);
}
function zs(t, e) {
  t[e ? "controlAbles" : "targetAbles"].forEach(function(n) {
    n.unset && n.unset(t);
  });
}
function Tr(t, e) {
  var n = e ? "controlGesto" : "targetGesto", r = t[n];
  (r == null ? void 0 : r.isIdle()) === !1 && zs(t, e), r == null || r.unset(), t[n] = null;
}
function _e(t, e) {
  if (e) {
    var n = Yr(e);
    n.nextStyle = N(N({}, n.nextStyle), t);
  }
  return {
    style: t,
    cssText: $r(t).map(function(r) {
      return "".concat(R0(r, "-"), ": ").concat(t[r], ";");
    }).join("")
  };
}
function Jp(t, e, n) {
  var r = e.afterTransform || e.transform;
  return N(N({}, _e(N(N(N({}, t.style), e.style), { transform: r }), n)), { afterTransform: r, transform: t.transform });
}
function Nt(t, e, n, r) {
  var a = e.datas;
  a.datas || (a.datas = {});
  var i = N(N({}, n), { target: t.state.target, clientX: e.clientX, clientY: e.clientY, inputEvent: e.inputEvent, currentTarget: t, moveable: t, datas: a.datas, isRequest: e.isRequest, isRequestChild: e.isRequestChild, isFirstDrag: !!e.isFirstDrag, isTrusted: e.isTrusted !== !1, stopAble: function() {
    a.isEventStart = !1;
  }, stopDrag: function() {
    var o;
    (o = e.stop) === null || o === void 0 || o.call(e);
  } });
  return a.isStartEvent ? r || (a.lastEvent = i) : a.isStartEvent = !0, i;
}
function ze(t, e, n) {
  var r = e.datas, a = "isDrag" in n ? n.isDrag : e.isDrag;
  return r.datas || (r.datas = {}), N(N({ isDrag: a }, n), { moveable: t, target: t.state.target, clientX: e.clientX, clientY: e.clientY, inputEvent: e.inputEvent, currentTarget: t, lastEvent: r.lastEvent, isDouble: e.isDouble, datas: r.datas, isFirstDrag: !!e.isFirstDrag });
}
function co(t, e, n) {
  t._emitter.on(e, n);
}
function ft(t, e, n, r, a) {
  return t.triggerEvent(e, n, r, a);
}
function Ol(t, e) {
  return Ve(t).getComputedStyle(t, e);
}
function vi(t, e, n) {
  var r = {}, a = {};
  return t.filter(function(i) {
    var o = i.name;
    if (r[o] || !e.some(function(s) {
      return i[s];
    }))
      return !1;
    if (!n && i.ableGroup) {
      if (a[i.ableGroup])
        return !1;
      a[i.ableGroup] = !0;
    }
    return r[o] = !0, !0;
  });
}
function Bs(t, e) {
  return t === e || t == null && e == null;
}
function Ju() {
  for (var t = [], e = 0; e < arguments.length; e++)
    t[e] = arguments[e];
  for (var n = t.length - 1, r = 0; r < n; ++r) {
    var a = t[r];
    if (!dl(a))
      return a;
  }
  return t[n];
}
function Qp(t, e) {
  var n = [], r = [];
  return t.forEach(function(a, i) {
    var o = e(a, i, t), s = r.indexOf(o), l = n[s] || [];
    s === -1 && (r.push(o), n.push(l)), l.push(a);
  }), n;
}
function ly(t, e) {
  var n = [], r = {};
  return t.forEach(function(a, i) {
    var o = e(a, i, t), s = r[o];
    s || (s = [], r[o] = s, n.push(s)), s.push(a);
  }), n;
}
function th(t) {
  return t.reduce(function(e, n) {
    return e.concat(n);
  }, []);
}
function Ar() {
  for (var t = [], e = 0; e < arguments.length; e++)
    t[e] = arguments[e];
  return t.sort(function(n, r) {
    return nt(r) - nt(n);
  }), t[0];
}
function Lr(t, e, n) {
  return Me(cn(t, n), ur(e, n), n);
}
function cy(t, e) {
  var n, r = t.is3d, a = t.rootMatrix, i = r ? 4 : 3;
  return n = A(Lr(a, [e.distX, e.distY], i), 2), e.distX = n[0], e.distY = n[1], e;
}
function Ye(t, e, n, r) {
  if (!n[0] && !n[1])
    return e;
  var a = te(t, [Ku(n[0] || 1), 0], r), i = te(t, [0, Ku(n[1] || 1)], r), o = te(t, [
    n[0] / Ue(a),
    n[1] / Ue(i)
  ], r);
  return Gt(e, o);
}
function an(t, e, n) {
  return n ? "".concat(t / e * 100, "%") : "".concat(t, "px");
}
function Ki(t) {
  return nt(t) <= je ? 0 : t;
}
function Al(t) {
  return function(e) {
    if (!e.isDragging(t))
      return "";
    var n = Jx(e, t), r = n.deg;
    return r ? mt("view-control-rotation".concat(r)) : "";
  };
}
function Ll(t, e) {
  return e === void 0 && (e = [t]), function(n, r) {
    if (r.isRequest)
      return e.some(function(i) {
        return r.requestAble === i;
      }) ? r.parentDirection : !1;
    var a = r.inputEvent.target;
    return de(a, mt("direction")) && (!t || de(a, mt(t)));
  };
}
function uy(t, e, n) {
  var r, a = Ir(t, {
    "x%": function(M) {
      return M / 100 * e.offsetWidth;
    },
    "y%": function(M) {
      return M / 100 * e.offsetHeight;
    }
  }), i = t.slice(0, n < 0 ? void 0 : n), o = t.slice(0, n < 0 ? void 0 : n + 1), s = t[n] || "", l = n < 0 ? [] : t.slice(n), c = n < 0 ? [] : t.slice(n + 1), u = a.slice(0, n < 0 ? void 0 : n), d = a.slice(0, n < 0 ? void 0 : n + 1), f = (r = a[n]) !== null && r !== void 0 ? r : Ir([""])[0], h = n < 0 ? [] : a.slice(n), m = n < 0 ? [] : a.slice(n + 1), v = f ? [f] : [], b = Sr(u), w = Sr(d), S = Sr(h), C = Sr(m), k = Xt(b, S, 4);
  return {
    transforms: t,
    beforeFunctionMatrix: b,
    beforeFunctionMatrix2: w,
    targetFunctionMatrix: Sr(v),
    afterFunctionMatrix: S,
    afterFunctionMatrix2: C,
    allFunctionMatrix: k,
    beforeFunctions: u,
    beforeFunctions2: d,
    targetFunction: v[0],
    afterFunctions: h,
    afterFunctions2: m,
    beforeFunctionTexts: i,
    beforeFunctionTexts2: o,
    targetFunctionText: s,
    afterFunctionTexts: l,
    afterFunctionTexts2: c
  };
}
function dy(t) {
  return !t || !Ae(t) || Sa(t) ? !1 : re(t) || "length" in t;
}
function bn(t, e) {
  return t ? Sa(t) ? t : qe(t) ? e ? document.querySelector(t) : t : to(t) ? t() : Zf(t) ? t : "current" in t ? t.current : t : null;
}
function zl(t, e) {
  if (!t)
    return [];
  var n = dy(t) ? [].slice.call(t) : [t];
  return n.reduce(function(r, a) {
    return qe(a) && e ? st(st([], A(r), !1), A([].slice.call(document.querySelectorAll(a))), !1) : (re(a) ? r.push(zl(a, e)) : r.push(bn(a, e)), r);
  }, []);
}
function fy(t, e, n) {
  var r = ae(t, e) / Math.PI * 180;
  return r = n >= 0 ? r : 180 - r, r = r >= 0 ? r : 360 + r, r;
}
function Qu(t, e) {
  var n = t.rootMatrix, r = t.is3d, a = r ? 4 : 3, i = cn(n, a);
  return r || (i = un(i, 3, 4)), i[12] = 0, i[13] = 0, i[14] = 0, Di(i, e);
}
function eh(t, e, n, r, a) {
  var i = A(t, 2), o = i[0], s = i[1], l = 0, c = 0;
  if (a && o && s) {
    var u = ae([0, 0], e), d = ae([0, 0], r), f = Ue(e), h = Math.cos(u - d) * f;
    if (!r[0])
      c = h, l = c * n;
    else if (!r[1])
      l = h, c = l / n;
    else {
      var m = r[0] * o, v = r[1] * s, b = Math.atan2(m + e[0], v + e[1]), w = Math.atan2(m, v);
      b < 0 && (b += Math.PI * 2), w < 0 && (w += Math.PI * 2);
      var S = 0;
      nt(b - w) < Math.PI / 2 || nt(b - w) > Math.PI / 2 * 3 || (w += Math.PI), S = b - w, S > Math.PI * 2 ? S -= Math.PI * 2 : S > Math.PI ? S = 2 * Math.PI - S : S < -Math.PI && (S = -2 * Math.PI - S);
      var C = Ue([m + e[0], v + e[1]]) * Math.cos(S);
      l = C * Math.sin(w) - m, c = C * Math.cos(w) - v, r[0] < 0 && (l *= -1), r[1] < 0 && (c *= -1);
    }
  } else
    l = r[0] * e[0], c = r[1] * e[1];
  return [l, c];
}
function nh(t, e, n, r) {
  var a, i = n.ratio, o = n.startOffsetWidth, s = n.startOffsetHeight, l = 0, c = 0, u = r.distX, d = r.distY, f = r.pinchScale, h = r.parentDistance, m = r.parentDist, v = r.parentScale, b = n.fixedDirection, w = [0, 1].map(function(T) {
    return nt(t[T] - b[T]);
  }), S = [0, 1].map(function(T) {
    var _ = w[T];
    return _ !== 0 && (_ = 2 / _), _;
  });
  if (m)
    l = m[0], c = m[1], e && (l ? c || (c = l / i) : l = c * i);
  else if (ya(f))
    l = (f - 1) * o, c = (f - 1) * s;
  else if (v)
    l = (v[0] - 1) * o, c = (v[1] - 1) * s;
  else if (h) {
    var C = o * w[0], k = s * w[1], M = Ue([C, k]);
    l = h / M * C * S[0], c = h / M * k * S[1];
  } else {
    var E = yn({ datas: n, distX: u, distY: d });
    E = S.map(function(T, _) {
      return E[_] * T;
    }), a = A(eh([o, s], E, i, t, e), 2), l = a[0], c = a[1];
  }
  return {
    // direction,
    // sizeDirection,
    distWidth: l,
    distHeight: c
  };
}
function Fs(t, e) {
  if (e) {
    if (t === "left")
      return { x: "0%", y: "50%" };
    if (t === "top")
      return { x: "50%", y: "50%" };
    if (t === "center")
      return { x: "50%", y: "50%" };
    if (t === "right")
      return { x: "100%", y: "50%" };
    if (t === "bottom")
      return { x: "50%", y: "100%" };
    var n = A(t.split(" "), 2), r = n[0], a = n[1], i = Fs(r || ""), o = Fs(a || ""), s = N(N({}, i), o), l = {
      x: "50%",
      y: "50%"
    };
    return s.x && (l.x = s.x), s.y && (l.y = s.y), s.value && (s.x && !s.y && (l.y = s.value), !s.x && s.y && (l.x = s.value)), l;
  }
  return t === "left" ? { x: "0%" } : t === "right" ? { x: "100%" } : t === "top" ? { y: "0%" } : t === "bottom" ? { y: "100%" } : t ? t === "center" ? { value: "50%" } : { value: t } : {};
}
function Bl(t, e, n) {
  var r = Fs(t, !0), a = r.x, i = r.y;
  return [
    Ht(a, e) || 0,
    Ht(i, n) || 0
  ];
}
function py(t, e, n) {
  var r = t.map(function(i) {
    return bt(i, e);
  }), a = r.map(function(i) {
    return Da(i, n);
  });
  return {
    prev: r,
    next: a,
    result: a.map(function(i) {
      return Gt(i, e);
    })
  };
}
function rh(t, e) {
  return t.length === e.length && t.every(function(n, r) {
    var a = e[r], i = re(n), o = re(a);
    return i && o ? rh(n, a) : !i && !o ? n === a : !1;
  });
}
function _r(t, e, n, r, a) {
  var i = t._store, o = i[e];
  if (!(e in i))
    if (a != null)
      i[e] = a, o = a;
    else
      return i[e] = n, n;
  return o === n || r(o) === r(n) ? o : (i[e] = n, n);
}
function Te(t) {
  return t >= 0 ? 1 : -1;
}
function nt(t) {
  return Math.abs(t);
}
function Uo(t, e) {
  return O0(t).map(function(n) {
    return e(n);
  });
}
function ah(t) {
  return ya(t) ? {
    top: t,
    left: t,
    right: t,
    bottom: t
  } : {
    left: t.left || 0,
    top: t.top || 0,
    right: t.right || 0,
    bottom: t.bottom || 0
  };
}
var hy = Ra("pinchable", {
  props: [
    "pinchable"
  ],
  events: [
    "pinchStart",
    "pinch",
    "pinchEnd",
    "pinchGroupStart",
    "pinchGroup",
    "pinchGroupEnd"
  ],
  dragStart: function() {
    return !0;
  },
  pinchStart: function(t, e) {
    var n = e.datas, r = e.targets, a = e.angle, i = e.originalDatas, o = t.props, s = o.pinchable, l = o.ables;
    if (!s)
      return !1;
    var c = "onPinch".concat(r ? "Group" : "", "Start"), u = "drag".concat(r ? "Group" : "", "ControlStart"), d = (s === !0 ? t.controlAbles : l.filter(function(v) {
      return s.indexOf(v.name) > -1;
    })).filter(function(v) {
      return v.canPinch && v[u];
    }), f = Nt(t, e, {});
    r && (f.targets = r);
    var h = ft(t, c, f);
    n.isPinch = h !== !1, n.ables = d;
    var m = n.isPinch;
    return m ? (d.forEach(function(v) {
      if (i[v.name] = i[v.name] || {}, !!v[u]) {
        var b = N(N({}, e), { datas: i[v.name], parentRotate: a, isPinch: !0 });
        v[u](t, b);
      }
    }), t.state.snapRenderInfo = {
      request: e.isRequest,
      direction: [0, 0]
    }, m) : !1;
  },
  pinch: function(t, e) {
    var n = e.datas, r = e.scale, a = e.distance, i = e.originalDatas, o = e.inputEvent, s = e.targets, l = e.angle;
    if (n.isPinch) {
      var c = a * (1 - 1 / r), u = Nt(t, e, {});
      s && (u.targets = s);
      var d = "onPinch".concat(s ? "Group" : "");
      ft(t, d, u);
      var f = n.ables, h = "drag".concat(s ? "Group" : "", "Control");
      return f.forEach(function(m) {
        m[h] && m[h](t, N(N({}, e), { datas: i[m.name], inputEvent: o, resolveMatrix: !0, pinchScale: r, parentDistance: c, parentRotate: l, isPinch: !0 }));
      }), u;
    }
  },
  pinchEnd: function(t, e) {
    var n = e.datas, r = e.isPinch, a = e.inputEvent, i = e.targets, o = e.originalDatas;
    if (n.isPinch) {
      var s = "onPinch".concat(i ? "Group" : "", "End"), l = ze(t, e, { isDrag: r });
      i && (l.targets = i), ft(t, s, l);
      var c = n.ables, u = "drag".concat(i ? "Group" : "", "ControlEnd");
      return c.forEach(function(d) {
        d[u] && d[u](t, N(N({}, e), { isDrag: r, datas: o[d.name], inputEvent: a, isPinch: !0 }));
      }), r;
    }
  },
  pinchGroupStart: function(t, e) {
    return this.pinchStart(t, N(N({}, e), { targets: t.props.targets }));
  },
  pinchGroup: function(t, e) {
    return this.pinch(t, N(N({}, e), { targets: t.props.targets }));
  },
  pinchGroupEnd: function(t, e) {
    return this.pinchEnd(t, N(N({}, e), { targets: t.props.targets }));
  }
}), td = Ll("scalable"), gy = {
  name: "scalable",
  ableGroup: "size",
  canPinch: !0,
  props: [
    "scalable",
    "throttleScale",
    "renderDirections",
    "keepRatio",
    "edge",
    "displayAroundControls"
  ],
  events: [
    "scaleStart",
    "beforeScale",
    "scale",
    "scaleEnd",
    "scaleGroupStart",
    "beforeScaleGroup",
    "scaleGroup",
    "scaleGroupEnd"
  ],
  render: kp("scalable"),
  dragControlCondition: td,
  viewClassName: Al("scalable"),
  dragControlStart: function(t, e) {
    var n = e.datas, r = e.isPinch, a = e.inputEvent, i = e.parentDirection, o = Up(i, r, a, n), s = t.state, l = s.width, c = s.height, u = s.targetTransform, d = s.target, f = s.pos1, h = s.pos2, m = s.pos4;
    if (!o || !d)
      return !1;
    r || hr(t, e), n.datas = {}, n.transform = u, n.prevDist = [1, 1], n.direction = o, n.startOffsetWidth = l, n.startOffsetHeight = c, n.startValue = [1, 1];
    var v = !o[0] && !o[1] || o[0] || !o[1];
    ao(t, e, "scale"), n.isWidth = v;
    function b(E) {
      n.ratio = E && isFinite(E) ? E : 0;
    }
    n.startPositions = Ze(t.state);
    function w(E) {
      var T = Ap(n.startPositions, E);
      n.fixedDirection = T.fixedDirection, n.fixedPosition = T.fixedPosition, n.fixedOffset = T.fixedOffset;
    }
    n.setFixedDirection = w, b(xn(f, h) / xn(h, m)), w([-o[0], -o[1]]);
    var S = function(E) {
      n.minScaleSize = E;
    }, C = function(E) {
      n.maxScaleSize = E;
    };
    S([-1 / 0, -1 / 0]), C([1 / 0, 1 / 0]);
    var k = Nt(t, e, N(N({ direction: o, set: function(E) {
      n.startValue = E;
    }, setRatio: b, setFixedDirection: w, setMinScaleSize: S, setMaxScaleSize: C }, ro(t, e)), { dragStart: De.dragStart(t, new Nr().dragStart([0, 0], e)) })), M = ft(t, "onScaleStart", k);
    return n.startFixedDirection = n.fixedDirection, M !== !1 && (n.isScale = !0, t.state.snapRenderInfo = {
      request: e.isRequest,
      direction: o
    }), n.isScale ? k : !1;
  },
  dragControl: function(t, e) {
    eo(t, e, "scale");
    var n = e.datas, r = e.parentKeepRatio, a = e.parentFlag, i = e.isPinch, o = e.dragClient, s = e.isRequest, l = e.useSnap, c = e.resolveMatrix, u = n.prevDist, d = n.direction, f = n.startOffsetWidth, h = n.startOffsetHeight, m = n.isScale, v = n.startValue, b = n.isWidth, w = n.ratio;
    if (!m)
      return !1;
    var S = t.props, C = S.throttleScale, k = S.parentMoveable, M = d;
    !d[0] && !d[1] && (M = [1, 1]);
    var E = w && (r ?? S.keepRatio) || !1, T = t.state, _ = [
      v[0],
      v[1]
    ];
    function R() {
      var it = nh(M, E, n, e), dt = it.distWidth, Ot = it.distHeight, Q = f ? (f + dt) / f : 1, ot = h ? (h + Ot) / h : 1;
      v[0] || (_[0] = dt / f), v[1] || (_[1] = Ot / h);
      var gt = (M[0] || E ? Q : 1) * _[0], Dt = (M[1] || E ? ot : 1) * _[1];
      return gt === 0 && (gt = Te(u[0]) * di), Dt === 0 && (Dt = Te(u[1]) * di), [gt, Dt];
    }
    var j = R();
    if (!i && t.props.groupable) {
      var y = T.snapRenderInfo || {}, I = y.direction;
      re(I) && (I[0] || I[1]) && (T.snapRenderInfo = { direction: d, request: e.isRequest });
    }
    ft(t, "onBeforeScale", Nt(t, e, {
      scale: j,
      setFixedDirection: function(it) {
        return n.setFixedDirection(it), j = R(), j;
      },
      startFixedDirection: n.startFixedDirection,
      setScale: function(it) {
        j = it;
      }
    }, !0));
    var P = [
      j[0] / _[0],
      j[1] / _[1]
    ], L = o, G = [0, 0], q = Te(P[0] * P[1]), z = !o && !a && i;
    if (z || c ? L = Ml(t, n.targetAllTransform, [0, 0], [0, 0], n) : o || (L = n.fixedPosition), i || (G = Xb(t, P, d, !l && s, n)), E) {
      M[0] && M[1] && G[0] && G[1] && (Math.abs(G[0] * f) > Math.abs(G[1] * h) ? G[1] = 0 : G[0] = 0);
      var F = !G[0] && !G[1];
      if (F && (b ? P[0] = _t(P[0] * _[0], C) / _[0] : P[1] = _t(P[1] * _[1], C) / _[1]), M[0] && !M[1] || G[0] && !G[1] || F && b) {
        P[0] += G[0];
        var Y = f * P[0] * _[0] / w;
        P[1] = Te(q * P[0]) * nt(Y / h / _[1]);
      } else if (!M[0] && M[1] || !G[0] && G[1] || F && !b) {
        P[1] += G[1];
        var W = h * P[1] * _[1] * w;
        P[0] = Te(q * P[1]) * nt(W / f / _[0]);
      }
    } else
      P[0] += G[0], P[1] += G[1], G[0] || (P[0] = _t(P[0] * _[0], C) / _[0]), G[1] || (P[1] = _t(P[1] * _[1], C) / _[1]);
    P[0] === 0 && (P[0] = Te(u[0]) * di), P[1] === 0 && (P[1] = Te(u[1]) * di), j = Ub(P, [_[0], _[1]]);
    var V = [
      f,
      h
    ], J = [
      f * j[0],
      h * j[1]
    ];
    J = hl(J, n.minScaleSize, n.maxScaleSize, E ? w : !1), j = Uo(2, function(it) {
      return V[it] ? J[it] / V[it] : J[it];
    }), P = Uo(2, function(it) {
      return j[it] / _[it];
    });
    var Z = Uo(2, function(it) {
      return u[it] ? P[it] / u[it] : P[it];
    }), rt = "scale(".concat(P.join(", "), ")"), tt = "scale(".concat(j.join(", "), ")"), et = no(n, tt, rt), ut = !v[0] || !v[1], pt = Xx(t, ut ? tt : rt, n.fixedDirection, L, n.fixedOffset, n, ut), wt = z ? pt : bt(pt, n.prevInverseDist || [0, 0]);
    if (n.prevDist = P, n.prevInverseDist = pt, j[0] === u[0] && j[1] === u[1] && wt.every(function(it) {
      return !it;
    }) && !k && !z)
      return !1;
    var Ct = Nt(t, e, N({ offsetWidth: f, offsetHeight: h, direction: d, scale: j, dist: P, delta: Z, isPinch: !!i }, xp(t, et, wt, i, e)));
    return ft(t, "onScale", Ct), Ct;
  },
  dragControlEnd: function(t, e) {
    var n = e.datas;
    if (!n.isScale)
      return !1;
    n.isScale = !1;
    var r = ze(t, e, {});
    return ft(t, "onScaleEnd", r), r;
  },
  dragGroupControlCondition: td,
  dragGroupControlStart: function(t, e) {
    var n = e.datas, r = this.dragControlStart(t, e);
    if (!r)
      return !1;
    var a = ln(t, "resizable", e);
    n.moveableScale = t.scale;
    var i = Pn(t, this, "dragControlStart", e, function(c, u) {
      return Wi(t, c, n, u);
    }), o = function(c) {
      r.setFixedDirection(c), i.forEach(function(u, d) {
        u.setFixedDirection(c), Wi(t, u.moveable, n, a[d]);
      });
    };
    n.setFixedDirection = o;
    var s = N(N({}, r), { targets: t.props.targets, events: i, setFixedDirection: o }), l = ft(t, "onScaleGroupStart", s);
    return n.isScale = l !== !1, n.isScale ? s : !1;
  },
  dragGroupControl: function(t, e) {
    var n = e.datas;
    if (n.isScale) {
      co(t, "onBeforeScale", function(u) {
        ft(t, "onBeforeScaleGroup", Nt(t, e, N(N({}, u), { targets: t.props.targets }), !0));
      });
      var r = this.dragControl(t, e);
      if (r) {
        var a = r.dist, i = n.moveableScale;
        t.scale = [
          a[0] * i[0],
          a[1] * i[1]
        ];
        var o = t.props.keepRatio, s = n.fixedPosition, l = Pn(t, this, "dragControl", e, function(u, d) {
          var f = A(Me(Ta(t.rotation / 180 * Math.PI, 3), [
            d.datas.originalX * a[0],
            d.datas.originalY * a[1],
            1
          ], 3), 2), h = f[0], m = f[1];
          return N(N({}, d), {
            parentDist: null,
            parentScale: a,
            parentKeepRatio: o,
            // recalculate child fixed position for parent group's dragging.
            dragClient: Gt(s, [h, m])
          });
        }), c = N({ targets: t.props.targets, events: l }, r);
        return ft(t, "onScaleGroup", c), c;
      }
    }
  },
  dragGroupControlEnd: function(t, e) {
    var n = e.isDrag, r = e.datas;
    if (r.isScale) {
      this.dragControlEnd(t, e);
      var a = Pn(t, this, "dragControlEnd", e), i = ze(t, e, {
        targets: t.props.targets,
        events: a
      });
      return ft(t, "onScaleGroupEnd", i), n;
    }
  },
  /**
       * @method Moveable.Scalable#request
       * @param {Moveable.Scalable.ScalableRequestParam} e - the Scalable's request parameter
       * @return {Moveable.Requester} Moveable Requester
       * @example
  
       * // Instantly Request (requestStart - request - requestEnd)
       * moveable.request("scalable", { deltaWidth: 10, deltaHeight: 10 }, true);
       *
       * // requestStart
       * const requester = moveable.request("scalable");
       *
       * // request
       * requester.request({ deltaWidth: 10, deltaHeight: 10 });
       * requester.request({ deltaWidth: 10, deltaHeight: 10 });
       * requester.request({ deltaWidth: 10, deltaHeight: 10 });
       *
       * // requestEnd
       * requester.requestEnd();
       */
  request: function() {
    var t = {}, e = 0, n = 0, r = !1;
    return {
      isControl: !0,
      requestStart: function(a) {
        return r = a.useSnap, {
          datas: t,
          parentDirection: a.direction || [1, 1],
          useSnap: r
        };
      },
      request: function(a) {
        return e += a.deltaWidth, n += a.deltaHeight, {
          datas: t,
          parentDist: [e, n],
          parentKeepRatio: a.keepRatio,
          useSnap: r
        };
      },
      requestEnd: function() {
        return { datas: t, isDrag: !0, useSnap: r };
      }
    };
  }
};
function Ln(t, e) {
  return t.map(function(n, r) {
    return Li(n, e[r], 1, 2);
  });
}
function ed(t, e, n) {
  var r = ae(t, e), a = ae(t, n), i = a - r;
  return i >= 0 ? i : i + 2 * Math.PI;
}
function vy(t, e) {
  var n = ed(t[0], t[1], t[2]), r = ed(e[0], e[1], e[2]), a = Math.PI;
  return !(n >= a && r <= a || n <= a && r >= a);
}
var my = {
  name: "warpable",
  ableGroup: "size",
  props: [
    "warpable",
    "renderDirections",
    "edge",
    "displayAroundControls"
  ],
  events: [
    "warpStart",
    "warp",
    "warpEnd"
  ],
  viewClassName: Al("warpable"),
  render: function(t, e) {
    var n = t.props, r = n.resizable, a = n.scalable, i = n.warpable, o = n.zoom;
    if (r || a || !i)
      return [];
    var s = t.state, l = s.pos1, c = s.pos2, u = s.pos3, d = s.pos4, f = Ln(l, c), h = Ln(c, l), m = Ln(l, u), v = Ln(u, l), b = Ln(u, d), w = Ln(d, u), S = Ln(c, d), C = Ln(d, c);
    return st([
      e.createElement("div", { className: mt("line"), key: "middeLine1", style: aa(f, b, o) }),
      e.createElement("div", { className: mt("line"), key: "middeLine2", style: aa(h, w, o) }),
      e.createElement("div", { className: mt("line"), key: "middeLine3", style: aa(m, S, o) }),
      e.createElement("div", { className: mt("line"), key: "middeLine4", style: aa(v, C, o) })
    ], A(Ep(t, "warpable", e)), !1);
  },
  dragControlCondition: function(t, e) {
    if (e.isRequest)
      return !1;
    var n = e.inputEvent.target;
    return de(n, mt("direction")) && de(n, mt("warpable"));
  },
  dragControlStart: function(t, e) {
    var n = e.datas, r = e.inputEvent, a = t.props.target, i = r.target, o = Zp(i, n);
    if (!o || !a)
      return !1;
    var s = t.state, l = s.transformOrigin, c = s.is3d, u = s.targetTransform, d = s.targetMatrix, f = s.width, h = s.height, m = s.left, v = s.top;
    n.datas = {}, n.targetTransform = u, n.warpTargetMatrix = c ? d : un(d, 3, 4), n.targetInverseMatrix = Jf(cn(n.warpTargetMatrix, 4), 3, 4), n.direction = o, n.left = m, n.top = v, n.poses = [
      [0, 0],
      [f, 0],
      [0, h],
      [f, h]
    ].map(function(S) {
      return bt(S, l);
    }), n.nextPoses = n.poses.map(function(S) {
      var C = A(S, 2), k = C[0], M = C[1];
      return Me(n.warpTargetMatrix, [k, M, 0, 1], 4);
    }), n.startValue = Ut(4), n.prevMatrix = Ut(4), n.absolutePoses = Ze(s), n.posIndexes = mp(o), hr(t, e), ao(t, e, "matrix3d"), s.snapRenderInfo = {
      request: e.isRequest,
      direction: o
    };
    var b = Nt(t, e, N({ set: function(S) {
      n.startValue = S;
    } }, ro(t, e))), w = ft(t, "onWarpStart", b);
    return w !== !1 && (n.isWarp = !0), n.isWarp;
  },
  dragControl: function(t, e) {
    var n = e.datas, r = e.isRequest, a = e.distX, i = e.distY, o = n.targetInverseMatrix, s = n.prevMatrix, l = n.isWarp, c = n.startValue, u = n.poses, d = n.posIndexes, f = n.absolutePoses;
    if (!l)
      return !1;
    if (eo(t, e, "matrix3d"), Hr(t, "warpable")) {
      var h = d.map(function(R) {
        return f[R];
      });
      h.length > 1 && h.push([
        (h[0][0] + h[1][0]) / 2,
        (h[0][1] + h[1][1]) / 2
      ]);
      var m = so(t, r, {
        horizontal: h.map(function(R) {
          return R[1] + i;
        }),
        vertical: h.map(function(R) {
          return R[0] + a;
        })
      }), v = m.horizontal, b = m.vertical;
      i -= v.offset, a -= b.offset;
    }
    var w = yn({ datas: n, distX: a, distY: i }, !0), S = n.nextPoses.slice();
    if (d.forEach(function(R) {
      S[R] = Gt(S[R], w);
    }), !Ox.every(function(R) {
      return vy(R.map(function(j) {
        return u[j];
      }), R.map(function(j) {
        return S[j];
      }));
    }))
      return !1;
    var C = xl(u[0], u[2], u[1], u[3], S[0], S[2], S[1], S[3]);
    if (!C.length)
      return !1;
    var k = Xt(o, C, 4), M = gp(n, k, !0), E = Xt(cn(s, 4), M, 4);
    n.prevMatrix = M;
    var T = Xt(c, M, 4), _ = no(n, "matrix3d(".concat(T.join(", "), ")"), "matrix3d(".concat(M.join(", "), ")"));
    return El(e, _), ft(t, "onWarp", Nt(t, e, N({ delta: E, matrix: T, dist: M, multiply: Xt, transform: _ }, _e({
      transform: _
    }, e)))), !0;
  },
  dragControlEnd: function(t, e) {
    var n = e.datas, r = e.isDrag;
    return n.isWarp ? (n.isWarp = !1, ft(t, "onWarpEnd", ze(t, e, {})), r) : !1;
  }
}, xy = /* @__PURE__ */ mt("area-pieces"), mi = /* @__PURE__ */ mt("area-piece"), ih = /* @__PURE__ */ mt("avoid"), by = mt("view-dragging");
function Zo(t) {
  var e = t.areaElement;
  if (e) {
    var n = t.state, r = n.width, a = n.height;
    Uf(e, ih), e.style.cssText += "left: 0px; top: 0px; width: ".concat(r, "px; height: ").concat(a, "px");
  }
}
function nd(t) {
  return t.createElement(
    "div",
    { key: "area_pieces", className: xy },
    t.createElement("div", { className: mi }),
    t.createElement("div", { className: mi }),
    t.createElement("div", { className: mi }),
    t.createElement("div", { className: mi })
  );
}
var oh = {
  name: "dragArea",
  props: [
    "dragArea",
    "passDragArea"
  ],
  events: [
    "click",
    "clickGroup"
  ],
  render: function(t, e) {
    var n = t.props, r = n.target, a = n.dragArea, i = n.groupable, o = n.passDragArea, s = t.getState(), l = s.width, c = s.height, u = s.renderPoses, d = o ? mt("area", "pass") : mt("area");
    if (i)
      return [
        e.createElement("div", { key: "area", ref: Wn(t, "areaElement"), className: d }),
        nd(e)
      ];
    if (!r || !a)
      return [];
    var f = xl([0, 0], [l, 0], [0, c], [l, c], u[0], u[1], u[2], u[3]), h = f.length ? lo(f, !0) : "none";
    return [
      e.createElement("div", { key: "area", ref: Wn(t, "areaElement"), className: d, style: {
        top: "0px",
        left: "0px",
        width: "".concat(l, "px"),
        height: "".concat(c, "px"),
        transformOrigin: "0 0",
        transform: h
      } }),
      nd(e)
    ];
  },
  dragStart: function(t, e) {
    var n = e.datas, r = e.clientX, a = e.clientY, i = e.inputEvent;
    if (!i)
      return !1;
    n.isDragArea = !1;
    var o = t.areaElement, s = t.state, l = s.moveableClientRect, c = s.renderPoses, u = s.rootMatrix, d = s.is3d, f = l.left, h = l.top, m = Ke(c), v = m.left, b = m.top, w = m.width, S = m.height, C = d ? 4 : 3, k = A(Lr(u, [r - f, a - h], C), 2), M = k[0], E = k[1];
    M -= v, E -= b;
    var T = [
      { left: v, top: b, width: w, height: E - 10 },
      { left: v, top: b, width: M - 10, height: S },
      { left: v, top: b + E + 10, width: w, height: S - E - 10 },
      { left: v + M + 10, top: b, width: w - M - 10, height: S }
    ], _ = [].slice.call(o.nextElementSibling.children);
    T.forEach(function(R, j) {
      _[j].style.cssText = "left: ".concat(R.left, "px;top: ").concat(R.top, "px; width: ").concat(R.width, "px; height: ").concat(R.height, "px;");
    }), gl(o, ih), s.disableNativeEvent = !0;
  },
  drag: function(t, e) {
    var n = e.datas, r = e.inputEvent;
    if (this.enableNativeEvent(t), !r)
      return !1;
    n.isDragArea || (n.isDragArea = !0, Zo(t));
  },
  dragEnd: function(t, e) {
    this.enableNativeEvent(t);
    var n = e.inputEvent, r = e.datas;
    if (!n)
      return !1;
    r.isDragArea || Zo(t);
  },
  dragGroupStart: function(t, e) {
    return this.dragStart(t, e);
  },
  dragGroup: function(t, e) {
    return this.drag(t, e);
  },
  dragGroupEnd: function(t, e) {
    return this.dragEnd(t, e);
  },
  unset: function(t) {
    Zo(t), t.state.disableNativeEvent = !1;
  },
  enableNativeEvent: function(t) {
    var e = t.state;
    e.disableNativeEvent && qf(function() {
      e.disableNativeEvent = !1;
    });
  }
}, yy = Ra("origin", {
  props: ["origin", "svgOrigin"],
  render: function(t, e) {
    var n = t.props, r = n.zoom, a = n.svgOrigin, i = n.groupable, o = t.getState(), s = o.beforeOrigin, l = o.rotation, c = o.svg, u = o.allMatrix, d = o.is3d, f = o.left, h = o.top, m = o.offsetWidth, v = o.offsetHeight, b;
    if (!i && c && a) {
      var w = A(Bl(a, m, v), 2), S = w[0], C = w[1], k = d ? 4 : 3, M = te(u, [S, C], k);
      b = Vi(l, r, bt(M, [f, h]));
    } else
      b = Vi(l, r, s);
    return [
      e.createElement("div", { className: mt("control", "origin"), style: b, key: "beforeOrigin" })
    ];
  }
});
function wy(t) {
  var e = t.scrollContainer;
  return [
    e.scrollLeft,
    e.scrollTop
  ];
}
var Sy = {
  name: "scrollable",
  canPinch: !0,
  props: [
    "scrollable",
    "scrollContainer",
    "scrollThreshold",
    "scrollThrottleTime",
    "getScrollPosition",
    "scrollOptions"
  ],
  events: [
    "scroll",
    "scrollGroup"
  ],
  dragRelation: "strong",
  dragStart: function(t, e) {
    var n = t.props, r = n.scrollContainer, a = r === void 0 ? t.getContainer() : r, i = n.scrollOptions, o = new rp(), s = bn(a, !0);
    e.datas.dragScroll = o, t.state.dragScroll = o;
    var l = e.isControl ? "controlGesto" : "targetGesto", c = e.targets;
    o.on("scroll", function(u) {
      var d = u.container, f = u.direction, h = Nt(t, e, {
        scrollContainer: d,
        direction: f
      }), m = c ? "onScrollGroup" : "onScroll";
      c && (h.targets = c), ft(t, m, h);
    }).on("move", function(u) {
      var d = u.offsetX, f = u.offsetY, h = u.inputEvent;
      t[l].scrollBy(d, f, h.inputEvent, !1);
    }).on("scrollDrag", function(u) {
      var d = u.next;
      d(t[l].getCurrentEvent());
    }), o.dragStart(e, N({ container: s }, i));
  },
  checkScroll: function(t, e) {
    var n = e.datas.dragScroll;
    if (n) {
      var r = t.props, a = r.scrollContainer, i = a === void 0 ? t.getContainer() : a, o = r.scrollThreshold, s = o === void 0 ? 0 : o, l = r.scrollThrottleTime, c = l === void 0 ? 0 : l, u = r.getScrollPosition, d = u === void 0 ? wy : u, f = r.scrollOptions;
      return n.drag(e, N({ container: i, threshold: s, throttleTime: c, getScrollPosition: function(h) {
        return d({ scrollContainer: h.container, direction: h.direction });
      } }, f)), !0;
    }
  },
  drag: function(t, e) {
    return this.checkScroll(t, e);
  },
  dragEnd: function(t, e) {
    e.datas.dragScroll.dragEnd(), e.datas.dragScroll = null;
  },
  dragControlStart: function(t, e) {
    return this.dragStart(t, N(N({}, e), { isControl: !0 }));
  },
  dragControl: function(t, e) {
    return this.drag(t, e);
  },
  dragControlEnd: function(t, e) {
    return this.dragEnd(t, e);
  },
  dragGroupStart: function(t, e) {
    return this.dragStart(t, N(N({}, e), { targets: t.props.targets }));
  },
  dragGroup: function(t, e) {
    return this.drag(t, N(N({}, e), { targets: t.props.targets }));
  },
  dragGroupEnd: function(t, e) {
    return this.dragEnd(t, N(N({}, e), { targets: t.props.targets }));
  },
  dragGroupControlStart: function(t, e) {
    return this.dragStart(t, N(N({}, e), { targets: t.props.targets, isControl: !0 }));
  },
  dragGroupControl: function(t, e) {
    return this.drag(t, N(N({}, e), { targets: t.props.targets }));
  },
  dragGroupControEnd: function(t, e) {
    return this.dragEnd(t, N(N({}, e), { targets: t.props.targets }));
  },
  unset: function(t) {
    var e, n = t.state;
    (e = n.dragScroll) === null || e === void 0 || e.dragEnd(), n.dragScroll = null;
  }
}, sh = {
  name: "",
  props: [
    "target",
    "dragTargetSelf",
    "dragTarget",
    "dragContainer",
    "container",
    "warpSelf",
    "rootContainer",
    "useResizeObserver",
    "useMutationObserver",
    "zoom",
    "dragFocusedInput",
    "transformOrigin",
    "ables",
    "className",
    "pinchThreshold",
    "pinchOutside",
    "triggerAblesSimultaneously",
    "checkInput",
    "cspNonce",
    "translateZ",
    "hideDefaultLines",
    "props",
    "flushSync",
    "stopPropagation",
    "preventClickEventOnDrag",
    "preventClickDefault",
    "viewContainer",
    "persistData",
    "useAccuratePosition",
    "firstRenderState",
    "linePadding",
    "controlPadding",
    "preventDefault",
    "preventRightClick",
    "preventWheelClick",
    "requestStyles"
  ],
  events: [
    "changeTargets"
  ]
}, Cy = Ra("padding", {
  props: ["padding"],
  render: function(t, e) {
    var n = t.props;
    if (n.dragArea)
      return [];
    var r = ah(n.padding || {}), a = r.left, i = r.top, o = r.right, s = r.bottom, l = t.getState(), c = l.renderPoses, u = l.pos1, d = l.pos2, f = l.pos3, h = l.pos4, m = [u, d, f, h], v = [];
    return a > 0 && v.push([0, 2]), i > 0 && v.push([0, 1]), o > 0 && v.push([1, 3]), s > 0 && v.push([2, 3]), v.map(function(b, w) {
      var S = A(b, 2), C = S[0], k = S[1], M = m[C], E = m[k], T = c[C], _ = c[k], R = xl([0, 0], [100, 0], [0, 100], [100, 100], M, E, T, _);
      if (R.length)
        return e.createElement("div", { key: "padding".concat(w), className: mt("padding"), style: {
          transform: lo(R, !0)
        } });
    });
  }
}), rd = ["nw", "ne", "se", "sw"];
function xi(t, e) {
  var n = t[0] + t[1], r = n > e ? e / n : 1;
  return t[0] *= r, t[1] = e - t[1] * r, t;
}
var ky = [1, 2, 5, 6], Ey = [0, 3, 4, 7], nr = [1, -1, -1, 1], rr = [1, 1, -1, -1];
function Fl(t, e, n, r, a, i, o, s) {
  a === void 0 && (a = 0), i === void 0 && (i = 0), o === void 0 && (o = n), s === void 0 && (s = r);
  var l = [], c = !1, u = t.filter(function(f) {
    return !f.virtual;
  }), d = u.map(function(f) {
    var h = f.horizontal, m = f.vertical, v = f.pos;
    if (m && !c && (c = !0, l.push("/")), c) {
      var b = Math.max(0, m === 1 ? v[1] - i : s - v[1]);
      return l.push(an(b, r, e)), b;
    } else {
      var b = Math.max(0, h === 1 ? v[0] - a : o - v[0]);
      return l.push(an(b, n, e)), b;
    }
  });
  return {
    radiusPoses: u,
    styles: l,
    raws: d
  };
}
function lh(t) {
  for (var e = [0, 0], n = [0, 0], r = t.length, a = 0; a < r; ++a) {
    var i = t[a];
    i.sub && (i.horizontal && (e[1] === 0 && (e[0] = a), e[1] = a - e[0] + 1, n[0] = a + 1), i.vertical && (n[1] === 0 && (n[0] = a), n[1] = a - n[0] + 1));
  }
  return {
    horizontalRange: e,
    verticalRange: n
  };
}
function ch(t, e, n, r, a, i, o) {
  var s, l, c, u;
  i === void 0 && (i = [0, 0]), o === void 0 && (o = !1);
  var d = t.indexOf("/"), f = (d > -1 ? t.slice(0, d) : t).length, h = t.slice(0, f), m = t.slice(f + 1), v = h.length, b = m.length, w = b > 0, S = A(h, 4), C = S[0], k = C === void 0 ? "0px" : C, M = S[1], E = M === void 0 ? k : M, T = S[2], _ = T === void 0 ? k : T, R = S[3], j = R === void 0 ? E : R, y = A(m, 4), I = y[0], P = I === void 0 ? k : I, L = y[1], G = L === void 0 ? w ? P : E : L, q = y[2], z = q === void 0 ? w ? P : _ : q, F = y[3], Y = F === void 0 ? w ? G : j : F, W = [k, E, _, j].map(function(et) {
    return Ht(et, e);
  }), V = [P, G, z, Y].map(function(et) {
    return Ht(et, n);
  }), J = W.slice(), Z = V.slice();
  s = A(xi([J[0], J[1]], e), 2), J[0] = s[0], J[1] = s[1], l = A(xi([J[3], J[2]], e), 2), J[3] = l[0], J[2] = l[1], c = A(xi([Z[0], Z[3]], n), 2), Z[0] = c[0], Z[3] = c[1], u = A(xi([Z[1], Z[2]], n), 2), Z[1] = u[0], Z[2] = u[1];
  var rt = o ? J : J.slice(0, Math.max(i[0], v)), tt = o ? Z : Z.slice(0, Math.max(i[1], b));
  return st(st([], A(rt.map(function(et, ut) {
    var pt = rd[ut];
    return {
      virtual: ut >= v,
      horizontal: nr[ut],
      vertical: 0,
      pos: [r + et, a + (rr[ut] === -1 ? n : 0)],
      sub: !0,
      raw: W[ut],
      direction: pt
    };
  })), !1), A(tt.map(function(et, ut) {
    var pt = rd[ut];
    return {
      virtual: ut >= b,
      horizontal: 0,
      vertical: rr[ut],
      pos: [r + (nr[ut] === -1 ? e : 0), a + et],
      sub: !0,
      raw: V[ut],
      direction: pt
    };
  })), !1);
}
function My(t, e, n, r, a) {
  a === void 0 && (a = e.length);
  var i = lh(t.slice(r)), o = i.horizontalRange, s = i.verticalRange, l = n - r, c = 0;
  if (l === 0)
    c = a;
  else if (l > 0 && l < o[1])
    c = o[1] - l;
  else if (l >= s[0])
    c = s[0] + s[1] - l;
  else
    return;
  t.splice(n, c), e.splice(n, c);
}
function Dy(t, e, n, r, a, i, o, s, l, c, u) {
  c === void 0 && (c = 0), u === void 0 && (u = 0);
  var d = lh(t.slice(n)), f = d.horizontalRange, h = d.verticalRange;
  if (r > -1)
    for (var m = nr[r] === 1 ? i - c : s - i, v = f[1]; v <= r; ++v) {
      var b = rr[v] === 1 ? u : l, w = 0;
      if (r === v ? w = i : v === 0 ? w = c + m : nr[v] === -1 && (w = s - (e[n][0] - c)), t.splice(n + v, 0, {
        horizontal: nr[v],
        vertical: 0,
        pos: [w, b]
      }), e.splice(n + v, 0, [w, b]), v === 0)
        break;
    }
  else if (a > -1) {
    var S = rr[a] === 1 ? o - u : l - o;
    if (f[1] === 0 && h[1] === 0) {
      var C = [
        c + S,
        u
      ];
      t.push({
        horizontal: nr[0],
        vertical: 0,
        pos: C
      }), e.push(C);
    }
    for (var k = h[0], v = h[1]; v <= a; ++v) {
      var w = nr[v] === 1 ? c : s, b = 0;
      if (a === v ? b = o : v === 0 ? b = u + S : rr[v] === 1 ? b = e[n + k][1] : rr[v] === -1 && (b = l - (e[n + k][1] - u)), t.push({
        horizontal: 0,
        vertical: rr[v],
        pos: [w, b]
      }), e.push([w, b]), v === 0)
        break;
    }
  }
}
function Ty(t, e) {
  e === void 0 && (e = t.map(function(a) {
    return a.raw;
  }));
  var n = t.map(function(a, i) {
    return a.horizontal ? e[i] : null;
  }).filter(function(a) {
    return a != null;
  }), r = t.map(function(a, i) {
    return a.vertical ? e[i] : null;
  }).filter(function(a) {
    return a != null;
  });
  return {
    horizontals: n,
    verticals: r
  };
}
var _y = [
  [0, -1, "n"],
  [1, 0, "e"]
], jy = [
  [-1, -1, "nw"],
  [0, -1, "n"],
  [1, -1, "ne"],
  [1, 0, "e"],
  [1, 1, "se"],
  [0, 1, "s"],
  [-1, 1, "sw"],
  [-1, 0, "w"]
];
function Gl(t, e, n) {
  var r = t.props.clipRelative, a = t.state, i = a.width, o = a.height, s = e, l = s.type, c = s.poses, u = l === "rect", d = l === "circle";
  if (l === "polygon")
    return n.map(function(E) {
      return "".concat(an(E[0], i, r), " ").concat(an(E[1], o, r));
    });
  if (u || l === "inset") {
    var f = n[1][1], h = n[3][0], m = n[7][0], v = n[5][1];
    if (u)
      return [
        f,
        h,
        v,
        m
      ].map(function(E) {
        return "".concat(E, "px");
      });
    var b = [f, i - h, o - v, m].map(function(E, T) {
      return an(E, T % 2 ? i : o, r);
    });
    if (n.length > 8) {
      var w = A(bt(n[4], n[0]), 2), S = w[0], C = w[1];
      b.push.apply(b, st(["round"], A(Fl(c.slice(8).map(function(E, T) {
        return N(N({}, E), { pos: n[T] });
      }), r, S, C, m, f, h, v).styles), !1));
    }
    return b;
  } else if (d || l === "ellipse") {
    var k = n[0], M = an(nt(n[1][1] - k[1]), d ? Math.sqrt((i * i + o * o) / 2) : o, r), b = d ? [M] : [an(nt(n[2][0] - k[0]), i, r), M];
    return b.push("at", an(k[0], i, r), an(k[1], o, r)), b;
  }
}
function qi(t, e, n, r) {
  var a = [r, (r + e) / 2, e], i = [t, (t + n) / 2, n];
  return jy.map(function(o) {
    var s = A(o, 3), l = s[0], c = s[1], u = s[2], d = a[l + 1], f = i[c + 1];
    return {
      vertical: nt(c),
      horizontal: nt(l),
      direction: u,
      pos: [d, f]
    };
  });
}
function uh(t) {
  var e = [1 / 0, -1 / 0], n = [1 / 0, -1 / 0];
  return t.forEach(function(r) {
    var a = r.pos;
    e[0] = Math.min(e[0], a[0]), e[1] = Math.max(e[1], a[0]), n[0] = Math.min(n[0], a[1]), n[1] = Math.max(n[1], a[1]);
  }), [
    nt(e[1] - e[0]),
    nt(n[1] - n[0])
  ];
}
function ad(t, e, n, r, a) {
  var i, o, s, l, c, u, d, f, h;
  if (t) {
    var m = a;
    if (!m) {
      var v = Ie(t), b = v("clipPath");
      m = b !== "none" ? b : v("clip");
    }
    if (!((!m || m === "none" || m === "auto") && (m = r, !m))) {
      var w = Kf(m), S = w.prefix, C = S === void 0 ? m : S, k = w.value, M = k === void 0 ? "" : k, E = C === "circle", T = " ";
      if (C === "polygon") {
        var _ = or(M || "0% 0%, 100% 0%, 100% 100%, 0% 100%");
        T = ",";
        var R = _.map(function(Pt) {
          var ht = A(Pt.split(" "), 2), Lt = ht[0], It = ht[1];
          return {
            vertical: 1,
            horizontal: 1,
            pos: [
              Ht(Lt, e),
              Ht(It, n)
            ]
          };
        }), j = fr(R.map(function(Pt) {
          return Pt.pos;
        }));
        return {
          type: C,
          clipText: m,
          poses: R,
          splitter: T,
          left: j.minX,
          right: j.maxX,
          top: j.minY,
          bottom: j.maxY
        };
      } else if (E || C === "ellipse") {
        var y = "", I = "", P = 0, L = 0, _ = Hn(M);
        if (E) {
          var G = "";
          i = A(_, 4), o = i[0], G = o === void 0 ? "50%" : o, s = i[2], y = s === void 0 ? "50%" : s, l = i[3], I = l === void 0 ? "50%" : l, P = Ht(G, Math.sqrt((e * e + n * n) / 2)), L = P;
        } else {
          var q = "", z = "";
          c = A(_, 5), u = c[0], q = u === void 0 ? "50%" : u, d = c[1], z = d === void 0 ? "50%" : d, f = c[3], y = f === void 0 ? "50%" : f, h = c[4], I = h === void 0 ? "50%" : h, P = Ht(q, e), L = Ht(z, n);
        }
        var F = [
          Ht(y, e),
          Ht(I, n)
        ], R = st([
          {
            vertical: 1,
            horizontal: 1,
            pos: F,
            direction: "nesw"
          }
        ], A(_y.slice(0, E ? 1 : 2).map(function(Lt) {
          return {
            vertical: nt(Lt[1]),
            horizontal: Lt[0],
            direction: Lt[2],
            sub: !0,
            pos: [
              F[0] + Lt[0] * P,
              F[1] + Lt[1] * L
            ]
          };
        })), !1);
        return {
          type: C,
          clipText: m,
          radiusX: P,
          radiusY: L,
          left: F[0] - P,
          top: F[1] - L,
          right: F[0] + P,
          bottom: F[1] + L,
          poses: R,
          splitter: T
        };
      } else if (C === "inset") {
        var _ = Hn(M || "0 0 0 0"), Y = _.indexOf("round"), W = (Y > -1 ? _.slice(0, Y) : _).length, V = _.slice(W + 1), J = A(_.slice(0, W), 4), Z = J[0], rt = J[1], tt = rt === void 0 ? Z : rt, et = J[2], ut = et === void 0 ? Z : et, pt = J[3], wt = pt === void 0 ? tt : pt, Ct = A([Z, ut].map(function(Lt) {
          return Ht(Lt, n);
        }), 2), it = Ct[0], dt = Ct[1], Ot = A([wt, tt].map(function(Lt) {
          return Ht(Lt, e);
        }), 2), Q = Ot[0], ot = Ot[1], gt = e - ot, Dt = n - dt, Tt = ch(V, gt - Q, Dt - it, Q, it), R = st(st([], A(qi(it, gt, Dt, Q)), !1), A(Tt), !1);
        return {
          type: "inset",
          clipText: m,
          poses: R,
          top: it,
          left: Q,
          right: gt,
          bottom: Dt,
          radius: V,
          splitter: T
        };
      } else if (C === "rect") {
        var _ = or(M || "0px, ".concat(e, "px, ").concat(n, "px, 0px"));
        T = ",";
        var kt = A(_.map(function(vt) {
          var Vt = cr(vt).value;
          return Vt;
        }), 4), At = kt[0], ot = kt[1], dt = kt[2], Q = kt[3], R = qi(At, ot, dt, Q);
        return {
          type: "rect",
          clipText: m,
          poses: R,
          top: At,
          right: ot,
          bottom: dt,
          left: Q,
          values: _,
          splitter: T
        };
      }
    }
  }
}
function Ry(t, e, n, r, a) {
  var i = t[e], o = i.direction, s = i.sub, l = t.map(function() {
    return [0, 0];
  }), c = o ? o.split("") : [];
  if (r && e < 8) {
    var u = c.filter(function(P) {
      return P === "w" || P === "e";
    }), d = c.filter(function(P) {
      return P === "n" || P === "s";
    }), f = u[0], h = d[0];
    l[e] = n;
    var m = A(uh(t), 2), v = m[0], b = m[1], w = v && b ? v / b : 0;
    if (w && a) {
      var S = (e + 4) % 8, C = t[S].pos, k = [0, 0];
      o.indexOf("w") > -1 ? k[0] = -1 : o.indexOf("e") > -1 && (k[0] = 1), o.indexOf("n") > -1 ? k[1] = -1 : o.indexOf("s") > -1 && (k[1] = 1);
      var M = eh([v, b], n, w, k, !0), E = v + M[0], T = b + M[1], _ = C[1], R = C[1], j = C[0], y = C[0];
      k[0] === -1 ? j = y - E : k[0] === 1 ? y = j + E : (j = j - E / 2, y = y + E / 2), k[1] === -1 ? _ = R - T : (k[1] === 1 || (_ = R - T / 2), R = _ + T);
      var I = qi(_, y, R, j);
      t.forEach(function(P, L) {
        l[L][0] = I[L].pos[0] - P.pos[0], l[L][1] = I[L].pos[1] - P.pos[1];
      });
    } else
      t.forEach(function(P, L) {
        var G = P.direction;
        G && (G.indexOf(f) > -1 && (l[L][0] = n[0]), G.indexOf(h) > -1 && (l[L][1] = n[1]));
      }), f && (l[1][0] = n[0] / 2, l[5][0] = n[0] / 2), h && (l[3][1] = n[1] / 2, l[7][1] = n[1] / 2);
  } else o && !s ? c.forEach(function(P) {
    var L = P === "n" || P === "s";
    t.forEach(function(G, q) {
      var z = G.direction, F = G.horizontal, Y = G.vertical;
      !z || z.indexOf(P) === -1 || (l[q] = [
        L || !F ? 0 : n[0],
        !L || !Y ? 0 : n[1]
      ]);
    });
  }) : l[e] = n;
  return l;
}
function Py(t, e) {
  var n = A(hp(t, e), 2), r = n[0], a = n[1], i = e.datas, o = i.clipPath, s = i.clipIndex, l = o, c = l.type, u = l.poses, d = l.splitter, f = u.map(function(S) {
    return S.pos;
  });
  if (c === "polygon")
    f.splice(s, 0, [r, a]);
  else if (c === "inset") {
    var h = ky.indexOf(s), m = Ey.indexOf(s), v = u.length;
    if (Dy(u, f, 8, h, m, r, a, f[4][0], f[4][1], f[0][0], f[0][1]), v === u.length)
      return;
  } else
    return;
  var b = Gl(t, o, f), w = "".concat(c, "(").concat(b.join(d), ")");
  ft(t, "onClip", Nt(t, e, N({ clipEventType: "added", clipType: c, poses: f, clipStyles: b, clipStyle: w, distX: 0, distY: 0 }, _e({
    clipPath: w
  }, e))));
}
function Iy(t, e) {
  var n = e.datas, r = n.clipPath, a = n.clipIndex, i = r, o = i.type, s = i.poses, l = i.splitter, c = s.map(function(h) {
    return h.pos;
  }), u = c.length;
  if (o === "polygon")
    s.splice(a, 1), c.splice(a, 1);
  else if (o === "inset") {
    if (a < 8 || (My(s, c, a, 8, u), u === s.length))
      return;
  } else
    return;
  var d = Gl(t, r, c), f = "".concat(o, "(").concat(d.join(l), ")");
  ft(t, "onClip", Nt(t, e, N({ clipEventType: "removed", clipType: o, poses: c, clipStyles: d, clipStyle: f, distX: 0, distY: 0 }, _e({
    clipPath: f
  }, e))));
}
var Ny = {
  name: "clippable",
  props: [
    "clippable",
    "defaultClipPath",
    "customClipPath",
    "keepRatio",
    "clipRelative",
    "clipArea",
    "dragWithClip",
    "clipTargetBounds",
    "clipVerticalGuidelines",
    "clipHorizontalGuidelines",
    "clipSnapThreshold"
  ],
  events: [
    "clipStart",
    "clip",
    "clipEnd"
  ],
  css: [
    `.control.clip-control {
background: #6d6;
cursor: pointer;
}
.control.clip-control.clip-radius {
background: #d66;
}
.line.clip-line {
background: #6e6;
cursor: move;
z-index: 1;
}
.clip-area {
position: absolute;
top: 0;
left: 0;
}
.clip-ellipse {
position: absolute;
cursor: move;
border: 1px solid #6d6;
border: var(--zoompx) solid #6d6;
border-radius: 50%;
transform-origin: 0px 0px;
}`,
    `:host {
--bounds-color: #d66;
}`,
    `.guideline {
pointer-events: none;
z-index: 2;
}`,
    `.line.guideline.bounds {
background: #d66;
background: var(--bounds-color);
}`
  ],
  render: function(t, e) {
    var n = t.props, r = n.customClipPath, a = n.defaultClipPath, i = n.clipArea, o = n.zoom, s = n.groupable, l = t.getState(), c = l.target, u = l.width, d = l.height, f = l.allMatrix, h = l.is3d, m = l.left, v = l.top, b = l.pos1, w = l.pos2, S = l.pos3, C = l.pos4, k = l.clipPathState, M = l.snapBoundInfos, E = l.rotation;
    if (!c || s)
      return [];
    var T = ad(c, u, d, a || "inset", k || r);
    if (!T)
      return [];
    var _ = h ? 4 : 3, R = T.type, j = T.poses, y = j.map(function(ot) {
      var gt = te(f, ot.pos, _);
      return [
        gt[0] - m,
        gt[1] - v
      ];
    }), I = [], P = [], L = R === "rect", G = R === "inset", q = R === "polygon";
    if (L || G || q) {
      var z = G ? y.slice(0, 8) : y;
      P = z.map(function(ot, gt) {
        var Dt = gt === 0 ? z[z.length - 1] : z[gt - 1], Tt = ae(Dt, ot), kt = Xp(Dt, ot);
        return e.createElement("div", { key: "clipLine".concat(gt), className: mt("line", "clip-line", "snap-control"), "data-clip-index": gt, style: {
          width: "".concat(kt, "px"),
          transform: "translate(".concat(Dt[0], "px, ").concat(Dt[1], "px) rotate(").concat(Tt, "rad) scaleY(").concat(o, ")")
        } });
      });
    }
    if (I = y.map(function(ot, gt) {
      return e.createElement("div", { key: "clipControl".concat(gt), className: mt("control", "clip-control", "snap-control"), "data-clip-index": gt, style: {
        transform: "translate(".concat(ot[0], "px, ").concat(ot[1], "px) rotate(").concat(E, "rad) scale(").concat(o, ")")
      } });
    }), G && I.push.apply(I, st([], A(y.slice(8).map(function(ot, gt) {
      return e.createElement("div", { key: "clipRadiusControl".concat(gt), className: mt("control", "clip-control", "clip-radius", "snap-control"), "data-clip-index": 8 + gt, style: {
        transform: "translate(".concat(ot[0], "px, ").concat(ot[1], "px) rotate(").concat(E, "rad) scale(").concat(o, ")")
      } });
    })), !1)), R === "circle" || R === "ellipse") {
      var F = T.left, Y = T.top, W = T.radiusX, V = T.radiusY, J = A(bt(te(f, [F, Y], _), te(f, [0, 0], _)), 2), Z = J[0], rt = J[1], tt = "none";
      if (!i) {
        for (var et = Math.max(10, W / 5, V / 5), ut = [], pt = 0; pt <= et; ++pt) {
          var wt = Math.PI * 2 / et * pt;
          ut.push([
            W + (W - o) * Math.cos(wt),
            V + (V - o) * Math.sin(wt)
          ]);
        }
        ut.push([W, -2]), ut.push([-2, -2]), ut.push([-2, V * 2 + 2]), ut.push([W * 2 + 2, V * 2 + 2]), ut.push([W * 2 + 2, -2]), ut.push([W, -2]), tt = "polygon(".concat(ut.map(function(ot) {
          return "".concat(ot[0], "px ").concat(ot[1], "px");
        }).join(", "), ")");
      }
      I.push(e.createElement("div", { key: "clipEllipse", className: mt("clip-ellipse", "snap-control"), style: {
        width: "".concat(W * 2, "px"),
        height: "".concat(V * 2, "px"),
        clipPath: tt,
        transform: "translate(".concat(-m + Z, "px, ").concat(-v + rt, "px) ").concat(lo(f))
      } }));
    }
    if (i) {
      var Ct = Ke(st([b, w, S, C], A(y), !1)), it = Ct.width, dt = Ct.height, Ot = Ct.left, Q = Ct.top;
      if (q || L || G) {
        var ut = G ? y.slice(0, 8) : y;
        I.push(e.createElement("div", { key: "clipArea", className: mt("clip-area", "snap-control"), style: {
          width: "".concat(it, "px"),
          height: "".concat(dt, "px"),
          transform: "translate(".concat(Ot, "px, ").concat(Q, "px)"),
          clipPath: "polygon(".concat(ut.map(function(gt) {
            return "".concat(gt[0] - Ot, "px ").concat(gt[1] - Q, "px");
          }).join(", "), ")")
        } }));
      }
    }
    return M && ["vertical", "horizontal"].forEach(function(ot) {
      var gt = M[ot], Dt = ot === "horizontal";
      gt.isSnap && P.push.apply(P, st([], A(gt.snap.posInfos.map(function(Tt, kt) {
        var At = Tt.pos, Pt = bt(te(f, Dt ? [0, At] : [At, 0], _), [m, v]), ht = bt(te(f, Dt ? [u, At] : [At, d], _), [m, v]);
        return Ca(e, "", Pt, ht, o, "clip".concat(ot, "snap").concat(kt), "guideline");
      })), !1)), gt.isBound && P.push.apply(P, st([], A(gt.bounds.map(function(Tt, kt) {
        var At = Tt.pos, Pt = bt(te(f, Dt ? [0, At] : [At, 0], _), [m, v]), ht = bt(te(f, Dt ? [u, At] : [At, d], _), [m, v]);
        return Ca(e, "", Pt, ht, o, "clip".concat(ot, "bounds").concat(kt), "guideline", "bounds", "bold");
      })), !1));
    }), st(st([], A(I), !1), A(P), !1);
  },
  dragControlCondition: function(t, e) {
    return e.inputEvent && (e.inputEvent.target.getAttribute("class") || "").indexOf("clip") > -1;
  },
  dragStart: function(t, e) {
    var n = t.props, r = n.dragWithClip, a = r === void 0 ? !0 : r;
    return a ? !1 : this.dragControlStart(t, e);
  },
  drag: function(t, e) {
    return this.dragControl(t, N(N({}, e), { isDragTarget: !0 }));
  },
  dragEnd: function(t, e) {
    return this.dragControlEnd(t, e);
  },
  dragControlStart: function(t, e) {
    var n = t.state, r = t.props, a = r.defaultClipPath, i = r.customClipPath, o = n.target, s = n.width, l = n.height, c = e.inputEvent ? e.inputEvent.target : null, u = c && c.getAttribute("class") || "", d = e.datas, f = ad(o, s, l, a || "inset", i);
    if (!f)
      return !1;
    var h = f.clipText, m = f.type, v = f.poses, b = ft(t, "onClipStart", Nt(t, e, {
      clipType: m,
      clipStyle: h,
      poses: v.map(function(w) {
        return w.pos;
      })
    }));
    return b === !1 ? (d.isClipStart = !1, !1) : (d.isControl = u && u.indexOf("clip-control") > -1, d.isLine = u.indexOf("clip-line") > -1, d.isArea = u.indexOf("clip-area") > -1 || u.indexOf("clip-ellipse") > -1, d.clipIndex = c ? parseInt(c.getAttribute("data-clip-index"), 10) : -1, d.clipPath = f, d.isClipStart = !0, n.clipPathState = h, hr(t, e), !0);
  },
  dragControl: function(t, e) {
    var n, r, a, i = e.datas, o = e.originalDatas, s = e.isDragTarget;
    if (!i.isClipStart)
      return !1;
    var l = i, c = l.isControl, u = l.isLine, d = l.isArea, f = l.clipIndex, h = l.clipPath;
    if (!h)
      return !1;
    var m = pr(t.props, "clippable"), v = m.keepRatio, b = 0, w = 0, S = o.draggable, C = yn(e);
    s && S ? (n = A(S.prevBeforeDist, 2), b = n[0], w = n[1]) : (r = A(C, 2), b = r[0], w = r[1]);
    var k = [b, w], M = t.state, E = M.width, T = M.height, _ = !d && !c && !u, R = h.type, j = h.poses, y = h.splitter, I = j.map(function(zt) {
      return zt.pos;
    });
    _ && (b = -b, w = -w);
    var P = !c || j[f].direction === "nesw", L = R === "inset" || R === "rect", G = j.map(function() {
      return [0, 0];
    });
    if (c && !P) {
      var q = j[f], z = q.horizontal, F = q.vertical, Y = [
        b * nt(z),
        w * nt(F)
      ];
      G = Ry(j, f, Y, L, v);
    } else P && (G = I.map(function() {
      return [b, w];
    }));
    var W = I.map(function(zt, Qt) {
      return Gt(zt, G[Qt]);
    }), V = st([], A(W), !1);
    M.snapBoundInfos = null;
    var J = h.type === "circle", Z = h.type === "ellipse";
    if (J || Z) {
      var rt = Ke(W), tt = nt(rt.bottom - rt.top), et = nt(Z ? rt.right - rt.left : tt), ut = W[0][1] + tt, pt = W[0][0] - et, wt = W[0][0] + et;
      J && (V.push([wt, rt.bottom]), G.push([1, 0])), V.push([rt.left, ut]), G.push([0, 1]), V.push([pt, rt.bottom]), G.push([1, 0]);
    }
    var Ct = Fp((m.clipHorizontalGuidelines || []).map(function(zt) {
      return Ht("".concat(zt), T);
    }), (m.clipVerticalGuidelines || []).map(function(zt) {
      return Ht("".concat(zt), E);
    }), E, T), it = [], dt = [];
    if (J || Z)
      it = [V[4][0], V[2][0]], dt = [V[1][1], V[3][1]];
    else if (L) {
      var Ot = [V[0], V[2], V[4], V[6]], Q = [G[0], G[2], G[4], G[6]];
      it = Ot.filter(function(zt, Qt) {
        return Q[Qt][0];
      }).map(function(zt) {
        return zt[0];
      }), dt = Ot.filter(function(zt, Qt) {
        return Q[Qt][1];
      }).map(function(zt) {
        return zt[1];
      });
    } else
      it = V.filter(function(zt, Qt) {
        return G[Qt][0];
      }).map(function(zt) {
        return zt[0];
      }), dt = V.filter(function(zt, Qt) {
        return G[Qt][1];
      }).map(function(zt) {
        return zt[1];
      });
    var ot = [0, 0], gt = $u(Ct, m.clipTargetBounds && { left: 0, top: 0, right: E, bottom: T }, it, dt, 5, 5), Dt = gt.horizontal, Tt = gt.vertical, kt = Dt.offset, At = Tt.offset;
    if (Dt.isBound && (ot[1] += kt), Tt.isBound && (ot[0] += At), (Z || J) && G[0][0] === 0 && G[0][1] === 0) {
      var rt = Ke(W), Pt = rt.bottom - rt.top, ht = Z ? rt.right - rt.left : Pt, Lt = Tt.isBound ? nt(At) : Tt.snapIndex === 0 ? -At : At, It = Dt.isBound ? nt(kt) : Dt.snapIndex === 0 ? -kt : kt;
      ht -= Lt, Pt -= It, J && (Pt = Pp(Tt, Dt) > 0 ? Pt : ht, ht = Pt);
      var Et = V[0];
      V[1][1] = Et[1] - Pt, V[2][0] = Et[0] + ht, V[3][1] = Et[1] + Pt, V[4][0] = Et[0] - ht;
    } else if (L && v && c) {
      var vt = A(uh(j), 2), Vt = vt[0], Zt = vt[1], ie = Vt && Zt ? Vt / Zt : 0, dn = j[f], Re = dn.direction || "", Ne = V[1][1], ut = V[5][1], pt = V[7][0], wt = V[3][0];
      nt(kt) <= nt(At) ? kt = Te(kt) * nt(At) / ie : At = Te(At) * nt(kt) * ie, Re.indexOf("w") > -1 ? pt -= At : Re.indexOf("e") > -1 ? wt -= At : (pt += At / 2, wt -= At / 2), Re.indexOf("n") > -1 ? Ne -= kt : Re.indexOf("s") > -1 ? ut -= kt : (Ne += kt / 2, ut -= kt / 2);
      var Se = qi(Ne, wt, ut, pt);
      V.forEach(function(hn, Fe) {
        var ve;
        ve = A(Se[Fe].pos, 2), hn[0] = ve[0], hn[1] = ve[1];
      });
    } else
      V.forEach(function(zt, Qt) {
        var wn = G[Qt];
        wn[0] && (zt[0] -= At), wn[1] && (zt[1] -= kt);
      });
    var Oe = Gl(t, h, W), fe = "".concat(R, "(").concat(Oe.join(y), ")");
    if (M.clipPathState = fe, J || Z)
      it = [V[4][0], V[2][0]], dt = [V[1][1], V[3][1]];
    else if (L) {
      var Ot = [V[0], V[2], V[4], V[6]];
      it = Ot.map(function(Qt) {
        return Qt[0];
      }), dt = Ot.map(function(Qt) {
        return Qt[1];
      });
    } else
      it = V.map(function(zt) {
        return zt[0];
      }), dt = V.map(function(zt) {
        return zt[1];
      });
    if (M.snapBoundInfos = $u(Ct, m.clipTargetBounds && { left: 0, top: 0, right: E, bottom: T }, it, dt, 1, 1), S) {
      var fn = M.is3d, Be = M.allMatrix, ge = fn ? 4 : 3, pn = ot;
      s && (pn = [
        k[0] + ot[0] - C[0],
        k[1] + ot[1] - C[1]
      ]), S.deltaOffset = Xt(Be, [pn[0], pn[1], 0, 0], ge);
    }
    return ft(t, "onClip", Nt(t, e, N({ clipEventType: "changed", clipType: R, poses: W, clipStyle: fe, clipStyles: Oe, distX: b, distY: w }, _e((a = {}, a[R === "rect" ? "clip" : "clipPath"] = fe, a), e)))), !0;
  },
  dragControlEnd: function(t, e) {
    this.unset(t);
    var n = e.isDrag, r = e.datas, a = e.isDouble, i = r.isLine, o = r.isClipStart, s = r.isControl;
    return o ? (ft(t, "onClipEnd", ze(t, e, {})), a && (s ? Iy(t, e) : i && Py(t, e)), a || n) : !1;
  },
  unset: function(t) {
    t.state.clipPathState = "", t.state.snapBoundInfos = null;
  }
}, Oy = {
  name: "originDraggable",
  props: [
    "originDraggable",
    "originRelative"
  ],
  events: [
    "dragOriginStart",
    "dragOrigin",
    "dragOriginEnd"
  ],
  css: [
    `:host[data-able-origindraggable] .control.origin {
pointer-events: auto;
}`
  ],
  dragControlCondition: function(t, e) {
    return e.isRequest ? e.requestAble === "originDraggable" : de(e.inputEvent.target, mt("origin"));
  },
  dragControlStart: function(t, e) {
    var n = e.datas;
    hr(t, e);
    var r = Nt(t, e, {
      dragStart: De.dragStart(t, new Nr().dragStart([0, 0], e))
    }), a = ft(t, "onDragOriginStart", r);
    return n.startOrigin = t.state.transformOrigin, n.startTargetOrigin = t.state.targetOrigin, n.prevOrigin = [0, 0], n.isDragOrigin = !0, a === !1 ? (n.isDragOrigin = !1, !1) : r;
  },
  dragControl: function(t, e) {
    var n = e.datas, r = e.isPinch, a = e.isRequest;
    if (!n.isDragOrigin)
      return !1;
    var i = A(yn(e), 2), o = i[0], s = i[1], l = t.state, c = l.width, u = l.height, d = l.offsetMatrix, f = l.targetMatrix, h = l.is3d, m = t.props.originRelative, v = m === void 0 ? !0 : m, b = h ? 4 : 3, w = [o, s];
    if (a) {
      var S = e.distOrigin;
      (S[0] || S[1]) && (w = S);
    }
    var C = Gt(n.startOrigin, w), k = Gt(n.startTargetOrigin, w), M = bt(w, n.prevOrigin), E = Ia(d, f, C, b), T = t.getRect(), _ = Ke(gr(E, c, u, b)), R = [
      T.left - _.left,
      T.top - _.top
    ];
    n.prevOrigin = w;
    var j = [
      an(k[0], c, v),
      an(k[1], u, v)
    ].join(" "), y = De.drag(t, Pa(e, t.state, R, !!r)), I = Nt(t, e, N(N({ width: c, height: u, origin: C, dist: w, delta: M, transformOrigin: j, drag: y }, _e({
      transformOrigin: j,
      transform: y.transform
    }, e)), { afterTransform: y.transform }));
    return ft(t, "onDragOrigin", I), I;
  },
  dragControlEnd: function(t, e) {
    var n = e.datas;
    return n.isDragOrigin ? (ft(t, "onDragOriginEnd", ze(t, e, {})), !0) : !1;
  },
  dragGroupControlCondition: function(t, e) {
    return this.dragControlCondition(t, e);
  },
  dragGroupControlStart: function(t, e) {
    var n = this.dragControlStart(t, e);
    return !!n;
  },
  dragGroupControl: function(t, e) {
    var n = this.dragControl(t, e);
    return n ? (t.transformOrigin = n.transformOrigin, !0) : !1;
  },
  /**
      * @method Moveable.OriginDraggable#request
      * @param {object} e - the OriginDraggable's request parameter
      * @param {number} [e.x] - x position
      * @param {number} [e.y] - y position
      * @param {number} [e.deltaX] - x number to move
      * @param {number} [e.deltaY] - y number to move
      * @param {array} [e.deltaOrigin] - left, top number to move transform-origin
      * @param {array} [e.origin] - transform-origin position
      * @param {number} [e.isInstant] - Whether to execute the request instantly
      * @return {Moveable.Requester} Moveable Requester
      * @example
  
      * // Instantly Request (requestStart - request - requestEnd)
      * // Use Relative Value
      * moveable.request("originDraggable", { deltaX: 10, deltaY: 10 }, true);
      * // Use Absolute Value
      * moveable.request("originDraggable", { x: 200, y: 100 }, true);
      * // Use Transform Value
      * moveable.request("originDraggable", { deltaOrigin: [10, 0] }, true);
      * moveable.request("originDraggable", { origin: [100, 0] }, true);
      * // requestStart
      * const requester = moveable.request("originDraggable");
      *
      * // request
      * // Use Relative Value
      * requester.request({ deltaX: 10, deltaY: 10 });
      * requester.request({ deltaX: 10, deltaY: 10 });
      * requester.request({ deltaX: 10, deltaY: 10 });
      * // Use Absolute Value
      * moveable.request("originDraggable", { x: 200, y: 100 });
      * moveable.request("originDraggable", { x: 220, y: 100 });
      * moveable.request("originDraggable", { x: 240, y: 100 });
      *
      * // requestEnd
      * requester.requestEnd();
      */
  request: function(t) {
    var e = {}, n = t.getRect(), r = 0, a = 0, i = n.transformOrigin, o = [0, 0];
    return {
      isControl: !0,
      requestStart: function() {
        return { datas: e };
      },
      request: function(s) {
        return "deltaOrigin" in s ? (o[0] += s.deltaOrigin[0], o[1] += s.deltaOrigin[1]) : "origin" in s ? (o[0] = s.origin[0] - i[0], o[1] = s.origin[1] - i[1]) : ("x" in s ? r = s.x - n.left : "deltaX" in s && (r += s.deltaX), "y" in s ? a = s.y - n.top : "deltaY" in s && (a += s.deltaY)), { datas: e, distX: r, distY: a, distOrigin: o };
      },
      requestEnd: function() {
        return { datas: e, isDrag: !0 };
      }
    };
  }
};
function Ay(t, e, n, r) {
  var a = t.filter(function(l) {
    var c = l.virtual, u = l.horizontal;
    return u && !c;
  }).length, i = t.filter(function(l) {
    var c = l.virtual, u = l.vertical;
    return u && !c;
  }).length, o = -1;
  if (e === 0 && (a === 0 ? o = 0 : a === 1 && (o = 1)), e === 2 && (a <= 2 ? o = 2 : a <= 3 && (o = 3)), e === 3 && (i === 0 ? o = 4 : i < 4 && (o = 7)), e === 1 && (i <= 1 ? o = 5 : i <= 2 && (o = 6)), !(o === -1 || !t[o].virtual)) {
    var s = t[o];
    Ly(t, o), o < 4 ? s.pos[0] = n : s.pos[1] = r;
  }
}
function Ly(t, e) {
  e < 4 ? t.slice(0, e + 1).forEach(function(n) {
    n.virtual = !1;
  }) : (t[0].virtual && (t[0].virtual = !1), t.slice(4, e + 1).forEach(function(n) {
    n.virtual = !1;
  }));
}
function zy(t, e) {
  e < 4 ? t.slice(e, 4).forEach(function(n) {
    n.virtual = !0;
  }) : t.slice(e).forEach(function(n) {
    n.virtual = !0;
  });
}
function id(t, e, n, r, a) {
  r === void 0 && (r = [0, 0]);
  var i = [];
  return !t || t === "0px" ? i = [] : i = Hn(t), ch(i, e, n, 0, 0, r, a);
}
function od(t, e, n, r, a) {
  var i = t.state, o = i.width, s = i.height, l = Fl(a, t.props.roundRelative, o, s), c = l.raws, u = l.styles, d = l.radiusPoses, f = Ty(d, c), h = f.horizontals, m = f.verticals, v = u.join(" ");
  i.borderRadiusState = v;
  var b = Nt(t, e, N({ horizontals: h, verticals: m, borderRadius: v, width: o, height: s, delta: r, dist: n }, _e({
    borderRadius: v
  }, e)));
  return ft(t, "onRound", b), b;
}
function sd(t) {
  var e, n, r = t.getState().style, a = r.borderRadius || "";
  if (!a && t.props.groupable) {
    var i = t.moveables[0], o = t.getTargets()[0];
    o && ((i == null ? void 0 : i.props.target) === o ? (a = (n = (e = t.moveables[0]) === null || e === void 0 ? void 0 : e.state.style.borderRadius) !== null && n !== void 0 ? n : "", r.borderRadius = a) : (a = Ol(o).borderRadius, r.borderRadius = a));
  }
  return a;
}
var By = {
  name: "roundable",
  props: [
    "roundable",
    "roundRelative",
    "minRoundControls",
    "maxRoundControls",
    "roundClickable",
    "roundPadding",
    "isDisplayShadowRoundControls"
  ],
  events: [
    "roundStart",
    "round",
    "roundEnd",
    "roundGroupStart",
    "roundGroup",
    "roundGroupEnd"
  ],
  css: [
    `.control.border-radius {
background: #d66;
cursor: pointer;
z-index: 3;
}`,
    `.control.border-radius.vertical {
background: #d6d;
z-index: 2;
}`,
    `.control.border-radius.virtual {
opacity: 0.5;
z-index: 1;
}`,
    `:host.round-line-clickable .line.direction {
cursor: pointer;
}`
  ],
  className: function(t) {
    var e = t.props.roundClickable;
    return e === !0 || e === "line" ? mt("round-line-clickable") : "";
  },
  requestStyle: function() {
    return ["borderRadius"];
  },
  requestChildStyle: function() {
    return ["borderRadius"];
  },
  render: function(t, e) {
    var n = t.getState(), r = n.target, a = n.width, i = n.height, o = n.allMatrix, s = n.is3d, l = n.left, c = n.top, u = n.borderRadiusState, d = t.props, f = d.minRoundControls, h = f === void 0 ? [0, 0] : f, m = d.maxRoundControls, v = m === void 0 ? [4, 4] : m, b = d.zoom, w = d.roundPadding, S = w === void 0 ? 0 : w, C = d.isDisplayShadowRoundControls, k = d.groupable;
    if (!r)
      return null;
    var M = u || sd(t), E = s ? 4 : 3, T = id(M, a, i, h, !0);
    if (!T)
      return null;
    var _ = 0, R = 0, j = k ? [0, 0] : [l, c];
    return T.map(function(y, I) {
      var P = y.horizontal, L = y.vertical, G = y.direction || "", q = st([], A(y.pos), !1);
      R += Math.abs(P), _ += Math.abs(L), P && G.indexOf("n") > -1 && (q[1] -= S), L && G.indexOf("w") > -1 && (q[0] -= S), P && G.indexOf("s") > -1 && (q[1] += S), L && G.indexOf("e") > -1 && (q[0] += S);
      var z = bt(te(o, q, E), j), F = C && C !== "horizontal", Y = y.vertical ? _ <= v[1] && (F || !y.virtual) : R <= v[0] && (C || !y.virtual);
      return e.createElement("div", { key: "borderRadiusControl".concat(I), className: mt("control", "border-radius", y.vertical ? "vertical" : "", y.virtual ? "virtual" : ""), "data-radius-index": I, style: {
        display: Y ? "block" : "none",
        transform: "translate(".concat(z[0], "px, ").concat(z[1], "px) scale(").concat(b, ")")
      } });
    });
  },
  dragControlCondition: function(t, e) {
    if (!e.inputEvent || e.isRequest)
      return !1;
    var n = e.inputEvent.target.getAttribute("class") || "";
    return n.indexOf("border-radius") > -1 || n.indexOf("moveable-line") > -1 && n.indexOf("moveable-direction") > -1;
  },
  dragGroupControlCondition: function(t, e) {
    return this.dragControlCondition(t, e);
  },
  dragControlStart: function(t, e) {
    var n = e.inputEvent, r = e.datas, a = n.target, i = a.getAttribute("class") || "", o = i.indexOf("border-radius") > -1, s = i.indexOf("moveable-line") > -1 && i.indexOf("moveable-direction") > -1, l = o ? parseInt(a.getAttribute("data-radius-index"), 10) : -1, c = -1;
    if (s) {
      var u = a.getAttribute("data-line-key") || "";
      u && (c = parseInt(u.replace(/render-line-/g, ""), 10), isNaN(c) && (c = -1));
    }
    if (!o && !s)
      return !1;
    var d = Nt(t, e, {}), f = ft(t, "onRoundStart", d);
    if (f === !1)
      return !1;
    r.lineIndex = c, r.controlIndex = l, r.isControl = o, r.isLine = s, hr(t, e);
    var h = t.props, m = h.roundRelative, v = h.minRoundControls, b = v === void 0 ? [0, 0] : v, w = t.state, S = w.width, C = w.height;
    r.isRound = !0, r.prevDist = [0, 0];
    var k = sd(t), M = id(k || "", S, C, b, !0) || [];
    return r.controlPoses = M, w.borderRadiusState = Fl(M, m, S, C).styles.join(" "), d;
  },
  dragControl: function(t, e) {
    var n = e.datas, r = n.controlPoses;
    if (!n.isRound || !n.isControl || !r.length)
      return !1;
    var a = n.controlIndex, i = A(yn(e), 2), o = i[0], s = i[1], l = [o, s], c = bt(l, n.prevDist), u = t.props.maxRoundControls, d = u === void 0 ? [4, 4] : u, f = t.state, h = f.width, m = f.height, v = r[a], b = v.vertical, w = v.horizontal, S = r.map(function(k) {
      var M = k.horizontal, E = k.vertical, T = [
        M * w * l[0],
        E * b * l[1]
      ];
      if (M) {
        if (d[0] === 1)
          return T;
        if (d[0] < 4 && M !== w)
          return T;
      } else {
        if (d[1] === 0)
          return T[1] = E * w * l[0] / h * m, T;
        if (b) {
          if (d[1] === 1)
            return T;
          if (d[1] < 4 && E !== b)
            return T;
        }
      }
      return [0, 0];
    });
    S[a] = l;
    var C = r.map(function(k, M) {
      return N(N({}, k), { pos: Gt(k.pos, S[M]) });
    });
    return a < 4 ? C.slice(0, a + 1).forEach(function(k) {
      k.virtual = !1;
    }) : C.slice(4, a + 1).forEach(function(k) {
      k.virtual = !1;
    }), n.prevDist = [o, s], od(t, e, l, c, C);
  },
  dragControlEnd: function(t, e) {
    var n = t.state;
    n.borderRadiusState = "";
    var r = e.datas, a = e.isDouble;
    if (!r.isRound)
      return !1;
    var i = r.isControl, o = r.controlIndex, s = r.isLine, l = r.lineIndex, c = r.controlPoses, u = c.filter(function(w) {
      var S = w.virtual;
      return S;
    }).length, d = t.props.roundClickable, f = d === void 0 ? !0 : d;
    if (a && f) {
      if (i && (f === !0 || f === "control"))
        zy(c, o);
      else if (s && (f === !0 || f === "line")) {
        var h = A(hp(t, e), 2), m = h[0], v = h[1];
        Ay(c, l, m, v);
      }
      u !== c.filter(function(w) {
        var S = w.virtual;
        return S;
      }).length && od(t, e, [0, 0], [0, 0], c);
    }
    var b = ze(t, e, {});
    return ft(t, "onRoundEnd", b), n.borderRadiusState = "", b;
  },
  dragGroupControlStart: function(t, e) {
    var n = this.dragControlStart(t, e);
    if (!n)
      return !1;
    var r = t.moveables, a = t.props.targets, i = ln(t, "roundable", e), o = N({ targets: t.props.targets, events: i.map(function(s, l) {
      return N(N({}, s), { target: a[l], moveable: r[l], currentTarget: r[l] });
    }) }, n);
    return ft(t, "onRoundGroupStart", o), n;
  },
  dragGroupControl: function(t, e) {
    var n = this.dragControl(t, e);
    if (!n)
      return !1;
    var r = t.moveables, a = t.props.targets, i = ln(t, "roundable", e), o = N({ targets: t.props.targets, events: i.map(function(s, l) {
      return N(N(N({}, s), { target: a[l], moveable: r[l], currentTarget: r[l] }), _e({
        borderRadius: n.borderRadius
      }, s));
    }) }, n);
    return ft(t, "onRoundGroup", o), o;
  },
  dragGroupControlEnd: function(t, e) {
    var n = t.moveables, r = t.props.targets, a = ln(t, "roundable", e);
    co(t, "onRound", function(s) {
      var l = N({ targets: t.props.targets, events: a.map(function(c, u) {
        return N(N(N({}, c), { target: r[u], moveable: n[u], currentTarget: n[u] }), _e({
          borderRadius: s.borderRadius
        }, c));
      }) }, s);
      ft(t, "onRoundGroup", l);
    });
    var i = this.dragControlEnd(t, e);
    if (!i)
      return !1;
    var o = N({ targets: t.props.targets, events: a.map(function(s, l) {
      var c;
      return N(N({}, s), { target: r[l], moveable: n[l], currentTarget: n[l], lastEvent: (c = s.datas) === null || c === void 0 ? void 0 : c.lastEvent });
    }) }, i);
    return ft(t, "onRoundGroupEnd", o), o;
  },
  unset: function(t) {
    t.state.borderRadiusState = "";
  }
};
function Fy(t, e) {
  var n = e ? 4 : 3, r = Ut(n), a = "matrix".concat(e ? "3d" : "", "(").concat(r.join(","), ")");
  return t === a || t === "matrix(1,0,0,1,0,0)";
}
var dh = {
  isPinch: !0,
  name: "beforeRenderable",
  props: [],
  events: [
    "beforeRenderStart",
    "beforeRender",
    "beforeRenderEnd",
    "beforeRenderGroupStart",
    "beforeRenderGroup",
    "beforeRenderGroupEnd"
  ],
  dragRelation: "weak",
  setTransform: function(t, e) {
    var n = t.state, r = n.is3d, a = n.targetMatrix, i = n.inlineTransform, o = r ? "matrix3d(".concat(a.join(","), ")") : "matrix(".concat(tp(a, !0), ")"), s = !i || i === "none" ? o : i;
    e.datas.startTransforms = Fy(s, r) ? [] : Hn(s);
  },
  resetStyle: function(t) {
    var e = t.datas;
    e.nextStyle = {}, e.nextTransforms = t.datas.startTransforms, e.nextTransformAppendedIndexes = [];
  },
  fillDragStartParams: function(t, e) {
    return Nt(t, e, {
      setTransform: function(n) {
        e.datas.startTransforms = re(n) ? n : Hn(n);
      },
      isPinch: !!e.isPinch
    });
  },
  fillDragParams: function(t, e) {
    return Nt(t, e, {
      isPinch: !!e.isPinch
    });
  },
  dragStart: function(t, e) {
    this.setTransform(t, e), this.resetStyle(e), ft(t, "onBeforeRenderStart", this.fillDragStartParams(t, e));
  },
  drag: function(t, e) {
    e.datas.startTransforms || this.setTransform(t, e), this.resetStyle(e), ft(t, "onBeforeRender", Nt(t, e, {
      isPinch: !!e.isPinch
    }));
  },
  dragEnd: function(t, e) {
    e.datas.startTransforms || (this.setTransform(t, e), this.resetStyle(e)), ft(t, "onBeforeRenderEnd", Nt(t, e, {
      isPinch: !!e.isPinch,
      isDrag: e.isDrag
    }));
  },
  dragGroupStart: function(t, e) {
    var n = this;
    this.dragStart(t, e);
    var r = ln(t, "beforeRenderable", e), a = t.moveables, i = r.map(function(o, s) {
      var l = a[s];
      return n.setTransform(l, o), n.resetStyle(o), n.fillDragStartParams(l, o);
    });
    ft(t, "onBeforeRenderGroupStart", Nt(t, e, {
      isPinch: !!e.isPinch,
      targets: t.props.targets,
      setTransform: function() {
      },
      events: i
    }));
  },
  dragGroup: function(t, e) {
    var n = this;
    this.drag(t, e);
    var r = ln(t, "beforeRenderable", e), a = t.moveables, i = r.map(function(o, s) {
      var l = a[s];
      return n.resetStyle(o), n.fillDragParams(l, o);
    });
    ft(t, "onBeforeRenderGroup", Nt(t, e, {
      isPinch: !!e.isPinch,
      targets: t.props.targets,
      events: i
    }));
  },
  dragGroupEnd: function(t, e) {
    this.dragEnd(t, e), ft(t, "onBeforeRenderGroupEnd", Nt(t, e, {
      isPinch: !!e.isPinch,
      isDrag: e.isDrag,
      targets: t.props.targets
    }));
  },
  dragControlStart: function(t, e) {
    return this.dragStart(t, e);
  },
  dragControl: function(t, e) {
    return this.drag(t, e);
  },
  dragControlEnd: function(t, e) {
    return this.dragEnd(t, e);
  },
  dragGroupControlStart: function(t, e) {
    return this.dragGroupStart(t, e);
  },
  dragGroupControl: function(t, e) {
    return this.dragGroup(t, e);
  },
  dragGroupControlEnd: function(t, e) {
    return this.dragGroupEnd(t, e);
  }
}, fh = {
  name: "renderable",
  props: [],
  events: [
    "renderStart",
    "render",
    "renderEnd",
    "renderGroupStart",
    "renderGroup",
    "renderGroupEnd"
  ],
  dragRelation: "weak",
  dragStart: function(t, e) {
    ft(t, "onRenderStart", Nt(t, e, {
      isPinch: !!e.isPinch
    }));
  },
  drag: function(t, e) {
    ft(t, "onRender", this.fillDragParams(t, e));
  },
  dragAfter: function(t, e) {
    return this.drag(t, e);
  },
  dragEnd: function(t, e) {
    ft(t, "onRenderEnd", this.fillDragEndParams(t, e));
  },
  dragGroupStart: function(t, e) {
    ft(t, "onRenderGroupStart", Nt(t, e, {
      isPinch: !!e.isPinch,
      targets: t.props.targets
    }));
  },
  dragGroup: function(t, e) {
    var n = this, r = ln(t, "beforeRenderable", e), a = t.moveables, i = r.map(function(o, s) {
      var l = a[s];
      return n.fillDragParams(l, o);
    });
    ft(t, "onRenderGroup", Nt(t, e, N(N({ isPinch: !!e.isPinch, targets: t.props.targets, transform: fi(e), transformObject: {} }, _e(pi(e))), { events: i })));
  },
  dragGroupEnd: function(t, e) {
    var n = this, r = ln(t, "beforeRenderable", e), a = t.moveables, i = r.map(function(o, s) {
      var l = a[s];
      return n.fillDragEndParams(l, o);
    });
    ft(t, "onRenderGroupEnd", Nt(t, e, N({ isPinch: !!e.isPinch, isDrag: e.isDrag, targets: t.props.targets, events: i, transformObject: {}, transform: fi(e) }, _e(pi(e)))));
  },
  dragControlStart: function(t, e) {
    return this.dragStart(t, e);
  },
  dragControl: function(t, e) {
    return this.drag(t, e);
  },
  dragControlAfter: function(t, e) {
    return this.dragAfter(t, e);
  },
  dragControlEnd: function(t, e) {
    return this.dragEnd(t, e);
  },
  dragGroupControlStart: function(t, e) {
    return this.dragGroupStart(t, e);
  },
  dragGroupControl: function(t, e) {
    return this.dragGroup(t, e);
  },
  dragGroupControlEnd: function(t, e) {
    return this.dragGroupEnd(t, e);
  },
  fillDragParams: function(t, e) {
    var n = {};
    return Ir($i(e) || []).forEach(function(r) {
      n[r.name] = r.functionValue;
    }), Nt(t, e, N({ isPinch: !!e.isPinch, transformObject: n, transform: fi(e) }, _e(pi(e))));
  },
  fillDragEndParams: function(t, e) {
    var n = {};
    return Ir($i(e) || []).forEach(function(r) {
      n[r.name] = r.functionValue;
    }), Nt(t, e, N({ isPinch: !!e.isPinch, isDrag: e.isDrag, transformObject: n, transform: fi(e) }, _e(pi(e))));
  }
};
function fa(t, e, n, r, a, i, o) {
  i.clientDistX = i.distX, i.clientDistY = i.distY;
  var s = a === "Start", l = a === "End", c = a === "After", u = t.state.target, d = i.isRequest, f = r.indexOf("Control") > -1;
  if (!u || s && f && !d && t.areaElement === i.inputEvent.target)
    return !1;
  var h = st([], A(e), !1);
  if (d) {
    var m = i.requestAble;
    h.some(function(I) {
      return I.name === m;
    }) || h.push.apply(h, st([], A(t.props.ables.filter(function(I) {
      return I.name === m;
    })), !1));
  }
  if (!h.length || h.every(function(I) {
    return I.dragRelation;
  }))
    return !1;
  var v = i.inputEvent, b;
  l && v && (b = document.elementFromPoint(i.clientX, i.clientY) || v.target);
  var w = !1, S = function() {
    var I;
    w = !0, (I = i.stop) === null || I === void 0 || I.call(i);
  }, C = s && (!t.targetGesto || !t.controlGesto || !t.targetGesto.isFlag() || !t.controlGesto.isFlag());
  C && t.updateRect(a, !0, !1);
  var k = i.datas, M = f ? "controlGesto" : "targetGesto", E = t[M], T = function(I, P, L) {
    if (!(P in I) || E !== t[M])
      return !1;
    var G = I.name, q = k[G] || (k[G] = {});
    if (s && (q.isEventStart = !L || !I[L] || I[L](t, i)), !q.isEventStart)
      return !1;
    var z = I[P](t, N(N({}, i), { stop: S, datas: q, originalDatas: k, inputTarget: b }));
    return t._emitter.off(), s && z === !1 && (q.isEventStart = !1), z;
  };
  C && h.forEach(function(I) {
    I.unset && I.unset(t);
  }), T(dh, "drag".concat(r).concat(a));
  var _ = 0, R = 0;
  n.forEach(function(I) {
    if (w)
      return !1;
    var P = "".concat(I).concat(r).concat(a), L = "".concat(I).concat(r, "Condition");
    a === "" && !d && cy(t.state, i);
    var G = h.filter(function(F) {
      return F[P];
    });
    G = G.filter(function(F, Y) {
      return F.name && G.indexOf(F) === Y;
    });
    var q = G.filter(function(F) {
      return T(F, P, L);
    }), z = q.length;
    w && ++_, z && ++R, !w && s && G.length && !z && (_ += G.filter(function(F) {
      var Y = F.name, W = k[Y];
      return W.isEventStart ? F.dragRelation !== "strong" : !1;
    }).length ? 1 : 0);
  }), (!c || R) && T(fh, "drag".concat(r).concat(a));
  var j = E !== t[M] || _ === n.length;
  if ((l || w || j) && (t.state.gestos = {}, t.moveables && t.moveables.forEach(function(I) {
    I.state.gestos = {};
  }), h.forEach(function(I) {
    I.unset && I.unset(t);
  })), s && !j && !d && R && t.props.preventDefault && (i == null || i.preventDefault()), t.isUnmounted || j)
    return !1;
  if (!s && R && !o || l) {
    var y = t.props.flushSync || Wp;
    y(function() {
      t.updateRect(l ? a : "", !0, !1), t.forceUpdate();
    });
  }
  return !s && !l && !c && R && !o && fa(t, e, n, r, a + "After", i), !0;
}
function $l(t, e) {
  return function(n, r) {
    var a;
    r === void 0 && (r = n.inputEvent.target);
    var i = r, o = t.areaElement, s = t._dragTarget;
    return !s || !e && (!((a = t.controlGesto) === null || a === void 0) && a.isFlag()) ? !1 : i === s || s.contains(i) || i === o || !t.isMoveableElement(i) && !t.controlBox.contains(i) || de(i, "moveable-area") || de(i, "moveable-padding") || de(i, "moveable-edgeDraggable");
  };
}
function ph(t, e, n) {
  var r = t.controlBox, a = [], i = t.props, o = i.dragArea, s = t.state.target, l = i.dragTarget;
  a.push(r), (!o || l) && a.push(e), !o && l && s && e !== s && i.dragTargetSelf && a.push(s);
  var c = $l(t);
  return gh(t, a, "targetAbles", n, {
    dragStart: c,
    pinchStart: c
  });
}
function hh(t, e) {
  var n = t.controlBox, r = [];
  r.push(n);
  var a = $l(t, !0), i = function(o, s) {
    if (s === void 0 && (s = o.inputEvent.target), s === n)
      return !0;
    var l = a(o, s);
    return !l;
  };
  return gh(t, r, "controlAbles", e, {
    dragStart: i,
    pinchStart: i
  });
}
function gh(t, e, n, r, a) {
  a === void 0 && (a = {});
  var i = n === "targetAbles", o = t.props, s = o.pinchOutside, l = o.pinchThreshold, c = o.preventClickEventOnDrag, u = o.preventClickDefault, d = o.checkInput, f = o.dragFocusedInput, h = o.preventDefault, m = h === void 0 ? !0 : h, v = o.preventRightClick, b = v === void 0 ? !0 : v, w = o.preventWheelClick, S = w === void 0 ? !0 : w, C = o.dragContainer, k = bn(C, !0), M = {
    preventDefault: m,
    preventRightClick: b,
    preventWheelClick: S,
    container: k || Ve(t.getControlBoxElement()),
    pinchThreshold: l,
    pinchOutside: s,
    preventClickEventOnDrag: i ? c : !1,
    preventClickEventOnDragStart: i ? u : !1,
    preventClickEventByCondition: i ? null : function(_) {
      return t.controlBox.contains(_.target);
    },
    checkInput: i ? d : !1,
    dragFocusedInput: f
  }, E = new op(e, M), T = r === "Control";
  return ["drag", "pinch"].forEach(function(_) {
    ["Start", "", "End"].forEach(function(R) {
      E.on("".concat(_).concat(R), function(j) {
        var y, I = j.eventType, P = _ === "drag" && j.isPinch;
        if (a[I] && !a[I](j)) {
          j.stop();
          return;
        }
        if (!P) {
          var L = _ === "drag" ? [_] : ["drag", _], G = st([], A(t[n]), !1), q = fa(t, G, L, r, R, j);
          q ? (t.props.stopPropagation || R === "Start" && T) && ((y = j == null ? void 0 : j.inputEvent) === null || y === void 0 || y.stopPropagation()) : j.stop();
        }
      });
    });
  }), E;
}
var Gy = /* @__PURE__ */ (function() {
  function t(e, n, r) {
    var a = this;
    this.target = e, this.moveable = n, this.eventName = r, this.ables = [], this._onEvent = function(i) {
      var o = a.eventName, s = a.moveable;
      s.state.disableNativeEvent || a.ables.forEach(function(l) {
        l[o](s, {
          inputEvent: i
        });
      });
    }, e.addEventListener(r.toLowerCase(), this._onEvent);
  }
  return t.prototype.setAbles = function(e) {
    this.ables = e;
  }, t.prototype.destroy = function() {
    this.target.removeEventListener(this.eventName.toLowerCase(), this._onEvent), this.target = null, this.moveable = null;
  }, t;
})();
function $y(t, e, n, r) {
  var a;
  n === void 0 && (n = e);
  var i = yp(t, e), o = i.matrixes, s = i.is3d, l = i.targetMatrix, c = i.transformOrigin, u = i.targetOrigin, d = i.offsetContainer, f = i.hasFixed, h = i.zoom, m = nb(d, n), v = m.matrixes, b = m.is3d, w = m.offsetContainer, S = m.zoom, C = r, k = 4, M = t.tagName.toLowerCase() !== "svg" && "ownerSVGElement" in t, E = l, T = Ut(k), _ = Ut(k), R = Ut(k), j = Ut(k), y = o.length, I = v.map(function(Y) {
    return N(N({}, Y), { matrix: Y.matrix ? st([], A(Y.matrix), !1) : void 0 });
  }).reverse();
  o.reverse(), !s && C && (E = un(E, 3, 4), Ls(o)), !b && C && Ls(I), I.forEach(function(Y) {
    _ = Xt(_, Y.matrix, k);
  });
  var P = n || qn(t), L = ((a = I[0]) === null || a === void 0 ? void 0 : a.target) || ka(P, P, !0).offsetParent, G = I.slice(1).reduce(function(Y, W) {
    return Xt(Y, W.matrix, k);
  }, Ut(k));
  o.forEach(function(Y, W) {
    if (y - 2 === W && (R = T.slice()), y - 1 === W && (j = T.slice()), !Y.matrix) {
      var V = o[W + 1], J = iy(Y, V, L, k, Xt(G, T, k));
      Y.matrix = dr(J, k);
    }
    T = Xt(T, Y.matrix, k);
  });
  var q = !M && s;
  E || (E = Ut(q ? 4 : 3));
  var z = lo(M && E.length === 16 ? un(E, 4, 3) : E, q), F = _;
  return _ = Jf(_, k, k), {
    hasZoom: h !== 1 || S !== 1,
    hasFixed: f,
    matrixes: o,
    rootMatrix: _,
    originalRootMatrix: F,
    beforeMatrix: R,
    offsetMatrix: j,
    allMatrix: T,
    targetMatrix: E,
    targetTransform: z,
    inlineTransform: t.style.transform,
    transformOrigin: c,
    targetOrigin: u,
    is3d: C,
    offsetContainer: d,
    offsetRootContainer: w
  };
}
function Wy(t, e, n, r) {
  n === void 0 && (n = e);
  var a = 0, i = 0, o = 0, s = {}, l = Vp(t);
  if (t && (a = l.offsetWidth, i = l.offsetHeight), t) {
    var c = $y(t, e, n, r), u = Rr(c.allMatrix, c.transformOrigin, a, i);
    s = N(N({}, c), u);
    var d = Rr(c.allMatrix, [50, 50], 100, 100);
    o = Kp([d.pos1, d.pos2], d.direction);
  }
  var f = 4;
  return N(N(N({ hasZoom: !1, width: a, height: i, rotation: o }, l), { originalRootMatrix: Ut(f), rootMatrix: Ut(f), beforeMatrix: Ut(f), offsetMatrix: Ut(f), allMatrix: Ut(f), targetMatrix: Ut(f), targetTransform: "", inlineTransform: "", transformOrigin: [0, 0], targetOrigin: [0, 0], is3d: !0, left: 0, top: 0, right: 0, bottom: 0, origin: [0, 0], pos1: [0, 0], pos2: [0, 0], pos3: [0, 0], pos4: [0, 0], direction: 1, hasFixed: !1, offsetContainer: null, offsetRootContainer: null, matrixes: [] }), s);
}
function Gs(t, e, n, r, a, i) {
  i === void 0 && (i = []);
  var o = 1, s = [0, 0], l = gi(), c = gi(), u = gi(), d = gi(), f = [0, 0], h = {}, m = Wy(e, n, a, !0);
  if (e) {
    var v = Ie(e);
    i.forEach(function(I) {
      h[I] = v(I);
    });
    var b = m.is3d ? 4 : 3, w = Rr(m.offsetMatrix, Gt(m.transformOrigin, Qf(m.targetMatrix, b)), m.width, m.height);
    o = w.direction, s = Gt(w.origin, [w.left - m.left, w.top - m.top]), d = da(m.offsetRootContainer);
    var S = ka(r, r, !0).offsetParent || m.offsetRootContainer;
    if (m.hasZoom) {
      var C = Rr(Xt(m.originalRootMatrix, m.allMatrix), m.transformOrigin, m.width, m.height), k = Rr(m.originalRootMatrix, Xi(Ie(S)("transformOrigin")).map(function(I) {
        return parseFloat(I);
      }), S.offsetWidth, S.offsetHeight);
      if (l = qo(C, d), u = qo(k, d, S, !0), t) {
        var M = C.left, E = C.top;
        c = qo({
          left: M,
          top: E,
          bottom: E,
          right: E
        }, d);
      }
    } else {
      l = da(e), u = eb(S), t && (c = da(t));
      var T = u.left, _ = u.top, R = u.clientLeft, j = u.clientTop, y = [
        l.left - T,
        l.top - _
      ];
      f = bt(Lr(m.rootMatrix, y, 4), [R + m.left, j + m.top]);
    }
  }
  return N({ targetClientRect: l, containerClientRect: u, moveableClientRect: c, rootContainerClientRect: d, beforeDirection: o, beforeOrigin: s, originalBeforeOrigin: s, target: e, style: h, offsetDelta: f }, m);
}
function ld(t) {
  var e = t.pos1, n = t.pos2, r = t.pos3, a = t.pos4;
  if (!e || !n || !r || !a)
    return null;
  var i = fr([e, n, r, a]), o = [i.minX, i.minY], s = bt(t.origin, o);
  return e = bt(e, o), n = bt(n, o), r = bt(r, o), a = bt(a, o), N(N({}, t), {
    left: t.left,
    top: t.top,
    posDelta: o,
    pos1: e,
    pos2: n,
    pos3: r,
    pos4: a,
    origin: s,
    beforeOrigin: s,
    // originalBeforeOrigin: origin,
    isPersisted: !0
  });
}
var zr = /* @__PURE__ */ (function(t) {
  ja(e, t);
  function e() {
    var n = t !== null && t.apply(this, arguments) || this;
    return n.state = N({ container: null, gestos: {}, renderLines: [
      [[0, 0], [0, 0]],
      [[0, 0], [0, 0]],
      [[0, 0], [0, 0]],
      [[0, 0], [0, 0]]
    ], renderPoses: [[0, 0], [0, 0], [0, 0], [0, 0]], disableNativeEvent: !1, posDelta: [0, 0] }, Gs(null)), n.renderState = {}, n.enabledAbles = [], n.targetAbles = [], n.controlAbles = [], n.rotation = 0, n.scale = [1, 1], n.isMoveableMounted = !1, n.isUnmounted = !1, n.events = {
      mouseEnter: null,
      mouseLeave: null
    }, n._emitter = new _a(), n._prevOriginalDragTarget = null, n._originalDragTarget = null, n._prevDragTarget = null, n._dragTarget = null, n._prevPropTarget = null, n._propTarget = null, n._prevDragArea = !1, n._isPropTargetChanged = !1, n._hasFirstTarget = !1, n._reiszeObserver = null, n._observerId = 0, n._mutationObserver = null, n._rootContainer = null, n._viewContainer = null, n._viewClassNames = [], n._store = {}, n.checkUpdateRect = function() {
      if (!n.isDragging()) {
        var r = n.props.parentMoveable;
        if (r) {
          r.checkUpdateRect();
          return;
        }
        P0(n._observerId), n._observerId = qf(function() {
          n.isDragging() || n.updateRect();
        });
      }
    }, n._onPreventClick = function(r) {
      r.stopPropagation(), r.preventDefault();
    }, n;
  }
  return e.prototype.render = function() {
    var n = this.props, r = this.getState(), a = n.parentPosition, i = n.className, o = n.target, s = n.zoom, l = n.cspNonce, c = n.translateZ, u = n.cssStyled, d = n.groupable, f = n.linePadding, h = n.controlPadding;
    this._checkUpdateRootContainer(), this.checkUpdate(), this.updateRenderPoses();
    var m = A(a || [0, 0], 2), v = m[0], b = m[1], w = r.left, S = r.top, C = r.target, k = r.direction, M = r.hasFixed, E = r.offsetDelta, T = n.targets, _ = this.isDragging(), R = {};
    this.getEnabledAbles().forEach(function(G) {
      R["data-able-".concat(G.name.toLowerCase())] = !0;
    });
    var j = this._getAbleClassName(), y = T && T.length && (C || d) || o || !this._hasFirstTarget && this.state.isPersisted, I = this.controlBox || this.props.firstRenderState || this.props.persistData, P = [w - v, S - b];
    !d && n.useAccuratePosition && (P[0] += E[0], P[1] += E[1]);
    var L = {
      position: M ? "fixed" : "absolute",
      display: y ? "block" : "none",
      visibility: I ? "visible" : "hidden",
      transform: "translate3d(".concat(P[0], "px, ").concat(P[1], "px, ").concat(c, ")"),
      "--zoom": s,
      "--zoompx": "".concat(s, "px")
    };
    return f && (L["--moveable-line-padding"] = f), h && (L["--moveable-control-padding"] = h), B.createElement(
      u,
      N({ cspNonce: l, ref: Wn(this, "controlBox"), className: "".concat(mt("control-box", k === -1 ? "reverse" : "", _ ? "dragging" : ""), " ").concat(j, " ").concat(i) }, R, { onClick: this._onPreventClick, style: L }),
      this.renderAbles(),
      this._renderLines()
    );
  }, e.prototype.componentDidMount = function() {
    this.isMoveableMounted = !0, this.isUnmounted = !1;
    var n = this.props, r = n.parentMoveable, a = n.container;
    this._checkUpdateRootContainer(), this._checkUpdateViewContainer(), this._updateTargets(), this._updateNativeEvents(), this._updateEvents(), this.updateCheckInput(), this._updateObserver(this.props), !a && !r && !this.state.isPersisted && (this.updateRect("", !1, !1), this.forceUpdate());
  }, e.prototype.componentDidUpdate = function(n) {
    this._checkUpdateRootContainer(), this._checkUpdateViewContainer(), this._updateNativeEvents(), this._updateTargets(), this._updateEvents(), this.updateCheckInput(), this._updateObserver(n);
  }, e.prototype.componentWillUnmount = function() {
    var n, r;
    this.isMoveableMounted = !1, this.isUnmounted = !0, this._emitter.off(), (n = this._reiszeObserver) === null || n === void 0 || n.disconnect(), (r = this._mutationObserver) === null || r === void 0 || r.disconnect();
    var a = this._viewContainer;
    a && this._changeAbleViewClassNames([]), Tr(this, !1), Tr(this, !0);
    var i = this.events;
    for (var o in i) {
      var s = i[o];
      s && s.destroy();
    }
  }, e.prototype.getTargets = function() {
    var n = this.props.target;
    return n ? [n] : [];
  }, e.prototype.getAble = function(n) {
    var r = this.props.ables || [];
    return Le(r, function(a) {
      return a.name === n;
    });
  }, e.prototype.getContainer = function() {
    var n = this.props, r = n.parentMoveable, a = n.wrapperMoveable, i = n.container;
    return i || a && a.getContainer() || r && r.getContainer() || this.controlBox.parentElement;
  }, e.prototype.getControlBoxElement = function() {
    return this.controlBox;
  }, e.prototype.getDragElement = function() {
    return this._dragTarget;
  }, e.prototype.isMoveableElement = function(n) {
    var r;
    return n && (((r = n.getAttribute) === null || r === void 0 ? void 0 : r.call(n, "class")) || "").indexOf(Cl) > -1;
  }, e.prototype.dragStart = function(n, r) {
    r === void 0 && (r = n.target);
    var a = this.targetGesto, i = this.controlGesto;
    return a && $l(this)({ inputEvent: n }, r) ? a.isFlag() || a.triggerDragStart(n) : i && this.isMoveableElement(r) && (i.isFlag() || i.triggerDragStart(n)), this;
  }, e.prototype.hitTest = function(n) {
    var r = this.state, a = r.target, i = r.pos1, o = r.pos2, s = r.pos3, l = r.pos4, c = r.targetClientRect;
    if (!a)
      return 0;
    var u;
    if (Sa(n)) {
      var d = n.getBoundingClientRect();
      u = {
        left: d.left,
        top: d.top,
        width: d.width,
        height: d.height
      };
    } else
      u = N({ width: 0, height: 0 }, n);
    var f = u.left, h = u.top, m = u.width, v = u.height, b = Cs([i, o, l, s], c), w = lx(b, [
      [f, h],
      [f + m, h],
      [f + m, h + v],
      [f, h + v]
    ]), S = sa(b);
    return !w || !S ? 0 : Math.min(100, w / S * 100);
  }, e.prototype.isInside = function(n, r) {
    var a = this.state, i = a.target, o = a.pos1, s = a.pos2, l = a.pos3, c = a.pos4, u = a.targetClientRect;
    return i ? Fi([n, r], Cs([o, s, c, l], u)) : !1;
  }, e.prototype.updateRect = function(n, r, a) {
    a === void 0 && (a = !0);
    var i = this.props, o = !i.parentPosition && !i.wrapperMoveable;
    o && Or(!0);
    var s = i.parentMoveable, l = this.state, c = l.target || i.target, u = this.getContainer(), d = s ? s._rootContainer : this._rootContainer, f = Gs(this.controlBox, c, u, u, d || u, this._getRequestStyles());
    if (!c && this._hasFirstTarget && i.persistData) {
      var h = ld(i.persistData);
      for (var m in h)
        f[m] = h[m];
    }
    o && Or(), this.updateState(f, s ? !1 : a);
  }, e.prototype.isDragging = function(n) {
    var r, a, i = this.targetGesto, o = this.controlGesto;
    if (i != null && i.isFlag()) {
      if (!n)
        return !0;
      var s = i.getEventData();
      return !!(!((r = s[n]) === null || r === void 0) && r.isEventStart);
    }
    if (o != null && o.isFlag()) {
      if (!n)
        return !0;
      var s = o.getEventData();
      return !!(!((a = s[n]) === null || a === void 0) && a.isEventStart);
    }
    return !1;
  }, e.prototype.updateTarget = function(n) {
    this.updateRect(n, !0);
  }, e.prototype.getRect = function() {
    var n = this.state, r = Ze(this.state), a = A(r, 4), i = a[0], o = a[1], s = a[2], l = a[3], c = Ke(r), u = n.width, d = n.height, f = c.width, h = c.height, m = c.left, v = c.top, b = [n.left, n.top], w = Gt(b, n.origin), S = Gt(b, n.beforeOrigin), C = n.transformOrigin;
    return {
      width: f,
      height: h,
      left: m,
      top: v,
      pos1: i,
      pos2: o,
      pos3: s,
      pos4: l,
      offsetWidth: u,
      offsetHeight: d,
      beforeOrigin: S,
      origin: w,
      transformOrigin: C,
      rotation: this.getRotation()
    };
  }, e.prototype.getManager = function() {
    return this;
  }, e.prototype.stopDrag = function(n) {
    if (!n || n === "target") {
      var r = this.targetGesto;
      (r == null ? void 0 : r.isIdle()) === !1 && zs(this, !1), r == null || r.stop();
    }
    if (!n || n === "control") {
      var r = this.controlGesto;
      (r == null ? void 0 : r.isIdle()) === !1 && zs(this, !0), r == null || r.stop();
    }
  }, e.prototype.getRotation = function() {
    var n = this.state, r = n.pos1, a = n.pos2, i = n.direction;
    return fy(r, a, i);
  }, e.prototype.request = function(n, r, a) {
    r === void 0 && (r = {});
    var i = this, o = i.props, s = o.parentMoveable || o.wrapperMoveable || i, l = s.props.ables, c = o.groupable, u = Le(l, function(w) {
      return w.name === n;
    });
    if (this.isDragging() || !u || !u.request)
      return {
        request: function() {
          return this;
        },
        requestEnd: function() {
          return this;
        }
      };
    var d = u.request(i), f = a || r.isInstant, h = d.isControl ? "controlAbles" : "targetAbles", m = "".concat(c ? "Group" : "").concat(d.isControl ? "Control" : ""), v = st([], A(s[h]), !1), b = {
      request: function(w) {
        return fa(i, v, ["drag"], m, "", N(N({}, d.request(w)), { requestAble: n, isRequest: !0 }), f), b;
      },
      requestEnd: function() {
        return fa(i, v, ["drag"], m, "End", N(N({}, d.requestEnd()), { requestAble: n, isRequest: !0 }), f), b;
      }
    };
    return fa(i, v, ["drag"], m, "Start", N(N({}, d.requestStart(r)), { requestAble: n, isRequest: !0 }), f), f ? b.request(r).requestEnd() : b;
  }, e.prototype.getMoveables = function() {
    return [this];
  }, e.prototype.destroy = function() {
    this.componentWillUnmount();
  }, e.prototype.updateRenderPoses = function() {
    var n = this.getState(), r = this.props, a = r.padding, i = n.originalBeforeOrigin, o = n.transformOrigin, s = n.allMatrix, l = n.is3d, c = n.pos1, u = n.pos2, d = n.pos3, f = n.pos4, h = n.left, m = n.top, v = n.isPersisted, b = r.zoom || 1;
    if (!a && b <= 1) {
      n.renderPoses = [
        c,
        u,
        d,
        f
      ], n.renderLines = [
        [c, u],
        [u, f],
        [f, d],
        [d, c]
      ];
      return;
    }
    var w = ah(a || {}), S = w.left, C = w.top, k = w.bottom, M = w.right, E = l ? 4 : 3, T = [];
    v ? T = o : this.controlBox && r.groupable ? T = i : T = Gt(i, [h, m]);
    var _ = Bi(E, dr(T.map(function(L) {
      return -L;
    }), E), s, dr(o, E)), R = Ye(_, c, [-S, -C], E), j = Ye(_, u, [M, -C], E), y = Ye(_, d, [-S, k], E), I = Ye(_, f, [M, k], E);
    n.renderPoses = [
      R,
      j,
      y,
      I
    ], n.renderLines = [
      [R, j],
      [j, I],
      [I, y],
      [y, R]
    ];
    {
      var P = b / 2;
      n.renderLines = [
        [
          Ye(_, c, [-S - P, -C], E),
          Ye(_, u, [M + P, -C], E)
        ],
        [
          Ye(_, u, [M, -C - P], E),
          Ye(_, f, [M, k + P], E)
        ],
        [
          Ye(_, f, [M + P, k], E),
          Ye(_, d, [-S - P, k], E)
        ],
        [
          Ye(_, d, [-S, k + P], E),
          Ye(_, c, [-S, -C - P], E)
        ]
      ];
    }
  }, e.prototype.checkUpdate = function() {
    this._isPropTargetChanged = !1;
    var n = this.props, r = n.target, a = n.container, i = n.parentMoveable, o = this.state, s = o.target, l = o.container;
    if (!(!s && !r)) {
      this.updateAbles();
      var c = !Bs(s, r), u = c || !Bs(l, a);
      if (u) {
        var d = a || this.controlBox;
        d && this.unsetAbles(), this.updateState({ target: r, container: a }), !i && d && this.updateRect("End", !1, !1), this._isPropTargetChanged = c;
      }
    }
  }, e.prototype.waitToChangeTarget = function() {
    return new Promise(function() {
    });
  }, e.prototype.triggerEvent = function(n, r) {
    var a = this.props;
    if (this._emitter.trigger(n, r), a.parentMoveable && r.isRequest && !r.isRequestChild)
      return a.parentMoveable.triggerEvent(n, r, !0);
    var i = a[n];
    return i && i(r);
  }, e.prototype.useCSS = function(n, r) {
    var a = this.props.customStyledMap, i = n + r;
    return a[i] || (a[i] = lp(n, r)), a[i];
  }, e.prototype.getState = function() {
    var n, r = this.props;
    (r.target || !((n = r.targets) === null || n === void 0) && n.length) && (this._hasFirstTarget = !0);
    var a = this.controlBox, i = r.persistData, o = r.firstRenderState;
    if (o && !a)
      return o;
    if (!this._hasFirstTarget && i) {
      var s = ld(i);
      if (s)
        return this.updateState(s, !1), this.state;
    }
    return this.state.isPersisted = !1, this.state;
  }, e.prototype.updateSelectors = function() {
  }, e.prototype.unsetAbles = function() {
    var n = this;
    this.targetAbles.forEach(function(r) {
      r.unset && r.unset(n);
    });
  }, e.prototype.updateAbles = function(n, r) {
    n === void 0 && (n = this.props.ables), r === void 0 && (r = "");
    var a = this.props, i = a.triggerAblesSimultaneously, o = this.getEnabledAbles(n), s = "drag".concat(r, "Start"), l = "pinch".concat(r, "Start"), c = "drag".concat(r, "ControlStart"), u = vi(o, [s, l], i), d = vi(o, [c], i);
    this.enabledAbles = o, this.targetAbles = u, this.controlAbles = d;
  }, e.prototype.updateState = function(n, r) {
    if (r) {
      if (this.isUnmounted)
        return;
      this.setState(n);
    } else {
      var a = this.state;
      for (var i in n)
        a[i] = n[i];
    }
  }, e.prototype.getEnabledAbles = function(n) {
    n === void 0 && (n = this.props.ables);
    var r = this.props;
    return n.filter(function(a) {
      return a && (a.always && r[a.name] !== !1 || r[a.name]);
    });
  }, e.prototype.renderAbles = function() {
    var n = this, r = this.props, a = r.triggerAblesSimultaneously, i = {
      createElement: B.createElement
    };
    return this.renderState = {}, ly(th(vi(this.getEnabledAbles(), ["render"], a).map(function(o) {
      var s = o.render;
      return s(n, i) || [];
    })).filter(function(o) {
      return o;
    }), function(o) {
      var s = o.key;
      return s;
    }).map(function(o) {
      return o[0];
    });
  }, e.prototype.updateCheckInput = function() {
    this.targetGesto && (this.targetGesto.options.checkInput = this.props.checkInput);
  }, e.prototype._getRequestStyles = function() {
    var n = this.getEnabledAbles().reduce(function(r, a) {
      var i, o, s = (o = (i = a.requestStyle) === null || i === void 0 ? void 0 : i.call(a)) !== null && o !== void 0 ? o : [];
      return st(st([], A(r), !1), A(s), !1);
    }, st([], A(this.props.requestStyles || []), !1));
    return n;
  }, e.prototype._updateObserver = function(n) {
    this._updateResizeObserver(n), this._updateMutationObserver(n);
  }, e.prototype._updateEvents = function() {
    var n = this.targetAbles.length, r = this.controlAbles.length, a = this._dragTarget, i = !n && this.targetGesto || this._isTargetChanged(!0);
    i && (Tr(this, !1), this.updateState({ gestos: {} })), r || Tr(this, !0), a && n && !this.targetGesto && (this.targetGesto = ph(this, a, "")), !this.controlGesto && r && (this.controlGesto = hh(this, "Control"));
  }, e.prototype._updateTargets = function() {
    var n = this.props;
    this._prevPropTarget = this._propTarget, this._prevDragTarget = this._dragTarget, this._prevOriginalDragTarget = this._originalDragTarget, this._prevDragArea = n.dragArea, this._propTarget = n.target, this._originalDragTarget = n.dragTarget || n.target, this._dragTarget = bn(this._originalDragTarget, !0);
  }, e.prototype._renderLines = function() {
    var n = this.props, r = n, a = r.zoom, i = r.hideDefaultLines, o = r.hideChildMoveableDefaultLines, s = r.parentMoveable;
    if (i || s && o)
      return [];
    var l = this.getState(), c = {
      createElement: B.createElement
    };
    return l.renderLines.map(function(u, d) {
      return Ca(c, "", u[0], u[1], a, "render-line-".concat(d));
    });
  }, e.prototype._isTargetChanged = function(n) {
    var r = this.props, a = r.dragTarget || r.target, i = this._prevOriginalDragTarget, o = this._prevDragArea, s = r.dragArea, l = !s && i !== a, c = (n || s) && o !== s;
    return l || c || this._prevPropTarget != this._propTarget;
  }, e.prototype._updateNativeEvents = function() {
    var n = this, r = this.props, a = r.dragArea ? this.areaElement : this.state.target, i = this.events, o = $r(i);
    if (this._isTargetChanged())
      for (var s in i) {
        var l = i[s];
        l && l.destroy(), i[s] = null;
      }
    if (a) {
      var c = this.enabledAbles;
      o.forEach(function(u) {
        var d = vi(c, [u]), f = d.length > 0, h = i[u];
        if (!f) {
          h && (h.destroy(), i[u] = null);
          return;
        }
        h || (h = new Gy(a, n, u), i[u] = h), h.setAbles(d);
      });
    }
  }, e.prototype._checkUpdateRootContainer = function() {
    var n = this.props.rootContainer;
    !this._rootContainer && n && (this._rootContainer = bn(n, !0));
  }, e.prototype._checkUpdateViewContainer = function() {
    var n = this.props.viewContainer;
    !this._viewContainer && n && (this._viewContainer = bn(n, !0));
    var r = this._viewContainer;
    r && this._changeAbleViewClassNames(st(st([], A(this._getAbleViewClassNames()), !1), [
      this.isDragging() ? by : ""
    ], !1));
  }, e.prototype._changeAbleViewClassNames = function(n) {
    var r = this._viewContainer, a = Qp(n.filter(Boolean), function(c) {
      return c;
    }).map(function(c) {
      var u = A(c, 1), d = u[0];
      return d;
    }), i = this._viewClassNames, o = yl(i, a), s = o.removed, l = o.added;
    s.forEach(function(c) {
      Uf(r, i[c]);
    }), l.forEach(function(c) {
      gl(r, a[c]);
    }), this._viewClassNames = a;
  }, e.prototype._getAbleViewClassNames = function() {
    var n = this;
    return (this.getEnabledAbles().map(function(r) {
      var a;
      return ((a = r.viewClassName) === null || a === void 0 ? void 0 : a.call(r, n)) || "";
    }).join(" ") + " ".concat(this._getAbleClassName("-view"))).split(/\s+/g);
  }, e.prototype._getAbleClassName = function(n) {
    var r = this;
    n === void 0 && (n = "");
    var a = this.getEnabledAbles(), i = this.targetGesto, o = this.controlGesto, s = i != null && i.isFlag() ? i.getEventData() : {}, l = o != null && o.isFlag() ? o.getEventData() : {};
    return a.map(function(c) {
      var u, d, f, h = c.name, m = ((u = c.className) === null || u === void 0 ? void 0 : u.call(c, r)) || "";
      return (!((d = s[h]) === null || d === void 0) && d.isEventStart || !((f = l[h]) === null || f === void 0) && f.isEventStart) && (m += " ".concat(mt("".concat(h).concat(n, "-dragging")))), m.trim();
    }).filter(Boolean).join(" ");
  }, e.prototype._updateResizeObserver = function(n) {
    var r, a = this.props, i = a.target, o = Ve(this.getControlBoxElement());
    if (!o.ResizeObserver || !i || !a.useResizeObserver) {
      (r = this._reiszeObserver) === null || r === void 0 || r.disconnect();
      return;
    }
    if (!(n.target === i && this._reiszeObserver)) {
      var s = new o.ResizeObserver(this.checkUpdateRect);
      s.observe(i, {
        box: "border-box"
      }), this._reiszeObserver = s;
    }
  }, e.prototype._updateMutationObserver = function(n) {
    var r = this, a, i = this.props, o = i.target, s = Ve(this.getControlBoxElement());
    if (!s.MutationObserver || !o || !i.useMutationObserver) {
      (a = this._mutationObserver) === null || a === void 0 || a.disconnect();
      return;
    }
    if (!(n.target === o && this._mutationObserver)) {
      var l = new s.MutationObserver(function(c) {
        var u, d;
        try {
          for (var f = Cx(c), h = f.next(); !h.done; h = f.next()) {
            var m = h.value;
            m.type === "attributes" && m.attributeName === "style" && r.checkUpdateRect();
          }
        } catch (v) {
          u = { error: v };
        } finally {
          try {
            h && !h.done && (d = f.return) && d.call(f);
          } finally {
            if (u) throw u.error;
          }
        }
      });
      l.observe(o, {
        attributes: !0
      }), this._mutationObserver = l;
    }
  }, e.defaultProps = {
    dragTargetSelf: !1,
    target: null,
    dragTarget: null,
    container: null,
    rootContainer: null,
    origin: !0,
    parentMoveable: null,
    wrapperMoveable: null,
    isWrapperMounted: !1,
    parentPosition: null,
    warpSelf: !1,
    svgOrigin: "",
    dragContainer: null,
    useResizeObserver: !1,
    useMutationObserver: !1,
    preventDefault: !0,
    preventRightClick: !0,
    preventWheelClick: !0,
    linePadding: 0,
    controlPadding: 0,
    ables: [],
    pinchThreshold: 20,
    dragArea: !1,
    passDragArea: !1,
    transformOrigin: "",
    className: "",
    zoom: 1,
    triggerAblesSimultaneously: !1,
    padding: {},
    pinchOutside: !0,
    checkInput: !1,
    dragFocusedInput: !1,
    groupable: !1,
    hideDefaultLines: !1,
    cspNonce: "",
    translateZ: 0,
    cssStyled: null,
    customStyledMap: {},
    props: {},
    stopPropagation: !1,
    preventClickDefault: !1,
    preventClickEventOnDrag: !0,
    flushSync: Wp,
    firstRenderState: null,
    persistData: null,
    viewContainer: null,
    requestStyles: [],
    useAccuratePosition: !1
  }, e;
})(B.PureComponent), Wl = {
  name: "groupable",
  props: [
    "defaultGroupRotate",
    "useDefaultGroupRotate",
    "defaultGroupOrigin",
    "groupable",
    "groupableProps",
    "targetGroups",
    "hideChildMoveableDefaultLines"
  ],
  events: [],
  render: function(t, e) {
    var n, r = t.props, a = r.targets || [], i = t.getState(), o = i.left, s = i.top, l = i.isPersisted, c = r.zoom || 1, u = t.renderGroupRects, d = ((n = r.persistData) === null || n === void 0 ? void 0 : n.children) || [];
    l ? a = d.map(function() {
      return null;
    }) : d = [];
    var f = _r(t, "parentPosition", [o, s], function(m) {
      return m.join(",");
    }), h = _r(t, "requestStyles", t.getRequestChildStyles(), function(m) {
      return m.join(",");
    });
    return t.moveables = t.moveables.slice(0, a.length), st(st([], A(a.map(function(m, v) {
      return e.createElement(zr, { key: "moveable" + v, ref: Yf(t, "moveables", v), target: m, origin: !1, requestStyles: h, cssStyled: r.cssStyled, customStyledMap: r.customStyledMap, useResizeObserver: r.useResizeObserver, useMutationObserver: r.useMutationObserver, hideChildMoveableDefaultLines: r.hideChildMoveableDefaultLines, parentMoveable: t, parentPosition: [o, s], persistData: d[v], zoom: c });
    })), !1), A(th(u.map(function(m, v) {
      var b = m.pos1, w = m.pos2, S = m.pos3, C = m.pos4, k = [b, w, S, C];
      return [
        [0, 1],
        [1, 3],
        [3, 2],
        [2, 0]
      ].map(function(M, E) {
        var T = A(M, 2), _ = T[0], R = T[1];
        return Ca(e, "", bt(k[_], f), bt(k[R], f), c, "group-rect-".concat(v, "-").concat(E));
      });
    }))), !1);
  }
}, Yy = Ra("clickable", {
  props: [
    "clickable"
  ],
  events: [
    "click",
    "clickGroup"
  ],
  always: !0,
  dragRelation: "weak",
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  dragStart: function() {
  },
  dragControlStart: function() {
  },
  dragGroupStart: function(t, e) {
    e.datas.inputTarget = e.inputEvent && e.inputEvent.target;
  },
  dragEnd: function(t, e) {
    var n = t.props.target, r = e.inputEvent, a = e.inputTarget, i = t.isMoveableElement(a), o = !i && t.controlBox.contains(a);
    if (!(!r || !a || e.isDrag || t.isMoveableElement(a) || o)) {
      var s = n.contains(a);
      ft(t, "onClick", Nt(t, e, {
        isDouble: e.isDouble,
        inputTarget: a,
        isTarget: n === a,
        moveableTarget: t.props.target,
        containsTarget: s
      }));
    }
  },
  dragGroupEnd: function(t, e) {
    var n = e.inputEvent, r = e.inputTarget;
    if (!(!n || !r || e.isDrag || t.isMoveableElement(r) || e.datas.inputTarget === r)) {
      var a = t.props.targets, i = a.indexOf(r), o = i > -1, s = !1;
      i === -1 && (i = In(a, function(l) {
        return l.contains(r);
      }), s = i > -1), ft(t, "onClickGroup", Nt(t, e, {
        isDouble: e.isDouble,
        targets: a,
        inputTarget: r,
        targetIndex: i,
        isTarget: o,
        containsTarget: s,
        moveableTarget: a[i]
      }));
    }
  },
  dragControlEnd: function(t, e) {
    this.dragEnd(t, e);
  },
  dragGroupControlEnd: function(t, e) {
    this.dragEnd(t, e);
  }
});
function yr(t) {
  var e = t.originalDatas.draggable;
  return e || (t.originalDatas.draggable = {}, e = t.originalDatas.draggable), N(N({}, t), { datas: e });
}
var Hy = Ra("edgeDraggable", {
  css: [
    `.edge.edgeDraggable.line {
cursor: move;
}`
  ],
  render: function(t, e) {
    var n = t.props, r = n.edgeDraggable;
    return r ? Cp(e, "edgeDraggable", r, t.getState().renderPoses, n.zoom) : [];
  },
  dragCondition: function(t, e) {
    var n, r = t.props, a = (n = e.inputEvent) === null || n === void 0 ? void 0 : n.target;
    return !r.edgeDraggable || !a ? !1 : !r.draggable && de(a, mt("direction")) && de(a, mt("edge")) && de(a, mt("edgeDraggable"));
  },
  dragStart: function(t, e) {
    return De.dragStart(t, yr(e));
  },
  drag: function(t, e) {
    return De.drag(t, yr(e));
  },
  dragEnd: function(t, e) {
    return De.dragEnd(t, yr(e));
  },
  dragGroupCondition: function(t, e) {
    var n, r = t.props, a = (n = e.inputEvent) === null || n === void 0 ? void 0 : n.target;
    return !r.edgeDraggable || !a ? !1 : !r.draggable && de(a, mt("direction")) && de(a, mt("line"));
  },
  dragGroupStart: function(t, e) {
    return De.dragGroupStart(t, yr(e));
  },
  dragGroup: function(t, e) {
    return De.dragGroup(t, yr(e));
  },
  dragGroupEnd: function(t, e) {
    return De.dragGroupEnd(t, yr(e));
  },
  unset: function(t) {
    return De.unset(t);
  }
}), vh = {
  name: "individualGroupable",
  props: [
    "individualGroupable",
    "individualGroupableProps"
  ],
  events: []
}, Xy = [
  dh,
  sh,
  qb,
  hy,
  De,
  Hy,
  Ns,
  gy,
  my,
  Rb,
  Sy,
  Cy,
  yy,
  Oy,
  Ny,
  By,
  Wl,
  vh,
  Yy,
  oh,
  fh
];
function cd(t, e) {
  var n = A(t, 3), r = n[0], a = n[1], i = n[2];
  return (r * e[0] + a * e[1] + i) / Math.sqrt(r * r + a * a);
}
function bi(t, e) {
  var n = A(t, 2), r = n[0], a = n[1];
  return -r * e[0] - a * e[1];
}
function ud(t, e) {
  return Math.max.apply(Math, st([], A(t.map(function(n) {
    var r = A(n, 4), a = r[0], i = r[1], o = r[2], s = r[3];
    return Math.max(a[e], i[e], o[e], s[e]);
  })), !1));
}
function dd(t, e) {
  return Math.min.apply(Math, st([], A(t.map(function(n) {
    var r = A(n, 4), a = r[0], i = r[1], o = r[2], s = r[3];
    return Math.min(a[e], i[e], o[e], s[e]);
  })), !1));
}
function Vy(t, e) {
  var n, r, a, i = [0, 0], o = [0, 0], s = [0, 0], l = [0, 0], c = 0, u = 0;
  if (!t.length)
    return {
      pos1: i,
      pos2: o,
      pos3: s,
      pos4: l,
      minX: 0,
      minY: 0,
      maxX: 0,
      maxY: 0,
      width: c,
      height: u,
      rotation: e
    };
  var d = _t(e, je);
  if (d % 90) {
    var f = d / 180 * Math.PI, h = Math.tan(f), m = -1 / h, v = [js, Nu], b = [[0, 0], [0, 0]], w = [js, Nu], S = [[0, 0], [0, 0]];
    t.forEach(function(Z) {
      Z.forEach(function(rt) {
        var tt = cd([-h, 1, 0], rt), et = cd([-m, 1, 0], rt);
        v[0] > tt && (b[0] = rt, v[0] = tt), v[1] < tt && (b[1] = rt, v[1] = tt), w[0] > et && (S[0] = rt, w[0] = et), w[1] < et && (S[1] = rt, w[1] = et);
      });
    });
    var C = A(b, 2), k = C[0], M = C[1], E = A(S, 2), T = E[0], _ = E[1], R = [-h, 1, bi([-h, 1], k)], j = [-h, 1, bi([-h, 1], M)], y = [-m, 1, bi([-m, 1], T)], I = [-m, 1, bi([-m, 1], _)];
    n = A([
      [R, y],
      [R, I],
      [j, y],
      [j, I]
    ].map(function(Z) {
      var rt = A(Z, 2), tt = rt[0], et = rt[1];
      return wl(tt, et)[0];
    }), 4), i = n[0], o = n[1], s = n[2], l = n[3], c = w[1] - w[0], u = v[1] - v[0];
  } else {
    var P = dd(t, 0), L = dd(t, 1), G = ud(t, 0), q = ud(t, 1);
    if (i = [P, L], o = [G, L], s = [P, q], l = [G, q], c = G - P, u = q - L, d % 180) {
      var z = [s, i, l, o];
      r = A(z, 4), i = r[0], o = r[1], s = r[2], l = r[3], c = q - L, u = G - P;
    }
  }
  if (d % 360 > 180) {
    var z = [l, s, o, i];
    a = A(z, 4), i = a[0], o = a[1], s = a[2], l = a[3];
  }
  var F = fr([i, o, s, l]), Y = F.minX, W = F.minY, V = F.maxX, J = F.maxY;
  return {
    pos1: i,
    pos2: o,
    pos3: s,
    pos4: l,
    width: c,
    height: u,
    minX: Y,
    minY: W,
    maxX: V,
    maxY: J,
    rotation: e
  };
}
function mh(t, e) {
  var n = e.map(function(r) {
    if (re(r)) {
      var a = mh(t, r), i = a.length;
      return i > 1 ? a : i === 1 ? a[0] : null;
    } else {
      var o = Le(t, function(s) {
        var l = s.manager;
        return l.props.target === r;
      });
      return o ? (o.finded = !0, o.manager) : null;
    }
  }).filter(Boolean);
  return n.length === 1 && re(n[0]) ? n[0] : n;
}
var Ky = /* @__PURE__ */ (function(t) {
  ja(e, t);
  function e() {
    var n = t !== null && t.apply(this, arguments) || this;
    return n.differ = new np(), n.moveables = [], n.transformOrigin = "50% 50%", n.renderGroupRects = [], n._targetGroups = [], n._hasFirstTargets = !1, n;
  }
  return e.prototype.componentDidMount = function() {
    t.prototype.componentDidMount.call(this);
  }, e.prototype.checkUpdate = function() {
    this._isPropTargetChanged = !1, this.updateAbles();
  }, e.prototype.getTargets = function() {
    return this.props.targets;
  }, e.prototype.updateRect = function(n, r, a) {
    var i;
    a === void 0 && (a = !0);
    var o = this.state;
    if (!this.controlBox || o.isPersisted)
      return;
    Or(!0), this.moveables.forEach(function(pt) {
      pt.updateRect(n, !1, !1);
    });
    var s = this.props, l = this.moveables, c = o.target || s.target, u = l.map(function(pt) {
      return { finded: !1, manager: pt };
    }), d = this.props.targetGroups || [], f = mh(u, d), h = s.useDefaultGroupRotate;
    f.push.apply(f, st([], A(u.filter(function(pt) {
      var wt = pt.finded;
      return !wt;
    }).map(function(pt) {
      var wt = pt.manager;
      return wt;
    })), !1));
    var m = [], v = !r || n !== "" && s.updateGroup, b = s.defaultGroupRotate || 0;
    if (!this._hasFirstTargets) {
      var w = (i = s.persistData) === null || i === void 0 ? void 0 : i.rotation;
      w != null && (b = w);
    }
    function S(pt, wt, Ct) {
      var it = pt.map(function(Tt) {
        if (re(Tt)) {
          var kt = S(Tt, wt), At = [kt.pos1, kt.pos2, kt.pos3, kt.pos4];
          return m.push(kt), { poses: At, rotation: kt.rotation };
        } else
          return {
            poses: Ze(Tt.state),
            rotation: Tt.getRotation()
          };
      }), dt = it.map(function(Tt) {
        var kt = Tt.rotation;
        return kt;
      }), Ot = 0, Q = dt[0], ot = dt.every(function(Tt) {
        return Math.abs(Q - Tt) < 0.1;
      });
      v ? Ot = !h && ot ? Q : b : Ot = !h && !Ct && ot ? Q : wt;
      var gt = it.map(function(Tt) {
        var kt = Tt.poses;
        return kt;
      }), Dt = Vy(gt, Ot);
      return Dt;
    }
    var C = S(f, this.rotation, !0);
    v && (this.rotation = C.rotation, this.transformOrigin = s.defaultGroupOrigin || "50% 50%", this.scale = [1, 1]), this._targetGroups = d, this.renderGroupRects = m;
    var k = this.transformOrigin, M = this.rotation, E = this.scale, T = C.width, _ = C.height, R = C.minX, j = C.minY, y = py([
      [0, 0],
      [T, 0],
      [0, _],
      [T, _]
    ], Bl(k, T, _), this.rotation / 180 * Math.PI), I = fr(y.result), P = I.minX, L = I.minY, G = " rotate(".concat(M, "deg)") + " scale(".concat(Te(E[0]), ", ").concat(Te(E[1]), ")"), q = "translate(".concat(-P, "px, ").concat(-L, "px)").concat(G);
    this.controlBox.style.transform = "translate3d(".concat(R, "px, ").concat(j, "px, ").concat(this.props.translateZ || 0, ")"), c.style.cssText += "left:0px;top:0px;" + "transform-origin:".concat(k, ";") + "width:".concat(T, "px;height:").concat(_, "px;") + "transform: ".concat(q), o.width = T, o.height = _;
    var z = this.getContainer(), F = Gs(this.controlBox, c, this.controlBox, this.getContainer(), this._rootContainer || z, []), Y = [F.left, F.top], W = A(Ze(F), 4), V = W[0], J = W[1], Z = W[2], rt = W[3], tt = fr([V, J, Z, rt]), et = [tt.minX, tt.minY], ut = Te(E[0] * E[1]);
    F.pos1 = bt(V, et), F.pos2 = bt(J, et), F.pos3 = bt(Z, et), F.pos4 = bt(rt, et), F.left = R - F.left + et[0], F.top = j - F.top + et[1], F.origin = bt(Gt(Y, F.origin), et), F.beforeOrigin = bt(Gt(Y, F.beforeOrigin), et), F.originalBeforeOrigin = Gt(Y, F.originalBeforeOrigin), F.transformOrigin = bt(Gt(Y, F.transformOrigin), et), c.style.transform = "translate(".concat(-P - et[0], "px, ").concat(-L - et[1], "px)") + G, Or(), this.updateState(N(N({}, F), { posDelta: et, direction: ut, beforeDirection: ut }), a);
  }, e.prototype.getRect = function() {
    return N(N({}, t.prototype.getRect.call(this)), { children: this.moveables.map(function(n) {
      return n.getRect();
    }) });
  }, e.prototype.triggerEvent = function(n, r, a) {
    if (a || n.indexOf("Group") > -1)
      return t.prototype.triggerEvent.call(this, n, r);
    this._emitter.trigger(n, r);
  }, e.prototype.getRequestChildStyles = function() {
    var n = this.getEnabledAbles().reduce(function(r, a) {
      var i, o, s = (o = (i = a.requestChildStyle) === null || i === void 0 ? void 0 : i.call(a)) !== null && o !== void 0 ? o : [];
      return st(st([], A(r), !1), A(s), !1);
    }, []);
    return n;
  }, e.prototype.getMoveables = function() {
    return st([], A(this.moveables), !1);
  }, e.prototype.updateAbles = function() {
    t.prototype.updateAbles.call(this, st(st([], A(this.props.ables), !1), [Wl], !1), "Group");
  }, e.prototype._updateTargets = function() {
    t.prototype._updateTargets.call(this), this._originalDragTarget = this.props.dragTarget || this.areaElement, this._dragTarget = bn(this._originalDragTarget, !0);
  }, e.prototype._updateEvents = function() {
    var n = this.state, r = this.props, a = this._prevDragTarget, i = r.dragTarget || this.areaElement, o = r.targets, s = this.differ.update(o), l = s.added, c = s.changed, u = s.removed, d = l.length || u.length;
    (d || this._prevOriginalDragTarget !== this._originalDragTarget) && (Tr(this, !1), Tr(this, !0), this.updateState({ gestos: {} })), a !== i && (n.target = null), n.target || (n.target = this.areaElement, this.controlBox.style.display = "block"), n.target && (this.targetGesto || (this.targetGesto = ph(this, this._dragTarget, "Group")), this.controlGesto || (this.controlGesto = hh(this, "GroupControl")));
    var f = !Bs(n.container, r.container);
    f && (n.container = r.container), (f || d || this.transformOrigin !== (r.defaultGroupOrigin || "50% 50%") || c.length || o.length && !rh(this._targetGroups, r.targetGroups || [])) && (this.updateRect(), this._hasFirstTargets = !0), this._isPropTargetChanged = !!d;
  }, e.prototype._updateObserver = function() {
  }, e.defaultProps = N(N({}, zr.defaultProps), { transformOrigin: ["50%", "50%"], groupable: !0, dragArea: !0, keepRatio: !0, targets: [], defaultGroupRotate: 0, defaultGroupOrigin: "50% 50%" }), e;
})(zr), qy = /* @__PURE__ */ (function(t) {
  ja(e, t);
  function e() {
    var n = t !== null && t.apply(this, arguments) || this;
    return n.moveables = [], n;
  }
  return e.prototype.render = function() {
    var n = this, r, a = this.props, i = a.cspNonce, o = a.cssStyled, s = a.persistData, l = a.targets || [], c = l.length, u = this.isUnmounted || !c, d = (r = s == null ? void 0 : s.children) !== null && r !== void 0 ? r : [];
    return u && !c && d.length ? l = d.map(function() {
      return null;
    }) : u || (d = []), B.createElement(o, { cspNonce: i, ref: Wn(this, "controlBox"), className: mt("control-box") }, l.map(function(f, h) {
      var m, v, b = (v = (m = a.individualGroupableProps) === null || m === void 0 ? void 0 : m.call(a, f, h)) !== null && v !== void 0 ? v : {};
      return B.createElement(zr, N({ key: "moveable" + h, ref: Yf(n, "moveables", h) }, a, b, { target: f, wrapperMoveable: n, isWrapperMounted: n.isMoveableMounted, persistData: d[h] }));
    }));
  }, e.prototype.componentDidMount = function() {
  }, e.prototype.componentDidUpdate = function() {
  }, e.prototype.getTargets = function() {
    return this.props.targets;
  }, e.prototype.updateRect = function(n, r, a) {
    a === void 0 && (a = !0), Or(!0), this.moveables.forEach(function(i) {
      i.updateRect(n, r, a);
    }), Or();
  }, e.prototype.getRect = function() {
    return N(N({}, t.prototype.getRect.call(this)), { children: this.moveables.map(function(n) {
      return n.getRect();
    }) });
  }, e.prototype.request = function(n, r, a) {
    r === void 0 && (r = {});
    var i = this.moveables.map(function(l) {
      return l.request(n, N(N({}, r), { isInstant: !1 }), !1);
    }), o = a || r.isInstant, s = {
      request: function(l) {
        return i.forEach(function(c) {
          return c.request(l);
        }), this;
      },
      requestEnd: function() {
        return i.forEach(function(l) {
          return l.requestEnd();
        }), this;
      }
    };
    return o ? s.request(r).requestEnd() : s;
  }, e.prototype.dragStart = function(n, r) {
    r === void 0 && (r = n.target);
    var a = r, i = Le(this.moveables, function(o) {
      var s = o.getTargets()[0], l = o.getControlBoxElement(), c = o.getDragElement();
      return !s || !c ? !1 : c === a || c.contains(a) || c !== s && s === a || s.contains(a) || l === a || l.contains(a);
    });
    return i && i.dragStart(n, r), this;
  }, e.prototype.hitTest = function() {
    return 0;
  }, e.prototype.isInside = function() {
    return !1;
  }, e.prototype.isDragging = function() {
    return !1;
  }, e.prototype.getDragElement = function() {
    return null;
  }, e.prototype.getMoveables = function() {
    return st([], A(this.moveables), !1);
  }, e.prototype.updateRenderPoses = function() {
  }, e.prototype.checkUpdate = function() {
  }, e.prototype.triggerEvent = function() {
  }, e.prototype.updateAbles = function() {
  }, e.prototype._updateEvents = function() {
  }, e.prototype._updateObserver = function() {
  }, e;
})(zr);
function xh(t, e) {
  var n = [];
  return t.forEach(function(r) {
    if (r) {
      if (qe(r)) {
        e[r] && n.push.apply(n, st([], A(e[r]), !1));
        return;
      }
      re(r) ? n.push.apply(n, st([], A(xh(r, e)), !1)) : n.push(r);
    }
  }), n;
}
function bh(t, e) {
  var n = [];
  return t.forEach(function(r) {
    if (r) {
      if (qe(r)) {
        e[r] && n.push.apply(n, st([], A(e[r]), !1));
        return;
      }
      re(r) ? n.push(bh(r, e)) : n.push(r);
    }
  }), n;
}
function yh(t, e) {
  return t.length !== e.length || t.some(function(n, r) {
    var a = e[r];
    return !n && !a ? !1 : n != a ? re(n) && re(a) ? yh(n, a) : !0 : !1;
  });
}
var Uy = /* @__PURE__ */ (function(t) {
  ja(e, t);
  function e() {
    var n = t !== null && t.apply(this, arguments) || this;
    return n.refTargets = [], n.selectorMap = {}, n._differ = new np(), n._elementTargets = [], n._tmpRefTargets = [], n._tmpSelectorMap = {}, n._onChangeTargets = null, n;
  }
  return e.makeStyled = function() {
    var n = {}, r = this.getTotalAbles();
    r.forEach(function(i) {
      var o = i.css;
      o && o.forEach(function(s) {
        n[s] = !0;
      });
    });
    var a = $r(n).join(`
`);
    this.defaultStyled = lp("div", y0(Cl, Nx + a));
  }, e.getTotalAbles = function() {
    return st([sh, Wl, vh, oh], A(this.defaultAbles), !1);
  }, e.prototype.render = function() {
    var n, r = this.constructor;
    r.defaultStyled || r.makeStyled();
    var a = this.props, i = a.ables, o = a.props, s = wx(a, ["ables", "props"]), l = A(this._updateRefs(!0), 2), c = l[0], u = l[1], d = xh(c, u), f = d.length > 1, h = r.getTotalAbles(), m = st(st([], A(h), !1), A(i || []), !1), v = N(N(N({}, s), o || {}), { ables: m, cssStyled: r.defaultStyled, customStyledMap: r.customStyledMap });
    this._elementTargets = d;
    var b = null, w = this.moveable, S = s.persistData;
    if (S != null && S.children && (f = !0), s.individualGroupable)
      return B.createElement(qy, N({ key: "individual-group", ref: Wn(this, "moveable") }, v, { target: null, targets: d }));
    if (f) {
      var C = bh(c, u);
      if (w && !w.props.groupable && !w.props.individualGroupable) {
        var k = w.props.target;
        k && d.indexOf(k) > -1 && (b = N({}, w.state));
      }
      return B.createElement(Ky, N({ key: "group", ref: Wn(this, "moveable") }, v, (n = s.groupableProps) !== null && n !== void 0 ? n : {}, { target: null, targets: d, targetGroups: C, firstRenderState: b }));
    } else {
      var M = d[0];
      if (w && (w.props.groupable || w.props.individualGroupable)) {
        var E = w.moveables || [], T = Le(E, function(_) {
          return _.props.target === M;
        });
        T && (b = N({}, T.state));
      }
      return B.createElement(zr, N({ key: "single", ref: Wn(this, "moveable") }, v, { target: M, firstRenderState: b }));
    }
  }, e.prototype.componentDidMount = function() {
    this._checkChangeTargets();
  }, e.prototype.componentDidUpdate = function() {
    this._checkChangeTargets();
  }, e.prototype.componentWillUnmount = function() {
    this.selectorMap = {}, this.refTargets = [];
  }, e.prototype.getTargets = function() {
    var n, r;
    return (r = (n = this.moveable) === null || n === void 0 ? void 0 : n.getTargets()) !== null && r !== void 0 ? r : [];
  }, e.prototype.updateSelectors = function() {
    this.selectorMap = {}, this._updateRefs(), this.forceUpdate();
  }, e.prototype.waitToChangeTarget = function() {
    var n = this, r;
    return this._onChangeTargets = function() {
      n._onChangeTargets = null, r();
    }, new Promise(function(a) {
      r = a;
    });
  }, e.prototype.waitToChangeTargets = function() {
    return this.waitToChangeTarget();
  }, e.prototype.getManager = function() {
    return this.moveable;
  }, e.prototype.getMoveables = function() {
    return this.moveable.getMoveables();
  }, e.prototype.getDragElement = function() {
    return this.moveable.getDragElement();
  }, e.prototype._updateRefs = function(n) {
    var r = this.refTargets, a = zl(this.props.target || this.props.targets), i = typeof document < "u", o = yh(r, a), s = this.selectorMap, l = {};
    return this.refTargets.forEach(function c(u) {
      if (qe(u)) {
        var d = s[u];
        d ? l[u] = s[u] : i && (o = !0, l[u] = [].slice.call(document.querySelectorAll(u)));
      } else re(u) && u.forEach(c);
    }), this._tmpRefTargets = a, this._tmpSelectorMap = l, [
      a,
      l,
      !n && o
    ];
  }, e.prototype._checkChangeTargets = function() {
    var n, r, a;
    this.refTargets = this._tmpRefTargets, this.selectorMap = this._tmpSelectorMap;
    var i = this._differ.update(this._elementTargets), o = i.added, s = i.removed, l = o.length || s.length;
    l && ((r = (n = this.props).onChangeTargets) === null || r === void 0 || r.call(n, {
      moveable: this.moveable,
      targets: this._elementTargets
    }), (a = this._onChangeTargets) === null || a === void 0 || a.call(this));
    var c = A(this._updateRefs(), 3), u = c[0], d = c[1], f = c[2];
    this.refTargets = u, this.selectorMap = d, f && this.forceUpdate();
  }, e.defaultAbles = [], e.customStyledMap = {}, e.defaultStyled = null, Sx([
    Hf(Lx)
  ], e.prototype, "moveable", void 0), e;
})(B.PureComponent), Zy = /* @__PURE__ */ (function(t) {
  ja(e, t);
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  return e.defaultAbles = Xy, e;
})(Uy), $s = function(t, e) {
  return $s = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (n[a] = r[a]);
  }, $s(t, e);
};
function Jy(t, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
  $s(t, e);
  function n() {
    this.constructor = t;
  }
  t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
function Qy(t, e) {
  return e = {
    exports: {}
  }, t(e, e.exports), e.exports;
}
var Na = Qy(function(t, e) {
  function n(l) {
    if (l && typeof l == "object") {
      var c = l.which || l.keyCode || l.charCode;
      c && (l = c);
    }
    if (typeof l == "number") return o[l];
    var u = String(l), d = r[u.toLowerCase()];
    if (d) return d;
    var d = a[u.toLowerCase()];
    if (d) return d;
    if (u.length === 1) return u.charCodeAt(0);
  }
  n.isEventKey = function(c, u) {
    if (c && typeof c == "object") {
      var d = c.which || c.keyCode || c.charCode;
      if (d == null)
        return !1;
      if (typeof u == "string") {
        var f = r[u.toLowerCase()];
        if (f)
          return f === d;
        var f = a[u.toLowerCase()];
        if (f)
          return f === d;
      } else if (typeof u == "number")
        return u === d;
      return !1;
    }
  }, e = t.exports = n;
  var r = e.code = e.codes = {
    backspace: 8,
    tab: 9,
    enter: 13,
    shift: 16,
    ctrl: 17,
    alt: 18,
    "pause/break": 19,
    "caps lock": 20,
    esc: 27,
    space: 32,
    "page up": 33,
    "page down": 34,
    end: 35,
    home: 36,
    left: 37,
    up: 38,
    right: 39,
    down: 40,
    insert: 45,
    delete: 46,
    command: 91,
    "left command": 91,
    "right command": 93,
    "numpad *": 106,
    "numpad +": 107,
    "numpad -": 109,
    "numpad .": 110,
    "numpad /": 111,
    "num lock": 144,
    "scroll lock": 145,
    "my computer": 182,
    "my calculator": 183,
    ";": 186,
    "=": 187,
    ",": 188,
    "-": 189,
    ".": 190,
    "/": 191,
    "`": 192,
    "[": 219,
    "\\": 220,
    "]": 221,
    "'": 222
  }, a = e.aliases = {
    windows: 91,
    "⇧": 16,
    "⌥": 18,
    "⌃": 17,
    "⌘": 91,
    ctl: 17,
    control: 17,
    option: 18,
    pause: 19,
    break: 19,
    caps: 20,
    return: 13,
    escape: 27,
    spc: 32,
    spacebar: 32,
    pgup: 33,
    pgdn: 34,
    ins: 45,
    del: 46,
    cmd: 91
  };
  /*!
   * Programatically add the following
   */
  for (i = 97; i < 123; i++) r[String.fromCharCode(i)] = i - 32;
  for (var i = 48; i < 58; i++) r[i - 48] = i;
  for (i = 1; i < 13; i++) r["f" + i] = i + 111;
  for (i = 0; i < 10; i++) r["numpad " + i] = i + 96;
  var o = e.names = e.title = {};
  for (i in r) o[r[i]] = i;
  for (var s in a)
    r[s] = a[s];
});
Na.code;
Na.codes;
Na.aliases;
var t1 = Na.names;
Na.title;
var fd = {
  "+": "plus",
  "left command": "meta",
  "right command": "meta"
}, pd = {
  shift: 1,
  ctrl: 2,
  alt: 3,
  meta: 4
};
function wh(t, e) {
  var n = (t1[t] || e || "").toLowerCase();
  for (var r in fd)
    n = n.replace(r, fd[r]);
  return n.replace(/\s/g, "");
}
function Sh(t, e) {
  e === void 0 && (e = wh(t.keyCode, t.key));
  var n = e1(t);
  return n.indexOf(e) === -1 && n.push(e), n.filter(Boolean);
}
function e1(t) {
  var e = [t.shiftKey && "shift", t.ctrlKey && "ctrl", t.altKey && "alt", t.metaKey && "meta"];
  return e.filter(Boolean);
}
function hd(t) {
  var e = t.slice();
  return e.sort(function(n, r) {
    var a = pd[n] || 5, i = pd[r] || 5;
    return a - i;
  }), e;
}
var gd, n1 = /* @__PURE__ */ (function(t) {
  Jy(e, t);
  function e(r) {
    r === void 0 && (r = window);
    var a = t.call(this) || this;
    return a.container = r, a.ctrlKey = !1, a.altKey = !1, a.shiftKey = !1, a.metaKey = !1, a.clear = function() {
      return a.ctrlKey = !1, a.altKey = !1, a.shiftKey = !1, a.metaKey = !1, a;
    }, a.keydownEvent = function(i) {
      a.triggerEvent("keydown", i);
    }, a.keyupEvent = function(i) {
      a.triggerEvent("keyup", i);
    }, a.blur = function() {
      a.clear(), a.trigger("blur");
    }, le(r, "blur", a.blur), le(r, "keydown", a.keydownEvent), le(r, "keyup", a.keyupEvent), a;
  }
  var n = e.prototype;
  return Object.defineProperty(e, "global", {
    /**
     */
    get: function() {
      return gd || (gd = new e());
    },
    enumerable: !1,
    configurable: !0
  }), e.setGlobal = function() {
    return this.global;
  }, n.destroy = function() {
    var r = this.container;
    this.clear(), this.off(), ne(r, "blur", this.blur), ne(r, "keydown", this.keydownEvent), ne(r, "keyup", this.keyupEvent);
  }, n.keydown = function(r, a) {
    return this.addEvent("keydown", r, a);
  }, n.offKeydown = function(r, a) {
    return this.removeEvent("keydown", r, a);
  }, n.offKeyup = function(r, a) {
    return this.removeEvent("keyup", r, a);
  }, n.keyup = function(r, a) {
    return this.addEvent("keyup", r, a);
  }, n.addEvent = function(r, a, i) {
    return re(a) ? this.on("".concat(r, ".").concat(hd(a).join(".")), i) : qe(a) ? this.on("".concat(r, ".").concat(a), i) : this.on(r, a), this;
  }, n.removeEvent = function(r, a, i) {
    return re(a) ? this.off("".concat(r, ".").concat(hd(a).join(".")), i) : qe(a) ? this.off("".concat(r, ".").concat(a), i) : this.off(r, a), this;
  }, n.triggerEvent = function(r, a) {
    this.ctrlKey = a.ctrlKey, this.shiftKey = a.shiftKey, this.altKey = a.altKey, this.metaKey = a.metaKey;
    var i = wh(a.keyCode, a.key), o = i === "ctrl" || i === "shift" || i === "meta" || i === "alt", s = {
      key: i,
      isToggle: o,
      inputEvent: a,
      keyCode: a.keyCode,
      ctrlKey: a.ctrlKey,
      altKey: a.altKey,
      shiftKey: a.shiftKey,
      metaKey: a.metaKey
    };
    this.trigger(r, s), this.trigger("".concat(r, ".").concat(i), s);
    var l = Sh(a, i);
    l.length > 1 && this.trigger("".concat(r, ".").concat(l.join(".")), s);
  }, e;
})(_a), Ws = function(t, e) {
  return Ws = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (n[a] = r[a]);
  }, Ws(t, e);
};
function Ch(t, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
  Ws(t, e);
  function n() {
    this.constructor = t;
  }
  t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
var se = function() {
  return se = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, se.apply(this, arguments);
};
function r1(t, e) {
  var n = {};
  for (var r in t) Object.prototype.hasOwnProperty.call(t, r) && e.indexOf(r) < 0 && (n[r] = t[r]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function") for (var a = 0, r = Object.getOwnPropertySymbols(t); a < r.length; a++)
    e.indexOf(r[a]) < 0 && Object.prototype.propertyIsEnumerable.call(t, r[a]) && (n[r[a]] = t[r[a]]);
  return n;
}
function a1(t, e, n, r) {
  var a = arguments.length, i = a < 3 ? e : r === null ? r = Object.getOwnPropertyDescriptor(e, n) : r, o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") i = Reflect.decorate(t, e, n, r);
  else for (var s = t.length - 1; s >= 0; s--) (o = t[s]) && (i = (a < 3 ? o(i) : a > 3 ? o(e, n, i) : o(e, n)) || i);
  return a > 3 && i && Object.defineProperty(e, n, i), i;
}
function pa(t, e, n) {
  for (var r = 0, a = e.length, i; r < a; r++)
    (i || !(r in e)) && (i || (i = Array.prototype.slice.call(e, 0, r)), i[r] = e[r]);
  return t.concat(i || Array.prototype.slice.call(e));
}
function i1(t) {
  if ("touches" in t) {
    var e = t.touches[0] || t.changedTouches[0];
    return {
      clientX: e.clientX,
      clientY: e.clientY
    };
  } else
    return {
      clientX: t.clientX,
      clientY: t.clientY
    };
}
function o1(t) {
  if (typeof Map > "u")
    return t.filter(function(n, r) {
      return t.indexOf(n) === r;
    });
  var e = /* @__PURE__ */ new Map();
  return t.filter(function(n) {
    return e.has(n) ? !1 : (e.set(n, !0), !0);
  });
}
function s1(t, e, n) {
  var r = on(t);
  return r.elementFromPoint && r.elementFromPoint(e, n) || null;
}
function kh(t, e, n) {
  var r = t.tag, a = t.children, i = t.attributes, o = t.className, s = t.style, l = e || on(n).createElement(r);
  for (var c in i)
    l.setAttribute(c, i[c]);
  var u = l.children;
  if (a.forEach(function(f, h) {
    kh(f, u[h], l);
  }), o && o.split(/\s+/g).forEach(function(f) {
    f && !de(l, f) && gl(l, f);
  }), s) {
    var d = l.style;
    for (var c in s)
      d[c] = s[c];
  }
  return !e && n && n.appendChild(l), l;
}
function l1(t, e) {
  for (var n = [], r = 2; r < arguments.length; r++)
    n[r - 2] = arguments[r];
  var a = e || {}, i = a.className, o = i === void 0 ? "" : i, s = a.style, l = s === void 0 ? {} : s, c = r1(a, ["className", "style"]);
  return {
    tag: t,
    className: o,
    style: l,
    attributes: c,
    children: n
  };
}
function Jo(t, e, n) {
  t !== e && n(t, e);
}
function vd(t, e, n) {
  var r;
  n === void 0 && (n = t.data.boundArea);
  var a = t.distX, i = a === void 0 ? 0 : a, o = t.distY, s = o === void 0 ? 0 : o, l = t.data, c = l.startX, u = l.startY;
  if (e > 0) {
    var d = Math.sqrt((i * i + s * s) / (1 + e * e)), f = e * d;
    i = (i >= 0 ? 1 : -1) * f, s = (s >= 0 ? 1 : -1) * d;
  }
  var h = Math.abs(i), m = Math.abs(s), v = i < 0 ? c - n.left : n.right - c, b = s < 0 ? u - n.top : n.bottom - u;
  r = hl([h, m], [0, 0], [v, b], !!e), h = r[0], m = r[1], i = (i >= 0 ? 1 : -1) * h, s = (s >= 0 ? 1 : -1) * m;
  var w = Math.min(0, i), S = Math.min(0, s), C = c + w, k = u + S;
  return {
    left: C,
    top: k,
    right: C + h,
    bottom: k + m,
    width: h,
    height: m
  };
}
function yi(t) {
  var e = t.getBoundingClientRect(), n = e.left, r = e.top, a = e.width, i = e.height;
  return {
    pos1: [n, r],
    pos2: [n + a, r],
    pos3: [n, r + i],
    pos4: [n + a, r + i]
  };
}
function md(t, e, n) {
  var r = kr(t, e), a = r.list, i = r.prevList, o = r.added, s = r.removed, l = r.maintained;
  return pa(pa(pa([], o.map(function(c) {
    return a[c];
  }), !0), s.map(function(c) {
    return i[c];
  }), !0), n ? l.map(function(c) {
    var u = c[1];
    return a[u];
  }) : []);
}
function xd(t) {
  for (var e = 0, n = t.length, r = 1; r < n; ++r)
    e = Math.max(xn(t[r], t[r - 1]), e);
  return e;
}
var Eh = sp(`
:host {
    position: fixed;
    display: none;
    border: 1px solid #4af;
    background: rgba(68, 170, 255, 0.5);
    pointer-events: none;
    will-change: transform;
    z-index: 100;
}
`), Ys = "selecto-selection ".concat(Eh.className), Yl = ["className", "boundContainer", "selectableTargets", "selectByClick", "selectFromInside", "continueSelect", "continueSelectWithoutDeselect", "toggleContinueSelect", "toggleContinueSelectWithoutDeselect", "keyContainer", "hitRate", "scrollOptions", "checkInput", "preventDefault", "ratio", "getElementRect", "preventDragFromInside", "rootContainer", "dragCondition", "clickBySelectEnd", "checkOverflow", "innerScrollOptions"], c1 = pa([
  // ignore target, container,
  "dragContainer",
  "cspNonce",
  "preventClickEventOnDrag",
  "preventClickEventOnDragStart",
  "preventRightClick"
], Yl), Mh = ["dragStart", "drag", "dragEnd", "selectStart", "select", "selectEnd", "keydown", "keyup", "scroll", "innerScroll"], u1 = ["clickTarget", "getSelectableElements", "setSelectedTargets", "getElementPoints", "getSelectedTargets", "findSelectableTargets", "triggerDragStart", "checkScroll", "selectTargetsByPoints", "setSelectedTargetsByPoints"], d1 = /* @__PURE__ */ (function(t) {
  Ch(e, t);
  function e(r) {
    r === void 0 && (r = {});
    var a = t.call(this) || this;
    a.selectedTargets = [], a.dragScroll = new rp(), a._onDragStart = function(s, l) {
      var c = s.data, u = s.clientX, d = s.clientY, f = s.inputEvent, h = a.options, m = h.selectFromInside, v = h.selectByClick, b = h.rootContainer, w = h.boundContainer, S = h.preventDragFromInside, C = S === void 0 ? !0 : S, k = h.clickBySelectEnd, M = h.dragCondition;
      if (M && !M(s)) {
        s.stop();
        return;
      }
      c.data = {};
      var E = Ve(a.container);
      c.innerWidth = E.innerWidth, c.innerHeight = E.innerHeight, a.findSelectableTargets(c), c.startSelectedTargets = a.selectedTargets, c.scaleMatrix = bl(), c.containerX = 0, c.containerY = 0;
      var T = a.container, _ = {
        left: -1 / 0,
        top: -1 / 0,
        right: 1 / 0,
        bottom: 1 / 0
      };
      if (b) {
        var R = a.container.getBoundingClientRect();
        c.containerX = R.left, c.containerY = R.top, c.scaleMatrix = X0(a.container, b);
      }
      if (w) {
        var j = Ae(w) && "element" in w ? se({
          left: !0,
          top: !0,
          bottom: !0,
          right: !0
        }, w) : {
          element: w,
          left: !0,
          top: !0,
          bottom: !0,
          right: !0
        }, y = j.element, I = void 0;
        if (y) {
          qe(y) ? I = on(T).querySelector(y) : y === !0 ? I = a.container : I = y;
          var P = I.getBoundingClientRect();
          j.left && (_.left = P.left), j.top && (_.top = P.top), j.right && (_.right = P.right), j.bottom && (_.bottom = P.bottom);
        }
      }
      c.boundArea = _;
      var L = {
        left: u,
        top: d,
        right: u,
        bottom: d,
        width: 0,
        height: 0
      }, G = [], q = v && !k, z = !1;
      if (!m || q) {
        var F = a._findElement(
          l || f.target,
          // elementFromPoint(clientX, clientY),
          c.selectableTargets
        );
        z = !!F, q && (G = F ? [F] : []);
      }
      var Y = !m && z;
      if (Y && !v)
        return s.stop(), !1;
      var W = f.type, V = W === "mousedown" || W === "touchstart", J = !s.isClick && V ? a.emit("dragStart", se(se({}, s), {
        data: c.data
      })) : !0;
      if (!J)
        return s.stop(), !1;
      if (a.continueSelect ? (G = md(a.selectedTargets, G, a.continueSelectWithoutDeselect), c.startPassedTargets = a.selectedTargets) : c.startPassedTargets = [], a._select(G, L, s, !0, Y && v && !k && C), c.startX = u, c.startY = d, c.selectFlag = !1, c.preventDragFromInside = !1, f.target) {
        var Z = Di(c.scaleMatrix, [u - c.containerX, d - c.containerY]);
        a.target.style.cssText += "position: ".concat(b ? "absolute" : "fixed", ";") + "left:0px;top:0px;" + "transform: translate(".concat(Z[0], "px, ").concat(Z[1], "px)");
      }
      if (Y && v && !k)
        f.preventDefault(), C && (a._selectEnd(c.startSelectedTargets, c.startPassedTargets, L, s, !0), c.preventDragFromInside = !0);
      else {
        c.selectFlag = !0;
        var rt = a.options, tt = rt.scrollOptions, et = rt.innerScrollOptions, ut = !1;
        if (et) {
          for (var pt = s.inputEvent, wt = pt.target, Ct = null, it = wt; it && it !== on(T).body; ) {
            var dt = getComputedStyle(it).overflow !== "visible";
            if (dt) {
              Ct = it;
              break;
            }
            it = it.parentElement;
          }
          Ct && (c.innerScrollOptions = se({
            container: Ct,
            checkScrollEvent: !0
          }, et === !0 ? {} : et), a.dragScroll.dragStart(s, c.innerScrollOptions), ut = !0);
        }
        !ut && tt && tt.container && a.dragScroll.dragStart(s, tt), Y && v && k && (c.selectFlag = !1, s.preventDrag());
      }
      return !0;
    }, a._onDrag = function(s) {
      if (s.data.selectFlag) {
        var l = a.scrollOptions, c = s.data.innerScrollOptions, u = c || (l == null ? void 0 : l.container);
        if (u && !s.isScroll && a.dragScroll.drag(s, c || l))
          return;
      }
      a._checkSelected(s);
    }, a._onDragEnd = function(s) {
      var l = s.data, c = s.inputEvent, u = vd(s, a.options.ratio), d = l.selectFlag, f = a.container;
      if (c && a.emit("dragEnd", se(se({
        isDouble: !!s.isDouble,
        isClick: !!s.isClick,
        isDrag: !1,
        isSelect: d
      }, s), {
        data: l.data,
        rect: u
      })), a.target.style.cssText += "display: none;", d)
        l.selectFlag = !1, a.dragScroll.dragEnd();
      else if (a.selectByClick && a.clickBySelectEnd) {
        var h = a._findElement((c == null ? void 0 : c.target) || s1(f, s.clientX, s.clientY), l.selectableTargets);
        a._select(h ? [h] : [], u, s);
      }
      l.preventDragFromInside || a._selectEnd(l.startSelectedTargets, l.startPassedTargets, u, s);
    }, a._onKeyDown = function(s) {
      var l = a.options, c = !1;
      if (!a._keydownContinueSelect) {
        var u = a._sameCombiKey(s, l.toggleContinueSelect);
        a._keydownContinueSelect = u, c || (c = u);
      }
      if (!a._keydownContinueSelectWithoutDeselection) {
        var u = a._sameCombiKey(s, l.toggleContinueSelectWithoutDeselect);
        a._keydownContinueSelectWithoutDeselection = u, c || (c = u);
      }
      c && a.emit("keydown", {
        keydownContinueSelect: a._keydownContinueSelect,
        keydownContinueSelectWithoutDeselection: a._keydownContinueSelectWithoutDeselection
      });
    }, a._onKeyUp = function(s) {
      var l = a.options, c = !1;
      if (a._keydownContinueSelect) {
        var u = a._sameCombiKey(s, l.toggleContinueSelect, !0);
        a._keydownContinueSelect = !u, c || (c = u);
      }
      if (a._keydownContinueSelectWithoutDeselection) {
        var u = a._sameCombiKey(s, l.toggleContinueSelectWithoutDeselect, !0);
        a._keydownContinueSelectWithoutDeselection = !u, c || (c = u);
      }
      c && a.emit("keyup", {
        keydownContinueSelect: a._keydownContinueSelect,
        keydownContinueSelectWithoutDeselection: a._keydownContinueSelectWithoutDeselection
      });
    }, a._onBlur = function() {
      (a._keydownContinueSelect || a._keydownContinueSelectWithoutDeselection) && (a._keydownContinueSelect = !1, a._keydownContinueSelectWithoutDeselection = !1, a.emit("keyup", {
        keydownContinueSelect: a._keydownContinueSelect,
        keydownContinueSelectWithoutDeselection: a._keydownContinueSelectWithoutDeselection
      }));
    }, a._onDocumentSelectStart = function(s) {
      var l = on(a.container);
      if (a.gesto.isFlag()) {
        var c = a.dragContainer;
        c === Ve(a.container) && (c = l.documentElement);
        var u = Sa(c) ? [c] : [].slice.call(c), d = s.target;
        u.some(function(f) {
          if (f === d || f.contains(d))
            return s.preventDefault(), !0;
        });
      }
    }, a.target = r.portalContainer;
    var i = r.container;
    a.options = se({
      className: "",
      portalContainer: null,
      container: null,
      dragContainer: null,
      selectableTargets: [],
      selectByClick: !0,
      selectFromInside: !0,
      clickBySelectEnd: !1,
      hitRate: 100,
      continueSelect: !1,
      continueSelectWithoutDeselect: !1,
      toggleContinueSelect: null,
      toggleContinueSelectWithoutDeselect: null,
      keyContainer: null,
      scrollOptions: null,
      checkInput: !1,
      preventDefault: !1,
      boundContainer: !1,
      preventDragFromInside: !0,
      dragCondition: null,
      rootContainer: null,
      checkOverflow: !1,
      innerScrollOptions: !1,
      getElementRect: yi,
      cspNonce: "",
      ratio: 0
    }, r);
    var o = a.options.portalContainer;
    return o && (i = o.parentElement), a.container = i || document.body, a.initElement(), a.initDragScroll(), a.setKeyController(), a;
  }
  var n = e.prototype;
  return n.setSelectedTargets = function(r) {
    var a = this.selectedTargets, i = kr(a, r), o = i.added, s = i.removed, l = i.prevList, c = i.list;
    return this.selectedTargets = r, {
      added: o.map(function(u) {
        return c[u];
      }),
      removed: s.map(function(u) {
        return l[u];
      }),
      beforeSelected: a,
      selected: r
    };
  }, n.setSelectedTargetsByPoints = function(r, a) {
    var i = Math.min(r[0], a[0]), o = Math.min(r[1], a[1]), s = Math.max(r[0], a[0]), l = Math.max(r[1], a[1]), c = {
      left: i,
      top: o,
      right: s,
      bottom: l,
      width: s - i,
      height: l - o
    }, u = {
      ignoreClick: !0
    };
    this.findSelectableTargets(u);
    var d = this.hitTest(c, u, !0, null), f = this.setSelectedTargets(d);
    return se(se({}, f), {
      rect: c
    });
  }, n.selectTargetsByPoints = function(r, a) {
    var i = new MouseEvent("mousedown", {
      clientX: r[0],
      clientY: r[1],
      cancelable: !0,
      bubbles: !0
    }), o = new MouseEvent("mousemove", {
      clientX: a[0],
      clientY: a[1],
      cancelable: !0,
      bubbles: !0
    }), s = new MouseEvent("mousemove", {
      clientX: a[0],
      clientY: a[1],
      cancelable: !0,
      bubbles: !0
    }), l = this.gesto, c = l.onDragStart(i);
    c !== !1 && (l.onDrag(o), l.onDragEnd(s));
  }, n.getSelectedTargets = function() {
    return this.selectedTargets;
  }, n.triggerDragStart = function(r) {
    return this.gesto.triggerDragStart(r), this;
  }, n.destroy = function() {
    var r;
    this.off(), this.keycon && this.keycon.destroy(), this.gesto.unset(), this.injectResult.destroy(), this.dragScroll.dragEnd(), ne(document, "selectstart", this._onDocumentSelectStart), this.options.portalContainer || (r = this.target.parentElement) === null || r === void 0 || r.removeChild(this.target), this.keycon = null, this.gesto = null, this.injectResult = null, this.target = null, this.container = null, this.options = null;
  }, n.getElementPoints = function(r) {
    var a = this.getElementRect || yi, i = a(r), o = [i.pos1, i.pos2, i.pos4, i.pos3];
    if (a !== yi) {
      var s = r.getBoundingClientRect();
      return Cs(o, s);
    }
    return o;
  }, n.getSelectableElements = function() {
    var r = this.container, a = [];
    return this.options.selectableTargets.forEach(function(i) {
      if (to(i)) {
        var o = i();
        o && a.push.apply(a, [].slice.call(o));
      } else if (Sa(i))
        a.push(i);
      else if (Ae(i))
        a.push(i.value || i.current);
      else {
        var s = [].slice.call(on(r).querySelectorAll(i));
        a.push.apply(a, s);
      }
    }), a;
  }, n.checkScroll = function() {
    if (this.gesto.isFlag()) {
      var r = this.scrollOptions, a = this.gesto.getEventData().innerScrollOptions, i = a || (r == null ? void 0 : r.container);
      i && this.dragScroll.checkScroll(se({
        inputEvent: this.gesto.getCurrentEvent()
      }, a || r));
    }
  }, n.findSelectableTargets = function(r) {
    var a = this;
    r === void 0 && (r = this.gesto.getEventData());
    var i = this.getSelectableElements(), o = i.map(function(d) {
      return a.getElementPoints(d);
    });
    r.selectableTargets = i, r.selectablePoints = o, r.selectableParentMap = null;
    var s = this.options, l = s.checkOverflow || s.innerScrollOptions, c = on(this.container);
    if (l) {
      var u = /* @__PURE__ */ new Map();
      r.selectableInnerScrollParentMap = u, r.selectableInnerScrollPathsList = i.map(function(d, f) {
        for (var h = d.parentElement, m = [], v = [], b = function() {
          var w = u.get(h);
          if (!w) {
            var S = getComputedStyle(h).overflow !== "visible";
            if (S) {
              var C = yi(h);
              w = {
                parentElement: h,
                indexes: [],
                points: [C.pos1, C.pos2, C.pos4, C.pos3],
                paths: pa([], v)
              }, m.push(h), m.forEach(function(k) {
                u.set(k, w);
              }), m = [];
            }
          }
          w ? (h = w.parentElement, u.get(h).indexes.push(f), v.push(h)) : m.push(h), h = h.parentElement;
        }; h && h !== c.body; )
          b();
        return v;
      });
    }
    return s.checkOverflow || (r.selectableInners = i.map(function() {
      return !0;
    })), this._refreshGroups(r), i;
  }, n.clickTarget = function(r, a) {
    var i = i1(r), o = i.clientX, s = i.clientY, l = {
      data: {
        selectFlag: !1
      },
      clientX: o,
      clientY: s,
      inputEvent: r,
      isClick: !0,
      isTrusted: !1,
      stop: function() {
        return !1;
      }
    };
    return this._onDragStart(l, a) && this._onDragEnd(l), this;
  }, n.setKeyController = function() {
    var r = this.options, a = r.keyContainer, i = r.toggleContinueSelect, o = r.toggleContinueSelectWithoutDeselect;
    this.keycon && (this.keycon.destroy(), this.keycon = null), (i || o) && (this.keycon = new n1(a || Ve(this.container)), this.keycon.keydown(this._onKeyDown).keyup(this._onKeyUp).on("blur", this._onBlur));
  }, n.setClassName = function(r) {
    this.options.className = r, this.target.setAttribute("class", "".concat(Ys, " ").concat(r || ""));
  }, n.setKeyEvent = function() {
    var r = this.options, a = r.toggleContinueSelect, i = r.toggleContinueSelectWithoutDeselect;
    !a && !i || this.keycon || this.setKeyController();
  }, n.setKeyContainer = function(r) {
    var a = this, i = this.options;
    Jo(i.keyContainer, r, function() {
      i.keyContainer = r, a.setKeyController();
    });
  }, n.getContinueSelect = function() {
    var r = this.options, a = r.continueSelect, i = r.toggleContinueSelect;
    return !i || !this._keydownContinueSelect ? a : !a;
  }, n.getContinueSelectWithoutDeselect = function() {
    var r = this.options, a = r.continueSelectWithoutDeselect, i = r.toggleContinueSelectWithoutDeselect;
    return !i || !this._keydownContinueSelectWithoutDeselection ? a : !a;
  }, n.setToggleContinueSelect = function(r) {
    var a = this, i = this.options;
    Jo(i.toggleContinueSelect, r, function() {
      i.toggleContinueSelect = r, a.setKeyEvent();
    });
  }, n.setToggleContinueSelectWithoutDeselect = function(r) {
    var a = this, i = this.options;
    Jo(i.toggleContinueSelectWithoutDeselect, r, function() {
      i.toggleContinueSelectWithoutDeselect = r, a.setKeyEvent();
    });
  }, n.setPreventDefault = function(r) {
    this.gesto.options.preventDefault = r;
  }, n.setCheckInput = function(r) {
    this.gesto.options.checkInput = r;
  }, n.initElement = function() {
    var r = this.options, a = r.dragContainer, i = r.checkInput, o = r.preventDefault, s = r.preventClickEventOnDragStart, l = r.preventClickEventOnDrag, c = r.preventClickEventByCondition, u = r.preventRightClick, d = u === void 0 ? !0 : u, f = r.className, h = this.container;
    this.target = kh(l1("div", {
      className: "".concat(Ys, " ").concat(f || "")
    }), this.target, h);
    var m = this.target;
    this.dragContainer = typeof a == "string" ? [].slice.call(on(h).querySelectorAll(a)) : a || this.target.parentNode, this.gesto = new op(this.dragContainer, {
      checkWindowBlur: !0,
      container: Ve(h),
      checkInput: i,
      preventDefault: o,
      preventClickEventOnDragStart: s,
      preventClickEventOnDrag: l,
      preventClickEventByCondition: c,
      preventRightClick: d
    }).on({
      dragStart: this._onDragStart,
      drag: this._onDrag,
      dragEnd: this._onDragEnd
    }), le(document, "selectstart", this._onDocumentSelectStart), this.injectResult = Eh.inject(m, {
      nonce: this.options.cspNonce
    });
  }, n.hitTest = function(r, a, i, o) {
    var s = this.options, l = s.hitRate, c = s.selectByClick, u = r.left, d = r.top, f = r.right, h = r.bottom, m = a.innerGroups, v = a.innerWidth, b = a.innerHeight, w = o == null ? void 0 : o.clientX, S = o == null ? void 0 : o.clientY, C = a.ignoreClick, k = [[u, d], [f, d], [f, h], [u, h]], M = function(F, Y) {
      var W = cr(typeof l == "function" ? "".concat(l(Y)) : "".concat(l)), V = C ? !1 : Fi([w, S], F);
      if (!i && c && V)
        return !0;
      var J = Es(k, F);
      if (!J.length)
        return !1;
      var Z = sa(J), rt = 0;
      if (Z === 0 && sa(F) === 0 ? (rt = xd(F), Z = xd(J)) : rt = sa(F), W.unit === "px")
        return Z >= W.value;
      var tt = zi(Math.round(Z / rt * 100), 0, 100);
      return tt >= Math.min(100, W.value);
    }, E = a.selectableTargets, T = a.selectablePoints, _ = a.selectableInners;
    if (!m)
      return E.filter(function(F, Y) {
        return _[Y] ? M(T[Y], E[Y]) : !1;
      });
    for (var R = [], j = Math.floor(u / v), y = Math.floor(f / v), I = Math.floor(d / b), P = Math.floor(h / b), L = j; L <= y; ++L) {
      var G = m[L];
      if (G)
        for (var q = I; q <= P; ++q) {
          var z = G[q];
          z && z.forEach(function(F) {
            var Y = T[F], W = _[F], V = E[F];
            W && M(Y, V) && R.push(V);
          });
        }
    }
    return o1(R);
  }, n.initDragScroll = function() {
    var r = this;
    this.dragScroll.on("scrollDrag", function(a) {
      var i = a.next;
      i(r.gesto.getCurrentEvent());
    }).on("scroll", function(a) {
      var i = a.container, o = a.direction, s = r.gesto.getEventData().innerScrollOptions;
      s ? r.emit("innerScroll", {
        container: i,
        direction: o
      }) : r.emit("scroll", {
        container: i,
        direction: o
      });
    }).on("move", function(a) {
      var i = a.offsetX, o = a.offsetY, s = a.inputEvent, l = r.gesto;
      if (!(!l || !l.isFlag())) {
        var c = r.gesto.getEventData(), u = c.boundArea;
        c.startX -= i, c.startY -= o;
        var d = r.gesto.getEventData().innerScrollOptions, f = d == null ? void 0 : d.container, h = !1;
        if (f) {
          var m = c.selectableInnerScrollParentMap, v = m.get(f);
          v && (v.paths.forEach(function(b) {
            var w = m.get(b);
            w.points.forEach(function(S) {
              S[0] -= i, S[1] -= o;
            });
          }), v.indexes.forEach(function(b) {
            c.selectablePoints[b].forEach(function(w) {
              w[0] -= i, w[1] -= o;
            });
          }), h = !0);
        }
        h || c.selectablePoints.forEach(function(b) {
          b.forEach(function(w) {
            w[0] -= i, w[1] -= o;
          });
        }), r._refreshGroups(c), u.left -= i, u.right -= i, u.top -= o, u.bottom -= o, r.gesto.scrollBy(i, o, s.inputEvent), r._checkSelected(r.gesto.getCurrentEvent());
      }
    });
  }, n._select = function(r, a, i, o, s) {
    s === void 0 && (s = !1);
    var l = i.inputEvent, c = i.data, u = this.setSelectedTargets(r), d = kr(c.startSelectedTargets, r), f = d.added, h = d.removed, m = d.prevList, v = d.list, b = {
      startSelected: m,
      startAdded: f.map(function(w) {
        return v[w];
      }),
      startRemoved: h.map(function(w) {
        return m[w];
      })
    };
    o && this.emit("selectStart", se(se(se({}, u), b), {
      rect: a,
      inputEvent: l,
      data: c.data,
      isTrusted: i.isTrusted,
      isDragStartEnd: s
    })), (u.added.length || u.removed.length) && this.emit("select", se(se(se({}, u), b), {
      rect: a,
      inputEvent: l,
      data: c.data,
      isTrusted: i.isTrusted,
      isDragStartEnd: s
    }));
  }, n._selectEnd = function(r, a, i, o, s) {
    s === void 0 && (s = !1);
    var l = o.inputEvent, c = o.isDouble, u = o.data, d = l && l.type, f = d === "mousedown" || d === "touchstart", h = kr(r, this.selectedTargets), m = h.added, v = h.removed, b = h.prevList, w = h.list, S = kr(a, this.selectedTargets), C = S.added, k = S.removed, M = S.prevList, E = S.list;
    this.emit("selectEnd", {
      startSelected: r,
      beforeSelected: a,
      selected: this.selectedTargets,
      added: m.map(function(T) {
        return w[T];
      }),
      removed: v.map(function(T) {
        return b[T];
      }),
      afterAdded: C.map(function(T) {
        return E[T];
      }),
      afterRemoved: k.map(function(T) {
        return M[T];
      }),
      isDragStart: f && s,
      isDragStartEnd: f && s,
      isClick: !!o.isClick,
      isDouble: !!c,
      rect: i,
      inputEvent: l,
      data: u.data,
      isTrusted: o.isTrusted
    });
  }, n._checkSelected = function(r, a) {
    a === void 0 && (a = vd(r, this.options.ratio));
    var i = r.data, o = a.top, s = a.left, l = a.width, c = a.height, u = i.selectFlag, d = i.containerX, f = i.containerY, h = i.scaleMatrix, m = Di(h, [s - d, o - f]), v = Di(h, [l, c]), b = [];
    if (u) {
      this.target.style.cssText += "display: block;left:0px;top:0px;" + "transform: translate(".concat(m[0], "px, ").concat(m[1], "px);") + "width:".concat(v[0], "px;height:").concat(v[1], "px;");
      var w = this.hitTest(a, i, !0, r);
      b = md(i.startPassedTargets, w, this.continueSelect && this.continueSelectWithoutDeselect);
    }
    var S = this.emit("drag", se(se({}, r), {
      data: i.data,
      isSelect: u,
      rect: a
    }));
    if (S === !1) {
      this.target.style.cssText += "display: none;", r.stop();
      return;
    }
    u && this._select(b, a, r);
  }, n._sameCombiKey = function(r, a, i) {
    if (!a)
      return !1;
    var o = Sh(r.inputEvent, r.key), s = [].concat(a), l = re(s[0]) ? s : [s];
    if (i) {
      var c = r.key;
      return l.some(function(u) {
        return u.some(function(d) {
          return d === c;
        });
      });
    }
    return l.some(function(u) {
      return u.every(function(d) {
        return o.indexOf(d) > -1;
      });
    });
  }, n._findElement = function(r, a) {
    for (var i = r; i && !(a.indexOf(i) > -1); )
      i = i.parentElement;
    return i;
  }, n._refreshGroups = function(r) {
    var a, i = r.innerWidth, o = r.innerHeight, s = r.selectablePoints;
    if (this.options.checkOverflow) {
      var l = (a = this.gesto.getEventData().innerScrollOptions) === null || a === void 0 ? void 0 : a.container, c = r.selectableInnerScrollParentMap, u = r.selectableInnerScrollPathsList;
      r.selectableInners = u.map(function(h, m) {
        var v = !1;
        return h.every(function(b) {
          if (v)
            return !0;
          if (b === l)
            return v = !0, !0;
          var w = c.get(b);
          if (w) {
            var S = s[m], C = w.points, k = Es(S, C);
            if (!k.length)
              return !1;
          }
          return !0;
        });
      });
    }
    if (!i || !o)
      r.innerGroups = null;
    else {
      var d = r.selectablePoints, f = {};
      d.forEach(function(h, m) {
        var v = 1 / 0, b = -1 / 0, w = 1 / 0, S = -1 / 0;
        h.forEach(function(M) {
          var E = Math.floor(M[0] / i), T = Math.floor(M[1] / o);
          v = Math.min(E, v), b = Math.max(E, b), w = Math.min(T, w), S = Math.max(T, S);
        });
        for (var C = v; C <= b; ++C)
          for (var k = w; k <= S; ++k)
            f[C] = f[C] || {}, f[C][k] = f[C][k] || [], f[C][k].push(m);
      }), r.innerGroups = f;
    }
  }, e = a1([w0(Yl, function(r, a) {
    var i = {
      enumerable: !0,
      configurable: !0,
      get: function() {
        return this.options[a];
      }
    }, o = ms("get ".concat(a));
    r[o] ? i.get = function() {
      return this[o]();
    } : i.get = function() {
      return this.options[a];
    };
    var s = ms("set ".concat(a));
    r[s] ? i.set = function(l) {
      this[s](l);
    } : i.set = function(l) {
      this.options[a] = l;
    }, Object.defineProperty(r, a, i);
  })], e), e;
})(_a), f1 = /* @__PURE__ */ (function(t) {
  Ch(e, t);
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  return e;
})(d1), Hs = function(t, e) {
  return Hs = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function(n, r) {
    n.__proto__ = r;
  } || function(n, r) {
    for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (n[a] = r[a]);
  }, Hs(t, e);
};
function p1(t, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
  Hs(t, e);
  function n() {
    this.constructor = t;
  }
  t.prototype = e === null ? Object.create(e) : (n.prototype = e.prototype, new n());
}
var Ui = function() {
  return Ui = Object.assign || function(e) {
    for (var n, r = 1, a = arguments.length; r < a; r++) {
      n = arguments[r];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
    }
    return e;
  }, Ui.apply(this, arguments);
};
function h1(t, e, n, r) {
  var a = arguments.length, i = a < 3 ? e : r, o;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") i = Reflect.decorate(t, e, n, r);
  else for (var s = t.length - 1; s >= 0; s--) (o = t[s]) && (i = (a < 3 ? o(i) : a > 3 ? o(e, n, i) : o(e, n)) || i);
  return a > 3 && i && Object.defineProperty(e, n, i), i;
}
var bd = Mh.map(function(t) {
  return ms("on ".concat(t));
}), g1 = /* @__PURE__ */ (function(t) {
  p1(e, t);
  function e() {
    return t !== null && t.apply(this, arguments) || this;
  }
  var n = e.prototype;
  return n.render = function() {
    return B.createElement("div", {
      className: Ys,
      ref: Wn(this, "selectionElement")
    });
  }, n.componentDidMount = function() {
    var r = this, a = this.props, i = {};
    c1.forEach(function(o) {
      o in a && (i[o] = a[o]);
    }), this.selecto = new f1(Ui(Ui({}, i), {
      portalContainer: this.selectionElement
    })), Mh.forEach(function(o, s) {
      r.selecto.on(o, function(l) {
        var c = r.props, u = c[bd[s]] && c[bd[s]](l);
        u === !1 && l.stop();
      });
    });
  }, n.componentDidUpdate = function(r) {
    var a = this.props, i = this.selecto;
    Yl.forEach(function(o) {
      r[o] !== a[o] && (i[o] = a[o]);
    });
  }, n.componentWillUnmount = function() {
    this.selecto.destroy();
  }, h1([Hf(u1)], e.prototype, "selecto", void 0), e;
})(B.PureComponent);
function wi(t, e, n) {
  const r = e + n;
  if (r < 0 || r >= t.length) return t.slice();
  const a = t.slice(), [i] = a.splice(e, 1);
  return a.splice(r, 0, i), a;
}
function v1({ recipe: t, onChange: e }) {
  const { t: n } = Rt(), r = (u) => e({ ...t, ...u }), a = (u) => {
    var d;
    return ((d = t.display.find((f) => f.slot === u)) == null ? void 0 : d.name) ?? `#${u}`;
  }, i = (u) => {
    var d;
    return ((d = t.display.find((f) => f.slot === u)) == null ? void 0 : d.colour) ?? "#888";
  }, o = (u, d) => r({ columns: t.columns.map((f, h) => h === u ? { ...f, ...d } : f) }), s = new Set(t.columns.filter((u) => u.kind === "channel").map((u) => u.slot)), l = t.columns.some((u) => u.kind === "merge"), c = t.display.filter((u) => !s.has(u.slot));
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-cellpanel-editor", children: [
    /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: n("Cells from the Images tab as rows and image channels as columns; every part can be changed here. The pictures are drawn from the file's images.") }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline gl-layout-title-field", children: [
      n("Title"),
      /* @__PURE__ */ g.jsx("input", { value: t.title ?? "", onChange: (u) => r({ title: u.target.value }) })
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("Tile size"),
      /* @__PURE__ */ g.jsx("input", { type: "number", min: 16, max: 240, value: t.tile, onChange: (u) => r({ tile: Math.max(16, Math.min(240, Math.round(Number(u.target.value) || 64))) }) })
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("Exposure"),
      /* @__PURE__ */ g.jsx("input", { type: "range", min: -2, max: 2, step: 0.05, value: Math.log2(t.exposure), onChange: (u) => r({ exposure: Math.pow(2, Number(u.target.value)) }) })
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
      /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: t.transpose === !0, onChange: (u) => r({ transpose: u.target.checked }) }),
      n("Cells as columns")
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
      /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: t.showHeaders !== !1, onChange: (u) => r({ showHeaders: u.target.checked }) }),
      n("Channel names")
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
      /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: t.showLabels !== !1, onChange: (u) => r({ showLabels: u.target.checked }) }),
      n("Cell labels")
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
      /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: t.outline === !0, onChange: (u) => r({ outline: u.target.checked }) }),
      n("Mask outline")
    ] }),
    /* @__PURE__ */ g.jsx("div", { className: "gl-cellpanel-section", children: n("Channels shown") }),
    /* @__PURE__ */ g.jsx("ol", { className: "gl-cellpanel-list", "aria-label": n("Channels shown"), children: t.columns.map((u, d) => {
      var f;
      return /* @__PURE__ */ g.jsxs("li", { className: "gl-cellpanel-row" + (u.hidden ? " is-off" : ""), children: [
        /* @__PURE__ */ g.jsx(
          "input",
          {
            type: "checkbox",
            checked: !u.hidden,
            "aria-label": n("Show {column}", { column: u.header || a(u.slot ?? -1) }),
            title: n("Show this column"),
            disabled: !u.hidden && t.columns.filter((h) => !h.hidden).length <= 1,
            onChange: (h) => o(d, { hidden: !h.target.checked })
          }
        ),
        u.kind === "channel" && u.slot !== void 0 ? /* @__PURE__ */ g.jsx("span", { className: "gl-cell-chip", style: { background: u.grey ? "#bdbdbd" : i(u.slot) }, title: a(u.slot) }) : /* @__PURE__ */ g.jsx("span", { className: "gl-cellpanel-merge-mark", title: n("Merge"), children: "+" }),
        /* @__PURE__ */ g.jsx(
          "input",
          {
            className: "gl-cellpanel-text",
            value: u.header,
            "aria-label": n("Column name"),
            onChange: (h) => o(d, { header: h.target.value })
          }
        ),
        u.kind === "channel" && u.slot !== void 0 && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
          /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: n("Draw this channel in grey rather than its colour"), children: [
            /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: u.grey === !0, onChange: (h) => o(d, { grey: h.target.checked }) }),
            n("Grey")
          ] }),
          /* @__PURE__ */ g.jsx(
            "input",
            {
              type: "range",
              min: -2,
              max: 2,
              step: 0.05,
              "aria-label": n("Brightness of {channel}", { channel: a(u.slot) }),
              title: n("Brightness of {channel}", { channel: a(u.slot) }),
              value: Math.log2(((f = t.gain) == null ? void 0 : f[u.slot]) ?? 1),
              onChange: (h) => r({ gain: { ...t.gain ?? {}, [u.slot]: Math.pow(2, Number(h.target.value)) } })
            }
          )
        ] }),
        u.kind === "merge" && /* @__PURE__ */ g.jsx("span", { className: "gl-cellpanel-merge", children: t.display.map((h) => /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: h.name, children: [
          /* @__PURE__ */ g.jsx(
            "input",
            {
              type: "checkbox",
              checked: (u.slots ?? []).includes(h.slot),
              onChange: (m) => {
                const v = new Set(u.slots ?? []);
                m.target.checked ? v.add(h.slot) : v.delete(h.slot), o(d, { slots: t.display.map((b) => b.slot).filter((b) => v.has(b)) });
              }
            }
          ),
          /* @__PURE__ */ g.jsx("span", { className: "gl-cell-chip", style: { background: h.colour } })
        ] }, h.slot)) }),
        /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", title: n("Move up"), "aria-label": n("Move up"), disabled: d === 0, onClick: () => r({ columns: wi(t.columns, d, -1) }), children: /* @__PURE__ */ g.jsx(Yc, { size: 12 }) }),
        /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", title: n("Move down"), "aria-label": n("Move down"), disabled: d === t.columns.length - 1, onClick: () => r({ columns: wi(t.columns, d, 1) }), children: /* @__PURE__ */ g.jsx(Hc, { size: 12 }) }),
        u.kind === "merge" && /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", title: n("Remove"), "aria-label": n("Remove"), onClick: () => r({ columns: t.columns.filter((h, m) => m !== d) }), children: /* @__PURE__ */ g.jsx(Xc, { size: 12 }) })
      ] }, `${u.kind}-${u.slot ?? "m"}-${d}`);
    }) }),
    (c.length > 0 || !l) && /* @__PURE__ */ g.jsxs(
      "select",
      {
        className: "gl-cellpanel-add",
        value: "",
        "aria-label": n("Add a column"),
        onChange: (u) => {
          const d = u.target.value;
          if (d === "merge")
            r({ columns: [...t.columns, { kind: "merge", slots: t.display.filter((f) => f.enabled).map((f) => f.slot), header: n("Merge") }] });
          else if (d) {
            const f = Number(d);
            r({ columns: [...t.columns, { kind: "channel", slot: f, header: a(f) }] });
          }
        },
        children: [
          /* @__PURE__ */ g.jsx("option", { value: "", children: n("Add a column…") }),
          c.map((u) => /* @__PURE__ */ g.jsx("option", { value: String(u.slot), children: u.name }, u.slot)),
          !l && /* @__PURE__ */ g.jsx("option", { value: "merge", children: n("Merge") })
        ]
      }
    ),
    /* @__PURE__ */ g.jsx("div", { className: "gl-cellpanel-section", children: n("Cells shown") }),
    /* @__PURE__ */ g.jsx("ol", { className: "gl-cellpanel-list", "aria-label": n("Cells shown"), children: t.cells.map((u, d) => /* @__PURE__ */ g.jsxs("li", { className: "gl-cellpanel-row", children: [
      /* @__PURE__ */ g.jsx(
        "input",
        {
          className: "gl-cellpanel-text",
          value: u.label,
          "aria-label": n("Label of event {index}", { index: u.event.toLocaleString() }),
          onChange: (f) => r({ cells: t.cells.map((h, m) => m === d ? { ...h, label: f.target.value } : h) })
        }
      ),
      /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", title: n("Move up"), "aria-label": n("Move up"), disabled: d === 0, onClick: () => r({ cells: wi(t.cells, d, -1) }), children: /* @__PURE__ */ g.jsx(Yc, { size: 12 }) }),
      /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", title: n("Move down"), "aria-label": n("Move down"), disabled: d === t.cells.length - 1, onClick: () => r({ cells: wi(t.cells, d, 1) }), children: /* @__PURE__ */ g.jsx(Hc, { size: 12 }) }),
      /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", title: n("Remove"), "aria-label": n("Remove"), disabled: t.cells.length <= 1, onClick: () => r({ cells: t.cells.filter((f, h) => h !== d) }), children: /* @__PURE__ */ g.jsx(Xc, { size: 12 }) })
    ] }, `${u.event}-${d}`)) })
  ] });
}
const m1 = "http://www.w3.org/2000/svg";
function x1(t, e, n, r, a, i) {
  const o = e.querySelector("svg.gl-layout-shape > .gl-layout-shape-art");
  if (!o) return !1;
  const s = Number(e.dataset.zoom) || 1, l = document.createElementNS(m1, "g");
  l.setAttribute("id", i ?? zn("shape", r, a)), l.setAttribute("transform", `translate(${yd(n.left)},${yd(n.top)})${s === 1 ? "" : ` scale(${s})`}`);
  for (const c of [...o.children]) {
    const u = c.cloneNode(!0);
    u.removeAttribute("class"), l.appendChild(u);
  }
  return t.appendChild(l), !0;
}
const yd = (t) => Math.round(t * 1e3) / 1e3, b1 = "http://www.w3.org/2000/svg";
function y1(t) {
  if (typeof document.createRange != "function") return null;
  const e = document.createRange();
  if (typeof e.getBoundingClientRect != "function") return null;
  const n = [], r = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
  for (let a = r.nextNode(); a; a = r.nextNode()) {
    const i = a.textContent ?? "";
    for (let o = 0; o < i.length; o++) {
      e.setStart(a, o), e.setEnd(a, o + 1);
      const s = e.getBoundingClientRect();
      if (!s.width && !s.height) continue;
      const l = n.at(-1);
      l && Math.abs(l.top - s.top) < 1 ? (l.text += i[o], l.width = s.right - l.left) : i[o].trim() && n.push({ text: i[o], left: s.left, top: s.top, width: s.width, height: s.height });
    }
  }
  return n.length ? n : null;
}
function w1(t, e, n, r) {
  const { box: a, padding: i, align: o, fontSize: s } = n;
  if (e != null && e.length)
    return e.flatMap((u) => {
      const d = u.text.trim();
      if (!d) return [];
      const f = r(u);
      return [{ text: d, x: f.left, y: f.top + s * 0.82, anchor: "start" }];
    });
  const l = t.trim();
  if (!l) return [];
  const c = a.top + i.top + s * 0.82;
  return o === "center" ? [{ text: l, x: a.left + i.left + (a.width - i.left - i.right) / 2, y: c, anchor: "middle" }] : o === "right" || o === "end" ? [{ text: l, x: a.left + a.width - i.right, y: c, anchor: "end" }] : [{ text: l, x: a.left + i.left, y: c, anchor: "start" }];
}
function S1(t, e, n, r) {
  for (const a of e) {
    const i = document.createElementNS(b1, "text");
    i.setAttribute("x", String(a.x)), i.setAttribute("y", String(a.y)), a.anchor !== "start" && i.setAttribute("text-anchor", a.anchor), i.setAttribute("font-size", String(n)), i.setAttribute("font-family", r.fontFamily || Ea), i.setAttribute("font-weight", r.fontWeight || "400"), i.setAttribute("fill", r.color || "#1e293b"), i.textContent = a.text, t.appendChild(i);
  }
}
const wd = 8 * 1024 * 1024, C1 = ".svg,.png,.jpg,.jpeg,image/svg+xml,image/png,image/jpeg", k1 = "http://www.w3.org/2000/svg";
function Xs(t) {
  return t < 1024 ? `${t} B` : t < 1024 * 1024 ? `${Math.round(t / 1024)} KB` : `${(t / (1024 * 1024)).toFixed(1)} MB`;
}
function E1(t) {
  return new TextEncoder().encode(t.content).length;
}
function M1(t) {
  if (t.length >= 8 && t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71 && t[4] === 13 && t[5] === 10 && t[6] === 26 && t[7] === 10) return "image/png";
  if (t.length >= 3 && t[0] === 255 && t[1] === 216 && t[2] === 255) return "image/jpeg";
  const e = new TextDecoder().decode(t.subarray(0, 4096));
  return /<svg[\s>]/i.test(e) ? "image/svg+xml" : null;
}
function D1(t, e) {
  if (e === "image/png") {
    if (t.length < 24) return null;
    const r = new DataView(t.buffer, t.byteOffset, t.byteLength), a = r.getUint32(16), i = r.getUint32(20);
    return a > 0 && i > 0 ? { width: a, height: i } : null;
  }
  let n = 2;
  for (; n + 9 < t.length; ) {
    if (t[n] !== 255) return null;
    const r = t[n + 1];
    if (r === 255) {
      n += 1;
      continue;
    }
    if (r >= 192 && r <= 207 && r !== 196 && r !== 200 && r !== 204) {
      const i = t[n + 5] << 8 | t[n + 6], o = t[n + 7] << 8 | t[n + 8];
      return o > 0 && i > 0 ? { width: o, height: i } : null;
    }
    n += 2 + (t[n + 2] << 8 | t[n + 3]);
  }
  return null;
}
const T1 = { "": 1, px: 1, pt: 96 / 72, pc: 16, mm: 96 / 25.4, cm: 96 / 2.54, in: 96 };
function Sd(t) {
  const e = t == null ? void 0 : t.trim().match(/^([0-9]*\.?[0-9]+(?:e[-+]?\d+)?)\s*(px|pt|pc|mm|cm|in)?$/i);
  if (!e) return null;
  const n = Number(e[1]) * T1[(e[2] ?? "").toLowerCase()];
  return Number.isFinite(n) && n > 0 ? n : null;
}
function Dh(t) {
  const e = (t.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number);
  return e.length === 4 && e.every(Number.isFinite) && e[2] > 0 && e[3] > 0 ? { width: e[2], height: e[3] } : null;
}
function Th(t) {
  const e = Sd(t.getAttribute("width")), n = Sd(t.getAttribute("height")), r = Dh(t), a = (i) => Math.round(i * 100) / 100;
  return e && n ? { width: a(e), height: a(n) } : r && e ? { width: a(e), height: a(e * r.height / r.width) } : r && n ? { width: a(n * r.width / r.height), height: a(n) } : r ? { width: a(r.width), height: a(r.height) } : { width: e ?? 300, height: n ?? 150 };
}
function _h(t) {
  const e = new DOMParser().parseFromString(t, "image/svg+xml"), n = e.documentElement;
  return !n || n.localName !== "svg" || n.namespaceURI !== k1 || e.getElementsByTagName("parsererror").length ? null : n;
}
function _1(t) {
  let e = "";
  for (let n = 0; n < t.length; n += 32768) e += String.fromCharCode(...t.subarray(n, n + 32768));
  return btoa(e);
}
async function j1(t, e) {
  if (t.size > wd)
    return { error: e("{name} is {size}; a placed image can be at most {limit}.", { name: t.name, size: Xs(t.size), limit: Xs(wd) }) };
  const n = new Uint8Array(await t.arrayBuffer()), r = M1(n);
  if (!r) return { error: e("{name} is not an SVG, PNG or JPEG file.", { name: t.name }) };
  const a = t.name || "image";
  if (r === "image/svg+xml") {
    const o = new TextDecoder().decode(n), s = _h(o);
    if (!s) return { error: e("{name} could not be read as SVG.", { name: t.name }) };
    const l = Th(s);
    return { recipe: { kind: "image", fileName: a, mediaType: r, naturalWidth: l.width, naturalHeight: l.height, content: o } };
  }
  const i = D1(n, r);
  return i ? { recipe: { kind: "image", fileName: a, mediaType: r, naturalWidth: i.width, naturalHeight: i.height, content: `data:${r};base64,${_1(n)}` } } : { error: e("{name} could not be read as {type}.", { name: t.name, type: r === "image/png" ? "PNG" : "JPEG" }) };
}
function Hl() {
  return new Promise((t) => {
    const e = document.createElement("input");
    e.type = "file", e.accept = C1, e.addEventListener("change", () => {
      var n;
      return t(((n = e.files) == null ? void 0 : n[0]) ?? null);
    }, { once: !0 }), e.addEventListener("cancel", () => t(null), { once: !0 }), e.click();
  });
}
function R1(t, e) {
  const n = ir(e), r = Mi(e.marginMm), a = { width: Math.max(1, n.width - 2 * r), height: Math.max(1, n.height - 2 * r) }, i = Math.min(1, a.width / t.naturalWidth, a.height / t.naturalHeight), o = (s) => Math.max(1, i < 1 ? Math.floor(s * i + 1e-6) : Math.round(s));
  return { width: o(t.naturalWidth), height: o(t.naturalHeight) };
}
const P1 = /* @__PURE__ */ new Set(["script", "foreignobject", "iframe", "object", "embed", "audio", "video", "handler", "listener", "set", "animate", "animatemotion", "animatetransform", "animatecolor"]), jh = /url\(\s*(['"]?)(?!\s*#|\s*data:image\/)[^)]*\1\s*\)/gi, I1 = (t) => /^\s*(#|data:image\/)/i.test(t);
function Rh(t, e) {
  return t.replace(/url\(\s*(['"]?)#([^'")\s]+)\1\s*\)/g, (n, r, a) => e.has(a) ? `url(${r}#${e.get(a)}${r})` : n);
}
function N1(t, e, n) {
  const r = t.replace(/@import[^;]*;?/gi, "").replace(jh, "none");
  return Rh(r, n).replace(/([^{}]*)\{/g, (a, i) => {
    var c;
    const o = i.trim();
    if (!o || o.startsWith("@")) return a;
    const s = i.replace(/#([A-Za-z_][\w-]*)/g, (u, d) => n.has(d) ? `#${n.get(d)}` : u);
    return e ? `${((c = i.match(/^\s*/)) == null ? void 0 : c[0]) ?? ""}${s.trim().split(",").map((u) => `#${e} ${u.trim()}`).join(", ")} {` : `${s}{`;
  });
}
function Ph(t, e = {}) {
  const n = _h(t);
  if (!n) return null;
  for (const o of [...n.querySelectorAll("*")]) P1.has(o.localName.toLowerCase()) && o.remove();
  const r = [n, ...n.querySelectorAll("*")], a = /* @__PURE__ */ new Map();
  if (e.idPrefix) for (const o of r) {
    const s = o.getAttribute("id");
    s && a.set(s, `${e.idPrefix}${s}`);
  }
  for (const o of r) {
    for (const s of [...o.attributes]) {
      const l = s.localName.toLowerCase();
      if (l.startsWith("on")) {
        o.removeAttributeNode(s);
        continue;
      }
      if (l === "href") {
        if (!I1(s.value)) {
          o.removeAttributeNode(s);
          continue;
        }
        const c = s.value.trim().slice(1);
        s.value.trim().startsWith("#") && a.has(c) && (s.value = `#${a.get(c)}`);
        continue;
      }
      if (l === "id" && a.has(s.value)) {
        s.value = a.get(s.value);
        continue;
      }
      /url\(/i.test(s.value) && (s.value = Rh(s.value.replace(jh, "none"), a));
    }
    o.localName === "style" && (o.textContent = N1(o.textContent ?? "", e.scope, a));
  }
  const i = e.natural ?? Th(n);
  return Dh(n) || n.setAttribute("viewBox", `0 0 ${i.width} ${i.height}`), n.setAttribute("preserveAspectRatio", "none"), e.scope && n.setAttribute("id", e.scope), n;
}
function O1(t) {
  if (t.mediaType !== "image/svg+xml") return t.content;
  const e = Ph(t.content, { natural: { width: t.naturalWidth, height: t.naturalHeight } });
  return e ? (e.setAttribute("width", String(t.naturalWidth)), e.setAttribute("height", String(t.naturalHeight)), `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(e))}`) : "";
}
function A1(t) {
  const e = "data:image/svg+xml;charset=utf-8,";
  if (!t.startsWith(e)) return null;
  try {
    return decodeURIComponent(t.slice(e.length));
  } catch {
    return null;
  }
}
function Vs(t) {
  const e = Number(t.dataset.rotation);
  return e === 90 || e === 180 || e === 270 ? e : 0;
}
function Ih(t, e, n) {
  if (!n) return t;
  const r = e.left + e.width / 2, a = e.top + e.height / 2, i = t.left + t.width / 2 - r, o = t.top + t.height / 2 - a, [s, l] = n === 90 ? [o, -i] : n === 180 ? [-i, -o] : [-o, i], c = n !== 180, u = c ? t.height : t.width, d = c ? t.width : t.height;
  return { left: r + s - u / 2, top: a + l - d / 2, width: u, height: d };
}
function Nh(t, e, n) {
  n && t.setAttribute("transform", `rotate(${n} ${Cd(e.left + e.width / 2)} ${Cd(e.top + e.height / 2)})`);
}
const Cd = (t) => Math.round(t * 1e3) / 1e3, kd = "http://www.w3.org/2000/svg";
function L1(t, e, n, r) {
  const a = e.querySelector("img.gl-layout-placed-image");
  if (!a) return !1;
  const i = a.getAttribute("src") ?? "", o = document.createElementNS(kd, "g");
  o.setAttribute("id", r);
  const s = Vs(e);
  Nh(o, n, s);
  const l = Ih(n, n, s), c = (d) => {
    d.setAttribute("x", String(Si(l.left))), d.setAttribute("y", String(Si(l.top))), d.setAttribute("width", String(Si(l.width))), d.setAttribute("height", String(Si(l.height))), o.appendChild(d);
  }, u = A1(i);
  if (u !== null) {
    const d = Ph(u, { idPrefix: `${r}-`, scope: `${r}-art` });
    d && c(document.importNode(d, !0));
  } else if (/^data:image\/(png|jpeg);base64,/.test(i)) {
    const d = document.createElementNS(kd, "image");
    d.setAttribute("href", i), d.setAttribute("preserveAspectRatio", "none"), c(d);
  }
  return t.appendChild(o), !0;
}
const Si = (t) => Math.round(t * 1e3) / 1e3, _i = "http://www.w3.org/2000/svg";
function BC(t, e) {
  t.__layoutCanvas = e;
}
function FC(t, e, n, r, a, i) {
  if (!e) {
    i === void 0 ? t.fillText(n, r, a) : t.fillText(n, r, a, i);
    return;
  }
  const o = /^(?:(?:normal|italic|oblique)\s+)?(?:(normal|bold|\d{3})\s+)?([\d.]+)px\s+(.+)$/.exec(t.font.trim()), s = i !== void 0 && t.measureText(n).width > i ? i : void 0;
  e.push({
    text: n,
    x: r,
    y: a,
    size: o ? Number(o[2]) : 10,
    weight: (o == null ? void 0 : o[1]) === "bold" ? "700" : (o == null ? void 0 : o[1]) ?? "400",
    family: (o == null ? void 0 : o[3]) ?? Ea,
    fill: typeof t.fillStyle == "string" ? t.fillStyle : "#000000",
    align: t.textAlign,
    baseline: t.textBaseline,
    ...s !== void 0 ? { fit: s } : {}
  });
}
const z1 = 16384;
function B1(t, e, n, r, a, i, o) {
  var v;
  const s = e.querySelector(".gl-layout-imagewall > canvas, .gl-layout-cellpanel > canvas");
  if (!s) return !1;
  const l = a ?? zn((v = s.parentElement) != null && v.classList.contains("gl-layout-cellpanel") ? "cellpanel" : "imagewall", i, o), c = n(s), u = document.createElementNS(_i, "g");
  u.setAttribute("id", l), u.setAttribute("transform", `translate(${Bn(c.left)},${Bn(c.top)})`);
  const d = document.createElementNS(_i, "image");
  d.setAttribute("x", "0"), d.setAttribute("y", "0"), d.setAttribute("width", String(Bn(c.width))), d.setAttribute("height", String(Bn(c.height))), d.setAttribute("id", `${l}-images`), u.appendChild(d);
  const f = s.__layoutCanvas, h = [];
  let m = null;
  if (f && f.width > 0 && f.height > 0) {
    const b = c.width / f.width, w = Math.min(Math.max(0.05, b * r / 96), z1 / Math.max(f.width, f.height)), S = document.createElement("canvas");
    S.width = Math.max(1, Math.ceil(f.width * w)), S.height = Math.max(1, Math.ceil(f.height * w));
    const C = S.getContext("2d");
    if (C)
      try {
        C.setTransform(w, 0, 0, w, 0, 0), f.draw(C, h), m = S.toDataURL("image/png");
        const k = document.createElementNS(_i, "g");
        k.setAttribute("transform", `scale(${Bn(b)})`);
        for (const M of h) k.appendChild(F1(M));
        h.length && u.appendChild(k);
      } catch {
        m = null;
      }
  }
  return d.setAttribute("href", m ?? s.toDataURL("image/png")), t.appendChild(u), !0;
}
function F1(t) {
  const e = document.createElementNS(_i, "text"), n = t.align === "center" ? "middle" : t.align === "right" || t.align === "end" ? "end" : "start", r = t.baseline === "middle" ? 0.35 : t.baseline === "bottom" || t.baseline === "ideographic" ? -0.21 : t.baseline === "top" || t.baseline === "hanging" ? 0.8 : 0;
  return e.setAttribute("x", String(Bn(t.x))), e.setAttribute("y", String(Bn(t.y + r * t.size))), e.setAttribute("font-size", String(t.size)), e.setAttribute("font-family", t.family), e.setAttribute("font-weight", t.weight), e.setAttribute("fill", t.fill), n !== "start" && e.setAttribute("text-anchor", n), t.fit !== void 0 && (e.setAttribute("textLength", String(Bn(t.fit))), e.setAttribute("lengthAdjust", "spacingAndGlyphs")), e.setAttribute("xml:space", "preserve"), e.textContent = t.text, e;
}
const Bn = (t) => Math.round(t * 1e3) / 1e3, Ed = "http://www.w3.org/2000/svg";
function G1(t, e) {
  return !!t.querySelector("b, i, sup, sub") || e.fontStyle === "italic" || e.textAlign === "center" || e.textAlign === "right";
}
function Md(t) {
  const e = [], n = (r) => {
    var a;
    for (const i of Array.from(r.childNodes))
      if (i.nodeType === 3) {
        const o = i, s = Nf(o, t);
        for (let l = 0; l < o.data.length; l++) e.push({ ch: o.data[l], node: o, index: l, run: { ...s, text: o.data[l] } });
      } else i.nodeName === "BR" ? !((a = i.dataset) != null && a.tail) && (i.nextSibling || i.parentNode !== t) && e.push({ ch: `
`, node: null, index: 0, run: { text: `
` } }) : n(i);
  };
  return n(t), e;
}
function $1(t, e, n) {
  const r = t instanceof HTMLTextAreaElement ? null : t, a = () => {
    const l = r ? Md(r) : [...t.value].map((u) => ({ run: { text: u } })), c = [{ runs: [], left: 0, top: 0 }];
    for (const u of l)
      u.run.text === `
` ? c.push({ runs: [], left: 0, top: c.length * n * 1.3 }) : c[c.length - 1].runs.push(u.run);
    return c;
  };
  if (typeof document.createRange != "function") return a();
  const i = document.createRange();
  if (typeof i.getBoundingClientRect != "function") return a();
  const o = (parseFloat(e.paddingLeft) || 0) + (parseFloat(e.paddingRight) || 0), s = document.createElement("div");
  Object.assign(s.style, {
    position: "fixed",
    left: "-100000px",
    top: "0",
    visibility: "hidden",
    width: `${Math.max(1, t.clientWidth - o)}px`,
    boxSizing: "content-box",
    padding: "0",
    margin: "0",
    border: "0",
    fontFamily: e.fontFamily,
    fontSize: e.fontSize,
    fontWeight: e.fontWeight,
    fontStyle: e.fontStyle,
    lineHeight: e.lineHeight,
    letterSpacing: e.letterSpacing,
    textAlign: e.textAlign,
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
    wordBreak: e.wordBreak
  }), s.className = "gl-layout-text-surface", r ? s.append(...Array.from(r.childNodes).map((l) => l.cloneNode(!0))) : s.textContent = t.value, document.body.appendChild(s);
  try {
    const l = s.getBoundingClientRect(), c = [];
    let u = !0;
    for (const d of Md(s)) {
      if (d.ch === `
` || !d.node) {
        u = !0;
        continue;
      }
      i.setStart(d.node, d.index), i.setEnd(d.node, d.index + 1);
      const f = i.getBoundingClientRect();
      if (!f.width && !f.height) continue;
      const h = f.top - l.top, m = h + f.height / 2, v = c.at(-1), b = d.run.sup || d.run.sub;
      v && !u && m < v.bottom ? (v.runs.push(d.run), !b && v.runs.every((w) => w === d.run || w.sup || w.sub) && (v.top = h, v.bottom = h + f.height)) : c.push({ runs: [d.run], left: f.left - l.left, top: h, bottom: h + f.height }), u = !1;
    }
    return c.length ? c : a();
  } finally {
    s.remove();
  }
}
function W1(t, e, n, r) {
  const a = getComputedStyle(e);
  if (!G1(e, a)) return !1;
  const i = (parseFloat(a.fontSize) || 14) * r, o = (parseFloat(a.paddingLeft) || 0) * r, s = (parseFloat(a.paddingRight) || 0) * r, l = (parseFloat(a.paddingTop) || 0) * r, c = n.left + o, u = Math.max(0, n.width - o - s), d = a.textAlign === "center" ? "middle" : a.textAlign === "right" ? "end" : "start", f = a.fontWeight || "400";
  for (const h of $1(e, a, i / r)) {
    const m = Gr(h.runs);
    for (; m.length && /\s$/.test(m[m.length - 1].text); ) {
      const w = m[m.length - 1];
      w.text = w.text.replace(/\s+$/, ""), w.text || m.pop();
    }
    if (!m.length) continue;
    const v = document.createElementNS(Ed, "text");
    v.setAttribute("x", String(d === "middle" ? c + u / 2 : d === "end" ? c + u : c + h.left * r)), v.setAttribute("y", String(n.top + l + h.top * r + i * 0.82)), v.setAttribute("font-size", String(i)), v.setAttribute("font-family", a.fontFamily || Ea), v.setAttribute("font-weight", f), a.fontStyle === "italic" && v.setAttribute("font-style", "italic"), d !== "start" && v.setAttribute("text-anchor", d), v.setAttribute("fill", a.color || "#1e293b"), v.setAttribute("xml:space", "preserve");
    let b = 0;
    for (const w of m) {
      const S = document.createElementNS(Ed, "tspan");
      w.bold && S.setAttribute("font-weight", "700"), w.italic && S.setAttribute("font-style", "italic");
      const C = w.sup ? -0.33 * i : w.sub ? Km * i : 0;
      C !== b && S.setAttribute("dy", String(+(C - b).toFixed(3))), b = C, (w.sup || w.sub) && S.setAttribute("font-size", String(+(i * Vm).toFixed(3))), S.textContent = w.text, v.appendChild(S);
    }
    t.appendChild(v);
  }
  return !0;
}
function Y1(t, e) {
  const n = ev(t ?? "");
  if (!n) return null;
  const r = /^[A-Za-z_]/.test(n) ? n : `_${n}`;
  let a = r;
  for (let i = 2; e.has(a); i++) a = `${r}-${i}`;
  return e.add(a), a;
}
const Xe = "http://www.w3.org/2000/svg";
function Ci(t, e) {
  const n = URL.createObjectURL(t), r = document.createElement("a");
  r.href = n, r.download = e, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
function jn(t, e, n, r = { x: 0, y: 0 }) {
  const a = t.getBoundingClientRect();
  return {
    left: (a.left - e.left) / n - r.x,
    top: (a.top - e.top) / n - r.y,
    width: a.width / n,
    height: a.height / n
  };
}
function H1(t, e, n, r, a, i) {
  e.forEach((o) => {
    if (!o.text) return;
    const s = document.createElementNS(Xe, "text");
    s.setAttribute("x", String(n + o.left)), s.setAttribute("y", String(r + o.top + a * 0.82)), s.setAttribute("font-size", String(a)), s.setAttribute("font-family", i.fontFamily || Ea), s.setAttribute("font-weight", i.fontWeight || "400"), s.setAttribute("fill", i.color || "#1e293b"), s.setAttribute("xml:space", "preserve"), s.textContent = o.text, t.appendChild(s);
  });
}
function X1(t, e) {
  if (typeof document.createRange != "function" || !e.trim()) return null;
  const n = document.createRange();
  if (typeof n.getBoundingClientRect != "function") return null;
  const r = getComputedStyle(t), a = (parseFloat(r.paddingLeft) || 0) + (parseFloat(r.paddingRight) || 0), i = document.createElement("div");
  Object.assign(i.style, {
    position: "fixed",
    left: "-100000px",
    top: "0",
    visibility: "hidden",
    width: `${Math.max(1, t.clientWidth - a)}px`,
    boxSizing: "content-box",
    padding: "0",
    margin: "0",
    border: "0",
    fontFamily: r.fontFamily,
    fontSize: r.fontSize,
    fontWeight: r.fontWeight,
    fontStyle: r.fontStyle,
    lineHeight: r.lineHeight,
    letterSpacing: r.letterSpacing,
    whiteSpace: "pre-wrap",
    overflowWrap: "break-word",
    wordBreak: r.wordBreak
  }), i.textContent = e, document.body.appendChild(i);
  try {
    const o = i.firstChild;
    if (!o) return null;
    const s = i.getBoundingClientRect(), l = [];
    for (let c = 0; c < e.length; c++) {
      if (e[c] === `
`) continue;
      n.setStart(o, c), n.setEnd(o, c + 1);
      const u = n.getBoundingClientRect();
      if (!u.width && !u.height) continue;
      const d = u.top - s.top, f = l.at(-1);
      f && Math.abs(f.top - d) < 1 ? f.text += e[c] : l.push({ text: e[c], left: u.left - s.left, top: d });
    }
    return l.length ? l : null;
  } finally {
    i.remove();
  }
}
function Dd(t, e, n, r, a, i, o) {
  const s = jn(e, n, r, i), l = document.createElementNS(Xe, "g");
  l.setAttribute("transform", `translate(${Math.round(s.left)},${Math.round(s.top)})`);
  const c = e.querySelector("canvas");
  if (c) {
    const d = document.createElementNS(Xe, "image"), f = jn(c, n, r, i);
    d.setAttribute("x", "0"), d.setAttribute("y", "0"), d.setAttribute("width", String(Math.round(f.width || s.width))), d.setAttribute("height", String(Math.round(f.height || s.height)));
    const h = f.width || s.width, m = c.offsetWidth || h, v = m > 0 ? h / m : 1;
    d.setAttribute("href", av(e, a * v, Math.round(m)) ?? c.toDataURL("image/png")), l.appendChild(d);
  }
  const u = e.querySelector("svg");
  if (u) {
    const d = u.cloneNode(!0), f = u.clientWidth || Number(u.getAttribute("width")) || s.width, h = f > 0 ? s.width / f : 1;
    if (Math.abs(h - 1) > 1e-3) {
      const m = document.createElementNS(Xe, "g");
      m.setAttribute("transform", `scale(${h})`), m.appendChild(d), l.appendChild(m);
    } else l.appendChild(d);
  }
  cf(l, o), t.appendChild(l);
}
function Td(t, e, n, r) {
  return [...t.querySelectorAll(".gl-layout-item")].sort((a, i) => (Number(a.style.zIndex) || 0) - (Number(i.style.zIndex) || 0)).map((a) => ({ item: a, frame: jn(a, e, n, r) }));
}
function V1(t, e, n, r) {
  let a = 1 / 0, i = 1 / 0, o = -1 / 0, s = -1 / 0;
  for (const { frame: d } of t)
    d.left >= e || d.top >= n || d.left + d.width <= 0 || d.top + d.height <= 0 || (a = Math.min(a, d.left), i = Math.min(i, d.top), o = Math.max(o, d.left + d.width), s = Math.max(s, d.top + d.height));
  if (!Number.isFinite(a)) return null;
  const l = Math.max(0, r) * lr, c = Math.max(0, Math.floor(a - l)), u = Math.max(0, Math.floor(i - l));
  return { x: c, y: u, width: Math.min(e, Math.ceil(o + l)) - c, height: Math.min(n, Math.ceil(s + l)) - u };
}
function K1(t, e, n) {
  var b, w;
  const r = ir(e.page), a = ji(e.page)[n.pageIndex ?? 0] ?? { x: 0, y: 0 }, i = t.getBoundingClientRect(), o = new DOMRect(i.left + t.clientLeft * n.zoom, i.top + t.clientTop * n.zoom, i.width, i.height), s = n.crop ? V1(Td(t, o, n.zoom, a), r.width, r.height, n.crop.paddingMm) : null, l = s ? { x: a.x + s.x, y: a.y + s.y } : a, c = s ? s.width : r.width, u = s ? s.height : r.height, d = document.createElementNS(Xe, "svg");
  d.setAttribute("xmlns", Xe), d.setAttribute("width", String(c)), d.setAttribute("height", String(u)), d.setAttribute("viewBox", `0 0 ${c} ${u}`);
  const f = document.createElementNS(Xe, "rect");
  f.setAttribute("width", "100%"), f.setAttribute("height", "100%"), f.setAttribute("fill", "#ffffff"), d.appendChild(f);
  let h = 0;
  const m = /* @__PURE__ */ new Set();
  for (const { item: S, frame: C } of Td(t, o, n.zoom, l)) {
    if (C.left >= c || C.top >= u || C.left + C.width <= 0 || C.top + C.height <= 0) continue;
    h += 1;
    const k = S.dataset.title ?? ((b = S.querySelector(".gl-layout-item-head span")) == null ? void 0 : b.textContent) ?? "", M = Y1(S.dataset.objectName, m);
    if (x1(d, S, C, h, k, M)) continue;
    if (S.classList.contains("has-frame")) {
      const j = document.createElementNS(Xe, "rect");
      j.setAttribute("x", String(Math.round(C.left) + 0.5)), j.setAttribute("y", String(Math.round(C.top) + 0.5)), j.setAttribute("width", String(Math.round(C.width) - 1)), j.setAttribute("height", String(Math.round(C.height) - 1)), j.setAttribute("fill", "none"), j.setAttribute("stroke", "#94a3b8"), j.setAttribute("id", zn("frame", h, k)), d.appendChild(j);
    }
    if (L1(d, S, C, M ?? zn("image", h, k))) continue;
    const E = S.querySelector(".gl-layout-text-surface");
    if (E) {
      const j = E instanceof HTMLTextAreaElement ? E.value : E.textContent ?? "", y = getComputedStyle(E), I = Ih(jn(E, o, n.zoom, l), C, Vs(S)), P = Number(S.dataset.zoom) || 1, L = (parseFloat(y.fontSize) || 14) * P, G = (parseFloat(y.paddingLeft) || 0) * P, q = (parseFloat(y.paddingTop) || 0) * P, z = ((w = X1(E, j)) == null ? void 0 : w.map((Y) => ({ text: Y.text, left: Y.left * P, top: Y.top * P }))) ?? j.split(`
`).map((Y, W) => ({ text: Y, left: 0, top: W * L * 1.3 })), F = document.createElementNS(Xe, "g");
      F.setAttribute("id", M ?? zn("text", h, j.trim().split(/\s+/).slice(0, 4).join(" "))), Nh(F, C, Vs(S)), W1(F, E, I, P) || H1(F, z, I.left + G, I.top + q, L, y), d.appendChild(F);
      continue;
    }
    if (B1(d, S, (j) => jn(j, o, n.zoom, l), n.dpi, M, h, k)) continue;
    const T = S.querySelector(".gl-layout-plot-host");
    if (!T) continue;
    if (T.__miniPlotCfg) {
      Dd(d, T, o, n.zoom, n.dpi, l, M ?? zn("plot", h, k));
      continue;
    }
    const _ = Array.from(T.querySelectorAll(".gl-prop-chart")).find((j) => !j.closest(".gl-figure-grid, .gl-figure-chart"));
    if (_) {
      const j = nv(_);
      if (j) {
        const y = jn(_, o, n.zoom, l), I = j.width > 0 ? y.width / j.width : 1, P = document.createElementNS(Xe, "g");
        P.setAttribute("id", M ?? zn("chart", h, k)), P.setAttribute("transform", `translate(${y.left},${y.top}) scale(${I})`), P.appendChild(j.root), d.appendChild(P);
      }
      continue;
    }
    T.querySelectorAll(".strategy-context-title, .illustration-row-header").forEach((j) => {
      const y = (j.textContent ?? "").trim();
      if (!y) return;
      const I = getComputedStyle(j), P = jn(j, o, n.zoom, l), L = j.offsetWidth > 0 ? P.width / j.offsetWidth : 1, G = (parseFloat(I.fontSize) || 12) * L, q = {
        left: (parseFloat(I.paddingLeft) || 0) * L,
        right: (parseFloat(I.paddingRight) || 0) * L,
        top: (parseFloat(I.paddingTop) || 0) * L
      }, z = (Y) => ({ left: (Y.left - o.left) / n.zoom - l.x, top: (Y.top - o.top) / n.zoom - l.y, width: Y.width / n.zoom, height: Y.height / n.zoom }), F = w1(y, y1(j), { box: P, padding: q, align: I.textAlign, fontSize: G }, z);
      S1(d, F, G, I);
    });
    const R = M ?? zn(T.querySelector(".gl-figure-grid") ? "figure" : "strategy", h, k);
    T.querySelectorAll(".mini-plot-cell").forEach((j, y) => Dd(d, j, o, n.zoom, n.dpi, l, `${R}-panel-${y + 1}`)), T.querySelectorAll("svg.gl-strategy-arrows").forEach((j) => {
      const y = jn(j, o, n.zoom, l), I = Number(j.getAttribute("width")) || j.clientWidth || y.width, P = I > 0 ? y.width / I : 1, L = document.createElementNS(Xe, "g");
      L.setAttribute("transform", `translate(${Math.round(y.left)},${Math.round(y.top)}) scale(${P})`), Array.from(j.childNodes).forEach((G) => L.appendChild(G.cloneNode(!0))), cf(L, `${R}-arrows`), d.appendChild(L);
    }), T.querySelectorAll(".gl-figure-chart svg.gl-prop-panel").forEach((j, y) => {
      const I = jn(j, o, n.zoom, l), P = Number(j.getAttribute("width")) || j.clientWidth || I.width, L = P > 0 ? I.width / P : 1, G = document.createElementNS(Xe, "g");
      G.setAttribute("transform", `translate(${Math.round(I.left)},${Math.round(I.top)}) scale(${L})`), G.setAttribute("font-family", getComputedStyle(j).fontFamily || Ea), G.appendChild(j.cloneNode(!0)), G.setAttribute("id", `${R}-chart-${y + 1}`), d.appendChild(G);
    });
  }
  const v = s ? { widthMm: c / lr, heightMm: u / lr } : uf(e.page);
  return rv(d, { widthPx: c, heightPx: u, ...v }), { root: d, width: c, height: u, ...v };
}
function _d(t) {
  return `<?xml version="1.0" encoding="UTF-8"?>
` + new XMLSerializer().serializeToString(t);
}
function Oh(t, e, n) {
  return ji(e.page).map((r, a) => K1(t, e, { dpi: e.page.dpi, zoom: n.zoom, pageIndex: a, crop: n.crop }));
}
const jd = 72 / 25.4;
function Rd(t, e, n, r) {
  const a = e.label ? Ri(e.label) : "";
  return `${t}-p${n + 1}${a ? `-${a}` : ""}.${r}`;
}
async function q1(t, e, n) {
  const r = e.page.dpi, a = { loweredDpi: null, rasterPages: [] }, i = (d) => {
    const f = el(d.width, d.height);
    return r <= f ? r : (a.loweredDpi = Math.min(a.loweredDpi ?? f, f), f);
  }, o = Ri(e.name) || "layout";
  if (!t.length) return a;
  if (n === "svg") {
    if (t.length === 1)
      return Ci(new Blob([_d(t[0].root)], { type: "image/svg+xml" }), `${o}.svg`), a;
    const d = {};
    return t.forEach((f, h) => {
      d[Rd(o, f, h, "svg")] = sf(_d(f.root));
    }), Ci(new Blob([ss(d)], { type: "application/zip" }), `${o}.zip`), a;
  }
  if (n === "png") {
    if (t.length === 1) {
      const f = i(t[0]);
      return Ci(await ls(await ia(t[0], f), f), `${o}.png`), a;
    }
    const d = {};
    for (const [f, h] of t.entries()) {
      const m = i(h), v = await ia(h, m);
      d[Rd(o, t[f], f, "png")] = new Uint8Array(await (await ls(v, m)).arrayBuffer()), await Pi();
    }
    return Ci(new Blob([ss(d)], { type: "application/zip" }), `${o}.zip`), a;
  }
  const s = (d) => {
    const f = d.widthMm * jd, h = d.heightMm * jd;
    return { width: f, height: h, orientation: f >= h ? "landscape" : "portrait" };
  }, { jsPDF: l } = await import("./jspdf.es.min-pncfoar2.js").then((d) => d.j), c = s(t[0]), u = new l({ orientation: c.orientation, unit: "pt", format: [c.width, c.height], compress: !0 });
  for (const [d, f] of t.entries()) {
    const { width: h, height: m, orientation: v } = s(f);
    if (d > 0 && u.addPage([h, m], v), !await lf(u, f.root, { width: h, height: m })) {
      const b = await ia(f, i(f));
      u.addImage(b, "PNG", 0, 0, h, m, void 0, "FAST"), a.rasterPages.push(d + 1);
    }
    await Pi();
  }
  return u.save(`${o}.pdf`), a;
}
const U1 = 20;
function Z1(t) {
  if (!(t.metaKey || t.ctrlKey) || t.altKey) return null;
  const e = t.key.toLowerCase();
  return e === "c" && !t.shiftKey ? "copy" : e === "x" && !t.shiftKey ? "cut" : e === "v" ? t.shiftKey ? "paste-in-place" : "paste" : null;
}
function J1(t, e) {
  const n = hf(t, wr(t, e)), r = t.items.filter((a) => n.includes(a.id)).sort((a, i) => a.z - i.z);
  return r.length ? { sheetId: t.id, items: structuredClone(r), pastes: {} } : null;
}
function Q1(t, e, n, r) {
  const a = t.id === e.sheetId, i = e.pastes[t.id] ?? 0, { copies: o } = Ii(e.items, r);
  df(o);
  let s = 0, l = 0;
  if (!n) {
    const f = (a ? i + 1 : i) * U1, h = a ? { dx: 0, dy: 0 } : ew(t, e.items);
    s = h.dx + f, l = h.dy + f;
  }
  const c = a ? o.map((f) => f.recipe) : ff(t, o.map(({ recipe: f }) => {
    if (!ee(f) || !("iterated" in f)) return f;
    const { iterated: h, ...m } = f;
    return m;
  }));
  let u = Math.max(0, ...t.items.map((f) => f.z));
  const d = o.map((f, h) => (t.items.push({ ...f, recipe: c[h], x: f.x + s, y: f.y + l, z: ++u }), f.id));
  return pf(t), {
    created: d,
    clipboard: n ? e : { ...e, pastes: { ...e.pastes, [t.id]: i + 1 } }
  };
}
function tw({ sheet: t, mutateActiveSheet: e, removeItems: n, selectMany: r, removable: a }) {
  const [i, o] = iv("layout.clipboard", null), s = B.useRef(t);
  s.current = t;
  const l = (f) => {
    const h = s.current ? J1(s.current, f) : null;
    return h && o(h), h !== null;
  }, c = (f) => {
    const h = a ? a(f) : f;
    h.length && l(h) && n(h);
  }, u = (f) => {
    if (!i) return;
    let h = null;
    e((v) => {
      h = Q1(v, i, f);
    });
    const m = h;
    m && (o(m.clipboard), r(m.created));
  };
  return { canPaste: i !== null, copy: l, cut: c, paste: u, run: (f, h) => {
    f === "copy" ? l(h) : f === "cut" ? c(h) : u(f === "paste-in-place");
  } };
}
function ew(t, e) {
  const { width: n, height: r } = ov(t.page), a = Math.min(...e.map((c) => c.x)), i = Math.min(...e.map((c) => c.y)), o = Math.max(...e.map((c) => c.x + c.width)), s = Math.max(...e.map((c) => c.y + c.height)), l = (c, u, d) => c < 0 || u - c > d ? -c : u > d ? d - u : 0;
  return { dx: l(a, o, n), dy: l(i, s, r) };
}
function Br(t, e = []) {
  const n = gf(t), r = new Set(e);
  return Object.fromEntries(Object.entries(sr(t)).filter(([a]) => {
    var i;
    return r.has(a) || (((i = vf(a, t.hierarchies)) == null ? void 0 : i.id) ?? a) === n;
  }));
}
function nw(t, e) {
  const n = gf(t);
  for (const [r, a] of Object.entries(sr(t))) {
    if (!a.populations[e]) continue;
    const i = vf(r, t.hierarchies);
    if (((i == null ? void 0 : i.id) ?? r) !== n) return (i == null ? void 0 : i.name) ?? a.name;
  }
  return null;
}
function rw(t, e, n, r) {
  try {
    const a = sv(t, e, n).figure;
    return a ? mf(a, e, sr(n), void 0, r).map((i) => i.label) : [];
  } catch {
    return [];
  }
}
function aw({
  recipe: t,
  files: e,
  state: n,
  columnLevels: r,
  onChange: a
}) {
  const { t: i } = Rt(), o = B.useMemo(() => rw(t, e, n, r), [t, e, n, r]);
  return o.length <= 1 ? null : /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: i("The page of the figure this block draws"), children: [
    i("Page"),
    /* @__PURE__ */ g.jsx("select", { "aria-label": i("Page"), value: Math.min(t.page, o.length - 1), onChange: (s) => a(Number(s.target.value)), children: o.map((s, l) => /* @__PURE__ */ g.jsx("option", { value: l, children: s || i("Page {n}", { n: l + 1 }) }, l)) })
  ] });
}
function iw(t, e, n, r, a, i, o) {
  const s = t.settings, { model: l, cellModel: c, channels: u } = nl(s, e, n, r, a, i), d = cs(e), f = { groups: cv(s, d, r, o), facets: lv(s, d, r, o) }, h = u.length > 1 ? u.map((w) => w.key) : void 0, m = uv({ ...s, ...h ? { channels: h } : {} }, c ? null : l, c, f), v = xf(s, c ? c.hasFacet : l.hasFacet), b = { group: jr(s.groupSel), facet: jr(s.facetSel), channels: Object.fromEntries(u.map((w) => [w.key, w.label])) };
  return m.map((w) => ({ page: w, label: v ? bf({ facet: w, group: w, population: w, channel: w }, v, b) : w }));
}
function ow({
  recipe: t,
  samples: e,
  state: n,
  metadataById: r,
  divisionProfiles: a,
  dataRevision: i = "",
  metadataLevels: o,
  onChange: s
}) {
  const { t: l } = Rt(), c = !t.panel || Vc(t.panel), u = B.useMemo(
    () => c ? iw(t, e, n, r, a, i, o) : [],
    [c, t, e, n, r, a, i, o]
  );
  if (u.length <= 1) return null;
  const d = Vc(t.panel) ? u.findIndex((f) => f.page === t.panel.page) : -1;
  return /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: l("The page of the chart this block draws, or the whole chart"), children: [
    l("Page"),
    /* @__PURE__ */ g.jsxs("select", { "aria-label": l("Page"), value: d < 0 ? "" : String(d), onChange: (f) => s(f.target.value === "" ? void 0 : { page: u[Number(f.target.value)].page }), children: [
      /* @__PURE__ */ g.jsx("option", { value: "", children: l("Whole chart") }),
      u.map((f, h) => /* @__PURE__ */ g.jsx("option", { value: h, children: f.label }, f.page))
    ] })
  ] });
}
function Fr(t) {
  return Math.round(t * 100) / 100;
}
function ha(t, e) {
  return e === "mm" ? Math.round(t / lr * 10) / 10 : Fr(t);
}
function Zi(t, e) {
  return Fr(e === "mm" ? t * lr : t);
}
const ar = 120;
function Rn(t) {
  var a;
  const e = t.kind === "biplot" || t.kind === "histogram", n = t.kind === "strategy" && !!((a = t.populationIds) != null && a.length), r = t.kind === "text" || t.kind === "shape" || t.kind === "image";
  return {
    inset: r ? 0 : 8,
    // A strip lays its panels out in the frame as it is, and is shown scaled when they would be
    // under the smallest panel; a plot or a grid is never fitted to less than that panel.
    drawn: e || n ? { width: ar, height: ar } : r ? { width: 0, height: 0 } : t.kind === "strategy" ? { width: 1, height: 1 } : { width: 120, height: 80 },
    scaledBelowDrawn: e,
    scaledWhole: n,
    // A plot made smaller than it is drawn is shown scaled, so its only floor is a pixel.
    minimum: e ? { width: 1, height: 1 } : dv(t.kind)
  };
}
function Cr(t) {
  const { inset: e, drawn: n } = Rn(t.recipe);
  return { width: Math.max(n.width, t.width - e), height: Math.max(n.height, t.height - e) };
}
function sw(t, e, n, r) {
  if (e === "x" || e === "y") return { [e]: Math.max(0, n) };
  const { minimum: a } = Rn(t.recipe), i = Math.max(a[e], n);
  if (!r || t.width <= 0 || t.height <= 0) return { [e]: i };
  if (e === "width") {
    const s = Fr(Math.max(a.height, i * t.height / t.width));
    return { width: i, height: s };
  }
  return { width: Fr(Math.max(a.width, i * t.width / t.height)), height: i };
}
function Ah(t, e, n) {
  const r = Yn(t), { inset: a, drawn: i, scaledBelowDrawn: o } = Rn(t.recipe);
  if (!o) return Kc(r);
  const s = Math.min(i.width, i.height) + a, l = Math.min(e, n) / s, c = r < 1 && Math.min(t.width, t.height) / r <= s + 1;
  return Kc(Math.min(c ? 1 : r, l));
}
function Ks(t, e) {
  const { zoom: n } = Ah(t, e.width ?? t.width, e.height ?? t.height);
  Object.assign(t, e), n === void 0 ? delete t.zoom : t.zoom = n;
}
function uo(t, e) {
  return t.items.filter((n) => e.includes(n.id) && !n.locked && !_n(n));
}
function lw(t, e) {
  const n = t.items.filter((i) => e.includes(i.id) && !_n(i));
  if (n.length < 2) return null;
  const r = ba(n), a = (i) => Math.hypot(i.x - r.x, i.y - r.y);
  return [...n].sort((i, o) => a(i) - a(o) || i.y - o.y || i.x - o.x)[0];
}
function cw(t, e, n) {
  const r = lw(t, e);
  if (!r) return null;
  for (const a of uo(t, e)) {
    if (a.id === r.id) continue;
    const { minimum: i } = Rn(a.recipe);
    Ks(a, {
      ...n !== "height" && { width: Math.max(i.width, r.width) },
      ...n !== "width" && { height: Math.max(i.height, r.height) }
    });
  }
  return r.id;
}
function Pd(t, e) {
  for (const n of t.items) {
    const r = Yn(n);
    !e.includes(n.id) || n.locked || r === 1 || (n.width = Math.max(1, Math.round(n.width / r)), n.height = Math.max(1, Math.round(n.height / r)), delete n.zoom);
  }
}
function uw(t) {
  return Math.max(1, Math.ceil(Math.sqrt(Math.max(1, t))));
}
function Id(t, e) {
  return Ji(uo(t, e)).length;
}
function qs(t, e, n) {
  for (const r of t)
    r.x = Fr(r.x + e), r.y = Fr(r.y + n);
}
function dw(t, e, n) {
  const r = Ji(uo(t, e)).map((m, v) => ({ unit: m, ...ba(m), id: String(v) }));
  if (r.length < 2) return;
  const a = fv(r), i = Math.max(1, Math.min(a.length, Math.round(n.columns))), o = Math.ceil(a.length / i), s = Math.max(0, n.gapPx), l = (m) => n.order === "across" ? { row: Math.floor(m / i), column: m % i } : { row: m % o, column: Math.floor(m / o) }, c = new Array(i).fill(0), u = new Array(o).fill(0);
  a.forEach((m, v) => {
    const { row: b, column: w } = l(v);
    c[w] = Math.max(c[w], m.width), u[b] = Math.max(u[b], m.height);
  });
  const d = ba(r), f = (m) => d.x + c.slice(0, m).reduce((v, b) => v + b + s, 0), h = (m) => d.y + u.slice(0, m).reduce((v, b) => v + b + s, 0);
  a.forEach((m, v) => {
    const { row: b, column: w } = l(v);
    qs(m.unit, f(w) - m.x, h(b) - m.y);
  });
}
function fw(t, e, n, r) {
  const a = Ji(uo(t, e)).map((l) => ({ unit: l, bounds: ba(l) }));
  if (a.length < 2) return;
  const i = r === "across", o = [...a].sort((l, c) => i ? l.bounds.x - c.bounds.x || l.bounds.y - c.bounds.y : l.bounds.y - c.bounds.y || l.bounds.x - c.bounds.x);
  let s = i ? o[0].bounds.x + o[0].bounds.width : o[0].bounds.y + o[0].bounds.height;
  for (const { unit: l, bounds: c } of o.slice(1)) {
    const u = s + Math.max(0, n);
    i ? qs(l, u - c.x, 0) : qs(l, 0, u - c.y), s = u + (i ? c.width : c.height);
  }
}
function pw() {
  const [t, e] = B.useState("mm"), [n, r] = B.useState(!1), [a, i] = B.useState(4);
  return { unit: t, setUnit: e, keepRatio: n, setKeepRatio: r, gapMm: a, setGapMm: i };
}
const hw = { x: "X", y: "Y", width: "Width", height: "Height" };
function gw({
  item: t,
  prefs: e,
  ratioLocked: n = !1,
  origin: r = { x: 0, y: 0 },
  onCommit: a
}) {
  const { t: i } = Rt(), { unit: o, setUnit: s, setKeepRatio: l } = e, c = e.keepRatio || n, { minimum: u } = Rn(t.recipe), d = (h) => h === "x" ? r.x : h === "y" ? r.y : 0, f = (h) => /* @__PURE__ */ g.jsxs("label", { children: [
    i(hw[h]),
    " (",
    o,
    ")",
    /* @__PURE__ */ g.jsx(
      ce,
      {
        "aria-label": `Item ${h}`,
        min: h === "width" || h === "height" ? ha(u[h], o) : -ha(d(h), o),
        step: o === "mm" ? 0.1 : 1,
        value: ha(t[h] - d(h), o),
        onCommit: (m) => a(sw(t, h, d(h) + Zi(m, o), c))
      },
      d(h)
    )
  ] }, h);
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-dimensions", children: [
      f("x"),
      f("y"),
      f("width"),
      f("height")
    ] }),
    /* @__PURE__ */ g.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: i("Typing a width sets the height to keep the item's proportions, and the reverse; dragging a handle keeps them too, and Shift frees them"), children: [
        /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: c, disabled: n, onChange: (h) => l(h.target.checked) }),
        i("Keep proportions")
      ] }),
      /* @__PURE__ */ g.jsx("span", { role: "group", "aria-label": i("Unit"), style: { display: "inline-flex", gap: 2 }, children: ["mm", "px"].map((h) => /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", "aria-pressed": o === h, onClick: () => s(h), title: i("Show X, Y, width and height in {unit}", { unit: h }), children: h }, h)) })
    ] })
  ] });
}
function Nd({ items: t, onReset: e }) {
  const { t: n } = Rt(), r = t.filter((i) => Yn(i) !== 1);
  if (!r.length) return null;
  const a = new Set(r.map((i) => Math.round(Yn(i) * 100)));
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-item-actions", children: [
    /* @__PURE__ */ g.jsx("span", { className: "gl-hint", children: a.size === 1 && r.length === t.length ? n("Shown at {percent}%", { percent: [...a][0] }) : n("Shown at several scales") }),
    /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", disabled: r.every((i) => i.locked), onClick: e, title: n("Draw unscaled: the frame becomes the size the item is drawn at, its top-left corner kept; locked items are not changed"), children: n("Reset scale") })
  ] });
}
function Lh({
  label: t,
  title: e,
  disabled: n,
  dialogLabel: r,
  children: a
}) {
  const [i, o] = B.useState(!1), s = B.useRef(null);
  return B.useEffect(() => {
    if (!i) return;
    const l = (u) => {
      s.current && !s.current.contains(u.target) && o(!1);
    }, c = (u) => {
      u.key === "Escape" && o(!1);
    };
    return document.addEventListener("mousedown", l), document.addEventListener("keydown", c), () => {
      document.removeEventListener("mousedown", l), document.removeEventListener("keydown", c);
    };
  }, [i]), B.useEffect(() => {
    n && o(!1);
  }, [n]), /* @__PURE__ */ g.jsxs("span", { ref: s, style: { position: "relative", display: "inline-flex" }, children: [
    /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", "aria-expanded": i, disabled: n, onClick: () => o((l) => !l), title: e, children: t }),
    i && /* @__PURE__ */ g.jsx("div", { className: "gl-menu-popover", role: "dialog", "aria-label": r, style: { display: "grid", gap: 6, padding: 8, minWidth: 200 }, children: a(() => o(!1)) })
  ] });
}
function zh({ prefs: t }) {
  const { t: e } = Rt();
  return /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
    e("Gap (mm)"),
    /* @__PURE__ */ g.jsx(ce, { "aria-label": e("Gap (mm)"), min: 0, max: 500, step: 0.5, value: t.gapMm, onCommit: t.setGapMm })
  ] });
}
function vw({
  itemCount: t,
  unitCount: e,
  prefs: n,
  onMatch: r,
  onGrid: a
}) {
  const { t: i } = Rt(), o = i("the item nearest the top left of the selection"), s = [
    { how: "width", label: i("Match width"), title: i("Give each selected item the width of {reference}, keeping each top-left corner; locked items are not changed", { reference: o }) },
    { how: "height", label: i("Match height"), title: i("Give each selected item the height of {reference}, keeping each top-left corner; locked items are not changed", { reference: o }) },
    { how: "size", label: i("Match size"), title: i("Give each selected item the width and height of {reference}, keeping each top-left corner; locked items are not changed", { reference: o }) }
  ];
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-item-actions", children: [
    s.map(({ how: l, label: c, title: u }) => /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", disabled: t < 2, onClick: () => r(l), title: u, children: c }, l)),
    /* @__PURE__ */ g.jsx(
      Lh,
      {
        label: i("Arrange in grid…"),
        dialogLabel: i("Arrange in grid"),
        title: i("Place the selected items in a grid in reading order, from the selection's top-left corner; locked items stay where they are"),
        disabled: e < 2,
        children: (l) => /* @__PURE__ */ g.jsx(mw, { count: e, prefs: n, onApply: (c) => {
          a(c), l();
        } }, e)
      }
    )
  ] });
}
function mw({ count: t, prefs: e, onApply: n }) {
  const { t: r } = Rt(), [a, i] = B.useState(uw(t)), [o, s] = B.useState("across");
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      r("Columns"),
      /* @__PURE__ */ g.jsx(ce, { "aria-label": r("Columns"), integer: !0, min: 1, max: Math.max(1, t), value: a, onCommit: i })
    ] }),
    /* @__PURE__ */ g.jsx(zh, { prefs: e }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      r("Order"),
      /* @__PURE__ */ g.jsxs("select", { "aria-label": r("Order"), value: o, onChange: (l) => s(l.target.value), children: [
        /* @__PURE__ */ g.jsx("option", { value: "across", children: r("Across, then down") }),
        /* @__PURE__ */ g.jsx("option", { value: "down", children: r("Down, then across") })
      ] })
    ] }),
    /* @__PURE__ */ g.jsx("div", { children: /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => n({ columns: a, gapMm: e.gapMm, order: o }), children: r("Apply") }) })
  ] });
}
function xw({
  unitCount: t,
  disabled: e,
  prefs: n,
  onSpace: r
}) {
  const { t: a } = Rt(), [i, o] = B.useState("across");
  return /* @__PURE__ */ g.jsx(
    Lh,
    {
      label: a("Space…"),
      dialogLabel: a("Space at a gap"),
      title: a("Space two or more items or groups at a typed gap; the first stays and each next one is put after the one before"),
      disabled: e || t < 2,
      children: (s) => /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
        /* @__PURE__ */ g.jsx(zh, { prefs: n }),
        /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
          a("Direction"),
          /* @__PURE__ */ g.jsxs("select", { "aria-label": a("Direction"), value: i, onChange: (l) => o(l.target.value), children: [
            /* @__PURE__ */ g.jsx("option", { value: "across", children: a("Across") }),
            /* @__PURE__ */ g.jsx("option", { value: "down", children: a("Down") })
          ] })
        ] }),
        /* @__PURE__ */ g.jsx("div", { children: /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => {
          r(n.gapMm, i), s();
        }, children: a("Apply") }) })
      ] })
    }
  );
}
function bw({
  x: t,
  y: e,
  populations: n,
  defaultPopulation: r,
  metadataColumns: a,
  onAdd: i,
  onTakePlotting: o,
  onClose: s
}) {
  var S;
  const { t: l } = Rt(), c = B.useRef(null), [u, d] = B.useState(r || ((S = n[0]) == null ? void 0 : S.popId) || ""), [f, h] = B.useState("percent_of_parent"), [m, v] = B.useState(a[0] ?? "");
  B.useEffect(() => {
    var M, E;
    const C = (T) => {
      c.current && !c.current.contains(T.target) && s();
    }, k = (T) => {
      T.key === "Escape" && s();
    };
    return document.addEventListener("mousedown", C), document.addEventListener("keydown", k), (E = (M = c.current) == null ? void 0 : M.querySelector("select")) == null || E.focus(), () => {
      document.removeEventListener("mousedown", C), document.removeEventListener("keydown", k);
    };
  }, [s]);
  const b = Math.max(4, Math.min(t, window.innerWidth - 260)), w = Math.max(4, Math.min(e, window.innerHeight - 200));
  return /* @__PURE__ */ g.jsxs(
    "div",
    {
      ref: c,
      className: "gl-menu-popover gl-layout-chart-start",
      role: "dialog",
      "aria-label": l("New chart"),
      style: { position: "fixed", left: b, top: w, display: "grid", gap: 6, padding: 8, zIndex: 50 },
      children: [
        /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
          l("Population"),
          /* @__PURE__ */ g.jsx("select", { "aria-label": l("Population"), value: u, onChange: (C) => d(C.target.value), children: n.map(({ popId: C, depth: k, name: M }) => /* @__PURE__ */ g.jsxs("option", { value: C, children: [
            " ".repeat(k * 2),
            M
          ] }, C)) })
        ] }),
        /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
          l("Statistic"),
          /* @__PURE__ */ g.jsxs("select", { "aria-label": l("Statistic"), value: f, onChange: (C) => h(C.target.value), children: [
            /* @__PURE__ */ g.jsx("option", { value: "percent_of_parent", children: l("% of parent") }),
            /* @__PURE__ */ g.jsx("option", { value: "percent_of_total", children: l("% of total") }),
            /* @__PURE__ */ g.jsx("option", { value: "count", children: l("Count") })
          ] })
        ] }),
        /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
          l("Group by"),
          /* @__PURE__ */ g.jsxs("select", { "aria-label": l("Group by"), value: m, onChange: (C) => v(C.target.value), children: [
            /* @__PURE__ */ g.jsx("option", { value: "", children: l("Each file") }),
            a.map((C) => /* @__PURE__ */ g.jsx("option", { value: C, children: C }, C))
          ] })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", disabled: !u, onClick: () => i({ populationId: u, statistic: f, groupBy: m }), children: l("Add") }),
          o && /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", title: l("Add the Plotting tab's current chart as one block, drawn here as it is there"), onClick: o, children: l("Take the Plotting tab's chart") })
        ] })
      ]
    }
  );
}
const yw = {
  bars: "bar",
  dots: "dots",
  box: "box"
}, ww = {
  percent_of_parent: "parent",
  percent_of_total: "total",
  count: "count"
}, Od = (t, e) => Math.max(qc[t][0], Math.min(qc[t][1], e));
function Sw(t, e, n, r) {
  const a = e.populations[t.populationId], i = e.root_population_id ?? "", o = t.files === "all" ? [...n.all] : n.all.filter((l) => n.checked.includes(l)), s = t.statistic === "median";
  return {
    ...pv,
    files: o,
    hierarchy: e.id,
    categoryKind: "population",
    valueKind: s ? "statistic" : "proportion",
    plotType: yw[t.chartType],
    channel: s ? t.channel ?? "" : "",
    xAxis: "groups",
    statistic: "median",
    errorBar: "sd",
    test: t.test && !!t.groupBy,
    proportionValue: t.statistic === "median" ? "parent" : ww[t.statistic],
    parent: (a == null ? void 0 : a.parent_id) ?? i,
    selectedPops: [t.populationId],
    includeUngated: !0,
    groupSel: t.groupBy || Ni,
    unitSel: Ni,
    facetSel: yf,
    points: t.chartType === "dots" ? !0 : t.showPoints,
    // The summary chart names its groups under the axis and has no legend.
    legend: !1,
    ...r ? { fontTick: Od("fontTick", r.fontTick), fontAxis: Od("fontAxis", r.fontAxis) } : {}
  };
}
function Bh(t, e, n, r) {
  var a;
  return {
    kind: "proportions",
    settings: Sw(t, e, n, r),
    ...t.title ? { title: t.title } : {},
    panel: { populationId: t.populationId, population: ((a = e.populations[t.populationId]) == null ? void 0 : a.name) ?? "" },
    textSize: "sheet"
  };
}
function Cw(t, e, n, r) {
  return Bh(
    { ...t, files: "checked", chartType: "bars", showPoints: !0, test: !0 },
    e,
    n,
    r
  );
}
function Us(t, e, n, r) {
  var o;
  const a = ((o = t.pool) == null ? void 0 : o.sampleIds) ?? [t.sampleId];
  return (a.includes(t.sampleId) ? [t.sampleId, ...a.filter((s) => s !== t.sampleId)] : a).flatMap((s) => {
    const l = e.find((u) => u.id === s);
    if (!l) return [];
    const c = sn(t.populationId, l.tree, n, r);
    return [{ id: l.id, name: l.name, sample: l.sample, tree: l.tree, gating: l.derived, populationId: c.missing ? "" : c.id }];
  });
}
const Ad = /* @__PURE__ */ new WeakMap();
function Fh(t, e, n, r) {
  var u, d;
  const a = Us(t, e, n, r), i = JSON.stringify([t.sampleId, t.populationId, t.populationIds, t.fullPath, t.pool, r]), o = JSON.stringify([
    a.map((f) => [f.id, f.populationId, f.sample.dataRevision, f.sample.activeLayer, f.sample.channels]),
    Object.values(n).map((f) => [f.id, f.gates, f.gate_order, f.populations, f.root_population_id, f.source_hierarchy_id, f.source_gate_ids, f.source_population_ids])
  ]);
  let s = Ad.get(e);
  s || Ad.set(e, s = /* @__PURE__ */ new Map());
  const l = s.get(i);
  if ((l == null ? void 0 : l.signature) === o) return { drawn: a.filter((f) => l.drawnIds.has(f.id)), leftOut: l.leftOut };
  const c = (u = t.populationIds) != null && u.length ? wf(a, t.populationIds, r ?? ((d = a[0]) == null ? void 0 : d.tree.id) ?? "", n, { maxEvents: 1, globalScales: {} }) : Sf(a, n, { fullPath: t.fullPath, maxEvents: 1 });
  return s.set(i, { signature: o, drawnIds: new Set(c.drawn.map((f) => f.id)), leftOut: c.leftOut }), { drawn: c.drawn, leftOut: c.leftOut };
}
function $n(t, e, n, r) {
  var c;
  const a = ((c = t.pool) == null ? void 0 : c.sampleIds) ?? [t.sampleId], i = e.find(({ id: u }) => u === t.sampleId) ?? e.find(({ id: u }) => a.includes(u)) ?? null, o = [], s = [];
  if (!i) return { members: o, leftOut: s };
  const l = t.kind === "histogram" ? null : t.yChannel;
  for (const u of [i.id, ...a.filter((d) => d !== i.id)]) {
    const d = e.find((m) => m.id === u);
    if (!d) {
      s.push({ name: u, reason: "not loaded" });
      continue;
    }
    const f = sn(t.populationId, d.tree, n, r ?? i.tree.id);
    if (f.missing) {
      s.push({ name: d.name, reason: "no corresponding population" });
      continue;
    }
    const h = d === i ? null : hv(i.sample, d.sample, t.xChannel, l);
    if (h) {
      s.push({ name: d.name, reason: h });
      continue;
    }
    o.push({ id: d.id, name: d.name, sample: d.sample, tree: d.tree, gating: d.derived, populationId: f.id });
  }
  return { members: o, leftOut: s };
}
const Qo = (t) => `Boxes show the median and quartiles of the ${t}; whiskers extend to the most extreme ${Gh(t)} within 1.5 times the interquartile range.`;
function Gh(t) {
  return t === "cells" ? "cell" : t === "files" ? "file" : t === "events" ? "event" : t.endsWith("s") ? t.slice(0, -1) : t;
}
function kw(t) {
  if (t === Ni || t === yf) return { one: "file", many: "files" };
  if (t === Pv) return { one: "sample", many: "samples" };
  if (/^[A-Za-z][A-Za-z ]*$/.test(t)) {
    const e = t.trim().toLowerCase();
    return { one: e, many: e.endsWith("s") ? e : `${e}s` };
  }
  return { one: `unit of ${t}`, many: `units of ${t}` };
}
function mn(t) {
  return t.length <= 1 ? t[0] ?? "" : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`;
}
const ta = (t) => t.toLocaleString("en-US");
function fo(t) {
  return (e) => {
    var r;
    const n = t.files.find((a) => a.id === e);
    return n ? n.fileName ?? n.name : ((r = t.samples.find((a) => a.id === e)) == null ? void 0 : r.name) ?? e;
  };
}
function Ew(t, e, n) {
  var w, S, C;
  const r = n.describePlot(e, t.templateSampleId, t.unitId), a = n.samples.find((k) => k.id === e.sampleId) ?? null, i = fo(n), o = e.pool && e.pool.sampleIds.length > 1 ? e.pool.sampleIds : null, s = o ? $n(
    e,
    n.samples,
    Br(n.state, n.samples.map((k) => k.tree.id)),
    t.templateSampleId && t.templateSampleId !== e.sampleId ? (w = n.samples.find((k) => k.id === t.templateSampleId)) == null ? void 0 : w.tree.id : void 0
  ) : null, l = s ? s.members.map((k) => i(k.id)) : [i(e.sampleId)], c = (k) => a ? a.sample.labelForKey(k) : k, u = [e.xChannel, ...e.kind === "biplot" && e.yChannel ? [e.yChannel] : []].filter(Boolean).map(c);
  let d = r != null && r.population ? [r.population] : [], f = typeof (r == null ? void 0 : r.count) == "number" ? [r.count] : void 0;
  if (e.populationIds && e.populationIds.length > 1 && a && ((S = r == null ? void 0 : r.counts) != null && S.length)) {
    const k = Br(n.state, n.samples.map((E) => E.tree.id)), M = t.templateSampleId && t.templateSampleId !== e.sampleId ? (C = n.samples.find((E) => E.id === t.templateSampleId)) == null ? void 0 : C.tree.id : void 0;
    d = e.populationIds.flatMap((E) => {
      const T = sn(E, a.tree, k, M), _ = T.missing ? void 0 : a.tree.populations[T.id];
      return _ ? [_.name] : [];
    }), f = [...r.counts];
  }
  const h = e.kind === "histogram" ? `Histogram of ${u[0] ?? "a channel"}` : `${u[0] ?? "X"} against ${u[1] ?? "Y"}`, m = d.length > 1 ? "overlay" : o ? "pool" : "plot", v = s && o ? `${s.members.length === o.length ? o.length : `${s.members.length} of ${o.length}`} files pooled${s.leftOut.length ? `; not pooled: ${s.leftOut.map((k) => `${k.name} (${k.reason})`).join(", ")}` : ""}` : l[0] ?? "", b = d.length > 1 ? `${mn(d)} overlaid` : `${d[0] ?? "the population"} cells`;
  return {
    kind: m,
    shows: `${h} of ${b}${v ? ` in ${v}` : ""}`,
    files: l,
    populations: d,
    channels: u,
    ...f ? { counts: f } : {},
    unit: "events",
    follows: Ma(t)
  };
}
function Mw(t, e, n) {
  var m, v;
  const r = n.samples.find((b) => b.id === e.sampleId) ?? null, a = fo(n), i = Br(n.state, n.samples.map((b) => b.tree.id)), o = t.templateSampleId && t.templateSampleId !== e.sampleId ? (m = n.samples.find((b) => b.id === t.templateSampleId)) == null ? void 0 : m.tree.id : void 0, s = (v = e.populationIds) != null && v.length ? e.populationIds : [e.populationId], l = e.pool && e.pool.sampleIds.length > 1 ? e.pool.sampleIds : null, c = l ? Fh(e, n.samples, i, o) : null, u = r ? s.flatMap((b) => {
    const w = sn(b, r.tree, i, o), S = w.missing ? void 0 : r.tree.populations[w.id], C = c ? c.drawn.reduce((k, M) => {
      const E = sn(b, M.tree, i, o);
      return k + (E.missing ? 0 : M.gating.stats.event_count[E.id] ?? 0);
    }, 0) : r.derived.stats.event_count[w.id] ?? 0;
    return S ? [{ name: S.name, count: C }] : [];
  }) : [], d = a(e.sampleId), f = c && l ? `${c.drawn.length === l.length ? l.length : `${c.drawn.length} of ${l.length}`} files pooled` : d, h = c != null && c.leftOut.length ? `; not pooled: ${c.leftOut.map((b) => `${b.name} (${b.reason})`).join(", ")}` : "";
  return {
    kind: "strategy",
    shows: `Gating steps leading to ${mn(u.map((b) => b.name)) || "the population"} in ${f}${h}`,
    files: c ? c.drawn.map((b) => a(b.id)) : [d],
    populations: u.map((b) => b.name),
    channels: [],
    counts: u.map((b) => b.count),
    unit: "events",
    follows: Ma(t)
  };
}
function Dw(t, e, n) {
  const r = gv(e.illustration.figure, sr(n.state)), a = fo(n), i = ((r == null ? void 0 : r.sampleIds) ?? []).filter((f) => n.files.some((h) => h.id === f) || n.samples.some((h) => h.id === f)).map(a), o = [...new Set(((r == null ? void 0 : r.populations) ?? []).map((f) => f.label).filter(Boolean))], s = (f) => {
    const h = n.files.find((m) => r == null ? void 0 : r.sampleIds.includes(m.id));
    return h ? h.sample.labelForKey(f) : f;
  }, l = (r == null ? void 0 : r.plots) ?? [], c = [...new Set(l.flatMap((f) => [f.x, f.type === "biplot" ? f.y : ""]).filter(Boolean))].map(s), u = [...new Set(l.map((f) => f.type === "histogram" ? "histograms" : f.type === "heatmap" ? "heatmaps" : "biplots"))], d = (r == null ? void 0 : r.composition) === "pool" ? ", files pooled" : (r == null ? void 0 : r.composition) === "overlay" ? ", files overlaid" : "";
  return {
    kind: "figure",
    shows: `${u.length ? mn(u).replace(/^./, (f) => f.toUpperCase()) : "Plots"} of ${mn(o) || "the populations"} in ${i.length === 1 ? i[0] : `${i.length} files`}${d}`,
    files: i,
    populations: o,
    channels: c,
    unit: "events",
    follows: Ma(t)
  };
}
function Tw(t, e) {
  var s;
  const n = rl(t, e.samples, e.metadataById, e.checkedSampleIds, e.state), r = t.statistic === "median" && t.channel ? ((s = e.samples.find((l) => l.id === t.sampleId) ?? e.samples[0]) == null ? void 0 : s.sample.labelForKey(t.channel)) ?? t.channel : "", a = t.chartType === "bars" ? "Bars show the mean and error bars the standard deviation." : t.chartType === "box" ? "Boxes show the median and quartiles; whiskers extend to the lowest and highest file." : "Points show each file and the line the mean.", i = !!t.groupBy, o = t.statistic === "median" ? "median" : t.statistic === "count" ? "event count" : "percentage";
  return {
    kind: "chart",
    shows: `${n.axis} of ${n.population} per file`,
    files: n.points.map((l) => l.name),
    populations: [n.population],
    channels: r ? [r] : [],
    value: n.axis,
    statistic: o,
    unit: "files",
    ...i ? { groupTitle: t.groupBy } : {},
    groups: n.groups.map((l) => ({ label: l.label, n: l.n })),
    centre: a,
    testAsked: t.test && i,
    tests: n.test ? [{ panel: "", name: n.test.name, p: n.test.p }] : [],
    follows: !1
  };
}
function Zs(t, e) {
  return !t || "legend" in t ? !0 : (t.facet === void 0 || (e.facet ?? "") === t.facet) && (t.group === void 0 || e.group === null || e.group === t.group) && (t.populationId !== void 0 && e.populationId ? e.populationId === t.populationId : t.population === void 0 || e.population === null || e.population === t.population);
}
function _w(t, e, n) {
  var Ot;
  const r = e.settings, a = Ma(t), i = fo(n), o = r.files.filter((Q) => n.files.some((ot) => ot.id === Q)).map(i), s = e.panel && !("legend" in e.panel) && vv(e.panel) || void 0;
  if (e.panel && "legend" in e.panel)
    return { kind: "legend", shows: "Legend of a Plotting chart", files: o, populations: [], channels: [], follows: a };
  const { model: l, cellModel: c, channels: u, source: d } = nl(r, n.files, n.state, n.metadataById, n.divisionProfiles, n.dataRevision), f = jr(r.groupSel), h = r.groupSel === Ni, m = kw(r.unitSel), v = xf({ ...r, channels: u.map((Q) => Q.key) }, c ? c.hasFacet : l.hasFacet), b = mv(e.panel), w = xv(e.panel, v), S = Object.fromEntries(u.map((Q) => [Q.key, Q.label])), C = b !== void 0 && v ? bf({ facet: b, group: b, population: b, channel: b }, v, { group: f, facet: jr(r.facetSel), channels: S }) : void 0, k = u.find((Q) => w && !("legend" in w) && Q.key === w.channel), M = (k == null ? void 0 : k.model) ?? c, E = k && w && !("legend" in w) ? (({ channel: Q, ...ot }) => ot)(w) : w, T = !k && u.length > 1 ? u.map((Q) => Q.label) : null, _ = { files: o, follows: a, ...s && b === void 0 ? { panel: s } : {}, ...C ? { page: C } : {}, ...f && !h ? { groupTitle: f } : {} };
  if (r.valueKind === "statistic" && M) {
    const Q = r.plotType === "bar" ? "bar" : r.plotType === "dots" ? "dots" : "box", ot = bv(M, { ...r, plotType: Q }, f, jr(r.facetSel)), gt = E && !("legend" in E) ? yv(ot.panels, E, (Et) => Et).slice(0, C ? void 0 : 1) : ot.panels, Dt = [];
    for (const Et of gt)
      for (const vt of Et.slots) {
        if (!vt.points.length) continue;
        const Vt = r.xAxis === "groups" ? vt.label : Et.group ?? "", Zt = vt.cat !== void 0 ? M.catLevels[vt.cat] ?? "" : r.xAxis === "groups" ? Et.population ?? "" : vt.label;
        Dt.push({ label: Vt, population: Zt, n: vt.points.length });
      }
    const Tt = [...new Set(Dt.map((Et) => Et.population ?? ""))].filter(Boolean), kt = T ? mn(T) : M.channelLabel || r.channel, At = Cf(r.statistic, kt), Pt = r.errorBar === "sem" ? "standard error of the mean" : "standard deviation", ht = Q === "box" ? Qo(m.many) : Q === "bar" ? `Bars show the mean of the ${m.many} and error bars the ${Pt}.` : `Points show each ${m.one}; lines show the mean and error bars the ${Pt}.`, Lt = r.test && Ro(r) === "groups", It = Lt && r.comparisons === "pairwise";
    return {
      ..._,
      kind: "statistic",
      shows: `${At} of ${mn(Tt) || "the populations'"} cells per ${m.one}`,
      populations: Tt,
      channels: T ?? [kt],
      value: At,
      statistic: r.statistic === "geomean" ? "geometric mean" : r.statistic,
      unit: m.many,
      groups: Dt,
      centre: ht,
      testAsked: Lt,
      tests: Lt ? gt.flatMap((Et) => Et.test ? [{ panel: Et.title, name: Et.test.name, p: Et.test.p }] : []) : [],
      ...It ? {
        comparisons: gt.flatMap((Et) => Js(Et.title, Uc(Et.comparisons, r.comparisonsShow))),
        testDescription: us(r, ot.groups.length, ds(gt.map((Et) => Et.comparisons)))
      } : {}
    };
  }
  if (r.valueKind === "cells" && M) {
    const Q = M.violins.filter((Pt) => {
      var ht;
      return Zs(E, { facet: Pt.facet, group: Pt.group, population: M.catLevels[Pt.cat] ?? null, populationId: ((ht = M.levels[Pt.cat]) == null ? void 0 : ht.popId) ?? null });
    }), ot = [];
    for (const Pt of Q) {
      if (!Pt.values.length) continue;
      const ht = M.catLevels[Pt.cat], Lt = ot.find((It) => It.label === Pt.group && It.population === ht);
      Lt ? Lt.n += Pt.values.length : ot.push({ label: Pt.group, population: ht, n: Pt.values.length });
    }
    const gt = [...new Set(ot.map((Pt) => Pt.population ?? ""))].filter(Boolean), Dt = T ? mn(T) : M.channelLabel || r.channel, Tt = r.plotType === "box" ? Qo("cells") : r.plotType === "ridgeline" ? "Ridgelines show the density of the cells (Silverman's bandwidth), each row scaled to its own peak." : r.plotType === "splitViolin" && new Set(ot.map((Pt) => Pt.label)).size === 2 && Ro(r) === "groups" ? `Split violins show the density of each group's cells on its own half (Silverman's bandwidth), with each half's median${r.violinBox ? " and quartiles" : ""} marked across it.` : `Violins show the density of the cells (Silverman's bandwidth)${r.violinBox ? ", with the median and quartiles marked inside" : ""}.`, kt = r.test && Ro(r) === "groups" && r.replicateMarks !== "none" && (k ? k.unitModel : Pw(r, n)), At = kt ? Iw(r, M, kt, E) : null;
    return {
      ..._,
      ...At ?? {},
      kind: "cells",
      shows: `${Dt} in each cell of ${mn(gt) || "the populations"}, the cells of each group's files pooled`,
      populations: gt,
      channels: T ?? [Dt],
      value: `${Dt} per cell`,
      statistic: "value per cell",
      unit: "cells",
      groups: ot,
      centre: Tt
    };
  }
  const R = !wv(r.plotType), j = r.plotType === "donut" ? "ring" : "bar", y = Sv(r, n.state), I = r.categoryKind === "division" ? Cv(l.divisionWithin) : (Ot = y[r.parent]) != null && Ot.parent_id ? y[r.parent].name : null, P = (d == null ? void 0 : d.valueTitle) ?? kv(r.categoryKind, I, r.includeUngated), L = l.catLevels.map((Q, ot) => {
    var gt, Dt;
    return { population: Q, cat: ot, populationId: ((Dt = (gt = l.levels) == null ? void 0 : gt[ot]) == null ? void 0 : Dt.popId) ?? null };
  }).filter((Q) => Zs(E && !("legend" in E) ? { ...E, facet: void 0 } : E, { facet: null, group: null, population: Q.population, populationId: Q.populationId })), G = l.perSample.filter((Q) => !E || "legend" in E || E.facet === void 0 || (Q.facet ?? "") === E.facet), q = Ev(G, l.catLevels.length), z = [...new Set(q.map((Q) => Q.group))], F = !R && !r.averagePerUnit, Y = F ? z.map((Q) => ({ label: Q, n: G.filter((ot) => ot.group === Q).reduce((ot, gt) => ot + gt.catCounts.reduce((Dt, Tt) => Dt + Tt, 0), 0) })) : z.map((Q) => ({ label: Q, n: q.filter((ot) => ot.group === Q).length })), W = L.map((Q) => Q.population), V = r.plotType === "lines" ? r.referenceGroups ?? [] : [], J = r.plotType === "lines" ? `Lines join each ${m.one}'s values across the groups${V.length ? `; ${mn(V)} ${V.length === 1 ? "is a reference group" : "are reference groups"}, drawn as grey open points` : ""}.` : R ? Qo(m.many) : F ? `Each ${j} shows the composition of its group's events, pooled over its files.` : `Each ${j} shows the mean composition of the ${m.many} in its group.`, Z = R && r.test, rt = Zc(l.perSample.map((Q) => Q.group)), tt = r.baselineGroup && !rt.includes(r.baselineGroup) ? { ...r, baselineGroup: void 0 } : r, et = Mv(tt), ut = (et == null ? void 0 : et.kind) === "log2ratio" ? Dv(G, l.catLevels, r.proportionValue, et.group) : [], pt = l.hasFacet ? Zc(l.perSample.map((Q) => Q.facet ?? "")) : [null], wt = Tv(tt, _v(r)), Ct = Z ? jv(l, pt, rt, r.proportionValue, wt) : /* @__PURE__ */ new Map(), it = pt.flatMap((Q, ot) => L.map((gt) => ({ title: [gt.population, l.hasFacet ? Q || "(NA)" : null].filter(Boolean).join(" · "), facet: Q, tests: Ct.get(`p${ot}-${gt.cat}`) }))).filter((Q) => Q.tests && (!E || "legend" in E || E.facet === void 0 || (Q.facet ?? "") === E.facet)), dt = r.comparisons === "pairwise" || wt.paired || !!wt.imported || wt.pAdjust === "chart" || !!et;
  return {
    ..._,
    ...Z ? {
      testAsked: !0,
      tests: it.flatMap((Q) => Q.tests.overall ? [{ panel: it.length > 1 ? Q.title : "", name: Q.tests.overall.name, p: Q.tests.overall.pAdjusted ?? Q.tests.overall.p }] : []),
      ...dt ? {
        comparisons: it.flatMap((Q) => [
          ...Js(it.length > 1 ? Q.title : "", Uc(Q.tests.pairs, r.comparisonsShow)),
          ...jw(it.length > 1 ? Q.title : "", Q.tests.perGroup ?? [])
        ]),
        testDescription: us(tt, rt.length - (et ? 1 : 0), ds(it.map((Q) => Q.tests.pairs)))
      } : {}
    } : {},
    kind: "proportion",
    shows: `${P} for ${mn(W) || "the populations"}${F ? ", events pooled per group" : ` per ${m.one}`}`,
    populations: W,
    channels: [],
    value: P,
    statistic: "percentage",
    unit: F ? "events" : m.many,
    groups: et ? Y.filter((Q) => Rv(q, et).some((ot) => ot.group === Q.label)) : Y,
    centre: [
      J,
      et ? `Each value is a ${m.one}'s change from its own value in ${et.group}${et.kind === "log2ratio" ? ", as log2 of the ratio" : ""}.${ut.length ? ` Left out of the log2 ratio, with 0 in ${et.group} or in their own group: ${ut.join("; ")}.` : ""}` : "",
      R && r.shapeSel ? `Each ${m.one}'s points are shaped by its ${r.shapeSel}.` : "",
      r.groupBlockSel ? `Dashed lines separate the groups by ${r.groupBlockSel}.` : "",
      !R && r.barCounts ? `The number above each ${j} is its events${r.countFloor ? `, in red below ${r.countFloor.toLocaleString("en-US")}` : ""}.` : ""
    ].filter(Boolean).join(" ")
  };
}
function jw(t, e) {
  return e.flatMap((n) => n.p !== null && n.pAdjusted !== null ? [{ panel: t, groupA: n.group, groupB: n.baseline, name: "Wilcoxon signed-rank", p: n.p, pAdjusted: n.pAdjusted }] : []);
}
function Js(t, e) {
  return e.flatMap((n) => (n.p !== null || n.adjustment === "imported") && n.pAdjusted !== null ? [{ panel: t, groupA: n.groupA, groupB: n.groupB, name: n.test, p: n.p, pAdjusted: n.pAdjusted, ...n.adjustment ? { adjustment: n.adjustment } : {}, ...n.source ? { source: n.source } : {} }] : []);
}
function Rw(t) {
  const e = new Set(t.map((r) => r.adjustment ?? "holm"));
  if (e.size !== 1) return "Pairs, adjusted";
  const [n] = e;
  if (n === "chart") return "Pairs, Benjamini–Hochberg-adjusted over the chart";
  if (n === "imported") {
    const r = [...new Set(t.map((a) => a.source).filter((a) => !!a))];
    return `Pairs, adjusted p as read from ${r.length === 1 ? r[0] : "the file imported"}`;
  }
  return "Pairs, Holm-adjusted";
}
function Pw(t, e) {
  return nl(t, e.files, e.state, e.metadataById, e.divisionProfiles, e.dataRevision).unitModel;
}
function Iw(t, e, n, r) {
  const { panels: a, groups: i } = Iv(e, t.xAxis, void 0, jr(t.facetSel)), o = Nv(e, a, i, t.xAxis, { unitModel: n, statistic: t.replicateMarks === "mean" ? "mean" : "median", unitSel: t.unitSel, test: !0, comparisons: t }), s = a.filter((c) => Zs(r, c)), l = (c) => s.length > 1 ? c.title : "";
  return {
    testAsked: !0,
    tests: s.flatMap((c) => {
      const u = o.tests.get(c.key);
      return u ? [{ panel: l(c), name: u.name, p: u.p }] : [];
    }),
    ...t.comparisons === "pairwise" ? {
      comparisons: s.flatMap((c) => Js(l(c), o.comparisons.get(c.key) ?? [])),
      testDescription: us(t, i.length, ds(a.map((c) => o.comparisons.get(c.key) ?? [])))
    } : {}
  };
}
function Nw(t, e) {
  const n = t.recipe;
  return n.kind === "biplot" || n.kind === "histogram" ? Ew(t, n, e) : n.kind === "strategy" ? Mw(t, n, e) : n.kind === "figure" ? Dw(t, n, e) : n.kind === "chart" ? Tw(n, e) : n.kind === "proportions" ? _w(t, n, e) : null;
}
function ga(t) {
  if (!Number.isFinite(t)) return "p not computed";
  if (t >= 1e-3) return `p = ${t.toPrecision(2)}`;
  const [e, n] = t.toExponential(1).split("e");
  return `p = ${e} × 10^${Number(n)}`;
}
function va(t) {
  return t === "Imported" ? "tests read from a file" : t === "Wilcoxon rank-sum" ? "Wilcoxon rank-sum test" : t === "Wilcoxon signed-rank" ? "Wilcoxon signed-rank test" : "Kruskal–Wallis test";
}
function Xl(t) {
  const e = t.tests ?? [], n = t.comparisons ?? [];
  if (t.testDescription) {
    const i = [`${t.testDescription}.`], o = Xl({ tests: e, testAsked: !1 });
    return o && i.push(o), n.length ? i.push(`${Rw(n)}: ${n.map((s) => `${s.panel ? `${s.panel}, ` : ""}${s.groupA} against ${s.groupB}, ${ga(s.pAdjusted)}`).join("; ")}.`) : !o && t.testAsked && i.push("No pair could be tested: each group needs two or more values."), i.join(" ");
  }
  if (!e.length) return t.testAsked ? "No test was made: each group needs two or more values, and there must be two or more groups." : "";
  const r = [...new Set(e.map((i) => i.name))];
  return e.length === 1 ? `${va(e[0].name)}, ${ga(e[0].p)}.` : `${r.length === 1 ? `${va(r[0])} in each panel` : "Tests in each panel"}: ${e.map((i) => `${i.panel ? `${i.panel}, ` : ""}${r.length === 1 ? "" : `${va(i.name)}, `}${ga(i.p)}`).join("; ")}.`;
}
function Vl(t) {
  var n, r;
  const e = t.unit ?? "";
  return (n = t.groups) != null && n.length ? [...new Set(t.groups.map((i) => i.label))].map((i) => {
    const o = t.groups.filter((u) => u.label === i).map((u) => u.n), s = Math.min(...o), l = Math.max(...o), c = s === l ? ta(s) : `${ta(s)} to ${ta(l)}`;
    return `${i || "(none)"}, n = ${c} ${l === 1 ? Gh(e) : e}`.trim();
  }).join("; ") : (r = t.counts) != null && r.length ? t.counts.length === 1 ? `n = ${ta(t.counts[0])} ${t.counts[0] === 1 ? "event" : "events"}` : t.populations.map((a, i) => {
    const o = t.counts[i] ?? 0;
    return `${a}, n = ${ta(o)} ${o === 1 ? "event" : "events"}`;
  }).join("; ") : "";
}
const Ow = [
  { token: "{files}", label: "Files" },
  { token: "{sizes}", label: "n per group" },
  { token: "{unit}", label: "What n counts" },
  { token: "{channel}", label: "Channel" },
  { token: "{statistic}", label: "Statistic" },
  { token: "{test}", label: "Test" },
  { token: "{p}", label: "p" }
];
function $h(t) {
  const e = t.tests ?? [];
  return {
    files: t.files.length <= 3 ? t.files.join(", ") : `${t.files.length} files`,
    sizes: Vl(t),
    unit: t.unit ?? "",
    channel: t.channels.join(" vs "),
    statistic: t.value ?? t.statistic ?? "",
    test: [.../* @__PURE__ */ new Set([...e.map((n) => va(n.name)), ...(t.comparisons ?? []).map((n) => va(n.name))])].join(", "),
    p: [...e.map((n) => ga(n.p)), ...(t.comparisons ?? []).map((n) => `${n.groupA} against ${n.groupB}, adjusted ${ga(n.pAdjusted)}`)].join("; ")
  };
}
const Aw = /\{(files|sizes|unit|channel|statistic|test|p)\}/g;
function Qs(t) {
  return /\{(files|sizes|unit|channel|statistic|test|p)\}/.test(t);
}
function tl(t, e) {
  if (!e) return t;
  const n = $h(e);
  return t.replace(Aw, (r, a) => n[a] ?? "");
}
function Ld(t) {
  return t.length <= 3 ? { value: t.join(", ") } : { value: `${t.slice(0, 3).join(", ")} + ${t.length - 3} more`, full: t.join(", ") };
}
function Lw(t) {
  const e = [{ term: "Shows", value: t.shows }];
  t.panel && e.push({ term: "Panel", value: t.panel }), t.page && e.push({ term: "Page", value: t.page }), t.files.length && e.push({ term: t.files.length === 1 ? "File" : "Files", ...t.files.length > 1 ? { count: t.files.length } : {}, ...Ld(t.files) }), t.populations.length && e.push({ term: t.populations.length === 1 ? "Population" : "Populations", ...Ld(t.populations) }), t.channels.length && e.push({ term: t.channels.length === 1 ? "Channel" : "Channels", value: t.channels.join(", ") }), t.value && e.push({ term: "Value", value: t.value }), t.groupTitle && e.push({ term: "Grouped by", value: t.groupTitle });
  const n = Vl(t);
  n && e.push({ term: "n", value: n }), t.centre && e.push({ term: "Drawn", value: t.centre });
  const r = Xl(t);
  return r && e.push({ term: "Test", value: r }), e.push({ term: "Iteration", value: t.follows ? "Drawn for each unit of the sheet's iteration" : "Drawn once" }), e;
}
function zw(t, e, n) {
  const r = t.recipe;
  if (r.kind === "text" && r.readsFrom && Qs(r.text)) {
    const a = r.readsFrom, i = e.find((o) => o.templateId === a && o.offset.x === t.offset.x && o.offset.y === t.offset.y);
    return i ? { ...t, recipe: { ...r, text: tl(r.text, n(i)) } } : t;
  }
  return r.kind === "chart" && r.title && Qs(r.title) ? { ...t, recipe: { ...r, title: tl(r.title, n(t)) } } : t;
}
function Wh({ source: t }) {
  const { t: e } = Rt();
  return /* @__PURE__ */ g.jsx("dl", { className: "gl-layout-source-list", children: Lw(t).map((n) => /* @__PURE__ */ g.jsxs(B.Fragment, { children: [
    /* @__PURE__ */ g.jsx("dt", { children: n.count === void 0 ? e(n.term) : `${e(n.term)} (${n.count})` }),
    /* @__PURE__ */ g.jsx("dd", { title: n.full, children: n.value })
  ] }, n.term)) });
}
function Bw({ source: t }) {
  const { t: e } = Rt();
  if (!t) return null;
  const n = $h(t);
  return /* @__PURE__ */ g.jsxs("section", { className: "gl-layout-source", "aria-label": e("Data"), children: [
    /* @__PURE__ */ g.jsx("strong", { children: e("Data") }),
    /* @__PURE__ */ g.jsx(Wh, { source: t }),
    /* @__PURE__ */ g.jsxs("details", { className: "gl-layout-source-placeholders", children: [
      /* @__PURE__ */ g.jsx(xa, { children: e("Placeholders") }),
      /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: e("This block's title, and a text block that reads from it, may use these. {n} stays the page number of an iteration.") }),
      /* @__PURE__ */ g.jsx("dl", { className: "gl-layout-source-list", children: Ow.map(({ token: r, label: a }) => /* @__PURE__ */ g.jsxs(B.Fragment, { children: [
        /* @__PURE__ */ g.jsx("dt", { children: /* @__PURE__ */ g.jsx("code", { children: r }) }),
        /* @__PURE__ */ g.jsx("dd", { title: e(a), children: n[r.slice(1, -1)] || "–" })
      ] }, r)) })
    ] })
  ] });
}
const Fw = 500;
function Gw({
  container: t,
  describe: e
}) {
  const [n, r] = B.useState(null), a = B.useRef(e);
  if (a.current = e, B.useEffect(() => {
    if (!t) return;
    let s = 0, l = null, c = null;
    const u = () => {
      c && c.element.setAttribute("title", c.title), c = null;
    }, d = () => {
      window.clearTimeout(s), s = 0, u(), r(null);
    }, f = (m) => {
      var S, C;
      if (m.buttons) {
        l = null, d();
        return;
      }
      const v = ((C = (S = m.target) == null ? void 0 : S.closest) == null ? void 0 : C.call(S, ".gl-layout-item")) ?? null;
      if (v === l) return;
      l = v, d();
      const b = v == null ? void 0 : v.dataset.itemId;
      if (!v || !b) return;
      const w = { x: m.clientX, y: m.clientY };
      s = window.setTimeout(() => {
        s = 0;
        const k = a.current(b);
        if (!k) return;
        const M = v.getAttribute("title");
        M !== null && (c = { element: v, title: M }, v.removeAttribute("title")), r({ source: k, ...w });
      }, Fw);
    }, h = () => {
      l = null, d();
    };
    return t.addEventListener("mousemove", f), t.addEventListener("mouseleave", h), t.addEventListener("mousedown", h, !0), t.addEventListener("wheel", h, { passive: !0 }), () => {
      t.removeEventListener("mousemove", f), t.removeEventListener("mouseleave", h), t.removeEventListener("mousedown", h, !0), t.removeEventListener("wheel", h), window.clearTimeout(s), u();
    };
  }, [t]), !n || typeof document > "u") return null;
  const i = 360, o = Math.max(8, Math.min(n.x + 14, (window.innerWidth || i + 16) - i - 8));
  return Ov.createPortal(
    /* @__PURE__ */ g.jsx("div", { className: "gl-layout-source-tip", role: "tooltip", style: { left: o, top: n.y + 16, maxWidth: i }, children: /* @__PURE__ */ g.jsx(Wh, { source: n.source }) }),
    document.body
  );
}
function $w({ date: t, onRegenerate: e }) {
  const { t: n, language: r } = Rt();
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-legend-mark", children: [
    /* @__PURE__ */ g.jsx("span", { children: n("Legend written {date}", { date: t }) }),
    /* @__PURE__ */ g.jsx(
      "button",
      {
        type: "button",
        className: "gl-mini-btn",
        title: n("Write this legend again from the sheet as it is now"),
        onClick: () => {
          window.confirm(n("Replace this legend's text with a new one written from the sheet? Edits made to it are lost; Undo brings them back.")) && e();
        },
        children: n("Regenerate")
      }
    ),
    r !== "en" && /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: n("The legend is written in English, as journals take it.") })
  ] });
}
function Ww(t) {
  const e = [...t].sort((r, a) => r.y - a.y || r.x - a.x), n = [];
  for (const r of e) {
    const a = n[n.length - 1], i = a == null ? void 0 : a[0];
    i && r.y - i.y < Math.min(i.height, r.height) / 2 ? a.push(r) : n.push([r]);
  }
  return n.flatMap((r) => r.sort((a, i) => a.x - i.x));
}
function Yw(t) {
  return `Panel ${t + 1}.`;
}
function Hw(t, e) {
  return t.length - e.length || t.toUpperCase().localeCompare(e.toUpperCase());
}
function zd(t) {
  const e = Vl(t), n = t.groupTitle ? `, grouped by ${t.groupTitle}` : "", r = t.panel ? ` (panel ${t.panel})` : t.page ? ` (page ${t.page})` : "", a = [`${t.shows}${r}${n}${e ? ` (${e})` : ""}.`];
  t.follows && a.push("Drawn for each unit of the sheet's iteration; this page is shown."), t.centre && a.push(t.centre);
  const i = Xl(t);
  return i && a.push(i), a.join(" ");
}
function Xw(t, e, n) {
  const r = Ww(t).flatMap((o) => {
    const s = e(o);
    return s && s.kind !== "legend" ? [{ source: s, letter: n == null ? void 0 : n(o) }] : [];
  }), a = r.filter((o) => o.letter).sort((o, s) => Hw(o.letter, s.letter)), i = r.filter((o) => !o.letter);
  return [
    ...a.map(({ source: o, letter: s }) => `${s}. ${zd(o)}`),
    ...i.map(({ source: o }, s) => `${Yw(s)} ${zd(o)}`)
  ].join(`
`);
}
function Yh(t = /* @__PURE__ */ new Date()) {
  const e = (n) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${e(t.getMonth() + 1)}-${e(t.getDate())}`;
}
function Vw(t, e) {
  if (!t.length) return { x: e, y: e, width: 480 };
  const n = Math.min(...t.map((i) => i.x)), r = Math.max(...t.map((i) => i.x + i.width)), a = Math.max(...t.map((i) => i.y + i.height));
  return { x: n, y: a + 12, width: Math.max(320, r - n) };
}
const ki = 10;
function Bd(t, e, n, r = /* @__PURE__ */ new Date(), a) {
  const i = Xw(t, e, a);
  if (!i) return null;
  const { x: o, y: s, width: l } = Vw(t, n), c = Av(i, ki, l), u = i.split(`
`).reduce((f, h) => f + Math.max(1, Math.ceil(h.length * ki * 0.5 / l)), 0), d = Math.max(20, c ? c.height : Math.ceil(u * ki * 1.4) + 8);
  return {
    recipe: { kind: "text", text: i, fontSize: ki, legendGenerated: Yh(r) },
    frame: { x: o, y: s, width: l, height: d }
  };
}
const Kw = ["line", "arrow", "bracket", "rectangle", "ellipse"], St = (t) => String(Math.round(t * 1e3) / 1e3 || 0);
function qw(t, e) {
  return t === "dashed" ? `${St(4 * e)} ${St(3 * e)}` : t === "dotted" ? `${St(e)} ${St(1.5 * e)}` : null;
}
function Hh(t, e, n) {
  const r = t ?? "top-left", a = r.endsWith("left"), i = r.startsWith("top");
  return {
    start: { x: a ? 0 : e, y: i ? 0 : n },
    end: { x: a ? e : 0, y: i ? n : 0 }
  };
}
function Xh(t) {
  const e = 4 + 4 * t;
  return { length: e, halfWidth: e * 0.45 };
}
function Uw(t, e, n) {
  const r = t.x - e.x, a = t.y - e.y, i = Math.hypot(r, a);
  if (i < 1e-6) return null;
  const o = r / i, s = a / i, { length: l, halfWidth: c } = Xh(n), u = t.x - o * l, d = t.y - s * l;
  return `M${St(t.x)} ${St(t.y)} L${St(u - s * c)} ${St(d + o * c)} L${St(u + s * c)} ${St(d - o * c)} Z`;
}
function Vh(t, e, n, r) {
  const a = Math.max(0, e);
  switch (t ?? "down") {
    case "up":
      return `M0 ${St(r - a)} L0 ${St(r)} L${St(n)} ${St(r)} L${St(n)} ${St(r - a)}`;
    case "right":
      return `M${St(a)} 0 L0 0 L0 ${St(r)} L${St(a)} ${St(r)}`;
    case "left":
      return `M${St(n - a)} 0 L${St(n)} 0 L${St(n)} ${St(r)} L${St(n - a)} ${St(r)}`;
    default:
      return `M0 ${St(a)} L0 0 L${St(n)} 0 L${St(n)} ${St(a)}`;
  }
}
function Zw(t) {
  const e = qw(t.dash, t.strokeWidth);
  return {
    stroke: t.stroke,
    "stroke-width": St(t.strokeWidth),
    ...e ? { "stroke-dasharray": e } : {}
  };
}
function Jw(t, e, n) {
  const r = Math.max(0, e), a = Math.max(0, n), i = Zw(t);
  if (t.shape === "rectangle") {
    const S = Math.min(t.cornerRadius ?? 0, r / 2, a / 2);
    return [{
      tag: "rect",
      attrs: { x: "0", y: "0", width: St(r), height: St(a), ...S > 0 ? { rx: St(S), ry: St(S) } : {}, fill: t.fill ?? "none", ...i }
    }];
  }
  if (t.shape === "ellipse")
    return [{ tag: "ellipse", attrs: { cx: St(r / 2), cy: St(a / 2), rx: St(r / 2), ry: St(a / 2), fill: t.fill ?? "none", ...i } }];
  if (t.shape === "bracket")
    return [{ tag: "path", attrs: { d: Vh(t.side, t.ends ?? 0, r, a), fill: "none", "stroke-linejoin": "miter", ...i } }];
  const { start: o, end: s } = Hh(t.from, r, a), l = t.arrows ?? "none", c = l === "start" || l === "both", u = l === "end" || l === "both", d = Math.hypot(s.x - o.x, s.y - o.y), f = d > 0 ? (s.x - o.x) / d : 0, h = d > 0 ? (s.y - o.y) / d : 0, m = Xh(t.strokeWidth).length * 0.8, v = c ? Math.min(m, d / 2) : 0, b = u ? Math.min(m, d / 2) : 0, w = [{
    tag: "line",
    attrs: {
      x1: St(o.x + f * v),
      y1: St(o.y + h * v),
      x2: St(s.x - f * b),
      y2: St(s.y - h * b),
      fill: "none",
      ...i
    }
  }];
  for (const [S, C] of [...c ? [[o, s]] : [], ...u ? [[s, o]] : []]) {
    const k = Uw(S, C, t.strokeWidth);
    k && w.push({ tag: "path", attrs: { d: k, fill: t.stroke, stroke: "none" } });
  }
  return w;
}
function Qw(t, e, n) {
  const r = Math.max(0, e), a = Math.max(0, n);
  if (t.shape === "line") {
    const { start: i, end: o } = Hh(t.from, r, a);
    return { tag: "line", attrs: { x1: St(i.x), y1: St(i.y), x2: St(o.x), y2: St(o.y) } };
  }
  return t.shape === "bracket" ? { tag: "path", attrs: { d: Vh(t.side, t.ends ?? 0, r, a) } } : t.shape === "ellipse" ? { tag: "ellipse", attrs: { cx: St(r / 2), cy: St(a / 2), rx: St(r / 2), ry: St(a / 2) } } : { tag: "rect", attrs: { x: "0", y: "0", width: St(r), height: St(a) } };
}
const Fd = Math.tan(Math.PI / 8);
function Kh(t, e) {
  const n = Math.abs(t), r = Math.abs(e);
  if (r <= n * Fd) return { dx: t, dy: 0 };
  if (n <= r * Fd) return { dx: 0, dy: e };
  const a = Math.max(n, r);
  return { dx: Math.sign(t) * a, dy: Math.sign(e) * a };
}
function tS(t, e) {
  const n = Math.max(Math.abs(t), Math.abs(e));
  return { dx: (t < 0 ? -1 : 1) * n, dy: (e < 0 ? -1 : 1) * n };
}
function eS(t) {
  return t === "line" || t === "arrow" ? { width: 120, height: 0 } : t === "bracket" ? { width: 120, height: 12 } : { width: 120, height: 80 };
}
function nS(t, e, n, r) {
  let a = Math.round(n.x - e.x), i = Math.round(n.y - e.y);
  const o = t === "line" || t === "arrow";
  r && ({ dx: a, dy: i } = o ? Kh(a, i) : tS(a, i));
  const s = Math.round(Math.min(e.x, e.x + a)), l = Math.round(Math.min(e.y, e.y + i)), c = { x: s, y: l, width: Math.abs(a), height: Math.abs(i) }, u = Ef(t);
  if (o)
    u.from = `${i < 0 ? "bottom" : "top"}-${a < 0 ? "right" : "left"}`;
  else if (t === "bracket") {
    const d = c.height > c.width, f = d ? c.width : c.height;
    return { recipe: kf({ ...u, side: d ? "right" : "down", ends: f >= 2 ? f : u.ends }), frame: c };
  }
  return { recipe: u, frame: c };
}
function rS(t, e) {
  return { recipe: Ef(t), frame: { x: Math.round(e.x), y: Math.round(e.y), ...eS(t) } };
}
function aS(t, e, n) {
  if (!n || !t || t.kind !== "shape" || t.shape !== "line") return null;
  const { dx: r, dy: a } = Kh(e.width, e.height), i = Math.abs(r), o = Math.abs(a), [s, l] = e.direction ?? [1, 1];
  return {
    width: i,
    height: o,
    // A handle on the left or the top moves that edge: the right or bottom edge stays put.
    left: s < 0 ? e.drag.left + e.width - i : e.drag.left,
    top: l < 0 ? e.drag.top + e.height - o : e.drag.top
  };
}
const iS = {
  line: ["arrows", "from"],
  bracket: ["side", "ends"],
  rectangle: ["fill", "cornerRadius"],
  ellipse: ["fill"]
}, oS = ["stroke", "strokeWidth", "dash"];
function qh(t, e) {
  return oS.includes(e) || iS[t].includes(e);
}
function sS(t, e) {
  const n = { ...t };
  for (const [r, a] of Object.entries(e))
    r === "kind" || r === "shape" || !qh(t.shape, r) || (a === null ? delete n[r] : n[r] = a);
  return kf(n) ?? t;
}
const lS = (t) => Object.fromEntries(Object.entries(t).map(([e, n]) => [e.replace(/-([a-z])/g, (r, a) => a.toUpperCase()), n])), Gd = (t, e, n = {}) => B.createElement(t.tag, { key: e, ...lS(t.attrs), ...n });
function Uh({ recipe: t, width: e, height: n, hit: r = !0 }) {
  const a = (t.shape === "rectangle" || t.shape === "ellipse") && !!t.fill;
  return /* @__PURE__ */ g.jsxs(
    "svg",
    {
      className: "gl-layout-shape",
      "data-shape": t.shape,
      width: Math.max(1, e),
      height: Math.max(1, n),
      overflow: "visible",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ g.jsx("g", { className: "gl-layout-shape-art", children: Jw(t, e, n).map((i, o) => Gd(i, o)) }),
        r && Gd(Qw(t, e, n), "hit", {
          className: "gl-layout-shape-hit",
          fill: a ? "transparent" : "none",
          stroke: "transparent",
          pointerEvents: a ? "all" : "stroke",
          // Ten screen pixels at any zoom (--gl-hair is one screen pixel in page px), or the stroke and a margin when that is wider.
          style: { strokeWidth: `max(calc(10 * var(--gl-hair, 1px)), ${t.strokeWidth + 4}px)` }
        })
      ]
    }
  );
}
function cS(t, e, n) {
  return {
    grid: t,
    vertical: [...e.vertical, ...n.flatMap((r) => [r.x, r.x + r.width / 2, r.x + r.width])],
    horizontal: [...e.horizontal, ...n.flatMap((r) => [r.y, r.y + r.height / 2, r.y + r.height])]
  };
}
function $d(t, e, n, r) {
  let a = t, i = n;
  for (const o of e) {
    const s = Math.abs(o - t);
    s <= i && (a = o, i = s);
  }
  return a !== t || i < n ? a : r > 0 ? Math.round(t / r) * r : t;
}
function uS({
  tool: t,
  zoom: e,
  snap: n,
  onDraw: r,
  onCancel: a
}) {
  const { t: i } = Rt(), o = B.useRef(null), [s, l] = B.useState(null), c = B.useRef({ tool: t, zoom: e, snap: n, onDraw: r, onCancel: a });
  return c.current = { tool: t, zoom: e, snap: n, onDraw: r, onCancel: a }, B.useEffect(() => {
    const u = (d) => {
      d.key === "Escape" && c.current.onCancel();
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, []), B.useEffect(() => {
    const u = o.current;
    if (!u) return;
    const d = (m, v) => {
      const b = u.getBoundingClientRect(), { zoom: w, snap: S } = c.current, C = { x: (m.clientX - b.left) / w, y: (m.clientY - b.top) / w };
      if (m.metaKey || m.ctrlKey) return C;
      const k = 6 / w;
      return { x: $d(C.x, S.vertical, k, S.grid), y: $d(C.y, S.horizontal, k, S.grid) };
    }, f = (m) => {
      if (m.button !== 0) return;
      m.stopPropagation(), m.preventDefault();
      const v = d(m), b = { x: m.clientX, y: m.clientY }, w = (k) => nS(c.current.tool, v, d(k), k.shiftKey), S = (k) => l(w(k)), C = (k) => {
        window.removeEventListener("mousemove", S, !0), window.removeEventListener("mouseup", C, !0), l(null);
        const M = Math.hypot(k.clientX - b.x, k.clientY - b.y) >= 3;
        c.current.onDraw(M ? w(k) : rS(c.current.tool, v));
      };
      window.addEventListener("mousemove", S, !0), window.addEventListener("mouseup", C, !0);
    }, h = (m) => m.stopPropagation();
    return u.addEventListener("mousedown", f), u.addEventListener("pointerdown", h), u.addEventListener("touchstart", h), () => {
      u.removeEventListener("mousedown", f), u.removeEventListener("pointerdown", h), u.removeEventListener("touchstart", h);
    };
  }, []), /* @__PURE__ */ g.jsx(
    "div",
    {
      ref: o,
      className: "gl-layout-shape-draw",
      "data-tool": t,
      title: i("Drag on the page to draw; click to place one; Shift holds a line to 45° steps; Escape cancels"),
      onContextMenu: (u) => {
        u.preventDefault(), u.stopPropagation(), a();
      },
      children: s && /* @__PURE__ */ g.jsx("div", { className: "gl-layout-shape-preview", style: { left: s.frame.x, top: s.frame.y, width: s.frame.width, height: s.frame.height }, children: /* @__PURE__ */ g.jsx(Uh, { recipe: s.recipe, width: s.frame.width, height: s.frame.height, hit: !1 }) })
    }
  );
}
const pe = 18, ts = [1, 5, 10, 50, 100, 500], dS = 6, fS = 34;
function pS(t) {
  const e = lr * Math.max(t, 1e-6), n = (i) => ts.find((o) => o * e >= i) ?? ts[ts.length - 1], r = n(dS), a = Math.max(r, n(fS));
  return { tickMm: r, labelMm: a };
}
function hS(t, e, n) {
  const { tickMm: r, labelMm: a } = pS(n), i = lr * n, o = Math.ceil(-t / i / r) * r, s = (e - t) / i, l = [];
  for (let c = o; c <= s && l.length < 2e3; c += r) {
    const u = Math.round(c) || 0;
    l.push({ at: t + u * i, mm: u, major: u % a === 0 });
  }
  return l;
}
const gS = 6;
function Wd(t, e, n, r, a) {
  const i = r * n, o = [];
  for (let s = 0; s < a; s++) {
    const l = t + s * i, c = s === a - 1, u = c ? 1 / 0 : l + i;
    if (!(u < 0 || s > 0 && l > e))
      for (const d of hS(l, e, n)) {
        if (s > 0 && d.at < l || d.at >= u) continue;
        const f = !c && d.major && u - d.at < 4 + String(d.mm).length * gS;
        o.push(f ? { ...d, major: !1 } : d);
      }
  }
  return o;
}
function Zh(t) {
  return Math.round(t * 100) / 100;
}
function vS(t) {
  const e = [], n = [];
  for (const r of (t == null ? void 0 : t.guides) ?? []) (r.axis === "x" ? e : n).push(r.at);
  return { vertical: e, horizontal: n };
}
function mS(t) {
  var e;
  return (e = t.guides) != null && e.length ? { guides: t.guides.map((n) => ({ ...n })) } : {};
}
function xS(t, e) {
  t.guides = [...t.guides ?? [], { axis: e.axis, at: Zh(e.at) }];
}
function bS(t, e, n) {
  var r;
  (r = t.guides) != null && r[e] && (t.guides = t.guides.map((a, i) => i === e ? { ...a, at: Zh(n) } : a));
}
function yS(t, e) {
  var r;
  if (!((r = t.guides) != null && r[e])) return;
  const n = t.guides.filter((a, i) => i !== e);
  n.length ? t.guides = n : delete t.guides;
}
function wS(t) {
  delete t.guides;
}
function SS(t, e, n, r) {
  return t === "y" ? r < e.top + pe : n < e.left + pe;
}
const CS = (t, e) => t.width === e.width && t.height === e.height && t.originX === e.originX && t.originY === e.originY;
function kS({
  scroller: t,
  page: e,
  zoom: n,
  pages: r,
  selected: a,
  onAddGuide: i
}) {
  const { t: o } = Rt(), s = ba(a), [l, c] = B.useState({ width: 0, height: 0, originX: 0, originY: 0 }), [u, d] = B.useState(null), [f, h] = B.useState(null), m = B.useRef({ scroller: t, page: e, zoom: n, onAddGuide: i });
  m.current = { scroller: t, page: e, zoom: n, onAddGuide: i };
  const v = () => {
    const { scroller: C, page: k } = m.current;
    if (!C || !k) return;
    const M = C.getBoundingClientRect(), E = k.getBoundingClientRect(), T = {
      width: C.clientWidth || M.width,
      height: C.clientHeight || M.height,
      originX: E.left - M.left,
      originY: E.top - M.top
    };
    c((_) => CS(_, T) ? _ : T);
  };
  B.useLayoutEffect(v), B.useEffect(() => {
    if (!t) return;
    const C = () => v(), k = (T) => {
      const _ = t.getBoundingClientRect();
      d({ x: T.clientX - _.left, y: T.clientY - _.top });
    }, M = () => d(null);
    t.addEventListener("scroll", C, { passive: !0 }), t.addEventListener("mousemove", k), t.addEventListener("mouseleave", M), window.addEventListener("resize", C);
    const E = typeof ResizeObserver > "u" ? null : new ResizeObserver(C);
    return E == null || E.observe(t), () => {
      t.removeEventListener("scroll", C), t.removeEventListener("mousemove", k), t.removeEventListener("mouseleave", M), window.removeEventListener("resize", C), E == null || E.disconnect();
    };
  }, [t]);
  const b = (C) => (k) => {
    if (k.button !== 0 || !t) return;
    k.preventDefault();
    const M = (_) => {
      const R = t.getBoundingClientRect();
      return { x: _.clientX - R.left, y: _.clientY - R.top };
    }, E = (_) => h({ axis: C, ...M(_) }), T = (_) => {
      window.removeEventListener("mousemove", E, !0), window.removeEventListener("mouseup", T, !0), h(null);
      const { scroller: R, page: j, zoom: y, onAddGuide: I } = m.current;
      if (!R || !j) return;
      const P = R.getBoundingClientRect(), L = R.clientWidth || P.width, G = R.clientHeight || P.height, q = _.clientX - P.left, z = _.clientY - P.top;
      if (!(q >= 0 && z >= 0 && q <= L && z <= G && (C === "y" ? z >= pe : q >= pe))) return;
      const Y = j.getBoundingClientRect();
      I({ axis: C, at: C === "y" ? (_.clientY - Y.top) / y : (_.clientX - Y.left) / y });
    };
    window.addEventListener("mousemove", E, !0), window.addEventListener("mouseup", T, !0), h({ axis: C, ...M(k.nativeEvent) });
  }, w = (C) => C * n, S = (C) => {
    const k = C === "top", M = k ? l.width : l.height, E = k ? l.originX : l.originY, T = ir(r), _ = k ? Wd(E, M, n, T.width, r.columns) : Wd(E, M, n, T.height, r.rows), R = s ? { from: E + w(k ? s.x : s.y), size: w(k ? s.width : s.height) } : null, j = u ? k ? u.x : u.y : null;
    return /* @__PURE__ */ g.jsx(
      "div",
      {
        className: `gl-layout-ruler is-${C}`,
        style: k ? { width: l.width, height: pe } : { width: pe, height: l.height },
        title: o(k ? "Drag onto the page to place a horizontal guide" : "Drag onto the page to place a vertical guide"),
        onMouseDown: b(k ? "y" : "x"),
        children: /* @__PURE__ */ g.jsxs("svg", { width: k ? l.width : pe, height: k ? pe : l.height, "aria-hidden": "true", children: [
          R && (k ? /* @__PURE__ */ g.jsx("rect", { className: "gl-layout-ruler-selection", x: R.from, y: 0, width: R.size, height: pe }) : /* @__PURE__ */ g.jsx("rect", { className: "gl-layout-ruler-selection", x: 0, y: R.from, width: pe, height: R.size })),
          _.map((y) => {
            const I = y.major ? pe : y.mm % 5 === 0 ? pe * 0.45 : pe * 0.3;
            return k ? /* @__PURE__ */ g.jsx("line", { x1: y.at, x2: y.at, y1: pe - I, y2: pe }, y.at) : /* @__PURE__ */ g.jsx("line", { y1: y.at, y2: y.at, x1: pe - I, x2: pe }, y.at);
          }),
          _.filter((y) => y.major).map((y) => k ? /* @__PURE__ */ g.jsx("text", { x: y.at + 2, y: 9, children: y.mm }, `l${y.at}`) : /* @__PURE__ */ g.jsx("text", { x: 9, y: y.at + 2, transform: `rotate(-90 9 ${y.at + 2})`, textAnchor: "end", children: y.mm }, `l${y.at}`)),
          j !== null && (k ? /* @__PURE__ */ g.jsx("line", { className: "gl-layout-ruler-pointer", x1: j, x2: j, y1: 0, y2: pe }) : /* @__PURE__ */ g.jsx("line", { className: "gl-layout-ruler-pointer", y1: j, y2: j, x1: 0, x2: pe }))
        ] })
      }
    );
  };
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-rulers", "data-testid": "layout-rulers", children: [
    S("top"),
    S("left"),
    /* @__PURE__ */ g.jsx("div", { className: "gl-layout-ruler-corner", title: o("Rulers in mm from each page's top-left corner"), children: "mm" }),
    f && (f.axis === "y" ? /* @__PURE__ */ g.jsx("div", { className: "gl-layout-guide-draft is-y", style: { top: f.y, width: l.width } }) : /* @__PURE__ */ g.jsx("div", { className: "gl-layout-guide-draft is-x", style: { left: f.x, height: l.height } }))
  ] });
}
function ES({ on: t, onToggle: e }) {
  const { t: n } = Rt();
  return /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", "aria-pressed": t, onClick: e, title: n("Show rulers in mm along the top and left of the page; drag from a ruler to place a guide"), children: n("Rulers") });
}
const MS = 4, Yd = (t, e, n) => e === "x" ? fs(t, n, 0).x : fs(t, 0, n).y;
function DS({
  guides: t,
  width: e,
  height: n,
  pages: r,
  zoom: a,
  scroller: i,
  onMove: o,
  onRemove: s
}) {
  const { t: l } = Rt(), c = B.useRef(null), [u, d] = B.useState(null), [f, h] = B.useState(null), m = B.useRef({ guides: t, zoom: a, scroller: i, onMove: o, onRemove: s });
  m.current = { guides: t, zoom: a, scroller: i, onMove: o, onRemove: s }, B.useEffect(() => {
    const b = c.current;
    if (!b) return;
    const w = (C) => {
      const k = C.target.closest(".gl-layout-guide");
      if (!k || C.button !== 0) return;
      C.stopPropagation(), C.preventDefault(), k.focus({ preventScroll: !0 });
      const M = Number(k.dataset.guideIndex), E = m.current.guides[M];
      if (!E) return;
      const T = { x: C.clientX, y: C.clientY }, _ = (I) => {
        const P = b.getBoundingClientRect(), L = m.current.zoom;
        return E.axis === "x" ? (I.clientX - P.left) / L : (I.clientY - P.top) / L;
      }, R = (I) => Math.hypot(I.clientX - T.x, I.clientY - T.y) >= 3, j = (I) => {
        R(I) && d({ index: M, at: _(I) });
      }, y = (I) => {
        var L;
        if (window.removeEventListener("mousemove", j, !0), window.removeEventListener("mouseup", y, !0), d(null), !R(I)) return;
        const P = (L = m.current.scroller) == null ? void 0 : L.getBoundingClientRect();
        P && SS(E.axis, P, I.clientX, I.clientY) ? m.current.onRemove(M) : m.current.onMove(M, _(I));
      };
      window.addEventListener("mousemove", j, !0), window.addEventListener("mouseup", y, !0);
    }, S = (C) => {
      C.target.closest(".gl-layout-guide, .gl-layout-guide-field") && C.stopPropagation();
    };
    return b.addEventListener("mousedown", w), b.addEventListener("pointerdown", S), b.addEventListener("touchstart", S), () => {
      b.removeEventListener("mousedown", w), b.removeEventListener("pointerdown", S), b.removeEventListener("touchstart", S);
    };
  }, []);
  const v = (MS * 2 + 1) / a;
  return /* @__PURE__ */ g.jsxs("div", { ref: c, className: "gl-layout-guides", "aria-label": l("Guides"), children: [
    t.map((b, w) => {
      const S = (u == null ? void 0 : u.index) === w ? u.at : b.at, C = ha(S - Yd(r, b.axis, S), "mm");
      return /* @__PURE__ */ g.jsx(
        "div",
        {
          className: `gl-layout-guide is-${b.axis}`,
          "data-guide-index": w,
          role: "separator",
          "aria-orientation": b.axis === "x" ? "vertical" : "horizontal",
          "aria-label": b.axis === "x" ? l("Vertical guide at {mm} mm", { mm: C }) : l("Horizontal guide at {mm} mm", { mm: C }),
          title: l("Drag to move; drag onto its ruler or press Delete to remove; double-click to type its position"),
          tabIndex: 0,
          style: b.axis === "x" ? { left: S - v / 2, top: 0, width: v, height: n } : { top: S - v / 2, left: 0, height: v, width: e },
          onDoubleClick: (k) => {
            k.stopPropagation(), h(w);
          },
          onKeyDown: (k) => {
            k.key === "Delete" || k.key === "Backspace" ? (k.preventDefault(), k.stopPropagation(), s(w)) : k.key === "Enter" && (k.preventDefault(), k.stopPropagation(), h(w));
          }
        },
        w
      );
    }),
    f !== null && t[f] && /* @__PURE__ */ g.jsx(
      TS,
      {
        guide: t[f],
        edge: Yd(r, t[f].axis, t[f].at),
        zoom: a,
        onCommit: (b) => {
          h(null), b !== t[f].at && o(f, b);
        },
        onCancel: () => h(null)
      }
    )
  ] });
}
function TS({ guide: t, edge: e, zoom: n, onCommit: r, onCancel: a }) {
  const { t: i } = Rt(), o = B.useRef(!1), s = (c) => {
    if (o.current) return;
    o.current = !0;
    const u = Number(c);
    c.trim() === "" || !Number.isFinite(u) ? a() : r(e + Zi(u, "mm"));
  }, l = t.axis === "x" ? { left: t.at + 4 / n, top: 4 / n } : { top: t.at + 4 / n, left: 4 / n };
  return /* @__PURE__ */ g.jsxs("label", { className: "gl-layout-guide-field", style: { ...l, transform: `scale(${1 / n})` }, children: [
    t.axis === "x" ? i("X (mm)") : i("Y (mm)"),
    /* @__PURE__ */ g.jsx(
      "input",
      {
        type: "number",
        step: 0.1,
        autoFocus: !0,
        "aria-label": i("Guide position (mm)"),
        defaultValue: ha(t.at - e, "mm"),
        onKeyDown: (c) => {
          c.stopPropagation(), c.key === "Enter" ? s(c.currentTarget.value) : c.key === "Escape" && (o.current = !0, a());
        },
        onBlur: (c) => s(c.currentTarget.value)
      }
    )
  ] });
}
function _S({ count: t, onClear: e }) {
  const { t: n } = Rt();
  return /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: e, disabled: !t, title: n("Remove every guide on this sheet"), children: n("Clear guides") });
}
const Jh = {
  line: "Line",
  arrow: "Arrow",
  bracket: "Bracket",
  rectangle: "Rectangle",
  ellipse: "Ellipse"
};
function Qh(t) {
  return t.shape === "line" ? t.arrows && t.arrows !== "none" ? "Arrow" : "Line" : Jh[t.shape];
}
function Hd(t) {
  return t.filter((e) => e.recipe.kind === "shape");
}
function tg(t, e, n) {
  return Kw.map((r) => ({
    label: t(Jh[r]),
    className: `gl-layout-shape-tool-${r}`,
    checked: e === r,
    onClick: () => n(r)
  }));
}
function jS(t, e, n) {
  return ["separator", { section: t("+ Shape") }, ...tg(t, e, n)];
}
function RS({ armed: t, onArm: e }) {
  const { t: n } = Rt();
  return /* @__PURE__ */ g.jsx(
    os,
    {
      label: n("+ Shape"),
      className: "gl-layout-shape-menu",
      title: n("Draw a line, arrow, bracket, rectangle or ellipse: choose one, then drag on the page"),
      items: tg(n, t, e)
    }
  );
}
const PS = { solid: "Solid", dashed: "Dashed", dotted: "Dotted" }, IS = { none: "None", end: "At the end", start: "At the start", both: "At both ends" }, NS = {
  "top-left": "Top left to bottom right",
  "bottom-right": "Bottom right to top left",
  "bottom-left": "Bottom left to top right",
  "top-right": "Top right to bottom left"
}, OS = { down: "Down", up: "Up", left: "Left", right: "Right" };
function Xd({ shapes: t, onChange: e }) {
  const { t: n } = Rt();
  if (!t.length) return null;
  const r = (l) => t.find((c) => qh(c.shape, l)), a = (l) => !!r(l), i = t[0], o = r("fill"), s = (l, c, u, d, f) => /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
    n(l),
    /* @__PURE__ */ g.jsx("select", { "aria-label": n(l), value: c, onChange: (h) => f(h.target.value), children: u.map((h) => /* @__PURE__ */ g.jsx("option", { value: h, children: n(d[h]) }, h)) })
  ] });
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-shape-fields", "aria-label": n("Shape"), children: [
    /* @__PURE__ */ g.jsx("strong", { children: t.length === 1 ? n(Qh(i)) : n("{n} shapes", { n: t.length }) }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-layout-shape-colour", children: [
      /* @__PURE__ */ g.jsx("input", { type: "color", "aria-label": n("Line colour"), value: i.stroke, onChange: (l) => e({ stroke: l.target.value }) }),
      n("Line colour")
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("Line width (px)"),
      /* @__PURE__ */ g.jsx(
        ce,
        {
          "aria-label": n("Line width (px)"),
          min: Jc[0],
          max: Jc[1],
          step: 0.25,
          value: i.strokeWidth,
          onCommit: (l) => e({ strokeWidth: l })
        }
      )
    ] }),
    s("Dash", i.dash, Lv, PS, (l) => e({ dash: l })),
    a("arrows") && s("Arrowheads", r("arrows").arrows ?? "none", zv, IS, (l) => e({ arrows: l })),
    a("from") && s("Direction", r("from").from ?? "top-left", Bv, NS, (l) => e({ from: l })),
    a("side") && s("Ends point", r("side").side ?? "down", Fv, OS, (l) => e({ side: l })),
    a("ends") && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("End length (px)"),
      /* @__PURE__ */ g.jsx(
        ce,
        {
          "aria-label": n("End length (px)"),
          min: Qc[0],
          max: Qc[1],
          step: 1,
          value: r("ends").ends ?? 0,
          onCommit: (l) => e({ ends: l })
        }
      )
    ] }),
    o && /* @__PURE__ */ g.jsxs("label", { className: "gl-layout-shape-colour", children: [
      /* @__PURE__ */ g.jsx("input", { type: "checkbox", "aria-label": n("Fill"), checked: !!o.fill, onChange: (l) => e({ fill: l.target.checked ? o.fill ?? "#d9d9d9" : null }) }),
      n("Fill"),
      /* @__PURE__ */ g.jsx("input", { type: "color", "aria-label": n("Fill colour"), value: o.fill ?? "#d9d9d9", onChange: (l) => e({ fill: l.target.value }) })
    ] }),
    a("cornerRadius") && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("Corner radius (px)"),
      /* @__PURE__ */ g.jsx(
        ce,
        {
          "aria-label": n("Corner radius (px)"),
          min: tu[0],
          max: tu[1],
          step: 1,
          value: r("cornerRadius").cornerRadius ?? 0,
          onCommit: (l) => e({ cornerRadius: l })
        }
      )
    ] })
  ] });
}
function AS({ recipe: t }) {
  const e = B.useMemo(() => O1(t), [t]);
  return /* @__PURE__ */ g.jsx("img", { className: "gl-layout-placed-image", src: e, alt: t.fileName, draggable: !1, "data-media-type": t.mediaType });
}
function Vd(t) {
  const { t: e } = Rt(), n = B.useRef(t);
  n.current = t;
  const r = B.useRef(e);
  return r.current = e, B.useRef((a, i) => {
    j1(a, r.current).then((o) => n.current(o, i));
  }).current;
}
function LS({ onFile: t }) {
  const { t: e } = Rt();
  return /* @__PURE__ */ g.jsx(
    "button",
    {
      className: "gl-mini-btn",
      type: "button",
      title: e("Place an SVG, PNG or JPEG file on the page, kept in the workspace; or drop the file on the page"),
      onClick: () => void Hl().then((n) => n && t(n)),
      children: e("+ Image…")
    }
  );
}
function zS(t, e) {
  return { label: t("+ Image…"), onClick: () => void Hl().then((n) => n && e(n)) };
}
function BS(t, e) {
  const n = (r) => {
    var a;
    return [...((a = r.dataTransfer) == null ? void 0 : a.types) ?? []].includes("Files");
  };
  return {
    onDragOver: (r) => {
      n(r) && (r.preventDefault(), r.dataTransfer.dropEffect = "copy");
    },
    onDrop: (r) => {
      var o, s;
      const a = (s = (o = r.dataTransfer) == null ? void 0 : o.files) == null ? void 0 : s[0];
      if (!a) return;
      r.preventDefault();
      const i = r.currentTarget.getBoundingClientRect();
      e(a, { x: (r.clientX - i.left) / t, y: (r.clientY - i.top) / t });
    }
  };
}
const FS = { "image/svg+xml": "SVG", "image/png": "PNG", "image/jpeg": "JPEG" };
function GS({ recipe: t, onReplace: e }) {
  const { t: n } = Rt();
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-image-fields", "aria-label": n("Image"), children: [
    /* @__PURE__ */ g.jsxs("dl", { children: [
      /* @__PURE__ */ g.jsx("dt", { children: n("File") }),
      /* @__PURE__ */ g.jsxs("dd", { className: "gl-layout-image-file", children: [
        t.fileName,
        " (",
        FS[t.mediaType],
        ")"
      ] }),
      /* @__PURE__ */ g.jsx("dt", { children: n("Natural size") }),
      /* @__PURE__ */ g.jsx("dd", { className: "gl-layout-image-natural", children: n("{width} × {height} px", { width: t.naturalWidth, height: t.naturalHeight }) }),
      /* @__PURE__ */ g.jsx("dt", { children: n("Stored size") }),
      /* @__PURE__ */ g.jsx("dd", { className: "gl-layout-image-stored", children: Xs(E1(t)) })
    ] }),
    /* @__PURE__ */ g.jsx(
      "button",
      {
        type: "button",
        className: "gl-mini-btn",
        title: n("Take another SVG, PNG or JPEG file in place of this one, in the same frame"),
        onClick: () => void Hl().then((r) => r && e(r)),
        children: n("Replace…")
      }
    )
  ] });
}
function Kl(t) {
  return t.rotation ?? 0;
}
function ql(t) {
  return t.recipe.kind === "text" && !_n(t) || t.recipe.kind === "image";
}
function eg(t) {
  return t.length > 0 && t.every(ql);
}
const Kd = (t, e) => Number.isInteger(t) ? t + Math.trunc(e) : Math.round(t + e);
function $S(t, e) {
  const n = (Kl(t) + (e === "right" ? 90 : 270)) % 360, { width: r, height: a } = t;
  t.width = a, t.height = r, t.x = Kd(t.x, (r - a) / 2), t.y = Kd(t.y, (a - r) / 2), n ? t.rotation = n : delete t.rotation;
}
function es(t, e, n) {
  let r = !1;
  for (const a of t.items)
    !e.includes(a.id) || a.locked || !ql(a) || ($S(a, n), r = !0);
  return r;
}
function WS(t, e) {
  if (!(e > 0)) return;
  const n = Kl(t);
  if (n === 90 || n === 270) {
    n === 90 && (t.x -= e), t.width += e;
    return;
  }
  n === 180 && (t.y -= e), t.height += e;
}
function YS(t, e, n) {
  if (!t) return;
  const r = t !== 180, a = r ? n : e, i = r ? e : n;
  return {
    width: a,
    height: i,
    marginLeft: (e - a) / 2,
    marginTop: (n - i) / 2,
    transform: `rotate(${t}deg)`
  };
}
const HS = "Turn the text or image 90° anticlockwise; its frame turns about its centre", XS = "Turn the text or image 90° clockwise; its frame turns about its centre", ng = (t) => t.some((e) => !e.locked && ql(e));
function qd({ items: t, onTurn: e }) {
  const { t: n } = Rt();
  if (!eg(t)) return null;
  const r = !ng(t), a = t.length === 1 ? Kl(t[0]) : 0;
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-item-actions gl-layout-rotation", children: [
    /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", disabled: r, onClick: () => e("left"), title: n(HS), children: n("Rotate left") }),
    /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", disabled: r, onClick: () => e("right"), title: n(XS), children: n("Rotate right") }),
    a !== 0 && /* @__PURE__ */ g.jsx("span", { className: "gl-hint gl-layout-rotation-state", children: n("Turned {degrees}°", { degrees: a }) })
  ] });
}
function VS(t, e, n) {
  if (!eg(e)) return [];
  const r = !ng(e);
  return [
    { label: t("Rotate left"), disabled: r, onClick: () => n("left") },
    { label: t("Rotate right"), disabled: r, onClick: () => n("right") }
  ];
}
function Ud({ turn: t, width: e, height: n, children: r }) {
  const a = YS(t ?? 0, e, n);
  return a ? /* @__PURE__ */ g.jsx("div", { className: "gl-layout-turned", "data-turn": t, style: a, children: r }) : /* @__PURE__ */ g.jsx(g.Fragment, { children: r });
}
function KS(t, e) {
  return t > 0 ? Math.ceil(t * e) : 0;
}
function qS(t) {
  return {
    ...t != null && t.italic ? { fontStyle: "italic" } : {},
    ...t != null && t.color ? { color: t.color } : {},
    ...t != null && t.align ? { textAlign: t.align } : {}
  };
}
function US(t, e) {
  let n = t.text;
  return t.sub && (n = /* @__PURE__ */ g.jsx("sub", { children: n })), t.sup && (n = /* @__PURE__ */ g.jsx("sup", { children: n })), t.italic && (n = /* @__PURE__ */ g.jsx("i", { children: n })), t.bold && (n = /* @__PURE__ */ g.jsx("b", { children: n })), /* @__PURE__ */ g.jsx(B.Fragment, { children: n }, e);
}
function ZS({ text: t, rich: e }) {
  var r;
  if (!e) return /* @__PURE__ */ g.jsx(g.Fragment, { children: t });
  const n = Ai(t, !0);
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    n.map(US),
    (r = n.at(-1)) != null && r.text.endsWith(`
`) ? /* @__PURE__ */ g.jsx("br", {}) : null
  ] });
}
const ns = {
  bold: { label: "Bold", title: "Bold (Cmd-B)", glyph: /* @__PURE__ */ g.jsx("b", { children: "B" }) },
  italic: { label: "Italic", title: "Italic (Cmd-I)", glyph: /* @__PURE__ */ g.jsx("i", { children: "I" }) },
  sup: { label: "Superscript", title: "Superscript", glyph: /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    "x",
    /* @__PURE__ */ g.jsx("sup", { children: "2" })
  ] }) },
  sub: { label: "Subscript", title: "Subscript", glyph: /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    "x",
    /* @__PURE__ */ g.jsx("sub", { children: "2" })
  ] }) }
}, rg = { bold: !1, italic: !1, sup: !1, sub: !1 };
function ag({ state: t, onToggle: e }) {
  const { t: n } = Rt();
  return /* @__PURE__ */ g.jsx("div", { className: "gl-layout-text-bar", role: "toolbar", "aria-label": n("Text formatting"), children: Kn.map((r) => /* @__PURE__ */ g.jsx(
    "button",
    {
      type: "button",
      className: "gl-mini-btn" + (t[r] ? " is-active" : ""),
      "aria-label": n(ns[r].label),
      "aria-pressed": t[r],
      title: n(ns[r].title),
      onMouseDown: (a) => a.preventDefault(),
      onClick: () => e(r),
      children: ns[r].glyph
    },
    r
  )) });
}
function ig(t) {
  if (!(t.metaKey || t.ctrlKey) || t.altKey || t.shiftKey) return null;
  const e = t.key.toLowerCase();
  return e === "b" ? "bold" : e === "i" ? "italic" : null;
}
function og(t, e, n, r, a) {
  return e !== n ? { runs: t0(t, e, n, a), start: e, end: n, pending: r } : { runs: t, start: e, end: n, pending: r.includes(a) ? r.filter((i) => i !== a) : [...r, a] };
}
function JS({
  areaRef: t,
  draft: e,
  setDraft: n,
  templateText: r,
  rich: a,
  style: i,
  onCommit: o,
  onEditEnd: s,
  onFocus: l
}) {
  const [c, u] = B.useState(
    () => a ? { runs: Ai(r, !0), start: -1, end: -1, pending: [] } : null
  ), d = B.useRef(!1);
  if (c)
    return /* @__PURE__ */ g.jsx(
      QS,
      {
        start: c,
        templateText: r,
        wasRich: a === !0,
        style: i,
        onCommit: o,
        onEditEnd: s,
        onFocus: l
      }
    );
  const f = (h) => {
    const m = t.current, v = (m == null ? void 0 : m.selectionStart) ?? e.length, b = (m == null ? void 0 : m.selectionEnd) ?? e.length;
    d.current = !0, u(og(Ai(e, !1), v, b, [], h));
  };
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(ag, { state: rg, onToggle: f }),
    /* @__PURE__ */ g.jsx(
      "textarea",
      {
        ref: t,
        className: "gl-layout-text-surface",
        "aria-label": "Layout text",
        value: e,
        style: i,
        onChange: (h) => n(h.target.value),
        onFocus: l,
        onBlur: (h) => {
          d.current || (e !== r && o(e, h.currentTarget.scrollHeight - h.currentTarget.clientHeight), s());
        },
        onKeyDown: (h) => {
          h.stopPropagation();
          const m = ig(h);
          if (m) {
            h.preventDefault(), f(m);
            return;
          }
          h.key === "Escape" && h.currentTarget.blur();
        }
      }
    )
  ] });
}
function QS({
  start: t,
  templateText: e,
  wasRich: n,
  style: r,
  onCommit: a,
  onEditEnd: i,
  onFocus: o
}) {
  const s = B.useRef(null), l = B.useRef(t.runs), c = B.useRef({ marks: t.pending, at: t.start }), [u, d] = B.useState(rg), f = () => {
    const b = s.current;
    if (!b) return;
    const w = zo(b);
    if (!w) return;
    c.current.marks.length && (w.start !== w.end || w.start !== c.current.at) && (c.current = { marks: [], at: -1 });
    const S = hs(l.current, w.start, w.end), C = Cu(S, c.current.marks);
    d({ bold: !!C.bold, italic: !!C.italic, sup: !!C.sup, sub: !!C.sub });
  };
  B.useLayoutEffect(() => {
    const b = s.current;
    if (!b) return;
    ku(b, l.current), b.focus({ preventScroll: !0 });
    const w = l.current.reduce((k, M) => k + M.text.length, 0), S = t.start < 0 ? w : t.start, C = t.end < 0 ? w : t.end;
    Du(b, S, C), c.current.at < 0 && (c.current.at = S), f();
  }, []), B.useEffect(() => {
    const b = () => f(), w = s.current, S = (C) => {
      !c.current.marks.length || C.isComposing || C.inputType !== "insertText" || !C.data || (C.preventDefault(), v(C.data));
    };
    return document.addEventListener("selectionchange", b), w == null || w.addEventListener("beforeinput", S), () => {
      document.removeEventListener("selectionchange", b), w == null || w.removeEventListener("beforeinput", S);
    };
  }, []);
  const h = (b, w, S) => {
    const C = s.current;
    C && (l.current = b, ku(C, b), Du(C, w, S), f());
  }, m = (b) => {
    const w = s.current;
    if (!w) return;
    const S = zo(w) ?? { start: c.current.at, end: c.current.at }, C = Math.min(S.start, S.end), k = Math.max(S.start, S.end), M = og(l.current, C, k, c.current.marks, b);
    c.current = { marks: M.pending, at: C }, C !== k ? h(M.runs, C, k) : f();
  }, v = (b) => {
    const w = s.current;
    if (!w) return;
    const S = zo(w);
    if (!S) return;
    const C = Math.min(S.start, S.end), k = Math.max(S.start, S.end), M = Cu(hs(l.current, C, C === k ? C : k), c.current.marks);
    c.current = { marks: [], at: -1 }, h(e0(l.current, C, k, b, M), C + b.length, C + b.length);
  };
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsx(ag, { state: u, onToggle: m }),
    /* @__PURE__ */ g.jsx(
      "div",
      {
        ref: s,
        className: "gl-layout-text-surface is-rich-editor",
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": "Layout text",
        contentEditable: !0,
        suppressContentEditableWarning: !0,
        tabIndex: 0,
        style: r,
        onFocus: o,
        onInput: (b) => {
          l.current = s0(b.currentTarget), f();
        },
        onPaste: (b) => {
          b.preventDefault(), v(b.clipboardData.getData("text/plain").replace(/\r\n?/g, `
`));
        },
        onBlur: (b) => {
          const w = If(l.current);
          (w.text !== e || w.rich !== n) && a(w.text, b.currentTarget.scrollHeight - b.currentTarget.clientHeight, w.rich), i();
        },
        onKeyDown: (b) => {
          if (b.stopPropagation(), b.nativeEvent.isComposing) return;
          const w = ig(b);
          if (w) {
            b.preventDefault(), m(w);
            return;
          }
          if (b.key === "Escape") {
            b.currentTarget.blur();
            return;
          }
          if (b.key === "Enter") {
            b.preventDefault(), v(`
`);
            return;
          }
          c.current.marks.length && b.key.length === 1 && !b.metaKey && !b.ctrlKey && !b.altKey && (b.preventDefault(), v(b.key));
        }
      }
    )
  ] });
}
function tC(t, e) {
  if (e.italic === !0 ? t.italic = !0 : e.italic === !1 && delete t.italic, typeof e.color == "string" ? t.color = e.color.toLowerCase() : e.color === null && delete t.color, e.align === "center" || e.align === "right" ? t.align = e.align : e.align === "left" && delete t.align, e.markerSigns) {
    const n = If(r0(Ai(t.text, t.rich)));
    n.rich && (t.text = n.text, t.rich = !0);
  }
}
const eC = "#1e293b";
function nC({
  texts: t,
  onChange: e
}) {
  const { t: n } = Rt();
  if (!t.length) return null;
  const r = [...new Set(t.map((i) => i.color ?? eC))], a = [...new Set(t.map((i) => i.align ?? "left"))];
  return /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
    /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
      /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: t.every((i) => i.italic === !0), onChange: (i) => e({ italic: i.target.checked }) }),
      n("Italic")
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: r.length > 1 ? n("The selected text blocks differ: {values}", { values: r.join(", ") }) : void 0, children: [
      n("Text colour"),
      /* @__PURE__ */ g.jsx("input", { type: "color", "aria-label": n("Text colour"), value: r[0], onChange: (i) => e({ color: i.target.value }) }),
      t.some((i) => i.color) && /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => e({ color: null }), title: n("The page's text colour"), children: n("Default") })
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
      n("Align"),
      /* @__PURE__ */ g.jsxs("select", { "aria-label": n("Text alignment"), value: a.length === 1 ? a[0] : "", onChange: (i) => e({ align: i.target.value }), children: [
        a.length > 1 && /* @__PURE__ */ g.jsx("option", { value: "", disabled: !0, children: n("mixed") }),
        /* @__PURE__ */ g.jsx("option", { value: "left", children: n("Left") }),
        /* @__PURE__ */ g.jsx("option", { value: "center", children: n("Centre") }),
        /* @__PURE__ */ g.jsx("option", { value: "right", children: n("Right") })
      ] })
    ] }),
    /* @__PURE__ */ g.jsx(
      "button",
      {
        type: "button",
        className: "gl-mini-btn",
        onClick: () => e({ markerSigns: !0 }),
        title: n("Set +, -, hi, lo, dim, bright and int after a marker name as superscripts (CD4+ becomes CD4 with a raised +)"),
        children: n("Superscript marker signs")
      }
    )
  ] });
}
function rC() {
  const { t } = Rt();
  return /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: t("This text has formatting; double-click it on the page to edit it.") });
}
function aC(t) {
  if (!(t.metaKey || t.ctrlKey) || t.altKey) return null;
  const { key: e, code: n } = t;
  return e === "0" || n === "Digit0" || n === "Numpad0" ? "fit" : e === "1" || n === "Digit1" || n === "Numpad1" ? "actual" : e === "2" || n === "Digit2" || n === "Numpad2" ? "selection" : e === "=" || e === "+" || n === "Equal" || n === "NumpadAdd" ? "in" : e === "-" || e === "_" || n === "Minus" || n === "NumpadSubtract" ? "out" : null;
}
function iC(t) {
  if (!t.length) return null;
  const e = Math.min(...t.map((i) => i.x)), n = Math.min(...t.map((i) => i.y)), r = Math.max(...t.map((i) => i.x + i.width)), a = Math.max(...t.map((i) => i.y + i.height));
  return { x: e, y: n, width: Math.max(1, r - e), height: Math.max(1, a - n) };
}
function oC(t, e) {
  const n = { width: e.width - 36, height: e.height - 36 };
  if (n.width <= 0 || n.height <= 0) return null;
  const r = Math.min(n.width / t.width, n.height / t.height);
  return Math.max(0.1, Math.min(4, Math.floor(r * 100) / 100));
}
function sC(t) {
  const e = t;
  return !e || typeof e.closest != "function" ? !1 : !!e.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']") || e.isContentEditable === !0;
}
const Zd = (t) => t.key === " " || t.code === "Space";
function lC({ canvasEl: t, zoom: e, setZoom: n, fitZoom: r, stepZoom: a, items: i, selected: o }) {
  const s = B.useRef(null), l = (d) => {
    if (!t) return;
    const f = d.length ? i.filter((v) => d.includes(v.templateId)) : i, h = iC(f);
    if (!h) {
      r();
      return;
    }
    const m = oC(h, { width: t.clientWidth, height: t.clientHeight });
    m !== null && (s.current = { x: h.x + h.width / 2, y: h.y + h.height / 2 }, m === e ? c() : n(m));
  }, c = () => {
    const d = s.current;
    if (!t || !d) return;
    s.current = null;
    const f = t.querySelector(".gl-layout-zoom"), h = t.getBoundingClientRect(), m = f == null ? void 0 : f.getBoundingClientRect(), v = m ? m.left - h.left + t.scrollLeft : 0, b = m ? m.top - h.top + t.scrollTop : 0;
    t.scrollLeft = Math.max(0, v + d.x * e - t.clientWidth / 2), t.scrollTop = Math.max(0, b + d.y * e - t.clientHeight / 2);
  };
  B.useLayoutEffect(c, [e, t]);
  const u = B.useRef({ zoomTo: l, selected: o, setZoom: n, fitZoom: r, stepZoom: a });
  return u.current = { zoomTo: l, selected: o, setZoom: n, fitZoom: r, stepZoom: a }, B.useEffect(() => {
    if (!t) return;
    const d = (f) => {
      var S;
      const h = aC(f);
      if (!h) return;
      const m = f.target, v = t.closest(".gl-layout-tab"), b = (S = m == null ? void 0 : m.closest) == null ? void 0 : S.call(m, ".gl-layout-canvas-scroll, .gl-layout-controls");
      if (!b || v && !v.contains(b)) return;
      f.preventDefault(), f.stopPropagation();
      const w = u.current;
      h === "fit" ? w.fitZoom() : h === "actual" ? w.setZoom(1) : h === "selection" ? w.zoomTo(w.selected) : w.stepZoom(h === "in" ? 1 : -1);
    };
    return window.addEventListener("keydown", d, !0), () => window.removeEventListener("keydown", d, !0);
  }, [t]), B.useEffect(() => {
    if (!t) return;
    let d = !1, f = !1, h = null, m = !1;
    const v = () => {
      h ? t.dataset.pan = "active" : f ? t.dataset.pan = "ready" : delete t.dataset.pan;
    }, b = (j) => j instanceof Node && t.contains(j), w = (j) => {
      d = b(j.target);
    }, S = (j) => {
      !Zd(j) || j.metaKey || j.ctrlKey || j.altKey || sC(j.target) || !f && !d && !b(j.target) || (j.preventDefault(), j.stopPropagation(), f || (f = !0, v()));
    }, C = () => {
      f = !1, h = null, v();
    }, k = (j) => {
      !Zd(j) || !f || (j.preventDefault(), j.stopPropagation(), f = !1, v());
    }, M = (j) => {
      b(j.target) && (f || j.button === 1) && j.stopPropagation();
    }, E = (j) => {
      !b(j.target) || !(f || j.button === 1) || (j.preventDefault(), j.stopPropagation(), h = { x: j.clientX, y: j.clientY, left: t.scrollLeft, top: t.scrollTop }, v());
    }, T = (j) => {
      w(j), h && (j.preventDefault(), t.scrollLeft = h.left - (j.clientX - h.x), t.scrollTop = h.top - (j.clientY - h.y));
    }, _ = (j) => {
      h && (j.preventDefault(), j.stopPropagation(), h = null, m = !0, window.setTimeout(() => {
        m = !1;
      }, 0), v());
    }, R = (j) => {
      (f || m) && b(j.target) && (j.preventDefault(), j.stopPropagation(), m = !1);
    };
    return window.addEventListener("mouseover", w, !0), window.addEventListener("keydown", S, !0), window.addEventListener("keyup", k, !0), window.addEventListener("blur", C), window.addEventListener("pointerdown", M, !0), window.addEventListener("mousedown", E, !0), window.addEventListener("mousemove", T, !0), window.addEventListener("mouseup", _, !0), window.addEventListener("click", R, !0), window.addEventListener("dblclick", R, !0), window.addEventListener("auxclick", R, !0), () => {
      window.removeEventListener("mouseover", w, !0), window.removeEventListener("keydown", S, !0), window.removeEventListener("keyup", k, !0), window.removeEventListener("blur", C), window.removeEventListener("pointerdown", M, !0), window.removeEventListener("mousedown", E, !0), window.removeEventListener("mousemove", T, !0), window.removeEventListener("mouseup", _, !0), window.removeEventListener("click", R, !0), window.removeEventListener("dblclick", R, !0), window.removeEventListener("auxclick", R, !0), delete t.dataset.pan;
    };
  }, [t]), { zoomToSelection: l };
}
function Jd(t, e, n) {
  const r = t.sheets.findIndex((o) => o.id === e), a = Math.max(0, Math.min(t.sheets.length - 1, n));
  if (r < 0 || r === a) return !1;
  const [i] = t.sheets.splice(r, 1);
  return t.sheets.splice(a, 0, i), !0;
}
function cC(t, e, n, r) {
  const a = t.findIndex((o) => o.id === e), i = t.findIndex((o) => o.id === n) + (r === "after" ? 1 : 0);
  return i > a ? i - 1 : i;
}
function uC(t, e) {
  const n = t.sheets.find((a) => a.id === e);
  if (!n) return;
  const r = {
    ...n,
    id: crypto.randomUUID(),
    page: { ...n.page },
    ...n.iteration ? { iteration: structuredClone(n.iteration) } : {},
    name: `${n.name} copy`,
    // Headings that read from a plot read the copy's plot, not the original sheet's.
    items: Ii(n.items).copies
  };
  t.sheets.push(r), t.activeSheetId = r.id;
}
function dC(t, e) {
  if (t.sheets.length <= 1) return;
  const n = t.sheets.findIndex((r) => r.id === e);
  n < 0 || (t.sheets.splice(n, 1), t.activeSheetId === e && (t.activeSheetId = t.sheets[Math.max(0, n - 1)].id));
}
function fC({ workspace: t, mutate: e, rename: n, openMenu: r, clearSelection: a }) {
  const { t: i } = Rt(), o = B.useRef(null), s = (d, f) => {
    const h = { ...t, sheets: [...t.sheets] };
    Jd(h, d, f) && e((m) => {
      Jd(m, d, f);
    });
  }, l = (d) => {
    const f = d.currentTarget.getBoundingClientRect();
    return d.clientX > f.left + f.width / 2 ? "after" : "before";
  }, c = (d) => {
    const f = t.sheets.findIndex((m) => m.id === d), h = t.sheets.length - 1;
    return [
      { label: i("Move left"), disabled: f <= 0, onClick: () => s(d, f - 1) },
      { label: i("Move right"), disabled: f >= h, onClick: () => s(d, f + 1) },
      "separator",
      { label: i("Rename"), onClick: () => n(d) },
      { label: i("Duplicate"), onClick: () => {
        e((m) => uC(m, d)), a();
      } },
      { label: i("Delete"), disabled: t.sheets.length <= 1, onClick: () => {
        e((m) => dC(m, d)), a();
      } }
    ];
  };
  return { tabProps: (d) => ({
    draggable: !0,
    onDragStart: (f) => {
      var h;
      o.current = d, (h = f.dataTransfer) == null || h.setData("text/plain", d), f.dataTransfer && (f.dataTransfer.effectAllowed = "move");
    },
    onDragOver: (f) => {
      !o.current || o.current === d || (f.preventDefault(), f.currentTarget.dataset.drop = l(f));
    },
    onDragLeave: (f) => {
      delete f.currentTarget.dataset.drop;
    },
    onDrop: (f) => {
      const h = o.current;
      delete f.currentTarget.dataset.drop, o.current = null, !(!h || h === d) && (f.preventDefault(), s(h, cC(t.sheets, h, d, l(f))));
    },
    onDragEnd: () => {
      o.current = null;
    },
    onContextMenu: (f) => {
      var m;
      f.preventDefault();
      const h = ((m = t.sheets.find((v) => v.id === d)) == null ? void 0 : m.name) ?? "";
      r({ x: f.clientX, y: f.clientY, items: c(d), label: h });
    }
  }), menuFor: c };
}
const Qd = "layout-sheets", tf = 72 / 25.4;
function pC(t, e) {
  const n = URL.createObjectURL(t), r = document.createElement("a");
  r.href = n, r.download = e, document.body.appendChild(r), r.click(), r.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e3);
}
function hC(t, e) {
  const n = /* @__PURE__ */ new Map();
  return t.map(({ sheet: r, pages: a }) => {
    const i = Ri(r.name) || "layout", o = (n.get(i) ?? 0) + 1;
    n.set(i, o);
    const s = o > 1 ? `${i}-${o}` : i;
    return a.length === 1 ? [`${s}/${i}.${e}`] : a.map((l, c) => {
      const u = l.label ? Ri(l.label) : "";
      return `${s}/${i}-p${c + 1}${u ? `-${u}` : ""}.${e}`;
    });
  });
}
const gC = (t) => `<?xml version="1.0" encoding="UTF-8"?>
` + new XMLSerializer().serializeToString(t);
async function vC(t, e) {
  const n = { loweredDpi: null, rasterPages: [] }, r = (u, d) => {
    const f = el(u.width, u.height);
    return d <= f ? d : (n.loweredDpi = Math.min(n.loweredDpi ?? f, f), f);
  }, a = t.filter(({ pages: u }) => u.length > 0);
  if (!a.length) return n;
  if (e === "svg" || e === "png") {
    const u = hC(a, e), d = {};
    for (const [f, { sheet: h, pages: m }] of a.entries())
      for (const [v, b] of m.entries()) {
        const w = u[f][v];
        if (e === "svg") d[w] = sf(gC(b.root));
        else {
          const S = r(b, h.page.dpi), C = await ia(b, S);
          d[w] = new Uint8Array(await (await ls(C, S)).arrayBuffer()), await Pi();
        }
      }
    return pC(new Blob([ss(d)], { type: "application/zip" }), `${Qd}.zip`), n;
  }
  const i = (u) => {
    const d = u.widthMm * tf, f = u.heightMm * tf;
    return { width: d, height: f, orientation: d >= f ? "landscape" : "portrait" };
  }, { jsPDF: o } = await import("./jspdf.es.min-pncfoar2.js").then((u) => u.j), s = i(a[0].pages[0]), l = new o({ orientation: s.orientation, unit: "pt", format: [s.width, s.height], compress: !0 });
  let c = 0;
  for (const { sheet: u, pages: d } of a)
    for (const f of d) {
      const { width: h, height: m, orientation: v } = i(f);
      if (c > 0 && l.addPage([h, m], v), c += 1, !await lf(l, f.root, { width: h, height: m })) {
        const b = await ia(f, r(f, u.page.dpi));
        l.addImage(b, "PNG", 0, 0, h, m, void 0, "FAST"), n.rasterPages.push(c);
      }
      await Pi();
    }
  return l.save(`${Qd}.pdf`), n;
}
function mC(t) {
  const e = B.useRef(t);
  e.current = t;
  const n = B.useRef(!0);
  B.useEffect(() => (n.current = !0, () => {
    n.current = !1;
  }), []);
  const [r, a] = B.useState(null), i = t.workspace.sheets.filter((s) => s.items.length > 0);
  return { exportAll: async () => {
    var d, f, h, m, v, b, w;
    const s = e.current;
    if (s.exporting || !s.page) return;
    const l = s.workspace.sheets.filter((S) => S.items.length > 0);
    if (!l.length) return;
    const c = {
      sheetId: s.workspace.activeSheetId,
      page: s.pageIndex,
      zoom: s.zoom,
      left: ((d = s.canvas) == null ? void 0 : d.scrollLeft) ?? 0,
      top: ((f = s.canvas) == null ? void 0 : f.scrollTop) ?? 0,
      selected: [...s.selectedIds]
    };
    s.setExporting(!0);
    let u = !1;
    try {
      const S = [];
      for (const [k, M] of l.entries()) {
        if (a({ n: k + 1, count: l.length }), e.current.workspace.activeSheetId !== M.id && e.current.showSheet(M.id), e.current.setPageIndex(0), await e.current.settle() || (u = !0), !n.current) return;
        const E = [], T = e.current.pages;
        for (let _ = 0; _ < Math.max(1, T.length); _++) {
          if (T.length > 1 && (e.current.setPageIndex(_), await e.current.settle() || (u = !0), !n.current))
            return;
          const R = e.current;
          if (!R.page) throw new Error("The page went away during the export.");
          const j = ((h = T[_]) == null ? void 0 : h.units.length) === 1 ? T[_].units[0].name : void 0;
          E.push(...Oh(R.page, M, { zoom: R.zoom, crop: R.crop }).map((y) => j ? { ...y, label: j } : y));
        }
        S.push({ sheet: M, pages: E });
      }
      const C = await vC(S, s.format);
      (v = (m = e.current).onExported) == null || v.call(m), (w = (b = e.current).onWritten) == null || w.call(b, C, u);
    } catch (S) {
      e.current.onError(S instanceof Error ? S.message : String(S));
    } finally {
      e.current.workspace.activeSheetId !== c.sheetId && e.current.showSheet(c.sheetId), e.current.setPageIndex(c.page), await e.current.settle(), e.current.setZoom(c.zoom), await e.current.settle();
      const S = e.current.canvas;
      S && (S.scrollLeft = c.left, S.scrollTop = c.top), e.current.setSelectedIds(c.selected), a(null), e.current.setExporting(!1);
    }
  }, progress: r, canExport: i.length > 0 };
}
const xC = [
  {
    title: "Select",
    entries: [
      { keys: "Click", action: "Select an item" },
      { keys: "Drag empty page", action: "Select several" },
      { keys: "Shift-click", action: "Add to or remove from the selection" },
      { keys: "Cmd-A", action: "Select all", presses: ["Mod+A"] },
      { keys: "Escape", action: "Select nothing; cancel a drag or a shape being drawn", presses: ["Escape"] },
      { keys: "Enter", action: "Edit the selected text block", presses: ["Enter"] }
    ]
  },
  {
    title: "Move and resize",
    entries: [
      { keys: "Drag", action: "Move; Shift holds the direction" },
      { keys: "Drag a corner or an edge", action: "Resize; Shift keeps the proportions, Option resizes from the centre" },
      { keys: "Cmd while dragging", action: "Snapping off" },
      { keys: "Arrow keys", action: "Nudge 1 px; Shift: 10 px", presses: ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Shift+ArrowLeft", "Shift+ArrowRight", "Shift+ArrowUp", "Shift+ArrowDown"] }
    ]
  },
  {
    title: "Copy and paste",
    entries: [
      { keys: "Cmd-C", action: "Copy", presses: ["Mod+C"] },
      { keys: "Cmd-X", action: "Cut", presses: ["Mod+X"] },
      { keys: "Cmd-V", action: "Paste", presses: ["Mod+V"] },
      { keys: "Shift-Cmd-V", action: "Paste in place", presses: ["Mod+Shift+V"] },
      { keys: "Cmd-D", action: "Duplicate", presses: ["Mod+D"] },
      { keys: "Option-drag", action: "Copy where it is dropped" },
      { keys: "Delete or Backspace", action: "Remove", presses: ["Delete", "Backspace"] }
    ]
  },
  {
    title: "Order and group",
    entries: [
      { keys: "Cmd-] and Cmd-[", action: "Bring forward and send backward", presses: ["Mod+]", "Mod+["] },
      { keys: "Shift-Cmd-] and Shift-Cmd-[", action: "Bring to front and send to back", presses: ["Mod+Shift+]", "Mod+Shift+["] },
      { keys: "Cmd-G", action: "Group", presses: ["Mod+G"] },
      { keys: "Shift-Cmd-G", action: "Ungroup", presses: ["Mod+Shift+G"] },
      { keys: "Shift-Cmd-L", action: "Lock or unlock", presses: ["Mod+Shift+L"] },
      { keys: "Cmd-Z", action: "Undo", presses: ["Mod+Z"] },
      { keys: "Shift-Cmd-Z", action: "Redo", presses: ["Mod+Shift+Z"] }
    ]
  },
  {
    title: "View",
    entries: [
      { keys: "Space-drag", action: "Move the view", presses: ["Space"] },
      { keys: "Middle-button drag", action: "Move the view" },
      { keys: "Option-scroll or pinch", action: "Zoom about the pointer" },
      { keys: "Cmd-0", action: "Fit the page", presses: ["Mod+0"] },
      { keys: "Cmd-1", action: "100 %", presses: ["Mod+1"] },
      { keys: "Cmd-2", action: "Zoom to the selection, or to everything", presses: ["Mod+2"] },
      { keys: "Cmd-= and Cmd--", action: "Zoom in and out", presses: ["Mod+=", "Mod+-"] }
    ]
  }
], sg = "gatelab.layout.keysOpen";
function bC() {
  try {
    return localStorage.getItem(sg) === "1";
  } catch {
    return !1;
  }
}
function yC() {
  const { t } = Rt(), [e, n] = B.useState(bC);
  return /* @__PURE__ */ g.jsxs(
    "details",
    {
      className: "gl-layout-keys",
      open: e,
      onToggle: (r) => {
        const a = r.currentTarget.open;
        if (a !== e) {
          n(a);
          try {
            localStorage.setItem(sg, a ? "1" : "0");
          } catch {
          }
        }
      },
      children: [
        /* @__PURE__ */ g.jsx(xa, { children: t("Keys") }),
        xC.map((r) => /* @__PURE__ */ g.jsxs("section", { children: [
          /* @__PURE__ */ g.jsx("h4", { children: t(r.title) }),
          /* @__PURE__ */ g.jsx("dl", { children: r.entries.map((a) => /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-key", children: [
            /* @__PURE__ */ g.jsx("dt", { children: /* @__PURE__ */ g.jsx("kbd", { children: t(a.keys) }) }),
            /* @__PURE__ */ g.jsx("dd", { children: t(a.action) })
          ] }, a.keys)) })
        ] }, r.title))
      ]
    }
  );
}
const wC = B.lazy(_f("LayoutImageWall", async () => ({ default: (await import("./LayoutImageWall-DlKkzcre.js")).LayoutImageWall }))), SC = B.lazy(_f("LayoutCellPanel", async () => ({ default: (await import("./LayoutCellPanel-D3w8s88q.js")).LayoutCellPanel }))), Ei = (t) => ({
  tick: t.fontTick,
  axis_label: t.fontAxis,
  gate_label: t.fontGate,
  title: t.fontTitle
}), ea = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4], rs = 10, CC = { index: 0, units: [], items: [] }, kC = {}, ef = { top: !0, left: !0, bottom: !0, right: !0, center: !0, middle: !0 }, EC = [
  { how: "left", label: "Left", title: "Align the left edges (one item: to the page margin)" },
  { how: "centerX", label: "Centre", title: "Align the horizontal centres (one item: to the page centre)" },
  { how: "right", label: "Right", title: "Align the right edges (one item: to the page margin)" },
  { how: "top", label: "Top", title: "Align the top edges (one item: to the page margin)" },
  { how: "centerY", label: "Middle", title: "Align the vertical centres (one item: to the page centre)" },
  { how: "bottom", label: "Bottom", title: "Align the bottom edges (one item: to the page margin)" }
], MC = [
  { how: "horizontal", label: "Distribute ↔", title: "Equal spacing between three or more items or groups, left to right; the outer two stay where they are" },
  { how: "vertical", label: "Distribute ↕", title: "Equal spacing between three or more items or groups, top to bottom; the outer two stay where they are" }
];
function DC(t) {
  var n, r, a;
  if (!t) return;
  t.stopDrag();
  const e = (n = t.getManager) == null ? void 0 : n.call(t);
  for (const i of ((r = e == null ? void 0 : e.getMoveables) == null ? void 0 : r.call(e)) ?? []) i !== e && ((a = i.stopDrag) == null || a.call(i));
}
function TC(t) {
  return {
    x: Math.round(parseFloat(t.style.left) || 0),
    y: Math.round(parseFloat(t.style.top) || 0),
    width: Math.round(parseFloat(t.style.width) || t.offsetWidth),
    height: Math.round(parseFloat(t.style.height) || t.offsetHeight)
  };
}
function lg(t, e, n) {
  return e ? n.some((r) => !!r && (t === `${e} · ${r}` || t.startsWith(`${e} · ${r} · `))) : !1;
}
const nf = /* @__PURE__ */ new WeakMap();
function _C(t, e) {
  const n = [...new Set(e.map((i) => i.tree.id))].sort().join(`
`), r = nf.get(t);
  if ((r == null ? void 0 : r.key) === n) return r.trees;
  const a = Br(t, n.split(`
`));
  return nf.set(t, { key: n, trees: a }), a;
}
function He(t, e, n) {
  var s, l, c;
  const r = t.recipe;
  if (r.kind === "text") return Pf(r).split(`
`)[0] || "Text";
  if ((s = r.title) != null && s.trim() && r.title.trim() !== Df) return r.title.trim();
  if (r.kind === "figure") return ((c = (l = r.illustration.figure) == null ? void 0 : l.name) == null ? void 0 : c.trim()) || "Figure";
  if (r.kind === "proportions") {
    const u = r.settings.valueKind === "cells" ? `${r.settings.channel || "Channel"} per cell` : r.settings.valueKind === "statistic" ? Cf(r.settings.statistic, r.settings.channel || "channel") : r.settings.plotType === "box" ? "Boxplot" : "Composition";
    if (!r.panel) return u;
    if ("legend" in r.panel) return `${u} · legend`;
    const d = [r.panel.population, r.panel.group, r.panel.facet, r.panel.channel, r.panel.page === void 0 ? void 0 : `page ${r.panel.page}`].filter((f) => f !== void 0 && f !== "");
    return d.length ? `${u} · ${d.join(" · ")}` : u;
  }
  if (r.kind === "imagewall") return `${r.populationName || "Population"} · ${r.fileName || "images"}`;
  if (r.kind === "cellpanel") return `${r.cells.length} ${r.cells.length === 1 ? "cell" : "cells"} · ${r.fileName || "images"}`;
  if (r.kind === "shape") return Qh(r);
  if (r.kind === "image") return r.fileName;
  const a = e.find(({ id: u }) => u === r.sampleId), i = a == null ? void 0 : a.tree.populations[r.populationId];
  if (r.kind === "chart") return `${(i == null ? void 0 : i.name) ?? "Population"} · ${xm[r.statistic]}`;
  if (r.kind === "strategy")
    return `${(i == null ? void 0 : i.name) ?? "Population"} strategy`;
  const o = ma(r);
  if (o) {
    const u = $n(r, e, _C(n, e)).members.length;
    return `${(i == null ? void 0 : i.name) ?? "Population"} · ${u === o.length ? o.length : `${u} of ${o.length}`} ${Tf("files")}`;
  }
  return `${(i == null ? void 0 : i.name) ?? "Population"} · ${(a == null ? void 0 : a.name) ?? "FCS"}`;
}
function ma(t) {
  return (t.kind === "biplot" || t.kind === "histogram" || t.kind === "strategy") && t.pool && t.pool.sampleIds.length > 1 ? t.pool.sampleIds : null;
}
function jC({
  files: t,
  pool: e,
  checkedSampleIds: n,
  groups: r,
  fileGroups: a,
  report: i,
  onChange: o
}) {
  const { t: s } = Rt(), [l, c] = B.useState(""), u = B.useMemo(
    () => Object.fromEntries(t.filter((v) => v.metadata).map((v) => [v.id, v.metadata])),
    [t]
  ), d = B.useMemo(
    () => bm(u, [...new Set(Object.values(u).flatMap((v) => Object.keys(v)))].map((v) => ({ name: v }))),
    [u]
  ), f = B.useMemo(() => new Set(t.filter((v) => !e.includes(v.id)).map((v) => v.id)), [t, e]), h = (v) => t.filter((b) => v instanceof Set ? v.has(b.id) : v.includes(b.id)).map((b) => b.id), m = l.trim().toLowerCase();
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-pool", children: [
    /* @__PURE__ */ g.jsxs("div", { className: "gl-figure-actions gl-figure-list-actions", children: [
      /* @__PURE__ */ g.jsx("button", { type: "button", onClick: () => o(h(n)), children: s("Checked files") }),
      /* @__PURE__ */ g.jsx("button", { type: "button", onClick: () => o(t.map((v) => v.id)), children: s("All files") }),
      r.map((v) => /* @__PURE__ */ g.jsx("button", { type: "button", onClick: () => o(t.filter((b) => a[b.id] === v.id).map((b) => b.id)), children: s("Group {name}", { name: v.name }) }, v.id))
    ] }),
    /* @__PURE__ */ g.jsx(
      "input",
      {
        type: "search",
        "aria-label": s("Find files to pool"),
        placeholder: s("Find file / sample…"),
        value: l,
        onChange: (v) => c(v.target.value)
      }
    ),
    /* @__PURE__ */ g.jsx("div", { className: "gl-figure-list gl-layout-pool-list", children: t.filter((v) => !m || `${v.name} ${v.fileName ?? ""}`.toLowerCase().includes(m)).map((v) => /* @__PURE__ */ g.jsxs("label", { className: "gl-figure-row", title: v.fileName && v.fileName !== v.name ? `${v.name} · ${v.fileName}` : v.name, children: [
      /* @__PURE__ */ g.jsx(
        "input",
        {
          type: "checkbox",
          checked: e.includes(v.id),
          onChange: () => o(e.includes(v.id) ? e.filter((b) => b !== v.id) : h([...e, v.id]))
        }
      ),
      /* @__PURE__ */ g.jsx("span", { className: "gl-figure-row-name", children: v.name })
    ] }, v.id)) }),
    d.length > 0 && /* @__PURE__ */ g.jsx("div", { className: "gl-sample-facets gl-figure-facets", "aria-label": s("Select pooled files by metadata"), children: d.map((v) => /* @__PURE__ */ g.jsxs("div", { className: "gl-sample-facet-row", children: [
      /* @__PURE__ */ g.jsx("span", { className: "gl-sample-facet-lock", "aria-hidden": "true" }),
      /* @__PURE__ */ g.jsx("span", { className: "gl-sample-facet-name", title: v.name, children: v.name }),
      /* @__PURE__ */ g.jsx("div", { className: "gl-sample-facet-values", children: v.values.map((b) => {
        const w = ym(b.sampleIds, f), S = b.sampleIds.length, C = w === S ? "all" : w === 0 ? "none" : "some", k = S > 0 ? Math.round(w / S * 100) : 0;
        return /* @__PURE__ */ g.jsxs(
          "button",
          {
            type: "button",
            className: `gl-sample-facet-chip is-${C}`,
            style: C === "some" ? { "--gl-facet-fill": `${k}%` } : void 0,
            "aria-pressed": w === S,
            title: `${b.value}: ${w} of ${S} pooled — ${w === S ? `click to drop all ${S}` : `click to pool all ${S}`}`,
            onClick: () => o(h(new Set(t.filter((M) => !wm(b.sampleIds, f).has(M.id)).map((M) => M.id)))),
            children: [
              /* @__PURE__ */ g.jsx("span", { className: "gl-sample-facet-label", children: b.value }),
              /* @__PURE__ */ g.jsxs("span", { className: "gl-sample-facet-count", children: [
                w,
                "/",
                S
              ] })
            ]
          },
          b.value
        );
      }) })
    ] }, v.name)) }),
    i && /* @__PURE__ */ g.jsxs("p", { className: "gl-hint", children: [
      s("{n} of {m} files pooled", { n: i.pooled, m: i.total }),
      i.leftOut.length > 0 && ` · ${s("Not pooled: {files}", { files: i.leftOut.map((v) => `${v.name} (${v.reason})`).join(", ") })}`,
      i.omittedGates.length > 0 && ` · ${s("Gates not shown: {names} — they differ between the pooled files", { names: i.omittedGates.join(", ") })}`
    ] })
  ] });
}
const rf = ["#2671c6", "#bc642c", "#69882b", "#8855a6", "#15938c", "#b74169"];
function cg(t) {
  if (!t.length) return null;
  const e = t.map((o) => Mf(o)), n = e.every(Boolean) && new Set(e).size === e.length, r = t.map((o, s) => ({
    x: o.plot.x,
    y: o.plot.y,
    name: o.name,
    color: n ? e[s] : rf[s % rf.length]
  })), a = Math.max(0, r.findIndex((o) => {
    var s;
    return (s = o.x) == null ? void 0 : s.length;
  })), i = [r[a], ...r.filter((o, s) => s !== a)];
  return {
    color: i[0].color,
    config: {
      ...t[a].plot,
      x: i[0].x,
      y: i[0].y,
      overlay_traces: i.slice(1),
      legend_entries: r.map(({ name: o, color: s }) => ({ name: o, color: s })),
      n_events: t.reduce((o, s) => o + Number(s.plot.n_events ?? 0), 0),
      population_memberships: !0
    }
  };
}
function RC({
  populations: t,
  tree: e,
  chosen: n,
  onChange: r
}) {
  const { t: a } = Rt();
  return /* @__PURE__ */ g.jsx(
    Sm,
    {
      compact: !0,
      collapsible: !1,
      label: a("Populations overlaid on this plot"),
      summary: a("{count} populations overlaid, each in its population's colour", { count: String(n.size) }),
      rows: t.map(({ popId: i, depth: o, isLastPath: s }) => {
        var l;
        return {
          key: i,
          name: ((l = e.populations[i]) == null ? void 0 : l.name) ?? i,
          depth: o,
          isLastPath: s,
          color: Mf(e.populations[i])
        };
      }),
      selected: t.map((i) => i.popId).filter((i) => n.has(i)),
      onToggle: (i) => {
        const o = n.has(i), s = t.map((l) => l.popId).filter((l) => l === i ? !o : n.has(l));
        s.length && r(s);
      }
    }
  );
}
function PC({
  item: t,
  samples: e,
  state: n,
  globalScales: r,
  dataRevision: a,
  densityColorPower: i,
  style: o,
  canvasScale: s,
  titleTemplate: l,
  describe: c,
  onContentBox: u
}) {
  var Y;
  const { t: d } = Rt(), f = B.useRef(null), h = B.useRef(u);
  h.current = u;
  const m = B.useRef(null), v = t.recipe, b = JSON.stringify(o), w = [...new Set(e.map((W) => W.tree.id))].sort().join(`
`), S = B.useMemo(() => Br(n, w.split(`
`)), [n, w]), C = v.kind === "text" ? null : e.find(({ id: W }) => W === v.sampleId) ?? null, k = ma(v), M = (k == null ? void 0 : k.join("|")) ?? "", E = B.useMemo(
    () => M ? M.split("|").map((W) => e.find((V) => V.id === W) ?? null) : null,
    [e, M]
  ), T = C ? { ...n, ...C.tree } : n, _ = v.kind !== "text" && t.templateSampleId && t.templateSampleId !== v.sampleId ? e.find(({ id: W }) => W === t.templateSampleId) ?? null : null, R = (v.kind === "biplot" || v.kind === "histogram") && v.populationIds && v.populationIds.length > 1 ? v.populationIds : null, j = R && C ? R.flatMap((W) => {
    const V = sn(W, C.tree, S, _ == null ? void 0 : _.tree.id);
    return V.missing ? [] : [{ asked: W, id: V.id }];
  }) : [], y = v.kind === "text" || !C ? { id: v.kind === "text" ? "" : v.populationId, missing: !1 } : j.length ? { id: j[0].id, missing: !1 } : sn(v.populationId, C.tree, S, _ == null ? void 0 : _.tree.id), I = y.id, P = y.missing ? ((Y = _ == null ? void 0 : _.tree.populations[v.kind === "text" ? "" : v.populationId]) == null ? void 0 : Y.name) ?? "the population" : null, L = y.missing && v.kind !== "text" ? nw(n, v.populationId) : null, G = v.kind === "text" ? null : c({ ...v, populationId: I, ...R ? { populationIds: j.map((W) => W.id) } : {} }, void 0, t.unitId), z = ((W) => G ? ps(W, G) : W)(l), F = JSON.stringify(v);
  return B.useEffect(() => {
    const W = f.current;
    if (!W || v.kind === "text") return;
    W.dataset.layoutPending = "1";
    const V = () => {
      var gt, Dt, Tt, kt, At, Pt;
      if (W.innerHTML = "", !C) {
        W.textContent = Tf("The referenced file is unavailable or still loading."), W.className = "gl-layout-plot-host is-missing", W.dataset.layoutPending = "source";
        return;
      }
      const Z = T.populations[I];
      if (!(v.kind === "strategy" && !!((gt = v.populationIds) != null && gt.length)) && (P || !Z)) {
        W.textContent = L !== null ? `Made on the tree "${L}", which is not the current tree; make it current to draw this plot.` : P ? `${C.name} has no population corresponding to ${P}.` : "The referenced population is unavailable.", W.className = "gl-layout-plot-host is-missing";
        return;
      }
      W.className = "gl-layout-plot-host";
      const { width: tt, height: et } = Cr(t);
      if (v.kind === "strategy" && ((Dt = v.populationIds) != null && Dt.length)) {
        const ht = C.tree, Lt = ht.root_population_id ?? "", It = v.populationIds.map((Ce) => sn(Ce, ht, S, _ == null ? void 0 : _.tree.id)).filter((Ce) => !Ce.missing).map((Ce) => Ce.id), Et = mu(C.sample, ht.gates, r), vt = E ? wf(Us(v, e, S, _ == null ? void 0 : _.tree.id), v.populationIds, (_ == null ? void 0 : _.tree.id) ?? ht.id, S, { maxEvents: o.maxEvents, globalScales: Et }).nodes : Rm(C.sample, ht.gates, ht.populations, Lt, C.derived.masks, It, { maxEvents: o.maxEvents, globalScales: Et }), Vt = Math.max(1, v.columns ?? 4), Zt = Pm(vt, ht.populations), ie = v.layout === "flow" ? Im(Zt, Vt, ht.populations) : Nm(Zt, ht.populations);
        if (!ie.length) {
          W.textContent = `${C.name} has none of the strategy's populations.`, W.className = "gl-layout-plot-host is-missing";
          return;
        }
        const dn = v.showArrows !== !1, Re = dn ? Om(ie, ht.populations) : [], Ne = dn ? Am(Re) : 8, Se = dn ? Lm(Re) : 8, Oe = Math.max(ar, Math.min(800, v.plotSize ?? 200));
        W.removeAttribute("id");
        const fe = document.createElement("div");
        fe.id = `layout-strategy-${t.id}`, fe.style.width = "max-content", W.appendChild(fe);
        const fn = (Ce) => {
          const Mt = $m(ie, {
            displayMode: v.displayMode,
            plotSize: Oe,
            contourThreshold: o.contourThreshold,
            contourLevels: o.contourLevels,
            pointAlpha: o.pointAlpha,
            densityColorPower: i,
            pointSize: o.pointSize,
            kdeBandwidth: o.kdeBandwidth,
            pubStyle: o.pubStyle,
            gateLineWidth: o.gateLineWidth,
            gateEdgeMode: v.gateEdgeMode,
            gateLabelFormat: o.gateLabels,
            gateLabelBold: v.gateLabelBold,
            labelBackground: v.labelBackground,
            gridGap: Ne,
            gridRowGap: Se,
            canvasScale: s * Ce,
            fontSizes: Ei(o),
            contextTitle: z
          });
          Lo().renderMultiStrategyGrid(fe.id, Mt);
        }, Be = Yn(t), ge = (Ce, Mt) => Ce > 0 && Mt > 0 ? Math.max(0.1 / Be, Math.min(4 / Be, tt / Ce, et / Mt)) : 1, pn = (Ce) => Math.abs(Ce - 1) > 0.01 ? Math.max(0.1, Math.min(4, Ce * Be)) : 1, zt = m.current, Qt = zt ? pn(ge(zt.width, zt.height)) : 1;
        fn(Qt), Re.length && zm(fe);
        const wn = ((Tt = fe.querySelector(".multi-strategy-grid")) == null ? void 0 : Tt.offsetWidth) ?? 0;
        wn > 0 && (fe.style.width = `${wn}px`);
        const hn = fe.scrollWidth, Fe = fe.scrollHeight;
        m.current = { width: hn, height: Fe };
        const ve = ge(hn, Fe);
        Math.abs(ve - 1) > 0.01 && (fe.style.zoom = String(ve)), pn(ve) !== Qt && fn(pn(ve)), Bm(fe, Re, { color: v.arrowColor ?? (o.pubStyle ? "#444444" : null), width: v.arrowWidth ?? 1.5, anchor: v.arrowAnchor ?? "label" });
        const Oa = hn * ve + 8, Ge = Fe * ve + 8;
        hn > 0 && Fe > 0 && ((t.width - Oa) * Be > 2 || (t.height - Ge) * Be > 2) && ((kt = h.current) == null || kt.call(h, Math.min(t.width, Oa), Math.min(t.height, Ge)));
        return;
      }
      if (v.kind === "strategy") {
        const ht = E ? Sf(Us(v, e, S, _ == null ? void 0 : _.tree.id), S, { fullPath: v.fullPath, maxEvents: o.maxEvents }) : null, Lt = ht ? ht.steps : Fm(
          C.sample,
          T.gates,
          T.populations,
          T.root_population_id ?? "",
          I,
          { fullPath: v.fullPath, maxEvents: o.maxEvents }
        ), It = 8, Et = 26, vt = Math.max(1, Lt.length), Vt = v.columns ? Math.min(v.columns, vt) : 0;
        let Zt = 1, ie = 0;
        for (let Se = Vt || 1; Se <= (Vt || vt); Se++) {
          const Oe = Math.ceil(vt / Se), fe = Math.floor((tt - It * (Se - 1)) / Se), fn = Math.floor((et - Et - It * (Oe - 1)) / Oe), Be = Math.min(fe, fn);
          Be > ie && (ie = Be, Zt = Se);
        }
        const dn = ie < ar ? Math.max(1, ie) / ar : 1;
        ie = Math.max(ar, Math.min(800, ie));
        const Re = Gm(
          ht ? ht.drawn.map((Se) => ({ sample: Se.sample, finalMask: null })) : [{ sample: C.sample, finalMask: null }],
          Lt,
          mu(C.sample, T.gates, r),
          {
            gateView: ["forward"],
            displayMode: v.displayMode,
            maxEvents: o.maxEvents,
            nColumns: Zt,
            plotSize: ie,
            fitToColumns: !1,
            contourThreshold: o.contourThreshold,
            contourLevels: o.contourLevels,
            pointAlpha: o.pointAlpha,
            densityColorPower: i,
            pointSize: o.pointSize,
            kdeBandwidth: o.kdeBandwidth,
            pubStyle: o.pubStyle,
            gateLineWidth: o.gateLineWidth,
            gateEdgeMode: v.gateEdgeMode,
            gateLabelFormat: o.gateLabels,
            gateLabelBold: v.gateLabelBold,
            labelBackground: v.labelBackground,
            fontSizes: Ei(o),
            contextTitle: z
          }
        );
        W.id = `layout-strategy-${t.id}`;
        for (const Se of Object.values(Re.plots ?? {})) Se.canvas_scale = s;
        Lo().renderStrategyGrid(W.id, Re);
        const Ne = dn < 1 ? W.querySelector(".strategy-grid") : null;
        Ne && (Ne.style.zoom = String(dn));
        return;
      }
      const ut = Math.max(ar, Math.min(tt, et)), pt = v.kind === "histogram" ? null : v.yChannel, wt = v.kind === "histogram" && v.histOverlayMode ? v.histOverlayMode : "front_opaque", Ct = {
        displayMode: v.displayMode,
        maxEvents: o.maxEvents,
        nColumns: 1,
        plotSize: ut,
        fitToColumns: !1,
        contourThreshold: o.contourThreshold,
        pointAlpha: o.pointAlpha,
        densityColorPower: i,
        pointSize: o.pointSize,
        kdeBandwidth: o.kdeBandwidth,
        colorByPop: !1,
        overlayPops: !1,
        populationColors: {},
        histLineWidth: o.histLineWidth,
        histFill: o.histFill,
        histFillAlpha: o.histFillAlpha,
        histOverlayMode: wt,
        histLayout: "grid",
        ridgeOverlap: 0.7,
        ridgeColGap: 8,
        ridgeGradient: !1,
        pubStyle: o.pubStyle,
        gateLineWidth: o.gateLineWidth,
        gateLabelFormat: o.gateLabels,
        fontSizes: Ei(o),
        scaleFontsWithPlot: !0,
        // A population with no events is drawn as its axes and gates, as the Illustration tab
        // draws it, rather than replaced by a message.
        includeEmpty: !0
      }, it = (ht, Lt, It = "#334155") => Lo().renderMiniPlot(W, {
        ...ht,
        display_mode: v.displayMode,
        plot_size: ut,
        canvas_scale: s,
        contour_threshold: o.contourThreshold,
        point_alpha: o.pointAlpha,
        density_color_power: i,
        point_size: o.pointSize,
        kde_bandwidth: o.kdeBandwidth,
        hist_line_width: o.histLineWidth,
        hist_fill: o.histFill,
        hist_fill_alpha: o.histFillAlpha,
        hist_overlay_mode: wt,
        title: z,
        contour_levels: o.contourLevels,
        font_sizes: Ei(o),
        gate_style: { pub_style: o.pubStyle, line_width: o.gateLineWidth, label_format: o.gateLabels },
        pop_color: It,
        gates: Lt
      }), dt = j.filter((ht) => T.populations[ht.id]);
      if (dt.length > 1) {
        const ht = E ? dt.flatMap(({ asked: It, id: Et }) => {
          const { members: vt } = $n({ ...v, populationId: It }, e, S, _ == null ? void 0 : _.tree.id), Vt = vt.length ? xu(vt, v.xChannel, pt, r, Ct, S) : null, Zt = T.populations[Et];
          return Vt ? [{ plot: Vt.config, name: Zt.name, colorSlot: Zt.colorSlot, color: Zt.color }] : [];
        }) : (() => {
          const It = dt.map((vt) => vt.id), Et = bu(
            C.sample,
            T.gates,
            yu(T.populations, T.gates, T.gate_order, It[0]),
            T.populations,
            C.derived.masks,
            C.derived.stats.event_count,
            It,
            [v.xChannel],
            pt,
            r,
            { ...Ct, gateOrderIsScope: !0 },
            C.derived.gateMasks
          );
          return It.flatMap((vt) => {
            var ie;
            const Vt = (ie = Et.plots) == null ? void 0 : ie[`${vt}|${v.xChannel}`], Zt = T.populations[vt];
            return Vt && Zt ? [{ plot: Vt, name: Zt.name, colorSlot: Zt.colorSlot, color: Zt.color }] : [];
          });
        })(), Lt = cg(ht);
        if (Lt) {
          it(Lt.config, [], Lt.color);
          return;
        }
      }
      if (E) {
        const { members: ht } = $n(j.length ? { ...v, populationId: j[0].asked } : v, e, S, _ == null ? void 0 : _.tree.id), Lt = ht.length ? xu(ht, v.xChannel, pt, r, Ct, S) : null;
        if (!Lt) {
          W.textContent = "No events are available for this FCS/population combination.", W.className = "gl-layout-plot-host is-missing";
          return;
        }
        it(Lt.config, Lt.gates);
        return;
      }
      const Ot = bu(
        C.sample,
        T.gates,
        // Only the plot's branch, as the Illustration and Gating tabs draw it: the gates drawn on
        // this population and its descendants, not every gate sharing these channels.
        yu(T.populations, T.gates, T.gate_order, I),
        T.populations,
        C.derived.masks,
        C.derived.stats.event_count,
        [I],
        [v.xChannel],
        pt,
        r,
        { ...Ct, gateOrderIsScope: !0 },
        C.derived.gateMasks
      ), Q = `${I}|${v.xChannel}`, ot = (At = Ot.plots) == null ? void 0 : At[Q];
      if (!ot) {
        W.textContent = "No events are available for this FCS/population combination.", W.className = "gl-layout-plot-host is-missing";
        return;
      }
      it(ot, ((Pt = Ot.gate_overlays) == null ? void 0 : Pt[Q]) ?? []);
    }, J = window.setTimeout(() => {
      try {
        V();
      } catch (Z) {
        console.error(Z), W.innerHTML = "", W.textContent = `${d("This block could not be drawn")}: ${Z instanceof Error ? Z.message : String(Z)}`, W.className = "gl-layout-plot-host is-missing";
      } finally {
        W.dataset.layoutPending === "1" && delete W.dataset.layoutPending;
      }
    }, 80);
    return () => window.clearTimeout(J);
  }, [
    a,
    i,
    b,
    r,
    t.height,
    t.id,
    t.width,
    F,
    C,
    T.gate_order,
    T.gate_version,
    T.gates,
    T.stored_hierarchies,
    T.populations,
    T.root_population_id,
    I,
    P,
    L,
    s,
    z,
    E,
    S
  ]), v.kind === "text" ? /* @__PURE__ */ g.jsx(
    "div",
    {
      className: "gl-layout-text-surface",
      style: { fontSize: v.fontSize, fontWeight: v.bold ? 700 : 400 },
      children: v.text
    }
  ) : /* @__PURE__ */ g.jsx("div", { ref: f, className: "gl-layout-plot-host" });
}
function IC({
  item: t,
  templateText: e,
  chartFiles: n,
  selected: r,
  samples: a,
  state: i,
  globalScales: o,
  dataRevision: s,
  densityColorPower: l,
  style: c,
  titleTemplate: u,
  describe: d,
  checkedSampleIds: f,
  metadataById: h,
  metadataLevels: m,
  files: v,
  sources: b,
  divisionProfiles: w,
  imageService: S,
  canvasScale: C,
  onTextChange: k,
  onTextFocus: M,
  textEditing: E,
  onTextEditStart: T,
  onTextEditEnd: _,
  onIsolate: R,
  onHug: j
}) {
  var z;
  const { t: y } = Rt(), I = Yn(t), P = I === 1 ? t : { ...t, width: Math.max(1, Math.round(t.width / I)), height: Math.max(1, Math.round(t.height / I)) }, L = t.recipe.kind === "chart" ? JSON.stringify(t.recipe) : "", G = f.join("\0"), q = B.useMemo(
    () => t.recipe.kind === "chart" ? rl(t.recipe, a, h, f, i) : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [L, a, h, G, i, o, s]
  );
  return /* @__PURE__ */ g.jsx(
    "article",
    {
      "data-item-id": t.id,
      "data-template-id": t.templateId,
      "data-zoom": I === 1 ? void 0 : I,
      "data-object-name": t.name || void 0,
      "data-rotation": t.rotation,
      title: `${t.locked ? `${y("Locked")} · ` : ""}${He(t, a, i)}`,
      "data-title": He(t, a, i),
      onDoubleClick: R ? (F) => {
        F.stopPropagation(), R();
      } : void 0,
      className: `gl-layout-item${r ? " is-selected" : ""}${t.showFrame ? " has-frame" : ""}${t.recipe.kind === "text" ? " is-text" : ""}${t.locked ? " is-locked" : ""}`,
      style: {
        left: t.x,
        top: t.y,
        width: t.width,
        height: t.height,
        zIndex: t.z
      },
      children: /* @__PURE__ */ g.jsx("div", { className: "gl-layout-item-body", style: I === 1 ? void 0 : { zoom: I, width: P.width, height: P.height }, children: t.recipe.kind === "text" ? /* @__PURE__ */ g.jsx(Ud, { turn: t.rotation, width: P.width, height: P.height, children: /* @__PURE__ */ g.jsx(
        AC,
        {
          text: t.recipe.text,
          templateText: e ?? t.recipe.text,
          fontSize: t.recipe.fontSize,
          bold: t.recipe.bold,
          format: t.recipe,
          editing: E,
          onEditStart: T,
          onEditEnd: _,
          onCommit: k,
          onFocus: M
        }
      ) }) : t.recipe.kind === "figure" ? /* @__PURE__ */ g.jsx(
        Dm,
        {
          recipe: t.recipe,
          files: v,
          sources: b,
          state: i,
          globalScales: o,
          ...Cr(P),
          columnLevels: m,
          containerId: `layout-figure-${t.id}`
        }
      ) : t.recipe.kind === "proportions" ? /* @__PURE__ */ g.jsx(
        Tm,
        {
          recipe: t.recipe,
          samples: v,
          state: i,
          metadataById: h,
          divisionProfiles: w,
          ...Cr(P),
          containerId: `layout-proportions-${t.id}`,
          globalScales: o,
          chartFiles: n,
          dataRevision: s,
          metadataLevels: m,
          sheetStyle: c
        }
      ) : t.recipe.kind === "shape" ? /* @__PURE__ */ g.jsx(Uh, { recipe: t.recipe, width: P.width, height: P.height }) : t.recipe.kind === "image" ? /* @__PURE__ */ g.jsx(Ud, { turn: t.rotation, width: P.width, height: P.height, children: /* @__PURE__ */ g.jsx(AS, { recipe: t.recipe }) }) : t.recipe.kind === "cellpanel" ? /* @__PURE__ */ g.jsx(B.Suspense, { fallback: /* @__PURE__ */ g.jsx("div", { className: "gl-layout-plot-host", "data-layout-pending": "1" }), children: /* @__PURE__ */ g.jsx(
        SC,
        {
          recipe: t.recipe,
          service: S ?? null,
          ...Cr(P)
        }
      ) }) : t.recipe.kind === "imagewall" ? /* @__PURE__ */ g.jsx(B.Suspense, { fallback: /* @__PURE__ */ g.jsx("div", { className: "gl-layout-plot-host", "data-layout-pending": "1" }), children: /* @__PURE__ */ g.jsx(
        wC,
        {
          recipe: t.recipe,
          service: S ?? null,
          ...Cr(P)
        }
      ) }) : t.recipe.kind === "chart" ? /* @__PURE__ */ g.jsx("div", { className: "gl-layout-plot-host gl-layout-chart-host", children: /* @__PURE__ */ g.jsx(
        _m,
        {
          data: q,
          recipe: t.recipe,
          style: c,
          ...Cr(P),
          title: ((z = t.recipe.title) == null ? void 0 : z.trim()) || He(t, a, i)
        }
      ) }) : /* @__PURE__ */ g.jsx(
        PC,
        {
          item: P,
          samples: a,
          state: i,
          globalScales: o,
          dataRevision: s,
          densityColorPower: l,
          style: c,
          canvasScale: C,
          titleTemplate: u,
          describe: d,
          onContentBox: j ? (F, Y) => j(Math.round(F * I), Math.round(Y * I)) : void 0
        }
      ) })
    }
  );
}
const ug = [
  { key: "pointSize", label: "Point size", step: 0.1 },
  { key: "pointAlpha", label: "Point opacity", step: 0.05 },
  { key: "maxEvents", label: "Events drawn", step: 1e3, integer: !0 },
  { key: "contourThreshold", label: "Contour threshold (%)", step: 0.5 },
  { key: "contourLevels", label: "Contour levels", step: 1, integer: !0 },
  { key: "kdeBandwidth", label: "Smoothing (0 = automatic)", step: 0.1 },
  { key: "gateLineWidth", label: "Gate line width", step: 0.25 },
  { key: "histLineWidth", label: "Histogram line width", step: 0.2 },
  { key: "histFillAlpha", label: "Histogram fill opacity", step: 0.05 },
  { key: "fontTick", label: "Tick font", step: 1 },
  { key: "fontAxis", label: "Axis font", step: 1 },
  { key: "fontTitle", label: "Title font", step: 1 },
  { key: "fontGate", label: "Gate label font", step: 1 },
  { key: "fontLegend", label: "Chart legend font", step: 1 }
], po = ["fontTick", "fontAxis", "fontTitle", "fontGate"], NC = [...po, "fontLegend", "gateLineWidth", "histLineWidth", "pubStyle"], af = [...po, "fontLegend"], OC = { fontTick: "Tick", fontAxis: "Axis", fontTitle: "Plot title", fontGate: "Gate label" };
function as({
  styles: t,
  showTitle: e = !0,
  texts: n = [],
  onChange: r,
  onTextChange: a
}) {
  const { t: i } = Rt();
  if (!t.length && !n.length) return null;
  const o = (l) => l > 1 ? ` (${i("mixed")})` : "", s = [...new Set(n.map((l) => l.fontSize))];
  return /* @__PURE__ */ g.jsxs("fieldset", { className: "gl-layout-font-fields", children: [
    /* @__PURE__ */ g.jsx("legend", { children: i("Fonts (px)") }),
    t.length > 0 && ug.filter(({ key: l }) => po.includes(l) && (e || l !== "fontTitle")).map(({ key: l, label: c, step: u }) => {
      const d = [...new Set(t.map((f) => f[l]))];
      return /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: d.length > 1 ? i("The selected plots differ: {values}", { values: d.join(", ") }) : void 0, children: [
        i(OC[l]),
        o(d.length),
        /* @__PURE__ */ g.jsx(
          ce,
          {
            "aria-label": i(c),
            value: d[0],
            min: Oi[l][0],
            max: Oi[l][1],
            step: u,
            onCommit: (f) => r({ [l]: f })
          }
        )
      ] }, l);
    }),
    n.length > 0 && a && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: s.length > 1 ? i("The selected text blocks differ: {values}", { values: s.join(", ") }) : void 0, children: [
        i("Text box"),
        o(s.length),
        /* @__PURE__ */ g.jsx(ce, { "aria-label": i("Text font"), min: 8, max: 72, integer: !0, value: s[0], onCommit: (l) => a({ fontSize: l }) })
      ] }),
      /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
        /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: n.every((l) => l.bold), onChange: (l) => a({ bold: l.target.checked }) }),
        i("Bold")
      ] }),
      /* @__PURE__ */ g.jsx(nC, { texts: n, onChange: a })
    ] })
  ] });
}
function is({
  effective: t,
  own: e,
  onChange: n,
  omit: r = []
}) {
  const { t: a } = Rt();
  return /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-style-fields", children: [
    ug.filter(({ key: i }) => !r.includes(i)).map(({ key: i, label: o, step: s, integer: l }) => /* @__PURE__ */ g.jsxs(B.Fragment, { children: [
      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline" + (i in e ? " is-own" : ""), children: [
        a(o),
        /* @__PURE__ */ g.jsx(
          ce,
          {
            "aria-label": a(o),
            value: i === "maxEvents" && t.maxEvents === 0 ? uu.maxEvents : t[i],
            min: Oi[i][0],
            max: Oi[i][1],
            step: s,
            integer: l,
            disabled: i === "maxEvents" && t.maxEvents === 0,
            onCommit: (c) => n({ [i]: c })
          }
        )
      ] }),
      i === "maxEvents" && // An event cap of 0 is every event, as on the Gating tab: a pooled plot of a whole SCE
      // can then be drawn as the Gating tab's pooled view draws it.
      /* @__PURE__ */ g.jsxs("label", { className: "gl-check" + ("maxEvents" in e ? " is-own" : ""), title: a("Draw every event of the plot's files rather than a sample of them; a plot of a million points repaints slowly. Counts and percentages always use every event."), children: [
        /* @__PURE__ */ g.jsx(
          "input",
          {
            type: "checkbox",
            checked: t.maxEvents === 0,
            onChange: (c) => n({ maxEvents: c.target.checked ? 0 : uu.maxEvents })
          }
        ),
        a("All events")
      ] })
    ] }, i)),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline" + ("gateLabels" in e ? " is-own" : ""), children: [
      a("Gate labels"),
      /* @__PURE__ */ g.jsxs(
        "select",
        {
          "aria-label": a("Gate labels"),
          value: t.gateLabels,
          onChange: (i) => n({ gateLabels: i.target.value }),
          children: [
            /* @__PURE__ */ g.jsx("option", { value: "name-percent", children: a("Name and percentage") }),
            /* @__PURE__ */ g.jsx("option", { value: "percent", children: a("Percentage") }),
            /* @__PURE__ */ g.jsx("option", { value: "number", children: a("Number only") }),
            /* @__PURE__ */ g.jsx("option", { value: "name", children: a("Name only") }),
            /* @__PURE__ */ g.jsx("option", { value: "none", children: a("None") })
          ]
        }
      )
    ] }),
    !r.includes("pubStyle") && /* @__PURE__ */ g.jsxs("label", { className: "gl-check" + ("pubStyle" in e ? " is-own" : ""), children: [
      /* @__PURE__ */ g.jsx(
        "input",
        {
          type: "checkbox",
          checked: t.pubStyle,
          onChange: (i) => n({ pubStyle: i.target.checked })
        }
      ),
      a("Publication style (black gates and labels)")
    ] }),
    /* @__PURE__ */ g.jsxs("label", { className: "gl-check" + ("histFill" in e ? " is-own" : ""), children: [
      /* @__PURE__ */ g.jsx(
        "input",
        {
          type: "checkbox",
          checked: t.histFill,
          onChange: (i) => n({ histFill: i.target.checked })
        }
      ),
      a("Fill histograms")
    ] })
  ] });
}
function AC({
  text: t,
  templateText: e,
  fontSize: n,
  bold: r,
  format: a,
  editing: i,
  onEditStart: o,
  onEditEnd: s,
  onCommit: l,
  onFocus: c
}) {
  const { t: u } = Rt(), [d, f] = B.useState(e), h = B.useRef(null);
  B.useEffect(() => {
    if (!i) return;
    f(e);
    const v = h.current;
    v && (v.focus({ preventScroll: !0 }), v.setSelectionRange(v.value.length, v.value.length));
  }, [i]);
  const m = { fontSize: n, fontWeight: r ? 700 : 400, ...qS(a) };
  return i ? /* @__PURE__ */ g.jsx(
    JS,
    {
      areaRef: h,
      draft: d,
      setDraft: f,
      templateText: e,
      rich: a == null ? void 0 : a.rich,
      style: m,
      onCommit: l,
      onEditEnd: s,
      onFocus: c
    }
  ) : /* @__PURE__ */ g.jsx(
    "div",
    {
      className: "gl-layout-text-surface is-static",
      style: m,
      title: u("Double-click to edit"),
      onDoubleClick: (v) => {
        v.stopPropagation(), o();
      },
      children: /* @__PURE__ */ g.jsx(ZS, { text: t, rich: a == null ? void 0 : a.rich })
    }
  );
}
function LC({
  workspace: t,
  onChange: e,
  takeUndoSeed: n,
  history: r,
  samples: a,
  checkedSampleIds: i = [],
  groups: o = [],
  fileGroups: s = {},
  metadataColumns: l = [],
  metadataLevels: c,
  populationMetadata: u,
  activeSampleId: d,
  activePopulationId: f,
  state: h,
  globalScales: m,
  defaultX: v,
  defaultY: b,
  illustrationConfig: w,
  onOpenInIllustration: S,
  plottingSettings: C,
  divisionProfiles: k = kC,
  imageService: M = null,
  onOpenInPlotting: E,
  dataRevision: T,
  densityColorPower: _,
  onOpenInGating: R,
  onExported: j
}) {
  var Rc, Pc, Ic, Nc, Oc, Ac, Lc, zc;
  const { t: y } = Rt(), I = Gv(), [P, L] = B.useState([]), [G, q] = B.useState(null), [z, F] = B.useState(!0), [Y, W] = B.useState(!0), V = pw(), [J, Z] = B.useState(null), [rt, tt] = B.useState(null), [et, ut] = B.useState([]), [pt, wt] = B.useState([]), Ct = B.useRef(null), it = B.useRef(null), [dt, Ot] = B.useState(null), [Q, ot] = B.useState(null), [gt, Dt] = B.useState(
    d ?? ((Rc = a[0]) == null ? void 0 : Rc.id) ?? ""
  ), [Tt, kt] = B.useState("item"), [At, Pt] = B.useState(!0), [ht, Lt] = B.useState(!1), [It, Et] = B.useState({ shift: !1, meta: !1 });
  B.useEffect(() => {
    const p = (D) => Et((O) => {
      const $ = { shift: D.shiftKey, meta: D.metaKey || D.ctrlKey };
      return $.shift === O.shift && $.meta === O.meta ? O : $;
    }), x = () => Et((D) => D.shift || D.meta ? { shift: !1, meta: !1 } : D);
    return window.addEventListener("keydown", p), window.addEventListener("keyup", p), window.addEventListener("blur", x), () => {
      window.removeEventListener("keydown", p), window.removeEventListener("keyup", p), window.removeEventListener("blur", x);
    };
  }, []);
  const [vt, Vt] = B.useState(1), Zt = B.useRef(vt);
  Zt.current = vt;
  const [ie, dn] = B.useState(vt);
  B.useEffect(() => {
    const p = window.setTimeout(() => dn(vt), 250);
    return () => window.clearTimeout(p);
  }, [vt]);
  const Re = Math.min(4, Math.max(1, (typeof window > "u" ? 1 : window.devicePixelRatio || 1) * ie)), [Ne, Se] = B.useState("pdf"), [Oe, fe] = B.useState(!1), [fn, Be] = B.useState(3), [ge, pn] = B.useState(!1), zt = B.useRef(null), Qt = B.useRef(void 0), wn = B.useRef(!0);
  B.useEffect(() => (wn.current = !0, () => {
    wn.current = !1;
  }), []);
  const hn = (p) => {
    p && (Qt.current = document.activeElement, ot(null)), pn(p);
  };
  B.useEffect(() => {
    if (ge || Qt.current === void 0) return;
    const p = Qt.current;
    Qt.current = void 0;
    const x = p instanceof HTMLElement && p.isConnected && p !== document.body ? p : zt.current;
    x == null || x.focus({ preventScroll: !0 });
  }, [ge]);
  const Fe = B.useRef(null), ve = (p) => {
    var x;
    L(p), (x = zt.current) == null || x.focus({ preventScroll: !0 });
  }, Oa = (p) => ve(p ? [p] : []), Ge = $v(
    a,
    a.map((p) => p.id),
    h,
    T
  ), Ce = B.useRef(/* @__PURE__ */ new WeakMap()), Mt = B.useMemo(
    () => Ge.current ? Ge.sources.map((p) => {
      let x = Ce.current.get(p);
      return x || Ce.current.set(p, x = { ...p, derived: p.gating }), x;
    }) : [],
    [Ge.current, Ge.sources]
  ), Je = B.useMemo(
    () => Object.fromEntries(a.map((p) => [p.id, p.metadata])),
    [a]
  ), Aa = B.useMemo(() => sr(h), [h]), Ul = [...new Set(Mt.map((p) => p.tree.id))].sort().join(`
`), $e = B.useMemo(() => Br(h, Ul.split(`
`)), [h, Ul]), me = a.length === 0 || Ge.current && Ge.pending === 0, dg = B.useRef([]), fg = B.useRef([]), gn = (r == null ? void 0 : r.undo) ?? dg, vr = (r == null ? void 0 : r.redo) ?? fg, [, pg] = B.useState(0);
  B.useEffect(() => {
    const p = n == null ? void 0 : n();
    p && (gn.current = [p, ...gn.current].slice(0, 30), vr.current = [], pg((x) => x + 1));
  }, [t, n]);
  const X = t.sheets.find(({ id: p }) => p === t.activeSheetId) ?? t.sheets[0], ct = (X == null ? void 0 : X.iteration) ?? Wv;
  Tt === "iterate" && ct.mode === "off" && kt("item");
  const xe = B.useMemo(() => {
    const p = X == null ? void 0 : X.items.find((D) => ee(D.recipe) && D.recipe.iterated === !0), x = p && "sampleId" in p.recipe ? p.recipe.sampleId : d;
    return Mt.find(({ id: D }) => D === x) ?? Mt[0] ?? null;
  }, [X, Mt, d]), We = B.useMemo(
    () => {
      var p;
      return ct.mode === "populations" ? xe ? Yv(ct, xe.tree, {
        ...a.find(({ id: x }) => x === xe.id) ?? xe,
        groupName: (p = o.find((x) => x.id === s[xe.id])) == null ? void 0 : p.name
      }) : [] : ct.mode === "metadata" ? Hv(ct, a, i, o, s, c == null ? void 0 : c[ct.column ?? ""]) : Xv(ct, a, i, o, s);
    },
    [ct, a, i, o, s, xe, c]
  ), Nn = B.useCallback((p, x, D) => {
    var Wt, ni, Bc, Fc;
    const O = a.find(({ id: ye }) => ye === p.sampleId) ?? null, $ = Mt.find(({ id: ye }) => ye === p.sampleId) ?? null;
    let H = p.populationId;
    if ($) {
      const ye = x && x !== p.sampleId ? (Wt = Mt.find(({ id: xr }) => xr === x)) == null ? void 0 : Wt.tree.id : void 0, Ee = sn(p.populationId, $.tree, $e, ye);
      Ee.missing || (H = Ee.id);
    }
    const U = $ == null ? void 0 : $.tree.populations[H], at = ma(p), yt = x && x !== p.sampleId ? (ni = Mt.find(({ id: ye }) => ye === x)) == null ? void 0 : ni.tree.id : void 0, lt = p.kind !== "strategy" && p.populationIds && p.populationIds.length > 1 && $ ? p.populationIds.flatMap((ye) => {
      var nn;
      const Ee = sn(ye, $.tree, $e, yt), xr = Ee.missing ? void 0 : $.tree.populations[Ee.id];
      if (!xr) return [];
      const ri = at ? $n({ ...p, populationId: ye }, Mt, $e, x ? (nn = Mt.find(({ id: rn }) => rn === x)) == null ? void 0 : nn.tree.id : void 0).members.reduce((rn, Qr) => rn + (Qr.gating.stats.event_count[Qr.populationId] ?? 0), 0) : $.derived.stats.event_count[Ee.id] ?? 0;
      return [{ name: xr.name, count: ri }];
    }) : [], Ft = (ye) => lt.length ? { ...ye, population: um(lt.map((Ee) => Ee.name), p.kind === "strategy" ? void 0 : p.label), counts: lt.map((Ee) => Ee.count) } : ye;
    if (at) {
      const ye = x ? (Bc = Mt.find(({ id: rn }) => rn === x)) == null ? void 0 : Bc.tree.id : void 0, Ee = p.kind === "strategy" ? Fh(p, Mt, $e, ye).drawn : $n(p, Mt, $e, ye).members, xr = Ee.reduce((rn, Qr) => rn + (Qr.gating.stats.event_count[Qr.populationId] ?? 0), 0), ri = Ee.length !== at.length ? `${Ee.length} of ${at.length} files` : `${at.length} files`, nn = D ? We.find((rn) => rn.id === D) : void 0;
      return Ft(eu(
        p.kind === "strategy" ? {} : p,
        { name: nn != null && nn.sampleIds ? nn.name : ri, fileName: ri, metadata: nn != null && nn.sampleIds ? nn.metadata : Vv(Ee.map((rn) => Je[rn.id])) },
        U ? { id: H, name: U.name } : null,
        Ee.length ? xr : void 0,
        u
      ));
    }
    const ke = $ == null ? void 0 : $.derived.stats.event_count[H], en = O ? (Fc = o.find((ye) => ye.id === s[O.id])) == null ? void 0 : Fc.name : void 0;
    return Ft(eu(
      p.kind === "strategy" ? {} : p,
      O ? { name: O.name, fileName: O.fileName ?? O.name, groupName: en, metadata: O.metadata } : null,
      U ? { id: H, name: U.name } : null,
      typeof ke == "number" ? ke : void 0,
      u
    ));
  }, [a, Mt, h, u, $e, Je, We, o, s]), we = B.useMemo(
    () => X ? Kv(qv(X, We, Nn), X) : [],
    [X, We, Nn]
  ), Un = B.useCallback(
    (p) => Nw(p, { files: a, samples: Mt, state: h, metadataById: Je, checkedSampleIds: i, divisionProfiles: k, dataRevision: T, describePlot: Nn }),
    [a, Mt, h, Je, i, k, T, Nn]
  ), [ho, Zn] = B.useState(0), [Zl, hg] = B.useState(!1), [gg, vg] = B.useState(" · "), Jl = B.useMemo(
    () => [...new Set(Object.values(u ?? {}).flatMap((p) => Object.keys(p)))].sort(),
    [u]
  ), Ql = B.useMemo(() => Uv(l, Jl), [l, Jl]), Qe = Math.min(ho, Math.max(0, we.length - 1)), $t = we[Qe] ?? CC, go = ((Pc = X == null ? void 0 : X.titleTemplate) == null ? void 0 : Pc.trim()) || Zv(
    we.flatMap((p) => p.items).flatMap((p) => {
      var x;
      return ee(p.recipe) ? [{ sampleId: ((x = ma(p.recipe)) == null ? void 0 : x.join(",")) ?? p.recipe.sampleId, populationId: p.recipe.populationId, label: p.recipe.kind === "strategy" ? void 0 : p.recipe.label }] : [];
    }),
    ct.mode === "metadata" ? { metadataColumn: ct.column } : void 0
  ), vo = (p) => {
    var x;
    return ee(p.recipe) && (((x = p.recipe.title) == null ? void 0 : x.trim()) || go).trim() !== Df;
  };
  B.useEffect(() => {
    ho !== Qe && Zn(Qe);
  }, [ho, Qe]);
  const Xr = (p) => p.split("::")[0], Bt = [...new Set(P.map(Xr))], Jt = (X == null ? void 0 : X.items.filter(({ id: p }) => Bt.includes(p))) ?? [], K = Jt.length === 1 ? Jt[0] : null, Sn = Jt.filter((p) => ee(p.recipe)), tc = (p) => xt((x) => {
    x.style = Ao({ ...x.style, ...p });
    for (const D of x.items) {
      if (!ee(D.recipe) || !D.recipe.style) continue;
      const O = { ...D.recipe.style };
      for (const U of Object.keys(p)) delete O[U];
      const { style: $, ...H } = D.recipe;
      D.recipe = Object.keys(O).length ? { ...H, style: O } : H;
    }
  }), ec = Jt.flatMap((p) => p.recipe.kind === "text" && !_n(p) ? [{ fontSize: p.recipe.fontSize, bold: p.recipe.bold === !0, italic: p.recipe.italic, color: p.recipe.color, align: p.recipe.align, rich: p.recipe.rich }] : []), nc = (p) => xt((x) => {
    for (const D of x.items) {
      if (!Bt.includes(D.id) || D.recipe.kind !== "text") continue;
      const O = { ...D.recipe, ...p.fontSize !== void 0 ? { fontSize: p.fontSize } : {} };
      p.bold === !0 ? O.bold = !0 : p.bold === !1 && delete O.bold, tC(O, p), D.recipe = O;
    }
  }), mo = (p) => xt((x) => {
    for (const D of x.items)
      !Bt.includes(D.id) || !ee(D.recipe) || (D.recipe = { ...D.recipe, style: Ao({ ...D.recipe.style, ...p }) });
  }), Kt = K ? $t.items.find((p) => p.templateId === K.id) ?? null : null, mg = B.useMemo(() => Kt ? Un(Kt) : null, [Kt, Un]), La = (K == null ? void 0 : K.recipe.kind) === "chart" ? K.recipe : null, be = B.useMemo(() => {
    if (!La) return null;
    const { missing: p, noChannel: x, notAvailable: D, groups: O } = rl(La, Mt, Je, i, h), $ = !!La.groupBy && O.some((H) => H.label === Jv);
    return p.length || x.length || D.length || $ ? { missing: p, noChannel: x, notAvailable: D, unassigned: $ } : null;
  }, [La, Mt, Je, i, h]), rc = (p) => p.split("::")[1] ?? "", za = (p) => {
    var x;
    return (x = $t.items.find((D) => D.id === p)) == null ? void 0 : x.group;
  }, ac = (p) => {
    const x = new Set(p.map(za).filter(($) => !!$));
    if (!x.size) return [...p];
    const D = new Set(p.map(rc)), O = new Set(p);
    for (const $ of $t.items) $.group && x.has($.group) && D.has(rc($.id)) && O.add($.id);
    return [...O];
  }, Vr = Ji(Jt).length, xg = Jt.length > 1 && Jt.every((p) => p.group && p.group === Jt[0].group), ic = (p, x) => {
    var $;
    if (!ee(p.recipe)) return "";
    const D = (($ = p.recipe.title) == null ? void 0 : $.trim()) ?? "";
    if (!D) return "";
    const O = Nn(p.recipe, x);
    return O && lg(D, O.population, [O.file, O.sample]) ? "" : D;
  }, bg = Kt && ee(Kt.recipe) ? ps(go, Nn(Kt.recipe, Kt.templateSampleId, Kt.unitId) ?? { population: "", file: "", sample: "", x: "", y: "" }) : "", xo = Jt.some((p) => p.locked), Ba = new Set(((X == null ? void 0 : X.items) ?? []).filter((p) => p.locked).map((p) => p.id)), Cn = et.filter((p) => !Ba.has(Xr(p.dataset.itemId ?? "")) && p.dataset.itemId !== G), Kr = Cn.length > 1 && Cn.every((p) => !za(p.dataset.itemId ?? "")), oc = B.useRef(Cn);
  oc.current = Cn;
  const Fa = B.useRef(!1), bo = of(X);
  B.useEffect(() => {
    P.length && P.some((p) => !$t.items.some((x) => x.id === p) && !bo.has(p)) && L((p) => p.filter((x) => $t.items.some((D) => D.id === x) || bo.has(x)));
  }, [$t, P]), B.useLayoutEffect(() => {
    var p;
    (p = Ct.current) == null || p.updateRect();
  }, [$t, vt, ie]), B.useLayoutEffect(() => {
    var $;
    if (!J) return;
    const p = [...J.querySelectorAll("[data-item-id]")], x = (H, U) => H.length === U.length && H.every((at, yt) => at === U[yt]), D = p.filter((H) => P.includes(H.dataset.itemId ?? "")), O = p.filter((H) => !P.includes(H.dataset.itemId ?? ""));
    ut((H) => x(H, D) ? H : D), wt((H) => x(H, O) ? H : O), ($ = it.current) == null || $.setSelectedTargets(D);
  }, [J, P, $t, X == null ? void 0 : X.id]), B.useEffect(() => {
    Do();
  }, [X == null ? void 0 : X.id]);
  const qr = (p, x = !0) => {
    x && (gn.current = [
      br(t),
      ...gn.current
    ].slice(0, 30), vr.current = []), e(gu(t, p));
  }, Ur = B.useRef(t);
  Ur.current = t;
  const yg = (p, x, D) => {
    var U;
    const O = Ur.current, $ = br(O), H = (U = $.sheets.find(({ id: at }) => at === $.activeSheetId)) == null ? void 0 : U.items.find(({ id: at }) => at === p);
    !H || !Rn(H.recipe).scaledWhole || x < 1 || D < 1 || H.width - x <= 2 && H.height - D <= 2 || (H.x += Math.round((H.width - Math.min(H.width, x)) / 2), H.width = Math.min(H.width, x), H.height = Math.min(H.height, D), Ur.current = $, e(gu(O, $)));
  }, sc = (p) => {
    const x = br(t);
    p(x), qr(x);
  }, lc = B.useRef(sc);
  lc.current = sc;
  const Jn = (p) => lc.current(p), xt = (p) => {
    Jn((x) => {
      const D = x.sheets.find(({ id: O }) => O === x.activeSheetId);
      D && p(D);
    });
  }, kn = B.useRef(null), [wg, Ga] = B.useState(null), [$a, Wa] = B.useState(null), En = (p, x) => {
    let D = "";
    const O = kn.current;
    kn.current = null, xt(($) => {
      if (D = crypto.randomUUID(), !O) {
        vu($, p, x, D);
        return;
      }
      $.items.push({
        id: D,
        ...jm($, x == null ? void 0 : x.width, x == null ? void 0 : x.height),
        x: Math.max(0, Math.round(O.x)),
        y: Math.max(0, Math.round(O.y)),
        recipe: p
      });
    }), Oa(D), Ec(D);
  }, qt = Mt.find(({ id: p }) => p === gt) ?? Mt[0] ?? null, yo = qt && f ? Po(
    {
      hierarchyId: h.active_hierarchy_id,
      populationId: f
    },
    qt.tree,
    sr(h)
  ) : null, On = (yo == null ? void 0 : yo.id) ?? (qt == null ? void 0 : qt.tree.root_population_id) ?? "", Ya = (p) => {
    var x, D, O;
    if (!qt || !On) {
      ot(y("Check an FCS file and select a population first."));
      return;
    }
    En({
      kind: p,
      sampleId: qt.id,
      populationId: On,
      ...ct.mode !== "off" ? { iterated: !0 } : {},
      xChannel: qt.sample.index(v) !== void 0 ? v : ((x = qt.sample.channels[0]) == null ? void 0 : x.key) ?? "",
      yChannel: p === "histogram" ? null : qt.sample.index(b) !== void 0 ? b : ((D = qt.sample.channels[1]) == null ? void 0 : D.key) ?? ((O = qt.sample.channels[0]) == null ? void 0 : O.key) ?? null,
      displayMode: "pseudocolor"
    });
  }, [Mn, Zr] = B.useState(null), Sg = B.useCallback(() => Zr(null), []), cc = (p) => {
    const x = Tn(X, p, I);
    return { fontTick: x.fontTick, fontAxis: x.fontAxis };
  }, Cg = (p) => {
    const x = (Mn == null ? void 0 : Mn.at) ?? null;
    if (Zr(null), !qt || !X) {
      ot(y("Check an FCS file and select a population first."));
      return;
    }
    const D = Cw(
      { sampleId: qt.id, ...p },
      qt.tree,
      { all: a.map(($) => $.id), checked: i },
      cc()
    ), O = lu(D.settings, cs(a), h, Je, k, m, D.panel);
    kn.current = x, En(D, O ? O(X, I) : { width: 320, height: 240 });
  }, kg = () => {
    kn.current = (Mn == null ? void 0 : Mn.at) ?? null, Zr(null), Tg(), kn.current = null;
  }, uc = () => En({ kind: "text", text: "Text", fontSize: 18 }, { width: 160, height: 32 }), Eg = ({ recipe: p, frame: x }) => {
    Wa(null), kn.current = { x: x.x, y: x.y }, En(p, x);
  }, dc = (p) => xt((x) => {
    for (const D of x.items) Bt.includes(D.id) && D.recipe.kind === "shape" && (D.recipe = sS(D.recipe, p));
  }), wo = Vd((p, x) => {
    if ("error" in p) return ot(p.error);
    kn.current = x, En(p.recipe, R1(p.recipe, X.page));
  }), Mg = Vd((p, x) => "error" in p ? ot(p.error) : pc(x, (D) => D.kind === "image" ? p.recipe : D)), fc = () => {
    const p = mm(X), x = new Map(X.items.flatMap((D) => _n(D) && p.has(D.id) ? [[D.recipe.letterFor, p.get(D.id)]] : []));
    return (D) => x.get(D.id) ?? (D.templateId ? x.get(D.templateId) : void 0);
  }, Dg = () => {
    const p = Bd($t.items, Un, Math.max(24, Mi(X.page.marginMm)), void 0, fc());
    if (!p) {
      ot(y("Nothing on this page draws data to write a legend from."));
      return;
    }
    kn.current = { x: p.frame.x, y: p.frame.y }, En(p.recipe, p.frame);
  }, pc = (p, x) => {
    xt((D) => {
      const O = D.items.find(($) => $.id === p);
      O && (O.recipe = x(O.recipe));
    });
  }, hc = (p) => {
    p.preventDefault();
    const x = p.target.closest("[data-item-id]");
    if (x != null && x.dataset.itemId) {
      const H = x.dataset.itemId, U = X == null ? void 0 : X.items.find(({ id: Wt }) => Wt === Xr(H));
      if (!U) return;
      const at = P.includes(H);
      at || ve(ac([H]));
      const yt = U.group ? ((X == null ? void 0 : X.items) ?? []).filter((Wt) => Wt.group === U.group).map(({ id: Wt }) => Wt) : [U.id], lt = at && Bt.length > 1 ? Bt : yt, Ft = lt.length > 1, ke = ee(U.recipe), en = [
        { label: Ft ? y("Duplicate {n} items", { n: lt.length }) : y("Duplicate"), onClick: () => Jr(lt) },
        { label: y("Copy"), onClick: () => tn.copy(lt) },
        { label: y("Cut"), onClick: () => tn.cut(lt) },
        { label: y("Paste"), disabled: !tn.canPaste, onClick: () => tn.paste(!1) },
        { label: y("Paste in place"), disabled: !tn.canPaste, onClick: () => tn.paste(!0) },
        { label: y("Zoom to selection"), onClick: () => Bg.zoomToSelection(lt) },
        { label: y("Bring to front"), onClick: () => Dn(lt, "front") },
        { label: y("Bring forward"), onClick: () => Dn(lt, "forward") },
        { label: y("Send backward"), onClick: () => Dn(lt, "backward") },
        { label: y("Send to back"), onClick: () => Dn(lt, "back") },
        { label: U.locked ? y("Unlock") : y("Lock"), onClick: () => Va(lt, !U.locked) },
        ...VS(y, ((X == null ? void 0 : X.items) ?? []).filter(({ id: Wt }) => lt.includes(Wt)), (Wt) => xt((ni) => {
          es(ni, lt, Wt);
        })),
        ...at && Vr > 1 ? [{ label: y("Group"), onClick: Xa }] : [],
        ...U.group ? [{ label: y("Ungroup"), onClick: () => xt((Wt) => cu(Wt, lt)) }] : [],
        ...X ? [{ label: y("Panel letters"), disabled: !Io(X, lt).canAdd, onClick: () => xt((Wt) => {
          pu(Wt, lt);
        }) }, { label: y("Remove panel letters"), disabled: !Io(X, lt).canRemove, onClick: () => xt((Wt) => {
          hu(Wt, lt);
        }) }] : [],
        "separator",
        ...ct.mode !== "off" && (ke || ct.mode !== "populations" && U.recipe.kind === "proportions" && U.recipe.panel) ? [
          {
            label: "iterated" in U.recipe && U.recipe.iterated ? y("Stop following the iteration") : y("Follow the iteration"),
            onClick: () => pc(U.id, (Wt) => ee(Wt) || Wt.kind === "proportions" ? { ...Wt, iterated: !Wt.iterated } : Wt)
          },
          "separator"
        ] : [],
        ...ke ? [{ label: y("Open in Gating"), onClick: () => R(U.recipe) }] : [],
        ...U.recipe.kind === "figure" && S ? [{ label: y("Edit in Illustration"), onClick: () => S(structuredClone(U.recipe.illustration)) }] : [],
        ...U.recipe.kind === "proportions" && E ? [{ label: y("Edit in Plotting"), onClick: () => {
          var Wt;
          return E(structuredClone(U.recipe.settings), ((Wt = U.name) == null ? void 0 : Wt.trim()) || He(U, Mt, h));
        } }] : [],
        { label: Ft ? y("Remove {n} items", { n: lt.length }) : y("Remove"), onClick: () => Ha(lt) }
      ];
      Ga({ x: p.clientX, y: p.clientY, items: en, label: He(U, Mt, h) });
      return;
    }
    const D = p.currentTarget.getBoundingClientRect(), O = { x: (p.clientX - D.left) / vt, y: (p.clientY - D.top) / vt }, $ = (H) => () => {
      kn.current = O, H();
    };
    Ga({
      x: p.clientX,
      y: p.clientY,
      label: y("Page"),
      items: [
        { label: y("+ Biplot"), disabled: !me, onClick: $(() => Ya("biplot")) },
        { label: y("+ Histogram"), disabled: !me, onClick: $(() => Ya("histogram")) },
        { label: y("+ Gating strategy"), disabled: !me, onClick: $(vc) },
        { label: y("+ Chart"), disabled: !me, onClick: () => Zr({ x: p.clientX, y: p.clientY, at: O }) },
        { label: y("+ Text"), onClick: $(uc) },
        { label: y("+ Illustration figure"), disabled: !me || !(w != null && w.figure), onClick: $(gc) },
        zS(y, (H) => wo(H, O)),
        ...jS(y, $a, Wa),
        "separator",
        { label: y("Paste"), disabled: !tn.canPaste, onClick: () => tn.paste(!1) },
        { label: y("Paste in place"), disabled: !tn.canPaste, onClick: () => tn.paste(!0) },
        // With a selection on the page, the menu on blank paper offers what the selection's own menu does for grouping, as Illustrator's does.
        ...Vr > 1 ? [{ label: y("Group"), onClick: Xa }] : [],
        ...Jt.some((H) => H.group) ? [{ label: y("Ungroup"), onClick: ko }] : [],
        { label: y("Select all"), disabled: !$t.items.length, onClick: () => ve($t.items.filter((H) => !Ba.has(H.templateId)).map(({ id: H }) => H)) }
      ]
    });
  }, gc = () => {
    if (!(w != null && w.figure)) {
      ot(y("Make a figure on the Illustration tab first."));
      return;
    }
    X && En({ kind: "figure", illustration: structuredClone(w), page: 0 }, pm(w, a, h, X, c));
  }, Tg = () => {
    if (!C || !X) return;
    const p = C(), x = lu(p, cs(a), h, Je, k, m);
    if (!x) {
      ot(p.valueKind !== "proportion" ? y("Choose files, populations and a channel on the Plotting tab first.") : y("Choose files and populations on the Plotting tab first."));
      return;
    }
    En({ kind: "proportions", settings: p, textSize: "sheet" }, x(X, I));
  }, vc = () => {
    var D;
    if (!qt || !On) {
      ot(y("Check an FCS file and select a population first."));
      return;
    }
    const p = qt.tree.root_population_id ?? "", x = On !== p ? On : ((D = ai(qt.tree.populations, p).filter(({ popId: O }) => O !== p).at(-1)) == null ? void 0 : D.popId) ?? On;
    En(
      {
        kind: "strategy",
        sampleId: qt.id,
        populationId: x,
        fullPath: !0,
        displayMode: "pseudocolor",
        ...ct.mode !== "off" ? { iterated: !0 } : {}
      },
      { width: 600, height: 320 }
    );
  }, _g = () => {
    var O;
    if (!w) {
      ot(y("Render or configure an Illustration selection first."));
      return;
    }
    if (!w.figure && w.plotType === "heatmap") {
      ot(
        y("Heatmap layout blocks are planned for the next Layout phase.")
      );
      return;
    }
    const p = w.figure;
    let x = [];
    if (p)
      try {
        x = mf(p, a, Aa, u, c).flatMap((H) => H.panels).flatMap(
          (H) => H.plot.type === "chart" ? dm(H, p, w, (U) => Mt.some(({ id: at }) => at === U), Aa) ?? [] : fm([H], p, w, (U) => Mt.find(({ id: at }) => at === U), Aa)
        );
      } catch ($) {
        ot($ instanceof Error ? $.message : String($));
        return;
      }
    else
      for (const $ of Mt) {
        const H = w.selectionMode === "matrix" ? ((O = w.selectedPopulationsBySample) == null ? void 0 : O[$.id]) ?? [] : w.popIds;
        for (const U of H)
          for (const at of w.xChannels) {
            const yt = w.plotType === "histogram" ? "histogram" : "biplot";
            x.push({
              kind: yt,
              sampleId: $.id,
              populationId: U,
              xChannel: at,
              yChannel: yt === "histogram" ? null : w.yChannel,
              displayMode: w.displayMode === "dots" ? "scatter" : w.displayMode
            });
          }
      }
    const D = x.slice(0, 60);
    if (D.length === 0) {
      ot(
        y("The current Illustration selection has no plot combinations.")
      );
      return;
    }
    xt(($) => {
      for (const H of ff($, D)) vu($, H);
    }), ot(
      x.length > D.length ? y(
        "Added the first {count} Illustration plots; refine the selection before adding more.",
        {
          count: D.length
        }
      ) : y("Added {count} Illustration plots.", { count: D.length })
    );
  }, jt = (p) => {
    K && xt((x) => {
      const D = x.items.find(({ id: $ }) => $ === K.id);
      if (!D) return;
      const O = D.recipe;
      if (D.recipe = p(D.recipe), O.kind === "cellpanel" && D.recipe.kind === "cellpanel") {
        const $ = du(O), H = du(D.recipe), U = Math.max(0.1, Math.min(D.width / Math.max(1, $.width), D.height / Math.max(1, $.height)));
        D.width = Math.max(40, Math.round(H.width * U)), D.height = Math.max(30, Math.round(H.height * U));
      }
    });
  }, So = (p) => jt((x) => {
    if (x.kind !== "biplot" && x.kind !== "histogram") return x;
    const D = p ? a.filter((H) => p.includes(H.id)).map((H) => H.id) : [];
    if (!D.length) {
      const { pool: H, ...U } = x;
      return U;
    }
    const O = D.includes(x.sampleId) ? x.sampleId : D[0];
    let $ = x.populationId;
    if (O !== x.sampleId) {
      const H = Mt.find(({ id: at }) => at === x.sampleId), U = Mt.find(({ id: at }) => at === O);
      H && U && ($ = Po({ hierarchyId: H.tree.id, populationId: $ }, U.tree, Aa).id ?? U.tree.root_population_id ?? $);
    }
    return { ...x, sampleId: O, populationId: $, pool: { sampleIds: D } };
  }), jg = B.useMemo(() => {
    var H;
    const p = K == null ? void 0 : K.recipe;
    if (!p || !ee(p) || p.kind === "strategy" || !p.pool) return null;
    const x = Kt != null && Kt.templateSampleId ? (H = Mt.find(({ id: U }) => U === Kt.templateSampleId)) == null ? void 0 : H.tree.id : void 0, { members: D, leftOut: O } = $n(p, Mt, $e, x), $ = p.kind === "biplot" && p.yChannel && D.length > 1 ? Qv($e, D.map((U) => U.tree.id), p.xChannel, p.yChannel).omitted.map((U) => U.name) : [];
    return { pooled: D.length, total: p.pool.sampleIds.length, leftOut: O, omittedGates: $ };
  }, [K, Kt, Mt, $e]), mc = B.useMemo(() => {
    var U;
    const p = Kt == null ? void 0 : Kt.recipe;
    if (!p || !ee(p) || !(Kt != null && Kt.unitId)) return null;
    const x = We.find((at) => at.id === Kt.unitId);
    if (!x) return null;
    if (x.populationId) return y("This page draws {name}; the population chosen here is the template's.", { name: x.name });
    if (!x.sampleIds) return y("This page draws {name}; the file chosen here is the template's.", { name: x.name });
    const D = (at) => {
      var yt;
      return ((yt = a.find((lt) => lt.id === at)) == null ? void 0 : yt.name) ?? at;
    };
    if (p.kind === "strategy") return y("This page is {value}: a strategy is drawn for one file, {file}, not pooled.", { value: x.name, file: D(p.sampleId) });
    if (!p.pool) return y("This page is {value}: {file} alone.", { value: x.name, file: D(p.sampleId) });
    const O = Kt.templateSampleId ? (U = Mt.find(({ id: at }) => at === Kt.templateSampleId)) == null ? void 0 : U.tree.id : void 0, { members: $, leftOut: H } = $n(p, Mt, $e, O);
    return y("This page is {value}: {n} of {m} files pooled", { value: x.name, n: $.length, m: p.pool.sampleIds.length }) + (H.length ? ` · ${y("Not pooled: {files}", { files: H.map((at) => `${at.name} (${at.reason})`).join(", ") })}` : "");
  }, [Kt, We, a, Mt, $e, y]), Co = (p) => {
    xt((x) => {
      x.items = x.items.filter((D) => !p.includes(D.id)), pf(x);
    }), L((x) => x.filter((D) => !p.includes(D)));
  }, xc = (p) => {
    const x = Ur.current.sheets.find(({ id: $ }) => $ === Ur.current.activeSheetId);
    if (!x) return [...p];
    const D = wr(x, p), O = D.filter(($) => x.items.some((H) => H.id === $ && H.locked));
    return O.length && ot(O.length === 1 ? y("1 locked item was left in place.") : y("{count} locked items were left in place.", { count: O.length })), D.filter(($) => !O.includes($));
  }, Ha = (p) => {
    const x = xc(p);
    x.length && Co(x);
  }, Jr = (p, x) => {
    const D = [];
    return xt((O) => {
      let $ = Math.max(0, ...O.items.map((at) => at.z));
      const H = hf(O, wr(O, p)).flatMap((at) => O.items.filter((yt) => yt.id === at)).sort((at, yt) => at.z - yt.z), { copies: U } = Ii(H);
      df(U), U.forEach((at, yt) => {
        const lt = H[yt];
        D.push(at.id);
        const Ft = x && lt.group ? H.find((Wt) => Wt.group === lt.group && x[Wt.id]) : void 0, ke = Ft ? { x: x[Ft.id].x - Ft.x, y: x[Ft.id].y - Ft.y } : { x: 20, y: 20 }, en = (x == null ? void 0 : x[lt.id]) ?? { x: lt.x + ke.x, y: lt.y + ke.y, width: lt.width, height: lt.height };
        O.items.push({ ...at, ...en, locked: !1, z: ++$ });
      });
    }), D.length && ve(D), D;
  }, tn = tw({ sheet: X, mutateActiveSheet: xt, removeItems: Co, selectMany: ve, removable: xc }), bc = B.useRef(null), Rg = (p, x, D) => {
    const O = Date.now(), $ = bc.current, H = p.join(`
`), U = !!$ && $.ids === H && O - $.at < 1e3 && $.step !== void 0 && gn.current[0] === $.step, at = br(t), yt = at.sheets.find(({ id: lt }) => lt === at.activeSheetId);
    if (yt) {
      const lt = wr(yt, p);
      for (const Ft of yt.items)
        !lt.includes(Ft.id) || Ft.locked || (Ft.x += x, Ft.y += D);
    }
    qr(at, !U), bc.current = { ids: H, at: O, step: gn.current[0] };
  }, Dn = (p, x) => {
    xt((D) => {
      const O = [...D.items].sort((at, yt) => at.z - yt.z), $ = O.filter((at) => p.includes(at.id)), H = O.filter((at) => !p.includes(at.id));
      let U;
      if (x === "front") U = [...H, ...$];
      else if (x === "back") U = [...$, ...H];
      else {
        U = O;
        const at = U.map((yt, lt) => lt);
        x === "forward" && at.reverse();
        for (const yt of at) {
          const lt = x === "forward" ? yt + 1 : yt - 1;
          !p.includes(U[yt].id) || lt < 0 || lt >= U.length || p.includes(U[lt].id) || ([U[yt], U[lt]] = [U[lt], U[yt]]);
        }
      }
      U.forEach((at, yt) => {
        at.z = yt;
      });
    });
  }, Xa = () => {
    Vr < 2 || xt((p) => {
      vm(p, Bt);
    });
  }, ko = () => {
    Jt.some((p) => p.group) && xt((p) => cu(p, Bt));
  }, Va = (p, x) => {
    xt((D) => {
      for (const O of D.items) p.includes(O.id) && (O.locked = x);
    });
  }, Pg = (p) => {
    xt((x) => hm(x, wr(x, Bt).filter((D) => {
      var O;
      return !((O = x.items.find(($) => $.id === D)) != null && O.locked);
    }), p));
  }, Ig = (p) => {
    xt((x) => gm(x, wr(x, Bt).filter((D) => {
      var O;
      return !((O = x.items.find(($) => $.id === D)) != null && O.locked);
    }), p));
  }, Ka = (p, x) => {
    const D = {};
    for (const $ of p) {
      const H = $.dataset.itemId, U = $t.items.find((lt) => lt.id === H);
      if (!U) continue;
      const { id: at, ...yt } = Wm(U, TC($));
      D[at] = yt;
    }
    const O = Object.keys(D);
    if (O.length) {
      if (x) {
        for (const $ of p) {
          const H = $t.items.find((U) => U.id === $.dataset.itemId);
          H && Object.assign($.style, { left: `${H.x}px`, top: `${H.y}px`, width: `${H.width}px`, height: `${H.height}px` });
        }
        Jr(O, D);
        return;
      }
      xt(($) => {
        Ym($, D);
        for (const H of $.items) {
          const U = D[H.id];
          U && Ks(H, U);
        }
      });
    }
  }, yc = (p) => p.flatMap((x) => {
    if (!(x instanceof HTMLElement) || !x.parentElement) return [];
    const D = x.cloneNode(!0);
    D.classList.add("gl-layout-ghost"), D.classList.remove("is-selected"), D.removeAttribute("data-item-id"), D.setAttribute("aria-hidden", "true");
    const O = x.querySelectorAll("canvas");
    return D.querySelectorAll("canvas").forEach(($, H) => {
      var at;
      const U = O[H];
      U && ($.width = U.width, $.height = U.height, (at = $.getContext("2d")) == null || at.drawImage(U, 0, 0));
    }), x.parentElement.insertBefore(D, x), [D];
  }), qa = (p) => {
    if (Array.isArray(p)) for (const x of p) x.remove();
  }, Eo = (p) => {
    for (const x of p) {
      const D = $t.items.find((H) => H.id === x.dataset.itemId);
      if (!D) continue;
      Object.assign(x.style, { left: `${D.x}px`, top: `${D.y}px`, width: `${D.width}px`, height: `${D.height}px` });
      const O = x.querySelector(":scope > .gl-layout-item-body"), $ = Yn(D);
      O && Object.assign(O.style, $ === 1 ? { zoom: "", width: "", height: "" } : { zoom: String($), width: `${Math.max(1, Math.round(D.width / $))}px`, height: `${Math.max(1, Math.round(D.height / $))}px` });
    }
  }, wc = B.useRef(Eo);
  wc.current = Eo;
  const An = B.useRef(null), Ua = (p, x) => {
    const D = { targets: p, ghosts: x, cancelled: !1 };
    An.current = D;
    const O = () => {
      window.removeEventListener("mouseup", O, !0), window.removeEventListener("touchend", O, !0), window.setTimeout(() => {
        An.current === D && (An.current = null, qa(D.ghosts));
      }, 0);
    };
    window.addEventListener("mouseup", O, !0), window.addEventListener("touchend", O, !0);
  }, Za = (p, x, D, O) => {
    const $ = An.current;
    An.current = null, qa($ == null ? void 0 : $.ghosts);
    const H = x == null ? void 0 : x.dist, U = !H || Math.hypot(H[0] ?? 0, H[1] ?? 0) >= 3;
    $ != null && $.cancelled || !D || !U ? Eo(p) : O();
  }, Sc = (p) => {
    var $;
    p.target.style.left = `${p.left}px`, p.target.style.top = `${p.top}px`;
    const x = ($ = p.datas) == null ? void 0 : $.companions;
    if (!(x != null && x.length)) return;
    const D = p.left - p.datas.startLeft, O = p.top - p.datas.startTop;
    for (const { el: H, left: U, top: at } of x)
      H.style.left = `${U + D}px`, H.style.top = `${at + O}px`;
  }, Cc = (p) => {
    var D;
    const x = (D = p.datas) == null ? void 0 : D.companions;
    return [p.target, ...(x ?? []).map(({ el: O }) => O)];
  }, Ng = (p) => {
    var $;
    p.datas.alt = !!(($ = p.inputEvent) != null && $.altKey);
    const x = p.target, D = Kr ? oc.current.filter((H) => H !== x) : [];
    p.datas.startLeft = parseFloat(x.style.left) || 0, p.datas.startTop = parseFloat(x.style.top) || 0, p.datas.companions = D.map((H) => ({ el: H, left: parseFloat(H.style.left) || 0, top: parseFloat(H.style.top) || 0 }));
    const O = Cc(p);
    Ua(O, p.datas.alt ? yc(O) : void 0);
  }, kc = (p) => {
    var U, at;
    const x = aS((U = $t.items.find((yt) => yt.id === p.target.dataset.itemId)) == null ? void 0 : U.recipe, p, !!((at = p.inputEvent) != null && at.shiftKey));
    x && (p = { ...p, width: x.width, height: x.height, drag: { ...p.drag, left: x.left, top: x.top } }), p.target.style.width = `${p.width}px`, p.target.style.height = `${p.height}px`, p.target.style.left = `${p.drag.left}px`, p.target.style.top = `${p.drag.top}px`;
    const D = p.target, O = $t.items.find((yt) => yt.id === D.dataset.itemId), $ = D.querySelector(":scope > .gl-layout-item-body");
    if (!O || !$) return;
    const H = Ah(O, p.width, p.height).zoom ?? 1;
    Object.assign($.style, H === 1 && !D.dataset.zoom ? { zoom: "", width: "", height: "" } : { zoom: String(H), width: `${Math.round(p.width / H)}px`, height: `${Math.round(p.height / H)}px` });
  }, Og = (p) => {
    var O;
    const x = (O = p.inputEvent) == null ? void 0 : O.target;
    if (!x) return;
    const D = Ct.current;
    if (D != null && D.isMoveableElement(x)) {
      p.stop();
      return;
    }
    if (Cn.some(($) => $ === x || $.contains(x)) && (p.stop(), Cn.length > 1 && !Kr)) {
      D == null || D.dragStart(p.inputEvent);
      const $ = p.inputEvent, H = (U) => {
        var at;
        window.removeEventListener("mouseup", H), Math.hypot(U.clientX - $.clientX, U.clientY - $.clientY) < 4 && ((at = it.current) == null || at.clickTarget($, x));
      };
      window.addEventListener("mouseup", H);
    }
  }, Ag = (p) => {
    var $, H, U;
    const x = p.isClick || p.isDragStart, D = new Set((p.removed ?? []).map((at) => za(at.dataset.itemId ?? "")).filter(Boolean)), O = ac(
      p.selected.map((at) => at.dataset.itemId ?? "").filter((at) => at && (x || !Ba.has(Xr(at))))
    ).filter((at) => !D.has(za(at)));
    if (ve(O), p.isDragStart && !p.isClick) {
      if (!O.filter((lt) => !Ba.has(Xr(lt)) && lt !== G).length) return;
      (H = ($ = p.inputEvent) == null ? void 0 : $.preventDefault) == null || H.call($), Fa.current = !0;
      const yt = () => {
        Fa.current = !1;
      };
      window.setTimeout(() => window.addEventListener("mousedown", yt, { capture: !0, once: !0 }), 0), (U = Ct.current) == null || U.waitToChangeTarget().then(() => {
        var lt;
        return (lt = Ct.current) == null ? void 0 : lt.dragStart(p.inputEvent);
      });
    }
  }, Ec = (p) => {
    window.requestAnimationFrame(() => {
      var x, D, O;
      (O = (D = (x = Fe.current) == null ? void 0 : x.querySelector(`[data-item-id="${p}"]`)) == null ? void 0 : D.scrollIntoView) == null || O.call(D, { block: "nearest", inline: "nearest" });
    });
  }, Qn = (p) => {
    xt((x) => Cm(x, km(p)));
  }, Lg = () => {
    let p = !1;
    xt((x) => {
      p = Em(x);
    }), p && ot(y("The page stopped at 2000 mm, the largest a page may be, and the content was scaled down to fit on it."));
  }, zg = () => xt((p) => Mm(p, Bt)), Mo = (() => {
    const p = [], x = [];
    if (!X) return { vertical: p, horizontal: x };
    const D = ir(X.page), O = Mi(X.page.marginMm);
    for (const H of ji(X.page))
      p.push(H.x, H.x + O, H.x + D.width / 2, H.x + D.width - O, H.x + D.width), x.push(H.y, H.y + O, H.y + D.height / 2, H.y + D.height - O, H.y + D.height);
    const $ = vS(X);
    return p.push(...$.vertical), x.push(...$.horizontal), { vertical: [...new Set(p)], horizontal: [...new Set(x)] };
  })(), Do = () => {
    const p = zt.current;
    if (!p || !X) return;
    const x = { width: p.clientWidth - 36, height: p.clientHeight - 36 };
    if (x.width <= 0 || x.height <= 0) return;
    const D = Math.min(x.width / X.width, x.height / X.height);
    Vt(Math.max(0.1, Math.min(4, Math.floor(D * 100) / 100)));
  };
  B.useEffect(() => {
    const p = rt;
    if (!p) return;
    const x = (D) => {
      if (!(D.altKey || D.shiftKey || D.ctrlKey)) return;
      const O = D.deltaY || D.deltaX;
      if (!O) return;
      D.preventDefault();
      const $ = Zt.current, H = Math.max(0.1, Math.min(4, Math.round($ * Math.exp(-O * 25e-4) * 100) / 100));
      if (H === $) return;
      Zt.current = H, Vt(H);
      const U = p.getBoundingClientRect(), at = D.clientX - U.left, yt = D.clientY - U.top, lt = H / $, Ft = (p.scrollLeft + at) * lt - at, ke = (p.scrollTop + yt) * lt - yt;
      requestAnimationFrame(() => {
        p.scrollLeft = Ft, p.scrollTop = ke;
      });
    };
    return p.addEventListener("wheel", x, { passive: !1 }), () => p.removeEventListener("wheel", x);
  }, [rt]);
  const To = (p) => {
    const x = p > 0 ? ea.find((D) => D > vt + 1e-3) : [...ea].reverse().find((D) => D < vt - 1e-3);
    x && Vt(x);
  }, Mc = B.useRef(me);
  Mc.current = me;
  const Dc = async () => {
    const p = () => new Promise((O) => window.requestAnimationFrame(() => O())), x = () => {
      var O;
      return [...((O = Fe.current) == null ? void 0 : O.querySelectorAll("[data-layout-pending]")) ?? []].some(($) => $.dataset.layoutPending !== "source" || !Mc.current);
    };
    await new Promise((O) => window.setTimeout(O, 150));
    const D = Date.now();
    for (; ; ) {
      for (; x() && Date.now() - D < 2e4; )
        await new Promise((O) => window.setTimeout(O, 50));
      if (await p(), await p(), !x()) return !0;
      if (Date.now() - D >= 2e4) return !1;
    }
  }, Tc = (p, x) => {
    const D = [];
    x && D.push(y("Some blocks had not finished drawing after 20 s and may be written blank or incomplete.")), p != null && p.loweredDpi && D.push(y("The resolution was lowered to {dpi} dpi, the most a browser can draw a page of this size at as one image.", { dpi: p.loweredDpi }));
    const O = (p == null ? void 0 : p.rasterPages) ?? [];
    return O.length && D.push(O.length === 1 ? y("The PDF writer could not take page {pages} as vector art; it is written as one image.", { pages: O[0] }) : y("The PDF writer could not take pages {pages} as vector art; they are written as one image each.", { pages: O.join(", ") })), D;
  }, _c = async () => {
    var O;
    const p = Fe.current;
    if (!p || !X || ge) return;
    hn(!0);
    const x = Qe;
    let D = !1;
    try {
      const $ = [];
      for (let yt = 0; yt < we.length; yt++) {
        if (we.length > 1 && Zn(yt), await Dc() || (D = !0), !wn.current) return;
        const lt = ((O = we[yt]) == null ? void 0 : O.units.length) === 1 ? we[yt].units[0].name : void 0;
        $.push(...Oh(p, X, { zoom: Zt.current, crop: Oe ? { paddingMm: fn } : void 0 }).map((Ft) => lt ? { ...Ft, label: lt } : Ft));
      }
      const H = await q1($, X, Ne);
      j == null || j();
      const U = nu(X).length, at = Tc(H, D);
      U ? ot([U === 1 ? y("Exported. 1 item lies outside the sheet's pages and was cut off or left out; Export has a button that adds the pages to hold it.") : y("Exported. {count} items lie outside the sheet's pages and were cut off or left out; Export has a button that adds the pages to hold them.", { count: U }), ...at].join(" ")) : at.length && ot([y("Exported."), ...at].join(" "));
    } catch ($) {
      ot($ instanceof Error ? $.message : String($));
    } finally {
      we.length > 1 && Zn(x), pn(!1);
    }
  }, mr = X ? nu(X).length : 0, Bg = lC({ canvasEl: rt, zoom: vt, setZoom: Vt, fitZoom: Do, stepZoom: To, items: $t.items, selected: Bt }), Fg = fC({ workspace: t, mutate: Jn, rename: Ot, openMenu: Ga, clearSelection: () => L([]) }), Ja = mC({
    workspace: t,
    pages: we,
    pageIndex: Qe,
    setPageIndex: Zn,
    zoom: vt,
    setZoom: Vt,
    canvas: zt.current,
    page: Fe.current,
    showSheet: (p) => qr({ ...t, activeSheetId: p }, !1),
    settle: Dc,
    format: Ne,
    crop: Oe ? { paddingMm: fn } : void 0,
    exporting: ge,
    setExporting: hn,
    selectedIds: P,
    setSelectedIds: L,
    onError: ot,
    onExported: j,
    onWritten: (p, x) => {
      const D = Tc(p, x);
      D.length && ot([y("Exported."), ...D].join(" "));
    }
  }), vn = (p) => {
    xt((x) => {
      var D;
      if (p.mode === "off") {
        delete x.iteration;
        return;
      }
      if ((((D = x.iteration) == null ? void 0 : D.mode) ?? "off") === "off" && !x.items.some(Ma))
        for (const O of x.items) ee(O.recipe) && (O.recipe.iterated = !0);
      x.iteration = p;
    }), Zn(0);
  }, Gg = (p) => [...new Set(a.map((x) => {
    var D;
    return ((D = x.metadata) == null ? void 0 : D[p]) ?? "";
  }).filter(Boolean))], $g = ct.source.kind === "group" ? `group:${ct.source.groupId}` : ct.source.kind === "metadata" ? `meta:${ct.source.column}=${ct.source.value}` : ct.source.kind, Wg = (p) => {
    if (p === "all") return { kind: "all" };
    if (p.startsWith("group:")) return { kind: "group", groupId: p.slice(6) };
    if (p.startsWith("meta:")) {
      const [x, ...D] = p.slice(5).split("=");
      return { kind: "metadata", column: x, value: D.join("=") };
    }
    return { kind: "checked" };
  }, Yg = (p) => {
    if (ge) return;
    const x = su(p.nativeEvent);
    if (x) {
      p.preventDefault(), x === "undo" ? Qa() : ti();
      return;
    }
    if (p.target.closest("input, textarea, select")) return;
    const D = p.metaKey || p.ctrlKey;
    if (p.key === "Escape") {
      L([]);
      return;
    }
    if (D && p.key.toLowerCase() === "a") {
      p.preventDefault(), ve(((X == null ? void 0 : X.items) ?? []).filter((at) => !at.locked && !bo.has(at.id)).map((at) => at.id));
      return;
    }
    const O = Z1(p);
    if (O && !G) {
      p.preventDefault(), tn.run(O, Bt);
      return;
    }
    if (!P.length) return;
    if (p.key === "Enter" && P.length === 1) {
      const at = $t.items.find((yt) => yt.id === P[0]);
      if ((at == null ? void 0 : at.recipe.kind) === "text" && !_n(at)) {
        p.preventDefault(), q(at.id);
        return;
      }
    }
    if (p.key === "Delete" || p.key === "Backspace") {
      p.preventDefault(), Ha(Bt);
      return;
    }
    if (D && p.key.toLowerCase() === "d") {
      p.preventDefault(), Jr(Bt);
      return;
    }
    if (D && (p.key === "]" || p.key === "[")) {
      p.preventDefault(), Dn(Bt, p.key === "]" ? p.shiftKey ? "front" : "forward" : p.shiftKey ? "back" : "backward");
      return;
    }
    if (D && p.key.toLowerCase() === "g") {
      p.preventDefault(), p.shiftKey ? ko() : Xa();
      return;
    }
    if (D && p.shiftKey && p.key.toLowerCase() === "l") {
      p.preventDefault(), Va(Bt, !xo);
      return;
    }
    const $ = p.shiftKey ? 10 : 1, U = {
      ArrowLeft: [-$, 0],
      ArrowRight: [$, 0],
      ArrowUp: [0, -$],
      ArrowDown: [0, $]
    }[p.key];
    U && (p.preventDefault(), Rg(Bt, U[0], U[1]));
  }, _o = K == null ? void 0 : K.recipe, Yt = _o && "sampleId" in _o ? Mt.find(({ id: p }) => p === _o.sampleId) ?? null : null, jc = Yt ? Yt.sample.channels.map((p) => ({
    value: p.key,
    label: Yt.sample.channelLabel(Yt.sample.index(p.key) ?? 0)
  })) : [], jo = Yt ? ai(
    Yt.tree.populations,
    Yt.tree.root_population_id ?? ""
  ) : [], Qa = () => {
    const p = gn.current.shift();
    p && (vr.current = [
      br(t),
      ...vr.current
    ].slice(0, 30), qr(p, !1));
  }, ti = () => {
    const p = vr.current.shift();
    p && (gn.current = [
      br(t),
      ...gn.current
    ].slice(0, 30), qr(p, !1));
  }, ei = B.useRef({ undo: Qa, redo: ti, exporting: ge });
  return ei.current = { undo: Qa, redo: ti, exporting: ge }, B.useEffect(() => {
    const p = (D) => {
      if (D.key === "Escape" && An.current) {
        const $ = An.current;
        $.cancelled = !0, D.preventDefault(), D.stopPropagation(), wc.current($.targets), qa($.ghosts), $.ghosts = void 0, DC(Ct.current);
        return;
      }
      const O = su(D);
      O && (D.preventDefault(), D.stopPropagation(), !ei.current.exporting && (O === "undo" ? ei.current.undo() : ei.current.redo()));
    }, x = () => {
      const D = An.current;
      D && (qa(D.ghosts), D.ghosts = void 0);
    };
    return window.addEventListener("keydown", p, !0), window.addEventListener("blur", x), () => {
      window.removeEventListener("keydown", p, !0), window.removeEventListener("blur", x);
    };
  }, []), X ? /* @__PURE__ */ g.jsxs(
    "div",
    {
      className: `gl-tab-panel gl-tab-fill gl-layout-tab${ht ? " is-preview" : ""}`,
      ...ge ? { inert: "", "aria-busy": !0 } : {},
      children: [
        /* @__PURE__ */ g.jsxs(
          "div",
          {
            className: "gl-layout-sheet-tabs",
            role: "tablist",
            "aria-label": y("Layout sheets"),
            children: [
              t.sheets.map((p) => /* @__PURE__ */ g.jsx("div", { className: "gl-layout-sheet-tab-wrap", children: dt === p.id ? /* @__PURE__ */ g.jsx(
                "input",
                {
                  className: "gl-layout-sheet-rename",
                  defaultValue: p.name,
                  autoFocus: !0,
                  onFocus: (x) => x.currentTarget.select(),
                  onBlur: (x) => {
                    const D = x.currentTarget.value.trim();
                    D && Jn((O) => {
                      const $ = O.sheets.find(
                        ({ id: H }) => H === p.id
                      );
                      $ && ($.name = D);
                    }), Ot(null);
                  },
                  onKeyDown: (x) => {
                    x.key === "Enter" && x.currentTarget.blur(), x.key === "Escape" && Ot(null);
                  }
                }
              ) : /* @__PURE__ */ g.jsx(
                "button",
                {
                  type: "button",
                  role: "tab",
                  "aria-selected": t.activeSheetId === p.id,
                  className: `gl-layout-sheet-tab${t.activeSheetId === p.id ? " active" : ""}`,
                  title: y("Drag to reorder; double-click to rename; right-click for more"),
                  ...Fg.tabProps(p.id),
                  onClick: () => {
                    t.activeSheetId !== p.id && Jn((x) => {
                      x.activeSheetId = p.id;
                    });
                  },
                  onDoubleClick: () => Ot(p.id),
                  children: p.name
                }
              ) }, p.id)),
              /* @__PURE__ */ g.jsx(
                "button",
                {
                  type: "button",
                  className: "gl-layout-sheet-add",
                  title: y("New blank layout"),
                  onClick: () => {
                    const p = { ...tm(
                      `Layout ${t.sheets.length + 1}`,
                      { ...X.page }
                    ), followFigureStyle: !0 };
                    Jn((x) => {
                      x.sheets.push(p), x.activeSheetId = p.id;
                    }), L([]);
                  },
                  children: "+"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ g.jsxs(
          "div",
          {
            className: "gl-layout-toolbar",
            onMouseDown: (p) => {
              p.target.closest("button") && p.preventDefault();
            },
            children: [
              /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-toolbar-group", children: [
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => Ya("biplot"), disabled: !me, title: y(me ? "Add a plot of one population on two channels of the chosen file" : "Preparing the files…"), children: y("+ Biplot") }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => Ya("histogram"), disabled: !me, title: y(me ? "Add a histogram of one population on one channel of the chosen file" : "Preparing the files…"), children: y("+ Histogram") }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: vc, disabled: !me, title: y(me ? "Add the gating steps that lead to a population, as a strip of plots" : "Preparing the files…"), children: y("+ Gating strategy") }),
                /* @__PURE__ */ g.jsx(
                  "button",
                  {
                    className: "gl-mini-btn",
                    type: "button",
                    title: y("Add a text block; edit it on the page"),
                    onClick: uc,
                    children: y("+ Text")
                  }
                ),
                /* @__PURE__ */ g.jsx(RS, { armed: $a, onArm: Wa }),
                /* @__PURE__ */ g.jsx(LS, { onFile: (p) => wo(p, null) }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: _g, disabled: !me, title: y("Add one plot per file and plot of the Illustration tab's current selection"), children: y("Add Illustration selection") }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: gc, disabled: !me, title: y("Add the Illustration tab's current figure as one block, drawn here as it is there"), children: y("+ Illustration figure") }),
                /* @__PURE__ */ g.jsx(
                  "button",
                  {
                    className: "gl-mini-btn",
                    type: "button",
                    onClick: (p) => {
                      const x = p.currentTarget.getBoundingClientRect();
                      Zr({ x: x.left, y: x.bottom + 4, at: null });
                    },
                    disabled: !me,
                    title: y(me ? "Add a chart: one statistic of a population per file, grouped by a metadata column, or the Plotting tab's current chart" : "Preparing the files…"),
                    children: y("+ Chart")
                  }
                ),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: Dg, disabled: !me || !X.items.length, title: y("Add a text block under the sheet's content: a legend with a sentence group per block, in reading order, giving n, the centre and spread drawn, and the tests"), children: y("Write legend") }),
                /* @__PURE__ */ g.jsx(l0, { ...Io(X, Bt), onAdd: () => xt((p) => {
                  pu(p, Bt);
                }), onRemove: () => xt((p) => {
                  hu(p, Bt);
                }) }),
                Mn && /* @__PURE__ */ g.jsx(
                  bw,
                  {
                    x: Mn.x,
                    y: Mn.y,
                    populations: qt ? ai(qt.tree.populations, qt.tree.root_population_id ?? "").filter(({ popId: p }) => p !== qt.tree.root_population_id).map(({ popId: p, depth: x }) => {
                      var D;
                      return { popId: p, depth: Math.max(0, x - 1), name: ((D = qt.tree.populations[p]) == null ? void 0 : D.name) ?? p };
                    }) : [],
                    defaultPopulation: On !== (qt == null ? void 0 : qt.tree.root_population_id) ? On : "",
                    metadataColumns: l,
                    onAdd: Cg,
                    onTakePlotting: C ? kg : void 0,
                    onClose: Sg
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-toolbar-group gl-layout-arrange", role: "group", "aria-label": y("Arrange"), children: [
                EC.map(({ how: p, label: x, title: D }) => /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => Pg(p), disabled: !P.length || ht, title: y(D), children: y(x) }, p)),
                MC.map(({ how: p, label: x, title: D }) => /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => Ig(p), disabled: Vr < 3 || ht, title: y(D), children: y(x) }, p)),
                /* @__PURE__ */ g.jsx(xw, { unitCount: X ? Id(X, Bt) : 0, disabled: ht, prefs: V, onSpace: (p, x) => xt((D) => fw(D, Bt, Zi(p, "mm"), x)) }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", "aria-pressed": z, onClick: () => F((p) => !p), title: y("Snap moves and resizes to a 10 px grid; edges and centres of other items and the page snap always"), children: y("Snap grid") }),
                /* @__PURE__ */ g.jsx(ES, { on: Y, onToggle: () => W((p) => !p) })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-toolbar-group", children: [
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", "aria-pressed": ht, onClick: () => Lt(!ht), title: y("Show the page as it exports, without grid, margins or handles"), children: y(ht ? "Edit layout" : "Preview") }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", disabled: !gn.current.length, onClick: Qa, title: y("Undo the last layout edit (Cmd-Z)"), children: y("Undo") }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", disabled: !vr.current.length, onClick: ti, title: y("Redo the undone edit (Shift-Cmd-Z)"), children: y("Redo") }),
                /* @__PURE__ */ g.jsx(
                  "button",
                  {
                    className: "gl-mini-btn",
                    type: "button",
                    title: y("Copy this sheet, with its page and items, as a new sheet"),
                    onClick: () => {
                      const p = {
                        ...X,
                        id: crypto.randomUUID(),
                        page: { ...X.page },
                        ...X.iteration ? { iteration: structuredClone(X.iteration) } : {},
                        ...mS(X),
                        name: `${X.name} copy`,
                        // Headings that read from a plot read the copy's plot, not the original sheet's.
                        items: Ii(X.items).copies
                      };
                      Jn((x) => {
                        x.sheets.push(p), x.activeSheetId = p.id;
                      }), L([]);
                    },
                    children: y("Duplicate sheet")
                  }
                ),
                /* @__PURE__ */ g.jsx(
                  "button",
                  {
                    className: "gl-mini-btn",
                    type: "button",
                    disabled: t.sheets.length <= 1,
                    title: y("Remove this sheet; the layout keeps at least one"),
                    onClick: () => {
                      Jn((p) => {
                        const x = p.sheets.findIndex(
                          ({ id: D }) => D === p.activeSheetId
                        );
                        p.sheets.splice(x, 1), p.activeSheetId = p.sheets[Math.max(0, x - 1)].id;
                      }), L([]);
                    },
                    children: y("Delete sheet")
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-toolbar-group gl-layout-zoom-controls", role: "group", "aria-label": y("Zoom"), children: [
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: Do, title: y("Fit the page to the window"), children: y("Fit") }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => To(-1), "aria-label": y("Zoom out"), title: y("Zoom out"), disabled: vt <= ea[0], children: "−" }),
                /* @__PURE__ */ g.jsxs("span", { className: "gl-layout-zoom-level", "aria-live": "polite", children: [
                  Math.round(vt * 100),
                  "%"
                ] }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => To(1), "aria-label": y("Zoom in"), title: y("Zoom in"), disabled: vt >= ea[ea.length - 1], children: "+" })
              ] }),
              (we.length > 1 || ct.mode !== "off") && /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-toolbar-group gl-layout-pages", role: "group", "aria-label": y("Pages of the iteration"), children: [
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => Zn(Math.max(0, Qe - 1)), disabled: Qe === 0, "aria-label": y("Previous page"), title: y("Previous page"), children: "◀" }),
                /* @__PURE__ */ g.jsxs("span", { className: "gl-layout-page-label", "aria-live": "polite", children: [
                  y("Page {n} of {count}", { n: Qe + 1, count: Math.max(1, we.length) }),
                  $t.units.length > 0 && ` · ${$t.units.map((p) => p.name).join(", ")}`
                ] }),
                /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => Zn(Math.min(we.length - 1, Qe + 1)), disabled: Qe >= we.length - 1, "aria-label": y("Next page"), title: y("Next page"), children: "▶" })
              ] }),
              /* @__PURE__ */ g.jsx("div", { className: "gl-layout-toolbar-group", children: /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => void _c(), disabled: ge || !X.items.length, title: we.length > 1 ? y("Write every page of the iteration; the format is chosen under Export") : y("Write every page of this sheet at its page size; the format is chosen under Export"), children: ge ? y("Exporting…") : y("Export {format}", { format: Ne.toUpperCase() }) }) }),
              /* @__PURE__ */ g.jsx("span", { className: "gl-layout-performance-note", children: y("Plots follow the Gating tab's axes and gates; edit gates there.") })
            ]
          }
        ),
        Q && /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-message", role: "status", children: [
          /* @__PURE__ */ g.jsx("span", { children: Q }),
          /* @__PURE__ */ g.jsx("button", { type: "button", title: y("Dismiss"), "aria-label": y("Dismiss"), onClick: () => ot(null), children: "×" })
        ] }),
        /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-workspace", children: [
          /* @__PURE__ */ g.jsxs("aside", { className: "gl-layout-controls", "aria-label": "Layout controls", children: [
            /* @__PURE__ */ g.jsx("nav", { className: "gl-presentation-tabs", "aria-label": "Layout inspector", children: ["item", "page", "iterate", "style", "export"].filter((p) => p !== "iterate" || ct.mode !== "off").map((p) => /* @__PURE__ */ g.jsx(
              "button",
              {
                "aria-pressed": Tt === p,
                title: y(p === "item" ? "The selected item, or the file new plots take" : p === "page" ? "Page size, margin and the number of pages" : p === "iterate" ? "Draw the sheet once per file: which files, and pages or tiles" : p === "export" ? "Write the sheet's pages as PDF, SVG or PNG" : "How the sheet's plots are drawn: points, contours, histograms, gates and fonts"),
                onClick: () => kt(p),
                children: y(p === "item" ? "Items" : p === "page" ? "Page" : p === "iterate" ? "Iterate" : p === "export" ? "Export" : "Style")
              },
              p
            )) }),
            Tt === "item" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("File for new plots"),
                /* @__PURE__ */ g.jsx(
                  "select",
                  {
                    value: gt,
                    onChange: (p) => Dt(p.target.value),
                    children: a.map((p) => /* @__PURE__ */ g.jsx("option", { value: p.id, children: p.name }, p.id))
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("Placed plots keep their own file and hierarchy, independently of the Gating selection.") }),
              Ge.error && /* @__PURE__ */ g.jsx("p", { role: "alert", children: Ge.error }),
              /* @__PURE__ */ g.jsx(
                f0,
                {
                  sheet: X,
                  selectedIds: Bt,
                  samples: Mt,
                  open: At,
                  onOpenChange: Pt,
                  onSelect: (p) => {
                    L(p.map((x) => {
                      var D;
                      return ((D = $t.items.find((O) => O.templateId === x)) == null ? void 0 : D.id) ?? x;
                    })), p.length === 1 && Ec(p[0]);
                  },
                  onChange: xt
                }
              ),
              Jt.length > 1 && /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-inspector", "aria-label": y("Selected layout items"), children: [
                /* @__PURE__ */ g.jsx("strong", { children: xg ? y("{count} items selected, one group", { count: Jt.length }) : y("{count} items selected", { count: Jt.length }) }),
                /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-item-actions", children: [
                  Vr > 1 && /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: Xa, title: y("One group: selected, moved, aligned and distributed together (Cmd-G)"), children: y("Group") }),
                  Jt.some((p) => p.group) && /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: ko, title: y("Dissolve the group; the items stay where they are (Shift-Cmd-G)"), children: y("Ungroup") }),
                  /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Jr(Bt), title: y("Copies of every selected item, 20 px down and right (Cmd-D)"), children: y("Duplicate") }),
                  /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Dn(Bt, "front"), title: y("Draw the selected items over every other"), children: y("Bring to front") }),
                  /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Dn(Bt, "back"), title: y("Draw the selected items under every other"), children: y("Send to back") }),
                  /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Va(Bt, !xo), title: y("Lock or unlock the selected items"), children: y(xo ? "Unlock" : "Lock") }),
                  /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Ha(Bt), title: y("Remove the selected items (Delete)"), children: y("Remove") })
                ] }),
                /* @__PURE__ */ g.jsx(qd, { items: Jt, onTurn: (p) => xt((x) => {
                  es(x, Bt, p);
                }) }),
                /* @__PURE__ */ g.jsx(vw, { itemCount: Jt.filter((p) => !_n(p)).length, unitCount: X ? Id(X, Bt) : 0, prefs: V, onMatch: (p) => xt((x) => {
                  cw(x, Bt, p);
                }), onGrid: ({ columns: p, gapMm: x, order: D }) => xt((O) => dw(O, Bt, { columns: p, gapPx: Zi(x, "mm"), order: D })) }),
                /* @__PURE__ */ g.jsx(Nd, { items: Jt, onReset: () => xt((p) => Pd(p, Bt)) }),
                /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("Align and distribute them with the toolbar; drag any of them to move them together; Cmd-G makes them one group.") }),
                /* @__PURE__ */ g.jsx(
                  as,
                  {
                    styles: Sn.map((p) => Tn(X, p.recipe, I)),
                    showTitle: Sn.some(vo),
                    texts: ec,
                    onChange: mo,
                    onTextChange: nc
                  }
                ),
                Sn.length > 0 && // A field set here is set on every selected plot, so a grid sent from the
                // Illustration tab is tuned together, not one plot at a time.
                /* @__PURE__ */ g.jsxs("details", { className: "gl-layout-item-style", children: [
                  /* @__PURE__ */ g.jsx(xa, { children: y("Style of the {count} selected plots", { count: Sn.length }) }),
                  /* @__PURE__ */ g.jsx(
                    is,
                    {
                      effective: Tn(X, Sn[0].recipe, I),
                      own: Sn[0].recipe.style ?? {},
                      omit: af,
                      onChange: mo
                    }
                  ),
                  Sn.some((p) => Object.keys(p.recipe.style ?? {}).length > 0) && /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      title: y("Drop the selected plots' own values; they then follow the sheet's style"),
                      onClick: () => xt((p) => {
                        for (const x of p.items) {
                          if (!Bt.includes(x.id) || !ee(x.recipe)) continue;
                          const { style: D, ...O } = x.recipe;
                          x.recipe = O;
                        }
                      }),
                      children: y("Follow the sheet")
                    }
                  )
                ] })
              ] }),
              !Jt.length && /* @__PURE__ */ g.jsx(g.Fragment, { children: /* @__PURE__ */ g.jsx(yC, {}) }),
              !K && Hd(Jt).length > 0 && /* @__PURE__ */ g.jsx(Xd, { shapes: Hd(Jt).map((p) => p.recipe), onChange: dc }),
              K && /* @__PURE__ */ g.jsxs(
                "div",
                {
                  className: "gl-layout-inspector",
                  "aria-label": y("Selected layout item"),
                  children: [
                    /* @__PURE__ */ g.jsx("strong", { children: y("Selected") }),
                    /* @__PURE__ */ g.jsx(
                      as,
                      {
                        styles: Sn.map((p) => Tn(X, p.recipe, I)),
                        showTitle: Sn.some(vo),
                        texts: ec,
                        onChange: mo,
                        onTextChange: nc
                      }
                    ),
                    K.recipe.kind !== "shape" && /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
                      /* @__PURE__ */ g.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: K.showFrame === !0,
                          onChange: (p) => xt((x) => {
                            const D = x.items.find(
                              (O) => O.id === K.id
                            );
                            D && (D.showFrame = p.target.checked);
                          })
                        }
                      ),
                      "Surrounding frame"
                    ] }),
                    /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-item-actions", children: [
                      /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Jr([K.id]), title: y("A copy 20 px down and right (Cmd-D); Option-drag an item to copy it where you drop it"), children: y("Duplicate") }),
                      /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Dn([K.id], "front"), title: y("Draw this item over every other"), children: y("Bring to front") }),
                      /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Dn([K.id], "back"), title: y("Draw this item under every other"), children: y("Send to back") }),
                      /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => Ha([K.id]), title: y("Remove this item from the page (Delete)"), children: y("Remove") })
                    ] }),
                    /* @__PURE__ */ g.jsx(qd, { items: [K], onTurn: (p) => xt((x) => {
                      es(x, [K.id], p);
                    }) }),
                    /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: y("A locked item keeps its place and size; it can still be selected to unlock it"), children: [
                      /* @__PURE__ */ g.jsx(
                        "input",
                        {
                          type: "checkbox",
                          checked: K.locked === !0,
                          onChange: (p) => Va([K.id], p.target.checked)
                        }
                      ),
                      y("Locked")
                    ] }),
                    /* @__PURE__ */ g.jsx(
                      gw,
                      {
                        item: K,
                        prefs: V,
                        ratioLocked: Rn(K.recipe).scaledWhole,
                        origin: fs(X.page, K.x + K.width / 2, K.y + K.height / 2),
                        onCommit: (p) => xt((x) => {
                          const D = x.items.find(
                            (O) => O.id === K.id
                          );
                          D && Ks(D, p);
                        })
                      }
                    ),
                    /* @__PURE__ */ g.jsx(Nd, { items: [K], onReset: () => xt((p) => Pd(p, [K.id])) }),
                    /* @__PURE__ */ g.jsx(Bw, { source: mg }),
                    K.recipe.kind === "text" && K.recipe.legendGenerated && /* @__PURE__ */ g.jsx(
                      $w,
                      {
                        date: K.recipe.legendGenerated,
                        onRegenerate: () => {
                          const p = Bd($t.items.filter((x) => x.templateId !== K.id), Un, 0, void 0, fc());
                          jt((x) => x.kind === "text" && p ? { ...x, text: p.recipe.text, legendGenerated: Yh() } : x);
                        }
                      }
                    ),
                    _n(K) ? /* @__PURE__ */ g.jsx(u0, { owner: ((p) => p ? He(p, Mt, h) : "")(X.items.find(({ id: p }) => p === K.recipe.letterFor)), style: ru(X), onChange: (p) => xt((x) => wu(x, p)) }) : K.recipe.kind === "text" ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Text"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            value: K.recipe.rich ? Pf(K.recipe) : K.recipe.text,
                            readOnly: K.recipe.rich,
                            onChange: (p) => jt(
                              (x) => x.kind === "text" ? { ...x, text: p.target.value } : x
                            )
                          }
                        )
                      ] }),
                      K.recipe.rich && /* @__PURE__ */ g.jsx(rC, {}),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Reads from"),
                        /* @__PURE__ */ g.jsxs(
                          "select",
                          {
                            "aria-label": y("Reads from"),
                            value: K.recipe.readsFrom ?? "",
                            onChange: (p) => jt((x) => {
                              if (x.kind !== "text") return x;
                              const D = { ...x };
                              return p.target.value ? D.readsFrom = p.target.value : delete D.readsFrom, D;
                            }),
                            children: [
                              /* @__PURE__ */ g.jsx("option", { value: "", children: y("Nothing: plain text") }),
                              X.items.filter((p) => p.recipe.kind !== "text").map((p) => /* @__PURE__ */ g.jsx("option", { value: p.id, children: He(p, Mt, h) }, p.id))
                            ]
                          }
                        )
                      ] }),
                      K.recipe.readsFrom && /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("The placeholders read that plot: {list}. On an iterated sheet they follow it from tile to tile.", { list: No }) })
                    ] }) : K.recipe.kind === "figure" ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                      /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("An Illustration figure, drawn here as it is there. To change it, edit it on the Illustration tab and put it back with the button below.") }),
                      /* @__PURE__ */ g.jsx(
                        aw,
                        {
                          recipe: K.recipe,
                          files: a,
                          state: h,
                          columnLevels: c,
                          onChange: (p) => jt((x) => x.kind === "figure" ? { ...x, page: p } : x)
                        }
                      ),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline gl-layout-title-field", children: [
                        y("Title"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            placeholder: He(K, Mt, h),
                            value: K.recipe.title ?? "",
                            onChange: (p) => jt((x) => x.kind === "figure" ? { ...x, title: p.target.value } : x)
                          }
                        )
                      ] }),
                      S && /* @__PURE__ */ g.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          title: y("Load this figure into the Illustration tab"),
                          onClick: () => S(structuredClone(K.recipe.illustration)),
                          children: y("Edit in Illustration")
                        }
                      ),
                      /* @__PURE__ */ g.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          disabled: !(w != null && w.figure),
                          title: y("Take the Illustration tab's current figure in place of this one"),
                          onClick: () => jt(
                            (p) => p.kind === "figure" && w ? { ...p, illustration: structuredClone(w) } : p
                          ),
                          children: y("Replace with the current Illustration figure")
                        }
                      )
                    ] }) : K.recipe.kind === "shape" ? /* @__PURE__ */ g.jsx(Xd, { shapes: [K.recipe], onChange: dc }) : K.recipe.kind === "image" ? /* @__PURE__ */ g.jsx(GS, { recipe: K.recipe, onReplace: (p) => Mg(p, K.id) }) : K.recipe.kind === "cellpanel" ? /* @__PURE__ */ g.jsx(
                      v1,
                      {
                        recipe: K.recipe,
                        onChange: (p) => jt((x) => x.kind === "cellpanel" ? p : x)
                      }
                    ) : K.recipe.kind === "imagewall" ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                      /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("The cells as the Images tab showed them when the wall was added; their images are drawn from the file's waveform file.") }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline gl-layout-title-field", children: [
                        y("Title"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            placeholder: K.recipe.populationName,
                            value: K.recipe.title ?? "",
                            onChange: (p) => jt((x) => x.kind === "imagewall" ? { ...x, title: p.target.value } : x)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Tile size"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "number",
                            min: 16,
                            max: 200,
                            value: K.recipe.tile,
                            onChange: (p) => jt((x) => x.kind === "imagewall" ? { ...x, tile: Math.max(16, Math.min(200, Math.round(Number(p.target.value) || 56))) } : x)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Columns"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "number",
                            min: 1,
                            max: 24,
                            value: K.recipe.columns,
                            onChange: (p) => jt((x) => x.kind === "imagewall" ? { ...x, columns: Math.max(1, Math.min(24, Math.round(Number(p.target.value) || 8))) } : x)
                          }
                        )
                      ] })
                    ] }) : K.recipe.kind === "proportions" ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                      /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("A Plotting chart, drawn here as it is there. To change it, edit it on the Plotting tab and put it back with the button below.") }),
                      /* @__PURE__ */ g.jsx(
                        em,
                        {
                          recipe: (Kt == null ? void 0 : Kt.recipe.kind) === "proportions" ? Kt.recipe : K.recipe,
                          samples: a,
                          state: h,
                          metadataById: Je,
                          divisionProfiles: k,
                          dataRevision: T
                        }
                      ),
                      /* @__PURE__ */ g.jsx(
                        ow,
                        {
                          recipe: K.recipe,
                          samples: a,
                          state: h,
                          metadataById: Je,
                          divisionProfiles: k,
                          dataRevision: T,
                          metadataLevels: c,
                          onChange: (p) => jt((x) => {
                            if (x.kind !== "proportions") return x;
                            const { panel: D, ...O } = x;
                            return p ? { ...O, panel: p } : O;
                          })
                        }
                      ),
                      K.recipe.panel && ct.mode !== "off" && ct.mode !== "populations" && /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: ct.mode === "metadata" ? y("Drawn once per value of {column}, from that value's files; unticked, it shows its own files on every page", { column: ct.column ?? "" }) : y("Drawn once per file of the iteration, from that file; unticked, it shows its own files on every page"), children: [
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K.recipe.iterated === !0,
                            onChange: (p) => jt((x) => x.kind === "proportions" ? { ...x, iterated: p.target.checked } : x)
                          }
                        ),
                        y("Follows the iteration")
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: y("The sheet's style: drawn at the frame's size with the sheet's tick, axis, title and legend sizes. The chart's own: its Plotting sizes, scaled to fit the frame."), children: [
                        y("Text size"),
                        /* @__PURE__ */ g.jsxs(
                          "select",
                          {
                            value: K.recipe.textSize === "sheet" ? "sheet" : "chart",
                            onChange: (p) => jt((x) => x.kind === "proportions" ? { ...x, textSize: p.target.value === "sheet" ? "sheet" : "chart" } : x),
                            children: [
                              /* @__PURE__ */ g.jsx("option", { value: "sheet", children: y("sheet style") }),
                              /* @__PURE__ */ g.jsx("option", { value: "chart", children: y("chart's own (scaled)") })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline gl-layout-title-field", children: [
                        y("Title"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            placeholder: He(K, Mt, h),
                            value: K.recipe.title ?? "",
                            onChange: (p) => jt((x) => x.kind === "proportions" ? { ...x, title: p.target.value } : x)
                          }
                        )
                      ] }),
                      E && /* @__PURE__ */ g.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          title: y("Open this chart's settings in the Plotting tab as a new chart"),
                          onClick: () => {
                            var p;
                            return E(structuredClone(K.recipe.settings), ((p = K.name) == null ? void 0 : p.trim()) || He(K, Mt, h));
                          },
                          children: y("Edit in Plotting")
                        }
                      ),
                      /* @__PURE__ */ g.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          disabled: !C,
                          title: y("Take the Plotting tab's current chart in place of this one"),
                          onClick: () => {
                            const p = C == null ? void 0 : C();
                            p && jt((x) => x.kind === "proportions" ? { ...x, settings: p } : x);
                          },
                          children: y("Replace with the current Plotting chart")
                        }
                      )
                    ] }) : K.recipe.kind === "chart" ? /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Population"),
                        /* @__PURE__ */ g.jsx(
                          "select",
                          {
                            value: K.recipe.populationId,
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, populationId: p.target.value } : x),
                            children: jo.map(({ popId: p, depth: x }) => {
                              var D;
                              return /* @__PURE__ */ g.jsxs("option", { value: p, children: [
                                " ".repeat(x * 2),
                                ((D = Yt == null ? void 0 : Yt.tree.populations[p]) == null ? void 0 : D.name) ?? p
                              ] }, p);
                            })
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Statistic"),
                        /* @__PURE__ */ g.jsxs(
                          "select",
                          {
                            value: K.recipe.statistic,
                            onChange: (p) => jt((x) => {
                              var $;
                              if (x.kind !== "chart") return x;
                              const D = p.target.value, O = D === "median" && !x.channel ? ($ = Yt == null ? void 0 : Yt.sample.channels[0]) == null ? void 0 : $.key : x.channel;
                              return { ...x, statistic: D, ...O ? { channel: O } : {} };
                            }),
                            children: [
                              /* @__PURE__ */ g.jsx("option", { value: "percent_of_parent", children: y("% of parent") }),
                              /* @__PURE__ */ g.jsx("option", { value: "percent_of_total", children: y("% of total") }),
                              /* @__PURE__ */ g.jsx("option", { value: "count", children: y("Events") }),
                              /* @__PURE__ */ g.jsx("option", { value: "median", children: y("Median of a channel") })
                            ]
                          }
                        )
                      ] }),
                      K.recipe.statistic === "median" && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Channel"),
                        /* @__PURE__ */ g.jsx(
                          "select",
                          {
                            value: K.recipe.channel ?? "",
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, channel: p.target.value } : x),
                            children: ((Yt == null ? void 0 : Yt.sample.channels) ?? []).map((p) => /* @__PURE__ */ g.jsx("option", { value: p.key, children: (Yt == null ? void 0 : Yt.sample.labelForKey(p.key)) ?? p.key }, p.key))
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Files"),
                        /* @__PURE__ */ g.jsxs(
                          "select",
                          {
                            value: K.recipe.files,
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, files: p.target.value === "all" ? "all" : "checked" } : x),
                            children: [
                              /* @__PURE__ */ g.jsx("option", { value: "checked", children: y("Checked files") }),
                              /* @__PURE__ */ g.jsx("option", { value: "all", children: y("All files") })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Group by"),
                        /* @__PURE__ */ g.jsxs(
                          "select",
                          {
                            value: K.recipe.groupBy,
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, groupBy: p.target.value } : x),
                            children: [
                              /* @__PURE__ */ g.jsx("option", { value: "", children: y("Each file") }),
                              l.map((p) => /* @__PURE__ */ g.jsx("option", { value: p, children: p }, p))
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Chart"),
                        /* @__PURE__ */ g.jsxs(
                          "select",
                          {
                            value: K.recipe.chartType,
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, chartType: p.target.value } : x),
                            children: [
                              /* @__PURE__ */ g.jsx("option", { value: "bars", children: y("Bars (mean ± SD)") }),
                              /* @__PURE__ */ g.jsx("option", { value: "dots", children: y("Points with the mean") }),
                              /* @__PURE__ */ g.jsx("option", { value: "box", children: y("Boxes (median, quartiles)") })
                            ]
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K.recipe.showPoints,
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, showPoints: p.target.checked } : x)
                          }
                        ),
                        y("Show each file as a point")
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: y("Wilcoxon rank-sum between two groups, Kruskal–Wallis among more; every group needs two files"), children: [
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K.recipe.test,
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, test: p.target.checked } : x)
                          }
                        ),
                        y("Test between groups")
                      ] }),
                      be && (be.missing.length > 0 || be.noChannel.length > 0 || be.notAvailable.length > 0) && /* @__PURE__ */ g.jsxs("p", { className: "gl-hint gl-layout-warning", children: [
                        be.missing.length > 0 && y("No point for {files}: the population is not on these files.", { files: be.missing.join(", ") }),
                        be.missing.length > 0 && be.noChannel.length > 0 && " ",
                        be.noChannel.length > 0 && y("No point for {files}: the channel is not on these files.", { files: be.noChannel.join(", ") }),
                        (be.missing.length > 0 || be.noChannel.length > 0) && be.notAvailable.length > 0 && " ",
                        be.notAvailable.length > 0 && y("No point for {files}: the value is not available there (a percentage of no events, or a gate on a channel the file lacks).", { files: be.notAvailable.join(", ") })
                      ] }),
                      (be == null ? void 0 : be.unassigned) && /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y(K.recipe.test ? "Files without a value in the column are drawn as Unassigned and left out of the test." : "Files without a value in the column are drawn as Unassigned.") }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline gl-layout-title-field", children: [
                        y("Title"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            placeholder: He(K, Mt, h),
                            value: K.recipe.title ?? "",
                            onChange: (p) => jt((x) => x.kind === "chart" ? { ...x, title: p.target.value } : x)
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          disabled: !Yt,
                          title: y("Replace this chart with a Plotting chart of the same files, population, statistic, grouping, plot type and test, in the same frame"),
                          onClick: () => {
                            const p = Yt;
                            p && jt(
                              (x) => x.kind === "chart" ? Bh(x, p.tree, { all: a.map((D) => D.id), checked: i }, cc(x)) : x
                            );
                          },
                          children: y("Convert to a Plotting chart")
                        }
                      )
                    ] }) : /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                      !ma(K.recipe) && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("FCS"),
                        /* @__PURE__ */ g.jsx(
                          "select",
                          {
                            value: K.recipe.sampleId,
                            onChange: (p) => jt((x) => {
                              if (x.kind === "text" || x.kind === "figure" || x.kind === "proportions" || x.kind === "imagewall" || x.kind === "cellpanel" || x.kind === "shape" || x.kind === "image") return x;
                              const D = Mt.find(
                                ($) => $.id === p.target.value
                              );
                              if (!D) return x;
                              const O = Yt && Po(
                                {
                                  hierarchyId: Yt.tree.id,
                                  populationId: x.populationId
                                },
                                D.tree,
                                sr(h)
                              );
                              return {
                                ...x,
                                sampleId: D.id,
                                populationId: (O == null ? void 0 : O.id) ?? D.tree.root_population_id ?? ""
                              };
                            }),
                            children: Mt.map((p) => /* @__PURE__ */ g.jsx("option", { value: p.id, children: p.name }, p.id))
                          }
                        )
                      ] }),
                      (K.recipe.kind === "biplot" || K.recipe.kind === "histogram") && /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: y("Draw the events of several files on this plot, as the Gating tab pools the checked files; a gate is drawn where every pooled file has it alike, with the pooled percentage"), children: [
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: !!K.recipe.pool,
                            onChange: (p) => {
                              if (!p.target.checked) {
                                So(null);
                                return;
                              }
                              const x = K.recipe.kind === "biplot" || K.recipe.kind === "histogram" ? K.recipe.sampleId : "";
                              So(i.includes(x) ? i : [x]);
                            }
                          }
                        ),
                        y("Pool files")
                      ] }),
                      (K.recipe.kind === "biplot" || K.recipe.kind === "histogram") && K.recipe.pool && /* @__PURE__ */ g.jsx(
                        jC,
                        {
                          files: a,
                          pool: K.recipe.pool.sampleIds,
                          checkedSampleIds: i,
                          groups: o,
                          fileGroups: s,
                          report: jg,
                          onChange: So
                        }
                      ),
                      (K.recipe.kind === "biplot" || K.recipe.kind === "histogram") && Yt && (((Ic = K.recipe.populationIds) == null ? void 0 : Ic.length) ?? 0) > 1 ? (
                        // An overlay is edited as its populations; down to one, it is a plot of that one.
                        /* @__PURE__ */ g.jsx(
                          RC,
                          {
                            populations: jo,
                            tree: Yt.tree,
                            chosen: new Set((K.recipe.populationIds ?? []).map((p) => sn(p, Yt.tree, $e).id)),
                            onChange: (p) => jt((x) => {
                              if (x.kind !== "biplot" && x.kind !== "histogram") return x;
                              if (p.length > 1) return { ...x, populationId: p[0], populationIds: p };
                              const { populationIds: D, ...O } = x;
                              return { ...O, populationId: p[0] };
                            })
                          }
                        )
                      ) : /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Population"),
                        /* @__PURE__ */ g.jsx(
                          "select",
                          {
                            value: K.recipe.populationId,
                            onChange: (p) => jt(
                              (x) => x.kind === "text" ? x : {
                                ...x,
                                populationId: p.target.value
                              }
                            ),
                            children: jo.map(({ popId: p, depth: x }) => {
                              var D;
                              return /* @__PURE__ */ g.jsxs("option", { value: p, children: [
                                " ".repeat(x * 2),
                                ((D = Yt == null ? void 0 : Yt.tree.populations[p]) == null ? void 0 : D.name) ?? p
                              ] }, p);
                            })
                          }
                        )
                      ] }),
                      K.recipe.kind !== "strategy" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                        /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                          "X",
                          /* @__PURE__ */ g.jsx(
                            au,
                            {
                              label: y("X channel"),
                              value: K.recipe.xChannel,
                              options: jc,
                              onChange: (p) => jt(
                                (x) => x.kind === "biplot" || x.kind === "histogram" ? { ...x, xChannel: p } : x
                              )
                            }
                          )
                        ] }),
                        K.recipe.kind === "biplot" && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                          "Y",
                          /* @__PURE__ */ g.jsx(
                            au,
                            {
                              label: y("Y channel"),
                              value: K.recipe.yChannel ?? "",
                              options: jc,
                              onChange: (p) => jt(
                                (x) => x.kind === "biplot" ? { ...x, yChannel: p } : x
                              )
                            }
                          )
                        ] })
                      ] }),
                      K.recipe.kind === "strategy" && ((Nc = K.recipe.populationIds) == null ? void 0 : Nc.length) && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                        /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("{count} populations; the grid follows the live gates", { count: K.recipe.populationIds.length }) }),
                        /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: y("Tree: a column per depth and a row per leaf. Wrapped: the tree walked depth first and wrapped into rows of the columns beside."), children: [
                          y("Layout"),
                          /* @__PURE__ */ g.jsxs(
                            "select",
                            {
                              value: K.recipe.layout ?? "tree",
                              onChange: (p) => jt((x) => x.kind === "strategy" ? { ...x, layout: p.target.value === "flow" ? "flow" : "tree" } : x),
                              children: [
                                /* @__PURE__ */ g.jsx("option", { value: "tree", children: y("Tree") }),
                                /* @__PURE__ */ g.jsx("option", { value: "flow", children: y("Wrapped") })
                              ]
                            }
                          )
                        ] }),
                        (K.recipe.layout ?? "tree") === "flow" && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                          y("Columns"),
                          /* @__PURE__ */ g.jsx(ce, { min: 1, max: 24, integer: !0, value: K.recipe.columns ?? 4, onCommit: (p) => jt((x) => x.kind === "strategy" ? { ...x, columns: p } : x) })
                        ] }),
                        /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: y("An arrow from each gate to the panel of the population it makes, through the gutters"), children: [
                          /* @__PURE__ */ g.jsx(
                            "input",
                            {
                              type: "checkbox",
                              checked: K.recipe.showArrows !== !1,
                              onChange: (p) => jt((x) => x.kind === "strategy" ? { ...x, showArrows: p.target.checked } : x)
                            }
                          ),
                          y("Arrows")
                        ] }),
                        K.recipe.showArrows !== !1 && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                          /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: y("The arrows' colour; unticked, each takes its gate's"), children: [
                            /* @__PURE__ */ g.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: !!K.recipe.arrowColor,
                                onChange: (p) => jt((x) => x.kind === "strategy" ? { ...x, arrowColor: p.target.checked ? "#444444" : void 0 } : x)
                              }
                            ),
                            y("One colour"),
                            K.recipe.arrowColor && /* @__PURE__ */ g.jsx(
                              "input",
                              {
                                type: "color",
                                value: K.recipe.arrowColor,
                                onChange: (p) => jt((x) => x.kind === "strategy" ? { ...x, arrowColor: p.target.value } : x)
                              }
                            )
                          ] }),
                          /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", title: y("Where an arrow leaves its panel: level with the gate's label, or with the centre of the gate itself"), children: [
                            y("Arrows from"),
                            /* @__PURE__ */ g.jsxs(
                              "select",
                              {
                                value: K.recipe.arrowAnchor ?? "label",
                                onChange: (p) => jt((x) => x.kind === "strategy" ? { ...x, arrowAnchor: p.target.value === "gate" ? "gate" : void 0 } : x),
                                children: [
                                  /* @__PURE__ */ g.jsx("option", { value: "label", children: y("Gate label") }),
                                  /* @__PURE__ */ g.jsx("option", { value: "gate", children: y("Gate centre") })
                                ]
                              }
                            )
                          ] }),
                          /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                            y("Arrow width"),
                            /* @__PURE__ */ g.jsx(ce, { min: 0.5, max: 6, step: 0.25, value: K.recipe.arrowWidth ?? 1.5, onCommit: (p) => jt((x) => x.kind === "strategy" ? { ...x, arrowWidth: p } : x) })
                          ] })
                        ] })
                      ] }),
                      K.recipe.kind === "strategy" && !((Oc = K.recipe.populationIds) != null && Oc.length) && /* @__PURE__ */ g.jsxs("label", { className: "gl-check", children: [
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K.recipe.fullPath,
                            onChange: (p) => jt(
                              (x) => x.kind === "strategy" ? {
                                ...x,
                                fullPath: p.target.checked
                              } : x
                            )
                          }
                        ),
                        y("Full path from root")
                      ] }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                        y("Display"),
                        /* @__PURE__ */ g.jsxs(
                          "select",
                          {
                            value: K.recipe.displayMode,
                            onChange: (p) => jt(
                              (x) => x.kind === "text" ? x : {
                                ...x,
                                displayMode: p.target.value
                              }
                            ),
                            children: [
                              /* @__PURE__ */ g.jsx("option", { value: "pseudocolor", children: y("Pseudocolor") }),
                              /* @__PURE__ */ g.jsx("option", { value: "scatter", children: y("Scatter") }),
                              /* @__PURE__ */ g.jsx("option", { value: "contour", children: y("Contour") })
                            ]
                          }
                        )
                      ] }),
                      ct.mode !== "off" && /* @__PURE__ */ g.jsxs("label", { className: "gl-check", title: ct.mode === "populations" ? y("Drawn once per population of the iteration, for that population; unticked, it shows its own population on every page") : ct.mode === "metadata" ? y("Drawn once per value of {column}, pooling that value's files; unticked, it shows its own files on every page", { column: ct.column ?? "" }) : y("Drawn once per file of the iteration, for that file; unticked, it shows this file on every page"), children: [
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            type: "checkbox",
                            checked: K.recipe.iterated === !0,
                            onChange: (p) => jt(
                              (x) => x.kind === "text" ? x : { ...x, iterated: p.target.checked }
                            )
                          }
                        ),
                        y("Follows the iteration")
                      ] }),
                      mc && /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: mc }),
                      /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline gl-layout-title-field", title: y("Empty: the sheet's title template, under Style. Placeholders: {list}", { list: No }), children: [
                        y("Title"),
                        /* @__PURE__ */ g.jsx(
                          "input",
                          {
                            placeholder: bg || He(K, Mt, h),
                            value: K.recipe.title ?? "",
                            onChange: (p) => jt(
                              (x) => x.kind === "text" || x.kind === "shape" || x.kind === "image" ? x : { ...x, title: p.target.value }
                            )
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsxs("details", { className: "gl-layout-item-style", children: [
                        /* @__PURE__ */ g.jsxs(xa, { children: [
                          y("Style"),
                          Object.keys(K.recipe.style ?? {}).length > 0 ? ` · ${y("Own style")}` : ""
                        ] }),
                        /* @__PURE__ */ g.jsx(
                          is,
                          {
                            effective: Tn(X, K.recipe, I),
                            own: K.recipe.style ?? {},
                            omit: af,
                            onChange: (p) => jt(
                              (x) => ee(x) ? { ...x, style: Ao({ ...x.style, ...p }) } : x
                            )
                          }
                        ),
                        Object.keys(K.recipe.style ?? {}).length > 0 && /* @__PURE__ */ g.jsx(
                          "button",
                          {
                            type: "button",
                            className: "gl-mini-btn",
                            title: y("Drop this item's own values; it then follows the sheet's style"),
                            onClick: () => jt((p) => {
                              if (!ee(p)) return p;
                              const { style: x, ...D } = p;
                              return D;
                            }),
                            children: y("Follow the sheet")
                          }
                        )
                      ] }),
                      /* @__PURE__ */ g.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          onClick: () => R(
                            K.recipe
                          ),
                          children: y("Open in Gating")
                        }
                      )
                    ] })
                  ]
                }
              )
            ] }),
            Tt === "page" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
              /* @__PURE__ */ g.jsx("h3", { children: y("Page") }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Size"),
                /* @__PURE__ */ g.jsxs(
                  "select",
                  {
                    value: X.page.preset,
                    onChange: (p) => Qn(rm(p.target.value, X.page.orientation, X.page)),
                    children: [
                      Object.entries(nm).map(([p, x]) => /* @__PURE__ */ g.jsx("option", { value: p, children: x.label }, p)),
                      /* @__PURE__ */ g.jsx("option", { value: "custom", children: y("Custom") })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Orientation"),
                /* @__PURE__ */ g.jsxs(
                  "select",
                  {
                    value: X.page.orientation,
                    onChange: (p) => Qn({ ...X.page, orientation: p.target.value }),
                    children: [
                      /* @__PURE__ */ g.jsx("option", { value: "portrait", children: y("Portrait") }),
                      /* @__PURE__ */ g.jsx("option", { value: "landscape", children: y("Landscape") })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsx("div", { className: "gl-layout-dimensions", children: ["width", "height"].map((p) => /* @__PURE__ */ g.jsxs("label", { children: [
                y(p === "width" ? "Width (mm)" : "Height (mm)"),
                /* @__PURE__ */ g.jsx(
                  ce,
                  {
                    min: 40,
                    max: 2e3,
                    step: 1,
                    "aria-label": y(p === "width" ? "Width (mm)" : "Height (mm)"),
                    value: uf(X.page)[p === "width" ? "widthMm" : "heightMm"],
                    onCommit: (x) => {
                      const D = X.page.orientation === "landscape", O = p === "width" == !D ? "widthMm" : "heightMm";
                      Qn({ ...X.page, preset: "custom", [O]: x });
                    }
                  }
                )
              ] }, p)) }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Margin (mm)"),
                /* @__PURE__ */ g.jsx(
                  ce,
                  {
                    min: 0,
                    max: am(X.page),
                    step: 1,
                    value: X.page.marginMm,
                    onCommit: (p) => Qn({ ...X.page, marginMm: p })
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-dimensions", children: [
                /* @__PURE__ */ g.jsxs("label", { children: [
                  y("Pages across"),
                  /* @__PURE__ */ g.jsx(ce, { min: 1, max: iu, step: 1, integer: !0, "aria-label": y("Pages across"), value: X.page.columns, onCommit: (p) => Qn({ ...X.page, columns: p }) })
                ] }),
                /* @__PURE__ */ g.jsxs("label", { children: [
                  y("Pages down"),
                  /* @__PURE__ */ g.jsx(ce, { min: 1, max: iu, step: 1, integer: !0, "aria-label": y("Pages down"), value: X.page.rows, onCommit: (p) => Qn({ ...X.page, rows: p }) })
                ] })
              ] }),
              mr > 0 && /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-export-warning", role: "alert", children: [
                /* @__PURE__ */ g.jsx("span", { children: mr === 1 ? y("1 item lies partly or wholly outside the sheet's pages. An export writes the pages only, so it would be cut off or left out.") : y("{count} items lie partly or wholly outside the sheet's pages. An export writes the pages only, so they would be cut off or left out.", { count: mr }) }),
                /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => xt(Su), title: y("Add rows and columns of pages until every item is on one; no item moves"), children: y("Add pages to hold them") })
              ] }),
              /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-item-actions", children: [
                /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: Lg, disabled: !X.items.length, title: y("Make the page a custom size that holds every item inside the margin, as one page"), children: y("Fit page to content") }),
                /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: zg, disabled: !X.items.length, title: Bt.length ? y("Scale and centre the selected items to fill the page they are on, inside its margin; items selected on several pages are each fitted to their own page") : y("Scale and centre the items on each page to fill that page inside its margin; select items to fit those alone"), children: Bt.length ? y("Fit selection to page") : y("Fit content to page") }),
                /* @__PURE__ */ g.jsx(_S, { count: ((Ac = X.guides) == null ? void 0 : Ac.length) ?? 0, onClear: () => xt(wS) })
              ] })
            ] }),
            Tt === "export" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
              /* @__PURE__ */ g.jsx("h3", { children: y("Export") }),
              /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: X.page.columns * X.page.rows === 1 ? y("This sheet is one page.") : y("This sheet is {count} pages: {columns} across and {rows} down.", { count: X.page.columns * X.page.rows, columns: X.page.columns, rows: X.page.rows }) }),
              mr > 0 && /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-export-warning", role: "alert", children: [
                /* @__PURE__ */ g.jsx("span", { children: mr === 1 ? y("1 item lies partly or wholly outside the sheet's pages. An export writes the pages only, so it would be cut off or left out.") : y("{count} items lie partly or wholly outside the sheet's pages. An export writes the pages only, so they would be cut off or left out.", { count: mr }) }),
                /* @__PURE__ */ g.jsx("button", { type: "button", className: "gl-mini-btn", onClick: () => xt(Su), title: y("Add rows and columns of pages until every item is on one; no item moves"), children: y("Add pages to hold them") })
              ] }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Format"),
                /* @__PURE__ */ g.jsxs("select", { value: Ne, onChange: (p) => Se(p.target.value), children: [
                  /* @__PURE__ */ g.jsx("option", { value: "pdf", children: y("PDF · the page at its size") }),
                  /* @__PURE__ */ g.jsx("option", { value: "svg", children: y("SVG · vector axes, gates and text") }),
                  /* @__PURE__ */ g.jsx("option", { value: "png", children: y("PNG") })
                ] })
              ] }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Resolution (dpi)"),
                /* @__PURE__ */ g.jsx(
                  ce,
                  {
                    min: 72,
                    max: 1200,
                    step: 1,
                    integer: !0,
                    value: X.page.dpi,
                    onCommit: (p) => Qn({ ...X.page, dpi: p })
                  }
                )
              ] }),
              /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("As one image (a PNG, or a PDF page the writer cannot take as vector art), a page of this size can be drawn at {dpi} dpi at most; a higher resolution is lowered to it.", { dpi: el(ir(X.page).width, ir(X.page).height) }) }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                /* @__PURE__ */ g.jsx("input", { type: "checkbox", checked: Oe, onChange: (p) => fe(p.target.checked) }),
                y("Crop to content")
              ] }),
              Oe && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Padding (mm)"),
                /* @__PURE__ */ g.jsx(ce, { min: 0, max: 50, step: 0.5, "aria-label": y("Padding (mm)"), value: fn, onCommit: Be })
              ] }),
              /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => void _c(), disabled: ge || !X.items.length, children: y(ge ? "Exporting…" : "Export sheet") }),
              /* @__PURE__ */ g.jsx("button", { className: "gl-mini-btn", type: "button", onClick: () => void Ja.exportAll(), disabled: ge || !Ja.canExport, title: y("Write every sheet that has items: as PDF one file with each sheet's pages in sheet order; as SVG or PNG one zip with a folder per sheet"), children: Ja.progress ? y("Sheet {n} of {count}", Ja.progress) : y("Export all sheets") }),
              /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y(Oe ? "The export is cut down to the items on each page plus the padding, so a figure comes out without the paper around it; a grid of pages is written as one PDF page each, or one SVG or PNG file each in a zip. The data layer is drawn at the resolution above." : "The export is the page at its physical size; a grid of pages is written as one PDF page each, or one SVG or PNG file each in a zip. The data layer is drawn at the resolution above and anything beyond the pages is cut off.") })
            ] }),
            Tt === "iterate" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
              /* @__PURE__ */ g.jsx("h3", { children: y("Iterate") }),
              /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("Iteration is being retired from Layout. Pages per file or group are now made in Illustration or Plotting and sent here with “Every page, one sheet each”. This sheet keeps working as it is.") }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Draw the sheet"),
                /* @__PURE__ */ g.jsxs(
                  "select",
                  {
                    value: ct.mode,
                    onChange: (p) => {
                      const x = p.target.value;
                      if (x === "metadata") {
                        const D = ct.column && l.includes(ct.column) ? ct.column : l[0] ?? "";
                        vn({ ...ct, mode: "metadata", column: D, source: ct.source.kind === "metadata" ? { kind: "checked" } : ct.source });
                        return;
                      }
                      vn({ ...ct, mode: x === "files" ? "files" : x === "populations" ? "populations" : "off" });
                    },
                    children: [
                      /* @__PURE__ */ g.jsx("option", { value: "off", children: y("Once") }),
                      /* @__PURE__ */ g.jsx("option", { value: "files", children: y("Once per file") }),
                      /* @__PURE__ */ g.jsx("option", { value: "populations", children: y("Once per population") }),
                      /* @__PURE__ */ g.jsx("option", { value: "metadata", disabled: !l.length, children: y("Once per value of a metadata column") })
                    ]
                  }
                )
              ] }),
              ct.mode === "metadata" && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Column"),
                /* @__PURE__ */ g.jsx("select", { value: ct.column ?? "", onChange: (p) => vn({ ...ct, column: p.target.value }), children: l.map((p) => /* @__PURE__ */ g.jsx("option", { value: p, children: p }, p)) })
              ] }),
              ct.mode !== "off" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                ct.mode === "populations" && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                  y("Populations"),
                  /* @__PURE__ */ g.jsxs(
                    "select",
                    {
                      value: ((Lc = ct.populations) == null ? void 0 : Lc.kind) === "branch" ? ct.populations.populationId : "all",
                      onChange: (p) => vn({
                        ...ct,
                        populations: p.target.value === "all" ? { kind: "all" } : { kind: "branch", populationId: p.target.value }
                      }),
                      children: [
                        /* @__PURE__ */ g.jsx("option", { value: "all", children: y("All in the tree") }),
                        (xe ? ai(xe.tree.populations, xe.tree.root_population_id ?? "") : []).filter(({ popId: p }) => p !== (xe == null ? void 0 : xe.tree.root_population_id)).map(({ popId: p, depth: x }) => {
                          var D;
                          return /* @__PURE__ */ g.jsxs("option", { value: p, children: [
                            " ".repeat(x * 2),
                            y("Under {name}", { name: ((D = xe == null ? void 0 : xe.tree.populations[p]) == null ? void 0 : D.name) ?? p })
                          ] }, p);
                        })
                      ]
                    }
                  )
                ] }),
                (ct.mode === "files" || ct.mode === "metadata") && /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                  y("Files"),
                  /* @__PURE__ */ g.jsxs("select", { value: $g, onChange: (p) => vn({ ...ct, source: Wg(p.target.value) }), children: [
                    /* @__PURE__ */ g.jsx("option", { value: "checked", children: y("Checked files") }),
                    /* @__PURE__ */ g.jsx("option", { value: "all", children: y("All files") }),
                    o.map((p) => /* @__PURE__ */ g.jsx("option", { value: `group:${p.id}`, children: y("Group {name}", { name: p.name }) }, p.id)),
                    ct.mode === "files" && l.flatMap(
                      (p) => Gg(p).map((x) => /* @__PURE__ */ g.jsxs("option", { value: `meta:${p}=${x}`, children: [
                        p,
                        " = ",
                        x
                      ] }, `${p}=${x}`))
                    )
                  ] })
                ] }),
                /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                  y("Arrangement"),
                  /* @__PURE__ */ g.jsxs(
                    "select",
                    {
                      value: ct.arrangement.kind,
                      onChange: (p) => vn({
                        ...ct,
                        // Tiles start at as many as fit the paper, so none is cut off by default.
                        arrangement: p.target.value === "tiles" ? { kind: "tiles", ...ou(X, 24), order: "row-major", gap: 24 } : { kind: "page-per-unit" }
                      }),
                      children: [
                        /* @__PURE__ */ g.jsx("option", { value: "page-per-unit", children: ct.mode === "populations" ? y("One page per population") : ct.mode === "metadata" ? y("One page per value") : y("One page per file") }),
                        /* @__PURE__ */ g.jsx("option", { value: "tiles", children: y("Tiles on each page") })
                      ]
                    }
                  )
                ] }),
                ct.arrangement.kind === "tiles" && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
                  /* @__PURE__ */ g.jsx("div", { className: "gl-layout-dimensions", children: ["columns", "rows"].map((p) => /* @__PURE__ */ g.jsxs("label", { children: [
                    y(p === "columns" ? "Tiles across" : "Tiles down"),
                    /* @__PURE__ */ g.jsx(
                      ce,
                      {
                        min: 1,
                        max: 12,
                        step: 1,
                        integer: !0,
                        "aria-label": y(p === "columns" ? "Tiles across" : "Tiles down"),
                        value: ct.arrangement.kind === "tiles" ? ct.arrangement[p] : 1,
                        onCommit: (x) => {
                          ct.arrangement.kind === "tiles" && vn({ ...ct, arrangement: { ...ct.arrangement, [p]: x } });
                        }
                      }
                    )
                  ] }, p)) }),
                  /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                    y("Order"),
                    /* @__PURE__ */ g.jsxs(
                      "select",
                      {
                        value: ct.arrangement.order,
                        onChange: (p) => ct.arrangement.kind === "tiles" && vn({ ...ct, arrangement: { ...ct.arrangement, order: p.target.value === "column-major" ? "column-major" : "row-major" } }),
                        children: [
                          /* @__PURE__ */ g.jsx("option", { value: "row-major", children: y("Across, then down") }),
                          /* @__PURE__ */ g.jsx("option", { value: "column-major", children: y("Down, then across") })
                        ]
                      }
                    )
                  ] }),
                  (() => {
                    const p = im($t.items, X);
                    if (!p || ct.arrangement.kind !== "tiles") return null;
                    const x = ou(X, ct.arrangement.gap);
                    return /* @__PURE__ */ g.jsxs("p", { className: "gl-hint gl-layout-warning", role: "status", children: [
                      y("{n} of {m} items on this page reach beyond the paper; the export cuts them off. {across} across × {down} down fit.", { n: p, m: $t.items.length, across: x.columns, down: x.rows }),
                      " ",
                      /* @__PURE__ */ g.jsx(
                        "button",
                        {
                          type: "button",
                          className: "gl-mini-btn",
                          onClick: () => ct.arrangement.kind === "tiles" && vn({ ...ct, arrangement: { ...ct.arrangement, ...x } }),
                          children: y("Fit the tiles to the page")
                        }
                      )
                    ] });
                  })(),
                  /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                    y("Gap between tiles (px)"),
                    /* @__PURE__ */ g.jsx(
                      ce,
                      {
                        min: 0,
                        max: 400,
                        step: 1,
                        integer: !0,
                        value: ct.arrangement.gap,
                        onCommit: (p) => {
                          ct.arrangement.kind === "tiles" && vn({ ...ct, arrangement: { ...ct.arrangement, gap: p } });
                        }
                      }
                    )
                  ] })
                ] }),
                We.length === 0 && /* @__PURE__ */ g.jsx("p", { className: "gl-hint gl-layout-warning", role: "status", children: ct.mode === "populations" ? y("No populations to draw: the file has none under this choice. The sheet is shown once, with its placeholders unfilled.") : y("No files to draw: the source names none (are any files checked in the Samples pane?). The sheet is shown once, with its placeholders unfilled.") }),
                /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: ct.mode === "populations" ? y("{units} populations of {of} → {pages} pages. Items marked “Follows the iteration” are drawn for each population; the others repeat. Text and titles may use {population}, {sample}, {file}, {n} and {N}.", { units: We.length, of: (xe == null ? void 0 : xe.name) ?? "the file", pages: Math.max(1, we.length) }) : ct.mode === "metadata" ? y("{values} values of {column} over {files} files → {pages} pages. Items marked “Follows the iteration” pool the files of each value; the others repeat. Text and titles may use {sample} (the value), {meta:column}, {file} (how many files), {n} and {N}; a plot title may also use {population} and {count}.", { values: We.length, column: ct.column ?? "", files: We.reduce((p, x) => {
                  var D;
                  return p + (((D = x.sampleIds) == null ? void 0 : D.length) ?? 0);
                }, 0), pages: Math.max(1, we.length) }) : y("{files} files → {pages} pages. Items marked “Follows the iteration” are drawn for each file; the others repeat. Text and titles may use {sample}, {file}, {group}, {n}, {N} and {meta:column}; a plot title may also use {population} and {count}.", { files: We.length, pages: Math.max(1, we.length) }) })
              ] })
            ] }),
            Tt === "style" && X && /* @__PURE__ */ g.jsxs(g.Fragment, { children: [
              /* @__PURE__ */ g.jsx("h3", { children: y("Style") }),
              /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y("How this sheet's plots are drawn. A plot or strategy may set its own values under Items; the rest follow the sheet.") }),
              /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                y("Plot titles"),
                /* @__PURE__ */ g.jsxs(
                  "select",
                  {
                    "aria-label": y("Plot titles"),
                    value: Zl ? "custom" : ((zc = ii.find((p) => p.template === (X.titleTemplate ?? ""))) == null ? void 0 : zc.id) ?? "custom",
                    onChange: (p) => {
                      const x = ii.find((D) => D.id === p.target.value);
                      hg(!x), xt((D) => {
                        var O;
                        x ? x.template ? D.titleTemplate = x.template : delete D.titleTemplate : D.titleTemplate = ((O = D.titleTemplate) == null ? void 0 : O.trim()) || "{population} · {file}";
                      });
                    },
                    children: [
                      ii.map((p) => /* @__PURE__ */ g.jsx("option", { value: p.id, children: y(p.label) }, p.id)),
                      /* @__PURE__ */ g.jsx("option", { value: "custom", children: y("Custom template…") })
                    ]
                  }
                )
              ] }),
              (() => {
                const p = X.items.filter((x) => ic(x));
                return p.length ? /* @__PURE__ */ g.jsxs("p", { className: "gl-hint gl-title-builder-own", children: [
                  y("{count} plots keep a title of their own, so the template does not reach them.", { count: p.length }),
                  " ",
                  /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-mini-btn",
                      title: y("Drop those plots' own titles so every plot on the sheet follows the template"),
                      onClick: () => xt((x) => {
                        for (const D of x.items) ee(D.recipe) && delete D.recipe.title;
                      }),
                      children: y("Use the template for all")
                    }
                  )
                ] }) : null;
              })(),
              (Zl || !ii.some((p) => p.template === (X.titleTemplate ?? ""))) && (() => {
                var yt;
                const p = X.titleTemplate ?? "", x = om(p), D = (x == null ? void 0 : x.tokens) ?? [], O = (x == null ? void 0 : x.separator) ?? gg, $ = (lt) => {
                  var Ft;
                  return ((Ft = Ql.find((ke) => ke.token === lt)) == null ? void 0 : Ft.label) ?? lt;
                }, H = (lt) => xt((Ft) => {
                  Ft.titleTemplate = fu(lt, O);
                }), U = $t.items.find((lt) => ee(lt.recipe)), at = U && ee(U.recipe) ? ps(p, Nn(U.recipe, U.templateSampleId) ?? { population: "", file: "", sample: "", x: "", y: "" }) : "";
                return /* @__PURE__ */ g.jsxs("div", { className: "gl-title-builder", role: "group", "aria-label": y("Title builder"), children: [
                  /* @__PURE__ */ g.jsxs("div", { className: "gl-title-builder-chosen", "aria-label": y("Fields in the title"), children: [
                    D.length === 0 && /* @__PURE__ */ g.jsx("span", { className: "gl-hint", children: y(x === null && p ? "Written by hand; choosing a field below starts a built title." : "Choose the fields below, in the order they should read.") }),
                    D.map((lt, Ft) => /* @__PURE__ */ g.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "gl-chip active",
                        "aria-label": y("Remove {field}", { field: $(lt) }),
                        title: y("Remove {field} from the title", { field: $(lt) }),
                        onClick: () => H(D.filter((ke, en) => en !== Ft)),
                        children: [
                          $(lt),
                          " ×"
                        ]
                      },
                      `${lt}-${Ft}`
                    ))
                  ] }),
                  /* @__PURE__ */ g.jsx("div", { className: "gl-title-builder-fields", "aria-label": y("Fields to add"), children: Ql.map((lt) => /* @__PURE__ */ g.jsx(
                    "button",
                    {
                      type: "button",
                      className: "gl-chip",
                      "aria-label": y("Add {field}", { field: lt.label }),
                      title: lt.token,
                      onClick: () => H([...D, lt.token]),
                      children: lt.label
                    },
                    lt.token
                  )) }),
                  /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline", children: [
                    y("Between fields"),
                    /* @__PURE__ */ g.jsx(
                      "select",
                      {
                        "aria-label": y("Separator"),
                        value: ((yt = Oo.find((lt) => lt.value === O)) == null ? void 0 : yt.id) ?? "dot",
                        onChange: (lt) => {
                          var ke;
                          const Ft = ((ke = Oo.find((en) => en.id === lt.target.value)) == null ? void 0 : ke.value) ?? " · ";
                          vg(Ft), D.length && xt((en) => {
                            en.titleTemplate = fu(D, Ft);
                          });
                        },
                        children: Oo.map((lt) => /* @__PURE__ */ g.jsx("option", { value: lt.id, children: y(lt.label) }, lt.id))
                      }
                    )
                  ] }),
                  /* @__PURE__ */ g.jsxs("label", { className: "gl-field-inline gl-layout-title-field", children: [
                    y("Template"),
                    /* @__PURE__ */ g.jsx(
                      "input",
                      {
                        "aria-label": y("Title template"),
                        value: p,
                        onChange: (lt) => xt((Ft) => {
                          Ft.titleTemplate = lt.target.value;
                        })
                      }
                    )
                  ] }),
                  at && /* @__PURE__ */ g.jsx("div", { className: "gl-hint gl-title-builder-preview", children: y("First plot reads: {title}", { title: at }) })
                ] });
              })(),
              /* @__PURE__ */ g.jsx("p", { className: "gl-hint", children: y(`What every plot is called unless it has a title of its own under Items. Placeholders: {list}. "What differs across the page" names the population when the page is one file's populations, the file when it is one population's files, both otherwise; on an iterated sheet it looks across every page, so each page is titled alike and names what it is drawn for.`, { list: No }) }),
              /* @__PURE__ */ g.jsx(
                sm,
                {
                  following: X.followFigureStyle === !0,
                  onFollow: (p) => xt((x) => {
                    p ? x.followFigureStyle = !0 : delete x.followFigureStyle;
                  })
                }
              ),
              X.followFigureStyle !== !0 && /* @__PURE__ */ g.jsx(
                as,
                {
                  styles: (() => {
                    const p = X.items.filter((x) => ee(x.recipe));
                    return p.length ? p.map((x) => Tn(X, x.recipe, I)) : [Tn(X, null, I)];
                  })(),
                  showTitle: !X.items.some((p) => ee(p.recipe)) || X.items.some(vo),
                  onChange: tc
                }
              ),
              /* @__PURE__ */ g.jsx(
                is,
                {
                  effective: Tn(X, null, I),
                  own: X.style ?? {},
                  omit: X.followFigureStyle === !0 ? NC : po,
                  onChange: tc
                }
              ),
              Object.keys(X.style ?? {}).length > 0 && /* @__PURE__ */ g.jsx(
                "button",
                {
                  type: "button",
                  className: "gl-mini-btn",
                  onClick: () => xt((p) => {
                    delete p.style;
                  }),
                  children: y("Reset to defaults")
                }
              ),
              /* @__PURE__ */ g.jsx(c0, { style: ru(X), onChange: (p) => xt((x) => wu(x, p)) })
            ] })
          ] }),
          /* @__PURE__ */ g.jsx(lm, { menu: wg, onClose: () => Ga(null) }),
          /* @__PURE__ */ g.jsx(Gw, { container: J, describe: (p) => {
            const x = $t.items.find((D) => D.id === p);
            return x ? Un(x) : null;
          } }),
          !ht && Y && /* @__PURE__ */ g.jsx(kS, { scroller: rt, page: J, zoom: vt, pages: X.page, selected: Jt, onAddGuide: (p) => xt((x) => xS(x, p)) }),
          /* @__PURE__ */ g.jsxs(
            "div",
            {
              ref: (p) => {
                zt.current = p, tt(p);
              },
              className: "gl-layout-canvas-scroll",
              tabIndex: 0,
              "aria-label": y("Layout page"),
              onKeyDown: Yg,
              children: [
                !ht && rt && /* @__PURE__ */ g.jsx(
                  g1,
                  {
                    ref: it,
                    container: rt,
                    dragContainer: rt,
                    selectableTargets: [".gl-layout-item"],
                    selectByClick: !0,
                    selectFromInside: !1,
                    continueSelect: !1,
                    toggleContinueSelect: ["shift"],
                    hitRate: 0,
                    ratio: 0,
                    dragCondition: (p) => {
                      var x, D, O;
                      return !((O = (D = (x = p.inputEvent) == null ? void 0 : x.target) == null ? void 0 : D.closest) != null && O.call(D, "textarea, input, select, button, [contenteditable]"));
                    },
                    onDragStart: Og,
                    onSelectEnd: Ag
                  }
                ),
                /* @__PURE__ */ g.jsx(
                  "div",
                  {
                    className: "gl-layout-zoom",
                    style: { width: X.width * vt, height: X.height * vt },
                    children: /* @__PURE__ */ g.jsxs(
                      "section",
                      {
                        ref: (p) => {
                          Fe.current = p, Z(p);
                        },
                        className: "gl-layout-canvas",
                        "aria-label": X.name,
                        onContextMenu: hc,
                        onContextMenuCapture: (p) => {
                          var x, D;
                          (D = (x = p.target).closest) != null && D.call(x, ".mini-plot-cell") && (p.stopPropagation(), hc(p));
                        },
                        ...BS(vt, wo),
                        style: {
                          width: X.width,
                          height: X.height,
                          transform: `scale(${vt})`,
                          "--gl-hair": `${1 / vt}px`,
                          backgroundImage: `linear-gradient(#eef2f7 ${1 / vt}px, transparent ${1 / vt}px), linear-gradient(90deg, #eef2f7 ${1 / vt}px, transparent ${1 / vt}px)`
                        },
                        children: [
                          ji(X.page).map((p) => {
                            const x = ir(X.page), D = Mi(X.page.marginMm);
                            return /* @__PURE__ */ g.jsx("div", { className: "gl-layout-page", "aria-hidden": "true", style: { left: p.x, top: p.y, width: x.width, height: x.height }, children: D > 0 && /* @__PURE__ */ g.jsx("div", { className: "gl-layout-page-margin", style: { inset: D } }) }, `${p.row}-${p.column}`);
                          }),
                          $t.items.length === 0 && /* @__PURE__ */ g.jsxs("div", { className: "gl-layout-empty", children: [
                            /* @__PURE__ */ g.jsx("strong", { children: y("Blank layout") }),
                            /* @__PURE__ */ g.jsx("span", { children: y(
                              "Add a plot, gating strategy, text, or the current Illustration selection."
                            ) })
                          ] }),
                          $t.items.map((p) => /* @__PURE__ */ g.jsx(
                            IC,
                            {
                              item: zw(p, $t.items, Un),
                              templateText: (() => {
                                const x = X.items.find((D) => D.id === p.templateId);
                                return (x == null ? void 0 : x.recipe.kind) === "text" ? x.recipe.text : void 0;
                              })(),
                              chartFiles: (() => {
                                const x = X.items.find((D) => D.id === p.templateId);
                                return (x == null ? void 0 : x.recipe.kind) === "proportions" ? x.recipe.settings.files : void 0;
                              })(),
                              selected: P.includes(p.id),
                              samples: Mt,
                              state: h,
                              globalScales: m,
                              dataRevision: T,
                              densityColorPower: _,
                              style: Tn(X, p.recipe, I),
                              titleTemplate: ((x) => Qs(x) ? tl(x, Un(p)) : x)(cm(ic(p, p.templateSampleId) || go, p.unitId && We.find((x) => x.id === p.unitId) || null, p.position.n, p.position.total)),
                              describe: Nn,
                              checkedSampleIds: i,
                              metadataById: Je,
                              metadataLevels: c,
                              files: a,
                              sources: Ge.sources,
                              divisionProfiles: k,
                              imageService: M,
                              canvasScale: Re,
                              onTextChange: (x, D, O) => {
                                if (!x.trim()) {
                                  Co([p.templateId]);
                                  return;
                                }
                                xt(($) => {
                                  const H = $.items.find(
                                    (U) => U.id === p.templateId
                                  );
                                  (H == null ? void 0 : H.recipe.kind) === "text" && (H.recipe.text = x, O === !0 ? H.recipe.rich = !0 : O === !1 && delete H.recipe.rich, WS(H, KS(D, Yn(H))));
                                });
                              },
                              onTextFocus: () => {
                                (!P.includes(p.id) || P.length > 1) && L([p.id]);
                              },
                              textEditing: G === p.id,
                              onTextEditStart: () => {
                                L([p.id]), _n(p) || q(p.id);
                              },
                              onIsolate: p.group && P.includes(p.id) && P.length > 1 ? () => L([p.id]) : void 0,
                              onHug: ct.mode === "off" && p.id === p.templateId && Rn(p.recipe).scaledWhole ? (x, D) => yg(p.templateId, x, D) : void 0,
                              onTextEditEnd: () => {
                                var x;
                                q((D) => D === p.id ? null : D), (x = zt.current) == null || x.focus({ preventScroll: !0 });
                              }
                            },
                            p.id
                          )),
                          !ht && /* @__PURE__ */ g.jsx(
                            Zy,
                            {
                              ref: Ct,
                              target: Cn.length === 1 ? Cn[0] : Cn,
                              zoom: 1 / vt,
                              origin: !1,
                              checkInput: !0,
                              passDragArea: !0,
                              draggable: !0,
                              resizable: !0,
                              useMutationObserver: !0,
                              useResizeObserver: !0,
                              keepRatio: (Jt.some((p) => Rn(p.recipe).scaledWhole) || V.keepRatio !== It.shift) && !Jt.some((p) => p.recipe.kind === "shape" && p.recipe.shape === "line"),
                              throttleDragRotate: It.shift ? 45 : 0,
                              snappable: !It.meta,
                              snapThreshold: 6,
                              isDisplaySnapDigit: !1,
                              isDisplayInnerSnapDigit: !1,
                              snapDirections: ef,
                              elementSnapDirections: ef,
                              elementGuidelines: pt,
                              verticalGuidelines: Mo.vertical,
                              horizontalGuidelines: Mo.horizontal,
                              snapGridWidth: z ? rs : 0,
                              snapGridHeight: z ? rs : 0,
                              renderDirections: ["nw", "n", "ne", "w", "e", "sw", "s", "se"],
                              edge: !0,
                              individualGroupable: Kr,
                              container: Kr ? J : void 0,
                              onDragStart: Ng,
                              onDrag: Sc,
                              onDragEnd: (p) => {
                                const x = Cc(p);
                                Za(x, p.lastEvent, p.isDrag, () => Ka(x, !!p.datas.alt));
                              },
                              onDragGroupStart: (p) => {
                                var x;
                                p.datas.alt = !!((x = p.inputEvent) != null && x.altKey), Ua([...p.targets ?? []], p.datas.alt ? yc(p.targets ?? []) : void 0);
                              },
                              onDragGroup: (p) => p.events.forEach(Sc),
                              onDragGroupEnd: (p) => Za(p.targets, p.lastEvent, p.isDrag, () => Ka(p.targets, !!p.datas.alt)),
                              onResizeStart: (p) => {
                                var x;
                                Ua([p.target]), (x = p.inputEvent) != null && x.altKey && p.setFixedDirection([0, 0]);
                              },
                              onResize: kc,
                              onResizeEnd: (p) => Za([p.target], p.lastEvent, p.isDrag, () => Ka([p.target], !1)),
                              onResizeGroupStart: (p) => {
                                var x;
                                Ua([...p.targets ?? []]), (x = p.inputEvent) != null && x.altKey && p.events.forEach((D) => D.setFixedDirection([0, 0]));
                              },
                              onResizeGroup: (p) => p.events.forEach(kc),
                              onResizeGroupEnd: (p) => Za(p.targets, p.lastEvent, p.isDrag, () => Ka(p.targets, !1)),
                              onClick: (p) => {
                                var x, D;
                                if (Fa.current) {
                                  Fa.current = !1;
                                  return;
                                }
                                ((x = p.inputEvent) != null && x.shiftKey || Kr) && ((D = it.current) == null || D.clickTarget(p.inputEvent, p.inputTarget));
                              },
                              onClickGroup: (p) => {
                                var x;
                                (x = it.current) == null || x.clickTarget(p.inputEvent, p.inputTarget);
                              }
                            }
                          ),
                          !ht && $a && /* @__PURE__ */ g.jsx(uS, { tool: $a, zoom: vt, snap: cS(z ? rs : 0, Mo, $t.items), onDraw: Eg, onCancel: () => Wa(null) }),
                          !ht && X.guides && /* @__PURE__ */ g.jsx(DS, { guides: X.guides, width: X.width, height: X.height, pages: X.page, zoom: vt, scroller: rt, onMove: (p, x) => xt((D) => bS(D, p, x)), onRemove: (p) => xt((x) => yS(x, p)) })
                        ]
                      }
                    )
                  }
                )
              ]
            }
          )
        ] })
      ]
    }
  ) : null;
}
const GC = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  LayoutTab: LC,
  isBakedTitle: lg,
  overlaidPlot: cg
}, Symbol.toStringTag, { value: "Module" }));
export {
  GC as L,
  FC as f,
  BC as k
};
