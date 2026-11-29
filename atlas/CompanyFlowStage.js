import { useMemo, useState } from "react";
import "./company-flow.css";

const symbols = {add:"+", subtract:"−", multiply:"×", divide:"÷"};
const clock = minute => "12:" + String(minute).padStart(2,"0");

function Courier() {
  return <svg aria-hidden="true" viewBox="0 0 38 24" width="34" height="22">
    <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx="8" cy="18" r="4"/><circle cx="30" cy="18" r="4"/>
      <path d="m8 18 5-9h6l5 9H8m13-13h4l5 13M6 9h6"/>
    </g><rect x="2" y="3" width="10" height="6" rx="1" fill="currentColor"/>
  </svg>;
}

function PickupTimeline({ trip, arrived, changeTrip, replay }) {
  const ready=9, leave=Math.max(0,ready-trip), pickup=leave+trip;
  const horizon=Math.max(12,pickup);
  return <div className="pickup-timeline" aria-label="Simulated pickup timeline">
    <div className="pickup-settings">
      <label>Courier trip <select value={trip} onChange={e=>changeTrip(Number(e.target.value))}>
        {[3,5,9,11].map(n=><option key={n} value={n}>{n} min</option>)}
      </select></label>
      <button onClick={replay}>Replay trip</button>
    </div>
    <div className="pickup-row"><b>Kitchen</b><div className="pickup-rail">
      <div className="pickup-prep" style={{width:100*ready/horizon+"%"}}/>
    </div><span>Ready {clock(ready)}</span></div>
    <div className="pickup-row"><b>Courier</b><div className="pickup-rail" style={{"--depart":100*leave/horizon+"%","--handoff":100*pickup/horizon+"%"}}>
      <div className="pickup-drive"/><i className={arrived?"courier-marker travels":"courier-marker"}><Courier/></i>
    </div><span>Arrive {clock(pickup)}</span></div>
    <output>Leave {clock(leave)} · {pickup>ready ? (pickup-ready)+" min after meal readiness" : "Arrive as the meal is ready"}</output>
  </div>;
}

function PrepFit() {
  const [items,setItems]=useState(2);
  const x=n=>24+36*n, y=min=>76-4*min;
  return <div className="prep-fit">
    <svg viewBox="0 0 186 94" role="img" aria-label="Training points at one item and six minutes, two and nine, three and twelve. The dashed extension predicts fifteen minutes for four items.">
      <path d="M24 8V76H174" fill="none" stroke="currentColor" opacity=".45"/>
      <path d="M60 52L132 28" stroke="#3d8975" strokeWidth="3"/>
      <path d="M132 28L168 16" stroke="#3d8975" strokeDasharray="4 4" fill="none"/>
      {[1,2,3,4].map(n=><g key={n}><text x={x(n)} y="90" textAnchor="middle">{n}</text>
        {n<4 && <circle cx={x(n)} cy={y(3+3*n)} r="4" fill="#3d8975"/>}</g>)}
      {[6,12].map(m=><text key={m} x="18" y={y(m)+3} textAnchor="end">{m}</text>)}
      <circle className="fit-point" cx={x(items)} cy={y(3+3*items)} r="7" fill="none" stroke="currentColor" strokeWidth="2"/>
    </svg>
    <label>Items on ticket <b>{items}</b>
      <input aria-label="Items on ticket" type="range" min="1" max="4" value={items} onChange={e=>setItems(Number(e.target.value))}/>
      <output>{3+3*items} min predicted</output>
    </label>
  </div>;
}

export default function CompanyFlowStage({ lesson, scene, diagram, Stage, speed, look }) {
  const [choice,setChoice]=useState({});
  const variants=lesson.steps[scene].variants;
  const inputId=lesson.id+"/"+scene;
  const index=choice.id===inputId ? choice.index : 0;
  const variant=variants?.[index];
  const [trip,setTrip]=useState(11);
  const [run,setRun]=useState(0);
  const [completed,setCompleted]=useState("");
  const experiment=lesson.id==="ai-lab-uber-eats-courier-departure-time" && lesson.steps[scene].experiment==="pickup";
  const revision=inputId+"/"+(experiment?trip+"/"+run:index);
  const checked=lesson.checks?.calculations?.find(c=>c.scene===scene+1);
  const modified=useMemo(()=>{
    const flows=diagram.flows.map((f,i)=>{
      const reveal=checked ? f.arrivalText?.includes(checked.result+" "+checked.unit) : !i;
      const flow={...f,key:f.key+"/"+revision,onArrival:()=>{if(reveal)setCompleted(revision);}};
      if(variant && !i) {
        flow.label=variant.packet;
        flow.arrivalText=variant.result;
        flow.onArrival=()=>setCompleted(revision);
      }
      if(experiment && !i) {
        flow.label=trip+" min travel";
        flow.arrivalText="Depart "+clock(Math.max(0,9-trip));
        flow.outputs=[{kind:"data",label:"Leave "+clock(Math.max(0,9-trip))}];
      }
      return flow;
    });
    const ents={...diagram.ents};
    if(experiment) ents.route={...ents.route,tag:trip+" min journey"};
    if(lesson.id==="ai-lab-uber-eats-courier-departure-time" && ents.route && ents.planner && ents.courier) {
      ents.route={...ents.route,at:[-1,3]};
      ents.planner={...ents.planner,at:[-2,-2]};
      ents.courier={...ents.courier,at:[3,-1]};
    }
    return {...diagram,ents,flows};
  },[diagram,revision,experiment,trip,checked,lesson.id,variant]);
  const arrived=completed===revision;
  return <div className="company-flow">
    <Stage scene={modified} speed={speed} look={look} fitContent/>
    {experiment ? <PickupTimeline key={revision} trip={trip} arrived={arrived} changeTrip={value=>{setCompleted("");setTrip(value);}} replay={()=>setRun(n=>n+1)}/> :
      variant ? <div className="pickup-timeline"><div className="pickup-settings"><label>Scenario <select aria-label="Scenario" value={index} onChange={e=>{setCompleted("");setChoice({id:inputId,index:Number(e.target.value)});}}>
        {variants.map((v,i)=><option key={i} value={i}>{v.label}</option>)}</select></label></div>
        <output aria-live="polite">{arrived ? variant.trace.map(([name,n],i)=>name.replaceAll("_"," ")+" "+(i===variant.trace.length-1 ? variant.result : n)).join(" → ") : "Calculating…"}</output></div> :
      lesson.steps[scene].experiment==="prep-fit" ? <PrepFit/> : checked ? <div className="case-equation" aria-label="Checked calculation">
        <span>{checked.left} {symbols[checked.operation]} {checked.right} = </span>
        <b>{arrived ? checked.result+" "+checked.unit : "…"}</b>
      </div> : null}
  </div>;
}
