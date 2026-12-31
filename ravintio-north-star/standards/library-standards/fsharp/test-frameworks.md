# F#: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/fsharp/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|-------------------|-------|-------|
| Unit | Expecto, or xUnit.net v3 with FsUnit | xUnit.net v2 | xUnit.net v2 is in maintenance mode. Keep one framework per repository. |
| Integration | `Microsoft.AspNetCore.Mvc.Testing` with `WebApplicationFactory` | N/A | It runs an ASP.NET Core app on an in-memory test server. |
| Property | FsCheck | N/A | It generates random inputs for properties. Expecto has an integration for it. |
| Coverage | Coverlet | N/A | The Coverlet package to add depends on the test platform. See the notes. |
| Performance | BenchmarkDotNet | N/A | It supports F# and handles warm-up and statistics. |

## Notes

- On Microsoft.Testing.Platform, use `coverlet.MTP`. `coverlet.collector` and `coverlet.msbuild` work with VSTest only.
- Expecto runs tests in parallel by default. Mark tests that share state as sequenced.

## Sources

Checked on 2026-12-31.

- [Expecto repository](https://github.com/haf/expecto)
- [xUnit.net home page](https://xunit.net/)
- [FsUnit repository](https://github.com/fsprojects/FsUnit)
- [Unit testing F# with xUnit](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-fsharp-with-xunit)
- [Integration tests in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests)
- [FsCheck documentation](https://fscheck.github.io/FsCheck/)
- [Use code coverage for unit testing](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-code-coverage)
- [Coverlet repository](https://github.com/coverlet-coverage/coverlet)
- [BenchmarkDotNet home page](https://benchmarkdotnet.org/)
