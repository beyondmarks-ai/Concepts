"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "../app/Icon";

const tabs=["All workflows","Companies","Concepts","AI Atlas"];
const localLogos={"netflix.com":"netflix","spotify.com":"spotify"};

function BrandMark({company,domain}){
  const [failed,setFailed]=useState(false);
  if(!company)return <Icon name="book" size={23}/>;
  const local=localLogos[domain?.replace(/^www\./,"")];
  if(!domain||failed)return <strong>{company.slice(0,2).toUpperCase()}</strong>;
  const src=local?`/brand/${local}.svg`:`/api/canvas?logo=${encodeURIComponent(domain)}&style=mark`;
  return <img src={src} alt="" width="30" height="30" loading="lazy" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>;
}

function matches(row,query){
  return [row.title,row.company,row.module].some(value=>value?.toLowerCase().includes(query));
}
function scopeOf(row){return row.href?.slice("#/canvas/".length) || row.id || "example";}
function matchesBranch(row,query,subtopics){
  return matches(row,query) || subtopics[scopeOf(row)]?.some(child=>matchesBranch(child,query,subtopics));
}
function Subtopics({rows,subtopics,query,close}){
  if(!rows?.length)return null;
  const visible=query?rows.filter(row=>matchesBranch(row,query,subtopics)):rows;
  if(!visible.length)return null;
  return <details className="qc-card-subtopics" open={!!query}>
    <summary><Icon name="next" size={13}/><span>Subtopics</span><small>{visible.length}</small></summary>
    <ul>{visible.map(row=><li key={row.id}>
      <a href={"#/canvas/"+row.id} onClick={close}><span>{row.title}</span>
        <small>Chapter {row.chapter+1} · {row.status==="ready"?`${row.scenes} scenes`:row.status==="pending"?"Generating":"Needs retry"}</small></a>
      <Subtopics rows={subtopics[row.id]} subtopics={subtopics} query={query && !matches(row,query)?query:""} close={close}/>
    </li>)}</ul>
  </details>;
}

export default function WorkflowLibrary({catalog,items,subtopics={},exampleTitle,onClose}){
  const dialog=useRef(null);
  const [tab,setTab]=useState(0),[query,setQuery]=useState("");
  useEffect(()=>{const el=dialog.current;el.showModal();return ()=>el.close();},[]);
  const rows=[...items,{id:"",title:exampleTitle,scenes:8,status:"ready"},...catalog];
  const search=query.trim().toLowerCase();
  const filtered=rows.filter(row=>{
    if(tab===1 && !row.company || tab===2 && row.company || tab===3 && !row.href)return false;
    return !search || matchesBranch(row,search,subtopics);
  });
  function moveTab(e,i){
    const next={ArrowLeft:(i+tabs.length-1)%tabs.length,ArrowRight:(i+1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
    if(next===undefined)return;
    e.preventDefault();setTab(next);e.currentTarget.parentElement.children[next].focus();
  }
  return <dialog ref={dialog} className="qc-library" aria-labelledby="qc-library-title" onClose={e=>{if(!e.currentTarget.open)onClose();}}>
    <header><h2 id="qc-library-title">Workflow library</h2><button aria-label="Close library" onClick={()=>dialog.current.close()}>×</button></header>
    <div role="tablist" aria-label="Workflow categories">{tabs.map((name,i)=><button key={name} id={`qc-tab-${i}`} role="tab"
      aria-selected={tab===i} aria-controls="qc-cards" tabIndex={tab===i?0:-1} onClick={()=>setTab(i)} onKeyDown={e=>moveTab(e,i)}>{name}</button>)}</div>
    <input className="qc-library-search" type="search" aria-label="Search library" placeholder="Search concepts, companies or subtopics" value={query} onChange={event=>setQuery(event.target.value)}/>
    <div id="qc-cards" role="tabpanel" aria-labelledby={`qc-tab-${tab}`} className="qc-cards">
      {filtered.map(row=><article className="qc-library-card" key={row.href || row.id}>
        <a className="qc-main-link" aria-label={row.title} href={row.href || (row.id?"#/canvas/"+row.id:"#/canvas/example")} onClick={()=>dialog.current.close()}>
        <span className="qc-card-mark"><BrandMark company={row.company} domain={row.domain}/></span>
        <small>{row.company || row.module || (row.id?"Concept":"Guided example")}</small>
        <strong>{row.title}</strong>
        <span className="qc-card-foot">{row.status==="ready"?`${row.scenes} scenes`:row.status==="pending"?"Generating":"Needs retry"}<span aria-hidden="true">↗</span></span>
        </a>
        <Subtopics rows={subtopics[scopeOf(row)]} subtopics={subtopics} query={search && !matches(row,search)?search:""} close={()=>dialog.current.close()}/>
      </article>)}
      {!filtered.length && <p>{search?"No matching concepts.":"No workflows here yet."}</p>}
    </div>
  </dialog>;
}
