# Ruby: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/ruby/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|---------------------|-------|-------|
| Unit | Minitest, or RSpec | N/A | Rails uses Minitest by default. |
| Integration | Rails integration tests | N/A | They balance coverage and upkeep better than system tests for most features. |
| E2E | Rails system tests, or Capybara outside Rails | `capybara-webkit`, `webdrivers` | `capybara-webkit` is archived. Selenium Manager replaces `webdrivers`. |
| Contract | `pact` | N/A | It supports consumer-driven contract tests. |
| Mocking | `minitest-mock` with Minitest, or `rspec-mocks` with RSpec | N/A | `minitest-mock` is a separate gem. |
| Coverage | SimpleCov | N/A | Start it before you load any application code. |

## Notes

- Keep system tests for critical user paths, because they are slow and brittle.
- Use the `benchmark` gem to time code. Its `bmbm` method adds a rehearsal run.

## Sources

Checked on 2026-12-31.

- [Testing Rails Applications](https://guides.rubyonrails.org/testing.html)
- [Minitest repository](https://github.com/minitest/minitest)
- [RSpec monorepo](https://github.com/rspec/rspec)
- [Capybara repository](https://github.com/teamcapybara/capybara)
- [capybara-webkit repository](https://github.com/thoughtbot/capybara-webkit)
- [webdrivers repository](https://github.com/titusfortner/webdrivers)
- [pact-ruby repository](https://github.com/pact-foundation/pact-ruby)
- [minitest-mock repository](https://github.com/minitest/minitest-mock)
- [SimpleCov repository](https://github.com/simplecov-ruby/simplecov)
- [benchmark repository](https://github.com/ruby/benchmark)
