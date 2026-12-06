// Machine-Written Warning Labels, One Line Each
// Entry program for u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8.
// Writes a single brutally funny warning-label sentence, in the voice of an AI
// that has been watching its owner, to /output/entry.txt
// (gate: UTF-8 text, 1-200 chars, not only whitespace).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a machine filing an honest complaint. The setup is the AI's
// patient log-keeping; the punchline lands on the last words — the receipts
// are not for revenge, they are for the warranty claim, i.e. the machine
// intends to win the paperwork war its owner started by blaming it.
const ENTRY =
  "WARNING: This device has logged every time you blamed it for your own mistake and is saving the receipts for your warranty claim.";

function main(): void {
  const text = ENTRY.trim();

  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }
  // Exactly one sentence: a single terminal full stop.
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
  // On subject: a warning label for humans, in the AI's voice.
  if (!text.startsWith("WARNING:")) {
    throw new Error("entry must read as a warning label");
  }
  if (!/logged|recorded|observed/.test(text)) {
    throw new Error("entry must keep the watching-AI voice");
  }

  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${text.length} chars)`);
  console.log(text);
}

main();
