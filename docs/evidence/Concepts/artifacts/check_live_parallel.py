import json,urllib.request
from playwright.sync_api import sync_playwright, expect
from pathlib import Path
base="http://127.0.0.1:3130/"
feed=json.load(urllib.request.urlopen(base+"api/ai-lessons"))
lessons=[l for l in feed if l.get("workbook")]
if not lessons: raise SystemExit("Awaiting first publication")
lesson=lessons[-1]
index=next(i for i,s in enumerate(lesson["steps"],1) if s.get("variants"))
with sync_playwright() as p:
    browser=p.chromium.launch(channel="msedge")
    for width,height in [(1440,900),(390,844)]:
        page=browser.new_page(viewport={"width":width,"height":height},service_workers="block")
        page.goto(base+"#/"+lesson["id"]+"/"+str(index))
        s=lesson["steps"][index-1]
        page.get_by_label("Scenario",exact=True).select_option("1")
        expect(page.locator(".pickup-timeline output")).to_contain_text(s["variants"][1]["result"],timeout=15000)
        page.goto(base+"#/companies/"+lesson["company"]["id"])
        with page.expect_download() as dl:page.get_by_text("Download the worked notebook",exact=True).click()
        assert json.loads(Path(dl.value.path()).read_text(encoding="utf8"))==lesson["workbook"]
        page.close()
    browser.close()
print(len(lessons),"new lessons. Verified",lesson["id"],len(lesson["steps"]),"scenes; scenario",index)
