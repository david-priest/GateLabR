// Evaluate a GateLab workspace file with the embedded GateLab core, for gatelabReadWorkspace().
// Usage: node evaluate-workspace.mjs <request.json> <result.json>
// The request names the core bundle, the .gatelab file and, for a linked workspace, its FCS files
// ({ bundle, workspace, fcs: [{ name, path }] }). With `compensatedDir`, the core is also asked for
// each sample's compensated values (evaluateWorkspaceArchive's compensatedColumns option), which
// are written as the float32 files it names, under that folder. The result is what the core's
// evaluateWorkspaceArchive returns, written as JSON; a refusal is written to stderr and exits 1.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, normalize } from "node:path";
import { pathToFileURL } from "node:url";

const [requestFile, resultFile] = process.argv.slice(2);
try {
  const request = JSON.parse(readFileSync(requestFile, "utf8"));
  const core = await import(pathToFileURL(request.bundle).href);
  if (typeof core.evaluateWorkspaceArchive !== "function") {
    throw new Error("this GateLab core has no evaluateWorkspaceArchive");
  }
  const options = request.compensatedDir
    ? {
        compensatedColumns: {
          write: (path, bytes) => {
            const relative = normalize(path);
            if (isAbsolute(relative) || relative.startsWith("..")) {
              throw new Error(`the GateLab core named a file outside the folder given: ${path}`);
            }
            const target = join(request.compensatedDir, relative);
            mkdirSync(dirname(target), { recursive: true });
            writeFileSync(target, bytes);
          },
        },
      }
    : undefined;
  const result = await core.evaluateWorkspaceArchive({
    workspace: new Uint8Array(readFileSync(request.workspace)),
    fcs: (request.fcs ?? []).map((file) => ({
      name: file.name,
      bytes: new Uint8Array(readFileSync(file.path)),
    })),
  }, options);
  writeFileSync(resultFile, JSON.stringify(result));
} catch (error) {
  process.stderr.write(String(error?.message ?? error));
  process.exit(1);
}
