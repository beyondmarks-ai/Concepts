"""Run the interactive generator contract against a packaged production player."""
from pathlib import Path
import subprocess
import sys
import tempfile
import zipfile

ROOT=Path(__file__).resolve().parents[4]
sys.path.insert(0,str(ROOT/"automation"))
from generate import compile_lesson
from lesson_lab import compile_lab
from test_generate import ContractTest
from verify import verify

c=ContractTest()
c.setUp()
spec=c.spec
spec["scenes"][0].update(path=["input","result"],payloads=["4 boxes"],before="Await input",after="2 USD")
lesson=compile_lesson(spec,"2026-11-29",{"reference":1},[])
lesson.update(company={"id":"demo","name":"Demo"},concept="Demand estimate",lab=["Run both cases"],cost="Stop compute.",source="https://learn.microsoft.com/")
lesson["steps"]=lesson["steps"][:2]
rules=[dict(name="gap",op="absdiff",a="actual",b="pred"),dict(name="loss",op="multiply",a="gap",b="price")]
cases=[dict(label=str(n)+" boxes",packet=str(n)+" boxes",inputs=dict(actual=n,pred=3,price=2),expected=result) for n,result in [(4,2),(1,4)]]
compile_lab(dict(experiment=dict(scene=1,unit="USD",rules=rules,cases=cases)),lesson)
with tempfile.TemporaryDirectory() as tmp:
    package=Path(tmp)/"job.zip"
    subprocess.run([sys.executable,str(ROOT/"automation/package.py"),str(package)],check=True)
    with zipfile.ZipFile(package) as f:f.extractall(tmp)
    verify(lesson,Path(tmp)/"site")
print("Verified scenario changes, silent playback and packet arrivals at both viewport sizes.")
