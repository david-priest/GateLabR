# GateLabR's Apply, adoption guards and assay classification on the cases shared with GateLab's
# invariant harness (helper-compensation-shared.R): the values gated on, and the evidence named.

test_that("r-host-unit-flow: R's Apply gives the values GateLab gates on", {
  case <- shared_case("r-host-unit-flow")
  sce <- shared_sce(case)
  unit <- compensation_shared()$inputs$rHostUnit
  applied <- shared_apply(sce, shared_profile("flow-spillover", unit$channels, unit$matrix))
  got <- SummarizedExperiment::assay(applied$sce, applied$result$output_assay_id)
  expect_shared_values(got[c("A", "B"), ], shared_values(case$expected$gatesOn)[c("A", "B"), ], "r-host-unit-flow")
})

test_that("flow-m1-compensated: R's Apply of M1 gives GateLab's compensated values", {
  case <- shared_case("flow-m1-compensated")
  sce <- shared_sce(case)
  m1 <- compensation_shared()$inputs$flow$m1Matrix
  applied <- shared_apply(sce, shared_profile("flow-spillover", m1$channels, m1$matrix))
  got <- SummarizedExperiment::assay(applied$sce, applied$result$output_assay_id)
  expected <- shared_values(case$expected$gatesOn)
  expect_shared_values(got[rownames(expected), ], expected, "flow-m1-compensated")
  # The channels the matrix does not name are as stored.
  stored <- shared_values(case$input$stored)
  expect_identical(unname(got[c("FSC-A", "SSC-A", "FL5-A", "Time"), ]), unname(stored[c("FSC-A", "SSC-A", "FL5-A", "Time"), ]))
})

test_that("cytof-n1-nnls: R's NNLS gives the exact NNLS solution GateLab gates on", {
  case <- shared_case("cytof-n1-nnls")
  sce <- shared_sce(case)
  profile <- case$input$profile
  applied <- shared_apply(sce, shared_profile("cytof-spillover", profile$channels, profile$matrix))
  got <- SummarizedExperiment::assay(applied$sce, applied$result$output_assay_id)
  expected <- shared_values(case$expected$gatesOn)
  expect_shared_values(got[rownames(expected), ], expected, "cytof-n1-nnls")
})

test_that("hosted-flow-compcounts: compcounts is not compensated again, and the refusal names it", {
  case <- shared_case("hosted-flow-compcounts")
  sce <- shared_sce(case)
  m1 <- compensation_shared()$inputs$flow$m1Matrix
  expect_identical(GateLabR:::.gatelabr_assay_role("compcounts", sce), "compensated")
  refusal <- tryCatch(shared_apply(sce, shared_profile("flow-spillover", m1$channels, m1$matrix), source = "compcounts"),
                      error = conditionMessage)
  expect_type(refusal, "character")
  expect_names_evidence(refusal, case)
  # Its values are the ones GateLab gates on, compensated once.
  expected <- shared_values(case$expected$gatesOn)
  expect_shared_values(SummarizedExperiment::assay(sce, "compcounts")[rownames(expected), ], expected, "compcounts")
})

test_that("hosted-cytof-catalyst-in-place: an unstated counts with a stored matrix is refused, naming the evidence", {
  # GateLab asks before applying; GateLabR cannot ask, so it refuses until the role is stated
  # (David, 2026-12-16).
  case <- shared_case("hosted-cytof-catalyst-in-place")
  sce <- shared_sce(case)
  profile <- case$input$profile
  spill <- do.call(rbind, lapply(profile$matrix, function(row) as.numeric(unlist(row))))
  dimnames(spill) <- list(unlist(profile$channels), unlist(profile$channels))
  S4Vectors::metadata(sce)$spillover <- spill
  S4Vectors::metadata(sce)$cofactor <- 5
  refusal <- tryCatch(shared_apply(sce, shared_profile("cytof-spillover", profile$channels, profile$matrix)),
                      error = conditionMessage)
  expect_type(refusal, "character")
  expect_names_evidence(refusal, case)
  S4Vectors::metadata(sce)$gatelabr_assay_roles <- list(counts = "compensated")
  refusal <- tryCatch(shared_apply(sce, shared_profile("cytof-spillover", profile$channels, profile$matrix)),
                      error = conditionMessage)
  expect_match(refusal, "'counts' is already compensated")
  # Its counts are the values GateLab gates on: compensated once, as stored.
  expected <- shared_values(case$expected$gatesOn)
  expect_shared_values(SummarizedExperiment::assay(sce, "counts")[rownames(expected), ], expected, "counts")
})

test_that("hosted-exprs-beside-compensated: the launch names exprs as not compensated beside R's compensated assay", {
  case <- shared_case("hosted-exprs-beside-compensated")
  given <- stats::setNames(lapply(case$input$assays, function(assay) shared_values(assay$values)),
                           vapply(case$input$assays, `[[`, character(1), "id"))
  sce <- shared_sce(case, assays = given[c("counts", "exprs")])
  S4Vectors::metadata(sce)$cofactor <- 5
  profile <- shared_case("cytof-n1-nnls")$input$profile
  applied <- shared_apply(sce, shared_profile("cytof-spillover", profile$channels, profile$matrix))
  # R's compensated assay is the case's.
  expect_identical(applied$result$output_assay_id, "gatelab_compensated")
  got <- SummarizedExperiment::assay(applied$sce, "gatelab_compensated")
  expect_shared_values(got, given$gatelab_compensated[rownames(got), ], "gatelab_compensated")
  note <- GateLabR:::.gatelabr_assay_note(applied$sce)
  expect_names_evidence(note, case)
})

test_that("hosted-logcounts-asinh: an arcsinh logcounts is not taken for linear counts", {
  case <- shared_case("hosted-logcounts-asinh")
  sce <- shared_sce(case)
  expect_false(identical(GateLabR:::.gatelabr_assay_role("logcounts", sce), "counts"))
  expect_identical(GateLabR:::.gatelabr_assay_coordinate_space(sce, "logcounts"), "display")
  expect_true(GateLabR:::.gatelabr_assay_space_inferred(sce, "logcounts"))
})
