"""Select a fresh company and ground an Azure teaching case in two independent sources."""
from datetime import datetime, timezone
from html import unescape
from html.parser import HTMLParser
import json
from pathlib import Path
import random
import re
import zlib
from urllib.parse import quote
from urllib.request import Request, urlopen

DIRECTORY = Path(__file__).resolve().parent/"site/assets/company-directory.json"
LEARN = "https://learn.microsoft.com/en-us/azure/"
SERVICES = {
    "Azure Maps": "azure-maps/about-azure-maps",
    "Azure Machine Learning": "machine-learning/concept-endpoints-online",
    "Azure Event Hubs": "event-hubs/event-hubs-about",
    "Azure AI Search": "search/search-what-is-azure-search",
    "Azure Functions": "azure-functions/functions-overview",
    "Azure Cosmos DB": "cosmos-db/change-feed",
    "Azure Service Bus": "service-bus-messaging/service-bus-messaging-overview",
    "Azure Data Factory": "data-factory/introduction",
    "Azure AI Document Intelligence": "ai-services/document-intelligence/overview",
    "Azure AI Vision": "ai-services/computer-vision/overview",
    "Azure Stream Analytics": "stream-analytics/stream-analytics-introduction",
    "Azure AI Language": "ai-services/language-service/overview",
}

class Paragraphs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.capture=False
        self.parts=[]
    def handle_starttag(self,tag,attrs):
        if tag in ("p","h2","h3","li"):
            self.capture=True
            self.parts.append("\n")
    def handle_endtag(self,tag):
        if tag in ("p","h2","h3","li"): self.capture=False
    def handle_data(self,value):
        if self.capture: self.parts.append(value)

def read(url):
    req=Request(url,headers={"User-Agent":"ConceptAtlas/1.0 educational research"})
    with urlopen(req,timeout=14) as response: return response.read(6_000_000)

def passage(url, learn=False):
    page=read(url).decode("utf-8","replace")
    if learn and "<main" in page: page=page.split("<main",1)[1].split("</main>",1)[0]
    if url.startswith("https://www.sec.gov/Archives/"):
        # Inline XBRL filings often use styled divs and spans for every paragraph.
        page=re.sub(r"<ix:header\b.*?</ix:header>", "", page, flags=re.I|re.S)
        page=re.sub(r"</(?:div|p|tr)>", "\n", page, flags=re.I)
        plain=unescape(re.sub(r"<[^>]+>","",page))
        starts=list(re.finditer(r"item\s+1[.\s]+business\b",plain,re.I))
        if starts: plain=plain[starts[min(1,len(starts)-1)].end():]
    else:
        parser=Paragraphs()
        parser.feed(page)
        plain="".join(parser.parts)
    lines=[" ".join(x.split()) for x in plain.splitlines()]
    text="\n".join(x for x in lines if len(x)>65)
    if len(text)<350: raise ValueError("Insufficient source text")
    return text[:13000]

def company_source(company):
    if company.get("wiki"):
        url="https://en.wikipedia.org/wiki/"+quote(company["wiki"].replace(" ","_"),safe="_,()")
        return url,passage(url)
    cik=company["cik"]
    filings=json.loads(read(f"https://data.sec.gov/submissions/CIK{cik:010}.json"))["filings"]["recent"]
    for i,form in enumerate(filings["form"]):
        if form in ("10-K","20-F"):
            accession=filings["accessionNumber"][i].replace("-","")
            url=f"https://www.sec.gov/Archives/edgar/data/{cik}/{accession}/"+quote(filings["primaryDocument"][i],safe="/._-")
            return url,passage(url)
    raise ValueError("No annual filing found")

def slot_start(now):
    utc=now.astimezone(timezone.utc)
    return utc.replace(minute=utc.minute//5*5,second=0,microsecond=0).isoformat()

def normalized_topic(text):
    return " ".join(re.findall(r"[a-z0-9]+",text.casefold()))

def shard(company_id,workers):
    return zlib.crc32(company_id.encode())%workers

def select_case(feed,slot,lane=0,workers=1):
    directory=json.loads(DIRECTORY.read_text(encoding="utf8"))
    seen={l["company"]["id"] for l in feed if l.get("company")}
    # Try featured companies first, then alternate sectors across the wider directory.
    eligible=[c for c in directory if c["id"] not in seen and shard(c["id"],workers)==lane]
    featured=[c for c in eligible if c.get("wiki")]
    rest=[c for c in eligible if not c.get("wiki")]
    rng=random.Random(slot)
    rng.shuffle(featured)
    rng.shuffle(rest)
    for company in (featured+rest)[:18]:
        try: url,business=company_source(company)
        except (OSError,ValueError,KeyError):
            ticker=company.get("ticker","")
            if not re.fullmatch(r"[A-Za-z0-9.-]+",ticker): continue
            url="https://stockanalysis.com/stocks/"+ticker.lower().replace(".","-")+"/company/"
            try: business=passage(url)
            except (OSError,ValueError): continue
            # Tickers can be reassigned. Require the issuer name in the profile as well.
            issuer=normalized_topic(company["name"]).split()
            if not issuer or " ".join(issuer[:2]) not in normalized_topic(business[:300]): continue
        break
    else: raise ValueError("No grounded profile in this sample")
    choices=list(SERVICES)
    rng.shuffle(choices)
    if company["id"]=="uber": choices=["Azure Maps","Azure Machine Learning","Azure Event Hubs"]+choices
    passages={}
    for service in dict.fromkeys(choices):
        try: passages[LEARN+SERVICES[service]]=passage(LEARN+SERVICES[service],learn=True)
        except (OSError,ValueError): continue
        if len(passages)==3: break
    if not passages: raise ValueError("Microsoft Learn sources unavailable")
    return company,url,business,passages

CASE_AUTHOR = """
This is a Company Models lesson for AI students. Choose one genuinely new Azure workflow for the
specified company. Use the supplied company passage for verified facts about the business. Use
Microsoft Learn for a proposed classroom architecture. Never assert that the company uses Azure
or that a teaching example reproduces its internal system. Use the company's name in the title.
Explain a real business decision AND how AI helps make it. Use the proposed Azure service(s)
as actual actors in the moving diagram. Preserve the size limits in the schema; short actor labels
such as 'Azure ML' are fine. source must be a supplied Microsoft Learn URL.
Add fields: concept (specific mechanism, no brand/company names, max 75 chars);
customers (who receives value, max 230 chars); revenue (how it earns money, max 260 chars);
services (1-3 exact Microsoft Azure service names from the provided list, including the source service);
lab (3-5 specific beginner Azure portal/SDK steps, each max 240 chars, using synthetic data);
cost (one practical credit-saving and cleanup step, max 220 chars). No invented prices, savings,
proprietary metrics or commercial agreements. Make each business case substantively different from
the supplied previous concepts. Changing the company name alone does not make a new concept."""
