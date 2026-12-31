// Call after the route has validated the origin, action and rate limit.
module.exports = async function verifyTurnstile(req, action) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  const siteKey = process.env.TURNSTILE_SITE_KEY?.trim();
  if (!secret && !siteKey) return 200; // Staged rollout, before provisioning.
  if (!secret || !siteKey) return 503;
  const token = req.headers["x-turnstile-token"];
  if (typeof token !== "string" || !token.trim() || token.length > 2048) return 403;
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(4500),
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!response.ok) return 503;
    const result = await response.json();
    return result.success === true && result.action === action &&
      "https://" + result.hostname === req.headers.origin ? 200 : 403;
  } catch {
    return 503;
  }
};
