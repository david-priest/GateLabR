# gatelabWriteWorkspace(): an object's GateLab workspace written as a portable .gatelab that the
# standalone app opens with the same gates and selects the same events. The reference objects are
# the flow and mass cytometry fixtures with GateLab's memberships stored (helper-workspace-io.R);
# the bundles they write are committed, and written-oracle.json is GateLab's engine evaluating
# those bundles (tools/workspace-evaluate.ts).

uuid_pattern <- "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"

write_bundle <- function(x, ...) {
  file <- tempfile(fileext = ".gatelab")
  suppressMessages(gatelabWriteWorkspace(x, file, ...))
  file
}

test_that("a written bundle holds workspace.json and each sample's FCS file at its dataPath", {
  sce <- reference_flow_object()
  file <- tempfile(fileext = ".gatelab")
  expect_message(gatelabWriteWorkspace(sce, file),
                 "3 samples, 720 events and 8 channels, from assay `counts`")
  expect_identical(utils::unzip(file, list = TRUE)$Name,
                   c("workspace.json", "data/0_D1.fcs", "data/1_D2.fcs", "data/2_D3.fcs"))

  ws <- workspace_json_of(file)
  ids <- vapply(ws$samples, `[[`, character(1), "sampleId")
  expect_true(all(grepl(uuid_pattern, ids)))
  expect_identical(anyDuplicated(ids), 0L)
  expect_identical(vapply(ws$samples, `[[`, character(1), "fileName"), c("D1.fcs", "D2.fcs", "D3.fcs"))
  expect_identical(vapply(ws$samples, `[[`, character(1), "dataPath"),
                   c("data/0_D1.fcs", "data/1_D2.fcs", "data/2_D3.fcs"))
  expect_null(ws$hostedAssayId)
  expect_null(ws$hostedChannelTransforms)
  text <- jsonlite::toJSON(ws, auto_unbox = TRUE)
  expect_false(grepl(":sample-", text, fixed = TRUE))
  expect_false(grepl(GateLabR:::.gatelabr_imported_dataset_id, text, fixed = TRUE))

  # The workspace GateLab wrote, with the bundle's sample ids in every place a sample is named and
  # no recorded acquisition (the files are new): nothing else differs.
  source <- workspace_json_of(workspace_io_fixture("portable.gatelab"))
  source_ids <- vapply(source$samples, `[[`, character(1), "sampleId")
  expected <- GateLabR:::.gatelabr_replace_json_strings(source, stats::setNames(ids, source_ids))
  for (index in seq_along(expected$samples)) {
    expected$samples[[index]]$identity <- NULL
    expected$samples[[index]]$dataPath <- ws$samples[[index]]$dataPath
  }
  expect_identical(ws, expected)
  owners <- vapply(ws$gating$hierarchies, function(h) if (is.null(h$owner_sample_id)) "" else h$owner_sample_id, character(1))
  names(owners) <- vapply(ws$gating$hierarchies, `[[`, character(1), "id")
  expect_identical(owners[["tree-d2"]], ids[[2]])
  expect_setequal(names(ws$scales$perSampleGlobalScales), ids)

  # The same object writes the same ids.
  expect_identical(vapply(workspace_json_of(write_bundle(sce))$samples, `[[`, character(1), "sampleId"), ids)

  expect_error(gatelabWriteWorkspace(sce, file), "exists; pass overwrite = TRUE")
  expect_no_error(suppressMessages(gatelabWriteWorkspace(sce, file, overwrite = TRUE)))
})

test_that("each FCS file holds the drawn float32 values, named so GateLab gives the object's channel ids", {
  sce <- reference_flow_object()
  dir <- unpack_bundle(write_bundle(sce))
  counts <- SummarizedExperiment::assay(sce, "counts")
  rd <- SummarizedExperiment::rowData(sce)
  for (index in 1:3) {
    label <- c("D1", "D2", "D3")[[index]]
    content <- fcs_content(file.path(dir, "data", paste0(index - 1L, "_", label, ".fcs")))
    keys <- GateLabR:::.gatelabr_fcs_channel_keys(content$pnn, content$pns)
    expect_identical(keys$key, rownames(sce), label = label)
    expect_identical(content$pnn, rd$pnn, label = label)
    expect_false("gatelab_event_id" %in% content$pnn)
    cells <- SummarizedExperiment::colData(sce)$sample_id == label
    expect_identical(content$values, unname(t(counts[, cells])), label = label)
  }
})

# The reference objects, the bundles they are committed as, and the oracle workspace they were read from.
written_cases <- list(
  list(workspace = "portable", bundle = "written-flow.gatelab", instrument = "flow"),
  list(workspace = "cytof", bundle = "written-cytof.gatelab", instrument = "cytof")
)

test_that("the bundles written are the committed ones GateLab's engine evaluated", {
  for (case in written_cases) {
    written <- unpack_bundle(write_bundle(reference_object(case$workspace)))
    committed <- unpack_bundle(workspace_io_fixture(case$bundle))
    expect_identical(GateLabR:::.gatelabr_read_text(file.path(written, "workspace.json")),
                     GateLabR:::.gatelabr_read_text(file.path(committed, "workspace.json")), label = case$bundle)
    paths <- utils::unzip(workspace_io_fixture(case$bundle), list = TRUE)$Name
    expect_identical(utils::unzip(write_bundle(reference_object(case$workspace)), list = TRUE)$Name, paths)
    for (path in setdiff(paths, "workspace.json")) {
      expect_identical(fcs_content(file.path(written, path)), fcs_content(file.path(committed, path)),
                       label = paste(case$bundle, path))
    }
  }
})

test_that("GateLab's engine selects the stored memberships in the written bundles, event by event", {
  oracle <- jsonlite::fromJSON(workspace_io_fixture("written-oracle.json"), simplifyVector = FALSE)
  for (case in written_cases) {
    evaluated <- oracle[[case$bundle]]
    source <- workspace_io_oracle()$workspaces[[case$workspace]]
    sce <- reference_object(case$workspace)
    expect_identical(length(evaluated$samples), length(source$samples))
    for (index in seq_along(evaluated$samples)) {
      sample <- evaluated$samples[[index]]
      expect_identical(unlist(sample$keys), rownames(sce), label = case$bundle)
      expect_identical(sample$instrument, case$instrument, label = case$bundle)
      expect_identical(sample$eventCount, source$samples[[index]]$eventCount, label = case$bundle)
    }

    # Each file under its own tree: the populations the object holds.
    expected <- oracle_own_tree_memberships(evaluated)
    populations <- gatelabPopulations(sce)
    expect_setequal(colnames(populations), names(expected))
    for (name in names(expected)) {
      expect_identical(unname(populations[, name]), expected[[name]], label = paste(case$bundle, name))
    }

    # Every population of every hierarchy, in every sample: the masks the object stores.
    key <- function(population) paste(population$hierarchyId, population$populationId, sep = "/")
    stored <- stats::setNames(source$memberships$populations,
                              vapply(source$memberships$populations, key, character(1)))
    found <- stats::setNames(evaluated$memberships$populations,
                             vapply(evaluated$memberships$populations, key, character(1)))
    expect_setequal(names(found), names(stored))
    for (name in names(stored)) {
      bits <- function(population) lapply(population$sampleMasks, function(mask) mask$membershipBitsBase64)
      expect_identical(bits(found[[name]]), bits(stored[[name]]), label = paste(case$bundle, name))
    }
  }
})

test_that("a written bundle reads back into the same values, samples and stored workspace", {
  sce <- reference_flow_object()
  file <- write_bundle(sce)
  back <- testthat::with_mocked_bindings(
    suppressMessages(gatelabReadWorkspace(file)),
    .gatelabr_evaluator_bundle = function() tempfile(fileext = ".js"),
    .package = "GateLabR"
  )
  expect_identical(unname(SummarizedExperiment::assay(back, "counts")),
                   unname(SummarizedExperiment::assay(sce, "counts")))
  expect_identical(rownames(back), rownames(sce))
  for (column in c("sample_id", "file_name", "condition")) {
    expect_identical(SummarizedExperiment::colData(back)[[column]],
                     SummarizedExperiment::colData(sce)[[column]], label = column)
  }
  stored <- function(object) {
    jsonlite::fromJSON(S4Vectors::metadata(object)$gatelab_workspace$workspace_json, simplifyVector = FALSE)
  }
  expect_identical(stored(back), stored(sce))

  bundle <- real_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with evaluateWorkspaceArchive (set GATELABR_EVALUATOR_BUNDLE)")
  testthat::skip_if_not(nzchar(Sys.which("node")), "node is needed to run the evaluator")
  evaluated <- testthat::with_mocked_bindings(
    suppressMessages(gatelabReadWorkspace(file)),
    .gatelabr_evaluator_bundle = function() bundle,
    .package = "GateLabR"
  )
  expect_identical(gatelabPopulations(evaluated), gatelabPopulations(sce))
})

test_that("a display assay is written back to linear as the app draws it", {
  sce <- reference_flow_object()
  counts <- SummarizedExperiment::assay(sce, "counts")
  SummarizedExperiment::assay(sce, "exprs") <- GateLabR:::.gatelabr_float32(asinh(counts / 5)) |>
    matrix(nrow = nrow(counts), dimnames = dimnames(counts))
  S4Vectors::metadata(sce)$cofactor <- 5
  S4Vectors::metadata(sce)$gatelabr_assay_coordinate_spaces <- list(counts = "linear", exprs = "display")
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  parsed$hostedAssayId <- "exprs"
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record

  file <- tempfile(fileext = ".gatelab")
  expect_message(gatelabWriteWorkspace(sce, file), "from assay `exprs`")
  expect_null(workspace_json_of(file)$hostedAssayId)
  dir <- unpack_bundle(file)
  exprs <- SummarizedExperiment::assay(sce, "exprs")
  for (index in 1:3) {
    label <- c("D1", "D2", "D3")[[index]]
    content <- fcs_content(file.path(dir, "data", paste0(index - 1L, "_", label, ".fcs")))
    cells <- SummarizedExperiment::colData(sce)$sample_id == label
    drawn <- 5 * sinh(t(exprs[, cells]))
    expect_identical(content$values, unname(GateLabR:::.gatelabr_float32(drawn) |> matrix(nrow = nrow(drawn))),
                     label = label)
    expect_equal(content$values, unname(t(counts[, cells])), tolerance = 1e-5, label = label)
  }
})

test_that("what cannot be written as GateLab would read it is refused by name", {
  bare <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = matrix(1, nrow = 2, ncol = 3, dimnames = list(c("FSC-A", "SSC-A"), NULL)))
  )
  expect_error(gatelabWriteWorkspace(bare, tempfile(fileext = ".gatelab")), "carries no GateLab workspace")
  expect_error(gatelabWriteWorkspace(list(), tempfile(fileext = ".gatelab")), "SingleCellExperiment or a GatingSet")

  # A sample the app compensated with metadata(sce)'s matrix, which the object no longer carries.
  sce <- reference_flow_object()
  expect_null(GateLabR:::.gatelabr_sce_spillover_matrix(sce))
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  parsed$samples[[2]]$compensationOn <- TRUE
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record
  expect_error(gatelabWriteWorkspace(sce, tempfile(fileext = ".gatelab")),
               "The workspace compensates 'D2' with the spillover matrix the app was sent from metadata\\(sce\\), and the object no longer carries one")
  # One whose channels are not the object's.
  S4Vectors::metadata(sce)$spillover <- matrix(c(1, 0.1, 0, 1), 2, dimnames = list(c("FL1-A", "FL9-A"), c("FL1-A", "FL9-A")))
  expect_error(gatelabWriteWorkspace(sce, tempfile(fileext = ".gatelab")),
               "metadata\\(sce\\)\\$spillover cannot be saved with the workspace: each matrix channel must identify exactly one SCE row .*FL9-A does not")
  # The same on mass cytometry data, where the app took no matrix from metadata(sce).
  S4Vectors::metadata(sce)$instrument_type <- "cytof"
  expect_error(gatelabWriteWorkspace(sce, tempfile(fileext = ".gatelab")),
               "The workspace compensates 'D2' with no matrix saved with it, on cytof data")

  # Raw spectral detectors beside unmixed channels: GateLab leaves the detectors out of the file.
  expect_error(
    GateLabR:::.gatelabr_fcs_naming(data.frame(
      id = c("CD3-A", "CD4-A", "V1-A", "V2-A"), pnn = c("BV421-A", "PE-A", "V1-A", "V2-A"),
      pns = c("CD3-A", "CD4-A", NA, NA), stringsAsFactors = FALSE
    )),
    "'V1-A' \\(read as '\\(left out\\)'\\), 'V2-A' \\(read as '\\(left out\\)'\\)"
  )

  # A marker that would rename its channel is kept as the label instead.
  naming <- GateLabR:::.gatelabr_fcs_naming(data.frame(
    id = c("FSC-A", "FL1-A"), pnn = c("FSC-A", "FL1-A"), pns = c(NA, "CD3"), stringsAsFactors = FALSE
  ))
  expect_identical(naming$pns, c(NA_character_, NA_character_))
  expect_identical(attr(naming, "labels"), c(`FL1-A` = "CD3"))
  expect_match(attr(naming, "note"), "The marker 'CD3' was written as the channel label")
})

# ---------------------------------------------------------------------------------------------
# Compensated objects: written uncompensated, with compensation on, for GateLab to recompensate.
# ---------------------------------------------------------------------------------------------

# A compensated fixture read with GateLab's compensated values (gatelabReadWorkspace()).
compensated_object <- function(case, bundle) {
  testthat::with_mocked_bindings(
    suppressMessages(read_compensated_case(case)),
    .gatelabr_evaluator_bundle = function() bundle,
    .package = "GateLabR"
  )
}

test_that("a compensated object round-trips: GateLab recompensates the written files and selects the stored memberships", {
  bundle <- compensating_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with the compensatedColumns option (set GATELABR_EVALUATOR_BUNDLE)")
  for (case in compensated_workspace_cases()) {
    label <- case$name
    sce <- compensated_object(case, bundle)
    stored <- jsonlite::fromJSON(S4Vectors::metadata(sce)$gatelab_workspace$workspace_json, simplifyVector = FALSE)
    active <- vapply(stored$samples, function(s) identical(s$assay$activeLayer, "compensated"), logical(1))
    bound <- vapply(stored$samples, function(s) !is.null(s$assay$compensatedLayer), logical(1))
    file <- tempfile(fileext = ".gatelab")
    expect_no_warning(expect_message(gatelabWriteWorkspace(sce, file), "which GateLab recompensates on opening"),
                      message = NULL)

    # The files hold the uncompensated values.
    dir <- unpack_bundle(file)
    ws <- workspace_json_of(file)
    counts <- SummarizedExperiment::assay(sce, "counts")
    sample_ids <- unique(SummarizedExperiment::colData(sce)$sample_id)
    for (index in seq_along(ws$samples)) {
      content <- fcs_content(file.path(dir, ws$samples[[index]]$dataPath))
      cells <- SummarizedExperiment::colData(sce)$sample_id == sample_ids[[index]]
      expect_identical(content$values, unname(t(counts[, cells])), label = paste(label, index))
    }
    expect_false(any(startsWith(utils::unzip(file, list = TRUE)$Name, "assays/")), label = label)

    # Compensation on, as GateLab reads it.
    if (identical(S4Vectors::metadata(sce)$instrument_type, "flow")) {
      expect_identical(as.integer(ws$version), 4L, label = label)
      expect_true("external-spillover" %in% unlist(ws$requiredFeatures), label = label)
      expect_null(ws$compensation)
      expect_identical(vapply(ws$samples, function(s) isTRUE(s$compensationOn), logical(1)), active, label = label)
      expect_identical(vapply(ws$samples, function(s) !is.null(s$externalSpillover), logical(1)), bound, label = label)
      for (s in ws$samples) expect_null(s$assay)
    } else {
      expect_identical(as.integer(ws$version), 3L, label = label)
      for (index in which(bound)) {
        binding <- ws$samples[[index]]$assay$compensatedLayer
        records <- unlist(lapply(ws$compensation$lineages, `[[`, "records"), recursive = FALSE)
        profile <- Filter(function(r) identical(r$profileId, binding$profileId), records)[[1]]
        expect_identical(profile$scientific$solverVersion, "coordinate-descent-qr-v1", label = label)
        expect_identical(profile$profileHash, binding$profileHash, label = label)
        expect_identical(ws$samples[[index]]$assay$activeLayer, if (active[[index]]) "compensated" else "original")
      }
    }

    # GateLab's engine, opening the written file: the same compensated values and memberships.
    back <- testthat::with_mocked_bindings(
      suppressMessages(gatelabReadWorkspace(file)),
      .gatelabr_evaluator_bundle = function() bundle,
      .package = "GateLabR"
    )
    expect_identical(unname(SummarizedExperiment::assay(back, "gatelab_compensated")),
                     unname(SummarizedExperiment::assay(sce, "gatelab_compensated")), label = label)
    expect_identical(gatelabPopulations(back), gatelabPopulations(sce), label = label)
    # Every population of every hierarchy, as stored.
    record <- function(object) S4Vectors::metadata(object)$gatelab_workspace$memberships
    expect_identical(record(back)$populations, record(sce)$populations, label = label)
    expect_identical(record(back)$masks, record(sce)$masks, label = label)
  }
})

test_that("a version 2 flow object the app compensated with metadata(sce)'s matrix is written with the matrix saved, as version 4", {
  bundle <- compensating_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with the compensatedColumns option (set GATELABR_EVALUATOR_BUNDLE)")
  # The object as the app saved it while GateLabR sent a flow object's metadata(sce)$spillover as
  # every hosted sample's own matrix (development builds of 15-16 October 2026): version 2, D2 and
  # D3 compensated with it, no matrix in the workspace. The matrix is the one the app's own version
  # 4 file, compensated-matrix-linked.gatelab, saves for D2 and D3 over the same events, stored
  # with its receivers in another order than its sources.
  sce <- reference_flow_object()
  expect_identical(GateLabR:::.gatelabr_sce_instrument(sce), "flow")
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  expect_identical(as.integer(parsed$version), 2L)
  for (index in 2:3) parsed$samples[[index]]$compensationOn <- TRUE
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record
  channels <- c("FL1-A", "FL2-A", "FL3-A", "FL4-A")
  spill <- matrix(c(1, 0.12, 0.02, 0,
                    0.05, 1, 0.15, 0.01,
                    0, 0.08, 1, 0.2,
                    0, 0, 0.1, 1), 4, byrow = TRUE, dimnames = list(channels, channels))
  S4Vectors::metadata(sce)$spillover <- spill[, c(4, 1, 3, 2)]

  file <- tempfile(fileext = ".gatelab")
  expect_no_warning(expect_message(gatelabWriteWorkspace(sce, file), "Compensation is on for 'D2', 'D3'"), message = NULL)
  ws <- workspace_json_of(file)
  expect_identical(as.integer(ws$version), 4L)
  expect_true("external-spillover" %in% unlist(ws$requiredFeatures))
  expect_identical(vapply(ws$samples, function(s) isTRUE(s$compensationOn), logical(1)), c(FALSE, TRUE, TRUE))
  for (sample in ws$samples) {
    expect_identical(sample$externalSpillover$label, "metadata(sce)$spillover")
    expect_identical(unlist(sample$externalSpillover$channels), channels)
    expect_identical(do.call(rbind, lapply(sample$externalSpillover$matrix, unlist)), unname(spill))
  }

  # GateLab opening the file: the compensated values and memberships of the app's own file.
  back <- testthat::with_mocked_bindings(
    suppressMessages(gatelabReadWorkspace(file)),
    .gatelabr_evaluator_bundle = function() bundle,
    .package = "GateLabR"
  )
  reference <- compensated_object(compensated_workspace_cases()[[2]], bundle)
  expect_identical(unname(SummarizedExperiment::assay(back, "gatelab_compensated")),
                   unname(SummarizedExperiment::assay(reference, "gatelab_compensated")))
  expect_identical(gatelabPopulations(back), gatelabPopulations(reference))
  # Every population of every hierarchy.
  record <- function(object) S4Vectors::metadata(object)$gatelab_workspace$memberships
  expect_identical(record(back)$populations, record(reference)$populations)
  expect_identical(record(back)$masks, record(reference)$masks)
})

test_that("compensated values GateLab's engine did not compute are written with a warning", {
  bundle <- compensating_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with the compensatedColumns option (set GATELABR_EVALUATOR_BUNDLE)")
  case <- compensated_workspace_cases()[[1]]
  sce <- compensated_object(case, bundle)
  md <- S4Vectors::metadata(sce)
  application <- md$gatelabr_compensation$applications[[1]]

  # An assay computed outside GateLab and adopted in the app: the adoption names R as its software.
  profile <- jsonlite::fromJSON(application$profile_json, simplifyVector = FALSE)
  profile$provenance$estimationSoftware$name <- "R"
  outside <- sce
  md_outside <- md
  md_outside$gatelabr_compensation$applications[[1]]$profile_json <-
    as.character(jsonlite::toJSON(profile, auto_unbox = TRUE, null = "null", digits = NA))
  S4Vectors::metadata(outside) <- md_outside
  file <- tempfile(fileext = ".gatelab")
  expect_warning(
    suppressMessages(gatelabWriteWorkspace(outside, file)),
    "values of 'D1' \\(the assay `gatelab_compensated`, computed outside GateLab\\), 'D2' .* not computed by GateLab's engine.*may fall on the other side"
  )
  expect_identical(as.integer(workspace_json_of(file)$version), 4L)

  # Values R's solver computed (Apply in the R host).
  computed <- sce
  md_computed <- md
  md_computed$gatelabr_compensation$applications[[1]]$execution <- "computed"
  S4Vectors::metadata(computed) <- md_computed
  expect_warning(suppressMessages(gatelabWriteWorkspace(computed, tempfile(fileext = ".gatelab"))),
                 "'D1' \\(computed in R, solver r-external-precomputed-v1\\)")

  # A compensated assay computed from another assay than the one the files are written from.
  other <- sce
  md_other <- md
  md_other$gatelabr_compensation$applications[[1]]$source_assay_id <- "uncompensated"
  S4Vectors::metadata(other) <- md_other
  expect_error(suppressMessages(gatelabWriteWorkspace(other, tempfile(fileext = ".gatelab"))),
               "'D1' is compensated from the assay `uncompensated`, and the files would be written from `counts`")
})

test_that("a GatingSet from gatelabGatingSet() is written with the linear values the app is served", {
  testthat::skip_if_not_installed("flowWorkspace")
  sce <- reference_flow_object()
  gs <- suppressWarnings(suppressMessages(gatelabGatingSet(sce, sample_column = "sample_id")))
  file <- write_bundle(gs)
  ws <- workspace_json_of(file)
  expect_identical(vapply(ws$samples, `[[`, character(1), "fileName"), c("D1.fcs", "D2.fcs", "D3.fcs"))
  expect_true(all(grepl(uuid_pattern, vapply(ws$samples, `[[`, character(1), "sampleId"))))
  dir <- unpack_bundle(file)
  counts <- SummarizedExperiment::assay(sce, "counts")
  for (index in 1:3) {
    label <- c("D1", "D2", "D3")[[index]]
    content <- fcs_content(file.path(dir, "data", paste0(index - 1L, "_", label, ".fcs")))
    keys <- GateLabR:::.gatelabr_fcs_channel_keys(content$pnn, content$pns)
    expect_identical(keys$key, rownames(sce), label = label)
    cells <- SummarizedExperiment::colData(sce)$sample_id == label
    expect_equal(content$values, unname(t(counts[, cells])), tolerance = 1e-4, label = label)
  }
})

test_that("a compensated workspace read as a GatingSet holds the values each sample was gated on, and writes back so", {
  testthat::skip_if_not_installed("flowWorkspace")
  bundle <- compensating_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with the compensatedColumns option (set GATELABR_EVALUATOR_BUNDLE)")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  for (case in compensated_workspace_cases()[c(1, 3)]) {
    label <- case$name
    sce <- suppressMessages(read_compensated_case(case))
    said <- testthat::capture_messages(
      gs <- suppressWarnings(gatelabReadWorkspace(workspace_io_fixture(case$file), as = "GatingSet"))
    )
    expect_true(any(grepl("holds the compensated values of the samples gated on them", said)), label = label)
    expect_s4_class(gs, "GatingSet")
    held <- GateLabR:::.gatelabr_gatingset_compensated_samples(gs)
    marked <- GateLabR:::.gatelabr_gatingset_compensated_values(gs)
    if (identical(case$name, "spillover")) {
      # Flow: D1 and D2, gated on the compensated layer, compensated in place by flowWorkspace with
      # GateLab's matrix, which it records; D3 not compensated.
      expect_true(any(grepl("flowWorkspace compensates D1, D2 with the matrix GateLab compensated them with", said)))
      # Every gate flowWorkspace evaluates on the values it compensated selects the events GateLab
      # stored: none is replaced by its membership.
      expect_false(any(grepl("since the gate written selected other events", said)))
      expect_identical(held, c("D1", "D2"))
      expect_length(marked, 0L)
      spill <- flowWorkspace::gh_get_compensations(gs[["D2"]])@spillover
      expect_equal(unname(spill[c("CD3", "CD4"), c("CD3", "CD4")]), rbind(c(1, 0.12), c(0.05, 1)))
    } else {
      # CyTOF NNLS: GateLab's values on C1, the sample gated on them, with the keyword saying so.
      # (The CyTOF gates go to the hierarchy as memberships, as they do from the uncompensated
      # cytof.gatelab: a separate question.)
      expect_true(any(grepl("come from the compensated layer the app gated on", said)))
      expect_length(held, 0L)
      expect_identical(marked, "C1.fcs")
      keyword <- jsonlite::fromJSON(flowWorkspace::keyword(flowWorkspace::gs_cyto_data(gs)[["C1.fcs"]])[["GATELAB_COMPENSATED_VALUES"]])
      expect_identical(keyword$method, "nnls")
      expect_match(keyword$profileHash, "^sha256:")
    }
    # The host refuses to compensate them again.
    expect_match(GateLabR:::.gatelabr_gatingset_compensation_refusal(gs),
                 if (identical(case$name, "spillover")) "compensated already" else "GateLab's compensated values for C1.fcs")
    # Compensation off in the GatingSet's workspace: it holds the gated values as its data.
    stored <- jsonlite::fromJSON(GateLabR:::.gatelabr_gatingset_record(gs)$workspace_json, simplifyVector = FALSE)
    expect_identical(as.integer(stored$version), 3L, label = label)
    for (s in stored$samples) {
      expect_null(s$assay$compensatedLayer)
      expect_identical(s$assay$activeLayer, "original")
    }
    in_gs <- gatelabPopulations(gs)
    expect_identical(unname(in_gs), unname(gatelabPopulations(sce)[, colnames(in_gs)]), label = label)

    # Written: each sample's values as gated on, compensation off.
    file <- tempfile(fileext = ".gatelab")
    suppressMessages(gatelabWriteWorkspace(gs, file))
    ws <- workspace_json_of(file)
    dir <- unpack_bundle(file)
    sce_stored <- jsonlite::fromJSON(S4Vectors::metadata(sce)$gatelab_workspace$workspace_json, simplifyVector = FALSE)
    sample_ids <- unique(SummarizedExperiment::colData(sce)$sample_id)
    for (index in seq_along(ws$samples)) {
      expect_null(ws$samples[[index]]$assay$compensatedLayer)
      active <- identical(sce_stored$samples[[index]]$assay$activeLayer, "compensated")
      gated <- SummarizedExperiment::assay(sce, if (active) "gatelab_compensated" else "counts")
      cells <- SummarizedExperiment::colData(sce)$sample_id == sample_ids[[index]]
      content <- fcs_content(file.path(dir, ws$samples[[index]]$dataPath))
      expect_equal(content$values, unname(t(gated[, cells])), tolerance = 1e-4, label = paste(label, index))
    }

    # GateLab's engine on the written file: the stored memberships.
    back <- suppressMessages(gatelabReadWorkspace(file))
    expect_identical(SummarizedExperiment::assayNames(back), "counts", label = label)
    expect_identical(gatelabPopulations(back), gatelabPopulations(sce)[, colnames(gatelabPopulations(back))], label = label)
  }
})

test_that("a GatingSet whose workspace binds compensated layers is written as drawn, with compensation off", {
  # The workspace of a GatingSet compensated in place from the app binds layers; its values are
  # compensated for every sample, and written so, with compensation off and the bound lineages
  # left out.
  parsed <- list(
    version = 3L,
    samples = list(
      list(fileName = "D1", assay = list(schema = "gatelab.sample-assay-binding.v1", activeLayer = "compensated",
                                         compensatedLayer = list(profileId = "p1"))),
      list(fileName = "D2", assay = list(schema = "gatelab.sample-assay-binding.v1", activeLayer = "original",
                                         compensatedLayer = NULL))
    ),
    compensation = list(lineages = list(
      list(baselineProfileId = "p1", records = list(list(profileId = "p1"))),
      list(baselineProfileId = "p2", records = list(list(profileId = "p2")))
    ))
  )
  testthat::local_mocked_bindings(.gatelabr_gatingset_compensated = function(gs) TRUE, .package = "GateLabR")
  result <- GateLabR:::.gatelabr_gatingset_compensation_for_file(NULL, parsed, c("D1", "D2"))
  expect_identical(result$parsed$samples[[1]]$assay$activeLayer, "original")
  expect_null(result$parsed$samples[[1]]$assay$compensatedLayer)
  expect_identical(vapply(result$parsed$compensation$lineages, `[[`, character(1), "baselineProfileId"), "p2")
  expect_match(result$note, "Compensation is off in the file for 'D1', whose values are written as the GatingSet holds them, compensated in place")

  legacy <- list(version = 2L, samples = list(list(compensationOn = TRUE), list(compensationOn = FALSE)))
  result <- GateLabR:::.gatelabr_gatingset_compensation_for_file(NULL, legacy, c("D1", "D2"))
  expect_identical(vapply(result$parsed$samples, `[[`, logical(1), "compensationOn"), c(FALSE, FALSE))
})

# Compensated exactly once through a write and a read (David, 2026-12-15).
drawn_on_compcounts <- function() {
  sce <- reference_flow_object()
  rows <- c("CD3", "CD4", "CD8 (FL3-A)", "CD8 (FL4-A)")
  spill <- matrix(c(1, 0.12, 0.02, 0,
                    0.05, 1, 0.15, 0.01,
                    0, 0.08, 1, 0.2,
                    0, 0, 0.1, 1), 4, byrow = TRUE)
  compcounts <- SummarizedExperiment::assay(sce, "counts")
  compcounts[rows, ] <- t(t(compcounts[rows, ]) %*% solve(spill))
  SummarizedExperiment::assay(sce, "compcounts") <- compcounts
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  parsed$hostedAssayId <- "compcounts"
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record
  sce
}

test_that("an object drawn on a compensated assay round-trips with counts stated compensated", {
  sce <- drawn_on_compcounts()
  expect_identical(GateLabR:::.gatelabr_assay_role("compcounts", sce), "compensated")
  file <- tempfile(fileext = ".gatelab")
  suppressMessages(gatelabWriteWorkspace(sce, file))
  dir <- unpack_bundle(file)
  ws <- workspace_json_of(file)
  for (sample in ws$samples) {
    expect_false(isTRUE(sample$compensationOn))
    keyword <- flowCore::keyword(flowCore::read.FCS(file.path(dir, sample$dataPath), truncate_max_range = FALSE))
    expect_match(keyword[["GATELABR_COMPENSATED_VALUES"]], "the assay `compcounts`, written as drawn")
  }
  said <- testthat::capture_messages(back <- testthat::with_mocked_bindings(
    gatelabReadWorkspace(file),
    .gatelabr_evaluator_bundle = function() tempfile(fileext = ".js"),
    .package = "GateLabR"
  ))
  expect_true(any(grepl("compensated values \\(keyword GATELABR_COMPENSATED_VALUES\\), so `counts` is stated compensated", said)))
  # The compensated values, once, in counts, which says so and so is not compensated again.
  expect_equal(unname(SummarizedExperiment::assay(back, "counts")), unname(SummarizedExperiment::assay(sce, "compcounts")),
               tolerance = 1e-6)
  expect_identical(GateLabR:::.gatelabr_assay_role("counts", back), "compensated")
  # An uncompensated object's files carry no such keyword, and its counts stay counts.
  plain <- tempfile(fileext = ".gatelab")
  suppressMessages(gatelabWriteWorkspace(reference_flow_object(), plain))
  keyword <- flowCore::keyword(flowCore::read.FCS(file.path(unpack_bundle(plain), workspace_json_of(plain)$samples[[1]]$dataPath),
                                                  truncate_max_range = FALSE))
  expect_null(keyword[["GATELABR_COMPENSATED_VALUES"]])
})

test_that("compensation on over a compensated assay is refused on write, and on read", {
  sce <- drawn_on_compcounts()
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  parsed$samples[[2]]$compensationOn <- TRUE
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record
  S4Vectors::metadata(sce)$spillover <- diag(2)
  expect_error(gatelabWriteWorkspace(sce, tempfile(fileext = ".gatelab")),
               "the workspace compensates 'D2' on opening, so GateLab would compensate them twice")
  # On read: files holding compensated values, and compensation on for some sample; or only some
  # files holding them.
  marked <- c(D1 = "GATELABR_COMPENSATED_VALUES", D2 = "GATELABR_COMPENSATED_VALUES", D3 = "GATELABR_COMPENSATED_VALUES")
  bare <- SingleCellExperiment::SingleCellExperiment(assays = list(counts = matrix(1, 1, 1)))
  expect_error(GateLabR:::.gatelabr_mark_compensated_files(bare, marked, c(D1 = FALSE, D2 = TRUE, D3 = FALSE)),
               "the workspace compensates 'D2' again on opening, which would compensate them twice")
  expect_error(GateLabR:::.gatelabr_mark_compensated_files(bare, c(D1 = "GATELABR_COMPENSATED_VALUES", D2 = "", D3 = "GATELABR_COMPENSATED_VALUES"), c(D1 = FALSE, D2 = FALSE, D3 = FALSE)),
               "The FCS files of 'D1', 'D3' hold compensated values .* and those of 'D2' do not")
})

# Transformed once, put back once (David, 2026-12-15: "same goes for the transformation, e.g.
# arcsinh 5 of cytof data").
drawn_on_exprs <- function(cofactor = 5) {
  sce <- reference_flow_object()
  counts <- SummarizedExperiment::assay(sce, "counts")
  SummarizedExperiment::assay(sce, "exprs") <- GateLabR:::.gatelabr_float32(asinh(counts / cofactor)) |>
    matrix(nrow = nrow(counts), dimnames = dimnames(counts))
  S4Vectors::metadata(sce)$cofactor <- cofactor
  S4Vectors::metadata(sce)$gatelabr_assay_coordinate_spaces <- list(counts = "linear", exprs = "display")
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  parsed$hostedAssayId <- "exprs"
  for (index in seq_along(parsed$samples)) parsed$samples[[index]]$cytofCofactor <- cofactor
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record
  sce
}

test_that("a display assay is put back to linear once, at the cofactor the app drew it with", {
  # The cofactor the app recorded is R's: the values go back to the counts they were made from.
  sce <- drawn_on_exprs(5)
  file <- tempfile(fileext = ".gatelab")
  expect_no_warning(suppressMessages(gatelabWriteWorkspace(sce, file)))
  dir <- unpack_bundle(file)
  ws <- workspace_json_of(file)
  counts <- SummarizedExperiment::assay(sce, "counts")
  cells <- SummarizedExperiment::colData(sce)$sample_id == "D1"
  expect_equal(fcs_content(file.path(dir, ws$samples[[1]]$dataPath))$values, unname(t(counts[, cells])), tolerance = 1e-5)

  # R's cofactor no longer the one the app drew with: the gates would move, so refused.
  moved <- sce
  S4Vectors::metadata(moved)$cofactor <- 6
  expect_error(gatelabWriteWorkspace(moved, tempfile(fileext = ".gatelab")),
               "with cofactor 6 \\(metadata\\(sce\\)\\$cofactor\\), and the workspace records the app drew 'D1' at 5")
  testthat::skip_if_not_installed("flowWorkspace")
  expect_error(suppressMessages(gatelabGatingSet(moved, sample_column = "sample_id")), "the gates drawn on it would move")

  # No cofactor stated: 5 is assumed, and said.
  assumed <- sce
  S4Vectors::metadata(assumed)$cofactor <- NULL
  expect_warning(suppressMessages(gatelabWriteWorkspace(assumed, tempfile(fileext = ".gatelab"))),
                 "with cofactor 5, assumed: the object states none")
})

test_that("a linear channel kept in a display assay is refused, not put back to linear twice", {
  sce <- drawn_on_exprs(5)
  exprs <- SummarizedExperiment::assay(sce, "exprs")
  exprs["FSC-A", ] <- SummarizedExperiment::assay(sce, "counts")["FSC-A", ]
  SummarizedExperiment::assay(sce, "exprs") <- exprs
  expect_error(gatelabWriteWorkspace(sce, tempfile(fileext = ".gatelab")),
               "its channel 'FSC-A' holds values up to .* which no arcsinh of a count reaches")
})
