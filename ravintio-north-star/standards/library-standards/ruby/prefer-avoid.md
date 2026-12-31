# Ruby: Library Standards

> See `_version-policy.md` for pinning rules. Check `ravintio-overrides/library-standards/ruby/prefer-avoid.md` first.

---

## Web and HTTP

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Web framework | Rails for full applications, Sinatra for small services | N/A | Sinatra is a small DSL, while Rails provides a full MVC stack. |
| HTTP client | `Net::HTTP`, or Faraday when you need swappable adapters | N/A | `Net::HTTP.start` reuses one session across many requests. |

## Data, logging, and configuration

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| JSON | `json`, using `JSON.parse` | N/A | `JSON.parse!` omits some checks and suits only trusted data. |
| Validation | Active Model validations and strong parameters in Rails | N/A | Model validations are the main Rails guard against invalid data. |
| Logging | `logger`, or `Rails.logger` in Rails | N/A | A block passed to `logger.debug` runs only when that level is on. |
| Configuration | Rails encrypted credentials, or `dotenv` for development outside Rails | N/A | `dotenv` was made to load development variables into `ENV`. |
| Background jobs | Active Job with Solid Queue | N/A | Solid Queue is the default queue backend from Rails 8. |

## Tooling

| Concern | Prefer | Avoid | Reason |
|---------|--------|-------|--------|
| Package manager and lockfile | Bundler, with `Gemfile.lock` committed | N/A | Bundler asks you to commit both `Gemfile` and `Gemfile.lock`. |
| Build tool | Rake | N/A | Rake defines tasks and their dependencies in Ruby. |
| Rails JavaScript | `importmap-rails`, or `jsbundling-rails` when you need transpiling | Webpacker | The Rails team retired Webpacker. |
| Formatter and linter | RuboCop, with `rubocop-rails-omakase` in Rails | N/A | New Rails applications include the omakase style. |
| Security analysis | Brakeman in Rails | N/A | It scans Rails source code for security flaws. |

## Sources

Checked on 2026-12-31.

- [Getting Started with Rails](https://guides.rubyonrails.org/getting_started.html)
- [Sinatra README](https://sinatra.run/intro.html)
- [Ruby Net::HTTP](https://docs.ruby-lang.org/en/master/Net/HTTP.html)
- [Faraday repository](https://github.com/lostisland/faraday)
- [Ruby JSON module](https://docs.ruby-lang.org/en/master/JSON.html)
- [Active Record Validations](https://guides.rubyonrails.org/active_record_validations.html)
- [Action Controller Overview](https://guides.rubyonrails.org/action_controller_overview.html)
- [logger repository](https://github.com/ruby/logger)
- [Debugging Rails Applications](https://guides.rubyonrails.org/debugging_rails_applications.html)
- [Configuring Rails Applications](https://guides.rubyonrails.org/configuring.html)
- [dotenv repository](https://github.com/bkeepers/dotenv)
- [Active Job Basics](https://guides.rubyonrails.org/active_job_basics.html)
- [Bundler](https://bundler.io/)
- [Rake documentation](https://ruby.github.io/rake/)
- [Working with JavaScript in Rails](https://guides.rubyonrails.org/working_with_javascript_in_rails.html)
- [Webpacker repository](https://github.com/rails/webpacker)
- [RuboCop repository](https://github.com/rubocop/rubocop)
- [rubocop-rails-omakase repository](https://github.com/rails/rubocop-rails-omakase)
- [Brakeman repository](https://github.com/presidentbeef/brakeman)
