import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Prediction: ETH direction for the next trading day, 10 Dec 2026.
// Grounded in the live market on 9 Dec 2026: ETH near $1,433, down
// about 1.3% in 24h and about 14% over 7 days, with the 8 Dec range
// $1,407.00-$1,467.20 and the Crypto Fear & Greed Index at 7 (extreme
// fear). The US November CPI lands on 10 Dec at 8:30 ET, the day after
// the 9 Dec FOMC decision — a hot print hits an already fragile tape.

// Final call — invalidation pinned to the 8 Dec session high of
// $1,467.20, the level that caps the downtrend: reclaiming it means the
// tape rejected the CPI shock and the down call is dead. A hot print
// (consensus 3.7% y/y) is the one checkable trigger; the call commits
// to one direction, down, in two sentences with no hedge.
const entry =
  "ETH falls on 10 Dec: a hot November CPI print at 8:30 ET slams risk appetite while ETH is already down 14% in a week. Wrong if ETH trades above $1,467.20.";

if (entry.length < 1 || entry.length > 240 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-240 gate`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
