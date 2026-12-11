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
const P = 128 * 1024 * 1024, x = 1e4;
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
    for (const o of Object.values(a.image.channels)) (s = (r = o.bitmap) == null ? void 0 : r.close) == null || s.call(r);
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
    this.factory = t.workerFactory ?? S, this.bitmapBudget = t.bitmapBudgetBytes ?? P, this.timeoutMs = t.timeoutMs ?? x, this.countWorkerCount = Math.max(1, Math.floor(t.countWorkers ?? O()));
  }
  /** Register a sample's source; the workers open it when a lane first needs it. */
  attach(t, e) {
    this.sources.get(t) !== e && (this.detach(t), this.sources.set(t, e));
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
        for (const o of s.waiters) o.reject(new m());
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
      const i = `cls-${++this.nextId}`;
      let c, u;
      const h = new Promise((d, g) => {
        c = d, u = g;
      });
      h.catch(() => {
      }), r = { requestId: i, promise: h, resolve: c, reject: u, listeners: /* @__PURE__ */ new Set() }, this.classifying.set(t, r);
      const l = r;
      this.ensureOpen("batch", t).then(async (d) => {
        var M, $;
        if (this.classifying.get(t) !== l) return;
        const g = ((M = this.sources.get(t)) == null ? void 0 : M.mask) ?? null, v = ($ = this.sourceInfo.get(t)) == null ? void 0 : $.scale, k = { ...g ? { slot: g.slot, fraction: g.fraction } : {}, ...v ? { scale: v } : {} }, b = Math.min(this.countWorkerCount, Math.max(1, Math.ceil(d.eventCount / 256)));
        if (b <= 1) {
          this.lane("batch").worker.postMessage({
            protocol: p,
            type: "classify",
            requestId: i,
            fileKey: t,
            ...Object.keys(k).length ? { options: k } : {}
          });
          return;
        }
        const y = this.countPool(b);
        if (await Promise.all(y.map((w) => this.openOnCountLane(w, t))), this.classifying.get(t) !== l) return;
        const I = d.eventCount;
        l.parts = y.map((w, j) => ({
          requestId: `${i}#${j}`,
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
    let o = !1;
    return {
      promise: s.promise,
      cancel: () => {
        o || (o = !0, e && s.listeners.delete(e), !(s.listeners.size > 0 || this.classifying.get(t) !== s) && (this.classifying.delete(t), this.cancelCount(s), s.reject(new m())));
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
    const s = this.cacheKey(t, e, n), o = this.cached(t, e, n);
    if (o) return { promise: Promise.resolve(o), cancel: () => {
    } };
    const i = this.inflight.get(s);
    if (i && i.lane === r) return this.join(i);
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
    const r = (n.outline ? `|o${n.outline.slot ?? ""}:${n.outline.fraction ?? ""}` : "") + (n.grey && n.grey.length ? `|g${[...n.grey].sort((o, i) => o - i).join(",")}` : ""), s = `c${n.composite ? 1 : 0}|s${[...n.channels].sort((o, i) => o - i).join(",")}${r}`;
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
          for (const o of [...n.waiting]) o(s);
          return;
        }
        this.receive(r.data);
      }, e.onerror = (r) => {
        var s;
        for (const [o, i] of [...this.classifying.entries()])
          (s = i.parts) != null && s.some((c) => c.lane === n) && (this.classifying.delete(o), this.cancelCount(i), i.reject(new Error(`an image worker failed${r != null && r.message ? `: ${r.message}` : ""}; reload the page if this persists`)));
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
    const o = new Promise((i, c) => {
      const u = (h) => {
        h.type === "source-ready" && h.fileKey === e ? (t.waiting.delete(u), i()) : h.type === "source-error" && h.fileKey === e && (t.waiting.delete(u), t.opened.delete(e), c(new Error(h.message)));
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
    return t.opened.set(e, o), o;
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
    var o;
    const e = t[0].result, n = e.objectCount.slice(), r = e.objectArea.slice(), s = {};
    for (const [i, c] of Object.entries(e.features)) s[i] = c.slice();
    for (const i of t.slice(1)) {
      const c = i.result;
      n.set(c.objectCount.subarray(i.start, i.end), i.start), r.set(c.objectArea.subarray(i.start, i.end), i.start);
      for (const [u, h] of Object.entries(c.features)) (o = s[u]) == null || o.set(h.subarray(i.start, i.end), i.start);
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
    let o;
    if (s.kind === "tiff-folder")
      if (s.handle) o = { kind: "tiff-folder", handle: s.handle, naming: s.naming };
      else if (s.files) o = { kind: "tiff-files", files: s.files };
      else return Promise.reject(new Error(`the cell images folder ${s.fileName} has not been found`));
    else {
      if (!s.file) return Promise.reject(new Error(`the cell images file ${s.fileName} has not been found`));
      o = { kind: "file", file: s.file };
    }
    const i = new Promise((c, u) => {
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
        source: o,
        eventCount: s.eventCount,
        ...this.sourceInfo.has(e) ? { scaleSample: 0 } : {}
      });
    });
    return n.opened.set(e, i), i;
  }
  receive(t) {
    var s;
    const e = t;
    if (!e || e.protocol !== p) return;
    if (e.type === "source-ready" || e.type === "source-error") {
      for (const o of [...this.sourceListeners]) o(e);
      return;
    }
    if (e.type === "classify-progress" || e.type === "classified") {
      const o = this.classifying.get(e.fileKey);
      if (!o) return;
      const i = (s = o.parts) == null ? void 0 : s.find((u) => u.requestId === e.requestId);
      if (i) {
        if (e.type === "classify-progress") {
          i.done = Math.max(0, Math.min(i.end, e.done) - i.start);
          const l = o.parts.reduce((d, g) => d + (g.result ? g.end - g.start : g.done), 0);
          for (const d of [...o.listeners]) d(l, e.total);
          return;
        }
        if (i.result = e, o.parts.some((l) => !l.result)) return;
        const u = this.joinParts(o.parts);
        this.classifications.set(e.fileKey, u), this.classifying.delete(e.fileKey);
        const h = u.objectCount.length;
        for (const l of [...o.listeners]) l(h, h);
        o.resolve(u);
        return;
      }
      if (o.requestId !== e.requestId) return;
      if (e.type === "classify-progress") {
        for (const u of [...o.listeners]) u(e.done, e.total);
        return;
      }
      const c = { objectCount: e.objectCount, objectArea: e.objectArea, features: e.features };
      this.classifications.set(e.fileKey, c), this.classifying.delete(e.fileKey), o.resolve(c);
      return;
    }
    const n = [...this.classifying.entries()].find(([, o]) => {
      var i;
      return o.requestId === e.requestId || ((i = o.parts) == null ? void 0 : i.some((c) => c.requestId === e.requestId));
    });
    if (n) {
      const [o, i] = n;
      this.classifying.delete(o), i.parts && this.cancelCount(i), i.reject(e.type === "cancelled" ? new m() : new Error(e.type === "error" ? e.message : "classification failed"));
      return;
    }
    const r = this.pending.get(e.requestId);
    if (!r) {
      e.type === "image" && C({ kind: "image", image: e });
      return;
    }
    if (this.settle(r), e.type === "image") {
      const o = { kind: "image", image: e };
      this.remember(r.cacheKey, o, B(e));
      for (const i of r.waiters) i.resolve(o);
    } else if (e.type === "no-image") {
      const o = { kind: "no-image" };
      this.remember(r.cacheKey, o, 0);
      for (const i of r.waiters) i.resolve(o);
    } else if (e.type === "cancelled")
      for (const o of r.waiters) o.reject(new m());
    else
      for (const o of r.waiters) o.reject(new Error(e.message));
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
