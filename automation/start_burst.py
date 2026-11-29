"""Launch finite Azure job executions sharing the budget ledger. Run from the repository root."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from copy import deepcopy
import datetime as dt
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time
from urllib.error import HTTPError
from generate import request, storage_headers, token, ACCOUNT

def main():
    p=argparse.ArgumentParser()
    p.add_argument("--until",required=True)
    p.add_argument("--name",required=True)
    p.add_argument("--model-usd",required=True,type=int)
    p.add_argument("--target",required=True,type=int)
    p.add_argument("--jobs",required=True,type=int)
    p.add_argument("--reuse-ledger",action="store_true")
    p.add_argument("--slice-usd",type=int)
    args=p.parse_args()
    until=dt.datetime.fromisoformat(args.until)
    seconds=int((until-dt.datetime.now(dt.timezone.utc)).total_seconds())
    if not 60<seconds<=7200 or not re.fullmatch(r"[a-z][a-z0-9-]{1,28}[a-z0-9]",args.name): raise ValueError("Invalid deadline/name")
    if not 1<=args.jobs<=64 or min(args.target,args.model_usd)<=0: raise ValueError("Invalid batch limits")
    sub=subprocess.check_output(["az.cmd","account","show","--query","id","-o","tsv"],text=True).strip()
    group="https://management.azure.com/subscriptions/"+sub+"/resourceGroups/rg-concepts-lessons/providers/Microsoft.App/"
    creds={"Authorization":"Bearer "+token("https://management.azure.com/"),"Content-Type":"application/json"}
    def arm(path,method="GET",value=None):
        raw,_=request(group+path+"?api-version=2024-03-01",None if value is None else json.dumps(value).encode(),creds,method)
        return json.loads(raw) if raw else {}
    account=f"https://{ACCOUNT}.blob.core.windows.net/code/"
    ledger=account+args.name+"-budget.json"
    init={"limit":args.model_usd*1000000,"committed":0,"accounted":0,"pending":{},"calls":0,"closed":False,"until":args.until,"target":args.target}
    with tempfile.TemporaryDirectory() as tmp:
        budget=Path(tmp)/"budget.json"
        budget.write_text(json.dumps(init))
        def upload(path,name,extra):
            subprocess.run(["az.cmd","storage","blob","upload","--account-name",ACCOUNT,"-c","code","-n",name,"-f",str(path),"--only-show-errors","-o","none",*extra],check=True)
        if args.reuse_ledger:
            subprocess.run(["az.cmd","storage","blob","download","--account-name",ACCOUNT,"-c","code","-n",args.name+"-budget.json","-f",str(budget),"--overwrite","true","--only-show-errors","-o","none"],check=True)
            old=json.loads(budget.read_text())
            if any(old[k]!=init[k] for k in ("target","limit","until")): raise ValueError("Existing budget and target must match")
        else:
            upload(budget,args.name+"-budget.json",["--if-none-match","*"])
        pack=Path(tmp)/"burst.zip"
        subprocess.run([sys.executable,"automation/package.py",str(pack)],check=True)
        sha=hashlib.sha256(pack.read_bytes()).hexdigest()
        upload(pack,sha+".zip",["--overwrite","true"])
    app=arm("containerApps/concepts-lesson-workers")
    source=app["properties"]["template"]["containers"][0]
    ident={k:{} for k in app["identity"]["userAssignedIdentities"]}
    env={i["name"]:i["value"] for i in source["env"]}
    env.update(PACKAGE_SHA=sha,PACKAGE_URL=account+sha+".zip",BURST_LEDGER=ledger,BURST_UNTIL=args.until,BURST_TARGET=str(args.target),LESSON_WORKERS=str(args.jobs),LESSON_LANE="0")
    if args.slice_usd: env["BURST_SLICE_LIMIT"]=str(args.slice_usd*1000000)
    container={"name":"lesson-writer","resources":{"cpu":1,"memory":"2Gi"},"image":source["image"],"command":source["command"],"args":source["args"],"env":[dict(name=k,value=v) for k,v in env.items()]}
    jobpath="jobs/"+args.name
    props=dict(environmentId=app["properties"]["environmentId"],workloadProfileName="Consumption",configuration=dict(triggerType="Manual",replicaTimeout=seconds,replicaRetryLimit=0,manualTriggerConfig=dict(replicaCompletionCount=1,parallelism=1)),template={"containers":[container]})
    arm(jobpath,"PUT",dict(location=app["location"],identity=dict(type="UserAssigned",userAssignedIdentities=ident),properties=props))
    for _ in range(60):
        state=arm(jobpath)["properties"].get("provisioningState")
        if state=="Succeeded":break
        if state in ("Failed","Canceled"):raise RuntimeError(state)
        time.sleep(2)
    else:raise RuntimeError("Job not ready")
    def start(i):
        c=deepcopy(container)
        next(v for v in c["env"] if v["name"]=="LESSON_LANE")["value"]=str(i)
        execution=arm(jobpath+"/start","POST",{"containers":[c]})
        print("Started",i,execution.get("name","accepted"),flush=True)
    with ThreadPoolExecutor(max_workers=4) as pool:list(pool.map(start,range(args.jobs)))

if __name__=="__main__":main()
