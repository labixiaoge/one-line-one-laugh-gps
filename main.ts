// One Line, One Laugh — make.fun bounty entry.
//
// Writes a single original funny line (96 characters, one line) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no environment secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Original line, written in this session. The joke: a GPS announcing
// "you have arrived" in the middle of nowhere — the turn lands on the
// single word "prophecy", no setup paragraph, no meme, no explanation.
const LINE =
  "The GPS said 'you have arrived' in the middle of nowhere, and honestly, it felt like a prophecy.";

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  // Verify what was actually written: re-read and compare byte for byte.
  const written = readFileSync(join(outDir, "entry.txt"), "utf8");
  if (written !== line + "\n") {
    throw new Error("verification failed: entry.txt does not match the line");
  }
  console.log(`wrote ${line.length}-character line to ${join(outDir, "entry.txt")}`);
}

main();
