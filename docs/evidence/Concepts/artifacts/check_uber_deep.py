"""Check the live deep lesson's graph, sources and downloadable student lab."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

base = "http://127.0.0.1:3130/"
lesson = "#/ai-lab-uber-eats-courier-departure-time/"
out = Path(__file__).parent
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    for width,height in [(1440,900),(390,844)]:
        page = browser.new_page(viewport={"width":width,"height":height},service_workers="block")
        page.add_init_script("localStorage.setItem('cft-atlas:guided','off')")
        page.goto(base+lesson+"10")
        slider = page.get_by_role("slider",name="Items on ticket")
        expect(slider).to_have_value("2")
        slider.focus()
        slider.press("End")
        expect(page.locator(".prep-fit output")).to_have_text("15 min predicted")
        slider.press("Home")
        expect(page.locator(".prep-fit output")).to_have_text("6 min predicted")
        slider.press("ArrowRight")
        expect(page.locator(".prep-fit output")).to_have_text("9 min predicted")
        expect(page.locator('.ent-over[data-entity="fit"]')).to_contain_text("Fit")
        assert page.locator("button.step").count()==14
        page.screenshot(path=out/f"uber-deep-fit-{width}.png")
        page.goto(base+lesson+"6")
        if width==1440:
            expect(page.get_by_role("link",name="Read Uber Engineering’s account")).to_have_attribute("href","https://www.uber.com/en-US/blog/uber-eats-trip-optimization/")
        page.goto(base+"#/companies/uber")
        link=page.get_by_role("link",name="Download the pickup notebook")
        with page.expect_download() as download: link.click()
        assert download.value.suggested_filename=="uber-pickup.ipynb"
        notebook=json.loads(Path(download.value.path()).read_text(encoding="utf8"))
        assert notebook["nbformat"]==4 and len(notebook["cells"])==11
        page.close()
    browser.close()
print("Verified live 14-scene route, graph controls and notebook downloads on desktop and mobile.")
