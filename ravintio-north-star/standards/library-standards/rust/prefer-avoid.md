# Rust: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/rust/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web framework | `axum` | N/A | axum builds on Tokio and hyper, and reuses `tower` middleware. |
| HTTP client | `reqwest` | N/A | reqwest offers both async and blocking clients. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Serialisation and JSON | `serde` with `serde_json` | N/A | Derive macros generate the conversion code for your types at compile time. |
| Logging | `tracing` | N/A | tracing records structured events and spans, including in async code. |
| Configuration | `config` | N/A | config layers defaults, files, and environment variables. |

## Concurrency and errors

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Async runtime | `tokio` | `async-std` (discontinued) | The `async-std` maintainers ended the project and recommend `smol` to its users. |
| Error handling | `thiserror` for libraries, `anyhow` for applications | `failure` (deprecated and archived) | The `failure` repository names `anyhow` and `thiserror` as its replacements. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | Cargo, with `Cargo.lock` committed | N/A | `Cargo.lock` records exact dependency versions for repeatable builds. |
| Build tool | `cargo build`, with `--locked` in CI | N/A | The `--locked` flag stops the build from changing `Cargo.lock`. |
| Formatter | `rustfmt` through `cargo fmt` | N/A | The `--check` flag fails CI on unformatted code. |
| Linter | Clippy through `cargo clippy` | N/A | Clippy catches common mistakes and suggests fixes. |

## Sources

Checked on 2026-12-31.

- [axum repository](https://github.com/tokio-rs/axum)
- [reqwest repository](https://github.com/seanmonstar/reqwest)
- [Serde](https://serde.rs/)
- [serde repository](https://github.com/serde-rs/serde)
- [serde_json repository](https://github.com/serde-rs/json)
- [tracing repository](https://github.com/tokio-rs/tracing)
- [config repository](https://github.com/rust-cli/config-rs)
- [Tokio repository](https://github.com/tokio-rs/tokio)
- [async-std repository](https://github.com/async-rs/async-std)
- [thiserror repository](https://github.com/dtolnay/thiserror)
- [anyhow repository](https://github.com/dtolnay/anyhow)
- [failure repository](https://github.com/rust-lang-deprecated/failure)
- [Cargo.toml and Cargo.lock](https://doc.rust-lang.org/cargo/guide/cargo-toml-vs-cargo-lock.html)
- [cargo build command](https://doc.rust-lang.org/cargo/commands/cargo-build.html)
- [rustfmt repository](https://github.com/rust-lang/rustfmt)
- [Clippy repository](https://github.com/rust-lang/rust-clippy)
