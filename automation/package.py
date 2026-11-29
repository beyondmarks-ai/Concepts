"""Build a private, content-addressed job package using the site's actual production player."""
import hashlib
import json
from pathlib import Path
import sys
import zipfile

root=Path(__file__).resolve().parents[1]
with zipfile.ZipFile(sys.argv[1],"w",zipfile.ZIP_DEFLATED) as z:
    for name in ["generate.py","verify.py","company_cases.py","check_case.py","lesson_lab.py","burst.py"]:
        z.write(root/"automation"/name,name)
    titles=[json.loads(f.read_text(encoding="utf-8"))["title"] for f in (root/"atlas/lessons").glob("*.json")]
    z.writestr("titles.json",json.dumps(titles))
    z.write(root/".next/server/app/index.html","site/index.html")
    for folder,prefix in [(".next/static","site/_next/static"),("public/assets","site/assets"),("public/brand","site/brand")]:
        for f in (root/folder).rglob("*"):
            if f.is_file(): z.write(f,prefix+"/"+f.relative_to(root/folder).as_posix())
print(hashlib.sha256(Path(sys.argv[1]).read_bytes()).hexdigest())
