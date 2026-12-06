"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import sample from "./lessons/llm-basics.json";
import Icon from "../app/Icon";
import AtlasShell from "../app/AtlasShell";
import { workspaceSignInUrl } from "./navigation";
import DiffusionStage from "./DiffusionStage";
import CompanyFlowStage from "./CompanyFlowStage";
import WorkflowLibrary from "./WorkflowLibrary";
import CanvasChat from "./CanvasChat";
import "./question-canvas.css";

const origin={x:0,y:0,z:1};
const clamp=z=>Math.max(.3,Math.min(3,z));
const exampleTitle="How a chatbot answers Maya’s homework question";
const cast={Maya:{role:"Learner",portrait:"👩🏽‍🎓"},Leo:{role:"Guide",portrait:"👨🏻‍🏫"}};
const exampleLines=[
  ["Maya", "Leo, can the chatbot tell me where the cat sat? I forgot to paste the story."],
  ["Leo", "See those pieces turning into numbers? A tokenizer breaks your question into pieces the model can use."],
  ["Maya", "Oh, “sat” points back to “cat”. It knows who sat. Where’s the clue about the place?"],
  ["Leo", "Look at the bars. “The” has a 41% chance of starting the reply. Which piece might follow?"],
  ["Maya", "Maybe “cat”? There goes “The” around the loop, so it can use that word too."],
  ["Leo", "Try turning up the temperature. See the tallest bar shrink? Other words have a better chance now."],
  ["Maya", "Look, “The cat” is already on my screen! It’s still picking the next piece."],
  ["Maya", "I’ll add “The cat sat on the windowsill.” Now it has a clue. Before, it could only guess."]
];
const diffusionDialogue=[
  ["If I ask for a red paper boat, where does the picture come from?","Watch your words enter the model. They describe the boat and lake. The pixels come later."],
  ["How did it learn what a boat looks like?","During practice, we add random speckles to pictures. The model guesses which speckles we added, then checks its guess."],
  ["How does it use my words?","It reads small pieces of text called tokens. The text encoder turns them into numbers. Tap “paper boat” to follow that phrase."],
  ["Where is my boat in all this static?","There isn’t a boat yet. The seed gives us a repeatable starting pattern of noise. Try switching seeds."],
  ["Does the boat appear in one go?","Watch the updates. Each pass uses your prompt to adjust the noisy pattern a little more."],
  ["That little grid is the picture?","Almost. The grid stores clues about colors and shapes. The decoder uses those clues to make the dots of color in your picture."],
  ["Why are the two boats different if I used the same words?","The prompt stayed the same, but the seeds gave us different starting noise. Compare where each boat sits on the lake."]
];
const memoryDialogue=[
  ["Ana just told the bot she writes Python. Why ask her again?","Look at the second message. The app sent only the new question. The bot never saw Ana’s earlier answer this time."],
  ["What if we send both messages together?","Now the bot can read “I write Python” before it answers. That saved conversation is called a thread."],
  ["How does the agent know which job to do next?","Look at its scratchpad. It’s a checklist for this job. Two of four steps are done, so the agent can pick up where it left off."],
  ["Could we keep sending every message forever?","Only so much text fits at once. When Ana’s first message drops out, the bot can’t see which language she uses."],
  ["How could it remember Ana next week?","The app saves a note about Ana outside the chat. Next week it can find that note and send it with her new question."],
  ["What if Ana asks how we fixed her file last time?","Find the note about that particular repair. Remembering what happened on one occasion is called episodic memory."],
  ["Does it need the whole conversation to remember her language?","One fact will do: Ana writes Python. Saving a fact on its own is called semantic memory."],
  ["How does the agent remember to run the tests?","It reads a saved instruction: run the tests before sending code for review. Remembering how to do a job is called procedural memory."],
  ["So what does the bot actually get when Ana asks again?","Follow the notes into the new message. The app brings together Ana’s facts, past events and current checklist so the bot can answer."],
];
const chatbotDialogue=[
  ["I asked what the cat sat on. What does the app send?","Follow your question from the app to the model. The text you send it is called a prompt."],
  ["Why did my sentence break into pieces?","Look at “cat”. The app gives each small piece of text a number the model can use. A piece is called a token."],
  ["How does it tell who sat down?","Look at the line from “sat” back to “cat”. The model weighs earlier words to work out which ones matter here."],
  ["Does it already have the whole reply?","It’s choosing just the next piece. The taller bars show pieces it thinks are more likely to fit."],
  ["What happens after it picks “The”?","Watch “The” go back into the model alongside your question. Now it picks a piece that fits after “The”."],
  ["Why can I get different answers to the same question?","Watch the bars at a higher temperature. The tallest bar loses some of its lead, so other pieces have a better chance of being picked."],
  ["Why can I read the first words while it’s still writing?","Each new piece goes straight back to your screen. You can read “The cat” while the model works on what comes next."],
  ["Can it check my story to see where the cat sat?","Only if it can see the story. Paste the sentence about the cat, and the model can use that clue in its reply."],
];
const foundryDialogue=[
  ["I ask our shop’s help bot a question. Where does it go?","Follow the line from the app into Foundry. It’s the place in Azure where the shop has set up a model to answer questions."],
  ["There are several models here. Which one gets my question?","The app asks for “chat-prod”. That’s the name the shop gave its running copy of a model. Azure calls that copy a deployment."],
  ["How does Azure know the shop’s app is allowed in?","The app has its own identity. It uses that identity to get a short-lived pass, then shows the pass with its request."],
  ["Does my message go straight to the model?","Watch it pass through the filter first. The filter checks the message. If it can go through, the model can start an answer."],
  ["Why do I sometimes have to wait?","The shop can send only so much work each minute. When it hits that limit, Azure sends back 429: try again later."],
  ["What happens if lots of shoppers ask at once?","The app waits before retrying. A gateway can also direct extra questions to another deployment with room to answer."],
  ["Can the shop keep those messages on its own network?","Yes. The app sends them to a private address inside the shop’s Azure network. That address is called a private endpoint."],
  ["What should we check before shoppers start using it?","Trace one question all the way through. Check which model gets it, who can send it, and what the app does when it has to wait."],
];
function chapterDialogue(chapter,lessonId,step) {
  const written={"image-generation":diffusionDialogue,"memory-types":memoryDialogue,"llm-basics":chatbotDialogue,"azure-openai":foundryDialogue}[lessonId];
  if(written?.[step]) {
    const [question,answer]=written[step];return {question,answer};
  }
  const analogy=chapter.callout?.text?.replace(/<[^>]+>/g,"").match(/^Analogy:\s*(.+)/i);
  if(analogy)return {question:"What’s an everyday example of this?",answer:analogy[1].replace(/^./,c=>c.toUpperCase())};
  const text=(chapter.body || []).map(line=>line.replace(/<[^>]+>/g,"").replace(/&amp;/g,"&").trim()).join(" ");
  const sentences=Array.from(new Intl.Segmenter("en",{granularity:"sentence"}).segment(text),part=>part.segment.trim());
  const first=sentences.findIndex(line=>!line.endsWith("?"));
  const example=sentences.findIndex(line=>/^(?:For example,|For instance,|Imagine |Suppose )/i.test(line));
  const start=example>=0?example:first;
  const answer=start<0 ? chapter.title : sentences[start];
  const next=sentences[start+1];
  const question=example>=0?"Can we try that with an example?":sentences[0]?.endsWith("?") ? sentences[0] : ({
    setup:"Leo, what are we starting with?",problem:"Where does this go wrong?",
    solution:"How can we fix that?",flow:"What happens as it moves through the diagram?",
    tradeoff:"What do we gain, and what does it cost?",recap:"What should I take away from this?"
  }[chapter.chapter] || "What should I look for in this picture?");
  return {question,answer:next && !next.endsWith("?") && answer.length+next.length<195 ? answer+" "+next : answer};
}
async function api(url,options) {
  const response=await fetch(url,{cache:"no-store",...options});
  const data=await response.json();
  if(options?.method==="POST" || (url.includes("?id=") && data.status==="ready"))window.dispatchEvent(new Event("atlas-credits-changed"));
  if(!response.ok) throw Error(data.error||"Could not open the canvas.");
  return data;
}
export default function QuestionCanvas({id,Stage,compile,catalog,atlas,dark,onToggleTheme}) {
  const [entered,setEntered]=useState(false);
  const [leaving,setLeaving]=useState(false);
  const [draftKey,setDraftKey]=useState(0);
  const enterButton=useRef(null);
  function startNew(){
    if(id==="new")setDraftKey(key=>key+1);
    else location.hash="/canvas/new";
  }
  useEffect(()=>{
    if(id || entered)return;
    enterButton.current?.focus({preventScroll:true});
    function onKey(event){
      if(event.key==="Enter" && !event.repeat && !event.isComposing){
        event.preventDefault();
        enterButton.current?.click();
      }
    }
    window.addEventListener("keydown",onKey);
    return ()=>window.removeEventListener("keydown",onKey);
  },[id,entered]);
  const showEntry=!id && !entered;
  return <AtlasShell showSidebar={!showEntry}>
    {(!showEntry || leaving) && <CanvasPlayer key={draftKey} id={id==="example" || id==="new"?"":id} empty={!id || id==="new"} onNew={startNew}
      revealing={showEntry} dark={dark} onToggleTheme={onToggleTheme} atlas={atlas} catalog={catalog} Stage={Stage} compile={compile}/>}
    {showEntry && <main className={"atlas-entry"+(leaving?" atlas-leaving":"")}
      aria-label="Atlas" onAnimationEnd={event=>{
        if(event.animationName==="atlas-open-upper")setEntered(true);
      }}>
      <div aria-hidden="true" className="atlas-panel atlas-lower">
        <img src="/brand/atlas-wordmark.webp" alt="" draggable="false"/>
      </div>
      <h1 className="atlas-panel atlas-upper">
        <img src="/brand/atlas-wordmark.webp" alt="Atlas" draggable="false"/>
      </h1>
      <button className="atlas-enter" ref={enterButton} onClick={()=>{
        if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)setEntered(true);
        else setLeaving(true);
      }}>Enter Atlas <span aria-hidden="true">&#8629;</span></button>
    </main>}
  </AtlasShell>;
}
function entryChapter(){
  const number=Number(new URLSearchParams(location.hash.split("?")[1]).get("chapter"));
  return Number.isSafeInteger(number) && number>=0?number:0;
}
function AtlasCredits(){
  const [info,setInfo]=useState(null);
  useEffect(()=>{
    let active=true,pending=false;
    async function refresh(){
      if(pending || document.hidden)return;
      pending=true;
      try {
        const response=await fetch("/api/canvas?account",{cache:"no-store"});
        const data=await response.json();
        if(active)setInfo({...data,status:response.status});
      } catch {if(active)setInfo({status:503});}
      finally{pending=false;}
    }
    refresh();
    const timer=setInterval(refresh,15000);
    window.addEventListener("focus",refresh);
    window.addEventListener("atlas-credits-changed",refresh);
    return ()=>{active=false;clearInterval(timer);window.removeEventListener("focus",refresh);window.removeEventListener("atlas-credits-changed",refresh);};
  },[]);
  const dashboard="https://dashboard.beyondmarks.ai/";
  return <aside className="qc-credit-box" aria-label="Atlas credits and charges">
    <div><strong>Atlas credits</strong>{!info ? <span>Loading…</span> : info.status===401 ?
      <a href={workspaceSignInUrl(window.location.hash)}>Sign in</a> : info.status===200 ? <a href={dashboard+"dashboard"}>{info.credits} credits</a> : <span>Unavailable</span>}</div>
    <dl>{[["New workflow",15],["Subtopic",5],["Chat",1],["Enhance",1]].map(([label,cost])=><div key={label}><dt>{label}</dt><dd>{cost}</dd></div>)}</dl>
  </aside>;
}
function CanvasPlayer({id,empty,revealing,Stage,compile,catalog,atlas,onNew,dark,onToggleTheme}) {
  const [libraryData,setLibraryData]=useState({items:[],subtopics:{}}),[item,setItem]=useState(null),[library,setLibrary]=useState(false);
  const [asking,setAsking]=useState(false);
  const [enhancing,setEnhancing]=useState(false);
  const [question,setQuestion]=useState(""),[error,setError]=useState(""),[sending,setSending]=useState(false);
  const enhancement=useRef(null);
  const [step,setStep]=useState(entryChapter),[playing,setPlaying]=useState(false),[view,setView]=useState(origin);
  const [chat,setChat]=useState(false),[selection,setSelection]=useState(null);
  const [turns,setTurns]=useState([]),[children,setChildren]=useState([]),[threadState,setThreadState]=useState("loading"),[threadVersion,setThreadVersion]=useState(0);
  const [boot,setBoot]=useState(false),[loadVersion,setLoadVersion]=useState(0);
  const gesture=useRef(null),viewport=useRef(null),input=useRef(null),askButton=useRef(null);
  const refresh=useCallback(async()=>{const data=await api("/api/canvas");setLibraryData(data);},[]);
  useEffect(()=>{
    if(!library)return;
    const timer=setInterval(()=>{if(!document.hidden)refresh().catch(()=>{});},15000);
    return ()=>clearInterval(timer);
  },[library,refresh]);
  useEffect(()=>{if(atlas)return;refresh().catch(err=>setError(err.message)).finally(()=>setBoot(true));},[refresh,atlas?.id]);
  useEffect(()=>{
    setItem(null);setError("");setStep(entryChapter());setPlaying(false);setView(origin);setLibrary(false);
    if(!id || atlas) return;
    let stopped=false,timer;
    async function read(){
      try {
        const row=await api("/api/canvas?id="+encodeURIComponent(id));
        if(stopped)return;
        setItem(row);setError("");
        if(row.status==="pending")timer=setTimeout(read,2200);
        else refresh().catch(()=>{});
      } catch(err){
        if(!stopped){setError(err.message);}
      }
    }
    read();
    return ()=>{stopped=true;clearTimeout(timer);};
  },[id,atlas?.id,refresh,loadVersion]);
  const diagram=atlas?atlas.lesson:id?item?.diagram:empty?null:sample;
  const scope=atlas?"atlas/"+atlas.id:id || "example";
  const canChat=!!diagram && (!!atlas || boot);
  useEffect(()=>{
    if(!canChat)return;
    let active=true;
    setThreadState("loading");
    api("/api/canvas?thread="+encodeURIComponent(scope)).then(data=>{
      if(active){setChildren(data.children);setTurns(data.turns);setThreadState("ready");}
    }).catch(()=>{if(active)setThreadState("error");});
    return ()=>{active=false;};
  },[canChat,scope,threadVersion]);
  useEffect(()=>{if(diagram && step>=diagram.steps.length)setStep(0);},[diagram,step]);
  const block=selection?.step===step?selection.id:"";
  function selectBlock(id){setSelection({step,id});}
  function openChat(open){setChat(open);if(open){setPlaying(false);setAsking(false);}}
  const subtopics=<div className="qc-subtopics"><strong>Subtopics</strong>{children.length
    ?children.map(child=><a key={child.id} href={"#/canvas/"+child.id}>{child.title}</a>)
    :<small>{threadState==="error"?"Subtopics unavailable.":threadState==="loading"?"Loading…":"No subtopics yet."}</small>}</div>;
  const heading=!id?"How does a chatbot answer Maya?":diagram?.displayQuestion ||
    (item?.title ? (item.title.includes(":")?"How does "+item.title.split(":")[0]+" work?":"What can we learn from “"+item.title+"”?") : "What would you like to understand?");
  useEffect(()=>{if(!revealing && (empty || asking) && !library)input.current?.focus();},[empty,asking,library,revealing]);
  const current=diagram?.steps[step];
  const speaker=id?current?.speaker:exampleLines[step]?.[0];
  const conversation=useMemo(()=>atlas && current ? chapterDialogue(current,atlas.id,step):null,[atlas?.id,current,step]);
  const caption=conversation?conversation.answer:id?current?.body.join(" "):exampleLines[step]?.[1];
  const scene=useMemo(()=>diagram && current ? compile(diagram,step):null,[diagram,current,step,compile]);
  useEffect(()=>{
    if(!playing || !diagram)return;
    const timer=setTimeout(()=>{
      if(step+1<diagram.steps.length)setStep(step+1);else setPlaying(false);
    },Math.max(6500,(caption.length/15)*1000));
    return ()=>clearTimeout(timer);
  },[playing,step,caption,diagram]);
  function choose(n){setStep(n);setPlaying(false);}
  const zoom=useCallback((factor,px=viewport.current.clientWidth/2,py=viewport.current.clientHeight/2)=>{
    setView(v=>{
      const z=clamp(v.z*factor),ratio=z/v.z;
      return {z,x:px-(px-v.x)*ratio,y:py-(py-v.y)*ratio};
    });
  },[]);
  useEffect(()=>{
    const el=viewport.current;
    const wheel=e=>{
      e.preventDefault();
      const box=el.getBoundingClientRect();
      zoom(Math.exp(-e.deltaY*.0015),e.clientX-box.left,e.clientY-box.top);
    };
    el.addEventListener("wheel",wheel,{passive:false});
    return ()=>el.removeEventListener("wheel",wheel);
  },[zoom]);
  async function enhance(){
    if(!question.trim()||enhancing||sending)return;
    setEnhancing(true);setError("");
    try {
      const original=enhancement.current?.original || question;
      const result=await api("/api/canvas",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"enhance",question:original})});
      if(input.current?.value===question){
        enhancement.current={original,rewrite:result.question};
        setQuestion(result.question);
      }
      input.current?.focus();
    } catch(err){setError(err.message);} finally{setEnhancing(false);}
  }
  async function submit(e,text=question) {
    e.preventDefault();
    if(!text.trim()||sending||enhancing)return;
    setSending(true);setError("");setLibrary(false);
    try {
      const original=text===enhancement.current?.rewrite?enhancement.current.original:undefined;
      const row=await api("/api/canvas",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:text.trim(),original,retry:item?.status==="failed"?id:undefined})});
      enhancement.current=null;
      setQuestion("");setAsking(false);
      if(row.id===id && row.status==="pending") {
        // A failed record keeps its address when the question is retried.
        setLoadVersion(v=>v+1);
      }
      setItem(row);location.hash="/canvas/"+row.id;refresh().catch(()=>{});
    } catch(err){setError(err.message);} finally{setSending(false);}
  }
  return <main inert={revealing || undefined} className={empty?"qc qc-empty":atlas?"qc qc-atlas":"qc"} aria-label="Question canvas">
    <header className="qc-head">
      {atlas && <details className="qc-outline" onToggle={event=>{if(event.currentTarget.open)setPlaying(false);}}>
        <summary title="Modules and chapters" aria-label={`Modules and chapters: ${diagram?.title || "Concept"}`}>
          <Icon name="book" size={16}/><span>{diagram?.title || "Concept"}</span>
        </summary>
        <div><label>Module and concept<select aria-label="Module and concept" value={atlas.id} onChange={event=>{location.hash="/canvas/atlas/"+event.target.value;}}>
          {Array.from(new Set(catalog.map(row=>row.module))).map(module=><optgroup key={module} label={module}>
            {catalog.filter(row=>row.module===module).map(row=><option key={row.id} value={row.id}>{row.title}</option>)}
          </optgroup>)}
        </select></label><label>Chapter<select aria-label="Chapter" value={step} onChange={event=>{choose(Number(event.target.value));event.target.closest("details").open=false;}}>
          {diagram?.steps.map((chapter,i)=><option key={i} value={i}>{i+1}. {chapter.title}</option>)}
        </select></label>{subtopics}</div>
      </details>}
      {!empty && !atlas && <details className="qc-question" key={id || "example"}><summary><h1>{heading}</h1></summary><p>{heading} {diagram?.summary}</p>{subtopics}</details>}
      <nav aria-label="Canvas actions">{!empty && !atlas && <button ref={askButton} aria-expanded={asking} onClick={()=>{setAsking(!asking);setPlaying(false);setLibrary(false);}}>Ask a question</button>}
      <button type="button" title="Start a new canvas" onClick={onNew} disabled={sending}>New</button>
      <button aria-label="Workflow library" aria-haspopup="dialog" aria-expanded={library} onClick={()=>{setChat(false);setLibrary(true);setPlaying(false);setAsking(false);refresh().catch(err=>setError(err.message));}}>Library</button>
      <button type="button" className="qc-theme" aria-label="Dark mode" aria-pressed={dark}
        title={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={onToggleTheme}>
        <Icon name={dark ? "sun" : "moon"} size={19}/>
      </button>
      </nav>
      <AtlasCredits/>
    </header>
    {library && <WorkflowLibrary catalog={catalog} {...libraryData} exampleTitle={exampleTitle} onClose={()=>setLibrary(false)}/>}
    <div className="qc-board" ref={viewport} tabIndex={0} role="region" aria-label="Infinite canvas. Drag to pan, scroll to zoom, or use arrow keys, plus and minus."
      style={{backgroundPosition:view.x+"px "+view.y+"px",backgroundSize:24*view.z+"px "+24*view.z+"px"}}
      onPointerDown={e=>{
        if(e.button!==0 || !e.isPrimary || e.target.closest("button,input,select,label"))return;
        e.preventDefault();
        e.currentTarget.dataset.pointerFocus="";
        e.currentTarget.focus({preventScroll:true});
        gesture.current={x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,entity:e.target.closest("[data-entity]")?.dataset.entity};
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{const g=gesture.current;if(!g||!e.isPrimary)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;g.x=e.clientX;g.y=e.clientY;if(Math.hypot(g.x-g.startX,g.y-g.startY)>5)g.entity=null;setView(v=>({...v,x:v.x+dx,y:v.y+dy}));}}
      onPointerUp={()=>{const entity=gesture.current?.entity;if(entity && scene?.ents[entity]){selectBlock(entity);openChat(true);}}}
      onLostPointerCapture={()=>{gesture.current=null;}} onDoubleClick={()=>setView(origin)}
      onBlur={e=>{delete e.currentTarget.dataset.pointerFocus;}}
      onKeyDown={e=>{delete e.currentTarget.dataset.pointerFocus;const move={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];
        if(move){e.preventDefault();setView(v=>({...v,x:v.x+move[0],y:v.y+move[1]}));}
        else if(e.key==="+"||e.key==="=")zoom(1.25);else if(e.key==="-")zoom(.8);else if(e.key==="Home"){e.preventDefault();setView(origin);}}}>
      {scene && <div className="qc-camera" style={{transform:`translate(${view.x}px,${view.y}px) scale(${view.z})`}}><div className="qc-world">{atlas && diagram.id==="image-generation" ? <DiffusionStage diagram={scene} scene={step} Stage={Stage} speed={1} look="iso"/> :
        atlas && diagram.company ? <CompanyFlowStage lesson={diagram} diagram={scene} scene={step} Stage={Stage} speed={1} look="iso"/> :
        <Stage scene={scene} speed={1} look="iso" fitContent/>}</div></div>}
    </div>
    {item?.parent && <a className="qc-back-parent" href={"#/canvas/"+item.parent.scope+"?chapter="+item.parent.chapter}>← Back to main concept</a>}
    {current && scene && !library && !asking && <CanvasChat scope={scope} chapter={step} scene={{title:current.title,blocks:scene.ents}}
      block={block} setBlock={selectBlock} open={chat} setOpen={openChat} api={api} turns={turns} setTurns={setTurns}
      ready={threadState==="ready"} loadError={threadState==="error"} reload={()=>setThreadVersion(v=>v+1)}/>}
    {!empty && !atlas && <div className="qc-tools"><button aria-label="Zoom out" onClick={()=>zoom(.8)}>−</button><button aria-label="Reset canvas view" title="Recenter canvas" onClick={()=>setView(origin)}>{Math.round(view.z*100)}%</button><button aria-label="Zoom in" onClick={()=>zoom(1.25)}>+</button></div>}
    {current && !asking && <footer className="qc-story"><div className="qc-caption">
      {conversation && <div className="qc-conversation" key={step}><p><b className="qc-name" data-speaker="Maya">Maya</b> {conversation.question}</p><p><b className="qc-name" data-speaker="Leo">Leo</b> {conversation.answer}</p></div>}
      {!conversation && cast[speaker] && <div className="qc-speaker" data-speaker={speaker}><i aria-hidden="true">{cast[speaker].portrait}</i><strong className="qc-name" data-speaker={speaker}>{speaker}</strong> · {cast[speaker].role}</div>}
      {!conversation && <p key={step}>{caption}</p>}<small>{step+1} / {diagram.steps.length} · {current.title}</small></div>
      <div className="qc-play"><button aria-label="Previous scene" title="Previous scene" disabled={!step} onClick={()=>choose(step-1)}><Icon name="previous" size={22}/></button>
        <button aria-label={playing?"Pause sequence":"Play sequence"} title={playing?"Pause":"Play"} onClick={()=>{if(!playing&&step===diagram.steps.length-1)setStep(0);setPlaying(!playing);}}><Icon name={playing?"pause":"play"} size={22}/></button>
        <button aria-label={step===diagram.steps.length-1?"Replay story":"Next scene"} title={step===diagram.steps.length-1?"Replay story":"Next scene"} onClick={()=>choose(step===diagram.steps.length-1?0:step+1)}><Icon name={step===diagram.steps.length-1?"reset":"next"} size={24}/></button></div></footer>}
    {id && !scene && <div className="qc-status" role="status">{atlas?(atlas.error || atlas.missing?"This concept could not be loaded. Open the library to choose another.":"Opening concept…"):item?.status==="failed"?<><b>Diagram unavailable</b><p>{item.error}</p><button onClick={e=>submit(e,item.question)} disabled={sending}>Retry question</button></>:
      error?<p>{error}</p>:<><b>{item?"Creating your diagram…":"Opening diagram…"}</b><p>{item?"You can return to it from the workflow library.":""}</p></>}</div>}
    {(asking || empty) && <footer className="qc-compose"><form className="qc-form" onSubmit={submit} onKeyDown={e=>{
      if(e.key==="Escape" && !e.nativeEvent.isComposing){setAsking(false);askButton.current?.focus();}
    }}>
      {empty && <h1><label htmlFor="canvas-question">What concept do you want to understand?</label></h1>}
      {error && (!id||scene) && <div role="alert">{error}</div>}
      <div className="qc-inputbar"><input ref={input} id="canvas-question" aria-label="Ask a question" aria-describedby="canvas-sharing" value={question} maxLength={1200} required autoComplete="off" placeholder={empty?"Ask your question...":"What would you like to understand?"} onChange={e=>{enhancement.current=null;setQuestion(e.target.value);}}/>
      <button type="button" className="qc-enhance" onClick={enhance} aria-label="Enhance prompt" aria-busy={enhancing} disabled={!boot||enhancing||sending||!question.trim()}>{enhancing?"Enhancing…":"Enhance"}</button>
      <button type="submit" aria-label={sending?"Submitting":"Generate flow"} title="Generate flow" disabled={!boot||enhancing||sending||!question.trim()}><span aria-hidden="true">{sending?"…":"↑"}</span></button></div>
      <small id="canvas-sharing">Your finished workflow will appear in the shared library.</small>
    </form></footer>}
    {error && !empty && !asking && (!id||scene) && <div className="qc-status" role="alert">{error}</div>}
  </main>;
}
