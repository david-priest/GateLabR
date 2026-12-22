# The hosted defects the GateLab-side compensation inventory suspected (arch-patterns, 2026-12-15,
# compensation-inventory.md section "Suspected defects", H-D3 to H-D5), reproduced on the R side.
# H-D1 (the hosted open not restoring the CyTOF cofactor) and H-D2 (a binding carried across a
# linear-to-linear assay switch) are in the app (App.tsx) and are fixed there.

hosted_defect_sce <- function() {
  raw <- rbind(A = c(10, 4, 8, 20), B = c(3, 7, 2, 12), Time = c(1, 2, 3, 4))
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = raw, exprs = asinh(raw / 5)),
    colData = S4Vectors::DataFrame(sample_id = c("one", "one", "two", "two")),
    rowData = S4Vectors::DataFrame(pnn = rownames(raw), row.names = rownames(raw))
  )
  S4Vectors::metadata(sce)$instrument_type <- "cytof"
  S4Vectors::metadata(sce)$cofactor <- 5
  sce
}

hosted_profile <- function(spill = matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE)) {
  scientific <- list(
    schema = "gatelab.compensation-profile.v1", kind = "flow-spillover", method = "matrix-inverse",
    solverVersion = "r-matrix-inverse-v1",
    solverSettings = list(list(key = "conditionWarningThreshold", value = 1e8), list(key = "singularTolerance", value = 1e-12)),
    matrix = list(schema = "gatelab.compensation-matrix.v1", orientation = "source-rows-receiver-columns",
                  sourceChannels = c("A", "B"), receiverChannels = c("A", "B"),
                  matrix = lapply(1:2, function(row) spill[row, ])),
    includedChannels = list()
  )
  matrix_hash <- GateLabR:::.gatelabr_comp_matrix_hash(GateLabR:::.gatelabr_comp_matrix_record(scientific))
  profile_hash <- GateLabR:::.gatelabr_comp_profile_hash(scientific, matrix_hash)
  as.character(jsonlite::toJSON(list(
    schema = "gatelab.compensation-profile-record.v1", recordType = "baseline", profileId = "hd-test",
    name = "hosted defect test", createdAt = "2026-12-15T00:00:00.000Z", note = NULL, scientific = scientific,
    matrixHash = matrix_hash, profileHash = profile_hash,
    origin = list(type = "uploaded", fileName = "t.csv", format = "csv", sourceColumnHeader = ""),
    provenance = NULL, baselineProfileId = "hd-test", baselineMatrixHash = matrix_hash,
    baselineProfileHash = profile_hash, parentProfileId = NULL, revisionReason = NULL
  ), auto_unbox = TRUE, digits = NA, null = "null", na = "null"))
}

hosted_apply <- function(sce, spill = matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE)) {
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  applied <- GateLabR:::.gatelabr_apply_host_compensation(
    sce, dataset_id = "sce-test", profile_json = hosted_profile(spill),
    targets = list(list(sampleId = "sample-0", sourceAssayId = "counts", expectedAssayRevision = 0,
                        activeLayer = "compensated")),
    worker_count = 1, sample_column = "sample_id"
  )
  S4Vectors::metadata(applied$sce)$instrument_type <- "cytof"
  applied
}

test_that("H-D3: after an R Apply the launch says the assay it opens on is not compensated", {
  sce <- hosted_defect_sce()
  applied <- hosted_apply(sce)
  descriptor <- GateLabR:::.gatelabr_sce_dataset_descriptor(applied$sce, sample_column = "sample_id")
  expect_identical(descriptor$defaultAssayId, "exprs")
  note <- GateLabR:::.gatelabr_assay_note(applied$sce)
  expect_match(note, "`exprs` is not compensated: R's compensated values are in `gatelab_compensated`")
  # The descriptor names the compensated assay's source, for the app's header (GateLab-dev #1057).
  assays <- stats::setNames(descriptor$assays, vapply(descriptor$assays, `[[`, character(1), "id"))
  expect_identical(assays$gatelab_compensated$sourceAssayId, "counts")
  expect_null(assays$exprs$sourceAssayId)
  expect_null(assays$counts$sourceAssayId)
})

# A version 3 workspace stored in the object, as "Save to SCE" or gatelabReadWorkspace() stores it,
# with each sample on its compensated layer or its original values.
store_layered_workspace <- function(sce, layers, hosted_assay = "counts") {
  samples <- lapply(names(layers), function(name) list(name = name, assay = list(
    schema = "gatelab.sample-assay-binding.v1", activeLayer = layers[[name]],
    compensatedLayer = list(profileId = "hd-test", kind = "flow-spillover", method = "matrix-inverse")
  )))
  S4Vectors::metadata(sce)$gatelab_workspace <- list(
    format = "gatelab-sce-workspace", version = 1L, revision = 1L,
    workspace_json = as.character(jsonlite::toJSON(list(version = 3L, hostedAssayId = hosted_assay, samples = samples),
                                                   auto_unbox = TRUE))
  )
  sce
}

test_that("H-D3: a launch on samples the stored workspace opens on their compensated layer says so", {
  applied <- hosted_apply(hosted_defect_sce())
  sce <- applied$sce
  SummarizedExperiment::assay(sce, "exprs") <- NULL   # opens on counts, a linear assay
  expect_identical(GateLabR:::.gatelabr_sce_dataset_descriptor(sce, sample_column = "sample_id")$defaultAssayId, "counts")
  # No workspace stored: the app opens on counts, uncompensated, and R's output assay is the way to
  # its compensated values (choosing counts, its source, would change nothing).
  expect_match(GateLabR:::.gatelabr_assay_note(sce), paste0(
    "`counts` is not compensated: R's compensated values are in `gatelab_compensated` (from `counts`). ",
    "Choose `gatelab_compensated` in the header to gate on them."), fixed = TRUE)

  # Every sample saved on its compensated layer: the app restores it, so counts is not what is gated.
  note <- GateLabR:::.gatelabr_assay_note(store_layered_workspace(sce, list(one = "compensated", two = "compensated")))
  expect_no_match(note, "is not compensated", fixed = TRUE)
  expect_match(note, paste0("`counts` opens with its compensated layer active for every sample, as the workspace ",
                            "stored in the object was saved. R's compensated values are in `gatelab_compensated` ",
                            "(from `counts`)."), fixed = TRUE)

  # Some: the note names which samples are gated on which values.
  note <- GateLabR:::.gatelabr_assay_note(store_layered_workspace(sce, list(one = "compensated", two = "original")))
  expect_match(note, paste0("`counts` opens with its compensated layer active for `one`, as the workspace stored ",
                            "in the object was saved; `two` opens on the uncompensated values of `counts`."), fixed = TRUE)

  # None: as without a workspace.
  note <- GateLabR:::.gatelabr_assay_note(store_layered_workspace(sce, list(one = "original", two = "original")))
  expect_match(note, "`counts` is not compensated", fixed = TRUE)

  # Saved from another assay, or opened on an assay drawn as stored: the app installs no layer.
  note <- GateLabR:::.gatelabr_assay_note(store_layered_workspace(sce, list(one = "compensated", two = "compensated"),
                                                                  hosted_assay = "gatelab_compensated"))
  expect_match(note, "`counts` is not compensated", fixed = TRUE)
  note <- GateLabR:::.gatelabr_assay_note(store_layered_workspace(applied$sce, list(one = "compensated", two = "compensated"),
                                                                  hosted_assay = "exprs"))
  expect_match(note, "`exprs` is not compensated", fixed = TRUE)
})

test_that("H-D4: mass cytometry counts with a stored matrix and no stated role is refused, naming the evidence", {
  sce <- hosted_defect_sce()
  spill <- matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE, dimnames = list(c("A", "B"), c("A", "B")))
  raw <- SummarizedExperiment::assay(sce, "counts")
  once <- raw
  once[c("A", "B"), ] <- t(t(raw[c("A", "B"), ]) %*% solve(spill))
  SummarizedExperiment::assay(sce, "counts") <- once   # CATALYST::compCytof(overwrite = TRUE)
  S4Vectors::metadata(sce)$spillover <- spill
  # Mass cytometry data as stated (channels A and B alone would read as flow), applied with an
  # NNLS profile as the app's CyTOF Apply sends.
  S4Vectors::metadata(sce)$instrument_type_source <- "user"
  expect_identical(GateLabR:::.gatelabr_sce_instrument(sce), "cytof")
  nnls <- function(sce) shared_apply(sce, shared_profile("cytof-spillover", c("A", "B"), list(spill[1, ], spill[2, ])))
  # Nothing in the object says counts is compensated, and an Apply would compensate it twice:
  # refused (David, 2026-12-16), with what GateLabR saw and how to state it.
  expect_identical(GateLabR:::.gatelabr_assay_role("counts", sce), "counts")
  expect_error(nnls(sce),
               "refused: the source assay 'counts' is taken as uncompensated from its name alone, and metadata\\(sce\\)\\$spillover holds a spillover matrix\\. In mass cytometry data that is what CATALYST::compCytof\\(overwrite = TRUE\\) leaves")
  # Stated compensated: refused as compensated.
  S4Vectors::metadata(sce)$gatelabr_assay_roles <- list(counts = "compensated")
  expect_error(nnls(sce), "'counts' is already compensated")
  # Stated uncompensated (raw counts beside the matrix computeSpillmat() stored): applied, with
  # nothing said, and its output not compensated again.
  SummarizedExperiment::assay(sce, "counts") <- raw
  S4Vectors::metadata(sce)$gatelabr_assay_roles <- list(counts = "counts")
  expect_no_warning(applied <- nnls(sce))
  expect_null(applied$result$notes)
  output <- applied$result$output_assay_id
  expect_identical(GateLabR:::.gatelabr_assay_role(output, applied$sce), "compensated")
  expect_error(shared_apply(applied$sce, shared_profile("cytof-spillover", c("A", "B"), list(spill[1, ], spill[2, ])), source = output),
               "is already compensated")
})

test_that("an Apply with nothing to say sends no notes", {
  expect_null(hosted_apply(hosted_defect_sce())$result$notes)
})

test_that("H-D5: an arcsinh `logcounts` is not taken for linear counts", {
  sce <- hosted_defect_sce()
  raw <- SummarizedExperiment::assay(sce, "counts")
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(logcounts = asinh(raw / 5), exprs = asinh(raw / 5)),
    colData = SummarizedExperiment::colData(sce), rowData = SummarizedExperiment::rowData(sce)
  )
  S4Vectors::metadata(sce)$cofactor <- 5
  expect_false(identical(GateLabR:::.gatelabr_assay_role("logcounts", sce), "counts"))
  expect_identical(GateLabR:::.gatelabr_assay_coordinate_space(sce, "logcounts"), "display")
  # Linear values under that name stay linear.
  linear <- SingleCellExperiment::SingleCellExperiment(assays = list(logcounts = raw * 1000))
  expect_identical(GateLabR:::.gatelabr_assay_coordinate_space(linear, "logcounts"), "linear")
})
