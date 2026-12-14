var q = Object.defineProperty;
var E = (a, t, e) => t in a ? q(a, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : a[t] = e;
var f = (a, t, e) => E(a, typeof t != "symbol" ? t + "" : t, e);
const p = "gatelab.cvw-worker.v1";
function L(a, t) {
  const e = a.display.map((n) => `${n.slot}:${n.enabled ? 1 : 0}:${n.colour}:${n.threshold}:${n.saturation}:${n.gamma}:${n.smoothing}:${a.scale[n.slot] ?? 1}`).join("|");
  return `h${t}|e${a.exposure}|${e}`;
}
class m extends Error {
  constructor() {
    super("render cancelled"), this.name = "RenderCancelled";
  }
}
function O() {
  const a = typeof navigator < "u" && typeof navigator.hardwareConcurrency == "number" ? navigator.hardwareConcurrency : 2;
  return Math.max(1, Math.min(6, a - 2));
}
const x = 128 * 1024 * 1024, P = 1e4;
function S(a) {
  return new Worker(new URL(
    /* @vite-ignore */
    "" + new URL("assets/cvw.worker-B0FCYeD2.js", import.meta.url).href,
    import.meta.url
  ), { type: "module", name: `gatelab-images-${a}` });
}
function B(a) {
  return a.cols * a.rows * 4 * ((a.composite ? 1 : 0) + Object.keys(a.channels).length);
}
function C(a) {
  var t, e, n, r, s;
  if (a.kind === "image") {
    (n = (e = (t = a.image.composite) == null ? void 0 : t.bitmap) == null ? void 0 : e.close) == null || n.call(e);
    for (const i of Object.values(a.image.channels)) (s = (r = i.bitmap) == null ? void 0 : r.close) == null || s.call(r);
  }
}
function A(a) {
  return {
    eventCount: a.eventCount,
    imageCount: a.imageCount,
    hasImage: a.hasImage,
    scale: a.scale,
    channelNames: a.channelNames,
    pixelAspectRatio: a.pixelAspectRatio,
    recordingId: a.recordingId
  };
}
class W {
  constructor(t = {}) {
    f(this, "factory");
    f(this, "bitmapBudget");
    f(this, "timeoutMs");
    f(this, "lanes", {
      interactive: { worker: null, opened: /* @__PURE__ */ new Map(), suspended: !1, held: [] },
      batch: { worker: null, opened: /* @__PURE__ */ new Map(), suspended: !1, held: [] }
    });
    f(this, "sources", /* @__PURE__ */ new Map());
    f(this, "sourceInfo", /* @__PURE__ */ new Map());
    f(this, "sourceListeners", /* @__PURE__ */ new Set());
    f(this, "pending", /* @__PURE__ */ new Map());
    f(this, "inflight", /* @__PURE__ */ new Map());
    f(this, "classifications", /* @__PURE__ */ new Map());
    f(this, "classifying", /* @__PURE__ */ new Map());
    f(this, "countWorkerCount");
    f(this, "countLanes", []);
    f(this, "cache", /* @__PURE__ */ new Map());
    f(this, "cacheHeld", 0);
    f(this, "hoverSeq", 0);
    f(this, "nextId", 0);
    f(this, "disposed", !1);
    /** Per file, which attachment its source is: a new number on every attach, replacement or detach. */
    f(this, "generations", /* @__PURE__ */ new Map());
    f(this, "generationSeq", 0);
    f(this, "generationListeners", /* @__PURE__ */ new Set());
    this.factory = t.workerFactory ?? S, this.bitmapBudget = t.bitmapBudgetBytes ?? x, this.timeoutMs = t.timeoutMs ?? P, this.countWorkerCount = Math.max(1, Math.floor(t.countWorkers ?? O()));
  }
  /** Register a sample's source; the workers open it when a lane first needs it. */
  attach(t, e) {
    this.sources.get(t) !== e && (this.detach(t), this.sources.set(t, e), this.nextGeneration(t));
  }
  /**
   * Which attachment a file's source is: it changes whenever the source is attached, replaced or
   * detached, so a view that keeps the file's scale or pictures asks again for the new source
   * rather than showing the previous recording's. 0 for a file never attached.
   */
  sourceGeneration(t) {
    return this.generations.get(t) ?? 0;
  }
  /** Called after any file's source is attached, replaced or detached; returns the unsubscribe. */
  subscribeSources(t) {
    return this.generationListeners.add(t), () => {
      this.generationListeners.delete(t);
    };
  }
  nextGeneration(t) {
    this.generations.set(t, ++this.generationSeq);
    for (const e of [...this.generationListeners]) e();
  }
  detach(t) {
    var n, r;
    if (!this.sources.has(t)) return;
    this.sources.delete(t), this.sourceInfo.delete(t), this.classifications.delete(t);
    const e = this.classifying.get(t);
    e && (this.classifying.delete(t), e.reject(new m()));
    for (const s of [...this.pending.values()])
      if (s.fileKey === t) {
        this.settle(s);
        for (const i of s.waiters) i.reject(new m());
        s.sent && ((n = this.lanes[s.lane].worker) == null || n.postMessage(
          { protocol: p, type: "cancel", requestIds: [s.requestId] }
        ));
      }
    for (const s of Object.values(this.lanes))
      s.opened.delete(t), (r = s.worker) == null || r.postMessage({ protocol: p, type: "drop-source", fileKey: t });
    for (const s of this.countLanes)
      s.opened.delete(t) && s.worker.postMessage({ protocol: p, type: "drop-source", fileKey: t });
    for (const s of [...this.cache.keys()])
      s.startsWith(`${t}:`) && this.evict(s);
    this.nextGeneration(t);
  }
  hasSource(t) {
    return this.sources.has(t);
  }
  /** What the worker found in the file; opens it on the interactive lane if nothing has. */
  info(t) {
    const e = this.sourceInfo.get(t);
    return e ? Promise.resolve(e) : this.ensureOpen("interactive", t);
  }
  /** What is already known about a file, without waiting. */
  knownInfo(t) {
    return this.sourceInfo.get(t) ?? null;
  }
  /** The objects counted for a file, when that has been done. */
  classification(t) {
    return this.classifications.get(t) ?? null;
  }
  /**
   * Count the objects in every imaged event of a file, on the batch lane. One run per file is
   * shared by every caller; `onProgress` is called per slice. Cancelling with no caller left
   * stops the worker.
   */
  classify(t, e) {
    const n = this.classifications.get(t);
    if (n) return { promise: Promise.resolve(n), cancel: () => {
    } };
    let r = this.classifying.get(t);
    if (!r) {
      const o = `cls-${++this.nextId}`;
      let c, u;
      const h = new Promise((d, g) => {
        c = d, u = g;
      });
      h.catch(() => {
      }), r = { requestId: o, promise: h, resolve: c, reject: u, listeners: /* @__PURE__ */ new Set() }, this.classifying.set(t, r);
      const l = r;
      this.ensureOpen("batch", t).then(async (d) => {
        var M, $;
        if (this.classifying.get(t) !== l) return;
        const g = ((M = this.sources.get(t)) == null ? void 0 : M.mask) ?? null, b = ($ = this.sourceInfo.get(t)) == null ? void 0 : $.scale, k = { ...g ? { slot: g.slot, fraction: g.fraction } : {}, ...b ? { scale: b } : {} }, v = Math.min(this.countWorkerCount, Math.max(1, Math.ceil(d.eventCount / 256)));
        if (v <= 1) {
          this.lane("batch").worker.postMessage({
            protocol: p,
            type: "classify",
            requestId: o,
            fileKey: t,
            ...Object.keys(k).length ? { options: k } : {}
          });
          return;
        }
        const y = this.countPool(v);
        if (await Promise.all(y.map((w) => this.openOnCountLane(w, t))), this.classifying.get(t) !== l) return;
        const I = d.eventCount;
        l.parts = y.map((w, j) => ({
          requestId: `${o}#${j}`,
          lane: w,
          start: Math.floor(j * I / y.length),
          end: Math.floor((j + 1) * I / y.length),
          done: 0,
          result: null
        }));
        for (const w of l.parts)
          w.lane.worker.postMessage({
            protocol: p,
            type: "classify",
            requestId: w.requestId,
            fileKey: t,
            options: { ...k, range: { start: w.start, end: w.end } }
          });
      }).catch((d) => {
        this.classifying.get(t) === l && (this.classifying.delete(t), l.reject(d instanceof Error ? d : new Error(String(d))));
      });
    }
    const s = r;
    e && s.listeners.add(e);
    let i = !1;
    return {
      promise: s.promise,
      cancel: () => {
        i || (i = !0, e && s.listeners.delete(e), !(s.listeners.size > 0 || this.classifying.get(t) !== s) && (this.classifying.delete(t), this.cancelCount(s), s.reject(new m())));
      }
    };
  }
  /** The cached result for an event, when there is one, so a hover paints without a round trip. */
  cached(t, e, n) {
    const r = this.cacheKey(t, e, n), s = this.cache.get(r);
    return s ? (this.cache.delete(r), this.cache.set(r, s), s.result) : null;
  }
  /** Render one event. The same event under the same settings already in flight is shared. */
  render(t, e, n, r) {
    const s = this.cacheKey(t, e, n), i = this.cached(t, e, n);
    if (i) return { promise: Promise.resolve(i), cancel: () => {
    } };
    const o = this.inflight.get(s);
    if (o && o.lane === r) return this.join(o);
    const c = `img-${++this.nextId}`, u = r === "interactive" ? ++this.hoverSeq : void 0, h = { requestId: c, lane: r, cacheKey: s, fileKey: t, waiters: [], timer: null, sent: !1 };
    this.pending.set(c, h), this.inflight.set(s, h);
    const l = () => {
      this.pending.has(c) && this.ensureOpen(r, t).then(() => {
        this.pending.has(c) && (h.sent = !0, this.timeoutMs > 0 && (h.timer = setTimeout(
          () => this.fail(c, new Error("the image worker did not answer; reload the page if this persists")),
          this.timeoutMs
        )), this.lane(r).worker.postMessage({
          protocol: p,
          type: "render",
          requestId: c,
          fileKey: t,
          eventIndex: e,
          lane: r,
          ...u !== void 0 ? { hoverSeq: u } : {},
          spec: n
        }));
      }).catch((g) => this.fail(c, g instanceof Error ? g : new Error(String(g))));
    }, d = this.lanes[r];
    return d.suspended ? d.held.push(l) : l(), this.join(h);
  }
  /** Hold a lane's new work while its view is hidden; nothing already sent is cancelled. */
  suspend(t) {
    this.lanes[t].suspended = !0;
  }
  resume(t) {
    const e = this.lanes[t];
    e.suspended = !1;
    for (const n of e.held.splice(0)) n();
  }
  dispose() {
    var t;
    this.disposed = !0;
    for (const e of [...this.pending.values()]) {
      this.settle(e);
      for (const n of e.waiters) n.reject(new m());
    }
    for (const e of Object.values(this.lanes))
      (t = e.worker) == null || t.terminate(), e.worker = null, e.opened.clear(), e.held.length = 0;
    for (const e of [...this.cache.keys()]) this.evict(e);
    for (const e of this.countLanes) e.worker.terminate();
    this.countLanes.length = 0;
    for (const e of this.classifying.values()) e.reject(new m());
    this.classifying.clear(), this.classifications.clear(), this.sources.clear(), this.sourceInfo.clear();
  }
  join(t) {
    let e = null;
    return {
      promise: new Promise((r, s) => {
        e = { resolve: r, reject: s }, t.waiters.push(e);
      }),
      cancel: () => {
        var s;
        if (!e || !this.pending.has(t.requestId)) return;
        const r = t.waiters.indexOf(e);
        r < 0 || (t.waiters.splice(r, 1), e.reject(new m()), !(t.waiters.length > 0) && (this.settle(t), t.sent && ((s = this.lanes[t.lane].worker) == null || s.postMessage(
          { protocol: p, type: "cancel", requestIds: [t.requestId] }
        ))));
      }
    };
  }
  cacheKey(t, e, n) {
    const r = (n.outline ? `|o${n.outline.slot ?? ""}:${n.outline.fraction ?? ""}` : "") + (n.grey && n.grey.length ? `|g${[...n.grey].sort((i, o) => i - o).join(",")}` : ""), s = `c${n.composite ? 1 : 0}|s${[...n.channels].sort((i, o) => i - o).join(",")}${r}`;
    return `${t}:${e}:${L(n, n.hop)}|${s}`;
  }
  /** The counting pool, grown to `size` workers on first need and kept for the next file. */
  countPool(t) {
    if (this.disposed) throw new Error("the image service has been disposed");
    for (; this.countLanes.length < t; ) {
      const e = this.factory("count"), n = { worker: e, opened: /* @__PURE__ */ new Map(), waiting: /* @__PURE__ */ new Set() };
      e.onmessage = (r) => {
        const s = r.data;
        if (s && s.protocol === p && (s.type === "source-ready" || s.type === "source-error")) {
          for (const i of [...n.waiting]) i(s);
          return;
        }
        this.receive(r.data);
      }, e.onerror = (r) => {
        var s;
        for (const [i, o] of [...this.classifying.entries()])
          (s = o.parts) != null && s.some((c) => c.lane === n) && (this.classifying.delete(i), this.cancelCount(o), o.reject(new Error(`an image worker failed${r != null && r.message ? `: ${r.message}` : ""}; reload the page if this persists`)));
      }, this.countLanes.push(n);
    }
    return this.countLanes.slice(0, t);
  }
  /** Open a file on a pool worker, without measuring it again: the scale travels with the count. */
  openOnCountLane(t, e) {
    const n = t.opened.get(e);
    if (n) return n;
    const r = this.sources.get(e);
    if (!r) return Promise.reject(new Error("no cell images are attached to this file"));
    let s;
    if (r.kind === "tiff-folder")
      if (r.handle) s = { kind: "tiff-folder", handle: r.handle, naming: r.naming };
      else if (r.files) s = { kind: "tiff-files", files: r.files };
      else return Promise.reject(new Error(`the cell images folder ${r.fileName} has not been found`));
    else {
      if (!r.file) return Promise.reject(new Error(`the cell images file ${r.fileName} has not been found`));
      s = { kind: "file", file: r.file };
    }
    const i = new Promise((o, c) => {
      const u = (h) => {
        h.type === "source-ready" && h.fileKey === e ? (t.waiting.delete(u), o()) : h.type === "source-error" && h.fileKey === e && (t.waiting.delete(u), t.opened.delete(e), c(new Error(h.message)));
      };
      t.waiting.add(u), t.worker.postMessage({
        protocol: p,
        type: "open-source",
        fileKey: e,
        source: s,
        eventCount: r.eventCount,
        scaleSample: 0
      });
    });
    return t.opened.set(e, i), i;
  }
  /** Tell every worker doing a share of this count to stop. */
  cancelCount(t) {
    var e;
    if (!t.parts) {
      (e = this.lanes.batch.worker) == null || e.postMessage({ protocol: p, type: "cancel", requestIds: [t.requestId] });
      return;
    }
    for (const n of t.parts)
      n.result || n.lane.worker.postMessage({ protocol: p, type: "cancel", requestIds: [n.requestId] });
  }
  /** The shares of a split count joined into one answer: each event from the share that counted it. */
  joinParts(t) {
    var i;
    const e = t[0].result, n = e.objectCount.slice(), r = e.objectArea.slice(), s = {};
    for (const [o, c] of Object.entries(e.features)) s[o] = c.slice();
    for (const o of t.slice(1)) {
      const c = o.result;
      n.set(c.objectCount.subarray(o.start, o.end), o.start), r.set(c.objectArea.subarray(o.start, o.end), o.start);
      for (const [u, h] of Object.entries(c.features)) (i = s[u]) == null || i.set(h.subarray(o.start, o.end), o.start);
    }
    return { objectCount: n, objectArea: r, features: s };
  }
  lane(t) {
    const e = this.lanes[t];
    if (!e.worker) {
      if (this.disposed) throw new Error("the image service has been disposed");
      const n = this.factory(t);
      n.onmessage = (r) => this.receive(r.data), n.onerror = (r) => {
        for (const s of [...this.pending.values()])
          s.lane === t && this.fail(s.requestId, new Error(`the image worker failed${r != null && r.message ? `: ${r.message}` : ""}; reload the page if this persists`));
      }, e.worker = n;
    }
    return e;
  }
  ensureOpen(t, e) {
    const n = this.lane(t), r = n.opened.get(e);
    if (r) return r;
    const s = this.sources.get(e);
    if (!s) return Promise.reject(new Error("no cell images are attached to this file"));
    let i;
    if (s.kind === "tiff-folder")
      if (s.handle) i = { kind: "tiff-folder", handle: s.handle, naming: s.naming };
      else if (s.files) i = { kind: "tiff-files", files: s.files };
      else return Promise.reject(new Error(`the cell images folder ${s.fileName} has not been found`));
    else {
      if (!s.file) return Promise.reject(new Error(`the cell images file ${s.fileName} has not been found`));
      i = { kind: "file", file: s.file };
    }
    const o = new Promise((c, u) => {
      const h = (l) => {
        if ((l.type === "source-ready" || l.type === "source-error") && l.fileKey === e && this.sources.get(e) !== s)
          this.sourceListeners.delete(h), u(new m());
        else if (l.type === "source-ready" && l.fileKey === e) {
          this.sourceListeners.delete(h);
          const d = A(l), g = this.sourceInfo.get(e) ?? d;
          this.sourceInfo.set(e, g), c(g);
        } else l.type === "source-error" && l.fileKey === e && (this.sourceListeners.delete(h), n.opened.delete(e), u(new Error(l.message)));
      };
      this.sourceListeners.add(h), n.worker.postMessage({
        protocol: p,
        type: "open-source",
        fileKey: e,
        source: i,
        eventCount: s.eventCount,
        ...this.sourceInfo.has(e) ? { scaleSample: 0 } : {}
      });
    });
    return n.opened.set(e, o), o;
  }
  receive(t) {
    var s;
    const e = t;
    if (!e || e.protocol !== p) return;
    if (e.type === "source-ready" || e.type === "source-error") {
      for (const i of [...this.sourceListeners]) i(e);
      return;
    }
    if (e.type === "classify-progress" || e.type === "classified") {
      const i = this.classifying.get(e.fileKey);
      if (!i) return;
      const o = (s = i.parts) == null ? void 0 : s.find((u) => u.requestId === e.requestId);
      if (o) {
        if (e.type === "classify-progress") {
          o.done = Math.max(0, Math.min(o.end, e.done) - o.start);
          const l = i.parts.reduce((d, g) => d + (g.result ? g.end - g.start : g.done), 0);
          for (const d of [...i.listeners]) d(l, e.total);
          return;
        }
        if (o.result = e, i.parts.some((l) => !l.result)) return;
        const u = this.joinParts(i.parts);
        this.classifications.set(e.fileKey, u), this.classifying.delete(e.fileKey);
        const h = u.objectCount.length;
        for (const l of [...i.listeners]) l(h, h);
        i.resolve(u);
        return;
      }
      if (i.requestId !== e.requestId) return;
      if (e.type === "classify-progress") {
        for (const u of [...i.listeners]) u(e.done, e.total);
        return;
      }
      const c = { objectCount: e.objectCount, objectArea: e.objectArea, features: e.features };
      this.classifications.set(e.fileKey, c), this.classifying.delete(e.fileKey), i.resolve(c);
      return;
    }
    const n = [...this.classifying.entries()].find(([, i]) => {
      var o;
      return i.requestId === e.requestId || ((o = i.parts) == null ? void 0 : o.some((c) => c.requestId === e.requestId));
    });
    if (n) {
      const [i, o] = n;
      this.classifying.delete(i), o.parts && this.cancelCount(o), o.reject(e.type === "cancelled" ? new m() : new Error(e.type === "error" ? e.message : "classification failed"));
      return;
    }
    const r = this.pending.get(e.requestId);
    if (!r) {
      e.type === "image" && C({ kind: "image", image: e });
      return;
    }
    if (this.settle(r), e.type === "image") {
      const i = { kind: "image", image: e };
      this.remember(r.cacheKey, i, B(e));
      for (const o of r.waiters) o.resolve(i);
    } else if (e.type === "no-image") {
      const i = { kind: "no-image" };
      this.remember(r.cacheKey, i, 0);
      for (const o of r.waiters) o.resolve(i);
    } else if (e.type === "cancelled")
      for (const i of r.waiters) i.reject(new m());
    else
      for (const i of r.waiters) i.reject(new Error(e.message));
  }
  settle(t) {
    t.timer && clearTimeout(t.timer), t.timer = null, this.pending.delete(t.requestId), this.inflight.get(t.cacheKey) === t && this.inflight.delete(t.cacheKey);
  }
  fail(t, e) {
    const n = this.pending.get(t);
    if (n) {
      this.settle(n);
      for (const r of n.waiters) r.reject(e);
    }
  }
  remember(t, e, n) {
    if (!(n > this.bitmapBudget)) {
      for (this.cache.has(t) && this.evict(t); this.cacheHeld + n > this.bitmapBudget && this.cache.size > 0; )
        this.evict(this.cache.keys().next().value);
      this.cache.set(t, { result: e, bytes: n }), this.cacheHeld += n;
    }
  }
  evict(t) {
    const e = this.cache.get(t);
    e && (this.cache.delete(t), this.cacheHeld -= e.bytes, C(e.result));
  }
}
export {
  W as ImageService,
  m as RenderCancelled
};
