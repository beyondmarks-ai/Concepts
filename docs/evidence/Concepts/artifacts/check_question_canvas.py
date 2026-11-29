"""Exercise the real Next API, SQLite store and player with an isolated, zero-cost model."""
import json
import os
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import sys
import socket
import subprocess
import tempfile
import threading
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright, expect

ROOT=Path(__file__).resolve().parents[4]
ART=Path(os.getenv("ATLAS_CHECK_ARTIFACTS",Path(__file__).parent))
question="How does a cache answer a repeated question?"
original="bus timetable cache"
actors=["client","cache","store","reader"]
spec=dict(title="How caching speeds up Maya’s bus timetable lookup",summary="Maya checks her bus timetable twice before leaving home.",takeaways=["Track the key.","Reuse the value."],
          actors=[dict(id=a,label=a.title(),kind="db" if a=="store" else "block") for a in actors],
          scenes=[dict(short=f"Lookup {i}",title=f"Trace the lookup at step {i}",speaker="Maya" if i in (1,7) else "Leo",body="Look at key A. The cache finds the timetable saved for that bus.",
                       path=["client","cache"],payloads=["Key A"],before="Checking key",after="Found A") for i in range(1,8)])
calls=[]
charged_actions=[]
spec["displayQuestion"]="Why does the timetable open faster?"
class Fake(BaseHTTPRequestHandler):
    def reply(self,data):
        self.send_response(200);self.send_header("Content-Type","application/json");self.end_headers();self.wfile.write(json.dumps(data).encode())
    def do_GET(self):
        assert self.path=="/api/atlas" and self.headers["Cookie"]=="beyondmarks_session=student.fixture"
        rates={"workflow":15,"subtopic":5,"chat":1,"enhance":1}
        diagrams={(action,diagram) for action,diagram in charged_actions if diagram}
        spent=sum(rates[action] for action,_ in diagrams)+sum(rates[action] for action,diagram in charged_actions if not diagram)
        self.reply({"user":{"credits":1000-spent},"prices":rates,"models":[{"id":"gpt-6.2-astra","cost":1,"allowed":True}]})
    def do_POST(self):
        req=json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        assert self.path=="/api/atlas" and self.headers["Cookie"]=="beyondmarks_session=student.fixture"
        assert self.headers["Idempotency-Key"].startswith("atlas-")
        action=self.headers["X-Atlas-Action"]
        diagram=self.headers.get("X-Atlas-Diagram")
        assert action in ("workflow","subtopic","chat","enhance")
        if diagram:assert len(diagram)==32
        assert self.headers["X-Atlas-Worker"] and bool(diagram)==(action in ("workflow","subtopic"))
        charged_actions.append((action,diagram))
        calls.append(req["model"])
        req=req["body"]
        req["input"]=req["input"][0]["content"]
        time.sleep(.3)
        result={"question":question} if "Rewrite the educational question" in req["instructions"] else {"pass":True} if "independently review" in req["instructions"] else spec
        if result is spec and "scratchpad" in req["input"]:
            result={**spec,"title":"How a scratchpad tracks a trip","displayQuestion":"How does a scratchpad track progress?"}
        if "You are Ask Atlas" in req["instructions"]:
            context=json.loads(req["input"].split("\n",1)[1])
            assert context["selected"]=="scratch" and context["chapter"]=="Working memory: the scratchpad"
            result={"answer":"The scratchpad keeps the current plan and intermediate tool results.","topic":"How does an agent use a scratchpad to track a trip?"}
        self.reply({"status":"completed","output":[{"content":[{"type":"output_text","text":json.dumps(result)}]}]})
    def log_message(self,*args):pass

with tempfile.TemporaryDirectory() as tmp,ThreadingHTTPServer(("127.0.0.1",0),Fake) as fake:
    threading.Thread(target=fake.serve_forever,daemon=True).start()
    mock=f"http://127.0.0.1:{fake.server_port}"
    with socket.socket() as sock:
        sock.bind(("127.0.0.1",0));port=sock.getsockname()[1]
    base=f"http://127.0.0.1:{port}/"
    sys.path.insert(0,str(ROOT/"automation"))
    os.environ["CANVAS_SERVICE_TOKEN"]="canvas-fixture"
    import canvas_service,question_canvas
    question_canvas.DASHBOARD=mock
    canvas_service.DB=Path(tmp)/"store.sqlite3"
    worker=ThreadingHTTPServer(("127.0.0.1",0),canvas_service.Handler)
    threading.Thread(target=worker.serve_forever,daemon=True).start()
    # Redirect only the account lookup inside the isolated Next server.
    preload=Path(tmp)/"dashboard.cjs"
    preload.write_text("const original=globalThis.fetch;globalThis.fetch=(url,options)=>original("
                       "String(url)==='https://dashboard.beyondmarks.ai/api/atlas'?"+json.dumps(mock+"/api/atlas")+":url,options);")
    env={**os.environ,"CANVAS_SERVICE_URL":f"http://127.0.0.1:{worker.server_port}"}
    def signed_in(page):
        page.context.add_cookies([{"name":"beyondmarks_session","value":"student.fixture","url":base}])
        page.route("**/api/ai-lessons",lambda route:route.fulfill(json=[]))
    proc=subprocess.Popen(["node","--require",str(preload),"node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",str(port)],cwd=ROOT,env=env,
                         creationflags=subprocess.CREATE_NO_WINDOW if os.name=="nt" else 0,stdout=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try:urlopen(base,timeout=1).close();break
            except OSError:time.sleep(.25)
        with sync_playwright() as pw:
            browser=pw.chromium.launch(channel="msedge" if os.name=="nt" else None)
            for width,height in [(1440,900),(390,844)]:
                page=browser.new_page(viewport=dict(width=width,height=height),service_workers="block",has_touch=width==390)
                signed_in(page)
                errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
                page.goto(base)
                entry=page.get_by_role("button",name="Enter Atlas")
                expect(entry).to_be_focused()
                wordmark=page.get_by_role("img",name="Atlas")
                assert wordmark.evaluate("async el=>{await el.decode();return el.naturalWidth>0}")
                page.screenshot(path=ART/f"atlas-entry-{width}.png")
                if width==1440:page.keyboard.press("Enter")
                else:
                    page.emulate_media(reduced_motion="reduce")
                    entry.tap()
                    page.emulate_media(reduced_motion="no-preference")
                expect(page.get_by_role("heading",name="What concept do you want to understand?")).to_be_visible()
                expect(page.locator("#canvas-question")).to_be_focused()
                expect(page.locator(".qc-world,.qc-story")).to_have_count(0)
                page.goto(base+"#/canvas/atlas/llm-basics")
                expect(page.locator(".qc-atlas .qc-story")).to_be_visible()
                new_canvas=page.get_by_role("button",name="New",exact=True)
                new_canvas.click()
                expect(page).to_have_url(base+"#/canvas/new")
                field=page.locator("#canvas-question")
                expect(field).to_be_focused()
                field.fill("How do headphones cancel noise?")
                new_canvas.click()
                expect(field).to_have_value("")
                expect(field).to_be_focused()
                expect(page.locator(".qc-world,.qc-story,.atlas-entry")).to_have_count(0)
                page.get_by_role("button",name="Workflow library").click()
                page.get_by_role("link",name="How a chatbot answers",exact=False).click()
                expect(page.locator(".qc .pkt[transform]").first).to_be_visible(timeout=10000)
                expect(page.get_by_role("button",name="Ask a question")).to_be_visible()
                assert page.locator(".qc-board").bounding_box()==dict(x=0,y=0,width=width,height=height)
                footer=page.locator(".qc-story").bounding_box()
                caption=page.locator(".qc-caption").bounding_box()
                assert abs(caption["x"]+caption["width"]/2-width/2)<1
                expect(page.locator(".qc-play button svg")).to_have_count(3)
                expect(page.locator(".qc-story")).to_have_css("background-color","rgba(0, 0, 0, 0)")
                if width==1440:
                    page.evaluate("document.documentElement.dataset.palette='midnight';document.documentElement.dataset.theme='dark'")
                    expect(page.locator(".qc-question h1")).to_have_css("color","rgb(233, 237, 243)")
                    expect(page.locator(".qc .label__main").first).to_have_css("fill","rgb(233, 237, 243)")
                next_button=page.get_by_label("Next scene").bounding_box()
                chat_button=page.get_by_role("button",name="Ask Atlas",exact=True).bounding_box()
                assert footer["y"]+footer["height"]==height and next_button["x"]+next_button["width"]<=chat_button["x"]
                page.screenshot(path=ART/f"question-canvas-{width}.png")
                if width==1440:assert not calls
                page.get_by_label("Zoom in",exact=True).click()
                expect(page.get_by_label("Reset canvas view")).to_have_text("125%")
                board=page.locator(".qc-board")
                position="el=>[el.style.backgroundPositionX,el.style.backgroundPositionY].map(parseFloat)"
                start_x,start_y=board.evaluate(position)
                x,y=width//2,height//2
                page.mouse.move(x,y)
                page.mouse.down()
                page.mouse.move(x+40,y+60,steps=8)
                page.mouse.up()
                assert board.evaluate(position)==[start_x+40,start_y+60]
                assert not page.evaluate("getSelection().toString()")
                expect(board).to_be_focused()
                page.get_by_label("Reset canvas view").click()
                board.focus();board.press("ArrowRight")
                assert "60px" in board.get_attribute("style")
                page.get_by_label("Reset canvas view").click()
                expect(page.locator(".qc-caption")).to_contain_text("Maya")
                expect(page.locator(".qc-speaker")).to_contain_text("Learner")
                page.get_by_label("Next scene").click()
                expect(page.locator(".qc-speaker")).to_contain_text("Leo")
                expect(page.locator(".qc-caption")).to_contain_text("tokenizer")
                page.get_by_label("Previous scene").click()
                if width==390:
                    page.get_by_role("button",name="Workflow library").click()
                    page.get_by_role("link",name=spec["title"]).click()
                    expect(page.locator(".qc-head h1")).to_have_text(spec["displayQuestion"])
                    shared=page.request.get(base+"api/canvas?id="+page.url.rsplit("/",1)[1]).json()
                    assert "question" not in shared and shared["status"]=="ready"
                    assert [s["speaker"] for s in shared["diagram"]["steps"]]==[s["speaker"] for s in spec["scenes"]]
                    assert len(calls)==3
                ask=page.get_by_role("button",name="Ask a question")
                ask.click()
                field=page.get_by_label("Ask a question",exact=True)
                expect(field).to_be_focused()
                expect(page.locator(".qc-story")).to_have_count(0)
                expect(field).to_have_css("color","rgb(255, 255, 255)")
                bar=page.locator("footer .qc-inputbar")
                box=bar.bounding_box()
                assert abs(box["x"]+box["width"]/2-width/2)<1 and box["y"]>height*.7
                expect(bar).to_have_css("animation-name","qc-open-question")
                page.emulate_media(reduced_motion="reduce")
                expect(bar).to_have_css("animation-name","none")
                if width==1440:
                    field.fill(original)
                    page.get_by_role("button",name="Enhance prompt").click()
                    expect(field).to_have_value(question)
                    assert page.request.get(base+"api/canvas").json()["items"]==[]
                else:field.fill(original)
                page.screenshot(path=ART/f"footer-question-{width}.png")
                field.press("Escape")
                expect(ask).to_be_focused()
                expect(page.locator(".qc-caption")).to_be_visible()
                ask.click()
                expect(field).to_have_value(question if width==1440 else original)
                page.get_by_role("button",name="Generate flow").click()
                expect(page.locator(".qc-caption")).to_contain_text("1 / 7",timeout=25000)
                expect(page.locator(".qc .ent-over").filter(has_text="Found A")).to_have_count(1,timeout=15000)
                page.get_by_label("Next scene").click()
                expect(page.locator(".qc-caption")).to_contain_text("step 2")
                expect(page.locator(".qc-speaker")).to_contain_text("Leo")
                page.reload()
                expect(page.locator(".qc-caption")).to_contain_text("1 / 7",timeout=25000)
                page.get_by_role("button",name="Workflow library").click()
                page.get_by_role("link",name=spec["title"]).click()
                page.get_by_role("button",name="Ask a question").click()
                page.get_by_label("Ask a question").fill("  "+original.replace(" ", "  ")+"  ")
                page.get_by_role("button",name="Generate flow").click()
                expect(page.locator(".qc-form")).to_have_count(0)
                assert calls==["gpt-6.2-astra"]*3
                assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
                assert not errors,errors
                page.close()
            page=browser.new_page(viewport=dict(width=390,height=844),service_workers="block")
            signed_in(page)
            parent="atlas/memory-types"
            page.goto(base+"#/canvas/"+parent+"?chapter=2")
            page.get_by_role("button",name="Play sequence").click()
            page.get_by_role("button",name="Ask Atlas",exact=True).click()
            expect(page.get_by_role("button",name="Play sequence")).to_be_visible()
            page.get_by_label("Close chat").click()
            point=page.wait_for_function("""()=>{for(const g of document.querySelectorAll('[data-entity="scratch"]')){
              const r=g.getBoundingClientRect();
              for(let y=r.top+2;y<r.bottom;y+=4)for(let x=r.left+2;x<r.right;x+=4)
                if(document.elementFromPoint(x,y)?.closest('[data-entity]')?.dataset.entity==='scratch')return [x,y];
            }}""").json_value()
            page.mouse.click(*point)
            expect(page.get_by_label("Chat context")).to_have_value("scratch")
            page.get_by_label("Canvas chat question").fill("What is this?")
            page.get_by_label("Send question").click()
            expect(page.get_by_role("log")).to_contain_text("intermediate tool results")
            for width,height in [(1440,900),(740,380),(390,844)]:
                page.set_viewport_size(dict(width=width,height=height))
                for selector in (".qc-chat section",".qc-chat textarea",".qc-chat form button"):
                    box=page.locator(selector).bounding_box()
                    assert box["x"]>=0 and box["y"]>=0 and box["x"]+box["width"]<=width+1 and box["y"]+box["height"]<=height+1
                assert page.locator(".qc-chat-log").evaluate("el=>el.scrollWidth<=el.clientWidth")
            page.screenshot(path=ART/"ask-atlas-phone.png")
            page.get_by_role("button",name="Animate this part").click()
            expect(page.locator(".qc-caption")).to_contain_text("1 / 7",timeout=30000)
            child=page.url
            page.get_by_role("link",name="Back to main concept",exact=False).click()
            expect(page.locator(".qc-caption small")).to_contain_text("3 / 9")
            page.locator(".qc-outline summary").click()
            child_link=page.locator(".qc-subtopics a")
            expect(child_link).to_have_count(1)
            child_link.click()
            expect(page).to_have_url(child)
            page.get_by_role("button",name="Workflow library").click()
            page.get_by_role("tab",name="AI Atlas").click()
            search=page.get_by_role("searchbox",name="Search library")
            search.fill("Types of Agent Memory")
            branch=page.locator(".qc-library-card details")
            expect(branch.locator("a")).to_be_hidden()
            branch.locator("summary").press("Enter")
            expect(branch.locator("a")).to_contain_text("Chapter 3")
            page.screenshot(path=ART/"library-subtopics-phone.png")
            page.set_viewport_size(dict(width=1440,height=900))
            search.fill("scratchpad tracks a trip")
            expect(page.locator(".qc-main-link")).to_have_count(1)
            expect(branch.locator("a")).to_be_visible()
            expect(branch.locator("a")).to_have_attribute("href","#/canvas/"+child.split("/")[-1])
            branch.locator("a").click()
            expect(page.get_by_role("dialog")).to_have_count(0)
            expect(page).to_have_url(child)
            other=browser.new_context()
            shared=other.request.get(base+"api/canvas?thread="+parent).json()
            assert len(shared["children"])==1 and not shared["turns"]
            listing=other.request.get(base+"api/canvas").json()
            assert [row["id"] for row in listing["subtopics"][parent]]==[shared["children"][0]["id"]]
            assert shared["children"][0]["id"] not in [row["id"] for row in listing["items"]]
            saved=page.request.get(base+"api/canvas?thread="+parent).json()["turns"][0]
            assert saved["child"]==child.split("/")[-1]
            assert not page.request.get(base+"api/canvas?thread=example").json()["turns"]
            assert other.request.post(base+"api/canvas",data=dict(action="animate",scope=parent,turn=saved["id"])).status==401
            repeated=page.request.post(base+"api/canvas",data=dict(action="animate",scope=parent,turn=saved["id"])).json()
            assert repeated["id"]==saved["child"] and len(calls)==6
            assert [action for action,diagram in charged_actions]==["enhance","workflow","workflow","chat","subtopic","subtopic"]
            assert charged_actions[1]==charged_actions[2] and charged_actions[4]==charged_actions[5]
            box=page.get_by_role("complementary",name="Atlas credits and charges")
            expect(box.get_by_role("link",name="978 credits")).to_be_visible()
            assert box.locator("dd").all_text_contents()==["15","5","1","1"]
            other.close();browser.close()
    finally:
        proc.terminate();proc.wait(timeout=10);worker.shutdown();fake.shutdown()
print("Desktop/mobile canvas, contextual chat, shared subtopics, private history, reuse and return-to-chapter passed with six simulated inference calls.")
