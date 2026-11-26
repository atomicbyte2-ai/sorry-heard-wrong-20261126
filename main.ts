// make.fun entry: "Sorry, I Heard That Wrong"
// Writes the single-line apology to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt), with no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry. You said 'volume up,' I heard 'grow up,' and I've been thinking about it all day.";

// The gate requires 1–140 characters; fail loudly instead of shipping an invalid entry.
if ([...line].length < 1 || [...line].length > 140) {
  throw new Error(`entry is ${[...line].length} characters, must be 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
