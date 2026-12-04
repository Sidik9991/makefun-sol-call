# SOL Tomorrow: The Sharpest Call Wins

[![Bounty](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/Sidik9991/makefun-sol-call/rank.svg)](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![Reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/Sidik9991/makefun-sol-call/reward.svg)](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

Entry for the [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/c/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) bounty on make.fun — one short SOL price call for tomorrow (Saturday 5 December 2026), with market thesis and invalidation level, judged pairwise by an AI judge on concreteness, specificity, real driver, checkable invalidation, and clarity.

## The call

> SOL closes Saturday at $65-$68, capped below the $70-$72 resistance it failed to reclaim. Thursday's flush to $62.35 liquidated $46M of longs and cut open interest 6%, so sellers are spent; a daily close below $62.35 proves this wrong.

Title: **SOL $65-$68 Saturday: $62.35 Flush Clears $46M Longs** — 235 chars, two sentences.

## How it works

`main.ts` (Node 22, no dependencies) holds 7 candidate calls as data,
scores each 0–2 on the judge's 5 criteria in priority order with weights
5/4/3/2/1 (concrete prediction+thesis+invalidation / tight range / real
driver / checkable invalidation / clear 1–2 sentences), picks the winner
at runtime, writes `/output/entry.txt`, then re-reads and validates the
gate (UTF-8, 1–300 chars, non-blank, at most two sentences), shrinking
to fit instead of failing. The winner scored 30/30; the best challengers
reached 29 ("Flush Base", "No Reclaim", "Flush-Cleared").

Prices grounded live on 2026-12-04 ~17:15 WIB: SOL ~$66.7 (CoinGecko
$66.72); Thursday 3 Dec low $62.35, close $68.76; ~$46M long
liquidations in 24h, open interest down ~6% (CoinGlass); $70-$72
resistance unreclaimed (Bybit).

Run it:

```sh
node main.ts
```

See [BUILD-STATUS.md](BUILD-STATUS.md) for the scoring table, the Uji verdict, and verification.
