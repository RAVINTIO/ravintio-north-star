# Haskell: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/haskell/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | Hspec | N/A | It integrates with QuickCheck and HUnit. |
| Integration | Hspec in a separate Cabal `test-suite` | N/A | One package can declare several test suites. |
| HTTP | `hspec-wai` | N/A | It sends requests to a WAI application and checks the responses. |
| Property | QuickCheck | N/A | Hedgehog is a maintained alternative with integrated shrinking. |
| Coverage | HPC through `-fhpc` | N/A | The `hpc` tool builds reports from the coverage data. |
| Performance | `tasty-bench` | N/A | Its API mimics `criterion`, and it has a smaller dependency set. |

## Notes

- Use Hspec test discovery to find spec files automatically.
- Use Tasty if one suite must combine unit, golden, and property tests.

## Sources

Checked on 2026-12-31.

- [Hspec](https://hspec.github.io/)
- [hspec on Hackage](https://hackage.haskell.org/package/hspec)
- [Cabal package description](https://cabal.readthedocs.io/en/stable/cabal-package-description-file.html)
- [hspec-wai repository](https://github.com/hspec/hspec-wai)
- [QuickCheck repository](https://github.com/nick8325/quickcheck)
- [Hedgehog repository](https://github.com/hedgehogqa/haskell-hedgehog)
- [GHC profiling and coverage](https://downloads.haskell.org/ghc/latest/docs/users_guide/profiling.html)
- [tasty-bench repository](https://github.com/Bodigrim/tasty-bench)
- [Tasty repository](https://github.com/UnkindPartition/tasty)
