# Elixir: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/elixir/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web framework | Phoenix, or Plug with Bandit or Cowboy for small services | N/A | Phoenix generates controllers and test support for full web applications. |
| HTTP client | Req | N/A | `Req.new/1` builds a reusable struct for repeated requests. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | Built-in `JSON` module | N/A | It ships with Elixir, so you add no dependency. |
| Validation | `Ecto.Changeset` | N/A | Use `cast/4` to filter and convert external data. |
| Logging | `Logger` | `Logger.add_backend/2` and related backend functions | Elixir deprecates them in favour of the `logger_backends` package. |
| Configuration | `import Config`, with runtime values in `config/runtime.exs` | `use Mix.Config` | Elixir deprecates `use Mix.Config`. |
| Concurrency | `GenServer` and `Task` under supervisors | N/A | Supervisors restart failed processes. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | Mix with Hex, and `mix.lock` committed | N/A | Hex asks you to commit `mix.lock` always. |
| Release build | `mix release` | Distillery | Distillery is deprecated and Mix releases replace it. |
| Formatter | `mix format` | N/A | `--check-formatted` rejects unformatted code in CI. |
| Linter | Credo | N/A | It checks consistency and flags common mistakes. |
| Type analysis | Dialyzer through Dialyxir | N/A | Dialyxir adds the `mix dialyzer` task. |

## Sources

Checked on 2026-12-31.

- [Phoenix repository](https://github.com/phoenixframework/phoenix)
- [Introduction to Testing, Phoenix](https://phoenix.hexdocs.pm/testing.html)
- [Bandit repository](https://github.com/mtrudel/bandit)
- [Plug documentation](https://plug.hexdocs.pm/readme.html)
- [Req documentation](https://req.hexdocs.pm/readme.html)
- [Elixir JSON module](https://elixir.hexdocs.pm/JSON.html)
- [Ecto.Changeset](https://ecto.hexdocs.pm/Ecto.Changeset.html)
- [Logger](https://logger.hexdocs.pm/Logger.html)
- [Elixir compatibility and deprecations](https://elixir.hexdocs.pm/compatibility-and-deprecations.html)
- [Elixir Config module](https://elixir.hexdocs.pm/Config.html)
- [Elixir processes guide](https://elixir.hexdocs.pm/processes.html)
- [Hex usage with Mix](https://hex.pm/docs/usage)
- [mix release](https://mix.hexdocs.pm/Mix.Tasks.Release.html)
- [Distillery repository](https://github.com/bitwalker/distillery)
- [mix format](https://mix.hexdocs.pm/Mix.Tasks.Format.html)
- [Credo documentation](https://credo.hexdocs.pm/overview.html)
- [Dialyxir repository](https://github.com/jeremyjh/dialyxir)
