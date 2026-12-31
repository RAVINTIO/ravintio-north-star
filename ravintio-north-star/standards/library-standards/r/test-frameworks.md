# R: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/r/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | `testthat` | N/A | It also runs inside `R CMD check`. |
| Integration | `testthat` with `webfakes` | N/A | `webfakes` runs a fake web app for testing HTTP clients. |
| Mocking | `testthat::local_mocked_bindings()`, or `httptest2` for HTTP | N/A | `httptest2` records `httr2` requests and replays them offline. |
| E2E | `shinytest2` | `shinytest` (deprecated) | `shinytest2` tests Shiny apps in headless Chrome. |
| Coverage | `covr` | N/A | It reports coverage for R and compiled code. |
| Performance | `bench` | N/A | `bench::mark()` tracks time and memory. |

## Notes

- Mock a function only when a simpler way to test it fails.

## Sources

Checked on 2026-12-31.

- [testthat](https://testthat.r-lib.org/)
- [Mocking with testthat](https://testthat.r-lib.org/articles/mocking.html)
- [webfakes](https://webfakes.r-lib.org/)
- [httptest2](https://enpiar.com/httptest2/)
- [shinytest2](https://rstudio.github.io/shinytest2/)
- [shinytest repository](https://github.com/rstudio/shinytest)
- [covr](https://covr.r-lib.org/)
- [bench](https://bench.r-lib.org/)
