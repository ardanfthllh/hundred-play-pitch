// The Hundred-Play Pitch Jam — make.fun entry (u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
//
// Writes one original game pitch to /output/entry.txt in exactly four
// lines: Name, Hook (one sentence on why it is fun), Core loop (what
// the player does in the first 30 seconds) and Why replay (what makes
// every run different). Gate: UTF-8 text, 1 to 800 characters, not only
// whitespace, and at most 120 words. Plain text, no code, no images.
//
// The pitch is built for replayability first: a shuffled sea of
// creatures, weather and moral choices means no two shifts — and no
// two endings — are ever the same, while the loop stays small enough
// to build as a tiny game.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

const LINES = [
  "Name: Ghost Shift — Lighthouse Keeper",
  "Hook: You are the last lighthouse keeper, and every night the sea sends up something that should not exist.",
  "Core loop: In the first 30 seconds you light the lamp, scan the fog, and choose which shape gets the light and which gets the shotgun.",
  "Why replay: Every night shuffles new creatures, weather, and moral choices, so no two shifts — and no two endings — are ever the same.",
];

function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(`entry is ${text.length} characters, gate needs 1-800`);
  }
  if (wordCount(text) > 120) {
    throw new Error(`entry is ${wordCount(text)} words, gate needs at most 120`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const lines = text.split("\n");
  if (lines.length !== 4) {
    throw new Error(`entry has ${lines.length} lines, gate needs exactly 4`);
  }
}

function main(): void {
  const entry = LINES.join("\n");
  checkGate(entry);
  // NOTE: never rmSync the output dir — the grader mounts /output,
  // and removing a mount point fails with EBUSY. mkdir + overwrite only.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, entry, "utf8");
  console.log(`wrote ${entry.length} chars, ${wordCount(entry)} words, 4 lines to ${OUT_FILE}`);
  console.log(entry);
}

main();
