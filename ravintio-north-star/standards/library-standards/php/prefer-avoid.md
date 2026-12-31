# PHP: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/php/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web framework | Laravel or Symfony | Lumen, Silex | Both Lumen and Silex have archived repositories. |
| HTTP client | Guzzle or Symfony HttpClient | N/A | Each one is a documented client with support for concurrent requests. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | Built-in `json_encode` and `json_decode` with `JSON_THROW_ON_ERROR` | N/A | The flag makes invalid JSON throw a `JsonException`. |
| Validation | Symfony Validator, or the validator in Laravel | N/A | Symfony Validator also works outside the Symfony framework. |
| Logging | Monolog through the PSR-3 interface | Monolog 1 | The Monolog project barely maintains its first major. |
| Configuration | Environment variables, with phpdotenv or Symfony `.env` files for local values | N/A | phpdotenv loads a `.env` file without overwriting existing variables by default. |

## Concurrency

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Asynchronous code | AMPHP on PHP fibres | `pthreads` | The `pthreads` repository is archived. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | Composer with a committed `composer.lock` | N/A | The lock file gives every environment the same dependency versions. |
| Build tool | Composer scripts | N/A | `composer.json` can name project commands and run them. |
| Formatter | PHP CS Fixer with the `@PER-CS` rule set | PSR-2 style rules | PHP-FIG deprecated PSR-2. |
| Static analysis | PHPStan | N/A | It finds type errors without running the code. |
| Coding standard linter | `PHPCSStandards/PHP_CodeSniffer` | `squizlabs/PHP_CodeSniffer` repository | The old repository is abandoned and names its successor. |

## Sources

Checked on 2026-12-31.

- [Laravel documentation](https://laravel.com/php/docs)
- [Symfony documentation](https://symfony.com/doc/current/index.html)
- [Lumen repository](https://github.com/laravel/lumen)
- [Silex repository](https://github.com/silexphp/Silex)
- [Guzzle documentation](https://docs.guzzlephp.org/en/stable/)
- [Symfony HTTP Client](https://symfony.com/doc/current/http_client.html)
- [json_decode in the PHP manual](https://www.php.net/manual/en/function.json-decode.php)
- [Symfony validation](https://symfony.com/doc/current/validation.html)
- [Monolog repository](https://github.com/Seldaek/monolog)
- [PSR-3 logger interface](https://www.php-fig.org/psr/psr-3/)
- [phpdotenv repository](https://github.com/vlucas/phpdotenv)
- [Configuring Symfony](https://symfony.com/doc/current/configuration.html)
- [Fibers in the PHP manual](https://www.php.net/manual/en/language.fibers.php)
- [AMPHP home page](https://amphp.org/)
- [pthreads repository](https://github.com/krakjoe/pthreads)
- [Composer basic usage](https://getcomposer.org/doc/01-basic-usage.md)
- [Composer scripts](https://getcomposer.org/doc/articles/scripts.md)
- [PHP CS Fixer repository](https://github.com/PHP-CS-Fixer/PHP-CS-Fixer)
- [PER Coding Style](https://www.php-fig.org/per/coding-style/)
- [PSR-2 coding style guide](https://www.php-fig.org/psr/psr-2/)
- [PHPStan getting started](https://phpstan.org/user-guide/getting-started)
- [PHP_CodeSniffer repository](https://github.com/PHPCSStandards/PHP_CodeSniffer)
- [Former PHP_CodeSniffer repository](https://github.com/squizlabs/PHP_CodeSniffer)
