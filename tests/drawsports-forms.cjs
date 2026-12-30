const assert = require("node:assert/strict");
const test = require("node:test");
const handle = require("../Web/api/waitlist");
process.env.DRAWSPORTS_WAITLIST_INGEST_KEY = "local-test-only";
let event;
global.fetch = async (url, opts) => {
  assert.equal(url, "https://hub.basketouch.com/api/contacts/events");
  event = JSON.parse(opts.body);
  return {ok:true,json:async()=>({ok:true,recorded:true,project:event.project,event_id:event.event_id})};
};
async function submit(body, origin="https://drawsports.app"){
  const res={setHeader(){},status(s){this.code=s;return this},json(){return this.code}};
  return handle({method:"POST",headers:{origin,"content-type":"application/json"},body},res);
}
test("Club and Academy requests preserve source, language and consent",async()=>{
  for (const language of ["es","en"]) for(const seats of ["3","5","6+",""]){
    const kind=seats?"club":"academy";
    const body={kind,language,club:"Equipo",name:"Prueba",email:"qa@example.invalid",seats,common:true,
      utm_source:"linkedin",utm_content:"ds5-video31",requestId:require('node:crypto').randomUUID()};
    assert.equal(await submit(body),200);
    assert.equal(event.source,"drawsports_web_"+kind);
    assert.equal(event.preferred_language,language);
    assert.equal(event.payload.notice,"drawsports-"+kind+"-v1-"+language);
    assert.equal(event.payload.utm_content,body.utm_content);
    assert.equal(event.payload.utm_source,"linkedin");
    assert.equal(event.payload.seats,seats||undefined);
    assert.equal(event.email_marketing_consent,undefined);
    assert.equal(event.payload.common_notice,undefined);
    assert.equal(event.payload.contact_list,undefined);
  }
  const req={name:"Test",email:"qa@example.invalid",kind:"club",club:"Test",seats:"5"};
  assert.equal(await submit({...req,name:""}),400);
  assert.equal(await submit({...req,seats:"7"}),400);
  assert.equal(await submit(req,"https://example.invalid"),403);
  global.fetch=async()=>({ok:true,json:async()=>({ok:true,recorded:false})});
  assert.equal(await submit(req),502);
});
