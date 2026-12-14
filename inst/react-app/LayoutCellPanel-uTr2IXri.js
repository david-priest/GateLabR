import { u as x, r as m, dn as tt, dp as et, j as D, dq as nt, dr as K } from "./embed-CIQTqbvT.js";
import { N as lt } from "./cvwDecode-CKHzN2J_.js";
import { u as st } from "./useSourceGeneration-6I3wZPsD.js";
import { drawTile as ot } from "./LayoutImageWall-BD_-sB7R.js";
import { k as at, f as H } from "./LayoutTab-BiRiy2Ak.js";
const L = "Helvetica Neue, Helvetica, Arial, sans-serif";
function X(e, a, w) {
  if (w <= 0 || e.measureText(a).width <= w) return a;
  let d = 0, y = a.length;
  for (; d < y; ) {
    const S = Math.ceil((d + y) / 2);
    e.measureText(a.slice(0, S) + "…").width <= w ? d = S : y = S - 1;
  }
  return d > 0 ? a.slice(0, d) + "…" : "…";
}
function dt({ recipe: e, service: a, width: w, height: d }) {
  var Y, G;
  const { t: y } = x(), S = m.useRef(null), [i, A] = m.useState(null), [N, $] = m.useState(() => /* @__PURE__ */ new Map()), [F, C] = m.useState(() => /* @__PURE__ */ new Set()), r = e.sampleId, M = st(a, r), p = !!(a != null && a.hasSource(r));
  m.useEffect(() => {
    if (!a || !p) {
      A(null);
      return;
    }
    let l = !0;
    const n = a.knownInfo(r);
    if (n) {
      A({ fileKey: r, generation: M, info: n, error: null });
      return;
    }
    return a.info(r).then(
      (f) => {
        l && A({ fileKey: r, generation: M, info: f, error: null });
      },
      (f) => {
        l && A({ fileKey: r, generation: M, info: null, error: f instanceof Error ? f.message : String(f) });
      }
    ), () => {
      l = !1;
    };
  }, [a, p, r, M]);
  const I = JSON.stringify([e.columns, e.display, e.gain ?? null]), b = m.useMemo(() => {
    if (!p || !i || i.fileKey !== r || i.generation !== M || !i.info) return null;
    const l = tt(e);
    return {
      display: l.display,
      scale: i.info.scale,
      exposure: e.exposure,
      hop: lt,
      composite: l.composite,
      channels: l.channels,
      ...l.grey.length ? { grey: l.grey } : {},
      ...e.outline ? { outline: e.mask ?? {} } : {}
    };
  }, [p, i, r, M, I, e.exposure, e.outline, (Y = e.mask) == null ? void 0 : Y.slot, (G = e.mask) == null ? void 0 : G.fraction]), q = e.cells.map((l) => l.event).join(",");
  m.useEffect(() => {
    if (!a || !b) {
      $((o) => o.size ? /* @__PURE__ */ new Map() : o), C((o) => o.size ? /* @__PURE__ */ new Set() : o);
      return;
    }
    const l = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
    let f = !0;
    const g = (o, t) => {
      const s = t.kind === "image" ? t.image : null;
      l.set(o, { composite: (s == null ? void 0 : s.composite) ?? null, channels: (s == null ? void 0 : s.channels) ?? {}, cols: (s == null ? void 0 : s.cols) ?? 1, rows: (s == null ? void 0 : s.rows) ?? 1, aspect: (s == null ? void 0 : s.aspect) ?? 1 });
    };
    let c = null;
    const k = () => {
      c || (c = setTimeout(() => {
        c = null, $(new Map(l)), C(new Set(n));
      }, 60));
    }, P = [...new Set(e.cells.map((o) => o.event))].map((o) => {
      const t = a.cached(r, o, b);
      if (t)
        return g(o, t), null;
      const s = a.render(r, o, b, "batch");
      return s.promise.then((h) => {
        g(o, h), k();
      }, () => {
        f && (n.add(o), k());
      }), s;
    });
    return $(new Map(l)), C(new Set(n)), () => {
      f = !1, c && clearTimeout(c);
      for (const o of P) o == null || o.cancel();
    };
  }, [a, b, r, q]), m.useEffect(() => {
    const l = S.current;
    if (!l) return;
    const n = et(e), f = Math.max(0.05, Math.min(w / n.width, d / n.height)), g = Math.max(1, Math.min(3, typeof window < "u" && window.devicePixelRatio || 1)), c = Math.round(n.width * f), k = Math.round(n.height * f);
    l.style.width = `${c}px`, l.style.height = `${k}px`, l.width = Math.round(c * g), l.height = Math.round(k * g);
    const P = l.getContext("2d");
    if (!P) return;
    P.setTransform(g * f, 0, 0, g * f, 0, 0);
    const o = (t, s) => {
      t.fillStyle = "#fff", t.fillRect(0, 0, n.width, n.height);
      const h = e.tile, R = h + 3;
      n.titleHeight > 0 && (t.fillStyle = "#1a1a1a", t.font = `600 12px ${L}`, t.textAlign = "left", t.textBaseline = "alphabetic", H(t, s, X(t, e.title.trim(), n.width - 2 * K), K, K + 12));
      const z = e.transpose === !0, j = nt(e), V = z ? e.cells.map((u) => u.label) : j.map((u) => u.header), Q = z ? j.map((u) => u.header) : e.cells.map((u) => u.label);
      if (n.headerHeight > 0 && (t.fillStyle = "#333", t.font = `10px ${L}`, t.textAlign = "center", t.textBaseline = "bottom", V.forEach((u, E) => H(t, s, X(t, u, h), n.gridX + E * R + h / 2, n.gridY - 3))), n.labelWidth > 0 && (t.fillStyle = "#333", t.font = `10px ${L}`, t.textAlign = "right", t.textBaseline = "middle", Q.forEach((u, E) => H(t, s, X(t, u, n.labelWidth - 6), n.gridX - 5, n.gridY + E * R + h / 2))), t.textAlign = "left", !p || i != null && i.error) {
        t.fillStyle = "#666", t.font = `10px ${L}`, t.textBaseline = "alphabetic", H(t, s, (i == null ? void 0 : i.error) ?? y("The file's cell images are not attached"), n.gridX, n.gridY + 14);
        return;
      }
      e.cells.forEach((u, E) => {
        j.forEach((B, O) => {
          const U = z ? O : E, Z = z ? E : O, W = n.gridX + Z * R, _ = n.gridY + U * R, T = N.get(u.event);
          if (!T) {
            t.fillStyle = "#e6e6e6", t.fillRect(W, _, h, h);
            return;
          }
          const v = B.kind === "merge" ? T.composite : B.slot !== void 0 ? T.channels[B.slot] ?? null : null;
          ot(t, v, T.cols, T.rows, T.aspect, W, _, h);
        });
      });
    };
    o(P, null), at(l, { width: n.width, height: n.height, draw: o });
  }, [e, N, w, d, p, i, y]);
  const J = p && !(i != null && i.error) && N.size + F.size < new Set(e.cells.map((l) => l.event)).size;
  return /* @__PURE__ */ D.jsx("div", { className: "gl-layout-cellpanel", "data-cells": e.cells.length, "data-ready": N.size, "data-layout-pending": J ? "1" : void 0, children: /* @__PURE__ */ D.jsx("canvas", { ref: S }) });
}
export {
  dt as LayoutCellPanel
};
