# Dart: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/dart/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | `test`, run with `dart test` or `flutter test` | N/A | Dart uses `test` as its standard framework. |
| Widget | `flutter_test` | N/A | It ships with the Flutter SDK and provides `testWidgets()`. |
| Integration and E2E | `integration_test` | `flutter_driver` | Flutter says `integration_test` replaced `flutter_driver` as the recommended way, without deprecating it. |
| Mocking | `mockito` with `@GenerateNiceMocks` | N/A | Prefer real objects or fakes before you generate mocks. |
| Coverage | `coverage` | N/A | It writes `coverage.json` and `lcov.info`. |
| Performance | `benchmark_harness`, or a timeline from an integration test in Flutter | N/A | Run Flutter timeline tests in profile mode. |

## Notes

- Write more unit and widget tests than integration tests.
- `integration_test` cannot use native platform UI, such as permission dialogs. Flutter points to `patrol` for that.

## Sources

Checked on 2026-12-31.

- [Dart testing](https://dart.dev/tools/testing)
- [test package](https://pub.dev/packages/test)
- [Testing Flutter apps](https://docs.flutter.dev/testing/overview)
- [An introduction to widget testing](https://docs.flutter.dev/cookbook/testing/widget/introduction)
- [Migrating from flutter_driver](https://docs.flutter.dev/release/breaking-changes/flutter-driver-migration)
- [What's new in Flutter 2.10](https://flutter.dev/blog/whats-new-in-flutter-2-10)
- [mockito package](https://pub.dev/packages/mockito)
- [coverage package](https://pub.dev/packages/coverage)
- [benchmark_harness package](https://pub.dev/packages/benchmark_harness)
- [Measure performance with an integration test](https://docs.flutter.dev/cookbook/testing/integration/profiling)
