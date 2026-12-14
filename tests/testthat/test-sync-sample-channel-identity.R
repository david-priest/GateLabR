# gatelabSync() hands the console's object to the running app only when its samples carry the
# app's labels and ids and its rows are the app's channels in the app's order (second code review
# 2026-12-12, RPKG-3 and RPKG-4). The browser keeps the samples and channels it loaded at launch.
#
# RPKG-3: two sample labels swapped at the console were accepted (the cells and each sample's
# event set unchanged); R then derived each sample's id from its new label, so the next colData
# export put the browser's first sample's mask on the other sample's cells.
# RPKG-4: rows reordered at the console were accepted; the compensated assay R served next was in
# the new row order, which the browser reads by its launch channel positions.
#
# Expected: sync refuses both objects and the app keeps its own; the export of the browser's
# sample-0 first event labels the cell with X = 1, and the compensated payload's first column, the
# browser's CD4, holds CD4 - CD8 = 90, 180, 270, 360.

skip_if_not_installed("SingleCellExperiment")
skip_if_not_installed("base64enc")
skip_if_not_installed("jsonlite")

packed <- function(mask) base64enc::base64encode(GateLabR:::.gatelabr_pack_bits(mask))

# A minimal saved workspace for the two samples (its gate is not used by the export).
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
         samples = list(list(sampleId = "sce-swap:sample-0", fileName = "D1", dataPath = "data/sce-1.fcs", logicleW = list(), compensationOn = FALSE),
                        list(sampleId = "sce-swap:sample-1", fileName = "D2", dataPath = "data/sce-2.fcs", logicleW = list(), compensationOn = FALSE)),
         activeSample = 0L,
         gating = list(gates = gates, gate_order = list("g-cells"), populations = populations,
                       root_population_id = "pop-root", active_population_id = "pop-root", selected_gate_id = NULL),
         scales = list(globalScales = list()),
         display = list(xChannel = "X", yChannel = "Y", mode = "pseudocolor", maxEvents = 50000L, contourThreshold = 5L)),
    auto_unbox = TRUE, null = "null", digits = NA))
}

# D1 = cells 1-8 (X = 1..8), D2 = cells 9-16 (X = 9..16); unique column names.
two_sample_sce <- function() {
  values <- rbind(X = as.numeric(1:16), Y = as.numeric(1:16) * 10)
  colnames(values) <- paste0("cell", 1:16)
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = values),
    colData = S4Vectors::DataFrame(sample_id = rep(c("D1", "D2"), each = 8), row.names = colnames(values)))
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  sce
}

# A flow spillover profile the R Apply accepts: CD8 spills fully into CD4, so compensated
# CD4 = CD4 - CD8 and CD8 is unchanged.
flow_profile_json <- function() {
  scientific <- list(schema = "gatelab.compensation-profile.v1", kind = "flow-spillover", method = "matrix-inverse",
    solverVersion = "r-matrix-inverse-v1", solverSettings = list(
      list(key = "conditionWarningThreshold", value = 1e8), list(key = "singularTolerance", value = 1e-12)),
    matrix = list(schema = "gatelab.compensation-matrix.v1", orientation = "source-rows-receiver-columns",
      sourceChannels = list("CD4", "CD8"), receiverChannels = list("CD4", "CD8"), matrix = list(c(1, 0), c(1, 1))),
    includedChannels = list())
  matrix_hash <- GateLabR:::.gatelabr_comp_matrix_hash(GateLabR:::.gatelabr_comp_matrix_record(scientific))
  profile_hash <- GateLabR:::.gatelabr_comp_profile_hash(scientific, matrix_hash)
  profile <- list(schema = "gatelab.compensation-profile-record.v1", recordType = "baseline", profileId = "synthetic-flow",
    name = "Synthetic spillover", createdAt = "2026-01-01T00:00:00Z", scientific = scientific,
    matrixHash = matrix_hash, profileHash = profile_hash)
  as.character(jsonlite::toJSON(profile, auto_unbox = TRUE, null = "null", digits = I(17)))
}

try_sync <- function(sce_name) {
  tryCatch({
    suppressMessages(GateLabR::gatelabSync(sce_name))
    NULL
  }, error = function(cause) conditionMessage(cause))
}

test_that("the identity check tells samples relabelled at the console from the app's", {
  reordered <- GateLabR:::.gatelabr_cells_reordered
  current <- two_sample_sce()
  expect_null(reordered(current, current))
  swapped <- current
  swapped$sample_id <- rep(c("D2", "D1"), each = 8)
  expect_identical(reordered(swapped, current), "its samples are labelled D2, D1 where the app's are D1, D2")
  renamed <- current
  renamed$sample_id <- rep(c("D1", "Donor 2"), each = 8)
  expect_match(reordered(renamed, current), "labelled D1, Donor 2 where the app's are D1, D2", fixed = TRUE)
  # The same labels under other recorded ids: R would match the browser's payloads to other cells.
  recorded <- current
  S4Vectors::metadata(recorded)$gatelabr_sample_ids <- c(D1 = "sample-1", D2 = "sample-0")
  expect_match(reordered(recorded, current), "ids", fixed = TRUE)
})

test_that("gatelabSync refuses samples relabelled at the console, and an export labels the cell the browser selected", {
  sce_name <- ".gatelabr_sync_relabel_test_sce"
  live <- GateLabR:::.gatelabr_live
  skip_if(!is.null(live$handle), "a GateLabR app is running in this R session")
  on.exit({
    if (exists(sce_name, envir = .GlobalEnv, inherits = FALSE)) rm(list = sce_name, envir = .GlobalEnv)
    rm(list = ls(live, all.names = TRUE), envir = live)
  }, add = TRUE)

  launched <- two_sample_sce()
  # The browser was given sample-0 = D1 (cells 1-8), sample-1 = D2 (cells 9-16).
  launch_ids <- vapply(GateLabR:::.gatelabr_sample_partition(launched, "sample_id")$samples, `[[`, character(1), "id")
  expect_identical(launch_ids, c("sample-0", "sample-1"))

  # The session's first autosave, written back to the global name as the app does.
  saved <- GateLabR:::.gatelabr_store_host_workspace(
    launched, dataset_id = "sce-swap", expected_revision = 0L, client_revision = 1L, reason = "autosave",
    workspace_json = workspace_json(), sample_column = "sample_id")$sce
  held <- saved
  assign(sce_name, saved, envir = .GlobalEnv)
  live$sce_name <- sce_name
  live$sample_column <- "sample_id"
  live$set_sce <- function(object) held <<- object
  live$get_sce <- function() held
  live$written <- saved
  live$address <- GateLabR:::.gatelabr_object_address(saved)

  # At the console the two labels are swapped; cells and order unchanged.
  relabelled <- saved
  relabelled$sample_id <- rep(c("D2", "D1"), each = 8)
  assign(sce_name, relabelled, envir = .GlobalEnv)
  expect_match(try_sync(sce_name), "labelled D2, D1 where the app's are D1, D2", fixed = TRUE)
  expect_identical(held, saved)

  # A console change that leaves the labels alone still goes across.
  changed <- saved
  changed$console_column <- rep(c("a", "b"), 8)
  assign(sce_name, changed, envir = .GlobalEnv)
  expect_null(try_sync(sce_name))
  expect_identical(held, changed)

  # The browser selected its sample-0's first event (X = 1) and exports that population.
  masks <- list(
    list(sampleId = "sample-0", eventCount = 8L, membershipBitsBase64 = packed(c(TRUE, rep(FALSE, 7)))),
    list(sampleId = "sample-1", eventCount = 8L, membershipBitsBase64 = packed(rep(FALSE, 8))))
  exported <- GateLabR:::.gatelabr_write_host_coldata(
    held, dataset_id = "sce-swap", workspace_revision = 1L, sample_column = "sample_id",
    columns = list(list(columnName = "selected", populationId = "pop-cells", populationName = "cells",
                        inLabel = "in", outLabel = "out", sampleMasks = masks)))$sce
  labelled <- which(SummarizedExperiment::colData(exported)$selected == "in")
  expect_length(labelled, 1L)
  expect_equal(unname(SummarizedExperiment::assay(exported, "counts")["X", labelled]), 1)
})

test_that("gatelabSync refuses rows reordered, dropped or added at the console, and the compensated payload keeps the browser's channels", {
  sce_name <- ".gatelabr_sync_rows_test_sce"
  live <- GateLabR:::.gatelabr_live
  skip_if(!is.null(live$handle), "a GateLabR app is running in this R session")
  on.exit({
    if (exists(sce_name, envir = .GlobalEnv, inherits = FALSE)) rm(list = sce_name, envir = .GlobalEnv)
    rm(list = ls(live, all.names = TRUE), envir = live)
  }, add = TRUE)

  counts <- rbind(CD4 = c(100, 200, 300, 400), CD8 = c(10, 20, 30, 40))
  colnames(counts) <- paste0("cell", 1:4)
  launched <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts),
    colData = S4Vectors::DataFrame(sample_id = rep("D1", 4), row.names = colnames(counts)))
  S4Vectors::metadata(launched)$instrument_type <- "flow"
  # The channel list the browser was given at launch, in order.
  browser_channels <- vapply(GateLabR:::.gatelabr_sce_dataset_descriptor(launched)$channels, `[[`, character(1), "id")
  expect_identical(browser_channels, c("CD4", "CD8"))

  held <- launched
  assign(sce_name, launched, envir = .GlobalEnv)
  live$sce_name <- sce_name
  live$sample_column <- NULL
  live$set_sce <- function(object) held <<- object
  live$get_sce <- function() held
  live$written <- launched
  live$address <- GateLabR:::.gatelabr_object_address(launched)

  # Rows reordered, a row dropped, a row added: each refused, and the app keeps its object.
  assign(sce_name, launched[c("CD8", "CD4"), ], envir = .GlobalEnv)
  expect_match(try_sync(sce_name), "other channels than the app was launched with", fixed = TRUE)
  assign(sce_name, launched["CD4", ], envir = .GlobalEnv)
  expect_match(try_sync(sce_name), "other channels than the app was launched with", fixed = TRUE)
  more <- rbind(counts, CD3 = c(1, 2, 3, 4))
  added <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = more), colData = SummarizedExperiment::colData(launched))
  S4Vectors::metadata(added) <- S4Vectors::metadata(launched)
  assign(sce_name, added, envir = .GlobalEnv)
  expect_match(try_sync(sce_name), "other channels than the app was launched with", fixed = TRUE)
  expect_identical(held, launched)

  # The browser applies the profile to its sample (as the compensation job does, synchronously here).
  applied <- GateLabR:::.gatelabr_apply_host_compensation(
    held, dataset_id = "sce-rows", profile_json = flow_profile_json(),
    targets = list(list(sampleId = "sample-0", sourceAssayId = "counts", expectedAssayRevision = 0,
                        activeLayer = "compensated")))
  output <- applied$result$output_assay_id
  expect_equal(unname(SummarizedExperiment::assay(applied$sce, output)["CD4", ]), c(90, 180, 270, 360))

  # The payload served back for the sample, decoded as the browser decodes it: channel-major, in
  # its own channel order.
  path <- tempfile(fileext = ".f32")
  on.exit(unlink(path), add = TRUE)
  GateLabR:::.gatelabr_write_assay_payload(applied$sce, output, path, 1:4)
  columns <- matrix(readBin(path, what = "numeric", n = 8L, size = 4L, endian = "little"), ncol = 2L)
  colnames(columns) <- browser_channels
  expect_equal(columns[, "CD4"], c(90, 180, 270, 360))
  expect_equal(columns[, "CD8"], c(10, 20, 30, 40))
})
