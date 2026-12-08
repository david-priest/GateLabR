# GateLabR — dependency installer for running from a clone
# Run this once before sourcing launch.R:
#   source("path/to/GateLabR/install_dependencies.R")
#
# The packages are read from the Imports field of DESCRIPTION, so this list is the one
# `remotes::install_github()` installs and cannot fall behind it. BiocManager installs the
# CRAN and Bioconductor packages alike. flowWorkspace, needed only to gate a GatingSet, is
# offered at the end.

local({
  here <- NULL
  for (i in rev(seq_len(sys.nframe()))) {
    f <- sys.frame(i)$ofile
    if (!is.null(f)) {
      here <- dirname(normalizePath(f, mustWork = FALSE))
      break
    }
  }
  if (is.null(here)) here <- getwd()
  desc_file <- file.path(here, "DESCRIPTION")
  if (!file.exists(desc_file)) {
    stop("DESCRIPTION not found beside install_dependencies.R (looked in ", here, ").", call. = FALSE)
  }

  imports <- read.dcf(desc_file, fields = "Imports")[1, "Imports"]
  pkgs <- trimws(sub("\\(.*\\)", "", strsplit(imports, ",")[[1]]))
  pkgs <- pkgs[nzchar(pkgs)]
  base_pkgs <- rownames(installed.packages(priority = "base"))
  pkgs <- setdiff(pkgs, base_pkgs)

  missing <- pkgs[!vapply(pkgs, requireNamespace, logical(1), quietly = TRUE)]
  if (length(missing) > 0) {
    if (!requireNamespace("BiocManager", quietly = TRUE)) install.packages("BiocManager")
    message("Installing: ", paste(missing, collapse = ", "))
    BiocManager::install(missing, update = FALSE, ask = FALSE)
  } else {
    message("All ", length(pkgs), " required packages are installed: ", paste(pkgs, collapse = ", "))
  }

  if (!requireNamespace("flowWorkspace", quietly = TRUE)) {
    message("To gate a GatingSet, also install flowWorkspace: BiocManager::install(\"flowWorkspace\")")
  }
  message("Then: source(\"", file.path(here, "launch.R"), "\"); launchGatingApp()")
})
