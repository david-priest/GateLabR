// Open an SCE's stored GateLab workspace in the embedded GateLab core, as the app does when it opens
// the object: loadHostedDataset, readHostedWorkspace, then convertHostedGateSpace against the first
// sample. Prints, as JSON, the workspace the core restored, the instrument and gate space of the
// samples, or the error it stopped on.
// Usage: node workspace-restore.mjs <gatelab-embed.js> <fixture dir> <envelope file>
// The fixture directory holds dataset.json and, per sample, <sampleId>-counts.bin and
// <sampleId>-index.bin, as GateLabR's host serves them (test-workspace-read.R writes it).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const [bundle, dir, envelopeFile] = process.argv.slice(2);
const core = await import(pathToFileURL(bundle).href);
const bytes = (file) => {
  const buffer = readFileSync(join(dir, file));
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
};
const dataset = JSON.parse(readFileSync(join(dir, "dataset.json"), "utf8"));
const port = {
  async listDatasets() { return [dataset]; },
  async readAssay(_datasetId, sampleId) { return bytes(`${sampleId}-counts.bin`); },
  async readEventIndex(_datasetId, sampleId) { return bytes(`${sampleId}-index.bin`); },
};
let out;
try {
  const entries = await core.loadHostedDataset(port, dataset);
  const samples = entries.map((entry) => entry.sample);
  const envelope = JSON.parse(readFileSync(join(dir, envelopeFile), "utf8"));
  const restored = await core.readHostedWorkspace(envelope, dataset, samples);
  out = {
    instrument: samples[0].instrument,
    gatingSpace: samples[0].gatingSpace,
    sourceGateSpace: restored.sourceGateSpace,
    workspace: core.convertHostedGateSpace(restored.workspace, samples[0], restored.sourceGateSpace),
  };
} catch (error) {
  out = { error: String(error?.message ?? error) };
}
process.stdout.write(JSON.stringify(out));
