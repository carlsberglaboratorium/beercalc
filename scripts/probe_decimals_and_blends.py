"""Probe BeerCalc decimal formatting and non-identical blend behavior."""

from __future__ import annotations

import json
from pathlib import Path

from playwright.sync_api import sync_playwright

from beercalc_browser import (
    capture_error_messages,
    capture_result_table,
    ensure_parent_dir,
    new_page,
    reset_page,
    submit_scenario,
)


DECIMALS_OUTPUT = Path("test_data/forensics/decimals_toggle_single_beer.json")
BLEND_OUTPUT = Path("test_data/forensics/non_identical_blend_probe.json")


def capture_decimals_toggle(browser) -> dict[str, object]:
    """Capture displayed precision before and after toggling `Decimals`."""
    page = new_page(browser)
    page.set_default_timeout(60000)
    try:
        reset_page(page)
        page.locator("input[name='ERp1']").fill("4.56")
        page.locator("input[name='pAmas1']").fill("3.45")
        page.locator("input[name='calculate']").click()
        page.wait_for_load_state("domcontentloaded")
        page.wait_for_timeout(1500)

        before = capture_result_table(page)
        before_flag = page.locator("input[name='fewDecimals']").input_value()

        page.locator("input[name='fewDecimalsButton']").click()
        page.wait_for_load_state("domcontentloaded")
        page.wait_for_timeout(1500)

        after = capture_result_table(page)
        after_flag = page.locator("input[name='fewDecimals']").input_value()

        rows = ["OE%P", "EA%", "RDF%ASBC", "A%vol", "SGBeer", "BOD5"]
        displayed_changes = {}
        for row in rows:
            displayed_changes[row] = {
                "before": before.get(row, {}).get("values", {}).get("calc_1", ""),
                "after": after.get(row, {}).get("values", {}).get("calc_1", ""),
            }

        return {
            "submitted_fields": {
                "ERp1": "4.56",
                "pAmas1": "3.45",
            },
            "errors_after_toggle": capture_error_messages(page),
            "few_decimals_before": before_flag,
            "few_decimals_after": after_flag,
            "displayed_changes": displayed_changes,
            "final_table_after_toggle": after,
        }
    finally:
        page.close()


def capture_non_identical_blend(browser) -> dict[str, object]:
    """Capture a non-identical two-beer blend with color and bitterness."""
    page = new_page(browser)
    try:
        fields = {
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
        }
        result = submit_scenario(page, fields)
        return {
            "submitted_fields": fields,
            **result,
        }
    finally:
        page.close()


def main() -> None:
    """Run the decimal and blend probes."""
    ensure_parent_dir(DECIMALS_OUTPUT)
    ensure_parent_dir(BLEND_OUTPUT)

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            decimals = capture_decimals_toggle(browser)
            DECIMALS_OUTPUT.write_text(json.dumps(decimals, indent=2, sort_keys=True))
            print(f"wrote {DECIMALS_OUTPUT}")

            blend = capture_non_identical_blend(browser)
            BLEND_OUTPUT.write_text(json.dumps(blend, indent=2, sort_keys=True))
            print(f"wrote {BLEND_OUTPUT}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
