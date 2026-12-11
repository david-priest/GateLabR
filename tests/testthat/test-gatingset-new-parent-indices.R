# A membership child (a node of fixed indices) written under a geometric parent added in the
# same write (code review 2026-12-10, X03). flowWorkspace adds an indices node only under a parent
# whose events are computed, so the writer computes the new parent first. Both writers: the
# conversion (gatelabGatingSet() from an SCE's stored memberships) and an explicit save on a
# GatingSet with no nodes.
#
# "dbl" ANDs two gates, so it has no single flowWorkspace gate and is written as its membership
# under "cells", which is written as a rectangleGate. Expected:
#   D1 (X = 1..8):  /cells rows 1-6, /cells/dbl row 4
#   D2 (X = 8..1):  /cells rows 3-8, /cells/dbl rows 5-6
# before and after save_gs()/load_gs().

skip_if_not_installed("flowWorkspace")
skip_if_not_installed("flowCore")
skip_if_not_installed("SingleCellExperiment")

packed <- function(mask) base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))
rows <- function(gs, sample, path) which(as.logical(flowWorkspace::gh_pop_get_indices(gs[[sample]], path)))

x_of <- list(D1 = as.numeric(1:8), D2 = as.numeric(8:1))
y_of <- list(D1 = (1:8) * 10, D2 = (1:8) * 10)
cells_mask <- lapply(x_of, function(x) x >= 0.5 & x <= 6.5)
dbl_mask <- lapply(c(D1 = "D1", D2 = "D2"), function(s) {
  cells_mask[[s]] & x_of[[s]] >= 2.5 & x_of[[s]] <= 4.5 & y_of[[s]] >= 35 & y_of[[s]] <= 1000
})
expected <- list(D1 = list(cells = 1:6, dbl = 4L), D2 = list(cells = 3:8, dbl = 5:6))

gating <- function() {
  identity <- list(X = list(kind = "identity"), Y = list(kind = "identity"))
  rect <- function(id, name, x, y) list(
    gate_id = id, name = name, gate_type = "rectangle", x_channel = "X", y_channel = "Y",
    vertices = list(list(x[[1]], y[[1]]), list(x[[2]], y[[1]]), list(x[[2]], y[[2]]), list(x[[1]], y[[2]])),
    space = "display", transforms = identity, bounds = "closed")
  gates <- list(
    `g-cells` = rect("g-cells", "cells", c(0.5, 6.5), c(0, 1000)),
    `g-x` = rect("g-x", "midX", c(2.5, 4.5), c(0, 1000)),
    `g-y` = rect("g-y", "highY", c(-1000, 1000), c(35, 1000)))
  populations <- list(
    `pop-root` = list(population_id = "pop-root", name = "root", gate_refs = list(), gate_logic = "and", parent_id = NULL,
                      children = list("pop-cells"), event_count = NULL, percent_of_parent = NULL),
    `pop-cells` = list(population_id = "pop-cells", name = "cells", gate_refs = list(list(gate_id = "g-cells", include = TRUE)),
                       gate_logic = "and", parent_id = "pop-root", children = list("pop-dbl"), event_count = NULL, percent_of_parent = NULL),
    `pop-dbl` = list(population_id = "pop-dbl", name = "dbl",
                     gate_refs = list(list(gate_id = "g-x", include = TRUE), list(gate_id = "g-y", include = TRUE)),
                     gate_logic = "and", parent_id = "pop-cells", children = list(), event_count = NULL, percent_of_parent = NULL))
  list(gates = gates, gate_order = list("g-cells", "g-x", "g-y"), populations = populations,
       root_population_id = "pop-root", active_population_id = "pop-root", selected_gate_id = NULL)
}

workspace_json <- function(samples = NULL) {
  identity <- list(X = list(kind = "identity"), Y = list(kind = "identity"))
  body <- list(format = "gatelab-workspace", version = 2L, hostedAssayId = "counts", hostedChannelTransforms = identity,
               activeSample = 0L, gating = gating(), scales = list(globalScales = list()),
               display = list(xChannel = "X", yChannel = "Y", mode = "pseudocolor", maxEvents = 50000L, contourThreshold = 5L))
  if (!is.null(samples)) body$samples <- samples
  as.character(jsonlite::toJSON(body, auto_unbox = TRUE, null = "null", digits = NA))
}

memberships <- function(sample_ids) {
  sample_masks <- function(per_sample) lapply(seq_along(sample_ids), function(index) {
    list(sampleId = sample_ids[[index]], eventCount = 8L, membershipBitsBase64 = packed(per_sample[[index]]))
  })
  population <- function(id, name, parent, per_sample) list(
    hierarchyId = "h1", populationId = id, populationName = name, parentId = parent, gateLogic = "and",
    gates = list(), sampleMasks = sample_masks(per_sample))
  list(
    hierarchies = list(list(id = "h1", name = "Main", active = TRUE, rootPopulationId = "pop-root")),
    populations = list(
      population("pop-root", "root", NULL, list(rep(TRUE, 8), rep(TRUE, 8))),
      population("pop-cells", "cells", "pop-root", unname(cells_mask)),
      population("pop-dbl", "dbl", "pop-cells", unname(dbl_mask))))
}

check_nodes <- function(gs, when) {
  paths <- flowWorkspace::gs_get_pop_paths(gs, path = "full")
  expect_identical(paths, c("root", "/cells", "/cells/dbl"), info = when)
  if (!identical(paths, c("root", "/cells", "/cells/dbl"))) return(invisible(NULL))
  for (sample in c("D1", "D2")) {
    expect_identical(rows(gs, sample, "/cells"), expected[[sample]]$cells, info = paste(when, sample, "/cells"))
    expect_identical(rows(gs, sample, "/cells/dbl"), expected[[sample]]$dbl, info = paste(when, sample, "/cells/dbl"))
  }
}

reopened <- function(gs) {
  dir <- tempfile("gatelabr-new-parent-indices-")
  flowWorkspace::save_gs(gs, dir)
  flowWorkspace::load_gs(dir)
}

test_that("gatelabGatingSet writes a membership child under a new geometric parent", {
  values <- rbind(X = c(x_of$D1, x_of$D2), Y = c(y_of$D1, y_of$D2))
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = values),
    colData = S4Vectors::DataFrame(sample_id = rep(c("D1", "D2"), each = 8)))
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  samples <- list(list(sampleId = "sce-gs:sample-0", fileName = "D1", dataPath = "data/d1.fcs", logicleW = list(), compensationOn = FALSE),
                  list(sampleId = "sce-gs:sample-1", fileName = "D2", dataPath = "data/d2.fcs", logicleW = list(), compensationOn = FALSE))
  stored <- GateLabR:::.gatelabr_store_host_workspace(
    sce, dataset_id = "sce-gs", expected_revision = 0L, client_revision = 1L, reason = "explicit",
    workspace_json = workspace_json(samples), sample_column = "sample_id",
    memberships = memberships(c("sample-0", "sample-1")))

  gs <- tryCatch(suppressMessages(GateLabR::gatelabGatingSet(stored$sce)), error = function(cause) cause)
  if (inherits(gs, "error")) {
    fail(paste0("gatelabGatingSet() failed: ", conditionMessage(gs)))
  } else {
    check_nodes(gs, "after conversion")
    check_nodes(reopened(gs), "after save_gs/load_gs")
  }
})

test_that("an explicit save on a GatingSet with no nodes writes a membership child under a new geometric parent", {
  frames <- lapply(c(D1 = "D1", D2 = "D2"), function(s) flowCore::flowFrame(cbind(X = x_of[[s]], Y = y_of[[s]])))
  gs <- flowWorkspace::GatingSet(flowCore::flowSet(frames))
  GateLabR:::.gatelabr_gatingset_workspace_envelope(gs, "gs")
  request <- list(operation = "write-workspace", payload = list(
    datasetId = "gs", expectedRevision = 0L, clientRevision = 1L, reason = "explicit",
    workspaceJson = workspace_json(), writerId = "test", memberships = memberships(c("D1", "D2"))))
  saved <- tryCatch(GateLabR:::.gatelabr_handle_host_request(gs, request, dataset_id = "gs"), error = function(cause) cause)
  if (inherits(saved, "error")) {
    fail(paste0("explicit save failed: ", conditionMessage(saved)))
  } else {
    check_nodes(gs, "after explicit save")
    check_nodes(reopened(gs), "after save_gs/load_gs")
  }
})
