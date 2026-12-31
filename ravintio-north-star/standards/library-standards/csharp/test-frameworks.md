# C#: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/csharp/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|-------------------|-------|-------|
| Unit | xUnit.net v3, MSTest, or NUnit | xUnit.net v2 | xUnit.net v2 is in maintenance mode. Keep one framework per repository. |
| Integration | `Microsoft.AspNetCore.Mvc.Testing` with `WebApplicationFactory` | N/A | It runs the app on an in-memory test server. |
| E2E | Playwright for .NET | N/A | It drives real browsers from MSTest, NUnit, or xUnit.net. |
| Mocking | NSubstitute | N/A | It configures return values and checks received calls. |
| Coverage | Coverlet | N/A | The Coverlet package to add depends on the test platform. See the notes. |
| Performance | BenchmarkDotNet | N/A | It handles warm-up, iteration counts, and statistics. |

## Notes

- On Microsoft.Testing.Platform, use `coverlet.MTP`. `coverlet.collector` and `coverlet.msbuild` work with VSTest only.
- For contract tests, use PactNet 5 or later. Its repository marks older majors as deprecated.
- PactNet provider tests need a real TCP socket. `WebApplicationFactory` does not work for them.

## Sources

Checked on 2026-12-31.

- [Testing in .NET](https://learn.microsoft.com/en-us/dotnet/core/testing/)
- [xUnit.net home page](https://xunit.net/)
- [Integration tests in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests)
- [Playwright for .NET installation](https://playwright.dev/dotnet/docs/intro)
- [NSubstitute home page](https://nsubstitute.github.io/)
- [Use code coverage for unit testing](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-code-coverage)
- [Coverlet repository](https://github.com/coverlet-coverage/coverlet)
- [BenchmarkDotNet home page](https://benchmarkdotnet.org/)
- [PactNet repository](https://github.com/pact-foundation/pact-net)
