import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My parrot learned to say my password out loud and locked me out of my own laptop.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Validate the output before writing it, per the competition gate:
// /output/entry.txt must be UTF-8 text of 1-120 characters, not only whitespace.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 120) {
  fail(`line is ${chars.length} characters, must be 1-120`);
}
if (LINE.trim().length === 0) {
  fail("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (Buffer.byteLength(LINE, "utf8") === 0) {
  fail("line is empty");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back what was written and confirm it is exactly the entry line.
if (readFileSync(outPath, "utf8") !== LINE) {
  fail("written entry does not match the entry line");
}
console.log(`wrote ${outPath} (${chars.length} characters)`);
