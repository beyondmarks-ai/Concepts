"""Load every published scene through the same hash routes used by the course menu."""
import asyncio
import json
import sys
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[4]
BASE = sys.argv[1] if len(sys.argv)>1 else "http://127.0.0.1:3130"
async def run():
    lessons = [json.loads(f.read_text(encoding="utf8")) for f in sorted((ROOT/"atlas/lessons").glob("*.json"))]
    errors,seen=[],set()
    async with async_playwright() as pw:
        browser=await pw.chromium.launch(channel="msedge",args=["--disable-background-timer-throttling"])
        async def worker(group):
            page=await browser.new_page(viewport={"width":1440,"height":900},service_workers="block")
            page.on("pageerror",lambda error:errors.append(str(error)))
            page.on("response",lambda response:errors.append(f"{response.status} {response.url}") if response.status>=400 else None)
            await page.add_init_script("localStorage.setItem('cft-atlas:guided','off')")
            await page.goto(BASE+"#/llm-basics/1")
            await page.locator(".brand").first.wait_for()
            for lesson in group:
                for step,scene in enumerate(lesson["steps"],start=1):
                    route=f"#/{lesson['id']}/{step}"
                    await page.evaluate("(route)=>location.hash=route",route)
                    try:
                        await page.wait_for_function("""([title,num])=>document.querySelector('.screen__title')?.textContent===title &&
                          document.querySelector('button.step[aria-current=step] .step__label b')?.textContent===String(num) &&
                          document.querySelector('.stage__svg, .df-stage')""",arg=[scene["title"],step],polling=80,timeout=20000)
                    except Exception as e:
                        raise AssertionError((route,scene["title"],await page.locator("h1,.screen__title,button.step[aria-current=step]").all_text_contents(),errors[-5:])) from e
                    seen.add(route)
            await page.close()
        await asyncio.gather(*(worker(lessons[i::4]) for i in range(4)))
        await browser.close()
    assert not errors,errors[:12]
    assert len(seen)==sum(len(l["steps"]) for l in lessons)
    print(f"Passed {len(seen)} scene routes across {len(lessons)} lessons.")
if __name__=="__main__": asyncio.run(run())
