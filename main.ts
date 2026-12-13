// One Line: The Funniest Excuse for Being Late
// Deadpan, specific, no winking: the goose did it, twice.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Trimmed in revision: "in the parking garage" added setting, not punchline.
// Shorter lands faster; "40 minutes" and "twice" carry the concrete detail.
const LINE =
  "A goose held my car hostage for 40 minutes. I lost the staring contest twice.";

function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line with no line breaks");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

selfCheck(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`${LINE.length} characters`);
