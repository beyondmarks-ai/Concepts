"""Atomic prepaid model calls for a finite production run. All money is USD microdollars."""
import datetime as dt
import json
import os
import random
import time
import uuid
from urllib.error import HTTPError

class BurstFinished(Exception):
    pass

class BudgetBusy(Exception):
    pass

def deadline():
    return dt.datetime.fromisoformat(os.environ["BURST_UNTIL"])

def check_time():
    if dt.datetime.now(dt.timezone.utc)>=deadline():
        raise BurstFinished("Burst deadline reached")

def change(request, headers, fn):
    url=os.environ["BURST_LEDGER"]
    for attempt in range(64):
        raw,h=request(url,headers=headers())
        state=json.loads(raw)
        fn(state)
        try:
            request(url,json.dumps(state).encode(),{**headers(),"If-Match":h["ETag"],"x-ms-blob-type":"BlockBlob","Content-Type":"application/json"},method="PUT")
            return
        except HTTPError as err:
            if err.code!=412: raise
            time.sleep(random.uniform(.03,min(1.5,.08*(attempt+1))))
    raise BudgetBusy("Budget ledger busy")

def reserve(state,key,cost):
    if state["closed"]: raise BurstFinished("Publication target reached")
    limit=min(state["limit"],int(os.getenv("BURST_SLICE_LIMIT",state["limit"])))
    if state["committed"]+cost>limit:
        if state["pending"]: raise BudgetBusy("Credits reserved by other calls")
        raise BurstFinished("Insufficient remaining inference budget")
    state["committed"]+=cost
    state["pending"][key]=cost
    state["calls"]+=1

def charge(body,request,headers):
    check_time()
    # UTF-8 bytes conservatively bound text tokens; allow extra message framing.
    tokens=sum(len(body[k].encode()) for k in ("instructions","input"))+1024
    # Short-context DataZone rates including cache-write allowance; long tier for large requests.
    prices=(12,48) if tokens<32000 else (24,72)
    maximum=tokens*prices[0]+body["max_output_tokens"]*prices[1]
    key=uuid.uuid4().hex
    while True:
        check_time()
        try:
            change(request,headers,lambda s:reserve(s,key,maximum))
            break
        except BudgetBusy:
            time.sleep(random.uniform(1,4))
    check_time()
    return key,prices

def settle(state,key,usage,prices):
    reserved=state["pending"].pop(key)
    if usage is None:
        actual=reserved
    else:
        if usage["input_tokens"]<32000: prices=(min(prices[0],12),min(prices[1],48))
        actual=usage["input_tokens"]*prices[0]+usage["output_tokens"]*prices[1]
    state["committed"]+=actual-reserved
    state["accounted"]+=actual
