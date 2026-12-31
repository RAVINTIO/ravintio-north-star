# Haskell: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/haskell/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web API framework | Servant on the Warp server | N/A | One API type describes your server, and Servant derives clients and documentation from it. |
| HTTP client | `http-client` with `http-client-tls` | N/A | `http-client-tls` adds TLS to the base `http-client` engine. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | `aeson` | N/A | `aeson` is a fast JSON library for Haskell. |
| Logging | `co-log` | N/A | You build a `co-log` logger from small parts. |
| Command-line configuration | `optparse-applicative` | N/A | It generates help text and error messages from your option parsers. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Concurrent tasks | `async` | N/A | `async` runs `IO` actions concurrently and waits for their results. |
| Shared state | `stm` | N/A | `stm` provides software transactional memory. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Toolchain installer | GHCup | N/A | GHCup is the main installer for Haskell. |
| Package manager and lockfile | Cabal with `cabal.project.freeze`, or Stack with `stack.yaml.lock` | N/A | Both files record resolved dependencies for repeatable builds. |
| Formatter | Fourmolu | `brittany` (unmaintained) | The `brittany` README suggests Fourmolu or Ormolu instead. |
| Linter | HLint | N/A | HLint suggests simpler code and points out redundancies. |
| Compiler warnings | GHC `-Wall`, with `-Werror` in CI | N/A | `-Werror` turns every warning into an error. |

## Sources

Checked on 2026-12-31.

- [Servant repository](https://github.com/haskell-servant/servant)
- [Servant website](https://www.servant.dev/)
- [warp on Hackage](https://hackage.haskell.org/package/warp)
- [http-client repository](https://github.com/snoyberg/http-client)
- [http-client-tls on Hackage](https://hackage.haskell.org/package/http-client-tls)
- [aeson repository](https://github.com/haskell/aeson)
- [co-log on Hackage](https://hackage.haskell.org/package/co-log)
- [optparse-applicative repository](https://github.com/pcapriotti/optparse-applicative)
- [async on Hackage](https://hackage.haskell.org/package/async)
- [stm repository](https://github.com/haskell/stm)
- [GHCup](https://www.haskell.org/ghcup/)
- [Cabal commands](https://cabal.readthedocs.io/en/stable/cabal-commands.html)
- [Stack lock files](https://docs.haskellstack.org/en/stable/topics/lock_files/)
- [Fourmolu repository](https://github.com/fourmolu/fourmolu)
- [brittany repository](https://github.com/lspitzner/brittany)
- [HLint repository](https://github.com/ndmitchell/hlint)
- [GHC warnings](https://downloads.haskell.org/ghc/latest/docs/users_guide/using-warnings.html)
