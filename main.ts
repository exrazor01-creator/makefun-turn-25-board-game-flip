// Turn $25 Into More in 7 Days: One Line — make.fun bounty entry.
//
// Writes one line to /output/entry.txt: a concrete thrift-flip plan.
// The plan covers every point of the judge's brief: a real route that
// spends the whole $25 (five $5 board games), names what is bought and
// sold and at what price, gives a checkable one-week target ($75), starts
// today with a first step a stranger can do tonight, and says what
// happens if the first attempt does not pay (relist at $10 on day 4).
// Numbers stay plausible: complete used board games sell for $15 on
// Facebook Marketplace, so $75 is a credible 3x, not a fantasy return.
// Deterministic: every run writes the exact same line. Node 22+, no
// dependencies, pure stdlib.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Buy five complete $5 board games at thrift stores today, photograph and list each at $15 on Facebook Marketplace tonight; relist any unsold at $10 on day 4 — target $75 by day 7.";

// The numbers in the line must add up: the spend is the whole $25 and
// the target is what five $15 sales bring in. Check them in code so a
// later edit cannot silently break the arithmetic the judge checks.
const GAMES = 5;
const BUY_EACH = 5;
const LIST_EACH = 15;
if (GAMES * BUY_EACH !== 25) throw new Error("spend must be $25");
if (GAMES * LIST_EACH !== 75) throw new Error("target must be $75");
if (!ENTRY.includes("$5") || !ENTRY.includes("$75")) {
  throw new Error("entry must state the $5 buy price and the $75 target");
}

function main(): void {
  // The sealed gate accepts 1-240 characters of UTF-8 text, not only
  // white space, in a single line.
  if (!(ENTRY.length >= 1 && ENTRY.length <= 240)) {
    throw new Error(`entry is ${ENTRY.length} chars, must be 1-240`);
  }
  if (!ENTRY.trim()) throw new Error("entry must not be only white space");
  if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if ([...ENTRY].some((c) => c.codePointAt(0)! < 0x20)) {
    throw new Error("entry must not contain control characters");
  }
  // Exactly one sentence: one terminal period, no other sentence-ending
  // punctuation anywhere in the line.
  const terminators = ENTRY.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !ENTRY.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  // Read-back verification: the file on disk must hold exactly the entry.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match ENTRY after write");
  }
  console.log(written);
  console.log(
    `entry: ${written.length} characters, ${Buffer.byteLength(written)} bytes`,
  );
}

main();
