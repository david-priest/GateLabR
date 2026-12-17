# Reading a standalone GateLab workspace file (.gatelab) into R.
#
# A .gatelab is either a portable bundle, a ZIP holding workspace.json and one FCS file per sample
# at the sample's dataPath, or a linked workspace, the JSON alone, whose FCS files are found again
# by name and checked against the acquisition each sample recorded (GateLab's fileIdentity.ts).
# The import builds a SingleCellExperiment from the FCS files and stores the workspace on it as a
# hosted save stores one, so launchGatingApp() opens it with its tree, gates, tailoring, groups and
# scales.
#
# GateLabR evaluates no gate (memberships.R). The channel ids are the keys GateLab gives the files
# (resolveChannels, src/engine/channels.ts), derived again here from $PnN and $PnS; that is a second
# implementation of a rule, so the import checks every channel the workspace names against the
# object and stops by name on any it lacks. Memberships come from the embedded core's evaluator
# when it has one and Node.js is installed, and otherwise from the app's "Save to SCE".
#
# A compensated workspace is read with its compensated values beside the file's: the evaluator
# hands over the values GateLab's engine compensated each sample with (its compensatedColumns
# option), and they become a second linear assay, adopted as GateLabR adopts an existing
# compensated assay, under the workspace GateLab restated as version 3 for that adoption
# (adoptedWorkspaceJson). GateLabR never computes them with its own solvers.

.gatelabr_imported_dataset_id <- "sce-gatelab-workspace"

#' Read a GateLab workspace file into R
#'
#' Builds a `SingleCellExperiment` (or a flowWorkspace `GatingSet`) from a standalone GateLab
#' workspace, with the workspace stored on it so that [launchGatingApp()] opens it with its gates,
#' populations, hierarchies, tailored gates, groups, scales and channel labels in place.
#'
#' A portable workspace (GateLab's "Save Portable Copy…") carries its FCS files and needs nothing
#' else. A linked workspace is the JSON alone: give the folder its FCS files are in as `fcs_dir`
#' (searched with its subfolders). Each sample's file is found by its file name and checked against
#' the acquisition keywords the workspace recorded for it (`$TOT`, `$DATE`, `$BTIM`, `$ETIM`,
#' `GUID`); a file of that name recording another acquisition is refused.
#'
#' The FCS files are read with [flowCore::read.FCS()], uncompensated and untruncated, with no
#' display transform; integer data stored with log amplification are linearised, as GateLab reads
#' them. The object has one assay, `counts`, of these linear values, one column per event in file
#' order and the samples in the workspace's order; `colData` holds `sample_id` (the sample's
#' metadata `sample_id` in GateLab, else its file name), `file_name` and the workspace's other
#' per-sample metadata; `rowData` holds `pnn` and `pns` ($PnN and $PnS). The row names are the
#' channel keys GateLab gives the files: the marker where the file states one, otherwise `$PnN`,
#' repeats told apart as GateLab tells them apart, and the raw detector channels of a spectrally
#' unmixed file left out as GateLab leaves them out. Every channel a gate, scale, channel setting
#' or label in the workspace names must be one of these, or the import stops and names it.
#'
#' Which events each population holds is decided by GateLab's engine alone. When the embedded
#' GateLab core can evaluate a workspace and Node.js is on the `PATH`, the memberships are computed
#' by it and stored as "Save to SCE" stores them, so [gatelabPopulations()] and the other readers
#' work at once. Otherwise the object carries the workspace without memberships: open it with
#' [launchGatingApp()] and press "Save to SCE" to store them.
#'
#' A workspace that compensates samples (compensation on, a matrix saved with the workspace, or
#' a compensation profile in a version 3 workspace) is read with the compensated values GateLab's
#' engine computes, never with GateLabR's own solvers, whose values could put an event on a gate
#' edge on the other side of it. They are computed by the embedded GateLab core under Node.js
#' (or taken from a portable workspace that carries them) and stored as a second linear assay,
#' `gatelab_compensated`, beside `counts`, in which only the channels the matrix compensates
#' differ. The assay is registered as an existing compensated assay is adopted in the app
#' (solver identity `r-external-precomputed-v1`), with the matrix or profile GateLab compensated
#' each sample with, and the workspace is stored restated as version 3, each sample bound to it on
#' the layer it was saved on, so that [launchGatingApp()] opens with the compensated values active
#' and the original ones a switch away. The memberships are those of these values. Without
#' Node.js, or with a core that cannot hand the values over, a compensated workspace is refused,
#' with the samples named.
#'
#' FCS files that [gatelabWriteWorkspace()] wrote from a compensated assay (keyword
#' `GATELABR_COMPENSATED_VALUES`), or that GateLab exported compensated (`GATELAB_ASSAY` =
#' `compensated`), are read into `counts` with its role stated as compensated
#' (`metadata(sce)$gatelabr_assay_roles`), so they are not compensated again; files of which only
#' some carry it, or carrying it under a workspace that turns compensation on, are refused.
#'
#' @param file Path to a `.gatelab` file.
#' @param fcs_dir For a linked workspace, the folder holding its FCS files. Not used for a
#'   portable workspace.
#' @param as `"SingleCellExperiment"` (the default) or `"GatingSet"`. A `GatingSet` is built from
#'   the `SingleCellExperiment` by [gatelabGatingSet()], which needs the memberships. A GatingSet
#'   holds one set of values per sample: from a compensated workspace, the values each sample was
#'   gated on, with its workspace restated with compensation off. A sample gated on a flow
#'   compensated layer holds its uncompensated values compensated by
#'   `flowWorkspace::compensate()` with the matrix GateLab used, before the transforms, so
#'   flowWorkspace records it as compensated, as for a FlowJo import. A CyTOF NNLS layer has no
#'   flowWorkspace form: the sample holds GateLab's compensated values, and the keyword
#'   `GATELAB_COMPENSATED_VALUES` on it records the profile (kind, method, profile and matrix
#'   hashes). The GatingSet host refuses to compensate a GatingSet in which any sample is
#'   compensated or carries that keyword.
#' @return A `SingleCellExperiment`, or a `GatingSet` when `as = "GatingSet"`.
#' @seealso [gatelabPopulations()] to read the memberships; [launchGatingApp()] to open the result.
#' @export
gatelabReadWorkspace <- function(file, fcs_dir = NULL, as = c("SingleCellExperiment", "GatingSet")) {
  as <- match.arg(as)
  source <- .gatelabr_read_workspace_source(file, fcs_dir)
  on.exit(if (!is.null(source$dir)) unlink(source$dir, recursive = TRUE), add = TRUE)

  compensated <- .gatelabr_workspace_compensated(source$parsed)
  built <- .gatelabr_workspace_sce(source)
  sce <- built$sce
  .gatelabr_check_workspace_channels(source$parsed, built$channels)
  sce <- .gatelabr_mark_compensated_files(sce, built$compensated_values, compensated)

  dataset_id <- .gatelabr_imported_dataset_id
  compensated_dir <- NULL
  if (any(compensated)) {
    compensated_dir <- tempfile("gatelab-compensated-")
    dir.create(compensated_dir)
    on.exit(unlink(compensated_dir, recursive = TRUE), add = TRUE)
  }
  evaluated <- .gatelabr_workspace_memberships(source, built, compensated_dir = compensated_dir)
  parsed <- source$parsed
  if (any(compensated)) {
    if (is.null(evaluated$memberships)) {
      .gatelabr_refuse_compensated_workspace(names(compensated)[compensated], evaluated$reason)
    }
    adopted <- .gatelabr_adopt_workspace_compensation(
      sce,
      built,
      evaluated$result,
      compensated,
      compensated_dir,
      dataset_id
    )
    sce <- adopted$sce
    parsed <- adopted$parsed
  }
  workspace_json <- .gatelabr_workspace_json_for_host(
    parsed,
    dataset_id = dataset_id,
    labels = built$labels
  )
  stored <- .gatelabr_store_host_workspace(
    sce,
    dataset_id = dataset_id,
    expected_revision = 0L,
    client_revision = 0L,
    # An explicit save is one that brings memberships; without them the record reads as an
    # autosave, so the readers ask for "Save to SCE" rather than blaming the core.
    reason = if (is.null(evaluated$memberships)) "autosave" else "explicit",
    workspace_json = workspace_json,
    sample_column = "sample_id",
    memberships = evaluated$memberships
  )
  sce <- stored$sce

  if (is.null(evaluated$memberships)) {
    message(
      "GateLabR: the workspace's gates are on the object, without memberships: ",
      evaluated$reason, ". Open it with launchGatingApp() and press \"Save to SCE\" to store ",
      "which events each population holds."
    )
  }
  if (length(evaluated$notes)) message(paste0("GateLab: ", evaluated$notes, collapse = "\n"))

  if (identical(as, "GatingSet")) {
    if (is.null(evaluated$memberships)) {
      stop(
        "A GatingSet is built from the memberships, and this workspace was read without them (",
        evaluated$reason, "). Read it as a SingleCellExperiment, open that with ",
        "launchGatingApp() and press \"Save to SCE\", then call gatelabGatingSet().",
        call. = FALSE
      )
    }
    gs <- .gatelabr_build_gatingset(sce, sample_column = "sample_id", in_place = TRUE)
    if (any(compensated)) gs <- .gatelabr_gatingset_without_compensation(gs, names(compensated)[compensated])
    return(gs)
  }
  sce
}

# FCS files gatelabWriteWorkspace() wrote from a compensated assay carry this keyword: their values
# are compensated, written as drawn with compensation off.
.gatelabr_compensated_values_fcs_keyword <- "GATELABR_COMPENSATED_VALUES"

# What an FCS file's keywords say of its values: the keyword gatelabWriteWorkspace() writes, or
# GATELAB_ASSAY=compensated, which GateLab's own Compensated export writes. "" when neither.
.gatelabr_fcs_compensated_evidence <- function(keywords) {
  if (!is.null(keywords[[.gatelabr_compensated_values_fcs_keyword]])) return(.gatelabr_compensated_values_fcs_keyword)
  assay <- keywords[["GATELAB_ASSAY"]]
  if (is.character(assay) && length(assay) == 1L && identical(tolower(trimws(assay)), "compensated")) {
    return("GATELAB_ASSAY=compensated")
  }
  ""
}

# Files holding compensated values (either keyword above) are read into `counts` with its role
# stated as compensated, so nothing compensates them again. Some files compensated and others not
# cannot be one assay, and compensation turned on over compensated values would compensate them
# twice: both are refused, with the files and the keywords named. `marked` gives each file's
# evidence, "" for none.
.gatelabr_mark_compensated_files <- function(sce, marked, compensated) {
  found <- nzchar(marked)
  if (!any(found)) return(sce)
  named <- function(which) paste0("'", which, "'", collapse = ", ")
  evidence <- paste0("keyword ", paste(unique(marked[found]), collapse = ", "))
  if (!all(found)) {
    stop("The FCS files of ", named(names(marked)[found]), " hold compensated values (", evidence,
         ") and those of ", named(names(marked)[!found]),
         " do not; one assay cannot hold both. Read them as separate workspaces.", call. = FALSE)
  }
  if (any(compensated)) {
    stop("The FCS files hold compensated values (", evidence, "), and the workspace compensates ",
         named(names(compensated)[compensated]), " again on opening, which would compensate them ",
         "twice. Turn compensation off for them in GateLab and save, or write the object again from ",
         "its uncompensated assay.", call. = FALSE)
  }
  md <- S4Vectors::metadata(sce)
  roles <- if (is.list(md$gatelabr_assay_roles)) md$gatelabr_assay_roles else list()
  roles$counts <- "compensated"
  md$gatelabr_assay_roles <- roles
  S4Vectors::metadata(sce) <- md
  message("GateLabR: the FCS files hold compensated values (", evidence, "), so `counts` is stated ",
          "compensated (metadata(sce)$gatelabr_assay_roles) and is not compensated again.")
  sce
}

# The workspace and where each sample's FCS file is: unpacked from a portable bundle into a
# temporary folder (`dir`, removed by the caller), or found in `fcs_dir` for a linked workspace.
.gatelabr_read_workspace_source <- function(file, fcs_dir = NULL) {
  if (!is.character(file) || length(file) != 1L || is.na(file) || !file.exists(file) ||
      dir.exists(file)) {
    stop("file must be the path of a GateLab workspace (.gatelab) file.", call. = FALSE)
  }
  file <- normalizePath(file, mustWork = TRUE)
  head <- readBin(file, "raw", n = 2L)
  bundle <- length(head) == 2L && identical(rawToChar(head), "PK")
  dir <- NULL
  if (bundle) {
    entries <- utils::unzip(file, list = TRUE)$Name
    if (!"workspace.json" %in% entries) {
      stop("'", basename(file), "' is a ZIP file without workspace.json, so not a GateLab workspace.",
           call. = FALSE)
    }
    dir <- tempfile("gatelab-workspace-")
    dir.create(dir)
    utils::unzip(file, files = "workspace.json", exdir = dir)
    text <- .gatelabr_read_text(file.path(dir, "workspace.json"))
  } else {
    text <- .gatelabr_read_text(file)
  }
  parsed <- tryCatch(
    jsonlite::fromJSON(text, simplifyVector = FALSE),
    error = function(cause) {
      if (!is.null(dir)) unlink(dir, recursive = TRUE)
      stop("'", basename(file), "' is not a GateLab workspace: ", conditionMessage(cause),
           call. = FALSE)
    }
  )
  problem <- .gatelabr_workspace_file_problem(parsed)
  if (!is.null(problem)) {
    if (!is.null(dir)) unlink(dir, recursive = TRUE)
    stop("'", basename(file), "' ", problem, call. = FALSE)
  }

  samples <- parsed$samples
  data_paths <- vapply(samples, function(sample) .gatelabr_json_string(sample$dataPath), character(1))
  file_names <- vapply(samples, function(sample) .gatelabr_json_string(sample$fileName), character(1))
  if (any(!nzchar(file_names))) {
    if (!is.null(dir)) unlink(dir, recursive = TRUE)
    stop("'", basename(file), "' has a sample without a file name.", call. = FALSE)
  }

  if (bundle) {
    if (!is.null(fcs_dir)) {
      unlink(dir, recursive = TRUE)
      stop("'", basename(file), "' is a portable workspace that carries its own FCS files; ",
           "give no fcs_dir with it.", call. = FALSE)
    }
    unsafe <- !nzchar(data_paths) | grepl("(^|[/\\\\])\\.\\.([/\\\\]|$)", data_paths) |
      grepl("^([/\\\\]|[A-Za-z]:)", data_paths)
    absent <- !data_paths %in% entries
    if (any(unsafe | absent)) {
      unlink(dir, recursive = TRUE)
      stop("'", basename(file), "' does not carry the FCS file of ",
           paste0("'", file_names[unsafe | absent], "'", collapse = ", "), ".", call. = FALSE)
    }
    utils::unzip(file, files = unique(data_paths), exdir = dir)
    paths <- file.path(dir, data_paths)
    notes <- character(0)
  } else {
    if (is.null(fcs_dir)) {
      stop("'", basename(file), "' is a linked workspace, which names its FCS files without ",
           "carrying them; give the folder they are in as fcs_dir.", call. = FALSE)
    }
    if (!is.character(fcs_dir) || length(fcs_dir) != 1L || !dir.exists(fcs_dir)) {
      stop("fcs_dir must be an existing folder.", call. = FALSE)
    }
    relinked <- .gatelabr_relink_workspace_fcs(samples, fcs_dir)
    paths <- relinked$paths
    notes <- relinked$notes
  }
  list(
    file = file,
    text = text,
    parsed = parsed,
    storage = if (bundle) "bundle" else "reference",
    dir = dir,
    paths = paths,
    notes = notes
  )
}

.gatelabr_read_text <- function(path) {
  bytes <- readBin(path, "raw", n = file.info(path)$size)
  text <- rawToChar(bytes)
  Encoding(text) <- "UTF-8"
  text
}

.gatelabr_json_string <- function(value) {
  if (is.character(value) && length(value) == 1L && !is.na(value)) value else ""
}

# Why a parsed file is not a workspace this import reads, or NULL. The versions are the ones the
# object's own record accepts (.gatelabr_validate_canonical_workspace_json).
.gatelabr_workspace_file_problem <- function(parsed) {
  if (!is.list(parsed) || !identical(parsed$format, "gatelab-workspace")) {
    return("is not a GateLab workspace.")
  }
  version <- parsed$version
  if (identical(version, 1L) || identical(version, 1)) {
    return(paste0(
      "is a version 1 GateLab workspace; open it in GateLab and save it, which writes the ",
      "current version, then read that."
    ))
  }
  if (!is.numeric(version) || length(version) != 1L || is.na(version) || !version %in% c(2, 3, 4)) {
    return("is a GateLab workspace of a version GateLabR does not read (it reads 2, 3 and 4).")
  }
  if (!is.list(parsed$samples) || length(parsed$samples) == 0L ||
      !all(vapply(parsed$samples, is.list, logical(1)))) {
    return("lists no samples.")
  }
  if (!is.list(parsed$gating)) return("has no gating.")
  NULL
}

# ---------------------------------------------------------------------------------------------
# Linked workspaces: each sample's FCS file, found by name and checked against the acquisition
# the workspace recorded for it, as GateLab relinks one (workspaceRelink.ts, fileIdentity.ts).
# ---------------------------------------------------------------------------------------------

.gatelabr_identity_keys <- c("$TOT", "$DATE", "$BTIM", "$ETIM", "GUID")

# The identity keywords of a keyword list: names compared without case, values trimmed, blanks
# left out.
.gatelabr_identity_keywords <- function(keywords) {
  out <- list()
  if (length(keywords) == 0L) return(out)
  names_upper <- toupper(trimws(names(keywords)))
  for (key in .gatelabr_identity_keys) {
    hit <- which(names_upper == key)
    if (!length(hit)) next
    value <- trimws(as.character(keywords[[hit[[1]]]]))
    if (length(value) == 1L && !is.na(value) && nzchar(value)) out[[key]] <- value
  }
  out
}

.gatelabr_identity_months <- c("JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP",
                               "OCT", "NOV", "DEC")

# Every calendar date a $DATE can mean, as "y-m-d" (fileIdentity.ts dateReadings).
.gatelabr_date_readings <- function(value) {
  full_year <- function(text) {
    y <- as.numeric(text)
    if (y < 50) y + 2000 else if (y < 100) y + 1900 else y
  }
  text <- toupper(trimws(value))
  text <- sub("^(MON|TUE|WED|THU|FRI|SAT|SUN)[A-Z]*\\.?,?\\s+", "", text, perl = TRUE)
  text <- sub("[\\s,]+\\(?(MON|TUE|WED|THU|FRI|SAT|SUN)[A-Z]*\\.?\\)?$", "", text, perl = TRUE)
  text <- sub("\\b(\\d{1,2})(ST|ND|RD|TH)\\b", "\\1", text, perl = TRUE)
  iso <- regmatches(text, regexec("^(\\d{4})-(\\d{1,2})-(\\d{1,2})(?:[T ].*)?$", text, perl = TRUE))[[1]]
  if (length(iso)) {
    return(paste(as.numeric(iso[[2]]), as.numeric(iso[[3]]), as.numeric(iso[[4]]), sep = "-"))
  }
  parts <- strsplit(text, "[-/_., ]+", perl = TRUE)[[1]]
  parts <- parts[nzchar(parts)]
  if (length(parts) != 3L) return(paste0("raw:", text))
  a <- parts[[1]]; b <- parts[[2]]; c <- parts[[3]]
  month <- function(s) match(substr(s, 1L, 3L), .gatelabr_identity_months, nomatch = 0L)
  digits <- function(s) grepl("^\\d+$", s, perl = TRUE)
  if (month(b) > 0L && grepl("^\\d{4}$", a, perl = TRUE) && digits(c)) {
    return(paste(as.numeric(a), month(b), as.numeric(c), sep = "-"))
  }
  if (month(b) > 0L && digits(a) && digits(c)) return(paste(full_year(c), month(b), as.numeric(a), sep = "-"))
  if (month(a) > 0L && digits(b) && digits(c)) return(paste(full_year(c), month(a), as.numeric(b), sep = "-"))
  if (!all(vapply(parts, digits, logical(1)))) return(paste0("raw:", text))
  x <- as.numeric(a); y <- as.numeric(b); z <- as.numeric(c)
  if (x > 31) return(paste(x, y, z, sep = "-"))
  c(paste(full_year(c), x, y, sep = "-"), paste(full_year(c), y, x, sep = "-"))
}

# A time of day in whole seconds, or the text itself where it cannot be read (secondsOfDay).
.gatelabr_seconds_of_day <- function(value) {
  text <- trimws(value)
  iso <- regmatches(text, regexec("^\\d{4}-\\d{1,2}-\\d{1,2}[T ](.*)$", text, perl = TRUE))[[1]]
  clock <- if (length(iso)) sub("(Z|[+-]\\d\\d:?\\d\\d)$", "", iso[[2]], perl = TRUE) else text
  m <- regmatches(clock, regexec(
    "^(\\d{1,2}):(\\d{1,2})(?::(\\d{1,2}))?(?:[.:]\\d+)?\\s*(AM|PM)?$", clock,
    perl = TRUE, ignore.case = TRUE
  ))[[1]]
  if (!length(m)) return(paste0("raw:", toupper(text)))
  h <- as.numeric(m[[2]])
  if (nzchar(m[[5]])) h <- (h %% 12) + if (toupper(m[[5]]) == "PM") 12 else 0
  s <- if (nzchar(m[[4]])) as.numeric(m[[4]]) else 0
  as.character(h * 3600 + as.numeric(m[[3]]) * 60 + s)
}

.gatelabr_same_identity_value <- function(key, a, b) {
  switch(
    key,
    "$TOT" = {
      x <- trimws(a); y <- trimws(b)
      if (grepl("^\\d+$", x) && grepl("^\\d+$", y)) as.numeric(x) == as.numeric(y) else x == y
    },
    "$DATE" = any(.gatelabr_date_readings(a) %in% .gatelabr_date_readings(b)),
    "$BTIM" = ,
    "$ETIM" = identical(.gatelabr_seconds_of_day(a), .gatelabr_seconds_of_day(b)),
    "GUID" = {
      g <- function(s) tolower(gsub("^\\{|\\}$", "", trimws(s)))
      g(a) == g(b)
    }
  )
}

# confirmed (a begin or end time or the GUID agrees and nothing differs), weak (only $TOT or $DATE
# agree), unconfirmed (nothing both record) or contradicted, with the keys that differ.
.gatelabr_compare_identity <- function(recorded, observed) {
  agree <- character(0)
  differ <- character(0)
  for (key in .gatelabr_identity_keys) {
    r <- recorded[[key]]
    f <- observed[[key]]
    if (is.null(r) || is.null(f) || !nzchar(trimws(r)) || !nzchar(trimws(f))) next
    if (isTRUE(.gatelabr_same_identity_value(key, r, f))) {
      agree <- c(agree, key)
    } else {
      differ <- c(differ, paste0(key, " ", trimws(r), " where the file has ", trimws(f)))
    }
  }
  verdict <- if (length(differ)) {
    "contradicted"
  } else if (any(agree %in% c("$BTIM", "$ETIM", "GUID"))) {
    "confirmed"
  } else if (length(agree)) {
    "weak"
  } else {
    "unconfirmed"
  }
  list(verdict = verdict, agree = agree, differ = differ)
}

.gatelabr_fcs_header_keywords <- function(path) {
  header <- tryCatch(flowCore::read.FCSheader(path), error = function(...) NULL)
  if (is.null(header) || !length(header)) return(NULL)
  header[[1]]
}

.gatelabr_relink_workspace_fcs <- function(samples, fcs_dir) {
  files <- list.files(fcs_dir, recursive = TRUE, full.names = TRUE, all.files = FALSE)
  files <- files[!dir.exists(files)]
  base <- basename(files)
  paths <- character(length(samples))
  notes <- character(0)
  problems <- character(0)
  rank <- c(confirmed = 3L, weak = 2L, unconfirmed = 1L)
  for (index in seq_along(samples)) {
    sample <- samples[[index]]
    name <- sample$fileName
    candidates <- files[base == name]
    if (!length(candidates)) {
      folded <- files[tolower(enc2utf8(base)) == tolower(enc2utf8(name))]
      if (length(folded) == 1L) candidates <- folded
    }
    candidates <- setdiff(candidates, paths)
    if (!length(candidates)) {
      problems <- c(problems, paste0(name, ": not in ", fcs_dir))
      next
    }
    recorded <- if (is.list(sample$identity)) sample$identity else list()
    verdicts <- lapply(candidates, function(path) {
      keywords <- .gatelabr_fcs_header_keywords(path)
      if (is.null(keywords)) return(list(verdict = "unconfirmed", agree = character(0), differ = character(0)))
      .gatelabr_compare_identity(recorded, .gatelabr_identity_keywords(as.list(keywords)))
    })
    kinds <- vapply(verdicts, `[[`, character(1), "verdict")
    usable <- which(kinds != "contradicted")
    if (!length(usable)) {
      problems <- c(problems, paste0(
        name, ": every file of that name records another acquisition (",
        paste0(basename(candidates), ": ", vapply(verdicts, function(v) paste(v$differ, collapse = "; "), character(1)),
               collapse = "; "),
        ")"
      ))
      next
    }
    best <- usable[rank[kinds[usable]] == max(rank[kinds[usable]])]
    if (length(best) > 1L) {
      problems <- c(problems, paste0(
        name, ": matched by ", paste(candidates[best], collapse = " and "),
        ", which nothing the workspace recorded tells apart"
      ))
      next
    }
    paths[[index]] <- candidates[[best]]
    if (!identical(kinds[[best]], "confirmed")) {
      notes <- c(notes, paste0(
        name, " was paired with ", candidates[[best]], " by its name; ",
        if (identical(kinds[[best]], "weak")) {
          paste0("it agrees on ", paste(verdicts[[best]]$agree, collapse = " and "),
                 " only, which does not confirm it is that acquisition.")
        } else {
          "nothing the workspace recorded confirms it is that acquisition."
        }
      ))
    }
  }
  if (length(problems)) {
    stop("The workspace's FCS files could not all be found:\n  ",
         paste(problems, collapse = "\n  "), call. = FALSE)
  }
  list(paths = paths, notes = notes)
}

# ---------------------------------------------------------------------------------------------
# Channel keys as GateLab gives them to a file (src/engine/channels.ts resolveChannels, with the
# instrument detected from $PnN by src/engine/transforms.ts detectInstrumentType).
# ---------------------------------------------------------------------------------------------

.gatelabr_engine_qc_channel <- function(name) {
  tolower(name) %in% c("time", "event_length", "cell_length", "center", "offset", "width",
                       "residual", "file_number", "beads") |
    grepl("gaussian|amplitude|beaddist|^width$|^center$|^offset$|^residual$", name,
          ignore.case = TRUE, perl = TRUE)
}

.gatelabr_engine_flow_suffix <- function(name) {
  grepl("-(A|H|W|T)(\\b|\\)|\\s|$)", name, ignore.case = TRUE, perl = TRUE)
}

.gatelabr_engine_scatter_channel <- function(name) {
  !.gatelabr_engine_qc_channel(name) & (
    grepl("^FSC|^SSC|^BSC|^FS[\\s\\-_]|^SS[\\s\\-_]|^BS[\\s\\-_]|^FS$|^SS$|^LightLoss|^Light\\s*Loss|^Extinction",
          name, ignore.case = TRUE, perl = TRUE) |
      grepl("^(forward|side|back|orthogonal)[\\s_-]*(angle[\\s_-]*)?scatter", name,
            ignore.case = TRUE, perl = TRUE)
  )
}

.gatelabr_engine_metal_channel <- function(name) {
  non_metal <- tolower(name) %in% c("time", "event_length", "cell_length", "center", "offset",
                                    "width", "residual", "file_number", "beads", "dead", "live",
                                    "viability") |
    grepl("^FSC|^SSC|^Viab|^Scatter", name, ignore.case = TRUE, perl = TRUE)
  looks_metal <- grepl("Di$", name, ignore.case = TRUE, perl = TRUE) |
    grepl("(?<![A-Za-z0-9])[A-Z][a-z]?[0-9]{2,3}(?![A-Za-z0-9])", name, perl = TRUE) |
    grepl("(?<![A-Za-z0-9])[0-9]{2,3}[A-Z][a-z]?(?![A-Za-z0-9])", name, perl = TRUE)
  looks_metal & !non_metal & !.gatelabr_engine_flow_suffix(name)
}

# The instrument GateLab takes an FCS file for, from its $PnN.
.gatelabr_engine_instrument <- function(names) {
  if (!length(names)) return("flow")
  n_metal <- sum(.gatelabr_engine_metal_channel(names))
  n_scatter <- sum(.gatelabr_engine_scatter_channel(names))
  n_suffix <- sum(.gatelabr_engine_flow_suffix(names))
  n_signal <- max(0L, length(names) - sum(.gatelabr_engine_qc_channel(names)))
  if (n_scatter >= 2L) return("flow")
  if (n_metal >= 3L && n_suffix == 0L) return("cytof")
  if (n_suffix >= 3L) return("flow")
  if (n_signal > 0L && n_metal / n_signal >= 0.35 && n_metal > n_suffix) return("cytof")
  if (n_suffix > n_metal) return("flow")
  if (n_metal > 0L && n_scatter == 0L) return("cytof")
  "flow"
}

.gatelabr_engine_imaging_feature <- function(name, feature) {
  f <- tolower(trimws(ifelse(is.na(feature), "", feature)))
  ifelse(
    nzchar(f),
    !f %in% c("area", "height", "width", "time to peak", "time"),
    grepl(
      paste0("^(Size|Max Intensity|Long Axis Moment|Short Axis Moment|Radial Moment|",
             "Center of Mass \\([XY]\\)|Total Intensity|Eccentricity|Diffusivity|Delta CoM|",
             "Correlation) \\("),
      name, ignore.case = TRUE, perl = TRUE
    )
  )
}

.gatelabr_engine_raw_detector <- function(name, marker, feature) {
  desc <- trimws(ifelse(is.na(marker), "", marker))
  !(nzchar(desc) & desc != name) &
    grepl("-(A|H|W)$", name, ignore.case = TRUE, perl = TRUE) &
    !grepl("^(FSC|SSC)", name, ignore.case = TRUE, perl = TRUE) &
    !grepl("^(LightLoss|Autofluorescence|Extinction)", name, ignore.case = TRUE, perl = TRUE) &
    !.gatelabr_engine_imaging_feature(name, feature) &
    !grepl("^(Time|Event_length|Cell_length)$", name, ignore.case = TRUE, perl = TRUE)
}

# The channels GateLab offers for an FCS file and their keys: a data frame of the 1-based
# parameter `index`, `key`, `pnn` and `pns` (NA where the file states none), in file order.
# `pnn` is $PnN trimmed (P<n> where it is empty), `pns` $PnS as written.
.gatelabr_fcs_channel_keys <- function(pnn, pns, feature = rep(NA_character_, length(pnn))) {
  pnn <- trimws(ifelse(is.na(pnn) | !nzchar(trimws(pnn)), paste0("P", seq_along(pnn)), pnn))
  marker <- trimws(ifelse(is.na(pns), "", pns))
  instrument <- .gatelabr_engine_instrument(pnn)
  all_channels <- data.frame(index = seq_along(pnn), pnn = pnn, pns = pns, stringsAsFactors = FALSE)
  keep_all <- function() {
    all_channels$key <- if (identical(instrument, "flow")) {
      ifelse(nzchar(marker), marker, pnn)
    } else {
      ifelse(nzchar(marker) & marker != pnn, marker, pnn)
    }
    all_channels
  }
  channels <- if (!identical(instrument, "flow")) {
    keep_all()
  } else {
    unmixed <- nzchar(marker) & marker != pnn & grepl("-A$", marker, ignore.case = TRUE, perl = TRUE)
    detectors <- .gatelabr_engine_raw_detector(pnn, pns, feature)
    if (sum(unmixed) < 2L || sum(detectors) < 2L) {
      keep_all()
    } else {
      key <- rep(NA_character_, length(pnn))
      suffix <- grepl("-(A|H|W)$", pnn, ignore.case = TRUE, perl = TRUE)
      for (i in seq_along(pnn)) {
        ch <- pnn[[i]]
        if (grepl("^(FSC|SSC)", toupper(ch), perl = TRUE)) {
          if (suffix[[i]]) key[[i]] <- ch
        } else if (grepl("^LightLoss", ch, ignore.case = TRUE, perl = TRUE) && suffix[[i]]) {
          key[[i]] <- ch
        } else if (grepl("^Autofluorescence", ch, ignore.case = TRUE, perl = TRUE) && suffix[[i]]) {
          key[[i]] <- ch
        } else if (.gatelabr_engine_imaging_feature(ch, feature[[i]])) {
          key[[i]] <- ch
        } else if (unmixed[[i]]) {
          key[[i]] <- paste0(marker[[i]], " (", ch, ")")
        } else if (grepl("^(Time|Event_length|Cell_length)$", ch, ignore.case = TRUE, perl = TRUE)) {
          key[[i]] <- ch
        }
      }
      if (all(is.na(key))) {
        keep_all()
      } else {
        all_channels$key <- key
        all_channels[!is.na(key), , drop = FALSE]
      }
    }
  }
  # Repeated keys: a key that is not its $PnN takes "(<$PnN>)", and any still repeated a " [n]".
  counts <- table(channels$key)
  repeated <- channels$key %in% names(counts)[counts > 1L] & channels$pnn != channels$key
  channels$key[repeated] <- paste0(channels$key[repeated], " (", channels$pnn[repeated], ")")
  used <- character(0)
  for (i in seq_len(nrow(channels))) {
    base_key <- channels$key[[i]]
    key <- base_key
    n <- 2L
    while (key %in% used) {
      key <- paste0(base_key, " [", n, "]")
      n <- n + 1L
    }
    used <- c(used, key)
    channels$key[[i]] <- key
  }
  rownames(channels) <- NULL
  attr(channels, "instrument") <- instrument
  channels
}

# One keyword by name, compared without case; NA when absent.
.gatelabr_keyword <- function(keywords, name) {
  hit <- which(toupper(trimws(names(keywords))) == toupper(name))
  if (!length(hit)) return(NA_character_)
  value <- as.character(keywords[[hit[[1]]]])
  if (length(value) != 1L) NA_character_ else value
}

# ---------------------------------------------------------------------------------------------
# The object.
# ---------------------------------------------------------------------------------------------

# Which samples the workspace compensates, by file name: a version 3 sample bound to a compensated
# layer (whether or not it is the active one), or a version 2 or 4 sample with compensation on.
.gatelabr_workspace_compensated <- function(parsed) {
  on <- vapply(parsed$samples, function(sample) {
    if (identical(as.integer(parsed$version), 3L)) {
      is.list(sample$assay) && !is.null(sample$assay$compensatedLayer)
    } else {
      isTRUE(sample$compensationOn)
    }
  }, logical(1))
  stats::setNames(on, vapply(parsed$samples, function(sample) .gatelabr_json_string(sample$fileName), character(1)))
}

.gatelabr_refuse_compensated_workspace <- function(file_names, reason) {
  stop(
    "The workspace compensates ", length(file_names),
    if (length(file_names) == 1L) " sample" else " samples", " (",
    paste0("'", file_names, "'", collapse = ", "), "). GateLabR reads compensated values only as ",
    "GateLab's engine computes them, never with a solver of its own, and could not have them: ",
    reason, ". Install Node.js (https://nodejs.org) and read the workspace again, or gate it in ",
    "GateLab.",
    call. = FALSE
  )
}

# The compensated values the evaluator handed over, as the assay `gatelab_compensated`, adopted as
# an existing compensated assay under the workspace GateLab restated for that adoption, its
# bindings moved from the FCS files' columns to the object's rows. Returns the object and the
# restated workspace, parsed.
.gatelabr_adopt_workspace_compensation <- function(sce, built, result, compensated, dir, dataset_id) {
  samples <- result$samples
  handed <- vapply(samples, function(sample) is.list(sample$compensatedColumns), logical(1))
  missing <- compensated & !handed
  if (any(missing) || !is.character(result$adoptedWorkspaceJson) ||
      length(result$adoptedWorkspaceJson) != 1L) {
    .gatelabr_refuse_compensated_workspace(
      names(compensated)[if (any(missing)) missing else compensated],
      "the GateLab core in use did not hand over the compensated values it gated them on (a core that predates its compensatedColumns option does not)"
    )
  }

  counts <- SummarizedExperiment::assay(sce, "counts", withDimnames = FALSE)
  values <- counts
  ends <- cumsum(built$event_counts)
  starts <- ends - built$event_counts + 1L
  adopted_ids <- character(length(samples))
  for (index in which(handed)) {
    file <- samples[[index]]$compensatedColumns
    label <- names(compensated)[[index]]
    n <- built$event_counts[[index]]
    keys <- vapply(file$columns, function(column) .gatelabr_json_string(column$key), character(1))
    rows <- match(keys, rownames(sce))
    path <- file.path(dir, .gatelabr_json_string(file$path))
    size <- length(keys) * n * 4
    if (anyNA(rows) || !identical(file$encoding, "float32-le") ||
        !identical(file$layout, "channel-major") || !identical(as.integer(file$eventCount), n) ||
        !file.exists(path) || !identical(as.numeric(file.size(path)), as.numeric(size))) {
      stop("The compensated values GateLab handed over for '", label, "' do not fit its ",
           "channels and events.", call. = FALSE)
    }
    read <- readBin(path, what = "numeric", size = 4L, n = length(keys) * n, endian = "little")
    if (n > 0L) values[rows, starts[[index]]:ends[[index]]] <- matrix(read, nrow = length(keys), byrow = TRUE)
    adopted_ids[[index]] <- .gatelabr_json_string(file$adoptedProfileId)
  }
  output <- "gatelab_compensated"
  SummarizedExperiment::assay(sce, output, withDimnames = FALSE) <- values

  restated <- jsonlite::fromJSON(result$adoptedWorkspaceJson, simplifyVector = FALSE)
  if (!identical(as.integer(restated$version), 3L) ||
      length(restated$samples) != length(samples)) {
    stop("The workspace GateLab restated for the compensated values is not version 3 of this workspace.",
         call. = FALSE)
  }
  # The assay the app draws, which each layer is computed from, named as a hosted save names it:
  # GateLabR's readers of the saved layers (gatelabStrategyPlot(), gatelabGatingSet()) take a
  # compensated layer only on the assay the workspace names.
  restated$hostedAssayId <- "counts"
  # GateLab binds a layer to the FCS file's columns; the object's sample holds its rows.
  pnns <- .gatelabr_host_channel_pnns(sce)
  for (index in which(handed)) {
    binding <- restated$samples[[index]]$assay$compensatedLayer
    if (!is.list(binding) || !identical(.gatelabr_json_string(binding$profileId), adopted_ids[[index]])) {
      stop("The workspace GateLab restated does not bind '", names(compensated)[[index]],
           "' to its compensated values.", call. = FALSE)
    }
    binding$channelBindings <- lapply(binding$channelBindings, function(channel) {
      row <- match(.gatelabr_json_string(channel$pnn), pnns)
      if (is.na(row)) {
        stop("The compensation of '", names(compensated)[[index]], "' names the channel '",
             channel$pnn, "', which the object does not hold.", call. = FALSE)
      }
      channel$fcsColumnIndex <- row - 1L
      channel
    })
    restated$samples[[index]]$assay$compensatedLayer <- binding
  }

  records <- unlist(lapply(restated$compensation$lineages, `[[`, "records"), recursive = FALSE)
  record_ids <- vapply(records, function(record) .gatelabr_json_string(record$profileId), character(1))
  for (profile_id in unique(adopted_ids[handed])) {
    record <- records[[match(profile_id, record_ids)]]
    members <- which(handed & adopted_ids == profile_id)
    adoption <- .gatelabr_adopt_host_compensation(
      sce,
      dataset_id = dataset_id,
      profile_json = as.character(jsonlite::toJSON(
        record,
        auto_unbox = TRUE,
        null = "null",
        na = "null",
        digits = .gatelabr_workspace_json_digits
      )),
      output_assay_id = output,
      expected_output_assay_revision = .gatelabr_assay_revision(sce, output),
      targets = lapply(members, function(index) list(
        sampleId = paste0("sample-", index - 1L),
        sourceAssayId = "counts",
        expectedAssayRevision = .gatelabr_assay_revision(sce, "counts"),
        activeLayer = if (isTRUE(samples[[index]]$compensatedColumns$active)) "compensated" else "original"
      )),
      sample_column = "sample_id"
    )
    sce <- adoption$sce
  }
  list(sce = sce, parsed = restated)
}

# A GatingSet built from a compensated import holds, for each sample, the values it was gated on:
# compensated in place by flowWorkspace with the layer's matrix (flow), or GateLab's compensated
# values marked with a keyword (CyTOF NNLS). It has no assay to bind a layer to, so its workspace
# is restated with compensation off, as it is drawn.
.gatelabr_gatingset_without_compensation <- function(gs, file_names) {
  record <- .gatelabr_gatingset_record(gs)
  parsed <- jsonlite::fromJSON(record$workspace_json, simplifyVector = FALSE)
  record$workspace_json <- .gatelabr_serialise_workspace(.gatelabr_workspace_without_compensation(parsed)$parsed)
  .gatelabr_gatingset_store_record(gs, record)
  marked <- .gatelabr_gatingset_compensated_values(gs)
  message(
    "GateLabR: the GatingSet holds the compensated values of the samples gated on them (",
    paste0("'", file_names, "'", collapse = ", "), " were compensated), and its workspace has ",
    "compensation off.",
    if (length(marked)) paste0(
      " ", paste(marked, collapse = ", "), " hold GateLab's NNLS values, which flowWorkspace cannot ",
      "compute or record; keyword ", .gatelabr_gatingset_compensated_values_keyword, " says what they are."
    ) else ""
  )
  gs
}

# The SingleCellExperiment of the workspace's samples, with the channel keys GateLab gives them.
.gatelabr_workspace_sce <- function(source) {
  samples <- source$parsed$samples
  reads <- lapply(seq_along(samples), function(index) {
    path <- source$paths[[index]]
    frame <- tryCatch(
      flowCore::read.FCS(
        path,
        transformation = "linearize",
        truncate_max_range = FALSE,
        alter.names = FALSE,
        emptyValue = TRUE
      ),
      error = function(cause) {
        stop("Could not read the FCS file of '", samples[[index]]$fileName, "': ",
             conditionMessage(cause), call. = FALSE)
      }
    )
    keywords <- flowCore::keyword(frame)
    n <- ncol(flowCore::exprs(frame))
    pnn <- vapply(seq_len(n), function(i) .gatelabr_keyword(keywords, paste0("$P", i, "N")), character(1))
    pns <- vapply(seq_len(n), function(i) .gatelabr_keyword(keywords, paste0("$P", i, "S")), character(1))
    feature <- vapply(seq_len(n), function(i) .gatelabr_keyword(keywords, paste0("$P", i, "FEATURE")), character(1))
    channels <- .gatelabr_fcs_channel_keys(pnn, pns, feature)
    values <- flowCore::exprs(frame)[, channels$index, drop = FALSE]
    list(channels = channels, values = values, instrument = attr(channels, "instrument"),
         compensated_values = .gatelabr_fcs_compensated_evidence(keywords))
  })

  # One object holds one set of channels: every file must give the same keys in the same order.
  keys <- reads[[1]]$channels$key
  for (index in seq_along(reads)[-1L]) {
    other <- reads[[index]]$channels$key
    if (!identical(other, keys)) {
      stop(
        "The samples do not share one set of channels: '", samples[[1]]$fileName, "' has ",
        paste(keys, collapse = ", "), "; '", samples[[index]]$fileName, "' has ",
        paste(other, collapse = ", "), ". One SingleCellExperiment holds one panel.",
        call. = FALSE
      )
    }
  }

  # The instrument each sample is gated as: its saved mode, or the one GateLab detects from $PnN.
  instruments <- vapply(seq_along(samples), function(index) {
    mode <- .gatelabr_json_string(samples[[index]]$instrumentMode)
    if (mode %in% c("flow", "cytof")) mode else reads[[index]]$instrument
  }, character(1))
  if (length(unique(instruments)) != 1L) {
    stop(
      "The workspace gates some samples as flow cytometry and others as mass cytometry (",
      paste0("'", vapply(samples, `[[`, character(1), "fileName"), "': ", instruments, collapse = ", "),
      "); one SingleCellExperiment is one instrument.",
      call. = FALSE
    )
  }

  file_names <- vapply(samples, function(sample) sample$fileName, character(1))
  labels <- vapply(seq_along(samples), function(index) {
    metadata <- samples[[index]]$metadata
    id <- if (is.list(metadata)) .gatelabr_json_string(metadata$sample_id) else ""
    if (nzchar(trimws(id))) trimws(id) else file_names[[index]]
  }, character(1))
  if (anyDuplicated(labels)) {
    unique_labels <- make.unique(labels, sep = " ")
    message(
      "GateLabR: samples sharing a sample id were told apart as ",
      paste0("'", unique_labels[unique_labels != labels], "'", collapse = ", "), "."
    )
    labels <- unique_labels
  }

  counts <- t(do.call(rbind, lapply(reads, `[[`, "values")))
  dimnames(counts) <- list(keys, NULL)
  event_counts <- vapply(reads, function(read) nrow(read$values), integer(1))
  sample_of_event <- rep(seq_along(samples), event_counts)

  col_data <- S4Vectors::DataFrame(
    sample_id = labels[sample_of_event],
    file_name = file_names[sample_of_event],
    check.names = FALSE
  )
  fields <- unique(unlist(lapply(samples, function(sample) {
    if (is.list(sample$metadata)) names(sample$metadata) else character(0)
  })))
  reserved <- c("sample_id", "file_name", .gatelabr_event_id_column)
  left_out <- setdiff(intersect(fields, reserved), "sample_id")
  for (field in setdiff(fields, reserved)) {
    values <- vapply(samples, function(sample) {
      value <- if (is.list(sample$metadata)) sample$metadata[[field]] else NULL
      if (is.null(value) || length(value) != 1L) NA_character_ else as.character(value)
    }, character(1))
    col_data[[field]] <- values[sample_of_event]
  }
  if (length(left_out)) {
    message("GateLabR: the sample metadata field", if (length(left_out) > 1L) "s ", " ",
            paste0("'", left_out, "'", collapse = ", "), " were not copied to colData, whose ",
            "column of that name the import writes.")
  }

  channels <- reads[[1]]$channels
  row_data <- S4Vectors::DataFrame(pnn = channels$pnn, pns = channels$pns)
  sce <- SingleCellExperiment::SingleCellExperiment(
    assays = list(counts = counts),
    colData = col_data,
    rowData = row_data
  )
  rownames(sce) <- keys
  md <- S4Vectors::metadata(sce)
  md$instrument_type <- instruments[[1]]
  md$instrument_type_source <- "workspace"
  S4Vectors::metadata(sce) <- md
  list(
    sce = sce,
    channels = channels,
    labels = labels,
    event_counts = event_counts,
    instrument = instruments[[1]],
    compensated_values = stats::setNames(vapply(reads, `[[`, character(1), "compensated_values"), file_names)
  )
}

# Every channel the workspace names, with where: gates (each tree's, with the transforms they were
# drawn under and FlowJo axes), the axis ranges, each sample's channel settings and labels, and the
# channels a matrix supplied by the workspace compensates.
.gatelabr_workspace_named_channels <- function(parsed) {
  found <- list()
  add <- function(channels, where) {
    channels <- unlist(channels, use.names = FALSE)
    channels <- channels[is.character(channels) & !is.na(channels) & nzchar(channels)]
    if (length(channels)) found[[length(found) + 1L]] <<- data.frame(
      channel = channels, where = where, stringsAsFactors = FALSE
    )
  }
  for (gate in .gatelabr_workspace_gate_records(parsed)) {
    label <- paste0("gate '", .gatelabr_json_string(if (!is.null(gate$name)) gate$name else gate$gate_id), "'")
    add(list(gate$x_channel, gate$y_channel), label)
    for (field in c("transforms", "flowjo_axes", "flowjo_bounds")) {
      if (is.list(gate[[field]])) add(names(gate[[field]]), label)
    }
  }
  scales <- parsed$scales
  if (is.list(scales)) {
    if (is.list(scales$globalScales)) add(names(scales$globalScales), "the axis ranges")
    if (is.list(scales$perSampleGlobalScales)) {
      for (ranges in scales$perSampleGlobalScales) {
        if (is.list(ranges)) add(names(ranges), "a file's axis ranges")
      }
    }
  }
  if (is.list(parsed$hostedChannelTransforms)) {
    add(names(parsed$hostedChannelTransforms), "the channel transforms")
  }
  for (sample in parsed$samples) {
    where <- paste0("the settings of '", .gatelabr_json_string(sample$fileName), "'")
    for (field in c("logicleW", "scatterCofactor", "fluorBiex", "fluorBiexRecorded")) {
      if (is.list(sample[[field]])) add(names(sample[[field]]), where)
    }
    for (field in c("scatterLinear", "fluorArcsinh")) {
      if (is.list(sample[[field]])) add(sample[[field]], where)
    }
    if (is.list(sample$labels)) {
      add(names(sample$labels), paste0("the channel labels of '", .gatelabr_json_string(sample$fileName), "'"))
    }
  }
  if (!length(found)) {
    return(data.frame(channel = character(0), where = character(0), stringsAsFactors = FALSE))
  }
  unique(do.call(rbind, found))
}

# Stop, naming them, if the workspace names a channel the object lacks: the keys derived here are
# a second implementation of GateLab's, and a gate on a missing channel would select no event.
.gatelabr_check_workspace_channels <- function(parsed, channels) {
  named <- .gatelabr_workspace_named_channels(parsed)
  missing <- named[!named$channel %in% channels$key, , drop = FALSE]
  # A workspace-supplied matrix names its channels by $PnN.
  pnn_problems <- character(0)
  for (sample in parsed$samples) {
    spill <- sample$externalSpillover
    if (!is.list(spill) || !is.list(spill$channels)) next
    absent <- setdiff(unlist(spill$channels), channels$pnn)
    if (length(absent)) {
      pnn_problems <- c(pnn_problems, paste0(
        paste(absent, collapse = ", "), " (the spillover matrix saved for '",
        .gatelabr_json_string(sample$fileName), "')"
      ))
    }
  }
  if (!nrow(missing) && !length(pnn_problems)) return(invisible(TRUE))
  derived <- unique(unlist(lapply(parsed$samples, function(sample) {
    if (is.list(sample$derived)) vapply(sample$derived, function(record) .gatelabr_json_string(record$name), character(1))
  })))
  by_channel <- split(missing$where, missing$channel)
  lines <- c(
    vapply(names(by_channel), function(channel) {
      paste0(channel, " (", paste(unique(by_channel[[channel]]), collapse = ", "), ")",
             if (channel %in% derived) ", a channel GateLab computed, which GateLabR does not read" else "")
    }, character(1)),
    pnn_problems
  )
  stop(
    "The workspace names channels the FCS files, read as GateLab reads them, do not have:\n  ",
    paste(lines, collapse = "\n  "),
    "\nThe files' channels are: ", paste(channels$key, collapse = ", "), ". A workspace saved ",
    "by an older GateLab may name channels by keys GateLab now restates; opening and saving it in ",
    "the current GateLab writes the current keys.",
    call. = FALSE
  )
}

# Every string and every object key in a parsed JSON value that `mapping` names, replaced.
.gatelabr_replace_json_strings <- function(value, mapping) {
  if (is.list(value)) {
    keys <- names(value)
    value <- lapply(value, .gatelabr_replace_json_strings, mapping = mapping)
    if (!is.null(keys)) {
      hit <- keys %in% names(mapping)
      keys[hit] <- unname(mapping[keys[hit]])
      names(value) <- keys
    }
    return(value)
  }
  if (is.character(value)) {
    hit <- !is.na(value) & value %in% names(mapping)
    value[hit] <- unname(mapping[value[hit]])
  }
  value
}

# The ids a workspace's gating gives its gates, populations, hierarchies and groups.
.gatelabr_workspace_gating_ids <- function(parsed) {
  gating <- parsed$gating
  ids <- names(gating$gates)
  ids <- c(ids, names(gating$populations))
  for (tree in gating$stored_hierarchies) {
    if (!is.list(tree)) next
    ids <- c(ids, names(tree$gates), names(tree$populations), .gatelabr_json_string(tree$id))
  }
  for (ref in gating$hierarchies) ids <- c(ids, .gatelabr_json_string(ref$id))
  for (group in gating$groups) ids <- c(ids, .gatelabr_json_string(group$id))
  unique(ids[nzchar(ids)])
}

# Serialise a parsed workspace as the host stores one, and refuse a serialisation that does not
# read back as the same value.
.gatelabr_serialise_workspace <- function(parsed) {
  json <- as.character(jsonlite::toJSON(
    parsed,
    auto_unbox = TRUE,
    null = "null",
    na = "null",
    digits = .gatelabr_workspace_json_digits
  ))
  reread <- jsonlite::fromJSON(json, simplifyVector = FALSE)
  if (!isTRUE(all.equal(reread, parsed, tolerance = 0))) {
    stop("GateLabR could not write the workspace JSON so that it reads back unchanged.",
         call. = FALSE)
  }
  json
}

# The standalone workspace as a hosted save of the imported object would hold it: every sample id
# the hosted one (`<dataset id>:sample-<n>`), wherever the workspace refers to it (the sample
# records, a file's tailored copy of the tree, a file's axis ranges, a figure's selection), the
# file name the sample's label and its data path the one a hosted save writes. What identified the
# file's acquisition is left out, since a hosted sample is the object's cells, not a file.
.gatelabr_workspace_json_for_host <- function(parsed, dataset_id, labels) {
  samples <- parsed$samples
  hosted <- paste0(dataset_id, ":sample-", seq_along(samples) - 1L)
  old <- vapply(samples, function(sample) .gatelabr_json_string(sample$sampleId), character(1))
  mapping <- stats::setNames(hosted[nzchar(old)], old[nzchar(old)])
  if (anyDuplicated(names(mapping))) {
    stop("The workspace gives two samples one id.", call. = FALSE)
  }
  clash <- intersect(names(mapping), .gatelabr_workspace_gating_ids(parsed))
  if (length(clash)) {
    stop("The workspace uses ", paste0("'", clash, "'", collapse = ", "),
         " both as a sample id and as a gate, population, hierarchy or group id, so its ",
         "references to samples cannot be told apart.", call. = FALSE)
  }
  if (length(mapping)) parsed <- .gatelabr_replace_json_strings(parsed, mapping)
  for (index in seq_along(samples)) {
    sample <- parsed$samples[[index]]
    sample$sampleId <- hosted[[index]]
    sample$fileName <- labels[[index]]
    sample$dataPath <- paste0("data/sce-", index, ".fcs")
    sample$identity <- NULL
    parsed$samples[[index]] <- sample
  }
  .gatelabr_serialise_workspace(parsed)
}

# ---------------------------------------------------------------------------------------------
# Memberships, from the embedded core's evaluator when it has one.
# ---------------------------------------------------------------------------------------------

.gatelabr_evaluator_bundle <- function() {
  file.path(.gatelabr_react_asset_dir(), "gatelab-embed.js")
}

.gatelabr_evaluator_script <- function() {
  script <- system.file("node", "evaluate-workspace.mjs", package = "GateLabR")
  if (!nzchar(script)) {
    stop("GateLabR's Node script evaluate-workspace.mjs is missing from the installation.",
         call. = FALSE)
  }
  script
}

# Whether a core bundle offers evaluateWorkspaceArchive: its entry module names it among its
# exports.
.gatelabr_bundle_has_evaluator <- function(bundle) {
  if (!file.exists(bundle)) return(FALSE)
  text <- .gatelabr_read_text(bundle)
  grepl("evaluateWorkspaceArchive", text, fixed = TRUE)
}

# The evaluator's result for the workspace, or a reason it could not be had. `source` is what
# .gatelabr_read_workspace_source returned.
# With `compensated_dir`, the core also hands over each sample's compensated values, written there.
.gatelabr_run_workspace_evaluator <- function(source, bundle = .gatelabr_evaluator_bundle(),
                                              compensated_dir = NULL) {
  if (!.gatelabr_bundle_has_evaluator(bundle)) {
    return(list(result = NULL, reason = "the embedded GateLab core cannot evaluate a workspace outside the app"))
  }
  node <- Sys.which("node")
  if (!nzchar(node)) {
    return(list(result = NULL, reason = "Node.js, which runs the embedded GateLab core outside the app, was not found"))
  }
  request <- list(
    bundle = normalizePath(bundle, mustWork = TRUE),
    workspace = source$file,
    fcs = if (identical(source$storage, "bundle")) list() else lapply(seq_along(source$paths), function(index) {
      list(name = source$parsed$samples[[index]]$fileName, path = normalizePath(source$paths[[index]]))
    })
  )
  if (!is.null(compensated_dir)) request$compensatedDir <- normalizePath(compensated_dir, mustWork = TRUE)
  request_file <- tempfile("gatelab-evaluate-", fileext = ".json")
  result_file <- tempfile("gatelab-evaluated-", fileext = ".json")
  on.exit(unlink(c(request_file, result_file)), add = TRUE)
  writeLines(jsonlite::toJSON(request, auto_unbox = TRUE), request_file, useBytes = TRUE)
  output <- suppressWarnings(system2(
    node,
    c(shQuote(.gatelabr_evaluator_script()), shQuote(request_file), shQuote(result_file)),
    stdout = TRUE,
    stderr = TRUE
  ))
  status <- attr(output, "status")
  if ((!is.null(status) && status != 0L) || !file.exists(result_file)) {
    return(list(
      result = NULL,
      reason = paste0("the embedded GateLab core refused to evaluate it (",
                      paste(output, collapse = " "), ")")
    ))
  }
  result <- jsonlite::fromJSON(.gatelabr_read_text(result_file), simplifyVector = FALSE)
  list(result = result, reason = NULL)
}

# Memberships for the imported object, with the hosted sample ids the object's partition gives
# them, or NULL and the reason. A result whose samples, event counts or channel keys are not the
# object's stops the import: that is GateLab saying the object is not its reading of the files.
.gatelabr_workspace_memberships <- function(source, built, bundle = .gatelabr_evaluator_bundle(),
                                            compensated_dir = NULL) {
  run <- .gatelabr_run_workspace_evaluator(source, bundle, compensated_dir = compensated_dir)
  if (is.null(run$result)) return(list(memberships = NULL, reason = run$reason, notes = character(0)))
  result <- run$result
  samples <- result$samples
  if (!is.list(samples) || length(samples) != length(source$parsed$samples) ||
      !is.list(result$memberships)) {
    stop("The embedded GateLab core's evaluation does not describe the workspace's samples.",
         call. = FALSE)
  }
  for (index in seq_along(samples)) {
    described <- samples[[index]]
    label <- source$parsed$samples[[index]]$fileName
    if (!identical(as.integer(described$eventCount), built$event_counts[[index]])) {
      stop("GateLab reads ", described$eventCount, " events from '", label, "' and GateLabR ",
           built$event_counts[[index]], ".", call. = FALSE)
    }
    keys <- unlist(lapply(described$columns, function(column) {
      if (is.null(column$key) || isTRUE(column$derived) || is.null(column$fcsColumn)) NULL else column$key
    }))
    if (!identical(keys, built$channels$key)) {
      stop(
        "GateLab gives '", label, "' the channels ", paste(keys, collapse = ", "),
        " and GateLabR read ", paste(built$channels$key, collapse = ", "), ".",
        call. = FALSE
      )
    }
  }
  # GateLab restates the channels a gate names when a channel's key has changed since the save
  # (planChannelKeyRemap); its memberships are then those of the restated gates, which the stored
  # workspace, kept as saved, would not name.
  remap <- result$channelKeyRemap
  if (is.list(remap) && length(remap)) {
    stop(
      "GateLab names some of this workspace's channels differently from when it was saved (",
      paste0("'", names(remap), "' is now '", vapply(remap, .gatelabr_json_string, character(1)), "'",
             collapse = ", "),
      ") and restates its gates when it opens it; gatelabReadWorkspace() does not yet. Open the ",
      "workspace in GateLab and save it, then read it.",
      call. = FALSE
    )
  }
  partition_ids <- paste0("sample-", seq_along(samples) - 1L)
  # A sample record without an id is named `sample-<n>`, counted from 1, in the evaluation's masks.
  workspace_ids <- vapply(seq_along(samples), function(index) {
    id <- .gatelabr_json_string(samples[[index]]$sampleId)
    if (nzchar(id)) id else paste0("sample-", index)
  }, character(1))
  by_workspace_id <- stats::setNames(partition_ids, workspace_ids)
  memberships <- result$memberships
  memberships$populations <- lapply(memberships$populations, function(population) {
    population$sampleMasks <- lapply(population$sampleMasks, function(mask) {
      id <- .gatelabr_json_string(mask$sampleId)
      if (!id %in% names(by_workspace_id)) {
        stop("The embedded GateLab core's evaluation names a sample the workspace does not.",
             call. = FALSE)
      }
      mask$sampleId <- by_workspace_id[[id]]
      mask
    })
    population
  })
  notes <- unlist(result$notes)
  list(memberships = memberships, reason = NULL, notes = if (is.null(notes)) character(0) else notes,
       result = result)
}
