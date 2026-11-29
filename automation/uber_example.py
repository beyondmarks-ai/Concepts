"""Rebuild and check the published Uber worked example without replacing other companies."""
import copy
import html
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import zipfile

from check_case import check_case, require_scene_review
from company_cases import LEARN, SERVICES, Paragraphs, company_source, passage, read
from uber_deep import expand, TRIP, MICHELANGELO
from generate import model, request
from verify import verify

PUBLIC = "https://conceptslessons617db5.z20.web.core.windows.net/lessons.json"
ID = "ai-lab-uber-eats-courier-departure-time"


def revise(previous):
    lesson=copy.deepcopy(previous)
    url,business=company_source({"cik":1543151})
    filing=" ".join(html.unescape(re.sub("<[^>]+>"," ",read(url).decode())).split())
    start=filing.index("We derive our Delivery revenue")
    business += "\n"+filing[start:start+1400]
    azure=passage(LEARN+SERVICES["Azure Machine Learning"],True)
    lesson.update(businessSource=url, customers="Uber Eats connects consumers, merchants such as restaurants, and independent couriers.",
                  revenue="Uber reports Delivery revenue from service fees paid by couriers and merchants, amounts charged for delivery, and platform fees in certain markets.")
    cast=lesson["cast"]
    cast["planner"].update(icon="target",tone="violet",size=1.9)
    cast["endpoint"].update(kind="llm",h=29,size=1.8,icon="brain")
    cast["order"].update(count=3,sub="restaurant ticket")
    cast["courier"].update(kind="person",label="Courier",tone="green")
    cast["route"]={"kind":"block","label":"Trip estimate","sub":"scenario input","icon":"clock","tone":"blue","at":[-4,4]}
    scenes=lesson["steps"]=lesson["steps"][:4]
    lesson["goals"]=[g for g in lesson["goals"] if g["step"]<=4]
    for index,s in enumerate(scenes):
        f=s["flows"][0]
        f.update(rate=.55,max=2,speed=1.1)
        s["chapter"]="flow"
    scenes[0]["body"]=["In this synthetic classroom order, a restaurant accepts two items at noon. The planner records their count and the start time. A separate travel estimate enters the planner at dispatch."]
    scenes[0]["notes"]=[dict(at="order",side="up",title="Example lunch order",lines=["Accepted at 12:00","2 items on ticket"],tone="sand")]
    scenes[1]["notes"]=[dict(at="endpoint",side="up",title="Fitted before lunch",lines=["1 item  →  6 min","2 items →  9 min","3 items → 12 min"],tone="green")]
    scenes[2]["flows"][0]["arrivalText"]="Prep 9 min · ready 12:09"
    scenes[2]["body"]=["The fitted intercept is 3 minutes. The slope adds another 3 minutes per item. Two items give 3 + 3 × 2 = 9 predicted minutes. Add that duration to the noon acceptance time to estimate readiness at 12:09."]
    scenes[2]["notes"]=[dict(at="endpoint",side="up",title="Prep-time prediction",lines=["3 min fitted intercept","+ 3 min per item"],tone="green")]
    scenes[3].update(show=["route","planner","courier"],
                     set={"route":{"at":[-4,4],"tag":"5 min journey"},"planner":{"at":[0,1],"tag":"Ready 12:09"},"courier":{"at":[5,-2],"tag":"Await dispatch"}},
                     links=[{"from":"route","to":"planner","route":"straight"},{"from":"planner","to":"courier","route":"straight"}])
    scenes[3]["flows"][0].update(path=["route","planner","courier"],label="Travel 5 min",
                                 outputs=[dict(kind="data",label="Leave 12:04")],arrivalText="Wait 4 min · leave 12:04")
    scenes[3]["notes"]=[dict(at="planner",side="up",title="Dispatch rule",lines=["Meal ready 12:09","Travel takes 5 min"],tone="violet")]
    scenario=copy.deepcopy(scenes[3])
    scenario.update(short="Try another trip",title="What if the courier needs more time?",experiment="pickup",
                    body=["Try a different trip length. The kitchen still needs nine minutes. The earliest departure is noon. When travel takes eleven minutes, the courier leaves immediately and reaches the restaurant two minutes after the predicted ready time."],
                    notes=[])
    scenario["set"]["route"]["tag"]="11 min journey"
    scenario["flows"][0].update(key="uber-trip-experiment",label="11 min travel",outputs=[dict(kind="data",label="Leave 12:00")],arrivalText="Depart 12:00")
    scenes.append(scenario)
    lesson["minutes"]=len(scenes)
    lesson["goals"].append({"text":"See when leaving immediately still produces a late pickup","step":len(scenes)})
    expand(lesson)
    evidence={"business":"We derive our Delivery revenue from service fees paid by Couriers and Merchants for use of the platform",
              "azure":"Azure Machine Learning allows you to perform real-time inferencing on data by using models that are deployed to online endpoints."}
    calculations=[dict(scene=3,left=3,right=6,operation="add",result=9,unit="min"),
                  dict(scene=4,left=9,right=5,operation="subtract",result=4,unit="min"),
                  dict(scene=8,left=629,right=620,operation="subtract",result=9,unit="min"),
                  dict(scene=11,left=2,right=2,operation="divide",result=1,unit="min"),
                  dict(scene=14,left=10,right=9,operation="subtract",result=1,unit="min")]
    # Independently derive the fitted line and clamp dispatch at the order time.
    training=[(1,6),(2,9),(3,12)]
    slope=(training[-1][1]-training[0][1])/(training[-1][0]-training[0][0])
    intercept=training[0][1]-slope*training[0][0]
    assert all(intercept+slope*x==y for x,y in training)
    assert intercept+slope*2==calculations[0]["result"]
    for trip,departure,arrival in [(3,6,9),(5,4,9),(9,0,9),(11,0,11)]:
        assert max(0,9-trip)==departure and departure+trip==arrival
    lesson["checks"]=check_case(lesson,evidence,calculations,business,azure)
    sources={}
    for url in (TRIP,MICHELANGELO):
        page=Paragraphs()
        page.feed(request(url,headers={"User-Agent":"Mozilla/5.0","Accept":"text/html"})[0].decode())
        sources[url]="\n".join(" ".join(p.split()) for p in "".join(page.parts).splitlines() if "restaurant" in p.lower())[:11000]
        if len(sources[url])<400: raise ValueError("Missing Uber engineering evidence")
    audit=model("Independently audit every scene for accuracy, input, transformation, state change, and real versus synthetic claims against the supplied sources and student notebook. Scene 5 defaults to an eleven-minute trip. Scene 10 has an interactive line plot. Return JSON {pass:boolean,issue:string,scenes:[{scene:1,pass:boolean,issue:string}, ...]}.",
                json.dumps([lesson,business,azure,sources,json.loads(Path("public/assets/labs/uber-pickup.ipynb").read_text(encoding="utf8"))]),5600)
    if not audit.get("pass"): print(json.dumps(audit,ensure_ascii=True),flush=True)
    require_scene_review(audit,len(scenes))
    return lesson


def main():
    feed=json.loads(request(PUBLIC)[0])
    original=next(l for l in feed if l["id"]==ID)
    lesson=revise(original)
    with tempfile.TemporaryDirectory() as tmp:
        folder=Path(tmp)
        package=folder/"job.zip"
        subprocess.run([sys.executable,"automation/package.py",str(package)],check=True)
        with zipfile.ZipFile(package) as z:z.extractall(folder)
        verify(lesson,folder/"site")
        for _ in range(3):
            raw,headers=request(PUBLIC)
            current=json.loads(raw)
            idx=next(i for i,l in enumerate(current) if l["id"]==ID)
            if current[idx]!=original: raise ValueError("Published Uber lesson changed")
            current[idx]=lesson
            out=folder/"lessons.json"
            out.write_text(json.dumps(current,ensure_ascii=False,separators=(",",":")),encoding="utf8")
            result=subprocess.run(["az.cmd","storage","blob","upload","--account-name","conceptslessons617db5","-c","$web","-n","lessons.json","-f",str(out),"--if-match",headers["ETag"],"--overwrite","true","--content-type","application/json","--content-cache-control","no-cache","--only-show-errors","-o","none"],capture_output=True,text=True)
            if not result.returncode:
                print("Published the audited Uber example",flush=True)
                return
            if "ConditionNotMet" not in result.stderr: raise RuntimeError(result.stderr[:500])
        raise RuntimeError("Feed changed during all three write attempts")

if __name__=="__main__": main()
