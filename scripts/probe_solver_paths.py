"""Probe single-beer BeerCalc input-pair solver compatibility."""

from __future__ import annotations

import itertools
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

from beercalc_browser import ensure_parent_dir, new_page, submit_scenario


OUTPUT_PATH = Path("test_data/forensics/single_beer_solver_matrix.json")
BASELINE_FIELDS = {
    "ERp1": "4.56",
    "pAmas1": "3.45",
}
KEY_ROWS = [
    "OE%P",
    "ER%",
    "EA%",
    "RDF%ASBC",
    "RDF%Classic",
    "ADF%",
    "A%mas",
    "A%vol",
    "SGA",
    "SGE",
    "SGBeer",
]
PAIR_FIELDS = [
    "OEpP1",
    "ERp1",
    "EAp1",
    "RDFpASBC1",
    "RDFpClassic1",
    "ADFp1",
    "pAmas1",
    "pAvol1",
    "SGA1",
    "SGE1",
    "SGBeer1",
]
FIELD_TO_ROW = {
    "OEpP1": "OE%P",
    "ERp1": "ER%",
    "EAp1": "EA%",
    "RDFpASBC1": "RDF%ASBC",
    "RDFpClassic1": "RDF%Classic",
    "ADFp1": "ADF%",
    "pAmas1": "A%mas",
    "pAvol1": "A%vol",
    "SGA1": "SGA",
    "SGE1": "SGE",
    "SGBeer1": "SGBeer",
}


def calc1_row_map(final_table: dict[str, dict[str, object]]) -> dict[str, str]:
    """Return the visible `calc_1` values keyed by row label."""
    result: dict[str, str] = {}
    for row, row_data in final_table.items():
        value = row_data["values"].get("calc_1", "")
        if value:
            result[row] = value
    return result


def parse_float(text: str) -> float | None:
    """Parse a BeerCalc numeric cell when possible."""
    try:
        return float(text)
    except ValueError:
        return None


def compare_against_baseline(
    candidate_rows: dict[str, str],
    baseline_rows: dict[str, str],
    tolerance: float = 1e-6,
) -> dict[str, object]:
    """Compare candidate output rows to the known-good baseline."""
    comparisons: dict[str, object] = {}
    all_match = True

    for row in KEY_ROWS:
        baseline_value = baseline_rows.get(row)
        candidate_value = candidate_rows.get(row)
        if baseline_value is None or candidate_value is None:
            comparisons[row] = {
                "baseline": baseline_value,
                "candidate": candidate_value,
                "match": False,
                "reason": "missing",
            }
            all_match = False
            continue

        baseline_number = parse_float(baseline_value)
        candidate_number = parse_float(candidate_value)
        if baseline_number is None or candidate_number is None:
            match = baseline_value == candidate_value
        else:
            match = abs(candidate_number - baseline_number) <= tolerance

        comparisons[row] = {
            "baseline": baseline_value,
            "candidate": candidate_value,
            "match": match,
        }
        all_match = all_match and match

    return {
        "all_match": all_match,
        "comparisons": comparisons,
    }


def non_warning_errors(errors: list[str]) -> list[str]:
    """Filter out the expected unused-column warnings."""
    return [error for error in errors if not error.startswith("Less than 2 yellow numbers")]


def main() -> None:
    """Probe pairwise solver paths and write a compatibility matrix."""
    ensure_parent_dir(OUTPUT_PATH)

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            baseline_page = new_page(browser)
            try:
                baseline_capture = submit_scenario(baseline_page, BASELINE_FIELDS)
                baseline_rows = calc1_row_map(baseline_capture["final_table"])
            finally:
                baseline_page.close()

            results = []
            for left_field, right_field in itertools.combinations(PAIR_FIELDS, 2):
                probe_fields = {
                    left_field: baseline_capture["final_values"].get(left_field, "")
                    or baseline_rows.get(FIELD_TO_ROW[left_field], ""),
                    right_field: baseline_capture["final_values"].get(right_field, "")
                    or baseline_rows.get(FIELD_TO_ROW[right_field], ""),
                }

                page = new_page(browser)
                try:
                    capture = submit_scenario(page, probe_fields)
                finally:
                    page.close()

                candidate_rows = calc1_row_map(capture["final_table"])
                comparison = compare_against_baseline(candidate_rows, baseline_rows)
                critical_errors = non_warning_errors(capture["errors"])
                results.append(
                    {
                        "pair": [left_field, right_field],
                        "submitted_fields": probe_fields,
                        "errors": capture["errors"],
                        "critical_errors": critical_errors,
                        "baseline_match": comparison["all_match"],
                        "success": not critical_errors and comparison["all_match"],
                        "row_comparison": comparison["comparisons"],
                    }
                )

            payload = {
                "baseline_submitted_fields": BASELINE_FIELDS,
                "baseline_rows": baseline_rows,
                "pair_fields": PAIR_FIELDS,
                "results": results,
            }
            OUTPUT_PATH.write_text(json.dumps(payload, indent=2, sort_keys=True))
            print(f"wrote {OUTPUT_PATH}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
