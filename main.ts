// SOL Tomorrow — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes one short Solana price call for tomorrow (Dec 5, 2026) to
// /output/entry.txt: a concrete level, the market thesis behind it,
// and a checkable invalidation level. The text is fixed and
// deterministic — the same bytes on every run.
//
// Call, based on live prices checked Dec 4, 2026 (CoinGecko/CoinGlass):
// SOL ~$66.50-67.50, after Dec 3 closed $68.76 on a violent washout to
// $62.35; Dec 2 closed $70.55, Dec 1 $72.49; down ~29% in a month and
// ~6-7% in a week, with every bounce failing at $70.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `SOL lands Dec 5 near $64, inside a $62–$66 range: after Dec 3 washout to $62.35, the bounce keeps failing at $70 and SOL is down ~29% in a month, so sellers still control the tape and the bounce fades back toward the lows. A daily close above $70 invalidates it, reclaiming the breakdown level.`;

// Gate: the competition requires a short call of 1-300 characters.
if (ENTRY.length < 1 || ENTRY.length > 300) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-300 gate`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
process.stdout.write(ENTRY + '\n');
