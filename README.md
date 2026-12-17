<h1 align="center">
  <img src="man/figures/gatelabr-logo.png" alt="GateLabR" width="280">
</h1>

<p align="center"><b>Gate a <code>SingleCellExperiment</code> or a <code>GatingSet</code> by hand, from your R session.</b></p>

<p align="center">Open the GateLab app on the object, draw gates on its samples, and read the populations back in R. The gating is stored in the object.</p>

<p align="center">
  <a href="https://doi.org/10.5281/zenodo.20404386"><img src="https://zenodo.org/badge/DOI/10.5281/zenodo.20404386.svg" alt="DOI"></a>
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/license-MIT-08264c" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/works_on-SingleCellExperiment_·_GatingSet-08264c" alt="Works on SingleCellExperiment and GatingSet">
  <img src="https://img.shields.io/badge/exchanges-Gating--ML_2.0_·_FlowJo_.wsp-08264c" alt="Exchanges Gating-ML 2.0 and FlowJo workspaces">
</p>

<p align="center">
  <a href="https://david-priest.github.io/GateLabR"><img src="https://img.shields.io/badge/Documentation-and_getting_started_%E2%86%92-0866ff?style=for-the-badge&labelColor=0866ff" alt="Documentation and getting started"></a>
</p>

<p align="center">
  <a href="https://david-priest.github.io/GateLabR"><b>Documentation</b></a> · <a href="#installation">Installation</a> · <a href="https://github.com/david-priest/GateLab">GateLab in your browser</a>
</p>

GateLabR is an R package for manual gating of flow cytometry and mass cytometry (CyTOF) data held in a Bioconductor [`SingleCellExperiment`](https://bioconductor.org/packages/SingleCellExperiment/) or a [flowWorkspace](https://bioconductor.org/packages/flowWorkspace/) `GatingSet`. It serves the [GateLab](https://github.com/david-priest/GateLab) gating application from the R session, on the object's own events, and writes the result back into the object.

A Bioconductor cytometry analysis holds its events in an R object, while manual gating is usually done in a separate program on FCS files, from which a gate has to be exported and matched back to the object's events. GateLabR gates the object itself, so a gated population is a column of the data the next analysis step reads.

```r
remotes::install_github("david-priest/GateLabR")
library(GateLabR)
launchGatingApp(sce)
```

## What GateLabR does

**Gating on the object.** `launchGatingApp(sce)` or `launchGatingApp(gs)` opens a browser tab on the object's samples, one at a time or pooled, drawing the assay chosen in the header. Rectangle, polygon, ellipse, range and quadrant gates are drawn on any pair of channels and combined into a population tree; a workspace can hold several trees, one of them current. The interface is GateLab's, with its Gating, Strategy, Illustration, Plotting, Layout, Division, Statistics, Metadata, Panel, Scales and Compensation tabs. With shiny 1.14 or later the call returns at once and the R prompt stays free while the tab is open.

**Gating stored in the object.** Gates, populations, scales, compensation records and figure settings are written to `metadata(sce)`, or to a keyword on every sample of a `GatingSet`, as the work is done. They are restored when the object is opened again, so saving the object saves the gating.

**Populations returned to R.** "Save to SCE" stores which events each population holds, and `gatelabPopulations()`, `gatelabHierarchy()` and `gatelabLeafPopulation()` read them. "Export populations to colData…" writes a column per population, which `diffcyt`, `CATALYST` and other tools that read the object can use.

**GatingSet round trip.** A `GatingSet` opens with the gates it holds, each in the transformed space the object evaluates it in. "Save to GatingSet" writes the app's populations to the object's hierarchy as flowWorkspace nodes, which `gs_get_pop_paths()`, `gh_pop_get_count()`, `gs_pop_get_data()` and `ggcyto` read as they read any node and `save_gs()` keeps. `gatelabGatingSet(sce)` builds a `GatingSet` from a gated SCE, its populations written as the same nodes.

GateLabR reads FCS files only as part of a GateLab workspace, with `gatelabReadWorkspace()`. A `SingleCellExperiment` is otherwise assembled from them with CATALYST's `prepData()` or a `flowCore` pipeline, and a `GatingSet` with `flowWorkspace::GatingSet(read.flowSet(...))` or CytoML, as the vignette shows. To gate FCS files without R, use [GateLab](https://github.com/david-priest/GateLab) in the browser, which is the same application.

## Installation

```r
# install.packages("remotes")
remotes::install_github("david-priest/GateLabR")
```

`remotes` installs the CRAN and Bioconductor packages GateLabR imports: `shiny`, `jsonlite`, `base64enc`, `digest`, `future`, `later`, `promises`, `nnls`, `rlang`, `stringi`, `methods`, `grid`, `SingleCellExperiment`, `SummarizedExperiment`, `S4Vectors` and `flowCore`. Gating a `GatingSet` also needs [`flowWorkspace`](https://bioconductor.org/packages/flowWorkspace/), which is not installed automatically:

```r
BiocManager::install("flowWorkspace")
```

GateLabR can also be run from a clone of this repository without installing it. `source("install_dependencies.R")` installs the packages above, read from the clone's DESCRIPTION, and `source("launch.R")` then defines `launchGatingApp()`.

## Using GateLabR

```r
library(GateLabR)

launchGatingApp(sce)   # gate this object
launchGatingApp()      # gate the first SingleCellExperiment in the global environment,
                       # or the first GatingSet when there is none
```

The app opens in the default browser. Only one GateLabR app runs at a time, and launching a second stops the first. `gatelabStop()` stops it. The app writes its results back to the variable that was passed (`sce` above). When the app is launched from inside a function on a local variable and the global environment holds another object under that name, the global is left as it is and the results go to the first free name after it (`sce_2`, `sce_3`, …), which the console names. An object passed as an expression rather than a variable name is written to `gatelabr_sce` or `gatelabr_gs` in the global environment, or, when that name already holds something, to the first free `gatelabr_sce_2`, `gatelabr_sce_3`, … (`gatelabr_gs_2`, …), and the console names it.

A change made to the object at the console while the app runs is not overwritten: the app refuses its next save until `gatelabSync()` hands it the console's object. `gatelabSync()` accepts only an object whose cells are the app's, sample by sample and in order. After a subset or a `cbind()`, stop the app and launch it again. With a shiny older than 1.14, `launchGatingApp()` blocks the prompt until the app is stopped.

A typical session:

1. Build or load a `SingleCellExperiment` (for example from CATALYST's `prepData()`), or a `GatingSet`.
2. Call `launchGatingApp(sce)`.
3. Draw gates on the Gating tab. A population is defined by one or more gates within its parent, combined with AND, and can exclude a gate (NOT). Counts and percentages update as gates move.
4. Press **R host ▸ Save to SCE** (Save to GatingSet on a `GatingSet`). This saves the workspace and every population's membership in the object.
5. Read the populations in R, or write them to `colData` with **R host ▸ Export populations to colData…**.
6. Save the object, for example with `saveRDS(sce, "gated.rds")`. The workspace travels with it and opens again with `launchGatingApp()`.

### Reading populations in R

```r
gatelabHierarchy(sce)                         # one row per population: parent, depth, path, gates, event_count
members <- gatelabPopulations(sce)            # logical matrix, events × populations
sce$population <- gatelabLeafPopulation(sce)  # each event's deepest population, or "ungated"
gatelabHierarchies(sce)                       # every population tree the workspace holds
gatelabTransforms(sce)                        # each channel's display transform, as the app drew it
```

The same readers accept a `GatingSet` and read its hierarchy.

These functions read the memberships stored by the last "Save to SCE". They refuse memberships that are older than the workspace (gates changed after that save) unless `allow_stale = TRUE`. The save gives every event an id in `colData(sce)$gatelab_event_id`, and memberships are read through it, so they follow the events through a reorder or a subset. Events the saved object did not hold, such as those added by `cbind()`, have no membership, and reading them is refused. A population that has no counterpart in the tree a sample is gated under is not evaluated for that sample: its events are `NA`, not `FALSE`, and the save, the export and each read that returns such an `NA` warn, naming the sample and the population.

### Figures in R

`gatelabStrategyPlot()` draws a saved gating strategy as the app's Strategy tab draws it, with each gate's outline in the space it was drawn in. `gatelabPanelGrob()` draws one gating panel, and `gatelabContour()` and `gatelabDisplayEvents()` return the density contours and the events the app draws for a population.

### Working on a GatingSet

A `GatingSet` parsed from FlowJo, Cytobank or Diva with CytoML, or gated by openCyto, opens with its hierarchy, transforms and compensation. A gate drawn in the app returns to the object as a `rectangleGate`, `polygonGate` or `ellipsoidGate` under its parent's node, named after the population, and a population that excludes its one gate is written as that gate, negated. A population that the object's gate types cannot hold (a population of several gates, a quadrant, or a polygon or ellipse drawn in another transform space) is written as its exact per-sample membership, a `booleanFilter` node that `gh_pop_get_indices()` reads like any other.

Some nodes of the object are not shown in the app and are kept unchanged by every save: OR nodes, the negation of an AND node, Boolean nodes that differ between samples, and the nodes beneath them. A channel whose transform GateLabR cannot map is left unmapped, and the launch note names it with the reason.

flowWorkspace modifies a `GatingSet` in place. A matrix applied in the app goes through `compensate()`, which needs a writable, uncompensated, untransformed object, and replaces the stored values. A `GatingSet` loaded with `load_gs()` is read-only on its data unless loaded with `backend_readonly = FALSE`. Only a flow cytometry spillover matrix can be applied to a `GatingSet`.

### Exchanging workspaces with GateLab

`gatelabReadWorkspace("experiment.gatelab")` reads a workspace saved by the GateLab app into a `SingleCellExperiment`, and `launchGatingApp()` opens it with its gates, hierarchies, tailored gates, groups and scales. A portable workspace carries its FCS files; a linked one needs the folder they are in (`fcs_dir =`), and each file is checked against the acquisition the workspace recorded. The channels are named as GateLab names them, and a workspace naming a channel the files lack is refused by name. Which events each population holds is computed by the embedded GateLab core when Node.js is installed; otherwise open the object and press "Save to SCE". A compensated workspace is read with GateLab's own compensated values, which the embedded core computes under Node.js, in a second assay, `gatelab_compensated`, beside `counts`; without Node.js it is refused.

`gatelabWriteWorkspace(sce, "experiment.gatelab")` goes the other way: it writes the workspace an object carries, with each sample's events as an FCS file, as a portable `.gatelab` file that the GateLab app opens with the same gates and selects the same events, without the app being opened from R. A compensated sample is written uncompensated with compensation on, and GateLab compensates it again when it opens the file. `gatelabReadWorkspace(file, as = "GatingSet")` returns a `GatingSet` instead, and `gatelabWriteWorkspace()` also takes one.

## Features

- Gates: rectangle, polygon, ellipse, range and quadrant gates (including curved and spider quadrants), with vertex editing, undo and redo, and a colour and label per gate. A gate can be fitted to the events it holds from its right-click menu.
- Population trees: a population is the intersection (AND) of its gates within its parent, and may exclude a gate (NOT). Counts and percentages update as gates move.
- Transforms: the instrument type is detected from the channel names. Flow cytometry uses logicle for fluorescence and arcsinh for scatter, with editable parameters. Mass cytometry uses arcsinh with cofactor 5.
- Compensation: spillover matrices are inspected, edited and applied in the Compensation tab, by matrix inverse for flow cytometry and by non-negative least squares for mass cytometry. On a `SingleCellExperiment` the calculation runs in R and is stored as a new assay beside the original one, and a saved compensated assay is restored without recalculation. An existing compensated assay can be used directly.
- Colour by a `colData` column: any factor, character or logical column with up to 254 levels (a FlowSOM cluster or a CATALYST merge level, for example) colours the events, so the composition of a gate can be followed while it is moved. A named colour vector in `metadata(sce)$gatelab_palettes$<column>` that names every level sets the colours.
- Gating-ML 2.0 import and export, in the Cytobank and the standard form. Import, done by the embedded GateLab core in the browser, reads rectangle, range, polygon and ellipse gates, AND populations and the exclusion of a gate. An excluded gate is read from the schema's `gating:use-as-complement="true"` on the gate's reference, which GateLab writes in its Cytobank form, and from `gating:complement="true"`, an attribute outside the schema that GateLab and GateLabR wrote before. An OR population is left out, with everything beneath it, and named in a warning, and the rest of the file is imported. A file with other gate types, transforms GateLab does not read, or channels that cannot be matched to the object is refused before import.
- FlowJo workspace (`.wsp`) import onto the object's samples, with a report that sets the event count FlowJo recorded for each population beside GateLabR's and says whether a difference arises at the population's own gate or above it. FlowJo workspaces and BD FACSChorus experiments (`.cef`) can also be exported.
- FCS export of gated populations, optionally one file per `sample_id`.
- Statistics: count, percentage of parent and of total, median, mean, geometric mean, SD and CV per population and channel, exported as CSV.
- Plotting: population proportions by sample or by a `colData` column as stacked bars, boxes or points; a channel per cell as violins, boxes or ridgelines; per-sample statistics with Kruskal-Wallis, pairwise Wilcoxon and signed-rank tests; and a heatmap of populations by channels.
- Division: a dye-dilution profiler for CFSE or CellTrace, with division gates on a histogram per sample and the division of each cell written to `colData`.
- Figures: the Strategy tab traces the gating path to one or several populations, Illustration arranges biplots, histograms, ridgelines and heatmaps across samples, populations and channels, and Layout places plots, charts and text on a page. Figures export as SVG, PDF or PNG.
- Agents: an AI agent (Claude Code, or another [MCP](https://modelcontextprotocol.io) client) can read the gating in the open tab and propose gates, which appear as ordinary gates labelled with who made them and why. `launchGatingApp(sce, agent = TRUE)` opens the tab connected to the agent's relay, which is set up as described in [GateLab's README](https://github.com/david-priest/GateLab#agents-letting-an-ai-assistant-draw-gates). Nothing is saved to the object until the user saves. What the agent reads (counts, histograms, medians and images of the plot) is sent to the agent's model provider, and the object stays in the R session.
- Portable copy: **R host ▸ Save Portable Copy…** writes a self-contained `.gatelab` file with the events as FCS, which GateLab in the browser opens.

## Data stored in the object

```r
metadata(sce)$gatelab_workspace              # the workspace: gates, populations, scales and settings, with a revision
metadata(sce)$gatelab_workspace$memberships  # every population's membership as a packed bitset, written by "Save to SCE"
colData(sce)$gatelab_event_id                # each event's id, which ties the memberships to their events
rowData(sce)$gatelab_transform               # each channel's display transform, written on every save
metadata(sce)$gatelabr_compensation          # compensation profiles, assay bindings, revisions and provenance
rowData(sce)$gatelabr_label                  # optional display names set in the Panel tab
metadata(sce)$gatelab_palettes               # optional named colour vectors, one per colData column
```

`cbind()` needs `gatelab_event_id` on both objects: give the other object the column as `NA` (`other$gatelab_event_id <- NA_real_`) rather than dropping it from the saved one, and the saved events can be read again once the combined object is subset back to them. GateLabR still reads the earlier `metadata(sce)$gating_workspace` record when `gatelab_workspace` is absent.

On a `GatingSet` the workspace is stored in the `GATELAB_WORKSPACE` keyword of every sample, and the populations in the object's hierarchy.

## File formats

- **Input:** a `SingleCellExperiment` or a `GatingSet`; GateLab workspaces (`.gatelab`, into a `SingleCellExperiment` with `gatelabReadWorkspace()`); Gating-ML 2.0 (Cytobank and standard); FlowJo workspaces (`.wsp`, `.flowjo`); BD FACSChorus experiments (`.cef`); GateLab gating templates and hierarchy CSV.
- **Output:** populations in `colData` or as `GatingSet` nodes; FCS; Gating-ML 2.0 (Cytobank and standard); FlowJo workspaces; BD FACSChorus experiments; a portable `.gatelab` copy, from the app or with `gatelabWriteWorkspace()`; statistics and event memberships as CSV; a MIFlowCyt report; figures as SVG, PDF or PNG.

## Comparison with other tools

| | GateLabR | FlowJo | Cytobank | CytoExploreR / flowGate |
|---|---|---|---|---|
| Interface | The GateLab app in a browser tab, served from R, with the object available at the console | Desktop application | Web application | R, with interactive gating helpers |
| Data | `SingleCellExperiment` or `GatingSet` | `.wsp` workspace and FCS files | Cloud experiment | `GatingSet` |
| Licence | MIT, open source | Commercial | Commercial | Open source |
| Gating stored in | The object's `metadata()`, or the `GatingSet`'s hierarchy and keywords | Workspace file | Cloud experiment | `GatingSet` on disk |
| Gate exchange | Gating-ML 2.0 import and export; FlowJo workspace import and export | `.wsp` / `.wspt` workspaces | Gating-ML 2.0 import and export | `flowWorkspace` / `CytoML` |
| Populations for the next step | `colData` columns for `diffcyt`, `CATALYST` or any SCE tool; `GatingSet` nodes for flowWorkspace, openCyto and `ggcyto` | Gated FCS files | Gated FCS files | `GatingSet` nodes |
| Access for AI agents | MCP server | None documented | None documented | Scripted in R |

A population that excludes a gate is written to Gating-ML with the schema's `gating:use-as-complement` in the Cytobank form and through a NOT gate in the standard form, and both are read back. Such a population has not been tested in Cytobank. In October 2026 we found no MCP server documented for FlowJo or Cytobank.

FlowJo is a trademark of Becton, Dickinson and Company. GateLabR is an independent project and is not affiliated with or endorsed by BD or FlowJo.

## Citation

If you use GateLabR in published work, please cite the Zenodo archive:

> Priest, D. G. *GateLabR: Interactive manual gating for SingleCellExperiment objects.* Zenodo. https://doi.org/10.5281/zenodo.20404386

```bibtex
@software{priest_gatelabr,
  author    = {Priest, David G.},
  title     = {GateLabR: Interactive manual gating for SingleCellExperiment objects},
  doi       = {10.5281/zenodo.20404386},
  url       = {https://github.com/david-priest/GateLabR},
  publisher = {Zenodo}
}
```

The DOI 10.5281/zenodo.20404386 refers to every version of GateLabR, and each version's record on Zenodo has a DOI of its own. GitHub's "Cite this repository" button gives the citation from [`CITATION.cff`](CITATION.cff) in several styles.

## Licence

MIT; see [`LICENSE.md`](LICENSE.md). The embedded GateLab application is MIT-licensed as well.

## Acknowledgements

GateLabR is developed in the [Wing Lab](https://www.ifrec.osaka-u.ac.jp/), Osaka University. It is built on the Bioconductor packages `SingleCellExperiment`, `SummarizedExperiment` and `flowCore`, the [Shiny](https://shiny.posit.co/) web framework, and the GateLab application, whose plots are drawn with [D3.js](https://d3js.org/).

## Related

[figtracer](https://github.com/david-priest/figtracer), developed in the same lab, is a plain-text lab notebook kept in git that places the figures an R or Python analysis produces into lab notes with their provenance.

## Issues

Bug reports and feature requests are welcome as [GitHub issues](https://github.com/david-priest/GateLabR/issues). For a compensation problem, please include the channel names and the spillover matrix of the file.
