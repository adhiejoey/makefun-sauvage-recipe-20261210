# Sauvage at Home: One DIY Recipe

[![Bounty](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![Rank](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/adhiejoey/makefun-sauvage-recipe-20261210/rank.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![Reward](https://make.fun/badge/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82/adhiejoey/makefun-sauvage-recipe-20261210/reward.svg)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

make.fun bounty: **Sauvage at Home: One DIY Recipe** ($2, top 10 paid, 1st $0.60).
Deadline: 11 December 2026, 13:10 WIB.

## The entry

> Sauvage, honestly: an inspired-by 30 ml eau de parfum at 18% — not a clone, since Dior's captive molecules can't be bought at home. CONCENTRATE (5.4 ml), mix in this order: ambroxan 10% solution 20 drops (1.0 ml = 0.1 ml pure ambroxan), vanilla absolute 10 drops (0.5 ml), lavender oil 24 drops (1.2 ml), Sichuan pepper oil 8 drops (0.4 ml), star anise oil 6 drops (0.3 ml). Rest 14 days in dark glass, shaking daily. Then add Calabrian bergamot oil 40 drops (2.0 ml) and rest 3 more days — citrus goes in last so the bright top note survives maceration instead of fading. DILUTE: add 24.6 ml perfumer's alcohol, rest 7 days, filter if cloudy. SAFETY: patch-test on the inner forearm, wait 24 h; alcohol is flammable — no flames, mix away from the stove, ventilate well; bergamot is phototoxic, skip strong sun after spraying; store in dark glass, cool and dark.

- **862 characters** (gate: 1–1000), 868 bytes, UTF-8, no trailing newline
- All six public notes in believable architecture: Calabrian bergamot on
  top; Sichuan pepper, lavender and star anise in the heart; ambroxan and
  vanilla at the base
- Every material measurable in drops **and** millilitres; the formula adds
  up exactly (5.4 ml concentrate + 24.6 ml perfumer's alcohol = 30 ml at
  18% eau de parfum strength)
- Mixing order (base → heart → top, bergamot last), two-stage maceration
  (14 + 3 days), dilution with perfumer's alcohol, final concentration
  stated
- Safety: patch test (24 h), flammable alcohol care, ventilation, bottle
  storage — plus the bergamot phototoxicity note a real perfumer would give

`main.ts` writes this text to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output/entry.txt`) with no trailing newline, and refuses to
write anything that fails the gate (length outside 1–1000 characters, or
only whitespace).

## WOW differentiator

The recipe reads like a real perfumer's formula, not a shopping list.
Two honest, clever moves carry it:

1. **Two-stage maceration.** The base and heart rest 14 days first;
   the Calabrian bergamot goes in last and rests only 3 more days, so the
   bright citrus top note survives instead of fading through a long
   maceration. That is the trick a working perfumer actually uses with
   volatile citrus — and almost no home recipe mentions it.
2. **Honest dosing, twice over.** It opens "Sauvage, honestly" and admits
   this is inspired-by, not a clone — Dior's captive molecules can't be
   bought at home. And the ambroxan is dosed as a 10% solution with the
   true dose spelled out (1.0 ml = 0.1 ml pure ambroxan), settling the
   exact ambiguity the bounty chat raised: crystals weighed by the gram
   misstate the real percentage, a pre-diluted solution does not.

## The 3 candidates

**A — chosen (final, v2).** Two-stage maceration, 30 ml at 18% EDP,
ambroxan as a 10% solution with the pure dose stated. (862 chars.)
Most workable: every number checks out, the citrus trick is real, and
the honest framing is the twist.

**B — single-stage, 20 ml at 15% EDT.** All six materials mixed at once,
3 weeks maceration, dilute, rest 1 week. Simpler, but the citrus top
note fades during the long rest and there is no honest twist — it reads
like every other home recipe.

**C — lab-style, weighed in grams with ambroxan crystals.** Precise on
paper, but most home blenders own no 0.01 g scale, and crystal dosing
hides the true ambroxan percentage — the exact trap the bounty chat
warned about.

## Revision note (v1 → v2)

v1 (842 chars) was written first, then revised in a separate turn. The
v2 revision sharpened the ambroxan dose — "20 drops (1.0 ml)" became
"20 drops (1.0 ml = 0.1 ml pure ambroxan)" — so a blender sees the true
dose instead of guessing what a 10% solution means, and tightened two
phrases ("in a dark bottle" → "in dark glass"; "avoid strong sun after
wearing" → "skip strong sun after spraying"). Same formula, same twist,
more honest numbers.

## Run

```sh
node main.ts
```

Writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output/entry.txt`).
