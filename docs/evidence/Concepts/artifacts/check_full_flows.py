"""Check the complete app through its desktop and phone interfaces."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright,expect

BASE="http://127.0.0.1:3130"
OUT=Path(__file__).parent

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="msedge")
    ctx=browser.new_context(viewport={"width":1440,"height":900},accept_downloads=True)
    p=ctx.new_page()
    p.set_default_timeout(9000)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.on("response",lambda r:errors.append(f"{r.status} {r.url}") if r.status>=400 else None)
    p.on("dialog",lambda dialog:dialog.accept())
    p.add_init_script("""window.played=[];const AudioClass=window.Audio;window.Audio=class extends AudioClass{
      constructor(...args){super(...args);window.played.push(this)}
    }""")
    p.goto(BASE)
    expect(p.get_by_role("heading",level=1)).to_contain_text("AI agents")
    p.get_by_role("combobox").fill("vector clock")
    option=p.get_by_role("option").first
    expect(option).to_contain_text("Clocks, Ordering")
    option.click()
    expect(p.locator(".screen__title")).to_contain_text("Vector clocks")
    p.wait_for_function("window.played.some(a=>a.currentSrc.includes('/course-audio/') && a.currentTime>0.1)")
    track=p.evaluate("window.played.findLast(a=>a.currentTime>.1).currentSrc")
    assert "/sd-time-ids/" in track
    p.get_by_title("Guided mode narrates each scene and moves on by itself").click()
    p.get_by_role("button",name="Appearance",exact=True).click()
    p.get_by_role("button",name="Midnight",exact=False).click()
    expect(p.locator("html")).to_have_attribute("data-theme","dark")
    p.get_by_role("button",name="Flat cards",exact=True).click()
    p.get_by_role("button",name="Ocean",exact=False).click()
    p.get_by_role("button",name="Isometric 3D",exact=True).click()
    p.keyboard.press("Escape")
    p.goto(BASE+"/#/playground")
    p.locator(".pg-modal").get_by_role("button",name="Secure web app + SQL",exact=False).click()
    p.wait_for_function("localStorage.getItem('cft-atlas:playground:v1')?.includes('Secure web app')")
    p.get_by_text("Checks",exact=True).first.click()
    p.get_by_role("button",name="Build guide",exact=True).first.click()
    expect(p.locator(".pg-modal")).to_contain_text("steps to build")
    p.keyboard.press("Escape")
    p.get_by_role("button",name="Export",exact=True).click()
    with p.expect_download() as download:
        p.get_by_text("Design file (.json)",exact=True).click()
    design=json.loads(download.value.path().read_text(encoding="utf-8-sig"))
    assert "Contoso" in json.dumps(design)
    p.locator("input[type=file]").set_input_files({"name":"verified-design.json","mimeType":"application/json","buffer":json.dumps(design).encode()})
    p.reload()
    expect(p.locator("body")).to_contain_text("vnet-shop-prod")
    p.screenshot(path=str(OUT/"full-playground.png"))

    for bank in ("dsa","sys"):
        p.goto(BASE+"/#/practice/"+bank)
        p.get_by_role("button",name="Start mock exam").click()
        for _ in range(50):
            radios=p.get_by_role("radio")
            if radios.count():
                radios.first.click()
                break
            p.get_by_role("button",name="Next",exact=False).first.click()
        else: raise AssertionError("No selectable question")
        p.get_by_role("button",name="Finish",exact=True).click()
        p.get_by_role("button",name="Review answers",exact=True).click()
        expect(p.locator("body")).to_contain_text("Review")
        print("Practice grading and review passed:",bank)
    p.goto(BASE+"/#/exam")
    expect(p.locator(".xcard__go").first).to_be_visible()
    tracks=p.locator(".xcard__go").evaluate_all("as=>as.map(a=>a.hash)")
    for route in tracks:
        p.goto(BASE+"/"+route)
        expect(p.get_by_role("heading",name="Skills measured")).to_be_visible()
        assert p.get_by_role("link",name="Register on AI Atlas",exact=False).get_attribute("href")=="https://aiatlas.codefirsttech.ai/"+route
    p.goto(BASE+"/#/verify")
    expect(p.get_by_label("Credential ID")).to_be_visible()
    p.get_by_label("Credential ID").fill("CFT-TEST")
    expect(p.get_by_role("button",name="Verify on AI Atlas",exact=False)).to_be_enabled()

    p.goto(BASE+"/#/llm-basics/3")
    expect(p.locator(".screen__title")).to_have_text("Inside the transformer")
    p.wait_for_timeout(1800)
    p.screenshot(path=str(OUT/"full-lesson.png"))
    p.set_viewport_size({"width":390,"height":844})
    p.locator(".bnav").get_by_text("Explain",exact=True).click()
    expect(p.locator("body")).to_contain_text("embedding")
    p.locator(".bnav").get_by_text("Lesson",exact=True).click()
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
    p.screenshot(path=str(OUT/"full-mobile.png"))
    assert not errors,errors[:10]
    print("Search, recording playback, appearance, saved design export/import, build guide, exam handoffs and mobile layout passed.")


