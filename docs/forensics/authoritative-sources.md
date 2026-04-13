# Authoritative Sources

Issue: `#1`

This document records the strongest source trail currently available for the
table families and formula lineages referenced by the legacy BeerCalc
application.

The goal is to separate:
- what BeerCalc itself says
- what can be anchored in external primary or standards sources
- what is still only an inference

## Scope

This document is about source authority, not implementation.

Use it to answer:
- which named BeerCalc tables correspond to real published standards
- which modern standards replace or restate those tables
- which formulas are directly standards-backed versus only legacy-site-backed

## BeerCalc source naming

The BeerCalc instructions page refers to:
- a `Sugar Table`
- an `Alcohol Table`
- `Balling's Formula`
- `The improved Tabarie's Formula`
- EBC and ASBC methods

## Alcohol table

### Conclusion

BeerCalc's `Alcohol Table` maps to OIML Recommendation R 22,
`International alcoholometric tables`.

### Authority

- Official OIML R 22 PDF:
  `https://www.oiml.org/en/files/pdf_r/r022-e75.pdf/view`
- OIML Bulletin discussion of international harmonization for alcoholometric
  tables:
  `https://www.oiml.org/en/publications/bulletin/pdf/oiml_bulletin_october_2000.pdf`

### What this confirms

- the alcohol-density conversion family is authoritative and publicly available
- BeerCalc's wording about the `OIML Table` is not informal shorthand; it
  points to a real standards source

### Remaining gap

- BeerCalc says its table was modified to use `SG20/20` and a constrained range
  of `A%mas = 0 to 13 g/100g`
- we still need to confirm whether BeerCalc used direct OIML data, a
  transformed derivative table, or an interpolated/polynomial implementation

## Goldiner/Klemann-Block-Kampf sugar/extract table

### Conclusion

The BeerCalc `Sugar Table` corresponds to the
`Rohrzucker-, Alkohol-, Stammwurze- und Korrektionstafel` table family by
Goldiner, Klemann, Block, and Kampf.

### Authority

- Bibliographic record for the original volume:
  `https://www.finna.fi/Record/vaari.1653384`
- MEBAK apparent extract method:
  `https://www.mebak.org/en/methode/b-590-09-900/apparent-extract/3151`
- ASBC/BCOJ technical report citing Goldiner, Klemann, and Kampf as the basis
  for real extract calculation:
  `https://www.asbcnet.org/publications/TechReports/2009Technical_Sub_Committee_Reports.pdf`

### What this confirms

- the Goldiner table family is real and standards-recognized
- modern brewing-method sources still treat it as a valid reference basis
- MEBAK explicitly allows use of the table or a polynomial for apparent extract

### Remaining gap

- I have not found a freely accessible full scan of the original table pages
- because of that, the original row-by-row numeric table remains unrecovered

## Goldiner-derived polynomial

### Conclusion

At least one authoritative public Goldiner-derived polynomial is available and
can be used to anchor the real-extract conversion family.

### Authority

ASBC/BCOJ 2009 reports the calculation method as:

`ER = -460.234 + 662.649 × SGER - 202.414 × SGER^2`

Source:
- `https://www.asbcnet.org/publications/TechReports/2009Technical_Sub_Committee_Reports.pdf`

### What this confirms

- public standards-adjacent material exists that replaces the original
  Goldiner table with a polynomial
- a modern BeerCalc reimplementation does not necessarily need the original
  printed table if the target behavior matches this endorsed polynomial path

### Remaining gap

- we still need to determine whether BeerCalc used:
  - the original Goldiner table directly
  - a polynomial equivalent
  - a hybrid of table lookups and polynomial shortcuts

## Balling formula

### Conclusion

BeerCalc's `OE%P` equation is consistent with modern brewing-method references.

### Authority

- MEBAK apparent extract/original gravity explanation:
  `https://www.mebak.org/en/methode/b-590-09-900/apparent-extract/3151`

### Published form

`p = ((A × 2.0665) + ER) × 100 / (100 + A × 1.0665)`

This matches the BeerCalc instructions in structure and constants.

## Tabarie lineage

### Conclusion

Tabarie is a real method lineage used in brewing standards work, but BeerCalc's
published "improved Tabarie" text is still not clean enough to adopt verbatim.

### Authority

- ASBC/BCOJ 2009 gives the standard Tabarie relation in its calculation method:
  `SGER = SGW + SGS - SGA`
  from the same technical report:
  `https://www.asbcnet.org/publications/TechReports/2009Technical_Sub_Committee_Reports.pdf`

### Remaining gap

- BeerCalc publishes an "improved Tabarie's Formula" with malformed text:
  `SGBeer = SGE + SGA - 1 + 0.011 * (SGE - SGA) *; 0.5 * (SGE - SGA)^2`
- this must be reconstructed from stronger evidence before engine code adopts it

## Practical standards baseline

Current best standards-backed baseline for a modern reimplementation:
- use OIML R 22 for alcohol-density conversions
- use BeerCalc's published direct formulas where they align with modern method
  references
- use Goldiner-derived polynomial forms when they are explicitly endorsed by
  standards or standards-adjacent brewing-method sources
- treat the original Goldiner table as desirable provenance, but not yet
  recovered

## Confidence levels

- `High confidence`
  - OIML R 22 is the authoritative alcohol table family
  - Goldiner/Klemann-Block-Kampf is the authoritative sugar/extract table family
  - BeerCalc's Balling-style `OE%P` formula matches modern reference treatment
  - ASBC/BCOJ publicly provides one Goldiner-derived real-extract polynomial

- `Medium confidence`
  - BeerCalc's table behavior can be reproduced using standards-backed
    polynomials rather than the original printed tables

- `Low confidence until verified`
  - exact BeerCalc interpolation rules
  - exact BeerCalc implementation path for every valid input pair
  - exact corrected form of BeerCalc's "improved Tabarie" formula
