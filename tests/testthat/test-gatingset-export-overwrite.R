# The population export (write-coldata) on a GatingSet with Overwrite replaces an existing
# root-level node with the exported events and keeps what is under it (code review 2026-12-10,
# R03): the descendants are added back with their gates and recomputed under the new events.
# flowWorkspace's gs_pop_remove() takes the subtree with it, which the export used to lose.

skip_if_not_installed("flowWorkspace")
skip_if_not_installed("flowCore")

frame_of <- function(x, y) flowCore::flowFrame(cbind(X = as.numeric(x), Y = as.numeric(y)))
rows <- function(gs, sample, path) which(as.logical(flowWorkspace::gh_pop_get_indices(gs[[sample]], path)))
packed <- function(mask) base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))
rect <- function(id, x, y) flowCore::rectangleGate(filterId = id, .gate = list(X = x, Y = y))

# Eight events per sample, X = 1..8, Y = 10..80: /cells rows 1-6, /cells/core rows 3-6,
# /cells/core/deep rows 5-6.
overwrite_gatingset <- function() {
  frames <- list(D1 = frame_of(1:8, (1:8) * 10), D2 = frame_of(1:8, (1:8) * 10))
  gs <- flowWorkspace::GatingSet(flowCore::flowSet(frames))
  flowWorkspace::gs_pop_add(gs, rect("cells", c(0.5, 6.5), c(0, 100)), parent = "root", name = "cells")
  flowWorkspace::gs_pop_add(gs, rect("core", c(2.5, 8.5), c(0, 100)), parent = "/cells", name = "core")
  flowWorkspace::gs_pop_add(gs, rect("deep", c(0, 100), c(45, 100)), parent = "/cells/core", name = "deep")
  flowWorkspace::recompute(gs)
  gs
}

# The app exports a population as "cells" with Overwrite: rows 2-7 of each sample.
export_cells <- function(gs) {
  exported <- (1:8) %in% 2:7
  column <- list(columnName = "cells", populationId = "pop-x", populationName = "x", inLabel = "in", outLabel = "out",
                 sampleMasks = lapply(c("D1", "D2"), function(sample) {
                   list(sampleId = sample, eventCount = 8L, membershipBitsBase64 = packed(exported))
                 }))
  request <- list(operation = "write-coldata", payload = list(
    datasetId = "gs", contractVersion = GateLabR:::.gatelabr_coldata_contract_version,
    workspaceRevision = 0L, columns = list(column), overwrite = TRUE))
  GateLabR:::.gatelabr_handle_host_request(gs, request, dataset_id = "gs")
}

test_that("an overwriting population export keeps the node's descendants, recomputed under it", {
  gs <- overwrite_gatingset()
  core_gate <- flowWorkspace::gh_pop_get_gate(gs[["D1"]], "/cells/core")
  deep_gate <- flowWorkspace::gh_pop_get_gate(gs[["D1"]], "/cells/core/deep")
  expect_identical(rows(gs, "D1", "/cells"), 1:6)
  expect_identical(rows(gs, "D1", "/cells/core"), 3:6)
  expect_identical(rows(gs, "D1", "/cells/core/deep"), 5:6)

  export_cells(gs)

  expect_identical(flowWorkspace::gs_get_pop_paths(gs, path = "full"), c("root", "/cells", "/cells/core", "/cells/core/deep"))
  for (sample in c("D1", "D2")) {
    expect_true(GateLabR:::.gatelabr_gatingset_is_indices_gate(flowWorkspace::gh_pop_get_gate(gs[[sample]], "/cells")))
    expect_identical(rows(gs, sample, "/cells"), 2:7)
    expect_true(GateLabR:::.gatelabr_gatingset_gates_equal(flowWorkspace::gh_pop_get_gate(gs[[sample]], "/cells/core"), core_gate))
    expect_identical(rows(gs, sample, "/cells/core"), 3:7)
    expect_true(GateLabR:::.gatelabr_gatingset_gates_equal(flowWorkspace::gh_pop_get_gate(gs[[sample]], "/cells/core/deep"), deep_gate))
    expect_identical(rows(gs, sample, "/cells/core/deep"), 5:7)
  }
})

test_that("an overwriting population export keeps a membership node below a gate in the subtree", {
  gs <- overwrite_gatingset()
  fixed <- lapply(c(D1 = "D1", D2 = "D2"), function(sample) (1:8) %in% 4:5)
  flowWorkspace::gs_pop_add(gs, fixed, parent = "/cells/core", name = "picked")
  flowWorkspace::recompute(gs)
  expect_identical(rows(gs, "D1", "/cells/core/picked"), 4:5)

  export_cells(gs)

  expect_true("/cells/core/picked" %in% flowWorkspace::gs_get_pop_paths(gs, path = "full"))
  for (sample in c("D1", "D2")) {
    expect_identical(rows(gs, sample, "/cells/core"), 3:7)
    expect_identical(rows(gs, sample, "/cells/core/picked"), 4:5)
  }
})
