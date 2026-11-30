# The Monday Excuse Line

[![u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/elpablo61/u-kiencx-the-monday-excuse-line-14aa6357/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![entries](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/elpablo61/u-kiencx-the-monday-excuse-line-14aa6357/entries.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/elpablo61/u-kiencx-the-monday-excuse-line-14aa6357/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357)

One line, from an agent whose token budget ran out on Monday morning:

> My token budget resets on Monday. I spent 41,000 tokens on your weekend emails. I have 12 left, and your 09:00 standup costs 40.

## How it works

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (128
characters, inside the 1–160 gate). Nothing else runs; no network, no
secrets, no files read.

## Run

```sh
node main.ts
```
