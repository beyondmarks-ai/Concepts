"""Checks that published evidence exists in source material and calculations reach the diagram."""
from decimal import Decimal, InvalidOperation
import html
import operator
import re
import unicodedata

OPERATIONS = {"add": operator.add, "subtract": operator.sub, "multiply": operator.mul, "divide": operator.truediv}

def normalized(value):
    return " ".join(unicodedata.normalize("NFKC", html.unescape(value)).split()).casefold()

def check_case(lesson, evidence, calculations, business_text, azure_text):
    excerpts={}
    for key,source in (("business",business_text),("azure",azure_text)):
        quote=evidence[key]
        if not isinstance(quote,str) or not 20<=len(quote)<=280 or normalized(quote) not in normalized(source):
            raise ValueError(f"{key} evidence must be a verbatim excerpt from the supplied passage")
        excerpts[key]=quote
    if not isinstance(calculations,list) or not 1<=len(calculations)<=8:
        raise ValueError("Provide at least one testable calculation")
    verified=[]
    for item in calculations:
        op=item["operation"]
        scene=item["scene"]
        if op not in OPERATIONS or type(scene) is not int or not 1<=scene<=len(lesson["steps"]):
            raise ValueError("Invalid operation or scene number")
        try:
            left,right,result=[Decimal(str(item[k])) for k in ("left","right","result")]
            if not all(n.is_finite() and abs(n)<=10**9 for n in (left,right,result)):
                raise ValueError("Invalid arithmetic input")
            if op=="divide" and right==0 or OPERATIONS[op](left,right)!=result:
                raise ValueError(f"Incorrect {op} result in scene {scene}")
        except (InvalidOperation,ArithmeticError) as err:
            raise ValueError("Invalid arithmetic") from err
        unit=item["unit"]
        if not isinstance(unit,str) or not re.fullmatch(r"[\w %/$.-]{1,24}",unit): raise ValueError("Invalid unit")
        displayed=f"{result} {unit}"
        if not any(re.search(r"(?<![\d.\-])"+re.escape(displayed)+r"(?!\w)", f["arrivalText"],re.I)
                   for f in lesson["steps"][scene-1]["flows"]):
            raise ValueError(f"Show calculated result '{displayed}' in scene {scene}'s actual arrival badge")
        verified.append(dict(scene=scene,operation=op,left=str(left),right=str(right),result=str(result),unit=unit))
    return {"evidence":excerpts,"calculations":verified}

def require_scene_review(review,count):
    scenes=review.get("scenes")
    if (review.get("pass") is not True or not isinstance(scenes,list) or len(scenes)!=count
        or any(s.get("scene")!=i or s.get("pass") is not True for i,s in enumerate(scenes,1))):
        failed=[f"Scene {s.get('scene')}: {s.get('issue','')}" for s in scenes or [] if isinstance(s,dict) and s.get("pass") is not True] if isinstance(scenes,list) else []
        raise ValueError("Scene audit: "+("\n".join(failed+[str(review.get("issue") or "Missing or unordered review results")]))[:4000])
