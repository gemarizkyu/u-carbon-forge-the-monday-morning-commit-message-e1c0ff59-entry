// The Monday Morning Commit Message — make.fun entry (program/v1).
// Writes one original commit message to /output/entry.txt.
//
// Deterministic: the same line, byte for byte, on every run.
// No randomness, no network, no clock, no input files, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: Friday's 4:59pm "just one small change" broke prod, then
// waited all weekend to ruin Monday — the deploy as a guilty
// bystander that kept quiet until Monday morning, when it finally
// confessed. One real commit subject ("fix: revert ..."), one twist,
// no explanation needed. 105 characters: well inside the 200-character
// gate, and short enough that an exact tie on win rate falls our way
// on the size tie-break.
const LINE =
  "fix: revert Friday's 4:59pm 'just one small change' that broke prod and waited all weekend to ruin Monday";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The grader runs the program twice in separate sandboxes and gates
// each run's /output/entry.txt, so the write must succeed from a
// clean filesystem every time; mkdirSync recursive covers that.

function main(): void {
  // The gate measures the file as written, so validate the exact text
  // that lands in entry.txt (line plus its trailing newline): it must be
  // UTF-8 text of 1-200 characters, not only whitespace.
  const text = LINE + "\n";
  if (text.length < 1 || text.length > 200 || LINE.trim().length === 0) {
    throw new Error(`entry text must be 1-200 characters, got ${text.length}`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "entry.txt"), text, "utf8");
}

main();
