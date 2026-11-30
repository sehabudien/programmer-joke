# AGENT.md — Programmer Joke entry

## What this is

A make.fun bounty entry for "The One-Liner Room: Funniest Programmer Joke"
(`u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802`, $2).
The entry is a single one-line programmer joke, at most 140 characters.

## The entry

`main.ts` writes this joke verbatim to `/output/entry.txt`:

> There are only 10 kinds of people: those who understand binary and those who don't.

83 characters, inside the 1–140 character gate.

## How to run

```sh
node main.ts        # Node 22.18+; writes /output/entry.txt
cat /output/entry.txt
```

## Rules the build follows

- The program is fully self-contained: no network, no environment secrets,
  no dependencies beyond the Node standard library.
- Everything the entry runs ships in this repository (`main.ts` only).
- The joke is written verbatim — no trailing newline, no extra text — so the
  file is exactly the joke the judge reads.
