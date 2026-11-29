"use client";
import {memo,useState,useEffect,useRef,useCallback} from "react";
import Diagram from "./Diagram";
import Icon from "./Icon";
import catalog from "./catalog.json";
import lesson from "./llm-lesson.json";
import {scenes,colors} from "./scenes";

const origin="/";
function External({href,children,...props}){return <a href={href} target="_blank" rel="noreferrer" {...props}>{children}</a>}
function Formatted({text}){
 return text.split(/(<b>.*?<\/b>|<i>.*?<\/i>|<span class="term">.*?<\/span>)/g).map((part,i)=>{
  if(part.startsWith("<b>"))return <b key={i}>{part.slice(3,-4)}</b>;
  if(part.startsWith("<i>"))return <i key={i}>{part.slice(3,-4)}</i>;
  if(part.startsWith("<span"))return <strong className="term" key={i}>{part.slice(19,-7)}</strong>;
  return part;
 });
}
function Badge({i}){return <span className="badge" style={{background:colors[i]}}>{scenes[i].type}</span>}
const Course=memo(function Course({close,go,complete,idx}){
 const [query,search]=useState(""),[expanded,expand]=useState({"LLM Foundations":true});
 const total=catalog.reduce((n,g)=>n+g.modules.reduce((a,m)=>a+m.lessons.length,0),0);
 let matches=0;
 return <aside className="course panel"><div className="coursehead"><div><b>Course</b><small>{complete?1:0}/{total} lessons complete</small></div><button className="square" onClick={close} aria-label="Collapse course menu">‹</button></div><div className="courseprogress"><i style={{width:complete?"1%":"0"}}/></div>
 <label className="search"><Icon name="search" size={14}/><input id="concept-search" aria-label="Search concepts" placeholder="Search concepts..." value={query} onChange={e=>search(e.target.value)}/><kbd>/</kbd></label>
 <div className="modulelist">{catalog.map((g,gi)=>{
 const mods=g.modules.map((m,i)=>({...m,i,filtered:m.lessons.filter(([name])=>(g.name+" "+m.name+" "+name).toLowerCase().includes(query.toLowerCase()))})).filter(m=>m.filtered.length);
 if(!mods.length)return null;matches+=mods.length;
 return <section key={g.name}><div className="group"><Icon name={gi?"book":"spark"} size={17}/>{g.name}<small>{gi===0&&complete?1:0}/{g.modules.reduce((a,m)=>a+m.lessons.length,0)}</small></div>{mods.map(m=><div className="module" key={m.name}><button className="modulebutton" onClick={()=>expand(old=>({...old,[m.name]:!old[m.name]}))} aria-expanded={!!(query||expanded[m.name])}><i style={{background:["#d5eabd","#e5dbf7","#ffdbc3","#ccece6","#f8dce8","#d5e5fb","#f5e7ca","#ffd1b6"][m.i%8]}}>{String(m.i+1).padStart(2,"0")}</i><span>{m.name}<small>{complete&&m.name==="LLM Foundations"?1:0}/{m.lessons.length} complete</small></span><em>{query||expanded[m.name]?"⌃":"⌄"}</em></button>{(query||expanded[m.name])&&<div className="lessons">{m.filtered.map(([name,link])=>link.includes("/llm-basics/")?<button key={link} onClick={()=>go(0)}><i className="lesson-ring" style={{"--fraction":(idx+1)/scenes.length}} aria-hidden="true">{complete?"✓":""}</i>{name}<small>9m</small></button>:<External key={link} href={link} title="Open course lesson"><i/>{name}<small>↗</small></External>)}</div>}</div>)}</section>})}{!matches&&<p>No matching concepts.</p>}</div></aside>
});
function Player({idx,previous,run,go,finish,ready,activate,guided,setGuided,voice,setVoice,cc,setCC,speed,setSpeed}){
 const [time,tick]=useState(0),[beat,setBeat]=useState(0),[heat,setHeat]=useState(.2), [full,setFull]=useState(false);
 const player=useRef(null),done=useRef(false),clock=useRef(0),timeline=useRef(null),audio=useRef(null),guide=useRef(guided);
 const s=scenes[idx],lines=s.cues;
 const track=audio.current;
 const cueProgress=track?.duration>0?Math.min(1,track.currentTime/track.duration):0;
 const sceneProgress=(beat+cueProgress)/lines.length;
 useEffect(()=>{const rail=timeline.current,active=rail.children[idx+1];if(rail.scrollWidth>rail.clientWidth)rail.scrollLeft=active.offsetLeft-(rail.clientWidth-active.clientWidth)/2},[idx]);
 useEffect(()=>{
 let frame,last=performance.now(),paint=0;
 function draw(now){clock.current+=Math.max(0,now-last)*.001*speed;last=now;if(now-paint>42){tick(clock.current);paint=now}frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)
 },[speed]);
 useEffect(()=>{const listener=()=>setFull(!!document.fullscreenElement);document.addEventListener("fullscreenchange",listener);return()=>document.removeEventListener("fullscreenchange",listener)},[]);
 useEffect(()=>{guide.current=guided},[guided]);
 useEffect(()=>{if(audio.current){audio.current.muted=!voice||!ready;audio.current.playbackRate=speed}},[voice,speed,beat,ready]);
 useEffect(()=>{
 if(done.current)return;
 const track=audio.current;
 let disposed=false,fallback;
 function advance(){
  if(disposed)return;
  if(beat<lines.length-1)setBeat(beat+1);
  else{done.current=true;if(idx===7)finish();else if(guide.current)go(idx+1)}
 }
 track.src="/narration/"+(idx+1)+"-"+(beat+1)+".mp3";
 track.muted=!voice||!ready;track.playbackRate=speed;
 track.onended=advance;
 track.play().catch(()=>{
  if(!disposed)fallback=setTimeout(advance,Math.max(2,lines[beat].split(/\s+/).length/2.5)*1000/track.playbackRate);
 });
 return()=>{disposed=true;clearTimeout(fallback);track.onended=null;track.pause()}
 },[beat,idx,go,finish]);
 function toggleGuided(){if(done.current){go(idx);setGuided(true)}else setGuided(!guided);activate()}
 return <section className="player panel" ref={player}><audio ref={audio} preload="auto"/><div className="stage" onClick={!ready?activate:undefined}><div className="stagehdr"><div><div className="scenebadges"><Badge i={idx}/> Scene {idx+1} of 8</div><h3>{s.title}</h3></div><div className="metrics" aria-label="Illustrative metrics">{["Input tokens","Output tokens","Latency","Cost / call"].map((k,i)=><div key={k}><small>{k}</small><b>{s.metric[i]}</b></div>)}</div></div>
 <Diagram scene={idx} previous={previous} time={time} caption={lines[beat]} cc={cc} heat={heat} setHeat={setHeat} resetKey={run}/>
 {!ready&&idx===0&&<button className="narrate" aria-label="Start narration" onClick={activate}><Icon name="sound" size={14}/> Tap to hear the narration</button>}</div>
 <div className="transport"><div className="timeline" ref={timeline}><div className="rail"><i style={{width:idx/7*100+"%"}}/></div>{scenes.map((v,i)=><button key={v.name} aria-current={idx===i?"step":undefined} onClick={()=>go(i)} title={v.title}><span style={{background:i<idx?colors[i]:undefined,"--fraction":i===idx?sceneProgress:0}}><Icon name={v.icon} size={15}/></span><small><b>{i+1}</b> {v.name}</small></button>)}</div>
 <div className="toolbar"><button disabled={!idx} onClick={()=>go(idx-1)}>← Back</button><span className="readout">Scene {idx+1} of 8 · <b>{s.name}</b></span><button className="guided" onClick={toggleGuided} aria-pressed={guided}><i/> Guided mode</button>
 <button className="tool" title="Narration voice" aria-label="Narration voice" aria-pressed={voice} onClick={()=>{activate();setVoice(!voice)}}><Icon name={voice?"sound":"mute"} size={14}/></button><button className="tool" aria-label="Captions" aria-pressed={cc} onClick={()=>setCC(!cc)}>CC</button><button className="tool" title="Narration and animation speed" onClick={()=>setSpeed(({1:1.5,1.5:2,2:.75,.75:1})[speed])}>{speed}×</button><button className="tool extra" aria-label="Start lesson again" onClick={()=>go(0)}><Icon name="reset" size={14}/></button><button className="tool extra" aria-label="Full screen" onClick={()=>full?document.exitFullscreen():player.current.requestFullscreen()}><Icon name="full" size={14}/></button><button className="primary" onClick={()=>idx===7?(finish(),go(0)):go(idx+1)}>{idx===7?"Replay":"Next →"}</button></div></div></section>
}
export default function Page(){
 const [idx,index]=useState(0),[run,replay]=useState(0),[ready,start]=useState(false),[guided,setGuided]=useState(true),[voice,setVoice]=useState(true),[cc,setCC]=useState(true),[speed,setSpeed]=useState(1);
 const [collapsed,collapse]=useState(false),[mobile,show]=useState("Lesson"),[tab,setTab]=useState("Explain"),[complete,mark]=useState(false),[style,openStyle]=useState(false),[dark,theme]=useState(false);
 const s=scenes[idx];
 const current=useRef(0),previous=useRef(0);
 const go=useCallback(i=>{
  previous.current=current.current;current.current=i;index(i);replay(n=>n+1);start(true);show("Lesson");
  if(location.hash!==`#/llm-basics/${i+1}`)history.pushState(null,"",`#/llm-basics/${i+1}`);
 },[]);
 const finish=useCallback(()=>{mark(true);localStorage.setItem("atlas-finished","yes")},[]);
 useEffect(()=>{
 const read=()=>{const m=location.hash.match(/^#\/llm-basics\/([1-8])$/);previous.current=current.current;current.current=m?Number(m[1])-1:0;index(current.current);replay(n=>n+1)};
 read();mark(localStorage.getItem("atlas-finished")==="yes");theme(localStorage.getItem("atlas-theme")==="dark");window.addEventListener("hashchange",read);return()=>window.removeEventListener("hashchange",read)
 },[]);
 useEffect(()=>{const key=e=>{if(e.target.matches("input,select,textarea")||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==="ArrowRight"&&idx<7)go(idx+1);if(e.key==="ArrowLeft"&&idx>0)go(idx-1);
 if(e.code==="Space"&&e.target.tagName!=="BUTTON"){e.preventDefault();start(true);setGuided(v=>!v)}
 if(e.key==="/"){e.preventDefault();collapse(false);show("Course");setTimeout(()=>document.querySelector("#concept-search")?.focus(),20)}
 if(e.key==="Escape"){openStyle(false);show("Lesson")}
 };window.addEventListener("keydown",key);return()=>window.removeEventListener("keydown",key)},[idx,go]);
 function changeTheme(d){theme(d);localStorage.setItem("atlas-theme",d?"dark":"light");openStyle(false)}
 return <div className={"shell"+(dark?" dark":"")} data-view={mobile}>
 <header><a className="brand" href="#/llm-basics/1" onClick={()=>go(0)}><img className="brandmark" src="/cft-logo.jpg" alt=""/><span>AI Atlas<small>by Code First Technologies</small></span></a><div className="crumb">Course <i>/</i> AI Agents &amp; LLMs <i>/</i> LLM Foundations <i>/</i> <b>How an LLM Works</b></div><div className="headeractions"><External href={origin+"#/playground"} aria-label="Open AI Atlas Playground"><Icon name="grid"/><span>Playground</span></External><External href={origin+"#/exam"} aria-label="Open AI Atlas Certification"><Icon name="award"/><span>Certification</span></External><External href="https://codefirsttech.ai" aria-label="Open Code First Technologies"><Icon name="globe"/><span>codefirsttech.ai ↗</span></External><button className="appearance" onClick={()=>openStyle(!style)}><Icon name="palette"/>Appearance</button></div></header>
 {style&&<div className="settings panel"><b>Appearance</b><div>{["Light","Dark"].map((v,i)=><button key={v} aria-pressed={dark===!!i} onClick={()=>changeTheme(!!i)}>{v}</button>)}</div><button onClick={()=>openStyle(false)}>Close</button></div>}
 <main className={collapsed?"collapsed":""}>
 <Course idx={idx} complete={complete} go={go} close={()=>{collapse(true);show("Lesson")}}/>
 <section className="lesson"><div className="lessonhead"><div className="modulemeta">{collapsed&&<button onClick={()=>collapse(false)} aria-label="Expand course menu"><Icon name="book"/></button>}<strong>Module 01</strong> LLM Foundations</div><h1>How an LLM Works</h1><div className="subheading"><p>Text in, tokens through a transformer, one predicted token at a time back out.</p><span>Beginner</span><span>9 Min</span></div></div>
 <Player key={run} previous={previous.current} {...{idx,run,go,finish,ready,guided,setGuided,voice,setVoice,cc,setCC,speed,setSpeed}} activate={()=>start(true)}/></section>
 <aside className="notes panel"><div className="tabs">{["Explain","Scenes"].map(v=><button key={v} aria-pressed={tab===v} onClick={()=>setTab(v)}>{v}{v==="Scenes"?" · 8":""}</button>)}</div>
 {tab==="Scenes"?<div className="scenelist">{scenes.map((v,i)=><button key={v.name} onClick={()=>{go(i);setTab("Explain")}}><i style={{background:colors[i]}}>{i+1}</i><span>{v.title}<small>{v.type}</small></span></button>)}</div>:<div className="explanation"><div className="notemeta"><Badge i={idx}/><span>Scene {idx+1} / 8</span></div><h2>{s.title}</h2>{s.lines.map(t=><p key={t}><Formatted text={t}/></p>)}
 {s.note&&<div className={"callout "+(s.note[0]==="Tip"?"tip":"")}><strong><i>{s.note[0]==="Tip"?"✓":"◆"}</i>{s.note[0]}</strong><p><Formatted text={s.note[1]}/></p></div>}
 {idx===0&&<div className="goals"><h4>In this lesson you will</h4>{lesson.goals.map(({step,text})=><button key={step} onClick={()=>go(step-1)}><i>{step}</i>{text}</button>)}</div>}
 {s.changes&&<div className="goals"><h4>What changed in this scene</h4>{s.changes.map(t=><p key={t}>　{t}</p>)}</div>}
 {idx===7&&<div className="goals"><h4>Takeaways</h4>{lesson.takeaways.map(t=><p key={t}><Formatted text={t}/></p>)}</div>}
 <div className="notebottom"><button disabled={!idx} onClick={()=>go(idx-1)}>← Previous</button><button className="primary" onClick={()=>idx<7?go(idx+1):(finish(),go(0))}>{idx<7?"Next scene →":"Finish & replay"}</button></div><div className="shortcuts"><kbd>Space</kbd> guided mode　　 <kbd>←</kbd> <kbd>→</kbd> scenes</div></div>}</aside></main>
 <nav className="mobilenav"><External href={origin}><Icon name="home"/>Home</External>{[["Course","book"],["Lesson","lesson"],["Explain","chat"],["Style","palette"]].map(([v,k])=><button key={v} aria-pressed={mobile===v} onClick={()=>v==="Style"?openStyle(!style):(show(v),collapse(false))}><Icon name={k}/>{v}</button>)}</nav></div>
}



