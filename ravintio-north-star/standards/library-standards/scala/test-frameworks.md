# Scala: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/scala/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | MUnit | N/A | The Scala Toolkit uses it, and failures show diffs and source locations. |
| Integration | `testcontainers-scala` | N/A | It runs Docker containers and supports MUnit and ScalaTest. |
| Property | ScalaCheck | N/A | It generates random inputs and reports the ones that fail a property. |
| Mocking | ScalaMock | N/A | Add only the integration module for your test framework. |
| Coverage | `sbt-scoverage` | N/A | It can fail the build below a minimum coverage. |
| Performance | `sbt-jmh` | N/A | It runs JMH benchmarks from `sbt`. |

## Notes

- ScalaTest is also an option, and it offers several test styles.
- Keep MUnit tests in a `test` directory or in files ending `.test.scala`.

## Sources

Checked on 2026-12-31.

- [Scala Toolkit testing introduction](https://docs.scala-lang.org/toolkit/testing-intro.html)
- [MUnit](https://scalameta.org/munit/)
- [testcontainers-scala repository](https://github.com/testcontainers/testcontainers-scala)
- [ScalaCheck](https://scalacheck.org/)
- [ScalaMock](https://scalamock.org/)
- [sbt-scoverage repository](https://github.com/scoverage/sbt-scoverage)
- [sbt-jmh repository](https://github.com/sbt/sbt-jmh)
- [ScalaTest](https://www.scalatest.org/)
