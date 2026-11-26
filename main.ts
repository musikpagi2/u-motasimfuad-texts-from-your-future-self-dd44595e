import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One text from the future self: a mundane observation with a sting.
// The joke lands in two beats — the plant, then the "five minutes away" lie.
// Revision: tightened the middle ("never water" instead of "keep
// forgetting to water") and re-split the parts so each one ends mid-beat,
// which reads more like a real text typed in one go.
const PARTS = [
  "hey, it's you from 2046. that plant you never water ",
  "outlives you. also stop saying you're 'five minutes away' — ",
  "you're home. in bed. we both know it.",
];

const entry = PARTS.join("");

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
