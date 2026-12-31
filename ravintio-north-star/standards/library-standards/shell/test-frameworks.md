# Shell: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/shell/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit, Bash | bats-core | `sstephenson/bats` | The original is archived, and bats-core continues it. |
| Unit, POSIX `sh` | ShellSpec or shUnit2 | N/A | Both run tests under `dash` and other Bourne-style shells. |
| Integration | bats-core | N/A | `run` captures the exit status and output of a whole script. |
| Mocking | ShellSpec | N/A | It mocks with shell functions or with external scripts. |
| Coverage | `kcov` | N/A | ShellSpec collects coverage with `kcov` in `bash`, `zsh`, and `ksh` only. |

## Notes

- bats-core tests are Bash scripts, so they need Bash even when the script under test targets `sh`.
- Run `sh` script tests under each shell that the script must support.

## Sources

Checked on 2026-12-31.

- [bats-core repository](https://github.com/bats-core/bats-core)
- [sstephenson/bats repository](https://github.com/sstephenson/bats)
- [Writing bats-core tests](https://bats-core.readthedocs.io/en/stable/writing-tests.html)
- [ShellSpec repository](https://github.com/shellspec/shellspec)
- [shUnit2 repository](https://github.com/kward/shunit2)
- [kcov repository](https://github.com/SimonKagstrom/kcov)
