# Source Matrix

Issue: `#1`

This matrix maps BeerCalc calculator fields and formula families to their most
likely authoritative source base.

Legend:
- `Confirmed`: directly anchored by BeerCalc plus a public standard/reference
- `Likely`: strong source alignment, but still missing a direct one-to-one proof
- `Open`: not yet tied to a fully authoritative source or exact implementation

| BeerCalc item | Likely source base | Status | Notes |
|---|---|---|---|
| `OE%P` from `ER%` and `A%mas` | Balling formula / brewing-method standards | Confirmed | Constants match BeerCalc and MEBAK |
| `SGA` | OIML R 22 alcoholometric tables | Confirmed | BeerCalc explicitly calls this the OIML table |
| `A%mas` from alcohol-specific-gravity path | OIML R 22 alcoholometric tables | Confirmed | Same table family as `SGA` |
| `EA%` from `SGBeer` | Goldiner/Klemann-Block-Kampf table or polynomial | Confirmed at method family level | MEBAK says apparent extract is derived from Goldiner table or polynomial |
| `ER%` from `SGER` | Goldiner/Klemann-Block-Kampf table or polynomial | Confirmed | ASBC/BCOJ gives a Goldiner-derived polynomial |
| `SGE` | Goldiner/Klemann-Block-Kampf inverse mapping | Likely | BeerCalc says `SGE` comes from the sugar table |
| `SGBeer` | Tabarie relation family | Confirmed as lineage, Open as exact BeerCalc formula | BeerCalc text is malformed |
| `RDF%ASBC` | ASBC formula using `OE%P` and `ER%` | Confirmed | BeerCalc publishes exact equation |
| `RDF%Classic` | classic attenuation formula | Confirmed | BeerCalc publishes exact equation |
| `ADF%` | attenuation formula using `OE%P` and `EA%` | Confirmed | BeerCalc publishes exact equation |
| `A%vol` | direct BeerCalc/EBC formula | Confirmed | BeerCalc publishes exact equation |
| `TMXD` | direct BeerCalc formula | Confirmed | Legacy-site formula only so far |
| `FRZP` | direct BeerCalc formula | Confirmed | Legacy-site formula only so far |
| `CalVal` | direct BeerCalc formula | Confirmed | Legacy-site formula only so far |
| `Energy` | direct BeerCalc formula | Confirmed | Legacy-site formula only so far |
| `BOD5` | batch mass-balance relation | Open | BeerCalc exposes both `BOD5` and `kgBOD5`, but only one equation is published |
| `kgBeer` | batch mass from volume and density | Likely | Not yet recovered from explicit site formula |
| `kgOE` | batch mass-balance | Open | Needs exact BeerCalc derivation |
| `kgER` | batch mass-balance | Open | Needs exact BeerCalc derivation |
| `kgAlcohol` | batch mass-balance | Open | Needs exact BeerCalc derivation |
| `kgBOD5` | batch mass-balance | Partially confirmed | BeerCalc publishes `kgBOD5 = 0.9 * (kgAlcohol * 2.09 + kgER * 1.12)` |
| `Total Blend` composition | weighted blend / mass balance | Likely | Functional behavior is clear, exact field-by-field rules still need recovery |
| `Color` blend result | weighted blend | Open | BeerCalc says the mixture value is calculated, but no equation is published |
| `Bitterness` blend result | weighted blend | Open | BeerCalc says the mixture value is calculated, but no equation is published |
| target blend solver | single-variable solve against one target field | Likely | Functional example exists on BeerCalc; exact algorithm still not recovered |
| decimal display / rounding | BeerCalc UI option `Decimals` | Open | No exact source yet |

## Source links

- BeerCalc calculator:
  `http://beercalc.com/?action=calculator`
- BeerCalc instructions:
  `http://beercalc.com/?action=instructions`
- OIML R 22:
  `https://www.oiml.org/en/files/pdf_r/r022-e75.pdf/view`
- MEBAK apparent extract:
  `https://www.mebak.org/en/methode/b-590-09-900/apparent-extract/3151`
- ASBC/BCOJ technical report:
  `https://www.asbcnet.org/publications/TechReports/2009Technical_Sub_Committee_Reports.pdf`
- Goldiner bibliographic record:
  `https://www.finna.fi/Record/vaari.1653384`
