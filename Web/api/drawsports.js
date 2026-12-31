const verifyTurnstile = require("../lib/turnstile");
const { createHmac } = require("node:crypto");
const limits = new Map();
const fields = ["utm_source","utm_medium","utm_campaign","utm_content"];
module.exports=async function handler(req,res) {
  res.setHeader("Cache-Control","no-store");
  const reply=(status)=>res.status(status).json({ok:status===200});
  if(req.method!=="POST")return reply(405);
  if(!["https://drawsports.app","https://www.drawsports.app"].includes(req.headers.origin))return reply(403);
  const key=process.env.DRAWSPORTS_SERVICE_KEY;
  if(!key||key.length<32)return reply(503);
  const b=req.body;
  if(!/^application\/json(?:;|$)/i.test(req.headers["content-type"]||"")||!b||JSON.stringify(b).length>2048||
    !["es","en"].includes(b.lang)||!["ipad","journey"].includes(b.kind)||b.website||
    typeof b.id!=="string"||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(b.id))return reply(400);
  const ip=req.headers["x-real-ip"]||req.socket?.remoteAddress||"unknown";
  const now=Date.now(),bucket=b.kind+":"+ip;
  for(const [k,v] of limits)if(v.until<=now)limits.delete(k);
  if(!limits.has(bucket))limits.set(bucket,{until:now+60000,count:0});
  if(++limits.get(bucket).count>(b.kind==="ipad"?6:180))return reply(429);
  const tags={};
  if(b.consent===true)for(const k of fields){
    const v=b.tags?.[k];
    if(typeof v==="string"&&/^[a-z0-9][a-z0-9_-]{0,119}$/i.test(v))tags[k]=v.toLowerCase();
  }
  const data={kind:b.kind,lang:b.lang,id:b.id,tags};
  if(b.kind==="ipad"){
    if(b.requested!==true||typeof b.email!=="string"||typeof b.name!=="string")return reply(400);
    data.email=b.email.trim().toLowerCase();data.name=b.name.trim().normalize("NFC");
    if(data.email.length>254||!/^[^@\s<>,;]+@[^@\s<>,;]+\.[^@\s<>,;]+$/.test(data.email)||
       !/^\p{L}[\p{L}\p{M} ’'.·-]{0,59}$/u.test(data.name))return reply(400);
    const verification = await verifyTurnstile(req, "ipad");
    if (verification !== 200) return reply(verification);
    data.id=createHmac("sha256",key).update(JSON.stringify([b.kind,data.email,b.lang,b.id])).digest("hex");
  }else{
    if(b.consent!==true||Object.keys(b).some(k=>!["kind","action","lang","id","consent","session_id","tags"].includes(k)))return reply(400);
    const internal=/(?:^|;\s*)__Host-hub-internal=1(?:;|$)/.test(req.headers.cookie||"")||/^(test|prueba)/i.test(tags.utm_content||"");
    Object.assign(data,{action:b.action,session_id:b.session_id,consent:true,internal});
  }
  try{
    const upstream=await fetch("https://hub.basketouch.com/api/marketing/drawsports",{
      method:"POST",redirect:"error",signal:AbortSignal.timeout(8000),
      headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify(data)
    });
    const result=await upstream.json();
    return reply(upstream.ok&&result.ok===true&&result.id===data.id?200:502);
  }catch{return reply(503)}
};
