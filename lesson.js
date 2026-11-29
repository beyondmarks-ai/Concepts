const scenes = [
  {name:"Prompt", title:"Start with a sentence", text:"You type “The sky is” into a chat app. Follow that unfinished sentence across the diagram. The model’s job is to predict a token that could come next.", idea:"A prompt gives the model a starting context. Change the words and you can change the prediction.", tag:"INPUT → MODEL", labels:["Your prompt","Language model","Next token"]},
  {name:"Tokenize", title:"Turn text into IDs", text:"The tokenizer splits “The sky is” into three pieces in this example. Each piece maps to an ID in a vocabulary. Even the space before “sky” can belong to its token.", idea:"Tokens can be words, parts of words or punctuation. The exact split and IDs depend on the tokenizer.", tag:"TEXT → TOKEN IDS", labels:["Input text","Tokenizer","Example IDs"]},
  {name:"Context", title:"Mix in the context", text:"Inside the transformer, each token has a numerical representation. Attention lets the last position draw on earlier words, including “sky”, as the layers update that representation.", idea:"The representation of “is” depends on the words before it. “The soup is” supplies a different context.", tag:"TOKENS → CONTEXT", labels:["Token sequence","Transformer","Last position"]},
  {name:"Predict", title:"Score the next token", text:"The model turns the final representation into scores across its vocabulary. Those scores become probabilities. In this illustrative distribution, “ blue” has the largest share.", idea:"Several endings can fit the same prompt. Sampling can select a less likely token too.", tag:"CONTEXT → PROBABILITIES", labels:["Context","Output scores","Next-token odds"]},
  {name:"Repeat", title:"Feed the token back", text:"This time the model selects “ blue”. It appends that token, so “The sky is blue” becomes the context for the next prediction. A period might come next.", idea:"Generation repeats one token at a time until a stopping condition, such as an end token or a length limit.", tag:"OUTPUT → NEW CONTEXT", labels:["New context","Language model","Selected token"]}
];
const el = id => document.getElementById(id);
const world = el("world");
let scene = 0, yaw = 0, timer = null, drag = null;
const mint = ["#adf0d0","#59a98c","#36806c"];
const violet = ["#d4c1ff","#997bd1","#7662a6"];
const steel = ["#9bb7b4","#5c7c7d","#456165"];
const base = ["#40605e","#2b4545","#243a3b"];
function project(x,z,h=0){
  const angle = .58 + yaw;
  return [380 + x*Math.cos(angle) - z*Math.sin(angle), 197 + .48*(x*Math.sin(angle)+z*Math.cos(angle)) - h];
}
function points(a){ return a.map(p=>p.join(",")).join(" "); }
function line(a,b,stroke,width=1,extra=""){
  return '<polyline points="'+points([a,b])+'" fill="none" stroke="'+stroke+'" stroke-width="'+width+'" '+extra+'/>';
}
function block(x,z,w,d,h,t,palette){
  const bottom=[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]].map(([a,b])=>project(a,b,h));
  const top=bottom.map(([a,b])=>[a,b-t]);
  const face=(a,c)=>'<polygon points="'+points(a)+'" fill="'+c+'" stroke="#102b30" stroke-width="1.3" stroke-linejoin="round"/>';
  return face([bottom[1],bottom[2],top[2],top[1]],palette[2])+face([bottom[2],bottom[3],top[3],top[2]],palette[1])+face(top,palette[0]);
}
function label(x,y,s,size=15,color="#e5f2ed",weight=600){
  return '<text text-anchor="middle" x="'+x+'" y="'+y+'" font-family="Segoe UI,sans-serif" font-size="'+size+'" font-weight="'+weight+'" fill="'+color+'">'+s+'</text>';
}
function pill(x,y,s,c){
  const w=s.length*8+27;
  return '<rect x="'+(x-w/2)+'" y="'+(y-19)+'" width="'+w+'" height="29" rx="7" fill="#192f31" stroke="'+c+'"/>'+label(x,y+1,s,14,c);
}
function renderWorld(){
  const item=scenes[scene], nodes=[[-195,78],[0,0],[195,-78]];
  const centers=nodes.map(([x,z])=>project(x,z));
  let svg='<title id="diagramTitle">'+item.title+' — '+item.labels.join(' to ')+'</title>';
  for(let n=-520;n<=520;n+=32){
    svg+=line(project(n,-420),project(n,420),"#33524f",.65)+line(project(-520,n),project(520,n),"#33524f",.65);
  }
  for(let i=0;i<2;i++){
    svg+=line(centers[i],centers[i+1],"#779c94",3)+line(centers[i],centers[i+1],"#b3ffdd",4,'class="pulse"');
  }
  if(scene===4){
    const route=[project(195,-78),project(195,20),project(-195,170),project(-195,78)];
    svg+='<polyline points="'+points(route)+'" stroke="#abdfc5" stroke-width="2" stroke-dasharray="5 4" fill="none"/>';
    svg+=label(370,301,"←  append to context",14,"#b2eeca");
  }
  nodes.forEach(([x,z],i)=>{
    svg+=block(x,z,115,90,0,9,base);
    const [cx,cy]=centers[i];
    if(i===0){
      svg+=block(x,z,86,60,10,8,mint);
      for(let j=0;j<3;j++)svg+=line(project(x-31,z-12+j*10,19),project(x+20-j*7,z-12+j*10,19),"#338068",3);
      if(scene===1 || scene===2){
        ["The","␣sky","␣is"].forEach((token,k)=>{
          const tx=cx+(k-1)*53, ty=cy-66;
          if(scene===2){
            const target=project(0,0,46);
            svg+='<path d="M '+tx+' '+(ty+10)+' Q '+(tx+40)+' '+(ty-34)+' '+target.join(' ')+'" fill="none" stroke="#b9a5e0" stroke-width="'+(k===1?3:1.2)+'" opacity=".85"/>';
          }
          svg+=pill(tx,ty,token,"#b5efd4");
        });
      }else svg+=pill(cx,cy-58,scene===4?"The sky is blue":"The sky is","#b5efd4");
    }else if(i===1){
      for(let j=0;j<4;j++) svg+=block(x,z,82,64,14+j*14,9,violet);
      for(let k=-18;k<=18;k+=12)for(let l=-12;l<=12;l+=12)svg+=block(x+k,z+l,8,8,66,2,["#8771af","#806995","#806995"]);
      svg+=pill(cx,cy-110,["LLM","split + map","attention","scores","LLM"][scene],"#d8c9ff");
    }else{
      const palette=scene===0?steel:mint;
      if(scene===3){
        [40,21,12,5].forEach((v,k)=>{svg+=block(x-34+k*22,z,16,36,10,v,palette)});
      }else if(scene===1){
        for(let k=0;k<3;k++)svg+=block(x-31+k*31,z,25,38,10,16,palette);
      }else{svg+=block(x,z,58,46,10,scene===0?9:21,palette)}
      svg+=pill(cx,cy-68,["?","12 · 84 · 31","context vector","blue · 55%","blue"][scene],scene===0?"#bdcecc":"#b5efd4");
    }
    svg+=label(cx,cy+60,item.labels[i],17);
  });
  if(scene===1)svg+=label(380,321,"The → 12      ·      ␣sky → 84      ·      ␣is → 31",16,"#b5efd4");
  if(scene===2)svg+=label(380,321,"Earlier tokens contribute different amounts of information",15,"#d8c9ff");
  if(scene===3)svg+=label(380,321,"blue 55%     ·     clear 27%     ·     dark 15%     ·     other 3%",15,"#b5efd4");
  world.innerHTML=svg;
}
function display(){
  const item=scenes[scene], index=String(scene+1).padStart(2,"0");
  el("sceneNo").textContent="SCENE "+index+" / 05";
  el("title").textContent=item.title; el("explain").textContent=item.text; el("idea").textContent=item.idea;
  el("sceneTag").textContent=item.tag; el("counter").textContent=index+" / 05";
  el("back").disabled=scene===0; el("next").textContent=scene===4?"Replay lesson ↺":"Next scene →";
  [...el("chapters").children].forEach((button,i)=>button.setAttribute("aria-current",i===scene?"step":"false"));
  [...el("progress").children].forEach((part,i)=>part.classList.toggle("done",i<=scene));
  renderWorld();
}
function stop(){clearInterval(timer);timer=null;el("play").textContent="▶ Play lesson";el("play").setAttribute("aria-pressed","false")}
function go(i){stop();scene=i;display()}
scenes.forEach((s,i)=>{
  const b=document.createElement("button");
  b.innerHTML='<span class="num">0'+(i+1)+'</span>'+s.name;
  b.onclick=()=>go(i);el("chapters").append(b);el("progress").append(document.createElement("i"));
});
el("next").onclick=()=>go((scene+1)%scenes.length);
el("back").onclick=()=>go(Math.max(0,scene-1));
el("play").onclick=()=>{
  if(timer){stop();return}
  if(scene===4)go(0);
  el("play").textContent="Ⅱ Pause";el("play").setAttribute("aria-pressed","true");
  timer=setInterval(()=>{scene++;display();if(scene===4)stop()},9000);
};
el("reset").onclick=()=>{yaw=0;renderWorld()};
world.onpointerdown=e=>{drag={x:e.clientX,yaw};world.setPointerCapture(e.pointerId)};
world.onpointermove=e=>{if(drag){yaw=Math.max(-.34,Math.min(.36,drag.yaw+(e.clientX-drag.x)*.003));renderWorld()}};
world.onlostpointercapture=()=>{drag=null};
document.addEventListener("keydown",e=>{
  if(e.key==="ArrowRight")go(Math.min(4,scene+1));
  if(e.key==="ArrowLeft")go(Math.max(0,scene-1));
});
display();

