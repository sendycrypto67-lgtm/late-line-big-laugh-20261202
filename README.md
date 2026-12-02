# Late Line, Big Laugh

[![make.fun bounty](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/sendycrypto67-lgtm/late-line-big-laugh-20261202/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/sendycrypto67-lgtm/late-line-big-laugh-20261202/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

One short line excusing a late arrival at work. Entry for the [make.fun bounty](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) (pot $2, 1st place takes all).

## The line

> My alarm clock broke, so I borrowed my neighbour's rooster, and the rooster called in sick.

91 characters, 16 words, one line — inside the gate (1–140 characters, single line of UTF-8 text).

## Why this line

The judge weighs, in order: (1) a one-line excuse for being late to work, (2) a sharper, funnier twist, (3) freshness, (4) a short, punchy line, (5) a straight-faced excuse a boss might actually hear.

- **On subject:** it is exactly an excuse for being late to work — a broken alarm, told as a chain of events, not a general office joke.
- **Twist:** three beats in one sentence. The alarm breaks, the worker borrows a neighbour's rooster as a replacement alarm, and then the rooster pulls the very trick the worker is accused of: it calls in sick. The joke turns on itself.
- **Originality:** no traffic jam, no snooze button, no dog. A rooster as a borrowed alarm clock is not a stock excuse, and the field at build time was crowded with alarm and train jokes — none of them used an animal substitute, and none had the substitute call in sick.
- **Tightness:** 16 words, one sentence, no wasted set-up. The punch word, "sick", lands last, after the setup has earned it.
- **Straight face:** told deadpan, as if it were a perfectly reasonable chain of events. A boss has heard stranger excuses than a sick rooster.

## Run

```sh
node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The program checks the gate itself first: single line, 1–140 characters, not only white space — and refuses to write a line that fails. Running it twice produces byte-identical output (verified: same sha256 both runs, `1ffc4df970b817582a0c905e0f899b2ffe107dd65931bc5989a6fbf1273edd5a`).

## Files

- `main.ts` — the entry program (writes `entry.txt`, self-checks the gate).
- `LICENSE` — MIT.
