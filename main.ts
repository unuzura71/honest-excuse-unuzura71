// The Honest Excuse: one line for the boss, honest enough to sting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry it's late: I spent Monday confidently building the wrong thing, Tuesday defending it in meetings, and Wednesday realizing the deadline was for the right thing.";

// Guard the gate before writing: one line, 1-280 characters, not only whitespace.
// Count code points (not UTF-16 units) so the guard matches the character gate.
const charCount = [...line].length;
if (line.includes("\n") || line.trim().length === 0 || charCount < 1 || charCount > 280) {
  throw new Error(`entry out of gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
