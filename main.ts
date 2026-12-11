// Retry session: phone-dies-at-1% one-line joke.
// Writes exactly one joke line to entry.txt, 1-140 chars, no trailing newline.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My phone died at 1% while I was Googling 'how to make your battery last longer' — the irony didn't even get to load.";

const GATE_MIN = 1;
const GATE_MAX = 140;

function validatedLine(): string {
  const line = LINE.trim();
  const chars = [...line].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`line is ${chars} chars; gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.includes("\n")) {
    throw new Error("line must not contain a newline");
  }
  return line;
}

function writeJoke(): void {
  // Setup: Googling battery tips. Punchline: the phone dies mid-search.
  const line = validatedLine();
  const dir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
  mkdirSync(dir, { recursive: true });
  const outFile = join(dir, "entry.txt");
  writeFileSync(outFile, line, "utf8");
  chmodSync(outFile, 0o644);
}

writeJoke();
