# Renaming a population that a Boolean node names rewrites each sample's own Boolean (code
# review 2026-12-10, R02). The save used to rewrite sample 1's expression and set it on every
# sample, so a sample-specific Boolean (D1: A|B, D2: A|C) became renamedA|B on D2.
#
# Expected after renaming A: D1 keeps renamedA|B (rows 1, 2, 4) and D2 renamedA|C (rows 1, 2, 7, 8).

skip_if_not_installed("flowWorkspace")
skip_if_not_installed("flowCore")

frame_of <- function(x, y) flowCore::flowFrame(cbind(X = as.numeric(x), Y = as.numeric(y)))
rows <- function(gs, sample, path) which(as.logical(flowWorkspace::gh_pop_get_indices(gs[[sample]], path)))
packed <- function(mask) base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))

# Eight events per sample, X = 1..8, Y = 10..80. A holds rows 1-2, B row 4, C rows 7-8.
ranges <- list(A = c(0.5, 2.5), B = c(3.5, 4.5), C = c(6.5, 8.5))

build <- function() {
  frames <- list(D1 = frame_of(1:8, (1:8) * 10), D2 = frame_of(1:8, (1:8) * 10))
  gs <- flowWorkspace::GatingSet(flowCore::flowSet(frames))
  for (name in names(ranges)) {
    gate <- flowCore::rectangleGate(filterId = name, .gate = list(X = ranges[[name]], Y = c(0, 100)))
    flowWorkspace::gs_pop_add(gs, gate, parent = "root", name = name)
  }
  flowWorkspace::gs_pop_add(gs, flowWorkspace::booleanFilter(A | B), parent = "root", name = "either")
  flowWorkspace::recompute(gs)
  flowWorkspace::gh_pop_set_gate(gs[["D2"]], "/either", flowWorkspace::booleanFilter(A | C))
  flowWorkspace::recompute(gs)
  gs
}

workspace_json <- function(a_name) {
  identity <- list(X = list(kind = "identity"), Y = list(kind = "identity"))
  rect <- function(id, name, x) list(
    gate_id = id, name = name, gate_type = "rectangle", x_channel = "X", y_channel = "Y",
    vertices = list(list(x[[1]], 0), list(x[[2]], 0), list(x[[2]], 100), list(x[[1]], 100)),
    space = "display", transforms = identity, bounds = "closed")
  names_of <- c(A = a_name, B = "B", C = "C")
  gates <- lapply(names(ranges), function(n) rect(paste0("/", n), names_of[[n]], ranges[[n]]))
  names(gates) <- paste0("/", names(ranges))
  populations <- c(
    list(root = list(population_id = "root", name = "All Events", gate_refs = list(), gate_logic = "and",
                     parent_id = NULL, children = as.list(paste0("/", names(ranges))))),
    lapply(names(ranges), function(n) list(
      population_id = paste0("/", n), name = names_of[[n]], gate_logic = "and", parent_id = "root",
      gate_refs = list(list(gate_id = paste0("/", n), include = TRUE)), children = list())))
  names(populations) <- c("root", paste0("/", names(ranges)))
  as.character(jsonlite::toJSON(
    list(format = "gatelab-workspace", version = 2L,
         gating = list(gates = gates, populations = populations, root_population_id = "root")),
    auto_unbox = TRUE, null = "null", digits = NA))
}

memberships <- function(a_name) {
  in_range <- function(x) (1:8) >= x[[1]] & (1:8) <= x[[2]]
  sample_masks <- function(mask) lapply(c("D1", "D2"), function(sample) {
    list(sampleId = sample, eventCount = 8L, membershipBitsBase64 = packed(mask))
  })
  names_of <- c(A = a_name, B = "B", C = "C")
  list(
    hierarchies = list(list(id = "main", name = "Main", active = TRUE, rootPopulationId = "root")),
    populations = c(
      list(list(hierarchyId = "main", populationId = "root", populationName = "All Events", parentId = NULL,
                gateLogic = "and", gates = list(), sampleMasks = sample_masks(rep(TRUE, 8)))),
      lapply(names(ranges), function(n) list(
        hierarchyId = "main", populationId = paste0("/", n), populationName = names_of[[n]], parentId = "root",
        gateLogic = "and", gates = list(), sampleMasks = sample_masks(in_range(ranges[[n]]))))))
}

test_that("renaming a population a sample-specific Boolean names keeps each sample's own expression and events", {
  gs <- build()
  # Preconditions: the two samples' Booleans differ, and the app was not given that node.
  expect_identical(rows(gs, "D1", "/either"), c(1L, 2L, 4L))
  expect_identical(rows(gs, "D2", "/either"), c(1L, 2L, 7L, 8L))
  payload <- GateLabR:::.gatelabr_gatingset_hierarchy_payload(gs)
  expect_true("/either" %in% vapply(payload$leftOut, `[[`, character(1), "path"))

  # The browser opens the object, renames A to renamedA, and saves explicitly.
  GateLabR:::.gatelabr_gatingset_workspace_envelope(gs, "gs")
  request <- list(operation = "write-workspace", payload = list(
    datasetId = "gs", expectedRevision = 0L, clientRevision = 1L, reason = "explicit",
    workspaceJson = workspace_json("renamedA"), writerId = "test", memberships = memberships("renamedA")))
  saved <- GateLabR:::.gatelabr_handle_host_request(gs, request, dataset_id = "gs")
  expect_identical(saved$report$renamed, "renamedA")
  expect_true("/renamedA" %in% flowWorkspace::gs_get_pop_paths(gs, path = "full"))

  # Each sample keeps its own Boolean, with A's new name, and its own events.
  text <- function(sample) GateLabR:::.gatelabr_gatingset_boolean_text(flowWorkspace::gh_pop_get_gate(gs[[sample]], "/either"))
  expect_match(text("D1"), "renamedA", fixed = TRUE)
  expect_match(text("D1"), "B", fixed = TRUE)
  expect_match(text("D2"), "renamedA", fixed = TRUE)
  expect_match(text("D2"), "C", fixed = TRUE, info = paste0("D2's Boolean is now '", text("D2"), "'"))
  expect_identical(rows(gs, "D1", "/either"), c(1L, 2L, 4L))
  expect_identical(rows(gs, "D2", "/either"), c(1L, 2L, 7L, 8L))
})
