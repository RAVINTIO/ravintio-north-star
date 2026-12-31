# C++: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/cpp/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web framework | Drogon, or Boost.Beast for low-level control | `cpprestsdk` | `cpprestsdk` is archived. Drogon gives routing and asynchronous I/O. |
| HTTP client | CPR, or `libcurl` directly | `cpprestsdk` | CPR wraps `libcurl` in a shorter, more expressive API. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | `nlohmann/json`, or `simdjson` for fast parsing | N/A | `simdjson` uses SIMD instructions to parse large volumes with full validation. |
| Logging | `spdlog` | N/A | `spdlog` has thread-safe loggers and an optional asynchronous mode. |
| Configuration | toml++ | N/A | toml++ parses and writes TOML and needs C++17. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Threads | `std::jthread` (C++20) | N/A | `std::jthread` joins when it is destroyed. The C++ Core Guidelines prefer joining threads. |
| Locking | RAII locks such as `std::unique_lock` | Plain `lock()` and `unlock()` calls | An early return or exception can leave a plain lock held. |

## Build and packages

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | vcpkg manifest mode, or Conan with `conan.lock` | N/A | Both record dependencies in the project for repeatable builds. |
| Build tool | CMake with `CMakePresets.json`, or Meson | N/A | Presets give developers and CI the same configure, build, and test options. |

## Code quality

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Formatter | `clang-format` | N/A | It formats C++ from a shared `.clang-format` file. |
| Static analysis | `clang-tidy` | N/A | It finds bugs and style problems, and it fixes some of them. |
| Runtime checks | AddressSanitizer, UndefinedBehaviorSanitizer, and ThreadSanitizer | N/A | They detect memory errors, undefined behaviour, and data races at run time. |

## Sources

Checked on 2026-12-31.

- [Microsoft C++ REST SDK repository](https://github.com/microsoft/cpprestsdk)
- [Drogon repository](https://github.com/drogonframework/drogon)
- [Boost.Beast repository](https://github.com/boostorg/beast)
- [CPR repository](https://github.com/libcpr/cpr)
- [libcurl](https://curl.se/libcurl/)
- [nlohmann/json repository](https://github.com/nlohmann/json)
- [simdjson repository](https://github.com/simdjson/simdjson)
- [spdlog repository](https://github.com/gabime/spdlog)
- [toml++ documentation](https://marzer.github.io/tomlplusplus/)
- [C++ Core Guidelines](https://github.com/isocpp/CppCoreGuidelines/blob/master/CppCoreGuidelines.md)
- [C++ draft standard: threads](https://github.com/cplusplus/draft/blob/main/source/threads.tex)
- [vcpkg manifest mode](https://learn.microsoft.com/en-us/vcpkg/concepts/manifest-mode)
- [Conan lockfiles](https://docs.conan.io/2/tutorial/versioning/lockfiles.html)
- [CMake presets](https://cmake.org/cmake/help/latest/manual/cmake-presets.7.html)
- [The Meson build system](https://mesonbuild.com/)
- [ClangFormat](https://clang.llvm.org/docs/ClangFormat.html)
- [Clang-Tidy](https://clang.llvm.org/extra/clang-tidy/)
- [AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html)
- [UndefinedBehaviorSanitizer](https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html)
- [ThreadSanitizer](https://clang.llvm.org/docs/ThreadSanitizer.html)
