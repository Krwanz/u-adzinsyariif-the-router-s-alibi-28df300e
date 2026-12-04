// The Router's Alibi — make.fun u-adzinsyariif-the-router-s-alibi-28df300e
// Writes one funny line, in the WiFi router's own voice, to entry.txt.
// Deterministic: the same bytes on every run. Node 22+, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't drop you mid-interview — I heard you brag 'my WiFi never fails,' so I had to prove you wrong.";

// Gate check, mirroring RULES.txt: 1–140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
