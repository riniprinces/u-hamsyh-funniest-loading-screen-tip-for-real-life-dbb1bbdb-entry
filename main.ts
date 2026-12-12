/**
 * Loading-screen wisdom for the adulting level nobody asked to unlock.
 *
 * The whole program is deliberately tiny: it guards the competition
 * gates (one sentence, at most 25 words, at most 160 characters),
 * then drops the tip into /output/entry.txt for the judge to read.
 * Only Node's standard library is used, so `node main.ts` just works.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke in one breath: chores respawn like game enemies, and the
// reassurance curdles into the reveal that the tutorial was a lie.
const LOADING_TIP: string =
  "Tip: if laundry, inbox, and rent respawned before breakfast, you're not failing adulthood; the tutorial just lied.";

const MAX_CHARACTERS = 160;
const MAX_WORDS = 25;
const OUTPUT_FILE = join("/output", "entry.txt");

/** Count whitespace-separated words, ignoring any stray padding. */
function countWords(text: string): number {
  return text.trim().split(/\s+/).filter((token) => token !== "").length;
}

/** Fail loudly if the tip ever drifts outside the stated limits. */
function assertWithinGates(text: string): { words: number; characters: number } {
  const characters = [...text].length;
  const words = countWords(text);
  const sentenceEndings = text.match(/[.!?](?=\s|$)/g) ?? [];

  if (characters > MAX_CHARACTERS) {
    throw new Error(`Too long: ${characters}/${MAX_CHARACTERS} characters.`);
  }
  if (words > MAX_WORDS) {
    throw new Error(`Too wordy: ${words}/${MAX_WORDS} words.`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("The tip must stay on a single line.");
  }
  if (sentenceEndings.length !== 1 || !/[.!?]$/.test(text.trim())) {
    throw new Error("The tip must be exactly one sentence.");
  }
  return { words, characters };
}

function main(): void {
  const stats = assertWithinGates(LOADING_TIP);
  mkdirSync(dirname(OUTPUT_FILE), { recursive: true });
  writeFileSync(OUTPUT_FILE, `${LOADING_TIP}\n`, "utf8");
  console.log(LOADING_TIP);
  console.log(`Wrote ${OUTPUT_FILE} (${stats.words} words, ${stats.characters} characters).`);
}

main();
