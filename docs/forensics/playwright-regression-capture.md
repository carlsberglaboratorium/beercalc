# Playwright Regression Capture

Issue: `#3`

This document describes the browser-automation approach used to recover
behavioral fixtures from the live BeerCalc calculator.

## Why Playwright

The legacy BeerCalc application is classic ASP and server-driven:
- direct HTTP requests were inconsistent
- the browser path is reliable
- the calculation behavior needs to be observed through the rendered form

Playwright is used here for forensics only. It is not part of the target
product architecture.

## Script

The capture entry point is:
- `scripts/capture_regression_vectors.py`

The script:
- opens `http://beercalc.com/?action=calculator`
- fills known field combinations
- optionally selects a variable blend component
- clicks `Calculate`
- records all named form values after the server response
- writes one JSON fixture per scenario

## Fixtures

Captured fixtures are written to:
- `test_data/regression_vectors/`

These fixtures are intended to become the seed corpus for:
- formula reconstruction
- regression tests for the future engine
- validation of supported solver paths

## Current scenarios

- `single_beer_er_amas`
  - submits `ERp1 = 4.56`
  - submits `pAmas1 = 3.45`

- `two_beer_same_composition_blend`
  - submits two identical beers
  - submits `hl1 = 100` and `hl2 = 50`
  - captures `Total Blend` values and batch mass rows

- `blend_target_water_dilution`
  - reproduces the dilution example from the BeerCalc instructions page
  - uses `Calc No. 2` as the variable component
  - targets `A%mas = 2.99`

## Observations from the live site

Source:
- `http://beercalc.com/?action=calculator`

Observed on 2026-04-13:
- after calculation, BeerCalc renders many computed values as plain table-cell
  text instead of `input` values
- unused columns trigger a non-fatal validation banner such as
  `Less than 2 yellow numbers: Calc No. 3, 4, 5`
- the single-beer scenario returns a complete calculated composition, including
  `OE%P = 11.2745850`, `SGBeer = 1.01168263`, `A%vol = 4.41252221`, and
  `BOD5 = 112.154428`
- the identical two-beer blend returns stable `Total Blend` values and batch
  masses, including `hl beer = 150.000000`, `kgBeer = 15175.2394`,
  `kgOE = 1710.94528`, `kgER = 691.990919`, and `kgAlcohol = 523.545761`
- the water-dilution target scenario currently fails on the live site with:
  - `Abnormal beer: Calc No. 2`
  - `Target cannot be reached with these beers.`
- in that failing scenario the variable-column radio selection is reset to the
  default state after the server response

## Fixture contents

Each fixture currently records:
- submitted fields
- selected variable component
- any server-side error messages
- surviving named `input` values
- a normalized row/column extraction of the visible result table

The row/column table is the primary forensic artifact because it captures
calculated values even when the server renders them as plain text.

## Related solver-path probe

Single-beer input-pair compatibility is documented separately in:
- [single-beer-solver-matrix.md](single-beer-solver-matrix.md)

Raw matrix output:
- `test_data/forensics/single_beer_solver_matrix.json`

Related formatting/blend follow-up:
- [decimals-and-blends.md](decimals-and-blends.md)

## Regeneration

Expected setup commands:

```bash
uv venv .venv
uv sync
uv run playwright install chromium
uv run python scripts/capture_regression_vectors.py
```

## Open questions

- whether the live site rate-limits or behaves differently for repeated runs
- whether the documented dilution example requires additional hidden conditions
  to succeed on the live site
- whether more scenarios are required before the first engine implementation
