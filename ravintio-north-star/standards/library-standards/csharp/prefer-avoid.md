# C#: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/csharp/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web API framework | ASP.NET Core Minimal APIs | N/A | Microsoft recommends Minimal APIs for building HTTP APIs. |
| HTTP client | `HttpClient`, shared or from `IHttpClientFactory` | `WebRequest`, `WebClient` | .NET marks `WebRequest` and `WebClient` as obsolete. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON and serialisation | `System.Text.Json` | `BinaryFormatter` | `BinaryFormatter` is insecure and nobody can make it secure. |
| Request validation | `Microsoft.Extensions.Validation` with data annotations | N/A | Minimal APIs can validate a request before the handler runs. |
| Logging | `ILogger` from `Microsoft.Extensions.Logging` | N/A | .NET supports structured logging through this API. |
| Configuration | `Microsoft.Extensions.Configuration` with the options pattern | N/A | The options pattern binds settings to classes and can validate them. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Asynchronous code | `async` and `await` with `Task` | `Begin`/`End` methods, event-based pattern | Microsoft no longer recommends the two older patterns for new development. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | NuGet `PackageReference` with `packages.lock.json` | `packages.config` | Microsoft keeps `packages.config` for legacy projects only. `PackageReference` supports a lock file. |
| Build tool | `dotnet` CLI | N/A | The .NET SDK includes it for building, running, and publishing. |
| Formatter | `dotnet format` with `.editorconfig` | N/A | It applies the style preferences in `.editorconfig`. |
| Static analysis | .NET code analysers in the SDK | `Microsoft.CodeAnalysis.FxCopAnalyzers` | Microsoft deprecated the FxCop package in favour of the SDK analysers. |

## Sources

Checked on 2026-12-31.

- [APIs overview](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/apis)
- [HttpClient guidelines for .NET](https://learn.microsoft.com/en-us/dotnet/fundamentals/networking/http/httpclient-guidelines)
- [SYSLIB0014 warning](https://learn.microsoft.com/en-us/dotnet/fundamentals/syslib-diagnostics/syslib0014)
- [Serialize and deserialize JSON using C#](https://learn.microsoft.com/en-us/dotnet/standard/serialization/system-text-json/overview)
- [Deserialization risks in use of BinaryFormatter](https://learn.microsoft.com/en-us/dotnet/standard/serialization/binaryformatter-security-guide)
- [Validation in ASP.NET Core](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/validation/)
- [Logging in C#](https://learn.microsoft.com/en-us/dotnet/core/extensions/logging)
- [Configuration in .NET](https://learn.microsoft.com/en-us/dotnet/core/extensions/configuration)
- [Options pattern in .NET](https://learn.microsoft.com/en-us/dotnet/core/extensions/options)
- [Asynchronous programming patterns](https://learn.microsoft.com/en-us/dotnet/standard/asynchronous-programming-patterns/)
- [What is NuGet](https://learn.microsoft.com/en-us/nuget/what-is-nuget)
- [NuGet PackageReference in project files](https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files)
- [Migrating from packages.config to PackageReference](https://learn.microsoft.com/en-us/nuget/consume-packages/migrate-packages-config-to-package-reference)
- [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/)
- [dotnet format command](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-format)
- [Code analysis in .NET](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/overview)
- [Migrate from FxCop analyzers to .NET analyzers](https://learn.microsoft.com/en-us/visualstudio/code-quality/migrate-from-fxcop-analyzers-to-net-analyzers)
