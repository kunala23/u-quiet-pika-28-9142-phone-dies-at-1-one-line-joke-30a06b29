// Phone Dies at 1%: One-Line Joke Contest
// make.fun entry — writes a single one-line joke about a phone dying at
// 1% battery to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 140 characters, not only whitespace,
// so the line is kept short, on one line, and written with no trailing
// newline: the file holds exactly the joke, nothing else.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. Setup: Googling how to make a battery last longer. Punchline:
// the phone dies mid-search, so even the irony never gets to load. It is
// on-topic (a phone dying at 1%), instantly recognisable (the last-percent
// panic, the charger hunt), warm rather than mocking, and tight enough to
// land in one breath.
const JOKE =
  "My phone died at 1% while I was Googling 'how to make your battery last longer' — the irony didn't even get to load.";

function main(): void {
  // Self-check the gate before writing: the entry must be 1-140 characters
  // of UTF-8 text, not only whitespace. Fail loudly instead of writing an
  // entry the scorer would mark invalid.
  const length = [...JOKE].length;
  if (length < 1 || length > 140 || JOKE.trim().length === 0) {
    throw new Error(`joke is ${length} characters; the gate needs 1-140`);
  }
  if (JOKE.includes("\n")) {
    throw new Error("joke must stay on one line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, JOKE, "utf8");
  // Only the file gets a mode; never chmod the output directory itself.
  chmodSync(target, 0o644);
}

main();
