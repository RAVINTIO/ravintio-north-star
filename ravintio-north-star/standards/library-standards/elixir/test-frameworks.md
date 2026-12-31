# Elixir: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/elixir/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | ExUnit | N/A | Set `async: true` to run test modules concurrently. |
| Integration | ExUnit with the Phoenix `ConnCase`, and `Phoenix.LiveViewTest` for LiveView | N/A | Phoenix generates the test support modules. |
| E2E | Wallaby | N/A | It runs browser tests concurrently. |
| Mocking | Mox | N/A | Mox creates mocks only from behaviours. |
| Property | StreamData | N/A | Prefer `map/2` over `filter/3` to avoid narrow filters. |
| Coverage | `mix test --cover` | N/A | `mix test.coverage` merges results from partitioned runs. |

## Notes

- Use `expect/4` with `verify_on_exit!`, because `stub/3` does not verify calls.
- Use Benchee for benchmarks, as a development dependency.

## Sources

Checked on 2026-12-31.

- [ExUnit](https://ex-unit.hexdocs.pm/ExUnit.html)
- [Introduction to Testing, Phoenix](https://phoenix.hexdocs.pm/testing.html)
- [Phoenix.LiveViewTest](https://phoenix-live-view.hexdocs.pm/Phoenix.LiveViewTest.html)
- [Wallaby repository](https://github.com/elixir-wallaby/wallaby)
- [Mox](https://mox.hexdocs.pm/Mox.html)
- [StreamData](https://stream-data.hexdocs.pm/StreamData.html)
- [mix test.coverage](https://mix.hexdocs.pm/Mix.Tasks.Test.Coverage.html)
- [Benchee repository](https://github.com/bencheeorg/benchee)
