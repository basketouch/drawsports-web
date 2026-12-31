const verifyTurnstile = require("../lib/turnstile");
const { createHmac, randomUUID } = require("node:crypto");
const project = "drawsports";
const list = "drawsports-5-acceso-prioritario";
const origins = new Set(["https://" + project + ".app", "https://www." + project + ".app"]);
const limits = new Map();

module.exports = async function waitlist(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = (status, error) => res.status(status).json({ ok: false, error });
  if (req.method !== "POST") return fail(405, "method_not_allowed");
  if (!origins.has(req.headers.origin)) return fail(403, "origin");
  if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || "")) return fail(415, "json");
  const b = req.body;
  if (!b || JSON.stringify(b).length > 4096 || b.website) return fail(400, "invalid_request");
  const email = typeof b.email === "string" ? b.email.trim().toLowerCase() : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, "invalid_email");
  const name = typeof b.name === "string" ? b.name.trim().normalize("NFC").replace(/ +/g," ") : "";
  if (!/^[\p{L}][\p{L}\p{M} ’'.·\-]{0,59}$/u.test(name)) return fail(400, "invalid_name");
  const key = process.env.DRAWSPORTS_WAITLIST_INGEST_KEY?.trim();
  if (!key) return fail(503, "waitlist_unconfigured");
  const ip = req.headers["x-real-ip"] || req.socket?.remoteAddress || "unknown";
  const now = Date.now();
  for (const [k,v] of limits) if (v.until <= now) limits.delete(k);
  if (!limits.has(ip)) limits.set(ip, { count: 0, until: now + 60000 });
  if (++limits.get(ip).count > 12) return fail(429, "slow_down");
  const language = b.language === "en" ? "en" : "es";
  const requestId = /^[a-f0-9-]{36}$/i.test(b.requestId || "") ? b.requestId : randomUUID();
  const kind=b.kind??"waitlist";
  if(!["waitlist","club","academy"].includes(kind))return fail(400,"kind");
  const club=typeof b.club==="string"?b.club.trim().normalize("NFC"):"";
  if(kind==="club"&&(!club||club.length>90||/[\x00-\x1f<>]/.test(club)||!["3","5","6+"].includes(b.seats)))return fail(400,"club");
  const verification = await verifyTurnstile(req, kind);
  if (verification !== 200) return fail(verification, "verification_failed");
  const common=kind==="waitlist"&&b.common===true;
  const eventId = createHmac("sha256", key).update(JSON.stringify(kind==="waitlist"?[project,email,language,requestId,common]:[project,email,language,requestId,kind,club,b.seats])).digest("hex");
  const payload = kind==="waitlist"?{ contact_list: list, funnel: "waitlist", notice: list + "-v1-" + language }:
    {funnel:kind,notice:"drawsports-"+kind+"-v1-"+language,...(kind==="club"?{club,seats:b.seats}:{})};
  if (common) payload.common_notice = "basketouch-apps-v1-" + language;
  for (const k of ["utm_source","utm_medium","utm_campaign","utm_content"]) {
    if (typeof b[k] === "string" && /^[a-z0-9][a-z0-9_-]{0,119}$/i.test(b[k])) payload[k] = b[k].toLowerCase();
  }
  // Recording a request must never reset a lifecycle, an opt-out or a stored preference.
  const event = { project, email, event_type: "contact_upsert", event_id: eventId,
    source: project + "_web_"+kind, preferred_language: language, occurred_at: new Date().toISOString(), payload };
  event.first_name = name;
  try {
    const upstream = await fetch("https://hub.basketouch.com/api/contacts/events", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(8000),
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify(event)
    });
    const data = await upstream.json();
    if (!upstream.ok || data?.ok !== true || data.recorded !== true || data.event_id !== eventId ||
        data.project !== project) return fail(502, "hub_unconfirmed");
    return res.status(200).json({ ok: true });
  } catch { return fail(502, "hub_unavailable"); }
};
