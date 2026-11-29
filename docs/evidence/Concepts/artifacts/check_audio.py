from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    page=pw.chromium.launch(channel="msedge").new_page()
    errors=[]
    clips=set()
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: clips.add(r.url) if "/narration/" in r.url and r.status in (200,206) else None)
    page.goto("http://127.0.0.1:3130/review/llm-basics")
    page.get_by_role("button",name="Start narration").click()
    page.wait_for_function("document.querySelector('audio').currentTime>.15")
    for _ in range(2): page.get_by_title("Narration and animation speed").click()
    page.wait_for_url("**#/llm-basics/2",timeout=30000)
    assert page.locator("audio").evaluate("a=>a.playbackRate") == 2
    page.get_by_role("button",name="Guided mode",exact=True).click()
    page.get_by_role("button",name="Narration voice",exact=True).click()
    assert page.locator("audio").evaluate("a=>a.muted")
    def finish_clip():
        page.locator("audio").evaluate("a=>{if(Number.isFinite(a.duration))a.currentTime=a.duration}")
        page.wait_for_timeout(350)
    for _ in range(12):finish_clip()
    assert page.url.endswith("/2")
    page.get_by_role("button",name="Guided mode",exact=True).click()
    for _ in range(135):
        finish_clip()
        if page.locator(".coursehead small").inner_text().startswith("1/"): break
    assert page.url.endswith("/8"), (page.url, len(clips), errors, page.locator("audio").evaluate("a=>[a.src,a.paused,a.ended,a.currentTime,a.duration]"),page.locator(".guided").get_attribute("aria-pressed"))
    assert page.locator(".coursehead small").inner_text().startswith("1/")
    assert len(clips)==37,len(clips)
    assert not errors, errors
    print("Audio playback, mute, 2x speed, manual hold, guided completion and all 37 audio cues passed.")




