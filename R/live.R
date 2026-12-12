# live.R -- the running app as something the console can reach: stop it, hand it the console's
# object, and know whether the console's object was replaced behind its back.
#
# With Shiny 1.14 the launcher starts the app without blocking (shiny::startApp()), so the prompt
# comes back while the app runs and the user can change the object in the console. The app holds
# its own copy of the object in a reactive value and, after every request it handles, assigns that
# copy to the global name it was launched on. Left alone, that assignment would overwrite whatever
# the console had done to the object meanwhile, silently. So the app remembers the address of the
# object it last assigned and, before writing, checks that the global binding is still that object:
# if it is not, a write is refused with a message naming the way out, and a read goes ahead without
# assigning. gatelabSync() is the way out: it hands the console's object to the app.

.gatelabr_live <- new.env(parent = emptyenv())

.gatelabr_object_address <- function(object) {
  if (is.null(object)) NA_character_ else rlang::obj_address(object)
}

#' Whether the global binding named `sce_name` is no longer the object at `address`.
#'
#' The record keeps a reference to the object it last wrote (`live$written`), so that object
#' stays allocated and its address cannot be handed to a newer object while the comparison is
#' in use. NA means nothing was written yet, and nothing is reported replaced.
#' @noRd
.gatelabr_object_replaced <- function(sce_name, address) {
  if (is.null(address) || is.na(address)) return(FALSE)
  current <- get0(sce_name, envir = .GlobalEnv, inherits = FALSE)
  if (is.null(current)) return(TRUE)
  !identical(.gatelabr_object_address(current), address)
}

.gatelabr_replaced_message <- function(sce_name) {
  paste0(
    "The object `", sce_name, "` in your console was replaced after GateLabR last wrote to it, ",
    "so this save was not written: it would have overwritten your change. Run ",
    "GateLabR::gatelabSync(\"", sce_name, "\") to hand the console's object to the app and save ",
    "again, or stop the app and relaunch on the object."
  )
}

#' The function that starts a Shiny app without blocking, when the installed Shiny has one.
#'
#' Shiny 1.14 exports startApp(), which returns a handle while the later event loop services the
#' app whenever R is idle. Older Shiny has an internal function of the same name with a different
#' job, so the export list is what is checked, not the namespace.
#' @noRd
.gatelabr_start_app_fn <- function() {
  if (!"startApp" %in% getNamespaceExports("shiny")) return(NULL)
  get("startApp", envir = asNamespace("shiny"))
}

#' Whether a write to the global object may go ahead, and the message when it may not.
#'
#' Called before every write the app makes to the global object. The compensation job calls it
#' from a later callback and the request handler from a Shiny observer; both refuse the write
#' when the console replaced the object, so a change made at the prompt is never overwritten by
#' the app's next save. The message is said once per replacement at the console, where the user
#' is, and travels to the browser with every refused request.
#' @noRd
.gatelabr_check_write_back <- function(live, sce_name) {
  if (!.gatelabr_object_replaced(sce_name, live$address)) return(NULL)
  text <- .gatelabr_replaced_message(sce_name)
  current <- .gatelabr_object_address(get0(sce_name, envir = .GlobalEnv, inherits = FALSE))
  if (!identical(live$refused_address, current)) {
    live$refused_address <- current
    message("GateLabR: ", text)
  }
  text
}

#' Assign the app's object to the global name after a write, and remember which object that is.
#' @noRd
.gatelabr_write_back <- function(live, sce_name, sce) {
  if (.gatelabr_is_gatingset(sce)) {
    # A GatingSet was written in place by the request itself (gatingset_host.R); the global
    # name already holds it, so only the record of what was last written moves.
    live$written <- sce
    live$address <- .gatelabr_object_address(sce)
    live$refused_address <- NULL
    return(invisible(sce))
  }
  assign(sce_name, sce, envir = .GlobalEnv)
  live$written <- sce
  live$address <- .gatelabr_object_address(sce)
  live$refused_address <- NULL
  invisible(sce)
}

#' Why an object with the app's cell count does not hold the app's cells in the app's order
#' under the app's sample labels and ids, or NULL when it does.
#'
#' Every write places the browser's values sample by sample on the SCE columns of each sample, in
#' order (.gatelabr_sample_partition()). The object handed over must therefore put the same cells
#' in each sample, in the same order. Unique column names prove the order. CATALYST::prepData()
#' builds an SCE without them, and a reorder within a sample then keeps the cell count, the absent
#' names and every sample's count, so Save to SCE wrote each population onto other cells. Without
#' names the order is proven by the event ids of the last save, else by the assays both objects
#' hold that are equal on the channels both hold: unchanged assays are the same object, and the
#' comparison returns at the pointer. Equal assays prove the order only where they tell every
#' cell of a sample from the others (a constant assay is equal under any reorder), or where the
#' two objects hold the same assays and every one is equal, so that cells a reorder could swap
#' hold the same values in everything the app could have loaded.
#' @noRd
.gatelabr_cells_reordered <- function(object, current, sample_column = NULL) {
  partition <- function(x) .gatelabr_sample_partition(x, sample_column, include_metadata = FALSE)
  object_partition <- tryCatch(partition(object), error = function(cause) NULL)
  if (is.null(object_partition)) return(paste0("its samples cannot be read (", sample_column, ")"))
  current_partition <- partition(current)
  object_samples <- object_partition$event_indices
  if (!identical(object_samples, current_partition$event_indices)) {
    return("its samples hold other cells than the app's")
  }
  # The browser keeps each sample's id and label from the launch, and every write matches its
  # per-sample payloads to the object's samples by id, which R derives from the label: samples
  # relabelled at the console (two labels swapped, one renamed) would take another sample's
  # payload, or none.
  labels <- function(p) vapply(p$samples, `[[`, character(1), "label")
  ids <- function(p) vapply(p$samples, `[[`, character(1), "id")
  if (!identical(labels(object_partition), labels(current_partition))) {
    return(paste0(
      "its samples are labelled ", paste(labels(object_partition), collapse = ", "),
      " where the app's are ", paste(labels(current_partition), collapse = ", ")
    ))
  }
  if (!identical(ids(object_partition), ids(current_partition))) {
    return(paste0("its samples' ids (metadata(sce)$", .gatelabr_sample_ids_key, ") are not the app's"))
  }

  names <- colnames(current)
  if (!is.null(names) && !anyNA(names) && !anyDuplicated(names)) return(NULL)

  ids <- .gatelabr_event_id_column
  saved <- SummarizedExperiment::colData(current)[[ids]]
  if (!is.null(saved) && !anyNA(saved) && !anyDuplicated(saved)) {
    if (identical(SummarizedExperiment::colData(object)[[ids]], saved)) return(NULL)
    return(paste0("its `", ids, "` values, written at the last save, are not in the app's order"))
  }

  object_assays <- SummarizedExperiment::assayNames(object)
  current_assays <- SummarizedExperiment::assayNames(current)
  shared <- intersect(object_assays, current_assays)
  rows <- if (is.null(rownames(object)) && is.null(rownames(current)) && nrow(object) == nrow(current)) {
    seq_len(nrow(current))
  } else {
    intersect(rownames(object), rownames(current))
  }
  # The values of each shared assay that are equal in both objects: the whole assay, else the
  # channels both hold.
  equal <- list()
  every_assay_whole <- TRUE
  for (name in shared) {
    if (identical(
      SummarizedExperiment::assay(object, name, withDimnames = FALSE),
      SummarizedExperiment::assay(current, name, withDimnames = FALSE)
    )) {
      equal[[name]] <- SummarizedExperiment::assay(current, name, withDimnames = FALSE)
      next
    }
    every_assay_whole <- FALSE
    if (length(rows) == 0L) next
    values <- function(x) unname(as.matrix(SummarizedExperiment::assay(x, name)[rows, , drop = FALSE]))
    held <- values(current)
    if (identical(values(object), held)) equal[[name]] <- held
  }
  if (length(equal) > 0L) {
    if (every_assay_whole && length(shared) == length(object_assays) && setequal(object_assays, current_assays)) {
      return(NULL)
    }
    if (.gatelabr_cells_distinct(equal, object_samples)) return(NULL)
  }
  paste0(
    "its columns have no names, and neither saved event ids nor the assays it shares with the ",
    "app's object show its cells in the app's order"
  )
}

#' Whether the cells of each sample hold values no other cell of that sample holds, across the
#' matrices in `assays` (features by cells, one column per cell). A weighted sum of each cell's
#' values tells most cells apart at once: distinct sums are distinct cells. Cells whose sums meet
#' are compared value by value (as text, so a difference past 15 significant digits counts as
#' equal, which only ever refuses).
#' @noRd
.gatelabr_cells_distinct <- function(assays, event_indices) {
  matrices <- lapply(assays, function(values) {
    values <- as.matrix(values)
    storage.mode(values) <- "double"
    values
  })
  keys <- Reduce(`+`, lapply(matrices, function(values) {
    as.numeric(crossprod(sqrt(seq_len(nrow(values)) + 1), values))
  }))
  for (cells in event_indices) {
    if (length(cells) < 2L) next
    sample_keys <- keys[cells]
    tied <- cells[sample_keys %in% sample_keys[duplicated(sample_keys)]]
    if (length(tied) == 0L) next
    rows <- do.call(rbind, lapply(matrices, function(values) values[, tied, drop = FALSE]))
    text <- do.call(paste, c(lapply(seq_len(nrow(rows)), function(row) as.character(rows[row, ])), sep = "\r"))
    if (anyDuplicated(text)) return(FALSE)
  }
  TRUE
}

#' Whether two GatingSets with the same samples and event counts hold the same events in the
#' same order: every sample's channels and values are equal. The same GatingSet is so at once.
#' Events a reorder could swap unnoticed hold the same values on every channel.
#' @noRd
.gatelabr_gatingset_same_events <- function(object, current) {
  if (identical(object, current)) return(TRUE)
  samples <- flowWorkspace::sampleNames(current)
  if (!identical(flowWorkspace::sampleNames(object), samples)) return(FALSE)
  for (sample in samples) {
    values <- function(gs) flowCore::exprs(flowWorkspace::gh_pop_get_data(gs[[sample]]))
    held <- values(current)
    handed <- values(object)
    if (!identical(colnames(handed), colnames(held)) || !identical(unname(handed), unname(held))) return(FALSE)
  }
  TRUE
}

#' Stop the running GateLabR app
#'
#' The app started by \code{\link{launchGatingApp}} without blocking keeps running after the
#' prompt returns. This stops it, which also removes its resource path, stops its compensation
#' backend and says whether population memberships are stored (see
#' \code{\link{launchReactGateLab}}). Nothing happens when no app is running.
#'
#' @return Invisibly \code{TRUE} when an app was stopped, \code{FALSE} when none was running.
#' @export
gatelabStop <- function() {
  handle <- .gatelabr_live$handle
  if (is.null(handle)) {
    message("GateLabR: no app is running.")
    return(invisible(FALSE))
  }
  handle$stop()
  invisible(TRUE)
}

#' Hand the console's object to the running app
#'
#' While the app runs without blocking, the console can change the object it was launched on
#' (\code{sce <- ...}, a new \code{colData} column, a subset). The app notices that the global
#' binding is no longer the object it last wrote and refuses to save until told which object to
#' work on. This tells it: the app takes the console's object as its own, and its next save
#' writes back to that.
#'
#' @param sce_name The global name the app was launched on; the running app's name when omitted.
#' @return Invisibly the object handed over.
#' @export
gatelabSync <- function(sce_name = NULL) {
  live <- .gatelabr_live
  if (is.null(live$set_sce)) stop("GateLabR: no app is running.", call. = FALSE)
  if (is.null(sce_name)) sce_name <- live$sce_name
  if (!identical(sce_name, live$sce_name)) {
    stop("The running app was launched on `", live$sce_name, "`, not `", sce_name, "`.", call. = FALSE)
  }
  object <- get0(sce_name, envir = .GlobalEnv, inherits = FALSE)
  if (!is.null(live$gatingset)) {
    if (!.gatelabr_is_gatingset(object)) {
      stop("`", sce_name, "` in the global environment is not a GatingSet.", call. = FALSE)
    }
    # The app keeps the events it loaded and writes to them by position; the GatingSet handed
    # over must hold the same samples with the same events in the same order. Its pData, marker
    # names and record reach the app as it asks.
    current <- live$get_sce()
    if (!identical(.gatelabr_gatingset_event_counts(object), .gatelabr_gatingset_event_counts(current)) ||
        !.gatelabr_gatingset_same_events(object, current)) {
      stop(
        "`", sce_name, "` holds other samples or events than the app was launched with: the ",
        "browser keeps the events it loaded. Stop the app (gatelabStop()) and relaunch on the object.",
        call. = FALSE
      )
    }
    live$gatingset <- object
    live$set_sce(object)
    live$written <- object
    live$address <- .gatelabr_object_address(object)
    live$refused_address <- NULL
    message("GateLabR: the app now works on `", sce_name, "` as it is in your console.")
    return(invisible(object))
  }
  if (!methods::is(object, "SingleCellExperiment")) {
    stop("`", sce_name, "` in the global environment is not a SingleCellExperiment.", call. = FALSE)
  }
  # The browser keeps the events it loaded at launch, so the object handed over must hold the
  # same cells in the same order; anything else needs a relaunch, not a sync.
  current <- live$get_sce()
  if (ncol(object) != ncol(current) || !identical(colnames(object), colnames(current))) {
    stop(
      "`", sce_name, "` holds ", ncol(object), " cells and the app was launched with ",
      ncol(current), ": the browser keeps the cells it loaded. Stop the app (gatelabStop()) ",
      "and relaunch on the object.",
      call. = FALSE
    )
  }
  # The browser also keeps the channels it loaded, and reads every assay it is sent later (a
  # compensated layer) by their positions: the rows must be the app's, in the app's order.
  if (nrow(object) != nrow(current) || !identical(rownames(object), rownames(current))) {
    stop(
      "`", sce_name, "` holds other channels than the app was launched with, or holds them in ",
      "another order: the browser keeps the channels it loaded and reads the values it is sent by ",
      "their positions. Stop the app (gatelabStop()) and relaunch on the object.",
      call. = FALSE
    )
  }
  reordered <- .gatelabr_cells_reordered(object, current, live$sample_column)
  if (!is.null(reordered)) {
    stop(
      "`", sce_name, "` holds the app's ", ncol(current), " cells, but ", reordered, ". The ",
      "browser keeps the cells it loaded, sample by sample in their order, and writes to them by ",
      "position. Stop the app (gatelabStop()) and relaunch on the object.",
      call. = FALSE
    )
  }
  live$set_sce(object)
  live$written <- object
  live$address <- .gatelabr_object_address(object)
  live$refused_address <- NULL
  message("GateLabR: the app now works on `", sce_name, "` as it is in your console.")
  invisible(object)
}
