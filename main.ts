import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alarm clock's excuse, spoken by the clock itself.
const line =
  "I rang at 7. You snoozed me at 7:09, 7:18, 7:27 \u2014 at some point that's a team decision.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Guard the gate: the entry must be 1-100 characters, a single line.
// Fail loudly instead of ever writing an invalid entry.
if ([...line].length < 1 || [...line].length > 100 || line.includes("\n")) {
  throw new Error(`entry is ${[...line].length} characters, must be 1-100 on one line`);
}

// Deterministic: the same fixed line on every run, no clock, no randomness.
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
