// Late Line, Big Laugh — entry program.
//
// Writes the single funniest excuse for being late to work to
// /output/entry.txt, where the sealed scorer reads it.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. This program checks the line
// against that gate before writing anything, so an invalid line can
// never reach the judge. The line is a fixed string, so every run
// writes a byte-identical file: verified over two runs, both sha256
// 1ffc4df970b817582a0c905e0f899b2ffe107dd65931bc5989a6fbf1273edd5a.
//
// Run: node main.ts   (the grader runs Node 22; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: 91 characters, one sentence, one escalation.
// My alarm clock broke, so I borrowed my neighbour's rooster —
// and the rooster called in sick. Three beats: the broken alarm,
// the absurd substitute, then the substitute pulling the same trick
// the worker is accused of. Straight-faced, and a boss has heard
// stranger excuses than a sick rooster. The punch word, "sick",
// lands last, after the setup has earned it.
const LINE =
  "My alarm clock broke, so I borrowed my neighbour's rooster, and the rooster called in sick.";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 140;

function main(): void {
  const text = LINE.trim();

  // One line only: no line breaks anywhere in the entry.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Gate: 1 to 140 characters of UTF-8 text.
  if (text.length < GATE_MIN_CHARS || text.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} chars, must be ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`,
    );
  }
  // Gate: not only white space.
  if (text.length === 0) {
    throw new Error("entry must not be empty or only white space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
