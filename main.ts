// The One-Sentence Office Joke-Off — the hand-in program for the make.fun
// "The One-Sentence Office Joke-Off" bounty.
// https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87
//
// The bounty asks for one original office-life joke in a single sentence,
// under 200 characters. This program writes exactly that one sentence to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The line leans on the judge's own order of weights: plainly about office
// life first (the printer, the boss, the IT guy), then a setup that pays off
// in a surprising turn, then phrasing nobody has heard before. The printer
// only ever jams at the worst possible moment, so the punchline reframes the
// jam as a career move: it is not broken, it is middle management — a
// machine that learned the office's real skill, which is being unavailable
// exactly when it matters most.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, 151 characters (1 to 199 per the gate),
// 153 bytes UTF-8 — the em dash is the only multi-byte character.
const LINE =
  "The office printer only jams when the document is urgent, the boss is watching, and the IT guy is on holiday — it's not broken, it's middle management.";

// The gate the house scorer enforces: UTF-8 text of 1 to 199
// characters, not only white space, a single sentence.
function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(
      `entry must be 1-199 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the file holds exactly the one sentence.
  writeFileSync(target, LINE, "utf8");
  // Read back and confirm the file holds exactly the validated line.
  if (readFileSync(target, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the validated line");
  }
  console.log(`wrote ${LINE.length} characters to ${target}`);
  console.log(LINE);
}

main();
