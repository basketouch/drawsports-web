// One offline check. No real credentials, network traffic or form submissions.
const assert = require("node:assert/strict");
const verify = require("../Web/lib/turnstile");
const req = {headers: {origin:"https://drawsports.app", "x-turnstile-token":"mock"}};
process.env.TURNSTILE_SITE_KEY = "local";
process.env.TURNSTILE_SECRET_KEY = "local";
let result = {success:true, hostname:"drawsports.app", action:"ipad"};
global.fetch = async () => ({ok:true, json:async () => result});
(async () => {
  assert.equal(await verify(req, "ipad"), 200);
  assert.equal(await verify(req, "club"), 403);
  result.hostname = "example.invalid";
  assert.equal(await verify(req, "ipad"), 403);
  delete req.headers["x-turnstile-token"];
  assert.equal(await verify(req, "ipad"), 403);
  delete process.env.TURNSTILE_SECRET_KEY;
  assert.equal(await verify(req, "ipad"), 503);
  delete process.env.TURNSTILE_SITE_KEY;
  assert.equal(await verify(req, "ipad"), 200);
})().catch(err => {console.error(err); process.exitCode = 1;});
