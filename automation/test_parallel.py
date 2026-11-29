import io
import unittest
from contextlib import redirect_stdout
from unittest.mock import patch
from urllib.error import HTTPError
import json
from generate import publish
from lesson_lab import compile_lab
from company_cases import shard

def lesson(n):
    return dict(id=n,company={"id":n},title="Title "+n,concept="Topic "+n,slot="same instant")

class ParallelLessons(unittest.TestCase):
    def test_overlap_merges_or_deduplicates(self):
        a,b=lesson("alpha"),lesson("beta")
        conflict=HTTPError("https://example.org",412,"conflict",{},None)
        for candidate,writes in [(b,2),(a,1),({**b,"concept":a["concept"]},1)]:
            with self.subTest(candidate=candidate),patch("generate.storage_headers",return_value={}),patch("generate.request") as req:
                req.side_effect=[conflict,(json.dumps([a]).encode(),{"ETag":"fresh"}),(b"",{})]
                publish(candidate,[],{"If-None-Match":"*"})
                puts=[c for c in req.call_args_list if c.kwargs.get("method")=="PUT"]
                self.assertEqual(len(puts),writes)
                if writes==2:
                    self.assertEqual(json.loads(puts[-1].args[1]),[a,b])
                    self.assertEqual(puts[-1].args[2]["If-Match"],"fresh")

    def test_shards(self):
        companies=["uber","adobe","lyft","tesla","reliance"]
        assignments=[{k for k in companies if shard(k,2)==i} for i in range(2)]
        self.assertTrue(all(assignments))
        self.assertFalse(assignments[0]&assignments[1])
        self.assertEqual(set.union(*assignments),set(companies))

    def test_notebook_and_scenario_agree(self):
        data=dict(title="Demand",summary="Forecast cost",lab=["Test on Azure"],cost="Delete the lab",
                  source="https://learn.microsoft.com/",steps=[dict(set={"b":{"tag":"Pending"}},body=["Score"],
                  flows=[{"path":["a","b"]}])])
        rules=[dict(name="gap",op="absdiff",a="actual",b="pred"),dict(name="loss",op="multiply",a="gap",b="price")]
        cases=[dict(label=str(n),packet=str(n),inputs=dict(actual=n,pred=3,price=2),expected=result) for n,result in [(4,2),(1,4)]]
        spec=dict(experiment=dict(scene=1,unit="USD",rules=rules,cases=cases))
        compile_lab(spec,data)
        with redirect_stdout(io.StringIO()):
            scope={}
            for cell in data["workbook"]["cells"]:
                if cell["cell_type"]=="code": exec(cell["source"],scope)
        self.assertEqual([v["result"] for v in data["steps"][0]["variants"]],["2 USD","4 USD"])
        cases[1]["expected"]=42
        with self.assertRaises(ValueError): compile_lab(spec,data)
