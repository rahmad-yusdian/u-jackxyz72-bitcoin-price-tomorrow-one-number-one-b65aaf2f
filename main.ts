// Bitcoin price call for the day after the deadline — make.fun entry.
//
// One exact price, one sentence of reasoning, nothing else. The call was
// picked from a live check on 2026-12-06: Binance BTC/USDT near $43,750,
// December 5 close $45,028, the December 5 low $43,060 and the December 6
// low $42,939 — the same round-number support tested twice in a day.
// The call is a small bounce back above that defended level. The target
// is the Binance BTC/USDT daily close at 00:00 UTC on December 7, the
// day after the entry deadline.
import * as fs from "node:fs";
import * as path from "node:path";

const price = "$44,250";
const reasoning =
  "Bitcoin closes December 7 above the round-number support buyers defended twice in 24 hours after the December 5 flush, as weekend short-covering lifts an oversold tape.";
const call = `${price} — ${reasoning}`;

if (call.length === 0 || call.length > 280) {
  throw new Error(`call is ${call.length} characters, must be 1 to 280`);
}
// Exactly one price: one dollar sign in the whole text, no range, no
// second guess. And the price itself must be plausible for Bitcoin in
// dollars — four to six figures, not a typo with too many zeroes.
const dollarSigns = call.split("$").length - 1;
if (dollarSigns !== 1) {
  throw new Error(`call carries ${dollarSigns} prices, must carry one`);
}
const priceNumber = Number(price.slice(1).replace(/,/g, ""));
if (!(priceNumber > 1000 && priceNumber < 1000000)) {
  throw new Error(`price ${price} is not plausible for Bitcoin`);
}
// Exactly one sentence of reasoning: it ends on a full stop and holds no
// earlier sentence break.
if (!reasoning.endsWith(".") || reasoning.includes(". ")) {
  throw new Error("reasoning must be a single sentence");
}

const folder = path.resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
fs.mkdirSync(folder, { recursive: true });
fs.writeFileSync(path.join(folder, "entry.txt"), call, "utf8");
console.log(`wrote entry.txt: ${call.length} characters, price ${price}`);
