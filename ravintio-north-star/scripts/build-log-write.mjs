// Shared rules for each script that writes the build log (0000111, ADR-0082).

import { mkdirSync, rmdirSync, statSync } from 'node:fs';

const WAIT_MS = 10000;
const STALE_MS = 30000;
const held = new Set();

const pause = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

// Takes the lock folder beside the log, so parallel writers never lose a line. The lock
// goes when the process ends, whatever the exit code. Returns false after 10 seconds.
export function lockLog(log) {
  const lock = `${log}.lock`;
  if (held.has(lock)) return true;
  const end = Date.now() + WAIT_MS;
  for (;;) {
    try {
      mkdirSync(lock);
      break;
    } catch (err) {
      // A missing log folder has no writer to wait for. The caller reports it.
      if (err.code !== 'EEXIST') return true;
    }
    try {
      if (Date.now() - statSync(lock).mtimeMs > STALE_MS) rmdirSync(lock);
    } catch {
      // Another writer removed it first.
    }
    if (Date.now() > end) return false;
    pause(20 + Math.random() * 30);
  }
  held.add(lock);
  process.on('exit', () => {
    try {
      rmdirSync(lock);
    } catch {
      // Nothing to free.
    }
  });
  return true;
}

// True when the text holds a date with a time, or a clock time such as 06:32. A date
// alone, a version, a ratio such as 3:1, and a file:line cite are not typed times.
export const hasTypedTime = (text) =>
  /\d{4}-\d\d-\d\d[T ]\d\d:\d\d/.test(text) || /(?<![\w:.])(?:[01]\d|2[0-3]):[0-5]\d(?!\w)/.test(text);

export const TYPED_TIME = 'the text holds a typed time. Remove it, because the script adds the time from the clock';
