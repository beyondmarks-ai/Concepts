import { useEffect, useState } from "react";
import "./companies.css";

export function Workbook({lesson}) {
  if (!lesson.workbook) return null;
  return <a download={lesson.id+".ipynb"} href={"data:application/json;charset=utf-8,"+encodeURIComponent(JSON.stringify(lesson.workbook))}>Download the worked notebook</a>;
}

export default function Companies({ lessons, companyId, onPublish }) {
  const [snapshot,setSnapshot]=useState(null);
  const [directory, setDirectory] = useState([]);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const [coverage,setCoverage]=useState("all");
  const [limit, setLimit] = useState(30);
  const directoryView = companyId === "directory";
  const cases = (snapshot || lessons).filter(lesson => lesson.company).reverse();
  const covered=new Map(cases.map(item=>[item.company.id,item]));
  const lesson = cases.find(item => item.company.id === companyId);
  const needsDirectory = Boolean(companyId) && !lesson;
  useEffect(()=>{
    if(companyId && !directoryView) return;
    const controller=new AbortController();
    let etag, pending=false;
    async function refresh() {
      if(document.hidden || pending) return;
      pending=true;
      try {
        const r=await fetch("/api/ai-lessons",{cache:"no-store",headers:etag ? {"If-None-Match":etag} : {},signal:controller.signal});
        if(!r.ok) return;
        const feed=await r.json();
        if(Array.isArray(feed) && !controller.signal.aborted) {
          onPublish(feed);
          setSnapshot(feed);
          etag=r.headers.get("etag");
        }
      } catch { /* Keep the last available ledger when offline. */ }
      finally { pending=false; }
    }
    const timer=setInterval(refresh,60000);
    window.addEventListener("focus",refresh);
    return ()=>{controller.abort();clearInterval(timer);window.removeEventListener("focus",refresh);};
  },[companyId,directoryView,onPublish]);
  useEffect(() => {
    if (!needsDirectory || directory.length) return;
    const controller = new AbortController();
    fetch("/assets/company-directory.json", { signal: controller.signal })
      .then(r => { if (!r.ok) throw Error(); return r.json(); })
      .then(setDirectory).catch(e => { if (e.name !== "AbortError") setError(true); });
    return () => controller.abort();
  }, [needsDirectory, directory.length]);
  const profile = lesson?.company || directory.find(c => c.id === companyId);
  const term = query.trim().toLowerCase();
  if (companyId && !directoryView) {
    return <main className="companies"><a href="#/companies">← Company models</a>
      <h1>{profile?.name || (directory.length || error ? "Company unavailable" : "Loading company…")}</h1>
      {lesson ? <>
        <p className="company-lead">{lesson.summary}</p>
        <section><h2>Business model</h2><h3>Customers</h3><p>{lesson.customers}</p>
          <h3>How it earns revenue</h3><p>{lesson.revenue}</p>
          <a href={lesson.businessSource} target="_blank" rel="noreferrer">Company background ↗</a></section>
        <section><h2>Build a version on Azure</h2><p>{lesson.concept}</p><p className="company-services">{lesson.services.join(" · ")}</p>
          <a className="btn btn--primary" href={"#/"+lesson.id+"/1"}>Watch the animated flow →</a>
          <h3>Student lab</h3><ol>{lesson.lab.map(step => <li key={step}>{step}</li>)}</ol>
          {lesson.labNotebook==="uber-pickup" && <a download href="/assets/labs/uber-pickup.ipynb">Download the pickup notebook</a>}
          <Workbook lesson={lesson}/>
          <h3>Using Azure credits</h3><p>{lesson.cost}</p><a href={lesson.source} target="_blank" rel="noreferrer">Microsoft Learn ↗</a>
          {lesson.checks && <details><summary>Evidence behind this example</summary>
            <p><a href={lesson.businessSource}>Business source</a> · “{lesson.checks.evidence.business}”</p>
            <p><a href={lesson.source}>Azure documentation</a> · “{lesson.checks.evidence.azure}”</p>
          </details>}
        </section></> : profile && <section><p>{profile.industry || profile.ticker}</p><p>This company is in the directory. Its animated case has yet to be published.</p></section>}
    </main>;
  }
  const matches = values => values.some(value => value?.toLowerCase().includes(term));
  const rows = directoryView
    ? directory.filter(c => matches([c.name, c.industry, c.ticker]) &&
        (coverage==="all" || covered.has(c.id)===(coverage==="covered")))
    : cases.filter(l => matches([l.concept, l.title, l.company.name, ...(l.services || [])]));
  return <main className="companies">
    <h1>{directoryView ? "Company directory" : "Company concepts"}</h1>
    <p className="company-lead">{cases.length} published concepts · {covered.size} companies · {cases.reduce((n,item)=>n+item.steps.length,0)} animated scenes</p>
    <nav className="company-views" aria-label="Company views">
      <a href="#/companies" aria-current={!directoryView ? "page" : undefined}>Coverage ledger</a>
      <a href="#/companies/directory" aria-current={directoryView ? "page" : undefined}>All companies</a>
    </nav>
    <div className="company-filters"><input aria-label={directoryView ? "Search companies" : "Search concepts"} type="search"
      placeholder={directoryView ? "Search company, industry or ticker" : "Search concept, company or Azure service"}
      value={query} onChange={e => {setQuery(e.target.value); setLimit(30);}} />
      {directoryView && <select aria-label="Concept coverage" value={coverage} onChange={e=>{setCoverage(e.target.value);setLimit(30);}}>
        <option value="all">All coverage</option><option value="covered">Covered</option><option value="open">Still to cover</option>
      </select>}</div>
    {rows.length > 0 ? <div className="company-table-wrap"><table className="company-table" aria-label={directoryView ? "All companies" : "Published concepts"}>
      <thead><tr>{(directoryView ? ["Company","Industry","Ticker"] : ["Concept","Company","Azure service"]).map(label =>
        <th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{rows.slice(0,limit).map(item => directoryView ?
        <tr key={item.id}><td><a href={"#/companies/"+item.id}>{item.name}</a><small>{covered.has(item.id) ? "Covered" : "Still to cover"}</small></td><td>{item.industry || "—"}</td><td>{item.ticker || "—"}</td></tr> :
        <tr key={item.id}><td><a className="concept-link" href={"#/"+item.id+"/1"}>{item.concept || item.title}</a>
          <small>{item.steps.length} scenes{item.published && <> · Published <time dateTime={item.published}>{item.published}</time></>}</small></td>
          <td><a href={"#/companies/"+item.company.id}>{item.company.name}</a></td><td>{item.services?.join(", ")}</td></tr>
      )}</tbody>
    </table></div> : <p role="status">{directoryView && !directory.length
      ? (error ? "The directory could not be loaded. Refresh to try again." : "Loading companies…")
      : term ? "No matches. Try another search." : "No concepts have been published yet."}</p>}
    {rows.length>limit && <button className="btn btn--ghost" onClick={()=>setLimit(limit+30)}>Show more</button>}
  </main>;
}
