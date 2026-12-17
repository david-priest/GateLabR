# Binary dataset bridge for the shared GateLab TypeScript UI.
#
# The browser must not receive multi-million-event SCE assays as Shiny JSON.
# GateLabR instead supplies a compact JSON descriptor plus channel-major binary
# payloads that become Float32Array views in GateLab.

.gatelabr_dataset_contract_version <- 1L
.gatelabr_workspace_contract_version <- 1L
.gatelabr_coldata_contract_version <- 1L
.gatelabr_rowdata_contract_version <- 1L

# A workspace R writes for the host is written with 17 significant digits, which name every double
# exactly. jsonlite's digits = NA writes 15, which moved a number GateLab reads from a file needing
# 16 or 17, and wrote GateLab's unbounded edge, the largest double, as 1.79769313486232e+308: above
# the largest double, so R and JavaScript both read it as infinite and GateLab refused the gate.
.gatelabr_workspace_json_digits <- I(17)

.gatelabr_canonical_workspace_record <- function(sce) {
  canonical <- S4Vectors::metadata(sce)$gatelab_workspace
  if (is.null(canonical)) return(NULL)

  if (is.list(canonical) &&
      identical(canonical$format, "gatelab-sce-workspace") &&
      identical(as.integer(canonical$version), 1L) &&
      is.character(canonical$workspace_json) &&
      length(canonical$workspace_json) == 1L &&
      !is.na(canonical$workspace_json) &&
      nzchar(canonical$workspace_json)) {
    revision <- suppressWarnings(as.integer(canonical$revision))
    if (length(revision) != 1L || is.na(revision) || revision < 0L) revision <- 0L
    return(list(
      workspace_json = canonical$workspace_json,
      revision = revision
    ))
  }

  workspace_json <- if (is.character(canonical) &&
      length(canonical) == 1L && !is.na(canonical) && nzchar(canonical)) {
    canonical
  } else {
    jsonlite::toJSON(
      canonical,
      auto_unbox = TRUE,
      null = "null",
      na = "null",
      dataframe = "rows",
      matrix = "rowmajor",
      POSIXt = "ISO8601",
      digits = .gatelabr_workspace_json_digits
    )
  }
  list(workspace_json = as.character(workspace_json), revision = 0L)
}

# A hosted sample's id is `<dataset id>:sample-<n>`, and the dataset id is the name the object is
# launched under. The app pairs a saved sample with the object's by that id, then by its label, so
# an object launched under another name than the one it was saved under still opens; but a file's
# tailored copy of the tree, its axis ranges and a figure's selection name the sample by the old
# id, and were left naming no sample. The saved ids are restated under the current dataset id. Each
# is replaced as a whole JSON string, so nothing else in the workspace can match.
.gatelabr_restate_hosted_sample_ids <- function(workspace_json, from, to) {
  if (!is.character(from) || length(from) != 1L || is.na(from) || !nzchar(from) ||
      identical(from, to)) {
    return(workspace_json)
  }
  pattern <- paste0('"', gsub("([][{}()+*^$|\\\\?.])", "\\\\\\1", from), ":(sample-[0-9]+)\"")
  gsub(pattern, paste0('"', to, ':\\1"'), workspace_json, perl = TRUE)
}

.gatelabr_host_workspace_envelope <- function(
    sce,
    dataset_id = "gatelabr-sce") {
  md <- S4Vectors::metadata(sce)
  canonical <- .gatelabr_canonical_workspace_record(sce)
  legacy <- md$gating_workspace

  if (!is.null(canonical)) {
    source_format <- "gatelab-workspace"
    workspace_json <- .gatelabr_restate_hosted_sample_ids(
      canonical$workspace_json,
      from = if (is.list(md$gatelab_workspace)) md$gatelab_workspace$dataset_id else NULL,
      to = dataset_id
    )
    revision <- canonical$revision
  } else if (!is.null(legacy)) {
    source_format <- "gatelabr-legacy"
    workspace <- tryCatch(
      {
        normalized <- .gatelabr_normalize_workspace_graph(legacy)
        .gatelabr_validate_workspace_graph(normalized)
        normalized
      },
      error = function(cause) {
        warning(
          conditionMessage(cause),
          "; loading the SCE data without its saved GateLabR workspace.",
          call. = FALSE
        )
        NULL
      }
    )
    revision <- 0L
  } else {
    return(NULL)
  }

  if (is.null(canonical)) {
    if (is.null(workspace)) return(NULL)
    workspace_json <- jsonlite::toJSON(
        workspace,
        auto_unbox = TRUE,
        null = "null",
        na = "null",
        dataframe = "rows",
        matrix = "rowmajor",
        POSIXt = "ISO8601",
        digits = .gatelabr_workspace_json_digits
      )
  }

  list(
    contractVersion = .gatelabr_workspace_contract_version,
    datasetId = dataset_id,
    sourceFormat = source_format,
    revision = revision,
    workspaceJson = as.character(workspace_json)
  )
}

.gatelabr_first_rowdata_field <- function(sce, candidates) {
  # optional = TRUE keeps each column's name as it is. By default the conversion makes names
  # syntactic, so "$pnn" and "$pns" became "X.pnn" and "X.pns" and were never found.
  rd <- as.data.frame(SummarizedExperiment::rowData(sce), optional = TRUE)
  if (ncol(rd) == 0L) return(NULL)
  lowered <- tolower(colnames(rd))
  for (candidate in candidates) {
    hit <- match(tolower(candidate), lowered)
    if (!is.na(hit)) return(as.character(rd[[hit]]))
  }
  NULL
}

.gatelabr_channel_descriptors <- function(sce) {
  transforms <- .gatelabr_rowdata_transforms(sce)
  labels <- rownames(sce)
  if (is.null(labels)) labels <- rep("", nrow(sce))
  labels <- as.character(labels)
  missing_label <- is.na(labels) | !nzchar(labels)
  labels[missing_label] <- paste0("Channel ", which(missing_label))

  ids <- make.unique(labels, sep = "__")
  pnn <- .gatelabr_first_rowdata_field(
    sce,
    c("gatelabr_pnn", "pnn", "$pnn", "fcs_pnn", "channel_name", "channel")
  )
  pns <- .gatelabr_first_rowdata_field(
    sce,
    c("gatelabr_pns", "pns", "$pns", "fcs_pns", "marker", "desc", "description")
  )
  display_labels <- .gatelabr_first_rowdata_field(
    sce,
    c("gatelabr_label")
  )

  lapply(seq_along(ids), function(index) {
    channel <- list(id = ids[[index]], label = labels[[index]])
    if (!is.null(pnn) && length(pnn) >= index &&
        !is.na(pnn[[index]]) && nzchar(pnn[[index]])) {
      channel$pnn <- pnn[[index]]
    }
    if (!is.null(pns) && length(pns) >= index &&
        !is.na(pns[[index]]) && nzchar(pns[[index]])) {
      channel$pns <- pns[[index]]
    }
    if (!is.null(display_labels) && length(display_labels) >= index &&
        !is.na(display_labels[[index]]) &&
        nzchar(trimws(display_labels[[index]]))) {
      channel$displayLabel <- trimws(display_labels[[index]])
    }
    transform <- transforms[[index]]
    if (!is.null(transform)) channel$transform <- transform
    channel
  })
}

.gatelabr_transform_column <- "gatelab_transform"

# The display transform each channel was drawn on, as the app last saved it, by channel: the
# spec kept as JSON in rowData(sce)$gatelab_transform, what gh_get_transformations() gives a
# GatingSet. A list the length of the rows, NULL where a row states none.
.gatelabr_rowdata_transforms <- function(sce) {
  rd <- SummarizedExperiment::rowData(sce)
  column <- if (.gatelabr_transform_column %in% colnames(rd)) as.character(rd[[.gatelabr_transform_column]]) else NULL
  lapply(seq_len(nrow(sce)), function(index) {
    text <- if (is.null(column) || index > length(column)) NA_character_ else column[[index]]
    if (is.na(text) || !nzchar(text)) return(NULL)
    spec <- tryCatch(jsonlite::fromJSON(text, simplifyVector = TRUE), error = function(...) NULL)
    if (!is.list(spec) || !is.character(spec$kind)) NULL else spec
  })
}

# Keep the transforms a save states on the object, one JSON spec per row, by channel id.
.gatelabr_write_rowdata_transforms <- function(sce, transforms) {
  if (!is.list(transforms) || length(transforms) == 0L) return(sce)
  ids <- vapply(.gatelabr_channel_descriptors(sce), `[[`, character(1), "id")
  rd <- SummarizedExperiment::rowData(sce)
  current <- if (.gatelabr_transform_column %in% colnames(rd)) as.character(rd[[.gatelabr_transform_column]]) else rep(NA_character_, nrow(sce))
  next_column <- current
  for (id in names(transforms)) {
    position <- match(id, ids)
    spec <- transforms[[id]]
    if (is.na(position) || !is.list(spec) || !is.character(spec$kind)) next
    next_column[[position]] <- as.character(jsonlite::toJSON(spec, auto_unbox = TRUE, digits = NA))
  }
  if (identical(next_column, current)) return(sce)
  rd[[.gatelabr_transform_column]] <- next_column
  SummarizedExperiment::rowData(sce) <- rd
  sce
}

.gatelabr_rowdata_revision <- function(sce) {
  revision <- suppressWarnings(
    as.numeric(S4Vectors::metadata(sce)$gatelabr_rowdata_revision)
  )
  if (length(revision) != 1L || !is.finite(revision) || revision < 0) {
    return(0)
  }
  revision
}

.gatelabr_assay_name_traits <- function(assay_name) {
  key <- tolower(trimws(as.character(assay_name)))
  normalized <- gsub("[^a-z0-9]+", "_", key)
  tokens <- strsplit(normalized, "_", fixed = TRUE)[[1]]
  tokens <- tokens[nzchar(tokens)]
  uncompensated <- any(tokens %in% c("uncomp", "uncompensated"))
  transformed <- any(tokens %in% c(
    "expr", "exprs", "expression", "transformed", "asinh", "logicle", "display"
  )) || grepl("exprs|expression", normalized)
  # `normcounts`, `compcounts`: counts under a prefix are counts, linear values. Not `logcounts`
  # or another logged name: a log or arcsinh of counts is not linear, and taken for counts it would
  # be drawn through a second transform (arch-patterns H-D5). Its space is read from its values.
  logged <- grepl("^log", normalized) && !grepl("^logicle", normalized)
  counts <- !logged && (any(tokens %in% c("count", "counts", "raw")) ||
    normalized %in% c("original", "uncomp", "uncompensated") ||
    grepl("counts?$", normalized))
  compensated <- !uncompensated && (
    any(tokens %in% c("comp", "compensated")) ||
      grepl("^comp(count|counts|expr|exprs|expression)$", normalized) ||
      grepl("^(count|counts|expr|exprs|expression)comp$", normalized)
  )
  list(
    key = key,
    counts = counts,
    transformed = transformed,
    compensated = compensated,
    uncompensated = uncompensated
  )
}

.gatelabr_assay_role <- function(assay_name, sce = NULL) {
  if (!is.null(sce)) {
    overrides <- S4Vectors::metadata(sce)$gatelabr_assay_roles
    override <- if (is.list(overrides)) overrides[[assay_name]] else NULL
    if (!is.null(override)) {
      if (length(override) != 1L || is.na(override) ||
          !override %in% c("counts", "transformed", "compensated", "other")) {
        stop("Assay role override for '", assay_name, "' is invalid.",
             call. = FALSE)
      }
      return(as.character(override))
    }
  }
  traits <- .gatelabr_assay_name_traits(assay_name)
  if (traits$compensated) return("compensated")
  if (traits$transformed) {
    # An assay named `exprs` says nothing about whether it was compensated:
    # compensated and uncompensated arcsinh values are indistinguishable by
    # name. Ask the data instead (see .gatelabr_transformed_assay_compensation).
    #
    # A name that says `uncomp` is not silent, though: it is the author stating
    # what the assay is. The data probe only ever infers -- it reports
    # "compensated" for anything it cannot reproduce as asinh(counts/cofactor),
    # which includes a different cofactor, a different transform family, or any
    # scaled or corrected assay. An inference must not overrule the statement,
    # or an assay called `exprs_uncomp` is reported to the app as compensated.
    if (!isTRUE(traits$uncompensated) &&
        !is.null(sce) &&
        isTRUE(.gatelabr_transformed_assay_compensation(sce, assay_name)$compensated)) {
      return("compensated")
    }
    return("transformed")
  }
  if (traits$counts) return("counts")
  "other"
}

# The cofactor of the arcsinh a display assay is in: metadata(sce)$cofactor, else
# int_metadata(sce)$cofactor where CATALYST records it as one number, else 5, the convention,
# said to be assumed (a per-channel cofactor is not one number, and 5 stands in for it too).
.gatelabr_display_cofactor <- function(sce) {
  for (candidate in list(
    S4Vectors::metadata(sce)$cofactor,
    tryCatch(SingleCellExperiment::int_metadata(sce)$cofactor, error = function(...) NULL)
  )) {
    cofactor <- suppressWarnings(as.numeric(candidate))
    if (length(cofactor) == 1L && is.finite(cofactor) && cofactor > 0) {
      return(list(cofactor = cofactor, stated = TRUE))
    }
  }
  list(cofactor = 5, stated = FALSE)
}

# What the app will draw: every assay by name, its space and how it is drawn, and which one the
# app opens on. Said at launch so that nothing about the assays is assumed in silence.
.gatelabr_assay_note <- function(sce, notices = NULL) {
  descriptor <- .gatelabr_sce_dataset_descriptor(
    sce,
    sample_column = NULL,
    sample_partition = .gatelabr_sample_partition(sce, NULL, include_metadata = FALSE),
    notices = notices
  )
  lines <- vapply(descriptor$assays, function(assay) {
    paste0(
      "  ", assay$id, ": ", assay$coordinateSpace,
      if (.gatelabr_assay_space_inferred(sce, assay$id)) " (inferred from its values)" else "",
      ", role ", assay$role, ", ",
      if (identical(assay$coordinateSpace, "display")) {
        paste0(
          "drawn as stored (arcsinh, cofactor ", assay$displayCofactor,
          if (isTRUE(assay$displayCofactorStated)) "" else ", assumed: the object records none",
          ")"
        )
      } else {
        "drawn through the app's transform (arcsinh for mass cytometry)"
      }
    )
  }, character(1))
  # Compensated in R, opened on an assay that is not (arch-patterns H-D3): an Apply writes only its
  # output assay, so a CATALYST object still opens on its uncompensated exprs.
  outputs <- unique(vapply(.gatelabr_compensation_state(sce)$applications, function(application) {
    as.character(application$output_assay_id)
  }, character(1)))
  outputs <- intersect(outputs, SummarizedExperiment::assayNames(sce))
  opened <- descriptor$defaultAssayId
  sources <- unique(vapply(.gatelabr_compensation_state(sce)$applications, function(application) {
    as.character(application$source_assay_id)
  }, character(1)))
  where <- paste0("R's compensated values are in `", paste(outputs, collapse = "`, `"), "` (from `",
                  paste(sources, collapse = "`, `"), "`)")
  # A workspace stored in the object can open samples on their compensated layer, and then the
  # assay opened is not what they are gated on.
  opened_space <- unlist(lapply(descriptor$assays, function(assay) {
    if (identical(assay$id, opened)) assay$coordinateSpace
  }))
  labels <- vapply(descriptor$samples, function(sample) as.character(sample$label)[1], character(1))
  layers <- if (length(outputs)) .gatelabr_stored_layer_samples(sce, opened, opened_space, labels) else NULL
  uncompensated <- if (!length(outputs) || identical(.gatelabr_assay_role(opened, sce), "compensated")) {
    ""
  } else if (length(layers$compensated)) {
    paste0(
      "\n  `", opened, "` opens with its compensated layer active for ",
      if (length(layers$original)) .gatelabr_sample_list(layers$compensated) else "every sample",
      ", as the workspace stored in the object was saved",
      if (length(layers$original)) paste0(
        "; ", .gatelabr_sample_list(layers$original), " ", if (length(layers$original) == 1L) "opens" else "open",
        " on the uncompensated values of `", opened, "`"
      ) else "",
      ". ", where, "."
    )
  } else {
    # Opened on the assay R compensated from, with no layer on it, the compensated values are drawn
    # by choosing R's output assay; otherwise from its source assay.
    paste0("\n  `", opened, "` is not compensated: ", where, ". ", if (opened %in% sources) {
      paste0("Choose `", outputs[[1]], "` in the header to gate on them.")
    } else {
      "Choose its source assay in the header to gate on them."
    })
  }
  paste0(
    "GateLabR offers the SCE's assays in the app's header; it opens on `",
    descriptor$defaultAssayId, "`.\n",
    paste(lines, collapse = "\n"),
    uncompensated,
    "\n  To change what an assay is: metadata(sce)$gatelabr_assay_roles <- list(<assay> = ",
    "\"counts\" | \"transformed\" | \"compensated\" | \"other\"), and ",
    "metadata(sce)$gatelabr_assay_coordinate_spaces <- list(<assay> = \"linear\" | \"display\")."
  )
}

# The samples a launch opens on their compensated layer, and the others, by name: a version 3
# workspace stored in the object (by "Save to SCE", or by gatelabReadWorkspace()) binds each sample to
# its compensated layer or to its original values, and the app restores that layer when the assay it
# draws is linear and is the one the workspace was drawn from (GateLab's prepareHostedRestore). The
# workspace's samples are the object's in its order, so they are named by the object's labels, as the
# app names them. NULL when no stored workspace says so.
.gatelabr_stored_layer_samples <- function(sce, opened, opened_space, labels) {
  if (!identical(opened_space, "linear")) return(NULL)
  record <- tryCatch(.gatelabr_canonical_workspace_record(sce), error = function(...) NULL)
  if (is.null(record)) return(NULL)
  workspace <- tryCatch(jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE),
                        error = function(...) NULL)
  if (!is.list(workspace) || !identical(suppressWarnings(as.integer(workspace$version)), 3L)) return(NULL)
  if (!is.null(workspace$hostedAssayId) && !identical(workspace$hostedAssayId, opened)) return(NULL)
  samples <- workspace$samples
  if (!is.list(samples) || !length(samples)) return(NULL)
  names <- if (length(labels) == length(samples)) labels else vapply(seq_along(samples), function(i) {
    name <- samples[[i]]$fileName
    if (is.character(name) && length(name) == 1L && nzchar(name)) name else paste0("sample ", i)
  }, character(1))
  compensated <- vapply(samples, function(sample) {
    is.list(sample$assay) && is.list(sample$assay$compensatedLayer) &&
      identical(sample$assay$activeLayer, "compensated")
  }, logical(1))
  list(compensated = names[compensated], original = names[!compensated])
}

# Up to five sample names in backticks, then how many more.
.gatelabr_sample_list <- function(names) {
  shown <- paste0("`", utils::head(names, 5L), "`", collapse = ", ")
  if (length(names) > 5L) paste0(shown, " and ", length(names) - 5L, " more") else shown
}

# Describe any pre-compensation GateLabR inferred, so the assumption is stated
# rather than silent. NULL when nothing was inferred. Not said at launch since the assays
# are offered by name (.gatelabr_assay_note); kept for callers that ask what was inferred.
.gatelabr_precompensation_note <- function(sce) {
  names <- tryCatch(SummarizedExperiment::assayNames(sce), error = function(...) NULL)
  if (is.null(names)) return(NULL)
  overrides <- S4Vectors::metadata(sce)$gatelabr_assay_roles
  for (name in names) {
    # An explicit role override is the user's decision; never narrate it.
    if (is.list(overrides) && !is.null(overrides[[name]])) next
    if (!.gatelabr_assay_name_traits(name)$transformed) next
    found <- .gatelabr_transformed_assay_compensation(sce, name)
    if (!isTRUE(found$compensated)) next
    reason <- switch(
      found$evidence,
      "spillover" = paste0(
        "a spillover matrix is stored in metadata()"
      ),
      "values-differ+spillover" = paste0(
        "its values are not the plain arcsinh transform of `", found$counts_assay,
        "`, and a spillover matrix is stored in metadata()"
      ),
      paste0(
        "its values are not the plain arcsinh transform of `",
        found$counts_assay, "`"
      )
    )
    return(paste0(
      "GateLabR is treating assay `", name, "` as already compensated, because ",
      reason, ". `", found$counts_assay, "` is treated as the uncompensated ",
      "original, so you can switch between them in the app.",
      if (is.null(found$spillover)) {
        paste0(
          "\n  No spillover matrix was found, so the matrix itself cannot be ",
          "shown or edited."
        )
      } else {
        paste0(
          "\n  Spillover matrix: ", nrow(found$spillover), " x ",
          ncol(found$spillover), ", read from metadata()."
        )
      },
      "\n  To override: metadata(sce)$gatelabr_assay_roles <- list(", name,
      " = \"transformed\")"
    ))
  }
  NULL
}

# A warning said once in `notices`, an environment a launch keeps for its life; every time where
# there is none.
.gatelabr_warn_once <- function(message, notices = NULL) {
  if (is.environment(notices)) {
    if (message %in% notices$said) return(invisible(NULL))
    notices$said <- c(notices$said, message)
  }
  warning(message, call. = FALSE)
}

# The matrix an SCE carries for the app: metadata(sce)$spillover, as flowCore::spillover()
# returns one (sources as row names, receivers as column names), is the documented name; the
# three others are read for objects that used them. Its presence does not say it was applied.
.gatelabr_sce_spillover_matrix <- function(sce, with_source = FALSE) {
  md <- S4Vectors::metadata(sce)
  for (key in c("spillover", "spillover_matrix", "spilloverMatrix", "sm")) {
    value <- md[[key]]
    if (is.matrix(value) && is.numeric(value) && nrow(value) > 0L &&
        ncol(value) > 0L && !is.null(rownames(value)) &&
        !is.null(colnames(value))) {
      return(if (with_source) list(matrix = value, source = key) else value)
    }
  }
  NULL
}

# The stored matrix offered in the Compensation tab, without changing an assay or declaring
# it compensated. Resolve exact row ids and recorded channel names to the physical channel
# names used by the compensation solver. Keep the two axes in their own recorded order.
#
# Mass cytometry only. The app makes a flow matrix in the descriptor every hosted sample's own
# spillover (host/hostedSample.ts), and a sample's own matrix is one the app applies by itself:
# a reopened workspace whose sample was compensated applies it in the browser at once, and the
# header offers it on any linear assay, one already compensated too. A mass cytometry matrix
# only fills the Compensation tab's import, which the user applies, in R, where Apply refuses an
# assay already compensated (.gatelabr_prepare_host_compensation). Offering a flow matrix the
# same way needs the app to take it as an import rather than as the samples' own.
#
# A refusal is warned about once in `notices`, which a launch keeps for its life: the launch note
# and every page load's manifest build this descriptor.
#
# `for_file`: the matrix as a launch before 2da83ef sent it on flow data too, for
# gatelabWriteWorkspace() to save with the workspace of a sample the app compensated with it. A
# refusal then stops, naming `for_file`, the file being written.
.gatelabr_sce_compensation_matrix <- function(sce, channels, instrument, notices = NULL, for_file = NULL) {
  stored <- .gatelabr_sce_spillover_matrix(sce, with_source = TRUE)
  if (is.null(stored)) return(NULL)
  source <- paste0("metadata(sce)$", stored$source)
  refuse <- function(reason) {
    if (!is.null(for_file)) stop(source, " cannot be saved with ", for_file, ": ", reason, call. = FALSE)
    .gatelabr_warn_once(paste0(source, " is not offered for compensation: ", reason), notices)
    NULL
  }
  if (!instrument %in% c("flow", "cytof")) {
    return(refuse("set metadata(sce)$instrument_type to 'flow' or 'cytof' first."))
  }
  if (identical(instrument, "flow") && is.null(for_file)) {
    return(refuse(paste0(
      "on flow data the app would install it as each sample's own matrix, which it then applies ",
      "by itself, to an assay already compensated too. It is offered on mass cytometry data only."
    )))
  }
  spillover <- stored$matrix
  if (any(!is.finite(spillover))) return(refuse("every coefficient must be finite."))
  physical <- vapply(channels, function(channel) {
    if (!is.null(channel$pnn) && nzchar(trimws(channel$pnn))) trimws(channel$pnn) else channel$id
  }, character(1))
  if (anyDuplicated(physical)) return(refuse("the object has duplicate physical channel names."))
  positions_of <- function(axis) vapply(axis, function(name) {
    hits <- which(vapply(channels, function(channel) {
      name %in% c(channel$id, channel$pnn, channel$pns)
    }, logical(1)))
    if (length(hits) == 1L) hits else NA_integer_
  }, integer(1), USE.NAMES = FALSE)
  resolve <- function(axis) {
    if (anyNA(axis) || any(!nzchar(axis)) || anyDuplicated(axis)) return(NULL)
    positions <- positions_of(axis)
    if (anyNA(positions) || anyDuplicated(positions)) NULL else physical[positions]
  }
  sources <- resolve(rownames(spillover))
  receivers <- resolve(colnames(spillover))
  if (is.null(sources) || is.null(receivers)) {
    named <- unique(c(rownames(spillover), colnames(spillover)))
    named <- named[!is.na(named) & nzchar(named)]
    unmatched <- named[is.na(positions_of(named))]
    return(refuse(paste0(
      "each matrix channel must identify exactly one SCE row by id, pnn or pns",
      if (length(unmatched)) {
        paste0(" (", paste(unmatched, collapse = ", "), if (length(unmatched) == 1L) " does" else " do", " not)")
      } else "",
      ". A matrix naming a channel the SCE lacks, as a CATALYST matrix's receiver columns often do, ",
      "is refused whole, not cut down to the SCE's channels."
    )))
  }
  list(
    kind = paste0(instrument, "-spillover"),
    name = source,
    sourceChannels = I(sources),
    receiverChannels = I(receivers),
    matrix = lapply(seq_len(nrow(spillover)), function(row) I(unname(spillover[row, ])))
  )
}

.gatelabr_counts_assay_name <- function(sce) {
  names <- SummarizedExperiment::assayNames(sce)
  for (name in names) {
    traits <- .gatelabr_assay_name_traits(name)
    if (traits$counts && !traits$transformed) return(name)
  }
  NULL
}

# TRUE when `assay_name` is reproducible from the counts assay by the recorded
# arcsinh transform. CATALYST::prepData() alone yields exprs = asinh(counts/cf)
# with no compensation, so a match means the assay is only a display transform.
# A mismatch means something was applied in between — in practice, compensation.
.gatelabr_transformed_assay_matches_counts <- function(sce, assay_name,
                                                       counts_name,
                                                       tolerance = 1e-6) {
  cofactor <- .gatelabr_display_cofactor(sce)$cofactor
  n_events <- ncol(sce)
  if (n_events == 0L) return(NA)
  # Bounded, evenly spread sample: enough to separate "identical transform"
  # from "different values" without materialising a multi-million-event assay.
  index <- if (n_events > 2000L) {
    unique(round(seq(1, n_events, length.out = 2000L)))
  } else {
    seq_len(n_events)
  }
  observed <- tryCatch(
    as.matrix(SummarizedExperiment::assay(sce, assay_name)[, index, drop = FALSE]),
    error = function(...) NULL
  )
  counts <- tryCatch(
    as.matrix(SummarizedExperiment::assay(sce, counts_name)[, index, drop = FALSE]),
    error = function(...) NULL
  )
  if (is.null(observed) || is.null(counts) ||
      !identical(dim(observed), dim(counts))) {
    return(NA)
  }
  expected <- asinh(counts / cofactor)
  usable <- is.finite(expected) & is.finite(observed)
  if (!any(usable)) return(NA)
  max(abs(expected[usable] - observed[usable])) <= tolerance
}

# Decide whether a display-space assay already carries compensation, and say
# why. Returns compensated (TRUE/FALSE), the evidence used, and the spillover
# matrix when the object carries one.
.gatelabr_transformed_assay_compensation <- function(sce, assay_name) {
  none <- list(compensated = FALSE, evidence = "none", spillover = NULL,
               counts_assay = NULL)
  counts_name <- .gatelabr_counts_assay_name(sce)
  if (is.null(counts_name) || identical(counts_name, assay_name)) return(none)
  spillover <- .gatelabr_sce_spillover_matrix(sce)
  matches <- .gatelabr_transformed_assay_matches_counts(sce, assay_name, counts_name)
  if (isTRUE(matches)) {
    # Plain transform of the counts assay: not independently compensated, even
    # if a spillover matrix is stored alongside (it may be unapplied).
    return(none)
  }
  if (isFALSE(matches)) {
    return(list(
      compensated = TRUE,
      evidence = if (is.null(spillover)) "values-differ" else "values-differ+spillover",
      spillover = spillover,
      counts_assay = counts_name
    ))
  }
  # Probe inconclusive (unreadable or all-NA assay). Fall back to the stored
  # matrix as the only remaining evidence.
  if (!is.null(spillover)) {
    return(list(compensated = TRUE, evidence = "spillover",
                spillover = spillover, counts_assay = counts_name))
  }
  none
}

.gatelabr_assay_coordinate_space <- function(sce, assay_name) {
  md <- S4Vectors::metadata(sce)
  overrides <- md$gatelabr_assay_coordinate_spaces
  override <- if (is.list(overrides)) overrides[[assay_name]] else NULL
  if (length(override) == 1L && !is.na(override) &&
      override %in% c("linear", "display")) {
    return(as.character(override))
  }
  traits <- .gatelabr_assay_name_traits(assay_name)
  if (traits$transformed) return("display")
  role <- .gatelabr_assay_role(assay_name, sce)
  if (role %in% c("counts", "compensated")) return("linear")
  # A name that says nothing: the values do. Every arcsinh of a count a cytometer records is
  # below 20; larger values are linear. Said as inferred in the launch note.
  .gatelabr_assay_space_from_values(sce, assay_name)
}

.gatelabr_assay_space_from_values <- function(sce, assay_name) {
  n_events <- ncol(sce)
  if (n_events == 0L) return("linear")
  index <- if (n_events > 2000L) unique(round(seq(1, n_events, length.out = 2000L))) else seq_len(n_events)
  values <- tryCatch(
    as.matrix(SummarizedExperiment::assay(sce, assay_name)[, index, drop = FALSE]),
    error = function(...) NULL
  )
  if (is.null(values) || !is.numeric(values)) return("linear")
  finite <- values[is.finite(values)]
  if (length(finite) == 0L) return("linear")
  if (max(finite) <= 20) "display" else "linear"
}

# Whether an assay's space came from its values rather than its name or an override.
.gatelabr_assay_space_inferred <- function(sce, assay_name) {
  overrides <- S4Vectors::metadata(sce)$gatelabr_assay_coordinate_spaces
  if (is.list(overrides) && !is.null(overrides[[assay_name]])) return(FALSE)
  traits <- .gatelabr_assay_name_traits(assay_name)
  !traits$transformed && !.gatelabr_assay_role(assay_name, sce) %in% c("counts", "compensated")
}

.gatelabr_assay_revision <- function(sce, assay_name) {
  md <- S4Vectors::metadata(sce)
  revisions <- md$gatelabr_assay_revisions
  revision <- if (is.list(revisions)) revisions[[assay_name]] else NULL
  revision <- suppressWarnings(as.numeric(revision))
  if (length(revision) != 1L || !is.finite(revision) || revision < 0) 0 else revision
}

.gatelabr_host_scalar <- function(value) {
  if (length(value) == 0L || is.na(value[[1]])) return(NULL)
  value <- value[[1]]
  if (is.factor(value)) value <- as.character(value)
  if (inherits(value, c("Date", "POSIXt"))) value <- as.character(value)
  if (is.logical(value)) return(as.logical(value))
  if (is.numeric(value)) return(as.numeric(value))
  as.character(value)
}

# Sample identity. The host names each sample "sample-<k>"; the browser pairs a saved sample's
# state (its tree, logicle widths, compensation binding) with the current one by that id before
# the label, and R's own records (compensation targets) keep the id too. An id given by position
# moved to another sample when the columns were reordered or subset, so each sample keeps the id
# it was first given, recorded by label in metadata(sce)$gatelabr_sample_ids at every write that
# stores sample ids. A label seen for the first time takes the lowest id never used.
.gatelabr_sample_ids_key <- "gatelabr_sample_ids"

# The label -> id record, or, for an object saved before the record existed, the pairs its saved
# workspace lists (ids that were positional when it was saved); character(0) when there is
# neither, so that a new object is numbered by position as before.
.gatelabr_recorded_sample_ids <- function(sce) {
  valid <- function(ids) {
    is.character(ids) && length(ids) > 0L && !is.null(names(ids)) &&
      !anyNA(ids) && all(nzchar(ids)) && !anyDuplicated(ids) &&
      !anyNA(names(ids)) && all(nzchar(names(ids))) && !anyDuplicated(names(ids))
  }
  recorded <- S4Vectors::metadata(sce)[[.gatelabr_sample_ids_key]]
  if (valid(recorded)) return(recorded)
  canonical <- tryCatch(.gatelabr_canonical_workspace_record(sce), error = function(...) NULL)
  if (is.null(canonical)) return(character(0))
  samples <- tryCatch(
    jsonlite::fromJSON(canonical$workspace_json, simplifyVector = FALSE)$samples,
    error = function(...) NULL
  )
  if (!is.list(samples) || length(samples) == 0L) return(character(0))
  scalar <- function(value) {
    if (is.character(value) && length(value) == 1L && !is.na(value)) value else ""
  }
  labels <- vapply(samples, function(sample) scalar(sample$fileName), character(1))
  ids <- sub("^.*:", "", vapply(samples, function(sample) scalar(sample$sampleId), character(1)))
  keep <- nzchar(labels) & nzchar(ids) & !duplicated(labels) & !duplicated(ids)
  derived <- stats::setNames(ids[keep], labels[keep])
  if (valid(derived)) derived else character(0)
}

.gatelabr_stable_sample_ids <- function(labels, recorded = character(0)) {
  ids <- if (length(recorded)) unname(recorded[labels]) else rep(NA_character_, length(labels))
  ids[duplicated(ids) & !is.na(ids)] <- NA_character_
  used <- unique(c(unname(recorded), ids[!is.na(ids)]))
  next_index <- 0L
  for (position in which(is.na(ids))) {
    while (paste0("sample-", next_index) %in% used) next_index <- next_index + 1L
    ids[[position]] <- paste0("sample-", next_index)
    used <- c(used, ids[[position]])
  }
  ids
}

.gatelabr_partition_sample_ids <- function(partition) {
  stats::setNames(
    vapply(partition$samples, `[[`, character(1), "id"),
    vapply(partition$samples, `[[`, character(1), "label")
  )
}

# The record with this partition's pairs added. Pairs for labels the object no longer holds stay,
# so that a sample removed and later restored takes its id back and no id is given twice.
.gatelabr_record_sample_ids <- function(md, current) {
  recorded <- md[[.gatelabr_sample_ids_key]]
  if (!is.character(recorded) || is.null(names(recorded))) recorded <- character(0)
  recorded <- recorded[!names(recorded) %in% names(current) & !recorded %in% current]
  md[[.gatelabr_sample_ids_key]] <- c(recorded, current)
  md
}

.gatelabr_sample_partition <- function(
    sce,
    sample_column = NULL,
    include_metadata = TRUE) {
  cd <- SummarizedExperiment::colData(sce)
  candidates <- c("sample_id", "sample", "file_name", "filename", "fcs_file")
  include_metadata <- isTRUE(include_metadata)
  # optional = TRUE keeps every name as colData has it. The default runs make.names(), which
  # turned a population column such as "CD4-CD8+ T cells" into "CD4.CD8..T.cells" and so sent
  # the browser a metadata field no colData column has.
  metadata_cd <- if (include_metadata) as.data.frame(cd, optional = TRUE) else NULL

  if (!is.null(sample_column)) {
    if (length(sample_column) != 1L || !sample_column %in% colnames(cd)) {
      stop("sample_column must name a colData column.", call. = FALSE)
    }
  } else {
    sample_column <- candidates[candidates %in% colnames(cd)][1]
  }

  if (is.na(sample_column) || is.null(sample_column) || !nzchar(sample_column)) {
    sample_values <- rep("All Events", ncol(sce))
    sample_column <- NULL
  } else {
    sample_values <- as.character(cd[[sample_column]])
    sample_values[is.na(sample_values) | !nzchar(sample_values)] <- "(missing)"
  }

  levels <- unique(sample_values)
  sample_ids <- .gatelabr_stable_sample_ids(levels, .gatelabr_recorded_sample_ids(sce))
  level_indices <- match(sample_values, levels)
  event_indices <- unname(split(
    seq_along(sample_values),
    factor(level_indices, levels = seq_along(levels))
  ))
  samples <- lapply(seq_along(levels), function(level_index) {
    level <- levels[[level_index]]
    rows <- event_indices[[level_index]]
    metadata <- list()
    if (include_metadata && ncol(metadata_cd) > 0L) {
      # An event id is unique to its event, never a sample attribute, even in a one-event sample.
      for (field in setdiff(colnames(metadata_cd), .gatelabr_event_id_column)) {
        values <- metadata_cd[[field]][rows]
        comparable <- as.character(values)
        comparable <- comparable[!is.na(comparable)]
        if (length(comparable) == 0L || length(unique(comparable)) != 1L) next
        metadata[[field]] <- .gatelabr_host_scalar(values[which(!is.na(values))[1]])
      }
    }
    list(
      id = sample_ids[[level_index]],
      label = level,
      eventCount = length(rows),
      metadata = metadata,
      assayByteLength = as.double(nrow(sce)) * as.double(length(rows)) * 4,
      eventIndexEncoding = "uint32-le",
      eventIndexByteLength = as.double(length(rows)) * 4
    )
  })

  list(
    column = sample_column,
    levels = levels,
    event_indices = event_indices,
    samples = samples
  )
}

.gatelabr_instrument_channel_evidence <- function(channel_names) {
  channel_names <- as.character(channel_names)
  flow_suffix <- grepl(
    "-(A|H|W|T)(\\b|\\)|\\s|$)",
    channel_names,
    ignore.case = TRUE
  )
  scatter <- grepl(
    paste0(
      "^FSC|^SSC|^BSC",
      "|^FS[[:space:]\\-_]|^SS[[:space:]\\-_]|^BS[[:space:]\\-_]",
      "|^FS$|^SS$|^LightLoss|^Extinction"
    ),
    channel_names,
    ignore.case = TRUE
  )
  qc <- tolower(channel_names) %in% tolower(c(
    "Time", "Event_length", "Cell_length", "Center", "Offset", "Width",
    "Residual", "file_number", "Beads", "Dead", "Live", "Viability"
  ))
  metal <- (
    grepl("Di$", channel_names, ignore.case = TRUE) |
      grepl(
        "(?<![A-Za-z0-9])[A-Z][a-z]?[0-9]{2,3}(?![A-Za-z0-9])",
        channel_names,
        perl = TRUE
      ) |
      grepl(
        "(?<![A-Za-z0-9])[0-9]{2,3}[A-Z][a-z]?(?![A-Za-z0-9])",
        channel_names,
        perl = TRUE
      )
  ) & !qc & !flow_suffix & !scatter

  n_metal <- sum(metal)
  n_scatter <- sum(scatter)
  n_flow_suffix <- sum(flow_suffix)
  n_signal <- max(0L, length(channel_names) - sum(qc))
  cytof_score <- 0
  flow_score <- 0
  if (n_scatter >= 2L) flow_score <- flow_score + 6
  if (n_flow_suffix >= 3L) flow_score <- flow_score + 4
  if (n_flow_suffix > n_metal) flow_score <- flow_score + 1
  if (n_metal >= 3L && n_flow_suffix == 0L) cytof_score <- cytof_score + 6
  if (n_signal > 0L &&
      n_metal / n_signal >= 0.35 &&
      n_metal > n_flow_suffix) {
    cytof_score <- cytof_score + 3
  }
  if (n_metal > 0L && n_scatter == 0L) cytof_score <- cytof_score + 1
  c(cytof = cytof_score, flow = flow_score)
}

.gatelabr_sce_instrument <- function(sce) {
  md <- S4Vectors::metadata(sce)
  mode_choice <- tolower(as.character(md$instrument_mode_choice))
  if (length(mode_choice) == 1L &&
      !is.na(mode_choice) &&
      mode_choice %in% c("flow", "cytof")) {
    return(mode_choice)
  }

  stored <- tolower(as.character(md$instrument_type))
  if (length(stored) != 1L || is.na(stored) ||
      !stored %in% c("flow", "cytof")) {
    stored <- NULL
  }
  source <- tolower(as.character(md$instrument_type_source))
  if (!is.null(stored) &&
      length(source) == 1L &&
      !is.na(source) &&
      source %in% c("manual_override", "user", "explicit", "workspace")) {
    return(stored)
  }

  channel_sets <- list()
  pnn <- .gatelabr_first_rowdata_field(
    sce,
    c(
      "gatelabr_pnn", "pnn", "$pnn", "fcs_pnn", "channel_name",
      "channel", "isotope", "metal", "mass"
    )
  )
  if (!is.null(pnn)) channel_sets$pnn <- pnn
  if (!is.null(rownames(sce))) channel_sets$rownames <- rownames(sce)
  scores <- lapply(channel_sets, .gatelabr_instrument_channel_evidence)
  cytof_score <- if (length(scores)) {
    max(vapply(scores, `[[`, numeric(1), "cytof"))
  } else {
    0
  }
  flow_score <- if (length(scores)) {
    max(vapply(scores, `[[`, numeric(1), "flow"))
  } else {
    0
  }

  transform_type <- tolower(as.character(md$transform_type))
  cofactor <- suppressWarnings(as.numeric(md$cofactor))
  if (length(transform_type) == 1L &&
      !is.na(transform_type) &&
      transform_type %in% c("arcsinh", "asinh") &&
      length(cofactor) == 1L &&
      is.finite(cofactor) &&
      cofactor <= 10) {
    cytof_score <- cytof_score + 3
  } else if (length(transform_type) == 1L &&
      !is.na(transform_type) &&
      identical(transform_type, "logicle")) {
    flow_score <- flow_score + 3
  }

  if (cytof_score > flow_score && cytof_score >= 3) return("cytof")
  if (flow_score > cytof_score && flow_score >= 3) return("flow")
  if (!is.null(stored)) return(stored)
  "unknown"
}

.gatelabr_sce_dataset_descriptor <- function(
    sce,
    dataset_id = "gatelabr-sce",
    label = dataset_id,
    sample_column = NULL,
    sample_partition = NULL,
    notices = NULL) {
  if (!methods::is(sce, "SingleCellExperiment")) {
    stop("sce must be a SingleCellExperiment.", call. = FALSE)
  }
  if (length(dataset_id) != 1L || is.na(dataset_id) || !nzchar(dataset_id)) {
    stop("dataset_id must be a non-empty string.", call. = FALSE)
  }

  assay_names <- SummarizedExperiment::assayNames(sce)
  if (length(assay_names) == 0L) {
    stop("The SCE has no assays.", call. = FALSE)
  }
  assay_spaces <- vapply(
    assay_names,
    function(assay_name) .gatelabr_assay_coordinate_space(sce, assay_name),
    character(1)
  )
  # The app draws the default assay first. A transformed assay named `exprs` is what an analysis
  # in R works on, corrected or not, so it is drawn as stored when the object has one; the app
  # offers every assay by name, and a workspace saved from the object records which was drawn.
  default_assay <- if ("exprs" %in% assay_names && assay_spaces[["exprs"]] == "display") {
    "exprs"
  } else if ("counts" %in% assay_names) {
    "counts"
  } else if (any(assay_spaces == "linear")) {
    assay_names[[which(assay_spaces == "linear")[[1]]]]
  } else if ("exprs" %in% assay_names) {
    "exprs"
  } else {
    assay_names[[1]]
  }
  event_count <- ncol(sce)
  if (is.null(sample_partition)) {
    sample_partition <- .gatelabr_sample_partition(sce, sample_column)
  }

  display_cofactor <- .gatelabr_display_cofactor(sce)
  # The assay each compensated output was computed from (one, or none when its applications
  # disagree), so the app can name it beside an uncompensated drawn assay (arch-patterns H-D3).
  applications <- .gatelabr_compensation_state(sce)$applications
  source_of <- function(assay_name) {
    sources <- unique(unlist(lapply(applications, function(application) {
      if (identical(as.character(application$output_assay_id), assay_name)) as.character(application$source_assay_id)
    })))
    if (length(sources) == 1L && sources %in% assay_names) sources else NULL
  }
  assays <- lapply(assay_names, function(assay_name) {
    space <- .gatelabr_assay_coordinate_space(sce, assay_name)
    assay <- list(
      id = assay_name,
      label = assay_name,
      role = .gatelabr_assay_role(assay_name, sce),
      coordinateSpace = space,
      revision = .gatelabr_assay_revision(sce, assay_name),
      encoding = "channel-major-float32-le"
    )
    # The arcsinh a display assay is in, so the app draws it as stored through its own arcsinh
    # at that cofactor, which puts a gate drawn on it and one drawn on counts in one space.
    if (identical(space, "display")) {
      assay$displayCofactor <- display_cofactor$cofactor
      assay$displayCofactorStated <- display_cofactor$stated
    }
    source <- source_of(assay_name)
    if (!is.null(source)) assay$sourceAssayId <- source
    assay
  })

  descriptor <- list(
    contractVersion = .gatelabr_dataset_contract_version,
    id = dataset_id,
    label = as.character(label),
    instrument = .gatelabr_sce_instrument(sce),
    eventCount = event_count,
    channels = .gatelabr_channel_descriptors(sce),
    assays = assays,
    defaultAssayId = default_assay,
    samples = sample_partition$samples,
    colDataColumns = colnames(SummarizedExperiment::colData(sce)),
    colDataCategorical = .gatelabr_categorical_coldata_columns(sce),
    rowDataRevision = .gatelabr_rowdata_revision(sce)
  )
  matrix <- .gatelabr_sce_compensation_matrix(sce, descriptor$channels, descriptor$instrument, notices)
  if (!is.null(matrix)) descriptor$compensationMatrix <- matrix
  descriptor
}

.gatelabr_write_assay_payload <- function(
    sce,
    assay_name,
    path,
    event_indices = seq_len(ncol(sce))) {
  assay_names <- SummarizedExperiment::assayNames(sce)
  if (length(assay_name) != 1L || !assay_name %in% assay_names) {
    stop("assay_name must identify an assay in the SCE.", call. = FALSE)
  }
  event_indices <- as.integer(event_indices)
  if (anyNA(event_indices) || any(event_indices < 1L | event_indices > ncol(sce))) {
    stop("event_indices must identify SCE columns.", call. = FALSE)
  }

  assay_data <- SummarizedExperiment::assay(sce, assay_name)
  connection <- file(path, open = "wb")
  on.exit(close(connection), add = TRUE)
  for (channel_index in seq_len(nrow(assay_data))) {
    writeBin(
      as.numeric(assay_data[channel_index, event_indices]),
      connection,
      size = 4L,
      endian = "little"
    )
  }
  close(connection)
  on.exit(NULL, add = FALSE)

  expected_size <- as.double(nrow(assay_data)) * as.double(length(event_indices)) * 4
  actual_size <- as.double(file.info(path)$size)
  if (!identical(actual_size, expected_size)) {
    stop(
      sprintf("Assay payload has %.0f bytes; expected %.0f.", actual_size, expected_size),
      call. = FALSE
    )
  }
  invisible(path)
}

.gatelabr_write_event_index_payload <- function(event_indices, path) {
  event_indices <- as.integer(event_indices)
  if (anyNA(event_indices) || any(event_indices < 1L)) {
    stop("event_indices must contain positive one-based SCE column indices.", call. = FALSE)
  }
  connection <- file(path, open = "wb")
  on.exit(close(connection), add = TRUE)
  writeBin(event_indices - 1L, connection, size = 4L, endian = "little")
  close(connection)
  on.exit(NULL, add = FALSE)

  expected_size <- as.double(length(event_indices)) * 4
  actual_size <- as.double(file.info(path)$size)
  if (!identical(actual_size, expected_size)) {
    stop(
      sprintf("Event-index payload has %.0f bytes; expected %.0f.", actual_size, expected_size),
      call. = FALSE
    )
  }
  invisible(path)
}

.gatelabr_binary_file_response <- function(path) {
  shiny::httpResponse(
    status = 200L,
    content_type = "application/octet-stream",
    content = list(file = path, owned = TRUE),
    # httpuv gzips a response for a browser that accepts gzip unless the application names the
    # response's encoding. Compressing payloads of hundreds of megabytes took longer than sending
    # them to a browser on the same machine; named as identity, the file is sent as written.
    headers = list(
      `Cache-Control` = "no-store",
      `Content-Encoding` = "identity",
      `X-Content-Type-Options` = "nosniff"
    )
  )
}

.gatelabr_register_assay_resource <- function(
    session,
    resource_name,
    sce,
    assay_name,
    event_indices) {
  session$registerDataObj(
    resource_name,
    data = list(
      sce = sce,
      assay_name = assay_name,
      event_indices = event_indices
    ),
    filterFunc = function(data, request) {
      if (!identical(request$REQUEST_METHOD, "GET")) {
        return(shiny::httpResponse(
          status = 405L,
          content_type = "text/plain",
          content = "Method not allowed",
          headers = list(Allow = "GET")
        ))
      }
      path <- tempfile(fileext = ".f32")
      tryCatch(
        {
          .gatelabr_write_assay_payload(
            data$sce,
            data$assay_name,
            path,
            data$event_indices
          )
          .gatelabr_binary_file_response(path)
        },
        error = function(cause) {
          if (file.exists(path)) unlink(path)
          shiny::httpResponse(
            status = 500L,
            content_type = "text/plain",
            content = conditionMessage(cause),
            headers = list(`Cache-Control` = "no-store")
          )
        }
      )
    }
  )
}

.gatelabr_register_event_index_resource <- function(
    session,
    resource_name,
    event_indices) {
  session$registerDataObj(
    resource_name,
    data = list(event_indices = event_indices),
    filterFunc = function(data, request) {
      if (!identical(request$REQUEST_METHOD, "GET")) {
        return(shiny::httpResponse(
          status = 405L,
          content_type = "text/plain",
          content = "Method not allowed",
          headers = list(Allow = "GET")
        ))
      }
      path <- tempfile(fileext = ".u32")
      tryCatch(
        {
          .gatelabr_write_event_index_payload(data$event_indices, path)
          .gatelabr_binary_file_response(path)
        },
        error = function(cause) {
          if (file.exists(path)) unlink(path)
          shiny::httpResponse(
            status = 500L,
            content_type = "text/plain",
            content = conditionMessage(cause),
            headers = list(`Cache-Control` = "no-store")
          )
        }
      )
    }
  )
}

.gatelabr_json_character_vector <- function(value, label) {
  if (is.null(value)) return(character(0))
  if (is.character(value)) return(as.character(value))
  if (is.list(value) &&
      all(vapply(value, function(entry) {
        is.character(entry) && length(entry) == 1L && !is.na(entry)
      }, logical(1)))) {
    return(vapply(value, as.character, character(1)))
  }
  stop("Invalid GateLab workspace: ", label, " must be a string array.", call. = FALSE)
}

.gatelabr_json_numeric_pair <- function(value, label) {
  pair <- suppressWarnings(as.numeric(unlist(value, use.names = FALSE)))
  if (length(pair) != 2L || any(!is.finite(pair))) {
    stop("Invalid GateLab workspace: ", label, " must contain two finite numbers.", call. = FALSE)
  }
  pair
}

.gatelabr_json_covariance <- function(value, gate_name) {
  if (!is.list(value) || length(value) != 2L) {
    stop(
      "Invalid GateLab workspace: gate '", gate_name,
      "' has an invalid covariance matrix.",
      call. = FALSE
    )
  }
  rows <- lapply(
    value,
    .gatelabr_json_numeric_pair,
    label = paste0("covariance for gate '", gate_name, "'")
  )
  covariance <- do.call(rbind, rows)
  storage.mode(covariance) <- "double"
  if (!isTRUE(all.equal(covariance[1L, 2L], covariance[2L, 1L]))) {
    stop(
      "Invalid GateLab workspace: gate '", gate_name,
      "' has a non-symmetric covariance matrix.",
      call. = FALSE
    )
  }
  covariance
}

# The ellipse boundary sampled as a closed ring, so the legacy record still carries a polygon
# for anything that reads `vertices`. Gating-ML puts the boundary at
# (p - mu)' Sigma^-1 (p - mu) = D^2, so a principal half-axis is sqrt(lambda * D^2); eigen() on
# the symmetric covariance gives both the lambdas and the rotation. Membership is always decided
# from the covariance itself, never from this sampling.
.gatelabr_ellipse_boundary <- function(mean, covariance, distance_square, n = 64L) {
  decomposition <- eigen(covariance, symmetric = TRUE)
  half_axes <- sqrt(pmax(0, decomposition$values * distance_square))
  angles <- 2 * pi * seq.int(0L, n - 1L) / n
  unit <- rbind(half_axes[[1L]] * cos(angles), half_axes[[2L]] * sin(angles))
  points <- decomposition$vectors %*% unit
  boundary <- cbind(mean[[1L]] + points[1L, ], mean[[2L]] + points[2L, ])
  storage.mode(boundary) <- "double"
  boundary
}

.gatelabr_json_vertices <- function(value, gate_name) {
  if (!is.list(value)) {
    stop("Invalid GateLab workspace: gate '", gate_name, "' has invalid vertices.", call. = FALSE)
  }
  if (length(value) == 0L) return(matrix(numeric(0), ncol = 2L))
  vertices <- do.call(rbind, lapply(
    value,
    .gatelabr_json_numeric_pair,
    label = paste0("vertices for gate '", gate_name, "'")
  ))
  storage.mode(vertices) <- "double"
  vertices
}

.gatelabr_legacy_workspace_from_canonical <- function(parsed, sce) {
  gating <- parsed$gating
  if (!is.list(gating)) {
    stop("Invalid GateLab workspace: gating is missing.", call. = FALSE)
  }

  gates <- gating$gates
  if (!is.list(gates)) {
    stop("Invalid GateLab workspace: gates must be an object.", call. = FALSE)
  }
  gate_ids <- names(gates)
  if (length(gates) > 0L &&
      (is.null(gate_ids) || any(!nzchar(gate_ids)) || anyDuplicated(gate_ids))) {
    stop("Invalid GateLab workspace: gates must have unique object keys.", call. = FALSE)
  }
  normalized_gates <- lapply(seq_along(gates), function(index) {
    gate <- gates[[index]]
    gate_id <- gate_ids[[index]]
    if (!is.list(gate)) {
      stop("Invalid GateLab workspace: gate '", gate_id, "' is malformed.", call. = FALSE)
    }
    normalized <- list(
      gate_id = as.character(gate$gate_id),
      name = as.character(gate$name),
      gate_type = as.character(gate$gate_type),
      x_channel = as.character(gate$x_channel),
      y_channel = as.character(gate$y_channel),
      color = as.character(gate$color),
      label_offset = if (is.null(gate$label_offset)) NULL else
        .gatelabr_json_numeric_pair(
          gate$label_offset,
          paste0("label offset for gate '", gate_id, "'")
        )
    )
    if (identical(normalized$gate_type, "quadrant")) {
      normalized$center <- .gatelabr_json_numeric_pair(
        gate$center,
        paste0("centre for gate '", gate_id, "'")
      )
      # A curly quadrant's bend and a spider quadrant's arms decide its quadrants: without them
      # the core, reloading the mirror, holds a straight crosshair at the centre.
      for (field in c("curl", "arms")) {
        if (!is.null(gate[[field]])) normalized[[field]] <- gate[[field]]
      }
    } else if (identical(normalized$gate_type, "ellipse")) {
      # An ellipse carries the Gating-ML form and no vertices at all, so requiring vertices
      # here rejected every workspace holding one -- which surfaced as a failed SCE autosave.
      # The parameters are the record; the sampled boundary is added alongside them so anything
      # reading `vertices` still receives the correct geometry.
      normalized$mean <- .gatelabr_json_numeric_pair(
        gate$mean,
        paste0("mean for gate '", gate_id, "'")
      )
      normalized$covariance <- .gatelabr_json_covariance(gate$covariance, gate_id)
      distance_square <- suppressWarnings(as.numeric(gate$distance_square))
      if (length(distance_square) != 1L || !is.finite(distance_square) ||
          distance_square <= 0) {
        stop(
          "Invalid GateLab workspace: gate '", gate_id,
          "' has an invalid distance_square.",
          call. = FALSE
        )
      }
      normalized$distance_square <- distance_square
      normalized$vertices <- .gatelabr_ellipse_boundary(
        normalized$mean,
        normalized$covariance,
        distance_square
      )
    } else {
      normalized$vertices <- .gatelabr_json_vertices(gate$vertices, gate_id)
    }
    # The space a gate's numbers live in, and the transforms it was drawn under, are part of the
    # gate. Without them the core, reloading this mirror when the canonical record is gone, reads
    # the gate in the workspace default below (raw values for flow): an ellipse, any gate drawn in
    # display space and every FlowJo biex or log gate would select other events.
    if (!is.null(gate$space)) normalized$space <- as.character(gate$space)
    if (!is.null(gate$transforms)) normalized$transforms <- gate$transforms
    # A rectangle's edge rule, and what a gate imported from FlowJo carries of FlowJo's own
    # definition, are part of the gate too: without `bounds` a half-open rectangle reloaded from
    # the mirror counts an event on its max, and without the FlowJo fields a grid polygon loses
    # the vertices FlowJo saved and a FlowJo rectangle the bounds FlowJo's rule opened. Each is
    # carried as GateLab wrote it.
    for (field in c("bounds", "flowjo_vertices", "flowjo_axes", "flowjo_bounds", "flowjo_polygon")) {
      if (!is.null(gate[[field]])) normalized[[field]] <- gate[[field]]
    }
    normalized
  })
  names(normalized_gates) <- gate_ids

  populations <- gating$populations
  if (!is.list(populations) || length(populations) == 0L) {
    stop("Invalid GateLab workspace: populations must be a non-empty object.", call. = FALSE)
  }
  population_ids <- names(populations)
  if (is.null(population_ids) || any(!nzchar(population_ids)) ||
      anyDuplicated(population_ids)) {
    stop("Invalid GateLab workspace: populations must have unique object keys.", call. = FALSE)
  }
  normalized_populations <- lapply(seq_along(populations), function(index) {
    population <- populations[[index]]
    population_id <- population_ids[[index]]
    if (!is.list(population)) {
      stop(
        "Invalid GateLab workspace: population '", population_id, "' is malformed.",
        call. = FALSE
      )
    }
    refs <- population$gate_refs
    if (is.null(refs)) refs <- list()
    if (!is.list(refs)) {
      stop(
        "Invalid GateLab workspace: population '", population_id,
        "' has invalid gate references.",
        call. = FALSE
      )
    }
    normalized_refs <- lapply(refs, function(ref) {
      if (!is.list(ref)) {
        stop(
          "Invalid GateLab workspace: population '", population_id,
          "' has a malformed gate reference.",
          call. = FALSE
        )
      }
      result <- list(
        gate_id = as.character(ref$gate_id),
        include = as.logical(ref$include)
      )
      if (!is.null(ref$quadrant)) result$quadrant <- as.numeric(ref$quadrant)
      result
    })
    list(
      population_id = as.character(population$population_id),
      name = as.character(population$name),
      gate_refs = normalized_refs,
      gate_logic = as.character(population$gate_logic),
      parent_id = if (is.null(population$parent_id)) NULL else
        as.character(population$parent_id),
      children = .gatelabr_json_character_vector(
        population$children,
        paste0("children for population '", population_id, "'")
      ),
      event_count = if (is.null(population$event_count)) NULL else
        as.numeric(population$event_count),
      percent_of_parent = if (is.null(population$percent_of_parent)) NULL else
        as.numeric(population$percent_of_parent)
    )
  })
  names(normalized_populations) <- population_ids

  global_scales <- list()
  if (is.list(parsed$scales) && is.list(parsed$scales$globalScales)) {
    global_scales <- lapply(
      parsed$scales$globalScales,
      .gatelabr_json_numeric_pair,
      label = "global scale range"
    )
  }
  # The space the core converts every gate from when it reloads this mirror, towards the space it
  # gates the sample in. Where R cannot tell the instrument the core decides for itself (flow when
  # nothing says otherwise), and a stamp of either space made it convert gates whose own `space`
  # already said where they live: display rectangles and polygons then selected no events. With
  # no stamp the core converts nothing, as it does for the canonical record in that case.
  gate_value_space <- switch(
    .gatelabr_sce_instrument(sce),
    flow = "raw",
    cytof = "display",
    NULL
  )
  workspace <- list(
    gates = normalized_gates,
    gate_order = .gatelabr_json_character_vector(gating$gate_order, "gate_order"),
    populations = normalized_populations,
    root_population_id = as.character(gating$root_population_id),
    active_population_id = if (is.null(gating$active_population_id)) NULL else
      as.character(gating$active_population_id),
    selected_gate_id = if (is.null(gating$selected_gate_id)) NULL else
      as.character(gating$selected_gate_id),
    gate_value_space = gate_value_space,
    global_scale_ranges = global_scales,
    version = 4L,
    saved_at = as.character(Sys.time())
  )
  .gatelabr_validate_workspace_graph(workspace)
  workspace
}

.gatelabr_validate_canonical_workspace_json <- function(
    sce,
    workspace_json,
    dataset_id,
    sample_column = NULL) {
  if (!is.character(workspace_json) || length(workspace_json) != 1L ||
      is.na(workspace_json) || !nzchar(workspace_json)) {
    stop("workspaceJson must be one non-empty JSON string.", call. = FALSE)
  }
  parsed <- tryCatch(
    jsonlite::fromJSON(workspace_json, simplifyVector = FALSE),
    error = function(cause) {
      stop("GateLab supplied unreadable workspace JSON: ", conditionMessage(cause), call. = FALSE)
    }
  )
  if (!is.list(parsed) || !identical(parsed$format, "gatelab-workspace")) {
    stop("GateLab supplied an unsupported workspace format.", call. = FALSE)
  }
  # Version 4 is the version 2 layout of a workspace that needs a feature an older GateLab would
  # misread (a grid gate, FlowJo's biex table, a half-open rectangle, a matrix a workspace
  # supplied), listed in requiredFeatures. GateLab writes it for a hosted save as for a file, so
  # that a GateLab predating the feature refuses the SCE's copy by its version. The JSON is stored
  # as written, and the mirror below is built from the version 2 layout it shares.
  # The version must be the number 2, 3 or 4. It was read with as.integer(), so 4.5 and the string
  # "4" were stored as version 4, as 2.5 and 3.5 were as 2 and 3.
  version <- parsed$version
  if (!is.numeric(version) || length(version) != 1L || is.na(version) ||
      !version %in% c(2, 3, 4)) {
    stop(
      "GateLabR can store GateLab workspace versions 2, 3 and 4 only.",
      call. = FALSE
    )
  }
  version <- as.integer(version)

  partition <- .gatelabr_sample_partition(
    sce,
    sample_column,
    include_metadata = FALSE
  )
  expected_sample_ids <- paste0(
    dataset_id,
    ":",
    vapply(partition$samples, `[[`, character(1), "id")
  )
  samples <- parsed$samples
  if (!is.list(samples) || length(samples) != length(expected_sample_ids)) {
    stop("The workspace sample list no longer matches this SCE.", call. = FALSE)
  }
  actual_sample_ids <- vapply(samples, function(sample) {
    if (!is.list(sample) || !is.character(sample$sampleId) ||
        length(sample$sampleId) != 1L) return("")
    sample$sampleId
  }, character(1))
  if (!identical(actual_sample_ids, expected_sample_ids)) {
    stop("The workspace sample identities no longer match this SCE.", call. = FALSE)
  }
  if (identical(version, 3L)) {
    if (!is.list(parsed$compensation) ||
        !is.list(parsed$compensation$lineages)) {
      stop("The version 3 workspace has invalid compensation state.",
           call. = FALSE)
    }
    state <- .gatelabr_compensation_state(sce)
    for (sample_index in seq_along(samples)) {
      assay <- samples[[sample_index]]$assay
      if (!is.list(assay) ||
          !identical(assay$schema, "gatelab.sample-assay-binding.v1")) {
        stop("The version 3 workspace has an invalid sample assay binding.",
             call. = FALSE)
      }
      binding <- assay$compensatedLayer
      if (is.null(binding)) next
      if (!is.list(binding) || !is.character(binding$profileId) ||
          length(binding$profileId) != 1L) {
        stop("The version 3 workspace has an invalid compensated layer.",
             call. = FALSE)
      }
      sample_id <- substring(
        actual_sample_ids[[sample_index]],
        nchar(dataset_id) + 2L
      )
      application <- Filter(
        function(candidate) {
          identical(candidate$profile_id, binding$profileId) &&
            sample_id %in% candidate$target_sample_ids &&
            candidate$output_assay_id %in%
              SummarizedExperiment::assayNames(sce)
        },
        state$applications
      )
      if (length(application) != 1L) {
        stop(
          "The workspace refers to a compensated assay that is not current in this SCE.",
          call. = FALSE
        )
      }
      stored_profile <- jsonlite::fromJSON(
        application[[1]]$profile_json,
        simplifyVector = FALSE
      )
      if (!identical(stored_profile$profileHash, binding$profileHash)) {
        stop("The workspace compensation profile does not match the SCE assay.",
             call. = FALSE)
      }
    }
  }

  legacy <- .gatelabr_legacy_workspace_from_canonical(parsed, sce)
  channel_ids <- vapply(
    .gatelabr_channel_descriptors(sce),
    `[[`,
    character(1),
    "id"
  )
  # A gate on a channel this SCE lacks selects no events, and is stored and named rather than
  # refused: a refusal stopped every save of the session, and so every edit, from reaching the
  # object (workspace_channels.R).
  absent_gates <- .gatelabr_gates_on_absent_channels(
    .gatelabr_workspace_gate_records(parsed),
    channel_ids
  )
  list(
    parsed = parsed,
    legacy = legacy,
    channel_ids = channel_ids,
    absent_gates = absent_gates,
    sample_ids = .gatelabr_partition_sample_ids(partition)
  )
}

# A revision conflict carries the numbers the browser needs to recover, not just a message.
#
# The browser learns the stored revision only from a successful write, so a write that lands
# while its response is lost -- a closing session, a reconnect, a replaced tab -- leaves the
# browser permanently behind and every later save failing. Reporting the current revision and
# the id of whoever wrote it lets a browser recognise its own lost write and resync, instead of
# dead-ending until the user reloads.
.gatelabr_revision_conflict <- function(expected_revision, current_revision, writer_id) {
  structure(
    list(
      message = paste0(
        "Workspace revision conflict: the browser expected revision ",
        expected_revision, " but the SCE is at revision ", current_revision,
        ". Another session wrote to this SCE; reload GateLabR before saving again."
      ),
      call = NULL,
      expected_revision = expected_revision,
      current_revision = current_revision,
      writer_id = writer_id
    ),
    class = c("gatelabr_revision_conflict", "error", "condition")
  )
}

.gatelabr_store_host_workspace <- function(
    sce,
    dataset_id,
    expected_revision,
    client_revision,
    reason,
    workspace_json,
    writer_id = NULL,
    sample_column = NULL,
    memberships = NULL) {
  expected_revision <- suppressWarnings(as.integer(expected_revision))
  client_revision <- suppressWarnings(as.integer(client_revision))
  if (length(expected_revision) != 1L || is.na(expected_revision) ||
      expected_revision < 0L) {
    stop("expectedRevision must be a non-negative integer.", call. = FALSE)
  }
  if (length(client_revision) != 1L || is.na(client_revision) ||
      client_revision < 0L) {
    stop("clientRevision must be a non-negative integer.", call. = FALSE)
  }
  if (!identical(reason, "autosave") && !identical(reason, "explicit")) {
    stop("Workspace write reason must be 'autosave' or 'explicit'.", call. = FALSE)
  }
  if (is.null(writer_id)) {
    writer_id <- NA_character_
  } else {
    writer_id <- as.character(writer_id)
    writer_id <- if (length(writer_id) == 1L && !is.na(writer_id) &&
                     nzchar(writer_id)) writer_id else NA_character_
  }
  current <- .gatelabr_canonical_workspace_record(sce)
  current_revision <- if (is.null(current)) 0L else current$revision
  if (!identical(expected_revision, current_revision)) {
    stored <- S4Vectors::metadata(sce)$gatelab_workspace
    stored_writer <- if (is.list(stored) && is.character(stored$writer_id) &&
                         length(stored$writer_id) == 1L) {
      stored$writer_id
    } else {
      NA_character_
    }
    stop(.gatelabr_revision_conflict(
      expected_revision,
      current_revision,
      stored_writer
    ))
  }

  validated <- .gatelabr_validate_canonical_workspace_json(
    sce,
    workspace_json,
    dataset_id = dataset_id,
    sample_column = sample_column
  )
  revision <- current_revision + 1L
  saved_at <- format(
    Sys.time(),
    "%Y-%m-%dT%H:%M:%OS3%z",
    tz = "UTC"
  )
  md <- S4Vectors::metadata(sce)
  # cbind() keeps every object's metadata, so a combined object can hold several records under
  # each name, and `$` reaches only the first. The records written below are this object's; the
  # others describe objects it no longer is. Left in place, a second memberships record kept a
  # combined object refused even after the save the refusal asks for (memberships.R).
  for (name in c("gatelab_workspace", "gating_workspace")) {
    extra <- which(names(md) == name)[-1L]
    if (length(extra) > 0L) md <- md[-extra]
  }
  # Memberships arrive with an explicit save and stay with the record through every autosave
  # after it, which carries geometry only. Their own revision says which workspace they belong to.
  previous <- md$gatelab_workspace
  stored_memberships <- if (!is.null(memberships)) {
    .gatelabr_pack_host_memberships(
      sce,
      memberships,
      revision = revision,
      saved_at = saved_at,
      sample_column = sample_column
    )
  } else if (is.list(previous) && is.list(previous$memberships)) {
    previous$memberships
  } else {
    NULL
  }
  md$gatelab_workspace <- list(
    format = "gatelab-sce-workspace",
    version = 1L,
    revision = revision,
    client_revision = client_revision,
    writer_id = writer_id,
    saved_at = saved_at,
    reason = reason,
    dataset_id = dataset_id,
    sample_column = sample_column,
    channel_ids = validated$channel_ids,
    event_count = ncol(sce),
    workspace_json = workspace_json
  )
  if (!is.null(stored_memberships)) {
    md$gatelab_workspace$memberships <- stored_memberships
  }
  # A save that brought memberships gives every event the id they are read back through, so they
  # follow the events through a reorder, a subset or a cbind (memberships.R).
  if (!is.null(memberships)) {
    event_ids <- stored_memberships$event_ids
    SummarizedExperiment::colData(sce)[[event_ids$column]] <-
      .gatelabr_event_ids(event_ids, ncol(sce))
  }
  # An explicit save that brought no memberships came from a core that predates them. Recording
  # the revision lets the accessors say so, instead of asking the user to press a button that
  # will not help until the core is updated.
  if (identical(reason, "explicit")) {
    md$gatelab_workspace$explicit_without_memberships <-
      if (is.null(memberships)) revision else NULL
  }
  # Keep the established R/Shiny interface usable while the React migration is
  # in progress. The canonical JSON above remains authoritative.
  md$gating_workspace <- validated$legacy
  md <- .gatelabr_record_sample_ids(md, validated$sample_ids)
  S4Vectors::metadata(sce) <- md
  # The axes the save was drawn on stay on the object's rows, as a GatingSet keeps its transforms.
  sce <- .gatelabr_write_rowdata_transforms(sce, validated$parsed$hostedChannelTransforms)
  result <- list(
    revision = revision,
    clientRevision = client_revision,
    savedAt = saved_at
  )
  if (!is.null(memberships)) {
    result$memberships <- list(
      hierarchies = nrow(stored_memberships$hierarchies),
      populations = nrow(stored_memberships$populations)
    )
  }
  absent <- validated$absent_gates
  if (nrow(absent)) {
    result$gatesOnAbsentChannels <- lapply(seq_len(nrow(absent)), function(index) {
      list(
        gateId = absent$gate_id[[index]],
        name = absent$name[[index]],
        channels = I(absent$channels[[index]])
      )
    })
  }
  list(sce = sce, result = result, absent_gates = absent)
}

.gatelabr_decode_membership_bits <- function(encoded, event_count) {
  if (!is.character(encoded) || length(encoded) != 1L || is.na(encoded)) {
    stop("Population membership payload must be base64 text.", call. = FALSE)
  }
  event_count <- suppressWarnings(as.integer(event_count))
  if (length(event_count) != 1L || is.na(event_count) || event_count < 0L) {
    stop("Population membership eventCount must be non-negative.", call. = FALSE)
  }
  raw <- tryCatch(
    base64enc::base64decode(encoded),
    error = function(cause) {
      stop("Population membership payload is not valid base64.", call. = FALSE)
    }
  )
  expected_bytes <- as.integer(ceiling(event_count / 8))
  if (length(raw) != expected_bytes) {
    stop(
      "Population membership payload has ",
      length(raw),
      " bytes; expected ",
      expected_bytes,
      ".",
      call. = FALSE
    )
  }
  if (event_count == 0L) return(logical(0))
  as.logical(as.integer(rawToBits(raw)[seq_len(event_count)]))
}

# One full-length membership from per-sample packed masks, in original SCE event order.
.gatelabr_assemble_membership <- function(
    sample_masks,
    partition,
    expected_sample_ids,
    population_name) {
  if (!is.list(sample_masks) || length(sample_masks) != length(expected_sample_ids)) {
    stop(
      "Population '", population_name,
      "' does not contain one membership mask per SCE sample.",
      call. = FALSE
    )
  }
  sample_ids <- vapply(sample_masks, function(mask) {
    if (!is.list(mask) || !is.character(mask$sampleId) ||
        length(mask$sampleId) != 1L) return("")
    mask$sampleId
  }, character(1))
  if (anyDuplicated(sample_ids) || !setequal(sample_ids, expected_sample_ids)) {
    stop(
      "Population '", population_name,
      "' has mismatched SCE sample identities.",
      call. = FALSE
    )
  }
  membership <- logical(sum(lengths(partition$event_indices)))
  unevaluated <- list(samples = character(0), events = integer(0), notes = character(0))
  for (sample_index in seq_along(expected_sample_ids)) {
    sample_id <- expected_sample_ids[[sample_index]]
    mask <- sample_masks[[match(sample_id, sample_ids)]]
    expected_events <- length(partition$event_indices[[sample_index]])
    supplied_events <- suppressWarnings(as.integer(mask$eventCount))
    if (length(supplied_events) != 1L || is.na(supplied_events) ||
        supplied_events != expected_events) {
      stop(
        "Population '", population_name,
        "' has the wrong event count for sample '", sample_id, "'.",
        call. = FALSE
      )
    }
    label <- partition$samples[[sample_index]]$label
    note <- .gatelabr_not_evaluated_note(mask, population_name, label)
    if (!is.null(note)) {
      membership[partition$event_indices[[sample_index]]] <- NA
      unevaluated$samples <- c(unevaluated$samples, label)
      unevaluated$events <- c(unevaluated$events, expected_events)
      unevaluated$notes <- c(unevaluated$notes, note)
      next
    }
    membership[partition$event_indices[[sample_index]]] <-
      .gatelabr_decode_membership_bits(
        mask$membershipBitsBase64,
        expected_events
      )
  }
  if (length(unevaluated$samples) > 0L) {
    warning(
      "Population '", population_name, "' was not evaluated for ",
      length(unevaluated$samples),
      if (length(unevaluated$samples) == 1L) " sample" else " samples",
      ", so its events there are NA, not outside:\n",
      paste0(
        "  sample '", unevaluated$samples, "' (", unevaluated$events,
        ifelse(unevaluated$events == 1L, " event", " events"), "): ", unevaluated$notes,
        collapse = "\n"
      ),
      call. = FALSE
    )
    # The notes travel with the membership so a save can keep them for the readers to repeat.
    attr(membership, "not_evaluated") <- unevaluated[c("samples", "notes")]
  }
  membership
}

# A sample's note that a population was not evaluated for it, or NULL when it was. GateLab sends
# a population that the tree a file is gated under has no counterpart for (a copy whose structure
# was changed) with no bits and this note. Its events there are unknown, not outside, so they
# become NA; FALSE would read in R as a finding that they are outside.
.gatelabr_not_evaluated_note <- function(mask, population_name, sample_label) {
  note <- mask$notEvaluated
  if (is.null(note)) return(NULL)
  if (!is.character(note) || length(note) != 1L || is.na(note) || !nzchar(trimws(note))) {
    stop(
      "Population '", population_name, "' has a malformed not-evaluated note for sample '",
      sample_label, "'.",
      call. = FALSE
    )
  }
  if (!identical(mask$membershipBitsBase64, "")) {
    stop(
      "Population '", population_name, "' is marked not evaluated for sample '",
      sample_label, "' but carries membership bits.",
      call. = FALSE
    )
  }
  note
}

.gatelabr_write_host_coldata <- function(
    sce,
    dataset_id,
    workspace_revision,
    columns,
    overwrite = FALSE,
    sample_column = NULL) {
  current <- .gatelabr_canonical_workspace_record(sce)
  current_revision <- if (is.null(current)) 0L else current$revision
  workspace_revision <- suppressWarnings(as.integer(workspace_revision))
  if (length(workspace_revision) != 1L || is.na(workspace_revision) ||
      !identical(workspace_revision, current_revision)) {
    stop(
      "Population memberships do not match the workspace revision stored in the SCE.",
      call. = FALSE
    )
  }
  if (!is.list(columns) || length(columns) == 0L) {
    stop("Select at least one population to export.", call. = FALSE)
  }
  overwrite <- isTRUE(overwrite)
  partition <- .gatelabr_sample_partition(
    sce,
    sample_column,
    include_metadata = FALSE
  )
  expected_sample_ids <- vapply(partition$samples, `[[`, character(1), "id")
  existing_columns <- colnames(SummarizedExperiment::colData(sce))

  prepared <- lapply(columns, function(column) {
    if (!is.list(column)) stop("A colData export entry is malformed.", call. = FALSE)
    column_name <- as.character(column$columnName)
    population_id <- as.character(column$populationId)
    population_name <- as.character(column$populationName)
    in_label <- as.character(column$inLabel)
    out_label <- as.character(column$outLabel)
    scalar_values <- list(
      columnName = column_name,
      populationId = population_id,
      populationName = population_name,
      inLabel = in_label,
      outLabel = out_label
    )
    if (any(vapply(
      scalar_values,
      function(value) length(value) != 1L || is.na(value) || !nzchar(trimws(value)),
      logical(1)
    ))) {
      stop("Population export names and labels must be non-empty strings.", call. = FALSE)
    }
    if (identical(in_label, out_label)) {
      stop("Inside and outside labels must differ.", call. = FALSE)
    }
    if (column_name %in% existing_columns && !overwrite) {
      stop(
        "colData already contains '", column_name,
        "'. Enable overwrite or choose another name.",
        call. = FALSE
      )
    }

    membership <- .gatelabr_assemble_membership(
      column$sampleMasks,
      partition,
      expected_sample_ids,
      population_name
    )
    list(
      column_name = column_name,
      population_id = population_id,
      membership = membership,
      in_label = in_label,
      out_label = out_label
    )
  })
  column_names <- vapply(prepared, `[[`, character(1), "column_name")
  if (anyDuplicated(column_names)) {
    stop("Each exported population needs a unique colData column name.", call. = FALSE)
  }

  cd <- SummarizedExperiment::colData(sce)
  for (entry in prepared) {
    # An event of a sample the population was not evaluated for stays NA, under neither label.
    cd[[entry$column_name]] <- factor(
      entry$membership,
      levels = c(TRUE, FALSE),
      labels = c(entry$in_label, entry$out_label)
    )
  }
  SummarizedExperiment::colData(sce) <- cd
  list(
    sce = sce,
    result = list(columns = lapply(prepared, function(entry) {
      list(
        columnName = entry$column_name,
        populationId = entry$population_id,
        memberCount = sum(entry$membership, na.rm = TRUE)
      )
    }))
  )
}

.gatelabr_decode_categorical_codes <- function(
    sample_values,
    event_count,
    level_count,
    column_name,
    sample_id) {
  has_constant <- !is.null(sample_values$constantCode)
  has_payload <- is.character(sample_values$codesBase64) &&
    length(sample_values$codesBase64) == 1L &&
    !is.na(sample_values$codesBase64) &&
    nzchar(sample_values$codesBase64)
  if (identical(has_constant, has_payload)) {
    stop(
      "Categorical column '", column_name, "' must provide exactly one of ",
      "constantCode or codesBase64 for sample '", sample_id, "'.",
      call. = FALSE
    )
  }
  if (has_constant) {
    code <- suppressWarnings(as.integer(sample_values$constantCode))
    if (length(code) != 1L || is.na(code)) {
      stop(
        "Categorical column '", column_name,
        "' has an invalid constant code for sample '", sample_id, "'.",
        call. = FALSE
      )
    }
    codes <- rep.int(code, event_count)
  } else {
    raw <- tryCatch(
      base64enc::base64decode(sample_values$codesBase64),
      error = function(...) raw(0)
    )
    if (length(raw) != event_count) {
      stop(
        "Categorical column '", column_name, "' has ", length(raw),
        " codes for sample '", sample_id, "'; expected ", event_count, ".",
        call. = FALSE
      )
    }
    codes <- as.integer(raw)
  }
  valid <- codes == 255L | (codes >= 0L & codes < level_count)
  if (anyNA(valid) || any(!valid)) {
    stop(
      "Categorical column '", column_name,
      "' contains a code outside its declared levels for sample '",
      sample_id, "'.",
      call. = FALSE
    )
  }
  codes
}

.gatelabr_write_host_categorical_coldata <- function(
    sce,
    columns,
    overwrite = FALSE,
    sample_column = NULL) {
  if (!is.list(columns) || length(columns) == 0L) {
    stop("Select at least one categorical column to write.", call. = FALSE)
  }
  overwrite <- isTRUE(overwrite)
  partition <- .gatelabr_sample_partition(
    sce,
    sample_column,
    include_metadata = FALSE
  )
  expected_sample_ids <- vapply(partition$samples, `[[`, character(1), "id")
  existing_columns <- colnames(SummarizedExperiment::colData(sce))

  prepared <- lapply(columns, function(column) {
    if (!is.list(column)) {
      stop("A categorical colData entry is malformed.", call. = FALSE)
    }
    column_name <- as.character(column$columnName)
    if (length(column_name) != 1L || is.na(column_name) ||
        !nzchar(trimws(column_name))) {
      stop("Categorical colData names must be non-empty strings.",
           call. = FALSE)
    }
    column_name <- trimws(column_name)
    if (column_name %in% existing_columns && !overwrite) {
      stop(
        "colData already contains '", column_name,
        "'. Enable overwrite or choose another name.",
        call. = FALSE
      )
    }
    levels <- as.character(unlist(column$levels, use.names = FALSE))
    if (length(levels) >= 255L || anyNA(levels) ||
        any(!nzchar(levels)) || anyDuplicated(levels)) {
      stop(
        "Categorical column '", column_name,
        "' must declare fewer than 255 unique, non-empty levels.",
        call. = FALSE
      )
    }
    sample_values <- column$sampleValues
    if (!is.list(sample_values) ||
        length(sample_values) != length(expected_sample_ids)) {
      stop(
        "Categorical column '", column_name,
        "' does not contain one value payload per SCE sample.",
        call. = FALSE
      )
    }
    sample_ids <- vapply(sample_values, function(value) {
      if (!is.list(value) || !is.character(value$sampleId) ||
          length(value$sampleId) != 1L) return("")
      value$sampleId
    }, character(1))
    if (anyDuplicated(sample_ids) || !setequal(sample_ids, expected_sample_ids)) {
      stop(
        "Categorical column '", column_name,
        "' has mismatched SCE sample identities.",
        call. = FALSE
      )
    }

    values <- rep(NA_character_, ncol(sce))
    for (sample_index in seq_along(expected_sample_ids)) {
      sample_id <- expected_sample_ids[[sample_index]]
      supplied <- sample_values[[match(sample_id, sample_ids)]]
      expected_events <- length(partition$event_indices[[sample_index]])
      supplied_events <- suppressWarnings(as.integer(supplied$eventCount))
      if (length(supplied_events) != 1L || is.na(supplied_events) ||
          supplied_events != expected_events) {
        stop(
          "Categorical column '", column_name,
          "' has the wrong event count for sample '", sample_id, "'.",
          call. = FALSE
        )
      }
      codes <- .gatelabr_decode_categorical_codes(
        supplied,
        expected_events,
        length(levels),
        column_name,
        sample_id
      )
      present <- codes != 255L
      sample_result <- rep(NA_character_, expected_events)
      if (any(present)) sample_result[present] <- levels[codes[present] + 1L]
      values[partition$event_indices[[sample_index]]] <- sample_result
    }
    list(column_name = column_name, levels = levels, values = values)
  })
  column_names <- vapply(prepared, `[[`, character(1), "column_name")
  if (anyDuplicated(column_names)) {
    stop("Each categorical colData write needs a unique column name.",
         call. = FALSE)
  }

  cd <- SummarizedExperiment::colData(sce)
  for (entry in prepared) {
    cd[[entry$column_name]] <- factor(entry$values, levels = entry$levels)
  }
  SummarizedExperiment::colData(sce) <- cd
  list(
    sce = sce,
    result = list(columns = lapply(prepared, function(entry) {
      counts <- table(
        factor(entry$values, levels = entry$levels),
        useNA = "no"
      )
      list(
        columnName = entry$column_name,
        valueCounts = as.list(as.integer(counts)) |>
          stats::setNames(names(counts)),
        missingCount = sum(is.na(entry$values))
      )
    }))
  )
}

.gatelabr_write_host_rowdata_labels <- function(
    sce,
    expected_revision,
    changes) {
  current_revision <- .gatelabr_rowdata_revision(sce)
  expected_revision <- suppressWarnings(as.numeric(expected_revision))
  if (length(expected_revision) != 1L || !is.finite(expected_revision) ||
      !identical(expected_revision, current_revision)) {
    stop(
      "Panel labels do not match the current SCE rowData revision.",
      call. = FALSE
    )
  }
  if (!is.list(changes) || length(changes) == 0L) {
    stop("Select at least one panel label to write.", call. = FALSE)
  }
  descriptors <- .gatelabr_channel_descriptors(sce)
  channel_ids <- vapply(descriptors, `[[`, character(1), "id")
  prepared <- lapply(changes, function(change) {
    if (!is.list(change) || !is.character(change$channelId) ||
        length(change$channelId) != 1L || is.na(change$channelId) ||
        !is.character(change$label) || length(change$label) != 1L ||
        is.na(change$label)) {
      stop("A panel-label write entry is malformed.", call. = FALSE)
    }
    channel_id <- change$channelId
    position <- match(channel_id, channel_ids)
    if (is.na(position)) {
      stop("Panel label targets unknown channel '", channel_id, "'.",
           call. = FALSE)
    }
    label <- trimws(change$label)
    if (nchar(label, type = "chars") > 1024L) {
      stop("Panel labels cannot exceed 1024 characters.", call. = FALSE)
    }
    list(channel_id = channel_id, position = position, label = label)
  })
  supplied_ids <- vapply(prepared, `[[`, character(1), "channel_id")
  if (anyDuplicated(supplied_ids)) {
    stop("Each panel channel may be written only once.", call. = FALSE)
  }

  rd <- SummarizedExperiment::rowData(sce)
  current <- if ("gatelabr_label" %in% colnames(rd)) {
    as.character(rd$gatelabr_label)
  } else {
    rep(NA_character_, nrow(sce))
  }
  next_labels <- current
  for (entry in prepared) {
    next_labels[[entry$position]] <- if (nzchar(entry$label)) {
      entry$label
    } else {
      NA_character_
    }
  }
  changed <- !(
    (is.na(current) & is.na(next_labels)) |
      (!is.na(current) & !is.na(next_labels) & current == next_labels)
  )
  changed_ids <- channel_ids[changed]
  if (any(changed)) {
    rd$gatelabr_label <- next_labels
    SummarizedExperiment::rowData(sce) <- rd
    md <- S4Vectors::metadata(sce)
    md$gatelabr_rowdata_revision <- current_revision + 1
    S4Vectors::metadata(sce) <- md
  }
  list(
    sce = sce,
    result = list(
      revision = if (any(changed)) current_revision + 1 else current_revision,
      changedChannelIds = unname(changed_ids)
    )
  )
}

.gatelabr_handle_host_request <- function(
    sce,
    request,
    dataset_id,
    sample_column = NULL,
    session = NULL) {
  if (!is.list(request) || !is.character(request$operation) ||
      length(request$operation) != 1L || !is.list(request$payload)) {
    stop("GateLab supplied a malformed host request.", call. = FALSE)
  }
  payload <- request$payload
  if (!is.character(payload$datasetId) || length(payload$datasetId) != 1L ||
      !identical(payload$datasetId, dataset_id)) {
    stop("The host request targets a different SCE dataset.", call. = FALSE)
  }
  # A GatingSet is written in place, on its own parts (gatingset_host.R).
  if (.gatelabr_is_gatingset(sce)) {
    return(.gatelabr_handle_gatingset_request(sce, request, dataset_id = dataset_id, session = session))
  }

  if (identical(request$operation, "write-workspace")) {
    return(.gatelabr_store_host_workspace(
      sce,
      dataset_id = dataset_id,
      expected_revision = payload$expectedRevision,
      client_revision = payload$clientRevision,
      reason = payload$reason,
      workspace_json = payload$workspaceJson,
      writer_id = payload$writerId,
      sample_column = sample_column,
      memberships = payload$memberships
    ))
  }
  if (identical(request$operation, "write-coldata")) {
    contract_version <- suppressWarnings(as.integer(payload$contractVersion))
    if (length(contract_version) != 1L || is.na(contract_version) ||
        !identical(contract_version, .gatelabr_coldata_contract_version)) {
      stop("GateLab supplied an incompatible colData contract.", call. = FALSE)
    }
    return(.gatelabr_write_host_coldata(
      sce,
      dataset_id = dataset_id,
      workspace_revision = payload$workspaceRevision,
      columns = payload$columns,
      overwrite = payload$overwrite,
      sample_column = sample_column
    ))
  }
  if (identical(request$operation, "read-categorical-coldata")) {
    contract_version <- suppressWarnings(as.integer(payload$contractVersion))
    if (length(contract_version) != 1L || is.na(contract_version) ||
        !identical(contract_version, .gatelabr_coldata_contract_version)) {
      stop("GateLab supplied an incompatible colData contract.", call. = FALSE)
    }
    return(.gatelabr_read_host_categorical_coldata(
      sce,
      column_name = payload$columnName,
      sample_column = sample_column
    ))
  }
  if (identical(request$operation, "write-categorical-coldata")) {
    contract_version <- suppressWarnings(as.integer(payload$contractVersion))
    if (length(contract_version) != 1L || is.na(contract_version) ||
        !identical(contract_version, .gatelabr_coldata_contract_version)) {
      stop("GateLab supplied an incompatible categorical colData contract.",
           call. = FALSE)
    }
    return(.gatelabr_write_host_categorical_coldata(
      sce,
      columns = payload$columns,
      overwrite = payload$overwrite,
      sample_column = sample_column
    ))
  }
  if (identical(request$operation, "write-rowdata-labels")) {
    contract_version <- suppressWarnings(as.integer(payload$contractVersion))
    if (length(contract_version) != 1L || is.na(contract_version) ||
        !identical(contract_version, .gatelabr_rowdata_contract_version)) {
      stop("GateLab supplied an incompatible rowData contract.",
           call. = FALSE)
    }
    return(.gatelabr_write_host_rowdata_labels(
      sce,
      expected_revision = payload$expectedRevision,
      changes = payload$changes
    ))
  }
  if (identical(request$operation, "apply-compensation")) {
    contract_version <- suppressWarnings(as.integer(payload$contractVersion))
    if (length(contract_version) != 1L || is.na(contract_version) ||
        !identical(
          contract_version,
          .gatelabr_host_compensation_contract_version
        )) {
      stop("GateLab supplied an incompatible compensation contract.",
           call. = FALSE)
    }
    applied <- .gatelabr_apply_host_compensation(
      sce,
      dataset_id = dataset_id,
      profile_json = payload$profileJson,
      targets = payload$targets,
      worker_count = payload$workerCount,
      sample_column = sample_column
    )
    if (!is.null(session)) {
      applied$result$targets <- .gatelabr_register_host_compensation_targets(
        session,
        applied$sce,
        applied$result,
        dataset_id = dataset_id,
        sample_column = sample_column
      )
    }
    return(applied)
  }
  if (identical(request$operation, "adopt-compensated-assay")) {
    contract_version <- suppressWarnings(as.integer(payload$contractVersion))
    if (length(contract_version) != 1L || is.na(contract_version) ||
        !identical(
          contract_version,
          .gatelabr_host_compensation_contract_version
        )) {
      stop("GateLab supplied an incompatible compensation contract.",
           call. = FALSE)
    }
    adopted <- .gatelabr_adopt_host_compensation(
      sce,
      dataset_id = dataset_id,
      profile_json = payload$profileJson,
      output_assay_id = payload$outputAssayId,
      expected_output_assay_revision =
        payload$expectedOutputAssayRevision,
      targets = payload$targets,
      sample_column = sample_column
    )
    if (!is.null(session)) {
      adopted$result$targets <- .gatelabr_register_host_compensation_targets(
        session,
        adopted$sce,
        adopted$result,
        dataset_id = dataset_id,
        sample_column = sample_column
      )
    }
    return(adopted)
  }
  stop("Unsupported GateLab host operation '", request$operation, "'.", call. = FALSE)
}

# Register session-scoped, lazy binary resources and send the compact manifest
# consumed by createShinySceHost() in the canonical GateLab React bundle.
.gatelabr_register_host_manifest <- function(
    session,
    sce,
    dataset_id = "gatelabr-sce",
    label = dataset_id,
    sample_column = NULL,
    message_type = "gatelabr-host-manifest",
    notices = NULL) {
  if (is.null(session) ||
      !is.function(session$registerDataObj) ||
      !is.function(session$sendCustomMessage)) {
    stop("session must provide registerDataObj() and sendCustomMessage().", call. = FALSE)
  }
  # A GatingSet is served from its own parts (gatingset_host.R).
  if (.gatelabr_is_gatingset(sce)) {
    return(.gatelabr_register_gatingset_manifest(
      session, sce, dataset_id = dataset_id, label = label, message_type = message_type
    ))
  }
  partition <- .gatelabr_sample_partition(sce, sample_column)
  descriptor <- .gatelabr_sce_dataset_descriptor(
    sce,
    dataset_id = dataset_id,
    label = label,
    sample_column = sample_column,
    sample_partition = partition,
    notices = notices
  )
  assay_names <- SummarizedExperiment::assayNames(sce)

  resources <- lapply(seq_along(descriptor$samples), function(sample_index) {
    sample_descriptor <- descriptor$samples[[sample_index]]
    event_indices <- partition$event_indices[[sample_index]]
    prefix <- paste0(
      "gatelabr-",
      sample_index,
      "-",
      substr(gsub("[^A-Za-z0-9]", "", dataset_id), 1L, 24L)
    )
    assay_urls <- stats::setNames(
      lapply(seq_along(assay_names), function(assay_index) {
        .gatelabr_register_assay_resource(
          session,
          paste0(prefix, "-assay-", assay_index),
          sce,
          assay_names[[assay_index]],
          event_indices
        )
      }),
      assay_names
    )
    event_url <- .gatelabr_register_event_index_resource(
      session,
      paste0(prefix, "-events"),
      event_indices
    )
    list(
      datasetId = dataset_id,
      sampleId = sample_descriptor$id,
      eventIndexUrl = event_url,
      assayUrls = assay_urls
    )
  })

  manifest <- list(
    contractVersion = .gatelabr_dataset_contract_version,
    datasets = list(descriptor),
    resources = resources,
    workspace = .gatelabr_host_workspace_envelope(
      sce,
      dataset_id = dataset_id
    ),
    compensationApplications =
      .gatelabr_host_compensation_applications(sce, dataset_id)
  )
  session$sendCustomMessage(message_type, manifest)
  invisible(manifest)
}
