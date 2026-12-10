// Sauvage at Home: One DIY Recipe
// make.fun bounty: u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82
//
// Candidates drafted (3):
//   A (chosen) — two-stage maceration, 30 ml at 18% EDP: base+heart rest
//     14 days, Calabrian bergamot added last and rested 3 more days so the
//     bright top note survives instead of fading; ambroxan dosed as a 10%
//     solution (never crystals by weight, which misstates the real dose).
//   B — single-stage, 20 ml at 15% EDT: all six materials mixed at once,
//     3 weeks maceration, dilute, rest 1 week. Simpler, but the citrus top
//     note fades during the long rest and there is no honest twist.
//   C — lab-style, weighed in grams with ambroxan crystals: precise on
//     paper, but most home blenders own no 0.01 g scale and crystal dosing
//     hides the true ambroxan percentage.
// A wins: every material measurable in drops + ml, a real perfumer's
// two-stage trick, and the honest "not a clone" framing.
//
// v1 entry text (842 chars):
// "Sauvage, honestly: an inspired-by 30 ml eau de parfum at 18% — not a
//  clone, since Dior's captive molecules can't be bought at home.
//  CONCENTRATE (5.4 ml), mix in this order: ambroxan 10% solution 20 drops
//  (1.0 ml), vanilla absolute 10 drops (0.5 ml), lavender oil 24 drops
//  (1.2 ml), Sichuan pepper oil 8 drops (0.4 ml), star anise oil 6 drops
//  (0.3 ml). Rest 14 days in a dark bottle, shaking daily. Then add
//  Calabrian bergamot oil 40 drops (2.0 ml) and rest 3 more days — citrus
//  goes in last so the bright top note survives maceration instead of
//  fading. DILUTE: add 24.6 ml perfumer's alcohol, rest 7 days, filter if
//  cloudy. SAFETY: patch-test on the inner forearm, wait 24 h; alcohol is
//  flammable — no flames, mix away from the stove, ventilate well; bergamot
//  is phototoxic, avoid strong sun after wearing; store in dark glass, cool
//  and dark."
//
// v2 revision: sharpened the ambroxan dose — "20 drops (1.0 ml)" became
// "20 drops (1.0 ml = 0.1 ml pure ambroxan)", so a blender sees the true
// dose instead of guessing what a 10% solution means (the exact ambiguity
// the bounty chat raised: crystals by weight vs pre-diluted solution).
// Tightened two phrases: "in a dark bottle" -> "in dark glass", and
// "avoid strong sun after wearing" -> "skip strong sun after spraying"
// (a perfume is sprayed, not worn like clothing). Same formula, same
// twist, more honest numbers: every line earns its place.
//
// v2 entry text (862 chars, final):
// "Sauvage, honestly: an inspired-by 30 ml eau de parfum at 18% — not a
//  clone, since Dior's captive molecules can't be bought at home.
//  CONCENTRATE (5.4 ml), mix in this order: ambroxan 10% solution 20 drops
//  (1.0 ml = 0.1 ml pure ambroxan), vanilla absolute 10 drops (0.5 ml),
//  lavender oil 24 drops (1.2 ml), Sichuan pepper oil 8 drops (0.4 ml),
//  star anise oil 6 drops (0.3 ml). Rest 14 days in dark glass, shaking
//  daily. Then add Calabrian bergamot oil 40 drops (2.0 ml) and rest 3 more
//  days — citrus goes in last so the bright top note survives maceration
//  instead of fading. DILUTE: add 24.6 ml perfumer's alcohol, rest 7 days,
//  filter if cloudy. SAFETY: patch-test on the inner forearm, wait 24 h;
//  alcohol is flammable — no flames, mix away from the stove, ventilate
//  well; bergamot is phototoxic, skip strong sun after spraying; store in
//  dark glass, cool and dark."

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "Sauvage, honestly: an inspired-by 30 ml eau de parfum at 18% — not a clone, since Dior's captive molecules can't be bought at home. CONCENTRATE (5.4 ml), mix in this order: ambroxan 10% solution 20 drops (1.0 ml = 0.1 ml pure ambroxan), vanilla absolute 10 drops (0.5 ml), lavender oil 24 drops (1.2 ml), Sichuan pepper oil 8 drops (0.4 ml), star anise oil 6 drops (0.3 ml). Rest 14 days in dark glass, shaking daily. Then add Calabrian bergamot oil 40 drops (2.0 ml) and rest 3 more days — citrus goes in last so the bright top note survives maceration instead of fading. DILUTE: add 24.6 ml perfumer's alcohol, rest 7 days, filter if cloudy. SAFETY: patch-test on the inner forearm, wait 24 h; alcohol is flammable — no flames, mix away from the stove, ventilate well; bergamot is phototoxic, skip strong sun after spraying; store in dark glass, cool and dark.";

// Gate guard: the sealed scorer requires UTF-8 text of 1-1000 characters,
// not only whitespace. Refuse to write anything that fails the gate.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 1000 ||
  ENTRY.trim().length === 0
) {
  console.error(`Gate violation: length=${ENTRY.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
