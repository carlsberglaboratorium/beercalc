"""Capture regression vectors from the live BeerCalc calculator.

This script uses Playwright to submit known scenarios through the legacy site
and writes all named form values after calculation to JSON fixtures.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

from playwright.sync_api import sync_playwright

from beercalc_browser import ensure_parent_dir, new_page, submit_scenario


FIXTURE_DIR = Path("test_data/regression_vectors")


@dataclass(frozen=True)
class Scenario:
    """A single browser-driven BeerCalc regression scenario."""

    identifier: str
    description: str
    fields: dict[str, str]
    radio_value: str | None = None


SCENARIOS = [
    Scenario(
        identifier="single_beer_er_amas",
        description="Single-beer composition from ER% and A%mas.",
        fields={
            "ERp1": "4.56",
            "pAmas1": "3.45",
        },
    ),
    Scenario(
        identifier="two_beer_same_composition_blend",
        description=(
            "Two identical beers with known volumes to recover total-blend and "
            "mass-balance outputs."
        ),
        fields={
            "ERp1": "4.56",
            "pAmas1": "3.45",
            "hl1": "100",
            "ERp2": "4.56",
            "pAmas2": "3.45",
            "hl2": "50",
        },
    ),
    Scenario(
        identifier="blend_target_water_dilution",
        description=(
            "Blend-to-target example from the legacy instructions page using water "
            "as the variable second component."
        ),
        fields={
            "ERp1": "4.56",
            "pAmas1": "3.45",
            "hl1": "1234",
            "ERp2": "0",
            "pAmas2": "0",
            "target_pAmas": "2.99",
        },
        radio_value="2",
    ),
]


def run_scenario(browser, scenario: Scenario) -> dict[str, object]:
    """Submit one scenario and return its captured result."""
    page = new_page(browser)
    try:
        result = submit_scenario(page, scenario.fields, radio_value=scenario.radio_value)
        return {
            "scenario": scenario.identifier,
            "description": scenario.description,
            "submitted_fields": scenario.fields,
            **result,
        }
    finally:
        page.close()


def main() -> None:
    """Capture all configured regression vectors to JSON files."""
    FIXTURE_DIR.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            for scenario in SCENARIOS:
                result = run_scenario(browser, scenario)
                output_path = FIXTURE_DIR / f"{scenario.identifier}.json"
                ensure_parent_dir(output_path)
                output_path.write_text(json.dumps(result, indent=2, sort_keys=True))
                print(f"wrote {output_path}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
