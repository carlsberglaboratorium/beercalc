"""Smoke tests for the public static BeerCalc app."""

from __future__ import annotations

import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import Browser, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def _serve_docs() -> tuple[ThreadingHTTPServer, str]:
    handler = lambda *args, **kwargs: SimpleHTTPRequestHandler(  # noqa: E731
        *args,
        directory=str(ROOT / "docs"),
        **kwargs,
    )
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    server._thread = thread  # type: ignore[attr-defined]
    return server, f"http://127.0.0.1:{server.server_port}/"


def test_static_app_single_beer_preset_renders_snapshot() -> None:
    server, base_url = _serve_docs()
    try:
        with sync_playwright() as playwright:
            browser: Browser = playwright.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": 1440, "height": 960})
            page.goto(base_url, wait_until="load")
            page.locator("[data-preset='single']").click()
            page.locator("#calculate-button").click()

            snapshot = page.evaluate("() => window.__beercalcSnapshot")
            status = page.locator("#status-message").inner_text()

            assert snapshot["ER%"]["values"]["calc_1"] == "4.56"
            assert snapshot["A%mas"]["values"]["calc_1"] == "3.45"
            assert "Add hl beer" in status
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
        server._thread.join(timeout=2)  # type: ignore[attr-defined]
