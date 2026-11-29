"use client";
import {useEffect, useRef, useState} from "react";
import lesson from "./llm-lesson.json";
import frames from "./frames.json";
import Icon from "./Icon";

const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
const ground = ([x,y]) => [(x-y)*15*Math.sqrt(3),(x+y)*15];
const anchors = Object.fromEntries(Object.entries(lesson.cast).map(([id,node])=>[id,ground(node.at)]));
const colors = {req:"#ff9956",token:"#ef84b9",data:"#a587ef",resp:"#65bf9a"};
const surfaces = {
 sand:["#f4e6c8","#e2c995","#c9a862"],green:["#d5ebc0","#b4d996","#84bd66"],
 pink:["#fbdbe8","#f1b3cd","#e086ad"],violet:["#e6dcfa","#cbb9f1","#a58ae0"],
 blue:["#d4e5fb","#a9c9f2","#7aa8e6"],orange:["#ffdcc4","#fbbb8e","#f0915a"],
 slate:["#eceae7","#d6d1ca","#b2aaa0"]
};
const icons={
 llm:"M12 3 13.8 10.2 21 12 13.8 13.8 12 21 10.2 13.8 3 12 10.2 10.2Z M19 3v4 M17 5h4",
 list:"M8 6h12 M8 12h12 M8 18h12 M4 6h1 M4 12h1 M4 18h1",
 target:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0 M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0",
 doc:"M6 2h9l4 5v15H6z M14 3v5h5 M9 12h7 M9 16h7",
 globe:"M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0 M3 12h18 M12 3c-4 4-4 14 0 18 M12 3c4 4 4 14 0 18",
 bolt:"M14 2 4 14h7l-1 8 10-13h-7z"
};
const home={yaw:0,pitch:1,x:0,y:0,zoom:1};
function useMedia(query){
 const [matches,set]=useState(false);
 useEffect(()=>{const media=matchMedia(query);const update=()=>set(media.matches);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update)},[query]);
 return matches;
}

function Solid({node,projectVector,thinking}){
 const {kind}=node, palette=surfaces[node.tone||"sand"];
 if(kind==="users")return <g transform="scale(1.2)" className="solid"><ellipse cy="1" rx="7" ry="3.5" fill="#17273820" stroke="none"/><path fill={palette[1]} d="M-6 0C-6-4-6-12-4-15Q0-18 4-15C6-12 6-4 6 0Q0 3.8-6 0Z"/><circle cy="-21" r="5" fill={palette[0]}/></g>;
 const size=node.size||(kind==="chip"?1.2:2),half=size*15, height=node.h||(kind==="db"?34:26);
 const corners=[[0,-half],[half*Math.sqrt(3),0],[0,half],[-half*Math.sqrt(3),0]].map(projectVector);
 const roof=corners.map(([x,y])=>[x,y-height]);
 const forward=corners.map((a,i)=>({i,depth:(a[1]+corners[(i+1)%4][1])/2})).filter(s=>s.depth>0).sort((a,b)=>a.depth-b.depth);
 const icon=icons[node.icon||kind],scale=size*.775;
 const [ux,uy]=projectVector([.866,.5]),[vx,vy]=projectVector([-.866,.5]);
 const iconFace=(matrix,opacity)=>icon&&<path className="symbol" d={icon} transform={matrix+" translate(-12 -12)"} opacity={opacity} vectorEffect="non-scaling-stroke"/>;
 const bottle=kind==="db";
 return <g className="solid">
 {bottle?<><path d="M-34 0a34 19.5 0 0 0 68 0v-34h-68Z" fill={palette[1]}/><path d="M0 19.5A34 19.5 0 0 0 34 0v-34H0Z" fill={palette[2]}/>{[-8.5,-17].map(y=><path key={y} d={`M-34 ${y}a34 19.5 0 0 0 68 0`} strokeOpacity=".4" fill="none"/>)}<ellipse cy="-34" rx="34" ry="19.5" fill={palette[0]}/></>:<>
 {forward.map(({i})=>{const j=(i+1)%4;return <polygon key={i} points={[corners[i],corners[j],roof[j],roof[i]].map(p=>p.join(",")).join(" ")} fill={palette[i%2?2:1]}/>})}
 <polygon points={roof.map(p=>p.join(",")).join(" ")} fill={palette[0]}/></>}
 {kind==="llm"&&<ellipse cy={-height} rx="39" ry="22.62" stroke="none" className={thinking?"model-core thinking":"model-core"}/>}
 {iconFace(`matrix(${ux*scale} ${uy*scale} ${vx*scale} ${vy*scale} 0 ${-height})`,.85)}
 {kind==="block"&&forward.length>0&&(()=>{const i=forward.find(s=>s.i%2===0)?.i??forward[0].i;const a=corners[i],b=corners[(i+1)%4];return iconFace(`matrix(${(a[0]-b[0])*.01} ${(a[1]-b[1])*.01} 0 .59 ${(a[0]+b[0])/2} ${(a[1]+b[1]-height)/2})`,.58)})()}
 </g>
}
function tag(words,y){
 const w=words.length*6.7+16;
 return <g className="scene-tag" transform={`translate(0 ${y})`}><path d={`M${-w/2},-17h${w}v16h${-w/2+5}l-5 5-5-5h${-w/2+5}Z`}/><text y="-5.5">{words}</text></g>
}
function distancePoint(path,t){
 const lengths=path.slice(1).map(([x,y],i)=>Math.hypot(x-path[i][0],y-path[i][1]));
 let distance=lengths.reduce((n,l)=>n+l,0)*t;
 for(let i=0;i<lengths.length;i++){
  if(distance<=lengths[i]||i===lengths.length-1){const f=distance/(lengths[i]||1);return path[i].map((v,j)=>v+(path[i+1][j]-v)*f)}
  distance-=lengths[i];
 }
 return path[0];
}
function DataCard({note,box,project,index,heat,setHeat}){
 const [ax,ay]=anchors[note.at],[px,py]=project(anchors[note.at]);
 const x=box.x+px-ax,y=box.y+py-ay,w=box.width,h=box.height;
 const end=[px,py-(lesson.cast[note.at].h||26)-23];
 const tip=[clamp(end[0],x,x+w),clamp(end[1],y,y+h)];
 const temp=note.title.startsWith("T ="),value=index===0?.2:1.2;
 return <g><line x1={end[0]} y1={end[1]} x2={tip[0]} y2={tip[1]} stroke="#93a5ba" strokeDasharray="3 3"/>
 <g transform={`translate(${x} ${y})`} className="datapanel" role={temp?"button":undefined} aria-label={temp?note.title:undefined} aria-pressed={temp?heat===value:undefined} tabIndex={temp?0:undefined} onPointerDown={temp?e=>e.stopPropagation():undefined} onClick={temp?()=>setHeat(value):undefined} onKeyDown={temp?e=>{if(["Enter"," "].includes(e.key)){e.preventDefault();e.stopPropagation();setHeat(value)}}:undefined}>
 <rect width={w} height={h} rx="9" className="card-paper"/><path d={`M9 0H${w-9}Q${w} 0 ${w} 9V20H0V9Q0 0 9 0Z`} fill={surfaces[note.tone][0]}/><line x1="0" y1="20" x2={w} y2="20" stroke="var(--edge)"/><text x="11" y="14" className="tablehead">{note.title.toUpperCase()}</text>{note.lines.map((line,i)=><text className="tablerow" key={i} x="12" y={37+15.5*i}>{line}</text>)}</g></g>
}
export default function Diagram({scene,previous,time,caption,cc,heat,setHeat}){
 const [cam,setCam]=useState(home),svg=useRef(null),drag=useRef(null);
 const mobile=useMedia("(max-width:900px)"),reduced=useMedia("(prefers-reduced-motion:reduce)");
 const mode=mobile?"mobile":"desktop",frame=frames[scene],step=lesson.steps[scene],old=lesson.steps[previous];
 const mix=reduced?1:1-Math.pow(1-clamp(time/.85,0,1),3);
 const view=frame[mode].map((v,i)=>frames[previous][mode][i]*(1-mix)+v*mix);
 const center=[view[0]+view[2]/2,view[1]+view[3]/2],cos=Math.cos(cam.yaw),sin=Math.sin(cam.yaw);
 const vector=([x,y])=>[x*cos-y*2*sin,(x*.5*sin+y*cos)*cam.pitch];
 const project=([x,y])=>vector([x-center[0],y-center[1]]).map((v,i)=>v+center[i]);
 useEffect(()=>{const el=svg.current;const wheel=e=>{e.preventDefault();setCam(c=>({...c,zoom:clamp(c.zoom*Math.exp(-e.deltaY*.0014),.55,2.5)}))};el.addEventListener("wheel",wheel,{passive:false});return()=>el.removeEventListener("wheel",wheel)},[]);
 const ids=[...new Set([...step.show,...(mix<1?old.show:[])])].sort((a,b)=>project(anchors[a])[1]-project(anchors[b])[1]);
 const alpha=id=>step.show.includes(id)?(old.show.includes(id)||reduced?1:clamp(time*2.4-step.show.indexOf(id)*.42,0,1)):1-mix;
 const links=frame.routes.map(route=>({from:route[0],to:route.at(-1),points:route.map(p=>project(typeof p==="string"?anchors[p]:p))}));
 const legend=[...new Set(step.flows.flatMap(f=>f.back?[f.kind,f.backKind]:[f.kind]))];
 function packets(flow,i){
  const path=[];
  flow.path.slice(1).forEach((to,j)=>{
   const from=flow.path[j],link=links.find(e=>e.from===from&&e.to===to||e.from===to&&e.to===from);
   const points=link?(link.from===from?link.points:[...link.points].reverse()):[project(anchors[from]),project(anchors[to])];
   path.push(...points.slice(j?1:0));
  });
  const length=path.slice(1).reduce((sum,p,j)=>sum+Math.hypot(p[0]-path[j][0],p[1]-path[j][1]),0);
  const travel=Math.max(.01,length/(150*(flow.speed||1))),period=1/flow.rate;
  const life=flow.back?2*travel+.35:travel;
  const elapsed=reduced?travel*.5:time-.9-(1-(flow.offset??.9))*period;
  const last=Math.floor(elapsed/period),first=Math.max(0,Math.ceil((elapsed-life-.45)/period));
  const result=[];
  for(let sequence=reduced?0:first;sequence<=(reduced?0:last);sequence++){
   const age=reduced?travel*.5:elapsed-sequence*period,back=flow.back&&age>travel;
   if(back&&age<travel+.35)continue;
   const phase=clamp((age-(back?travel+.35:0))/travel,0,1);
   const [x,y]=distancePoint(path,back?1-phase:phase);
   const burst=age-life,kind=back?flow.backKind:flow.kind,label=back?null:flow.label,w=(label?.length||0)*6.3+14;
   result.push(<g key={i+"-"+sequence} transform={`translate(${x} ${y-7})`} className="packet" opacity={burst>0?clamp(1-burst/.45,0,1):clamp(age*5,0,1)}>
    {burst>=0?<><circle r={5+burst*20} stroke={flow.fail?"#c84e59":colors[kind]} strokeWidth="1.5" fill="none"/>{flow.fail&&<path d="m-3.6-3.6 7.2 7.2m-7.2 0 7.2-7.2" fill="none" stroke="#e5483b" strokeWidth="2"/>}</>:
    label?<><rect x={-w/2} y="-8.5" width={w} height="17" rx="8.5" stroke="white" strokeWidth="2" fill={colors[kind]}/><text y="3.6">{label}</text></>:<circle r="4.6" fill={colors[kind]} stroke="white" strokeWidth="2"/>}</g>);
  }
  return result;
 }
 return <><svg ref={svg} className="world" viewBox={view.join(" ")} role="img" aria-label={step.title} onDoubleClick={()=>setCam(home)}
 onPointerDown={e=>{svg.current.setPointerCapture(e.pointerId);drag.current={x:e.clientX,y:e.clientY,cam,pan:e.shiftKey}}} onLostPointerCapture={()=>drag.current=null}
 onPointerMove={e=>{const d=drag.current;if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y,scale=view[2]/svg.current.clientWidth;setCam(d.pan?{...d.cam,x:d.cam.x+dx*scale,y:d.cam.y+dy*scale}:{...d.cam,yaw:d.cam.yaw+dx*.006,pitch:clamp(d.cam.pitch+dy*.003,.5,1.5)})}}>
 <g transform={`translate(${center[0]+cam.x} ${center[1]+cam.y}) scale(${cam.zoom}) translate(${-center[0]} ${-center[1]})`}>
 {links.map(({from,to,points},i)=>{const config=step.links?.find(l=>l.from===from&&l.to===to);const d="M"+points.map(p=>p.join(",")).join(" L");const progress=reduced?1:clamp(time*1.05-i*.13,0,1);const mid=distancePoint(points,.5);
 return <g key={from+to} className="wire"><path d={d} className="wire-gap" pathLength="1" strokeDasharray={progress+" 2"}/><path d={d} className="wire-line" pathLength={config?.dashed?undefined:1} strokeDasharray={config?.dashed?"6 6":progress+" 2"}/>{config?.label&&progress===1&&<g transform={`translate(${mid[0]} ${mid[1]})`}><rect x="-51" y="-9" width="102" height="17" rx="4" className="card-paper"/><text className="bubbletext" y="3">{config.label}</text></g>}</g>})}
 {step.flows.flatMap(packets)}
 {ids.map(id=>{const [x,y]=project(anchors[id]);return <g key={id} transform={`translate(${x} ${y})`} opacity={alpha(id)}><g transform={`translate(0 ${-36*(1-alpha(id))**2})`}><Solid thinking={step.set?.[id]?.status==="thinking"} node={lesson.cast[id]} projectVector={vector}/></g></g>})}
 {ids.map(id=>{const node=lesson.cast[id],[x,y]=project(anchors[id]),settings=step.set?.[id];const half=(node.size||(node.kind==="chip"?1.2:2))*15,h=node.h||26,labelY=id==="user"?52:half+18,lift=-h-half-16;
 return <g key={id} transform={`translate(${x} ${y})`} opacity={alpha(id)}>
 {settings?.status==="thinking"&&<g transform={`translate(0 ${lift})`}><rect x="-20" y="-11" width="40" height="20" rx="10" className="card-paper"/>{[-9,0,9].map((v,i)=><circle key={v} cx={v} cy={reduced?-1:-1+Math.sin(time*6-i)*1.5} r="2.6" fill="#326dff"/>)}</g>}
 {settings?.status==="fail"&&<g className="failure-badge" transform={`translate(0 ${lift})`}><circle r="9"/><path d="m-3.6-3.6 7.2 7.2m-7.2 0 7.2-7.2"/></g>}
 {settings?.tag&&tag(scene===5?"temperature = "+heat:settings.tag,id==="user"?-34:lift+6)}
 <text className="nodelabel" y={labelY}>{node.label}</text>{node.sub&&<text className="nodesub" y={labelY+13}>{node.sub}</text>}</g>})}
 {(time>1.45||reduced)&&step.notes?.map((note,i)=><DataCard key={note.title} {...{note,project,heat,setHeat}} index={i} box={frame.cards[i]}/>)}
 </g></svg>
 {(cam.yaw!==0||cam.pitch!==1||cam.x!==0||cam.y!==0||cam.zoom!==1)&&<button className="view-reset" onClick={()=>setCam(home)} title="Back to the starting view"><Icon name="reset" size={14}/>Reset view</button>}
 {cc&&<div key={caption} className="caption"><span>{caption}</span></div>}
 <div className="legend">{legend.map(k=><span key={k}><i style={{background:colors[k]}}/>{lesson.legend[k]||k}</span>)}<small>drag to rotate · shift-drag to pan · scroll to zoom · double-click to reset</small></div></>
}

