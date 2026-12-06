// u-stephenc98-the-hundred-play-pitch-jam-03cea4bd:
// "The Hundred-Play Pitch Jam".
//
// The entry is a four-line pitch for an original game, "Rulebreaker
// Acres": a farming game where the rules of the farm are rewritten
// every morning, so the crop you mastered yesterday betrays you
// today. The replay hook is concrete and picturable — each dawn deals
// a new rule card that rewrites one law of the world (gravity,
// seasons, even which way time flows), and the farm, the tools and
// the high score reset around it, so no two mornings play alike and
// yesterday's best trick is today's trap. The first 30 seconds are
// vivid (read the rule card, plant one seed, watch it grow sideways),
// the scope is small (one farm, one rule card a day), and the twist
// is a concrete mechanic, not a generic genre label.
//
// Verified: exactly 4 lines, 88 words, 495 characters (496 with the
// trailing newline) — inside the 120-word / 800-character caps.
//
// The program writes that pitch to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the pitch to
// stdout. No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = [
  "Rulebreaker Acres",
  "A farming game where the rules of the farm are rewritten every morning, so the crop you mastered yesterday betrays you today.",
  "In the first 30 seconds you read today's rule card, plant one seed, and watch it grow sideways, backwards, or into something else entirely.",
  "Each dawn deals a new rule — gravity, seasons, even which way time flows — and your farm, your tools and your high score reset around it, so no two mornings play alike and yesterday's best trick is today's trap.",
].join("\n");

// Guard: the gate rejects entries over 800 characters / 120 words, and
// the brief wants exactly four lines, so fail loudly here rather than
// shipping an invalid entry.
const words = TEXT.trim().split(/\s+/).length;
if (TEXT.length > 800 || words > 120 || TEXT.split("\n").length !== 4) {
  throw new Error(
    `entry must be exactly 4 lines, <=120 words, <=800 chars; got ${TEXT.split("\n").length} lines, ${words} words, ${TEXT.length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT + "\n");
// Verify the artifact on disk round-trips byte-for-byte: a silent
// partial write would otherwise ship an entry the gate rejects.
const written = readFileSync(outPath, "utf8");
if (written !== TEXT + "\n") {
  throw new Error(
    `entry.txt on disk does not match the pitch (${written.length} chars written, expected ${TEXT.length + 1})`,
  );
}
console.log("wrote entry.txt");
console.log(TEXT);
