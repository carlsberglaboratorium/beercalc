# BeerCalc

BeerCalc is a modern clean-room reimplementation of the legacy BeerCalc beer
analysis and blending calculator.

This repository currently serves three purposes:

- preserve and document the recovered BeerCalc calculation model
- maintain a public responsive calculator for comparison and continued rebuild work
- prepare a stable engine-first foundation for future API or assistant-based use

## Important provenance note

This repository does **not** claim to publish the original legacy BeerCalc
source code.

It contains newly authored code, tests, and documentation based on:

- observed behavior from the public legacy site
- public brewing references and standards
- original implementation work created for this repository

See [PROVENANCE.md](PROVENANCE.md) for the clean-room scope and contribution
rules.

## Live calculator

The static calculator is published with GitHub Pages.

Expected public site:
- [https://carlsberglaboratorium.github.io/beercalc/](https://carlsberglaboratorium.github.io/beercalc/)

Primary app entry points:
- [docs/index.html](docs/index.html)
- [docs/mobile.html](docs/mobile.html)

## Repository scope

Current scope:
- recover the calculation model from the legacy ASP application
- document formulas, field semantics, and data dependencies
- maintain a static responsive calculator for comparison and incremental rebuild
- prepare a clean deterministic engine design for a future standalone implementation

Current non-goals:
- publishing original proprietary legacy BeerCalc source code
- pretending unresolved calculation paths are fully verified
- building assistant integrations before the formula model is stable

## Development

This project uses `uv` for Python tooling.

Setup:

```bash
uv sync --dev
uv run playwright install --with-deps chromium
```

Run the local site:

```bash
uv run python -m http.server 8765 -d docs
```

Run tests:

```bash
uv run pytest -q
```

Run the legacy live-comparison suite explicitly:

```bash
LIVE_BEERCALC_COMPARISON=1 uv run pytest tests/test_live_clone_comparison.py -q
```

## Documentation

Key forensic documents:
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
