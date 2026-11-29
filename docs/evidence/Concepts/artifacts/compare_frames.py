from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
from io import BytesIO
from pathlib import Path
import json,statistics
out=Path(__file__).parent
samples=[]
with sync_playwright() as pw:
    b=pw.chromium.launch(channel="msedge")
    for width,height in [(1440,900),(390,844)]:
        ref=b.new_page(viewport={"width":width,"height":height})
        local=b.new_page(viewport={"width":width,"height":height})
        for scene in range(1,9):
            for page,root in [(ref,"https://aiatlas.codefirsttech.ai"),(local,"http://127.0.0.1:3130")]:
                page.goto(root+"/#/llm-basics/"+str(scene),wait_until="domcontentloaded")
            if scene==1 and ref.get_by_role("button",name="Decline",exact=True).count():
                ref.get_by_role("button",name="Decline",exact=True).first.click()
            ref.wait_for_timeout(3200)
            error=[]
            def labels(page,selector):
                return page.locator(selector).evaluate_all("(a)=>Object.fromEntries(a.filter(e=>e.getBoundingClientRect().width).map(e=>{const r=e.getBoundingClientRect();return [e.textContent,[r.x+r.width/2,r.bottom]]}))")
            original=labels(ref,".stage__svg .label__main")
            preview=labels(local,".world .nodelabel")
            assert original.keys()==preview.keys(),(scene,original,preview)
            for name,(x,y) in original.items():
                a,c=preview[name];error.append(round(((a-x)**2+(c-y)**2)**.5,1))
            samples.append({"width":width,"scene":scene,"median_label_delta_px":statistics.median(error),"max_label_delta_px":max(error)})
            print(width,scene,samples[-1]["median_label_delta_px"],flush=True)
            if width==1440 and scene in (3,7):
                images=[Image.open(BytesIO(page.locator(selector).screenshot())) for page,selector in [(ref,".screen"),(local,".stage")]]
                result=Image.new("RGB",(sum(im.width for im in images)+8,max(im.height for im in images)+32),"#f3f6fa")
                x=0
                for img,title in zip(images,["Reference","Next.js preview"]):
                    ImageDraw.Draw(result).text((x+10,8),title,fill="#23374b")
                    result.paste(img,(x,32));x+=img.width+8
                result.save(out/f"compare-scene-{scene}.png")
        ref.close();local.close()
(out/"scene-comparison.json").write_text(json.dumps(samples,indent=2))
