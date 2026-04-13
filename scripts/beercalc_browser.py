"""Shared browser helpers for live BeerCalc forensics."""

from __future__ import annotations

from pathlib import Path

from playwright.sync_api import Browser, Page


BASE_URL = "http://beercalc.com/?action=calculator"
BROWSER_USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/136.0.0.0 Safari/537.36"
)
RESULT_COLUMNS = [
    "calc_1",
    "calc_2",
    "calc_3",
    "calc_4",
    "calc_5",
    "total_blend",
    "target",
]


def new_page(browser: Browser) -> Page:
    """Create a Playwright page with a stable browser-like user agent."""
    return browser.new_page(user_agent=BROWSER_USER_AGENT)


def reset_page(page: Page) -> None:
    """Load a fresh calculator page."""
    page.goto(BASE_URL, wait_until="domcontentloaded")
    page.wait_for_selector("form input[name='calculate']")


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
        (columns) => {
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
        """,
        RESULT_COLUMNS,
    )


def submit_scenario(
    page: Page,
    fields: dict[str, str],
    radio_value: str | None = None,
    wait_ms: int = 1500,
) -> dict[str, object]:
    """Submit one calculator scenario and return a normalized capture."""
    reset_page(page)
    initial_values = capture_form_values(page)

    for name, value in fields.items():
        page.locator(f"input[name='{name}']").fill(value)

    if radio_value is not None:
        page.locator(f"input[name='freerun'][value='{radio_value}']").check()

    page.locator("input[name='calculate']").click()
    page.wait_for_load_state("domcontentloaded")
    page.wait_for_timeout(wait_ms)

    return {
        "url": page.url,
        "selected_variable_component": radio_value,
        "initial_values": initial_values,
        "final_values": capture_form_values(page),
        "errors": capture_error_messages(page),
        "final_table": capture_result_table(page),
    }


def ensure_parent_dir(path: Path) -> None:
    """Create the parent directory for an output path."""
    path.parent.mkdir(parents=True, exist_ok=True)
