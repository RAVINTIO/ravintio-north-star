# Shell: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/shell/prefer-avoid.md` first.

---

## Target shell and syntax

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Target shell | POSIX `sh` where Bash can be absent, otherwise Bash, named in the shebang | `[[ ]]` in `sh` scripts | `[[ ]]` is not part of POSIX `sh`. |
| Command substitution | `$(command)` | Backticks | Backticks are legacy syntax that is hard to quote and nest. |
| Command lookup | `command -v` | N/A | `command -v` is built into POSIX shells, and `which` is non-standard. |
| Text search | `grep -E` and `grep -F` | `egrep` and `fgrep` | GNU grep deprecates direct calls to `egrep` and `fgrep`. |
| Argument parsing | `getopts` | N/A | `getopts` is built into the shell and handles option values that contain spaces. |

## Data, HTTP, and logging

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| HTTP client | `curl` with `--fail-with-body` | N/A | The flag makes HTTP errors fail the command and keeps the response body. |
| JSON | `jq` | N/A | `jq` filters and transforms JSON without runtime dependencies. |
| Logging | `logger` | N/A | `logger` is a POSIX utility that sends messages to the system log. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Background jobs | `&` with `wait` for each process ID | N/A | `wait` returns the exit status of the last process you name. |

## Code quality

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Formatter | `shfmt`, with `-d` in CI | N/A | `shfmt -d` shows a diff when a file differs from the format. |
| Static analysis | ShellCheck, with a `.shellcheckrc` file | N/A | ShellCheck checks `bash` and `sh` scripts and follows the shebang. |

## Sources

Checked on 2026-12-31.

- [ShellCheck SC2148: add a shebang](https://www.shellcheck.net/wiki/SC2148)
- [ShellCheck SC3010: double brackets in sh](https://www.shellcheck.net/wiki/SC3010)
- [Bash POSIX mode](https://www.gnu.org/software/bash/manual/html_node/Bash-POSIX-Mode.html)
- [ShellCheck SC2006: backticks](https://www.shellcheck.net/wiki/SC2006)
- [ShellCheck SC2230: which](https://www.shellcheck.net/wiki/SC2230)
- [ShellCheck SC2196: egrep](https://www.shellcheck.net/wiki/SC2196)
- [POSIX getopts](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/getopts.html)
- [curl man page](https://curl.se/docs/manpage.html)
- [jq](https://jqlang.org/)
- [POSIX logger](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/logger.html)
- [POSIX wait](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/wait.html)
- [shfmt manual](https://github.com/mvdan/sh/blob/master/cmd/shfmt/shfmt.1.scd)
- [ShellCheck repository](https://github.com/koalaman/shellcheck)
- [ShellCheck directives](https://github.com/koalaman/shellcheck/wiki/Directive)
