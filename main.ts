import { mkdirSync, writeFileSync } from "node:fs";

// The gate checks /output/entry.txt is 1-140 UTF-8 chars, not only whitespace:
// one line, no trailing newline, so the file holds exactly the excuse.
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

const line =
  "Sorry I'm late — the bus driver skipped my stop because I was reading and he thought I looked too peaceful to disturb.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, line, "utf8");
