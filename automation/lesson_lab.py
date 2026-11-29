"""Compile a small, editable numerical model shared by the notebook and lesson player."""
from decimal import Decimal
import json
import operator
import re

OPS = {"add": operator.add, "subtract": operator.sub, "multiply": operator.mul,
       "divide": operator.truediv, "min": min, "max": max, "absdiff": lambda a,b: abs(a-b)}

def compile_lab(spec, lesson):
    from generate import string
    lab = spec["experiment"]
    index = lab["scene"]
    if type(index) is not int or not 1<=index<=len(lesson["steps"]): raise ValueError("Invalid experiment scene")
    scene = lesson["steps"][index-1]
    rules, cases = lab["rules"], lab["cases"]
    if not 2<=len(rules)<=6 or not 2<=len(cases)<=4: raise ValueError("Need 2-6 named rules and 2-4 cases")
    flow = scene["flows"][0]
    if len(scene["flows"])!=1 or len(flow["path"])!=2: raise ValueError("Use a two-actor experiment scene")
    keys = set(cases[0]["inputs"])
    def variable(name):
        if not re.fullmatch(r"[a-z][a-z0-9_]{0,24}",name): raise ValueError("Use short snake_case variables")
    if not 2<=len(keys)<=8: raise ValueError("Need 2-8 named inputs")
    for key in keys: variable(key)
    known = keys.copy()
    for r in rules:
        variable(r["name"])
        if r["op"] not in OPS or r["name"] in known or not {r["a"],r["b"]}<=known: raise ValueError("Invalid calculation dependency")
        known.add(r["name"])
    unit=string(lab["unit"],16)
    variants=[]
    for case in cases:
        if set(case["inputs"])!=keys: raise ValueError("Scenario input columns differ")
        values={k:Decimal(str(v)) for k,v in case["inputs"].items()}
        if any(not n.is_finite() or abs(n)>10**9 for n in values.values()): raise ValueError("Invalid scenario number")
        trace=[]
        for r in rules:
            n=OPS[r["op"]](values[r["a"]],values[r["b"]])
            if not n.is_finite() or abs(n)>10**12: raise ValueError("Invalid calculated value")
            values[r["name"]]=n
            trace.append([r["name"],format(n.normalize(),"f")])
        if n!=Decimal(str(case["expected"])): raise ValueError("Scenario expected result disagrees with its rules")
        variants.append(dict(label=string(case["label"],30),packet=string(case["packet"],18),
                             result=trace[-1][1]+" "+unit, trace=trace))
    if len({v["result"] for v in variants})<2: raise ValueError("Changing the input must affect the output")
    flow.update(label=variants[0]["packet"],arrivalText=variants[0]["result"])
    if scene["set"][flow["path"][-1]]["tag"]==flow["arrivalText"]: raise ValueError("Initial result is already visible")
    scene["variants"]=variants
    # All executable source is fixed here. The model contributes validated data only.
    source="""import json, operator
from decimal import Decimal
rules, cases = json.loads(DATA)
ops = {'add':operator.add,'subtract':operator.sub,'multiply':operator.mul,
       'divide':operator.truediv,'min':min,'max':max,'absdiff':lambda a,b: abs(a-b)}
def run(inputs):
    values = {k: Decimal(str(v)) for k,v in inputs.items()}
    for rule in rules:
        values[rule['name']] = ops[rule['op']](values[rule['a']], values[rule['b']])
        print(rule['name'], values[rule['name']])
    return values[rules[-1]['name']]
for case in cases:
    print(case['label'])
    assert run(case['inputs']) == Decimal(str(case['expected']))"""
    source=source.replace("json.loads(DATA)","json.loads("+repr(json.dumps([rules,cases],ensure_ascii=True))+")")
    def markdown(text): return dict(cell_type="markdown",metadata={},source=text)
    def code(text): return dict(cell_type="code",metadata={},source=text,outputs=[],execution_count=None)
    cells=[markdown("# "+lesson["title"]+"\n\n"+lesson["summary"]),markdown(scene["body"][0]),
           code(source),markdown("## Change the inputs\nEdit a value in this copy of the first case. Run the cell to inspect every intermediate result."),
           code("inputs = cases[0]['inputs'].copy()\nprint(inputs)\nrun(inputs)"),
           markdown("## Recreate on Azure\n"+"\n".join(f"{i}. {s}" for i,s in enumerate(lesson["lab"],1))+"\n\n"+lesson["cost"]+"\n\n"+lesson["source"])]
    lesson["workbook"]=dict(nbformat=4,nbformat_minor=4,metadata=dict(kernelspec=dict(display_name="Python 3",language="python",name="python3")),cells=cells)
