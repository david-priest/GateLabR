# gatelabGatingSet() takes each sample's events from the layer it was gated on (code review
# 2026-12-10, R06): a sample whose saved active layer is the compensated one gets that assay's
# values, as the strategy plot reads them. It used to export the saved assay for every sample, so
# D2's frame carried D1's original CD4 sequence.
#
# Fixture: copies of strategy_coordinates_fixture() and strategy_compensated_fixture() from
# test-strategy-coordinates.R (12 events; D1 on its original layer, D2 on a stored compensated
# assay where CD4 := CD4 - CD8), with only the root population in the saved memberships.
#
# Expected: D1's frame holds CD4 = 0, 5, 15, 30, 60, 100 and D2's its compensated CD4 =
# 0, 0, 0, 25, 45, 70, both through the GatingSet's own transform.

skip_if_not_installed("SingleCellExperiment")
skip_if_not_installed("flowCore")
skip_if_not_installed("flowWorkspace")
skip_if_not_installed("base64enc")
skip_if_not_installed("jsonlite")

layered_base_fixture <- function(edit_workspace = identity, bits_override = list(), edit_sce = identity,
                             payload_ids = NULL) {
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
               list(sampleId = "strategy-fixture:sample-0", fileName = "D1", logicleW = none, compensationOn = FALSE, instrumentMode = "flow"),
               list(sampleId = "strategy-fixture:sample-1", fileName = "D2", logicleW = none, compensationOn = FALSE,
                    instrumentMode = "flow", hierarchyId = "tailored")),
             activeSample = 0L,
             gating = c(main, list(active_hierarchy_id = "main", hierarchies = list(list(id = "main", name = "Main"), ref),
                                   stored_hierarchies = list(c(ref, copy)), perFileHierarchies = TRUE)),
             scales = list(globalScales = list(CD4 = list(0, 5), CD8 = list(0, 5))), display = none)
  ws <- edit_workspace(ws)
  bits <- list(root = rep(TRUE, 12), p = seq_len(12) %in% c(2, 3, 9, 10),
               p_q2 = seq_len(12) %in% 3, p_and = seq_len(12) %in% c(3, 9))
  for (id in names(bits_override)) bits[[id]] <- bits_override[[id]]
  if (!is.null(payload_ids)) bits <- bits[payload_ids]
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
    edit_sce(sce), dataset_id = "strategy-fixture", expected_revision = 0L, client_revision = 1L, reason = "explicit",
    workspace_json = as.character(jsonlite::toJSON(ws, auto_unbox = TRUE, null = "null", digits = I(17))),
    memberships = payload)$sce
  list(sce = saved, workspace = ws, bits = bits)
}

# strategy_compensated_fixture(), with the saved memberships restricted to `payload_ids`.
layered_compensated_fixture <- function(payload_ids = "root") {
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
  layered_base_fixture(edit_workspace = function(ws) {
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
  }, bits_override = list(p_and = seq_len(12) %in% 3), payload_ids = payload_ids, edit_sce = function(sce) {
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

test_that("the strategy reader resolves D2's compensated layer on this fixture", {
  sce <- layered_compensated_fixture()$sce
  gating <- GateLabR:::.gatelabr_strategy_gating(sce)
  coordinates <- GateLabR:::.gatelabr_strategy_coordinates(sce, gating, "counts")
  expect_equal(coordinates$raw("CD4"), c(0, 5, 15, 30, 60, 100, 0, 0, 0, 25, 45, 70))
})

test_that("each sample's GatingSet frame holds the layer it was gated on", {
  sce <- layered_compensated_fixture()$sce
  expect_message(gs <- GateLabR::gatelabGatingSet(sce), "events of D2 come from the compensated layer", all = FALSE)
  expect_setequal(flowWorkspace::sampleNames(gs), c("D1", "D2"))
  # The GatingSet's values are on its own transform; put the expected linear values through the
  # same transformerList the converter builds from the object.
  transformer <- GateLabR:::.gatelabr_transformer_list(GateLabR::gatelabTransforms(sce), c("CD4", "CD8"))
  forward <- if (is.null(transformer) || is.null(transformer[["CD4"]])) identity else transformer[["CD4"]]$transform
  cd4 <- function(sample) unname(flowCore::exprs(flowWorkspace::gh_pop_get_data(gs[[sample]], "root"))[, "CD4"])
  expect_equal(cd4("D1"), forward(c(0, 5, 15, 30, 60, 100)), tolerance = 1e-6)
  # D2's compensated CD4.
  expect_equal(cd4("D2"), forward(c(0, 0, 0, 25, 45, 70)), tolerance = 1e-6)
})

test_that("a sample given its compensated layer's values says so, and is not compensated again", {
  # flowWorkspace does not record values put in as data as compensated, so an Apply on the
  # GatingSet host would compensate D2 twice; the keyword is what stops it.
  sce <- layered_compensated_fixture()$sce
  gs <- suppressMessages(GateLabR::gatelabGatingSet(sce))
  expect_identical(GateLabR:::.gatelabr_gatingset_compensated_values(gs), "D2")
  keyword <- jsonlite::fromJSON(flowWorkspace::keyword(flowWorkspace::gs_cyto_data(gs)[["D2"]])[["GATELAB_COMPENSATED_VALUES"]])
  expect_match(keyword$note, "Do not compensate them again")
  expect_false(GateLabR:::.gatelabr_gatingset_compensated(gs))
  expect_match(GateLabR:::.gatelabr_gatingset_compensation_refusal(gs), "compensated values for D2")
})
