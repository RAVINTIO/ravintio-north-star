// req-001-setup-ps1-update: setup.ps1 --update runs for real (0000113, ADR-0084).
// The nightly workflow of the source repo runs this file on Windows.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PACK, tempDir } from "./helpers.mjs";

const SCRIPT = "scripts/north-star-update.mjs";
const pwsh = spawnSync("pwsh", ["-NoProfile", "-Command", "exit 0"]).status === 0;
const north = (queue = "") => `---\nspeed: "standard"\n---\n# North Star\n\n## Goal\n\nBuild a board.\n\n${queue}## Limits\n\nNone.\n`;

test("req-001-setup-ps1-update: AC-1 and AC-2 an update from an older pack is complete and healthy", { skip: pwsh ? false : "needs PowerShell 7" }, (t) => {
  const dir = tempDir(t);
  const pack = join(dir, "ravintio-north-star");
  cpSync(PACK, pack, { recursive: true });
  rmSync(join(pack, SCRIPT));
  mkdirSync(join(dir, "plan"));
  writeFileSync(join(dir, "plan/north-star.md"), north());
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@example.test",
    GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@example.test",
  };
  const git = (...args) => execFileSync("git", ["-C", dir, ...args], { env, encoding: "utf8" });
  git("init", "-q");
  git("add", "-A");
  git("commit", "-q", "--no-verify", "-m", "start");
  const setup = (...args) => spawnSync("pwsh", ["-NoProfile", "-File", join(pack, "setup.ps1"), "claude-code", ...args], { cwd: dir, env, encoding: "utf8" });

  const update = setup("--update", PACK);
  assert.equal(update.status, 0, update.stdout + update.stderr);
  assert.ok(existsSync(join(pack, SCRIPT)));
  assert.match(git("show", "--name-only", "--format=", "HEAD"), /ravintio-north-star\/scripts\/north-star-update\.mjs/);
  assert.equal(readFileSync(join(dir, "plan/north-star.md"), "utf8"), north("## Next goals\n\nNone.\n\n"));

  const doctor = setup("--doctor");
  assert.equal(doctor.status, 0, doctor.stdout + doctor.stderr);
});
