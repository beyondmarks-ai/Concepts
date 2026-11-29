"""Test the candidate with the production site bundle before it becomes visible in the feed."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import threading
from playwright.sync_api import sync_playwright, expect


def verify(lesson, site):
    class Handler(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=str(site)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(channel="msedge" if os.name=="nt" else None,
                                        args=["--no-sandbox","--disable-dev-shm-usage"])
            for width, height in [(1440,900),(390,844)]:
                page=browser.new_page(viewport={"width":width,"height":height}, service_workers="block")
                if os.getenv("BURST_LEDGER"): page.add_init_script("localStorage.setItem('cft-atlas:speed','1.5')")
                errors=[]
                page.on("pageerror",lambda e:errors.append(str(e)))
                page.route("**/api/ai-lessons", lambda r:r.fulfill(json=[lesson]))
                page.add_init_script("localStorage.setItem('cft-atlas:guided','off')")
                if lesson.get("company"):
                    page.add_init_script("""window.audioAttempts=0;
                      if(window.speechSynthesis) speechSynthesis.speak=()=>{window.audioAttempts++};
                      HTMLMediaElement.prototype.play=()=>{window.audioAttempts++;return Promise.resolve()}""")
                base=f"http://127.0.0.1:{server.server_port}/"
                if lesson.get("company"):
                    company=lesson["company"]
                    page.goto(base+"#/companies")
                    page.get_by_role("searchbox").fill(lesson.get("concept") or lesson["title"])
                    table=page.get_by_role("table",name="Published concepts")
                    table.locator(f'a[href="#/{lesson["id"]}/1"]').click()
                    expect(page).to_have_url(f"{base}#/{lesson['id']}/1")
                else:
                    page.goto(f"{base}#/{lesson['id']}/1")
                for index,scene in enumerate(lesson["steps"]):
                    page.locator("button.step").nth(index).click()
                    expect(page.locator(".screen__title")).to_have_text(scene["title"])
                    for flow in scene["flows"]:
                        end=flow["path"][-1]
                        expect(page.locator(f'.ent-over[data-entity="{end}"]')).to_contain_text(scene["set"][end]["tag"])
                    packet=page.locator(".pkt[transform]").first
                    expect(packet).to_be_visible(timeout=10000)
                    start=packet.get_attribute("transform")
                    page.wait_for_function("s=>document.querySelector('.pkt[transform]')?.getAttribute('transform') !== s",arg=start)
                    for flow in scene["flows"]:
                        end=flow["path"][-1]
                        expect(page.locator(f'.ent-over[data-entity="{end}"]')).to_contain_text(flow["arrivalText"],timeout=14000)
                    if page.evaluate("document.documentElement.scrollWidth > innerWidth"):
                        raise AssertionError("Horizontal page overflow")
                    if scene.get("variants"):
                        select=page.get_by_label("Scenario",exact=True)
                        for i,v in enumerate(scene["variants"][1:],1):
                            select.select_option(str(i))
                            expect(page.locator(f'.ent-over[data-entity="{end}"]')).to_contain_text(v["result"],timeout=14000)
                            expect(page.locator(".pickup-timeline output")).to_contain_text(v["trace"][-1][1])
                if lesson.get("company"):
                    page.get_by_title("Advance through the silent animation").click()
                    page.wait_for_timeout(1400)
                    if page.evaluate("window.audioAttempts"): raise AssertionError("Unexpected company lesson audio")
                if errors: raise AssertionError(errors)
                page.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
