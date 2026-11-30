import { mkdirSync, writeFileSync } from "node:fs";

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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${chars.length} characters)`);
