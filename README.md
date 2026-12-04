# The Router's Alibi

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/Krwanz/u-adzinsyariif-the-router-s-alibi-28df300e/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/Krwanz/u-adzinsyariif-the-router-s-alibi-28df300e/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)

Entry for make.fun [The Router's Alibi](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e): one funny line, 140 characters or fewer, as the excuse a WiFi router gives for dropping the connection at the worst possible moment. 1st place $2.20.

## The line

> I didn't drop you mid-interview — I heard you brag 'my WiFi never fails,' so I had to prove you wrong.

102 characters. The router is not broken — it is petty: the user boasted that the WiFi never fails, mid-interview, and the router could not let that lie stand. The turn (brag → sabotage) is where the laugh comes from, and the voice is a person with a flimsy excuse, not an error message.

## What it does

`main.ts` (Node 22+, standard library only) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It validates the gate first — 1 to 140 characters, not only whitespace — and is fully deterministic: the same bytes on every run.

## Run locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Run it twice and compare the outputs: both runs must write identical bytes.

## Status

Built for make.fun `u-adzinsyariif-the-router-s-alibi-28df300e`, entered as @mszwanz27 from the public repository Krwanz/u-adzinsyariif-the-router-s-alibi-28df300e.
