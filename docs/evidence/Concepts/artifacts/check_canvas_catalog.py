"""Verify that the canvas library exposes the complete currently installed course catalog."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parents[4]
base="http://127.0.0.1:3130/"
bundled=json.loads((root/"app/catalog.json").read_text(encoding="utf8"))
expected={"#/canvas/atlas/"+url.split("/")[2] for track in bundled for module in track["modules"] for _,url in module["lessons"]}
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="msedge")
    page=browser.new_page(service_workers="block",reduced_motion="reduce")
    page.goto(base+"#/canvas/example")
    page.get_by_role("button",name="Workflow library").click()
    page.get_by_role("tab",name="AI Atlas",exact=True).click()
    links=page.locator(".qc-main-link")
    published=page.request.get(base+"api/ai-lessons").json()
    expected.update("#/canvas/atlas/"+row["id"] for row in published)
    routes=links.evaluate_all("links=>links.map(a=>a.hash)")
    assert len(routes)==len(expected) and set(routes)==expected
    search=page.get_by_role("searchbox",name="Search library")
    search.fill("How AI Generates Images")
    expect(links).to_have_count(1)
    links.click()
    expect(page.locator(".df-stage")).to_be_visible()
    page.set_viewport_size({"width":390,"height":844})
    page.locator(".qc-outline summary").click()
    page.get_by_label("Chapter",exact=True).select_option("2")
    expect(page.locator(".qc-caption small")).to_contain_text("3 / 7")
    page.get_by_role("button",name="paper",exact=False).first.click()
    page.wait_for_function("Array.from(document.querySelectorAll('.df-stage .ent')).filter(el=>getComputedStyle(el).opacity=== '1').length>=3")
    page.screenshot(path=str(Path(__file__).with_name("catalog-canvas-phone.png")))
    for route in routes:
        page.evaluate("hash=>location.hash=hash",route)
        page.wait_for_function("""hash=>location.hash===hash &&
          document.querySelector('.qc-atlas .qc-conversation') &&
          document.querySelector('.stage__svg,.df-stage')""",arg=route)
        # Match the lesson's first scene so a previous route cannot satisfy the check.
        lesson_id=route.split("/")[-1]
        data=next((row for row in published if row["id"]==lesson_id),None)
        if data is None:data=json.loads((root/"atlas/lessons"/(lesson_id+".json")).read_text(encoding="utf8"))
        expect(page.locator(".qc-caption small")).to_contain_text(data["steps"][0]["title"])
        expect(page.locator(".qc-conversation b")).to_have_text(["Maya","Leo"])
    print(f"Verified {len(routes)} unique catalog links and their opening scenes.")
    browser.close()

