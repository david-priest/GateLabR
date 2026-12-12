# A GatingSet launched with no nodes records that the app was given none (second code review
# 2026-12-12, RPKG-2). Before the fix the workspace envelope returned before it set the session's
# received nodes, so every save until the first explicit one recomputed "what the app was given"
# from the hierarchy as it stood at the save: a node added in R in the meantime was taken for one
# of the app's and removed. A save that removes nodes the app's tree no longer has names them in
# the notes the app shows.
#
# Expected: the explicit save writes /cells (rows 1-2) and keeps /external (rows 7-8), which the
# app never held, on both samples; a later save without /mid removes /mid and says so.

skip_if_not_installed("flowWorkspace")
skip_if_not_installed("flowCore")
skip_if_not_installed("base64enc")
skip_if_not_installed("jsonlite")

packed <- function(mask) base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))
rows <- function(gs, sample, path) which(as.logical(flowWorkspace::gh_pop_get_indices(gs[[sample]], path)))

# Two samples, eight events each: X = 1..8, Y = 10..80. No nodes.
fresh_gs <- function() {
  frame <- function() flowCore::flowFrame(cbind(X = as.numeric(1:8), Y = as.numeric((1:8) * 10)))
  flowWorkspace::GatingSet(flowCore::flowSet(list(D1 = frame(), D2 = frame())))
}

# Populations under the root, each a rectangle on X with Y in [0, 100]:
# cells is X in [0.5, 2.5] (rows 1-2), mid is X in [2.5, 4.5] (rows 3-4; X = 2.5 holds no event).
population_specs <- list(
  cells = list(low = 0.5, high = 2.5, mask = (1:8) <= 2),
  mid = list(low = 2.5, high = 4.5, mask = (1:8) %in% 3:4)
)

workspace_json <- function(names) {
  identity <- list(X = list(kind = "identity"), Y = list(kind = "identity"))
  gates <- stats::setNames(lapply(names, function(name) {
    spec <- population_specs[[name]]
    list(gate_id = paste0("g-", name), name = name, gate_type = "rectangle", x_channel = "X", y_channel = "Y",
         vertices = list(list(spec$low, 0), list(spec$high, 0), list(spec$high, 100), list(spec$low, 100)),
         space = "display", transforms = identity, bounds = "closed")
  }), paste0("g-", names))
  children <- stats::setNames(lapply(names, function(name) {
    list(population_id = paste0("pop-", name), name = name,
         gate_refs = list(list(gate_id = paste0("g-", name), include = TRUE)),
         gate_logic = "and", parent_id = "pop-root", children = list(), event_count = NULL, percent_of_parent = NULL)
  }), paste0("pop-", names))
  populations <- c(
    list(`pop-root` = list(population_id = "pop-root", name = "root", gate_refs = list(), gate_logic = "and",
                           parent_id = NULL, children = as.list(paste0("pop-", names)), event_count = NULL,
                           percent_of_parent = NULL)),
    children
  )
  as.character(jsonlite::toJSON(
    list(format = "gatelab-workspace", version = 2L, hostedAssayId = "counts", hostedChannelTransforms = identity,
         samples = list(list(sampleId = "gs:D1", fileName = "D1", dataPath = "data/d1.fcs", logicleW = list(), compensationOn = FALSE),
                        list(sampleId = "gs:D2", fileName = "D2", dataPath = "data/d2.fcs", logicleW = list(), compensationOn = FALSE)),
         activeSample = 0L,
         gating = list(gates = gates, gate_order = as.list(paste0("g-", names)), populations = populations,
                       root_population_id = "pop-root", active_population_id = "pop-root", selected_gate_id = NULL),
         scales = list(globalScales = list()),
         display = list(xChannel = "X", yChannel = "Y", mode = "pseudocolor", maxEvents = 50000L, contourThreshold = 5L)),
    auto_unbox = TRUE, null = "null", digits = NA))
}

memberships <- function(names) {
  sample_masks <- function(mask) lapply(c("D1", "D2"), function(id) list(sampleId = id, eventCount = 8L, membershipBitsBase64 = packed(mask)))
  root <- list(hierarchyId = "h1", populationId = "pop-root", populationName = "root", parentId = NULL, gateLogic = "and",
               gates = list(), sampleMasks = sample_masks(rep(TRUE, 8)))
  list(
    hierarchies = list(list(id = "h1", name = "Main", active = TRUE, rootPopulationId = "pop-root")),
    populations = c(list(root), lapply(names, function(name) {
      list(hierarchyId = "h1", populationId = paste0("pop-", name), populationName = name, parentId = "pop-root",
           gateLogic = "and", gates = list(), sampleMasks = sample_masks(population_specs[[name]]$mask))
    })))
}

write_request <- function(revision, reason, names = "cells", with_memberships = TRUE) {
  payload <- list(datasetId = "gs", expectedRevision = revision, clientRevision = revision + 1L, reason = reason,
                  workspaceJson = workspace_json(names), writerId = "test")
  if (with_memberships) payload$memberships <- memberships(names)
  list(operation = "write-workspace", payload = payload)
}

add_external <- function(gs) {
  # A population added in R: X in [6.5, 8.5], rows 7-8.
  flowWorkspace::gs_pop_add(gs, flowCore::rectangleGate(filterId = "external", .gate = list(X = c(6.5, 8.5), Y = c(0, 100))),
                            parent = "root", name = "external")
  flowWorkspace::recompute(gs)
}

check_kept <- function(gs, saved) {
  paths <- flowWorkspace::gs_get_pop_paths(gs, path = "full")
  expect_false("/external" %in% saved$report$removed)
  expect_true("/external" %in% paths)
  for (sample in c("D1", "D2")) {
    expect_identical(rows(gs, sample, "/cells"), 1:2)
    expect_identical(rows(gs, sample, "/external"), 7:8)
  }
}

test_that("a GatingSet launched with no nodes records that the app was given none", {
  gs <- fresh_gs()
  expect_null(GateLabR:::.gatelabr_gatingset_workspace_envelope(gs, "gs"))
  expect_identical(GateLabR:::.gatelabr_gatingset_state(gs)$received, character(0))
})

test_that("a node added in R while the app runs on a GatingSet launched empty survives Save to GatingSet", {
  gs <- fresh_gs()
  expect_null(GateLabR:::.gatelabr_gatingset_workspace_envelope(gs, "gs"))
  add_external(gs)
  expect_identical(rows(gs, "D1", "/external"), 7:8)
  saved <- GateLabR:::.gatelabr_handle_host_request(gs, write_request(0L, "explicit"), dataset_id = "gs")
  check_kept(gs, saved)
  expect_identical(vapply(saved$report$kept_nodes, `[[`, character(1), "path"), "/external")
})

test_that("a node added in R after an autosave on a GatingSet launched empty survives the explicit save", {
  gs <- fresh_gs()
  expect_null(GateLabR:::.gatelabr_gatingset_workspace_envelope(gs, "gs"))
  GateLabR:::.gatelabr_handle_host_request(gs, write_request(0L, "autosave", with_memberships = FALSE), dataset_id = "gs")
  # The autosave's record says the app was given no node, so a later session reads the same.
  expect_identical(as.character(unlist(GateLabR:::.gatelabr_gatingset_record(gs)$received_nodes)), character(0))
  expect_false(is.null(GateLabR:::.gatelabr_gatingset_record(gs)$received_nodes))
  add_external(gs)
  saved <- GateLabR:::.gatelabr_handle_host_request(gs, write_request(1L, "explicit"), dataset_id = "gs")
  check_kept(gs, saved)
})

test_that("a save that removes a node the app's tree no longer has names it in its notes", {
  gs <- fresh_gs()
  expect_null(GateLabR:::.gatelabr_gatingset_workspace_envelope(gs, "gs"))
  first <- GateLabR:::.gatelabr_handle_host_request(gs, write_request(0L, "explicit", names = c("cells", "mid")),
                                                    dataset_id = "gs")
  expect_setequal(flowWorkspace::gs_get_pop_paths(gs, path = "full"), c("root", "/cells", "/mid"))
  expect_identical(rows(gs, "D2", "/mid"), 3:4)
  add_external(gs)
  # The user deletes mid in the app and saves.
  second <- GateLabR:::.gatelabr_handle_host_request(gs, write_request(1L, "explicit", names = "cells"), dataset_id = "gs")
  expect_identical(second$report$removed, "/mid")
  check_kept(gs, second)
  expect_setequal(flowWorkspace::gs_get_pop_paths(gs, path = "full"), c("root", "/cells", "/external"))
  notes <- as.character(unlist(second$result$notes))
  expect_true("Removed 1 node the app's tree no longer has: /mid." %in% notes)
  report <- GateLabR:::.gatelabr_gatingset_write_report(second$report, "gs")
  expect_match(report, "Removed 1 node the app's tree no longer has: /mid.", fixed = TRUE)
  # Named once in the console report, not twice.
  expect_identical(lengths(regmatches(report, gregexpr("/mid", report, fixed = TRUE))), 1L)
})
