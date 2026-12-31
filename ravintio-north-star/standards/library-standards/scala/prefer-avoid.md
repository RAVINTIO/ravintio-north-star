# Scala: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/scala/prefer-avoid.md` first.

---

## Web, data, and logging

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web and API framework | `http4s` | N/A | It offers functional, streaming HTTP servers built on Cats Effect. |
| HTTP client | `sttp` | N/A | The Scala Toolkit uses it for HTTP requests. |
| JSON | `uPickle` | N/A | The Scala Toolkit uses it for JSON. |
| Logging | `scala-logging` with an SLF4J backend | N/A | Its macros check the log level for you. |
| Configuration | `PureConfig` | N/A | It loads configuration files into Scala classes. |

## Concurrency and tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Concurrency | Cats Effect `IO` | N/A | It manages resource release during errors and cancellation. |
| Build tool and packages | `sbt` | N/A | It builds Scala projects with incremental compilation. |
| Formatter | `scalafmt` | N/A | It runs from the editor, build tool, or terminal. |
| Linter and refactoring | `Scalafix` | N/A | It reports risky code patterns and can run in code review. |

## Sources

Checked on 2026-12-31.

- [http4s](https://http4s.org/)
- [Scala Toolkit introduction](https://docs.scala-lang.org/toolkit/introduction.html)
- [sttp client documentation](https://sttp.softwaremill.com/en/stable/)
- [Scala Toolkit JSON introduction](https://docs.scala-lang.org/toolkit/json-intro.html)
- [scala-logging repository](https://github.com/scala-garden/scala-logging)
- [PureConfig](https://pureconfig.github.io/)
- [Cats Effect](https://typelevel.org/cats-effect/)
- [sbt](https://www.scala-sbt.org/)
- [Scalafmt](https://scalameta.org/scalafmt/)
- [Scalafix](https://scalacenter.github.io/scalafix/)
