# gatelabReadWorkspace(): a standalone GateLab workspace read into a SingleCellExperiment that the
# embedded core opens with the same gates, hierarchies and samples. The fixtures and their oracle
# are GateLab's own (tools/workspace-fixtures.ts); helper-workspace-io.R holds the shared helpers.

test_that("the channel keys are the ones GateLab's resolveChannels gives each synthetic file", {
  for (case in workspace_io_oracle()$channelKeys) {
    pnn <- vapply(case$channels, function(channel) channel$pnn, character(1))
    pns <- vapply(case$channels, function(channel) if (is.null(channel$pns)) NA_character_ else channel$pns, character(1))
    feature <- vapply(case$channels, function(channel) if (is.null(channel$feature)) NA_character_ else channel$feature, character(1))
    keys <- GateLabR:::.gatelabr_fcs_channel_keys(pnn, pns, feature)
    expect_identical(attr(keys, "instrument"), case$instrument, label = case$name)
    expect_identical(keys$key, vapply(case$keys, `[[`, character(1), "key"), label = case$name)
    expect_identical(keys$index, vapply(case$keys, function(key) as.integer(key$column), integer(1)), label = case$name)
  }
})

test_that("a portable workspace becomes an SCE of the values and channels GateLab reads", {
  evaluated <- workspace_io_oracle()$workspaces$portable
  sce <- suppressMessages(gatelabReadWorkspace(workspace_io_fixture("portable.gatelab")))
  expect_s4_class(sce, "SingleCellExperiment")
  expect_identical(SummarizedExperiment::assayNames(sce), "counts")

  keys <- vapply(evaluated$samples[[1]]$columns, `[[`, character(1), "key")
  expect_identical(rownames(sce), keys)
  rd <- SummarizedExperiment::rowData(sce)
  expect_identical(rd$pnn, vapply(evaluated$samples[[1]]$columns, `[[`, character(1), "pnn"))
  expect_identical(rd$pns[[3]], "CD3")
  expect_true(is.na(rd$pns[[1]]))

  # Every value, in file order, sample after sample, as GateLab decoded it.
  expected <- do.call(cbind, lapply(evaluated$samples, function(sample) {
    do.call(rbind, lapply(sample$values, unlist))
  }))
  storage.mode(expected) <- "double"
  expect_identical(unname(SummarizedExperiment::assay(sce, "counts")), unname(expected))

  cd <- SummarizedExperiment::colData(sce)
  expect_identical(unique(cd$sample_id), c("D1", "D2", "D3"))
  expect_identical(unique(cd$file_name), c("D1.fcs", "D2.fcs", "D3.fcs"))
  expect_identical(as.vector(table(cd$sample_id)), c(240L, 240L, 240L))
  expect_identical(unique(cd$condition), c("control", "treated"))
  expect_identical(S4Vectors::metadata(sce)$instrument_type, "flow")
  expect_identical(GateLabR:::.gatelabr_sce_instrument(sce), "flow")
})

test_that("the stored workspace opens in the embedded core with its gates, tailoring, group and scales", {
  source <- workspace_json_of(workspace_io_fixture("portable.gatelab"))
  sce <- suppressMessages(gatelabReadWorkspace(workspace_io_fixture("portable.gatelab")))
  # Launched under another name than the import's, as a user's object will be.
  restored <- restore_in_embedded_core(sce, dataset_id = "sce-imported_object")
  expect_null(restored$error)
  expect_identical(restored$instrument, "flow")
  ws <- restored$workspace

  # The same gates in every tree, by what selects events.
  expect_identical(names(ws$gating$gates), names(source$gating$gates))
  for (gate_id in names(source$gating$gates)) {
    expect_equal(
      workspace_gate_selecting_fields(ws$gating$gates[[gate_id]]),
      workspace_gate_selecting_fields(source$gating$gates[[gate_id]]),
      tolerance = 0, label = paste0("gate ", gate_id)
    )
  }
  source_trees <- stats::setNames(source$gating$stored_hierarchies,
                                  vapply(source$gating$stored_hierarchies, `[[`, character(1), "id"))
  restored_trees <- stats::setNames(ws$gating$stored_hierarchies,
                                    vapply(ws$gating$stored_hierarchies, `[[`, character(1), "id"))
  expect_setequal(names(restored_trees), names(source_trees))
  for (tree in names(source_trees)) {
    for (gate_id in names(source_trees[[tree]]$gates)) {
      expect_equal(
        workspace_gate_selecting_fields(restored_trees[[tree]]$gates[[gate_id]]),
        workspace_gate_selecting_fields(source_trees[[tree]]$gates[[gate_id]]),
        tolerance = 0, label = paste0(tree, " gate ", gate_id)
      )
    }
  }

  # Each sample paired with its own record: the object's sample ids under the launch name, its own
  # tree, group and metadata.
  ids <- paste0("sce-imported_object:sample-", 0:2)
  expect_identical(vapply(ws$samples, `[[`, character(1), "sampleId"), ids)
  expect_identical(vapply(ws$samples, function(s) s$metadata$sample_id, character(1)), c("D1", "D2", "D3"))
  expect_identical(vapply(ws$samples, function(s) if (is.null(s$hierarchyId)) "" else s$hierarchyId, character(1)),
                   c("", "tree-d2", "tree-d3"))
  expect_identical(ws$samples[[3]]$groupId, "group-treated")
  expect_identical(ws$samples[[1]]$labels$CD3, "CD3 (label)")

  # Every reference to a sample names the object's sample: a file's tailored tree and its axis ranges.
  owners <- vapply(ws$gating$hierarchies, function(h) if (is.null(h$owner_sample_id)) "" else h$owner_sample_id, character(1))
  names(owners) <- vapply(ws$gating$hierarchies, `[[`, character(1), "id")
  expect_identical(owners[["tree-d2"]], ids[[2]])
  expect_identical(owners[["tree-d3"]], ids[[3]])
  expect_identical(restored_trees[["tree-d2"]]$owner_sample_id, ids[[2]])
  expect_setequal(names(ws$scales$perSampleGlobalScales), ids)
  expect_identical(ws$scales$perSampleGlobalScales[[ids[[3]]]][["SSC-A"]], list(0L, 220000L))
  expect_false(grepl("0a6f2c1e-", jsonlite::toJSON(ws, auto_unbox = TRUE), fixed = TRUE))
})

test_that("a linked workspace finds its FCS files by name and recorded acquisition", {
  fcs_dir <- linked_fcs_dir()
  portable <- suppressMessages(gatelabReadWorkspace(workspace_io_fixture("portable.gatelab")))
  linked <- suppressMessages(gatelabReadWorkspace(
    workspace_io_fixture("linked.gatelab"),
    fcs_dir = fcs_dir
  ))
  expect_identical(SummarizedExperiment::assay(linked), SummarizedExperiment::assay(portable))
  # A save that brings memberships gives each event an id whose offset is drawn per save
  # (.gatelabr_event_id_offset), so that two objects never share ids: the two imports differ there
  # by design, and agree in everything else.
  event_id <- GateLabR:::.gatelabr_event_id_column
  without_ids <- function(sce) {
    cd <- SummarizedExperiment::colData(sce)
    cd[, setdiff(colnames(cd), event_id), drop = FALSE]
  }
  expect_identical(without_ids(linked), without_ids(portable))
  expect_identical(event_id %in% colnames(SummarizedExperiment::colData(linked)),
                   event_id %in% colnames(SummarizedExperiment::colData(portable)))
  if (event_id %in% colnames(SummarizedExperiment::colData(linked))) {
    for (sce in list(linked, portable)) {
      ids <- SummarizedExperiment::colData(sce)[[event_id]]
      expect_false(anyNA(ids))
      expect_false(anyDuplicated(ids) > 0L)
      expect_true(all(ids %% 2 == 1))
      expect_true(all(diff(ids) == GateLabR:::.gatelabr_event_id_stride))
    }
    expect_length(intersect(SummarizedExperiment::colData(linked)[[event_id]],
                            SummarizedExperiment::colData(portable)[[event_id]]), 0L)
    expect_identical(gatelabPopulations(linked), gatelabPopulations(portable))
  }
  expect_identical(
    S4Vectors::metadata(linked)$gatelab_workspace$workspace_json,
    S4Vectors::metadata(portable)$gatelab_workspace$workspace_json
  )

  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("linked.gatelab")),
    "linked workspace.*fcs_dir"
  )
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("portable.gatelab"), fcs_dir = fcs_dir),
    "carries its own FCS files"
  )

  # D2.fcs replaced by D1's file of that name: the recorded begin and end times contradict it.
  swapped <- tempfile("swapped-fcs-")
  dir.create(swapped)
  file.copy(file.path(fcs_dir, "D1.fcs"), file.path(swapped, "D1.fcs"))
  file.copy(file.path(fcs_dir, "D1.fcs"), file.path(swapped, "D2.fcs"))
  file.copy(file.path(fcs_dir, "D3.fcs"), file.path(swapped, "D3.fcs"))
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("linked.gatelab"), fcs_dir = swapped),
    "D2.fcs: every file of that name records another acquisition.*\\$BTIM 10:10:00"
  )
  unlink(file.path(swapped, "D2.fcs"))
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("linked.gatelab"), fcs_dir = swapped),
    "D2.fcs: not in"
  )
})

test_that("a workspace naming a channel the files lack is refused by name", {
  dir <- tempfile("absent-channel-")
  dir.create(dir)
  text <- GateLabR:::.gatelabr_read_text(workspace_io_fixture("linked.gatelab"))
  text <- sub('"x_channel": "CD3"', '"x_channel": "CD5"', text, fixed = TRUE)
  text <- sub('"CD3": "CD3 (label)"', '"CD7": "CD3 (label)"', text, fixed = TRUE)
  path <- file.path(dir, "absent.gatelab")
  writeLines(text, path, useBytes = TRUE)
  message <- tryCatch(
    gatelabReadWorkspace(path, fcs_dir = linked_fcs_dir()),
    error = conditionMessage
  )
  expect_match(message, "names channels the FCS files, read as GateLab reads them, do not have", fixed = TRUE)
  expect_match(message, "CD5 (gate 'CD3_positive')", fixed = TRUE)
  expect_match(message, "CD7 (the channel labels of 'D1.fcs')", fixed = TRUE)
})

test_that("a compensated workspace is refused, naming the samples, when GateLab cannot compensate it", {
  # No evaluator (no core that can, or no Node.js): GateLabR does not compute the values itself.
  testthat::local_mocked_bindings(
    .gatelabr_evaluator_bundle = function() tempfile(fileext = ".js"),
    .package = "GateLabR"
  )
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("compensated-spillover.gatelab")),
    paste0("compensates 2 samples \\('D1.fcs', 'D2.fcs'\\).*never with a solver of its own.*",
           "cannot evaluate a workspace outside the app.*Install Node.js")
  )
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("compensated-cytof-linked.gatelab"),
                         fcs_dir = linked_fcs_dir("cytof.gatelab")),
    "compensates 2 samples \\('C1.fcs', 'C2.fcs'\\)"
  )
})

test_that("a core that evaluates but hands over no compensated values is refused, naming the samples", {
  testthat::skip_if_not(nzchar(Sys.which("node")), "node is needed to run an evaluator")
  # The flow oracle has the compensated workspace's samples, panel and event counts, and nothing
  # compensated: a core that predates the compensatedColumns option answers so.
  bundle <- fake_evaluator_bundle("portable")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("compensated-spillover.gatelab")),
    "compensates 2 samples \\('D1.fcs', 'D2.fcs'\\).*did not hand over the compensated values"
  )
})

test_that("a workspace GateLab cannot compensate is refused with GateLab's reason", {
  bundle <- compensating_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with the compensatedColumns option (set GATELABR_EVALUATOR_BUNDLE)")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  # D2 saved compensated, and its file carries no matrix to compensate it with.
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("compensated.gatelab")),
    "compensates 1 sample \\('D2.fcs'\\).*refused to evaluate it.*compensation could not be turned on"
  )
})

test_that("a compensated workspace keeps GateLab's compensated values beside the file's", {
  bundle <- compensating_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with the compensatedColumns option (set GATELABR_EVALUATOR_BUNDLE)")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  oracle <- workspace_io_compensated_oracle()$workspaces
  for (case in compensated_workspace_cases()) {
    expected <- oracle[[case$name]]
    sce <- suppressMessages(read_compensated_case(case))
    label <- case$name
    expect_identical(SummarizedExperiment::assayNames(sce), c("counts", "gatelab_compensated"), label = label)
    counts <- SummarizedExperiment::assay(sce, "counts", withDimnames = FALSE)
    compensated <- SummarizedExperiment::assay(sce, "gatelab_compensated", withDimnames = FALSE)
    sample_of_event <- match(SummarizedExperiment::colData(sce)$sample_id, unique(SummarizedExperiment::colData(sce)$sample_id))
    active <- character(0)
    handed <- character(0)
    for (index in seq_along(expected$evaluation$samples)) {
      described <- expected$evaluation$samples[[index]]
      events <- which(sample_of_event == index)
      file <- described$compensatedColumns
      if (is.null(file)) {
        # Not compensated: the file's values in both assays.
        expect_identical(compensated[, events], counts[, events], label = paste(label, index))
        next
      }
      handed <- c(handed, paste0("sample-", index - 1L))
      if (isTRUE(file$active)) active <- c(active, paste0("sample-", index - 1L))
      rows <- match(vapply(file$columns, `[[`, character(1), "key"), rownames(sce))
      values <- expected$values[[file$path]]
      for (k in seq_along(rows)) {
        expect_identical(compensated[rows[[k]], events], as.numeric(unlist(values[[k]])),
                         label = paste(label, index, file$columns[[k]]$key))
      }
      # Only the channels the matrix compensates differ from the file's values.
      expect_identical(compensated[-rows, events], counts[-rows, events], label = paste(label, index))
      expect_false(identical(compensated[rows, events], counts[rows, events]), label = paste(label, index))
    }

    # The assay is adopted as an existing compensated assay, with the profile GateLab restated.
    md <- S4Vectors::metadata(sce)
    expect_identical(md$gatelabr_assay_roles$gatelab_compensated, "compensated", label = label)
    applications <- md$gatelabr_compensation$applications
    expect_length(applications, 1L)
    application <- applications[[1]]
    expect_identical(application$execution, "adopted-existing-assay", label = label)
    expect_identical(application$source_assay_id, "counts")
    expect_identical(application$output_assay_id, "gatelab_compensated")
    expect_identical(sort(application$target_sample_ids), sort(handed), label = label)
    expect_identical(sort(application$active_sample_ids), sort(active), label = label)
    profile <- jsonlite::fromJSON(application$profile_json, simplifyVector = FALSE)
    expect_identical(profile$scientific$solverVersion, "r-external-precomputed-v1", label = label)

    # The stored workspace is version 3, each compensated sample bound to that profile, and opens in
    # the embedded core against the object's samples.
    stored <- jsonlite::fromJSON(md$gatelab_workspace$workspace_json, simplifyVector = FALSE)
    expect_identical(as.integer(stored$version), 3L, label = label)
    bound <- vapply(stored$samples, function(s) !is.null(s$assay$compensatedLayer), logical(1))
    expect_identical(which(bound) - 1L, sort(match(handed, paste0("sample-", seq_along(bound) - 1L))) - 1L, label = label)
    for (s in stored$samples[bound]) expect_identical(s$assay$compensatedLayer$profileId, profile$profileId)
    restored <- restore_in_embedded_core(sce)
    expect_null(restored$error, label = label)
    # GateLabR's readers of the saved layers find them on the assay the workspace names.
    expect_identical(stored$hostedAssayId, "counts", label = label)
    layers <- GateLabR:::.gatelabr_strategy_compensated_layers(
      sce, stored, "counts", SummarizedExperiment::colData(sce)$sample_id, rep(TRUE, ncol(sce)))
    expect_identical(sort(unlist(lapply(layers, `[[`, "events"))),
                     which(sample_of_event %in% (match(active, paste0("sample-", seq_along(expected$evaluation$samples) - 1L)))),
                     label = label)

    # The memberships are GateLab's, on those values.
    populations <- gatelabPopulations(sce)
    own <- oracle_own_tree_memberships(expected)
    for (name in names(own)) {
      expect_identical(unname(populations[, name]), own[[name]], label = paste(label, name))
    }
  }
})

test_that("without an evaluator the object carries the workspace and says to press Save to SCE", {
  testthat::local_mocked_bindings(
    .gatelabr_evaluator_bundle = function() tempfile(fileext = ".js"),
    .package = "GateLabR"
  )
  expect_message(
    sce <- gatelabReadWorkspace(workspace_io_fixture("portable.gatelab")),
    "without memberships: the embedded GateLab core cannot evaluate.*Save to SCE"
  )
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  expect_identical(record$reason, "autosave")
  expect_null(record$memberships)
  expect_error(gatelabPopulations(sce), "Save to SCE")
  expect_error(
    suppressMessages(gatelabReadWorkspace(workspace_io_fixture("portable.gatelab"), as = "GatingSet")),
    "A GatingSet is built from the memberships.*Save to SCE"
  )
})

test_that("an evaluator's memberships are stored as Save to SCE stores them", {
  testthat::skip_if_not(nzchar(Sys.which("node")), "node is needed to run an evaluator")
  bundle <- fake_evaluator_bundle("portable")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  sce <- gatelabReadWorkspace(workspace_io_fixture("portable.gatelab"))
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  expect_identical(record$reason, "explicit")
  expect_false(is.null(record$memberships))

  expected <- oracle_own_tree_memberships(workspace_io_oracle()$workspaces$portable)
  populations <- gatelabPopulations(sce)
  expect_setequal(colnames(populations), names(expected))
  for (name in names(expected)) {
    expect_identical(unname(populations[, name]), expected[[name]], label = name)
  }
  # D2 is gated under its own copy and D3 under its group's: their counts differ from the tree's.
  counts <- tapply(populations[, "Cells"], SummarizedExperiment::colData(sce)$sample_id, sum)
  expect_identical(as.vector(counts), c(179L, 189L, 181L))
})

test_that("an evaluator that reads other channels than the import stops it", {
  testthat::skip_if_not(nzchar(Sys.which("node")), "node is needed to run an evaluator")
  bundle <- fake_evaluator_bundle("cytof")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  expect_error(
    gatelabReadWorkspace(workspace_io_fixture("portable.gatelab")),
    "does not describe the workspace's samples|GateLab gives"
  )
})

test_that("an evaluation of sample records without ids, or of restated channels, is read as GateLab means it", {
  testthat::skip_if_not(nzchar(Sys.which("node")), "node is needed to run an evaluator")
  # A record without an id: the evaluation names its masks `sample-<n>`, counted from 1.
  bundle <- fake_evaluator_bundle("portable", edit = c(
    "  const ids = result.samples.map((s) => s.sampleId);",
    "  result.memberships.populations.forEach((p) => p.sampleMasks.forEach((m) => {",
    "    m.sampleId = `sample-${ids.indexOf(m.sampleId) + 1}`;",
    "  }));",
    "  result.samples.forEach((s) => { delete s.sampleId; });"
  ))
  sce <- testthat::with_mocked_bindings(
    suppressMessages(gatelabReadWorkspace(workspace_io_fixture("portable.gatelab"))),
    .gatelabr_evaluator_bundle = function() bundle,
    .package = "GateLabR"
  )
  expected <- oracle_own_tree_memberships(workspace_io_oracle()$workspaces$portable)
  expect_identical(unname(gatelabPopulations(sce)[, "Cells"]), expected$Cells)

  # Gates GateLab restates when it opens the workspace: their memberships are not the stored gates'.
  bundle <- fake_evaluator_bundle("portable", edit = '  result.channelKeyRemap = { "CD8": "CD8 (FL3-A)" };')
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  expect_error(gatelabReadWorkspace(workspace_io_fixture("portable.gatelab")),
               "'CD8' is now 'CD8 \\(FL3-A\\)'.*does not yet")
})

test_that("with GateLab's own evaluator the memberships are GateLab's, event by event", {
  bundle <- real_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with evaluateWorkspaceArchive (set GATELABR_EVALUATOR_BUNDLE)")
  testthat::skip_if_not(nzchar(Sys.which("node")), "node is needed to run the evaluator")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  for (case in list(
    list(name = "portable", sce = gatelabReadWorkspace(workspace_io_fixture("portable.gatelab"))),
    list(name = "linked", sce = gatelabReadWorkspace(workspace_io_fixture("linked.gatelab"),
                                                     fcs_dir = linked_fcs_dir()))
  )) {
    expected <- oracle_own_tree_memberships(workspace_io_oracle()$workspaces$portable)
    populations <- gatelabPopulations(case$sce)
    for (name in names(expected)) {
      expect_identical(unname(populations[, name]), expected[[name]], label = paste(case$name, name))
    }
  }
  cytof <- gatelabReadWorkspace(workspace_io_fixture("cytof.gatelab"))
  expected <- oracle_own_tree_memberships(workspace_io_oracle()$workspaces$cytof)
  expect_identical(unname(gatelabPopulations(cytof)[, "Intact"]), expected$Intact)
})

test_that("a GatingSet is built from the evaluated memberships", {
  testthat::skip_if_not_installed("flowWorkspace")
  testthat::skip_if_not(nzchar(Sys.which("node")), "node is needed to run an evaluator")
  bundle <- fake_evaluator_bundle("portable")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  gs <- suppressWarnings(suppressMessages(
    gatelabReadWorkspace(workspace_io_fixture("portable.gatelab"), as = "GatingSet")
  ))
  expect_s4_class(gs, "GatingSet")
  expect_identical(flowWorkspace::sampleNames(gs), c("D1", "D2", "D3"))
  expected <- oracle_own_tree_memberships(workspace_io_oracle()$workspaces$portable)
  populations <- gatelabPopulations(gs)
  for (name in c("Cells", "CD3_positive", "Debris")) {
    expect_identical(unname(populations[, name]), expected[[name]], label = name)
  }
})

test_that("a mass cytometry workspace keeps its instrument, cofactors and display-space gates", {
  sce <- suppressMessages(gatelabReadWorkspace(workspace_io_fixture("cytof.gatelab")))
  evaluated <- workspace_io_oracle()$workspaces$cytof
  expect_identical(rownames(sce), vapply(evaluated$samples[[1]]$columns, `[[`, character(1), "key"))
  expect_identical(S4Vectors::metadata(sce)$instrument_type, "cytof")
  restored <- restore_in_embedded_core(sce)
  expect_null(restored$error)
  expect_identical(restored$instrument, "cytof")
  expect_identical(restored$gatingSpace, "display")
  expect_identical(vapply(restored$workspace$samples, function(s) s$cytofCofactor, numeric(1)), c(5, 10))
})

test_that("a stored workspace's sample ids are restated under the name the object is launched as", {
  json <- paste0(
    '{"samples":[{"sampleId":"sce-a:sample-0"},{"sampleId":"sce-a:sample-10"}],',
    '"hierarchies":[{"owner_sample_id":"sce-a:sample-10"}],"note":"sce-a:sample-0 in text",',
    '"other":"sce-ab:sample-1","scales":{"sce-a:sample-0":{}}}'
  )
  restated <- GateLabR:::.gatelabr_restate_hosted_sample_ids(json, "sce-a", "sce-b")
  expect_identical(restated, paste0(
    '{"samples":[{"sampleId":"sce-b:sample-0"},{"sampleId":"sce-b:sample-10"}],',
    '"hierarchies":[{"owner_sample_id":"sce-b:sample-10"}],"note":"sce-a:sample-0 in text",',
    '"other":"sce-ab:sample-1","scales":{"sce-b:sample-0":{}}}'
  ))
  expect_identical(GateLabR:::.gatelabr_restate_hosted_sample_ids(json, "sce-a", "sce-a"), json)
  expect_identical(GateLabR:::.gatelabr_restate_hosted_sample_ids(json, NULL, "sce-b"), json)
})

test_that("the strategy plot and gatelabGatingSet() take the compensated values of samples gated on them", {
  bundle <- compensating_evaluator_bundle()
  testthat::skip_if(is.null(bundle), "no GateLab core with the compensatedColumns option (set GATELABR_EVALUATOR_BUNDLE)")
  testthat::local_mocked_bindings(.gatelabr_evaluator_bundle = function() bundle, .package = "GateLabR")
  sce <- suppressMessages(gatelabReadWorkspace(workspace_io_fixture("compensated-spillover.gatelab")))
  # The workspace names the assay the app draws, `counts`, on which D1 and D2 carry a compensated
  # layer (`gatelab_compensated`); D3 is drawn on `counts` itself.
  stored <- jsonlite::fromJSON(S4Vectors::metadata(sce)$gatelab_workspace$workspace_json, simplifyVector = FALSE)
  expect_identical(stored$hostedAssayId, "counts")
  expect_identical(vapply(stored$samples, function(s) s$assay$activeLayer, character(1)),
                   c("compensated", "compensated", "original"))
  sample_id <- SummarizedExperiment::colData(sce)$sample_id
  populations <- gatelabPopulations(sce)
  # D1's CD3_positive holds 33 events on the compensated values and 67 on the uncompensated ones
  # (compensated-oracle.json and oracle.json).
  expect_identical(sum(populations[sample_id == "D1", "CD3_positive"]), 33L)

  # The strategy plot draws each event from the layer its sample was gated on. A named
  # population's count on the plot comes from the stored memberships, so the check is on the
  # coordinates the plot draws and on the gate evaluated on them. The display transforms are given
  # as a save from the app records them, which an import has not had: the CD3 gate's own snapshot
  # for CD3 and CD4, and scatter linear.
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  snapshot <- Filter(function(g) identical(g$name, "CD3_positive"), parsed$gating$gates)[[1]]$transforms
  parsed$hostedChannelTransforms <- c(snapshot, list(`FSC-A` = list(kind = "identity"), `SSC-A` = list(kind = "identity")))
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(parsed)
  S4Vectors::metadata(sce)$gatelab_workspace <- record
  gating <- GateLabR:::.gatelabr_strategy_gating(sce)
  expect_identical(gating$assay, "counts")
  gate <- Filter(function(g) identical(g$name, "CD3_positive"), gating$gates)[[1]]
  ids <- vapply(GateLabR:::.gatelabr_channel_descriptors(sce), `[[`, character(1), "id")
  in_cells <- populations[, "Cells"] > 0
  drawn <- GateLabR:::.gatelabr_strategy_coordinates(sce, gating, "counts", sample_id)
  # Each sample's own outline of the gate, as the plot resolves it: D3 follows the treated group's
  # narrower copy.
  population <- Filter(function(p) identical(p$name, "CD3_positive"), gating$populations)[[1]]
  gate_hit <- function(coordinates) {
    variants <- GateLabR:::.gatelabr_strategy_sample_gates(sce, gating, coordinates, sample_id, rep(TRUE, ncol(sce)))(
      list(gate = gate, population = population$id, include = TRUE))
    Reduce(`|`, lapply(variants, function(v) GateLabR:::.gatelabr_strategy_gate_membership(v$gate, coordinates) & v$events))
  }
  hit <- gate_hit(drawn)
  for (sample in c("D1", "D2", "D3")) {
    own <- sample_id == sample
    layer <- if (sample == "D3") "counts" else "gatelab_compensated"
    for (channel in c(gate$x_channel, gate$y_channel))
      expect_equal(drawn$stored(channel)[own], unname(SummarizedExperiment::assay(sce, layer)[match(channel, ids), own]),
                   label = paste(sample, channel))
    expect_identical(sum(hit & in_cells & own), sum(populations[own, "CD3_positive"]), label = sample)
  }
  # The same gate on the uncompensated values holds 67 of D1's events: the layer is what moves it.
  flat <- GateLabR:::.gatelabr_strategy_coordinates(sce, gating, "counts", sample_id, use_saved_layers = FALSE)
  expect_identical(sum(gate_hit(flat) & in_cells & sample_id == "D1"), 67L)
  # gatelabStrategyPlot() takes the saved layers on the assay the workspace names, `counts`, and
  # says so when another assay is drawn in its place.
  expect_no_warning(gatelabStrategyPlot(sce, "CD3_positive", samples = c("D1", "D3"), max_events = 0))
  expect_warning(gatelabStrategyPlot(sce, "CD3_positive", samples = c("D1", "D3"), assay = "gatelab_compensated", max_events = 0),
                 "saved compensated layers of D1 on 'counts' are not used")

  # Without the drawn assay named, as an import was before the fix, gatelabGatingSet() took D1's
  # uncompensated values (below).
  unnamed <- sce
  bare <- parsed
  bare$hostedAssayId <- NULL
  record$workspace_json <- GateLabR:::.gatelabr_serialise_workspace(bare)
  S4Vectors::metadata(unnamed)$gatelab_workspace <- record

  # gatelabGatingSet(): each sample's events from the layer it was gated on.
  testthat::skip_if_not_installed("flowWorkspace")
  gs <- suppressWarnings(suppressMessages(gatelabGatingSet(sce, sample_column = "sample_id")))
  rows <- c("CD3", "CD4", "CD8 (FL3-A)", "CD8 (FL4-A)")
  for (sample in c("D1", "D2", "D3")) {
    frame <- flowWorkspace::gh_pop_get_data(gs[[sample]], "root", inverse.transform = TRUE)
    held <- t(flowCore::exprs(frame)[, match(rows, rownames(sce)), drop = FALSE])
    gated <- SummarizedExperiment::assay(sce, if (sample == "D3") "counts" else "gatelab_compensated")
    expect_equal(unname(held), unname(gated[rows, sample_id == sample]), tolerance = 1e-5, label = sample)
  }
  # Without the drawn assay named, D1's frame held its uncompensated values.
  gs <- suppressWarnings(suppressMessages(gatelabGatingSet(unnamed, sample_column = "sample_id")))
  frame <- flowWorkspace::gh_pop_get_data(gs[["D1"]], "root", inverse.transform = TRUE)
  held <- t(flowCore::exprs(frame)[, match(rows, rownames(sce)), drop = FALSE])
  expect_equal(unname(held), unname(SummarizedExperiment::assay(sce, "counts")[rows, sample_id == "D1"]), tolerance = 1e-5)
})
