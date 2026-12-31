(() => {
  let loading;
  function load() {
    if (window.turnstile) return Promise.resolve(window.turnstile);
    if (!loading) loading = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const fail = () => {
        clearTimeout(timeout);
        script.remove();
        loading = undefined;
        reject(new Error("Turnstile unavailable"));
      };
      const timeout = setTimeout(fail, 15000);
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.onerror = fail;
      script.onload = () => {
        if (!window.turnstile) return fail();
        clearTimeout(timeout);
        resolve(window.turnstile);
      };
      document.head.append(script);
    });
    return loading;
  }

  window.drawLeadHeaders = async (form, action) => {
    const headers = { "Content-Type": "application/json" };
    const sitekey = window.DRAWSPORTS_CONFIG?.turnstileSiteKey;
    if (!sitekey) return headers;
    const api = await load();
    const dialog = form.closest("dialog");
    if (!form.isConnected || (dialog && !dialog.open)) throw new Error("Form closed");
    const host = document.createElement("div");
    form.querySelector('button[type="submit"],button:not([type])').before(host);
    let id, timeout, fail;
    try {
      headers["X-Turnstile-Token"] = await new Promise((resolve, reject) => {
        fail = () => reject(new Error("Verification failed"));
        dialog?.addEventListener("close", fail, { once: true });
        timeout = setTimeout(fail, 90000);
        id = api.render(host, {
          sitekey, action, size: "flexible", appearance: "interaction-only",
          language: form.lang || document.documentElement.lang || "auto",
          retry: "never", callback: resolve, "error-callback": fail,
          "expired-callback": fail, "timeout-callback": fail
        });
      });
      if (!form.isConnected || (dialog && !dialog.open)) throw new Error("Form closed");
      return headers;
    } finally {
      clearTimeout(timeout);
      dialog?.removeEventListener("close", fail);
      if (id != null) api.remove(id);
      host.remove();
    }
  };
})();
