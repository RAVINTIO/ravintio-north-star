# R: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/r/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web API framework | `plumber` | N/A | Special comments turn R functions into API endpoints. |
| HTTP client | `httr2` | `httr` (superseded) | The `httr` project now makes only the changes needed to stay on CRAN. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | `jsonlite` | N/A | `jsonlite` converts between JSON and R objects. |
| Argument validation | `checkmate` | N/A | One line checks an argument and returns a clear error. |
| Logging | `logger` | N/A | `logger` supports log levels and per-package thresholds. |
| Configuration | `config` | N/A | `config.yml` holds settings for each environment. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Async and parallel work | `mirai` | N/A | `mirai` runs tasks in background R processes. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | `renv` with `renv.lock` | `packrat` (superseded) | The `packrat` project names `renv` as its successor. |
| Build tool | `devtools` | N/A | `devtools` builds, installs, and checks packages. |
| Formatter | Air | N/A | Air formats R code from the command line or an editor. |
| Linter | `lintr` | N/A | `lintr` runs static analysis for style, syntax, and possible semantic problems. |

## Sources

Checked on 2026-12-31.

- [plumber](https://www.rplumber.io/)
- [plumber repository](https://github.com/rstudio/plumber)
- [httr2](https://httr2.r-lib.org/)
- [httr repository](https://github.com/r-lib/httr)
- [jsonlite repository](https://github.com/jeroen/jsonlite)
- [checkmate](https://mllg.github.io/checkmate/)
- [logger](https://daroczig.github.io/logger/)
- [config](https://rstudio.github.io/config/)
- [mirai](https://mirai.r-lib.org/)
- [renv](https://rstudio.github.io/renv/)
- [packrat repository](https://github.com/rstudio/packrat)
- [devtools](https://devtools.r-lib.org/)
- [Air repository](https://github.com/posit-dev/air)
- [lintr](https://lintr.r-lib.org/)
