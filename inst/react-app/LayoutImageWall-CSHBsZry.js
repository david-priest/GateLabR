import { u as B, r as c, dt as F, j as K, du as Q, dv as r, dw as V, dx as O, dy as q } from "./embed-BYRrHXDg.js";
import { N as J } from "./cvwDecode-CKHzN2J_.js";
import { u as U } from "./useSourceGeneration-wNhBJjgh.js";
import { k as X, f as C } from "./LayoutTab-Db89UPZO.js";
function Y(t, n, v, N, R, T, l, d) {
  if (t.fillStyle = "#111", t.fillRect(T, l, d, d), !n) return;
  const g = v * R, y = Math.min(d / Math.max(g, 1), d / Math.max(N, 1)), W = g * y, S = N * y, s = T + (d - W) / 2, m = l + (d - S) / 2;
  if (t.imageSmoothingEnabled = !0, t.imageSmoothingQuality = "high", n.bitmap) {
    t.drawImage(n.bitmap, s, m, W, S);
    return;
  }
  if (!n.pixels) return;
  const h = document.createElement("canvas");
  h.width = n.width, h.height = n.height;
  const M = h.getContext("2d");
  M && (M.putImageData(new ImageData(n.pixels, n.width, n.height), 0, 0), t.drawImage(h, s, m, W, S));
}
function lt({ recipe: t, service: n, width: v, height: N }) {
  const { t: R } = B(), T = c.useRef(null), [l, d] = c.useState(null), [g, y] = c.useState(() => /* @__PURE__ */ new Map()), [W, S] = c.useState(() => /* @__PURE__ */ new Set()), s = t.sampleId, m = U(n, s), h = !!(n != null && n.hasSource(s));
  c.useEffect(() => {
    if (!n || !h) {
      d(null);
      return;
    }
    let i = !0;
    const a = n.knownInfo(s);
    if (a) {
      d({ fileKey: s, generation: m, info: a, error: null });
      return;
    }
    return n.info(s).then(
      (f) => {
        i && d({ fileKey: s, generation: m, info: f, error: null });
      },
      (f) => {
        i && d({ fileKey: s, generation: m, info: null, error: f instanceof Error ? f.message : String(f) });
      }
    ), () => {
      i = !1;
    };
  }, [n, h, s, m]);
  const M = c.useMemo(() => !l || l.fileKey !== s || l.generation !== m || !l.info ? null : { display: t.display, scale: l.info.scale, exposure: t.exposure, hop: J, composite: !0, channels: [], ...t.outline ? { outline: t.outline } : {} }, [l, s, m, t.display, t.exposure, t.outline]), $ = t.events.join(",");
  c.useEffect(() => {
    if (!n || !M) {
      y((o) => o.size ? /* @__PURE__ */ new Map() : o), S((o) => o.size ? /* @__PURE__ */ new Set() : o);
      return;
    }
    const i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    let f = !0;
    y(i);
    const I = t.events.map((o) => {
      const _ = n.cached(s, o, M), e = (p) => {
        const u = p.kind === "image" ? p.image : null;
        i.set(o, { picture: (u == null ? void 0 : u.composite) ?? null, cols: (u == null ? void 0 : u.cols) ?? 1, rows: (u == null ? void 0 : u.rows) ?? 1, aspect: (u == null ? void 0 : u.aspect) ?? 1 });
      };
      if (_)
        return e(_), null;
      const A = n.render(s, o, M, "batch");
      return A.promise.then((p) => {
        e(p), k();
      }, () => {
        f && (a.add(o), k());
      }), A;
    });
    let w = null;
    const k = () => {
      w || (w = setTimeout(() => {
        w = null, y(new Map(i)), S(new Set(a));
      }, 60));
    };
    return y(new Map(i)), S(new Set(a)), () => {
      f = !1, w && clearTimeout(w);
      for (const o of I) o == null || o.cancel();
    };
  }, [n, M, s, $]), c.useEffect(() => {
    const i = T.current;
    if (!i) return;
    const a = F(t), f = Math.max(0.05, Math.min(v / a.width, N / a.height)), I = Math.max(1, Math.min(3, typeof window < "u" && window.devicePixelRatio || 1)), w = Math.round(a.width * f), k = Math.round(a.height * f);
    i.style.width = `${w}px`, i.style.height = `${k}px`, i.width = Math.round(w * I), i.height = Math.round(k * I);
    const o = i.getContext("2d");
    if (!o) return;
    o.setTransform(I * f, 0, 0, I * f, 0, 0);
    const _ = (e, A) => {
      e.fillStyle = "#fff", e.fillRect(0, 0, a.width, a.height);
      const [p, u] = Q(t, R);
      if (e.fillStyle = "#1a1a1a", e.textBaseline = "alphabetic", e.font = "600 12px Helvetica Neue, Helvetica, Arial, sans-serif", C(e, A, p, r, r + 12, a.width - 2 * r), e.fillStyle = "#444", e.font = "10px Helvetica Neue, Helvetica, Arial, sans-serif", C(e, A, u, r, r + 26, a.width - 2 * r), t.legend && t.legend.length > 0) {
        let H = r;
        const L = r + q + 6;
        e.font = "9px Helvetica Neue, Helvetica, Arial, sans-serif";
        for (const E of t.legend)
          if (e.fillStyle = E.colour, e.fillRect(H, L - 1, 8, 8), e.fillStyle = "#444", C(e, A, E.label, H + 11, L + 7), H += 11 + e.measureText(E.label).width + 12, H > a.width - r) break;
      }
      const j = Math.max(1, t.columns), P = r + V(t);
      if (!h || l != null && l.error) {
        e.fillStyle = "#666", C(e, A, (l == null ? void 0 : l.error) ?? R("The file's cell images are not attached"), r, P + 14);
        return;
      }
      t.events.forEach((H, L) => {
        var z;
        const E = r + L % j * (t.tile + O), G = P + Math.floor(L / j) * (t.tile + O), b = g.get(H);
        b ? Y(e, b.picture, b.cols, b.rows, b.aspect, E, G, t.tile) : (e.fillStyle = "#e6e6e6", e.fillRect(E, G, t.tile, t.tile));
        const D = (z = t.tileColours) == null ? void 0 : z[L];
        D && (e.strokeStyle = D, e.lineWidth = 1.5, e.strokeRect(E + 0.75, G + 0.75, t.tile - 1.5, t.tile - 1.5));
      });
    };
    _(o, null), X(i, { width: a.width, height: a.height, draw: _ });
  }, [t, g, v, N, h, l, R]);
  const x = h && !(l != null && l.error) && g.size + W.size < new Set(t.events).size;
  return /* @__PURE__ */ K.jsx("div", { className: "gl-layout-imagewall", "data-events": t.events.length, "data-ready": g.size, "data-layout-pending": x ? "1" : void 0, children: /* @__PURE__ */ K.jsx("canvas", { ref: T }) });
}
export {
  lt as LayoutImageWall,
  Y as drawTile
};
