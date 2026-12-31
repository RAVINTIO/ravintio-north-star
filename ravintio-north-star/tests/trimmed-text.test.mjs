// req-002-trimmed-text: the skill bodies and the overview have room, and no rule id is lost
// (feature 0000112, ADR-0083).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { PACK, SOURCE_ONLY } from "./helpers.mjs";
import { countWords } from "../hooks/enforcement/docs-rules.mjs";

const BODY_LIMIT = 59000;
const OVERVIEW_LIMIT = 760;

// Each rule id in the skills folder on origin/main before the trim. The list came from:
// git grep -hoE '<!-- rule: [a-zA-Z0-9_-]+ -->' origin/main -- ravintio-north-star/skills
const RULE_IDS = `
agree-explicit criterion-content-exists criterion-reword-offer docs-impl-manifest docs-ship-check
imp-marker-timing implement-affected-tests implement-docs-check implement-full-suite-once
implement-inline-unit implement-local-copy implement-non-inline-subagents implement-tests-run-line
light-marker light-offer light-questions light-records light-run light-skips light-switch major-bump-record
ns-backlog-bootstrap ns-bundle-rows ns-no-records-pr oa-impl-build-target oa-impl-build-target-rules
oa-impl-commit-cadence oa-impl-iteration-log oa-impl-library-standards oa-orch-commit-cadence oa-orch-waves
oa-plan-commit-cadence oa-plan-consistency-check oa-runner-budget oa-runner-stop-rules oa-runner-toggles
oa-ship-product-version oa-validate-build-log-track oa-validate-build-target oa-validate-library-audit
oa-validate-not-verifiable oa-validate-verify-run ob-implement-resolver ob-plan-resolver
ob-validate-archetype-gates orc-context-bookends orc-hard-limit-discovery-md orc-hard-limit-phases
orc-impl-no-tree-git orc-impl-rework orc-mid-p1-rerun orc-mid-requirement-change orc-orch-consult-dispatch
orc-orch-no-tree-git orc-orch-question-status orc-orch-reporting-rule orc-orch-status-form orc-orch-supervise
orc-p3-agent-accept orc-p3-fast-suite-wait orc-p3-self-correct orc-pipeline-line orc-plan-batch-independent
orc-plan-concurrency orc-plan-concurrency-check orc-plan-conditional-set orc-plan-sequential-reason
orc-prefix-p1 orc-prefix-p2 orc-prefix-p3 orc-prefix-p4 orc-progress-watch orc-scope-lock-confirm
orc-scope-lock-draft orc-scope-lock-paths orc-scope-lock-record orc-ship-clear-markers orc-ship-final
orc-ship-pr-autonomous orc-ship-pr-credential-scan orc-skills-intake p0-gate-agent-confirm p0-gate-pack-paths
p0-gate-run-speed p0-start-adoption-mode p0-start-backlog-pickup p0-start-baseline p0-start-build-log
p0-start-context-reset p0-start-discovery-md p0-start-preflight p0-start-product-id p0-start-repo-instructions
p0-start-sentinel p0-start-skills-inbox p0-start-stale-run-mode p0-start-strict-ack p0-start-version
p0-start-version-bump p3-baseline-check p3-clean-clone p3-commit-reports p3-docs-edit-pass p3-full-suite
p3-local-copy-diff p3-rerun-failed phase-after-p4 phase-before-p2 phase-build-log-first phase-close-block
phase-commit-artifacts phase-context-clear phase-light-run phase-load-skill phase-merge-agent
phase-push-cadence phase-run-speed phase-skills-inbox phase-start-time-check piv-cause-api-change
piv-cause-diff-reader piv-cause-hook-change piv-cause-new-test-file piv-cause-output-order piv-cause-path-move
piv-cause-schema-change piv-cause-workflow-job piv-implement-fast-track piv-implement-impact-suites-first
piv-implement-improvement-loop piv-implement-model-tiers piv-implement-parallel-batches
piv-implement-tdd-loop-block piv-p3-autonomous-evidence piv-p3-gate-search-evidence piv-p3-injection-points
piv-p3-missing-programs piv-p3-parallelism piv-p3-test-step piv-p3-unverified-status piv-plan-ac-format
piv-plan-impact-none-found piv-plan-impact-scan piv-plan-pass-signal-when piv-refactor-improvement-mode
piv-story-map-gap-added piv-story-map-gap-out-of-scope piv-story-map-gap-question piv-story-map-order
piv-testwriter-test-dir plan-adr-decider plan-audit-refresh plan-branch-point-reread plan-latest-version
plan-pass-signal-paths question-open records-commit-at-once records-group-by-topic refactor-affected-tests
resume-current resume-discovery-md resume-feature-id resume-interrupted-ship resume-interrupted-unit
resume-north-star resume-open resume-open-stop resume-park resume-pause resume-resolved-outside resume-skips
rm-impl-schema-changes rm-orch-driver-files rm-p0-catalogue-pointer rm-ship-hard-limit-mode rm-ship-no-tag
rm-ship-option1-capture rm-ship-option1-commands ship-agent-merge ship-ci-wait ship-inherited-failures
ship-loop-end-records shp-archive-adrs shp-archive-copy shp-archive-git-add shp-assessment-contents
shp-assessment-input shp-build-log-check-run shp-build-log-check-stop shp-ci-duration-marker
shp-governance-metrics shp-hard-limit-merge shp-main-commit-title shp-main-no-force-push
shp-main-replacement-pr shp-main-single-commit shp-main-squash shp-main-wait-ci shp-no-fabrication
shp-orch-build-log-block shp-plan-adr-reserve shp-plan-adr-superseded shp-plan-adr-write
shp-plan-living-docs-unit shp-plan-oldest-shell shp-plan-shared-resources shp-pr-attribution-check
shp-pr-host-footer shp-pr-local-git-only shp-pr-request-file shp-pr-title-body stops-dependency-agent
stops-log-blocked stops-log-resolved stops-never-work-round stops-north-star-conflict stops-only-these
stops-pin-update stops-print-message stops-record-fault wr-checks wr-file-backlog wr-offer wr-prefix wr-report
wr-sources wr-sourcing
`.trim().split(/\s+/);

const SKILLS_DIR = join(PACK, "skills");

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name);
    if (e.isDirectory()) return markdownFiles(path);
    return e.name.endsWith(".md") ? [path] : [];
  });
}

test("req-002-trimmed-text: AC-1 the skill bodies have room", () => {
  const total = readdirSync(SKILLS_DIR)
    .map((s) => join(SKILLS_DIR, s, "SKILL.md"))
    .filter((f) => existsSync(f))
    .reduce((n, f) => n + readFileSync(f, "utf8").length, 0);
  assert.ok(total <= BODY_LIMIT, `bodies hold ${total} characters, limit ${BODY_LIMIT}`);
});

test("req-002-trimmed-text: AC-1 the overview has room", SOURCE_ONLY, () => {
  const words = countWords(readFileSync(join(PACK, "..", "docs/architecture-overview.md"), "utf8"));
  assert.ok(words <= OVERVIEW_LIMIT, `the overview holds ${words} words, limit ${OVERVIEW_LIMIT}`);
});

test("req-002-trimmed-text: AC-2 each earlier rule id has one home", () => {
  const homes = new Map(RULE_IDS.map((id) => [id, 0]));
  for (const f of markdownFiles(SKILLS_DIR)) {
    for (const [, id] of readFileSync(f, "utf8").matchAll(/<!-- rule: ([\w-]+) -->/g)) {
      if (homes.has(id)) homes.set(id, homes.get(id) + 1);
    }
  }
  const wrong = [...homes].filter(([, n]) => n !== 1).map(([id, n]) => `${id}: ${n}`);
  assert.deepEqual(wrong, [], "each id has exactly one home");
});
