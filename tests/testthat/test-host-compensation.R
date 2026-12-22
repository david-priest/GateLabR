host_compensation_profile <- function(
    kind = c("cytof-spillover", "flow-spillover"),
    spill_matrix = matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE),
    solver_version = NULL) {
  kind <- match.arg(kind)
  channels <- c("A", "B")
  scientific <- list(
    schema = "gatelab.compensation-profile.v1",
    kind = kind,
    method = if (kind == "cytof-spillover") "nnls" else "matrix-inverse",
    solverVersion = if (!is.null(solver_version)) {
      solver_version
    } else if (kind == "cytof-spillover") {
      "r-nnls-v1"
    } else {
      "r-matrix-inverse-v1"
    },
    solverSettings = if (kind == "cytof-spillover") {
      list(
        list(key = "adaptationVersion", value = "identity-backed-v1"),
        list(key = "kktTolerance", value = 1e-9),
        list(key = "maxIterations", value = 1000),
        list(key = "tolerance", value = 1e-10)
      )
    } else {
      list(
        list(key = "conditionWarningThreshold", value = 1e8),
        list(key = "singularTolerance", value = 1e-12)
      )
    },
    matrix = list(
      schema = "gatelab.compensation-matrix.v1",
      orientation = "source-rows-receiver-columns",
      sourceChannels = channels,
      receiverChannels = channels,
      matrix = lapply(seq_len(nrow(spill_matrix)), function(row) {
        unname(as.numeric(spill_matrix[row, ]))
      })
    ),
    includedChannels = if (kind == "cytof-spillover") channels else list()
  )
  matrix_record <- GateLabR:::.gatelabr_comp_matrix_record(scientific)
  matrix_hash <- GateLabR:::.gatelabr_comp_matrix_hash(matrix_record)
  profile_hash <- GateLabR:::.gatelabr_comp_profile_hash(
    scientific,
    matrix_hash
  )
  profile_id <- paste0("r-test-", sub("-spillover", "", kind))
  profile <- list(
    schema = "gatelab.compensation-profile-record.v1",
    recordType = "baseline",
    profileId = profile_id,
    name = "Host compensation test",
    createdAt = "2026-07-25T00:00:00.000Z",
    note = NULL,
    scientific = scientific,
    matrixHash = matrix_hash,
    profileHash = profile_hash,
    origin = list(
      type = "uploaded",
      fileName = "test.csv",
      format = "csv",
      sourceColumnHeader = ""
    ),
    provenance = NULL,
    baselineProfileId = profile_id,
    baselineMatrixHash = matrix_hash,
    baselineProfileHash = profile_hash,
    parentProfileId = NULL,
    revisionReason = NULL
  )
  jsonlite::toJSON(
    profile,
    auto_unbox = TRUE,
    digits = NA,
    null = "null",
    na = "null",
    dataframe = "rows",
    matrix = "rowmajor"
  )
}

host_compensation_sce <- function() {
  counts <- rbind(
    A = c(10, 4, 8, 20),
    B = c(3, 7, 2, 12),
    pass = c(100, 101, 200, 201)
  )
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts),
    colData = S4Vectors::DataFrame(
      sample_id = c("one", "one", "two", "two")
    ),
    rowData = S4Vectors::DataFrame(
      pnn = c("A", "B", "pass"),
      row.names = rownames(counts)
    )
  )
  S4Vectors::metadata(sce)$instrument_type <- "cytof"
  sce
}

test_that("R host CyTOF Apply is transactional and preserves unchecked events", {
  sce <- host_compensation_sce()
  profile_json <- host_compensation_profile()
  handled <- GateLabR:::.gatelabr_apply_host_compensation(
    sce,
    dataset_id = "sce-test",
    profile_json = profile_json,
    targets = list(list(
      sampleId = "sample-0",
      sourceAssayId = "counts",
      expectedAssayRevision = 0,
      activeLayer = "compensated"
    )),
    worker_count = 1,
    sample_column = "sample_id"
  )

  output_name <- handled$result$output_assay_id
  expect_true(output_name %in% SummarizedExperiment::assayNames(handled$sce))
  output <- SummarizedExperiment::assay(handled$sce, output_name)
  source <- SummarizedExperiment::assay(sce, "counts")
  spill <- matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE)
  expected <- vapply(seq_len(2), function(event) {
    nnls::nnls(t(spill), source[c("A", "B"), event])$x
  }, numeric(2))

  expect_equal(
    unname(output[c("A", "B"), 1:2]),
    unname(expected),
    tolerance = 1e-12
  )
  expect_identical(output[, 3:4], source[, 3:4])
  expect_identical(output["pass", ], source["pass", ])
  expect_identical(
    S4Vectors::metadata(handled$sce)$
      gatelabr_assay_coordinate_spaces[[output_name]],
    "linear"
  )
  expect_identical(
    S4Vectors::metadata(handled$sce)$gatelabr_assay_roles[[output_name]],
    "compensated"
  )
  expect_identical(
    handled$result$application$outputAssay$role,
    "compensated"
  )
  expect_identical(
    handled$result$application$targetSampleIds,
    "sample-0"
  )
  expect_identical(handled$result$application$execution, "computed")
})

test_that("R host flow Apply uses the conventional event by inverse convention", {
  sce <- host_compensation_sce()
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  profile_json <- host_compensation_profile("flow-spillover")
  handled <- GateLabR:::.gatelabr_apply_host_compensation(
    sce,
    dataset_id = "sce-test",
    profile_json = profile_json,
    targets = list(list(
      sampleId = "sample-0",
      sourceAssayId = "counts",
      expectedAssayRevision = 0,
      activeLayer = "compensated"
    )),
    worker_count = 1,
    sample_column = "sample_id"
  )
  output <- SummarizedExperiment::assay(
    handled$sce,
    handled$result$output_assay_id
  )
  spill <- matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE)
  expected <- t(
    t(SummarizedExperiment::assay(sce, "counts")[c("A", "B"), 1:2]) %*%
      solve(spill)
  )
  expect_equal(
    unname(output[c("A", "B"), 1:2]),
    unname(expected),
    tolerance = 1e-12
  )
})

test_that("Apply refuses a source assay that is already compensated", {
  # The app sends the drawn assay as the source. One whose role is compensated, by its name or
  # by metadata(sce)$gatelabr_assay_roles, would be compensated twice.
  apply_to <- function(sce, source, kind = "cytof-spillover") {
    GateLabR:::.gatelabr_apply_host_compensation(
      sce,
      dataset_id = "sce-test",
      profile_json = host_compensation_profile(kind),
      targets = list(list(
        sampleId = "sample-0",
        sourceAssayId = source,
        expectedAssayRevision = 0,
        activeLayer = "compensated"
      )),
      worker_count = 1,
      sample_column = "sample_id"
    )
  }
  sce <- host_compensation_sce()
  SummarizedExperiment::assay(sce, "compensated") <- SummarizedExperiment::assay(sce, "counts")
  expect_error(apply_to(sce, "compensated"), "'compensated' is already compensated")
  S4Vectors::metadata(sce)$gatelabr_assay_roles <- list(counts = "compensated")
  expect_error(apply_to(sce, "counts"), "'counts' is already compensated")
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  expect_error(apply_to(sce, "counts", "flow-spillover"), "'counts' is already compensated")
  # The job path prepares through the same function.
  expect_error(GateLabR:::.gatelabr_prepare_host_compensation(
    sce, dataset_id = "sce-test", profile_json = host_compensation_profile("flow-spillover"),
    targets = list(list(sampleId = "sample-0", sourceAssayId = "counts", expectedAssayRevision = 0,
                        activeLayer = "compensated")),
    sample_column = "sample_id"
  ), "'counts' is already compensated")
  # An assay whose role is counts is applied to as before.
  S4Vectors::metadata(sce)$gatelabr_assay_roles <- NULL
  expect_true(apply_to(sce, "counts", "flow-spillover")$result$output_assay_id %in% c("gatelab_compensated", "gatelab_compensated_2"))
})

test_that("reapplying a profile can return a sample to the Original layer", {
  sce <- host_compensation_sce()
  profile_json <- host_compensation_profile()
  compensated <- GateLabR:::.gatelabr_apply_host_compensation(
    sce,
    dataset_id = "sce-test",
    profile_json = profile_json,
    targets = list(list(
      sampleId = "sample-0",
      sourceAssayId = "counts",
      expectedAssayRevision = 0,
      activeLayer = "compensated"
    )),
    worker_count = 1,
    sample_column = "sample_id"
  )
  original <- GateLabR:::.gatelabr_apply_host_compensation(
    compensated$sce,
    dataset_id = "sce-test",
    profile_json = profile_json,
    targets = list(list(
      sampleId = "sample-0",
      sourceAssayId = "counts",
      expectedAssayRevision = 0,
      activeLayer = "original"
    )),
    worker_count = 1,
    sample_column = "sample_id"
  )

  expect_identical(
    original$result$application$activeSampleIds,
    character(0)
  )
  expect_identical(
    original$result$application$targetSampleIds,
    "sample-0"
  )
})

test_that("the Shiny host operation returns the persisted assay resource", {
  sce <- host_compensation_sce()
  registered <- new.env(parent = emptyenv())
  session <- new.env(parent = emptyenv())
  session$registerDataObj <- function(name, data, filterFunc) {
    registered[[name]] <- list(data = data, filter = filterFunc)
    paste0("session/test/dataobj/", name)
  }
  handled <- GateLabR:::.gatelabr_handle_host_request(
    sce,
    request = list(
      operation = "apply-compensation",
      payload = list(
        contractVersion = 1,
        datasetId = "sce-test",
        profileJson = host_compensation_profile(),
        targets = list(list(
          sampleId = "sample-0",
          sourceAssayId = "counts",
          expectedAssayRevision = 0,
          activeLayer = "compensated"
        )),
        workerCount = 1
      )
    ),
    dataset_id = "sce-test",
    sample_column = "sample_id",
    session = session
  )

  expect_identical(length(handled$result$targets), 1L)
  expect_identical(handled$result$targets[[1]]$sampleId, "sample-0")
  expect_match(
    handled$result$targets[[1]]$assayUrl,
    "^session/test/dataobj/gatelabr-comp-"
  )
  expect_identical(length(ls(registered)), 1L)
  expect_true(
    handled$result$application$outputAssay$id %in%
      SummarizedExperiment::assayNames(handled$sce)
  )
})

test_that("tampered host compensation profiles are rejected before SCE mutation", {
  sce <- host_compensation_sce()
  profile <- jsonlite::fromJSON(
    host_compensation_profile(),
    simplifyVector = FALSE
  )
  profile$scientific$matrix$matrix[[1]][[2]] <- 0.5
  tampered <- jsonlite::toJSON(
    profile,
    auto_unbox = TRUE,
    digits = NA,
    null = "null",
    na = "null"
  )
  expect_error(
    GateLabR:::.gatelabr_apply_host_compensation(
      sce,
      dataset_id = "sce-test",
      profile_json = tampered,
      targets = list(list(
        sampleId = "sample-0",
        sourceAssayId = "counts",
        expectedAssayRevision = 0,
        activeLayer = "compensated"
      )),
      sample_column = "sample_id"
    ),
    "hash"
  )
  expect_identical(SummarizedExperiment::assayNames(sce), "counts")
})

test_that("an existing linear assay is adopted without recomputing its values", {
  sce <- host_compensation_sce()
  adopted_values <- SummarizedExperiment::assay(sce, "counts") + 1000
  SummarizedExperiment::assay(sce, "precomputed") <- adopted_values
  md <- S4Vectors::metadata(sce)
  md$gatelabr_assay_coordinate_spaces <- list(precomputed = "linear")
  md$gatelabr_assay_revisions <- list(precomputed = 7)
  S4Vectors::metadata(sce) <- md

  handled <- GateLabR:::.gatelabr_adopt_host_compensation(
    sce,
    dataset_id = "sce-test",
    profile_json = host_compensation_profile(
      solver_version = "r-external-precomputed-v1"
    ),
    output_assay_id = "precomputed",
    expected_output_assay_revision = 7,
    targets = list(list(
      sampleId = "sample-0",
      sourceAssayId = "counts",
      expectedAssayRevision = 0,
      activeLayer = "compensated"
    )),
    sample_column = "sample_id"
  )

  expect_identical(
    SummarizedExperiment::assay(handled$sce, "precomputed"),
    adopted_values
  )
  expect_identical(
    handled$result$application$execution,
    "adopted-existing-assay"
  )
  expect_identical(
    handled$result$application$outputAssay$revision,
    7
  )
  expect_identical(
    S4Vectors::metadata(handled$sce)$gatelabr_assay_roles$precomputed,
    "compensated"
  )
  application <- S4Vectors::metadata(handled$sce)$
    gatelabr_compensation$applications[[1]]
  expect_identical(application$managed_output, FALSE)
  expect_identical(application$output_assay_revision, 7)
})

test_that("assay adoption rejects transformed outputs and stale revisions", {
  sce <- host_compensation_sce()
  SummarizedExperiment::assay(sce, "compexprs") <-
    SummarizedExperiment::assay(sce, "counts") / 5
  profile_json <- host_compensation_profile(
    solver_version = "r-external-precomputed-v1"
  )
  targets <- list(list(
    sampleId = "sample-0",
    sourceAssayId = "counts",
    expectedAssayRevision = 0,
    activeLayer = "compensated"
  ))

  expect_error(
    GateLabR:::.gatelabr_adopt_host_compensation(
      sce,
      dataset_id = "sce-test",
      profile_json = profile_json,
      output_assay_id = "compexprs",
      expected_output_assay_revision = 0,
      targets = targets,
      sample_column = "sample_id"
    ),
    "linear"
  )

  md <- S4Vectors::metadata(sce)
  md$gatelabr_assay_coordinate_spaces <- list(compexprs = "linear")
  md$gatelabr_assay_revisions <- list(compexprs = 2)
  S4Vectors::metadata(sce) <- md
  expect_error(
    GateLabR:::.gatelabr_adopt_host_compensation(
      sce,
      dataset_id = "sce-test",
      profile_json = profile_json,
      output_assay_id = "compexprs",
      expected_output_assay_revision = 1,
      targets = targets,
      sample_column = "sample_id"
    ),
    "changed before adoption"
  )
})

test_that("computed Apply never overwrites an adopted external assay", {
  sce <- host_compensation_sce()
  adopted_values <- SummarizedExperiment::assay(sce, "counts") + 1000
  SummarizedExperiment::assay(sce, "gatelab_compensated") <- adopted_values
  md <- S4Vectors::metadata(sce)
  md$gatelabr_assay_coordinate_spaces <- list(
    gatelab_compensated = "linear"
  )
  S4Vectors::metadata(sce) <- md
  adopted <- GateLabR:::.gatelabr_adopt_host_compensation(
    sce,
    dataset_id = "sce-test",
    profile_json = host_compensation_profile(
      solver_version = "r-external-precomputed-v1"
    ),
    output_assay_id = "gatelab_compensated",
    expected_output_assay_revision = 0,
    targets = list(list(
      sampleId = "sample-0",
      sourceAssayId = "counts",
      expectedAssayRevision = 0,
      activeLayer = "compensated"
    )),
    sample_column = "sample_id"
  )
  applied <- GateLabR:::.gatelabr_apply_host_compensation(
    adopted$sce,
    dataset_id = "sce-test",
    profile_json = host_compensation_profile(),
    targets = list(list(
      sampleId = "sample-0",
      sourceAssayId = "counts",
      expectedAssayRevision = 0,
      activeLayer = "compensated"
    )),
    worker_count = 1,
    sample_column = "sample_id"
  )

  expect_identical(applied$result$output_assay_id, "gatelab_compensated_2")
  expect_identical(
    SummarizedExperiment::assay(applied$sce, "gatelab_compensated"),
    adopted_values
  )
})

test_that("the Shiny host can adopt and return an existing assay resource", {
  sce <- host_compensation_sce()
  SummarizedExperiment::assay(sce, "precomputed") <-
    SummarizedExperiment::assay(sce, "counts") + 1000
  md <- S4Vectors::metadata(sce)
  md$gatelabr_assay_coordinate_spaces <- list(precomputed = "linear")
  S4Vectors::metadata(sce) <- md
  registered <- new.env(parent = emptyenv())
  session <- new.env(parent = emptyenv())
  session$registerDataObj <- function(name, data, filterFunc) {
    registered[[name]] <- list(data = data, filter = filterFunc)
    paste0("session/test/dataobj/", name)
  }

  handled <- GateLabR:::.gatelabr_handle_host_request(
    sce,
    request = list(
      operation = "adopt-compensated-assay",
      payload = list(
        contractVersion = 1,
        datasetId = "sce-test",
        profileJson = host_compensation_profile(
          solver_version = "r-external-precomputed-v1"
        ),
        outputAssayId = "precomputed",
        expectedOutputAssayRevision = 0,
        targets = list(list(
          sampleId = "sample-0",
          sourceAssayId = "counts",
          expectedAssayRevision = 0,
          activeLayer = "compensated"
        ))
      )
    ),
    dataset_id = "sce-test",
    sample_column = "sample_id",
    session = session
  )

  expect_identical(
    handled$result$application$execution,
    "adopted-existing-assay"
  )
  expect_identical(handled$result$targets[[1]]$sampleId, "sample-0")
  expect_identical(length(ls(registered)), 1L)
})

test_that("CyTOF matrix adaptation is rectangular and identity-backed", {
  scientific <- list(
    kind = "cytof-spillover",
    matrix = list(
      schema = "gatelab.compensation-matrix.v1",
      orientation = "source-rows-receiver-columns",
      sourceChannels = c("A", "B"),
      receiverChannels = c("A", "B", "C"),
      matrix = list(
        c(1, 0.1, 0.05),
        c(0.2, 1, 0.03)
      )
    )
  )
  matrix_record <- GateLabR:::.gatelabr_comp_matrix_record(scientific)
  adapted <- GateLabR:::.gatelabr_adapt_cytof_matrix(
    matrix_record,
    c("A", "B", "C")
  )

  expect_equal(
    unname(adapted),
    rbind(
      c(1, 0.1, 0.05),
      c(0.2, 1, 0.03),
      c(0, 0, 1)
    )
  )
})

test_that("compensation hashes canonicalize signed zero", {
  expect_identical(
    GateLabR:::.gatelabr_comp_float64_hex(-0),
    GateLabR:::.gatelabr_comp_float64_hex(0)
  )
})

# A replacement profile that covers fewer channels than the one before it: X and Y each spill
# 10% into Z under XYZ; XY leaves Z out. Sample D1 is the target, D2 is not.
replacement_compensation_profile <- function(profile_id, channels, spill) {
  scientific <- list(
    schema = "gatelab.compensation-profile.v1",
    kind = "flow-spillover",
    method = "matrix-inverse",
    solverVersion = "r-matrix-inverse-v1",
    solverSettings = list(
      list(key = "conditionWarningThreshold", value = 1e8),
      list(key = "singularTolerance", value = 1e-12)
    ),
    matrix = list(
      schema = "gatelab.compensation-matrix.v1",
      orientation = "source-rows-receiver-columns",
      sourceChannels = channels,
      receiverChannels = channels,
      matrix = lapply(seq_len(nrow(spill)), function(row) {
        unname(as.numeric(spill[row, ]))
      })
    ),
    includedChannels = list()
  )
  matrix_hash <- GateLabR:::.gatelabr_comp_matrix_hash(
    GateLabR:::.gatelabr_comp_matrix_record(scientific)
  )
  profile_hash <- GateLabR:::.gatelabr_comp_profile_hash(
    scientific,
    matrix_hash
  )
  jsonlite::toJSON(
    list(
      schema = "gatelab.compensation-profile-record.v1",
      recordType = "baseline",
      profileId = profile_id,
      name = profile_id,
      createdAt = "2026-01-01T00:00:00.000Z",
      note = NULL,
      scientific = scientific,
      matrixHash = matrix_hash,
      profileHash = profile_hash,
      origin = list(
        type = "uploaded",
        fileName = paste0(profile_id, ".csv"),
        format = "csv",
        sourceColumnHeader = ""
      ),
      provenance = NULL,
      baselineProfileId = profile_id,
      baselineMatrixHash = matrix_hash,
      baselineProfileHash = profile_hash,
      parentProfileId = NULL,
      revisionReason = NULL
    ),
    auto_unbox = TRUE,
    digits = NA,
    null = "null",
    na = "null"
  )
}

replacement_profile_xyz <- function() {
  replacement_compensation_profile(
    "p-xyz",
    c("X", "Y", "Z"),
    rbind(c(1, 0, 0.1), c(0, 1, 0.1), c(0, 0, 1))
  )
}

replacement_profile_xy <- function() {
  replacement_compensation_profile(
    "p-xy",
    c("X", "Y"),
    rbind(c(1, 0.1), c(0.2, 1))
  )
}

replacement_compensation_sce <- function() {
  counts <- rbind(
    X = c(200, 300, 50, 60),
    Y = c(100, 120, 70, 80),
    Z = c(100, 101, 90, 95)
  )
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts),
    colData = S4Vectors::DataFrame(sample_id = c("D1", "D1", "D2", "D2")),
    rowData = S4Vectors::DataFrame(
      pnn = rownames(counts),
      row.names = rownames(counts)
    )
  )
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  sce
}

replacement_targets <- function(sample_id = "sample-0") {
  list(list(
    sampleId = sample_id,
    sourceAssayId = "counts",
    expectedAssayRevision = 0,
    activeLayer = "compensated"
  ))
}

replacement_apply <- function(sce, profile_json, sample_id = "sample-0") {
  GateLabR:::.gatelabr_apply_host_compensation(
    sce,
    dataset_id = "sce-replacement",
    profile_json = profile_json,
    targets = replacement_targets(sample_id),
    worker_count = 1,
    sample_column = "sample_id"
  )
}

replacement_output <- function(handled) {
  SummarizedExperiment::assay(handled$sce, handled$result$output_assay_id)
}

test_that("a replacement profile with fewer channels leaves no old correction (Apply)", {
  sce <- replacement_compensation_sce()
  expected <- replacement_output(replacement_apply(sce, replacement_profile_xy()))
  first <- replacement_apply(sce, replacement_profile_xyz())
  expect_false(isTRUE(all.equal(
    unname(replacement_output(first)["Z", 1:2]),
    c(100, 101)
  )))

  second <- replacement_apply(first$sce, replacement_profile_xy())
  output <- replacement_output(second)

  expect_equal(unname(output["Z", 1:2]), c(100, 101))
  expect_equal(unname(output), unname(expected))
})

test_that("a replacement profile on one sample keeps another sample's correction", {
  sce <- replacement_compensation_sce()
  on_d2 <- replacement_apply(sce, replacement_profile_xyz(), "sample-1")
  d2_values <- replacement_output(on_d2)[, 3:4]

  then_d1 <- replacement_apply(on_d2$sce, replacement_profile_xy(), "sample-0")
  output <- replacement_output(then_d1)
  expected_d1 <- replacement_output(
    replacement_apply(sce, replacement_profile_xy(), "sample-0")
  )[, 1:2]

  expect_equal(output[, 3:4], d2_values)
  expect_equal(unname(output[, 1:2]), unname(expected_d1))
})

test_that("a replacement profile with fewer channels leaves no old correction (background job)", {
  skip_if_not_installed("later")
  skip_if_not_installed("promises")
  skip_if_not_installed("shiny")
  sce_name <- ".gatelabr_test_replacement_job_sce"
  on.exit(
    if (exists(sce_name, envir = .GlobalEnv, inherits = FALSE)) {
      rm(list = sce_name, envir = .GlobalEnv)
    },
    add = TRUE
  )
  expected <- replacement_output(
    replacement_apply(replacement_compensation_sce(), replacement_profile_xy())
  )
  first <- replacement_apply(
    replacement_compensation_sce(),
    replacement_profile_xyz()
  )

  # The chunk solver runs in-process; the real backend sends the same call to a future.
  submit <- function(measured, kind, solve_design, worker_count) {
    list(
      task = NULL,
      promise = promises::promise_resolve(
        GateLabR:::.gatelabr_solve_host_compensation_chunk(
          measured,
          kind,
          solve_design,
          worker_count
        )
      ),
      cancel = function() invisible(NULL)
    )
  }
  manager <- GateLabR:::.gatelabr_new_host_compensation_jobs(
    submit = submit,
    chunk_size = 1L
  )
  value <- first$sce
  state <- function(next_value) {
    if (missing(next_value)) return(value)
    value <<- next_value
    invisible(value)
  }
  messages <- list()
  session <- new.env(parent = emptyenv())
  session$isClosed <- function() FALSE
  session$sendCustomMessage <- function(type, message) {
    messages[[length(messages) + 1L]] <<- list(type = type, message = message)
  }
  session$registerDataObj <- function(name, data, filterFunc) {
    paste0("/session/", name)
  }
  request <- list(
    requestId = "replacement-request",
    operation = "apply-compensation",
    payload = list(
      contractVersion = 1L,
      datasetId = "sce-replacement",
      profileJson = replacement_profile_xy(),
      targets = replacement_targets(),
      workerCount = 1L
    )
  )

  expect_true(GateLabR:::.gatelabr_start_host_compensation_job(
    manager,
    state,
    sce_name,
    request,
    "sce-replacement",
    "sample_id",
    session
  ))
  deadline <- Sys.time() + 5
  while (!is.null(manager$active) && Sys.time() < deadline) {
    later::run_now(0.05)
  }
  expect_null(manager$active)
  responses <- Filter(
    function(entry) identical(entry$type, "gatelabr-host-response"),
    messages
  )
  expect_length(responses, 1L)
  expect_true(
    isTRUE(responses[[1]]$message$ok),
    info = as.character(responses[[1]]$message$error)
  )

  output <- SummarizedExperiment::assay(
    state(),
    responses[[1]]$message$result$output_assay_id
  )
  expect_equal(unname(output["Z", 1:2]), c(100, 101))
  expect_equal(unname(output), unname(expected))
})

# Compensated exactly once: what an Apply or an adoption takes as its source (David, 2026-12-15:
# compensation must never give uncompensated or doubly compensated values).
robust_apply <- function(sce, source, kind = "flow-spillover") {
  GateLabR:::.gatelabr_apply_host_compensation(
    sce, dataset_id = "sce-test", profile_json = host_compensation_profile(kind),
    targets = list(list(sampleId = "sample-0", sourceAssayId = source, expectedAssayRevision = 0,
                        activeLayer = "compensated")),
    worker_count = 1, sample_column = "sample_id"
  )
}

test_that("Apply compensates linear values once and refuses arcsinh values", {
  sce <- host_compensation_sce()
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  S4Vectors::metadata(sce)$cofactor <- 5
  SummarizedExperiment::assay(sce, "exprs") <- asinh(SummarizedExperiment::assay(sce, "counts") / 5)
  # Arcsinh values: refused, with how GateLabR read the assay's space.
  expect_error(robust_apply(sce, "exprs"), "the source assay 'exprs' is in display coordinates")
  # Linear counts: compensated once, with the known matrix.
  applied <- robust_apply(sce, "counts")
  output <- SummarizedExperiment::assay(applied$sce, applied$result$output_assay_id)
  spill <- matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE)
  counts <- SummarizedExperiment::assay(sce, "counts")
  expect_equal(unname(output[c("A", "B"), 1:2]), unname(t(t(counts[c("A", "B"), 1:2]) %*% solve(spill))), tolerance = 1e-12)
  expect_identical(GateLabR:::.gatelabr_assay_role(applied$result$output_assay_id, applied$sce), "compensated")
  expect_identical(GateLabR:::.gatelabr_assay_coordinate_space(applied$sce, applied$result$output_assay_id), "linear")
  # Its output cannot be compensated again.
  expect_error(robust_apply(applied$sce, applied$result$output_assay_id), "is already compensated")
})

test_that("Apply on flow data warns, naming the evidence, when a stored matrix may already have been applied", {
  sce <- host_compensation_sce()
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  # counts already compensated with the stored matrix (CATALYST::compCytof(overwrite = TRUE)
  # leaves no other trace): the name says uncompensated, the stored matrix says it may not be.
  S4Vectors::metadata(sce)$spillover <- matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE, dimnames = list(c("A", "B"), c("A", "B")))
  # Flow data: a matrix from the files' $SPILLOVER beside uncompensated counts is the usual case,
  # so it is said, to the console and to the app with the result, and the Apply goes ahead.
  expect_warning(applied <- robust_apply(sce, "counts"),
                 "'counts' is taken as uncompensated from its name alone, and metadata\\(sce\\)\\$spillover holds a spillover matrix")
  expect_match(applied$result$notes, "GateLabR cannot tell whether 'counts' was compensated with it already")
  # Stated as uncompensated: silent. Stated as compensated: refused.
  S4Vectors::metadata(sce)$gatelabr_assay_roles <- list(counts = "counts")
  expect_no_warning(robust_apply(sce, "counts"))
  S4Vectors::metadata(sce)$gatelabr_assay_roles <- list(counts = "compensated")
  expect_error(robust_apply(sce, "counts"), "'counts' is already compensated")
})

test_that("CATALYST's compcounts beside GateLab's compensated assay: each compensated once, neither compensated again", {
  sce <- host_compensation_sce()
  S4Vectors::metadata(sce)$instrument_type <- "flow"
  spill <- matrix(c(1, 0.1, 0.2, 1), nrow = 2, byrow = TRUE)
  compcounts <- SummarizedExperiment::assay(sce, "counts")
  compcounts[c("A", "B"), ] <- t(t(compcounts[c("A", "B"), ]) %*% solve(spill))
  SummarizedExperiment::assay(sce, "compcounts") <- compcounts
  applied <- robust_apply(sce, "counts")
  out <- applied$result$output_assay_id
  expect_identical(out, "gatelab_compensated")
  roles <- vapply(c("counts", "compcounts", out), GateLabR:::.gatelabr_assay_role, character(1), sce = applied$sce)
  expect_identical(unname(roles), c("counts", "compensated", "compensated"))
  # The same events, compensated once by either.
  expect_equal(unname(SummarizedExperiment::assay(applied$sce, out)[, 1:2]), unname(compcounts[, 1:2]), tolerance = 1e-12)
  expect_error(robust_apply(applied$sce, "compcounts"), "'compcounts' is already compensated")
  expect_error(robust_apply(applied$sce, out), paste0("'", out, "' is already compensated"))
})

test_that("adoption refuses a source that is itself compensated", {
  sce <- host_compensation_sce()
  SummarizedExperiment::assay(sce, "compcounts") <- SummarizedExperiment::assay(sce, "counts")
  SummarizedExperiment::assay(sce, "precomputed") <- SummarizedExperiment::assay(sce, "counts")
  S4Vectors::metadata(sce)$gatelabr_assay_coordinate_spaces <- list(precomputed = "linear", compcounts = "linear")
  adopt_from <- function(source) GateLabR:::.gatelabr_adopt_host_compensation(
    sce, dataset_id = "sce-test",
    profile_json = host_compensation_profile(solver_version = "r-external-precomputed-v1"),
    output_assay_id = "precomputed", expected_output_assay_revision = 0,
    targets = list(list(sampleId = "sample-0", sourceAssayId = source, expectedAssayRevision = 0,
                        activeLayer = "compensated")),
    sample_column = "sample_id"
  )
  expect_error(adopt_from("compcounts"), "the source assay 'compcounts' is itself compensated")
})
