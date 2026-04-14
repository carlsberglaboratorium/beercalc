"""Compare supported local clone outputs against the live BeerCalc site."""

from __future__ import annotations

import functools
import math
import sys
import threading
from dataclasses import dataclass
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

import pytest
from playwright.sync_api import Browser, Page, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
sys.path.append(str(ROOT / "scripts"))

from beercalc_browser import new_page as new_live_page  # noqa: E402
from beercalc_browser import submit_scenario  # noqa: E402


LOCAL_COLUMNS = ["calc_1", "calc_2", "calc_3", "calc_4", "calc_5", "total_blend", "target"]


@dataclass(frozen=True)
class Comparison:
    row_label: str
    column: str
    tolerance: float


@dataclass(frozen=True)
class Scenario:
    name: str
    live_fields: dict[str, str]
    local_beers: list[dict[str, str]]
    live_radio_value: str | None
    local_variable_index: int
    local_target: dict[str, str]
    comparisons: tuple[Comparison, ...]


SCENARIOS: tuple[Scenario, ...] = (
    Scenario(
        name="single_beer_er_amas",
        live_fields={"ERp1": "4.56", "pAmas1": "3.45", "hl1": "100"},
        local_beers=[
            {"beername": "Reference beer", "er": "4.56", "amas": "3.45", "hl": "100"},
            {},
            {},
            {},
            {},
        ],
        live_radio_value=None,
        local_variable_index=0,
        local_target={},
        comparisons=(
            Comparison("OE%P", "calc_1", 0.0001),
            Comparison("ER%", "calc_1", 0.0001),
            Comparison("EA%", "calc_1", 0.01),
            Comparison("RDF%ASBC", "calc_1", 0.1),
            Comparison("RDF%Classic", "calc_1", 0.1),
            Comparison("ADF%", "calc_1", 0.1),
            Comparison("A%mas", "calc_1", 0.0001),
            Comparison("A%vol", "calc_1", 0.02),
            Comparison("SGA", "calc_1", 0.0001),
            Comparison("SGE", "calc_1", 0.0001),
            Comparison("SGBeer", "calc_1", 0.0002),
            Comparison("TMXD°", "calc_1", 0.0001),
            Comparison("FRZP°", "calc_1", 0.01),
            Comparison("BOD5", "calc_1", 0.05),
            Comparison("hl beer", "calc_1", 0.0001),
            Comparison("kgBeer", "calc_1", 1.0),
            Comparison("kgER", "calc_1", 0.5),
            Comparison("kgAlcohol", "calc_1", 0.5),
            Comparison("kgBOD5", "calc_1", 0.5),
        ),
    ),
    Scenario(
        name="single_beer_oe_sg_beer",
        live_fields={"OEpP1": "11.2745850", "SGBeer1": "1.01168263", "hl1": "100"},
        local_beers=[
            {"beername": "Reference beer", "oe": "11.2745850", "sg_beer": "1.01168263", "hl": "100"},
            {},
            {},
            {},
            {},
        ],
        live_radio_value=None,
        local_variable_index=0,
        local_target={},
        comparisons=(
            Comparison("OE%P", "calc_1", 0.0001),
            Comparison("ER%", "calc_1", 0.01),
            Comparison("EA%", "calc_1", 0.02),
            Comparison("A%mas", "calc_1", 0.01),
            Comparison("A%vol", "calc_1", 0.02),
            Comparison("SGA", "calc_1", 0.0002),
            Comparison("SGE", "calc_1", 0.0002),
            Comparison("SGBeer", "calc_1", 0.0002),
            Comparison("kgBeer", "calc_1", 1.0),
        ),
    ),
    Scenario(
        name="non_identical_blend",
        live_fields={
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
        local_beers=[
            {"beername": "Beer 1", "er": "4.56", "amas": "3.45", "hl": "100", "color": "20", "bitterness": "30"},
            {"beername": "Beer 2", "er": "2.00", "amas": "1.50", "hl": "100", "color": "10", "bitterness": "15"},
            {},
            {},
            {},
        ],
        live_radio_value=None,
        local_variable_index=1,
        local_target={},
        comparisons=(
            Comparison("OE%P", "total_blend", 0.0005),
            Comparison("ER%", "total_blend", 0.01),
            Comparison("A%mas", "total_blend", 0.01),
            Comparison("A%vol", "total_blend", 0.02),
            Comparison("SGA", "total_blend", 0.0002),
            Comparison("SGE", "total_blend", 0.0002),
            Comparison("SGBeer", "total_blend", 0.0002),
            Comparison("BOD5", "total_blend", 0.05),
            Comparison("hl beer", "total_blend", 0.05),
            Comparison("Color", "total_blend", 0.01),
            Comparison("Bitterness", "total_blend", 0.01),
            Comparison("kgBeer", "total_blend", 1.0),
        ),
    ),
    Scenario(
        name="target_color",
        live_fields={
            "ERp1": "4.56",
            "pAmas1": "3.45",
            "hl1": "100",
            "Color1": "20",
            "Bitterness1": "30",
            "ERp2": "2.00",
            "pAmas2": "1.50",
            "Color2": "10",
            "Bitterness2": "15",
            "target_Color": "15",
        },
        local_beers=[
            {"beername": "Beer 1", "er": "4.56", "amas": "3.45", "hl": "100", "color": "20", "bitterness": "30"},
            {"beername": "Beer 2", "er": "2.00", "amas": "1.50", "hl": "", "color": "10", "bitterness": "15"},
            {},
            {},
            {},
        ],
        live_radio_value="2",
        local_variable_index=1,
        local_target={"color": "15"},
        comparisons=(
            Comparison("hl beer", "calc_2", 0.05),
            Comparison("Color", "total_blend", 0.01),
            Comparison("Bitterness", "total_blend", 0.02),
        ),
    ),
)


def _numeric_value(table: dict[str, Any], row_label: str, column: str) -> float:
    raw = table[row_label]["values"][column]
    return float(str(raw).replace(",", "."))


def _capture_local_result_table(page: Page) -> dict[str, dict[str, Any]]:
    return page.evaluate(
        """
        (columns) => {
          function cellValue(td) {
            const inputs = [...td.querySelectorAll("input")]
              .filter((element) => !["radio", "submit", "hidden"].includes(element.type));
            if (inputs.length > 0) {
              return inputs.map((element) => element.value ?? "").join(" | ");
            }
            return td.innerText.replace(/\\s+/g, " ").trim();
          }

          const result = {};
          for (const row of document.querySelectorAll("#matrix-body > tr")) {
            const cells = [...row.querySelectorAll(":scope > td")];
            if (cells.length < 9) {
              continue;
            }

            const label = cells[0].innerText.replace(/\\s+/g, " ").trim();
            if (!label) {
              continue;
            }

            const unit = cells[1].innerText.replace(/\\s+/g, " ").trim();
            const values = {};
            for (let index = 0; index < columns.length; index += 1) {
              values[columns[index]] = cellValue(cells[index + 2]);
            }

            result[label] = { unit, values };
          }

          return result;
        }
        """,
        LOCAL_COLUMNS,
    )


def _fill_local_clone(
    page: Page,
    base_url: str,
    beers: list[dict[str, str]],
    variable_index: int,
    target: dict[str, str],
) -> dict[str, dict[str, Any]]:
    page.goto(base_url, wait_until="load")
    page.wait_for_selector("#calculate-button")

    for index, beer in enumerate(beers):
        for field_name, value in beer.items():
            page.locator(f"[data-row='{field_name}'][data-index='{index}']").fill(value)

    page.locator(f"#variable-row input[name='variable-component'][value='{variable_index}']").check()

    for field_name, value in target.items():
        page.locator(f"[data-target='{field_name}']").fill(value)

    page.locator("#calculate-button").click()
    page.wait_for_timeout(200)
    return _capture_local_result_table(page)


@pytest.fixture(scope="session")
def clone_server_url() -> str:
    docs_dir = ROOT / "docs"
    handler = functools.partial(SimpleHTTPRequestHandler, directory=str(docs_dir))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_port}/"
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=2)


@pytest.fixture(scope="session")
def browser() -> Browser:
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            yield browser
        finally:
            browser.close()


@pytest.mark.parametrize("scenario", SCENARIOS, ids=[scenario.name for scenario in SCENARIOS])
def test_supported_clone_outputs_track_live_beercalc(
    browser: Browser,
    clone_server_url: str,
    scenario: Scenario,
) -> None:
    live_page = new_live_page(browser)
    clone_page = browser.new_page()

    try:
        live_capture = submit_scenario(
            live_page,
            scenario.live_fields,
            radio_value=scenario.live_radio_value,
            wait_ms=1500,
        )
        clone_table = _fill_local_clone(
            clone_page,
            clone_server_url,
            scenario.local_beers,
            scenario.local_variable_index,
            scenario.local_target,
        )
    finally:
        live_page.close()
        clone_page.close()

    live_table = live_capture["final_table"]

    mismatches: list[str] = []
    for comparison in scenario.comparisons:
        live_value = _numeric_value(live_table, comparison.row_label, comparison.column)
        clone_value = _numeric_value(clone_table, comparison.row_label, comparison.column)
        delta = abs(live_value - clone_value)
        if not math.isfinite(delta) or delta > comparison.tolerance:
            mismatches.append(
                f"{comparison.row_label} {comparison.column}: "
                f"live={live_value:.8f} clone={clone_value:.8f} delta={delta:.8f} "
                f"tolerance={comparison.tolerance:.8f}"
            )

    assert not mismatches, "\n".join(mismatches)
