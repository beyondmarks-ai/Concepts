"""Bootstrap used as the Container Apps job command; the package is private and hash-pinned."""
import hashlib
import io
import json
import os
import subprocess
import sys
import tempfile
import urllib.parse
import urllib.request
import zipfile

params=urllib.parse.urlencode({"resource":"https://storage.azure.com/","api-version":"2019-08-01","client_id":os.environ["AZURE_CLIENT_ID"]})
auth=urllib.request.Request(os.environ["IDENTITY_ENDPOINT"]+"?"+params,
                            headers={"X-IDENTITY-HEADER":os.environ["IDENTITY_HEADER"]})
with urllib.request.urlopen(auth,timeout=30) as r:
    token=json.load(r)["access_token"]
req=urllib.request.Request(os.environ["PACKAGE_URL"],headers={"Authorization":"Bearer "+token,"x-ms-version":"2023-11-03"})
with urllib.request.urlopen(req,timeout=60) as r:
    package=r.read()
if hashlib.sha256(package).hexdigest()!=os.environ["PACKAGE_SHA"]:
    raise RuntimeError("Job package checksum mismatch")
with tempfile.TemporaryDirectory() as folder:
    zipfile.ZipFile(io.BytesIO(package)).extractall(folder)
    subprocess.run([sys.executable,"-m","pip","install","--quiet","--disable-pip-version-check","playwright==1.56.0"],check=True)
    subprocess.run([sys.executable,"-u","generate.py"],cwd=folder,check=True)
