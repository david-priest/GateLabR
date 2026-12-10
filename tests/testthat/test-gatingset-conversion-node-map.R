# gatelabGatingSet() records the nodes it wrote, by population, as a save does (code review
# 2026-12-10, R07). Without that node map the next explicit save read the record as GateLabR
# 1.6.1's and treated every node as the app's, so a population added in R after conversion was
# removed.
#
# Expected: after conversion, adding /external in R, opening and saving, both /cells (rows 1-2)
# and /external (rows 7-8) are on the object with those events on both samples.

skip_if_not_installed("flowWorkspace")
skip_if_not_installed("flowCore")
skip_if_not_installed("SingleCellExperiment")

packed <- function(mask) base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))
rows <- function(gs, sample, path) which(as.logical(flowWorkspace::gh_pop_get_indices(gs[[sample]], path)))

# Eight events per sample, X = 1..8, Y = 10..80; cells is X in [0.5, 2.5]: rows 1-2.
values <- rbind(X = rep(1:8, 2), Y = rep((1:8) * 10, 2))
storage.mode(values) <- "double"
cells_mask <- (1:8) <= 2

workspace_json <- function() {
  identity <- list(X = list(kind = "identity"), Y = list(kind = "identity"))
  gates <- list(`g-cells` = list(
    gate_id = "g-cells", name = "cells", gate_type = "rectangle", x_channel = "X", y_channel = "Y",
    vertices = list(list(0.5, 0), list(2.5, 0), list(2.5, 100), list(0.5, 100)),
    space = "display", transforms = identity, bounds = "closed"))
  populations <- list(
    `pop-root` = list(population_id = "pop-root", name = "root", gate_refs = list(), gate_logic = "and", parent_id = NULL,
                      children = list("pop-cells"), event_count = NULL, percent_of_parent = NULL),
    `pop-cells` = list(population_id = "pop-cells", name = "cells", gate_refs = list(list(gate_id = "g-cells", include = TRUE)),
                       gate_logic = "and", parent_id = "pop-root", children = list(), event_count = NULL, percent_of_parent = NULL))
  as.character(jsonlite::toJSON(
    list(format = "gatelab-workspace", version = 2L, hostedAssayId = "counts", hostedChannelTransforms = identity,
         samples = list(list(sampleId = "sce-gs:sample-0", fileName = "D1", dataPath = "data/d1.fcs", logicleW = list(), compensationOn = FALSE),
                        list(sampleId = "sce-gs:sample-1", fileName = "D2", dataPath = "data/d2.fcs", logicleW = list(), compensationOn = FALSE)),
         activeSample = 0L,
         gating = list(gates = gates, gate_order = list("g-cells"), populations = populations,
                       root_population_id = "pop-root", active_population_id = "pop-root", selected_gate_id = NULL),
         scales = list(globalScales = list()),
         display = list(xChannel = "X", yChannel = "Y", mode = "pseudocolor", maxEvents = 50000L, contourThreshold = 5L)),
    auto_unbox = TRUE, null = "null", digits = NA))
}

memberships <- function(sample_ids) {
  sample_masks <- function(mask) lapply(sample_ids, function(id) list(sampleId = id, eventCount = 8L, membershipBitsBase64 = packed(mask)))
  list(
    hierarchies = list(list(id = "h1", name = "Main", active = TRUE, rootPopulationId = "pop-root")),
    populations = list(
      list(hierarchyId = "h1", populationId = "pop-root", populationName = "root", parentId = NULL, gateLogic = "and",
           gates = list(), sampleMasks = sample_masks(rep(TRUE, 8))),
      list(hierarchyId = "h1", populationId = "pop-cells", populationName = "cells", parentId = "pop-root", gateLogic = "and",
           gates = list(), sampleMasks = sample_masks(cells_mask))))
}

test_that("the first save after conversion keeps a population added in R", {
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = values),
    colData = S4Vectors::DataFrame(sample_id = rep(c("D1", "D2"), each = 8)))
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  stored <- GateLabR:::.gatelabr_store_host_workspace(
    sce, dataset_id = "sce-gs", expected_revision = 0L, client_revision = 1L, reason = "explicit",
    workspace_json = workspace_json(), sample_column = "sample_id", memberships = memberships(c("sample-0", "sample-1")))

  gs <- suppressMessages(GateLabR::gatelabGatingSet(stored$sce))
  expect_identical(flowWorkspace::gs_get_pop_paths(gs, path = "full"), c("root", "/cells"))
  record <- GateLabR:::.gatelabr_gatingset_record(gs)
  expect_true(isTRUE(record$hierarchy_written))

  # A population added in R after conversion: X in [6.5, 8.5], rows 7-8.
  flowWorkspace::gs_pop_add(gs, flowCore::rectangleGate(filterId = "external", .gate = list(X = c(6.5, 8.5), Y = c(0, 100))),
                            parent = "root", name = "external")
  flowWorkspace::recompute(gs)
  expect_identical(rows(gs, "D1", "/external"), 7:8)

  # The converted object is opened in GateLabR and saved explicitly, nothing changed in the app.
  envelope <- GateLabR:::.gatelabr_gatingset_workspace_envelope(gs, "gs")
  expect_identical(envelope$sourceFormat, "gatelab-workspace")
  request <- list(operation = "write-workspace", payload = list(
    datasetId = "gs", expectedRevision = record$revision, clientRevision = record$revision + 1L, reason = "explicit",
    workspaceJson = workspace_json(), writerId = "test", memberships = memberships(c("D1", "D2"))))
  saved <- GateLabR:::.gatelabr_handle_host_request(gs, request, dataset_id = "gs")

  # The app's node and the node added in R both survive with their events.
  paths <- flowWorkspace::gs_get_pop_paths(gs, path = "full")
  expect_false("/external" %in% saved$report$removed, info = paste("removed:", paste(saved$report$removed, collapse = ", ")))
  expect_true("/external" %in% paths, info = paste("paths after save:", paste(paths, collapse = ", ")))
  for (sample in c("D1", "D2")) {
    expect_identical(rows(gs, sample, "/cells"), 1:2)
    if ("/external" %in% paths) {
      expect_s4_class(flowWorkspace::gh_pop_get_gate(gs[[sample]], "/external"), "rectangleGate")
      expect_identical(rows(gs, sample, "/external"), 7:8)
    }
  }
})

test_that("the converted GatingSet's record maps each population to its node", {
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = values),
    colData = S4Vectors::DataFrame(sample_id = rep(c("D1", "D2"), each = 8)))
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  stored <- GateLabR:::.gatelabr_store_host_workspace(
    sce, dataset_id = "sce-gs", expected_revision = 0L, client_revision = 1L, reason = "explicit",
    workspace_json = workspace_json(), sample_column = "sample_id", memberships = memberships(c("sample-0", "sample-1")))
  gs <- suppressMessages(GateLabR::gatelabGatingSet(stored$sce))
  record <- GateLabR:::.gatelabr_gatingset_record(gs)
  expect_identical(unlist(record$nodes), c(`pop-cells` = "/cells"))
  expect_identical(record$hierarchy_contract, GateLabR:::.gatelabr_gatingset_hierarchy_contract_version)
})
