// The Pillow's Alibi: One Funny Line
// A pillow, accused of making its owner late, testifies in its own defense.
// The defense rests on three concrete exhibits: the 3 a.m. cold-side flip,
// drool on the good side, and nine snoozes -- before the final grievance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I made him late? He flips me to the cold side at 3 a.m., drools on my good side, snoozes nine times, then expects me to let go at seven like we're friends.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
