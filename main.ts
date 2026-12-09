import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Cat's One-Line Review of Your Life Choices — one line, in the cat's
// own voice: career, hours, money and relationships, all through feline
// judgment, with the score the cat would actually give.
const LINE =
  "You sold your daylight to a laptop, your evenings to a phone, and your salary to my salmon — and you still wonder why I sit on the keyboard. 2/5.";

// Entry gate from the bounty rules: one line, 1-199 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// The review only lands as a review if the cat actually scores its human.
const RATING = "2/5";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (!line.includes(RATING)) {
    fail(`entry must carry the cat's score (${RATING})`);
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the review");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
