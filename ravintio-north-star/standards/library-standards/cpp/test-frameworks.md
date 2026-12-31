# C++: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/cpp/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | GoogleTest, or Catch2 or doctest | N/A | doctest is one header and compiles fast. |
| Integration | GoogleTest, run by CTest | N/A | CTest filters tests by label with `-L` and runs them in parallel with `-j`. |
| Mocking | GoogleMock, part of GoogleTest | `google/googlemock` repository | That repository is archived because GoogleTest absorbed it. |
| Property and fuzz | FuzzTest | N/A | FuzzTest checks properties with coverage-guided fuzzing. |
| Coverage | `llvm-cov` with Clang, or `gcov` with GCC | N/A | `llvm-cov` reports line and branch coverage. |
| Performance | Google Benchmark | N/A | It measures the speed of small pieces of code. |

## Notes

- The current GoogleTest branch needs C++17 or later.
- For consumer-driven contract tests, `pact-cplusplus` gives a C++ interface to Pact.

## Sources

Checked on 2026-12-31.

- [GoogleTest repository](https://github.com/google/googletest)
- [Catch2 repository](https://github.com/catchorg/Catch2)
- [doctest repository](https://github.com/doctest/doctest)
- [CTest manual](https://cmake.org/cmake/help/latest/manual/ctest.1.html)
- [google/googlemock repository](https://github.com/google/googlemock)
- [FuzzTest repository](https://github.com/google/fuzztest)
- [Source-based code coverage](https://clang.llvm.org/docs/SourceBasedCodeCoverage.html)
- [gcov](https://gcc.gnu.org/onlinedocs/gcc/Gcov.html)
- [Google Benchmark](https://google.github.io/benchmark/)
- [pact-cplusplus repository](https://github.com/pact-foundation/pact-cplusplus)
