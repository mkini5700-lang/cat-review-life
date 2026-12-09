// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
//
// The program writes the review a cat would give its human to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt): a life spent
// selling daylight to a laptop, evenings to a phone and the salary to
// the cat's salmon, judged in the cat's own voice, with a score.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review itself: the cat's verdict on its human's life choices.
const REVIEW =
  "You sold your daylight to a laptop, your evenings to a phone, and your salary to my salmon — and you still wonder why I sit on the keyboard. 2/5.";

// The gate only accepts one line of 1 to 199 characters, carrying the score.
const GATE_MIN = 1;
const GATE_MAX = 199;
const SCORE = "2/5";
const ENTRY_FILE = "entry.txt";

function countChars(text: string): number {
  return [...text].length;
}

function isSingleLine(text: string): boolean {
  return !text.includes("\n") && !text.includes("\r");
}

function checkReview(line: string): void {
  const length = countChars(line);
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`review is ${length} characters, not ${GATE_MIN}-${GATE_MAX}`);
  }
  if (!isSingleLine(line)) {
    throw new Error("review must be a single line, no line breaks");
  }
  if (line.trim().length === 0) {
    throw new Error("review must not be blank");
  }
  if (!line.includes(SCORE)) {
    throw new Error(`review must carry the cat's score (${SCORE})`);
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeReview(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, ENTRY_FILE);
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function confirmWritten(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error(
      `entry.txt does not match the cat's review (${countChars(written)} chars read back, expected ${countChars(expected)})`,
    );
  }
}

checkReview(REVIEW);
const entryPath = writeReview(REVIEW);
confirmWritten(entryPath, REVIEW);
console.log(`wrote ${countChars(REVIEW)} chars to ${entryPath}`);
