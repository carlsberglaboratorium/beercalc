# Decimals And Blends

Issue: `#7`

This document records two targeted follow-up probes against the live BeerCalc
site:
- the `Decimals` toggle
- a non-identical two-beer blend with color and bitterness

Raw outputs:
- `test_data/forensics/decimals_toggle_single_beer.json`
- `test_data/forensics/non_identical_blend_probe.json`

## Decimals toggle

Submitted baseline fields:
- `ERp1 = 4.56`
- `pAmas1 = 3.45`

Observed behavior:
- the hidden `fewDecimals` field changes from `0` to `1`
- displayed values are rounded for presentation, not recomputed to different
  underlying beers

Observed examples:
- `OE%P`: `11.2745850` -> `11.27`
- `EA%`: `2.98572873` -> `2.99`
- `RDF%ASBC`: `60.9898698` -> `61.0`
- `A%vol`: `4.41252221` -> `4.41`
- `SGBeer`: `1.01168263` -> `1.01168`
- `BOD5`: `112.154428` -> `112.2`

Current interpretation:
- BeerCalc appears to switch to a short-display mode rather than a separate
  calculation path
- the rounding precision is row-dependent
- precision is not simply "two decimals everywhere"

## Non-identical blend probe

Submitted values:
- Beer 1:
  - `ER% = 4.56`
  - `A%mas = 3.45`
  - `hl = 100`
  - `Color = 20`
  - `Bitterness = 30`
- Beer 2:
  - `ER% = 2.00`
  - `A%mas = 1.50`
  - `hl = 50`
  - `Color = 10`
  - `Bitterness = 15`

Observed result:
- the live site accepts the scenario with only the expected unused-column
  warning for columns 3-5
- `Total Blend` values are returned for composition, color, bitterness, and
  batch masses

Selected total-blend outputs:
- `OE%P = 9.22674619`
- `ER% = 3.71043141`
- `A%mas = 2.80286768`
- `Color = 16.6661932`
- `Bitterness = 25.0220590`
- `hl beer = 150.004260`
- `kgBeer = 15141.8379`

## Immediate implications

- BeerCalc blend mode is usable for non-identical beers and exposes enough
  output to reconstruct weighting behavior
- color and bitterness may not use the same weighting basis:
  - observed color is very close to a volume-based weighting
  - observed bitterness is consistent with mass-based weighting
- the exact weighting formulas still need explicit confirmation from additional
  probes

## Next useful probes

- run at least one more non-identical blend with asymmetric volumes to confirm
  color vs bitterness weighting
- compare the same blend before and after `Decimals`
- probe whether `hl beer` total is a direct volume sum or a density-adjusted
  quantity

Follow-up results for those blend questions are tracked in:
- [blend-weighting.md](blend-weighting.md)
