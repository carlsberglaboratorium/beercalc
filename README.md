# crl-sc-beercalc

Reverse-engineering notes and reimplementation planning for the legacy BeerCalc
calculator at `http://beercalc.com/?action=calculator`.

Current scope:
- recover the calculation model from the legacy ASP application
- document formulas, field semantics, and data dependencies
- maintain a static client-side responsive web calculator for comparison against the legacy site
- prepare a clean engine-first design for a modern rebuild

Current non-goals:
- implementing every legacy input path and target mode before the forensic work is complete
- building a ChatGPT bot before the calculation spec is stable

GitHub Pages deployment:
- [https://supreme-engine-92qyywp.pages.github.io/](https://supreme-engine-92qyywp.pages.github.io/)
- the current Pages site is private/auth-gated, so GitHub login and repo access are required

Static app:
- [docs/index.html](docs/index.html)
- [docs/mobile.html](docs/mobile.html) redirects into the same responsive page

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
