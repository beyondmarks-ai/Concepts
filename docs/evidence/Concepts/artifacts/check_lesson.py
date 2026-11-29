from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else (Path(__file__).resolve().parents[4] / "index.html").as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    page = browser.new_page(viewport={"width": 1400, "height": 900})
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    assert page.title().startswith("How an LLM works")
    assert page.locator("#back").is_disabled()
    assert page.locator("#world polygon").count() > 20
    page.screenshot(path=str(Path(__file__).with_name("lesson-desktop.png")))
    for scene in range(2, 6):
        page.locator("#next").click()
        assert page.locator("#counter").inner_text() == f"0{scene} / 05"
        assert page.locator("#world title").text_content().startswith(page.locator("#title").inner_text())
    page.locator("#next").click()
    diagram = page.locator("#world").inner_html()
    bounds = page.locator("#world").bounding_box()
    x, y = bounds["x"] + 150, bounds["y"] + 100
    page.mouse.move(x, y)
    page.mouse.down()
    page.mouse.move(x + 90, y)
    page.mouse.up()
    assert page.locator("#world").inner_html() != diagram
    page.locator("#reset").click()
    assert page.locator("#world").inner_html() == diagram
    page.clock.install()
    page.locator("#play").click()
    page.clock.fast_forward(9100)
    assert page.locator("#counter").inner_text() == "02 / 05"
    page.locator("#play").click()
    page.clock.fast_forward(9100)
    assert page.locator("#counter").inner_text() == "02 / 05"
    for width in (375, 768, 1024):
        page.set_viewport_size({"width":width,"height":850})
        page.get_by_role("button", name="04 Predict").click()
        assert page.locator("#title").inner_text() == "Score the next token"
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert not errors, errors
    print("Passed navigation, diagram rotation/reset, playback/pause and responsive width checks.")
