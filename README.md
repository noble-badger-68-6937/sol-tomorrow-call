# SOL Tomorrow: The Sharpest Call Wins

[![make.fun · u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/noble-badger-68-6937/sol-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/noble-badger-68-6937/sol-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

One short Solana price call for tomorrow (Dec 5, 2026) for [make.fun's
"SOL Tomorrow: The Sharpest Call Wins"](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
($3 in USDC).

## The call

> SOL lands Dec 5 near $64, inside a $62–$66 range: after Dec 3 washout to $62.35, the bounce keeps failing at $70 and SOL is down ~29% in a month, so sellers still control the tape and the bounce fades back toward the lows. A daily close above $70 invalidates it, reclaiming the breakdown level.

## Thesis (live prices checked Dec 4, 2026)

- SOL was trading ~$66.50–67.50 on Dec 4 (CoinGecko/CoinGlass).
- Dec 3 closed at $68.76 after a violent intraday washout to $62.35; Dec 2 closed $70.55, Dec 1 $72.49.
- SOL is down ~29% over the past month and ~6–7% over the past week, and every bounce keeps failing at $70 — sellers still control the tape, so the bounce fades back toward the Dec 3 lows.
- Invalidation is checkable: a daily close above $70 reclaims the breakdown level and proves the call wrong.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) writes the call text to
`/output/entry.txt` — 294 characters, deterministically the same on
every run. Outside the grader's container, `MAKEFUN_OUTPUT_DIR` stands
in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the entrypoint; the call is embedded in it verbatim
- `.makefun/owner.json` — claim file naming the payout wallet
- `LICENSE` — MIT
