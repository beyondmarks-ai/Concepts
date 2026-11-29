"""Refresh the company directory from SEC issuers and global editorial entries."""
import csv
import io
import json
import re
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
# Brand, Wikipedia article, sector, US ticker (when applicable).
FEATURED = """Uber|Uber|Mobility|UBER
Spotify|Spotify|Streaming|SPOT
Shopify|Shopify|Commerce|SHOP
Airbnb|Airbnb|Travel|ABNB
Netflix|Netflix|Streaming|NFLX
DoorDash|DoorDash|Delivery|DASH
IKEA|IKEA|Retail|
Flipkart|Flipkart|Commerce|
Stripe|Stripe, Inc.|Payments|
Zomato|Zomato|Delivery|
Toyota|Toyota|Automotive|TM
Duolingo|Duolingo|Education|DUOL
Mercado Libre|Mercado Libre|Commerce|MELI
Canva|Canva|Design|
Swiggy|Swiggy|Delivery|
Grab|Grab Holdings|Mobility|GRAB
Booking.com|Booking.com|Travel|
Salesforce|Salesforce|Enterprise software|CRM
Tata Consultancy Services|Tata Consultancy Services|IT services|
Adobe|Adobe Inc.|Design|ADBE
Samsung Electronics|Samsung Electronics|Electronics|
Razorpay|Razorpay|Payments|
DHL Group|DHL Group|Logistics|
Zoom|Zoom Communications|Communications|ZM
LEGO|The Lego Group|Manufacturing|
Atlassian|Atlassian|Enterprise software|TEAM
Reliance Industries|Reliance Industries|Industrials|
BYD|BYD Company|Automotive|
Nintendo|Nintendo|Gaming|
Meesho|Meesho|Commerce|"""

def get(url):
    with urlopen(Request(url,headers={"User-Agent":"ConceptAtlas/1.0 educational research"}),timeout=25) as r:
        return r.read().decode("utf-8-sig")

def main():
    listings=json.loads(get("https://www.sec.gov/files/company_tickers.json"))
    sp=csv.DictReader(io.StringIO(get("https://raw.githubusercontent.com/datasets/s-and-p-500-companies/master/data/constituents.csv")))
    sp={int(x["CIK"]):x for x in sp}
    stocks={x["ticker"]:x for x in listings.values()}
    rows=[]
    used=set()
    for line in FEATURED.splitlines():
        name,wiki,industry,ticker=line.split("|")
        cik=stocks.get(ticker,{}).get("cik_str")
        if cik: used.add(cik)
        key=re.sub("[^a-z0-9]+","-",name.lower()).strip("-")
        rows.append(dict(id=key,name=name,wiki=wiki,industry=industry))
    for x in listings.values():
        cik=x["cik_str"]
        if cik in used: continue
        used.add(cik)
        profile=sp.get(cik,{})
        rows.append(dict(id=f"sec-{cik}",name=profile.get("Security",x["title"]),ticker=x["ticker"],
                         industry=profile.get("GICS Sector",""),cik=cik))
    destination=ROOT/"public/assets/company-directory.json"
    destination.write_text(json.dumps(rows,separators=(",",":"),ensure_ascii=False),encoding="utf-8")
    print(f"{len(rows)} company directory entries")

if __name__=="__main__": main()
