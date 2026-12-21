import { r as p, u as V, j as e, N as K, L as ee } from "./embed-DysIplkV.js";
import { N as te } from "./cvwDecode-CKHzN2J_.js";
import { RenderCancelled as ne } from "./imageService-CIv5UPgB.js";
import { u as Q } from "./useSourceGeneration-DHysFR2J.js";
const O = { status: "idle", result: null, error: null };
function le(n, s, m, c, h) {
  const [u, x] = p.useState(O), N = Q(n, s), I = p.useRef({ fileKey: s, generation: N });
  return p.useEffect(() => {
    const E = I.current.fileKey === s && I.current.generation !== N;
    if (I.current = { fileKey: s, generation: N }, !n || s === null || m === null || !c) {
      x(O);
      return;
    }
    const M = n.cached(s, m, c);
    if (M) {
      x({ status: M.kind === "image" ? "ready" : "none", result: M, error: null });
      return;
    }
    x((d) => d.status === "ready" && !E ? d : { status: "loading", result: null, error: null });
    const S = n.render(s, m, c, h);
    let v = !0;
    return S.promise.then(
      (d) => {
        v && x({ status: d.kind === "image" ? "ready" : "none", result: d, error: null });
      },
      (d) => {
        !v || d instanceof ne || x({ status: "error", result: null, error: d instanceof Error ? d.message : String(d) });
      }
    ), () => {
      v = !1, S.cancel();
    };
  }, [n, s, m, c, h, N]), u;
}
function U(n, s) {
  if (n)
    return s != null && s.mask ? { slot: s.mask.slot, fraction: s.mask.fraction } : {};
}
const se = 512, ae = 112;
function z(n, s, m, c) {
  n.width = Math.max(1, Math.round(m)), n.height = Math.max(1, Math.round(c));
  const h = n.getContext("2d");
  if (!h) return;
  if (h.imageSmoothingEnabled = !0, h.imageSmoothingQuality = "high", s.bitmap) {
    h.drawImage(s.bitmap, 0, 0, n.width, n.height);
    return;
  }
  if (!s.pixels) return;
  const u = document.createElement("canvas");
  u.width = s.width, u.height = s.height;
  const x = u.getContext("2d");
  x && (x.putImageData(new ImageData(s.pixels, s.width, s.height), 0, 0), h.drawImage(u, 0, 0, n.width, n.height));
}
const ie = (n) => Number.isFinite(n) ? Math.abs(n) >= 1e3 ? Math.round(n).toLocaleString() : Math.abs(n) >= 10 ? n.toFixed(1) : n.toFixed(3) : "–";
function Z(n, s) {
  const m = [];
  return n.channels.forEach((c, h) => {
    if (!n.isImagingFeatureChannel(h)) return;
    const u = n.fcs.columns[c.columnIndex];
    m.push({ name: c.label ?? c.key, value: u ? Number(u[s]) : NaN });
  }), m;
}
function oe({
  service: n,
  hoverStore: s,
  pinned: m,
  resolveEntry: c,
  view: h,
  onViewChange: u,
  onUnpin: x,
  objectCountOf: N,
  cellClassOf: I,
  collapsed: E,
  onToggleCollapsed: M,
  dock: S,
  onToggleDock: v,
  onAddToLayout: d
}) {
  var G, $;
  const { t: a } = V(), q = p.useSyncExternalStore(s.subscribe, s.get, s.get), o = m ?? q, l = p.useMemo(() => o ? c(o.sampleId) : null, [o, c]), f = (l == null ? void 0 : l.images) ?? null, j = l ? h[l.id] : void 0, g = (j == null ? void 0 : j.display) ?? (f == null ? void 0 : f.display) ?? null, w = (j == null ? void 0 : j.exposure) ?? 1, C = (j == null ? void 0 : j.outline) ?? !1, F = Q(n, (l == null ? void 0 : l.id) ?? null), [H, L] = p.useState(null);
  p.useEffect(() => {
    if (!n || !l || !f) return;
    const t = n.knownInfo(l.id);
    if (t) {
      L({ id: l.id, generation: F, info: t, error: null });
      return;
    }
    let i = !0;
    return n.info(l.id).then(
      (b) => {
        i && L({ id: l.id, generation: F, info: b, error: null });
      },
      (b) => {
        i && L({ id: l.id, generation: F, info: null, error: b instanceof Error ? b.message : String(b) });
      }
    ), () => {
      i = !1;
    };
  }, [n, l, f, F]);
  const y = H && l && H.id === l.id && H.generation === F ? H : null, R = ((G = y == null ? void 0 : y.info) == null ? void 0 : G.scale) ?? null, _ = (y == null ? void 0 : y.error) ?? null, B = p.useMemo(() => {
    if (!g || !R) return null;
    const t = U(C, f);
    return { display: g, scale: R, exposure: w, hop: te, composite: !0, channels: g.map((i) => i.slot), ...t ? { outline: t } : {} };
  }, [g, R, w, C, f]), k = le(n, f && l && !E ? l.id : null, (o == null ? void 0 : o.eventIndex) ?? null, B, "interactive"), r = (($ = k.result) == null ? void 0 : $.kind) === "image" ? k.result.image : null, D = p.useMemo(() => l && o ? Z(l.sample, o.eventIndex) : [], [l, o]), P = p.useRef(null), T = p.useRef(/* @__PURE__ */ new Map());
  p.useEffect(() => {
    if (!r) return;
    const t = se / r.rows;
    P.current && r.composite && z(P.current, r.composite, r.cols * r.aspect * t, r.rows * t);
    const i = ae / r.rows;
    for (const [b, Y] of Object.entries(r.channels)) {
      const A = T.current.get(Number(b));
      A && z(A, Y, r.cols * r.aspect * i, r.rows * i);
    }
  }, [r]);
  const J = (t) => {
    !l || !g || u(l.id, { display: g.map((i) => i.slot === t ? { ...i, enabled: !i.enabled } : i), exposure: w, outline: C });
  }, W = (t) => {
    !l || !g || u(l.id, { display: g.slice(), exposure: t, outline: C });
  }, X = (t) => {
    !l || !g || u(l.id, { display: g.slice(), exposure: w, outline: t });
  };
  return /* @__PURE__ */ e.jsxs(
    "div",
    {
      className: "gl-side-section gl-cell-inspector" + (E ? " gl-side-collapsed gl-cell-inspector-collapsed" : "") + (S === "column" ? " gl-cell-inspector-column" : ""),
      "aria-label": a("Cell"),
      children: [
        /* @__PURE__ */ e.jsxs("div", { className: "gl-side-head gl-cell-inspector-head", children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              type: "button",
              className: "gl-side-disclosure",
              "aria-expanded": !E,
              title: a(E ? "Show the cell panel" : "Hide the cell panel"),
              onClick: M,
              children: [
                /* @__PURE__ */ e.jsx("span", { className: "gl-side-disclosure-mark", "aria-hidden": "true", children: /* @__PURE__ */ e.jsx(K, { open: !E, size: 12 }) }),
                /* @__PURE__ */ e.jsx("span", { className: "gl-side-title", children: a("Cell") })
              ]
            }
          ),
          m ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("span", { className: "gl-cell-status gl-cell-status-pinned", children: a("Pinned") }),
            /* @__PURE__ */ e.jsx("button", { type: "button", className: "gl-mini-btn", onClick: x, children: a("Unpin") })
          ] }) : /* @__PURE__ */ e.jsx("span", { className: "gl-cell-status", children: a("Nearest imaged cell") }),
          /* @__PURE__ */ e.jsx(
            "button",
            {
              type: "button",
              className: "gl-mini-btn gl-cell-dock",
              title: a(S === "column" ? "Show at the bottom of the gates pane" : "Show in a column of its own"),
              "aria-label": a(S === "column" ? "Show at the bottom of the gates pane" : "Show in a column of its own"),
              onClick: v,
              children: S === "column" ? "⇥" : "⇤"
            }
          )
        ] }),
        E ? null : !l || !o ? /* @__PURE__ */ e.jsx("div", { className: "gl-hint", children: a("Hover a dot to see its cell; click to pin it, Escape to unpin.") }) : f ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "gl-cell-event", title: a("Event {index} of {name}", { index: o.eventIndex.toLocaleString(), name: l.name }), children: [
            /* @__PURE__ */ e.jsx("span", { className: "gl-cell-event-name", children: a("Event {index} of {name}", { index: o.eventIndex.toLocaleString(), name: l.name }) }),
            (() => {
              const t = (N == null ? void 0 : N(o)) ?? null;
              return t === null ? null : /* @__PURE__ */ e.jsx("span", { className: "gl-cell-objects", children: a("{count} objects", { count: t }) });
            })(),
            (() => {
              const t = (I == null ? void 0 : I(o)) ?? null;
              if (t === null) return null;
              const i = t.reasons.map((b) => a(b)).join(", ");
              return /* @__PURE__ */ e.jsx("span", { className: "gl-cell-class", title: i ? `${a(t.label)}: ${i}` : a(t.label), children: a(t.label) });
            })()
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "gl-cell-note" + (_ || k.status === "error" ? " gl-cell-note-error" : ""), children: _ || (k.status === "none" ? a("No image for this event") : k.status === "error" ? k.error : k.status === "loading" && !r ? a("Loading the image…") : "") }),
          /* @__PURE__ */ e.jsx("div", { className: "gl-cell-composite", style: { visibility: r ? "visible" : "hidden" }, children: /* @__PURE__ */ e.jsx("canvas", { ref: P }) }),
          g && /* @__PURE__ */ e.jsx("div", { className: "gl-cell-tiles", children: g.map((t) => /* @__PURE__ */ e.jsxs("label", { className: "gl-cell-tile" + (t.enabled ? "" : " gl-cell-tile-off"), title: t.name, children: [
            /* @__PURE__ */ e.jsx("span", { className: "gl-cell-tile-picture", children: /* @__PURE__ */ e.jsx("canvas", { ref: (i) => {
              i ? T.current.set(t.slot, i) : T.current.delete(t.slot);
            } }) }),
            /* @__PURE__ */ e.jsxs("span", { className: "gl-cell-tile-name", children: [
              /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: t.enabled, onChange: () => J(t.slot) }),
              /* @__PURE__ */ e.jsx("span", { className: "gl-cell-chip", style: { background: t.colour } }),
              t.name
            ] })
          ] }, t.slot)) }),
          /* @__PURE__ */ e.jsxs("label", { className: "gl-cell-exposure", children: [
            /* @__PURE__ */ e.jsx("span", { children: a("Exposure") }),
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "range",
                min: -2,
                max: 2,
                step: 0.05,
                value: Math.log2(w),
                onChange: (t) => W(Math.pow(2, Number(t.target.value)))
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "gl-cell-exposure-value", children: [
              w.toFixed(2),
              "×"
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "gl-cell-actions", children: [
            /* @__PURE__ */ e.jsxs("label", { className: "gl-cell-outline", title: a("Outline the objects the count found on the mask image, in magenta"), children: [
              /* @__PURE__ */ e.jsx("input", { type: "checkbox", checked: C, onChange: (t) => X(t.target.checked) }),
              /* @__PURE__ */ e.jsx("span", { children: a("Mask outline") })
            ] }),
            d && /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                className: "gl-mini-btn gl-cell-add-layout",
                title: a("Add this cell to a cell panel on the Layout tab: the last one made for this file, or a new one"),
                onClick: () => d(o),
                children: a("Add to a cell panel")
              }
            )
          ] }),
          D.length > 0 && /* @__PURE__ */ e.jsxs("details", { className: "gl-cell-features", children: [
            /* @__PURE__ */ e.jsx(ee, { children: a("Image features") }),
            /* @__PURE__ */ e.jsx("dl", { children: D.map((t) => /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsx("dt", { title: t.name, children: t.name }),
              /* @__PURE__ */ e.jsx("dd", { children: ie(t.value) })
            ] }, t.name)) })
          ] })
        ] }) : /* @__PURE__ */ e.jsx("div", { className: "gl-hint", children: a("No cell images are attached to {name}", { name: l.name }) })
      ]
    }
  );
}
const me = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  CellInspector: oe,
  drawPicture: z,
  imagingFeaturesOf: Z,
  outlineSpecOf: U
}, Symbol.toStringTag, { value: "Module" }));
export {
  me as C,
  z as d,
  U as o,
  le as u
};
