# Blend Equations And Targets

Issue: `#11`

This document records the current strongest evidence for exact blend equations
and the first successful target-solver paths recovered from the live BeerCalc
site.

Raw output:
- `test_data/forensics/blend_equations_and_targets.json`

## Equation checks

Using the non-identical equal-volume blend:
- Beer 1: `ER% = 4.56`, `A%mas = 3.45`, `hl = 100`, `Color = 20`, `Bitterness = 30`
- Beer 2: `ER% = 2.00`, `A%mas = 1.50`, `hl = 100`, `Color = 10`, `Bitterness = 15`

Observed totals from BeerCalc:
- `kgBeer = 20166.8496`
- `SGBeer = 1.00830810`
- `hl beer = 200.006817`
- `Color = 14.9994886`
- `Bitterness = 22.5248438`

### Current best-fit equations

#### Total `hl beer`

Evidence strongly supports:

`hl_total = kgBeer_total / (100 * SGBeer_total)`

The computed value from the captured fixture matches the BeerCalc total within
floating-point noise.

#### Total `Color`

Evidence strongly supports:

`Color_total = sum(nominal_hl_i * Color_i) / hl_total`

This explains the slight difference from a plain arithmetic volume average when
BeerCalc's own total `hl beer` is not an exact integer sum.

#### Total `Bitterness`

Evidence strongly supports:

`Bitterness_total = sum(kgBeer_i * Bitterness_i) / kgBeer_total`

This matches the live output to floating-point precision and fits all current
blend probes.

## Target-solver behavior

The first target scenarios recovered from the live site use the same two source
beers and leave `Calc No. 2` as the variable component.

### Successful target modes

#### Target `Color = 15`

Observed result:
- Beer 2 volume solved to approximately `99.9795156 hl`

Interpretation:
- the solver accepts target-color blending
- the solution is consistent with the volume-based color equation above

#### Target `Color = 18`

Observed result:
- Beer 2 volume solved to approximately `24.9946606 hl`

Interpretation:
- a second successful color target confirms the same target path

#### Target `Bitterness = 25`

Observed result:
- Beer 2 volume solved to approximately `50.3323390 hl`

Interpretation:
- BeerCalc also accepts bitterness targets
- the solved volume is consistent with bitterness being mass-weighted rather
  than nominal-volume-weighted

### Failed target modes in the current probe

These returned `Target cannot be reached with these beers.`:
- `A%mas = 3.0`
- earlier probes also failed for:
  - `ER% = 4.0`
  - `OE%P = 8.5`
  - `EA% = 2.5`

Current interpretation:
- the live site's target solver is selective
- color and bitterness target paths are definitely usable
- at least some composition-based target paths either have stricter
  prerequisites or are currently broken on the live site

## Practical implications

- blend-mode support is now much better understood than target-mode support
- a constrained modern blend implementation can likely ship with:
  - exact total `hl beer`
  - exact total `Color`
  - exact total `Bitterness`
- target-mode support should initially focus on the target paths we have
  confirmed live:
  - color
  - bitterness

## Remaining gaps

- whether composition targets can succeed with a different source-beer setup
- whether target solving works for 3-component blends
- whether BeerCalc applies any hidden bounds or prerequisites before allowing a
  composition target to solve
