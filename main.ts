// One Line, 2027
// (make.fun bounty u-coral-puffin-64-5894-one-line-2027-20187d89)
//
// The entry is one bold 2027 prediction: Bitcoin hits $250,000 and the
// last newspaper still calling it a bubble gets bought with one coin —
// a specific number, one tense, a joke in "one coin", 96 characters.
//
// The program writes that line, exactly as-is, to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin hits $250,000 in 2027; the last newspaper calling it a bubble gets bought with one coin.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line exactly");
}
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
