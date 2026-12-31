# F#: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/fsharp/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web framework | Giraffe or Falco on ASP.NET Core | N/A | Both give ASP.NET Core a functional programming model. |
| HTTP client | FsHttp or `HttpClient` | `WebRequest`, `WebClient` | .NET marks `WebRequest` and `WebClient` as obsolete. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | `System.Text.Json` with `FSharp.SystemTextJson` | N/A | The add-on supports F# records, unions, lists, maps, and sets. |
| Validation and errors | `Result` with FsToolkit.ErrorHandling | N/A | The library adds computation expressions and helpers for `Result`. |
| Logging | `ILogger` from `Microsoft.Extensions.Logging` | N/A | .NET supports structured logging through this API. |
| Configuration | `Microsoft.Extensions.Configuration` | N/A | It reads files, environment variables, and other sources through one interface. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Asynchronous code | `async`, and `task` for heavy .NET task interop | TaskBuilder.fs | The built-in `task` expression replaces TaskBuilder.fs, which nobody maintains. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | NuGet `PackageReference` with `packages.lock.json`, or Paket | `packages.config` | Microsoft keeps `packages.config` for legacy projects only. `PackageReference` supports a lock file. |
| Build tool | `dotnet` CLI, plus FAKE for scripted build tasks | N/A | FAKE writes build tasks and target dependencies in F#. |
| Formatter | Fantomas | FSharpLint formatting rules | FSharpLint deprecates its formatting rules in favour of formatters such as Fantomas. |
| Linter | FSharpLint | N/A | It reports convention and code smell issues in F# code. |

## Sources

Checked on 2026-12-31.

- [Giraffe repository](https://github.com/giraffe-fsharp/Giraffe)
- [Falco home page](https://www.falcoframework.com/)
- [FsHttp repository](https://github.com/fsprojects/FsHttp)
- [SYSLIB0014 warning](https://learn.microsoft.com/en-us/dotnet/fundamentals/syslib-diagnostics/syslib0014)
- [FSharp.SystemTextJson repository](https://github.com/Tarmil/FSharp.SystemTextJson)
- [FsToolkit.ErrorHandling repository](https://github.com/demystifyfp/FsToolkit.ErrorHandling)
- [Logging in C#](https://learn.microsoft.com/en-us/dotnet/core/extensions/logging)
- [Configuration in .NET](https://learn.microsoft.com/en-us/dotnet/core/extensions/configuration)
- [Async expressions in F#](https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/async-expressions)
- [Task expressions in F#](https://learn.microsoft.com/en-us/dotnet/fsharp/language-reference/task-expressions)
- [TaskBuilder.fs repository](https://github.com/rspeele/TaskBuilder.fs)
- [What is NuGet](https://learn.microsoft.com/en-us/nuget/what-is-nuget)
- [NuGet PackageReference in project files](https://learn.microsoft.com/en-us/nuget/consume-packages/package-references-in-project-files)
- [Migrating from packages.config to PackageReference](https://learn.microsoft.com/en-us/nuget/consume-packages/migrate-packages-config-to-package-reference)
- [Paket home page](https://fsprojects.github.io/Paket/)
- [.NET CLI](https://learn.microsoft.com/en-us/dotnet/core/tools/)
- [FAKE home page](https://fake.build/)
- [F# code formatting guidelines](https://learn.microsoft.com/en-us/dotnet/fsharp/style-guide/formatting)
- [FSharpLint repository](https://github.com/fsprojects/FSharpLint)
