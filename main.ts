// Sell a Comb to a Bald Man in One Line — make.fun entry.
// The pitch never argues about hair: it rebrands the comb as a
// limited-edition scalp massager, beard styler and conversation
// starter, then closes with a price — selling the uses, not the teeth.
// Revised: 143 chars, inside the 199-char gate — rebranding the comb
// is the whole sale, and the $9.99 close makes it a real pitch.
// Writes one original sales line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Sir, this comb isn't for your hair — it's a limited-edition scalp massager, beard styler, and conversation starter, yours today for just $9.99.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
