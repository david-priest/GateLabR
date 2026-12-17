/**
 * Write the synthetic GateLab workspace files under tests/testthat/fixtures/workspace-io/ with
 * GateLab's own FCS writer and workspace packers, and the oracle the R tests check
 * gatelabReadWorkspace() against: the channel keys and values GateLab reads from each file, and the
 * memberships GateLab's engine gives every population of every hierarchy, in the payload "Save to
 * SCE" sends. Also the keys GateLab's resolveChannels gives a set of synthetic channel lists, which
 * GateLabR derives again from $PnN and $PnS.
 *
 * The linked workspace refers to FCS files that are not written: they are the portable bundle's,
 * which the R tests unpack (linked_fcs_dir()), since the repository commits no FCS file.
 *
 * Everything is synthetic: generic detector names, common markers, made-up sample and population
 * names, events from a seeded generator and fixed ids, so a run against the same GateLab checkout
 * rewrites the same contents (each ZIP entry carries the time it was written).
 *
 * The compensated workspaces and their oracle (compensated-oracle.json) need a GateLab checkout whose
 * evaluateWorkspaceArchive has the compensatedColumns option (GateLab-dev PR 1031); the oracle is
 * what that evaluator returns, with the values it writes.
 *
 * Build it against the GateLab checkout of the embedded core (inst/react-app/CORE_PROVENANCE.json),
 * then run it from the GateLabR checkout:
 *
 *   GL=<path to a GateLab checkout with node_modules installed>
 *   "$GL/node_modules/.bin/esbuild" tools/workspace-fixtures.ts --bundle --platform=node --format=esm \
 *     --packages=external --alias:@gatelab="$GL/src" --outfile="$GL/node_modules/.cache/workspace-fixtures.mjs"
 *   node "$GL/node_modules/.cache/workspace-fixtures.mjs" tests/testthat/fixtures/workspace-io
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseFcs, type FcsFile } from "@gatelab/engine/fcs";
import { writeFcs, type FcsExportChannel } from "@gatelab/engine/fcsExport";
import { Sample } from "@gatelab/engine/sample";
import { resolveChannels } from "@gatelab/engine/channels";
import { detectInstrumentType } from "@gatelab/engine/transforms";
import { cloneHierarchyTree, fileHierarchyId, type StoredHierarchy } from "@gatelab/engine/hierarchies";
import { packWorkspace, packWorkspaceReference, type WorkspaceFile } from "@gatelab/engine/workspace";
import type { Gate, PopulationMap, Vertex } from "@gatelab/engine/models";
import { workspaceSampleRecord } from "@gatelab/workspaceRecords";
import { openWorkspace } from "@gatelab/headless/workspace";
import { memberships as fileMemberships, packMembership } from "@gatelab/headless/headless";
import { coreReducer, initialCoreState, recomputeGating } from "@gatelab/store";
import { buildHostedMemberships, gatingStateForTree, type HierarchyTree } from "@gatelab/host/hostedMemberships";
import { evaluateWorkspaceArchive, type WorkspaceEvaluation } from "@gatelab/headless/evaluate";
import { CompensationManager, type CompensationWorkerLike } from "@gatelab/engine/compensationManager";
import { validateAndCanonicalizeCompensationMatrix } from "@gatelab/engine/compensationProfile";
import { createCompensationBaselineProfile, type CompensationProfileRecord } from "@gatelab/engine/compensationProfileRecord";
import { SAMPLE_ASSAY_BINDING_SCHEMA, WORKSPACE_COMPENSATION_SCHEMA } from "@gatelab/engine/workspaceCompensation";
import {
  createPortableWorkspaceV3ArchivePlan,
  migrateWorkspaceV2ToV3,
  packWorkspaceV3Reference,
  writePortableWorkspaceV3Archive,
  type WorkspaceFileV3,
} from "@gatelab/engine/workspaceV3";
import type { CompensationWorkerRequest, CompensationWorkerResponse } from "@gatelab/workers/compensationProtocol";
import { createCompensationWorkerRuntime } from "@gatelab/workers/compensationWorkerRuntime";

const [outDir] = process.argv.slice(2);
if (!outDir) throw new Error("usage: workspace-fixtures.mjs <out-dir>");
mkdirSync(outDir, { recursive: true });

/** mulberry32: a small seeded generator, so the events never change between runs. */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------------------
// Synthetic flow files: one panel, three samples. Two channels share the marker CD8, which GateLab
// tells apart by $PnN; one fluorescence channel has no marker.
// ---------------------------------------------------------------------------

const FLOW_CHANNELS: FcsExportChannel[] = [
  { name: "FSC-A", desc: "" },
  { name: "SSC-A", desc: "" },
  { name: "FL1-A", desc: "CD3" },
  { name: "FL2-A", desc: "CD4" },
  { name: "FL3-A", desc: "CD8" },
  { name: "FL4-A", desc: "CD8" },
  { name: "FL5-A", desc: "" },
  { name: "Time", desc: "" },
];
const N_EVENTS = 240;

function flowEvents(seed: number, shift: number): number[][] {
  const r = rng(seed);
  const normal = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const fluor = () => (r() < 0.5 ? 300 * normal() : Math.pow(10, 2.6 + 2 * r()));
  const cols: number[][] = FLOW_CHANNELS.map(() => []);
  for (let i = 0; i < N_EVENTS; i++) {
    const cell = r() < 0.75;
    const values = [
      cell ? 40_000 + shift + 150_000 * r() : 3_000 + 20_000 * r(),
      cell ? 30_000 + 130_000 * r() : 2_000 + 15_000 * r(),
      fluor(), fluor(), fluor(), fluor(), fluor(),
      i,
    ];
    values.forEach((v, j) => cols[j].push(Math.round(v)));
  }
  return cols;
}

const SAMPLES = [
  { id: "0a6f2c1e-0000-4000-8000-000000000001", file: "D1.fcs", sampleId: "D1", condition: "control", seed: 101, shift: 0, btim: "10:00:00" },
  { id: "0a6f2c1e-0000-4000-8000-000000000002", file: "D2.fcs", sampleId: "D2", condition: "control", seed: 202, shift: 15_000, btim: "10:10:00" },
  { id: "0a6f2c1e-0000-4000-8000-000000000003", file: "D3.fcs", sampleId: "D3", condition: "treated", seed: 303, shift: -5_000, btim: "10:20:00" },
];

const fcsBytes = SAMPLES.map((s) => writeFcs(
  flowEvents(s.seed, s.shift).map((col) => Float32Array.from(col)),
  FLOW_CHANNELS.map((c) => ({ ...c, range: 262144 })),
  { keywords: [["$FIL", s.file], ["$DATE", "24-NOV-2026"], ["$BTIM", s.btim], ["$ETIM", s.btim.replace(":00:", ":05:").replace(":10:", ":15:").replace(":20:", ":25:")]] },
));
const flowSamples = fcsBytes.map((bytes) => new Sample(parseFcs(bytes.slice().buffer)));
flowSamples[0].applyLabelOverrides({ CD3: "CD3 (label)" });

// ---------------------------------------------------------------------------
// Gating: one tree, a tailored copy for D2, and a group (D3) with its own coordinates.
// ---------------------------------------------------------------------------

let counter = 0;
const nextId = (prefix: string) => `${prefix}-${String(++counter).padStart(3, "0")}`;
const rect = (x0: number, y0: number, x1: number, y1: number): Vertex[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

function gate(name: string, fields: Record<string, unknown>): Gate {
  return { gate_id: nextId("gate"), name, color: "#1f77b4", label_offset: null, ...fields } as unknown as Gate;
}

function population(name: string, refs: { gate_id: string; include: boolean; quadrant?: number }[], parent: string | null) {
  return {
    population_id: nextId("pop"), name, gate_refs: refs, gate_logic: "and" as const,
    parent_id: parent, children: [] as string[], event_count: null, percent_of_parent: null,
  };
}

const viewed = flowSamples[0];
const cells = gate("Cells", {
  gate_type: "polygon", x_channel: "FSC-A", y_channel: "SSC-A", space: "raw",
  vertices: [[30_000, 20_000], [210_000, 25_000], [200_000, 175_000], [35_000, 160_000]],
});
const cd3 = gate("CD3_positive", {
  gate_type: "rectangle", x_channel: "CD3", y_channel: "CD4", space: "display",
  transforms: viewed.gateTransformSnapshot("CD3", "CD4"), bounds: "closed",
  vertices: rect(0.45, 0.0, 1.0, 1.0),
});
const quad = gate("CD4_CD8", {
  gate_type: "quadrant", x_channel: "CD4", y_channel: "CD8 (FL3-A)", space: "raw", center: [1_500, 1_500],
});
const gates: Record<string, Gate> = Object.fromEntries([cells, cd3, quad].map((g) => [g.gate_id, g]));

const root = population("All Events", [], null);
const pCells = population("Cells", [{ gate_id: cells.gate_id, include: true }], root.population_id);
const pDebris = population("Debris", [{ gate_id: cells.gate_id, include: false }], root.population_id);
const pCd3 = population("CD3_positive", [{ gate_id: cd3.gate_id, include: true }], pCells.population_id);
const pQ1 = population("CD4_positive", [{ gate_id: quad.gate_id, include: true, quadrant: 1 }], pCd3.population_id);
const pQ3 = population("CD8_positive", [{ gate_id: quad.gate_id, include: true, quadrant: 3 }], pCd3.population_id);
root.children.push(pCells.population_id, pDebris.population_id);
pCells.children.push(pCd3.population_id);
pCd3.children.push(pQ1.population_id, pQ3.population_id);
const populations: PopulationMap = Object.fromEntries(
  [root, pCells, pDebris, pCd3, pQ1, pQ3].map((p) => [p.population_id, p]),
) as PopulationMap;

const invert = (map: Record<string, string>) => Object.fromEntries(Object.entries(map).map(([a, b]) => [b, a]));

/** A copy of `source` with fixed ids, as the app makes a file's or a group's copy. */
function copyOf(id: string, name: string, source: { id: string; gates: Record<string, Gate>; gate_order: string[]; populations: PopulationMap; root_population_id: string }, owner: Record<string, unknown>, move: (g: Gate) => Gate): StoredHierarchy {
  const clone = cloneHierarchyTree(source.populations, source.root_population_id, source.gates, source.gate_order);
  // Fixed ids in place of the clone's random ones.
  const popIds = Object.fromEntries(Object.keys(clone.populations).map((pid) => [pid, `${id}-${clone.populations[pid].name}`]));
  const gateIds = Object.fromEntries(Object.keys(clone.gates).map((gid) => [gid, `${id}-${clone.gates[gid].name}`]));
  const renamePop = (pid: string | null) => (pid === null ? null : popIds[pid]);
  const copyPops: PopulationMap = Object.fromEntries(Object.entries(clone.populations).map(([pid, p]) => [popIds[pid], {
    ...p,
    population_id: popIds[pid],
    parent_id: renamePop(p.parent_id),
    children: p.children.map((c) => popIds[c]),
    gate_refs: p.gate_refs.map((ref) => ({ ...ref, gate_id: gateIds[ref.gate_id] })),
  }])) as PopulationMap;
  const copyGates = Object.fromEntries(Object.entries(clone.gates).map(([gid, g]) => [gateIds[gid], move({ ...g, gate_id: gateIds[gid] } as Gate)]));
  const sourceGateIds = Object.fromEntries(Object.entries(invert(clone.gateIdMap)).map(([copyId, sourceId]) => [gateIds[copyId], sourceId]));
  const sourcePopIds = Object.fromEntries(Object.entries(invert(clone.idMap)).map(([copyId, sourceId]) => [popIds[copyId], sourceId]));
  return {
    id, name, structure_locked: true, source_hierarchy_id: source.id,
    source_gate_ids: sourceGateIds, source_population_ids: sourcePopIds,
    gates: copyGates, gate_order: clone.gate_order.map((gid) => gateIds[gid]), populations: copyPops,
    root_population_id: popIds[clone.root_population_id], active_population_id: popIds[clone.root_population_id],
    selected_pop_ids: [],
    ...owner,
  } as StoredHierarchy;
}

const main = { id: "tree-main", gates, gate_order: [cells.gate_id, cd3.gate_id, quad.gate_id], populations, root_population_id: root.population_id };
// D2's own Cells gate, moved up the FSC axis.
const d2Copy = copyOf("tree-d2", "D2.fcs · Tree", main, { owner_sample_id: SAMPLES[1].id }, (g) =>
  g.name === "Cells" ? { ...g, vertices: (g as { vertices: Vertex[] }).vertices.map(([x, y]) => [x + 20_000, y] as Vertex) } as Gate : g);
// The group's CD3 gate, narrower; D3 follows it through a copy of its own.
const groupTree = copyOf("tree-group", "treated · Tree", main, { owner_group_id: "group-treated" }, (g) =>
  g.name === "CD3_positive" ? { ...g, vertices: rect(0.55, 0.0, 1.0, 1.0) } as Gate : g);
const d3Copy = copyOf("tree-d3", "D3.fcs · treated · Tree", { ...groupTree, root_population_id: groupTree.root_population_id! }, { owner_sample_id: SAMPLES[2].id }, (g) => g);

const hierarchyRef = (h: StoredHierarchy) => ({
  id: h.id, name: h.name,
  ...(h.owner_sample_id ? { owner_sample_id: h.owner_sample_id } : {}),
  ...(h.owner_group_id ? { owner_group_id: h.owner_group_id } : {}),
  structure_locked: true, source_hierarchy_id: h.source_hierarchy_id,
});
const stored = (h: StoredHierarchy) => {
  const { selected_pop_ids: _unused, ...rest } = h;
  void _unused;
  return rest;
};

function workspace(storage: "bundle" | "reference", compensate = false): WorkspaceFile {
  const samples = SAMPLES.map((s, i) => workspaceSampleRecord(
    { id: s.id, name: s.file, sample: flowSamples[i] },
    i,
    {
      metadata: { sample_id: s.sampleId, condition: s.condition },
      hierarchyId: i === 1 ? d2Copy.id : i === 2 ? d3Copy.id : undefined,
      groupId: i === 2 ? "group-treated" : undefined,
      compensationPending: false,
    },
  ));
  if (compensate) samples[1].compensationOn = true;
  void storage;
  return {
    format: "gatelab-workspace",
    version: 2,
    workspaceId: "workspace-synthetic",
    savedAt: "2026-11-24T00:00:00.000Z",
    app: "GateLab (synthetic fixture)",
    samples,
    activeSample: 0,
    gating: {
      gates: main.gates,
      gate_order: main.gate_order,
      populations: main.populations,
      root_population_id: main.root_population_id,
      active_population_id: main.root_population_id,
      selected_gate_id: null,
      hierarchies: [{ id: main.id, name: "Tree" }, hierarchyRef(d2Copy), hierarchyRef(groupTree), hierarchyRef(d3Copy)],
      active_hierarchy_id: main.id,
      stored_hierarchies: [stored(d2Copy), stored(groupTree), stored(d3Copy)] as never,
      perFileHierarchies: true,
      groups: [{ id: "group-treated", name: "treated" }],
      perFileHierarchyCopiesInitialized: true,
    },
    scales: {
      globalScales: { "FSC-A": [0, 262_144], CD3: [-0.05, 1] },
      lockBetweenFiles: false,
      perSampleGlobalScales: Object.fromEntries(SAMPLES.map((s, i) => [s.id, { "SSC-A": [0, 200_000 + 10_000 * i] }])),
    },
    display: { xChannel: "FSC-A", yChannel: "SSC-A", mode: "pseudocolor", maxEvents: 50_000, contourThreshold: 5 },
  };
}

const fcsByPath = (ws: WorkspaceFile) => Object.fromEntries(ws.samples.map((s, i) => [s.dataPath, fcsBytes[i]]));
const portable = workspace("bundle");
const portableBytes = packWorkspace(portable, fcsByPath(portable));
writeFileSync(join(outDir, "portable.gatelab"), portableBytes);
const linked = workspace("reference");
writeFileSync(join(outDir, "linked.gatelab"), packWorkspaceReference(linked));
// The linked workspace's FCS files are the portable bundle's (fcsBytes); the repository commits no FCS
// file (.gitignore), so the R tests unpack them from portable.gatelab (helper-workspace-io.R).
const compensated = workspace("bundle", true);
writeFileSync(join(outDir, "compensated.gatelab"), packWorkspace(compensated, fcsByPath(compensated)));

// ---------------------------------------------------------------------------
// A mass cytometry workspace: two samples, gates in display space with no transforms, as GateLab
// keeps CyTOF gates, evaluated through each sample's arcsinh cofactor.
// ---------------------------------------------------------------------------

const CYTOF_CHANNELS: FcsExportChannel[] = [
  { name: "Time", desc: "" },
  { name: "Event_length", desc: "" },
  { name: "In113Di", desc: "CD3" },
  { name: "Pr141Di", desc: "CD4" },
  { name: "Nd142Di", desc: "" },
  { name: "Ir191Di", desc: "DNA1" },
  { name: "Ir193Di", desc: "DNA1" },
];
function cytofEvents(seed: number): number[][] {
  const r = rng(seed);
  const cols: number[][] = CYTOF_CHANNELS.map(() => []);
  for (let i = 0; i < N_EVENTS; i++) {
    const bright = () => (r() < 0.5 ? r() * 5 : 20 + r() * 400);
    [i * 10, 20 + Math.floor(r() * 40), bright(), bright(), bright(), 100 + r() * 900, 200 + r() * 1800]
      .forEach((v, j) => cols[j].push(Math.round(v * 100) / 100));
  }
  return cols;
}
const CYTOF_SAMPLES = [
  { id: "1b7e3d2f-0000-4000-8000-000000000001", file: "C1.fcs", seed: 11 },
  { id: "1b7e3d2f-0000-4000-8000-000000000002", file: "C2.fcs", seed: 22 },
];
const cytofBytes = CYTOF_SAMPLES.map((s) => writeFcs(
  cytofEvents(s.seed).map((col) => Float32Array.from(col)),
  CYTOF_CHANNELS.map((c) => ({ ...c, range: 1024 })),
  { keywords: [["$FIL", s.file]] },
));
const cytofSamples = cytofBytes.map((bytes) => new Sample(parseFcs(bytes.slice().buffer)));
cytofSamples[1].setCytofCofactor(10);
const dna = gate("DNA", {
  gate_type: "rectangle", x_channel: "DNA1 (Ir191Di)", y_channel: "DNA1 (Ir193Di)", bounds: "closed",
  vertices: rect(Math.asinh(200 / 5), Math.asinh(400 / 5), Math.asinh(2000 / 5), Math.asinh(4000 / 5)),
});
const cRoot = population("All Events", [], null);
const cDna = population("Intact", [{ gate_id: dna.gate_id, include: true }], cRoot.population_id);
cRoot.children.push(cDna.population_id);
const cytofWorkspace: WorkspaceFile = {
  format: "gatelab-workspace",
  version: 2,
  workspaceId: "workspace-synthetic-cytof",
  savedAt: "2026-11-24T00:00:00.000Z",
  app: "GateLab (synthetic fixture)",
  samples: CYTOF_SAMPLES.map((s, i) => workspaceSampleRecord(
    { id: s.id, name: s.file, sample: cytofSamples[i] }, i, { compensationPending: false },
  )),
  activeSample: 0,
  gating: {
    gates: { [dna.gate_id]: dna },
    gate_order: [dna.gate_id],
    populations: { [cRoot.population_id]: cRoot, [cDna.population_id]: cDna } as PopulationMap,
    root_population_id: cRoot.population_id,
    active_population_id: cRoot.population_id,
    selected_gate_id: null,
  },
  scales: { globalScales: {} },
  display: { xChannel: "DNA1 (Ir191Di)", yChannel: "DNA1 (Ir193Di)", mode: "pseudocolor", maxEvents: 50_000, contourThreshold: 5 },
};
const cytofBytesByPath = Object.fromEntries(cytofWorkspace.samples.map((s, i) => [s.dataPath, cytofBytes[i]]));
const cytofPortable = packWorkspace(cytofWorkspace, cytofBytesByPath);
writeFileSync(join(outDir, "cytof.gatelab"), cytofPortable);

// ---------------------------------------------------------------------------
// The oracle: what GateLab's engine reads and decides for each workspace.
// ---------------------------------------------------------------------------

async function evaluate(bytes: Uint8Array, path: string, ws: WorkspaceFile) {
  const files = await openWorkspace(bytes, path, []);
  const gating = ws.gating;
  const fileHierarchies: Record<string, string> = {};
  const fileGroups: Record<string, string> = {};
  ws.samples.forEach((s) => {
    if (s.hierarchyId) fileHierarchies[s.sampleId!] = s.hierarchyId;
    if (s.groupId) fileGroups[s.sampleId!] = s.groupId;
  });
  // The store as the app loads the workspace (src/headless/workspace.ts, App.tsx).
  const state = coreReducer(initialCoreState(), {
    type: "loadWorkspace",
    gates: gating.gates,
    gate_order: gating.gate_order,
    populations: gating.populations,
    root_population_id: gating.root_population_id,
    active_population_id: gating.active_population_id,
    selected_gate_id: gating.selected_gate_id,
    hierarchies: gating.hierarchies,
    active_hierarchy_id: gating.active_hierarchy_id,
    stored_hierarchies: gating.stored_hierarchies?.map((h) => ({ ...h, gates: h.gates!, gate_order: h.gate_order!, selected_pop_ids: [] })) as never,
    file_hierarchies: gating.perFileHierarchies === true ? fileHierarchies : {},
    groups: gating.groups ?? [],
    file_groups: fileGroups,
  } as never);
  const samples = files.map((g, i) => ({
    sampleId: ws.samples[i].sampleId!,
    eventCount: g.sample.fcs.nEvents,
    name: ws.samples[i].fileName,
    hierarchyId: fileHierarchyId(state.file_hierarchies[ws.samples[i].sampleId!], state.hierarchies),
    gatingFor: (tree: HierarchyTree) => recomputeGating(g.sample, gatingStateForTree(state, tree)),
  }));
  const memberships = buildHostedMemberships(state, samples);
  return {
    samples: files.map((g, i) => ({
      sampleId: ws.samples[i].sampleId,
      fileName: ws.samples[i].fileName,
      dataPath: ws.samples[i].dataPath,
      eventCount: g.sample.fcs.nEvents,
      instrument: g.sample.instrument,
      hierarchy: g.hierarchy,
      columns: g.sample.channels.map((c) => ({ key: c.key, pnn: c.pnn, pns: c.marker, fcsColumn: c.columnIndex })),
      values: g.sample.channels.map((c) => Array.from(g.sample.fcs.columns[c.columnIndex])),
      // The file's own tree, as the headless runner gates it: population name → packed bits.
      ownTree: Object.fromEntries(Object.entries(fileMemberships(g)).map(([id, mask]) => [
        g.tree.populations[id]?.name ?? id, packMembership(mask),
      ])),
    })),
    memberships,
  };
}

const oracle = {
  workspaces: {
    portable: await evaluate(portableBytes, "portable.gatelab", portable),
    cytof: await evaluate(cytofPortable, "cytof.gatelab", cytofWorkspace),
  },
  channelKeys: channelKeyCases(),
};
writeFileSync(join(outDir, "oracle.json"), JSON.stringify(oracle));

// ---------------------------------------------------------------------------
// resolveChannels on synthetic channel lists.
// ---------------------------------------------------------------------------

function channelKeyCases() {
  const cases: Record<string, [string, string | null, string?][]> = {
    "conventional flow, repeated markers": [
      ["FSC-A", null], ["SSC-A", null], ["FL1-A", "CD3"], ["FL2-A", "CD4"], ["FL3-A", "CD8"], ["FL4-A", "CD8"],
      ["FL5-A", ""], ["FL6-A", " CD19 "], ["Time", null],
    ],
    "repeated parameter names": [["FSC-A", null], ["SSC-A", null], ["FL1-A", null], ["FL1-A", null], ["FL2-A", "FL2-A"]],
    "spectral unmixed": [
      ["FSC-A", null], ["FSC-H", null], ["SSC-A", null], ["SSC-B-A", null], ["V1-A", null], ["V2-A", null], ["B1-A", null],
      ["BV421-A", "CD3-A"], ["PE-A", "CD4-A"], ["APC-A", "CD8-A"], ["AF-A", null], ["Autofluorescence-A", null],
      ["LightLoss (Violet)-A", null], ["Time", null], ["Event_length", null],
    ],
    "spectral with imaging features": [
      ["FSC-A", null], ["SSC-A", null], ["V1-A", null, "area"], ["V2-A", null, "area"], ["V3-A", null, "height"],
      ["BV421-A", "CD3-A"], ["PE-A", "CD4-A"], ["Size (FSC)", "Size (FSC)", "size"], ["Eccentricity (SSC (Imaging))", null],
      ["Diffusivity (eGFP)", null, ""], ["Time", null],
    ],
    "unmixed markers without detectors": [
      ["FSC-A", null], ["SSC-A", null], ["HDR-T", null], ["FL1-A", "CD3-A"], ["FL2-A", "CD4-A"], ["FL3-A", null],
    ],
    "mass cytometry": [
      ["Time", null], ["Event_length", null], ["In113Di", "CD3"], ["Pr141Di", "CD4"], ["Nd142Di", null],
      ["Nd143Di", "Nd143Di"], ["Ir191Di", "DNA1"], ["Ir193Di", "DNA1"], ["Pt195Di", " "],
    ],
    "few metals and no suffix": [["Time", null], ["La139", "CD45"], ["Ce140", null], ["Event_length", null]],
  };
  return Object.entries(cases).map(([name, channels]) => {
    const fcs: FcsFile = {
      version: "FCS3.1", nEvents: 0, keywords: {}, spillover: null, columns: channels.map(() => new Float32Array(0)),
      instrument: detectInstrumentType(channels.map(([pnn]) => pnn)),
      channels: channels.map(([pnn, pns, feature], index) => ({
        index, name: pnn, marker: pns, bits: 32, range: 262144, ...(feature ? { feature } : {}),
      })),
    };
    return {
      name,
      channels: channels.map(([pnn, pns, feature]) => ({ pnn, pns, feature: feature ?? null })),
      instrument: fcs.instrument,
      keys: resolveChannels(fcs).map((c) => ({ key: c.key, column: c.columnIndex + 1 })),
    };
  });
}

// ---------------------------------------------------------------------------
// Compensated workspaces, read with the compensated values GateLab's engine computes.
//
// - compensated-spillover.gatelab: the flow workspace, portable, its files carrying $SPILLOVER;
//   D1 and D2 compensated, D3 not.
// - compensated-matrix-linked.gatelab: the flow workspace, linked to the portable bundle's files
//   (no $SPILLOVER), D2 and D3 compensated with a matrix saved with the workspace (version 4).
// - compensated-cytof.gatelab and compensated-cytof-linked.gatelab: the mass cytometry workspace
//   with a second gate on a compensated channel, as version 3, both samples bound to an NNLS
//   profile, C1 gated on it and C2 kept on its original values; portable (the compensated values
//   carried) and linked to cytof.gatelab's files.
// ---------------------------------------------------------------------------

const SPILL_CHANNELS = ["FL1-A", "FL2-A", "FL3-A", "FL4-A"];
const SPILL_MATRIX = [
  [1, 0.12, 0.02, 0],
  [0.05, 1, 0.15, 0.01],
  [0, 0.08, 1, 0.2],
  [0, 0, 0.1, 1],
];
const spillKeyword = [SPILL_CHANNELS.length, ...SPILL_CHANNELS, ...SPILL_MATRIX.flat()].join(",");
const spillBytes = SAMPLES.map((s) => writeFcs(
  flowEvents(s.seed, s.shift).map((col) => Float32Array.from(col)),
  FLOW_CHANNELS.map((c) => ({ ...c, range: 262144 })),
  { keywords: [["$FIL", s.file], ["$DATE", "24-NOV-2026"], ["$BTIM", s.btim], ["$ETIM", s.btim.replace(":00:", ":05:").replace(":10:", ":15:").replace(":20:", ":25:")], ["$SPILLOVER", spillKeyword]] },
));

/** The flow workspace over `samples`, each sample's record as the app writes it. */
function flowWorkspaceOf(samples: Sample[]): WorkspaceFile {
  const ws = workspace("bundle");
  ws.samples = SAMPLES.map((s, i) => workspaceSampleRecord(
    { id: s.id, name: s.file, sample: samples[i] },
    i,
    {
      metadata: { sample_id: s.sampleId, condition: s.condition },
      hierarchyId: i === 1 ? d2Copy.id : i === 2 ? d3Copy.id : undefined,
      groupId: i === 2 ? "group-treated" : undefined,
      compensationPending: false,
    },
  ));
  return ws;
}

const spillSamples = spillBytes.map((bytes) => new Sample(parseFcs(bytes.slice().buffer)));
spillSamples[0].setCompensation(true);
spillSamples[1].setCompensation(true);
const spillWorkspace = flowWorkspaceOf(spillSamples);
const spillBundle = packWorkspace(spillWorkspace, Object.fromEntries(spillWorkspace.samples.map((s, i) => [s.dataPath, spillBytes[i]])));
writeFileSync(join(outDir, "compensated-spillover.gatelab"), spillBundle);

const matrixSamples = fcsBytes.map((bytes) => new Sample(parseFcs(bytes.slice().buffer)));
for (const sample of matrixSamples.slice(1)) {
  sample.installExternalSpillover({ channels: SPILL_CHANNELS, matrix: SPILL_MATRIX }, "M1 matrix", { replaceEmbedded: true, leftOut: [] });
  sample.setCompensation(true);
}
const matrixWorkspace = flowWorkspaceOf(matrixSamples);
const matrixLinked = packWorkspaceReference(matrixWorkspace);
writeFileSync(join(outDir, "compensated-matrix-linked.gatelab"), matrixLinked);

class RuntimeWorker implements CompensationWorkerLike {
  onmessage: ((event: MessageEvent<CompensationWorkerResponse>) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  private readonly runtime = createCompensationWorkerRuntime({
    emit: (response) => this.onmessage?.({ data: response } as MessageEvent<CompensationWorkerResponse>),
  });
  postMessage(message: CompensationWorkerRequest): void { this.runtime.dispatch(message); }
  terminate(): void {}
}

const nnlsCanonical = validateAndCanonicalizeCompensationMatrix({
  sourceChannels: ["In113Di", "Pr141Di", "Nd142Di"],
  receiverChannels: ["In113Di", "Pr141Di", "Nd142Di"],
  matrix: [[1, 0.02, 0], [0, 1, 0.3], [0, 0, 1]],
}, "cytof-spillover");
if (!nnlsCanonical.ok) throw new Error("NNLS matrix");
const nnlsProfile: CompensationProfileRecord = await createCompensationBaselineProfile({
  kind: "cytof-spillover", method: "nnls", solverVersion: "coordinate-descent-qr-v1",
  solverSettings: { tolerance: 1e-10, kktTolerance: 1e-9, maxIterations: 1000, adaptationVersion: "identity-backed-v1" },
  matrix: nnlsCanonical.value, includedChannels: ["In113Di", "Pr141Di", "Nd142Di"],
}, { profileId: "profile-nnls-1", name: "N1 NNLS", createdAt: "2026-11-24T00:00:00.000Z", origin: { type: "uploaded", fileName: "n1.csv", format: "csv", sourceColumnHeader: "channel" } });

const nnlsSamples = cytofBytes.map((bytes) => new Sample(parseFcs(bytes.slice().buffer)));
nnlsSamples[1].setCytofCofactor(10);
const manager = new CompensationManager({ workspaceKey: "fixtures", workerFactory: () => new RuntimeWorker() });
const applied = await manager.apply({
  profile: nnlsProfile,
  targets: [{ sample: nnlsSamples[0], activeLayer: "compensated" }, { sample: nnlsSamples[1], activeLayer: "original" }],
});
manager.dispose();

const low142 = gate("Nd142_low", {
  gate_type: "rectangle", x_channel: "CD4", y_channel: "Nd142Di", bounds: "closed",
  vertices: rect(Math.asinh(20 / 5), Math.asinh(-1), Math.asinh(1000 / 5), Math.asinh(15 / 5)),
});
const cLow = population("Nd142_low", [{ gate_id: low142.gate_id, include: true }], cRoot.population_id);
const nnlsV2: WorkspaceFile = {
  ...cytofWorkspace,
  workspaceId: "workspace-synthetic-cytof-compensated",
  samples: CYTOF_SAMPLES.map((s, i) => workspaceSampleRecord(
    { id: s.id, name: s.file, sample: nnlsSamples[i] }, i, { compensationPending: false },
  )).map((record) => ({ ...record, compensationOn: false })),
  gating: {
    ...cytofWorkspace.gating,
    gates: { [dna.gate_id]: dna, [low142.gate_id]: low142 },
    gate_order: [dna.gate_id, low142.gate_id],
    populations: {
      [cRoot.population_id]: { ...cRoot, children: [cDna.population_id, cLow.population_id] },
      [cDna.population_id]: cDna,
      [cLow.population_id]: cLow,
    } as PopulationMap,
  },
};
const nnlsWorkspace: WorkspaceFileV3 = migrateWorkspaceV2ToV3(nnlsV2);
nnlsWorkspace.compensation = { schema: WORKSPACE_COMPENSATION_SCHEMA, lineages: [{ baselineProfileId: nnlsProfile.profileId, records: [nnlsProfile] }] };
nnlsWorkspace.samples.forEach((sample, i) => {
  const { runtimeIdentity: _r, ...binding } = applied.targets[i].binding as typeof applied.targets[number]["binding"] & { runtimeIdentity?: unknown };
  sample.assay = { schema: SAMPLE_ASSAY_BINDING_SCHEMA, activeLayer: i === 0 ? "compensated" : "original", compensatedLayer: binding as never };
});
const nnlsPlan = await createPortableWorkspaceV3ArchivePlan(
  nnlsWorkspace,
  nnlsWorkspace.samples.map((s, i) => ({ dataPath: s.dataPath, fcsBytes: cytofBytes[i], sample: nnlsSamples[i] })),
);
const nnlsChunks: Uint8Array[] = [];
await writePortableWorkspaceV3Archive(nnlsPlan, async (chunk) => { nnlsChunks.push(chunk.slice()); });
const nnlsPortable = new Uint8Array(nnlsChunks.reduce((n, c) => n + c.byteLength, 0));
nnlsChunks.reduce((offset, c) => { nnlsPortable.set(c, offset); return offset + c.byteLength; }, 0);
writeFileSync(join(outDir, "compensated-cytof.gatelab"), nnlsPortable);
const nnlsLinked = packWorkspaceV3Reference(nnlsWorkspace);
writeFileSync(join(outDir, "compensated-cytof-linked.gatelab"), nnlsLinked);

/** What GateLab's evaluator returns with compensatedColumns, the values written, and each file's own-tree bits. */
async function evaluateCompensated(input: Parameters<typeof evaluateWorkspaceArchive>[0], path: string, fcs: { name: string; path: string; bytes: Uint8Array }[]) {
  const written: Record<string, number[][]> = {};
  const evaluation: WorkspaceEvaluation = await evaluateWorkspaceArchive(input, {
    compensatedColumns: {
      write: (file, bytes) => {
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const n = bytes.byteLength / 4;
        const values = Array.from({ length: n }, (_, i) => view.getFloat32(i * 4, true));
        written[file] = values as unknown as number[][];
      },
    },
  });
  for (const sample of evaluation.samples) {
    const described = sample.compensatedColumns;
    if (!described) continue;
    const flat = written[described.path] as unknown as number[];
    written[described.path] = described.columns.map((_, k) => flat.slice(k * described.eventCount, (k + 1) * described.eventCount));
  }
  const bytes = input instanceof Uint8Array ? input : (input as { workspace: Uint8Array }).workspace;
  const files = await openWorkspace(bytes, path, fcs);
  return {
    evaluation,
    values: written,
    samples: files.map((g) => ({
      eventCount: g.sample.fcs.nEvents,
      ownTree: Object.fromEntries(Object.entries(fileMemberships(g)).map(([id, mask]) => [
        g.tree.populations[id]?.name ?? id, packMembership(mask),
      ])),
    })),
  };
}

const flowFcsInputs = matrixWorkspace.samples.map((s, i) => ({ name: s.fileName, path: s.fileName, bytes: fcsBytes[i] }));
const cytofFcsInputs = nnlsWorkspace.samples.map((s, i) => ({ name: s.fileName, path: s.fileName, bytes: cytofBytes[i] }));
const compensatedOracle = {
  workspaces: {
    spillover: await evaluateCompensated(spillBundle, "compensated-spillover.gatelab", []),
    matrixLinked: await evaluateCompensated({ workspace: matrixLinked, fcs: flowFcsInputs }, "compensated-matrix-linked.gatelab", flowFcsInputs),
    cytof: await evaluateCompensated(nnlsPortable, "compensated-cytof.gatelab", []),
    cytofLinked: await evaluateCompensated({ workspace: nnlsLinked, fcs: cytofFcsInputs }, "compensated-cytof-linked.gatelab", cytofFcsInputs),
  },
};
writeFileSync(join(outDir, "compensated-oracle.json"), JSON.stringify(compensatedOracle));
