// Late Line, Big Laugh — one short excuse for being late to work.
//
// This program has a single job: write the entry line to entry.txt
// inside the output directory the grader hands it. It reads nothing
// from the network or from disk, and takes nothing from the
// environment except the output directory itself, so every run
// produces exactly the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse. Stored as one literal so the file the grader reads is
// byte-for-byte this string, with no trailing newline tacked on.
const EXCUSE =
  "My alarm clock broke, so I borrowed my neighbour's rooster, and the rooster called in sick.";

// The gate the competition publishes for the written text: it must be
// UTF-8, between 1 and 140 characters long, and more than blank space.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkLine(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
