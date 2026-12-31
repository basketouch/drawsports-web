function lead(kind){
 const club=kind==='club',academy=kind==='academy',signup=kind==='waitlist'
 const seats=club?['3','5','6+'][Array.from(all('.choice')).findIndex(b=>b.getAttribute('aria-pressed')==='true')]:''
 const title=kind==='ipad'?L('Recibe el enlace para tu iPad','Get the link for your iPad'):club?L('Demostración para tu club','Team demonstration'):academy?L('Recibir la clase gratuita','Get the free lesson'):L('Avísame cuando salga DrawSports 5.0','Notify me when DrawSports 5.0 launches')
 const intro=kind==='ipad'?L('Te enviaremos el enlace de DrawSports para que lo abras en tu iPad cuando quieras.','We’ll email you the DrawSports link so you can open it on your iPad later.'):club?$('.choice[aria-pressed=true] h3').textContent:academy?L('Puedes abrirla ahora. El equipo atenderá tu solicitud por email.','Open it now or ask our team to email you a link.'):''
 popup('<h3 id="signup-title">'+title+'</h3><p>'+intro+'</p>'+ (review?'<small>'+L('Vista privada · Usa datos de ejemplo. No se guarda ni envía nada.','Private preview · Use sample data. Nothing is stored or sent.')+'</small>':'')+
 '<form id="basketouch-signup" method="post" action="/api/waitlist">'+
 '<label>'+L('Nombre','First name')+'<input name="name" required autocomplete="given-name" maxlength="60"></label>'+
 (club?'<label>Club<input name="club" required maxlength="90" autocomplete="organization"></label>':'')+
 '<label>Email<input type="email" name="email" required maxlength="254" autocomplete="email"></label>'+
 '<input name="website" type="text" hidden tabindex="-1" autocomplete="off">'+
 (signup?'<label>'+L('Idioma','Language')+'<select name="lang"><option value="es">Español</option><option value="en" '+(en?'selected':'')+'>English</option></select></label><label class="opt"><input type="checkbox" name="common"> '+L('También quiero recibir por email novedades de Basketouch sobre DrawSports y CutSports.','I also want email updates from Basketouch about DrawSports and CutSports.')+'</label>':'<small>'+L('Solo para atender esta solicitud. No te suscribimos a novedades.','For this request only. No newsletter subscription.')+'</small>')+
 '<small><a target="_blank" rel="noopener" href="https://basketouch.com/privacy-policy">'+L('Privacidad','Privacy')+'</a>'+ (signup?L(' · Puedes darte de baja cuando quieras.',' · Unsubscribe at any time.'):'')+'</small>'+
 '<button type="submit" class="btn btn-primary">'+(kind==='ipad'?L('Envíame el enlace','Email me the link'):signup?L('Avísame','Notify me'):club?L('Solicitar demo','Request demo'):L('Solicitar clase','Request lesson'))+'</button><span role="status" aria-live="polite"></span></form>')
 const form=$('#basketouch-signup')
 if(signup)form.elements.lang.onchange=()=>{
   const saved=new FormData(form)
   en=form.elements.lang.value==='en';lead(kind)
   const f=$('#basketouch-signup').elements
   f.name.value=saved.get('name');f.email.value=saved.get('email');f.common.checked=saved.has('common')
   en=document.documentElement.lang==='en'
 }
 form.setAttribute('lang',en?'en':'es');bindLead(form,kind,seats,en)
}
window.lessonButton=(label,id)=>'<button type=button class=marker data-act='+id+'>'+label+'</button>';
function bindLead(form,kind,seats,en){
  const btn = form.querySelector("button");
  const status = form.querySelector("[role=status]");
  // Copy is optional. The local form always owns validation and consent.
  const project = "drawsports";
  async function loadCopy() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch("https://hub.basketouch.com/api/marketing/formulario?project=" + project, {
        credentials: "omit", referrerPolicy: "no-referrer", signal: controller.signal
      });
      if (!response.ok) return;
      const config = await response.json();
      const copy = config?.[en ? "en" : "es"];
      const title = form.parentElement?.querySelector("#signup-title");
      if (config?.project !== project || !title || !copy || btn.disabled ||
          typeof copy.title !== "string" || !copy.title.trim() || copy.title.length > 100 ||
          typeof copy.subtitle !== "string" || copy.subtitle.length > 220 ||
          typeof copy.button !== "string" || !copy.button.trim() || copy.button.length > 40) return;
      title.textContent = copy.title;
      btn.textContent = copy.button;
      if (copy.subtitle.trim()) {
        const description = document.createElement("p");
        description.textContent = copy.subtitle;
        title.after(description);
      }
    } finally { clearTimeout(timeout); }
  }
  if(kind==="waitlist")loadCopy().catch(() => {}); // Keep the original localized HTML if Hub is unavailable.
  let requestId;
  form.addEventListener("input", () => { requestId = null; status.textContent = ""; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (btn.disabled || e.submitter && e.submitter!==btn) return;
    const name = form.elements.name.value.trim().normalize("NFC");
    if (!/^[\p{L}][\p{L}\p{M} ’'.·\-]{0,59}$/u.test(name)) {
      status.textContent = en ? "Enter your first name." : "Escribe tu nombre.";
      form.elements.name.focus();
      return;
    }
    if(kind==='club'&&!form.elements.club.value.trim()){form.elements.club.focus();return}
    if(review){
      countLocal('request_'+kind)
      status.textContent=en?'Preview complete. No details sent.':'Prueba completada. No se enviaron datos.'
      if(kind==='ipad'&&review)status.innerHTML+=' <a target="_blank" rel="noopener" href="/ipad-'+(en?'en':'es')+'.html">'+(en?'Preview email':'Ver correo de ejemplo')+' ↗</a>'
      if(kind==='academy')status.innerHTML+=window.lessonButton(en?'Start lesson':'Abrir clase','class0')
      return
    }
    btn.disabled = true;
    status.textContent = en ? "Saving…" : "Guardando…";
    try {
      const body = { name, email: form.elements.email.value, website: form.elements.website.value,
        language: en ? "en" : "es", common: form.elements.common?.checked===true,kind,club:form.elements.club?.value.trim(),seats,
        requestId: requestId ||= crypto.randomUUID() };
      const params = new URLSearchParams(location.search);
      const stored = window.DrawSportsAttribution?.get?.() || {};
      for (const k of ["utm_source","utm_medium","utm_campaign","utm_content"]) {
        body[k] = params.get(k) || stored[k] || undefined;
      }
      const ipad=kind==='ipad'
      const consent=window.DrawSportsConsent?.accepted()===true
      const packet=ipad?{kind,name,email:body.email,website:body.website,lang:body.language,id:body.requestId,
        requested:true,consent,tags:consent?stored:{}}:body
      const response = await fetch(ipad?"/api/drawsports":"/api/waitlist", { method:"POST", headers:await window.drawLeadHeaders(form, kind),
        body: JSON.stringify(packet) });
      if (!response.ok || (await response.json()).ok !== true) throw Error();
      if(kind!=="waitlist"){
        countLocal('request_'+kind)
        if(ipad){
          form.reset()
          requestId=null
          status.textContent=en?'Request received. Check your inbox on your iPad. You can also copy the link below.':'Solicitud recibida. Revisa el correo en tu iPad. También puedes copiar el enlace aquí abajo.'
          return
        }
        form.reset()
        status.textContent=en?'Request received. Our team will follow up.':'Solicitud recibida. El equipo se pondrá en contacto contigo.'
        if(kind==="academy")status.innerHTML+=window.lessonButton(en?'Start lesson':'Abrir clase','class0')
        return
      }
      form.reset();
      requestId = null;
      status.textContent = en ? "Request saved. Your unsubscribe preferences still apply." : "Solicitud guardada. Respetaremos tus bajas anteriores.";
    } catch {
      status.textContent = en ? "We couldn't confirm your request. Please try again." : "No hemos podido confirmar tu solicitud. Vuelve a intentarlo.";
    } finally { btn.disabled = false; }
  });
}
