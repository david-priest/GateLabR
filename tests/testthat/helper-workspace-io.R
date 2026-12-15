# Shared by the tests of gatelabReadWorkspace() and gatelabWriteWorkspace(). The fixtures under
# fixtures/workspace-io and their oracle are written by tools/workspace-fixtures.ts with GateLab's
# own FCS writer, workspace packers and engine, at the embedded core's commit.

workspace_io_fixture <- function(...) testthat::test_path("fixtures", "workspace-io", ...)

# The workspace.json a portable bundle holds, parsed.
workspace_json_of <- function(bundle) {
  dir <- tempfile("workspace-json-")
  dir.create(dir)
  on.exit(unlink(dir, recursive = TRUE), add = TRUE)
  utils::unzip(bundle, files = "workspace.json", exdir = dir)
  jsonlite::fromJSON(GateLabR:::.gatelabr_read_text(file.path(dir, "workspace.json")), simplifyVector = FALSE)
}

# The FCS files the linked workspace refers to, which are the portable bundle's, byte for byte:
# unpacked into a temporary folder under the linked workspace's file names. The repository commits
# no FCS file (.gitignore), so they travel inside portable.gatelab (cytof.gatelab for the linked
# mass cytometry workspace).
linked_fcs_dir <- function(bundle = "portable.gatelab") {
  unpacked <- tempfile("portable-")
  dir.create(unpacked)
  on.exit(unlink(unpacked, recursive = TRUE), add = TRUE)
  utils::unzip(workspace_io_fixture(bundle), exdir = unpacked)
  dir <- tempfile("linked-fcs-")
  dir.create(dir)
  for (sample in workspace_json_of(workspace_io_fixture(bundle))$samples) {
    file.copy(file.path(unpacked, sample$dataPath), file.path(dir, sample$fileName))
  }
  dir
}

workspace_io_oracle <- function() {
  jsonlite::fromJSON(workspace_io_fixture("oracle.json"), simplifyVector = FALSE)
}

# A stand-in for a core bundle that exports evaluateWorkspaceArchive: it answers with what
# GateLab's engine gave for the fixture (the oracle), whatever it is asked.
fake_evaluator_bundle <- function(workspace_name, edit = character(0)) {
  dir <- tempfile("fake-core-")
  dir.create(dir)
  oracle <- normalizePath(workspace_io_fixture("oracle.json"))
  path <- file.path(dir, "gatelab-embed.js")
  writeLines(c(
    'import { readFileSync } from "node:fs";',
    "export async function evaluateWorkspaceArchive() {",
    sprintf('  const oracle = JSON.parse(readFileSync(%s, "utf8"));', jsonlite::toJSON(oracle, auto_unbox = TRUE)),
    sprintf("  const evaluated = oracle.workspaces[%s];", jsonlite::toJSON(workspace_name, auto_unbox = TRUE)),
    '  const result = { format: "gatelab-workspace-evaluation", version: 1, samples: evaluated.samples,',
    '    memberships: evaluated.memberships, channelKeyRemap: {}, notes: [] };',
    edit,
    "  return result;",
    "}"
  ), path)
  path
}

# A core bundle that has an evaluator: GATELABR_EVALUATOR_BUNDLE, else the embedded one when it has
# gained one; NULL otherwise.
real_evaluator_bundle <- function() {
  candidates <- c(Sys.getenv("GATELABR_EVALUATOR_BUNDLE"), GateLabR:::.gatelabr_evaluator_bundle())
  for (candidate in candidates[nzchar(candidates)]) {
    if (GateLabR:::.gatelabr_bundle_has_evaluator(candidate)) return(candidate)
  }
  NULL
}

# Open the object's stored workspace in the embedded core under `dataset_id`, as the app opens an
# object launched under that name, and return what the core restored.
restore_in_embedded_core <- function(sce, dataset_id = "sce-x") {
  node <- Sys.which("node")
  testthat::skip_if_not(nzchar(node), "node is needed to run the embedded GateLab core")
  dir <- tempfile("workspace-restore-")
  dir.create(dir)
  on.exit(unlink(dir, recursive = TRUE), add = TRUE)
  to_json <- function(value, file) {
    writeLines(
      jsonlite::toJSON(value, auto_unbox = TRUE, null = "null", na = "null", digits = NA),
      file.path(dir, file)
    )
  }
  to_json(GateLabR:::.gatelabr_sce_dataset_descriptor(sce, dataset_id = dataset_id), "dataset.json")
  to_json(GateLabR:::.gatelabr_host_workspace_envelope(sce, dataset_id), "envelope.json")
  partition <- GateLabR:::.gatelabr_sample_partition(sce, include_metadata = FALSE)
  for (index in seq_along(partition$samples)) {
    rows <- partition$event_indices[[index]]
    id <- partition$samples[[index]]$id
    GateLabR:::.gatelabr_write_assay_payload(sce, "counts", file.path(dir, paste0(id, "-counts.bin")), rows)
    GateLabR:::.gatelabr_write_event_index_payload(rows, file.path(dir, paste0(id, "-index.bin")))
  }
  output <- suppressWarnings(system2(
    node,
    c(
      shQuote(testthat::test_path("workspace-restore.mjs")),
      shQuote(file.path(GateLabR:::.gatelabr_react_asset_dir(), "gatelab-embed.js")),
      shQuote(dir),
      "envelope.json"
    ),
    stdout = TRUE,
    stderr = TRUE
  ))
  status <- attr(output, "status")
  if (!is.null(status) && status != 0L) stop("node failed:\n", paste(output, collapse = "\n"), call. = FALSE)
  jsonlite::fromJSON(paste(output, collapse = "\n"), simplifyVector = FALSE)
}

# What the core selects events by: geometry, the space it lives in and the transforms it was drawn
# under.
workspace_gate_selecting_fields <- function(gate) {
  geometry <- switch(
    gate$gate_type,
    ellipse = c("mean", "covariance", "distance_square"),
    quadrant = c("center", "curl", "arms"),
    "vertices"
  )
  gate[intersect(c("gate_type", "x_channel", "y_channel", "space", "transforms", "bounds", geometry), names(gate))]
}

# Each population's membership as the oracle's file-own-tree bits give it, by population name, over
# the events of every sample in order.
oracle_own_tree_memberships <- function(evaluated) {
  names <- names(evaluated$samples[[1]]$ownTree)
  stats::setNames(lapply(names, function(name) {
    unlist(lapply(evaluated$samples, function(sample) {
      GateLabR:::.gatelabr_decode_membership_bits(sample$ownTree[[name]], sample$eventCount)
    }))
  }), names)
}

# A portable fixture ("portable", flow; "cytof", mass cytometry) read into an SCE, with the
# memberships GateLab's engine gives it (the oracle's payload) stored as "Save to SCE" stores them:
# an object as the app leaves it after a save.
reference_object <- function(workspace) {
  sce <- testthat::with_mocked_bindings(
    suppressMessages(gatelabReadWorkspace(workspace_io_fixture(paste0(workspace, ".gatelab")))),
    .gatelabr_evaluator_bundle = function() tempfile(fileext = ".js"),
    .package = "GateLabR"
  )
  evaluated <- workspace_io_oracle()$workspaces[[workspace]]
  memberships <- evaluated$memberships
  ids <- stats::setNames(paste0("sample-", seq_along(evaluated$samples) - 1L),
                         vapply(evaluated$samples, `[[`, character(1), "sampleId"))
  memberships$populations <- lapply(memberships$populations, function(population) {
    population$sampleMasks <- lapply(population$sampleMasks, function(mask) {
      mask$sampleId <- ids[[mask$sampleId]]
      mask
    })
    population
  })
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  GateLabR:::.gatelabr_store_host_workspace(
    sce, dataset_id = record$dataset_id, expected_revision = record$revision, client_revision = 2L,
    reason = "explicit", workspace_json = record$workspace_json, sample_column = record$sample_column,
    memberships = memberships
  )$sce
}

reference_flow_object <- function() reference_object("portable")

# The bundles gatelabWriteWorkspace() writes from the reference objects, committed so that
# tools/workspace-evaluate.ts can evaluate them with GateLab's engine (written-oracle.json).
write_reference_bundles <- function(dir = workspace_io_fixture()) {
  suppressMessages(gatelabWriteWorkspace(reference_flow_object(), file.path(dir, "written-flow.gatelab"), overwrite = TRUE))
  suppressMessages(gatelabWriteWorkspace(reference_object("cytof"), file.path(dir, "written-cytof.gatelab"), overwrite = TRUE))
  invisible(dir)
}

# A bundle's entries, unpacked into a temporary folder.
unpack_bundle <- function(bundle) {
  dir <- tempfile("bundle-")
  dir.create(dir)
  utils::unzip(bundle, exdir = dir)
  dir
}

# What GateLab reads from an FCS file that decides gating: $PnN, $PnS and the values.
fcs_content <- function(path) {
  frame <- flowCore::read.FCS(path, transformation = "linearize", truncate_max_range = FALSE)
  keywords <- flowCore::keyword(frame)
  values <- flowCore::exprs(frame)
  attributes(values) <- list(dim = dim(values))
  n <- ncol(values)
  list(
    pnn = vapply(seq_len(n), function(i) GateLabR:::.gatelabr_keyword(keywords, paste0("$P", i, "N")), character(1)),
    pns = vapply(seq_len(n), function(i) GateLabR:::.gatelabr_keyword(keywords, paste0("$P", i, "S")), character(1)),
    values = values
  )
}

workspace_io_compensated_oracle <- function() {
  jsonlite::fromJSON(workspace_io_fixture("compensated-oracle.json"), simplifyVector = FALSE)
}

# The compensated workspaces, each with how to read it and its oracle's name.
compensated_workspace_cases <- function() {
  list(
    list(name = "spillover", file = "compensated-spillover.gatelab", fcs = NULL),
    list(name = "matrixLinked", file = "compensated-matrix-linked.gatelab", fcs = "portable.gatelab"),
    list(name = "cytof", file = "compensated-cytof.gatelab", fcs = NULL),
    list(name = "cytofLinked", file = "compensated-cytof-linked.gatelab", fcs = "cytof.gatelab")
  )
}

read_compensated_case <- function(case) {
  if (is.null(case$fcs)) {
    gatelabReadWorkspace(workspace_io_fixture(case$file))
  } else {
    gatelabReadWorkspace(workspace_io_fixture(case$file), fcs_dir = linked_fcs_dir(case$fcs))
  }
}

# A core bundle with the compensatedColumns option: GATELABR_EVALUATOR_BUNDLE, else the embedded
# one when it has gained it; NULL otherwise. The option is found by running the core on the
# compensated flow fixture.
compensating_evaluator_bundle <- function() {
  bundle <- real_evaluator_bundle()
  if (is.null(bundle) || !nzchar(Sys.which("node"))) return(NULL)
  source <- GateLabR:::.gatelabr_read_workspace_source(workspace_io_fixture("compensated-spillover.gatelab"))
  on.exit(unlink(source$dir, recursive = TRUE), add = TRUE)
  dir <- tempfile("compensated-probe-")
  dir.create(dir)
  on.exit(unlink(dir, recursive = TRUE), add = TRUE)
  run <- GateLabR:::.gatelabr_run_workspace_evaluator(source, bundle, compensated_dir = dir)
  if (is.null(run$result) || !is.character(run$result$adoptedWorkspaceJson)) return(NULL)
  bundle
}
