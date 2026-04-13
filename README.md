# crl-sc-beercalc

Reverse-engineering notes and reimplementation planning for the legacy BeerCalc
calculator at `http://beercalc.com/?action=calculator`.

Current scope:
- recover the calculation model from the legacy ASP application
- document formulas, field semantics, and data dependencies
- prepare a clean engine-first design for a modern rebuild

Current non-goals:
- cloning the legacy ASP UI
- implementing the full calculator
- building a ChatGPT bot before the calculation spec is stable

See:
- [docs/forensics/beercalc-formulas.md](docs/forensics/beercalc-formulas.md)
- [docs/forensics/beercalc-domain-model.md](docs/forensics/beercalc-domain-model.md)
- [docs/forensics/authoritative-sources.md](docs/forensics/authoritative-sources.md)
- [docs/forensics/source-matrix.md](docs/forensics/source-matrix.md)
- [docs/forensics/playwright-regression-capture.md](docs/forensics/playwright-regression-capture.md)
- [docs/forensics/single-beer-solver-matrix.md](docs/forensics/single-beer-solver-matrix.md)
- [docs/forensics/decimals-and-blends.md](docs/forensics/decimals-and-blends.md)
- [docs/forensics/blend-weighting.md](docs/forensics/blend-weighting.md)
- [docs/forensics/blend-equations-and-targets.md](docs/forensics/blend-equations-and-targets.md)
- [tasks.md](tasks.md)
