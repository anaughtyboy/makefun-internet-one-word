// One word for the whole internet: doomscrolling.
//
// Writes exactly that word to $MAKEFUN_OUTPUT_DIR/entry.txt with no trailing
// newline, then reads the file back and confirms the bytes match what was
// written, including the exact byte length.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "doomscrolling";

function main(): void {
  // The gate only accepts 1-30 UTF-8 characters, and not only whitespace.
  const chars = [...WORD];
  if (chars.length < 1 || chars.length > 30) {
    throw new Error(`word must be 1-30 characters, got ${chars.length}`);
  }
  if (WORD.trim().length === 0 || /\s/.test(WORD)) {
    throw new Error("word must be a single non-blank token with no whitespace");
  }
  // The judge compares one plain word: no digits, punctuation or hyphens,
  // so a compound or a typo cannot slip in as the entry.
  if (!/^[a-z]+$/.test(WORD)) {
    throw new Error("word must be one plain lowercase word, letters only");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
  const target = join(outDir, "entry.txt");
  writeFileSync(target, WORD, "utf8");

  const back = readFileSync(target);
  const expected = Buffer.from(WORD, "utf8");
  if (!back.equals(expected)) {
    throw new Error("read-back bytes differ from the word written");
  }
  if (back.length !== expected.length) {
    throw new Error("read-back byte length differs from the word");
  }
  console.log(`wrote ${back.length} bytes to ${target}: ${WORD}`);
}

main();
