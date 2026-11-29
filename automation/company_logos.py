"""Persist Firecrawl branding images by official domain, once per cache miss."""
import base64
import http.client
import ipaddress
import json
import os
from pathlib import Path
import re
import socket
import ssl
import subprocess
import tempfile
import time
from urllib.parse import unquote_to_bytes, urljoin, urlsplit
from urllib.request import Request, urlopen

MAX_BYTES = 512 * 1024
DOMAIN = re.compile(r"(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}")


def image_bytes(source, home):
    if source.startswith("data:"):
        header, payload = source.split(",", 1)
        if len(payload) > MAX_BYTES * 3:
            raise ValueError("Image too large")
        return base64.b64decode(payload, validate=True) if header.endswith(";base64") else unquote_to_bytes(payload)
    url = urljoin(home, source)
    for _ in range(4):
        parts = urlsplit(url)
        host = parts.hostname or ""
        if parts.scheme != "https" or not DOMAIN.fullmatch(host) or parts.port not in (None,443) or parts.username or parts.password:
            raise ValueError("Expected a public HTTPS image")
        addresses = socket.getaddrinfo(host,443,type=socket.SOCK_STREAM)
        ip = addresses[0][4][0]
        if not ipaddress.ip_address(ip).is_global or ipaddress.ip_address(ip).is_multicast:
            raise ValueError("Image host is not public")
        # Pin the validated address while verifying TLS against the original hostname.
        conn = http.client.HTTPSConnection(host,timeout=6)
        try:
            with socket.create_connection((ip,443),timeout=6) as sock:
                conn.sock = ssl.create_default_context().wrap_socket(sock,server_hostname=host)
                conn.request("GET",(parts.path or "/")+("?" + parts.query if parts.query else ""),headers={"User-Agent":"Concepts/1.0"})
                response = conn.getresponse()
                if response.status in (301,302,303,307,308) and response.getheader("Location"):
                    url = urljoin(url,response.getheader("Location"))
                    continue
                if response.status != 200:
                    raise ValueError("Logo download failed")
                return response.read(MAX_BYTES+1)
        finally:
            conn.close()
    raise ValueError("Too many redirects")


def image_type(raw):
    if not 0 < len(raw) <= MAX_BYTES:
        return None
    for prefix, mime in [(b"\x89PNG\r\n\x1a\n","image/png"),(b"\xff\xd8\xff","image/jpeg"),(b"\x00\x00\x01\x00","image/x-icon")]:
        if raw.startswith(prefix): return mime
    if raw[:4]==b"RIFF" and raw[8:12]==b"WEBP": return "image/webp"
    if re.match(rb"\s*(?:<\?xml[^>]*>\s*)?(?:<!--.*?-->\s*)*<svg[\s>]",raw,re.S): return "image/svg+xml"
    return None


def scrape(domain):
    home = "https://"+domain+"/"
    if os.environ.get("FIRECRAWL_API_KEY"):
        req=Request("https://api.firecrawl.dev/v2/scrape",data=json.dumps({"url":home,"formats":["branding"]}).encode(),
                    headers={"Authorization":"Bearer "+os.environ["FIRECRAWL_API_KEY"],"Content-Type":"application/json"})
        with urlopen(req,timeout=70) as response:
            return site_mark(json.load(response)["data"],home)
    with tempfile.TemporaryDirectory() as folder:
        output = Path(folder)/"brand.json"
        subprocess.run(["firecrawl.cmd" if os.name=="nt" else "firecrawl","scrape",home,
                        "--format","branding","--json","--output",str(output)],
                       stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,check=True,timeout=70)
        result=json.loads(output.read_text("utf-8-sig"))
    page=result.get("data",result)
    return site_mark(page,home)


def site_mark(page,home):
    images=(page.get("branding") or {}).get("images") or {}
    # A site's browser icon is its small-format mark; the header logo often includes the company name.
    candidates=(images.get("favicon"),(page.get("metadata") or {}).get("favicon"),"/favicon.ico")
    for source in dict.fromkeys(x for x in candidates if isinstance(x,str) and x):
        try:
            raw=image_bytes(source,home)
            mime=image_type(raw)
            if mime: return mime,raw
        except (ValueError,OSError,http.client.HTTPException):
            continue
    raise ValueError("No usable site icon")


def cache_logo(db,domain):
    if not domain: return
    domain=domain.lower().removeprefix("www.")
    if not DOMAIN.fullmatch(domain) or domain in ("spotify.com","netflix.com"): return
    now=int(time.time())
    lease=now+240
    with db:
        claimed=db.execute("""INSERT INTO company_logos(domain,retry_after) VALUES(?,?)
            ON CONFLICT(domain) DO UPDATE SET retry_after=excluded.retry_after
            WHERE company_logos.image IS NULL AND company_logos.retry_after<=?""",(domain,lease,now)).rowcount
    if not claimed: return
    try:
        mime,raw=scrape(domain)
    except (ValueError,OSError,subprocess.SubprocessError):
        with db:
            db.execute("UPDATE company_logos SET retry_after=? WHERE domain=? AND retry_after=?",(now+3600,domain,lease))
        return
    with db:
        db.execute("UPDATE company_logos SET mime=?,image=?,retry_after=0 WHERE domain=? AND retry_after=?",(mime,raw,domain,lease))
