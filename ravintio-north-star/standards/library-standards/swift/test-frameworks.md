# Swift: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/swift/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | Swift Testing | N/A | Ships with the Swift 6 toolchain and Xcode 16. |
| Integration and HTTP | `VaporTesting` | N/A | Sends test requests in memory or through a live server. |
| UI | XCUIAutomation from Swift Testing or XCTest | N/A | Drives the app interface to check user flows. |
| Performance | XCTest in Xcode projects | N/A | Apple says to keep using XCTest for performance tests. |
| Benchmark | `ordo-one/benchmark` in packages | N/A | It can fail a pull request that regresses past a threshold. |
| Coverage | `swift test --enable-code-coverage` | N/A | Unreleased Swift Package Manager code renames this flag to `--enable-coverage`. |

## Notes

- Use Swift Testing for new tests, and migrate XCTest tests at your own pace.
- One test target can hold both frameworks. Do not mix their APIs in one test.
- Give Vapor tests a separate database configuration.

## Sources

Checked on 2026-12-31.

- [Swift Testing repository](https://github.com/swiftlang/swift-testing)
- [XCTest](https://developer.apple.com/documentation/xctest)
- [Migrating a test from XCTest](https://developer.apple.com/documentation/testing/migratingfromxctest)
- [Testing in Vapor](https://docs.vapor.codes/advanced/testing/)
- [Benchmark repository](https://github.com/ordo-one/benchmark)
- [swift test reference, latest release](https://github.com/swiftlang/swift-package-manager/blob/release/6.4.4/Sources/PackageManagerDocs/Documentation.docc/SwiftTest.md)
- [swift test reference, main branch](https://github.com/swiftlang/swift-package-manager/blob/main/Sources/PackageManagerDocs/Documentation.docc/SwiftTest.md)
