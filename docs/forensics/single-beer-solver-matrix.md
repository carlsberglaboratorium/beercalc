# Single-Beer Solver Matrix

Issue: `#5`

This document summarizes the pairwise solver-path probe for the live BeerCalc
calculator using one known-good single-beer composition as the baseline.

Raw probe output:
- `test_data/forensics/single_beer_solver_matrix.json`

## Baseline composition

Submitted baseline fields:
- `ERp1 = 4.56`
- `pAmas1 = 3.45`

Recovered baseline values used for comparison:
- `OE%P = 11.2745850`
- `ER% = 4.56`
- `EA% = 2.98572873`
- `RDF%ASBC = 60.9898698`
- `RDF%Classic = 59.5545244`
- `ADF% = 73.5174090`
- `A%mas = 3.45`
- `A%vol = 4.41252221`
- `SGA = 0.99373352`
- `SGE = 1.01792663`
- `SGBeer = 1.01168263`

## Probe scope

Tested single-beer input fields:
- `OEpP1`
- `ERp1`
- `EAp1`
- `RDFpASBC1`
- `RDFpClassic1`
- `ADFp1`
- `pAmas1`
- `pAvol1`
- `SGA1`
- `SGE1`
- `SGBeer1`

Total pair combinations tested:
- `55`

## Outcome summary

- `44` pairs reproduced the baseline beer with no critical errors
- `9` pairs were explicitly rejected by the server as invalid input
- `2` pairs solved without a critical error but produced a different beer than
  the baseline

This means BeerCalc supports a broad set of two-field solve paths for a single
beer, but not all mathematically adjacent pairs are treated as equivalent.

## Supported pairs that reproduced the baseline

- `OEpP1 + ERp1`
- `OEpP1 + EAp1`
- `OEpP1 + RDFpASBC1`
- `OEpP1 + RDFpClassic1`
- `OEpP1 + ADFp1`
- `OEpP1 + pAmas1`
- `OEpP1 + pAvol1`
- `OEpP1 + SGA1`
- `OEpP1 + SGE1`
- `OEpP1 + SGBeer1`
- `ERp1 + EAp1`
- `ERp1 + RDFpASBC1`
- `ERp1 + RDFpClassic1`
- `ERp1 + ADFp1`
- `ERp1 + pAmas1`
- `ERp1 + pAvol1`
- `ERp1 + SGA1`
- `ERp1 + SGBeer1`
- `EAp1 + pAmas1`
- `EAp1 + pAvol1`
- `EAp1 + SGA1`
- `EAp1 + SGE1`
- `RDFpASBC1 + pAmas1`
- `RDFpASBC1 + pAvol1`
- `RDFpASBC1 + SGA1`
- `RDFpASBC1 + SGE1`
- `RDFpASBC1 + SGBeer1`
- `RDFpClassic1 + pAmas1`
- `RDFpClassic1 + pAvol1`
- `RDFpClassic1 + SGA1`
- `RDFpClassic1 + SGE1`
- `RDFpClassic1 + SGBeer1`
- `ADFp1 + pAmas1`
- `ADFp1 + pAvol1`
- `ADFp1 + SGA1`
- `ADFp1 + SGE1`
- `ADFp1 + SGBeer1`
- `pAmas1 + SGE1`
- `pAmas1 + SGBeer1`
- `pAvol1 + SGE1`
- `pAvol1 + SGBeer1`
- `SGA1 + SGE1`
- `SGA1 + SGBeer1`
- `SGE1 + SGBeer1`

## Explicitly invalid pairs

The live site returned `Invalid input: Calc No. 1` for these pairs:

- `ERp1 + SGE1`
- `EAp1 + RDFpASBC1`
- `EAp1 + RDFpClassic1`
- `EAp1 + ADFp1`
- `EAp1 + SGBeer1`
- `RDFpASBC1 + RDFpClassic1`
- `RDFpASBC1 + ADFp1`
- `RDFpClassic1 + ADFp1`
- `pAmas1 + SGA1`

## Non-error mismatches

Two pairs did not raise a critical error but produced a materially different
beer than the baseline:

- `pAmas1 + pAvol1`
- `pAvol1 + SGA1`

Both converged on roughly:
- `A%mas ≈ 3.13`
- `OE%P ≈ 33.5940276`
- `ER% ≈ 28.2473000`
- `SGBeer ≈ 1.11511344`

This is important because it means:
- BeerCalc is not simply normalizing all equivalent inputs to the same solution
- `A%vol` likely participates in a different solve path than expected from the
  direct `A%vol = A%mas * SGBeer / 0.791` equation alone
- some pairs may be underconstrained or mapped through different assumptions

## Immediate implications

- a single-beer reimplementation can support many more input modes than just
  `ER% + A%mas`
- the first engine version should still whitelist only verified pairs
- `A%vol`-based solving needs extra care because at least two accepted pairs do
  not reproduce the baseline beer

## Next useful probes

- inspect the `A%vol` mismatch pairs more deeply with additional baselines
- test the `Decimals` toggle on a stable baseline scenario
- probe successful blend cases with non-identical beers
- recover at least one successful target-blend case from the live site
