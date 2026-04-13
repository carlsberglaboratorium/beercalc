# BeerCalc Formula Forensics

Issue: `#1`

Primary source pages on the legacy site:
- `http://beercalc.com/?action=calculator`
- `http://beercalc.com/?action=instructions`
- `http://beercalc.com/doExcel.asp?...`

Related standards and reference-source notes are tracked separately in:
- [authoritative-sources.md](authoritative-sources.md)
- [source-matrix.md](source-matrix.md)

This document captures only behavior and formulas recoverable from the legacy
site itself. Where the site implies additional behavior that is not fully
published, that gap is marked explicitly.

## Scope recovered so far

The legacy calculator is a classic ASP form posted to `default.asp`. The page
layout exposes:
- up to 5 beer input columns labeled `Calc No. 1` to `Calc No. 5`
- one `Total Blend` output column
- one `Target` column for blend-to-target calculations
- a `Variable` selector tied to one beer volume input
- row-level metrics for composition, gravities, thermal values, volume, color,
  bitterness, and batch masses

The instructions page states that the calculator:
- computes a beer composition from any 2 inputs
- computes mixture composition for 2 or more beers
- computes a target blend by solving for one variable beer volume
- uses EBC formulas, ASBC formulas, a sugar table, an alcohol table, and some
  assisting formulas

## Field inventory from the calculator page

Rows present on the calculator page:
- `Beer sample`
- `OE%P`
- `ER%`
- `EA%`
- `RDF%ASBC`
- `RDF%Classic`
- `ADF%`
- `A%mas`
- `A%vol`
- `SGA`
- `SGE`
- `SGBeer`
- `TMXDdeg`
- `FRZPdeg`
- `CalVal`
- `Energy`
- `BOD5`
- `hl beer`
- `Color`
- `Bitterness`
- `kgBeer`
- `kgOE`
- `kgER`
- `kgAlcohol`
- `kgBOD5`

Named input fields visible in the ASP page:
- metadata: `docId`, `beername1..5`, `totalbeername`
- composition inputs per beer: `OEpP1..5`, `ERp1..5`, `EAp1..5`,
  `RDFpASBC1..5`, `RDFpClassic1..5`, `ADFp1..5`, `pAmas1..5`, `pAvol1..5`
- gravity inputs per beer: `SGA1..5`, `SGE1..5`, `SGBeer1..5`
- derived value inputs per beer: `TMXDdg1..5`, `FRZPdg1..5`, `CalVal1..5`,
  `Energy1..5`, `BOD51..5`
- blend controls per beer: `hl1..5`, `Color1..5`, `Bitterness1..5`,
  `freerun`
- target fields: `target_OEpP`, `target_ERp`, `target_EAp`,
  `target_RDFpASBC`, `target_RDFpClassic`, `target_ADFp`, `target_pAmas`,
  `target_pAvol`, `target_SGA`, `target_SGE`, `target_SGBeer`,
  `target_TMXDdg`, `target_FRZPdg`, `target_CalVal`, `target_Energy`,
  `target_BOD5`, `target_Color`, `target_Bitterness`
- form controls: `calculate`, `delete1..5`, `newrow`, `fewDecimalsButton`,
  hidden `fromform`, `beersShown`, `fewDecimals`

Important observation:
- the page exposes many rows as editable text inputs, not just the canonical
  input pair. The engine therefore appears to support solving the composition
  from different combinations of two known values.

## Explicit formulas published by the instructions page

The instructions page explicitly documents these formulas.

### Core composition

`OE%P = (2.0665 * A%mas + ER%) * 100 / (100 + 1.0665 * A%mas)`

This is cited by the site as Balling's formula.

### Gravity relationships

The instructions page says:
- `SGE` and `SGA` are calculated using the Sugar Table and the Alcohol Table
- `EA%` is calculated by entering `SGBeer` in the Sugar Table

The page also publishes an "improved Tabarié's Formula" for `SGBeer`:

`SGBeer = SGE + SGA - 1 + 0.011 * (SGE - SGA) *; 0.5 * (SGE - SGA)^2`

Important note:
- this exact text is what was recovered from the legacy instructions page
- the `*;` sequence is clearly malformed in the published HTML
- we should not silently correct it without confirming the intended formula from
  additional evidence

### Fermentation degrees

`RDF%ASBC = 100 * (OE%P - ER%) / (OE%P * (1 - 0.005161 * ER%))`

`RDF%Classic = 100 * (OE%P - ER%) / OE%P`

`ADF% = 100 * (OE%P - EA%) / OE%P`

### Alcohol by volume

`A%vol = A%mas * SGBeer / 0.791`

### Thermal, freezing, calorific, and energy values

`TMXD = 4.00 - 0.65 * ER% + 0.24 * A%mas`

`FRZP = -0.20 - 0.42 * A%mas - 0.04 * OE%P`

`CalVal = SGBeer * (7 * A%mas + 3.5 * ER%)`

`Energy = SGBeer * (29 * A%mas + 15 * ER%)`

### BOD5

The instructions page publishes:

`kgBOD5 = 0.9 * (kgAlcohol * 2.09 + kgER * 1.12)`

Important note:
- the calculator page row is labeled `BOD5` with units `g/liter`
- the instructions formula is for `kgBOD5`
- the relationship between the row value `BOD5` and batch mass value `kgBOD5`
  still needs to be reconstructed from behavior

## Batch and blend behavior explicitly described by the site

The instructions page states:
- entering `hl` allows composition to be converted to `kg beer`, `kg Alcohol`,
  and related mass values
- color and bitterness can be entered for each batch
- for 2 or more batches, mixture composition is calculated in both `%` and `kg`
- color and bitterness of the mixture are also calculated
- one beer volume can be marked as `Variable`
- the `Target for blending` column can be used to solve for that variable volume

The page provides a worked blend example:
- beer 1: `ER% = 4.56`, `A%mas = 3.45`, `hl = 1234`
- beer 2: water represented by `ER% = 0`, `A%mas = 0`
- variable volume set on beer 2
- target `A%mas = 2.99`
- reported result: `192 hl` of water required

This example should become a first-class regression test vector once the engine
is implemented.

## Table-driven dependencies

The instructions page explicitly says two tables are required.

### Sugar Table

Described by the site as:
- "The Goldiner, Klemann, Kampf-Table"
- modified from 5 to 7 decimals to allow linear interpolation
- range extended from `0-30 g/100g` to `-5 to 30 g/100 g`

Known uses:
- `SGE` lookup from extract
- `EA%` lookup from `SGBeer`
- likely more inverse conversions depending on the chosen input pair

### Alcohol Table

Described by the site as:
- "The OIML Table"
- modified to use `SG20/20`
- range `A%mas = 0 to 13 g/100g`
- modified from 5 to 7 decimals to allow linear interpolation

Known uses:
- `SGA` lookup from alcohol
- likely inverse alcohol-from-gravity solving

## Source notes

Legacy-site-only findings in this document should be read together with the
authoritative-source mapping in [authoritative-sources.md](authoritative-sources.md).

In particular:
- the BeerCalc "Alcohol Table" aligns with OIML Recommendation R 22
- the BeerCalc sugar/extract table aligns with the
  Goldiner/Klemann-Block-Kampf table family used by MEBAK and cited by ASBC/BCOJ
- ASBC/BCOJ public material gives at least one Goldiner-derived polynomial:
  `ER = -460.234 + 662.649 × SGER - 202.414 × SGER^2`

## Open gaps

These items are still unresolved and must not be guessed.

1. Exact numerical contents of the Sugar Table used by the site.
2. Exact numerical contents of the Alcohol Table used by the site.
3. Exact interpolation direction and inverse lookup behavior for each pair of
   known variables.
4. The intended corrected form of the published Tabarié formula string.
5. Exact formulas for:
   - `kgBeer`
   - `kgOE`
   - `kgER`
   - `kgAlcohol`
   - `BOD5` in `g/liter`
6. Exact rounding and decimal-display rules behind the `Decimals` button.
7. Exact weighted-average rules for:
   - total blend composition
   - color
   - bitterness
8. Exact behavior when more than two composition fields are entered in one
   column.
9. Exact behavior when inconsistent inputs are entered.

## Implementation guidance for the modern rebuild

The first product should be an engine and specification, not a UI clone.

Recommended layers:
- deterministic formula engine
- table lookup and interpolation module
- blend solver
- thin interface layer for ChatGPT tool calls or a future web app

Recommended engine constraints:
- no hidden fallback formulas
- fail clearly when a required table or conversion path is missing
- separate direct formulas from table-driven conversions
- treat every published example as a regression test
