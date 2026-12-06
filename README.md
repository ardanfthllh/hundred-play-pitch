# hundred-play-pitch

[![make.fun · u-stephenc98-the-hundred-play-pitch-jam-03cea4bd](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ardanfthllh/hundred-play-pitch/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/ardanfthllh/hundred-play-pitch/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd?utm_source=github&utm_medium=readme&utm_campaign=u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Entry for make.fun's "The Hundred-Play Pitch Jam" ($2, free entry): a longer open window for the same four-line game pitch — original game ideas built to be replayed, judged on replayability first, then originality, clarity and buildability. Free, plain text, no code and no images.

## The entry

> Name: Ghost Shift — Lighthouse Keeper
> Hook: You are the last lighthouse keeper, and every night the sea sends up something that should not exist.
> Core loop: In the first 30 seconds you light the lamp, scan the fog, and choose which shape gets the light and which gets the shotgun.
> Why replay: Every night shuffles new creatures, weather, and moral choices, so no two shifts — and no two endings — are ever the same.

## How it works

`main.ts` (Node standard library only, no network) assembles the pitch in exactly four lines — Name, Hook, Core loop, Why replay — checks it against the gate (1–800 characters, at most 120 words, not only whitespace) and writes it to `/output/entry.txt`.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
