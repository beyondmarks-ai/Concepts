from playwright.sync_api import sync_playwright
from pathlib import Path
out=Path(__file__).parent
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="msedge")
 p=b.new_page(viewport={"width":1440,"height":900})
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.goto("http://127.0.0.1:3130/review/llm-basics")
 p.wait_for_timeout(1600)
 p.screenshot(path=str(out/"next-desktop.png"))
 p.get_by_role("button",name="Narration voice",exact=True).click()
 p.get_by_role("button",name="Guided mode",exact=True).click()
 for i in range(8):
  p.locator(".timeline button").nth(i).click()
  p.wait_for_timeout(2500 if i in (1,2,3,5) else 150)
  assert p.url.endswith("/"+str(i+1)) and p.locator(".stagehdr h3").inner_text()==p.locator(".explanation h2").inner_text()
  if i in (1,2,3,5): assert p.locator(".datapanel").count()
  if i==1:
   p.evaluate("document.fonts.ready")
   assert p.evaluate("""document.fonts.check('11px "JetBrains Mono"')""")
  if i==2:
   assert p.locator(".model-core.thinking").count()==1
   ring=p.locator(".timeline button[aria-current] > span")
   before=ring.evaluate("e=>e.style.getPropertyValue('--fraction')")
   p.wait_for_timeout(180)
   assert ring.evaluate("e=>e.style.getPropertyValue('--fraction')")!=before
  if i==7: assert p.locator(".failure-badge").count()==2
  if i==3: p.screenshot(path=str(out/"next-predict.png"))
  if i==5:
   p.get_by_role("button",name="T = 1.2").click()
   assert p.get_by_role("button",name="T = 1.2").get_attribute("aria-pressed") == "true"
 p.get_by_role("button",name="Finish & replay").click()
 assert "1/158" in p.locator(".coursehead").inner_text()
 p.get_by_role("button",name="Captions",exact=True).click()
 assert p.locator(".caption").count()==0
 p.get_by_role("button",name="Captions",exact=True).click()
 p.get_by_role("button",name="Scenes · 8").click()
 p.locator(".scenelist button").nth(3).click()
 p.wait_for_timeout(950)  # Let the scene camera settle before comparing the reset position.
 p.locator(".world").hover()
 old=p.locator(".world > g").get_attribute("transform")
 p.mouse.wheel(0,-150)
 p.wait_for_timeout(150)
 assert p.locator(".world > g").get_attribute("transform")!=old
 p.get_by_role("button",name="Reset view",exact=True).click()
 assert p.locator(".view-reset").count()==0
 assert p.locator(".world > g").get_attribute("transform")==old
 p.get_by_label("Search concepts").fill("context window")
 assert p.locator(".module").count()==1
 p.get_by_label("Search concepts").fill("")
 p.get_by_role("button",name="Appearance").click()
 p.get_by_role("button",name="Dark",exact=True).click()
 assert p.locator(".shell.dark").count()
 p.get_by_role("button",name="Appearance").click()
 p.get_by_role("button",name="Light",exact=True).click()
 p.set_viewport_size({"width":390,"height":844})
 p.wait_for_timeout(500)
 p.screenshot(path=str(out/"next-mobile.png"))
 assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
 for name,selector in (("Explain",".notes"),("Course",".course"),("Lesson",".lesson")):
  p.locator(".mobilenav").get_by_role("button",name=name,exact=True).click()
  assert p.locator(selector).is_visible()
 assert not errors,errors
 print("Passed eight scene routes, visual panels, temperature, completion, captions, zoom/reset, search, theme and mobile panels.")


