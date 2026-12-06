// Entry for make.fun: "The Excuse You Blurt Out After Wiping Production"
// Writes one line (the excuse blurted right after deleting production)
// to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Relax \u2014 the replica will save us. That is its whole job. ...It already did. It replicated the delete.";

// Gate: the entry must be 1-140 characters and not whitespace-only.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-140 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
