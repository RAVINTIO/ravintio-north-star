# Kotlin: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/kotlin/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | `kotlin.test` on JUnit | N/A | `kotlin.test` supplies annotations and assertions that work across test frameworks. |
| Integration | Testcontainers for Java | N/A | It runs real databases and services in Docker containers. |
| HTTP | Ktor `testApplication` | N/A | It runs application calls without starting a real web server. |
| Mocking | MockK | N/A | Construct real data classes and value classes instead of mocking them. |
| Property | Kotest property testing | N/A | You can use it without the Kotest test framework. |
| Coverage | Kover | N/A | It measures coverage for Kotlin on the JVM and Android. |

## Notes

- Test coroutines with `runTest` from `kotlinx-coroutines-test`, as a test dependency only.
- Much of the `kotlinx-coroutines-test` API is experimental and may change.
- For benchmarks, `kotlinx-benchmark` supports multiplatform code.

## Sources

Checked on 2026-12-31.

- [kotlin.test API reference](https://kotlinlang.org/api/core/kotlin-test/)
- [Test Java code with Kotlin and JUnit](https://kotlinlang.org/docs/jvm-test-using-junit.html)
- [Testcontainers for Java](https://java.testcontainers.org/)
- [Testing in Ktor server](https://ktor.io/docs/server-testing.html)
- [MockK](https://mockk.io/)
- [Kotest property-based testing](https://kotest.io/docs/proptest/property-based-testing.html)
- [Kover repository](https://github.com/Kotlin/kotlinx-kover)
- [kotlinx-coroutines-test module](https://github.com/Kotlin/kotlinx.coroutines/tree/master/kotlinx-coroutines-test)
- [kotlinx-benchmark repository](https://github.com/Kotlin/kotlinx-benchmark)
