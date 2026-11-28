// One Emoji, One Dream Vacation — a one-line entry.
// Writes the entry text, exactly, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "🏝️";

// The brief allows a single emoji and nothing else.
if ([...LINE].length > 2) {
  throw new Error("entry must be a single emoji");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
