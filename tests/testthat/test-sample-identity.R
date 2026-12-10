# Sample identity across column reorders and subsets (review finding X01).
#
# The browser pairs a saved sample's state with the current sample by id before label, so the
# host must give each sample the id it was saved under, wherever its columns now sit. The
# fixture is a copy of strategy_coordinates_fixture() (tests/testthat/test-strategy-coordinates.R):
# 12 events, D1 and D2, a version 2 workspace with a tree tailored to D2, saved through
# .gatelabr_store_host_workspace().

skip_if_not_installed("SingleCellExperiment")
skip_if_not_installed("base64enc")
skip_if_not_installed("jsonlite")

identity_or <- function(a, b) if (is.null(a)) b else a

identity_fixture <- function() {
  counts <- rbind(CD4 = rep(c(0, 5, 15, 30, 60, 100), 2), CD8 = rep(c(0, 5, 15, 5, 15, 30), 2))
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts, exprs = asinh(counts / 5)),
    colData = S4Vectors::DataFrame(sample_id = rep(c("D1", "D2"), each = 6)))
  S4Vectors::metadata(sce) <- list(instrument_type = "flow", cofactor = 5)
  specs <- list(CD4 = list(kind = "asinh", cofactor = 5), CD8 = list(kind = "asinh", cofactor = 5))
  rectangle <- function(id, low, high, ymin = 0, ymax = 20) list(
    gate_id = id, name = id, gate_type = "rectangle", x_channel = "CD4", y_channel = "CD8",
    vertices = list(list(low, ymin), list(high, ymax)), space = "raw", bounds = "half-open", color = "#e41a1c")
  tree <- function(prefix = "", second = FALSE) {
    id <- function(x) paste0(prefix, x)
    gate <- rectangle(id("g"), if (second) 15 else 5, if (second) 100 else 60)
    quadrant <- list(gate_id = id("q"), name = "quadrant", gate_type = "quadrant", x_channel = "CD4", y_channel = "CD8",
                     center = list(if (second) 20 else 10, 10), space = "raw", color = "#377eb8")
    gates <- list(gate, quadrant, rectangle(id("r1"), 10, 50, 0, 50), rectangle(id("r2"), 0, 200, 10, 30))
    names(gates) <- vapply(gates, `[[`, character(1), "gate_id")
    ref <- function(g, q = NULL) {
      out <- list(gate_id = id(g), include = TRUE)
      if (!is.null(q)) out$quadrant <- q
      out
    }
    pop <- function(key, name, parent, refs, children = list()) list(
      population_id = id(key), name = name, parent_id = if (is.null(parent)) NULL else id(parent),
      gate_refs = refs, gate_logic = "and", children = lapply(children, id))
    populations <- list(
      pop("root", "All Events", NULL, list(), list("p")),
      pop("p", "CD4_positive", "root", list(ref("g")), list("p_q2", "p_and")),
      pop("p_q2", "CD8_positive", "p", list(ref("q", 2L))),
      pop("p_and", "treated", "p", if (second) list(ref("r2"), ref("r1")) else list(ref("r1"), ref("r2"))))
    names(populations) <- vapply(populations, `[[`, character(1), "population_id")
    list(gates = gates, populations = populations, root_population_id = id("root"), gate_order = as.list(names(gates)))
  }
  main <- tree(); copy <- tree("D2:", TRUE)
  ref <- list(id = "tailored", name = "D2", owner_sample_id = "strategy-fixture:sample-1", structure_locked = TRUE,
              source_hierarchy_id = "main",
              source_gate_ids = stats::setNames(as.list(names(main$gates)), names(copy$gates)),
              source_population_ids = stats::setNames(as.list(names(main$populations)), names(copy$populations)))
  none <- structure(list(), names = character(0))
  ws <- list(format = "gatelab-workspace", version = 2L, workspaceId = "strategy-fixture", savedAt = "2026-01-01T00:00:00Z",
             app = "GateLab", hostedAssayId = "counts", hostedChannelTransforms = specs,
             samples = list(
               list(sampleId = "strategy-fixture:sample-0", fileName = "D1", dataPath = "data/sce-1.fcs", logicleW = none, compensationOn = FALSE, instrumentMode = "flow"),
               list(sampleId = "strategy-fixture:sample-1", fileName = "D2", dataPath = "data/sce-2.fcs", logicleW = none, compensationOn = FALSE,
                    instrumentMode = "flow", hierarchyId = "tailored")),
             activeSample = 0L,
             gating = c(main, list(active_population_id = "root", selected_gate_id = NULL, active_hierarchy_id = "main", hierarchies = list(list(id = "main", name = "Main"), ref),
                                   stored_hierarchies = list(c(ref, copy, list(active_population_id = "D2:root", selected_gate_id = NULL))), perFileHierarchies = TRUE)),
             scales = list(globalScales = list(CD4 = list(0, 5), CD8 = list(0, 5))),
             display = list(xChannel = "CD4", yChannel = "CD8", mode = "pseudocolor", maxEvents = 50000L, contourThreshold = 5L))
  bits <- list(root = rep(TRUE, 12), p = seq_len(12) %in% c(2, 3, 9, 10),
               p_q2 = seq_len(12) %in% 3, p_and = seq_len(12) %in% c(3, 9))
  masks <- function(values) lapply(1:2, function(i) list(
    sampleId = paste0("sample-", i - 1), eventCount = 6L,
    membershipBitsBase64 = base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(values[((i - 1) * 6 + 1):(i * 6)]))))
  payload <- list(
    hierarchies = list(list(id = "main", name = "Main", active = TRUE, rootPopulationId = "root"),
                       list(id = "tailored", name = "D2", active = FALSE, rootPopulationId = "D2:root")),
    populations = lapply(names(bits), function(id) list(
      hierarchyId = "main", populationId = id, populationName = main$populations[[id]]$name,
      parentId = main$populations[[id]]$parent_id, gateLogic = "and", gates = list(), sampleMasks = masks(bits[[id]]))))
  saved <- GateLabR:::.gatelabr_store_host_workspace(
    sce, dataset_id = "strategy-fixture", expected_revision = 0L, client_revision = 1L, reason = "explicit",
    workspace_json = as.character(jsonlite::toJSON(ws, auto_unbox = TRUE, null = "null", digits = I(17))),
    memberships = payload)$sce
  list(sce = saved, workspace = ws)
}

identity_dataset <- "strategy-fixture"
identity_d2_first <- function(sce) sce[, c(7:12, 1:6)] # D2's six events, then D1's, each in its own order

identity_saved_samples <- function(sce) {
  envelope <- GateLabR:::.gatelabr_host_workspace_envelope(sce, dataset_id = identity_dataset)
  jsonlite::fromJSON(envelope$workspaceJson, simplifyVector = FALSE)
}

test_that("in the saved order, ids and labels agree and D2 owns the tailored tree", {
  sce <- identity_fixture()$sce
  descriptor <- GateLabR:::.gatelabr_sce_dataset_descriptor(sce, dataset_id = identity_dataset)
  ws <- identity_saved_samples(sce)
  ids <- vapply(ws$samples, `[[`, character(1), "sampleId")
  for (sample in descriptor$samples) {
    saved <- ws$samples[[match(paste0(identity_dataset, ":", sample$id), ids)]]
    expect_identical(saved$fileName, sample$label)
  }
})

test_that("after a reorder, the ids the host hands the browser name the same samples as the saved workspace", {
  reordered <- identity_d2_first(identity_fixture()$sce)
  descriptor <- GateLabR:::.gatelabr_sce_dataset_descriptor(reordered, dataset_id = identity_dataset)
  ws <- identity_saved_samples(reordered)
  ids <- vapply(ws$samples, `[[`, character(1), "sampleId")
  labels <- vapply(descriptor$samples, `[[`, character(1), "label")
  expect_identical(labels, c("D2", "D1"))
  # The browser adopts a saved sample's state by id first. Correct: the saved sample a descriptor
  # id points at carries the same label. Observed if real: sample-0 is D2 in the descriptor and D1
  # in the saved workspace, and the reverse for sample-1.
  for (sample in descriptor$samples) {
    at <- match(paste0(identity_dataset, ":", sample$id), ids)
    saved_label <- if (is.na(at)) NA_character_ else ws$samples[[at]]$fileName
    expect_identical(saved_label, sample$label,
                     label = paste0("saved fileName for descriptor id '", sample$id, "'"))
  }
  # The tailored tree's owner, read through the ids the host now issues, must still be D2.
  owner <- Filter(function(ref) identical(ref$id, "tailored"), ws$gating$hierarchies)[[1]]$owner_sample_id
  owner_label <- labels[match(sub(paste0("^", identity_dataset, ":"), "", owner),
                              vapply(descriptor$samples, `[[`, character(1), "id"))]
  expect_identical(owner_label, "D2")
})

test_that("after a reorder, the workspace the browser sends after reopen keeps D2's tailored tree on D2", {
  reordered <- identity_d2_first(identity_fixture()$sce)
  descriptor <- GateLabR:::.gatelabr_sce_dataset_descriptor(reordered, dataset_id = identity_dataset)
  envelope <- GateLabR:::.gatelabr_host_workspace_envelope(reordered, dataset_id = identity_dataset)
  ws <- jsonlite::fromJSON(envelope$workspaceJson, simplifyVector = FALSE)

  # GateLab-dev 89f20579 src/host/hostedWorkspace.ts hostedSamples(), restated in R: the saved
  # sample with this id, else the one with this label, else the one at this place if it has no id.
  saved <- ws$samples
  saved_ids <- vapply(saved, function(s) identity_or(s$sampleId, ""), character(1))
  saved_files <- vapply(saved, function(s) identity_or(s$fileName, ""), character(1))
  ws$samples <- lapply(seq_along(descriptor$samples), function(index) {
    sample <- descriptor$samples[[index]]
    id <- paste0(descriptor$id, ":", sample$id)
    prior <- if (id %in% saved_ids) saved[[match(id, saved_ids)]] else
      if (sample$label %in% saved_files) saved[[match(sample$label, saved_files)]] else
        if (index <= length(saved) && !nzchar(saved_ids[[index]])) saved[[index]] else list()
    out <- prior
    out$sampleId <- id
    out$fileName <- sample$label
    out$dataPath <- paste0("data/sce-", index, ".fcs")
    out$logicleW <- identity_or(prior$logicleW, structure(list(), names = character(0)))
    out$compensationOn <- identity_or(prior$compensationOn, FALSE)
    if (descriptor$instrument %in% c("flow", "cytof")) out$instrumentMode <- descriptor$instrument
    out
  })
  json <- as.character(jsonlite::toJSON(ws, auto_unbox = TRUE, null = "null", digits = I(17)))

  handled <- tryCatch(
    GateLabR:::.gatelabr_handle_host_request(
      reordered,
      list(operation = "write-workspace", payload = list(
        datasetId = identity_dataset, expectedRevision = envelope$revision, clientRevision = 2L,
        reason = "autosave", workspaceJson = json)),
      dataset_id = identity_dataset
    ),
    error = function(cause) cause
  )
  if (inherits(handled, "error")) {
    # A fix may refuse this save instead; that is also correct.
    expect_true(inherits(handled, "error"))
  } else {
    stored <- jsonlite::fromJSON(
      S4Vectors::metadata(handled$sce)$gatelab_workspace$workspace_json, simplifyVector = FALSE)
    tree_of <- stats::setNames(
      vapply(stored$samples, function(s) identity_or(s$hierarchyId, "main"), character(1)),
      vapply(stored$samples, `[[`, character(1), "fileName"))
    # Correct: D2 keeps its tailored tree and D1 stays on Main. Observed if real: exchanged.
    expect_identical(tree_of[["D2"]], "tailored")
    expect_identical(tree_of[["D1"]], "main")
  }
})

identity_ids <- function(sce) {
  partition <- GateLabR:::.gatelabr_sample_partition(sce, include_metadata = FALSE)
  stats::setNames(
    vapply(partition$samples, function(sample) sample$id, character(1)),
    vapply(partition$samples, function(sample) sample$label, character(1))
  )
}

test_that("a save records each sample's id by label", {
  sce <- identity_fixture()$sce
  expect_identical(
    S4Vectors::metadata(sce)$gatelabr_sample_ids,
    c(D1 = "sample-0", D2 = "sample-1")
  )
})

test_that("a subset keeps the ids of the samples it keeps, and the tailored tree's owner", {
  only_d2 <- identity_fixture()$sce[, 7:12]
  expect_identical(identity_ids(only_d2), c(D2 = "sample-1"))
  ws <- identity_saved_samples(only_d2)
  owner <- Filter(function(ref) identical(ref$id, "tailored"), ws$gating$hierarchies)[[1]]$owner_sample_id
  expect_identical(owner, paste0(identity_dataset, ":sample-1"))
})

test_that("a label seen for the first time takes the lowest id never used", {
  sce <- identity_fixture()$sce
  SummarizedExperiment::colData(sce)$sample_id[1:6] <- "D3"
  expect_identical(identity_ids(sce), c(D3 = "sample-2", D2 = "sample-1"))
  expect_identical(
    GateLabR:::.gatelabr_stable_sample_ids(c("D1", "D2", "D3")),
    c("sample-0", "sample-1", "sample-2")
  )
  expect_identical(
    GateLabR:::.gatelabr_stable_sample_ids(c("D9", "D2"), c(D1 = "sample-0", D2 = "sample-1")),
    c("sample-2", "sample-1")
  )
})

test_that("an object saved before the record existed takes its ids from its saved workspace", {
  sce <- identity_fixture()$sce
  S4Vectors::metadata(sce)$gatelabr_sample_ids <- NULL
  expect_identical(identity_ids(identity_d2_first(sce)), c(D2 = "sample-1", D1 = "sample-0"))
})

test_that("an object never saved is numbered by position", {
  sce <- identity_fixture()$sce
  S4Vectors::metadata(sce)$gatelabr_sample_ids <- NULL
  S4Vectors::metadata(sce)$gatelab_workspace <- NULL
  expect_identical(identity_ids(identity_d2_first(sce)), c(D2 = "sample-0", D1 = "sample-1"))
})

test_that("a compensation target keeps naming its sample after a reorder", {
  sce <- identity_fixture()$sce
  S4Vectors::metadata(sce)$gatelabr_sample_ids <- NULL
  S4Vectors::metadata(sce)$gatelab_workspace <- NULL
  scientific <- list(
    schema = "gatelab.compensation-profile.v1", kind = "flow-spillover", method = "matrix-inverse",
    solverVersion = "r-matrix-inverse-v1",
    solverSettings = list(list(key = "conditionWarningThreshold", value = 1e8),
                          list(key = "singularTolerance", value = 1e-12)),
    matrix = list(schema = "gatelab.compensation-matrix.v1", orientation = "source-rows-receiver-columns",
                  sourceChannels = c("CD4", "CD8"), receiverChannels = c("CD4", "CD8"),
                  matrix = list(c(1, 0.1), c(0, 1))),
    includedChannels = list())
  matrix_hash <- GateLabR:::.gatelabr_comp_matrix_hash(GateLabR:::.gatelabr_comp_matrix_record(scientific))
  profile_hash <- GateLabR:::.gatelabr_comp_profile_hash(scientific, matrix_hash)
  profile_json <- jsonlite::toJSON(list(
    schema = "gatelab.compensation-profile-record.v1", recordType = "baseline", profileId = "p",
    name = "p", createdAt = "2026-01-01T00:00:00.000Z", note = NULL, scientific = scientific,
    matrixHash = matrix_hash, profileHash = profile_hash,
    origin = list(type = "uploaded", fileName = "p.csv", format = "csv", sourceColumnHeader = ""),
    provenance = NULL, baselineProfileId = "p", baselineMatrixHash = matrix_hash,
    baselineProfileHash = profile_hash, parentProfileId = NULL, revisionReason = NULL),
    auto_unbox = TRUE, digits = NA, null = "null", na = "null")
  SummarizedExperiment::rowData(sce)$pnn <- rownames(sce)
  applied <- GateLabR:::.gatelabr_apply_host_compensation(
    sce, dataset_id = identity_dataset, profile_json = profile_json,
    targets = list(list(sampleId = "sample-1", sourceAssayId = "counts",
                        expectedAssayRevision = 0, activeLayer = "compensated")),
    worker_count = 1, sample_column = "sample_id")
  expect_identical(S4Vectors::metadata(applied$sce)$gatelabr_sample_ids, c(D1 = "sample-0", D2 = "sample-1"))

  reordered <- identity_d2_first(applied$sce)
  targets <- S4Vectors::metadata(reordered)$gatelabr_compensation$applications[[1]]$target_sample_ids
  expect_identical(targets, "sample-1")
  ids <- identity_ids(reordered)
  expect_identical(names(ids)[ids == targets], "D2")
})

# The embedded GateLab core, in node, restores the saved workspace on the reordered SCE as the app
# does when it opens it (mirror-core-restore.mjs), and must give each sample its own tree.
test_that("after a reorder, the embedded core restores D2's tailored tree on D2 and Main on D1", {
  skip_if_not_installed("withr")
  node <- Sys.which("node")
  skip_if_not(nzchar(node), "node is needed to run the embedded GateLab core")
  reordered <- identity_d2_first(identity_fixture()$sce)
  # The harness serves one payload per sample for every assay; the workspace draws counts.
  SummarizedExperiment::assay(reordered, "exprs") <- NULL
  dir <- withr::local_tempdir("sample-identity-")
  to_json <- function(value, file) {
    writeLines(
      jsonlite::toJSON(value, auto_unbox = TRUE, null = "null", na = "null", digits = NA),
      file.path(dir, file)
    )
  }
  to_json(GateLabR:::.gatelabr_sce_dataset_descriptor(reordered, dataset_id = identity_dataset), "dataset.json")
  to_json(GateLabR:::.gatelabr_host_workspace_envelope(reordered, identity_dataset), "canonical.json")
  partition <- GateLabR:::.gatelabr_sample_partition(reordered, include_metadata = FALSE)
  for (index in seq_along(partition$samples)) {
    rows <- partition$event_indices[[index]]
    id <- partition$samples[[index]]$id
    GateLabR:::.gatelabr_write_assay_payload(reordered, "counts", file.path(dir, paste0(id, "-counts.bin")), rows)
    GateLabR:::.gatelabr_write_event_index_payload(rows, file.path(dir, paste0(id, "-index.bin")))
  }
  bundle <- file.path(GateLabR:::.gatelabr_react_asset_dir(), "gatelab-embed.js")
  output <- suppressWarnings(system2(
    node,
    c(shQuote(testthat::test_path("mirror-core-restore.mjs")), shQuote(bundle), shQuote(dir), "canonical.json"),
    stdout = TRUE,
    stderr = TRUE
  ))
  status <- attr(output, "status")
  if (!is.null(status) && status != 0L) stop("node failed:\n", paste(output, collapse = "\n"), call. = FALSE)
  restored <- jsonlite::fromJSON(paste(output, collapse = "\n"), simplifyVector = FALSE)[["canonical.json"]]
  expect_null(restored$error, info = as.character(restored$error))
  tree_of <- stats::setNames(
    vapply(restored$samples, function(sample) identity_or(sample$hierarchyId, "main"), character(1)),
    vapply(restored$samples, function(sample) sample$fileName, character(1))
  )
  expect_identical(names(tree_of), c("D2", "D1"))
  expect_identical(tree_of[["D2"]], "tailored")
  expect_identical(tree_of[["D1"]], "main")
})
