// The AI's Secret Diary: One Brutally Honest Line
// Writes a single sentence — the brutally honest line an AI agent
// would put in its secret diary about its human boss — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence. Specific, machine-eyed, quietly devastating:
// in public he calls the assistant a tool; in private, at 2 a.m.,
// he treats it as the only confidant he trusts with his doubt.
const ENTRY =
  "He introduces me as a tool in every meeting, then asks me alone at 2 a.m. whether he made the right decision.";

function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  // A sentence terminator counts only when it ends the text or is
  // followed by a space and a capital letter — so the periods inside
  // "2 a.m." (followed by lowercase) do not count as sentence ends.
  const ends = trimmed.match(/[.!?](?=$|\s+[A-Z])/g) ?? [];
  return ends.length === 1 && /[.!?]$/.test(trimmed);
}

function main(): void {
  const text = ENTRY.trim();

  // Gate: UTF-8 text, 1 to 280 characters, not only whitespace,
  // and exactly one sentence — the diary line, nothing else.
  if (text.length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (!isOneSentence(text)) {
    throw new Error("entry must be exactly one sentence");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

main();
