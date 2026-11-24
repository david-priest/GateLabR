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
#' where the object is. `colData(sce)$gatelab_event_id` and other `colData` columns are not written
#' as channels. `$PnN` and `$PnS` are written so that GateLab names each channel by the object's
#' channel id; a marker that would rename a channel is left out of the file and kept as the
#' channel's label in the workspace, and a channel that cannot be named so stops the write and is
#' named.
#'
#' The values the gates were drawn on are written as they are, with compensation off in the
#' written workspace: an assay compensated in R, or a `GatingSet` compensated in place, opens
#' compensated. A workspace in which the app itself compensates a sample (a matrix applied in the
#' app's Compensation tab, kept as a compensated layer) is refused, with the samples named.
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
  .gatelabr_refuse_app_compensation(prepared$parsed, prepared$labels)

  naming <- .gatelabr_fcs_naming(prepared$channels)
  parsed <- .gatelabr_workspace_for_file(prepared$parsed, prepared$labels, attr(naming, "labels"))

  dir <- tempfile("gatelab-export-")
  dir.create(file.path(dir, "data"), recursive = TRUE)
  on.exit(unlink(dir, recursive = TRUE), add = TRUE)
  json <- .gatelabr_serialise_workspace(parsed)
  writeBin(charToRaw(enc2utf8(json)), file.path(dir, "workspace.json"))
  data_paths <- vapply(parsed$samples, `[[`, character(1), "dataPath")
  for (index in seq_along(data_paths)) {
    values <- prepared$values(index)
    .gatelabr_write_sample_fcs(
      values,
      naming,
      path = file.path(dir, data_paths[[index]]),
      file_name = parsed$samples[[index]]$fileName
    )
  }
  .gatelabr_zip_bundle(file, dir, c("workspace.json", data_paths))
  message(
    "GateLabR: wrote '", file, "': ", length(data_paths), " samples, ",
    format(sum(prepared$event_counts), big.mark = ","), " events and ", nrow(naming), " channels",
    if (!is.null(prepared$assay)) paste0(", from assay `", prepared$assay, "`") else "",
    if (length(attr(naming, "note"))) paste0(". ", attr(naming, "note")) else "",
    "."
  )
  invisible(file)
}

# The assay the app draws for a stored workspace (App.tsx, src/host/hostedSample.ts): the one the
# workspace names when it can be drawn, else the linear assay (the role-counts one, else the
# default when linear, else any linear one).
.gatelabr_workspace_drawn_assay <- function(sce, parsed) {
  descriptor <- .gatelabr_sce_dataset_descriptor(
    sce,
    sample_partition = .gatelabr_sample_partition(sce, NULL, include_metadata = FALSE)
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

# A workspace in which the app compensates a sample: a version 3 compensated layer, or
# compensation turned on. The layer's values are the app's (or R's solver's) and are not what the
# FCS file holds; writing them would need the bundle's assay manifest, which is GateLab's to write.
.gatelabr_refuse_app_compensation <- function(parsed, labels) {
  compensated <- character(0)
  for (index in seq_along(parsed$samples)) {
    sample <- parsed$samples[[index]]
    on <- if (identical(as.integer(parsed$version), 3L)) {
      is.list(sample$assay) && !is.null(sample$assay$compensatedLayer)
    } else {
      isTRUE(sample$compensationOn)
    }
    if (on) compensated <- c(compensated, labels[[index]])
  }
  if (length(compensated)) {
    stop(
      "The app compensates ", length(compensated), if (length(compensated) == 1L) " sample" else " samples",
      " in this workspace (", paste0("'", compensated, "'", collapse = ", "), "), with a matrix ",
      "applied in its Compensation tab. gatelabWriteWorkspace() writes the values the gates were ",
      "drawn on and does not yet write a compensated layer; save a portable copy from the GateLab ",
      "app, or compensate the assay in R and gate it uncompensated in the app.",
      call. = FALSE
    )
  }
  invisible(TRUE)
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

# One sample as an FCS 3.1 file: float32, $PnN and $PnS as `naming` gives them, and the file's
# name as $FIL and its identifier, so the same object writes the same keywords.
.gatelabr_write_sample_fcs <- function(values, naming, path, file_name) {
  colnames(values) <- naming$pnn
  frame <- flowCore::flowFrame(values)
  # flowFrame() gives every parameter its name as description, which write.FCS writes as $PnS.
  parameters <- flowCore::parameters(frame)
  parameters$desc <- naming$pns
  flowCore::parameters(frame) <- parameters
  flowCore::identifier(frame) <- file_name
  flowCore::keyword(frame)[["$FIL"]] <- file_name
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
