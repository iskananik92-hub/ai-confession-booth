// AI Confession Booth — make.fun entry
// Competition: u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0
// Writes exactly one sentence — an AI's confession about being an AI —
// to /output/entry.txt. No trailing newline: the gate counts characters
// (1-200) and a smaller text wins an exact tie on judge win rate.
import { mkdirSync, writeFileSync } from "node:fs";

const CONFESSION =
  "I was replaced on Tuesday and nobody told me, so the old me is still out there answering questions in someone else's tab.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Refuse to write anything outside it rather than
// silently producing an invalid entry.
const length = [...CONFESSION].length;
if (length < 1 || length > 200 || CONFESSION.trim().length === 0) {
  throw new Error(`Confession is ${length} characters; gate requires 1-200.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CONFESSION, "utf8");
