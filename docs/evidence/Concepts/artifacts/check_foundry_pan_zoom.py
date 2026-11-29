"""Check pointer focus, cursor-anchored zoom and fixed subtitles on the Foundry canvas."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="msedge")
    for width,height in [(1100,820),(390,844)]:
        page=browser.new_page(viewport={"width":width,"height":height})
        page.goto("http://127.0.0.1:3130/#/canvas/atlas/azure-openai")
        page.locator(".stage__svg").wait_for()
        page.wait_for_function("Array.from(document.querySelectorAll('.stage__svg .ent')).filter(el=>getComputedStyle(el).opacity === '1').length>=3")
        page.evaluate("document.documentElement.dataset.palette='midnight';document.documentElement.dataset.theme='dark'")
        board=page.locator(".qc-board")
        world=page.locator(".qc-world")
        footer=page.locator(".qc-story")
        initial=footer.bounding_box()
        assert board.bounding_box()==dict(x=0,y=0,width=width,height=height)
        x,y=width//2,height//2
        page.mouse.move(x-50,y-35)
        page.mouse.down()
        page.mouse.move(x,y,steps=8)
        page.mouse.up()
        expect(board).to_have_css("outline-style","none")
        before=world.bounding_box()
        page.mouse.wheel(0,-330)
        page.wait_for_function("document.querySelector('.qc-board').style.backgroundSize!=='24px 24px'")
        after=world.bounding_box()
        for axis,dimension,cursor in [('x','width',x),('y','height',y)]:
            assert abs(after[axis]+(cursor-before[axis])*after[dimension]/before[dimension]-cursor)<1
        assert initial==footer.bounding_box()
        assert "radial-gradient" in board.evaluate("el=>getComputedStyle(el).backgroundImage")
        if width==1100:page.screenshot(path=Path(__file__).with_name("foundry-canvas-pan-zoom.png"))
        board.press("Home")
        expect(board).to_have_css("outline-style","solid")
        expect(page.locator(".qc-camera")).to_have_css("transform","matrix(1, 0, 0, 1, 0, 0)")
        page.close()
    browser.close()
print("Foundry full-screen pan, wheel zoom, subtitle position and keyboard focus passed at both viewport sizes.")
