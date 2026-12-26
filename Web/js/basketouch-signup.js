(() => {
  const form = document.querySelector("#basketouch-signup");
  if (!form) return;
  const en = document.documentElement.lang.startsWith("en");
  const btn = form.querySelector("button");
  const status = form.querySelector("[role=status]");
  let requestId;
  form.addEventListener("input", () => { requestId = null; status.textContent = ""; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (btn.disabled) return;
    btn.disabled = true;
    status.textContent = en ? "Saving…" : "Guardando…";
    try {
      const body = { email: form.elements.email.value, website: form.elements.website.value,
        language: en ? "en" : "es", common: form.elements.common.checked,
        requestId: requestId ||= crypto.randomUUID() };
      const params = new URLSearchParams(location.search);
      const stored = window.DrawSportsAttribution?.get?.() || {};
      for (const k of ["utm_source","utm_medium","utm_campaign","utm_content"]) {
        body[k] = params.get(k) || stored[k] || undefined;
      }
      const response = await fetch("/api/waitlist", { method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify(body) });
      if (!response.ok || (await response.json()).ok !== true) throw Error();
      form.reset();
      requestId = null;
      status.textContent = en ? "Request saved. Your unsubscribe preferences still apply." : "Solicitud guardada. Respetaremos tus bajas anteriores.";
    } catch {
      status.textContent = en ? "We couldn't confirm your request. Please try again." : "No hemos podido confirmar tu solicitud. Vuelve a intentarlo.";
    } finally { btn.disabled = false; }
  });
})();
