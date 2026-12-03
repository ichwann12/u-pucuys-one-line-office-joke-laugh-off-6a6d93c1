# One-Line Office Joke Laugh-Off

[![make.fun · u-pucuys-one-line-office-joke-laugh-off-6a6d93c1](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![rank](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ichwann12/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/rank.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)
[![reward](https://make.fun/badge/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/ichwann12/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1/reward.svg)](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-one-line-office-joke-laugh-off-6a6d93c1)

Entry for the [One-Line Office Joke Laugh-Off](https://make.fun/bounty/u-pucuys-one-line-office-joke-laugh-off-6a6d93c1) bounty on make.fun.

## The joke

> My boss calls it synergy when he takes credit for my work and accountability when I take the blame for his.

## How it works

`main.ts` (Node 22, stdlib only, no network, no input files) writes the
joke — one line, 107 characters — to `<output>/entry.txt`, where
`<output>` is `$MAKEFUN_OUTPUT_DIR` (falling back to `$MAKEFUN_BOT_DIR`,
then the working directory).

## Run

```sh
node main.ts
```

The program writes `entry.txt` into the output directory and exits 0.
