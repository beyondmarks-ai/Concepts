import json
from pathlib import Path
from urllib.request import urlopen
from playwright.sync_api import expect, sync_playwright

base = "http://127.0.0.1:3130/"
feed = json.load(urlopen(base + "api/ai-lessons"))
lesson = next(item for item in feed if item.get("company", {}).get("id") == "uber")
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    for width in (1440, 390):
        page = browser.new_page(viewport={"width": width, "height": 900})
        page.add_init_script("localStorage.setItem('cft-atlas:guided','off')")
        page.goto(base+"#/llm-basics/1")
        page.get_by_role("link", name="Company models", exact=True).click()
        table = page.get_by_role("table", name="Published concepts")
        expect(table.get_by_role("columnheader")).to_have_text(["Concept","Company","Azure service"])
        page.screenshot(path=Path(__file__).parent / f"company-concepts-{width}.png")
        page.get_by_role("searchbox").fill("nothing-matches-this-concept")
        expect(page.get_by_role("status")).to_contain_text("No matches")
        page.get_by_role("searchbox").fill("Uber")
        table.get_by_role("link", name=lesson["concept"], exact=True).click()
        expect(page).to_have_url(base+"#/"+lesson["id"]+"/1")
        expect(page.locator(".layer-over")).to_contain_text(lesson["steps"][0]["flows"][0]["arrivalText"],timeout=14000)
        page.get_by_role("link", name="Company models", exact=True).click()
        page.get_by_role("link", name="All companies", exact=True).click()
        page.get_by_role("searchbox").fill("Uber")
        page.locator('a[href="#/companies/uber"]').click()
        expect(page.get_by_role("heading", name="Uber", exact=True)).to_be_visible()
        expect(page.locator(".companies ol li")).to_have_count(len(lesson["lab"]))
        page.get_by_role("link", name="Watch the animated flow").click()
        expect(page.locator(".layer-over")).to_contain_text(lesson["steps"][0]["flows"][0]["arrivalText"],timeout=14000)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.close()
    browser.close()
print("Passed live company navigation, search, lab and animation on desktop and mobile.")
