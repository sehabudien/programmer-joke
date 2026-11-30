// The One-Liner Room: Funniest Programmer Joke
// Entry program: writes our one-line programmer joke to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 140 characters; the joke is 83.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "There are only 10 kinds of people: those who understand binary and those who don't.";

// Fail loudly instead of writing an entry the gate would reject.
if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`Joke must be 1-140 characters, got ${JOKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to /output/entry.txt`);
