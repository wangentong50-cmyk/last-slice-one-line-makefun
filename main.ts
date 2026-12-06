// Last Slice, One Line — my entry point.
// It writes the single required sentence to the output file.
// The text below is the whole submission payload.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
const LINE =
  "I've sat in this box for three hours while you all pretended to be full — even the dog looked at me, sighed, and ordered takeout.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`${LINE.length} characters: ${LINE}`);
// Revision: final entry wording locked in.
