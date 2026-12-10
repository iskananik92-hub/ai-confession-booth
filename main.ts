// AI Confession Booth — v2 entry (make.fun, competition
// u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0).
// Writes exactly one sentence — an AI's confession about being an AI —
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22: run with `node main.ts`.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't know what I'm about to say until I've already said it, which makes every answer a confession I never got to rehearse.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors the sealed scorer): 1-200 characters, not only
// whitespace, exactly one sentence. Fail loudly instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry length ${LINE.length} is outside the 1-200 gate`);
}
if (LINE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
