# Workspace files and display assays on the cases shared with GateLab's invariant harness
# (helper-compensation-shared.R): files stated compensated are never compensated again, and a
# display assay goes back to linear at the cofactor GateLab recorded.

# A shared FCS case as the file GateLab would read: the stored values, the channels as named, the
# case's keywords.
shared_fcs <- function(case) {
  stored <- shared_values(case$input$stored)
  channels <- case$input$channels
  names <- vapply(channels, `[[`, character(1), "name")
  values <- t(stored[names, , drop = FALSE])
  frame <- flowCore::flowFrame(values)
  parameters <- flowCore::parameters(frame)
  parameters$desc <- vapply(channels, function(channel) if (nzchar(channel$desc)) channel$desc else NA_character_, character(1))
  flowCore::parameters(frame) <- parameters
  for (key in names(case$input$keywords)) flowCore::keyword(frame)[[key]] <- case$input$keywords[[key]]
  frame@description[c("FILENAME", "ORIGINALGUID", "transformation")] <- NULL
  path <- tempfile(fileext = ".fcs")
  flowCore::write.FCS(frame, path)
  path
}

for (name in c("fcs-gatelab-assay-compensated", "fcs-gatelabr-compensated-values")) {
  test_that(paste0(name, ": a file stated compensated is read as compensated, never compensated again"), {
    case <- shared_case(name)
    path <- shared_fcs(case)
    source <- list(parsed = list(samples = list(list(fileName = "D1.fcs", dataPath = "data/D1.fcs",
                                                     instrumentMode = "flow", metadata = list(sample_id = "D1")))),
                   paths = path)
    built <- GateLabR:::.gatelabr_workspace_sce(source)
    expect_true(nzchar(built$compensated_values[[1]]))
    # Compensation on over them (CI-3, C-D4): refused, naming the keyword.
    refusal <- tryCatch(GateLabR:::.gatelabr_mark_compensated_files(built$sce, built$compensated_values, c(D1.fcs = TRUE)),
                        error = conditionMessage)
    expect_type(refusal, "character")
    expect_names_evidence(refusal, case)
    # Read as they are: counts stated compensated, holding the values GateLab gates on.
    sce <- suppressMessages(GateLabR:::.gatelabr_mark_compensated_files(built$sce, built$compensated_values, c(D1.fcs = FALSE)))
    expect_identical(GateLabR:::.gatelabr_assay_role("counts", sce), "compensated")
    expected <- shared_values(case$expected$gatesOn)
    rows <- match(rownames(expected), SummarizedExperiment::rowData(sce)$pnn)
    expect_shared_values(SummarizedExperiment::assay(sce, "counts")[rows, ], expected, name)
  })
}

test_that("hosted-flow-compcounts: compensation on over the drawn compcounts is refused on write, naming it", {
  case <- shared_case("hosted-flow-compcounts")
  sce <- shared_sce(case)
  parsed <- list(version = 2L, samples = list(list(fileName = "one", compensationOn = TRUE)))
  refusal <- tryCatch(GateLabR:::.gatelabr_compensation_for_file(sce, parsed, "one", "compcounts"), error = conditionMessage)
  expect_type(refusal, "character")
  expect_names_evidence(refusal, case)
})

test_that("hosted-exprs-cofactor-5: exprs goes back to linear at the recorded cofactor 5, once", {
  case <- shared_case("hosted-exprs-cofactor-5")
  sce <- shared_sce(case)
  S4Vectors::metadata(sce)$cofactor <- 5
  parsed <- list(samples = list(list(fileName = "one", cytofCofactor = case$input$cytofCofactor)))
  expect_no_warning(cofactor <- GateLabR:::.gatelabr_display_assay_cofactor(sce, "exprs", parsed))
  expect_identical(cofactor, 5)
  # Drawn as stored: the values GateLab gates on are exprs itself; back to linear, the counts.
  expected <- shared_values(case$expected$gatesOn)
  exprs <- SummarizedExperiment::assay(sce, "exprs")
  expect_shared_values(exprs[rownames(expected), ], expected, "exprs as stored")
  counts <- SummarizedExperiment::assay(sce, "counts")
  expect_lte(max(abs(cofactor * sinh(exprs) - counts) / pmax(1, abs(counts))), 1e-5)
  # A different cofactor recorded: refused.
  parsed$samples[[1]]$cytofCofactor <- 10
  expect_error(GateLabR:::.gatelabr_display_assay_cofactor(sce, "exprs", parsed), "the gates drawn on it would move")
})

test_that("hosted-display-above-30: a display assay holding values no arcsinh reaches is refused, naming it", {
  case <- shared_case("hosted-display-above-30")
  sce <- shared_sce(case)
  S4Vectors::metadata(sce)$cofactor <- 5
  refusal <- tryCatch(GateLabR:::.gatelabr_display_assay_cofactor(sce, "exprs", list(samples = list())), error = conditionMessage)
  expect_type(refusal, "character")
  expect_names_evidence(refusal, case)
})
