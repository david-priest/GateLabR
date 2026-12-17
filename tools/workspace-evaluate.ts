/**
 * Evaluate a portable GateLab workspace with GateLab's own engine and write what it decides, the
 * oracle for gatelabWriteWorkspace(): for each sample the channel keys GateLab gives the file, its
 * event count and each population's membership in the file's own tree (packed bits, by population
 * name), and every population of every hierarchy in the payload "Save to SCE" sends. The R tests
 * require these memberships to be the ones stored in the object the bundle was written from.
 *
 * The bundle is written by GateLabR (tests/testthat/helper-workspace-io.R,
 * write_reference_bundles()), so the steps are, from the GateLabR checkout:
 *
 *   Rscript -e 'devtools::load_all(); source("tests/testthat/helper-workspace-io.R"); write_reference_bundles()'
 *   GL=<path to a GateLab checkout of the embedded core's commit, with node_modules installed>
 *   "$GL/node_modules/.bin/esbuild" tools/workspace-evaluate.ts --bundle --platform=node --format=esm \
 *     --packages=external --alias:@gatelab="$GL/src" --outfile="$GL/node_modules/.cache/workspace-evaluate.mjs"
 *   node "$GL/node_modules/.cache/workspace-evaluate.mjs" tests/testthat/fixtures/workspace-io/written-oracle.json \
 *     tests/testthat/fixtures/workspace-io/written-*.gatelab
 */
import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
import { fileHierarchyId } from "@gatelab/engine/hierarchies";
import { migrateWorkspaceToV2, readWorkspaceEnvelope, type WorkspaceFile } from "@gatelab/engine/workspace";
import { openWorkspace } from "@gatelab/headless/workspace";
import { memberships as fileMemberships, packMembership } from "@gatelab/headless/headless";
import { coreReducer, initialCoreState, recomputeGating } from "@gatelab/store";
import { buildHostedMemberships, gatingStateForTree, type HierarchyTree } from "@gatelab/host/hostedMemberships";

const [outFile, ...bundles] = process.argv.slice(2);
if (!outFile || bundles.length === 0) throw new Error("usage: workspace-evaluate.mjs <out.json> <bundle.gatelab>...");

async function evaluate(path: string) {
  const bytes = new Uint8Array(readFileSync(path));
  const ws = migrateWorkspaceToV2(readWorkspaceEnvelope(bytes).raw) as WorkspaceFile;
  const files = await openWorkspace(bytes, basename(path), []);
  const gating = ws.gating;
  const fileHierarchies: Record<string, string> = {};
  const fileGroups: Record<string, string> = {};
  ws.samples.forEach((s) => {
    if (s.hierarchyId) fileHierarchies[s.sampleId!] = s.hierarchyId;
    if (s.groupId) fileGroups[s.sampleId!] = s.groupId;
  });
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
  return {
    samples: files.map((g, i) => ({
      sampleId: ws.samples[i].sampleId,
      fileName: ws.samples[i].fileName,
      eventCount: g.sample.fcs.nEvents,
      instrument: g.sample.instrument,
      hierarchy: g.hierarchy,
      keys: g.sample.channels.map((c) => c.key),
      ownTree: Object.fromEntries(Object.entries(fileMemberships(g)).map(([id, mask]) => [
        g.tree.populations[id]?.name ?? id, packMembership(mask),
      ])),
    })),
    memberships: buildHostedMemberships(state, samples),
  };
}

const out: Record<string, unknown> = {};
for (const path of bundles) out[basename(path)] = await evaluate(path);
writeFileSync(outFile, JSON.stringify(out));
