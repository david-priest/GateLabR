# The cases shared with GateLab's compensation and transform invariant harness (GateLab-dev #1043,
# arch/compensation-invariant 8523264392, src/invariants/sharedCases.ts): the same inputs, the
# values each side must gate on, and the words a refusal must contain, so that GateLab and GateLabR
# test the same cases (David, 2026-12-15: compensation never gives uncompensated or doubly
# compensated values; the same for transforms). Copied from
# ~/Data/GateLab_data/arch-patterns-20261215/compensation-expected-values.json, minified, without
# the two cases only the app can run (flow-m1-original, hosted-cytof-cofactor-restore).

compensation_shared <- function() {
  jsonlite::fromJSON(testthat::test_path("fixtures", "compensation-shared", "compensation-expected-values.json"),
                     simplifyVector = FALSE)
}

shared_case <- function(name) {
  for (case in compensation_shared()$cases) if (identical(case$name, name)) return(case)
  stop("No shared case '", name, "'.", call. = FALSE)
}

# Values by channel, as the cases hold them, as a channels x events matrix.
shared_values <- function(values) {
  out <- do.call(rbind, lapply(values, function(column) as.numeric(unlist(column))))
  rownames(out) <- names(values)
  out
}

# |got - expected| <= 1e-6 * max(1, |expected|), the harness's tolerance.
expect_shared_values <- function(got, expected, label = NULL) {
  worst <- max(abs(got - expected) / pmax(1, abs(expected)))
  expect_lte(worst, 1e-6, label = label)
}

# The words a shared refusal must contain, each.
expect_names_evidence <- function(message, case) {
  for (word in unlist(case$expected$refusal$mustName)) {
    expect_true(grepl(word, message, fixed = TRUE), label = paste0("'", word, "' named in: ", message))
  }
}

# A one-sample SCE of a case's assays (or of `stored` as counts), its channels as the case names
# them, the marker as pns.
shared_sce <- function(case, assays = NULL) {
  if (is.null(assays)) {
    assays <- if (!is.null(case$input$assays)) {
      stats::setNames(lapply(case$input$assays, function(assay) shared_values(assay$values)),
                      vapply(case$input$assays, `[[`, character(1), "id"))
    } else list(counts = shared_values(case$input$stored))
  }
  channels <- case$input$channels
  names <- vapply(channels, `[[`, character(1), "name")
  pns <- vapply(channels, function(channel) if (is.null(channel$desc)) "" else channel$desc, character(1))
  assays <- lapply(assays, function(values) values[names, , drop = FALSE])
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = assays,
    colData = S4Vectors::DataFrame(sample_id = rep("one", ncol(assays[[1]]))),
    rowData = S4Vectors::DataFrame(pnn = names, pns = pns, row.names = names)
  )
  S4Vectors::metadata(sce)$instrument_type <- case$input$instrument
  sce
}

# A baseline profile record of R's solver for a matrix over channels (rows are sources).
shared_profile <- function(kind, channels, matrix, id = "shared-profile") {
  # The record states channels in code-point order: the matrix is permuted on both axes to match.
  channels <- as.character(unlist(channels))
  values <- do.call(rbind, lapply(matrix, function(row) as.numeric(unlist(row))))
  order <- order(channels, method = "radix")
  channels <- channels[order]
  values <- values[order, order, drop = FALSE]
  rows <- lapply(seq_len(nrow(values)), function(row) values[row, ])
  nnls <- identical(kind, "cytof-spillover")
  scientific <- list(
    schema = "gatelab.compensation-profile.v1", kind = kind,
    method = if (nnls) "nnls" else "matrix-inverse",
    solverVersion = if (nnls) "r-nnls-v1" else "r-matrix-inverse-v1",
    solverSettings = if (nnls) {
      list(list(key = "adaptationVersion", value = "identity-backed-v1"), list(key = "kktTolerance", value = 1e-9),
           list(key = "maxIterations", value = 1000), list(key = "tolerance", value = 1e-10))
    } else {
      list(list(key = "conditionWarningThreshold", value = 1e8), list(key = "singularTolerance", value = 1e-12))
    },
    matrix = list(schema = "gatelab.compensation-matrix.v1", orientation = "source-rows-receiver-columns",
                  sourceChannels = channels, receiverChannels = channels, matrix = rows),
    includedChannels = if (nnls) channels else list()
  )
  matrix_hash <- GateLabR:::.gatelabr_comp_matrix_hash(GateLabR:::.gatelabr_comp_matrix_record(scientific))
  profile_hash <- GateLabR:::.gatelabr_comp_profile_hash(scientific, matrix_hash)
  as.character(jsonlite::toJSON(list(
    schema = "gatelab.compensation-profile-record.v1", recordType = "baseline", profileId = id,
    name = "shared case", createdAt = "2026-12-15T00:00:00.000Z", note = NULL, scientific = scientific,
    matrixHash = matrix_hash, profileHash = profile_hash,
    origin = list(type = "uploaded", fileName = "shared.csv", format = "csv", sourceColumnHeader = ""),
    provenance = NULL, baselineProfileId = id, baselineMatrixHash = matrix_hash,
    baselineProfileHash = profile_hash, parentProfileId = NULL, revisionReason = NULL
  ), auto_unbox = TRUE, digits = NA, null = "null", na = "null"))
}

# R's Apply of a profile to a one-sample SCE's source assay.
shared_apply <- function(sce, profile_json, source = "counts") {
  GateLabR:::.gatelabr_apply_host_compensation(
    sce, dataset_id = "shared", profile_json = profile_json,
    targets = list(list(sampleId = "sample-0", sourceAssayId = source, expectedAssayRevision = 0,
                        activeLayer = "compensated")),
    worker_count = 1, sample_column = "sample_id"
  )
}
