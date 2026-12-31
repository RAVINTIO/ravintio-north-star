# Kotlin: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/kotlin/prefer-avoid.md` first.

---

## Web, data, and logging

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web and API framework | Ktor server | N/A | Ktor covers both server and client applications in Kotlin. |
| HTTP client | Ktor client, one reused instance | N/A | Creating an `HttpClient` instance costs resources. |
| JSON | `kotlinx.serialization` JSON | N/A | The JSON library is stable. The other official format libraries are experimental. |
| Logging | `kotlin-logging` over SLF4J | N/A | It evaluates a message only when the log level is on. |
| Server configuration | Ktor `application.conf` or `application.yaml` | N/A | You can change server settings without recompiling. |

## Concurrency and code generation

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Concurrency | `kotlinx.coroutines` | N/A | Coroutines are lightweight alternatives to threads. |
| Annotation processing | KSP | N/A | KSP reads Kotlin source directly, so processors see Kotlin details such as nullability. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Build tool and packages | Gradle with the Kotlin Gradle plugin | N/A | Gradle builds Kotlin code, downloads dependencies, and packages the result. |
| Dependency lockfile | Gradle dependency locking, `gradle.lockfile` in source control | N/A | A lockfile makes the same inputs resolve to the same versions. |
| Formatter | `ktlint --format` | N/A | It formats Kotlin files with no required configuration. |
| Static analysis | `detekt` | N/A | It finds code smells with configurable rule sets. |

## Sources

Checked on 2026-12-31.

- [Ktor documentation](https://ktor.io/docs/welcome.html)
- [Creating and configuring a Ktor client](https://ktor.io/docs/client-create-and-configure.html)
- [Kotlin serialization](https://kotlinlang.org/docs/serialization.html)
- [kotlin-logging repository](https://github.com/oshai/kotlin-logging)
- [Ktor server configuration file](https://ktor.io/docs/server-configuration-file.html)
- [Kotlin coroutines overview](https://kotlinlang.org/docs/coroutines-overview.html)
- [Migrate from kapt to KSP](https://kotlinlang.org/docs/ksp-kapt-migration.html)
- [Kotlin and Gradle](https://kotlinlang.org/docs/gradle.html)
- [Gradle dependency locking](https://docs.gradle.org/current/userguide/dependency_locking.html)
- [ktlint repository](https://github.com/ktlint/ktlint)
- [detekt repository](https://github.com/detekt/detekt)
