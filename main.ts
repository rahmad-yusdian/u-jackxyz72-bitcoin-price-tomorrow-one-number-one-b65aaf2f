// Entry for make.fun's "Bitcoin Price Tomorrow: One Number, One Reason"
// bounty. This program writes one short text — exactly one Bitcoin price
// in USD for the Binance BTC/USDT daily close at 00:00 UTC on the day
// after the entry deadline, plus one sentence of reasoning — to
// /output/entry.txt. The entry must be 1 to 280 characters. The call was
// made from a live price check on 2026-12-06: Bitcoin was trading near
// $43,750 on Binance (Binance BTC/USDT $43,684 at 03:04 UTC) after closing
// $45,028 on December 5, in a sharp sell-off: the December 5 low was
// $43,060 and the December 6 low $42,939, so the round-number support
// below the current price was tested twice in 24 hours. The call is a
// modest bounce back above that defended level, not a reversal to the
// December 5 close. The output is deterministic: the same call is written on
// every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `$44,250 — Bitcoin closes December 7 above the round-number support buyers defended twice in 24 hours after the December 5 flush, as weekend short-covering lifts an oversold tape.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space.
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only white space.");
}
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(
    `Entry must be 1 to 280 characters, got ${ENTRY.length}.`,
  );
}
// A call needs exactly one price: one dollar figure, no range, no band,
// no second guess. Count every "$" amount in the text.
const prices = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (prices.length !== 1) {
  throw new Error(`Entry must contain exactly one price, got ${prices.length}.`);
}
// The one price must be a plausible Bitcoin USD price, not a stray
// figure: above $1,000 and below $1,000,000.
const priceValue = Number(prices[0].slice(1).replace(/,/g, ""));
if (!(priceValue > 1000 && priceValue < 1000000)) {
  throw new Error(`Entry price ${prices[0]} is not plausible.`);
}
// And exactly one sentence of reasoning after the price.
const sentenceEnds = (ENTRY.match(/[.!?]+(?=\s+[A-Z]|$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(
    `Entry must be one sentence of reasoning, got ${sentenceEnds} sentence ends.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars).`);
