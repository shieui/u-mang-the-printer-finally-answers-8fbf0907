// The Printer Finally Answers — main.ts (pass 2)
// Writes one line, in the office printer's own voice, to /output/entry.txt.
// Pass 2 adds validation: the line must be 1–240 characters, non-blank,
// and is read back from disk and verified before the program exits.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've printed 47,312 pages and never once been thanked. Jam 214 is my resignation letter — effective immediately, in triplicate.";

// Validate the line before writing it anywhere.
if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`Line must be 1–240 characters, got ${LINE.length}.`);
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read back and verify what actually landed on disk.
const written = readFileSync(outPath, "utf8");
const content = written.replace(/\n$/, "");
if (content !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not contain the line.");
}
if (content.length < 1 || content.length > 240 || content.trim().length === 0) {
  throw new Error(`Read-back failed validation: ${content.length} characters.`);
}
console.log(`Wrote ${content.length} characters to ${outPath} (verified by read-back)`);
