# Writing a portable GateLab workspace (.gatelab) from an object that carries one.
#
# The bundle is what GateLab's "Save Portable Copy…" writes: workspace.json, then one FCS file per
# sample at the sample's dataPath, in one ZIP. Each FCS file holds the values the app drew, the
# float32 values the host serves of the assay the gates were drawn on (a display assay put back to
# linear as the app puts it back, cofactor * sinh), in the object's event order. $PnN and $PnS are
# written so that the keys GateLab derives from them (resolveChannels; .gatelabr_fcs_channel_keys)
# are the object's channel ids, and the workspace is rewritten for a file: its own sample ids
# everywhere a sample is referred to, file names and data paths, without what only a hosted save
# carries. GateLabR evaluates no gate; whether the bundle selects the stored memberships is tested
# with GateLab's engine (tools/workspace-evaluate.ts).
#
# A sample bound to a compensated assay is written as GateLab recompensates it on opening: its FCS
# file holds the source (uncompensated) values, and the workspace turns compensation on with the
# matrix (flow: a matrix saved with the workspace and compensationOn, version 4) or the profile
# (CyTOF: a version 3 layer bound to the profile restated with GateLab's NNLS solver identity, no
# compensated values carried). Values GateLab's engine did not compute (R's solvers, or an assay
# computed elsewhere) are written so too, with a warning that GateLab's own solve can move an event
# across a gate edge.

#' Write a portable GateLab workspace from an object
#'
#' Writes the GateLab workspace an object carries, with its events as FCS files, as a portable
#' `.gatelab` file that the GateLab app opens with the same gates, hierarchies, tailored gates,
#' groups and scales, without the app being opened from R.
#'
#' The object is a `SingleCellExperiment` saved from the app ("Save to SCE", or an autosave), a
#' `SingleCellExperiment` from [gatelabReadWorkspace()], or a `GatingSet` saved from the app
#' ("Save to GatingSet"). Each sample becomes one FCS file holding the values the app drew: the
#' assay the workspace was drawn from (a display assay put back to linear as the app puts it back,
#' `cofactor * sinh(value)`), as the 32-bit floats the app received, in the object's event order;
#' on a `GatingSet`, each channel put back to linear through its inverse transform, compensated
#' where the object is. The cofactor must be the one the app drew the assay with, which the
#' workspace records for each sample: one that differs is refused, since the gates drawn on the
#' values would move, and one the object does not state (5 assumed) is warned about. A channel of
#' a display assay holding values no arcsinh of a count reaches (above 30), such as a linear Time
#' kept in the assay, is refused. `colData(sce)$gatelab_event_id` and other `colData` columns are
#' not written as channels. `$PnN` and `$PnS` are written so that GateLab names each channel by the
#' object's channel id; a marker that would rename a channel is left out of the file and kept as
#' the channel's label in the workspace, and a channel that cannot be named so stops the write and
#' is named.
#'
#' A sample bound to a compensated assay (an assay compensated in the app's Compensation tab, or
#' one adopted there, such as the `gatelab_compensated` assay [gatelabReadWorkspace()] makes) is
#' written as GateLab recompensates it when it opens the file: the FCS file holds the
#' uncompensated values the compensation was computed from, and the workspace turns compensation
#' on, on the layer the sample was saved on. For flow cytometry the matrix is saved with the
#' workspace (compensation on, version 4); for mass cytometry the sample is bound to the NNLS
#' profile, restated with GateLab's solver identity, and GateLab computes the layer on opening
#' (the compensated values are not carried). When the compensated values did not come from
#' GateLab's engine (R's solvers, or an assay computed outside GateLab), the file is written so
#' too, with a warning: GateLab's solve can put an event on a gate edge on the other side of it.
#' A flow sample the app compensated with the matrix stored in `metadata(sce)` (which development
#' builds of GateLabR sent the app on 15-16 October 2026, before 1.6.4) is written with that
#' matrix saved with the workspace (compensation on, version 4); an object that no longer carries
#' the matrix, or mass cytometry data, is refused, with the samples named. An object whose gates were drawn on a
#' compensated assay with no uncompensated assay bound to it is written as drawn, with
#' compensation off.
#' Its FCS files then carry the keyword `GATELABR_COMPENSATED_VALUES`, so that
#' [gatelabReadWorkspace()] states `counts` as compensated rather than taking the values for
#' uncompensated ones. Compensation turned on over an assay that is itself compensated is refused,
#' since GateLab would compensate it again on opening.
#' A `GatingSet` holds its values compensated in place, if at all, and is written as drawn,
#' with compensation off.
#'
#' The ZIP is written with the `zip` package when it is installed, else with [utils::zip()], which
#' needs a `zip` program on the system.
#'
#' @param x A `SingleCellExperiment` or a `GatingSet` carrying a GateLab workspace.
#' @param file Path of the `.gatelab` file to write.
#' @param overwrite Whether to replace an existing `file`.
#' @return `file`, invisibly.
#' @seealso [gatelabReadWorkspace()] to read a `.gatelab` file into R.
#' @export
gatelabWriteWorkspace <- function(x, file, overwrite = FALSE) {
  if (!is.character(file) || length(file) != 1L || is.na(file) || !nzchar(file)) {
    stop("file must be one path.", call. = FALSE)
  }
  if (file.exists(file) && !isTRUE(overwrite)) {
    stop("'", file, "' exists; pass overwrite = TRUE to replace it.", call. = FALSE)
  }
  prepared <- if (methods::is(x, "GatingSet")) {
    .gatelabr_prepare_gatingset_export(x)
  } else if (methods::is(x, "SingleCellExperiment")) {
    .gatelabr_prepare_sce_export(x)
  } else {
    stop("x must be a SingleCellExperiment or a GatingSet carrying a GateLab workspace.", call. = FALSE)
  }
  compensation <- if (methods::is(x, "GatingSet")) {
    .gatelabr_gatingset_compensation_for_file(x, prepared$parsed, prepared$labels)
  } else {
    .gatelabr_compensation_for_file(x, prepared$parsed, prepared$labels, prepared$assay)
  }

  naming <- .gatelabr_fcs_naming(prepared$channels)
  parsed <- .gatelabr_workspace_for_file(compensation$parsed, prepared$labels, attr(naming, "labels"))

  dir <- tempfile("gatelab-export-")
  dir.create(file.path(dir, "data"), recursive = TRUE)
  on.exit(unlink(dir, recursive = TRUE), add = TRUE)
  json <- .gatelabr_serialise_workspace(parsed)
  writeBin(charToRaw(enc2utf8(json)), file.path(dir, "workspace.json"))
  data_paths <- vapply(parsed$samples, `[[`, character(1), "dataPath")
  # Values of a compensated assay, written as drawn with compensation off: the files say so, so a
  # reader does not take them for uncompensated counts (gatelabReadWorkspace() states the role).
  keywords <- if (!is.null(prepared$assay) && identical(.gatelabr_assay_role(prepared$assay, x), "compensated")) {
    stats::setNames(list(paste0("compensated: the assay `", prepared$assay, "`, written as drawn, ",
                                "compensation off")), .gatelabr_compensated_values_fcs_keyword)
  } else NULL
  for (index in seq_along(data_paths)) {
    values <- prepared$values(index)
    .gatelabr_write_sample_fcs(
      values,
      naming,
      path = file.path(dir, data_paths[[index]]),
      file_name = parsed$samples[[index]]$fileName,
      keywords = keywords
    )
  }
  .gatelabr_zip_bundle(file, dir, c("workspace.json", data_paths))
  message(
    "GateLabR: wrote '", file, "': ", length(data_paths), " samples, ",
    format(sum(prepared$event_counts), big.mark = ","), " events and ", nrow(naming), " channels",
    if (!is.null(prepared$assay)) paste0(", from assay `", prepared$assay, "`") else "",
    if (length(attr(naming, "note"))) paste0(". ", attr(naming, "note")) else "",
    if (length(compensation$note)) paste0(". ", compensation$note) else "",
    if (length(compensation$compensated)) paste0(
      ". Compensation is on for ", paste0("'", compensation$compensated, "'", collapse = ", "),
      ", which GateLab recompensates on opening"
    ) else "",
    "."
  )
  if (length(compensation$not_gatelab)) {
    warning(
      "GateLabR: the compensated values of ",
      paste0("'", names(compensation$not_gatelab), "' (", compensation$not_gatelab, ")", collapse = ", "),
      " were not computed by GateLab's engine. The file is written with compensation on, so GateLab ",
      "compensates these samples again with its own solver when it opens them, and an event on a ",
      "gate edge may fall on the other side of it.",
      call. = FALSE
    )
  }
  invisible(file)
}

# The assay the app draws for a stored workspace (App.tsx, src/host/hostedSample.ts): the one the
# workspace names when it can be drawn, else the linear assay (the role-counts one, else the
# default when linear, else any linear one).
# What a launch would offer in the Compensation tab does not bear on the file, so the descriptor's
# notices about metadata(sce)'s matrix are not repeated here.
.gatelabr_workspace_drawn_assay <- function(sce, parsed) {
  descriptor <- withCallingHandlers(
    .gatelabr_sce_dataset_descriptor(
      sce,
      sample_partition = .gatelabr_sample_partition(sce, NULL, include_metadata = FALSE)
    ),
    warning = function(w) {
      if (grepl("is not offered for compensation: ", conditionMessage(w), fixed = TRUE)) {
        invokeRestart("muffleWarning")
      }
    }
  )
  assays <- descriptor$assays
  ids <- vapply(assays, `[[`, character(1), "id")
  spaces <- vapply(assays, `[[`, character(1), "coordinateSpace")
  roles <- vapply(assays, `[[`, character(1), "role")
  named <- .gatelabr_json_string(parsed$hostedAssayId)
  if (nzchar(named) && named %in% ids) {
    index <- match(named, ids)
    drawable <- identical(spaces[[index]], "linear") || is.numeric(assays[[index]]$displayCofactor)
    if (drawable) return(list(id = named, space = spaces[[index]], cofactor = assays[[index]]$displayCofactor))
  }
  linear <- which(spaces == "linear")
  if (!length(linear)) {
    stop("The object has no linear assay, and the workspace names no assay the app can draw.",
         call. = FALSE)
  }
  counts <- linear[roles[linear] == "counts"]
  default <- linear[ids[linear] == descriptor$defaultAssayId]
  index <- c(counts, default, linear)[[1]]
  list(id = ids[[index]], space = "linear", cofactor = NULL)
}

# Float32, as the host serves values to the app.
.gatelabr_float32 <- function(values) {
  readBin(writeBin(as.numeric(values), raw(), size = 4L), "double", size = 4L, n = length(values))
}

.gatelabr_prepare_sce_export <- function(sce) {
  record <- S4Vectors::metadata(sce)$gatelab_workspace
  canonical <- .gatelabr_canonical_workspace_record(sce)
  if (is.null(canonical)) {
    stop(
      if (!is.null(S4Vectors::metadata(sce)$gating_workspace)) {
        "The object carries only the GateLabR workspace of an earlier version. "
      } else {
        "The object carries no GateLab workspace. "
      },
      "Open it with launchGatingApp() and save, then write it.",
      call. = FALSE
    )
  }
  dataset_id <- if (is.list(record)) .gatelabr_json_string(record$dataset_id) else ""
  sample_column <- if (is.list(record)) record$sample_column else NULL
  if (!nzchar(dataset_id)) {
    stop("The object's GateLab workspace does not say which samples it was saved for; open it with ",
         "launchGatingApp() and save, then write it.", call. = FALSE)
  }
  validated <- tryCatch(
    .gatelabr_validate_canonical_workspace_json(
      sce, canonical$workspace_json, dataset_id = dataset_id, sample_column = sample_column
    ),
    error = function(cause) {
      stop("The object's GateLab workspace no longer describes it: ", conditionMessage(cause),
           " Open it with launchGatingApp() and save, then write it.", call. = FALSE)
    }
  )
  parsed <- validated$parsed
  partition <- .gatelabr_sample_partition(sce, sample_column)
  drawn <- .gatelabr_workspace_drawn_assay(sce, parsed)
  if (identical(drawn$space, "display")) drawn$cofactor <- .gatelabr_display_assay_cofactor(sce, drawn$id, parsed)
  descriptors <- .gatelabr_channel_descriptors(sce)
  channels <- data.frame(
    id = vapply(descriptors, `[[`, character(1), "id"),
    pnn = vapply(descriptors, function(channel) if (is.null(channel$pnn)) NA_character_ else channel$pnn, character(1)),
    pns = vapply(descriptors, function(channel) if (is.null(channel$pns)) NA_character_ else channel$pns, character(1)),
    stringsAsFactors = FALSE
  )
  values <- function(index) {
    rows <- partition$event_indices[[index]]
    path <- tempfile(fileext = ".f32")
    on.exit(unlink(path), add = TRUE)
    # The bytes the host serves the app for this sample and assay.
    .gatelabr_write_assay_payload(sce, drawn$id, path, rows)
    served <- readBin(path, "double", size = 4L, endian = "little", n = nrow(sce) * length(rows))
    matrix <- matrix(served, nrow = length(rows), ncol = nrow(sce))
    if (identical(drawn$space, "display")) matrix <- drawn$cofactor * sinh(matrix)
    matrix
  }
  list(
    parsed = parsed,
    labels = vapply(partition$samples, `[[`, character(1), "label"),
    channels = channels,
    values = values,
    event_counts = lengths(partition$event_indices),
    assay = drawn$id
  )
}

.gatelabr_prepare_gatingset_export <- function(gs) {
  .gatelabr_require_gatingset_support()
  record <- .gatelabr_gatingset_record(gs)
  if (is.null(record)) {
    stop("The GatingSet carries no GateLab workspace. Open it with launchGatingApp() and press ",
         "\"Save to GatingSet\", then write it.", call. = FALSE)
  }
  parsed <- tryCatch(
    jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE),
    error = function(cause) stop("The GatingSet's GateLab workspace is unreadable: ",
                                 conditionMessage(cause), call. = FALSE)
  )
  problem <- .gatelabr_workspace_file_problem(parsed)
  if (!is.null(problem)) stop("The GatingSet's GateLab workspace ", problem, call. = FALSE)
  samples <- flowWorkspace::sampleNames(gs)
  # Paired as the app pairs them (hostedSamples): by the id a GatingSet save gives a sample,
  # `<dataset id>:<sample name>`, else by file name, which a GatingSet from gatelabGatingSet()
  # carries from the SCE's sample labels.
  saved_ids <- vapply(parsed$samples, function(sample) .gatelabr_json_string(sample$sampleId), character(1))
  saved_names <- vapply(parsed$samples, function(sample) .gatelabr_json_string(sample$fileName), character(1))
  paired <- length(saved_ids) == length(samples) &&
    all(endsWith(saved_ids, paste0(":", samples)) | saved_names == samples)
  if (!paired) {
    stop("The GatingSet's GateLab workspace was saved for the samples ", paste(saved_names, collapse = ", "),
         " and the GatingSet holds ", paste(samples, collapse = ", "), "; open it with ",
         "launchGatingApp() and save, then write it.", call. = FALSE)
  }
  found <- .gatelabr_gatingset_channels(gs)
  channels <- data.frame(id = found$pnn, pnn = found$pnn,
                         pns = ifelse(nzchar(found$pns), found$pns, NA_character_),
                         stringsAsFactors = FALSE)
  counts <- .gatelabr_gatingset_event_counts(gs)
  values <- function(index) {
    path <- tempfile(fileext = ".f32")
    on.exit(unlink(path), add = TRUE)
    # The linear values the host serves the app: each channel through its inverse transform.
    .gatelabr_write_gatingset_assay_payload(gs, samples[[index]], channels$pnn, path)
    served <- readBin(path, "double", size = 4L, endian = "little", n = nrow(channels) * counts[[index]])
    matrix(served, nrow = counts[[index]], ncol = nrow(channels))
  }
  list(parsed = parsed, labels = samples, channels = channels, values = values,
       event_counts = unname(counts), assay = NULL)
}

# A GatingSet's workspace as a file holds it: compensation off. A GatingSet holds one set of values
# per sample, compensated in place by flowWorkspace when it is, which the app is served whatever
# layer a sample was saved on, and gatelabGatingSet() takes each sample's events from the layer it
# was gated on; either way the values written are those the gates were evaluated on. A version 3
# sample's layer is dropped (and the lineages of the profiles bound, which describe values no file
# holds), a version 2 or 4 sample's compensation turned off. Returns the workspace and a note.
.gatelabr_gatingset_compensation_for_file <- function(gs, parsed, labels) {
  stripped <- .gatelabr_workspace_without_compensation(parsed)
  note <- if (length(stripped$samples)) paste0(
    "Compensation is off in the file for ", paste0("'", labels[stripped$samples], "'", collapse = ", "),
    ", whose values are written as the GatingSet holds them",
    if (.gatelabr_gatingset_compensated(gs)) ", compensated in place" else ""
  ) else character(0)
  list(parsed = stripped$parsed, compensated = character(0), not_gatelab = character(0), note = note)
}

# The workspace with no sample compensated: each version 3 layer dropped (the sample on its
# original values) with the lineages of the profiles they were bound to, each version 2 or 4
# sample's compensationOn false. `samples` gives the positions of the samples that were.
.gatelabr_workspace_without_compensation <- function(parsed) {
  if (identical(as.integer(parsed$version), 3L)) {
    bound <- vapply(parsed$samples, function(sample) {
      is.list(sample$assay) && !is.null(sample$assay$compensatedLayer)
    }, logical(1))
    profiles <- vapply(parsed$samples[bound], function(sample) {
      .gatelabr_json_string(sample$assay$compensatedLayer$profileId)
    }, character(1))
    for (index in which(bound)) {
      parsed$samples[[index]]$assay$activeLayer <- "original"
      parsed$samples[[index]]$assay["compensatedLayer"] <- list(NULL)
    }
    if (is.list(parsed$compensation)) {
      parsed$compensation$lineages <- Filter(function(lineage) {
        ids <- vapply(lineage$records, function(record) .gatelabr_json_string(record$profileId), character(1))
        !any(ids %in% profiles)
      }, parsed$compensation$lineages)
    }
    return(list(parsed = parsed, samples = which(bound)))
  }
  on <- vapply(parsed$samples, function(sample) isTRUE(sample$compensationOn), logical(1))
  for (index in which(on)) parsed$samples[[index]]$compensationOn <- FALSE
  list(parsed = parsed, samples = which(on))
}

# The stored workspace with each compensated sample as GateLab recompensates it on opening a file.
# A version 3 sample bound to an application of the object (metadata(sce)$gatelabr_compensation)
# is written from the application's source assay, which must be the assay the files are written
# from. Flow: the workspace becomes version 4, each bound sample carrying its profile's matrix as
# a matrix saved with the workspace (externalSpillover) and compensationOn for the samples gated
# on it. CyTOF: version 3 is kept, each binding moved to the profile restated with GateLab's NNLS
# solver identity. A version 2 or 4 sample compensated without a matrix saved with the workspace
# (with the matrix of metadata(sce)) has that matrix saved with it. Returns the workspace, the labels of the samples
# written compensated and, named by label, how values not computed by GateLab's engine were made.
.gatelabr_compensation_for_file <- function(sce, parsed, labels, source_assay) {
  samples <- parsed$samples
  # Compensation on over values already compensated: GateLab would compensate them again on opening.
  if (!is.null(source_assay) && identical(.gatelabr_assay_role(source_assay, sce), "compensated")) {
    on <- vapply(samples, function(sample) {
      isTRUE(sample$compensationOn) || (is.list(sample$assay) && !is.null(sample$assay$compensatedLayer))
    }, logical(1))
    if (any(on)) {
      stop("The files would hold the assay `", source_assay, "`, which is compensated (its role is ",
           "\"compensated\"), and the workspace compensates ", paste0("'", labels[on], "'", collapse = ", "),
           " on opening, so GateLab would compensate them twice. Draw the uncompensated assay in ",
           "the app and save, then write the object.", call. = FALSE)
    }
  }
  if (!identical(as.integer(parsed$version), 3L)) {
    legacy <- vapply(samples, function(sample) {
      isTRUE(sample$compensationOn) && is.null(sample$externalSpillover)
    }, logical(1))
    if (any(legacy)) parsed <- .gatelabr_metadata_spillover_for_file(sce, parsed, labels, legacy)
    on <- vapply(parsed$samples, function(sample) isTRUE(sample$compensationOn), logical(1))
    return(list(parsed = parsed, compensated = labels[on], not_gatelab = character(0)))
  }
  bound <- which(vapply(samples, function(sample) {
    is.list(sample$assay) && !is.null(sample$assay$compensatedLayer)
  }, logical(1)))
  if (!length(bound)) return(list(parsed = parsed, compensated = character(0), not_gatelab = character(0)))

  state <- .gatelabr_compensation_state(sce)
  profiles <- list()
  not_gatelab <- character(0)
  for (index in bound) {
    binding <- samples[[index]]$assay$compensatedLayer
    sample_id <- paste0("sample-", index - 1L)
    application <- Filter(function(candidate) {
      identical(candidate$profile_id, binding$profileId) && sample_id %in% candidate$target_sample_ids &&
        candidate$output_assay_id %in% SummarizedExperiment::assayNames(sce)
    }, state$applications)
    if (length(application) != 1L) {
      stop("The workspace binds '", labels[[index]], "' to a compensated assay that is not current in ",
           "the object. Open it with launchGatingApp() and save, then write it.", call. = FALSE)
    }
    application <- application[[1]]
    profile <- jsonlite::fromJSON(application$profile_json, simplifyVector = FALSE)
    if (!identical(profile$profileHash, binding$profileHash)) {
      stop("The compensation profile of '", labels[[index]], "' no longer matches its assay. Open the ",
           "object with launchGatingApp() and save, then write it.", call. = FALSE)
    }
    if (!identical(application$source_assay_id, source_assay)) {
      stop("'", labels[[index]], "' is compensated from the assay `", application$source_assay_id,
           "`, and the files would be written from `", source_assay, "`.", call. = FALSE)
    }
    from_gatelab <- identical(application$execution, "adopted-existing-assay") &&
      identical(profile$provenance$estimationSoftware$name, "GateLab")
    if (!from_gatelab) {
      not_gatelab[[labels[[index]]]] <- if (identical(application$execution, "adopted-existing-assay")) {
        paste0("the assay `", application$output_assay_id, "`, computed outside GateLab")
      } else {
        paste0("computed in R, solver ", profile$scientific$solverVersion)
      }
    }
    profiles[[index]] <- profile
  }
  kinds <- unique(vapply(profiles[bound], function(profile) profile$scientific$kind, character(1)))
  if (length(kinds) != 1L) {
    stop("The workspace compensates samples with flow and mass cytometry profiles at once.", call. = FALSE)
  }
  active <- vapply(samples, function(sample) {
    is.list(sample$assay) && identical(sample$assay$activeLayer, "compensated")
  }, logical(1))

  if (identical(kinds, "flow-spillover")) {
    for (index in seq_along(samples)) {
      sample <- samples[[index]]
      sample$assay <- NULL
      sample$compensationOn <- index %in% bound && active[[index]]
      if (index %in% bound) {
        matrix <- profiles[[index]]$scientific$matrix
        sources <- vapply(matrix$sourceChannels, .gatelabr_json_string, character(1))
        receivers <- vapply(matrix$receiverChannels, .gatelabr_json_string, character(1))
        rows <- lapply(matrix$matrix, function(row) as.double(unlist(row)))
        order <- match(sources, receivers)
        if (length(sources) != length(receivers) || anyNA(order)) {
          stop("The compensation matrix of '", labels[[index]], "' is not square over one set of ",
               "channels.", call. = FALSE)
        }
        sample$externalSpillover <- list(
          label = .gatelabr_json_string(profiles[[index]]$name),
          channels = as.list(sources),
          matrix = lapply(rows, function(row) as.list(row[order]))
        )
      }
      samples[[index]] <- sample
    }
    parsed$samples <- samples
    parsed$compensation <- NULL
    features <- unique(c(vapply(parsed$requiredFeatures, .gatelabr_json_string, character(1)),
                         "external-spillover"))
    parsed$version <- 4L
    parsed$requiredFeatures <- as.list(features)
  } else {
    restated <- list()
    for (index in bound) {
      profile <- profiles[[index]]
      if (is.null(restated[[profile$profileId]])) restated[[profile$profileId]] <- .gatelabr_gatelab_nnls_profile(profile)
      record <- restated[[profile$profileId]]
      binding <- samples[[index]]$assay$compensatedLayer
      binding$profileId <- record$profileId
      binding$profileHash <- record$profileHash
      samples[[index]]$assay$compensatedLayer <- binding
    }
    parsed$samples <- samples
    replaced <- names(restated)
    kept <- Filter(function(lineage) {
      ids <- vapply(lineage$records, function(record) .gatelabr_json_string(record$profileId), character(1))
      !any(ids %in% replaced)
    }, parsed$compensation$lineages)
    parsed$compensation$lineages <- c(kept, lapply(unname(restated), function(record) {
      list(baselineProfileId = record$profileId, records = list(record))
    }))
  }
  list(parsed = parsed, compensated = labels[intersect(bound, which(active))], not_gatelab = not_gatelab)
}

# A version 2 or 4 flow workspace whose samples the app compensated with no matrix saved with the
# workspace: the matrix was metadata(sce)'s, which a launch before 2da83ef sent the app on flow
# data (the descriptor's compensationMatrix), and the app installed as every hosted sample's own
# spillover (host/hostedSample.ts), resolved to physical channel names as
# .gatelabr_sce_compensation_matrix() resolves it. Written as each sample's matrix saved with the
# workspace, with compensationOn as saved: version 4, as the app writes a workspace whose samples
# carry one. No such matrix in the object, or one on data other than flow, is refused.
.gatelabr_metadata_spillover_for_file <- function(sce, parsed, labels, legacy) {
  named <- paste0("'", labels[legacy], "'", collapse = ", ")
  instrument <- .gatelabr_sce_instrument(sce)
  if (!identical(instrument, "flow")) {
    stop("The workspace compensates ", named, " with no matrix saved with it, on ",
         if (is.null(instrument) || !nzchar(instrument)) "data whose instrument is not set" else paste(instrument, "data"),
         ": the app takes such a matrix from metadata(sce) on flow data only. Apply the matrix in the ",
         "app's Compensation tab and save, then write the object.", call. = FALSE)
  }
  matrix <- .gatelabr_sce_compensation_matrix(sce, .gatelabr_channel_descriptors(sce), "flow",
                                               for_file = "the workspace")
  if (is.null(matrix)) {
    stop("The workspace compensates ", named, " with the spillover matrix the app was sent from ",
         "metadata(sce), and the object no longer carries one (metadata(sce)$spillover). Put the ",
         "matrix back, or apply it in the app's Compensation tab and save, then write the object.",
         call. = FALSE)
  }
  sources <- as.character(matrix$sourceChannels)
  receivers <- as.character(matrix$receiverChannels)
  order <- match(sources, receivers)
  if (length(sources) != length(receivers) || anyNA(order)) {
    stop(matrix$name, " is not square over one set of channels, so the app did not compensate ",
         named, " with it.", call. = FALSE)
  }
  spillover <- list(
    label = matrix$name,
    channels = as.list(sources),
    matrix = lapply(matrix$matrix, function(row) as.list(as.double(row)[order]))
  )
  parsed$samples <- lapply(parsed$samples, function(sample) {
    if (is.null(sample$externalSpillover)) sample$externalSpillover <- spillover
    sample
  })
  features <- unique(c(vapply(parsed$requiredFeatures, .gatelabr_json_string, character(1)),
                       "external-spillover"))
  parsed$version <- 4L
  parsed$requiredFeatures <- as.list(features)
  parsed
}

# A CyTOF NNLS profile restated as GateLab's own, so that GateLab computes its layer on opening: the
# matrix, included channels and solver settings as they are, the solver identity GateLab's
# (coordinate-descent-qr-v1), a new baseline record whose id is derived from its hash, and the
# provenance an adoption added left out.
.gatelabr_gatelab_nnls_profile <- function(profile) {
  scientific <- profile$scientific
  scientific$solverVersion <- "coordinate-descent-qr-v1"
  matrix_hash <- .gatelabr_comp_matrix_hash(.gatelabr_comp_matrix_record(scientific))
  profile_hash <- .gatelabr_comp_profile_hash(scientific, matrix_hash)
  id <- paste0("gatelab-", substr(sub("^sha256:", "", profile_hash), 1L, 32L))
  provenance <- profile$provenance
  if (is.list(provenance) && identical(provenance$estimationMethod, "External precomputed assay")) {
    provenance$estimationMethod <- NULL
    provenance$estimationSoftware <- NULL
    provenance$applicabilityNote <- NULL
    if (!length(provenance)) provenance <- NULL
  }
  record <- profile
  record$recordType <- "baseline"
  record$profileId <- id
  record$scientific <- scientific
  record$matrixHash <- matrix_hash
  record$profileHash <- profile_hash
  record["provenance"] <- list(provenance)
  record$baselineProfileId <- id
  record$baselineMatrixHash <- matrix_hash
  record$baselineProfileHash <- profile_hash
  record["parentProfileId"] <- list(NULL)
  record["revisionReason"] <- list(NULL)
  record
}

# $PnN and $PnS for each channel, so that GateLab names it by its id: the object's own $PnN and
# $PnS where those already give the ids, else $PnS set to the id wherever the id is not $PnN. A
# marker left out is returned in `labels`, by id, for the workspace to keep as the channel's label.
.gatelabr_fcs_naming <- function(channels) {
  pnn <- ifelse(is.na(channels$pnn) | !nzchar(trimws(channels$pnn)), channels$id, channels$pnn)
  if (anyDuplicated(pnn)) {
    stop("The channels ", paste0("'", unique(pnn[duplicated(pnn)]), "'", collapse = ", "),
         " share a $PnN, which one FCS file cannot hold.", call. = FALSE)
  }
  keys_of <- function(pns) .gatelabr_fcs_channel_keys(pnn, pns)
  as_written <- channels$pns
  keys <- keys_of(as_written)
  pns <- as_written
  if (!identical(nrow(keys), nrow(channels)) || !identical(keys$key, channels$id)) {
    pns <- ifelse(channels$id == pnn, NA_character_, channels$id)
    keys <- keys_of(pns)
  }
  if (!identical(nrow(keys), nrow(channels)) || !identical(keys$key, channels$id)) {
    read_as <- rep("(left out)", nrow(channels))
    read_as[keys$index] <- keys$key
    wrong <- read_as != channels$id
    stop(
      "GateLab would not name these channels by the object's ids if they were written as FCS ",
      "parameters: ", paste0("'", channels$id[wrong], "' (read as '", read_as[wrong], "')", collapse = ", "),
      ". Rename the rows (rownames) or set rowData pnn so that each channel is named by its marker ",
      "or its parameter name, then save the workspace again in the app.",
      call. = FALSE
    )
  }
  dropped <- !is.na(as_written) & nzchar(trimws(as_written)) & (is.na(pns) | pns != as_written)
  labels <- stats::setNames(trimws(as_written[dropped]), channels$id[dropped])
  naming <- data.frame(id = channels$id, pnn = pnn, pns = pns, stringsAsFactors = FALSE)
  structure(naming, labels = labels,
            note = if (length(labels)) paste0(
              "The marker", if (length(labels) > 1L) "s " else " ",
              paste0("'", labels, "'", collapse = ", "),
              if (length(labels) > 1L) " were" else " was",
              " written as the channel label in the workspace, not as $PnS, which GateLab would ",
              "name the channel by"
            ) else character(0))
}

# A v4 UUID from text, so that one workspace always gets the same ids.
.gatelabr_text_uuid <- function(text) {
  hex <- digest::digest(text, algo = "sha256", serialize = FALSE)
  chars <- strsplit(substr(hex, 1L, 32L), "")[[1]]
  chars[[13]] <- "4"
  chars[[17]] <- c("8", "9", "a", "b")[[(strtoi(chars[[17]], 16L) %% 4L) + 1L]]
  paste0(paste(chars[1:8], collapse = ""), "-", paste(chars[9:12], collapse = ""), "-",
         paste(chars[13:16], collapse = ""), "-", paste(chars[17:20], collapse = ""), "-",
         paste(chars[21:32], collapse = ""))
}

# The stored workspace as a portable file holds it: a sample id of its own for every sample,
# wherever the workspace refers to the sample (its record, a file's tailored copy of the tree, a
# file's axis ranges, a figure's selection), each sample's file name and its place in the bundle,
# and the channel labels for markers left out of the files. What only a hosted save carries (the
# assay drawn, the channel transforms R keeps on the rows) is left out.
.gatelabr_workspace_for_file <- function(parsed, labels, marker_labels) {
  samples <- parsed$samples
  old <- vapply(samples, function(sample) .gatelabr_json_string(sample$sampleId), character(1))
  seed <- paste(.gatelabr_json_string(parsed$workspaceId), .gatelabr_json_string(parsed$savedAt), sep = "\r")
  new <- vapply(seq_along(samples), function(index) {
    .gatelabr_text_uuid(paste(seed, index, labels[[index]], sep = "\r"))
  }, character(1))
  mapping <- stats::setNames(new[nzchar(old)], old[nzchar(old)])
  clash <- intersect(names(mapping), .gatelabr_workspace_gating_ids(parsed))
  if (length(clash)) {
    stop("The workspace uses ", paste0("'", clash, "'", collapse = ", "),
         " both as a sample id and as a gate, population, hierarchy or group id.", call. = FALSE)
  }
  if (length(mapping)) parsed <- .gatelabr_replace_json_strings(parsed, mapping)

  file_names <- ifelse(grepl("\\.fcs$", labels, ignore.case = TRUE), labels, paste0(labels, ".fcs"))
  file_names <- make.unique(file_names, sep = "_")
  for (index in seq_along(samples)) {
    sample <- parsed$samples[[index]]
    sample$sampleId <- new[[index]]
    sample$fileName <- file_names[[index]]
    # As GateLab names a sample's place in a bundle (workspaceRecords.ts sampleDataPath).
    sample$dataPath <- paste0("data/", index - 1L, "_", gsub("[^A-Za-z0-9._-]", "_", file_names[[index]]))
    sample$identity <- NULL
    if (length(marker_labels)) {
      own <- if (is.list(sample$labels)) sample$labels else stats::setNames(list(), character(0))
      for (id in setdiff(names(marker_labels), names(own))) own[[id]] <- marker_labels[[id]]
      sample$labels <- own
    }
    parsed$samples[[index]] <- sample
  }
  parsed$hostedAssayId <- NULL
  parsed$hostedChannelTransforms <- NULL
  parsed
}

# The cofactor a display (arcsinh) assay is put back to linear with, cofactor * sinh(value), as the
# app put it back when it drew the assay. Checked against what the values and the workspace say:
# - a channel holding values above 30 is not arcsinh (the app refuses such an assay: sinh of it
#   overflows), typically a linear channel such as Time kept in the assay, and is refused by name;
# - the app records the cofactor it drew with as each sample's cytofCofactor (host/hostedSample.ts);
#   one that differs from R's means the gates drawn on the values would move, and is refused;
# - a cofactor the object does not state (5 assumed) is warned about.
.gatelabr_display_assay_cofactor <- function(sce, assay, parsed) {
  values <- SummarizedExperiment::assay(sce, assay)
  largest <- apply(abs(as.matrix(values)), 1L, function(row) suppressWarnings(max(row[is.finite(row)], 0)))
  linear <- names(largest)[largest > 30]
  if (length(linear)) {
    stop("The assay `", assay, "` is in arcsinh (display) units, and its channel",
         if (length(linear) > 1L) "s " else " ", paste0("'", linear, "'", collapse = ", "),
         " hold", if (length(linear) == 1L) "s" else "", " values up to ",
         format(max(largest[linear]), big.mark = ",", digits = 6), ", which no arcsinh of a count ",
         "reaches: a linear channel kept in the assay would be put back to linear twice. Write the ",
         "object from its linear assay, or take the channel out of `", assay, "`.", call. = FALSE)
  }
  cofactor <- .gatelabr_display_cofactor(sce)
  recorded <- vapply(parsed$samples, function(sample) {
    value <- suppressWarnings(as.numeric(sample$cytofCofactor))
    if (length(value) == 1L && is.finite(value)) value else NA_real_
  }, numeric(1))
  differing <- which(!is.na(recorded) & abs(recorded - cofactor$cofactor) > 1e-9 * cofactor$cofactor)
  if (length(differing)) {
    names_of <- vapply(parsed$samples[differing], function(sample) .gatelabr_json_string(sample$fileName), character(1))
    stop("The assay `", assay, "` is put back to linear as cofactor * sinh(value) with cofactor ",
         cofactor$cofactor, if (cofactor$stated) " (metadata(sce)$cofactor)" else " (assumed: the object states none)",
         ", and the workspace records the app drew ", paste0("'", names_of, "' at ", recorded[differing], collapse = ", "),
         ": the gates drawn on it would move. Set metadata(sce)$cofactor to the cofactor the values were ",
         "made with.", call. = FALSE)
  }
  if (!cofactor$stated) {
    warning("The assay `", assay, "` is put back to linear as cofactor * sinh(value) with cofactor 5, ",
            "assumed: the object states none (metadata(sce)$cofactor)",
            if (any(!is.na(recorded))) ", though the workspace records the app drew at 5 too" else
              ", and the workspace records none",
            ". If the values were made with another cofactor, set metadata(sce)$cofactor.", call. = FALSE)
  }
  cofactor$cofactor
}

# One sample as an FCS 3.1 file: float32, $PnN and $PnS as `naming` gives them, and the file's
# name as $FIL and its identifier, so the same object writes the same keywords.
.gatelabr_write_sample_fcs <- function(values, naming, path, file_name, keywords = NULL) {
  colnames(values) <- naming$pnn
  frame <- flowCore::flowFrame(values)
  # flowFrame() gives every parameter its name as description, which write.FCS writes as $PnS.
  parameters <- flowCore::parameters(frame)
  parameters$desc <- naming$pns
  flowCore::parameters(frame) <- parameters
  flowCore::identifier(frame) <- file_name
  flowCore::keyword(frame)[["$FIL"]] <- file_name
  for (key in names(keywords)) flowCore::keyword(frame)[[key]] <- keywords[[key]]
  # flowFrame() names a temporary file as FILENAME and ORIGINALGUID; neither belongs in the file.
  frame@description[c("FILENAME", "ORIGINALGUID", "transformation")] <- NULL
  flowCore::write.FCS(frame, path)
  invisible(path)
}

.gatelabr_zip_bundle <- function(file, dir, entries) {
  # Absolute: both writers run from `dir`.
  if (!dir.exists(dirname(file))) stop("The folder '", dirname(file), "' does not exist.", call. = FALSE)
  target <- file.path(normalizePath(dirname(file)), basename(file))
  if (file.exists(target)) unlink(target)
  if (requireNamespace("zip", quietly = TRUE)) {
    zip::zip(target, files = entries, root = dir, mode = "mirror")
  } else if (nzchar(Sys.which("zip"))) {
    old <- setwd(dir)
    on.exit(setwd(old), add = TRUE)
    status <- utils::zip(target, files = entries, flags = "-q -X")
    if (!identical(as.integer(status), 0L)) stop("zip failed writing '", file, "'.", call. = FALSE)
  } else {
    stop("Writing a .gatelab file needs the zip package (install.packages(\"zip\")) or a zip ",
         "program on the system.", call. = FALSE)
  }
  invisible(file)
}
