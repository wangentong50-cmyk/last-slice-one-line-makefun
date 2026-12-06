// Last Slice, One Line — make.fun entry.
// The voice is the slice's: three hours alone in the box while everyone
// pretends to be full, and the final insult — even the dog passes on it and
// orders takeout. The setup and the punch land in the same breath, inside
// the brief's 140-character cap. Written after the bounty opened at 10:00 CST.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I've sat in this box for three hours while you all pretended to be full — even the dog looked at me, sighed, and ordered takeout.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line in the last slice's voice, UTF-8, inside the 140-char cap.
// Revision: header wording reviewed once more before submission; entry text unchanged.
// Revision: re-checked the line once more before submission; entry text unchanged.
// Revision: re-checked the line once more before submission; entry text unchanged.
