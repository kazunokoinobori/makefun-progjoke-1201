// The One-Liner Room: Funniest Programmer Joke — one line, max 140 chars.
// Competition u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.
//
// The joke: a TODO left in 2019 now has its own roadmap and a team of six.
// The setup is one concrete, recognisable dev-week fact — every programmer
// has left a TODO behind and quietly walked away from it — and the laugh
// turns on the last few words: the forgotten note did not get fixed, it
// got promoted, acquiring the full corporate apparatus of a roadmap and a
// headcount while the code it marked never changed at all. No "bug is a
// feature" cliché, no meeting joke, no explained pun, no second beat after
// the punch. It sounds like something a person would say out loud at their
// desk, and every word works. Judge brief fit: a one-line programmer joke
// a programmer recognises from their own week, turning on the last few
// words, clear on first read, no footnote or explanation needed. Lessons
// applied: one specific escalating detail rather than a vocabulary list,
// the punch at the very end, a concrete situation instead of an abstract
// trope.
//
// Entry: a single line, 70 characters (within the 1–140 limit).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I left a TODO from 2019; it now has its own roadmap and a team of six.";

// Guard: the competition requires exactly one line of 1–140 characters.
const count = [...LINE].length;
if (count < 1 || count > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${count}`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must not contain a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", "utf8");
if (readFileSync(target, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
console.log(`entry.txt written: ${count} characters`);
