# gatelabWriteWorkspace(): an object's GateLab workspace written as a portable .gatelab that the
# standalone app opens with the same gates and selects the same events. The reference object is
# the portable fixture with GateLab's memberships stored (helper-workspace-io.R); the bundle it
# writes is committed, and written-oracle.json is GateLab's engine evaluating that bundle
# (tools/workspace-evaluate.ts).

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

test_that("the bundle written is the committed one GateLab's engine evaluated", {
  written <- unpack_bundle(write_bundle(reference_flow_object()))
  committed <- unpack_bundle(workspace_io_fixture("written-flow.gatelab"))
  expect_identical(GateLabR:::.gatelabr_read_text(file.path(written, "workspace.json")),
                   GateLabR:::.gatelabr_read_text(file.path(committed, "workspace.json")))
  for (path in c("data/0_D1.fcs", "data/1_D2.fcs", "data/2_D3.fcs")) {
    expect_identical(fcs_content(file.path(written, path)), fcs_content(file.path(committed, path)), label = path)
  }
})

test_that("GateLab's engine selects the stored memberships in the written bundle, event by event", {
  evaluated <- jsonlite::fromJSON(workspace_io_fixture("written-oracle.json"), simplifyVector = FALSE)
  evaluated <- evaluated[["written-flow.gatelab"]]
  sce <- reference_flow_object()
  for (sample in evaluated$samples) {
    expect_identical(unlist(sample$keys), rownames(sce))
    expect_identical(sample$instrument, "flow")
    expect_identical(sample$eventCount, 240L)
  }

  # Each file under its own tree: the populations the object holds.
  expected <- oracle_own_tree_memberships(evaluated)
  populations <- gatelabPopulations(sce)
  expect_setequal(colnames(populations), names(expected))
  for (name in names(expected)) {
    expect_identical(unname(populations[, name]), expected[[name]], label = name)
  }

  # Every population of every hierarchy, in every sample: the masks the object stores.
  stored <- workspace_io_oracle()$workspaces$portable$memberships$populations
  key <- function(population) paste(population$hierarchyId, population$populationId, sep = "/")
  stored <- stats::setNames(stored, vapply(stored, key, character(1)))
  found <- stats::setNames(evaluated$memberships$populations,
                           vapply(evaluated$memberships$populations, key, character(1)))
  expect_setequal(names(found), names(stored))
  for (name in names(stored)) {
    bits <- function(population) lapply(population$sampleMasks, function(mask) mask$membershipBitsBase64)
    expect_identical(bits(found[[name]]), bits(stored[[name]]), label = name)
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

  # A sample the app compensates.
  sce <- reference_flow_object()
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  parsed$samples[[2]]$compensationOn <- TRUE
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record
  expect_error(gatelabWriteWorkspace(sce, tempfile(fileext = ".gatelab")),
               "The app compensates 1 sample in this workspace \\('D2'\\)")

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
