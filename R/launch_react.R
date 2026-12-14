#' Launch GateLabR with the canonical GateLab React interface
#'
#' Starts the shared GateLab TypeScript/React application with a thin Shiny
#' adapter for a \code{SingleCellExperiment}. This is the interface started by
#' \code{\link{launchGatingApp}}, which is the single supported entry point.
#'
#' @param sce A \code{SingleCellExperiment}, or a flowWorkspace \code{GatingSet},
#'   which is served from the object itself: its samples with the \code{pData()}
#'   columns as metadata, each sample's values read from its cytoframe as the
#'   app asks for them and put back to linear through the channel's inverse
#'   transform, and the hierarchy it holds opened as the app's gates, each in
#'   the transformed space the object evaluates it in. The app's axes take the
#'   object's transforms (a logicle as the object's own, an arcsinh at its
#'   cofactor). The workspace is kept as the keyword \code{GATELAB_WORKSPACE} on
#'   every sample's cytoframe, which \code{save_gs()} keeps, and "Save to
#'   GatingSet" writes every population of the tree back to the hierarchy in
#'   place: as a flowWorkspace gate where the space allows (a rectangle under
#'   any transforms; a polygon or ellipse when the app's space is the object's)
#'   and as the exact per-sample membership otherwise. If \code{NULL}, the first
#'   SCE in the global environment is used, else the first GatingSet.
#' @param sample_column Optional \code{colData} column defining samples. When
#'   omitted, common sample columns such as \code{sample_id} are detected.
#' @param port Port for Shiny. By default the app is served on one port from
#'   session to session (\code{getOption("gatelabr.port", 4283)}), because the
#'   browser keeps what the app remembers on its own account (the language, the
#'   gate edge mode, snapping) per address, and a port chosen afresh in each R
#'   session loses it. When that port is in use, for instance by a second
#'   GateLabR session, Shiny chooses one and a message says so.
#'   \code{options(gatelabr.port = FALSE)} always leaves the choice to Shiny.
#' @param launch.browser Whether to open a browser window (default: \code{TRUE}).
#' @param sce_name Optional name of the global-environment variable that gates,
#'   populations and \code{colData} are written back to. Defaults to the symbol
#'   the caller passed as \code{sce}. Delegating wrappers must forward the user's
#'   symbol explicitly, because \code{substitute()} would otherwise resolve to
#'   the wrapper's own parameter name. A global of that name holding another
#'   object (a launch on a local variable of the same name) is never replaced:
#'   the app writes to the first free \code{<name>_2}, \code{<name>_3}, ... instead.
#' @param agent Open the tab connected to an agent's relay: \code{TRUE} reads the
#'   address the relay recorded in \code{~/.gatelab/agent-relay.json}, or give the
#'   \code{ws://} address itself. The agent then reads the gating as you see it
#'   and proposes gates, which appear in the tab with a badge; saving stays yours.
#'   \code{NULL} (the default) opens the tab as usual; the Agent menu in the
#'   header can connect it later.
#' @param blocking Whether the call returns only when the app stops. \code{NULL}
#'   (the default) returns at once when the installed Shiny can run an app in the
#'   background (\code{shiny::startApp()}, Shiny 1.14 and later) and otherwise
#'   blocks as before, saying so. \code{FALSE} insists on returning at once and
#'   is an error with an older Shiny; \code{TRUE} blocks.
#' @return Invisibly the running app's handle when the call returns at once (its
#'   \code{$stop()} stops the app, as does \code{\link{gatelabStop}}), otherwise
#'   invisibly \code{NULL} once the app has stopped. The app is serviced while R
#'   is idle at the prompt, so a long computation pauses it until the prompt
#'   returns. While it runs, the console may change the object it was launched
#'   on: the app then refuses to save over that change until
#'   \code{\link{gatelabSync}} hands it the console's object. When the app
#'   stops with no population memberships stored in the object, or with
#'   memberships older than the workspace, a warning says so: the readers
#'   (\code{\link{gatelabPopulations}}, \code{\link{gatelabHierarchy}}) need an
#'   explicit "Save to SCE", which autosaves do not replace.
#' @export
launchReactGateLab <- function(
    sce = NULL,
    sample_column = NULL,
    port = NULL,
    launch.browser = TRUE,
    sce_name = NULL,
    agent = NULL,
    blocking = NULL) {
  # Resolved before anything else: a bad address should fail the launch, not the browser.
  relay_url <- .gatelabr_agent_relay_url(agent)
  start_app <- .gatelabr_start_app_fn()
  if (!is.null(blocking) && !isTRUE(blocking) && !isFALSE(blocking)) {
    stop("`blocking` must be NULL, TRUE or FALSE.", call. = FALSE)
  }
  if (isFALSE(blocking) && is.null(start_app)) {
    stop(
      "blocking = FALSE needs shiny 1.14.0 or later, which can run an app in the background ",
      "(shiny::startApp()); shiny ", as.character(utils::packageVersion("shiny")), " is installed. ",
      "Update it with install.packages(\"shiny\"), or launch with blocking = TRUE.",
      call. = FALSE
    )
  }
  blocking <- if (is.null(blocking)) is.null(start_app) else blocking
  gatingset <- NULL
  # One app at a time: a second launch stops the first, whose stop callbacks then run before the
  # new app claims the live record below.
  previous <- .gatelabr_live$handle
  if (!is.null(previous)) {
    message("GateLabR: stopping the app running on `", .gatelabr_live$sce_name, "`.")
    previous$stop()
  }
  # Resolve the global-environment name that gates, populations and colData are
  # written back to. substitute() only sees the CALLER's argument expression, so
  # a delegating wrapper (launchGatingApp) must forward the user's own symbol —
  # otherwise every write lands on a variable literally named "sce". Only a bare
  # symbol is a usable target: an inline call such as launchGatingApp(readRDS(f))
  # has no name to write back to and falls through to the explicit default.
  if (is.null(sce_name)) {
    supplied <- substitute(sce)
    sce_name <- if (is.symbol(supplied)) deparse(supplied) else ""
  }
  if (is.null(sce)) {
    candidates <- .gatelabr_launch_candidates()
    if (length(candidates) == 0L) {
      stop(
        "No SingleCellExperiment or GatingSet was supplied or found in the global environment.",
        call. = FALSE
      )
    }
    sce_name <- candidates[[1]]
    sce <- get(sce_name, envir = .GlobalEnv)
  }
  # The symbol names the caller's variable, which need not be the global of that name: launched
  # from inside a function on a local variable, the global may hold something else. That binding
  # is never replaced; the app writes to the first free name after it, as for an inline launch.
  if (nzchar(sce_name) && !identical(sce_name, "NULL") &&
      exists(sce_name, envir = .GlobalEnv, inherits = FALSE) &&
      !identical(.gatelabr_object_address(get(sce_name, envir = .GlobalEnv, inherits = FALSE)),
                 .gatelabr_object_address(sce))) {
    taken <- sce_name
    sce_name <- .gatelabr_free_global_name(taken)
    message("GateLabR: `", taken, "` in your global environment holds another object than the one ",
            "launched, and is left as it is.")
  }
  if (.gatelabr_is_gatingset(sce)) {
    # A GatingSet is served from its own parts and written in place (gatingset_host.R); the
    # global name keeps the object, which every write reaches.
    .gatelabr_require_gatingset_support()
    gatingset <- sce
    if (!nzchar(sce_name) || identical(sce_name, "NULL")) {
      sce_name <- .gatelabr_free_global_name("gatelabr_gs")
    }
    assign(sce_name, gatingset, envir = .GlobalEnv)
  } else {
    if (!methods::is(sce, "SingleCellExperiment")) {
      stop("sce must be a SingleCellExperiment or a flowWorkspace GatingSet.", call. = FALSE)
    }
    if (!nzchar(sce_name) || identical(sce_name, "NULL")) {
      sce_name <- .gatelabr_free_global_name("gatelabr_sce")
    }
    assign(sce_name, sce, envir = .GlobalEnv)
  }
  # Say it out loud: silent writeback to a guessed name is how work goes missing.
  if (is.null(gatingset)) {
    message(
      "GateLabR will save gates, populations and colData back to `", sce_name,
      "` in your global environment."
    )
  } else {
    message(
      "GateLabR will save the workspace to the GatingSet `", sce_name, "` (a keyword on every ",
      "sample) and, on \"Save to GatingSet\", write every population of the tree back to its ",
      "hierarchy, in place: as a flowWorkspace gate where the space allows, as the exact ",
      "membership otherwise. save_gs() keeps both."
    )
    message(.gatelabr_gatingset_launch_note(gatingset))
  }
  absent_gates <- NULL
  # What this launch has warned about, so that a warning the launch note and every page load's
  # manifest would repeat is said once.
  notices <- new.env(parent = emptyenv())
  if (is.null(gatingset)) {
    # Likewise for the assays: the user must know what the app draws, and from which assay,
    # before they gate on it.
    assay_note <- tryCatch(
      .gatelabr_assay_note(sce, notices),
      error = function(cause) {
        # Never fail a launch over an advisory note, but never swallow it either: a silent NULL
        # is indistinguishable from "nothing to say".
        warning(
          "GateLabR could not describe this SCE's assays: ",
          conditionMessage(cause),
          call. = FALSE
        )
        NULL
      }
    )
    if (!is.null(assay_note)) message(assay_note)
    # Gates that name rows renamed since the workspace was saved are restated under the new
    # names where the channel list the save recorded shows the renames, and gates on channels
    # the object lacks are named (workspace_channels.R). Neither is a reason to stop the launch.
    # The object in the global environment changes only when the app next saves.
    reconciled <- tryCatch(
      .gatelabr_reconcile_workspace_channels(sce),
      error = function(cause) {
        warning(
          "GateLabR could not check the saved workspace's channels against this SCE: ",
          conditionMessage(cause),
          call. = FALSE
        )
        NULL
      }
    )
    if (!is.null(reconciled)) {
      sce <- reconciled$sce
      absent_gates <- reconciled$absent
      report <- .gatelabr_workspace_channel_report(reconciled, sce_name)
      if (!is.null(report)) message(report)
    }
  }

  assets <- .gatelabr_react_asset_dir()
  build <- .gatelabr_build_identity(assets)
  if (is.null(port)) port <- .gatelabr_default_port()
  prefix <- paste0(
    "gatelabr-core-",
    Sys.getpid(),
    "-",
    paste(sample(c(letters, 0:9), 8L, replace = TRUE), collapse = "")
  )
  shiny::addResourcePath(prefix, assets)

  dataset_id <- paste0(
    if (is.null(gatingset)) "sce-" else "gatingset-",
    substr(gsub("[^A-Za-z0-9_-]", "-", sce_name), 1L, 48L)
  )
  ui <- .gatelabr_react_ui(
    prefix, build,
    object_kind = if (is.null(gatingset)) "SingleCellExperiment" else "GatingSet"
  )
  # This state belongs to the running app, not to an individual browser
  # connection. A page reload creates a new Shiny session; keeping the state
  # outside the session closure ensures that saved workspace/colData changes
  # are served back to the reconnecting browser.
  sce_state <- shiny::reactiveVal(sce)
  compensation_backend <- .gatelabr_start_compensation_backend()
  # The live record: what the console's gatelabStop() and gatelabSync() reach, and the address
  # of the object the app last wrote to the global name, which the write-back guard compares
  # against the binding before every save (live.R). The global object is still the one the
  # caller launched on; the reconciled copy above reaches it at the first save.
  live <- .gatelabr_live
  live$token <- prefix
  live$handle <- NULL
  live$sce_name <- sce_name
  live$sample_column <- sample_column
  live$gatingset <- gatingset
  live$set_sce <- function(object) sce_state(object)
  live$get_sce <- function() shiny::isolate(sce_state())
  live$written <- get0(sce_name, envir = .GlobalEnv, inherits = FALSE)
  live$address <- .gatelabr_object_address(live$written)
  live$refused_address <- NULL
  server <- .gatelabr_react_server(
    sce_state = sce_state,
    sce_name = sce_name,
    dataset_id = dataset_id,
    sample_column = sample_column,
    absent_gates = absent_gates,
    live = live,
    notices = notices
  )
  # Everything that must happen when the app stops, whichever way it stops and whether or not
  # this call is still on the stack: the app registers it as its own stop callback. The
  # memberships warning comes last, once the record is cleared: the memberships the readers
  # need come only from an explicit save, and nothing in the app's closing says whether one
  # happened.
  cleaned <- FALSE
  cleanup <- function() {
    if (cleaned) return(invisible(NULL))
    cleaned <<- TRUE
    shiny::removeResourcePath(prefix)
    .gatelabr_stop_compensation_backend(compensation_backend)
    if (identical(live$token, prefix)) {
      for (field in c("token", "handle", "sce_name", "gatingset", "set_sce", "get_sce", "written", "address", "refused_address")) {
        live[[field]] <- NULL
      }
    }
    .gatelabr_warn_memberships_at_stop(sce_name)
  }
  app <- shiny::shinyApp(
    ui = ui,
    server = server,
    onStart = function() shiny::onStop(cleanup)
  )

  message(
    "GateLabR: launching the shared GateLab React interface\n",
    "  ", if (is.null(gatingset)) "SCE: " else "GatingSet: ", sce_name, "\n",
    "  Build: ", .gatelabr_build_label(build), "\n",
    "  Core assets: ", assets,
    if (is.null(relay_url)) "" else paste0("\n  Agent relay: ", relay_url)
  )
  if (!is.null(relay_url) && isTRUE(launch.browser)) {
    launch.browser <- .gatelabr_agent_browser(relay_url)
  }
  if (blocking) {
    if (!is.null(start_app)) {
      message("GateLabR: blocking = TRUE, so the prompt returns when the app stops.")
    } else {
      message(
        "GateLabR: the prompt returns when the app stops (press Escape or Ctrl-C). ",
        "shiny 1.14.0 or later runs the app in the background instead: install.packages(\"shiny\")."
      )
    }
    # A start that fails before onStart never registers the stop callback, so the resource path
    # and backend are cleared here; after a normal stop the callback has already run it.
    on.exit(cleanup(), add = TRUE)
    shiny::runApp(app, port = port, launch.browser = launch.browser)
    return(invisible(NULL))
  }
  handle <- tryCatch(
    start_app(app, port = port, launch.browser = launch.browser),
    error = function(cause) {
      cleanup()
      stop(cause)
    }
  )
  live$handle <- handle
  message(
    "GateLabR: the app is running at ", handle$url(), " and the prompt is yours. ",
    "It is serviced while R is idle; gatelabStop() stops it, gatelabSync(\"", sce_name,
    "\") hands it the object after you change it in the console."
  )
  invisible(handle)
}

# The objects a launch with no argument may open on, by name: every SingleCellExperiment in the
# environment first, then every GatingSet, each in the order ls() gives.
.gatelabr_launch_candidates <- function(envir = .GlobalEnv) {
  names <- ls(envir = envir)
  classes <- vapply(names, function(name) {
    object <- tryCatch(get(name, envir = envir), error = function(...) NULL)
    if (methods::is(object, "SingleCellExperiment")) "sce"
    else if (.gatelabr_is_gatingset(object)) "gatingset"
    else ""
  }, character(1))
  unname(c(names[classes == "sce"], names[classes == "gatingset"]))
}

# The write target for an object passed as an expression: `base` when no global binding has that
# name, otherwise the first of `base_2`, `base_3`, ... that is free. A binding the user holds under
# the fallback name is never replaced, since nothing in the call named it.
.gatelabr_free_global_name <- function(base, envir = .GlobalEnv) {
  name <- base
  suffix <- 1L
  while (exists(name, envir = envir, inherits = FALSE)) {
    suffix <- suffix + 1L
    name <- paste0(base, "_", suffix)
  }
  name
}

.gatelabr_react_server <- function(
    sce_state,
    sce_name,
    dataset_id,
    sample_column = NULL,
    absent_gates = NULL,
    live = NULL,
    notices = NULL) {
  force(sce_state)
  force(sce_name)
  force(dataset_id)
  force(sample_column)
  # Without a live record (a server built on its own, as the tests do) every write goes
  # straight to the global name, as it did before the console could change the object.
  if (is.null(live)) {
    live <- new.env(parent = emptyenv())
    live$address <- NA_character_
  }
  compensation_jobs <- .gatelabr_new_host_compensation_jobs()
  compensation_jobs$live <- live
  # The gates on channels the SCE lacks that the console last named, at launch or at a save, so
  # that an autosave names them again only when they change.
  reported <- new.env(parent = emptyenv())
  reported$signature <- .gatelabr_absent_channel_signature(absent_gates)

  function(input, output, session) {
    session$onSessionEnded(function() {
      active <- compensation_jobs$active
      if (!is.null(active) && identical(active$session, session)) {
        .gatelabr_cancel_host_compensation_job(
          compensation_jobs,
          active$request_id
        )
      }
    })
    shiny::observeEvent(input$gatelabr_react_ready, {
      .gatelabr_register_host_manifest(
        session,
        sce_state(),
        dataset_id = dataset_id,
        label = sce_name,
        sample_column = sample_column,
        notices = notices
      )
    }, once = TRUE, ignoreInit = TRUE)
    shiny::observeEvent(input$gatelabr_host_request, {
      request <- input$gatelabr_host_request
      request_id <- if (is.list(request) &&
          is.character(request$requestId) &&
          length(request$requestId) == 1L) {
        request$requestId
      } else {
        ""
      }
      if (is.list(request) &&
          identical(request$operation, "cancel-compensation") &&
          is.list(request$payload) &&
          is.character(request$payload$requestId) &&
          length(request$payload$requestId) == 1L) {
        .gatelabr_cancel_host_compensation_job(
          compensation_jobs,
          request$payload$requestId
        )
        return(invisible(NULL))
      }
      # The chunked job below compensates an SCE assay. A GatingSet is compensated in place by
      # flowWorkspace::compensate(), in one call, so its Apply takes the request path further
      # down to .gatelabr_gatingset_compensate() (gatingset_host.R), with the write-back guard
      # and the response every other write has.
      if (is.list(request) &&
          identical(request$operation, "apply-compensation") &&
          !.gatelabr_is_gatingset(sce_state())) {
        validation_error <- tryCatch(
          {
            if (!is.character(request_id) || length(request_id) != 1L ||
                !nzchar(request_id) || !is.list(request$payload) ||
                !identical(request$payload$datasetId, dataset_id)) {
              stop(
                "GateLab supplied a malformed host compensation request.",
                call. = FALSE
              )
            }
            contract_version <- suppressWarnings(
              as.integer(request$payload$contractVersion)
            )
            if (length(contract_version) != 1L ||
                is.na(contract_version) ||
                !identical(
                  contract_version,
                  .gatelabr_host_compensation_contract_version
                )) {
              stop(
                "GateLab supplied an incompatible compensation contract.",
                call. = FALSE
              )
            }
            NULL
          },
          error = identity
        )
        if (inherits(validation_error, "error")) {
          .gatelabr_send_host_response(
            session,
            request_id,
            FALSE,
            error = conditionMessage(validation_error)
          )
        } else {
          .gatelabr_start_host_compensation_job(
            compensation_jobs,
            sce_state,
            sce_name,
            request,
            dataset_id,
            sample_column,
            session
          )
        }
        return(invisible(NULL))
      }
      response <- tryCatch(
        {
          # A read leaves the global object alone. A write is refused before it is applied when
          # the console replaced the object since the app last wrote it (live.R), so the app's
          # copy never lands on top of a change made at the prompt.
          writes <- is.character(request$operation) && !startsWith(request$operation, "read-")
          if (writes) {
            refused <- .gatelabr_check_write_back(live, sce_name)
            if (!is.null(refused)) stop(refused, call. = FALSE)
          }
          handled <- .gatelabr_handle_host_request(
            sce_state(),
            request,
            dataset_id = dataset_id,
            sample_column = sample_column,
            session = session
          )
          sce_state(handled$sce)
          if (writes) .gatelabr_write_back(live, sce_name, handled$sce)
          if (is.list(handled$report)) {
            message(.gatelabr_gatingset_write_report(handled$report, sce_name))
          }
          if (identical(request$operation, "write-workspace")) {
            signature <- .gatelabr_absent_channel_signature(handled$absent_gates)
            if (!identical(signature, reported$signature)) {
              reported$signature <- signature
              if (nzchar(signature)) {
                message(
                  "GateLabR saved the workspace to `", sce_name, "`. ",
                  .gatelabr_absent_channel_gates_text(handled$absent_gates)
                )
              }
            }
          }
          list(
            requestId = request_id,
            ok = TRUE,
            result = handled$result
          )
        },
        error = function(cause) {
          response <- list(
            requestId = request_id,
            ok = FALSE,
            error = conditionMessage(cause)
          )
          # A revision conflict travels with its numbers so the browser can resync from its
          # own lost write rather than dead-ending until the user reloads.
          if (inherits(cause, "gatelabr_revision_conflict")) {
            response$errorCode <- "workspace-revision-conflict"
            response$errorData <- list(
              expectedRevision = cause$expected_revision,
              currentRevision = cause$current_revision,
              writerId = if (is.na(cause$writer_id)) NULL else cause$writer_id
            )
          }
          response
        }
      )
      session$sendCustomMessage("gatelabr-host-response", response)
    }, ignoreInit = TRUE)
  }
}

.gatelabr_react_asset_dir <- function() {
  if (exists(".gatelabr_src_dir", inherits = TRUE) &&
      !is.null(.gatelabr_src_dir)) {
    for (candidate in c(
      file.path(.gatelabr_src_dir, "inst", "react-app"),
      file.path(.gatelabr_src_dir, "..", "inst", "react-app")
    )) {
      if (file.exists(file.path(candidate, "gatelab-embed.js"))) {
        return(normalizePath(candidate))
      }
    }
  }
  installed <- system.file("react-app", package = "GateLabR")
  if (nzchar(installed) &&
      file.exists(file.path(installed, "gatelab-embed.js"))) {
    return(installed)
  }
  stop(
    "GateLabR's shared React assets are missing. Reinstall GateLabR from a complete source tree.",
    call. = FALSE
  )
}

# Which build this is: the package's version, the commit it was installed from where the
# installer recorded one (remotes and pak do, as RemoteSha), and the GateLab commit the embedded
# core was built from, which tools/sync_gatelab_core.mjs writes beside the core. The app's own
# version is the same from one embed to the next, so the core's commit is what tells an installed
# GateLabR from a newer one. Only values in the form a version or a commit takes are kept: they
# are written into the page.
.gatelabr_build_identity <- function(asset_dir) {
  keep <- function(value, pattern) {
    if (is.character(value) && length(value) == 1L && !is.na(value) && grepl(pattern, value)) value else NULL
  }
  core <- tryCatch(
    jsonlite::fromJSON(file.path(asset_dir, "CORE_PROVENANCE.json"))$sourceCommit,
    error = function(cause) NULL,
    warning = function(cause) NULL
  )
  description <- tryCatch(
    suppressWarnings(utils::packageDescription("GateLabR")),
    error = function(cause) NULL
  )
  if (!is.list(description)) description <- list()
  Filter(Negate(is.null), list(
    hostVersion = keep(description$Version, "^[0-9][0-9A-Za-z.-]{0,30}$"),
    hostCommit = keep(description$RemoteSha, "^[0-9a-f]{7,40}$"),
    coreCommit = keep(core, "^[0-9a-f]{7,40}$")
  ))
}

.gatelabr_build_label <- function(build) {
  short <- function(commit) substr(commit, 1L, 7L)
  paste0(
    "GateLabR ", if (is.null(build$hostVersion)) "(version unknown)" else build$hostVersion,
    if (is.null(build$hostCommit)) "" else paste0(" (", short(build$hostCommit), ")"),
    " \u00b7 GateLab core ", if (is.null(build$coreCommit)) "(commit unknown)" else short(build$coreCommit)
  )
}

# The port the app is served on when none is asked for. The browser keeps what the app remembers
# on its own account (language, gate edge mode, snapping) per address, so one port from session
# to session keeps it, where Shiny's own choice, new in each R session, loses it.
.gatelabr_default_port <- function() {
  # A port the user set for every Shiny app is theirs to keep; so is "leave it to Shiny".
  if (!is.null(getOption("shiny.port"))) return(NULL)
  port <- getOption("gatelabr.port", 4283L)
  if (isFALSE(port)) return(NULL)
  port <- suppressWarnings(as.integer(port))
  if (length(port) != 1L || is.na(port) || port < 1024L || port > 65535L) {
    warning("options(gatelabr.port) is not a port number from 1024 to 65535; Shiny chooses the port.", call. = FALSE)
    return(NULL)
  }
  if (.gatelabr_port_is_free(port)) return(port)
  message(
    "GateLabR: port ", port, " is in use (another GateLabR session?), so this one opens on a port ",
    "of Shiny's choosing. The app's own preferences (language, gate edge mode) are kept per port."
  )
  NULL
}

# Free when nothing answers there. Asked by connecting, not by binding: a second listener can
# bind the port on every interface while the app holds it on the loopback, so a bind succeeds on
# a port that is taken.
.gatelabr_port_is_free <- function(port) {
  connection <- tryCatch(
    suppressWarnings(socketConnection("127.0.0.1", port, open = "r+", blocking = TRUE, timeout = 1)),
    error = function(cause) NULL
  )
  if (is.null(connection)) return(TRUE)
  close(connection)
  FALSE
}

.gatelabr_react_ui <- function(resource_prefix, build = list(), object_kind = "SingleCellExperiment") {
  # The host adapter is told which build it is in, and which object it serves: the header and
  # the About card show the build, and the app's text names the object where it says SCE.
  options <- list(objectKind = object_kind)
  if (length(build)) options$build <- build
  host_options <- as.character(jsonlite::toJSON(options, auto_unbox = TRUE))
  module <- sprintf(
    paste0(
      "import { mountGateLab, createShinySceHost } from '/%s/gatelab-embed.js';\n",
      "let mounted = false;\n",
      "const start = () => {\n",
      "  if (mounted) return;\n",
      "  mounted = true;\n",
      "  const root = document.getElementById('gatelabr-react-root');\n",
      "  try {\n",
      "    mountGateLab(root, { host: createShinySceHost(%s) });\n",
      "  } catch (error) {\n",
      "    root.textContent = error instanceof Error ? error.message : String(error);\n",
      "    root.className = 'gatelabr-react-start-error';\n",
      "  }\n",
      "};\n",
      "start();"
    ),
    resource_prefix,
    host_options
  )
  # A bare page, not shiny::bootstrapPage(): Bootstrap's stylesheet reached the app, which brings
  # its own, and restyled it (bold labels, a disclosure triangle removed from <summary>, a 10 px
  # root font size). Shiny adds its own script and stylesheet to any page it serves.
  shiny::tagList(
    shiny::tags$head(
      shiny::tags$title("GateLabR"),
      shiny::tags$meta(
        name = "viewport",
        content = "width=device-width, initial-scale=1"
      ),
      shiny::tags$link(
        rel = "stylesheet",
        href = sprintf("/%s/gatelab-embed.css", resource_prefix)
      ),
      shiny::tags$style(shiny::HTML(
        paste0(
          "html, body, #gatelabr-react-root { width:100%; height:100%; ",
          "margin:0; padding:0; overflow:hidden; } ",
          ".gatelabr-react-start-error { padding:24px; color:#b42318; ",
          "font:14px system-ui,sans-serif; }"
        )
      ))
    ),
    shiny::tags$div(
      id = "gatelabr-react-root",
      `data-gatelabr-interface` = "react"
    ),
    shiny::tags$script(type = "module", shiny::HTML(module))
  )
}
