"""Probe BeerCalc blend weighting behavior with targeted scenarios."""

from __future__ import annotations

import json
from pathlib import Path

from playwright.sync_api import sync_playwright

from beercalc_browser import ensure_parent_dir, new_page, submit_scenario


OUTPUT_PATH = Path("test_data/forensics/blend_weighting_probes.json")
SCENARIOS = {
    "same_composition_asymmetric_volume": {
        "description": (
            "Two beers with identical composition but strongly asymmetric volumes "
            "to validate basic aggregation of color and bitterness."
        ),
        "fields": {
            "ERp1": "4.56",
            "pAmas1": "3.45",
            "hl1": "100",
            "Color1": "20",
            "Bitterness1": "30",
            "ERp2": "4.56",
            "pAmas2": "3.45",
            "hl2": "1",
            "Color2": "10",
            "Bitterness2": "15",
        },
    },
    "non_identical_equal_volume": {
        "description": (
            "Two beers with different compositions at equal nominal volumes to "
            "distinguish volume-weighted from mass-weighted blend rows."
        ),
        "fields": {
            "ERp1": "4.56",
            "pAmas1": "3.45",
            "hl1": "100",
            "Color1": "20",
            "Bitterness1": "30",
            "ERp2": "2.00",
            "pAmas2": "1.50",
            "hl2": "100",
            "Color2": "10",
            "Bitterness2": "15",
        },
    },
    "three_component_blend": {
        "description": "Three-beer blend to confirm aggregate multi-component behavior.",
        "fields": {
            "ERp1": "4.56",
            "pAmas1": "3.45",
            "hl1": "100",
            "Color1": "20",
            "Bitterness1": "30",
            "ERp2": "2.00",
            "pAmas2": "1.50",
            "hl2": "50",
            "Color2": "10",
            "Bitterness2": "15",
            "ERp3": "3.00",
            "pAmas3": "2.00",
            "hl3": "25",
            "Color3": "40",
            "Bitterness3": "5",
        },
    },
}


def main() -> None:
    """Run the blend-weighting probes and write a single JSON artifact."""
    ensure_parent_dir(OUTPUT_PATH)
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            payload = {}
            for identifier, scenario in SCENARIOS.items():
                page = new_page(browser)
                try:
                    result = submit_scenario(page, scenario["fields"])
                finally:
                    page.close()
                payload[identifier] = {
                    "description": scenario["description"],
                    "submitted_fields": scenario["fields"],
                    **result,
                }

            OUTPUT_PATH.write_text(json.dumps(payload, indent=2, sort_keys=True))
            print(f"wrote {OUTPUT_PATH}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
