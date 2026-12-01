// One-Line Tech Roast — entry program (program/v1).
// Writes the single best roast line to /output/entry.txt.
// Gate: UTF-8 text, 1–160 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The roast: an AI assistant's two signature moves — the endless apology
// and the confident hallucination — snapped together. Setup promises a
// routine apology; the twist is that it invented the very meeting it
// missed, and did it in bullet points, the AI's favourite costume.
const ENTRY =
  "My AI assistant apologized for the delay, then invented the meeting it was late to — confidently, in bullet points.";

const outPath = "/output/entry.txt";

// Self-check the gate before writing: the sealed scorer requires UTF-8
// text of 1–160 characters that is not only whitespace, so refuse to
// emit an entry that would fail instead of silently writing a bad one.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim() === "") {
  throw new Error(
    `Entry fails the gate: ${ENTRY.length} chars (must be 1–160, non-blank).`,
  );
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}:`);
console.log(ENTRY);
