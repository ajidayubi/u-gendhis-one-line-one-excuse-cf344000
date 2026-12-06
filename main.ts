// One Line, One Excuse — make.fun entry
// u-gendhis-one-line-one-excuse-cf344000
//
// The program holds one excuse line and writes exactly that line,
// with no trailing newline, to /output/entry.txt. It validates the
// line first: 1-200 characters, a single line, not only whitespace,
// and no leading or trailing whitespace, so the sealed gate sees a
// valid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "We'd ship the game tomorrow, but the office printer has held the master build hostage since Tuesday and it only accepts apologies in triplicate.";

const OUT_PATH = "/output/entry.txt";

function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 200) {
  fail(`length ${LINE.length} is outside 1-200 characters`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  fail("line must not have leading or trailing whitespace");
}
// Tight wording: no doubled spaces, so the line lands in one clean
// breath with no slack for the judge to trip over.
if (LINE.includes("  ")) {
  fail("line must not contain doubled spaces");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${OUT_PATH}`);
