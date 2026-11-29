import { spawn } from "node:child_process";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { after, NextResponse } from "next/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=1800;
const validScope=value=>typeof value==="string" && /^(?:example|atlas\/[a-z0-9-]{1,160}|[a-f0-9]{32})$/.test(value);

async function run(operation, data) {
  if(process.env.CANVAS_SERVICE_URL){
    const response=await fetch(process.env.CANVAS_SERVICE_URL+"/"+operation,{
      method:"POST",cache:"no-store",redirect:"error",headers:{"Content-Type":"application/json",Authorization:"Bearer "+process.env.CANVAS_SERVICE_TOKEN},
      body:JSON.stringify(data)
    });
    if(!response.ok)throw Error("Canvas service unavailable");
    return response.json();
  }
  return new Promise((resolve,reject)=>{
    const proc=spawn(process.platform==="win32"?"py":"python3",[path.join(process.cwd(),"automation","question_canvas.py"),operation],
      {windowsHide:true,env:{...process.env,PYTHONUTF8:"1"}});
    let output="";
    proc.stdout.setEncoding("utf8").on("data",chunk=>{output+=chunk;});
    proc.stderr.on("data",chunk=>console.error(String(chunk).trim()));
    proc.once("error",reject);
    proc.once("close",code=>{
      if(code!==0) return reject(new Error("Canvas store unavailable"));
      try {resolve(JSON.parse(output));} catch(err){reject(err);}
    });
    proc.stdin.on("error",reject);
    proc.stdin.end(JSON.stringify(data));
  });
}
async function handle(req,submit) {
  const cookie=req.cookies.get("concepts-canvas")?.value;
  const owner=/^[a-f0-9-]{36}$/.test(cookie||"")?cookie:randomUUID();
  function reply(body,status=200) {
    const res=NextResponse.json(body,{status,headers:{"Cache-Control":"private, no-store"}});
    if(owner!==cookie && !req.nextUrl.searchParams.has("account")) res.cookies.set("concepts-canvas",owner,{httpOnly:true,sameSite:"lax",secure:req.nextUrl.protocol==="https:",maxAge:31536000,path:"/"});
    return res;
  }
  const token=req.cookies.get("beyondmarks_session")?.value || "";
  const session=token.length<=1024 && /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)?token:"";
  async function account(){
    if(!session)return {status:401,error:"Sign in to Beyond Marks to use Atlas AI."};
    const response=await fetch("https://dashboard.beyondmarks.ai/api/atlas",{cache:"no-store",redirect:"error",
      headers:{Cookie:"beyondmarks_session="+session},signal:AbortSignal.timeout(12000)});
    if(!response.ok)return {status:response.status,error:response.status===401?"Sign in to Beyond Marks.":"Dashboard credits are unavailable."};
    const {user,models}=await response.json();
    return {credits:user.credits,model:models[0]};
  }
  try {
    if(submit) {
      if(req.headers.get("origin") && req.headers.get("origin")!==req.nextUrl.origin && new URL(req.headers.get("origin")).host!==req.headers.get("host")) return reply({error:"Invalid origin."},403);
      if(!req.headers.get("content-type")?.startsWith("application/json")) return reply({error:"Send a JSON question."},415);
      if(!session)return reply({error:"Sign in to Beyond Marks to use Atlas AI."},401);
      const {question,original,action,scope,chapter,block,turn,retry}=await req.json().catch(()=>({}));
      if(action!=="enhance" && action!=="chat"){
        const info=await account();
        if(info.error)return reply({error:info.error},info.status);
        if(!info.model?.allowed && info.model?.reason!=="Insufficient credits")return reply({error:info.model?.reason || "Atlas AI is unavailable."},info.model?.reason==="Insufficient credits"?402:403);
      }
      if(action==="animate"){
        if(!validScope(scope) || !/^[a-f0-9]{32}$/.test(turn||""))return reply({error:"Invalid animation."},400);
        const {job,...item}=await run("animate",{owner,session,scope,turn});
        if(item.error)return reply(item,422);
        if(job)after(()=>run("generate",{owner,session,id:item.id,job}));
        return reply(item,item.status==="pending"?202:200);
      }
      if(typeof question!=="string" || !question.trim() || question.length>1200) return reply({error:"Enter a question of up to 1,200 characters."},400);
      if(action==="chat"){
        if(!validScope(scope) || !Number.isInteger(chapter) || chapter<0 || typeof block!=="string" || block.length>160)
          return reply({error:"Invalid canvas context."},400);
        const result=await run("chat",{owner,session,scope,chapter,block,question:question.trim()});
        return reply(result,result.billingStatus || (result.error?422:200));
      }
      if(action==="enhance"){
        const result=await run("enhance",{owner,session,question});
        return reply(result,result.billingStatus || (result.error?422:200));
      }
      if(original!==undefined && (typeof original!=="string" || !original.trim() || original.length>1200))return reply({error:"Invalid original question."},400);
      const {job,...item}=await run("submit",{owner,session,question,original,retry:typeof retry==="string"?retry:null});
      if(job) after(()=>run("generate",{owner,session,id:item.id,job}));
      return reply(item,item.status==="pending"?202:200);
    }
    if(req.nextUrl.searchParams.has("account")){
      const info=await account();
      return reply(info,info.status || 200);
    }
    if(req.nextUrl.searchParams.has("thread")){
      const scope=req.nextUrl.searchParams.get("thread");
      return validScope(scope)?reply(await run("thread",{owner,scope})):reply({error:"Invalid canvas."},400);
    }
    if(req.nextUrl.searchParams.has("logo")){
      const domain=req.nextUrl.searchParams.get("logo").toLowerCase().replace(/^www\./,"");
      if(domain.length>253 || !/^(?:[a-z0-9-]+\.)+[a-z]{2,24}$/.test(domain)) return reply({error:"Invalid logo domain."},400);
      const logo=await run("logo",{domain});
      if(logo.missing)return reply({error:"Logo unavailable."},404);
      return new Response(Buffer.from(logo.bytes,"base64"),{headers:{
        "Content-Type":logo.mime,"Cache-Control":"public, max-age=86400","X-Content-Type-Options":"nosniff",
        "Content-Security-Policy":"sandbox; default-src 'none'; style-src 'unsafe-inline'"
      }});
    }
    const id=req.nextUrl.searchParams.get("id");
    if(id && !/^[a-f0-9]{32}$/.test(id)) return reply({error:"Diagram unavailable."},404);
    const item=await run(id?"read":"list",{owner,id});
    return item.missing?reply({error:"Diagram unavailable in this library."},404):reply(item);
  } catch {
    return reply({error:"The canvas is unavailable. Please try again."},503);
  }
}
export function GET(req){return handle(req,false);}
export function POST(req){return handle(req,true);}
