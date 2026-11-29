"use client";
import {useEffect,useRef,useState} from "react";
import Icon from "../app/Icon";

export default function CanvasChat({credits,scope,chapter,scene,block,setBlock,open,setOpen,api,turns,setTurns,ready,reload,loadError}){
  const [draft,setDraft]=useState(""),[busy,setBusy]=useState(""),[error,setError]=useState("");
  const input=useRef(null),panel=useRef(null),toggle=useRef(null),end=useRef(null),mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return ()=>{mounted.current=false;};},[]);
  useEffect(()=>{
    if(open)(window.matchMedia("(pointer:coarse)").matches?panel:input).current?.focus({preventScroll:true});
  },[open]);
  useEffect(()=>{if(open)end.current?.scrollIntoView({block:"nearest"});},[open,turns,busy]);
  function close(){setOpen(false);toggle.current?.focus();}
  async function send(event,turn,question=draft){
    event.preventDefault();
    if(busy || (!turn && !question.trim()))return;
    if(turn?.child){location.hash="/canvas/"+turn.child;return;}
    if(!turn)setDraft(question);
    setBusy(turn?"animation":"reply");setError("");
    try {
      const payload=turn?{action:"animate",scope,turn:turn.id}:{action:"chat",scope,chapter,block,question:question.trim()};
      const result=await api("/api/canvas",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      if(!mounted.current)return;
      if(turn){location.hash="/canvas/"+result.id;return;}
      setTurns(old=>[...old,result.turn]);setDraft("");input.current?.focus();
    }catch(err){if(mounted.current)setError(err.message);}
    finally{if(mounted.current)setBusy("");}
  }
  return <aside className="qc-chat">
    {open && <section ref={panel} tabIndex={-1} id="atlas-chat" role="dialog" aria-label="Ask Atlas" onKeyDown={e=>{if(e.key==="Escape"){e.stopPropagation();close();}}}>
      <header><span className="qc-chat-mark"><Icon name="chat" size={19}/></span><div><strong>Ask Atlas</strong><small>{scene.title}</small></div><button aria-label="Close chat" onClick={close}>×</button></header>
      <div className="qc-chat-account">{credits}</div>
      <label className="qc-chat-context">Explain<select aria-label="Chat context" value={block} onChange={e=>setBlock(e.target.value)}>
        <option value="">Whole chapter</option>
        {Object.entries(scene.blocks).map(([id,actor])=><option key={id} value={id}>{actor.label || id}</option>)}
      </select></label>
      <div className="qc-chat-log" role="log" aria-live="polite">
        {!turns.length && !busy && !loadError && <div className="qc-chat-starters">
          {["What’s happening here?", "Show me an everyday example."].map(q=><button key={q} disabled={!ready} onClick={e=>send(e,null,q)}>{q}</button>)}
        </div>}
        {turns.map(turn=><article key={turn.id}><p className="qc-chat-question">{turn.question}</p><strong className="qc-chat-author">Atlas</strong><p className="qc-chat-answer">{turn.answer}</p>
          {turn.topic && <button className="qc-chat-animate" disabled={!!busy} onClick={event=>send(event,turn)}><Icon name="play" size={14}/>{turn.child?"Open animation":"Animate this part"}</button>}
        </article>)}
        {busy && <small role="status">{busy==="reply"?"Atlas is thinking…":"Opening subtopic…"}</small>}
        {loadError && <button onClick={reload}>Retry loading chat</button>}
        {error && <p role="alert">{error}</p>}<div ref={end}/>
      </div>
      <form onSubmit={send}><textarea ref={input} rows={2} aria-label="Canvas chat question" placeholder="Ask about this part…" maxLength={1200}
        value={draft} onChange={e=>setDraft(e.target.value)} readOnly={!!busy} onKeyDown={e=>{
          if(e.key==="Enter" && !e.shiftKey && !e.nativeEvent.isComposing){e.preventDefault();e.currentTarget.form.requestSubmit();}
        }}/><button type="submit" aria-label="Send question" disabled={!ready || !!busy || !draft.trim()}>↑</button></form>
    </section>}
    <button ref={toggle} className="qc-chat-toggle" aria-label="Ask Atlas" title="Ask Atlas" aria-expanded={open} aria-controls={open?"atlas-chat":undefined} onClick={()=>open?close():setOpen(true)}><Icon name="chat" size={21}/></button>
  </aside>;
}
