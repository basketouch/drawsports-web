(() => {
  const form = document.querySelector("#basketouch-signup");
  if (!form) return;
  const en = document.documentElement.lang.startsWith("en");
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
      const title = document.getElementById("signup-title");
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
  loadCopy().catch(() => {}); // Keep the original localized HTML if Hub is unavailable.
  let requestId;
  form.addEventListener("input", () => { requestId = null; status.textContent = ""; });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (btn.disabled) return;
    const name = form.elements.name.value.trim().normalize("NFC");
    if (!/^[\p{L}][\p{L}\p{M} ’'.·\-]{0,59}$/u.test(name)) {
      status.textContent = en ? "Enter your first name." : "Escribe tu nombre.";
      form.elements.name.focus();
      return;
    }
    btn.disabled = true;
    status.textContent = en ? "Saving…" : "Guardando…";
    try {
      const body = { name, email: form.elements.email.value, website: form.elements.website.value,
        language: en ? "en" : "es", common: form.elements.common.checked,
        requestId: requestId ||= crypto.randomUUID() };
      const params = new URLSearchParams(location.search);
      const stored = window.DrawSportsAttribution?.get?.() || {};
      for (const k of ["utm_source","utm_medium","utm_campaign","utm_content"]) {
        body[k] = params.get(k) || stored[k] || undefined;
      }
      const response = await fetch("/api/waitlist", { method:"POST", headers:window.drawLeadHeaders ? await window.drawLeadHeaders(form, "waitlist") : {"Content-Type":"application/json"},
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
