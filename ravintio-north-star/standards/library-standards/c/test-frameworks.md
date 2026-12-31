# C: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/c/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | Unity, built with Ceedling or CMake | N/A | Unity is one C source file and two headers, and suits embedded targets. |
| Integration | Criterion, run by CTest | N/A | Criterion runs each test in its own process, so it reports crashes. |
| Mocking | CMock with Unity, or cmocka | N/A | CMock generates mocks from headers. cmocka has mock objects built in. |
| Coverage | `gcov`, or `llvm-cov` with Clang | N/A | `gcov` works with GCC, and `llvm-cov` reads Clang coverage data. |
| Fuzz | libFuzzer | N/A | It mutates inputs to reach new code paths. |

## Notes

- libFuzzer is in maintenance mode. It receives important bug fixes, but no major new features.
- CTest runs tests in parallel with `-j`, and `--output-junit` writes a JUnit file for CI.

## Sources

Checked on 2026-12-31.

- [Unity repository](https://github.com/ThrowTheSwitch/Unity)
- [Ceedling repository](https://github.com/ThrowTheSwitch/Ceedling)
- [CMock repository](https://github.com/ThrowTheSwitch/CMock)
- [cmocka](https://cmocka.org/)
- [Criterion repository](https://github.com/Snaipe/Criterion)
- [CTest manual](https://cmake.org/cmake/help/latest/manual/ctest.1.html)
- [gcov](https://gcc.gnu.org/onlinedocs/gcc/Gcov.html)
- [Source-based code coverage](https://clang.llvm.org/docs/SourceBasedCodeCoverage.html)
- [libFuzzer](https://llvm.org/docs/LibFuzzer.html)