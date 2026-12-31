// req-001-sourced-standards: each language folder holds sourced standards (0000114, ADR-0085).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { PACK } from "./helpers.mjs";

const ROOT = join(PACK, "standards/library-standards");
const SOURCED = ["c", "cpp", "csharp", "dart", "elixir", "fsharp", "haskell", "kotlin", "php", "r", "ruby", "rust", "scala", "shell", "swift"];
const read = (...parts) => readFileSync(join(ROOT, ...parts), "utf8").replace(/\r\n/g, "\n");

test("req-001-sourced-standards: AC-1 no file holds a placeholder", () => {
  const files = readdirSync(ROOT, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith(".md"));
  const open = files.map((e) => relative(ROOT, join(e.parentPath, e.name))).filter((f) => /\bTODO\b/.test(read(f)));
  assert.deepEqual(open, []);
});

// Rows of every table under a header that starts with the given cells.
function rows(text, header) {
  const lines = text.split("\n");
  return lines.flatMap((line, i) => {
    if (!line.startsWith(header)) return [];
    const end = lines.findIndex((l, j) => j > i && !l.startsWith("|"));
    return lines.slice(i + 2, end < 0 ? undefined : end);
  });
}

for (const language of SOURCED) {
  test(`req-001-sourced-standards: AC-2 language ${language}: both files hold rows, sources, and a check date`, () => {
    const libraries = read(language, "prefer-avoid.md");
    const tests = read(language, "test-frameworks.md");
    assert.ok(rows(libraries, "| Concern | Prefer | Avoid | Reason |").length >= 5, "prefer-avoid.md needs five rows");
    assert.ok(rows(tests, "| Test Type | Preferred Framework | Avoid | Notes |").length >= 3, "test-frameworks.md needs three rows");
    assert.match(libraries, /_version-policy\.md/);
    for (const text of [libraries, tests]) {
      assert.match(text, new RegExp(`ravintio-overrides/library-standards/${language}/`));
      const sources = text.split("\n## Sources\n")[1] ?? "";
      assert.match(sources, /^Checked on \d{4}-\d{2}-\d{2}\.$/m);
      const links = [...sources.matchAll(/^- \[[^\]]+\]\(https:\/\/[^)\s]+\)/gm)];
      assert.ok(links.length >= 2, "needs two https sources");
      assert.doesNotMatch(text, /http:\/\//);
    }
  });
}
