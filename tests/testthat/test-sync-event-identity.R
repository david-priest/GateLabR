# gatelabSync() hands the console's object to the running app only when it holds the app's
# events in the app's order: the browser keeps the events it loaded and writes to them by
# position (code review 2026-12-10, R01 and X04).
#
# R01: a GatingSet with the same sample names and event counts but other events in another
# order was accepted, and the next save wrote the browser's mask onto other events.
# X04: an SCE without column names or saved event ids was accepted reversed, because a constant
# assay shared with the app's object counted as proof of order.

skip_if_not_installed("flowWorkspace")
skip_if_not_installed("flowCore")
skip_if_not_installed("SingleCellExperiment")
skip_if_not_installed("base64enc")

frame_of <- function(x, y) flowCore::flowFrame(cbind(X = as.numeric(x), Y = as.numeric(y)))
gs_of <- function(frames) flowWorkspace::GatingSet(flowCore::flowSet(frames))
cells_gate <- function() flowCore::rectangleGate(filterId = "cells", .gate = list(X = c(0.5, 1.5), Y = c(0, 100)))
packed <- function(mask) base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))

with_cells <- function(gs) {
  flowWorkspace::gs_pop_add(gs, cells_gate(), parent = "root", name = "cells")
  flowWorkspace::recompute(gs)
  gs
}

workspace_json <- function() {
  identity <- list(X = list(kind = "identity"), Y = list(kind = "identity"))
  gates <- list(`/cells` = list(
    gate_id = "/cells", name = "cells", gate_type = "rectangle", x_channel = "X", y_channel = "Y",
    vertices = list(list(0.5, 0), list(1.5, 0), list(1.5, 100), list(0.5, 100)),
    space = "display", transforms = identity, bounds = "closed"))
  populations <- list(
    root = list(population_id = "root", name = "All Events", gate_refs = list(), gate_logic = "and",
                parent_id = NULL, children = list("/cells")),
    `/cells` = list(population_id = "/cells", name = "cells", gate_logic = "and", parent_id = "root",
                    gate_refs = list(list(gate_id = "/cells", include = TRUE)), children = list()))
  as.character(jsonlite::toJSON(
    list(format = "gatelab-workspace", version = 2L,
         gating = list(gates = gates, populations = populations, root_population_id = "root")),
    auto_unbox = TRUE, null = "null", digits = NA))
}

memberships <- function(masks) {
  sample_masks <- function(per_sample) lapply(names(per_sample), function(sample) {
    list(sampleId = sample, eventCount = length(per_sample[[sample]]), membershipBitsBase64 = packed(per_sample[[sample]]))
  })
  everything <- lapply(masks, function(mask) rep(TRUE, length(mask)))
  list(
    hierarchies = list(list(id = "main", name = "Main", active = TRUE, rootPopulationId = "root")),
    populations = list(
      list(hierarchyId = "main", populationId = "root", populationName = "All Events", parentId = NULL,
           gateLogic = "and", gates = list(), sampleMasks = sample_masks(everything)),
      list(hierarchyId = "main", populationId = "/cells", populationName = "cells", parentId = "root",
           gateLogic = "and", gates = list(), sampleMasks = sample_masks(masks))))
}

test_that("gatelabSync refuses a GatingSet whose events differ, and a save never moves a population onto other events", {
  name <- ".gatelabr_sync_events_test_gs"
  live <- GateLabR:::.gatelabr_live
  on.exit({
    if (exists(name, envir = .GlobalEnv, inherits = FALSE)) rm(list = name, envir = .GlobalEnv)
    rm(list = ls(live, all.names = TRUE), envir = live)
  }, add = TRUE)

  # Launched object: D1 and D2 each X = 1..4. The cells gate holds the event with X = 1 (row 1).
  launched <- with_cells(gs_of(list(D1 = frame_of(1:4, c(10, 20, 30, 40)), D2 = frame_of(1:4, c(10, 20, 30, 40)))))
  expect_identical(which(as.logical(flowWorkspace::gh_pop_get_indices(launched[["D1"]], "/cells"))), 1L)
  assign(name, launched, envir = .GlobalEnv)
  held <- launched
  live$sce_name <- name
  live$gatingset <- launched
  live$set_sce <- function(object) held <<- object
  live$get_sce <- function() held
  live$written <- launched
  live$address <- GateLabR:::.gatelabr_object_address(launched)
  # The manifest the browser opened with.
  GateLabR:::.gatelabr_gatingset_workspace_envelope(launched, "gs")
  # What the browser holds: row 1 of each sample in cells.
  browser_masks <- list(D1 = c(TRUE, FALSE, FALSE, FALSE), D2 = c(TRUE, FALSE, FALSE, FALSE))

  # The console rebinds the name: same sample names and counts, D1's events reversed.
  replacement <- with_cells(gs_of(list(D1 = frame_of(4:1, c(40, 30, 20, 10)), D2 = frame_of(1:4, c(10, 20, 30, 40)))))
  expect_identical(GateLabR:::.gatelabr_gatingset_event_counts(replacement),
                   GateLabR:::.gatelabr_gatingset_event_counts(launched))
  assign(name, replacement, envir = .GlobalEnv)

  # Correct: the browser's events are not the replacement's, so sync must refuse (or relaunch).
  expect_error(suppressMessages(GateLabR::gatelabSync(name)))

  # The explicit save the browser sends next, on whatever object the app now works on.
  target <- live$get_sce()
  request <- list(operation = "write-workspace", payload = list(
    datasetId = "gs", expectedRevision = 0L, clientRevision = 1L, reason = "explicit",
    workspaceJson = workspace_json(), writerId = "test", memberships = memberships(browser_masks)))
  saved <- GateLabR:::.gatelabr_handle_host_request(target, request, dataset_id = "gs")
  # Correct: the population the user gated is the event with X = 1, on the object the app holds.
  x_in_cells <- as.numeric(flowCore::exprs(flowWorkspace::gh_pop_get_data(target[["D1"]], "/cells"))[, "X"])
  expect_equal(x_in_cells, 1,
               info = "D1 /cells after save should hold only the event with X = 1 (the browser's gated event)")
})

unnamed_sce <- function() {
  # One sample, no column names, no gatelab_event_id column.
  counts <- matrix(c(1, 2, 4, 8), nrow = 1, dimnames = list("CD3", NULL))
  constant <- matrix(1, nrow = 1, ncol = 4, dimnames = list("CD3", NULL))
  SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts, constant = constant),
    colData = S4Vectors::DataFrame(sample_id = rep("D1", 4))
  )
}

test_that("the identity check alone tells a reversed object from the app's", {
  current <- unnamed_sce()
  reversed <- current[, 4:1]
  expect_null(colnames(current))
  expect_false(identical(
    SummarizedExperiment::assay(reversed, "counts", withDimnames = FALSE),
    SummarizedExperiment::assay(current, "counts", withDimnames = FALSE)
  ))
  expect_false(is.null(GateLabR:::.gatelabr_cells_reordered(reversed, current)))
})

test_that("gatelabSync refuses a reversed object, and an export never labels the wrong cell", {
  sce_name <- ".gatelabr_sync_order_test_sce"
  live <- GateLabR:::.gatelabr_live
  skip_if(!is.null(live$handle), "a GateLabR app is running in this R session")
  on.exit({
    if (exists(sce_name, envir = .GlobalEnv, inherits = FALSE)) rm(list = sce_name, envir = .GlobalEnv)
    rm(list = ls(live, all.names = TRUE), envir = live)
  }, add = TRUE)

  launched <- unnamed_sce()
  held <- launched
  live$sce_name <- sce_name
  live$sample_column <- NULL
  live$set_sce <- function(object) held <<- object
  live$get_sce <- function() held
  live$written <- launched
  live$address <- GateLabR:::.gatelabr_object_address(launched)

  # The console reverses the columns.
  assign(sce_name, launched[, 4:1], envir = .GlobalEnv)
  synced <- tryCatch({
    suppressMessages(GateLabR::gatelabSync(sce_name))
    TRUE
  }, error = function(cause) FALSE)
  expect_false(synced, label = "gatelabSync() accepting the reversed object")

  # The browser selected its first event, which it loaded with CD3 = 1, and exports that mask.
  mask <- c(TRUE, FALSE, FALSE, FALSE)
  exported <- GateLabR:::.gatelabr_write_host_coldata(
    held,
    dataset_id = "sce-order",
    workspace_revision = 0L,
    columns = list(list(
      columnName = "selected",
      populationId = "p1",
      populationName = "Selected",
      inLabel = "in",
      outLabel = "out",
      sampleMasks = list(list(
        sampleId = "sample-0",
        eventCount = 4L,
        membershipBitsBase64 = base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))
      ))
    ))
  )$sce
  labelled <- which(SummarizedExperiment::colData(exported)$selected == "in")
  expect_length(labelled, 1L)
  # The labelled cell is the one selected, CD3 = 1.
  expect_equal(unname(SummarizedExperiment::assay(exported, "counts")["CD3", labelled]), 1)
})

test_that("equal assays prove the order only where they tell the cells of a sample apart", {
  reordered <- GateLabR:::.gatelabr_cells_reordered
  counts <- matrix(c(1, 2, 4, 8, 1, 1, 2, 2), nrow = 2, byrow = TRUE, dimnames = list(c("CD3", "CD4"), NULL))
  current <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts, exprs = asinh(counts / 5)),
    colData = S4Vectors::DataFrame(sample_id = c("D1", "D1", "D2", "D2"))
  )
  # counts kept and exprs recomputed: counts tells every cell of each sample apart.
  recomputed <- current
  SummarizedExperiment::assay(recomputed, "exprs", withDimnames = FALSE) <- asinh(counts / 150)
  expect_null(reordered(recomputed, current))
  # Only CD4 shared, which holds 1, 1 in D1 and 2, 2 in D2: no proof.
  expect_match(reordered(current["CD4", ], current), "in the app's order")
  expect_match(reordered(current["CD4", c(2, 1, 3, 4)], current), "in the app's order")
  # Cells that hold the same values in every assay of both objects cannot be told apart, and an
  # unchanged object is the app's.
  twins <- matrix(c(1, 1, 2, 2), nrow = 1, dimnames = list("CD3", NULL))
  same <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = twins),
    colData = S4Vectors::DataFrame(sample_id = c("D1", "D1", "D2", "D2"))
  )
  expect_null(reordered(same, same))
  # An assay dropped from the console's object leaves the twins' order unproven.
  with_exprs <- same
  SummarizedExperiment::assay(with_exprs, "exprs", withDimnames = FALSE) <- matrix(c(1, 2, 3, 4), nrow = 1)
  expect_match(reordered(same, with_exprs), "in the app's order")
})
