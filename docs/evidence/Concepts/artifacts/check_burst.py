"""Read live progress and the conservative model budget without altering the run."""
import collections
import json
import subprocess
import tempfile
from pathlib import Path
from urllib.request import urlopen
from datetime import datetime,timezone

account="conceptslessons617db5"
name="concepts-burst-1129"
with tempfile.TemporaryDirectory() as tmp:
    state=Path(tmp)/"state.json"
    subprocess.run(["az.cmd","storage","blob","download","--account-name",account,"-c","code","-n",name+"-budget.json","-f",str(state),"--only-show-errors","-o","none"],check=True,capture_output=True)
    ledger=json.loads(state.read_text())
cases=[l for l in json.load(urlopen("https://"+account+".z20.web.core.windows.net/lessons.json",timeout=20)) if l.get("company")]
jobs=json.loads(subprocess.check_output(["az.cmd","containerapp","job","execution","list","-g","rg-concepts-lessons","-n",name,"-o","json"]))
print(json.dumps(dict(checked=datetime.now(timezone.utc).isoformat(),companies=len(cases),target=ledger["target"],calls=ledger["calls"],
                      calls_pending=len(ledger["pending"]),model_accounted_usd=round(ledger["accounted"]/1e6,2),
                      model_reserved_and_accounted_usd=round(ledger["committed"]/1e6,2),
                      model_limit_usd=ledger["limit"]/1e6,executions=dict(collections.Counter(x["properties"]["status"] for x in jobs)),
                      last_lesson=cases[-1]["id"])))
