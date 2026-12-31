# PHP: Test Framework Standards

> See `testing-standards.md` for how to write tests. Check `ravintio-overrides/library-standards/php/test-frameworks.md` first.

---

| Test Type | Preferred Framework | Avoid | Notes |
|-----------|-------------------|-------|-------|
| Unit | PHPUnit, or Pest | PHPUnit 7 and older | PHPUnit 7 and older are at end of life. Keep one framework per repository. |
| Integration | Symfony `KernelTestCase`, or Laravel feature tests | N/A | Both boot the application, so tests can use its services. |
| E2E / HTTP | Symfony `WebTestCase` or Laravel HTTP tests. Symfony Panther for real browsers | N/A | Panther drives browsers through the WebDriver protocol. |
| Mocking | PHPUnit test doubles, or Mockery | N/A | Mockery works with PHPUnit and other test frameworks. |
| Coverage | PHPUnit code coverage with PCOV or Xdebug | N/A | PCOV measures line coverage only. Branch coverage needs Xdebug. |
| Performance | PHPBench | N/A | It can compare results with a stored baseline. |

## Notes

- For contract tests, use Pact PHP 10 or later. Its repository marks older majors as deprecated.
- PHPUnit cannot double `final` classes. Put an interface in front of a class that a test must replace.

## Sources

Checked on 2026-12-31.

- [PHPUnit supported versions](https://phpunit.de/supported-versions.html)
- [Pest installation](https://pestphp.com/docs/installation)
- [Symfony testing](https://symfony.com/doc/current/testing.html)
- [Laravel testing](https://laravel.com/php/docs/13.x/testing.md)
- [Symfony Panther repository](https://github.com/symfony/panther)
- [PHPUnit test doubles](https://docs.phpunit.de/en/12.5/test-doubles.html)
- [Mockery documentation](https://docs.mockery.io/en/latest/)
- [PHPUnit code coverage](https://docs.phpunit.de/en/12.5/code-coverage.html)
- [PHPBench repository](https://github.com/phpbench/phpbench)
- [Pact PHP repository](https://github.com/pact-foundation/pact-php)
