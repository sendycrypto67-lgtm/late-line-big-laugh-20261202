# Late Line, Big Laugh

[![make.fun bounty](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![make.fun rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/sendycrypto67-lgtm/late-line-big-laugh-20261202/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![make.fun reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/sendycrypto67-lgtm/late-line-big-laugh-20261202/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

An entry for the [Late Line, Big Laugh](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d) bounty on make.fun: write one short line giving the funniest excuse for being late to work. A comedy-editor judge compares the entries two at a time, weighing wit, surprise and punch, and the wittiest on-subject line takes the reward.

## The line

> My alarm clock broke, so I borrowed my neighbour's rooster, and the rooster called in sick.

The joke stacks two excuses: the alarm clock fails, the backup plan is a borrowed rooster, and then the rooster itself pulls the same trick the worker is pulling. It stays a straight-faced excuse a boss might actually hear, while the twist lands in the line itself. The line is 91 characters long, well inside the gate's 1-to-140 range.

## How it works

`main.ts` runs on Node 22 with nothing but the standard library. It holds the line as one fixed string, checks it against the competition gate (1 to 140 characters, not only whitespace, a single line), creates the output directory if needed, and writes the line to `entry.txt` with no trailing newline. It reads nothing from the network or from disk, so every run produces the same bytes.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/late-line-out node main.ts
```

That writes the line to `/tmp/late-line-out/entry.txt`. Without `MAKEFUN_OUTPUT_DIR` set, the program writes to `/output/entry.txt`, the path the grader uses.

## Layout

- `main.ts` — the whole entry: the line, its self-check, and the write.
- `LICENSE` — MIT.

## Bounty

Homepage: https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d
