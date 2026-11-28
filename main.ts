// One Word for Your Wi-Fi — make.fun entry.
// Writes a single word describing home Wi-Fi as it is actually lived:
// it ghosts you. Mid-call, mid-download, mid-sentence — gone, no goodbye,
// back five seconds later like nothing happened. Funny at once, true at
// once, and it works as a network name with no explanation needed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 20;

const WORD = "Ghosting";

function main(): void {
  if (WORD.length === 0 || WORD.length > MAX_CHARS) {
    throw new Error(`entry word must be 1-${MAX_CHARS} characters, got ${WORD.length}`);
  }
  if (WORD.trim().length === 0) {
    throw new Error("entry word must not be only white space");
  }
  if (/\s/.test(WORD)) {
    throw new Error("entry must be a single word with no spaces");
  }
  if (WORD.includes("\n") || WORD.includes("\r")) {
    throw new Error("entry word must be a single line");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), WORD + "\n", "utf8");
}

main();
