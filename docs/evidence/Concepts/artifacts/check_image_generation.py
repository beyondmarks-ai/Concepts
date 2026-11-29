from pathlib import Path
from playwright.sync_api import sync_playwright, expect

OUT = Path(__file__).parent
BASE = "http://127.0.0.1:3130/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge")
    for width, height in [(1440, 900), (390, 844)]:
        page = browser.new_page(viewport={"width": width, "height": height})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        page.add_init_script("localStorage.setItem('cft-atlas:guided','off')")
        page.goto(BASE+"#/llm-basics/1")
        page.get_by_role("combobox").fill("How AI Generates Images")
        page.get_by_role("option").first.click()
        for index in range(7):
            page.locator("button.step").nth(index).click()
            stage = page.locator(".df-s" + str(index))
            expect(stage).to_be_visible()
            packet = stage.locator(".pkt[transform]").first
            expect(packet).to_be_visible(timeout=8000)
            start = packet.get_attribute("transform")
            page.wait_for_function("(start) => document.querySelector('.pkt[transform]')?.getAttribute('transform') !== start", arg=start)
            if index == 2:
                stage.get_by_role("button", name="still teal lake").click()
                expect(stage.locator(".layer-notes")).to_contain_text("Setting: calm water")
                expect(stage.locator(".layer-packets")).to_contain_text("still teal lake")
            if index == 3:
                stage.get_by_role("button", name="Seed 42").click()
                expect(stage.locator(".df-monitor image").last).to_have_attribute("href", "/assets/diffusion/steps-right.webp")
            if index == 4:
                slider = stage.get_by_role("slider")
                page.wait_for_function("Number(document.querySelector('#df-step').value) > 0", timeout=15000)
                slider.focus()
                slider.press("Home")
                expect(slider).to_have_value("0")
                slider.press("End")
                expect(slider).to_have_value("24")
                stage.get_by_role("button", name="Replay updates").click()
                expect(slider).to_have_value("0")
                page.wait_for_function("Number(document.querySelector('#df-step').value) >= 5", timeout=15000)
            if index == 5:
                page.wait_for_function("Number(document.querySelector('.df-monitor svg svg')?.getAttribute('width')) >= 150", timeout=15000)
            if index in [0, 4, 6]:
                page.screenshot(path=OUT / f"image-generation-{width}-{index+1}.png", animations="disabled")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert not errors, errors
        page.close()
    browser.close()
print("Passed search, seven scenes, image loads, phrase and seed controls, slider, replay and layout on desktop and mobile.")
