# Swift: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/swift/prefer-avoid.md` first.

---

## Web, data, and logging

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web and API framework | Vapor | N/A | It builds Swift backends, APIs, and HTTP servers. |
| HTTP client, Apple apps | `URLSession` with `async` methods | N/A | Foundation provides it for data transfers from URL endpoints. |
| HTTP client, server | `AsyncHTTPClient` | N/A | It is built on SwiftNIO and supports Swift concurrency. |
| JSON | `Codable` | N/A | The compiler can generate the conformance when all properties are codable. |
| Logging | `swift-log` | N/A | It gives libraries and applications one shared logging API. |
| Configuration | `swift-configuration` | N/A | It reads environment variables, files, and command-line arguments through one API. |

## Concurrency and tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Concurrency | `async`/`await`, task groups, and actors | N/A | Swift detects most data races at compile time. |
| Package manager and lockfile | Swift Package Manager with `Package.resolved` | CocoaPods | CocoaPods is in maintenance mode and receives no active development. |
| Build tool | `swift build` | N/A | Swift Package Manager builds packages with this command. |
| Formatter | `swift-format` | N/A | Toolchains from Swift 6 include it as `swift format`. |
| Linter | `SwiftLint` | N/A | It enforces Swift style and conventions. |

## Sources

Checked on 2026-12-31.

- [Vapor documentation](https://docs.vapor.codes/)
- [URLSession](https://developer.apple.com/documentation/foundation/urlsession)
- [AsyncHTTPClient repository](https://github.com/swift-server/async-http-client)
- [Encoding and decoding custom types](https://developer.apple.com/documentation/foundation/encoding-and-decoding-custom-types)
- [SwiftLog repository](https://github.com/apple/swift-log)
- [Swift Configuration repository](https://github.com/apple/swift-configuration)
- [The Swift Programming Language: Concurrency](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/concurrency/)
- [Resolving and updating dependencies](https://github.com/swiftlang/swift-package-manager/blob/main/Sources/PackageManagerDocs/Documentation.docc/ResolvingPackageVersions.md)
- [CocoaPods repository](https://github.com/CocoaPods/CocoaPods)
- [CocoaPods trunk read-only plan](https://blog.cocoapods.org/CocoaPods-Specs-Repo/)
- [Getting started with Swift Package Manager](https://github.com/swiftlang/swift-package-manager/blob/main/Sources/PackageManagerDocs/Documentation.docc/GettingStarted.md)
- [swift-format repository](https://github.com/swiftlang/swift-format)
- [SwiftLint repository](https://github.com/realm/SwiftLint)
