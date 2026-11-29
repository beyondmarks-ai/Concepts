from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="msedge")
    ctx=browser.new_context()
    p=ctx.new_page()
    p.goto("http://127.0.0.1:3130/")
    p.evaluate("navigator.serviceWorker.ready")
    p.wait_for_function("navigator.serviceWorker.controller!==null")
    p.goto("http://127.0.0.1:3130/#/llm-basics/1")
    p.wait_for_selector(".screen__title")
    result=p.evaluate("""async()=>{const url='/course-audio/llm-basics/1.mp3';let r=await fetch(url,{headers:{Range:'bytes=12-99'}});return [r.status,(await r.arrayBuffer()).byteLength]}""")
    assert result==[206,88],result
    p.wait_for_timeout(1300)
    ctx.set_offline(True)
    p.reload(wait_until="domcontentloaded")
    p.wait_for_selector(".stage__svg",timeout=15000)
    assert p.locator(".screen__title").inner_text()=="It starts with a prompt"
    result=p.evaluate("""async()=>{let r=await fetch('/course-audio/llm-basics/1.mp3',{headers:{Range:'bytes=400-799'}});return [r.status,(await r.arrayBuffer()).byteLength]}""")
    assert result==[206,400],result
    print("Previously visited lesson reloaded offline and cached narration served byte ranges.")

