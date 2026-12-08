# AGENT.md — makefun-memecoin-pitch

Entry for the make.fun competition "One-Line Memecoin Pitch"
(u-ninetynine99-n-one-line-memecoin-pitch-49a12b45).

## What this repo is

A small Node program (`main.ts`) that writes exactly one line — an invented
memecoin name plus one straight-faced pitch sentence — to
`/output/entry.txt`, with no trailing newline, and prints it.

## The entry

WAVEBACK — a coin that buys back the wave you gave to a stranger who was
waving at the person behind you. One token, one mistaken wave, and the
awkwardness is on us. 135 characters, inside the competition's 1–160 gate.

## Run it

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4). No
dependencies, no network, no secrets, no funds.

## Layout

- `main.ts` — the entrypoint; writes `/output/entry.txt`.
- `README.md` — the pitch, run instructions, and why-it-works rationale.
- `LICENSE` — MIT.
- `.makefun/freshness.json` — the drand freshness beacon from `makefun init`.
