"""Probe exact blend equations and target-solver behavior."""

from __future__ import annotations

import json
from pathlib import Path

from playwright.sync_api import sync_playwright

from beercalc_browser import ensure_parent_dir, new_page, submit_scenario


OUTPUT_PATH = Path("test_data/forensics/blend_equations_and_targets.json")

TARGET_BASE_FIELDS = {
    "ERp1": "4.56",
    "pAmas1": "3.45",
    "hl1": "100",
    "Color1": "20",
    "Bitterness1": "30",
    "ERp2": "2.00",
    "pAmas2": "1.50",
    "Color2": "10",
    "Bitterness2": "15",
}
SECONDARY_TARGET_BASE_FIELDS = {
    "ERp1": "4.56",
    "pAmas1": "3.45",
    "hl1": "100",
    "ERp2": "4.00",
    "pAmas2": "3.00",
}
TARGET_SCENARIOS = {
    "target_color_15": {
        **TARGET_BASE_FIELDS,
        "target_Color": "15",
    },
    "target_color_18": {
        **TARGET_BASE_FIELDS,
        "target_Color": "18",
    },
    "target_bitterness_25": {
        **TARGET_BASE_FIELDS,
        "target_Bitterness": "25",
    },
    "target_abv_3_0": {
        **TARGET_BASE_FIELDS,
        "target_pAmas": "3.0",
    },
    "target_extract_4_0": {
        **TARGET_BASE_FIELDS,
        "target_ERp": "4.0",
    },
    "target_oe_8_0": {
        **TARGET_BASE_FIELDS,
        "target_OEpP": "8.0",
    },
    "target_abv_3_2_closer_pair": {
        **SECONDARY_TARGET_BASE_FIELDS,
        "target_pAmas": "3.2",
    },
    "target_extract_4_2_closer_pair": {
        **SECONDARY_TARGET_BASE_FIELDS,
        "target_ERp": "4.2",
    },
    "target_oe_10_0_closer_pair": {
        **SECONDARY_TARGET_BASE_FIELDS,
        "target_OEpP": "10.0",
    },
}


def compute_candidate_checks(capture: dict[str, object]) -> dict[str, float]:
    """Compute equation checks from one blend capture."""
    table = capture["final_table"]

    def value(row: str, column: str) -> float:
        raw = table[row]["values"][column]
        return float(str(raw).replace(",", "."))

    kg_total = value("kgBeer", "total_blend")
    sg_total = value("SGBeer", "total_blend")
    hl_total = value("hl beer", "total_blend")

    candidates = {
        "hl_from_kg_and_sg": kg_total / (100 * sg_total),
        "oe_from_kgOE": 0.0,
        "er_from_kgER": 0.0,
        "amas_from_kgAlcohol": 0.0,
        "kgBOD5_from_bod5_and_hl": 0.0,
        "color_from_nominal_volumes": 0.0,
        "bitterness_from_component_kg": 0.0,
    }

    color_numerator = 0.0
    bitterness_numerator = 0.0
    nominal_volume_total = 0.0

    for column in ("calc_1", "calc_2", "calc_3", "calc_4", "calc_5"):
        raw_hl = table["hl beer"]["values"].get(column, "")
        raw_color = table["Color"]["values"].get(column, "")
        raw_bitterness = table["Bitterness"]["values"].get(column, "")
        raw_kg = table["kgBeer"]["values"].get(column, "")
        if not raw_hl:
            continue

        hl = float(str(raw_hl).replace(",", "."))
        nominal_volume_total += hl
        if raw_color:
            color_numerator += hl * float(str(raw_color).replace(",", "."))
        if raw_bitterness and raw_kg:
            bitterness_numerator += (
                float(str(raw_kg).replace(",", "."))
                * float(str(raw_bitterness).replace(",", "."))
            )

    if hl_total:
        candidates["kgBOD5_from_bod5_and_hl"] = (
            value("BOD5", "total_blend") * hl_total / 10
        )
        candidates["color_from_nominal_volumes"] = color_numerator / hl_total
    if kg_total:
        candidates["oe_from_kgOE"] = 100 * value("kgOE", "total_blend") / kg_total
        candidates["er_from_kgER"] = 100 * value("kgER", "total_blend") / kg_total
        candidates["amas_from_kgAlcohol"] = (
            100 * value("kgAlcohol", "total_blend") / kg_total
        )
        candidates["bitterness_from_component_kg"] = bitterness_numerator / kg_total
    candidates["nominal_volume_sum"] = nominal_volume_total
    return candidates


def main() -> None:
    """Run exact blend-equation checks and target-solver probes."""
    ensure_parent_dir(OUTPUT_PATH)

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        try:
            payload: dict[str, object] = {"target_scenarios": {}, "equation_checks": {}}

            # Reuse the equal-volume non-identical blend as the primary equation check.
            equal_volume_fields = {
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
            }
            page = new_page(browser)
            try:
                equal_volume_capture = submit_scenario(page, equal_volume_fields)
            finally:
                page.close()

            payload["equation_checks"]["non_identical_equal_volume"] = {
                "submitted_fields": equal_volume_fields,
                "capture": equal_volume_capture,
                "candidate_checks": compute_candidate_checks(equal_volume_capture),
            }

            for identifier, fields in TARGET_SCENARIOS.items():
                page = new_page(browser)
                try:
                    result = submit_scenario(page, fields, radio_value="2")
                finally:
                    page.close()
                payload["target_scenarios"][identifier] = {
                    "submitted_fields": fields,
                    **result,
                }

            OUTPUT_PATH.write_text(json.dumps(payload, indent=2, sort_keys=True))
            print(f"wrote {OUTPUT_PATH}")
        finally:
            browser.close()


if __name__ == "__main__":
    main()
