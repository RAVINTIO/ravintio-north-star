# C: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/c/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Embedded HTTP server | GNU `libmicrohttpd` or CivetWeb | N/A | `libmicrohttpd` is HTTP/1.1 compliant, and CivetWeb also runs standalone. |
| HTTP client | `libcurl` | N/A | `libcurl` is portable, thread-safe, and supports HTTP/2 and HTTP/3. |
| HTTP parsing | `llhttp` | `http-parser` | `http-parser` is archived, and its authors point to `llhttp`. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | `yyjson` or Jansson | N/A | `yyjson` follows RFC 8259 strictly and validates UTF-8. |
| Logging | POSIX `syslog`, or `zlog` for file and category control | N/A | `syslog` is part of POSIX and sends messages to the system logger. |
| Configuration | `libconfig` | N/A | `libconfig` handles structured configuration files for C and C++. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Asynchronous I/O | `libuv` | N/A | `libuv` provides a cross-platform event loop, thread pool, and threading primitives. |

## Build and packages

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | vcpkg manifest mode, or Conan with `conan.lock` | N/A | Both record dependencies in the project for repeatable builds. |
| Build tool | CMake with `CMakePresets.json`, or Meson | N/A | Presets give developers and CI the same configure, build, and test options. |

## Code quality

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Formatter | `clang-format` | N/A | It formats C from a shared `.clang-format` file. |
| Static analysis | `clang-tidy` and GCC `-fanalyzer` | N/A | `-fanalyzer` traces paths across functions and suits C code only. |
| Runtime checks | AddressSanitizer and UndefinedBehaviorSanitizer | N/A | They detect memory errors and undefined behaviour while tests run. |

## Sources

Checked on 2026-12-31.

- [libmicrohttpd](https://www.gnu.org/software/libmicrohttpd/)
- [CivetWeb repository](https://github.com/civetweb/civetweb)
- [libcurl](https://curl.se/libcurl/)
- [nodejs/http-parser repository](https://github.com/nodejs/http-parser)
- [nodejs/llhttp repository](https://github.com/nodejs/llhttp)
- [yyjson repository](https://github.com/ibireme/yyjson)
- [Jansson repository](https://github.com/akheron/jansson)
- [POSIX syslog](https://pubs.opengroup.org/onlinepubs/9799919799/functions/syslog.html)
- [zlog repository](https://github.com/HardySimpson/zlog)
- [libconfig repository](https://github.com/hyperrealm/libconfig)
- [libuv documentation](https://docs.libuv.org/en/stable/)
- [vcpkg manifest mode](https://learn.microsoft.com/en-us/vcpkg/concepts/manifest-mode)
- [Conan lockfiles](https://docs.conan.io/2/tutorial/versioning/lockfiles.html)
- [CMake presets](https://cmake.org/cmake/help/latest/manual/cmake-presets.7.html)
- [The Meson build system](https://mesonbuild.com/)
- [ClangFormat](https://clang.llvm.org/docs/ClangFormat.html)
- [Clang-Tidy](https://clang.llvm.org/extra/clang-tidy/)
- [GCC static analyser options](https://gcc.gnu.org/onlinedocs/gcc/Static-Analyzer-Options.html)
- [AddressSanitizer](https://clang.llvm.org/docs/AddressSanitizer.html)
- [UndefinedBehaviorSanitizer](https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html)
