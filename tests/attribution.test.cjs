const { test, beforeEach, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const root = path.resolve(__dirname, "..");
let cache;
function load(relative) {
  const filename = path.resolve(root, relative);
  if (cache[filename]) return cache[filename].exports;
  const module = { exports: {} }; cache[filename] = module;
  const output = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }
  }).outputText;
  const resolve = (name) => {
    if (name.startsWith("@/")) return load(name.slice(2) + ".ts");
    if (name.startsWith(".")) return load(path.relative(root, path.resolve(path.dirname(filename), name)) + ".ts");
    return require(name);
  };
  new Function("require", "module", "exports", output)(resolve, module, module.exports);
  return module.exports;
}
const realFetch = global.fetch;
const realWebhook = process.env.GHL_LEAD_WEBHOOK;
beforeEach(() => {
  cache = {};
  const map = new Map();
  const storage = { getItem: k => map.get(k) ?? null, setItem: (k,v) => map.set(k,v), removeItem: k => map.delete(k) };
  global.window = { localStorage: storage, location: { href: "https://www.siudi.org.il/", search: "" } };
  global.sessionStorage = { ...storage, getItem: k => map.get("session:"+k) ?? null, setItem: (k,v) => map.set("session:"+k,v), removeItem: k => map.delete("session:"+k) };
});
afterEach(() => {
  global.fetch = realFetch;
  if (realWebhook === undefined) delete process.env.GHL_LEAD_WEBHOOK; else process.env.GHL_LEAD_WEBHOOK = realWebhook;
  delete global.window; delete global.sessionStorage;
});
function consent(marketing) {
  const c = load("lib/consent.ts");
  c.saveConsent({ analytics: false, marketing });
}
test("organic leads and declined consent do not persist or submit ad attribution", async () => {
  const a = load("lib/leads/attribution.ts");
  a.captureAttributionFromSearch("?gclid=fixture");
  assert.equal(a.getStoredAttribution(), undefined);
  consent(false);
  a.captureAttributionFromSearch("?gbraid=fixture");
  assert.equal(a.getStoredAttribution(), undefined);
  let body;
  global.fetch = async (_url, options) => { body = JSON.parse(options.body); return Response.json({ok:true}); };
  await load("lib/leads/submit-lead.ts").submitLead({name:"QA",phone:"0000000000",formType:"test"});
  assert.equal(body.attribution, undefined);
});
test("consented first touch preserves campaign and Hebrew keyword across navigation", () => {
  consent(true);
  const a = load("lib/leads/attribution.ts");
  a.captureAttributionFromSearch("?campaign_id=123&gclid=fixture&keyword="+encodeURIComponent("מטפלת בבית"));
  a.captureAttributionFromSearch("?utm_source=direct");
  assert.deepEqual(a.getStoredAttribution(), {campaign_id:"123",gclid:"fixture",keyword:"מטפלת בבית"});
});
test("GBRAID and WBRAID survive capture, submission and server normalization", async () => {
  consent(true);
  window.location.search="?campaign_id=123&gbraid=braid-fixture&wbraid=wbraid-fixture";
  let submitted;
  global.fetch = async (_url, options) => { submitted=JSON.parse(options.body); return Response.json({ok:true}); };
  await load("lib/leads/submit-lead.ts").submitLead({name:"QA",phone:"0000000000",formType:"test"});
  const a=load("lib/leads/attribution.ts");
  assert.deepEqual(a.flattenAttribution(a.validateAttribution(submitted.attribution)), {
    campaign_id:"123",gbraid:"braid-fixture",wbraid:"wbraid-fixture"
  });
});
test("withdrawn consent prevents reuse of previously captured identifiers", () => {
  consent(true); const a=load("lib/leads/attribution.ts");
  a.captureAttributionFromSearch("?gclid=fixture");
  consent(false); assert.equal(a.getStoredAttribution(), undefined);
});
test("placeholders, non-strings and unknown fields are excluded", () => {
  const a=load("lib/leads/attribution.ts");
  assert.deepEqual(a.validateAttribution({gclid:"{gclid}",campaign_id:7,gbraid:"{gbraid}",wbraid:"fixture",private_note:"never forward"}),{wbraid:"fixture"});
});
test("server forwards current domain and flat attribution without client source overrides", async () => {
  process.env.GHL_LEAD_WEBHOOK="https://crm.example.invalid/hook";
  let sent;
  global.fetch=async (_url, options)=> {sent=JSON.parse(options.body); return Response.json({ok:true});};
  const response=await load("app/api/leads/route.ts").POST(new Request("https://www.siudi.org.il/api/leads",{
    method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({
      name:"QA",phone:"0000000000",formType:"test",source:"metapelet24",
      attribution:{campaign_id:"123",gbraid:"fixture",unknown:"drop"}
    })
  }));
  assert.equal(response.status,200);
  assert.equal(sent.source,"siudi.org.il"); assert.equal(sent.website,"siudi.org.il");
  assert.equal(sent.campaign_id,"123"); assert.equal(sent.gbraid,"fixture");
  assert.equal(sent.unknown,undefined);
});
test("invalid lead never reaches CRM, and upstream failures return failure", async () => {
  process.env.GHL_LEAD_WEBHOOK="https://crm.example.invalid/hook";
  let calls=0; global.fetch=async ()=> {calls++;return new Response("",{status:503});};
  const route=load("app/api/leads/route.ts");
  const req=body=>new Request("https://www.siudi.org.il/api/leads",{method:"POST",body:JSON.stringify(body)});
  assert.equal((await route.POST(req({name:"QA",phone:""}))).status,400);
  assert.equal(calls,0);
  assert.equal((await route.POST(req({name:"QA",phone:"0000000000"}))).status,502);
});
