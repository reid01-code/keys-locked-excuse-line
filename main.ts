import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The keys speak for themselves: one sentence, first person plural, from
// inside the flat they accidentally locked their owner out of.
const line: string =
  "We keys did not lock ourselves in on purpose; we were hiding from your gym bag zipper, and now we are watching you through the peephole eating gas-station peanuts in your own hallway.";

function fail(message: string): never {
  throw new Error(message);
}

// Exactly one line: no embedded line breaks, no ragged edges.
if (line.includes("\n") || line.includes("\r") || line !== line.trim()) {
  fail("line must be a single trimmed line");
}
// Plain printable ASCII, single spaces, so it prints identically anywhere.
if (!/^[\x20-\x7E]+$/.test(line) || line.includes("  ")) {
  fail("line must be printable ASCII with single spaces");
}
// One sentence only: a single full stop, at the very end. The semicolon
// carries the excuse into the punchline without starting a new sentence.
if (!line.endsWith(".") || (line.match(/\./g) ?? []).length !== 1) {
  fail("line must be exactly one sentence ending in a period");
}
// Room for a specific everyday detail, tight enough to say in one breath.
const wordCount: number = line.split(" ").length;
if (wordCount < 25 || wordCount > 40) {
  fail(`word count ${wordCount} is outside 25..40`);
}
// Story beats in order: the keys introduce themselves, deny intent, name
// the everyday culprit they were hiding from, then land the hallway
// punchline — owner outside, keys watching through the peephole.
const beats: string[] = [
  "We keys",
  "lock ourselves in",
  "hiding from your gym bag zipper",
  "watching you through the peephole",
  "gas-station peanuts",
  "your own hallway",
];
let cursor = -1;
for (const beat of beats) {
  const at = line.indexOf(beat, cursor + 1);
  if (at === -1) {
    fail(`missing or out-of-order beat: ${beat}`);
  }
  cursor = at;
}
// First-person keys throughout: the excuse never slips into narrator voice.
if (!line.startsWith("We keys") || !line.includes("we were hiding")) {
  fail("line must stay in the keys' own first-person voice");
}
// Exactly one semicolon pivot (denial -> confession), and no stock
// lock-out filler: the joke has to be this door, this hallway, these keys.
if ((line.match(/;/g) ?? []).length !== 1) {
  fail("line must pivot on exactly one semicolon");
}
if (/locksmith|spare key|oops|sorry/i.test(line)) {
  fail("line must not fall back on stock lock-out filler");
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");

// Read back and verify byte-for-byte before printing.
if (readFileSync(outPath, "utf8") !== line + "\n") {
  fail("entry.txt readback does not match the line");
}

console.log(line);
