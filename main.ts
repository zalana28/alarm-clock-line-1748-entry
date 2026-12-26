// One Line You Say to Your Alarm Clock
//
// The bargain in the line, piece by piece:
//   "Nine more minutes" is the real snooze interval, so the plea
//   sounds like every morning anyone has actually lived.
//   "then I rise like I planned this all along" is the lie the
//   sleeper tells to save face in front of a machine.
//   "you saw nothing, I was never horizontal" turns the clock into
//   a witness being sworn to secrecy, which is the joke's turn:
//   the alarm is not being obeyed, it is being bribed.
//
// The program keeps the promise the brief makes: exactly one line,
// plain ASCII so any judge renders it the same, comfortably inside
// the 160-character cap, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const spokenLine =
  "Nine more minutes, then I rise like I planned this all along - you saw nothing, I was never horizontal.";

const LIMIT = 160;

if (spokenLine.length < 1 || spokenLine.length > LIMIT) {
  throw new Error(`line must be 1-${LIMIT} characters, got ${spokenLine.length}`);
}
if (spokenLine.includes("\n") || spokenLine.includes("\r")) {
  throw new Error("line must not contain a newline");
}
if (!/^[\x20-\x7e]+$/.test(spokenLine)) {
  throw new Error("line must be plain printable ASCII");
}

const target = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, spokenLine + "\n", "utf8");
console.log(spokenLine);
console.log(`(${spokenLine.length}/${LIMIT} characters -> ${target})`);
