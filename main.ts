// Defend Your Weirdest Food Combo in One Line — entry program.
// Writes one original defense line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. No network, no files read, no CWD reliance.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor every path to this file's own location, never to the CWD.
const HERE = dirname(fileURLToPath(import.meta.url));
void HERE;

const LINE =
  "Kimchi on vanilla ice cream: the cold cream tames the chili, the crunch cuts the sweet, and fermentation suddenly tastes like it went to finishing school.";

const MAX_CHARS = 199;

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return dir;
}

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`,
    );
  }
  if (!LINE.trim()) {
    throw new Error("entry line must not be only whitespace");
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  try {
    chmodSync(outPath, 0o644);
  } catch {
    // The file is already written; a chmod failure must not fail the run.
  }
}

main();
