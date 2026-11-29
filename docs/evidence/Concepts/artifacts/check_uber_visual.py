"""Exercise the published what-if inputs, silent playback and record one worked example."""
import subprocess
import time
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

OUT=Path(__file__).parent
URL="http://127.0.0.1:3130/#/ai-lab-uber-eats-courier-departure-time/5"
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel="msedge")
    for width,height in [(1440,900),(390,844)]:
        page=browser.new_page(viewport={"width":width,"height":height},service_workers="block")
        page.add_init_script("""localStorage.setItem('cft-atlas:guided','off'); window.sounds=0;
            if(window.speechSynthesis)speechSynthesis.speak=()=>window.sounds++;
            HTMLMediaElement.prototype.play=()=>{window.sounds++;return Promise.resolve()}""")
        page.goto(URL)
        select=page.get_by_label("Courier trip")
        for minutes,leave,arrive in [(3,"12:06","12:09"),(9,"12:00","12:09"),(11,"12:00","12:11"),(5,"12:04","12:09")]:
            select.select_option(str(minutes))
            expect(page.locator(".pickup-timeline output")).to_contain_text("Leave "+leave)
            expect(page.locator(".pickup-row").last).to_contain_text("Arrive "+arrive)
            expect(page.locator('.ent-over[data-entity="courier"]')).to_contain_text("Depart "+leave,timeout=12000)
            expect(page.locator(".courier-marker")).to_have_class("courier-marker travels")
        page.screenshot(path=OUT/f"checked-uber-{width}.png")
        if width==1440:
            box=page.locator(".screen").bounding_box()
            proc=subprocess.Popen(["ffmpeg","-v","error","-y","-f","image2pipe","-vcodec","mjpeg","-framerate","12","-i","-","-vf","pad=ceil(iw/2)*2:ceil(ih/2)*2","-c:v","libx264","-pix_fmt","yuv420p","-movflags","+faststart",str(OUT/"checked-uber.mp4")],stdin=subprocess.PIPE)
            start=time.monotonic()
            for i in range(144):
                if i==56:select.select_option("11")
                proc.stdin.write(page.screenshot(type="jpeg",quality=84,clip=box))
                time.sleep(max(0,start+(i+1)/12-time.monotonic()))
            proc.stdin.close()
            assert proc.wait()==0
        page.get_by_title("Advance through the silent animation").click()
        page.wait_for_timeout(1500)
        assert page.evaluate("window.sounds===0 && document.documentElement.scrollWidth<=innerWidth")
        page.close()
    browser.close()
print("Verified four trip lengths, destination updates, silence and mobile layout. Captured the silent flow.")
