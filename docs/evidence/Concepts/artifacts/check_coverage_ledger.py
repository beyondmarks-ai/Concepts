"""Exercise real ledger coverage and simulate a concurrent publisher in-browser."""
import json
from urllib.request import urlopen, Request
from urllib.error import HTTPError
from playwright.sync_api import sync_playwright, expect

base="http://127.0.0.1:3130/"
r=urlopen(base+"api/ai-lessons")
tag=r.headers["etag"]
feed=json.load(r)
try:
    urlopen(Request(base+"api/ai-lessons",headers={"If-None-Match":tag}))
except HTTPError as err:
    assert err.code==304
else:
    raise AssertionError("Expected conditional feed request to return 304")
cases=[l for l in feed if l.get("company")]
uber=next(l for l in cases if l["company"]["id"]=="uber")
with sync_playwright() as pw:
    b=pw.chromium.launch(channel="msedge")
    for width in [390,1440]:
        p=b.new_page(viewport={"width":width,"height":900},service_workers="block")
        p.goto(base+"#/companies")
        p.get_by_role("searchbox").fill("Uber")
        row=p.get_by_role("row").filter(has=p.get_by_text(uber["concept"],exact=True))
        expect(row).to_contain_text("14 scenes")
        expect(row).to_contain_text(uber["published"])
        p.get_by_role("link",name="All companies",exact=True).click()
        p.get_by_label("Concept coverage").select_option("covered")
        p.get_by_role("searchbox").fill("Uber")
        expect(p.get_by_role("link",name="Uber",exact=True)).to_be_visible()
        p.get_by_label("Concept coverage").select_option("open")
        expect(p.get_by_role("link",name="Uber",exact=True)).to_have_count(0)
        p.get_by_role("link",name="Coverage ledger").click()
        expect(p.get_by_role("table",name="Published concepts")).to_be_visible()
        extra={**uber,"id":"ai-lab-ledger-test","concept":"Ledger refresh test","company":{"id":"example","name":"Example"}}
        p.route("**/api/ai-lessons",lambda route:route.fulfill(json=[*feed,extra]))
        with p.expect_response("**/api/ai-lessons",timeout=8000):
            p.evaluate("window.dispatchEvent(new Event('focus'))")
        p.get_by_role("searchbox").fill("Ledger refresh test")
        p.get_by_role("link",name=extra["concept"]).click()
        expect(p.locator(".screen__title")).to_have_text(uber["steps"][0]["title"])
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        p.close()
    b.close()
print(len(cases),"published company records;",sum(len(l["steps"]) for l in cases),"scenes. Ledger checks passed.")
