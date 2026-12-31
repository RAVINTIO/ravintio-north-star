# Dart: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/dart/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Server framework | `shelf` for custom servers and middleware | N/A | The Dart server guide lists `shelf` for this use. |
| HTTP client | `http` | N/A | The `dart:io` client ties you to one platform implementation. |
| Browser APIs | `web` with `dart:js_interop` | `dart:html` | Dart deprecates `dart:html` and does not support it when compiling to Wasm. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | `json_serializable` with `build_runner`, or `dart:convert` for small projects | N/A | Flutter recommends code generation for medium and large projects. |
| Logging | `logging` | N/A | The Dart team publishes it, with named loggers and levels. |
| Configuration | `--define` or `--dart-define`, read with `const String.fromEnvironment` | N/A | Dart only guarantees these constructors when you call them as `const`. |
| Concurrency | `async` and `await` for I/O, `Isolate.run()` for heavy computation | N/A | Dart recommends `Isolate.run()` for most background work. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | `pub`, with `pubspec.lock` committed for applications | N/A | A committed lockfile makes dependency changes visible in applications. |
| Build tool | `dart compile`, plus `build_runner` for code generation | N/A | `build_runner` runs one-time builds and watches for changes. |
| Formatter | `dart format` | N/A | `--set-exit-if-changed` fails CI when a file needs formatting. |
| Linter and static analysis | `dart analyze` with `lints`, or `flutter_lints` for Flutter | `pedantic` | pub.dev marks `pedantic` as discontinued and replaced by `lints`. |

## Flutter

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Navigation | `go_router` | N/A | The Flutter architecture guide recommends it. |

## Sources

Checked on 2026-12-31.

- [Command-line and server apps](https://dart.dev/server)
- [http package](https://pub.dev/packages/http)
- [dart:io](https://dart.dev/libraries/dart-io)
- [Migrate to package:web](https://dart.dev/interop/js-interop/package-web)
- [JSON and serialization](https://docs.flutter.dev/data-and-backend/serialization/json)
- [logging package](https://pub.dev/packages/logging)
- [Configuring apps with compilation environment declarations](https://dart.dev/libraries/core/environment-declarations)
- [Concurrency in Dart](https://dart.dev/language/concurrency)
- [What not to commit](https://dart.dev/tools/pub/private-files)
- [dart compile](https://dart.dev/tools/dart-compile)
- [build_runner](https://dart.dev/tools/build_runner)
- [dart format](https://dart.dev/tools/dart-format)
- [Customizing static analysis](https://dart.dev/tools/analysis)
- [lints package](https://pub.dev/packages/lints)
- [flutter_lints package](https://pub.dev/packages/flutter_lints)
- [pedantic package](https://pub.dev/packages/pedantic)
- [Architecture recommendations and resources](https://docs.flutter.dev/app-architecture/recommendations)
- [go_router package](https://pub.dev/packages/go_router)
- [shelf package](https://pub.dev/packages/shelf)
