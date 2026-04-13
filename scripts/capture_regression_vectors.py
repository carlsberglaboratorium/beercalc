"""Capture regression vectors from the live BeerCalc calculator.

This script uses Playwright to submit known scenarios through the legacy site
and writes all named form values after calculation to JSON fixtures.
"""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

from playwright.sync_api import Browser, Page, sync_playwright


BASE_URL = "http://beercalc.com/?action=calculator"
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


def capture_form_values(page: Page) -> dict[str, str]:
    """Return all named input values currently shown in the calculator form."""
    values = page.evaluate(
        """
        () => {
          const result = {};
          for (const element of document.querySelectorAll('form input[name]')) {
            if (element.type === 'radio') {
              if (element.checked) {
                result[element.name] = element.value;
              }
              continue;
            }
            result[element.name] = element.value ?? '';
          }
          return result;
        }
        """
    )
    return dict(sorted(values.items()))


def capture_error_messages(page: Page) -> list[str]:
    """Return any validation or solver messages shown by the site."""
    messages = page.locator("td.errorstyle").all_inner_texts()
    return [message.strip() for message in messages if message.strip()]


def capture_result_table(page: Page) -> dict[str, dict[str, object]]:
    """Return the visible calculator table as row/column values."""
    return page.evaluate(
        """
        () => {
          const columns = [
            "calc_1",
            "calc_2",
            "calc_3",
            "calc_4",
            "calc_5",
            "total_blend",
            "target",
          ];

          function cellValue(td) {
            const textInputs = [...td.querySelectorAll("input")]
              .filter((element) => !["radio", "submit", "hidden"].includes(element.type));
            if (textInputs.length > 0) {
              return textInputs.map((element) => element.value ?? "").join(" | ");
            }

            const checkedRadio = td.querySelector("input[type='radio']:checked");
            const text = td.innerText.replace(/\\s+/g, " ").trim();
            if (checkedRadio) {
              return text ? `${text} [checked:${checkedRadio.value}]` : `[checked:${checkedRadio.value}]`;
            }
            return text;
          }

          const table = document.querySelector("form table table");
          const result = {};
          if (!table) {
            return result;
          }

          for (const row of table.querySelectorAll(":scope > tbody > tr")) {
            const cells = [...row.querySelectorAll(":scope > td")];
            if (cells.length < 16) {
              continue;
            }

            const label = cells[0].innerText.replace(/\\s+/g, " ").trim();
            if (!label) {
              continue;
            }

            const unit = cells[1].innerText.replace(/\\s+/g, " ").trim();
            const values = {};
            const positions = [3, 5, 7, 9, 11, 13, 15];
            for (let index = 0; index < positions.length; index += 1) {
              values[columns[index]] = cellValue(cells[positions[index]]);
            }

            result[label] = {
              unit,
              values,
            };
          }

          return result;
        }
        """
    )


def reset_page(page: Page) -> None:
    """Load a fresh calculator page."""
    page.goto(BASE_URL, wait_until="domcontentloaded")
    page.wait_for_selector("form input[name='calculate']")


def run_scenario(browser: Browser, scenario: Scenario) -> dict[str, object]:
    """Submit one scenario and return its captured result."""
    page = browser.new_page(
        user_agent=(
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/136.0.0.0 Safari/537.36"
        )
    )
    try:
        reset_page(page)
        initial_values = capture_form_values(page)

        for name, value in scenario.fields.items():
            page.locator(f"input[name='{name}']").fill(value)

        if scenario.radio_value is not None:
            page.locator(
                f"input[name='freerun'][value='{scenario.radio_value}']"
            ).check()

        page.locator("input[name='calculate']").click()
        page.wait_for_load_state("domcontentloaded")
        page.wait_for_timeout(1500)

        final_values = capture_form_values(page)
        errors = capture_error_messages(page)
        final_table = capture_result_table(page)
        return {
            "scenario": scenario.identifier,
            "description": scenario.description,
            "url": page.url,
            "submitted_fields": scenario.fields,
            "selected_variable_component": scenario.radio_value,
            "errors": errors,
            "initial_values": initial_values,
            "final_values": final_values,
            "final_table": final_table,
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
                output_path.write_text(json.dumps(result, indent=2, sort_keys=True))
                print(f"wrote {output_path}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
