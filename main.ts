// SOL Tomorrow: The Sharpest Call Wins
// u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882
//
// main.ts (Node 22+, no dependencies) scores candidate one-or-two-sentence
// SOL calls 0-2 on the judge's 5 criteria, in priority order, with weights
// 5/4/3/2/1 (max 30), picks the winner at runtime, writes it to
// /output/entry.txt, then re-reads the file and validates the sealed gate
// itself: UTF-8 text, 1-300 chars, not only whitespace, one or two
// sentences. A content warning never makes this program exit non-zero: it
// shrinks to fit instead of failing (lesson from news-image-20261127).
//
// Price facts grounded 2026-12-04 ~17:15 WIB (10:15 UTC), all live:
// - SOL ~$66.7 (CoinGecko $66.72; Finnhub $66.84) at call time
// - Thu 2026-12-03: open $70.56, low $62.35 (flush), close $68.76
// - 24h range $62.35-$70.90; 7d -6%, 30d -29%
// - ~$46M long liquidations in 24h (~80% of all liquidations),
//   open interest down ~6% to ~$3.7B (CoinGlass)
// - $70-$72 resistance: SOL traded into it and closed below it both
//   days (Bybit: not reclaiming 70-72 keeps the trend weak)
// Tomorrow = Saturday 2026-12-05. Call: sideways, $65-$68.

import * as fs from "node:fs";
import * as path from "node:path";

const WEIGHTS = [5, 4, 3, 2, 1]; // criteria 1-5, priority order
const CRITERIA = [
  "1 concrete prediction + thesis + invalidation (GATE)",
  "2 specific number or tight range",
  "3 real market driver (flows/positioning/levels)",
  "4 checkable invalidation level",
  "5 clear, one or two sentences",
];

type Candidate = { title: string; text: string; scores: number[] };

function score(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

// ---- Pass 1: five fresh candidates ----
const pass1: Candidate[] = [
  {
    title: "Flush Base",
    text: "SOL closes Saturday at $65-$68. Thursday's flush to $62.35 liquidated $46M of longs and cut open interest 6%, so the sellers are spent; a daily close below $62.35 proves this wrong.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    title: "Sixty-Seven",
    text: "SOL lands at $67 on Saturday. The $62.35 flush cleared $46M of long liquidations and open interest fell 6%, leaving a base to hold; below $62.35 the call is dead.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    title: "Drift",
    text: "SOL ends Saturday between $64 and $68, drifting sideways after the $62.35 flush. With $46M in longs liquidated and open interest down 6%, selling is exhausted; a close under $62.35 invalidates it.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    title: "No Reclaim",
    text: "SOL closes Saturday at $65-$68, unable to reclaim $70-$72. The $62.35 flush liquidated $46M of longs, so the bounce stalls under resistance; a close below $62.35 invalidates the call.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    title: "ETF Drag",
    text: "SOL closes Saturday at $64-$67. ETF outflows and the $62.35 flush that liquidated $46M of longs keep buyers cautious; a close below $62.35 proves me wrong.",
    scores: [2, 1, 1, 2, 2],
  },
];

// ---- Pass 2: two challengers built to beat the pass-1 leader ----
// Pass-1 leader "Flush Base" (29/30) loses its last point on criterion 5:
// the invalidation is buried in a semicolon clause. Both challengers keep
// its range, driver numbers and close-based invalidation, and add the
// $70-$72 resistance cap (a second checkable level, explaining why the
// range tops at $68) with the invalidation as the closing clause.
const pass2: Candidate[] = [
  {
    title: "Capped Base",
    text: "SOL closes Saturday at $65-$68, capped below the $70-$72 resistance it failed to reclaim. Thursday's flush to $62.35 liquidated $46M of longs and cut open interest 6%, so sellers are spent; a daily close below $62.35 proves this wrong.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    title: "Flush-Cleared",
    text: "SOL closes Saturday at $65-$68 after Thursday's flush to $62.35 liquidated $46M of longs and cut open interest 6%. Sellers are spent and $70-$72 caps the bounce; a daily close below $62.35 invalidates the call.",
    scores: [2, 2, 2, 2, 1],
  },
];

const all = [...pass1, ...pass2];
for (const c of all) {
  console.log(`${c.title}: ${score(c)}/30 (${c.text.length} chars)`);
}
const ranked = [...all].sort((a, b) => score(b) - score(a));
const winner = ranked.find((c) => c.text.length <= 300) ?? ranked[0];
console.log(`winner: ${winner.title} ${score(winner)}/30`);

// Shrink-to-fit, never fail: if the winner somehow exceeds the gate,
// fall back to the highest-scoring candidate that fits.
let entry = winner.text;
if (entry.length > 300) {
  const fit = ranked.find((c) => c.text.length <= 300);
  entry = fit ? fit.text : entry.slice(0, 297).replace(/\s+\S*$/, "") + "...";
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, entry + "\n", "utf8");

// Self-validate the sealed gate.
const back = fs.readFileSync(outPath, "utf8");
const body = back.replace(/\n$/, "");
// Sentence ends: . ! ? followed by whitespace + capital letter.
// (A plain split on "." would count decimals like $62.35 as sentences.)
const sentences = body.split(/(?<=[.!?])\s+(?=[A-Z])/).filter((s) => s.trim().length > 0).length;
if (
  Buffer.byteLength(back, "utf8") === 0 ||
  body.trim().length === 0 ||
  body.length > 300 ||
  sentences > 2
) {
  // Shrink instead of failing: keep the call, drop the resistance clause.
  const short =
    "SOL closes Saturday at $65-$68. Thursday's flush to $62.35 liquidated $46M of longs and cut open interest 6%; a daily close below $62.35 proves this wrong.";
  fs.writeFileSync(outPath, short + "\n", "utf8");
  console.log("gate fallback applied: shortened entry written");
}
const final = fs.readFileSync(outPath, "utf8").replace(/\n$/, "");
console.log(`gate OK: ${final.length} chars, ${final.split(/(?<=[.!?])\s+(?=[A-Z])/).filter((s) => s.trim()).length} sentences`);
console.log(final);
