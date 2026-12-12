# A sample whose label has the form of the SCE host's internal ids ("sample-1") is matched to its
# own saved workspace sample (second code review 2026-12-12, RPKG-1). The readers compared the
# object's sample label with the saved sample's id `<dataset>:sample-<k>`, so with labels
# sample-1/sample-2 the first sample's label was the second's id: it was gated under the second
# sample's tree, and gatelabStrategyPlot() and gatelabGatingSet() found two saved samples for one
# label and stopped. The saved sample's file name, which is the label, is now matched first.
#
# Fixture: copies of layered_base_fixture()/layered_compensated_fixture() from
# test-gatingset-compensated-layer.R with the two sample labels as a parameter. The second sample
# is on a compensated layer (CD4 := CD4 - CD8) and is gated under a tailored tree.
#
# Expected: renaming the samples from D1/D2 to sample-1/sample-2 changes nothing: the second
# sample's CD4 events are 0, 0, 0, 25, 45, 70; the first sample is gated under "main" and the
# second under "tailored"; gatelabStrategyPlot() and gatelabGatingSet() give the numbers they
# give with D1/D2.

skip_if_not_installed("SingleCellExperiment")
skip_if_not_installed("flowCore")
skip_if_not_installed("flowWorkspace")
skip_if_not_installed("base64enc")
skip_if_not_installed("jsonlite")

test_that("a workspace sample is matched by file name before id, then by id", {
  sce_style <- list(list(sampleId = "ds:sample-0", fileName = "sample-1"), list(sampleId = "ds:sample-1", fileName = "sample-2"))
  expect_identical(GateLabR:::.gatelabr_workspace_sample_index(sce_style, "sample-1"), 1L)
  expect_identical(GateLabR:::.gatelabr_workspace_sample_index(sce_style, "sample-2"), 2L)
  gs_style <- list(list(sampleId = "gs:D1", fileName = "D1.fcs"), list(sampleId = "gs:D2", fileName = "D2.fcs"))
  expect_identical(GateLabR:::.gatelabr_workspace_sample_index(gs_style, "D2"), 2L)
  expect_identical(GateLabR:::.gatelabr_workspace_sample_index(gs_style, "D3"), NA_integer_)
  twice <- list(list(sampleId = "ds:sample-0", fileName = "D1"), list(sampleId = "ds:sample-1", fileName = "D1"))
  expect_identical(GateLabR:::.gatelabr_workspace_sample_index(twice, "D1"), NA_integer_)
  expect_identical(GateLabR:::.gatelabr_workspace_sample_index(twice, "sample-1"), 2L)
})

label_base_fixture <- function(labels, edit_workspace = identity, bits_override = list(), edit_sce = identity) {
  counts <- rbind(CD4 = rep(c(0, 5, 15, 30, 60, 100), 2), CD8 = rep(c(0, 5, 15, 5, 15, 30), 2))
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts, exprs = asinh(counts / 5)),
    colData = S4Vectors::DataFrame(sample_id = rep(labels, each = 6)))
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
  ref <- list(id = "tailored", name = "second sample", owner_sample_id = "strategy-fixture:sample-1", structure_locked = TRUE,
              source_hierarchy_id = "main",
              source_gate_ids = stats::setNames(as.list(names(main$gates)), names(copy$gates)),
              source_population_ids = stats::setNames(as.list(names(main$populations)), names(copy$populations)))
  none <- structure(list(), names = character(0))
  ws <- list(format = "gatelab-workspace", version = 2L, workspaceId = "strategy-fixture", savedAt = "2026-01-01T00:00:00Z",
             app = "GateLab", hostedAssayId = "counts", hostedChannelTransforms = specs,
             samples = list(
               list(sampleId = "strategy-fixture:sample-0", fileName = labels[[1]], logicleW = none, compensationOn = FALSE, instrumentMode = "flow"),
               list(sampleId = "strategy-fixture:sample-1", fileName = labels[[2]], logicleW = none, compensationOn = FALSE,
                    instrumentMode = "flow", hierarchyId = "tailored")),
             activeSample = 0L,
             gating = c(main, list(active_hierarchy_id = "main", hierarchies = list(list(id = "main", name = "Main"), ref),
                                   stored_hierarchies = list(c(ref, copy)), perFileHierarchies = TRUE)),
             scales = list(globalScales = list(CD4 = list(0, 5), CD8 = list(0, 5))), display = none)
  ws <- edit_workspace(ws)
  bits <- list(root = rep(TRUE, 12), p = seq_len(12) %in% c(2, 3, 9, 10),
               p_q2 = seq_len(12) %in% 3, p_and = seq_len(12) %in% c(3, 9))
  for (id in names(bits_override)) bits[[id]] <- bits_override[[id]]
  masks <- function(values) lapply(1:2, function(i) list(
    sampleId = paste0("sample-", i - 1), eventCount = 6L,
    membershipBitsBase64 = base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(values[((i - 1) * 6 + 1):(i * 6)]))))
  payload <- list(
    hierarchies = list(list(id = "main", name = "Main", active = TRUE, rootPopulationId = "root"),
                       list(id = "tailored", name = "second sample", active = FALSE, rootPopulationId = "D2:root")),
    populations = lapply(names(bits), function(id) list(
      hierarchyId = "main", populationId = id, populationName = main$populations[[id]]$name,
      parentId = main$populations[[id]]$parent_id, gateLogic = "and", gates = list(), sampleMasks = masks(bits[[id]]))))
  GateLabR:::.gatelabr_store_host_workspace(
    edit_sce(sce), dataset_id = "strategy-fixture", expected_revision = 0L, client_revision = 1L, reason = "explicit",
    workspace_json = as.character(jsonlite::toJSON(ws, auto_unbox = TRUE, null = "null", digits = I(17))),
    memberships = payload)$sce
}

label_compensated_fixture <- function(labels) {
  scientific <- list(schema = "gatelab.compensation-profile.v1", kind = "flow-spillover", method = "matrix-inverse",
    solverVersion = "r-external-precomputed-v1", solverSettings = list(
      list(key = "conditionWarningThreshold", value = 1e8), list(key = "singularTolerance", value = 1e-12)),
    matrix = list(schema = "gatelab.compensation-matrix.v1", orientation = "source-rows-receiver-columns",
      sourceChannels = list("CD4", "CD8"), receiverChannels = list("CD4", "CD8"), matrix = list(c(1, 0), c(1, 1))),
    includedChannels = list())
  matrix_hash <- GateLabR:::.gatelabr_comp_matrix_hash(GateLabR:::.gatelabr_comp_matrix_record(scientific))
  profile_hash <- GateLabR:::.gatelabr_comp_profile_hash(scientific, matrix_hash)
  profile <- list(schema = "gatelab.compensation-profile-record.v1", recordType = "baseline", profileId = "synthetic-flow",
    name = "Synthetic spillover", createdAt = "2026-01-01T00:00:00Z", note = NULL, scientific = scientific,
    matrixHash = matrix_hash, profileHash = profile_hash,
    origin = list(type = "uploaded", fileName = "synthetic.csv", format = "csv", sourceColumnHeader = ""), provenance = NULL,
    baselineProfileId = "synthetic-flow", baselineMatrixHash = matrix_hash, baselineProfileHash = profile_hash,
    parentProfileId = NULL, revisionReason = NULL)
  binding <- list(profileId = profile$profileId, profileHash = profile_hash, matrixHash = matrix_hash,
    kind = "flow-spillover", method = "matrix-inverse", includedPnns = list("CD4", "CD8"),
    channelBindings = lapply(1:2, function(i) list(pnn = c("CD4", "CD8")[i], fcsColumnIndex = i - 1L,
      matrixSourceIndex = i - 1L, matrixReceiverIndex = i - 1L, included = TRUE)), transformBinding = list(kind = "flow-linear"))
  label_base_fixture(labels, edit_workspace = function(ws) {
    ws$version <- 3L
    ws$compensation <- list(schema = "gatelab.workspace-compensation.v1",
      lineages = list(list(baselineProfileId = profile$profileId, records = list(profile))))
    for (i in 1:2) {
      ws$samples[[i]]$compensationOn <- NULL
      ws$samples[[i]]$assay <- list(schema = "gatelab.sample-assay-binding.v1",
        activeLayer = if (i == 1L) "original" else "compensated", compensatedLayer = binding)
    }
    ws$gating$stored_hierarchies[[1]]$gates[["D2:q"]]$center <- list(12, 10)
    ws
  }, bits_override = list(p_and = seq_len(12) %in% 3), edit_sce = function(sce) {
    compensated <- SummarizedExperiment::assay(sce, "counts")
    compensated["CD4", ] <- compensated["CD4", ] - compensated["CD8", ]
    SummarizedExperiment::assay(sce, "compensated") <- compensated
    S4Vectors::metadata(sce)$gatelabr_assay_coordinate_spaces <- list(compensated = "linear")
    S4Vectors::metadata(sce)$gatelabr_assay_revisions <- list(compensated = 1L)
    S4Vectors::metadata(sce)$gatelabr_compensation <- list(format = "gatelabr-compensation", version = 1L,
      applications = list(list(profile_id = profile$profileId, profile_json = as.character(jsonlite::toJSON(profile,
        auto_unbox = TRUE, null = "null", digits = I(17))), source_assay_id = "counts", output_assay_id = "compensated",
        output_assay_revision = 1L, execution = "adopted-existing-assay", managed_output = FALSE,
        target_sample_ids = c("sample-0", "sample-1"), active_sample_ids = c("sample-0", "sample-1"))))
    sce
  })
}

conventional <- c("D1", "D2")
numbered <- c("sample-1", "sample-2")
expected_cd4 <- c(0, 5, 15, 30, 60, 100, 0, 0, 0, 25, 45, 70)

test_that("with labels D1/D2 the second sample's compensated layer is read", {
  sce <- label_compensated_fixture(conventional)
  gating <- GateLabR:::.gatelabr_strategy_gating(sce)
  coordinates <- GateLabR:::.gatelabr_strategy_coordinates(sce, gating, "counts")
  expect_equal(coordinates$raw("CD4"), expected_cd4)
})

test_that("with labels sample-1/sample-2 the same compensated layer is read", {
  sce <- label_compensated_fixture(numbered)
  # The save itself is accepted: the workspace is valid for this object.
  expect_identical(S4Vectors::metadata(sce)$gatelabr_sample_ids, c(`sample-1` = "sample-0", `sample-2` = "sample-1"))
  gating <- GateLabR:::.gatelabr_strategy_gating(sce)
  raw_cd4 <- tryCatch(GateLabR:::.gatelabr_strategy_coordinates(sce, gating, "counts")$raw("CD4"),
                      error = function(cause) conditionMessage(cause))
  expect_equal(raw_cd4, expected_cd4)
})

test_that("each sample is gated under its own tree whatever its label", {
  for (labels in list(conventional, numbered)) {
    sce <- label_compensated_fixture(labels)
    parsed <- jsonlite::fromJSON(S4Vectors::metadata(sce)$gatelab_workspace$workspace_json, simplifyVector = FALSE)
    trees <- GateLabR:::.gatelabr_workspace_trees(parsed)
    expect_identical(GateLabR:::.gatelabr_workspace_sample_trees(parsed, trees, labels), c("main", "tailored"),
                     info = paste("labels:", paste(labels, collapse = ", ")))
  }
})

test_that("gatelabStrategyPlot gives the same counts after renaming the samples", {
  panels <- function(labels) {
    sce <- label_compensated_fixture(labels)
    out <- tryCatch(attr(GateLabR::gatelabStrategyPlot(sce, c("CD8_positive", "treated"), max_events = 0), "panels"),
                    error = function(cause) conditionMessage(cause))
    if (is.data.frame(out)) out[, c("panel", "population", "events", "parent_events", "percent_of_parent")] else out
  }
  reference <- panels(conventional)
  expect_s3_class(reference, "data.frame")
  expect_equal(panels(numbered), reference)
})

test_that("gatelabGatingSet converts the renamed object, the second sample from its compensated layer", {
  sce <- label_compensated_fixture(numbered)
  gs <- tryCatch(suppressMessages(GateLabR::gatelabGatingSet(sce)), error = function(cause) conditionMessage(cause))
  expect_s4_class(gs, "GatingSet")
  if (methods::is(gs, "GatingSet")) {
    transformer <- GateLabR:::.gatelabr_transformer_list(GateLabR::gatelabTransforms(sce), c("CD4", "CD8"))
    forward <- if (is.null(transformer) || is.null(transformer[["CD4"]])) identity else transformer[["CD4"]]$transform
    cd4 <- unname(flowCore::exprs(flowWorkspace::gh_pop_get_data(gs[["sample-2"]], "root"))[, "CD4"])
    expect_equal(cd4, forward(c(0, 0, 0, 25, 45, 70)), tolerance = 1e-6)
  }
})
