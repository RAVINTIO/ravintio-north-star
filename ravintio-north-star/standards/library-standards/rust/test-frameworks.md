# Rust: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/rust/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | Built-in `#[test]` with `cargo test` | N/A | Unit tests can reach private functions. |
| Integration | `cargo test` with a `tests/` directory | N/A | Each file builds as its own crate and uses the public API. |
| Property | `proptest` | N/A | It shrinks a failing input to a small case. The project is in passive maintenance. |
| Mocking | `mockall` for traits, `wiremock` for HTTP APIs | N/A | `wiremock` runs a local mock server for each test. |
| Coverage | `cargo-llvm-cov` | N/A | It wraps the source-based coverage in `rustc`. |
| Performance | Criterion.rs with `cargo bench` | N/A | It detects changes in speed between runs. |

## Notes

- Put unit tests in a `#[cfg(test)]` module in the same file as the code.
- Test `axum` handlers by calling the router with `oneshot`, without a running server.
- Use the `criterion-rs` repository for Criterion.rs, because development moved there.

## Sources

Checked on 2026-12-31.

- [Test organisation, The Rust Programming Language](https://doc.rust-lang.org/book/ch11-03-test-organization.html)
- [proptest repository](https://github.com/proptest-rs/proptest)
- [mockall repository](https://github.com/asomers/mockall)
- [wiremock repository](https://github.com/LukeMathWalker/wiremock-rs)
- [cargo-llvm-cov repository](https://github.com/taiki-e/cargo-llvm-cov)
- [Criterion.rs repository](https://github.com/criterion-rs/criterion.rs)
- [Earlier Criterion.rs repository](https://github.com/bheisler/criterion.rs)
- [axum testing example](https://github.com/tokio-rs/axum/blob/main/examples/testing/src/main.rs)
