# Blend Weighting

Issue: `#9`

This document records targeted blend probes against the live BeerCalc site to
recover how total-blend rows are aggregated.

Raw output:
- `test_data/forensics/blend_weighting_probes.json`

## Scenario set

### 1. Same composition, asymmetric volume

Beer 1:
- `ER% = 4.56`
- `A%mas = 3.45`
- `hl = 100`
- `Color = 20`
- `Bitterness = 30`

Beer 2:
- same composition
- `hl = 1`
- `Color = 10`
- `Bitterness = 15`

Observed total blend:
- `Color = 19.9009900`
- `Bitterness = 29.8514851`
- `hl beer = 101.000000`

Interpretation:
- with identical composition, BeerCalc behaves as expected for a straightforward
  weighted blend
- this scenario confirms that blend rows are not suffering from a hidden
  normalization bug for simple cases

### 2. Non-identical beers, equal volume

Beer 1:
- `ER% = 4.56`
- `A%mas = 3.45`
- `hl = 100`
- `Color = 20`
- `Bitterness = 30`

Beer 2:
- `ER% = 2.00`
- `A%mas = 1.50`
- `hl = 100`
- `Color = 10`
- `Bitterness = 15`

Observed total blend:
- `OE%P = 8.18906216`
- `A%mas = 2.47822970`
- `Color = 14.9994886`
- `Bitterness = 22.5248438`
- `hl beer = 200.006817`
- `kgBeer = 20166.8496`

Interpretation:
- `Color` is extremely close to a volume-weighted result of `15.0`
- `Bitterness` is extremely close to a mass-weighted result using the blended
  beer masses rather than the nominal `hl` values
- `hl beer` is not a simple arithmetic sum of entered hectoliters; it drifts by
  a small amount, which suggests a density-adjusted or internally recalculated
  quantity

### 3. Three-component blend

Beer 3 added:
- `ER% = 3.00`
- `A%mas = 2.00`
- `hl = 25`
- `Color = 40`
- `Bitterness = 5`

Observed total blend:
- `OE%P = 8.90902864`
- `A%mas = 2.68831076`
- `Color = 19.9994376`
- `Bitterness = 22.1652179`
- `hl beer = 175.004920`
- `kgBeer = 17661.9239`

Interpretation:
- BeerCalc supports at least one clean 3-component blend path
- aggregate totals are recomputed coherently across all components, not just
  displayed pairwise

## Current evidence-backed conclusions

- composition rows are blended consistently across 2- and 3-component scenarios
- `Color` is very likely blended on a volume-like basis
- `Bitterness` is very likely blended on a mass-like basis
- `hl beer` appears to be internally recalculated rather than copied directly
  from the nominal input sum

## What is still not fully locked down

- the exact composition-row blend equations beyond the already recovered
  `Color`, `Bitterness`, and total `hl beer` behavior
- whether `kgBeer` is the canonical weighting basis for all non-composition
  blend rows beyond bitterness
- which target modes are reliably supported by the live site

## Next useful probes

- try a composition-target blend that does not rely on the current failing
  source-beer setup
- confirm whether target solving behaves differently for 3-component blends
- recover the remaining mass-balance equations that underpin blend totals

Follow-up exact-equation and target-solver results are tracked in:
- [blend-equations-and-targets.md](blend-equations-and-targets.md)
