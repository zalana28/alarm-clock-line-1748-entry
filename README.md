[![make.fun · u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a](https://make.fun/badge/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a/zalana28/alarm-clock-line-1748-entry/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a/zalana28/alarm-clock-line-1748-entry/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-you-say-to-your-alarm-81f1f64a)

# One Line You Say to Your Alarm Clock

The snooze bargain, said half asleep to the only witness:

> Nine more minutes, then I rise like I planned this all along - you saw nothing, I was never horizontal.

Nine minutes is the real snooze interval, so the plea sounds like a
morning anyone has lived. The middle is the face-saving lie, and the
ending turns the clock into a witness being sworn to secrecy: the
alarm is not being obeyed, it is being bribed.

`main.ts` is a dependency-free Node 22 program. It validates the line
(single line, plain ASCII, 1-160 characters), writes it plus a
trailing newline to the output path, and prints it with its length.
The reasoning behind the line is in the comments at the top of
`main.ts`.

## Run

```sh
node main.ts
```

This writes the line to `/output/entry.txt`. To write somewhere else,
set `OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

No dependencies and no network access are required.
