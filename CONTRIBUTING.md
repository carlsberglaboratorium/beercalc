# Contributing

Thanks for your interest in contributing to BeerCalc.

## Scope

This project is a clean-room reimplementation of the legacy BeerCalc
application. Contributions should improve the new implementation, tests, and
documentation without introducing copied legacy code or other material with
unclear ownership.

Before contributing, read:

- [README.md](README.md)
- [PROVENANCE.md](PROVENANCE.md)
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)

## What to contribute

Useful contributions include:

- improvements to the client-side calculator
- additional tests
- documentation improvements
- forensic notes backed by public sources or observed behavior
- better accessibility, usability, and deployment workflows

Do not contribute:

- original BeerCalc source code
- copied proprietary assets or documentation
- content whose copyright status is unclear

## Development setup

This repository uses `uv` for Python environment and dependency management.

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

Live comparison tests against the legacy site are opt-in:

```bash
LIVE_BEERCALC_COMPARISON=1 uv run pytest tests/test_live_clone_comparison.py -q
```

## Pull requests

- keep changes focused
- explain the user-visible or calculation impact
- include verification steps
- prefer adding or updating tests when behavior changes

## For calculation changes

If you change a formula, table behavior, or blend logic:

- document the basis for the change
- point to the relevant forensic notes or public source
- avoid undocumented heuristic fallbacks

When in doubt, prefer a clear unsupported error over silent approximation.
