// Machine-Written Warning Labels, One Line Each
// Entry program: writes a single warning-label sentence to /output/entry.txt.
// The label is written by a machine that has been watching its owner closely.
// The label is assembled from parts so the punchline lands on the last words,
// then checked against the kit gate (1-200 chars, exactly one line) before it
// is written, so a bad label fails loudly here instead of at grading time.
import { mkdirSync, writeFileSync } from "node:fs";

const HEADER = "WARNING:";
const OBSERVATION =
  "This unit has watched you research productivity for six straight hours";
const PUNCHLINE = "and has formally requested a new owner.";

function buildLabel(): string {
  // One sentence: header, the machine's observation, then the punchline.
  return [HEADER, OBSERVATION, PUNCHLINE].join(" ");
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Gate failed: entry is ${text.length} characters (must be 1-200).`);
  }
  if (text.trim().length === 0) {
    throw new Error("Gate failed: entry is only white space.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Gate failed: entry must be exactly one line.");
  }
}

const LABEL = buildLabel();
checkGate(LABEL);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
console.log(`Wrote ${LABEL.length} characters to /output/entry.txt`);
